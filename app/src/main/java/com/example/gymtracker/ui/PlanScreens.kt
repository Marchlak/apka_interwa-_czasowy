package com.example.gymtracker.ui

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowForward
import androidx.compose.material.icons.rounded.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.Saver
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.gymtracker.data.AppData
import com.example.gymtracker.domain.*
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.Json
import java.util.Calendar

val NullablePlanSaver = Saver<WorkoutPlan?, String>(save = { it?.let { plan -> Json.encodeToString(plan) } ?: "" }, restore = { if (it.isEmpty()) null else Json.decodeFromString(it) })
val PlanSaver = Saver<WorkoutPlan, String>(save = { Json.encodeToString(it) }, restore = { Json.decodeFromString(it) })

@Composable fun PlansScreen(data: AppData, busy: Boolean, onPlan: (WorkoutPlan) -> Unit, onStart: (WorkoutPlan) -> Unit, onResume: () -> Unit,
    onFinish: (String) -> Unit, onNew: () -> Unit) {
    val active = data.active
    var finish by rememberSaveable(active?.id) { mutableStateOf(false) }
    val day = Calendar.getInstance().get(Calendar.DAY_OF_WEEK)
    val recommended = data.plans.getOrNull(when (day) { Calendar.TUESDAY -> 1; Calendar.FRIDAY -> 2; Calendar.SATURDAY -> 3; else -> 0 }) ?: data.plans.firstOrNull()
    Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState()), verticalArrangement = Arrangement.spacedBy(20.dp)) {
        Spacer(Modifier.height(6.dp))
        Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
            Icon(Icons.Rounded.GraphicEq, null, tint = Accent, modifier = Modifier.size(25.dp))
            Text("INTERWAŁ", Modifier.padding(start = 9.dp).weight(1f), fontWeight = FontWeight.ExtraBold, letterSpacing = 2.sp, fontSize = 16.sp)
        }
        if (active != null) {
            Panel(color = Accent, modifier = Modifier.fillMaxWidth()) {
                Eyebrow("Trening w toku", Ink)
                Text(active.plan.name, color = Ink, style = MaterialTheme.typography.headlineMedium)
                active.exercise()?.let { Text(it.name, color = Ink) }
                Button(onResume, Modifier.fillMaxWidth().height(52.dp), colors = ButtonDefaults.buttonColors(containerColor = Ink, contentColor = Accent), shape = RoundedCornerShape(16.dp)) {
                    Text("Wróć do treningu", Modifier.weight(1f)); Icon(Icons.Rounded.PlayArrow, null)
                }
                TextButton({ finish = true }, Modifier.fillMaxWidth().heightIn(min = 48.dp).testTag("finish-active-workout"),
                    enabled = !busy, colors = ButtonDefaults.textButtonColors(contentColor = Ink)) {
                    Icon(Icons.Rounded.Stop, null, Modifier.size(20.dp))
                    Text("Zakończ trening", Modifier.padding(start = 8.dp))
                }
            }
        } else if (recommended != null) {
            val prepared = remember(recommended, data.history, data.preparedWeights) {
                WorkoutPreparation.prepare(recommended, data.history, data.preparedWeights)
            }
            Panel(color = Accent, modifier = Modifier.fillMaxWidth()) {
                Text(recommended.name, style = MaterialTheme.typography.headlineLarge, color = Ink)
                Text("${recommended.exercises.count { it.mode != ExerciseMode.NOTE && !it.isWarmup }} ćwiczeń", color = Ink, style = MaterialTheme.typography.bodyMedium)
                Button({ onStart(prepared) }, Modifier.fillMaxWidth().height(52.dp), enabled = !busy && prepared.exercises.isNotEmpty(), colors = ButtonDefaults.buttonColors(containerColor = Ink, contentColor = Accent), shape = RoundedCornerShape(16.dp)) {
                    Text(startLabel(prepared), Modifier.weight(1f)); Icon(Icons.AutoMirrored.Rounded.ArrowForward, null)
                }
            }
        }
        Panel(Modifier.fillMaxWidth()) {
            Text("${data.history.size}", fontSize = 28.sp, fontWeight = FontWeight.Bold)
            Eyebrow("Treningów")
        }
        Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
            Text("Plany", style = MaterialTheme.typography.titleLarge, modifier = Modifier.weight(1f))
            TextButton(onNew) { Icon(Icons.Rounded.Add, null, Modifier.size(18.dp)); Text(" Nowy") }
        }
        data.plans.forEachIndexed { index, plan ->
            Surface(Modifier.fillMaxWidth().clickable { onPlan(plan) }, color = CardColor, shape = RoundedCornerShape(22.dp), border = BorderStroke(1.dp, Edge)) {
                Row(Modifier.padding(18.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(16.dp)) {
                    Text("%02d".format(index + 1), color = Accent, fontSize = 21.sp, fontWeight = FontWeight.Light)
                    Column(Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(5.dp)) {
                        Text(plan.name, style = MaterialTheme.typography.titleLarge)
                        Text(plan.subtitle, color = Muted, style = MaterialTheme.typography.bodyMedium)
                        Text("${plan.exercises.size} pozycji · ${plan.exercises.sumOf { it.sets }} serii", color = Muted, fontSize = 12.sp)
                    }
                    Icon(Icons.Rounded.ChevronRight, "Otwórz plan", tint = Muted)
                }
            }
        }
        if (data.plans.isEmpty()) Text("Brak planów", color = Muted)
        Spacer(Modifier.height(10.dp))
    }
    if (finish && active != null) FinishWorkoutDialog(busy, onDismiss = { finish = false }, onFinish = {
        finish = false
        onFinish(active.id)
    })
}

