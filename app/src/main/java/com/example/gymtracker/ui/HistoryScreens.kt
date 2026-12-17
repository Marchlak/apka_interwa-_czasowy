package com.example.gymtracker.ui

import android.os.SystemClock
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.ui.Alignment
import androidx.compose.ui.draw.clip
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.gymtracker.data.AppPreferences
import com.example.gymtracker.domain.*

@Composable fun HistoryScreen(history: List<WorkoutSession>, preparedWeights: Map<String, PreparedWeight>, onSession: (WorkoutSession) -> Unit) {
    var tab by rememberSaveable { mutableIntStateOf(0) }
    var fullPreview by rememberSaveable(history.firstOrNull()?.id) { mutableStateOf(false) }
    var selected by rememberSaveable { mutableStateOf<String?>(null) }
    Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState())) {
        PageHeader("Historia")
        Row(Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 6.dp)
            .border(1.dp, Edge, RoundedCornerShape(10.dp)).clip(RoundedCornerShape(10.dp))) {
            listOf("Treningi", "Progres ćwiczeń").forEachIndexed { i, label ->
                Box(Modifier.weight(1f).heightIn(min = 34.dp).background(if (tab == i) CardColor else Ink)
                    .selectable(tab == i, role = Role.Tab) { tab = i }, contentAlignment = Alignment.Center) {
                    Text(label, color = if (tab == i) TextColor else Muted, fontWeight = FontWeight.Bold, fontSize = 13.sp)
                }
            }
        }
        if (history.isEmpty()) Text("Brak zapisanych treningów", Modifier.padding(16.dp), color = Muted)
        else if (tab == 0) history.forEachIndexed { index, session ->
            val total = session.steps.count { it.kind == StepKind.WORK }
            val recorded = session.results.values.count { it.status == ResultStatus.RECORDED }
            val missing = total - recorded
            HorizontalDivider(color = CardColor)
            Row(Modifier.fillMaxWidth().background(if (index == 0) Mantle else Ink).clickable { onSession(session) }
                .heightIn(min = if (index == 0) 44.dp else 40.dp).padding(horizontal = 16.dp), verticalAlignment = Alignment.CenterVertically) {
                Figures(dateText(session.startedAt, "dd.MM"), Modifier.width(56.dp), 13, Muted)
                Column(Modifier.weight(1f).padding(vertical = 4.dp)) {
                    Text(session.plan.name, fontWeight = FontWeight.Bold, fontSize = 16.sp)
                    Figures(if (missing > 0) "$missing bez wyniku" else setCountText(total), size = 12, color = if (missing > 0) Warning else Muted)
                }
                if (index == 0) IconButton({ fullPreview = !fullPreview }, Modifier.size(28.dp)) {
                    Icon(if (fullPreview) Icons.Rounded.ExpandLess else Icons.Rounded.ExpandMore,
                        if (fullPreview) "Zwiń listę ćwiczeń" else "Wszystkie ćwiczenia", Modifier.size(18.dp), tint = Muted)
                } else Icon(Icons.Rounded.ChevronRight, "Szczegóły", Modifier.size(20.dp), tint = Muted)
            }
            if (index == 0) Column(Modifier.fillMaxWidth().background(Mantle).clickable { onSession(session) }.padding(horizontal = 16.dp, vertical = 6.dp)) {
                val gains = session.plan.exercises.count { Progression.achieved(session, it) }
                Row {
                    Figures("$recorded/$total serii · $missing braków · ", size = 12, color = Muted)
                    Figures("${gains}× progres", size = 12, color = Success, bold = true)
                }
                val preview = if (fullPreview) session.plan.exercises else session.plan.exercises.filter { !it.isWarmup && it.mode != ExerciseMode.NOTE }.take(5)
                preview.forEach { e ->
                    HorizontalDivider(color = CardColor)
                    Row(Modifier.fillMaxWidth().padding(vertical = 6.dp), verticalAlignment = Alignment.CenterVertically) {
                        Column(Modifier.weight(1f)) {
                            Text(e.name, fontSize = 14.sp, fontWeight = FontWeight.SemiBold)
                            val suggestion = Progression.suggest(e, history, preparedWeights[e.exerciseId])
                            Row {
                                Figures(seriesSummary(session, e), Modifier.weight(1f, fill = false), 12, Muted)
                                if (suggestion.increased && e.weighted) Figures(" ↑${kilograms(suggestion.weightGrams)}", size = 12, color = Success, bold = true)
                            }
                        }
                        ProgressLine(remember(e, history) { trend(e, history) })
                    }
                }
            }
        } else {
            val exercises = history.flatMap { it.plan.exercises }.distinctBy { it.exerciseId }.filter { it.mode != ExerciseMode.NOTE && !it.isWarmup }
            exercises.forEach { e ->
                val sessions = history.filter { s -> s.plan.exercises.any { it.exerciseId == e.exerciseId && it.mode == e.mode } }
                val suggestion = Progression.suggest(e, history, preparedWeights[e.exerciseId])
                Panel(Modifier.fillMaxWidth().clickable { selected = if (selected == e.exerciseId) null else e.exerciseId }) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Column(Modifier.weight(1f)) {
                            Text(e.name, fontWeight = FontWeight.Bold)
                            if (e.weighted) Figures("Następny trening: ${kilograms(suggestion.weightGrams).ifEmpty { "—" }} kg", size = 13, color = Success)
                            else if (e.mode == ExerciseMode.TIME) Figures("Następny cel: ${suggestion.seconds} s", size = 13, color = Success)
                        }
                        ProgressLine(remember(e, history) { trend(e, history) })
                    }
                    if (selected == e.exerciseId) sessions.forEach { s ->
                        val entry = s.plan.exercises.first { it.exerciseId == e.exerciseId && it.mode == e.mode }
                        Figures(dateText(s.startedAt) + "  ↗", Modifier.clickable { onSession(s) }.padding(vertical = 4.dp), color = Info)
                        Text(seriesSummary(s, entry), fontFamily = FontFamily.Monospace, color = Muted)
                    }
                }
            }
        }
        Spacer(Modifier.height(16.dp))
    }
}

