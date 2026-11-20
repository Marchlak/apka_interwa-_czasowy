package com.example.gymtracker.ui

import android.os.SystemClock
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.combinedClickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowBack
import androidx.compose.material.icons.rounded.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.gymtracker.domain.*
import kotlinx.coroutines.delay

@Composable fun WorkoutScreen(session: WorkoutSession, history: List<WorkoutSession>, busy: Boolean,
    onChange: ((WorkoutSession) -> WorkoutSession) -> Unit, onHistory: () -> Unit, onRestDuration: (Int) -> Unit) {
    var now by remember { mutableLongStateOf(SystemClock.elapsedRealtime()) }
    LaunchedEffect(session.id) { while (true) { now = SystemClock.elapsedRealtime(); delay(100) } }
    val step = session.current ?: return
    val exercise = session.exercise() ?: return
    val rest = step.kind == StepKind.REST
    val previousExercise = remember(exercise.entryId, exercise.exerciseId, exercise.mode, history) {
        ExerciseHistory.latest(exercise, history)
    }
    val last = previousExercise?.result(step.set, step.side)?.takeIf { it.status == ResultStatus.RECORDED }
    var reps by rememberSaveable(step.id) { mutableIntStateOf(last?.reps ?: exercise.target(step.set)) }
    var finish by remember { mutableStateOf(false) }
    var manual by remember { mutableStateOf(false) }
    var weight by remember { mutableStateOf(false) }
    var editStep by remember { mutableStateOf<Step?>(null) }
    var details by remember { mutableStateOf(false) }
    var editRest by rememberSaveable(step.id) { mutableStateOf(false) }
    val workCount = session.steps.count { it.kind == StepKind.WORK }
    val completeCount = session.results.size
    val next = session.steps.drop(session.index + 1).firstOrNull { it.kind == StepKind.WORK && it.entryId !in session.skippedEntries }
    val nextExercise = next?.let { session.exercise(it) }
    val linked = remember(session.plan, exercise) { session.plan.linkedExercises(exercise) }
    val upcomingLinked = remember(session.plan, nextExercise) { nextExercise?.let(session.plan::linkedExercises).orEmpty() }
    val differentExercise = nextExercise != null && nextExercise.entryId != exercise.entryId
    val previousNext = remember(nextExercise?.entryId, nextExercise?.exerciseId, nextExercise?.mode, differentExercise, history) {
        nextExercise?.let { ExerciseHistory.latest(it, history, requireRecordedResult = differentExercise) }
    }
    var showUpcomingHistory by rememberSaveable(step.id) { mutableStateOf(false) }
    val remaining = session.remaining(now)
    val previousWork = session.steps.take(session.index).lastOrNull { it.kind == StepKind.WORK && it.id in session.results }

    BoxWithConstraints(Modifier.fillMaxSize().testTag("workout-screen")) {
        val landscape = maxWidth > maxHeight
        val compact = maxHeight < 700.dp || LocalDensity.current.fontScale > 1.15f
        val gap = if (compact) 4.dp else 12.dp
        val title: @Composable () -> Unit = {
            Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.Top) {
                Column(Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(2.dp)) {
                    Text(if (rest) "Przerwa" else exercise.name, fontSize = (if (compact) 22 else 28).sp,
                        lineHeight = (if (compact) 25 else 32).sp, fontWeight = FontWeight.Bold,
                        maxLines = if (landscape) 1 else 2, overflow = TextOverflow.Ellipsis)
                    if (!rest) {
                        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            Text("Seria ${step.set + 1} / ${exercise.sets}", color = Accent, fontSize = 16.sp, lineHeight = 20.sp, maxLines = 1)
                            if (step.side != Side.BOTH) Text("${sideLabel(step.side)} strona", color = Info, fontSize = 12.sp, lineHeight = 16.sp, maxLines = 1)
                            if (linked.isNotEmpty()) Icon(Icons.Rounded.Link, "Seria łączona", tint = Warning, modifier = Modifier.size(16.dp))
                        }
                        if (!exercise.weighted) Text(exerciseLoadText(exercise), color = Info, fontSize = 12.sp, lineHeight = 16.sp)
                        if (linked.isNotEmpty()) SupersetRound(linked, step, session.skippedEntries, upcoming = false)
                        PreviousSeriesLine(previousExercise, step, Modifier.testTag("previous-workout-result"))
                    }
                }
                if (!rest) {
                    IconButton({ details = true }) { Icon(Icons.Rounded.Info, "Szczegóły ćwiczenia", tint = Muted, modifier = Modifier.size(20.dp)) }
                }
            }
        }
        val timer: @Composable (Modifier) -> Unit = { modifier ->
            WorkoutTimer(session, exercise, rest, remaining, now, busy, compact, modifier,
                onPause = { onChange { WorkoutEngine.pause(it, SystemClock.elapsedRealtime()) } },
                onExtend = { onChange { WorkoutEngine.extendRest(it, SystemClock.elapsedRealtime()) } },
                onShorten = { onChange { WorkoutEngine.shortenRest(it, System.currentTimeMillis(), SystemClock.elapsedRealtime()) } },
                onRestDuration = { editRest = true }, onWeight = { weight = true })
        }
        val repetitions: @Composable (Modifier) -> Unit = { modifier ->
            RepetitionControls(reps, exercise.target(step.set), last?.reps, compact, modifier,
                onReps = { reps = it }, onManual = { manual = true })
        }
        val previous: @Composable () -> Unit = {
            previousWork?.let { previousStep ->
                val previousExercise = session.exercise(previousStep)!!
                Surface(color = CardColor, shape = RoundedCornerShape(14.dp), modifier = Modifier.fillMaxWidth()) {
                    Row(Modifier.padding(start = 12.dp, end = 2.dp), verticalAlignment = Alignment.CenterVertically) {
                        Column(Modifier.weight(1f)) {
                            Text("Poprzednia seria · ${previousExercise.name}", color = Muted, fontSize = 11.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
                            Text(resultText(session.results[previousStep.id], previousExercise), color = TextColor, fontSize = 14.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
                        }
                        IconButton({ editStep = previousStep }) { Icon(Icons.Rounded.Edit, "Popraw poprzednią serię", Modifier.size(19.dp), tint = Info) }
                    }
                }
            }
        }
        val upcoming: @Composable (Modifier) -> Unit = { modifier ->
            Box(modifier, contentAlignment = Alignment.CenterStart) {
                next?.let { nextStep ->
                    if (upcomingLinked.isNotEmpty() && (rest || nextExercise !in linked)) {
                        SupersetRound(upcomingLinked, nextStep, session.skippedEntries, upcoming = true)
                    } else Column(verticalArrangement = Arrangement.spacedBy(if (compact) 2.dp else 4.dp)) {
                        Text(if (nextStep.entryId == exercise.entryId) "Następna seria" else "Następne ćwiczenie", color = Muted, fontSize = 12.sp)
                        if (!compact || landscape || rest || nextStep.entryId != exercise.entryId) {
                            Text(nextExercise?.name.orEmpty(), style = MaterialTheme.typography.titleMedium, maxLines = 2,
                                overflow = TextOverflow.Ellipsis, modifier = Modifier.testTag("upcoming-exercise"))
                        }
                        nextExercise?.let { upcomingExercise ->
                            val setLabel = "Seria ${nextStep.set + 1} ${sideLabel(nextStep.side)}".trimEnd()
                            val loadLabel = if (upcomingExercise.weighted) "Przygotuj ${exerciseLoadText(upcomingExercise)}" else exerciseLoadText(upcomingExercise)
                            if (!compact) Text(setLabel, color = Accent, fontSize = 12.sp)
                            Row(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.CenterVertically) {
                                if (compact) Text(setLabel, color = Accent, fontSize = 12.sp, maxLines = 1)
                                Text(loadLabel, color = Info, fontSize = (if (compact) 14 else 16).sp, fontWeight = FontWeight.Bold,
                                    maxLines = 1, overflow = TextOverflow.Ellipsis, modifier = Modifier.testTag("next-weight"))
                            }
                            if (!differentExercise) {
                                PreviousSeriesLine(previousNext, nextStep, Modifier.testTag("next-previous-result"))
                            } else if (previousNext != null && (landscape || previousNext.steps.size > 3)) {
                                TextButton(onClick = { showUpcomingHistory = true }, contentPadding = PaddingValues(0.dp)) {
                                    Text(previousWorkoutDateText(previousNext))
                                }
                            } else {
                                PreviousWorkoutSummary(previousNext, compact = compact)
                            }
                        }
                    }
                }
            }
        }
        val actions: @Composable () -> Unit = {
            Column(verticalArrangement = Arrangement.spacedBy(2.dp)) {
                Button(onClick = {
                    if (session.awaitingStart) onChange { WorkoutEngine.startTimer(it, SystemClock.elapsedRealtime()) }
                    else onChange { WorkoutEngine.complete(it, System.currentTimeMillis(), SystemClock.elapsedRealtime(),
                        reps = if (!rest && exercise.mode == ExerciseMode.REPS) reps else null) }
                }, modifier = Modifier.fillMaxWidth().height(if (compact) 50.dp else 56.dp).testTag("complete-step"),
                    enabled = !session.paused && !busy, shape = RoundedCornerShape(16.dp), contentPadding = PaddingValues(horizontal = 14.dp)) {
                    Text(when {
                        session.awaitingStart -> "Start"
                        rest -> if (session.waiting) "Zacznij ćwiczenie" else "Zakończ przerwę"
                        exercise.mode == ExerciseMode.REPS -> "Zapisz $reps powt."
                        exercise.mode == ExerciseMode.TIME -> "Zapisz czas"
                        else -> "Wykonane"
                    }, Modifier.weight(1f), fontSize = 16.sp, maxLines = 1)
                    Icon(if (rest || session.awaitingStart) Icons.Rounded.PlayArrow else Icons.Rounded.Check, null)
                }
                if (!rest) Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                    TextButton({ onChange { WorkoutEngine.complete(it, System.currentTimeMillis(), SystemClock.elapsedRealtime(), omit = true) } },
                        Modifier.weight(1f).height(48.dp).testTag("omit-result"), enabled = !session.paused && !busy, contentPadding = PaddingValues(4.dp)) {
                        Text("Bez wyniku", color = Muted, fontSize = 13.sp, maxLines = 1)
                    }
                    key(session.id, step.id, session.stageStartedMs) {
                        HoldToSkipButton(enabled = !busy, modifier = Modifier.weight(1.4f).height(48.dp)) {
                            onChange { WorkoutEngine.skipExercise(it, System.currentTimeMillis(), SystemClock.elapsedRealtime()) }
                        }
                    }
                }
            }
        }
        Column(Modifier.fillMaxSize().padding(vertical = if (landscape) 0.dp else 4.dp), verticalArrangement = Arrangement.spacedBy(if (landscape) 0.dp else gap)) {
            Row(Modifier.fillMaxWidth().height(48.dp), verticalAlignment = Alignment.CenterVertically) {
                Column(Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(4.dp)) {
                    Text("${session.plan.name} · $completeCount / $workCount serii", color = Muted, fontSize = 12.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
                    LinearProgressIndicator(progress = { completeCount.toFloat() / workCount.coerceAtLeast(1) }, modifier = Modifier.fillMaxWidth().height(3.dp), trackColor = Edge)
                }
                IconButton({ onChange { WorkoutEngine.previousStep(it, System.currentTimeMillis(), SystemClock.elapsedRealtime()) } },
                    enabled = !busy && WorkoutEngine.canGoBackStep(session), modifier = Modifier.size(48.dp).testTag("previous-step")) {
                    Icon(Icons.AutoMirrored.Rounded.ArrowBack, "Cofnij o jeden etap")
                }
                if (previousWork != null && !rest && (compact || landscape)) {
                    IconButton({ editStep = previousWork }) { Icon(Icons.Rounded.Edit, "Popraw poprzednią serię", tint = Info) }
                }
                IconButton(onHistory) { Icon(Icons.Rounded.EditNote, "Wyniki treningu") }
                IconButton({ finish = true }) { Icon(Icons.Rounded.Close, "Zakończ trening", tint = Muted) }
            }
            if (landscape) {
                Row(Modifier.weight(1f), horizontalArrangement = Arrangement.spacedBy(16.dp)) {
                    Column(Modifier.weight(.42f), verticalArrangement = Arrangement.spacedBy(gap)) {
                        title()
                        timer(Modifier.weight(1f))
                    }
                    Column(Modifier.weight(.58f), verticalArrangement = Arrangement.spacedBy(gap)) {
                        if (!rest && exercise.mode == ExerciseMode.REPS) repetitions(Modifier.weight(1f))
                        else if (next != null) upcoming(Modifier.weight(1f))
                        else Spacer(Modifier.weight(1f))
                        // Corrections also remain accessible from the results button on short screens.
                        if (rest) previous()
                        actions()
                    }
                }
            } else {
                title()
                if (!rest && exercise.mode == ExerciseMode.REPS) {
                    timer(Modifier.height(if (compact) 64.dp else 96.dp))
                    repetitions(Modifier.weight(1f))
                } else {
                    timer(Modifier.weight(1f))
                    if (next != null) upcoming(Modifier.fillMaxWidth().padding(vertical = if (compact) 2.dp else 6.dp))
                }
                if (rest || !compact) previous()
                actions()
            }
        }
    }
    if (editRest) WorkoutRestDialog(step.takeIf { rest }?.seconds ?: exercise.restSeconds, busy,
        onDismiss = { editRest = false }, onSave = { seconds -> onRestDuration(seconds); editRest = false },
        exerciseName = exercise.name, betweenExercises = session.isExerciseRest(step))
    if (details) AlertDialog(onDismissRequest = { details = false }, title = { Text(exercise.name) }, text = {
        Column(Modifier.verticalScroll(rememberScrollState()), verticalArrangement = Arrangement.spacedBy(12.dp)) {
            if (linked.isEmpty()) {
                Text(exerciseSummary(exercise))
                if (exercise.note.isNotBlank()) Text(exercise.note)
            } else linked.forEach { member ->
                Column {
                    Text(member.name, fontWeight = FontWeight.Bold)
                    Text("${exerciseSummary(member)} · ${exerciseLoadText(member)}")
                    PreviousWorkoutSummary(member, history)
                    if (member.note.isNotBlank()) Text(member.note)
                }
            }
        }
    }, confirmButton = { TextButton({ details = false }) { Text("Zamknij") } })
    if (showUpcomingHistory && nextExercise != null) AlertDialog(
        onDismissRequest = { showUpcomingHistory = false },
        title = { Text(nextExercise.name) },
        text = { PreviousWorkoutSummary(previousNext, Modifier.verticalScroll(rememberScrollState())) },
        confirmButton = { TextButton({ showUpcomingHistory = false }) { Text("Zamknij") } },
    )
    if (manual) NumberDialog("Liczba powtórzeń", reps.toString(), "powt.", decimal = false, onDismiss = { manual = false }) { value -> value.toIntOrNull()?.takeIf { it in 0..999 }?.let { reps = it; manual = false } }
    if (weight) NumberDialog("Ciężar", kilograms(exercise.weightGrams), "kg", decimal = true, onDismiss = { weight = false }) { value -> parseKilograms(value)?.let { grams -> onChange { WorkoutEngine.setWeight(it, exercise.entryId, grams) }; weight = false } }
    if (finish) FinishWorkoutDialog(busy, onDismiss = { finish = false }, onFinish = {
        finish = false
        onChange { WorkoutEngine.finish(it, System.currentTimeMillis()) }
    })
    editStep?.let { editing -> session.exercise(editing)?.let { e -> ResultDialog(e, session.results[editing.id], { editStep = null }) { r, s, g -> onChange { WorkoutEngine.editResult(it, editing.id, r, s, g, System.currentTimeMillis()) }; editStep = null } } }
}

