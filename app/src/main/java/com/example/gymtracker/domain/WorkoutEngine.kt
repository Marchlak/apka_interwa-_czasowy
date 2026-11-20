package com.example.gymtracker.domain

/** Pure state transitions: the service supplies monotonic time; storage commits one revision atomically. */
object WorkoutEngine {
    fun compile(plan: WorkoutPlan): List<Step> = buildList {
        var i = 0
        while (i < plan.exercises.size) {
            val first = plan.exercises[i]
            val block = if (first.group == null) listOf(first) else plan.exercises.drop(i).takeWhile { it.group == first.group }
            val rounds = block.maxOf { it.sets }
            repeat(rounds) { round ->
                val members = block.filter { round < it.sets }
                members.forEach { exercise ->
                    val sides = if (exercise.unilateral) listOf(Side.LEFT, Side.RIGHT) else listOf(Side.BOTH)
                    sides.forEach { side ->
                        add(Step(entryId = exercise.entryId, set = round, side = side, seconds = exercise.duration(), transition = exercise.effectiveWorkTransition))
                    }
                }
                val last = members.last()
                val rest = if (round < rounds - 1) last.restSeconds else last.restAfter()
                if (rest > 0 && (round < rounds - 1 || i + block.size < plan.exercises.size)) {
                    add(Step(entryId = last.entryId, set = round, kind = StepKind.REST, seconds = rest,
                        transition = last.restTransition, groupEntries = members.map { it.entryId }))
                }
            }
            i += block.size
        }
    }

    fun start(plan: WorkoutPlan, wall: Long, mono: Long, boot: String): WorkoutSession {
        require(plan.exercises.isNotEmpty())
        require(plan.exercises.all { it.sets > 0 && (!it.weighted || it.weightGrams != null) })
        val session = WorkoutSession(plan = plan, startedAt = wall, steps = compile(plan), bootId = boot)
        return enter(session, 0, wall, mono)
    }

    private fun enter(session: WorkoutSession, startIndex: Int, wall: Long, mono: Long): WorkoutSession {
        var index = startIndex
        while (index < session.steps.size) {
            val step = session.steps[index]
            val skip = if (step.kind == StepKind.WORK) step.entryId in session.skippedEntries
                else step.seconds == 0 || step.groupEntries.all { it in session.skippedEntries }
            if (!skip) break
            index++
        }
        val step = session.steps.getOrNull(index)
        val awaitingStart = step?.kind == StepKind.WORK && session.exercise(step)?.mode == ExerciseMode.TIME
        val durationMs = step?.seconds?.takeIf { it > 0 }?.times(1000L)
        return session.copy(index = index, paused = false, waiting = false, awaitingStart = awaitingStart,
            remainingMs = if (awaitingStart) durationMs else null,
            stageStartedMs = mono, elapsedBeforeMs = 0, deadlineMs = if (awaitingStart) null else durationMs?.plus(mono),
            finishedAt = if (step == null) wall else null, revision = session.revision + 1,
            previousWorkIndices = if (startIndex > session.index && session.current?.kind == StepKind.WORK)
                workHistory(session) + session.index else session.previousWorkIndices,
            previousStepIndices = if (startIndex > session.index &&
                session.current?.let { it.kind != StepKind.REST || it.seconds > 0 } == true)
                stepHistory(session) + session.index else stepHistory(session))
    }

    fun startTimer(s: WorkoutSession, mono: Long): WorkoutSession {
        if (!s.active || !s.awaitingStart) return s
        val duration = s.current?.seconds ?: return s
        return s.copy(awaitingStart = false, paused = false, remainingMs = null, deadlineMs = mono + duration * 1000L,
            stageStartedMs = mono, elapsedBeforeMs = 0, revision = s.revision + 1)
    }

    fun tick(s: WorkoutSession, wall: Long, mono: Long): WorkoutSession {
        if (!s.active || s.paused || s.waiting || s.deadlineMs == null || mono < s.deadlineMs) return s
        val step = s.current ?: return s
        return if (step.transition == Transition.CONFIRM) s.copy(waiting = true, remainingMs = 0, deadlineMs = null,
            elapsedBeforeMs = step.seconds * 1000L, revision = s.revision + 1)
        else if (step.kind == StepKind.REST) enter(s, s.index + 1, wall, mono)
        else complete(s, wall, mono, reps = null, seconds = if (s.exercise()?.mode == ExerciseMode.TIME) step.seconds else null)
    }

