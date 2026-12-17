package com.example.gymtracker.ui

import androidx.compose.ui.text.style.TextAlign
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.relocation.BringIntoViewRequester
import androidx.compose.foundation.relocation.bringIntoViewRequester
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardActions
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
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.Modifier
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.layout.onPlaced
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.stateDescription
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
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
    onFinish: (String) -> Unit, onNew: () -> Unit, today: Long = System.currentTimeMillis(),
    onLoadChange: (String, Exercise) -> Unit = { _, _ -> }) {
    val active = data.active
    var finish by rememberSaveable(active?.id) { mutableStateOf(false) }
    val day = Calendar.getInstance().apply { timeInMillis = today }.get(Calendar.DAY_OF_WEEK)
    val recommended = data.plans.getOrNull(when (day) { Calendar.TUESDAY -> 1; Calendar.FRIDAY -> 2; Calendar.SATURDAY -> 3; else -> 0 }) ?: data.plans.firstOrNull()
    val featured = active?.plan ?: recommended
    Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState())) {
        PageHeader("Plany") { TextButton(onNew) { Icon(Icons.Rounded.Add, null, Modifier.size(18.dp)); Text(" Nowy") } }
        val ordered = listOfNotNull(featured) + data.plans.filterNot { it.id == featured?.id }
        ordered.forEach { plan -> key(plan.id) {
            val isFeatured = plan.id == featured?.id
            val running = plan.id == active?.plan?.id
            var expanded by rememberSaveable(isFeatured) { mutableStateOf(isFeatured) }
            val toggle = if (expanded) "Zwiń" else "Rozwiń"
            HorizontalDivider(color = CardColor)
            Row(Modifier.fillMaxWidth().testTag("toggle-plan-${plan.id}")
                .clickable(onClickLabel = "$toggle trening") { expanded = !expanded }
                .semantics { stateDescription = if (expanded) "Rozwinięty" else "Zwinięty" }
                .heightIn(min = 52.dp).padding(horizontal = 16.dp, vertical = 8.dp),
                verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                Column(Modifier.weight(1f)) {
                    if (isFeatured) ColumnLabel(if (running) "TRENING W TOKU" else "DZIŚ · ${dateText(today, "EEEE").uppercase()}")
                    Text(plan.name, fontWeight = FontWeight.Bold, fontSize = if (isFeatured) 22.sp else 16.sp)
                    val weekday = plan.subtitle.substringBefore(" · ").takeIf { " · " in plan.subtitle }
                    Figures(listOfNotNull(weekday?.takeUnless { isFeatured }, setCountText(plan.exercises.sumOf { it.sets })).joinToString(" · "), size = 12, color = Muted)
                }
                Icon(if (expanded) Icons.Rounded.ExpandLess else Icons.Rounded.ExpandMore, null, tint = Muted)
            }
            if (expanded) {
                val prepared = remember(plan, data.history, data.preparedWeights, running) {
                    if (running) plan else WorkoutPreparation.prepare(plan, data.history, data.preparedWeights)
                }
                val minutes = remember(prepared) { (WorkoutPreparation.estimate(prepared).totalSeconds + 59) / 60 }
                Row(Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 4.dp),
                    verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    Figures("~$minutes min", Modifier.weight(1f), size = 12, color = Muted)
                    if (data.plans.any { it.id == plan.id }) TextButton({ onPlan(plan) },
                        Modifier.testTag("plan-details-${plan.id}")) { Text("Szczegóły") }
                    if (active == null || running) Button({ if (running) onResume() else onStart(prepared) },
                        modifier = Modifier.testTag("plan-start-${plan.id}"),
                        enabled = !busy && prepared.exercises.isNotEmpty(),
                        shape = RoundedCornerShape(14.dp), contentPadding = PaddingValues(horizontal = 12.dp)) {
                        val incomplete = !running && prepared.missingWeights.isNotEmpty()
                        if (!incomplete) Icon(Icons.Rounded.PlayArrow, null, Modifier.size(18.dp))
                        Text(when {
                            running -> "Wróć do treningu"
                            incomplete -> "Uzupełnij ciężary"
                            else -> "Start"
                        })
                    }
                }
                if (running) TextButton({ finish = true }, Modifier.testTag("finish-active-workout"), enabled = !busy) { Text("Zakończ trening") }
                PlanExerciseTable(plan, prepared, data, busy, onLoadChange)
            }
        } }
        HorizontalDivider(color = CardColor)
        if (data.plans.isEmpty()) Text("Brak planów", Modifier.padding(16.dp), color = Muted)
    }
    if (finish && active != null) FinishWorkoutDialog(busy, onDismiss = { finish = false }, onFinish = {
        finish = false
        onFinish(active.id)
    })
}

