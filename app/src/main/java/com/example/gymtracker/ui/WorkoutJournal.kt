package com.example.gymtracker.ui

import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.gymtracker.domain.*

/** The visible window follows the active set even for long plans and unilateral supersets. */
@Composable internal fun SetLedger(session: WorkoutSession, focus: Step, history: List<WorkoutSession>, reps: Int,
    resting: Boolean, compact: Boolean, previous: Step?, modifier: Modifier = Modifier,
    editing: Step?, editor: @Composable (Step) -> Unit, onEdit: (Step) -> Unit) {
    val e = session.exercise(focus) ?: return
    val members = remember(session.plan, e) { session.plan.linkedExercises(e).ifEmpty { listOf(e) } }
    val steps = remember(session.steps, members) {
        session.steps.filter { s -> s.kind == StepKind.WORK && members.any { it.entryId == s.entryId } }
    }
    val prior = remember(members, history) { members.associate { it.entryId to ExerciseHistory.latest(it, history) } }
    val focusIndex = steps.indexOfFirst { it.id == focus.id }.coerceAtLeast(0)
    BoxWithConstraints(modifier.fillMaxWidth()) {
        val rowHeight = if (compact) 36.dp else 44.dp
        val extra = if (compact || resting) 0.dp else 8.dp
        val boundedHeight = constraints.hasBoundedHeight
        val available = maxHeight
        val editorHeight = if (editing != null) 116.dp else 0.dp
        val room = if (!boundedHeight) steps.size else ((maxHeight - 28.dp - extra - editorHeight) / rowHeight).toInt().coerceIn(if (editing != null) 1 else 0, steps.size)
        val anchor = if (editing != null) steps.indexOf(editing).coerceAtLeast(0) else focusIndex
        val start = (anchor - room / 2).coerceIn(0, steps.size - room)
        val narrow = maxWidth < 320.dp || LocalDensity.current.fontScale > 1.15f
        val kgWidth = if (narrow) 52.dp else 74.dp
        val amountWidth = if (narrow) 47.dp else 60.dp
        val stateWidth = if (narrow) 26.dp else 34.dp
        val setWidth = if (narrow) 39.dp else 44.dp
        Column {
            Row(Modifier.fillMaxWidth().height(28.dp).padding(horizontal = if (narrow) 10.dp else 16.dp), verticalAlignment = Alignment.CenterVertically) {
                ColumnLabel("SERIA", Modifier.width(setWidth))
                ColumnLabel("OSTATNIO", Modifier.weight(1f))
                ColumnLabel("KG", Modifier.width(kgWidth), TextAlign.End)
                ColumnLabel(when (e.mode) { ExerciseMode.TIME -> "CZAS"; ExerciseMode.REPS -> "POWT"; ExerciseMode.NOTE -> "STAN" }, Modifier.width(amountWidth), TextAlign.End)
                Spacer(Modifier.width(stateWidth))
            }
            steps.drop(start).take(room).forEach { s ->
                val member = members.first { it.entryId == s.entryId }
                val selected = s.id == focus.id
                val result = session.results[s.id]
                val old = prior[s.entryId]?.result(s.set, s.side)
                val accent = if (resting) Warning else Accent
                val tint = if (selected) TextColor else Muted
                val kg = if (result == null) member.weightGrams else result.weightGrams
                val oldText = amountText(member, old) + if (old?.status == ResultStatus.RECORDED && member.weighted) " × ${kilograms(old.weightGrams).ifEmpty { "—" }}" else ""
                Box(Modifier.fillMaxWidth().height(rowHeight + if (selected) extra else 0.dp)
                    .background(if (selected) accent.copy(alpha = if (resting) .07f else .09f) else Ink)
                    .then(if (result != null) Modifier.clickable { onEdit(s) }.semantics {
                        contentDescription = if (s.id == previous?.id && !resting) "Popraw poprzednią serię" else "Popraw serię ${setLabel(s)}"
                    } else Modifier)) {
                    HorizontalDivider(color = CardColor)
                    if (selected) Spacer(Modifier.width(3.dp).fillMaxHeight().background(accent))
                    Row(Modifier.fillMaxSize().padding(horizontal = if (narrow) 10.dp else 16.dp), verticalAlignment = Alignment.CenterVertically) {
                        Figures(setLabel(s), Modifier.width(setWidth), 13, tint, selected)
                        Column(Modifier.weight(1f)) {
                            if (members.size > 1) Text(member.name, color = Warning, fontSize = 10.sp, lineHeight = 12.sp,
                                maxLines = 1, overflow = TextOverflow.Ellipsis)
                            Figures(oldText, size = 13, color = Dim)
                        }
                        Figures(if (member.weighted) kilograms(kg).ifEmpty { "—" } else "—", Modifier.width(kgWidth), 14, tint, selected, TextAlign.End)
                        Box(Modifier.width(amountWidth), contentAlignment = Alignment.CenterEnd) {
                            val live = selected && !resting && member.mode == ExerciseMode.REPS
                            Figures(if (live) reps.toString() else amountText(member, result),
                                if (live) Modifier.widthIn(min = 34.dp).border(1.5.dp, Accent, RoundedCornerShape(8.dp)).padding(horizontal = 5.dp, vertical = 3.dp) else Modifier,
                                14, tint, selected, TextAlign.Center)
                        }
                        Box(Modifier.width(stateWidth), contentAlignment = Alignment.CenterEnd) {
                            if (result?.status == ResultStatus.RECORDED) Icon(Icons.Rounded.Check, "Zapisano", Modifier.size(20.dp), tint = Success)
                            else if (result != null) Icon(Icons.Rounded.Remove, "Bez wyniku", Modifier.size(18.dp), tint = Warning)
                            else Spacer(Modifier.size(20.dp).border(2.dp, Edge, CircleShape))
                        }
                    }
                }
                if (editing?.id == s.id) editor(s)
            }
            HorizontalDivider(color = CardColor)
            if (!compact && editing == null) {
                val ids = members.map { it.entryId }.toSet()
                val later = remember(session.steps, focus.id, session.skippedEntries) {
                    session.steps.dropWhile { it.id != focus.id }.filter { it.kind == StepKind.WORK && it.entryId !in ids && it.entryId !in session.skippedEntries }
                        .distinctBy { it.entryId }.mapNotNull { session.exercise(it) }
                }
                val lines = if (!boundedHeight) later.size else ((available - 28.dp - rowHeight * room - extra - 30.dp) / 36.dp).toInt().coerceAtLeast(0)
                if (lines > 0 && later.isNotEmpty()) {
                    ColumnLabel("DALEJ", Modifier.padding(start = 16.dp, top = 10.dp, bottom = 4.dp))
                    later.take(lines.coerceAtMost(if (resting) 2 else 3)).forEach { item ->
                        Row(Modifier.fillMaxWidth().height(36.dp).padding(horizontal = 16.dp), verticalAlignment = Alignment.CenterVertically) {
                            Text(item.name, Modifier.weight(1f), color = Muted, fontSize = 14.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
                            Figures(scheme(item) + if (item.weighted) " · ${kilograms(item.weightGrams).ifEmpty { "—" }} kg" else "", size = 12, color = Muted)
                        }
                        HorizontalDivider(color = CardColor)
                    }
                }
            }
        }
    }
}

@Composable internal fun CompletedExerciseSets(session: WorkoutSession, exercise: Exercise,
    editor: @Composable (Step, () -> Unit) -> Unit) {
    var selectedId by rememberSaveable(session.id, exercise.entryId) { mutableStateOf<String?>(null) }
    val saved = remember(session.steps, session.results, exercise.entryId) {
        session.steps.filter { it.kind == StepKind.WORK && it.entryId == exercise.entryId && it.id in session.results }
    }
    Column(Modifier.fillMaxWidth()) {
        saved.forEach { step ->
            val selected = selectedId == step.id
            val label = "Seria ${setLabel(step)}"
            Row(Modifier.fillMaxWidth().background(if (selected) Accent.copy(alpha = .09f) else Ink)
                .clickable(onClickLabel = "Popraw wynik") { selectedId = if (selected) null else step.id }
                .heightIn(min = 44.dp).padding(horizontal = 16.dp, vertical = 6.dp),
                verticalAlignment = Alignment.CenterVertically) {
                Figures(label, Modifier.weight(1f), 14, if (selected) Accent else TextColor, selected)
                Figures(resultText(session.results[step.id], exercise), size = 14, color = Muted)
            }
            if (selected) editor(step) { selectedId = null }
            HorizontalDivider(color = CardColor)
        }
    }
}

@Composable internal fun InlineResultEditor(e: Exercise, result: SetResult?, busy: Boolean, onCancel: () -> Unit,
    onSave: (Int?, Int?, Int?) -> Unit) {
    var amount by rememberSaveable { mutableStateOf((if (e.mode == ExerciseMode.TIME) result?.seconds else result?.reps)?.toString().orEmpty()) }
    var kg by rememberSaveable { mutableStateOf(kilograms(result?.weightGrams ?: e.weightGrams)) }
    var unlocked by remember { mutableStateOf(false) }
    val grams = parseKilograms(kg)
    val n = amount.toIntOrNull()
    val valid = (amount.isBlank() || n != null && n in 0..(if (e.mode == ExerciseMode.TIME) 86400 else 999)) &&
        (!e.weighted || grams != null)
    Column(Modifier.fillMaxWidth().background(Mantle).padding(horizontal = 10.dp, vertical = 3.dp)) {
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.CenterVertically) {
            if (e.weighted) Box(Modifier.weight(1f)) {
                OutlinedTextField(kg, { kg = it }, Modifier.fillMaxWidth(), enabled = unlocked,
                    label = { Text("Ciężar (kg)") }, singleLine = true,
                    keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal))
                if (!unlocked) Box(Modifier.matchParentSize().combinedClickable(onClick = {},
                    onLongClickLabel = "Odblokuj ciężar", onLongClick = { unlocked = true })
                    .semantics { contentDescription = "Przytrzymaj, aby zmienić ciężar" })
            }
            if (e.mode != ExerciseMode.NOTE) OutlinedTextField(amount, { amount = it }, Modifier.weight(1f),
                label = { Text(if (e.mode == ExerciseMode.TIME) "Czas (s)" else "Powtórzenia") }, singleLine = true,
                keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number))
        }
        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.End) {
            TextButton(onCancel) { Text("Anuluj") }
            TextButton({ onSave(n.takeIf { e.mode == ExerciseMode.REPS }, n.takeIf { e.mode == ExerciseMode.TIME }, grams.takeIf { e.weighted }) },
                enabled = valid && !busy) { Text("Zapisz wynik") }
        }
    }
}

