package com.example.gymtracker.ui

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Edit
import androidx.compose.material.icons.rounded.Info
import androidx.compose.material.icons.rounded.Timer
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import com.example.gymtracker.domain.*

@Composable fun ExerciseRestSettings(exercise: Exercise, enabled: Boolean, onChange: (Int, Int) -> Unit) {
    var editing by rememberSaveable(exercise.entryId) { mutableStateOf<Boolean?>(null) }
    listOf(false, true).forEach { after ->
        val seconds = if (after) exercise.restAfter() else exercise.restSeconds
        Surface(onClick = { editing = after }, enabled = enabled, color = Ink, shape = RoundedCornerShape(12.dp),
            modifier = Modifier.fillMaxWidth().testTag("${if (after) "exercise" else "set"}-rest-${exercise.entryId}")) {
            Row(Modifier.padding(12.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                Icon(Icons.Rounded.Timer, null, tint = Accent)
                Column(Modifier.weight(1f)) {
                    Text(if (after) "Przerwa przed następnym ćwiczeniem" else "Przerwa między seriami", style = MaterialTheme.typography.bodyMedium)
                    Text(if (seconds == 0) "Bez przerwy" else "$seconds s · ${clockText(seconds.toLong())}", color = Accent, fontFamily = FontFamily.Monospace)
                }
                Icon(Icons.Rounded.Edit, "Ustaw przerwę", tint = Muted)
            }
        }
    }
    editing?.let { after ->
        WorkoutRestDialog(if (after) exercise.restAfter() else exercise.restSeconds, busy = !enabled,
            onDismiss = { editing = null }, onSave = { seconds ->
                onChange(if (after) exercise.restSeconds else seconds, if (after) seconds else exercise.restAfter())
                editing = null
            }, exerciseName = exercise.name, betweenExercises = after, tagPrefix = "exercise-rest", duringWorkout = false)
    }
}

@Composable fun WorkoutRestDialog(seconds: Int, busy: Boolean, onDismiss: () -> Unit, onSave: (Int) -> Unit,
    exerciseName: String = "", betweenExercises: Boolean = false, tagPrefix: String = "workout-rest", duringWorkout: Boolean = true, onTypeChange: ((Boolean) -> Unit)? = null) {
    var value by rememberSaveable(betweenExercises, exerciseName) { mutableStateOf(seconds.toString()) }
    val parsed = value.toIntOrNull()?.takeIf { it in 0..3600 }
    AlertDialog(onDismissRequest = onDismiss, title = { Text(if (betweenExercises) "Przerwa między ćwiczeniami" else "Przerwa między seriami") }, text = {
        Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
            if (onTypeChange != null) Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                listOf(false, true).forEach { after ->
                    FilterChip(betweenExercises == after, { onTypeChange(after) },
                        label = { Text(if (after) "Między ćwiczeniami" else "Między seriami") })
                }
            }
            if (exerciseName.isNotBlank()) Text(exerciseName, color = Accent)
            OutlinedTextField(value, { value = it }, Modifier.fillMaxWidth().testTag("$tagPrefix-seconds"),
                label = { Text("Czas (s)") }, singleLine = true,
                textStyle = LocalTextStyle.current.copy(fontFamily = FontFamily.Monospace), keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number), isError = parsed == null,
                supportingText = if (parsed == null) { { Text("Wpisz liczbę od 0 do 3600.") } } else null)
            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                OutlinedButton({ value = ((parsed ?: seconds) - 5).coerceAtLeast(0).toString() },
                    Modifier.weight(1f).testTag("decrease-rest-duration"), enabled = !busy) { Text("−5 s") }
                OutlinedButton({ value = ((parsed ?: seconds) + 5).coerceAtMost(3600).toString() },
                    Modifier.weight(1f).testTag("increase-rest-duration"), enabled = !busy) { Text("+5 s") }
            }
        }
    }, confirmButton = {
        TextButton({ parsed?.let(onSave) }, enabled = !busy && parsed != null,
            modifier = Modifier.testTag("save-$tagPrefix")) { Text(if (duringWorkout) "Zapisz na stałe" else "Zapisz") }
    }, dismissButton = { TextButton(onDismiss) { Text("Anuluj") } })
}

fun workoutDurationText(seconds: Long): String {
    val minutes = (seconds + 59) / 60
    return when {
        minutes < 60 -> "$minutes min"
        minutes % 60 == 0L -> "${minutes / 60} godz."
        else -> "${minutes / 60} godz. ${minutes % 60} min"
    }
}

@Composable fun WorkoutDurationSummary(duration: WorkoutDuration) {
    var details by rememberSaveable { mutableStateOf(false) }
    Row(Modifier.fillMaxWidth().testTag("workout-duration"), verticalAlignment = Alignment.CenterVertically) {
        Column(Modifier.weight(1f)) {
            Text("Szacowany czas treningu", color = Muted, style = MaterialTheme.typography.bodyMedium)
            Text("Około ${workoutDurationText(duration.totalSeconds)}", style = MaterialTheme.typography.titleLarge, fontFamily = FontFamily.Monospace, color = Accent)
        }
        IconButton({ details = true }) { Icon(Icons.Rounded.Info, "Jak obliczono czas?", tint = Muted) }
    }
    if (details) AlertDialog(onDismissRequest = { details = false }, title = { Text("Szacowany czas treningu") }, text = {
        Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
            Text("Ćwiczenia i rozgrzewka: ${workoutDurationText(duration.workSeconds)}")
            Text("Przerwy: ${workoutDurationText(duration.restSeconds)}")
            if (duration.estimatedRepSets > 0) Text("Domyślny czas serii na powtórzenia to ${WorkoutPreparation.REP_SET_ESTIMATE_SECONDS} s. Po tym czasie alarm przypomina o zapisie coraz częściej, aż do jednego sygnału na sekundę.")
            if (duration.estimatedChecklistSteps > 0) Text("Ćwiczenia odhaczane: przyjęto ${WorkoutPreparation.CHECKLIST_ESTIMATE_SECONDS} s na punkt.")
            Text("Czas nie obejmuje dodatkowych pauz ani oczekiwania na potwierdzenie.", color = Muted)
        }
    }, confirmButton = { TextButton({ details = false }) { Text("Zamknij") } })
}