    fun complete(s: WorkoutSession, wall: Long, mono: Long, reps: Int? = null, seconds: Int? = null, omit: Boolean = false): WorkoutSession {
        if (!s.active || s.paused || (s.awaitingStart && !omit)) return s
        val step = s.current ?: return s
        if (step.kind == StepKind.REST) return enter(s, s.index + 1, wall, mono)
        val exercise = s.exercise() ?: return s
        require(reps == null || reps in 0..999)
        require(seconds == null || seconds in 0..86400)
        val actualSeconds = if (exercise.mode == ExerciseMode.TIME && !omit) seconds ?: (s.elapsed(mono) / 1000).toInt().coerceAtMost(exercise.seconds) else null
        val recorded = !omit && (exercise.mode == ExerciseMode.NOTE || reps != null || actualSeconds != null)
        val result = SetResult(step.id, if (recorded) ResultStatus.RECORDED else ResultStatus.MISSING,
            reps = if (omit) null else reps, seconds = actualSeconds, weightGrams = exercise.weightGrams, savedAt = wall)
        return enter(s.copy(results = s.results + (step.id to result)), s.index + 1, wall, mono)
    }

    fun pause(s: WorkoutSession, mono: Long): WorkoutSession {
        if (!s.active || s.waiting || s.awaitingStart) return s
        return if (!s.paused) s.copy(paused = true, remainingMs = s.remaining(mono), deadlineMs = null,
            elapsedBeforeMs = s.elapsed(mono), revision = s.revision + 1)
        else s.copy(paused = false, deadlineMs = s.remainingMs?.let { mono + it }, remainingMs = null,
            stageStartedMs = mono, revision = s.revision + 1)
    }

    fun recover(s: WorkoutSession, mono: Long, boot: String): WorkoutSession {
        if (!s.active) return s
        val steps = s.steps.map { step ->
            if (step.kind == StepKind.WORK && step.transition == Transition.CONFIRM && s.exercise(step)?.isWarmup == true) {
                step.copy(transition = Transition.AUTO)
            } else step
        }
        val waitingWarmup = s.waiting && steps.getOrNull(s.index) != s.current
        if (s.bootId == boot) {
            if (steps == s.steps) return s
            return s.copy(steps = steps, waiting = s.waiting && !waitingWarmup,
                deadlineMs = if (waitingWarmup) mono else s.deadlineMs,
                remainingMs = if (waitingWarmup) null else s.remainingMs, revision = s.revision + 1)
        }
        return s.copy(steps = steps, paused = !s.awaitingStart, waiting = false, deadlineMs = null,
            remainingMs = s.current?.seconds?.takeIf { it > 0 }?.times(1000L),
            stageStartedMs = mono, elapsedBeforeMs = 0, bootId = boot, revision = s.revision + 1)
    }

    fun extendRest(s: WorkoutSession, mono: Long): WorkoutSession {
        if (!s.active || s.current?.kind != StepKind.REST) return s
        val updated = resizeCurrentRest(s, 30)
        return restRemaining(updated, (s.remaining(mono) ?: 0) + 30_000, mono)
    }

    fun shortenRest(s: WorkoutSession, wall: Long, mono: Long): WorkoutSession {
        if (!s.active || s.current?.kind != StepKind.REST) return s
        val left = ((s.remaining(mono) ?: 0) - 30_000).coerceAtLeast(0)
        return tick(restRemaining(resizeCurrentRest(s, -30), left, mono), wall, mono)
    }

    /** Change only this exercise and this rest type, keeping step IDs and recorded results. */
    fun setRestDuration(s: WorkoutSession, seconds: Int, wall: Long, mono: Long): WorkoutSession {
        require(seconds in 0..3600)
        if (!s.active) return s
        val current = s.current ?: return s
        val betweenExercises = s.isExerciseRest(current)
        val updated = s.copy(plan = s.plan.copy(exercises = s.plan.exercises.map { exercise ->
                if (exercise.entryId != current.entryId) exercise
                else if (betweenExercises) exercise.copy(restAfterSeconds = seconds)
                else exercise.copy(restSeconds = seconds, restAfterSeconds = exercise.restAfter())
            }),
            steps = s.steps.mapIndexed { index, step ->
                if (index >= s.index && step.kind == StepKind.REST && step.entryId == current.entryId &&
                    s.isExerciseRest(step) == betweenExercises) step.copy(seconds = seconds) else step
            })
        if (s.current?.kind != StepKind.REST) return updated.copy(revision = s.revision + 1)
        if (seconds == 0) {
            val next = enter(updated, s.index + 1, wall, mono)
            return if (s.paused && next.active) pause(next, mono) else next
        }
        val left = (seconds * 1000L - s.elapsed(mono)).coerceAtLeast(0)
        return tick(restRemaining(updated, left, mono), wall, mono)
    }