internal fun seriesSummary(session: WorkoutSession, e: Exercise, completedOnly: Boolean = false): String {
    val rows = session.steps.filter { it.kind == StepKind.WORK && it.entryId == e.entryId && (!completedOnly || it.id in session.results) }
    val weights = rows.mapNotNull { session.results[it.id]?.takeIf { r -> r.status == ResultStatus.RECORDED }?.weightGrams }.distinct()
    return rows.joinToString("·") { s ->
        val r = session.results[s.id]
        val side = when (s.side) { Side.LEFT -> "L"; Side.RIGHT -> "P"; Side.BOTH -> "" }
        side + amountText(e, r) + if (e.weighted && weights.size > 1 && r?.weightGrams != null) "@${kilograms(r.weightGrams)}" else ""
    } + if (e.weighted && weights.size == 1) " @${kilograms(weights.single())}" else ""
}

private fun trend(e: Exercise, history: List<WorkoutSession>): List<Float> = history.sortedBy { it.startedAt }.mapNotNull { s ->
    val ids = s.plan.exercises.filter { it.exerciseId == e.exerciseId && it.mode == e.mode }.map { it.entryId }.toSet()
    s.steps.filter { it.entryId in ids }.mapNotNull { s.results[it.id] }.filter { it.status == ResultStatus.RECORDED }
        .mapNotNull { if (e.weighted) it.weightGrams?.div(1000f) else if (e.mode == ExerciseMode.TIME) it.seconds?.toFloat() else it.reps?.toFloat() }.maxOrNull()
}

@Composable private fun ProgressLine(values: List<Float>) {
    Canvas(Modifier.size(64.dp, 26.dp)) {
        if (values.isEmpty()) return@Canvas
        val low = values.min()
        val high = values.max()
        val pad = 3.dp.toPx()
        val points = values.mapIndexed { i, v ->
            Offset(if (values.size == 1) size.width - pad else pad + i * (size.width - 2 * pad) / (values.size - 1),
                if (high == low) size.height / 2 else size.height - pad - (v - low) / (high - low) * (size.height - 2 * pad))
        }
        points.zipWithNext().forEach { (a,b) -> drawLine(Accent, a, b, 1.5.dp.toPx()) }
        drawCircle(Accent, 2.5.dp.toPx(), points.last())
    }
}

