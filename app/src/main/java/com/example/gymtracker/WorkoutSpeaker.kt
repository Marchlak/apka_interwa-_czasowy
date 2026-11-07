package com.example.gymtracker

import android.content.Context
import android.media.AudioAttributes
import android.os.Handler
import android.os.Looper
import android.speech.tts.TextToSpeech
import android.widget.Toast

/** Uses an installed Polish voice and retains only the latest announcement while initializing. */
class WorkoutSpeaker(private val context: Context) {
    private val handler = Handler(Looper.getMainLooper())
    private var engine: TextToSpeech? = null
    private var ready = false
    private var failed = false
    private var closed = false
    private var notified = false
    private var pending: String? = null

    init {
        runCatching {
            engine = TextToSpeech(context) { status -> handler.post { initialize(status) } }
        }.onFailure { failed = true }
    }

    private fun initialize(status: Int) {
        if (closed) return
        ready = runCatching {
            val tts = engine ?: return@runCatching false
            if (status != TextToSpeech.SUCCESS) return@runCatching false
            val voice = tts.voices.orEmpty().filter {
                it.locale.language == "pl" && !it.isNetworkConnectionRequired &&
                    TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED !in it.features.orEmpty()
            }.maxByOrNull { it.quality } ?: return@runCatching false
            if (tts.setVoice(voice) != TextToSpeech.SUCCESS) return@runCatching false
            tts.setAudioAttributes(AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_NOTIFICATION_EVENT)
                .setContentType(AudioAttributes.CONTENT_TYPE_SPEECH).build())
            true
        }.getOrDefault(false)
        failed = !ready
        pending?.let(::speak)
    }

    fun speak(text: String) {
        if (closed) return
        pending = text
        if (failed) {
            pending = null
            if (!notified) {
                notified = true
                Toast.makeText(context, "Lektor: zainstaluj polski głos offline w ustawieniach zamiany tekstu na mowę telefonu.", Toast.LENGTH_LONG).show()
            }
        } else if (ready) {
            pending = null
            runCatching { engine?.speak(text, TextToSpeech.QUEUE_FLUSH, null, "workout-stage") }
        }
    }

    fun stop() {
        pending = null
        runCatching { engine?.stop() }
    }

    fun close() {
        closed = true
        stop()
        engine?.shutdown()
        engine = null
        handler.removeCallbacksAndMessages(null)
    }
}