    private fun resizeCurrentRest(s: WorkoutSession, delta: Int): WorkoutSession = s.copy(
        steps = s.steps.mapIndexed { index, step ->
            if (index == s.index) step.copy(seconds = (step.seconds + delta).coerceAtLeast(1)) else step
        })

    private fun restRemaining(s: WorkoutSession, left: Long, mono: Long): WorkoutSession {
        val waiting = s.waiting && left == 0L
        return s.copy(waiting = waiting, remainingMs = if (s.paused || waiting) left else null,
            deadlineMs = if (s.paused || waiting) null else mono + left,
            elapsedBeforeMs = s.elapsed(mono), stageStartedMs = mono, revision = s.revision + 1)
    }

    // Older saved sessions have no navigation history. Reconstruct it, treating a skipped
    // exercise as one visit instead of adding every series that was bypassed.
    private fun workHistory(s: WorkoutSession): List<Int> =
        s.previousStepIndices?.filter { s.steps[it].kind == StepKind.WORK } ?: s.previousWorkIndices.ifEmpty {
            val skipped = mutableSetOf<String>()
            s.steps.take(s.index).mapIndexedNotNull { index, step ->
                index.takeIf { step.kind == StepKind.WORK &&
                    (s.results[step.id]?.status != ResultStatus.SKIPPED || skipped.add(step.entryId)) }
            }
        }

    // Migrate older sessions from their work visits, including only rests actually reached.
    private fun stepHistory(s: WorkoutSession): List<Int> = s.previousStepIndices ?: buildList {
        val work = workHistory(s)
        work.forEachIndexed { visit, index ->
            add(index)
            if (s.results[s.steps[index].id]?.status != ResultStatus.SKIPPED) {
                val next = work.getOrNull(visit + 1) ?: s.index
                for (candidate in index + 1 until next) {
                    val step = s.steps[candidate]
                    val previousWork = s.steps[index]
                    if (step.kind == StepKind.REST && step.set == previousWork.set && previousWork.entryId in step.groupEntries) add(candidate)
                }
            }
        }
    }

    fun canGoBack(s: WorkoutSession): Boolean = s.active && workHistory(s).isNotEmpty()

    fun canGoBackStep(s: WorkoutSession): Boolean = s.active && stepHistory(s).isNotEmpty()

    fun previousStep(s: WorkoutSession, wall: Long, mono: Long): WorkoutSession {
        if (!s.active) return s
        val index = stepHistory(s).lastOrNull() ?: return s
        return rewind(s, index, wall, mono)
    }

    fun previousSet(s: WorkoutSession, wall: Long, mono: Long): WorkoutSession {
        if (!s.active) return s
        val index = workHistory(s).lastOrNull() ?: return s
        return rewind(s, index, wall, mono)
    }

    private fun rewind(s: WorkoutSession, index: Int, wall: Long, mono: Long): WorkoutSession {
        val entry = s.steps[index].takeIf { it.kind == StepKind.WORK }?.entryId
        val reset = s.steps.drop(index).filter { step ->
            // Keep skip decisions made before the series we are returning to (e.g. a superset partner).
            step.kind == StepKind.WORK && (step.entryId == entry || s.results[step.id]?.status != ResultStatus.SKIPPED)
        }.map { it.id }.toSet()
        return enter(s.copy(results = s.results - reset,
            skippedEntries = if (entry == null) s.skippedEntries else s.skippedEntries - entry,
            timeIncreases = if (entry == null) s.timeIncreases else s.timeIncreases - entry,
            previousWorkIndices = workHistory(s).takeWhile { it < index },
            previousStepIndices = stepHistory(s).takeWhile { it < index }), index, wall, mono)
    }

    fun skipExercise(s: WorkoutSession, wall: Long, mono: Long, reason: String? = null): WorkoutSession {
        val entry = s.current?.entryId ?: return s
        if (!s.active) return s
        val skipped = s.steps.drop(s.index).filter { it.kind == StepKind.WORK && it.entryId == entry }.associate { step ->
            step.id to SetResult(step.id, ResultStatus.SKIPPED, reason = reason, savedAt = wall)
        }
        var next = s.index + 1
        while (next < s.steps.size && (s.steps[next].kind == StepKind.REST || s.steps[next].entryId == entry)) next++
        return enter(s.copy(results = s.results + skipped, skippedEntries = s.skippedEntries + entry), next, wall, mono)
    }