@Composable private fun PlanExerciseTable(plan: WorkoutPlan, prepared: WorkoutPlan, data: AppData, busy: Boolean,
    onLoadChange: (String, Exercise) -> Unit) {
    var editing by rememberSaveable(plan.id) { mutableStateOf<String?>(null) }
    val canEdit = data.active == null
    if (canEdit && editing != null) {
        prepared.exercises.find { it.entryId == editing }?.let { exercise ->
            LoadDialog(exercise, dismiss = { editing = null }) { updated ->
                editing = null
                onLoadChange(plan.id, updated)
            }
        }
    }
    HorizontalDivider(color = CardColor)
    Row(Modifier.padding(horizontal = 16.dp, vertical = 5.dp)) {
        ColumnLabel("ĆWICZENIE", Modifier.weight(1f))
        ColumnLabel("SERIE", Modifier.width(50.dp), TextAlign.End)
        ColumnLabel("KG", Modifier.width(86.dp), TextAlign.End)
    }
    prepared.exercises.forEachIndexed { i, exercise ->
        val original = plan.exercises[i]
        val raised = remember(original, data.history, data.preparedWeights) {
            Progression.suggest(original, data.history, data.preparedWeights[exercise.exerciseId]).increased
        }
        HorizontalDivider(color = CardColor)
        Row(Modifier.fillMaxWidth().heightIn(min = 36.dp).padding(horizontal = 16.dp), verticalAlignment = Alignment.CenterVertically) {
            if (prepared.linkedExercises(exercise).isNotEmpty()) Icon(Icons.Rounded.Link, "Seria łączona", Modifier.padding(end = 4.dp).size(14.dp), tint = Warning)
            Text(exercise.name, Modifier.weight(1f), fontSize = 14.sp, lineHeight = 17.sp)
            Figures(scheme(exercise), Modifier.width(50.dp), 13, Muted, align = TextAlign.End)
            val kg = when {
                !exercise.requiresWeight -> "—"
                exercise.weightGrams == null -> "Wpisz"
                else -> kilograms(exercise.weightGrams) + if (raised) "↑" else ""
            }
            if (canEdit && exercise.requiresWeight) {
                Row(Modifier.width(86.dp).heightIn(min = 48.dp)
                    .clickable(enabled = !busy, onClickLabel = "Zmień ciężar") { editing = exercise.entryId }
                    .testTag("plan-load-${exercise.entryId}"),
                    verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.End) {
                    Figures(kg, size = 13, color = if (raised) Success else Accent)
                    Spacer(Modifier.width(5.dp))
                    Icon(Icons.Rounded.Edit, "Edytuj ciężar ćwiczenia ${exercise.name}", Modifier.size(16.dp), tint = Accent)
                }
            } else {
                Figures(kg, Modifier.width(86.dp), 13, Muted, align = TextAlign.End)
            }
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable fun PlanScreen(plan: WorkoutPlan, history: List<WorkoutSession>, preparedWeights: Map<String, PreparedWeight>, busy: Boolean, active: Boolean, onBack: () -> Unit, onStart: (WorkoutPlan) -> Unit, onSetup: () -> Unit, onEdit: () -> Unit, onCopy: () -> Unit, onDelete: () -> Unit, onLoadChange: (Exercise) -> Unit) {
    var delete by remember { mutableStateOf(false) }
    val prepared = remember(plan, history, preparedWeights) { WorkoutPreparation.prepare(plan, history, preparedWeights) }
    Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState()), verticalArrangement = Arrangement.spacedBy(18.dp)) {
        Spacer(Modifier.height(6.dp))
        PageHeader(plan.name, plan.subtitle, onBack) { IconButton(onEdit) { Icon(Icons.Rounded.Edit, "Edytuj plan") } }
        FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) { Tag("${plan.exercises.size} pozycji"); Tag("${plan.exercises.sumOf { it.sets }} serii", Info) }
        if (plan.note.isNotBlank()) Text(plan.note, color = Muted)
        PrimaryButton(when {
            active -> "Wróć do treningu"
            prepared.missingWeights.isNotEmpty() -> "Uzupełnij ciężary"
            else -> "Rozpocznij trening"
        },
            enabled = !busy && (active || prepared.exercises.isNotEmpty())) { onStart(prepared) }
        if (!active && prepared.exercises.isNotEmpty()) {
            TextButton(onClick = onSetup, enabled = !busy) { Text("Dostosuj trening") }
        }
        plan.exercises.forEachIndexed { index, exercise ->
            val suggestion = Progression.suggest(exercise, history, preparedWeights[exercise.exerciseId])
            Panel(Modifier.fillMaxWidth()) {
                Row(verticalAlignment = Alignment.Top, horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                    Text("%02d".format(index + 1), color = Muted, fontSize = 14.sp, modifier = Modifier.padding(top = 3.dp))
                    Column(Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                        Text(exercise.name, style = MaterialTheme.typography.titleMedium)
                        Text(exerciseSummary(exercise), color = Accent, fontFamily = FontFamily.Monospace)
                        Text("Między seriami: ${exercise.restSeconds} s · Po ćwiczeniu: ${exercise.restAfter()} s", color = Muted, fontSize = 13.sp, fontFamily = FontFamily.Monospace)
                        plan.linkedExercises(exercise).takeIf { it.isNotEmpty() }?.let { group ->
                            Text("Seria łączona: " + group.joinToString(" + ") { it.name }, color = Warning)
                        }
                        Text("Obciążenie: ${exerciseLoadText(exercise.copy(weightGrams = suggestion.weightGrams))}${if (suggestion.increased && exercise.weighted) " ↑" else ""}",
                            color = Info, fontSize = 13.sp)
                        LoadEditorButton(exercise.copy(weightGrams = suggestion.weightGrams), !busy, onLoadChange)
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
    onRestChange: (String, Int, Int) -> Unit, onWeightChange: (String, Int) -> Unit, onBack: () -> Unit, onStart: (WorkoutPlan) -> Unit,
    onLoadChange: (Exercise) -> Unit = {}, initialWeightEntryId: String? = null) {
    var draft by rememberSaveable(plan.id, stateSaver = PlanSaver) {
        mutableStateOf(WorkoutPreparation.prepare(plan, history, preparedWeights))
    }
    val invalidWeights = draft.missingWeights
    var focusEntryId by remember(plan.id) { mutableStateOf(initialWeightEntryId) }
    val duration = remember(draft) { WorkoutPreparation.estimate(draft) }
    Column(Modifier.fillMaxSize().imePadding().verticalScroll(rememberScrollState()), verticalArrangement = Arrangement.spacedBy(18.dp)) {
        Spacer(Modifier.height(6.dp))
        PageHeader("Przed startem", plan.name, onBack)
        draft.exercises.forEach { e ->
            val suggestion = Progression.suggest(e, history, preparedWeights[e.exerciseId])
            Panel(Modifier.fillMaxWidth()) {
                Text(e.name, style = MaterialTheme.typography.titleMedium)
                Text(exerciseSummary(e), color = Muted, fontFamily = FontFamily.Monospace)
                if (e.alternativeName != null) OutlinedButton(onClick = {
                    val variant = e.copy(name = e.alternativeName, exerciseId = e.alternativeId ?: newId(), weighted = e.alternativeWeighted,
                        alternativeName = e.name, alternativeId = e.exerciseId, alternativeWeighted = e.weighted,
                        extraLoads = e.alternativeLoads, alternativeLoads = e.extraLoads, weightGrams = null)
                    val recommended = Progression.suggest(variant, history, preparedWeights[variant.exerciseId])
                    draft = draft.copy(exercises = draft.exercises.map { if (it.entryId == e.entryId) variant.copy(weightGrams = recommended.weightGrams) else it })
                }) { Icon(Icons.Rounded.SwapHoriz, null); Text("Zamień na: ${e.alternativeName}", Modifier.padding(start = 8.dp)) }
                var loadRevision by rememberSaveable(e.entryId, e.exerciseId) { mutableIntStateOf(0) }
                LoadEditorButton(e, !busy) { changed ->
                    onLoadChange(changed)
                    draft = draft.copy(exercises = draft.exercises.map { if (it.entryId == e.entryId) changed else it })
                    loadRevision++
                }
                if (e.requiresWeight) {
                    val focus = remember(e.entryId) { FocusRequester() }
                    val reveal = remember(e.entryId) { BringIntoViewRequester() }
                    var placed by remember(e.entryId) { mutableStateOf(false) }
                    if (focusEntryId == e.entryId && placed) LaunchedEffect(e.entryId) {
                        focus.requestFocus()
                        try {
                            reveal.bringIntoView()
                        } finally {
                            if (focusEntryId == e.entryId) focusEntryId = null
                        }
                    }
                    var weight by rememberSaveable(e.entryId, e.exerciseId, loadRevision) { mutableStateOf(kilograms(e.weightGrams)) }
                    var edited by rememberSaveable(e.entryId, e.exerciseId) { mutableStateOf(false) }
                    val enteredGrams = parseKilograms(weight)
                    val nextMissing = invalidWeights.firstOrNull { it.entryId != e.entryId }
                    val saved = enteredGrams != null && preparedWeights[e.exerciseId]?.weightGrams == enteredGrams
                    OutlinedTextField(weight, { value ->
                        weight = value
                        edited = true
                        val grams = parseKilograms(value)
                        draft = draft.copy(exercises = draft.exercises.map { if (it.entryId == e.entryId) it.copy(weightGrams = grams) else it })
                        if (grams != null) onWeightChange(e.exerciseId, grams)
                    },
                        Modifier.fillMaxWidth().onPlaced { placed = true }.focusRequester(focus)
                            .bringIntoViewRequester(reveal).testTag("prepared-weight-${e.exerciseId}"),
                        label = { Text("Ciężar") }, suffix = { Text("kg") }, singleLine = true,
                        textStyle = LocalTextStyle.current.copy(fontFamily = FontFamily.Monospace),
                        keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal,
                            imeAction = if (nextMissing != null) ImeAction.Next else ImeAction.Done),
                        keyboardActions = KeyboardActions(onNext = {
                            if (enteredGrams != null) focusEntryId = nextMissing?.entryId
                        }),
                        isError = weight.isNotEmpty() && e.weightGrams == null,
                        supportingText = { Text(when {
                            weight.isBlank() -> "Wpisz ciężar dla ćwiczenia „${e.name}”. Możesz wpisać 0 kg."
                            enteredGrams == null -> "Wpisz poprawną liczbę kilogramów."
                            saved -> "Zapisano ciężar dla tego ćwiczenia"
                            edited -> "Ciężar zapisuje się automatycznie"
                            suggestion.increased -> "↑ Cel osiągnięty. Proponowany ciężar został zwiększony."
                            suggestion.previous.isEmpty() -> "Ciężar zapisuje się po wpisaniu"
                            else -> "Podpowiedź z ostatniego treningu"
                        }) })
                } else if (e.mode == ExerciseMode.TIME) Tag("${e.seconds} sekund", Info)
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
                    Text("Seria łączona: " + group.joinToString(" + ") { it.name }, color = Warning)
                }
            }
        }
        WorkoutDurationSummary(duration)
        invalidWeights.forEach { exercise ->
            TextButton(onClick = { focusEntryId = exercise.entryId }) {
                Text("Popraw pole „Ciężar” · ${exercise.name}", color = Warning)
            }
        }
        val missing = invalidWeights.firstOrNull()
        PrimaryButton(when {
            busy -> "Zapisuję…"
            missing != null -> "Uzupełnij ciężary"
            else -> "Zaczynam trening"
        }, enabled = !busy && draft.exercises.isNotEmpty(),
            icon = if (missing == null) Icons.Rounded.PlayArrow else Icons.Rounded.Edit) {
            if (missing != null) focusEntryId = missing.entryId else onStart(draft)
        }
        Spacer(Modifier.height(20.dp))
    }
}
