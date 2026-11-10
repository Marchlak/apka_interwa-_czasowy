package com.example.gymtracker.domain

/** A single previous workout; missing sets never fall back to an older session. */
data class PreviousExercise(val session: WorkoutSession, val exercise: Exercise, val steps: List<Step>) {
    fun step(set: Int, side: Side): Step? = steps.firstOrNull { it.set == set && it.side == side }
    fun result(set: Int, side: Side): SetResult? = step(set, side)?.let { session.results[it.id] }
}

object ExerciseHistory {
    fun latest(exercise: Exercise, history: List<WorkoutSession>): PreviousExercise? = history.asSequence()
        .filter { !it.active }
        .sortedByDescending { it.startedAt }
        .mapNotNull { session ->
            val matching = session.plan.exercises.filter { it.exerciseId == exercise.exerciseId && it.mode == exercise.mode }
            val previous = matching.firstOrNull { it.entryId == exercise.entryId && hasWork(session, it) }
                ?: matching.firstOrNull { hasWork(session, it) } ?: return@mapNotNull null
            PreviousExercise(session, previous, session.steps.filter { it.kind == StepKind.WORK && it.entryId == previous.entryId })
        }.firstOrNull()

    private fun hasWork(session: WorkoutSession, exercise: Exercise): Boolean =
        session.steps.any { it.kind == StepKind.WORK && it.entryId == exercise.entryId }
}