private fun startLabel(plan: WorkoutPlan) = if (plan.missingWeights == 0) "Rozpocznij trening" else "Uzupełnij ciężary"

@OptIn(ExperimentalLayoutApi::class)
@Composable fun PlanScreen(plan: WorkoutPlan, history: List<WorkoutSession>, preparedWeights: Map<String, PreparedWeight>, busy: Boolean, active: Boolean, onBack: () -> Unit, onStart: (WorkoutPlan) -> Unit, onSetup: () -> Unit, onEdit: () -> Unit, onCopy: () -> Unit, onDelete: () -> Unit) {
    var delete by remember { mutableStateOf(false) }
    val prepared = remember(plan, history, preparedWeights) { WorkoutPreparation.prepare(plan, history, preparedWeights) }
    Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState()), verticalArrangement = Arrangement.spacedBy(18.dp)) {
        Spacer(Modifier.height(6.dp))
        PageHeader(plan.name, plan.subtitle, onBack) { IconButton(onEdit) { Icon(Icons.Rounded.Edit, "Edytuj plan") } }
        FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) { Tag("${plan.exercises.size} pozycji"); Tag("${plan.exercises.sumOf { it.sets }} serii", Info) }
        if (plan.note.isNotBlank()) Text(plan.note, color = Muted)
        PrimaryButton(if (active) "Wróć do treningu" else startLabel(prepared),
            enabled = !busy && (active || prepared.exercises.isNotEmpty())) { onStart(prepared) }
        if (!active && prepared.exercises.isNotEmpty() && prepared.missingWeights == 0) {
            TextButton(onClick = onSetup, enabled = !busy) { Text("Dostosuj trening") }
        }
        plan.exercises.forEachIndexed { index, exercise ->
            val suggestion = Progression.suggest(exercise, history, preparedWeights[exercise.exerciseId])
            Panel(Modifier.fillMaxWidth()) {
                Row(verticalAlignment = Alignment.Top, horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                    Text("%02d".format(index + 1), color = Muted, fontSize = 14.sp, modifier = Modifier.padding(top = 3.dp))
                    Column(Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                        Text(exercise.name, style = MaterialTheme.typography.titleMedium)
                        Text(exerciseSummary(exercise), color = Accent)
                        Text("Między seriami: ${exercise.restSeconds} s · Po ćwiczeniu: ${exercise.restAfter()} s", color = Muted, fontSize = 13.sp)
                        plan.linkedExercises(exercise).takeIf { it.isNotEmpty() }?.let { group ->
                            Text("Seria łączona: " + group.joinToString(" + ") { it.name }, color = Info)
                        }
                        Text("Obciążenie: ${exerciseLoadText(exercise.copy(weightGrams = suggestion.weightGrams))}${if (suggestion.increased && exercise.weighted) " ↑" else ""}",
                            color = Info, fontSize = 13.sp)
                        PreviousWorkoutSummary(exercise, history)
                        if (exercise.note.isNotBlank()) Text(exercise.note, color = Muted, style = MaterialTheme.typography.bodyMedium)
                        if (exercise.alternativeName != null) Text("Zamiennie: ${exercise.alternativeName}", color = Info, style = MaterialTheme.typography.bodyMedium)
                    }
                }
            }
        }
        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) { TextButton(onCopy) { Icon(Icons.Rounded.ContentCopy, null, Modifier.size(18.dp)); Text(" Kopiuj plan") }; TextButton({ delete = true }) { Text("Usuń", color = MaterialTheme.colorScheme.error) } }
        Spacer(Modifier.height(16.dp))
    }
    if (delete) AlertDialog(onDismissRequest = { delete = false }, title = { Text("Usunąć plan?") }, text = { Text("Zapisane treningi i wyniki pozostaną w historii.") }, confirmButton = { TextButton({ delete = false; onDelete() }) { Text("Usuń plan") } }, dismissButton = { TextButton({ delete = false }) { Text("Anuluj") } })
}