@Composable private fun SupersetRound(members: List<Exercise>, step: Step, skipped: Set<String>, upcoming: Boolean) {
    Column(Modifier.fillMaxWidth().heightIn(max = 96.dp).verticalScroll(rememberScrollState())) {
        Text(if (upcoming) "Następna seria łączona · runda ${step.set + 1}" else "Seria łączona",
            color = Accent, fontSize = 14.sp, lineHeight = 18.sp)
        members.forEach { member ->
            val selected = member.entryId == step.entryId
            val goal = when {
                member.entryId in skipped -> "Pominięto"
                step.set >= member.sets -> "Serie zakończone"
                member.mode == ExerciseMode.TIME -> "${member.seconds} s"
                member.mode == ExerciseMode.REPS -> "${member.target(step.set)} powt."
                else -> "Do odhaczenia"
            }
            val side = if (member.unilateral) " / strona" else ""
            val load = if (member.weighted) " · ${exerciseLoadText(member)}" else ""
            val prefix = if (!upcoming && selected) "Teraz: " else ""
            Text("$prefix${member.name} · $goal$side$load", color = TextColor,
                fontWeight = if (selected) FontWeight.Bold else FontWeight.Normal, fontSize = 15.sp, lineHeight = 19.sp)
        }
    }
}

@Composable fun FinishWorkoutDialog(busy: Boolean, onDismiss: () -> Unit, onFinish: () -> Unit) {
    AlertDialog(onDismissRequest = onDismiss, title = { Text("Zakończyć trening?") },
        text = { Text("Wszystkie zapisane serie zostaną w historii. Brakujące wyniki możesz uzupełnić później.") },
        confirmButton = { TextButton(onFinish, enabled = !busy) { Text("Zakończ i zapisz") } },
        dismissButton = { TextButton(onDismiss) { Text("Ćwiczę dalej") } })
}

