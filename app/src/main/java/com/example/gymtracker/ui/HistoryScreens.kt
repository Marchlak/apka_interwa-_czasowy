package com.example.gymtracker.ui

import android.os.SystemClock
import androidx.compose.foundation.Canvas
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
    var selected by rememberSaveable { mutableStateOf<String?>(null) }
    Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState()), verticalArrangement = Arrangement.spacedBy(18.dp)) {
        Spacer(Modifier.height(6.dp))
        PageHeader("Historia")
        Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) { FilterChip(tab == 0, { tab = 0 }, label = { Text("Treningi") }); FilterChip(tab == 1, { tab = 1 }, label = { Text("Progres ćwiczeń") }) }
        if (history.isEmpty()) {
            Panel(Modifier.fillMaxWidth()) { Icon(Icons.Rounded.BarChart, null, tint = Accent, modifier = Modifier.size(36.dp)); Text("Brak zapisanych treningów", style = MaterialTheme.typography.titleLarge) }
        } else if (tab == 0) history.forEach { session ->
            val recorded = session.results.values.count { it.status == ResultStatus.RECORDED }
            val missing = session.steps.count { it.kind == StepKind.WORK } - recorded
            Panel(Modifier.fillMaxWidth().clickable { onSession(session) }) {
                Eyebrow(dateText(session.startedAt))
                Text(session.plan.name, style = MaterialTheme.typography.titleLarge)
                Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) { Text("$recorded zapisanych serii", color = Accent); Icon(Icons.Rounded.ChevronRight, "Szczegóły", tint = Muted) }
                if (missing > 0) Text("$missing bez wyniku lub pominiętych · możesz uzupełnić", color = Muted, fontSize = 12.sp)
            }
        } else {
            val exercises = history.flatMap { it.plan.exercises }.distinctBy { it.exerciseId }.filter { it.mode != ExerciseMode.NOTE && it.name != "Rozgrzewka" }
            exercises.forEach { e ->
                val sessions = history.filter { s -> s.plan.exercises.any { it.exerciseId == e.exerciseId } }
                val values = sessions.reversed().mapNotNull { s ->
                    val entry = s.plan.exercises.first { it.exerciseId == e.exerciseId }
                    s.steps.filter { it.entryId == entry.entryId }.mapNotNull { s.results[it.id] }.filter { it.status == ResultStatus.RECORDED }
                        .mapNotNull { if (e.weighted) it.weightGrams?.div(1000f) else if (e.mode == ExerciseMode.TIME) it.seconds?.toFloat() else it.reps?.toFloat() }.maxOrNull()
                }
                val suggestion = Progression.suggest(e, history, preparedWeights[e.exerciseId])
                Panel(Modifier.fillMaxWidth().clickable { selected = if (selected == e.exerciseId) null else e.exerciseId }) {
                    Text(e.name, style = MaterialTheme.typography.titleMedium)
                    if (e.weighted) Text("Następny trening: ${kilograms(suggestion.weightGrams).ifEmpty { "—" }} kg", color = Accent)
                    else if (e.mode == ExerciseMode.TIME) Text("Następny cel: ${suggestion.seconds} s", color = Accent)
                    if (values.isNotEmpty()) ProgressLine(values)
                    Text("${sessions.size} sesji · ${if (e.weighted) "największy zapisany ciężar (kg)" else if (e.mode == ExerciseMode.TIME) "najdłuższa seria (s)" else "najwięcej powtórzeń w serii"}", color = Muted, fontSize = 12.sp)
                    if (selected == e.exerciseId) sessions.forEach { s ->
                        val entry = s.plan.exercises.first { it.exerciseId == e.exerciseId }
                        Text(dateText(s.startedAt) + "   ↗", color = Info, modifier = Modifier.clickable { onSession(s) }.padding(vertical = 4.dp))
                        Text(s.steps.filter { it.entryId == entry.entryId && it.kind == StepKind.WORK }.joinToString("  /  ") { resultText(s.results[it.id], entry) }, color = Muted, style = MaterialTheme.typography.bodyMedium)
                    }
                }
            }
        }
        Spacer(Modifier.height(20.dp))
    }
}

