package com.example.gymtracker

import android.content.Context
import android.media.AudioAttributes
import android.os.Handler
import android.os.Looper
import android.speech.tts.TextToSpeech
import android.speech.tts.UtteranceProgressListener
import android.speech.tts.Voice
import android.util.Log
import android.widget.Toast
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.asStateFlow
import java.util.Locale

enum class SpeechState(val message: String) {
    INITIALIZING("Sprawdzanie polskiego głosu…"),
    READY("Polski głos offline jest gotowy."),
    SPEAKING("Lektor mówi…"),
    MISSING_VOICE("Brak polskiego głosu offline. Pobierz go w ustawieniach głosu."),
    ENGINE_ERROR("Nie udało się uruchomić silnika mowy. Sprawdź ustawienia głosu."),
    PLAYBACK_ERROR("Nie udało się odtworzyć mowy. Sprawdź głos i spróbuj ponownie."),
}

/** Keeps the latest cue while connecting and uses only an installed Polish offline voice. */
class WorkoutSpeaker(context: Context, private val notifyErrors: Boolean = true) {
    private val context = context.applicationContext
    private val handler = Handler(Looper.getMainLooper())
    private val mutableState = MutableStateFlow(SpeechState.INITIALIZING)
    val state = mutableState.asStateFlow()
    val enginePackage: String? get() = runCatching { engine?.defaultEngine }.getOrNull()
    private var engine: TextToSpeech? = null
    private var initialized = false
    private var closed = false
    private var notified = false
    private var pending: String? = null
    private var utterance: String? = null
    private var sequence = 0L

    init { connect() }

    private fun connect() {
        mutableState.value = SpeechState.INITIALIZING
        runCatching {
            engine = TextToSpeech(context) { status -> handler.post { initialize(status) } }
        }.onFailure {
            fail(SpeechState.ENGINE_ERROR, "Cannot connect to TTS", it)
            if (pending != null) { pending = null; reportFailure() }
        }
    }

    private fun initialize(status: Int) {
        if (closed) return
        if (status != TextToSpeech.SUCCESS) {
            fail(SpeechState.ENGINE_ERROR, "TTS initialization failed: $status")
            if (pending != null) { pending = null; reportFailure() }
            return
        }
        initialized = true
        engine?.setOnUtteranceProgressListener(object : UtteranceProgressListener() {
            override fun onStart(utteranceId: String?) { update(utteranceId, SpeechState.SPEAKING) }
            override fun onDone(utteranceId: String?) { update(utteranceId, SpeechState.READY) }
            @Deprecated("Required by older TTS engines")
            override fun onError(utteranceId: String?) { onError(utteranceId, TextToSpeech.ERROR) }
            override fun onError(utteranceId: String?, errorCode: Int) {
                handler.post {
                    if (!closed && utteranceId == utterance) {
                        fail(if (errorCode == TextToSpeech.ERROR_NOT_INSTALLED_YET) SpeechState.MISSING_VOICE else SpeechState.PLAYBACK_ERROR,
                            "TTS playback failed: $errorCode")
                        reportFailure()
                    }
                }
            }
        })
        val text = pending
        if (configureVoice()) text?.let(::speak)
        else if (text != null) { pending = null; reportFailure() }
    }

    private fun update(id: String?, state: SpeechState) {
        handler.post {
            if (!closed && id == utterance) {
                mutableState.value = state
                Log.i(TAG, "Announcement $id: $state")
                if (state == SpeechState.READY) utterance = null
            }
        }
    }

    private fun configureVoice(): Boolean = runCatching {
        val tts = engine ?: return@runCatching false
        // setLanguage also initializes language data in engines that load voices lazily.
        val language = tts.setLanguage(Locale.forLanguageTag("pl-PL"))
        val voices = (tts.voices.orEmpty() + listOfNotNull(tts.voice)).distinctBy { it.name }
            .filter { it.locale.language == "pl" && !it.isNetworkConnectionRequired &&
                TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED !in it.features.orEmpty() }
            .sortedWith(compareByDescending<Voice> { it.locale.country == "PL" }
                .thenByDescending { it.quality }.thenBy { it.latency }.thenBy { it.name })
        val voice = voices.firstOrNull { tts.setVoice(it) == TextToSpeech.SUCCESS }
        if (voice == null) {
            fail(SpeechState.MISSING_VOICE, "No installed Polish offline voice (language=$language)")
            return@runCatching false
        }
        // Spoken guidance uses media volume, independently of muted notification sounds.
        if (tts.setAudioAttributes(AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_ASSISTANCE_NAVIGATION_GUIDANCE)
                .setContentType(AudioAttributes.CONTENT_TYPE_SPEECH).build()) != TextToSpeech.SUCCESS) {
            fail(SpeechState.ENGINE_ERROR, "Cannot configure speech audio")
            return@runCatching false
        }
        Log.i(TAG, "Polish offline voice ready: ${voice.name}")
        notified = false
        mutableState.value = SpeechState.READY
        true
    }.getOrElse { fail(SpeechState.ENGINE_ERROR, "Cannot configure Polish voice", it); false }

    /** Recheck after returning from voice installation, without restarting a workout. */
    fun retry() {
        if (closed || mutableState.value == SpeechState.INITIALIZING || mutableState.value == SpeechState.SPEAKING) return
        if (initialized) configureVoice()
        else { runCatching { engine?.shutdown() }; engine = null; connect() }
    }

    fun speak(text: String) {
        if (closed || text.isBlank()) return
        pending = text
        if (!initialized) {
            if (mutableState.value != SpeechState.INITIALIZING) retry()
            return
        }
        if (mutableState.value !in listOf(SpeechState.READY, SpeechState.SPEAKING) && !configureVoice()) {
            pending = null
            reportFailure()
            return
        }
        pending = null
        val id = "workout-stage-${++sequence}"
        utterance = id
        mutableState.value = SpeechState.SPEAKING
        val result = runCatching { engine?.speak(text, TextToSpeech.QUEUE_FLUSH, null, id) }.getOrNull()
        if (result != TextToSpeech.SUCCESS) {
            fail(SpeechState.PLAYBACK_ERROR, "TTS rejected announcement: $result")
            reportFailure()
        }
    }

    private fun fail(state: SpeechState, message: String, cause: Throwable? = null) {
        utterance = null
        mutableState.value = state
        Log.w(TAG, message, cause)
    }

    private fun reportFailure() {
        if (notifyErrors && !notified) {
            notified = true
            Toast.makeText(context, "Lektor: ${mutableState.value.message} Otwórz Ustawienia → Lektor w aplikacji.", Toast.LENGTH_LONG).show()
        }
    }

    fun stop() {
        pending = null
        utterance = null
        runCatching { engine?.stop() }
        if (mutableState.value == SpeechState.SPEAKING) mutableState.value = SpeechState.READY
    }

    fun close() {
        closed = true
        stop()
        runCatching { engine?.shutdown() }
        engine = null
        handler.removeCallbacksAndMessages(null)
    }

    companion object { private const val TAG = "WorkoutSpeaker" }
}
