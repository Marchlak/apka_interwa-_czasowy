package com.example.gymtracker

import androidx.compose.ui.text.font.FontWeight
import com.example.gymtracker.domain.*
import com.example.gymtracker.ui.previousSeriesText
import org.junit.Assert.*
import org.junit.Test

class ExerciseHistoryTest {
    private val exercise = Exercise(name = "Wiosłowanie", weightGrams = 20000, sets = 2, unilateral = true)

    private fun finished(vararg entries: Exercise, at: Long = 10000): WorkoutSession {
        val started = WorkoutEngine.start(WorkoutPlan(exercises = entries.toList()), at, 1000, "boot")
        return started.copy(finishedAt = at + 1000, results = started.steps.filter { it.kind == StepKind.WORK }.associate { step ->
            step.id to SetResult(step.id, ResultStatus.RECORDED,
                reps = if (started.exercise(step)?.mode == ExerciseMode.REPS) step.set * 10 + if (step.side == Side.RIGHT) 2 else 1 else null,
                seconds = if (started.exercise(step)?.mode == ExerciseMode.TIME) 25 else null,
                weightGrams = started.exercise(step)?.weightGrams)
        })
    }

    @Test fun `latest completed session is selected independently of list order`() {
        val older = finished(exercise, at = 10000)
        val latest = finished(exercise, at = 20000)
        val active = finished(exercise, at = 30000).copy(finishedAt = null)
        assertEquals(latest.id, ExerciseHistory.latest(exercise, listOf(older, active, latest))?.session?.id)
        assertNull(ExerciseHistory.latest(exercise, listOf(active)))
    }

    @Test fun `each set and side uses its own recorded weight and repetitions`() {
        val session = finished(exercise)
        val previous = ExerciseHistory.latest(exercise, listOf(session))!!
        assertEquals(1, previous.result(0, Side.LEFT)?.reps)
        assertEquals(2, previous.result(0, Side.RIGHT)?.reps)
        assertEquals(11, previous.result(1, Side.LEFT)?.reps)
        assertEquals(12, previous.result(1, Side.RIGHT)?.reps)
        assertEquals(20000, previous.result(1, Side.RIGHT)?.weightGrams)
        val rightSide = previousSeriesText(previous, previous.step(1, Side.RIGHT)!!)
        val bold = rightSide.spanStyles.single()
        assertEquals(FontWeight.Bold, bold.item.fontWeight)
        assertEquals("P: 12 powt. · 20 kg", rightSide.text.substring(bold.start, bold.end))
        assertTrue(rightSide.text.contains("2. L: 11 powt. · 20 kg  /  P: 12 powt. · 20 kg"))
        assertNull(previous.result(0, Side.BOTH))
        assertNull(previous.result(2, Side.LEFT))
    }

    @Test fun `history highlights the corresponding set even when every repetition count matches`() {
        val bilateral = exercise.copy(unilateral = false)
        val session = finished(bilateral, exercise.copy(entryId = newId()))
        val previous = ExerciseHistory.latest(bilateral, listOf(session))!!
        val equalReps = previous.copy(session = session.copy(results = session.results.mapValues { it.value.copy(reps = 8) }))
        for ((index, step) in previous.steps.withIndex()) {
            val line = previousSeriesText(equalReps, step)
            assertTrue(line.text.endsWith("8 / 8 powt. · 20 kg"))
            val bold = line.spanStyles.single()
            assertEquals(FontWeight.Bold, bold.item.fontWeight)
            assertEquals(line.text.indexOf("8 / 8") + index * 4, bold.start)
            assertEquals("8", line.text.substring(bold.start, bold.end))
        }
        val extraSet = previous.steps.last().copy(set = 2)
        assertTrue(previousSeriesText(equalReps, extraSet).spanStyles.isEmpty())

        val second = previous.steps.last()
        val skipped = session.results.getValue(second.id).copy(status = ResultStatus.SKIPPED)
        val partial = previous.copy(session = session.copy(results = session.results + (second.id to skipped)))
        assertTrue(previousSeriesText(partial, second).text.endsWith("1. 1 powt. · 20 kg  •  2. Pominięto"))
    }

    @Test fun `missing result in latest session never borrows an older result`() {
        val older = finished(exercise)
        val latest = finished(exercise, at = 20000).copy(results = emptyMap())
        val previous = ExerciseHistory.latest(exercise, listOf(older, latest))!!
        assertEquals(latest.id, previous.session.id)
        assertNotNull(previous.step(0, Side.LEFT))
        assertNull(previous.result(0, Side.LEFT))
    }
    @Test fun `last performed exercise skips sessions without any recorded series`() {
        val older = finished(exercise)
        val latest = finished(exercise, at = 20000).copy(results = emptyMap())
        val previous = ExerciseHistory.latest(exercise, listOf(older, latest), requireRecordedResult = true)
        assertEquals(older.id, previous?.session?.id)
        assertNull(ExerciseHistory.latest(exercise, listOf(latest), requireRecordedResult = true))
    }

    @Test fun `skipped result is retained instead of being replaced by an older recorded result`() {
        val latest = finished(exercise, at = 20000)
        val step = latest.steps.first { it.kind == StepKind.WORK }
        val skipped = latest.copy(results = latest.results + (step.id to SetResult(step.id, ResultStatus.SKIPPED)))
        val previous = ExerciseHistory.latest(exercise, listOf(finished(exercise), skipped))!!
        assertEquals(ResultStatus.SKIPPED, previous.result(step.set, step.side)?.status)
    }

    @Test fun `variants and exercise modes have independent histories`() {
        val variant = exercise.copy(exerciseId = newId())
        val timed = exercise.copy(mode = ExerciseMode.TIME)
        val matching = finished(exercise)
        assertNull(ExerciseHistory.latest(exercise, listOf(finished(variant), finished(timed))))
        assertEquals(matching.id, ExerciseHistory.latest(exercise, listOf(finished(variant, at = 30000), matching))?.session?.id)
    }

    @Test fun `same exercise in another plan shares history but repeated entries prefer their own entry`() {
        val otherEntry = exercise.copy(entryId = newId(), weightGrams = 30000)
        assertEquals(30000, ExerciseHistory.latest(exercise, listOf(finished(otherEntry)))?.result(0, Side.LEFT)?.weightGrams)
        val repeated = finished(otherEntry, exercise)
        val previous = ExerciseHistory.latest(exercise, listOf(repeated))!!
        assertEquals(exercise.entryId, previous.exercise.entryId)
        assertEquals(20000, previous.result(0, Side.LEFT)?.weightGrams)
        assertEquals(4, previous.steps.size)
    }

    @Test fun `timed and unweighted exercises keep actual result types`() {
        val timed = exercise.copy(mode = ExerciseMode.TIME, weighted = false, weightGrams = null)
        val previous = ExerciseHistory.latest(timed, listOf(finished(timed)))!!
        assertEquals(25, previous.result(0, Side.LEFT)?.seconds)
        assertNull(previous.result(0, Side.LEFT)?.reps)
        assertNull(previous.result(0, Side.LEFT)?.weightGrams)
    }
}
