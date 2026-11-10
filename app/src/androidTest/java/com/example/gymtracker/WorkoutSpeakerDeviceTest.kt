package com.example.gymtracker

import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.platform.app.InstrumentationRegistry
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.runBlocking
import kotlinx.coroutines.withTimeout
import org.junit.Assert.assertEquals
import org.junit.Assume.assumeTrue
import org.junit.Test
import org.junit.runner.RunWith

/** Audio integration only: run on an isolated device with a Polish offline voice installed. */
@RunWith(AndroidJUnit4::class)
class WorkoutSpeakerDeviceTest {
    private val instrumentation = InstrumentationRegistry.getInstrumentation()

    private fun requireVoice(state: SpeechState) {
        val required = InstrumentationRegistry.getArguments().getString("requirePolishVoice").toBoolean()
        assumeTrue("Install a Polish offline voice to run the audio integration tests.",
            required || state != SpeechState.MISSING_VOICE)
    }

    @Test fun announcementQueuedBeforeInitializationIsSpokenToCompletion() = runBlocking {
        lateinit var speaker: WorkoutSpeaker
        instrumentation.runOnMainSync {
            speaker = WorkoutSpeaker(instrumentation.targetContext, notifyErrors = false)
            speaker.speak("Teraz: przysiad. Seria pierwsza z trzech. Lewa strona.")
        }
        try {
            val started = withTimeout(20000) {
                speaker.state.first { it != SpeechState.INITIALIZING && it != SpeechState.READY }
            }
            requireVoice(started)
            assertEquals(SpeechState.SPEAKING, started)
            val finished = withTimeout(20000) { speaker.state.first { it != SpeechState.SPEAKING } }
            assertEquals(SpeechState.READY, finished)
        } finally { instrumentation.runOnMainSync { speaker.close() } }
    }

    @Test fun stopWhileInitializingDiscardsPendingAnnouncement() = runBlocking {
        lateinit var speaker: WorkoutSpeaker
        instrumentation.runOnMainSync {
            speaker = WorkoutSpeaker(instrumentation.targetContext, notifyErrors = false)
            speaker.speak("Ta zapowiedź została anulowana.")
            speaker.stop()
        }
        try {
            val state = withTimeout(20000) { speaker.state.first { it != SpeechState.INITIALIZING } }
            requireVoice(state)
            assertEquals(SpeechState.READY, state)
        } finally { instrumentation.runOnMainSync { speaker.close() } }
    }
}