@Composable fun SetupScreen(plan: WorkoutPlan, history: List<WorkoutSession>, preparedWeights: Map<String, PreparedWeight>, busy: Boolean,
    onRestChange: (String, Int, Int) -> Unit, onWeightChange: (String, Int) -> Unit, onBack: () -> Unit, onStart: (WorkoutPlan) -> Unit) {
    var draft by rememberSaveable(plan.id, stateSaver = PlanSaver) {
        mutableStateOf(WorkoutPreparation.prepare(plan, history, preparedWeights))
    }
    val missing = draft.missingWeights
    val prepared = draft
    val duration = remember(prepared) { WorkoutPreparation.estimate(prepared) }
    Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState()), verticalArrangement = Arrangement.spacedBy(18.dp)) {
        Spacer(Modifier.height(6.dp))
        PageHeader("Przed startem", plan.name, onBack)
        draft.exercises.forEach { e ->
            val suggestion = Progression.suggest(e, history, preparedWeights[e.exerciseId])
            Panel(Modifier.fillMaxWidth()) {
                Text(e.name, style = MaterialTheme.typography.titleMedium)
                Text(exerciseSummary(e), color = Muted)
                if (e.alternativeName != null) OutlinedButton(onClick = {
                    val variant = e.copy(name = e.alternativeName, exerciseId = e.alternativeId ?: newId(), weighted = e.alternativeWeighted,
                        alternativeName = e.name, alternativeId = e.exerciseId, alternativeWeighted = e.weighted, weightGrams = null)
                    val recommended = Progression.suggest(variant, history, preparedWeights[variant.exerciseId])
                    draft = draft.copy(exercises = draft.exercises.map { if (it.entryId == e.entryId) variant.copy(weightGrams = recommended.weightGrams) else it })
                }) { Icon(Icons.Rounded.SwapHoriz, null); Text("Zamień na: ${e.alternativeName}", Modifier.padding(start = 8.dp)) }
                if (e.weighted) {
                    var weight by rememberSaveable(e.entryId, e.exerciseId) { mutableStateOf(kilograms(e.weightGrams)) }
                    var edited by rememberSaveable(e.entryId, e.exerciseId) { mutableStateOf(false) }
                    val enteredGrams = parseKilograms(weight)
                    val saved = enteredGrams != null && preparedWeights[e.exerciseId]?.weightGrams == enteredGrams
                    OutlinedTextField(weight, { value ->
                        weight = value
                        edited = true
                        val grams = parseKilograms(value)
                        draft = draft.copy(exercises = draft.exercises.map { if (it.entryId == e.entryId) it.copy(weightGrams = grams) else it })
                        if (grams != null) onWeightChange(e.exerciseId, grams)
                    },
                        Modifier.fillMaxWidth().testTag("prepared-weight-${e.exerciseId}"), label = { Text("Ciężar") }, suffix = { Text("kg") }, singleLine = true,
                        keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal), isError = weight.isNotEmpty() && e.weightGrams == null,
                        supportingText = { Text(when {
                            enteredGrams == null -> "Wpisz poprawny ciężar — zapisze się automatycznie."
                            saved -> "Zapisano ciężar dla tego ćwiczenia"
                            edited -> "Ciężar zapisuje się automatycznie"
                            suggestion.increased -> "↑ Cel osiągnięty. Proponowany ciężar został zwiększony."
                            suggestion.previous.isEmpty() -> "Ciężar zapisuje się po wpisaniu"
                            else -> "Podpowiedź z ostatniego treningu"
                        }) })
                } else Tag(if (e.mode == ExerciseMode.TIME) "${e.seconds} sekund" else "Bez dodatkowego ciężaru", Info)
                Text("Obciążenie: ${exerciseLoadText(e)}", color = Info)
                PreviousWorkoutSummary(e, history)
                if (e.unilateral) Text("Ten sam ciężar i cel dla obu stron.", color = Muted, fontSize = 12.sp)
                ExerciseRestSettings(e, enabled = !busy) { seconds, afterSeconds ->
                    draft = draft.copy(exercises = draft.exercises.map {
                        if (it.entryId == e.entryId) it.copy(restSeconds = seconds, restAfterSeconds = afterSeconds) else it
                    })
                    onRestChange(e.entryId, seconds, afterSeconds)
                }
                draft.linkedExercises(e).takeIf { it.isNotEmpty() }?.let { group ->
                    Text("Seria łączona: " + group.joinToString(" + ") { it.name }, color = Info)
                }
            }
        }
        WorkoutDurationSummary(duration)
        if (missing > 0) Text("Uzupełnij ciężar: jeszcze $missing ${if (missing == 1) "ćwiczenie" else "ćwiczenia"}.", color = Warning)
        PrimaryButton(if (busy) "Zapisuję…" else "Zaczynam trening", enabled = !busy && missing == 0 && draft.exercises.isNotEmpty(), icon = Icons.Rounded.PlayArrow) { onStart(prepared) }
        Spacer(Modifier.height(20.dp))
    }
}
