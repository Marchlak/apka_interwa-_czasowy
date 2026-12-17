package com.example.gymtracker

import com.example.gymtracker.domain.*
import org.junit.Assert.*
import org.junit.Test

class WorkoutSignalsTest {
    private val exercise = Exercise(weighted = false, sets = 3, restSeconds = 10)
    private fun start(e: Exercise = exercise) = WorkoutEngine.start(WorkoutPlan(exercises = listOf(e)), 10000, 1000, "boot")

    @Test fun `alarm intervals decrease to one second and remain there`() {
        var elapsed = 0L
        val times = List(8) {
            elapsed += WorkoutSignals.reminderDelayMs(elapsed)
            elapsed
        }
        assertEquals(listOf(5000L, 9000L, 12000L, 14000L, 15000L, 16000L, 17000L, 18000L), times)
        assertFalse(WorkoutSignals.loopReminder(13_999))
        assertTrue(WorkoutSignals.loopReminder(14_000))
        assertTrue(WorkoutSignals.loopReminder(3_600_000))
        assertEquals(1000L, WorkoutSignals.reminderDelayMs(3_600_000))
    }

    @Test fun `late wakeup or service restart skips missed alarms without doubling up`() {
        assertEquals(4800L, WorkoutSignals.reminderDelayMs(200))
        assertEquals(2500L, WorkoutSignals.reminderDelayMs(6500))
        assertEquals(1000L, WorkoutSignals.reminderDelayMs(11900))
        assertEquals(1000L, WorkoutSignals.reminderDelayMs(14900))
    }

    @Test fun `signals first stage manual rest automatic work and return once`() {
        val work = start()
        val rest = WorkoutEngine.complete(work, 11000, 2000, reps = 8)
        val next = WorkoutEngine.tick(rest, 21000, 12000)
        val back = WorkoutEngine.previousSet(next, 22000, 13000)
        val stages = listOf(work, rest, next, back)
        var previous: WorkoutSession? = null
        stages.forEach {
            assertTrue(WorkoutSignals.shouldSignal(previous, it))
            assertFalse(WorkoutSignals.shouldSignal(it, it))
            previous = it
        }
    }

    @Test fun `signals both sides omission and skipping without a timer`() {
        val work = start(exercise.copy(unilateral = true))
        val right = WorkoutEngine.complete(work, 11000, 2000, omit = true)
        assertTrue(WorkoutSignals.shouldSignal(work, right))
        val twoExercises = WorkoutEngine.start(WorkoutPlan(exercises = listOf(exercise, exercise.copy(entryId = newId()))), 10000, 1000, "boot")
        val skipped = WorkoutEngine.skipExercise(twoExercises, 11000, 2000)
        assertTrue(WorkoutSignals.shouldSignal(twoExercises, skipped))
    }

    @Test fun `confirmed expiry and following stage each signal once`() {
        val work = WorkoutEngine.startTimer(start(exercise.copy(mode = ExerciseMode.TIME, seconds = 10)), 1000)
        val waiting = WorkoutEngine.tick(work, 20000, 11000)
        assertTrue(WorkoutSignals.shouldSignal(work, waiting))
        assertFalse(WorkoutSignals.shouldSignal(waiting, WorkoutEngine.tick(waiting, 21000, 12000)))
        val rest = WorkoutEngine.complete(waiting, 21000, 12000)
        assertTrue(WorkoutSignals.shouldSignal(waiting, rest))
    }

    @Test fun `pause resume corrections and extending rest do not repeat cues`() {
        val work = start()
        val paused = WorkoutEngine.pause(work, 2000)
        val resumed = WorkoutEngine.pause(paused, 3000)
        assertFalse(WorkoutSignals.shouldSignal(null, paused))
        assertFalse(WorkoutSignals.shouldSignal(work, paused))
        assertFalse(WorkoutSignals.shouldSignal(paused, resumed))
        val rest = WorkoutEngine.complete(resumed, 14000, 5000, reps = 8)
        val extended = WorkoutEngine.extendRest(rest, 6000)
        assertFalse(WorkoutSignals.shouldSignal(rest, extended))
        val corrected = WorkoutEngine.editResult(extended, work.current!!.id, 7, null, null, 15000)
        assertFalse(WorkoutSignals.shouldSignal(extended, corrected))
        assertFalse(WorkoutSignals.shouldSignal(corrected, WorkoutEngine.setWeight(corrected, exercise.entryId, 20000)))
    }

    @Test fun `narrator announces exercise set and side only on work entry`() {
        val work = start(exercise.copy(name = "Wiosłowanie", unilateral = true))
        assertEquals("Teraz: Wiosłowanie. Seria 1 z 3. Lewa strona.", WorkoutSignals.announcement(null, work))
        val right = WorkoutEngine.complete(work, 11000, 2000, reps = 8)
        assertEquals("Teraz: Wiosłowanie. Seria 1 z 3. Prawa strona.", WorkoutSignals.announcement(work, right))
        val rest = WorkoutEngine.complete(right, 12000, 3000, reps = 8)
        assertNull(WorkoutSignals.announcement(right, rest))
        val next = WorkoutEngine.tick(rest, 22000, 13000)
        assertEquals("Teraz: Wiosłowanie. Seria 2 z 3. Lewa strona.", WorkoutSignals.announcement(rest, next))
        val back = WorkoutEngine.previousSet(next, 23000, 14000)
        assertEquals("Teraz: Wiosłowanie. Seria 1 z 3. Prawa strona.", WorkoutSignals.announcement(next, back))
    }

    @Test fun `narrator does not repeat after edits pause resume or confirmation expiry`() {
        val work = start(exercise.copy(repLimitSeconds = 10))
        assertNull(WorkoutSignals.announcement(work, work))
        val changed = WorkoutEngine.setWeight(work, exercise.entryId, 20000)
        assertNull(WorkoutSignals.announcement(work, changed))
        val paused = WorkoutEngine.pause(work, 2000)
        assertNull(WorkoutSignals.announcement(null, paused))
        assertNull(WorkoutSignals.announcement(work, paused))
        val resumed = WorkoutEngine.pause(paused, 3000)
        assertNull(WorkoutSignals.announcement(paused, resumed))
        val waiting = WorkoutEngine.tick(work, 20000, 11000)
        assertNull(WorkoutSignals.announcement(work, waiting))
        assertNull(WorkoutSignals.announcement(null, waiting))
        assertNull(WorkoutSignals.announcement(work, WorkoutEngine.finish(work, 21000)))
        assertNull(WorkoutSignals.announcement(work, null))
    }

    @Test fun `last automatic interval and completion signal once`() {
        val work = WorkoutEngine.startTimer(start(exercise.copy(sets = 1, mode = ExerciseMode.TIME, seconds = 10, workTransition = Transition.AUTO)), 1000)
        val finished = WorkoutEngine.tick(work, 20000, 11000)
        assertFalse(finished.active)
        assertFalse(WorkoutSignals.needsReminder(finished))
        assertTrue(WorkoutSignals.shouldSignal(work, finished))
        assertTrue(WorkoutSignals.shouldSignal(work, null))
        assertFalse(WorkoutSignals.shouldSignal(finished, null))
        assertFalse(WorkoutSignals.shouldSignal(null, null))
    }
}
