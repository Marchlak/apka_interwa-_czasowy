package com.example.gymtracker

import android.media.AudioManager
import android.os.SystemClock
import androidx.test.core.app.ApplicationProvider
import androidx.test.ext.junit.runners.AndroidJUnit4
import com.example.gymtracker.domain.*
import kotlinx.coroutines.*
import kotlinx.coroutines.flow.first
import org.junit.Assert.*
import org.junit.Test
import org.junit.runner.RunWith

/** Service-only test. Use an isolated emulator with no other audio playing. */
@RunWith(AndroidJUnit4::class)
class WorkoutAlarmTest {
    @Test fun timedSetAcceleratesThenStopsOnMuteAndConfirmation(): Unit = runBlocking {
        val app = ApplicationProvider.getApplicationContext<GymApplication>()
        val audio = app.getSystemService(AudioManager::class.java)
        val repo = app.repository
        assertNull(withTimeout(10000) { repo.state.first { it.loaded } }.active)
        val saved = app.preferences.state.value
        val prefs = saved.copy(sound = true, vibration = false, voice = false)
        val exercise = Exercise(mode = ExerciseMode.TIME, seconds = 3, sets = 1, weighted = false)
        val session = repo.start(WorkoutPlan(exercises = listOf(exercise)))
        suspend fun awaitAudio(playing: Boolean) = withTimeout(6500) {
            while (audio.isMusicActive != playing) delay(25)
        }
        suspend fun assertQuiet() {
            awaitAudio(false)
            repeat(60) { delay(25); assertFalse(audio.isMusicActive) }
        }
        try {
            app.preferences.update(prefs)
            withTimeout(5000) { app.preferences.state.first { it == prefs } }
            withTimeout(5000) { repo.state.first { it.active?.id == session.id } }
            WorkoutService.start(app)
            awaitAudio(true)
            awaitAudio(false)
            repo.change(session.id) { WorkoutEngine.startTimer(it, SystemClock.elapsedRealtime()) }
            val expiry = withTimeout(6000) { repo.state.first { it.active?.waiting == true }.active!!.stageStartedMs }
            for (seconds in listOf(0, 5, 9, 12, 14)) {
                awaitAudio(true)
                val elapsed = SystemClock.elapsedRealtime() - expiry
                android.util.Log.i("WorkoutAlarmTest", "Alarm after $elapsed ms")
                assertTrue("Alarm after $elapsed ms, expected $seconds s", kotlin.math.abs(elapsed - seconds * 1000L) < 800)
                if (seconds < 14) awaitAudio(false)
            }
            while (SystemClock.elapsedRealtime() - expiry < 40_000L) {
                assertTrue("Loop stopped after ${SystemClock.elapsedRealtime() - expiry} ms", audio.isMusicActive)
                delay(100)
            }
            app.preferences.update(prefs.copy(sound = false))
            assertQuiet()
            app.preferences.update(prefs)
            awaitAudio(true)
            repo.change(session.id) { WorkoutEngine.complete(it, System.currentTimeMillis(), SystemClock.elapsedRealtime()) }
            withTimeout(5000) { repo.state.first { it.active == null } }
            delay(1500) // Allow the completion bell to finish.
            assertQuiet()
        } finally {
            repo.database.workouts().deleteSession(session.id)
            app.preferences.update(saved)
        }
    }
}