@Composable internal fun JournalStepper(label: String, value: String, tag: String, modifier: Modifier,
    less: String, more: String, canLower: Boolean, canRaise: Boolean, onLower: () -> Unit, onRaise: () -> Unit, onEdit: () -> Unit, onUnlock: (() -> Unit)? = null) {
    Box(modifier) {
    Column(Modifier.fillMaxWidth().alpha(if (onUnlock == null) 1f else .55f).background(Ink, RoundedCornerShape(14.dp)).padding(horizontal = 5.dp, vertical = 3.dp)) {
        ColumnLabel(label, Modifier.padding(start = 4.dp))
        BoxWithConstraints(Modifier.fillMaxWidth()) {
            val side = if (maxWidth < 145.dp) 32.dp else 40.dp
            Row(Modifier.fillMaxWidth().height(48.dp), verticalAlignment = Alignment.CenterVertically) {
                Box(Modifier.size(side).background(CardColor, RoundedCornerShape(12.dp)).clickable(enabled = canLower && onUnlock == null, onClick = onLower), contentAlignment = Alignment.Center) {
                    Icon(Icons.Rounded.Remove, less, Modifier.size(18.dp), tint = Muted)
                }
                BoxWithConstraints(Modifier.weight(1f).fillMaxHeight().clickable(enabled = onUnlock == null, onClick = onEdit).then(if (onUnlock == null) Modifier.testTag(tag) else Modifier), contentAlignment = Alignment.Center) {
                    val scale = LocalDensity.current.fontScale
                    val font = (maxWidth.value / (value.length.coerceAtLeast(1) * .63f * scale)).toInt().coerceIn(10,24)
                    Figures(value, size = font, bold = true)
                }
                Box(Modifier.size(side).background(CardColor, RoundedCornerShape(12.dp)).clickable(enabled = canRaise && onUnlock == null, onClick = onRaise), contentAlignment = Alignment.Center) {
                    Icon(Icons.Rounded.Add, more, Modifier.size(18.dp), tint = Muted)
                }
            }
        }
    }
    if (onUnlock != null) Box(Modifier.matchParentSize().testTag(tag).combinedClickable(
        onClick = {}, onLongClickLabel = "Odblokuj ciężar", onLongClick = onUnlock
    ).semantics { contentDescription = "Ciężar $value kg. Przytrzymaj, aby odblokować" })
    }
}

