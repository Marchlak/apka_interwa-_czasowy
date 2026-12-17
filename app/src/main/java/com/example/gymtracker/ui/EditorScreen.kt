package com.example.gymtracker.ui

import androidx.activity.compose.BackHandler
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.Saver
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import com.example.gymtracker.domain.*
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.Json

private val ExerciseSaver = Saver<Exercise, String>(save = { Json.encodeToString(it) }, restore = { Json.decodeFromString(it) })

@Composable fun EditorScreen(plan: WorkoutPlan, onBack: () -> Unit, onSave: (WorkoutPlan) -> Unit, busy: Boolean) {
    var draft by rememberSaveable(plan.id, stateSaver = PlanSaver) { mutableStateOf(plan) }
    var editing by remember { mutableStateOf<Exercise?>(null) }
    var discard by remember { mutableStateOf(false) }
    fun back() { if (draft != plan) discard = true else onBack() }
    BackHandler { back() }
    Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState()).imePadding(), verticalArrangement = Arrangement.spacedBy(18.dp)) {
        Spacer(Modifier.height(6.dp)); PageHeader("Edytuj plan", onBack = ::back)
        OutlinedTextField(draft.name, { draft = draft.copy(name = it) }, Modifier.fillMaxWidth(), label = { Text("Nazwa planu") }, singleLine = true, isError = draft.name.isBlank())
        OutlinedTextField(draft.subtitle, { draft = draft.copy(subtitle = it) }, Modifier.fillMaxWidth(), label = { Text("Opis lub dzień tygodnia") }, singleLine = true)
        OutlinedTextField(draft.note, { draft = draft.copy(note = it) }, Modifier.fillMaxWidth(), label = { Text("Wskazówki do treningu") }, minLines = 2)
        Text("Ćwiczenia w kolejności", style = MaterialTheme.typography.titleLarge)
        draft.exercises.forEachIndexed { index, e ->
            Panel(Modifier.fillMaxWidth()) {
                Row(verticalAlignment = Alignment.CenterVertically) { Text("${index + 1}. ${e.name}", Modifier.weight(1f), style = MaterialTheme.typography.titleMedium); IconButton({ editing = e }) { Icon(Icons.Rounded.Edit, "Edytuj ${e.name}") } }
                Text(exerciseSummary(e), color = Accent, fontFamily = FontFamily.Monospace)
                if (e.group != null) Tag("Seria łączona", Warning)
                Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
                    IconButton({ val list = draft.exercises.toMutableList(); val moved = list.removeAt(index).copy(group = null); list.add(index - 1, moved); draft = draft.copy(exercises = list) }, enabled = index > 0) { Icon(Icons.Rounded.ArrowUpward, "Przenieś wyżej") }
                    IconButton({ val list = draft.exercises.toMutableList(); val moved = list.removeAt(index).copy(group = null); list.add(index + 1, moved); draft = draft.copy(exercises = list) }, enabled = index < draft.exercises.lastIndex) { Icon(Icons.Rounded.ArrowDownward, "Przenieś niżej") }
                    Spacer(Modifier.weight(1f)); TextButton({ draft = draft.copy(exercises = draft.exercises.filterNot { it.entryId == e.entryId }) }) { Text("Usuń", color = MaterialTheme.colorScheme.error) }
                }
            }
        }
        OutlinedButton({ editing = Exercise() }, Modifier.fillMaxWidth().heightIn(min = 52.dp)) { Icon(Icons.Rounded.Add, null); Text(" Dodaj ćwiczenie") }
        PrimaryButton(if (busy) "Zapisuję…" else "Zapisz plan", enabled = !busy && draft.name.isNotBlank() && draft.exercises.isNotEmpty(), icon = Icons.Rounded.Check) { onSave(draft) }
        Spacer(Modifier.height(20.dp))
    }
    editing?.let { e ->
        val index = draft.exercises.indexOfFirst { it.entryId == e.entryId }.let { if (it < 0) draft.exercises.size else it }
        val previous = draft.exercises.getOrNull(index - 1)
        ExerciseEditor(e, previous, onDismiss = { editing = null }) { updated, linkPrevious ->
            val list = draft.exercises.toMutableList()
            val grouped = if (linkPrevious && previous != null) {
                val group = previous.group ?: newId()
                list[index - 1] = previous.copy(group = group)
                updated.copy(group = group)
            } else updated.copy(group = if (e.group != null && previous?.group != e.group && list.getOrNull(index + 1)?.group == e.group) e.group else null)
            if (index == list.size) list.add(grouped) else list[index] = grouped
            // A group must contain adjacent exercises; remove orphan identifiers.
            val cleaned = list.mapIndexed { i, item ->
                if (item.group != null && list.getOrNull(i - 1)?.group != item.group && list.getOrNull(i + 1)?.group != item.group) item.copy(group = null) else item
            }
            draft = draft.copy(exercises = cleaned); editing = null
        }
    }
    if (discard) AlertDialog(onDismissRequest = { discard = false }, title = { Text("Odrzucić zmiany?") }, text = { Text("Plan nie został jeszcze zapisany.") }, confirmButton = { TextButton(onBack) { Text("Odrzuć") } }, dismissButton = { TextButton({ discard = false }) { Text("Edytuję dalej") } })
}

