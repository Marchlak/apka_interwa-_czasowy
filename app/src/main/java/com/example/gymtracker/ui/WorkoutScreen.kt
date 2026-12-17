package com.example.gymtracker.ui

import androidx.activity.compose.BackHandler
import android.os.SystemClock
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.foundation.combinedClickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.Undo
import androidx.compose.material.icons.outlined.Info
import androidx.compose.material.icons.rounded.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.foundation.text.BasicText
import androidx.compose.foundation.text.TextAutoSize
import androidx.compose.ui.text.TextStyle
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
    onChange: ((WorkoutSession) -> WorkoutSession) -> Unit, onHistory: () -> Unit, onRestDuration: (String, Boolean, Int) -> Unit) {
    var now by remember { mutableLongStateOf(SystemClock.elapsedRealtime()) }
    LaunchedEffect(session.id) { while (true) { now = SystemClock.elapsedRealtime(); delay(100) } }
    val step = session.current ?: return
    val exercise = session.exercise() ?: return
    val rest = step.kind == StepKind.REST
    val warmup = !rest && exercise.isWarmup
    val blueTimer = rest || warmup
    val previousExercise = remember(exercise.entryId, exercise.exerciseId, exercise.mode, history) {
        ExerciseHistory.latest(exercise, history)
    }
    val last = previousExercise?.result(step.set, step.side)?.takeIf { it.status == ResultStatus.RECORDED }
    var reps by rememberSaveable(step.id) { mutableIntStateOf(last?.reps ?: exercise.target(step.set)) }
    var finish by remember { mutableStateOf(false) }
    var manual by remember { mutableStateOf(false) }
    var weight by remember { mutableStateOf(false) }
    var editStep by remember(step.id) { mutableStateOf<Step?>(null) }
    var expandedExerciseId by rememberSaveable(session.id) { mutableStateOf<String?>(null) }
    BackHandler(enabled = expandedExerciseId != null) { expandedExerciseId = null }
    var description by remember(step.id) { mutableStateOf<Exercise?>(null) }
    var warmupOptions by remember(step.id) { mutableStateOf(false) }
    var weightUnlocked by remember(step.id) { mutableStateOf(false) }
    var editRest by rememberSaveable(step.id) { mutableStateOf(false) }
    val allWork = remember(session.steps) { session.steps.filter { it.kind == StepKind.WORK } }
    val next = remember(session.steps, session.index, session.skippedEntries) {
        session.steps.drop(session.index + 1).firstOrNull { it.kind == StepKind.WORK && it.entryId !in session.skippedEntries }
    }
    val nextExercise = next?.let(session::exercise)
    var editUpcoming by rememberSaveable(session.id) { mutableStateOf<String?>(null) }
    val openUpcoming: (() -> Unit)? = if (next != null && nextExercise != null && nextExercise.mode != ExerciseMode.NOTE && !busy)
        ({ editUpcoming = next.id }) else null
    val focus = if (blueTimer) next ?: step else step
    val shown = session.exercise(focus) ?: exercise
    val previousNext = remember(nextExercise, history) { nextExercise?.let { ExerciseHistory.latest(it, history, requireRecordedResult = it.entryId != exercise.entryId) } }
    var showUpcomingHistory by rememberSaveable(step.id) { mutableStateOf(false) }
    var editAfter by remember(step.id, editRest) { mutableStateOf(false) }
    val remaining = session.remaining(now)
    val timedWork = !rest && step.seconds > 0
    val repSet = !rest && exercise.mode == ExerciseMode.REPS
    val elapsedSeconds = if (repSet && session.waiting) {
        step.seconds + (now - session.stageStartedMs).coerceAtLeast(0) / 1000
    } else session.elapsed(now) / 1000
    val time = if (timedWork) {
        val elapsed = if (repSet) elapsedSeconds else elapsedSeconds.coerceAtMost(step.seconds.toLong())
        "${shortClock(elapsed)} / ${shortClock(step.seconds.toLong())}"
    } else shortClock(if (remaining != null) (remaining + 999) / 1000 else elapsedSeconds)
    val previousWork = remember(session.steps, session.index, session.results) {
        session.steps.take(session.index).lastOrNull { it.kind == StepKind.WORK && it.id in session.results }
    }
    val pause = { onChange { WorkoutEngine.pause(it, SystemClock.elapsedRealtime()) } }
    val position = session.results.size
    val secondaryActions: @Composable () -> Unit = {
        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(6.dp)) {
            TextButton({ onChange { WorkoutEngine.complete(it, System.currentTimeMillis(), SystemClock.elapsedRealtime(), omit = true) } },
                Modifier.weight(1f).height(48.dp).testTag("omit-result"), enabled = !session.paused && !busy, contentPadding = PaddingValues(0.dp)) {
                Text("Bez wyniku", color = Muted, fontSize = 13.sp)
            }
            key(session.id, step.id, session.stageStartedMs) {
                HoldToSkipButton(!busy, Modifier.weight(1.4f).height(48.dp)) {
                    onChange { WorkoutEngine.skipExercise(it, System.currentTimeMillis(), SystemClock.elapsedRealtime()) }
                }
            }
        }
    }
    BoxWithConstraints(Modifier.fillMaxSize().background(Ink).testTag("workout-screen")) {
        val landscape = maxWidth > maxHeight
        val compact = maxHeight < 700.dp || LocalDensity.current.fontScale > 1.15f
        val topBar: @Composable () -> Unit = {
            Row(Modifier.fillMaxWidth().height(if (compact) 48.dp else 52.dp).background(Mantle), verticalAlignment = Alignment.CenterVertically) {
                IconButton({ onChange { WorkoutEngine.previousStep(it, System.currentTimeMillis(), SystemClock.elapsedRealtime()) } },
                    enabled = !busy && WorkoutEngine.canGoBackStep(session), modifier = Modifier.size(48.dp).testTag("previous-step")) {
                    Icon(Icons.AutoMirrored.Rounded.Undo, "Cofnij o jeden etap")
                }
                Row(Modifier.weight(1f), verticalAlignment = Alignment.CenterVertically) {
                    Text(session.plan.name, Modifier.weight(1f, fill = false), fontSize = 15.sp, fontWeight = FontWeight.Bold,
                        maxLines = 1, overflow = TextOverflow.Ellipsis)
                    Figures("$position/${allWork.size}", Modifier.padding(start = 4.dp), 13, Muted)
                }
                if (repSet) {
                    val left = step.seconds - elapsedSeconds
                    val overdue = left <= 0
                    val clock = if (overdue) "+${shortClock(-left)}" else shortClock(left)
                    Row(Modifier.height(48.dp).testTag("countdown")
                        .clickable(enabled = !busy && !session.waiting, onClick = pause)
                        .semantics {
                            contentDescription = when {
                                session.waiting -> "Czas serii minął"
                                session.paused -> "Wznów"
                                else -> "Pauza"
                            }
                        }.padding(horizontal = 4.dp), verticalAlignment = Alignment.CenterVertically) {
                        Icon(when {
                            session.paused -> Icons.Rounded.PlayArrow
                            overdue -> Icons.Rounded.Notifications
                            else -> Icons.Rounded.Timer
                        }, null, Modifier.size(16.dp), tint = if (overdue) Warning else Accent)
                        Figures(clock, Modifier.padding(start = 4.dp), 16, if (overdue) Warning else Accent, bold = true)
                    }
                }
                IconButton(onHistory, Modifier.size(40.dp)) { Icon(Icons.Rounded.EditNote, "Wyniki treningu") }
                IconButton({ finish = true }, Modifier.size(40.dp)) { Icon(Icons.Rounded.Close, "Zakończ trening", tint = Muted) }
            }
            if (!blueTimer) Canvas(Modifier.fillMaxWidth().height(3.dp)) {
                val count = allWork.size.coerceAtLeast(1)
                val width = size.width / count
                allWork.forEachIndexed { index, work ->
                    drawRect(when { work.id == step.id -> Muted; work.id in session.results -> Accent; else -> CardColor },
                        topLeft = Offset(index * width, 0f), size = Size((width - minOf(1.dp.toPx(), width / 3)).coerceAtLeast(0f), size.height))
                }
            }
        }
        val timerBand: @Composable () -> Unit = {
            Column(Modifier.fillMaxWidth().background(Info).padding(horizontal = 14.dp)) {
                Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
                    val duration = shortClock(step.seconds.toLong())
                    Text(if (warmup) "ROZGRZEWKA $duration" + if (step.side != Side.BOTH) " · ${sideLabel(step.side)}" else ""
                        else "PRZERWA $duration · " + if (session.isExerciseRest(step)) "PRZED NASTĘPNYM" else "MIĘDZY SERIAMI",
                        Modifier.weight(1f), color = Crust, fontSize = 11.sp, fontWeight = FontWeight.Bold, letterSpacing = .8.sp, maxLines = 2)
                    IconButton({ if (warmup) warmupOptions = true else editRest = true }, Modifier.size(width = 48.dp, height = if (compact) 48.dp else 40.dp).testTag(if (warmup) "warmup-details" else "edit-rest-duration"), enabled = !busy) {
                        Icon(Icons.Rounded.Tune, if (warmup) "Opcje rozgrzewki" else "Ustaw długość przerw", tint = Crust)
                    }
                }
                Row(Modifier.fillMaxWidth().padding(bottom = 6.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(4.dp)) {
                    if (warmup) WorkClock(time, Modifier.weight(1f), Crust)
                    else Figures(time, Modifier.weight(1f).testTag("countdown"), if (landscape) 32 else if (compact) 40 else 50, Crust, true)
                    val stageTag = if (warmup) "warmup" else "rest"
                    listOf(false, true).forEach { add ->
                        Box(Modifier.size(48.dp).background(Crust.copy(alpha = .14f), RoundedCornerShape(12.dp))
                            .combinedClickable(enabled = !busy && (add || (remaining ?: 0) > 0 || openUpcoming != null),
                                onLongClickLabel = "Zmień ciężar kolejnego ćwiczenia", onLongClick = openUpcoming,
                                onClick = {
                                    if (add || (remaining ?: 0) > 0) onChange {
                                        if (warmup) WorkoutEngine.adjustWarmup(it, if (add) WorkoutEngine.TIMER_STEP_SECONDS else -WorkoutEngine.TIMER_STEP_SECONDS,
                                            System.currentTimeMillis(), SystemClock.elapsedRealtime())
                                        else if (add) WorkoutEngine.extendRest(it, SystemClock.elapsedRealtime())
                                        else WorkoutEngine.shortenRest(it, System.currentTimeMillis(), SystemClock.elapsedRealtime())
                                    }
                                }).testTag(if (add) "extend-$stageTag" else "shorten-$stageTag"), contentAlignment = Alignment.Center) {
                            Figures((if (add) "+" else "−") + "${WorkoutEngine.TIMER_STEP_SECONDS} s", size = 14, color = Crust, bold = true)
                        }
                    }
                    IconButton({ if (session.awaitingStart) onChange { WorkoutEngine.startTimer(it, SystemClock.elapsedRealtime()) } else pause() },
                        Modifier.size(48.dp).background(Crust, RoundedCornerShape(12.dp)), enabled = !busy && !session.waiting) {
                        Icon(if (session.paused || session.awaitingStart) Icons.Rounded.PlayArrow else Icons.Rounded.Pause,
                            if (session.awaitingStart) "Uruchom odliczanie" else if (session.paused) "Wznów" else "Pauza", tint = Info)
                    }
                }
            }
            Box(Modifier.fillMaxWidth().height(4.dp).background(Info)) {
                Spacer(Modifier.fillMaxSize().background(Crust.copy(alpha = .18f)))
                val elapsedFraction = 1f - ((remaining ?: 0L).toFloat() / (step.seconds * 1000L).coerceAtLeast(1)).coerceIn(0f, 1f)
                Spacer(Modifier.fillMaxWidth(elapsedFraction).fillMaxHeight().background(Crust))
            }
        }
        val preview: @Composable () -> Unit = {
            if (nextExercise != null) {
                Column(Modifier.fillMaxWidth().padding(horizontal = 12.dp, vertical = 3.dp)) {
                    Text(nextExercise.name, Modifier.testTag("upcoming-exercise"), fontWeight = FontWeight.Bold, fontSize = 15.sp,
                        lineHeight = 18.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
                    LoadChip(nextExercise, openUpcoming)
                    if (!landscape && previousNext != null && previousNext.steps.size <= 3)
                        PreviousWorkoutSummary(previousNext, compact = true)
                    else Figures(previousWorkoutDateText(previousNext), Modifier.clickable { showUpcomingHistory = true }, size = 11, color = Muted)
                }
            }
        }
        val correction: @Composable (Step, () -> Unit) -> Unit = { old, close ->
            session.exercise(old)?.let { entry ->
                key(old.id) {
                    InlineResultEditor(entry, session.results[old.id], busy, onCancel = close) { n, seconds, grams ->
                        onChange { WorkoutEngine.editResult(it, old.id, n, seconds, grams, System.currentTimeMillis()) }
                        close()
                    }
                }
            }
        }
        val ledger: @Composable (Modifier) -> Unit = { modifier ->
            val summaryOpen = expandedExerciseId != null
            val contentScroll = rememberScrollState()
            Column(if (summaryOpen) modifier.verticalScroll(contentScroll) else modifier) {
                val done = expandedExerciseId?.let { id -> session.plan.exercises.find { it.entryId == id } }
                    ?: previousWork?.takeIf { blueTimer }?.let(session::exercise)
                if (done != null) {
                    val expanded = expandedExerciseId == done.entryId
                    val toggleLabel = if (expanded) "Zwiń serie ćwiczenia" else "Pokaż serie ćwiczenia"
                    Row(Modifier.fillMaxWidth().height(48.dp).clickable(onClickLabel = toggleLabel) {
                        editStep = null
                        expandedExerciseId = if (expanded) null else done.entryId
                    }.semantics { contentDescription = "$toggleLabel: ${done.name}" }.padding(horizontal = 12.dp),
                        verticalAlignment = Alignment.CenterVertically) {
                        val recorded = session.steps.lastOrNull { it.entryId == done.entryId && it.id in session.results }
                            ?.let { session.results[it.id]?.status == ResultStatus.RECORDED } == true
                        Icon(if (recorded) Icons.Rounded.Check else Icons.Rounded.Remove, null, Modifier.size(18.dp), tint = if (recorded) Success else Muted)
                        Text(done.name, Modifier.weight(1f).padding(start = 6.dp), maxLines = 1, overflow = TextOverflow.Ellipsis, fontSize = 13.sp)
                        Figures(seriesSummary(session, done, completedOnly = true), Modifier.widthIn(max = 135.dp), 13, Muted)
                        if (Progression.achieved(session, done)) Icon(Icons.Rounded.ArrowUpward,
                            "Większy ciężar na następnym treningu", Modifier.size(18.dp), tint = Success)
                        Icon(if (expanded) Icons.Rounded.ExpandLess else Icons.Rounded.ExpandMore, null,
                            Modifier.size(18.dp), tint = Muted)
                    }
                    HorizontalDivider(color = CardColor)
                    if (expanded) CompletedExerciseSets(session, done, correction)
                }
                Row(Modifier.fillMaxWidth().padding(start = 16.dp, top = if (compact) 4.dp else 14.dp, end = 8.dp, bottom = if (compact || blueTimer) 0.dp else 10.dp), verticalAlignment = Alignment.CenterVertically) {
                    if (session.plan.linkedExercises(shown).isNotEmpty()) Icon(Icons.Rounded.Link, "Seria łączona", Modifier.size(16.dp), tint = Warning)
                    Column(Modifier.weight(1f)) {
                        Text(shown.name, Modifier.testTag(if (blueTimer && next != null) "upcoming-exercise" else "exercise-name"), fontSize = 20.sp, lineHeight = 23.sp,
                            fontWeight = FontWeight.Bold, maxLines = if (compact) 1 else 2, overflow = TextOverflow.Ellipsis)
                        val scheme = exerciseSummary(shown).replace(" powt.", "")
                        if (repSet) {
                            Row(verticalAlignment = Alignment.CenterVertically) {
                                Figures("Seria $time", Modifier.testTag("rep-set-time"), 14,
                                    if (session.waiting) Warning else Accent, bold = true)
                                Figures(" · $scheme", Modifier.weight(1f), 12, Muted)
                            }
                        } else {
                            Figures("$scheme · przerwy ${shortClock(shown.restSeconds.toLong())} / ${shortClock(shown.restAfter().toLong())}",
                                size = 12, color = Muted)
                        }
                    }
                    if (shown.note.isNotBlank()) IconButton({ description = shown }, Modifier.size(40.dp)) {
                        Icon(Icons.Outlined.Info, if (blueTimer && next != null) "Szczegóły następnego ćwiczenia" else "Szczegóły ćwiczenia", Modifier.size(20.dp), tint = Muted)
                    }
                }
                if (blueTimer && next != null) Box(Modifier.padding(start = 14.dp, top = 3.dp, bottom = 4.dp)) { LoadChip(shown, openUpcoming) }
                if (!blueTimer && exercise.mode != ExerciseMode.REPS && nextExercise != null) {
                    if (nextExercise.entryId != exercise.entryId) preview()
                    else Box(Modifier.padding(start = 14.dp, top = 4.dp)) { LoadChip(nextExercise, openUpcoming) }
                }
                SetLedger(session, focus, history, reps, blueTimer, compact, previousWork, if (summaryOpen) Modifier.fillMaxWidth() else Modifier.weight(1f),
                    editing = editStep, editor = { old -> correction(old) { editStep = null } }) {
                    editStep = if (editStep == it) null else it
                }
            }
        }
        val panel: @Composable (Modifier) -> Unit = { modifier ->
            Column(modifier.background(Mantle, RoundedCornerShape(topStart = 22.dp, topEnd = 22.dp))
                .padding(start = if (compact) 8.dp else 16.dp, end = if (compact) 8.dp else 16.dp,
                    top = if (compact) 3.dp else 14.dp, bottom = if (compact) 3.dp else if (blueTimer) 8.dp else 0.dp),
                verticalArrangement = Arrangement.spacedBy(if (compact) 3.dp else 8.dp)) {
                if (!blueTimer && exercise.extraLoads != ExtraLoads()) {
                    Figures(exercise.extraLoads.labels().joinToString(" · "), size = 13, color = Accent)
                }
                if (!rest && exercise.mode == ExerciseMode.REPS) {
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        if (exercise.weighted) {
                            val grams = exercise.weightGrams ?: 0
                            fun adjust(delta: Int) = onChange { s ->
                                val current = s.exercise(step)?.weightGrams ?: 0
                                WorkoutEngine.setWeight(s, exercise.entryId, (current + delta).coerceIn(0, 2000000))
                            }
                            JournalStepper("KG", kilograms(exercise.weightGrams).ifEmpty { "—" }, "workout-weight", Modifier.weight(1.2f),
                                "Mniejszy ciężar", "Większy ciężar", !busy && grams > 0, !busy && grams < 2000000,
                                { adjust(-exercise.incrementGrams) }, { adjust(exercise.incrementGrams) }, { weight = true },
                                onUnlock = if (weightUnlocked) null else { { weightUnlocked = true } })
                        }
                        JournalStepper("POWT", reps.toString(), "manual-reps", Modifier.weight(1f), "Mniej powtórzeń", "Więcej powtórzeń",
                            reps > 0, reps < 999, { reps-- }, { reps++ }, { manual = true })
                    }
                    RepTiles(reps, exercise.target(step.set), compact) { reps = it }
                } else if (!blueTimer) {
                    Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
                        if (timedWork) WorkClock(time, Modifier.weight(1f), TextColor)
                        else Figures(time, Modifier.weight(1f).testTag("countdown"), if (compact) 38 else 50, TextColor, true)
                        if (exercise.weighted) Box(Modifier.testTag("workout-weight").combinedClickable(
                            onClick = { if (weightUnlocked) weight = true }, onLongClick = { weightUnlocked = true },
                            onLongClickLabel = "Odblokuj ciężar").padding(8.dp)) {
                            Figures(exerciseLoadText(exercise), color = if (weightUnlocked) Accent else Dim)
                        }
                        if (!session.awaitingStart) IconButton(pause, enabled = !busy && !session.waiting) {
                            Icon(if (session.paused) Icons.Rounded.PlayArrow else Icons.Rounded.Pause, if (session.paused) "Wznów" else "Pauza")
                        }
                    }
                    if (session.waiting || step.side != Side.BOTH) Figures(listOfNotNull(
                        if (session.waiting) "Czas minął" else null, if (step.side != Side.BOTH) "${sideLabel(step.side)} strona" else null
                    ).joinToString(" · "), size = 13, color = Muted)
                }
                Button(onClick = {
                    if (session.awaitingStart) onChange { WorkoutEngine.startTimer(it, SystemClock.elapsedRealtime()) }
                    else onChange { WorkoutEngine.complete(it, System.currentTimeMillis(), SystemClock.elapsedRealtime(),
                        reps = reps.takeIf { !rest && exercise.mode == ExerciseMode.REPS }) }
                }, modifier = Modifier.fillMaxWidth().height(if (compact) 48.dp else 56.dp).testTag("complete-step"),
                    enabled = !session.paused && !busy, shape = RoundedCornerShape(16.dp), contentPadding = PaddingValues(horizontal = 8.dp)) {
                    Text(when {
                        session.awaitingStart -> if (warmup) "Zacznij rozgrzewkę" else "Start"
                        warmup -> "Zakończ rozgrzewkę"
                        rest -> if (session.waiting) "Zacznij ćwiczenie" else "Zacznij serię ${(next?.set ?: 0) + 1} teraz"
                        exercise.mode == ExerciseMode.REPS -> "Zapisz serię ${step.set + 1} · $reps powt."
                        exercise.mode == ExerciseMode.TIME -> "Zapisz czas"
                        else -> "Wykonane"
                    }, fontSize = 16.sp, fontWeight = FontWeight.Bold, maxLines = 1)
                    Icon(if (rest || session.awaitingStart) Icons.Rounded.PlayArrow else Icons.Rounded.Check, null, Modifier.padding(start = 6.dp).size(20.dp))
                }
                if (!blueTimer) secondaryActions()

            }
        }
        if (landscape) Row(Modifier.fillMaxSize()) {
            Column(Modifier.weight(1f)) {
                topBar()
                ledger(Modifier.weight(1f))
            }
            Column(Modifier.weight(1f).fillMaxHeight(), verticalArrangement = Arrangement.Bottom) {
                if (blueTimer) timerBand()
                panel(Modifier.fillMaxWidth())
            }
        } else Column(Modifier.fillMaxSize()) {
            if (blueTimer) timerBand()
            topBar()
            ledger(Modifier.weight(1f))
            if (editStep == null || expandedExerciseId != null) panel(Modifier.fillMaxWidth())
        }
    }
    if (editRest) {
        val activeAfter = session.isExerciseRest(step)
        val owner = if (!editAfter && activeAfter) nextExercise?.let { e ->
            session.plan.linkedExercises(e).lastOrNull { it.sets > (next?.set ?: 0) } ?: e
        } ?: exercise else exercise
        val seconds = if (owner.entryId == exercise.entryId && editAfter == activeAfter) step.seconds
            else if (editAfter) owner.restAfter() else owner.restSeconds
        WorkoutRestDialog(seconds, busy, onDismiss = { editRest = false },
            onSave = { onRestDuration(owner.entryId, editAfter, it); editRest = false },
            exerciseName = owner.name, betweenExercises = editAfter, onTypeChange = { editAfter = it })
    }
    description?.let { e ->
        AlertDialog(onDismissRequest = { description = null }, title = { Text(e.name) },
            text = { Text(e.note, Modifier.verticalScroll(rememberScrollState())) },
            confirmButton = { TextButton({ description = null }) { Text("Zamknij") } })
    }
    if (warmupOptions) AlertDialog(onDismissRequest = { warmupOptions = false }, title = { Text("Rozgrzewka") },
        text = { Column { if (exercise.note.isNotBlank()) Text(exercise.note)
            if (exercise.weighted) Box(Modifier.combinedClickable(onClick = { if (weightUnlocked) weight = true },
                onLongClick = { weightUnlocked = true }, onLongClickLabel = "Odblokuj ciężar").padding(8.dp)) {
                Figures(exerciseLoadText(exercise), color = if (weightUnlocked) Accent else Dim)
            }
            secondaryActions()
        } }, confirmButton = { TextButton({ warmupOptions = false }) { Text("Zamknij") } })
    if (showUpcomingHistory && nextExercise != null) AlertDialog(
        onDismissRequest = { showUpcomingHistory = false },
        title = { Text(nextExercise.name) },
        text = { PreviousWorkoutSummary(previousNext, Modifier.verticalScroll(rememberScrollState())) },
        confirmButton = { TextButton({ showUpcomingHistory = false }) { Text("Zamknij") } },
    )
    editUpcoming?.let { targetId ->
        val target = session.steps.drop(session.index).firstOrNull { it.id == targetId && it.entryId !in session.skippedEntries }
        val entry = target?.let(session::exercise)
        if (entry == null || !session.active) {
            LaunchedEffect(targetId) { editUpcoming = null }
        } else key(targetId) {
            var value by rememberSaveable { mutableStateOf(kilograms(entry.weightGrams ?: 0)) }
            val grams = parseKilograms(value)
            AlertDialog(onDismissRequest = { editUpcoming = null }, title = { Text("Ciężar w tym treningu") }, text = {
                Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                    Text(entry.name, color = Accent)
                    LoadField("Dodatkowy ciężar", "kg", value, entry.incrementGrams) { value = it }
                }
            }, confirmButton = {
                TextButton({
                    if (grams != null) onChange { WorkoutEngine.setUpcomingWeight(it, targetId, grams) }
                    editUpcoming = null
                }, enabled = !busy && grams != null) { Text("Zastosuj") }
            }, dismissButton = { TextButton({ editUpcoming = null }) { Text("Anuluj") } })
        }
    }
    if (manual) NumberDialog("Liczba powtórzeń", reps.toString(), "powt.", decimal = false, onDismiss = { manual = false }) { value -> value.toIntOrNull()?.takeIf { it in 0..999 }?.let { reps = it; manual = false } }
    if (weight) NumberDialog("Ciężar", kilograms(exercise.weightGrams), "kg", decimal = true, onDismiss = { weight = false }) { value -> parseKilograms(value)?.let { grams -> onChange { WorkoutEngine.setWeight(it, exercise.entryId, grams) }; weight = false } }
    if (finish) FinishWorkoutDialog(busy, onDismiss = { finish = false }, onFinish = {
        finish = false
        onChange { WorkoutEngine.finish(it, System.currentTimeMillis()) }
    })
}

