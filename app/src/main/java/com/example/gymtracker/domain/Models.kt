package com.example.gymtracker.domain

import kotlinx.serialization.Serializable
import java.math.BigDecimal
import java.util.UUID

fun newId(): String = UUID.randomUUID().toString()

@Serializable enum class ExerciseMode { REPS, TIME, NOTE }
@Serializable enum class Transition { CONFIRM, AUTO }
@Serializable enum class StepKind { WORK, REST }
@Serializable enum class Side { BOTH, LEFT, RIGHT }
@Serializable enum class ResultStatus { RECORDED, MISSING, SKIPPED }

@Serializable
data class Exercise(
    val entryId: String = newId(),
    val exerciseId: String = newId(),
    val name: String = "Nowe ćwiczenie",
    val mode: ExerciseMode = ExerciseMode.REPS,
    val sets: Int = 3,
    val repMin: Int = 6,
    val targets: List<Int> = listOf(8, 8, 8),
    val seconds: Int = 30,
    val secondsEditedAt: Long = 0,
    val weighted: Boolean = true,
    val weightGrams: Int? = null,
    val unilateral: Boolean = false,
    val restSeconds: Int = 120,
    val restAfterSeconds: Int? = null, // Missing in older plans: keep their previous rest duration.
    val repLimitSeconds: Int = 0,
    val workTransition: Transition = Transition.CONFIRM,
    val restTransition: Transition = Transition.AUTO,
    val progression: Boolean = true,
    val incrementGrams: Int = 1250,
    val incrementSeconds: Int = 5,
    val group: String? = null,
    val note: String = "",
    val alternativeName: String? = null,
    val alternativeId: String? = null,
    val alternativeWeighted: Boolean = false,
) {
    val isWarmup: Boolean get() = mode == ExerciseMode.TIME && name.trim().equals("Rozgrzewka", ignoreCase = true)
    val effectiveWorkTransition: Transition get() = if (isWarmup) Transition.AUTO else workTransition
    fun restAfter(): Int = restAfterSeconds ?: restSeconds
    fun target(set: Int): Int = targets.getOrElse(set) { targets.lastOrNull() ?: 8 }
    fun duration(): Int = when (mode) {
        ExerciseMode.TIME -> seconds
        ExerciseMode.REPS -> repLimitSeconds
        ExerciseMode.NOTE -> 0
    }
}

@Serializable
data class WorkoutPlan(
    val id: String = newId(), val name: String = "Mój trening", val subtitle: String = "Plan własny",
    val note: String = "", val exercises: List<Exercise> = emptyList(), val updatedAt: Long = 0,
) {
    val missingWeights: Int get() = exercises.count { it.weighted && it.weightGrams == null }

    fun linkedExercises(entry: Exercise): List<Exercise> {
        val group = entry.group ?: return emptyList()
        val index = exercises.indexOfFirst { it.entryId == entry.entryId }
        if (index < 0) return emptyList()
        var start = index
        while (start > 0 && exercises[start - 1].group == group) start--
        val members = exercises.drop(start).takeWhile { it.group == group }
        return if (members.size > 1) members else emptyList()
    }
}

@Serializable
data class Step(
    val id: String = newId(), val entryId: String, val set: Int, val side: Side = Side.BOTH,
    val kind: StepKind = StepKind.WORK, val seconds: Int = 0,
    val transition: Transition = Transition.CONFIRM, val groupEntries: List<String> = emptyList(),
)

@Serializable
data class SetResult(
    val stepId: String, val status: ResultStatus, val reps: Int? = null, val seconds: Int? = null,
    val weightGrams: Int? = null, val reason: String? = null, val savedAt: Long = 0,
)

@Serializable
data class WorkoutSession(
    val id: String = newId(), val plan: WorkoutPlan, val startedAt: Long,
    val finishedAt: Long? = null, val steps: List<Step>, val index: Int = 0,
    val results: Map<String, SetResult> = emptyMap(), val skippedEntries: Set<String> = emptySet(),
    val timeIncreases: Set<String> = emptySet(), val paused: Boolean = false,
    val waiting: Boolean = false, val remainingMs: Long? = null,
    val deadlineMs: Long? = null, val stageStartedMs: Long = 0, val elapsedBeforeMs: Long = 0,
    val bootId: String = "", val revision: Long = 0,
    val previousWorkIndices: List<Int> = emptyList(),
    val previousStepIndices: List<Int>? = null,
    val awaitingStart: Boolean = false,
) {
    val current: Step? get() = steps.getOrNull(index)
    val active: Boolean get() = finishedAt == null
    fun exercise(step: Step? = current): Exercise? = plan.exercises.find { it.entryId == step?.entryId }
    fun isExerciseRest(step: Step): Boolean {
        if (step.kind != StepKind.REST) return false
        val next = steps.dropWhile { it.id != step.id }.drop(1).firstOrNull { it.kind == StepKind.WORK }
        return next != null &&
            next.entryId !in step.groupEntries.ifEmpty { listOf(step.entryId) }
    }
    fun remaining(now: Long): Long? = if (paused || waiting || awaitingStart) remainingMs else deadlineMs?.let { (it - now).coerceAtLeast(0) }
    fun elapsed(now: Long): Long = elapsedBeforeMs + if (paused || waiting || awaitingStart) 0 else (now - stageStartedMs).coerceAtLeast(0)
}

@Serializable data class PreparedWeight(val weightGrams: Int, val updatedAt: Long)

@Serializable data class SeedPlans(val schemaVersion: Int = 1, val weeklyNote: String, val plans: List<WorkoutPlan>)
data class Suggestion(val weightGrams: Int?, val seconds: Int, val increased: Boolean = false, val previous: List<SetResult> = emptyList())

fun kilograms(grams: Int?): String = grams?.let { BigDecimal(it).movePointLeft(3).stripTrailingZeros().toPlainString().replace('.', ',') } ?: ""
fun parseKilograms(text: String): Int? = runCatching {
    BigDecimal(text.trim().replace(',', '.')).movePointRight(3).intValueExact().takeIf { it in 0..2_000_000 }
}.getOrNull()
fun clockText(seconds: Long): String = "%02d:%02d".format(seconds.coerceAtLeast(0) / 60, seconds.coerceAtLeast(0) % 60)
