package com.example.gymtracker.ui

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.AnnotatedString
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.gymtracker.domain.*

fun exerciseLoadText(exercise: Exercise): String {
    val kg = if (exercise.weighted) exercise.weightGrams?.let { "${kilograms(it)} kg" } ?: "Ciężar nieustalony" else null
    return (listOfNotNull(kg) + exercise.extraLoads.labels()).joinToString(" · ").ifEmpty { "Bez dodatkowego ciężaru" }
}

private fun PreviousExercise.stepResultText(step: Step): String {
    val side = when (step.side) { Side.LEFT -> "L: "; Side.RIGHT -> "P: "; Side.BOTH -> "" }
    return side + resultText(session.results[step.id], exercise)
}

internal fun previousSeriesText(previous: PreviousExercise, current: Step): AnnotatedString = buildAnnotatedString {
    val results = previous.steps.map { previous.session.results[it.id] }
    val simpleReps = previous.exercise.mode == ExerciseMode.REPS && previous.steps.all { it.side == Side.BOTH } &&
        results.all { it?.status == ResultStatus.RECORDED && it.reps != null } &&
        (!previous.exercise.weighted || results.distinctBy { it?.weightGrams }.size == 1)
    append("Ostatnio ${dateText(previous.session.startedAt, "d MMM")}: ")
    var lastSet: Int? = null
    previous.steps.forEachIndexed { index, step ->
        if (simpleReps) {
            if (index > 0) append(" / ")
        } else if (lastSet != step.set) {
            if (index > 0) append("  •  ")
            append("${step.set + 1}. ")
        } else append("  /  ")
        val start = length
        append(if (simpleReps) results[index]?.reps.toString() else previous.stepResultText(step))
        if (step.set == current.set && step.side == current.side) {
            addStyle(SpanStyle(fontWeight = FontWeight.Bold, color = TextColor), start, length)
        }
        lastSet = step.set
    }
    if (simpleReps) {
        append(" powt.")
        if (previous.exercise.weighted) {
            append(results.firstOrNull()?.weightGrams?.let { " · ${kilograms(it)} kg" } ?: " · ciężar nieznany")
        }
    }
}

@Composable internal fun PreviousSeriesLine(previous: PreviousExercise?, current: Step, modifier: Modifier = Modifier) {
    val label = remember(previous, current.set, current.side) {
        previous?.let { previousSeriesText(it, current) } ?: AnnotatedString(previousWorkoutDateText(null))
    }
    val scroll = if (previous == null) Modifier else Modifier.heightIn(max = 64.dp).verticalScroll(rememberScrollState())
    Text(label, modifier.then(scroll), color = Muted, fontSize = 16.sp, lineHeight = 21.sp)
}

@Composable fun PreviousWorkoutSummary(exercise: Exercise, history: List<WorkoutSession>, modifier: Modifier = Modifier) {
    val previous = remember(exercise.entryId, exercise.exerciseId, exercise.mode, history) { ExerciseHistory.latest(exercise, history) }
    PreviousWorkoutSummary(previous, modifier)
}

internal fun previousWorkoutDateText(previous: PreviousExercise?): String =
    if (previous == null) "Ostatni trening: brak historii"
    else "Ostatni trening · ${dateText(previous.session.startedAt, "d MMM yyyy")}"

@Composable internal fun PreviousWorkoutSummary(previous: PreviousExercise?, modifier: Modifier = Modifier, compact: Boolean = false) {
    val style = if (compact) MaterialTheme.typography.bodySmall else MaterialTheme.typography.bodyMedium
    Column(modifier, verticalArrangement = Arrangement.spacedBy(if (compact) 2.dp else 4.dp)) {
        Text(previousWorkoutDateText(previous), fontFamily = FontFamily.Monospace, color = Muted, style = style)
        previous?.steps?.groupBy { it.set }?.forEach { (set, steps) ->
            Text("${set + 1}. ${steps.joinToString("  /  ", transform = previous::stepResultText)}", fontFamily = FontFamily.Monospace, color = TextColor, style = style)
        }
    }
}