@Composable private fun LoadChip(e: Exercise, onEdit: (() -> Unit)?) {
    val edit = if (onEdit == null) Modifier else Modifier.clickable(role = Role.Button, onClickLabel = "Zmień ciężar", onClick = onEdit)
    Row(Modifier.testTag("next-weight").clip(RoundedCornerShape(8.dp)).background(Warning).then(edit).padding(horizontal = 9.dp, vertical = 4.dp),
        verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(5.dp)) {
        if (e.weighted) Icon(Icons.Rounded.FitnessCenter, null, Modifier.size(16.dp), tint = Crust)
        if (onEdit != null) Icon(Icons.Rounded.Edit, "Zmień ciężar", Modifier.size(16.dp), tint = Crust)
        Figures(if (e.weighted) "Przygotuj ${exerciseLoadText(e)}" else exerciseLoadText(e), size = 14, color = Crust, bold = true)
    }
}

@Composable fun FinishWorkoutDialog(busy: Boolean, onDismiss: () -> Unit, onFinish: () -> Unit) {
    AlertDialog(onDismissRequest = onDismiss, title = { Text("Zakończyć trening?") },
        text = { Text("Wszystkie zapisane serie zostaną w historii. Brakujące wyniki możesz uzupełnić później.") },
        confirmButton = { TextButton(onFinish, enabled = !busy) { Text("Zakończ i zapisz") } },
        dismissButton = { TextButton(onDismiss) { Text("Ćwiczę dalej") } })
}