@OptIn(ExperimentalLayoutApi::class)
@Composable private fun ExerciseEditor(initial: Exercise, previous: Exercise?, onDismiss: () -> Unit, onSave: (Exercise, Boolean) -> Unit) {
    var e by rememberSaveable(initial.entryId, stateSaver = ExerciseSaver) { mutableStateOf(initial) }
    var sets by rememberSaveable { mutableStateOf(e.sets.toString()) }
    var targets by rememberSaveable { mutableStateOf(repetitionGoals(e, ", ")) }
    var seconds by rememberSaveable { mutableStateOf(e.seconds.toString()) }
    var rest by rememberSaveable { mutableStateOf(e.restSeconds.toString()) }
    var restAfter by rememberSaveable { mutableStateOf(e.restAfter().toString()) }
    var limit by rememberSaveable { mutableStateOf(e.repLimitSeconds.toString()) }
    var increment by rememberSaveable { mutableStateOf(kilograms(e.incrementGrams)) }
    var timeIncrement by rememberSaveable { mutableStateOf(e.incrementSeconds.toString()) }
    var weight by rememberSaveable { mutableStateOf(kilograms(e.startingWeight)) }
    var linked by rememberSaveable { mutableStateOf(previous != null && initial.group != null && previous.group == initial.group) }
    val count = sets.toIntOrNull()
    val parsedTargets = targets.split(',').map { it.trim().toIntOrNull() }
    val targetsValid = e.mode != ExerciseMode.REPS || parsedTargets.all { it != null && it in 1..999 } && (parsedTargets.size == 1 || parsedTargets.size == count)
    val valid = e.name.isNotBlank() && count != null && count in 1..20 && targetsValid &&
        seconds.toIntOrNull()?.let { it in 1..86400 } == true && rest.toIntOrNull()?.let { it in 0..3600 } == true &&
        restAfter.toIntOrNull()?.let { it in 0..3600 } == true &&
        limit.toIntOrNull()?.let { it in 0..86400 } == true && parseKilograms(increment)?.let { it in 1..100000 } == true &&
        timeIncrement.toIntOrNull()?.let { it in 1..3600 } == true && (!e.weighted || weight.isBlank() || parseKilograms(weight) != null)
    Dialog(onDismissRequest = onDismiss, properties = DialogProperties(usePlatformDefaultWidth = false)) {
        Surface(Modifier.fillMaxSize(), color = Ink) {
            Column(Modifier.fillMaxSize().safeDrawingPadding().imePadding().padding(horizontal = 22.dp).verticalScroll(rememberScrollState()), verticalArrangement = Arrangement.spacedBy(16.dp)) {
                Spacer(Modifier.height(8.dp)); PageHeader("Ćwiczenie", onBack = onDismiss)
                OutlinedTextField(e.name, { e = e.copy(name = it) }, Modifier.fillMaxWidth(), label = { Text("Nazwa ćwiczenia") }, isError = e.name.isBlank())
                FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    ExerciseMode.entries.forEach { mode -> FilterChip(e.mode == mode, { e = e.copy(mode = mode, weighted = if (mode == ExerciseMode.NOTE) false else e.weighted) }, label = { Text(when (mode) { ExerciseMode.REPS -> "Powtórzenia"; ExerciseMode.TIME -> "Na czas"; ExerciseMode.NOTE -> "Odhaczane" }) }) }
                }
                NumericField("Liczba serii (1–20)", sets, { sets = it })
                if (e.mode == ExerciseMode.REPS) {
                    OutlinedTextField(targets, { targets = it }, Modifier.fillMaxWidth(), textStyle = LocalTextStyle.current.copy(fontFamily = FontFamily.Monospace), label = { Text("Cel każdej serii") }, supportingText = { Text("Np. 8, 8, 8 lub jedna liczba dla wszystkich serii.") }, isError = !targetsValid, singleLine = true)
                    NumericField("Czas serii (s), 0 = domyślnie ${WorkoutPreparation.REP_SET_ESTIMATE_SECONDS} s", limit, { limit = it })
                }
                if (e.mode == ExerciseMode.TIME) {
                    NumericField("Czas każdej serii (sekundy)", seconds, { seconds = it })
                    NumericField("Krok zwiększenia czasu (sekundy)", timeIncrement, { timeIncrement = it })
                }
                if (e.mode != ExerciseMode.NOTE) {
                    LoadEditorButton(e.copy(weightGrams = parseKilograms(weight)), true) { changed ->
                        e = changed
                        weight = kilograms(changed.weightGrams)
                    }
                    SettingRow("Osobno lewa i prawa", "Ten sam cel i ciężar, dwa osobne wyniki", e.unilateral) { e = e.copy(unilateral = it) }
                    SettingRow("Dodatkowy ciężar", value = e.weighted) { e = e.copy(weighted = it) }
                    if (e.weighted) {
                        OutlinedTextField(weight, { weight = it }, Modifier.fillMaxWidth(), label = { Text("Ciężar początkowy (opcjonalnie)") }, suffix = { Text("kg") }, textStyle = LocalTextStyle.current.copy(fontFamily = FontFamily.Monospace), keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal), singleLine = true)
                        if (e.mode == ExerciseMode.REPS) {
                            SettingRow("Progresja ciężaru", "Podwyżka po osiągnięciu wszystkich celów", e.progression) { e = e.copy(progression = it) }
                            if (e.progression) OutlinedTextField(increment, { increment = it }, Modifier.fillMaxWidth(), label = { Text("Krok progresji") }, suffix = { Text("kg") }, textStyle = LocalTextStyle.current.copy(fontFamily = FontFamily.Monospace), keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal), singleLine = true)
                        }
                    }
                }
                HorizontalDivider(color = Edge)
                Text("Przejścia między etapami", style = MaterialTheme.typography.titleLarge)
                if (e.mode == ExerciseMode.TIME && !e.isWarmup) SettingRow("Potwierdź koniec ćwiczenia", value = e.workTransition == Transition.CONFIRM) {
                    e = e.copy(workTransition = if (it) Transition.CONFIRM else Transition.AUTO)
                }
                NumericField("Przerwa między seriami (s), 0 = bez przerwy", rest, { rest = it })
                NumericField("Przerwa przed następnym ćwiczeniem (s)", restAfter, { restAfter = it })
                Text("Każdą przerwę ustawisz osobno: 0–3600 s. W serii łączonej liczą się czasy ostatniego ćwiczenia grupy.", color = Muted, style = MaterialTheme.typography.bodyMedium)
                SettingRow("Potwierdź koniec odpoczynku", "Wyłączone: ćwiczenie startuje automatycznie", e.restTransition == Transition.CONFIRM) { e = e.copy(restTransition = if (it) Transition.CONFIRM else Transition.AUTO) }
                if (previous != null) SettingRow("Połącz z poprzednim", "${previous.name} → to ćwiczenie → odpoczynek", linked) { linked = it }
                OutlinedTextField(e.note, { e = e.copy(note = it) }, Modifier.fillMaxWidth(), label = { Text("Wskazówki") }, minLines = 2)
                if (!valid) Text("Uzupełnij poprawne wartości. Cele muszą pasować do liczby serii; ciężar i czasy nie mogą być ujemne.", color = Warning, style = MaterialTheme.typography.bodyMedium)
                PrimaryButton("Gotowe", enabled = valid, icon = Icons.Rounded.Check) {
                    val n = count!!
                    val goals = if (e.mode == ExerciseMode.REPS) if (parsedTargets.size == 1) List(n) { parsedTargets[0]!! } else parsedTargets.filterNotNull() else List(n) { 0 }
                    onSave(e.copy(sets = n, targets = goals, seconds = seconds.toInt(), restSeconds = rest.toInt(), restAfterSeconds = restAfter.toInt(), repLimitSeconds = limit.toInt(),
                        secondsEditedAt = if (seconds.toInt() != initial.seconds) System.currentTimeMillis() else initial.secondsEditedAt,
                        weightGrams = if (e.weighted) parseKilograms(weight) else null, incrementGrams = parseKilograms(increment)!!, incrementSeconds = timeIncrement.toInt()), linked)
                }
                Spacer(Modifier.height(24.dp))
            }
        }
    }
}

@Composable private fun NumericField(label: String, value: String, onChange: (String) -> Unit) {
    OutlinedTextField(value, onChange, Modifier.fillMaxWidth(), label = { Text(label) }, textStyle = LocalTextStyle.current.copy(fontFamily = FontFamily.Monospace), keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number), singleLine = true)
}