@Composable internal fun RepTiles(reps: Int, target: Int, compact: Boolean, onSelect: (Int) -> Unit) {
    val options = remember(target) { Progression.repOptions(target) }
    if (options.isEmpty()) return
    val columns = if (options.size <= 6) options.size else (options.size + 1) / 2
    val gap = if (compact) 4.dp else 6.dp
    val shape = RoundedCornerShape(12.dp)
    BoxWithConstraints(Modifier.fillMaxWidth()) {
        val tileWidth = (maxWidth - gap * (columns - 1)) / columns
        Column(Modifier.fillMaxWidth(), horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.spacedBy(gap)) {
            options.chunked(columns).forEach { row ->
                Row(horizontalArrangement = Arrangement.spacedBy(gap)) {
                    row.forEach { n ->
                        val selected = reps == n
                        Surface(onClick = { onSelect(n) },
                            modifier = Modifier.width(tileWidth).height(if (compact) 44.dp else 48.dp).testTag("reps-$n"),
                            color = if (selected) Accent else Ink, shape = shape,
                            border = if (n == target) BorderStroke(1.5.dp, Accent) else null) {
                            Box(contentAlignment = Alignment.Center) {
                                Figures(n.toString(), size = 17, color = if (selected) Crust else TextColor, bold = true)
                            }
                        }
                    }
                }
            }
        }
    }
}
