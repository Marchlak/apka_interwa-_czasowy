package com.example.gymtracker.domain

data class WorkoutDuration(
    val workSeconds: Long,
    val restSeconds: Long,
    val estimatedRepSets: Int,
    val estimatedChecklistSteps: Int,
) {
    val totalSeconds: Long get() = workSeconds + restSeconds
}

object WorkoutPreparation {
    const val REP_SET_ESTIMATE_SECONDS = 45
    const val CHECKLIST_ESTIMATE_SECONDS = 60

    fun prepare(plan: WorkoutPlan, history: List<WorkoutSession>, weights: Map<String, PreparedWeight>): WorkoutPlan =
        plan.copy(exercises = plan.exercises.map { exercise ->
            val suggestion = Progression.suggest(exercise, history, weights[exercise.exerciseId])
            exercise.copy(weightGrams = suggestion.weightGrams, seconds = suggestion.seconds)
        })

    fun estimate(plan: WorkoutPlan): WorkoutDuration {
        var work = 0L
        var rest = 0L
        var repSets = 0
        var checklistSteps = 0
        val exercises = plan.exercises.associateBy { it.entryId }
        // Use the same sequence as the timer: both sides, paired sets and no final rest.
        WorkoutEngine.compile(plan).forEach { step ->
            if (step.kind == StepKind.REST) {
                rest += step.seconds
            } else if (step.seconds > 0) {
                work += step.seconds
            } else if (exercises.getValue(step.entryId).mode == ExerciseMode.NOTE) {
                work += CHECKLIST_ESTIMATE_SECONDS
                checklistSteps++
            } else {
                work += REP_SET_ESTIMATE_SECONDS
                repSets++
            }
        }
        return WorkoutDuration(work, rest, repSets, checklistSteps)
    }
}