@Composable private fun ProgressLine(values: List<Float>) {
    Canvas(Modifier.fillMaxWidth().height(66.dp)) {
        val low = values.minOrNull() ?: 0f
        val range = ((values.maxOrNull() ?: 1f) - low).coerceAtLeast(1f)
        val points = values.mapIndexed { i, v -> Offset(8.dp.toPx() + i * (size.width - 16.dp.toPx()) / (values.size - 1).coerceAtLeast(1), size.height - 8.dp.toPx() - (v - low) / range * (size.height - 16.dp.toPx())) }
        drawLine(Edge, Offset(0f, size.height - 4.dp.toPx()), Offset(size.width, size.height - 4.dp.toPx()), 1.dp.toPx())
        if (points.size > 1) drawPath(Path().apply { moveTo(points[0].x, points[0].y); points.drop(1).forEach { lineTo(it.x, it.y) } }, Accent, style = Stroke(2.dp.toPx()))
        points.forEach { drawCircle(Accent, 3.dp.toPx(), it) }
    }
}

@Composable fun SessionDetailScreen(session: WorkoutSession, history: List<WorkoutSession>, onBack: () -> Unit, onChange: ((WorkoutSession) -> WorkoutSession) -> Unit) {
    var editing by remember { mutableStateOf<Step?>(null) }
    val recorded = session.results.values.count { it.status == ResultStatus.RECORDED }
    Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState()), verticalArrangement = Arrangement.spacedBy(18.dp)) {
        Spacer(Modifier.height(6.dp))
        PageHeader(if (session.active) "Bieżące wyniki" else "Podsumowanie", session.plan.name, onBack)
        Panel(Modifier.fillMaxWidth(), color = if (session.active) CardColor else Accent) {
            val color = if (session.active) Accent else Ink
            Eyebrow(dateText(session.startedAt), color)
            Text("$recorded zapisanych serii", color = color, fontSize = 26.sp, fontWeight = FontWeight.Bold)
            Text(if (session.active) "Możesz poprawiać wcześniejsze serie w trakcie odpoczynku." else "Dotknij serii, aby poprawić lub uzupełnić wynik. Korekta ostatniej sesji przeliczy propozycję progresji.", color = color, style = MaterialTheme.typography.bodyMedium)
        }
        session.plan.exercises.forEach { e ->
            val steps = session.steps.filter { it.kind == StepKind.WORK && it.entryId == e.entryId }
            Panel(Modifier.fillMaxWidth()) {
                Text(e.name, style = MaterialTheme.typography.titleMedium)
                steps.forEach { step ->
                    val result = session.results[step.id]
                    Row(Modifier.fillMaxWidth().clickable(enabled = !session.active || result != null) { editing = step }.padding(vertical = 9.dp), horizontalArrangement = Arrangement.SpaceBetween) {
                        Text("${step.set + 1}. ${sideLabel(step.side)}", color = Muted)
                        Text(resultText(result, e), color = when (result?.status) { ResultStatus.RECORDED -> TextColor; ResultStatus.SKIPPED -> Warning; else -> Muted }, modifier = Modifier.weight(1f).padding(horizontal = 12.dp))
                        if (!session.active || result != null) Icon(Icons.Rounded.Edit, "Edytuj wynik", tint = Muted, modifier = Modifier.size(17.dp))
                    }
                }
                if (!session.active && Progression.achieved(session, e)) Tag("Cel osiągnięty · +${kilograms(e.incrementGrams)} kg")
                if (e.mode == ExerciseMode.TIME && steps.any { session.results[it.id]?.status == ResultStatus.RECORDED }) {
                    val increased = e.entryId in session.timeIncreases
                    OutlinedButton({ onChange { WorkoutEngine.toggleTimeIncrease(it, e.entryId) } }, modifier = Modifier.fillMaxWidth()) {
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
            SettingRow("Dźwięk", "Dzwonek między seriami, przy przerwach i po odliczaniu", preferences.sound) { onChange(preferences.copy(sound = it)) }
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
