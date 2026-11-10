package com.example.gymtracker.ui

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.example.gymtracker.domain.*

fun exerciseLoadText(exercise: Exercise): String = when {
    !exercise.weighted -> "Bez dodatkowego ciężaru"
    exercise.weightGrams == null -> "Ciężar nieustalony"
    else -> "${kilograms(exercise.weightGrams)} kg"
}

fun previousSetText(previous: PreviousExercise?, set: Int, side: Side): String {
    if (previous == null) return "Ostatni trening: brak historii"
    val label = "Ostatnio ${dateText(previous.session.startedAt, "d MMM")}: "
    if (previous.step(set, side) == null) return label + "brak zapisu tej serii lub strony"
    return label + resultText(previous.result(set, side), previous.exercise)
}

@Composable fun PreviousWorkoutSummary(exercise: Exercise, history: List<WorkoutSession>, modifier: Modifier = Modifier) {
    val previous = remember(exercise.entryId, exercise.exerciseId, exercise.mode, history) { ExerciseHistory.latest(exercise, history) }
    Column(modifier, verticalArrangement = Arrangement.spacedBy(4.dp)) {
        Text(if (previous == null) "Ostatni trening: brak historii" else "Ostatni trening · ${dateText(previous.session.startedAt, "d MMM yyyy")}",
            color = Muted, style = MaterialTheme.typography.bodyMedium)
        previous?.steps?.groupBy { it.set }?.forEach { (set, steps) ->
            val results = steps.joinToString("  /  ") { step ->
                val side = when (step.side) { Side.LEFT -> "L: "; Side.RIGHT -> "P: "; Side.BOTH -> "" }
                side + resultText(previous.session.results[step.id], previous.exercise)
            }
            Text("${set + 1}. $results", color = TextColor, style = MaterialTheme.typography.bodyMedium)
        }
    }
}