@Composable private fun HoldToSkipButton(enabled: Boolean, modifier: Modifier = Modifier, onSkip: () -> Unit) {
    val shape = RoundedCornerShape(12.dp)
    Surface(modifier = modifier.testTag("skip-exercise").clip(shape).combinedClickable(
        enabled = enabled, role = Role.Button, onClick = {},
        onLongClickLabel = "Pomiń ćwiczenie", onLongClick = onSkip),
        shape = shape, color = Color.Transparent, border = BorderStroke(1.dp, CardColor)) {
        Box(contentAlignment = Alignment.Center) { Text("Pomiń · przytrzymaj", color = Muted, fontSize = 13.sp, maxLines = 1) }
    }
}

@Composable fun NumberDialog(title: String, initial: String, unit: String, decimal: Boolean, onDismiss: () -> Unit, onSave: (String) -> Unit) {
    var value by rememberSaveable { mutableStateOf(initial) }
    val valid = if (decimal) parseKilograms(value) != null else value.toIntOrNull()?.let { it in 0..999 } == true
    AlertDialog(onDismissRequest = onDismiss, title = { Text(title) }, text = { OutlinedTextField(value, { value = it }, Modifier.fillMaxWidth(), suffix = { Text(unit) }, singleLine = true,
        textStyle = LocalTextStyle.current.copy(fontFamily = FontFamily.Monospace), keyboardOptions = KeyboardOptions(keyboardType = if (decimal) KeyboardType.Decimal else KeyboardType.Number), isError = !valid) },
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
                textStyle = LocalTextStyle.current.copy(fontFamily = FontFamily.Monospace), keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number), singleLine = true, isError = !validAmount, supportingText = { Text("Puste pole oznacza brak wyniku.") })
            if (exercise.weighted) OutlinedTextField(weight, { weight = it }, Modifier.fillMaxWidth(), label = { Text("Ciężar") }, suffix = { Text("kg") }, textStyle = LocalTextStyle.current.copy(fontFamily = FontFamily.Monospace), keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal), singleLine = true, isError = grams == null)
        }
    }, confirmButton = { TextButton({ onSave(if (exercise.mode == ExerciseMode.REPS) value else null, if (exercise.mode == ExerciseMode.TIME) value else null, if (exercise.weighted) grams else null) }, enabled = validAmount && (!exercise.weighted || grams != null)) { Text("Zapisz wynik") } }, dismissButton = { TextButton(onDismiss) { Text("Anuluj") } })
}

@Composable
private fun WorkClock(time: String, modifier: Modifier, color: Color) {
    BasicText(
        text = time, modifier = modifier.testTag("countdown"), maxLines = 1,
        style = TextStyle(color = color, fontSize = 36.sp,
            fontWeight = FontWeight.Bold, fontFamily = FontFamily.Monospace),
        autoSize = TextAutoSize.StepBased(minFontSize = 10.sp, maxFontSize = 36.sp)
    )
}
