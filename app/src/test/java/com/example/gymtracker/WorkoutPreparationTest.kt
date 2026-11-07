package com.example.gymtracker

import com.example.gymtracker.domain.*
import org.junit.Assert.*
import org.junit.Test

class WorkoutPreparationTest {
    private val reps = Exercise(name = "Przysiad", weightGrams = 20000, sets = 3, restSeconds = 120)

    @Test fun `estimate includes work and rests but no rest after final set`() {
        val estimate = WorkoutPreparation.estimate(WorkoutPlan(exercises = listOf(reps)))
        assertEquals(135L, estimate.workSeconds)
        assertEquals(240L, estimate.restSeconds)
        assertEquals(375L, estimate.totalSeconds)
        assertEquals(3, estimate.estimatedRepSets)
    }

    @Test fun `warmup and both sides use their actual timers`() {
        val warmup = Exercise(mode = ExerciseMode.TIME, weighted = false, seconds = 300, sets = 1, restSeconds = 0)
        val timed = Exercise(mode = ExerciseMode.TIME, weighted = false, seconds = 20, sets = 2, unilateral = true, restSeconds = 60)
        val estimate = WorkoutPreparation.estimate(WorkoutPlan(exercises = listOf(warmup, timed)))
        assertEquals(380L, estimate.workSeconds)
        assertEquals(60L, estimate.restSeconds)
        assertEquals(0, estimate.estimatedRepSets)
    }

    @Test fun `superset rests follow the last exercise in each round`() {
        val first = reps.copy(group = "pair")
        val second = reps.copy(entryId = newId(), group = "pair", sets = 2, restSeconds = 90)
        val plan = WorkoutPlan(exercises = listOf(first, second))
        val estimate = WorkoutPreparation.estimate(plan)
        assertEquals(225L, estimate.workSeconds)
        assertEquals(180L, estimate.restSeconds)
    }

    @Test fun `individual set and exercise rests contribute separately to estimate`() {
        val warmup = Exercise(mode = ExerciseMode.TIME, weighted = false, seconds = 300, sets = 1, restSeconds = 0)
        val plan = WorkoutPlan(exercises = listOf(warmup, reps.copy(unilateral = true, restSeconds = 90, restAfterSeconds = 240),
            reps.copy(entryId = newId(), sets = 1, restSeconds = 30, restAfterSeconds = 3600)))
        assertEquals(listOf(90, 90, 240), WorkoutEngine.compile(plan).filter { it.kind == StepKind.REST }.map { it.seconds })
        assertEquals(1035L, WorkoutPreparation.estimate(plan).totalSeconds)
    }

    @Test fun `zero set rest keeps independent rest before next exercise`() {
        val plan = WorkoutPlan(exercises = listOf(reps.copy(restSeconds = 0, restAfterSeconds = 75),
            reps.copy(entryId = newId(), sets = 1, restSeconds = 0)))
        assertEquals(listOf(75), WorkoutEngine.compile(plan).filter { it.kind == StepKind.REST }.map { it.seconds })
        assertEquals(255L, WorkoutPreparation.estimate(plan).totalSeconds)
    }

    @Test fun `rep timers and checklist points have separate duration rules`() {
        val plan = WorkoutPlan(exercises = listOf(
            reps.copy(sets = 2, repLimitSeconds = 75, restSeconds = 0),
            Exercise(mode = ExerciseMode.NOTE, weighted = false, sets = 2, restSeconds = 0),
        ))
        val estimate = WorkoutPreparation.estimate(plan)
        assertEquals(270L, estimate.totalSeconds)
        assertEquals(0, estimate.estimatedRepSets)
        assertEquals(2, estimate.estimatedChecklistSteps)
    }

    @Test fun `empty plan has no duration`() {
        assertEquals(0L, WorkoutPreparation.estimate(WorkoutPlan()).totalSeconds)
    }

}