@Composable private fun HoldToSkipButton(enabled: Boolean, modifier: Modifier = Modifier, onSkip: () -> Unit) {
    val shape = ButtonDefaults.outlinedShape
    Surface(modifier = modifier.testTag("skip-exercise").clip(shape).combinedClickable(
        enabled = enabled, role = Role.Button, onClick = {},
        onLongClickLabel = "Pomiń ćwiczenie", onLongClick = onSkip),
        shape = shape, color = Color.Transparent,
        contentColor = if (enabled) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.onSurface.copy(alpha = .38f),
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline.copy(alpha = if (enabled) 1f else .12f))) {
        Column(Modifier.padding(horizontal = 8.dp), horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.Center) {
            Text("Pomiń ćwiczenie", fontSize = 13.sp, lineHeight = 16.sp, maxLines = 1)
            Text("Przytrzymaj", fontSize = 11.sp, lineHeight = 14.sp, maxLines = 1)
        }
    }
}

@Composable private fun WorkoutTimer(session: WorkoutSession, exercise: Exercise, rest: Boolean, remaining: Long?, now: Long,
    busy: Boolean, compact: Boolean, modifier: Modifier, onPause: () -> Unit, onExtend: () -> Unit,
    onShorten: () -> Unit, onRestDuration: () -> Unit, onWeight: () -> Unit) {
    val countdown = rest || exercise.duration() > 0
    val small = !rest && exercise.mode == ExerciseMode.REPS
    val fg = if (rest) Ink else TextColor
    val timeText = clockText(if (countdown) ((remaining ?: 0) + 999) / 1000 else session.elapsed(now) / 1000)
    val label = when {
        session.awaitingStart -> "Czas serii"
        session.paused -> "Pauza"
        session.waiting -> "Czas minął"
        !countdown -> "Czas serii"
        session.current?.transition == Transition.AUTO -> "Automatyczne przejście"
        else -> "Potwierdź po czasie"
    }
    Surface(modifier.fillMaxWidth(), color = if (rest) Info else CardColor, shape = RoundedCornerShape(18.dp)) {
        if (small) {
            Row(Modifier.padding(horizontal = 12.dp, vertical = 4.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                Column(Modifier.weight(1f)) {
                    Text(label, color = if (session.paused) Warning else Muted, fontSize = 11.sp, lineHeight = 14.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
                    TimerDigits(timeText, 28f, fg, Modifier.fillMaxWidth().height(if (compact) 34.dp else 44.dp))
                }
                if (exercise.weighted) WeightControl(exercise, Modifier.weight(1f), onWeight)
                IconButton(onPause, enabled = !session.waiting && !busy, modifier = Modifier.size(48.dp)) {
                    Icon(if (session.paused) Icons.Rounded.PlayArrow else Icons.Rounded.Pause, if (session.paused) "Wznów" else "Pauza", tint = fg)
                }
            }
        } else {
            Column(Modifier.padding(horizontal = if (compact) 12.dp else 20.dp, vertical = if (compact) 8.dp else 20.dp),
                horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.spacedBy(4.dp)) {
                Text(label, color = fg, fontSize = 12.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
                TimerDigits(timeText, if (compact) 72f else 96f, fg, Modifier.weight(1f).fillMaxWidth())
                if (!rest && exercise.weighted && !compact) WeightControl(exercise, Modifier.fillMaxWidth(), onWeight)
                Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.Center, verticalAlignment = Alignment.CenterVertically) {
                    if (rest) {
                        IconButton(onPause, enabled = !session.waiting && !busy, modifier = Modifier.size(48.dp)) {
                            Icon(if (session.paused) Icons.Rounded.PlayArrow else Icons.Rounded.Pause,
                                if (session.paused) "Wznów" else "Pauza", tint = fg)
                        }
                        TextButton(onShorten, enabled = !busy && (remaining ?: 0) > 0, modifier = Modifier.weight(1f).height(48.dp).testTag("shorten-rest"),
                            contentPadding = PaddingValues(0.dp), colors = ButtonDefaults.textButtonColors(contentColor = fg)) { Text("−30 s", fontSize = 13.sp, maxLines = 1) }
                        TextButton(onExtend, enabled = !busy, modifier = Modifier.weight(1f).height(48.dp).testTag("extend-rest"),
                            contentPadding = PaddingValues(0.dp), colors = ButtonDefaults.textButtonColors(contentColor = fg)) { Text("+30 s", fontSize = 13.sp, maxLines = 1) }
                        IconButton(onRestDuration, enabled = !busy, modifier = Modifier.size(48.dp).testTag("edit-rest-duration")) {
                            Icon(Icons.Rounded.Tune, "Ustaw długość przerw", tint = fg)
                        }
                    } else {
                        if (compact && exercise.weighted) WeightControl(exercise, Modifier.weight(1f), onWeight)
                        if (!session.awaitingStart) TextButton(onPause, enabled = !session.waiting && !busy, colors = ButtonDefaults.textButtonColors(contentColor = fg)) {
                            Icon(if (session.paused) Icons.Rounded.PlayArrow else Icons.Rounded.Pause, null, Modifier.size(20.dp))
                            Text(if (session.paused) "Wznów" else "Pauza", Modifier.padding(start = 6.dp), fontSize = 14.sp)
                        }
                    }
                }
            }
        }
    }
}

@Composable private fun TimerDigits(value: String, maxSize: Float, color: androidx.compose.ui.graphics.Color, modifier: Modifier) {
    BoxWithConstraints(modifier, contentAlignment = Alignment.CenterStart) {
        val scale = LocalDensity.current.fontScale
        val size = minOf(maxSize, maxWidth.value / (value.length * .62f * scale), maxHeight.value / (1.2f * scale)).coerceAtLeast(1f)
        Text(value, Modifier.testTag("countdown"), fontSize = size.sp, lineHeight = (size * 1.2f).sp,
            maxLines = 1, fontWeight = FontWeight.Light, fontFamily = FontFamily.Monospace, color = color)
    }
}

@Composable private fun WeightControl(exercise: Exercise, modifier: Modifier, onClick: () -> Unit) {
    TextButton(onClick, modifier.heightIn(min = 48.dp).testTag("workout-weight"), contentPadding = PaddingValues(horizontal = 4.dp)) {
        Column(Modifier.weight(1f)) {
            Text("Ciężar", color = Muted, fontSize = 11.sp, lineHeight = 14.sp)
            Text(exerciseLoadText(exercise), color = Accent, fontSize = 17.sp, lineHeight = 22.sp, fontWeight = FontWeight.Bold, maxLines = 1, overflow = TextOverflow.Ellipsis)
        }
        Icon(Icons.Rounded.Edit, "Zmień ciężar", Modifier.size(16.dp), tint = Accent)
    }
}

@Composable private fun RepetitionControls(reps: Int, target: Int, last: Int?, compact: Boolean, modifier: Modifier,
    onReps: (Int) -> Unit, onManual: () -> Unit) {
    BoxWithConstraints(modifier.fillMaxWidth()) {
        val columns = if (maxHeight < 225.dp && maxWidth >= 280.dp) 6 else 4
        val options = Progression.repOptions(last).chunked(columns)
        Column(Modifier.fillMaxSize(), verticalArrangement = Arrangement.spacedBy(4.dp)) {
            Row(Modifier.fillMaxWidth().heightIn(min = 48.dp), verticalAlignment = Alignment.CenterVertically) {
                Column(Modifier.weight(1f)) {
                    Text("Cel: $target", color = TextColor, fontSize = 18.sp, lineHeight = 22.sp)
                    Text(last?.let { "Ostatnio: $it" } ?: "Powtórzenia", color = TextColor, fontSize = 18.sp, lineHeight = 22.sp)
                }
                IconButton({ onReps((reps - 1).coerceAtLeast(0)) }, enabled = reps > 0) { Icon(Icons.Rounded.Remove, "Mniej powtórzeń") }
                TextButton(onManual, Modifier.width(64.dp).testTag("manual-reps"), contentPadding = PaddingValues(0.dp)) {
                    Text(reps.toString(), color = Accent, fontSize = (if (reps >= 100) 20 else 28).sp, fontWeight = FontWeight.Bold, maxLines = 1)
                    Icon(Icons.Rounded.Edit, "Wpisz powtórzenia", Modifier.padding(start = 3.dp).size(15.dp))
                }
                IconButton({ onReps((reps + 1).coerceAtMost(999)) }, enabled = reps < 999) { Icon(Icons.Rounded.Add, "Więcej powtórzeń") }
            }
            Box(Modifier.weight(1f).fillMaxWidth(), contentAlignment = Alignment.Center) {
                Column(Modifier.fillMaxWidth().heightIn(max = if (compact) 158.dp else 192.dp).fillMaxHeight(), verticalArrangement = Arrangement.spacedBy(4.dp)) {
                    options.forEach { row ->
                        Row(Modifier.weight(1f), horizontalArrangement = Arrangement.spacedBy(4.dp)) {
                            row.forEach { number ->
                                FilledTonalButton({ onReps(number) }, Modifier.weight(1f).fillMaxHeight().testTag("reps-$number"), shape = RoundedCornerShape(12.dp),
                                    colors = ButtonDefaults.filledTonalButtonColors(containerColor = if (reps == number) Accent else CardColor, contentColor = if (reps == number) Ink else TextColor),
                                    contentPadding = PaddingValues(2.dp)) { Text(number.toString(), fontSize = (if (compact) 16 else 20).sp, fontWeight = FontWeight.SemiBold, maxLines = 1) }
                            }
                        }
                    }
                }
            }
        }
    }
}

@Composable fun NumberDialog(title: String, initial: String, unit: String, decimal: Boolean, onDismiss: () -> Unit, onSave: (String) -> Unit) {
    var value by rememberSaveable { mutableStateOf(initial) }
    val valid = if (decimal) parseKilograms(value) != null else value.toIntOrNull()?.let { it in 0..999 } == true
    AlertDialog(onDismissRequest = onDismiss, title = { Text(title) }, text = { OutlinedTextField(value, { value = it }, Modifier.fillMaxWidth(), suffix = { Text(unit) }, singleLine = true,
        keyboardOptions = KeyboardOptions(keyboardType = if (decimal) KeyboardType.Decimal else KeyboardType.Number), isError = !valid) },
        confirmButton = { TextButton({ onSave(value) }, enabled = valid) { Text("Zastosuj") } }, dismissButton = { TextButton(onDismiss) { Text("Anuluj") } })
}

@Composable fun ResultDialog(exercise: Exercise, initial: SetResult?, onDismiss: () -> Unit, onSave: (Int?, Int?, Int?) -> Unit) {
    var amount by rememberSaveable { mutableStateOf((if (exercise.mode == ExerciseMode.TIME) initial?.seconds else initial?.reps)?.toString() ?: "") }
    var weight by rememberSaveable { mutableStateOf(kilograms(initial?.weightGrams ?: exercise.weightGrams)) }
    val value = amount.toIntOrNull()
    val validAmount = amount.isBlank() || value?.let { it in 0..(if (exercise.mode == ExerciseMode.TIME) 86400 else 999) } == true
    val grams = parseKilograms(weight)
    AlertDialog(onDismissRequest = onDismiss, title = { Text("Popraw wynik") }, text = {
        Column(Modifier.verticalScroll(rememberScrollState()), verticalArrangement = Arrangement.spacedBy(12.dp)) {
            Text(exercise.name, style = MaterialTheme.typography.titleMedium)
            if (exercise.mode != ExerciseMode.NOTE) OutlinedTextField(amount, { amount = it }, Modifier.fillMaxWidth(), label = { Text(if (exercise.mode == ExerciseMode.TIME) "Wykonany czas (sekundy)" else "Powtórzenia") },
                keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number), singleLine = true, isError = !validAmount, supportingText = { Text("Puste pole oznacza brak wyniku.") })
            if (exercise.weighted) OutlinedTextField(weight, { weight = it }, Modifier.fillMaxWidth(), label = { Text("Ciężar") }, suffix = { Text("kg") }, keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal), singleLine = true, isError = grams == null)
        }
    }, confirmButton = { TextButton({ onSave(if (exercise.mode == ExerciseMode.REPS) value else null, if (exercise.mode == ExerciseMode.TIME) value else null, if (exercise.weighted) grams else null) }, enabled = validAmount && (!exercise.weighted || grams != null)) { Text("Zapisz wynik") } }, dismissButton = { TextButton(onDismiss) { Text("Anuluj") } })
}