    fun finish(s: WorkoutSession, wall: Long): WorkoutSession {
        if (!s.active) return s
        val missing = s.steps.filter { it.kind == StepKind.WORK && it.id !in s.results }.associate {
            it.id to SetResult(it.id, ResultStatus.MISSING, weightGrams = s.exercise(it)?.weightGrams, savedAt = wall)
        }
        return s.copy(results = s.results + missing, finishedAt = wall, deadlineMs = null, paused = false, awaitingStart = false, revision = s.revision + 1)
    }

    fun editResult(s: WorkoutSession, stepId: String, reps: Int?, seconds: Int?, grams: Int?, wall: Long): WorkoutSession {
        val step = s.steps.firstOrNull { it.id == stepId && it.kind == StepKind.WORK } ?: return s
        val exercise = s.exercise(step) ?: return s
        require(reps == null || reps in 0..999)
        require(seconds == null || seconds in 0..86400)
        require(!exercise.weighted || grams != null && grams >= 0)
        val recorded = exercise.mode == ExerciseMode.NOTE || reps != null || seconds != null
        val result = SetResult(stepId, if (recorded) ResultStatus.RECORDED else ResultStatus.MISSING, reps, seconds, grams, savedAt = wall)
        return s.copy(results = s.results + (stepId to result), revision = s.revision + 1)
    }

    fun setWeight(s: WorkoutSession, entryId: String, grams: Int): WorkoutSession {
        require(grams >= 0)
        return s.copy(plan = s.plan.copy(exercises = s.plan.exercises.map { if (it.entryId == entryId) it.copy(weightGrams = grams) else it }), revision = s.revision + 1)
    }

    fun toggleTimeIncrease(s: WorkoutSession, entryId: String): WorkoutSession = s.copy(
        timeIncreases = if (entryId in s.timeIncreases) s.timeIncreases - entryId else s.timeIncreases + entryId,
        revision = s.revision + 1,
    )
}

object Progression {
    fun achieved(session: WorkoutSession, entry: Exercise): Boolean {
        val steps = session.steps.filter { it.kind == StepKind.WORK && it.entryId == entry.entryId }
        if (steps.isEmpty() || !entry.progression || !entry.weighted || entry.mode != ExerciseMode.REPS) return false
        val results = steps.map { session.results[it.id] }
        if (results.any { it?.status != ResultStatus.RECORDED || it.weightGrams == null }) return false
        if (results.map { it?.weightGrams }.distinct().size != 1) return false
        return steps.zip(results).all { (step, result) -> (result?.reps ?: -1) >= entry.target(step.set) }
    }

    fun suggest(entry: Exercise, history: List<WorkoutSession>, preparedWeight: PreparedWeight? = null): Suggestion {
        val previousSession = history.filter { !it.active }.sortedByDescending { it.startedAt }.firstOrNull { session ->
            session.plan.exercises.any { it.exerciseId == entry.exerciseId && it.mode == entry.mode } && session.steps.any { step ->
                step.kind == StepKind.WORK && session.exercise(step)?.exerciseId == entry.exerciseId &&
                    session.results[step.id]?.status != ResultStatus.SKIPPED
            }
        } ?: return Suggestion(preparedWeight?.weightGrams ?: entry.weightGrams, entry.seconds)
        val old = previousSession.plan.exercises.first { it.exerciseId == entry.exerciseId }
        val results = previousSession.steps.filter { it.entryId == old.entryId && it.kind == StepKind.WORK }.mapNotNull { previousSession.results[it.id] }
        val lastWeight = results.lastOrNull { it.weightGrams != null }?.weightGrams ?: old.weightGrams ?: entry.weightGrams
        val manuallyPrepared = preparedWeight != null && preparedWeight.updatedAt > previousSession.startedAt
        val increase = !manuallyPrepared && achieved(previousSession, old) && entry.progression && entry.weighted && entry.mode == ExerciseMode.REPS
        val editedTime = entry.secondsEditedAt > previousSession.startedAt
        val timeIncrease = old.entryId in previousSession.timeIncreases && entry.mode == ExerciseMode.TIME && !editedTime
        return Suggestion(
            weightGrams = if (manuallyPrepared) preparedWeight!!.weightGrams else lastWeight?.let { it + if (increase) entry.incrementGrams else 0 },
            seconds = if (entry.mode == ExerciseMode.TIME && !editedTime) old.seconds + if (timeIncrease) old.incrementSeconds else 0 else entry.seconds,
            increased = increase || timeIncrease, previous = results,
        )
    }

    fun repOptions(last: Int?): List<Int> {
        val start = if (last == null) 1 else (last - 5).coerceIn(1, 988)
        return (start until start + 12).toList()
    }
}