@Composable fun SessionDetailScreen(session: WorkoutSession, history: List<WorkoutSession>, onBack: () -> Unit, onChange: ((WorkoutSession) -> WorkoutSession) -> Unit) {
    var editing by remember { mutableStateOf<Step?>(null) }
    val recorded = session.results.values.count { it.status == ResultStatus.RECORDED }
    Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState()), verticalArrangement = Arrangement.spacedBy(8.dp)) {
        PageHeader(if (session.active) "Bieżące wyniki" else "Podsumowanie", session.plan.name, onBack)
        Text(dateText(session.startedAt, "dd.MM.yyyy · HH:mm") + " · $recorded serii", Modifier.padding(horizontal = 16.dp),
            fontFamily = FontFamily.Monospace, fontSize = 13.sp, color = Muted)
        session.plan.exercises.forEach { e ->
            val steps = session.steps.filter { it.kind == StepKind.WORK && it.entryId == e.entryId }
            Column(Modifier.fillMaxWidth()) {
                Text(e.name, Modifier.fillMaxWidth().background(Mantle).padding(horizontal = 16.dp, vertical = 9.dp),
                    fontWeight = FontWeight.Bold, fontSize = 18.sp)
                if (e.extraLoads != ExtraLoads()) {
                    Figures(e.extraLoads.labels().joinToString(" · "), Modifier.padding(horizontal = 16.dp), color = Info)
                }
                Row(Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 5.dp)) {
                    ColumnLabel("SERIA", Modifier.weight(1f))
                    ColumnLabel("KG", Modifier.width(76.dp), TextAlign.End)
                    ColumnLabel(when (e.mode) { ExerciseMode.TIME -> "CZAS"; ExerciseMode.REPS -> "POWT"; ExerciseMode.NOTE -> "STAN" }, Modifier.width(74.dp), TextAlign.End)
                    Spacer(Modifier.width(34.dp))
                }
                steps.forEach { step ->
                    val r = session.results[step.id]
                    val editable = !session.active || r != null
                    HorizontalDivider(color = CardColor)
                    Row(Modifier.fillMaxWidth().clickable(enabled = editable) { editing = step }.heightIn(min = 44.dp)
                        .padding(horizontal = 16.dp), verticalAlignment = Alignment.CenterVertically) {
                        Figures(setLabel(step), Modifier.weight(1f), color = Muted)
                        Figures(kilograms(r?.weightGrams).ifEmpty { "—" }, Modifier.width(76.dp), align = TextAlign.End)
                        Figures(amountText(e, r), Modifier.width(74.dp), color = if (r?.status == ResultStatus.RECORDED) TextColor else Warning, align = TextAlign.End)
                        Box(Modifier.width(34.dp), contentAlignment = Alignment.CenterEnd) {
                            if (editable) Icon(Icons.Rounded.Edit, "Edytuj wynik", Modifier.size(16.dp), tint = Muted)
                        }
                    }
                }
                if (!session.active && Progression.achieved(session, e)) Figures("Cel osiągnięty · +${kilograms(e.incrementGrams)} kg",
                    Modifier.padding(horizontal = 16.dp, vertical = 6.dp), 13, Success, true)
                if (e.mode == ExerciseMode.TIME && steps.any { session.results[it.id]?.status == ResultStatus.RECORDED }) {
                    val increased = e.entryId in session.timeIncreases
                    TextButton({ onChange { WorkoutEngine.toggleTimeIncrease(it, e.entryId) } }, modifier = Modifier.padding(horizontal = 8.dp)) {
                        Text(if (increased) "✓ +${e.incrementSeconds} s na następny · cofnij" else "+${e.incrementSeconds} s na następny trening")
                    }
                }
            }
        }
        Spacer(Modifier.height(20.dp))
    }
    editing?.let { step ->
        val e = session.exercise(step) ?: return@let
        ResultDialog(e, session.results[step.id], onDismiss = { editing = null }, onSave = { reps, seconds, grams ->
            onChange { WorkoutEngine.editResult(it, step.id, reps, seconds, grams, System.currentTimeMillis()) }; editing = null
        })
    }
}

@Composable fun SettingsScreen(preferences: AppPreferences, weeklyNote: String, onChange: (AppPreferences) -> Unit) {
    Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState()), verticalArrangement = Arrangement.spacedBy(18.dp)) {
        Spacer(Modifier.height(6.dp))
        PageHeader("Ustawienia")
        Panel(Modifier.fillMaxWidth()) {
            SettingRow("Dźwięk", "Dzwonki między etapami i powtarzany alarm po przekroczeniu czasu serii", preferences.sound) { onChange(preferences.copy(sound = it)) }
            SettingRow("Lektor", "Polska nazwa ćwiczenia, seria i strona", preferences.voice) { onChange(preferences.copy(voice = it)) }
            if (preferences.voice) NarratorControls()
            SettingRow("Wibracja", "Dwa krótkie sygnały między etapami", preferences.vibration) { onChange(preferences.copy(vibration = it)) }
            SettingRow("Włączony ekran", "Podczas aktywnego treningu", preferences.keepScreenOn) { onChange(preferences.copy(keepScreenOn = it)) }
        }
        Panel(Modifier.fillMaxWidth()) {
            Eyebrow("Przerwy", Info)
            Text("Ustawisz je osobno przy każdym ćwiczeniu przed treningiem lub w edytorze planu: między seriami i przed następnym ćwiczeniem.", color = Muted)
        }
        Panel(Modifier.fillMaxWidth()) { Eyebrow("Plan tygodnia", Info); Text(weeklyNote, color = Muted) }
        Panel(Modifier.fillMaxWidth()) {
            Eyebrow("Zapis na telefonie", Accent)
            Text("Plany, historia i aktywny trening zapisują się lokalnie. Dźwięk respektuje ustawienia telefonu. Po restarcie telefonu trening wraca w pauzie.", color = Muted)
            Text("INTERWAŁ · demo 0.1.1", color = Muted, fontSize = 12.sp)
        }
        Spacer(Modifier.height(20.dp))
    }
}

@Composable fun EmptyWorkout(onPlans: () -> Unit) {
    Column(Modifier.fillMaxSize(), verticalArrangement = Arrangement.Center) {
        Icon(Icons.Rounded.Timer, null, tint = Accent, modifier = Modifier.size(52.dp))
        Spacer(Modifier.height(22.dp)); Text("Brak aktywnego treningu", style = MaterialTheme.typography.headlineMedium)
        Spacer(Modifier.height(16.dp))
        PrimaryButton("Wybierz plan", onClick = onPlans)
    }
}
