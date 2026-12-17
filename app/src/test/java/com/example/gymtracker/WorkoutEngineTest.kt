package com.example.gymtracker

import com.example.gymtracker.domain.*
import kotlinx.serialization.json.Json
import org.junit.Assert.*
import org.junit.Test
import java.io.File

class WorkoutEngineTest {
    private fun exercise(sets: Int = 3, unilateral: Boolean = false) = Exercise(name = "Wyciskanie", sets = sets, targets = List(sets) { 8 }, weightGrams = 20_000, restSeconds = 0, unilateral = unilateral)
    private fun start(vararg exercises: Exercise, mono: Long = 1000, wall: Long = 10000) = WorkoutEngine.start(WorkoutPlan(exercises = exercises.toList()), wall, mono, "boot-1")
    private fun runningTimed(vararg exercises: Exercise) = WorkoutEngine.startTimer(start(*exercises), 1000)

    @Test fun reminderOnlySoundsWhileAnExpiredWorkSetWaitsForConfirmation() {
        val e = exercise(2).copy(repLimitSeconds = 5, restSeconds = 10, restTransition = Transition.CONFIRM)
        val work = start(e)
        val waiting = WorkoutEngine.tick(work, 15000, 6000)
        assertFalse(WorkoutSignals.needsReminder(work))
        assertTrue(WorkoutSignals.needsReminder(waiting))
        val rest = WorkoutEngine.complete(waiting, 17000, 8000, reps = 8)
        assertFalse(WorkoutSignals.needsReminder(WorkoutEngine.tick(rest, 27000, 18000)))
        assertFalse(WorkoutSignals.needsReminder(null))
        assertTrue(WorkoutSignals.shouldSignal(null, waiting))
        assertFalse(WorkoutSignals.needsReminder(WorkoutEngine.finish(waiting, 18000)))
    }

    @Test fun ordinarySetsUsePlanEstimateAndNeverInventAResult() {
        val work = start(exercise(2).copy(restSeconds = 180, restAfterSeconds = 120, workTransition = Transition.AUTO))
        assertEquals(45, work.current!!.seconds)
        assertEquals(WorkoutPreparation.estimate(work.plan).workSeconds, 2L * work.current!!.seconds)
        assertEquals(33_000L, work.remaining(13_000))
        assertEquals(12_000L, work.elapsed(13_000))
        val paused = WorkoutEngine.pause(work, 13_000)
        assertEquals(33_000L, paused.remaining(125_000))
        val resumed = WorkoutEngine.pause(paused, 125_000)
        assertEquals(resumed, WorkoutEngine.tick(resumed, 160_000, 157_999))
        val expired = WorkoutEngine.tick(resumed, 161_000, 158_100)
        assertTrue(expired.waiting && expired.results.isEmpty())
        assertTrue(WorkoutSignals.shouldSignal(resumed, expired))
        assertTrue(WorkoutSignals.needsReminder(expired))
        assertFalse(WorkoutSignals.shouldSignal(expired, expired))
        assertEquals(expired, WorkoutEngine.tick(expired, 180_000, 179_000))
        val rest = WorkoutEngine.complete(expired, 181_000, 180_000, reps = 7)
        assertEquals(7, rest.results.values.single().reps)
        assertEquals(180_000L, rest.remaining(180_000))
        assertFalse(WorkoutSignals.needsReminder(rest))
        val next = WorkoutEngine.tick(rest, 361_000, 360_000)
        assertEquals(45_000L, next.remaining(360_000))
        assertEquals(0L, next.elapsed(360_000))
        assertFalse(WorkoutSignals.needsReminder(next))
    }

    @Test fun legacyRepetitionStepsRecoverWithoutResettingElapsedOrChangingChecklist() {
        val work = start(exercise(2), exercise(1).copy(mode = ExerciseMode.NOTE))
        val old = work.copy(steps = work.steps.map { it.copy(seconds = 0) }, deadlineMs = null)
        val recovered = WorkoutEngine.recover(old, 13_000, "boot-1")
        assertEquals(listOf(45, 45, 0), recovered.steps.map { it.seconds })
        assertEquals(33_000L, recovered.remaining(13_000))
        assertEquals(recovered, WorkoutEngine.recover(recovered, 14_000, "boot-1"))
        val paused = WorkoutEngine.recover(WorkoutEngine.pause(old, 13_000), 80_000, "boot-1")
        assertTrue(paused.paused)
        assertEquals(33_000L, paused.remaining(80_000))
        assertEquals(113_000L, WorkoutEngine.pause(paused, 80_000).deadlineMs)
        assertEquals(45_000L, WorkoutEngine.recover(old, 100, "boot-2").remaining(100))
        val expired = WorkoutEngine.recover(old, 60_000, "boot-1")
        assertTrue(WorkoutEngine.tick(expired, 61_000, 60_000).waiting)
        val note = start(exercise(1).copy(mode = ExerciseMode.NOTE))
        assertNull(note.deadlineMs)
        assertFalse(WorkoutSignals.needsReminder(WorkoutEngine.tick(note, 70_000, 69_000)))
    }

    @Test fun timedExerciseRemindsUntilConfirmed() {
        val work = runningTimed(exercise(1).copy(mode = ExerciseMode.TIME, seconds = 120))
        val expired = WorkoutEngine.tick(work, 130000, 121000)
        assertTrue(expired.waiting)
        assertTrue(WorkoutSignals.shouldSignal(work, expired))
        assertTrue(WorkoutSignals.needsReminder(expired))
        assertTrue(WorkoutSignals.shouldSignal(null, expired))
        assertFalse(WorkoutSignals.needsReminder(WorkoutEngine.complete(expired, 131000, 122000)))
        assertFalse(WorkoutSignals.shouldSignal(expired, WorkoutEngine.tick(expired, 145000, 136000)))
    }

    @Test fun editingUpcomingSetRestsPreservesCurrentBetweenExerciseCountdown() {
        val a = exercise(1).copy(restAfterSeconds = 90)
        val b = exercise(2).copy(restSeconds = 120, restAfterSeconds = 180)
        val rest = WorkoutEngine.complete(start(a,b), 12000, 3000, reps = 8)
        val changed = WorkoutEngine.setRestDuration(rest, 45, 14000, 5000, b.entryId, false)
        assertEquals(rest.deadlineMs, changed.deadlineMs)
        assertEquals(90, changed.current!!.seconds)
        assertEquals(45, changed.plan.exercises.last().restSeconds)
        assertEquals(180, changed.plan.exercises.last().restAfter())
        assertEquals(45, changed.steps.last { it.kind == StepKind.REST }.seconds)
    }

    @Test fun enablingPreviouslyZeroSetRestsAddsOnlyFutureBreaks() {
        val a = exercise(1).copy(restAfterSeconds = 90)
        val b = exercise(3, unilateral = true)
        val rest = WorkoutEngine.complete(start(a, b), 12000, 3000, reps = 8)
        val changed = WorkoutEngine.setRestDuration(rest, 45, 14000, 5000, b.entryId, false)
        val breaks = changed.steps.filter { it.kind == StepKind.REST && it.entryId == b.entryId }
        assertEquals(listOf(45, 45), breaks.map { it.seconds })
        assertTrue(breaks.all { changed.steps[changed.steps.indexOf(it) - 1].side == Side.RIGHT })
        assertEquals(rest.steps, changed.steps - breaks.toSet())
        assertEquals(rest.results, changed.results)
        assertEquals(rest.deadlineMs, changed.deadlineMs)
    }

    @Test fun `warmup starts immediately and records the adjusted time across a pause`() {
        val e = exercise(1).copy(name = "Rozgrzewka", mode = ExerciseMode.TIME, seconds = 60)
        val longer = WorkoutEngine.adjustWarmup(start(e), 30, 0, 1000)
        assertFalse(longer.awaitingStart)
        assertEquals(89000L, longer.remaining(2000))
        assertEquals(60, longer.exercise()!!.seconds)
        val paused = WorkoutEngine.pause(longer, 11000)
        val shorter = WorkoutEngine.adjustWarmup(paused, -30, 0, 15000)
        assertTrue(shorter.paused)
        assertEquals(50000L, shorter.remaining(16000))
        val running = WorkoutEngine.pause(shorter, 20000)
        val extended = WorkoutEngine.adjustWarmup(running, 30, 0, 30000)
        assertEquals(100000L, extended.deadlineMs)
        assertEquals(90, WorkoutEngine.tick(extended, 100000, 100000).results.values.single().seconds)
    }

    @Test fun `timed steps wait for an explicit start per side and after recovery`() {
        val timed = exercise(1, unilateral = true).copy(mode = ExerciseMode.TIME, seconds = 10)
        val ready = start(timed)
        assertTrue(ready.awaitingStart)
        assertNull(ready.deadlineMs)
        assertEquals(10000L, ready.remaining(90000))
        assertEquals(0L, ready.elapsed(90000))
        assertEquals(ready, WorkoutEngine.tick(ready, 90000, 90000))
        assertEquals(ready, WorkoutEngine.complete(ready, 90000, 90000))
        val restored = WorkoutEngine.recover(Json.decodeFromString<WorkoutSession>(Json.encodeToString(ready)), 100, "boot-2")
        assertTrue(restored.awaitingStart)
        val running = WorkoutEngine.startTimer(restored, 2000)
        assertEquals(12000L, running.deadlineMs)
        assertEquals(running, WorkoutEngine.startTimer(running, 5000))
        val right = WorkoutEngine.complete(running, 18000, 5000)
        assertEquals(3, right.results.values.single().seconds)
        assertEquals(Side.RIGHT, right.current?.side)
        assertTrue(right.awaitingStart)
        assertNull(right.deadlineMs)
    }

    private fun done(e: Exercise, reps: List<Int?>, wall: Long = 10000): WorkoutSession {
        var s = start(e, wall = wall)
        reps.forEachIndexed { index, value -> s = WorkoutEngine.complete(s, wall + index + 1, 2000L + index, value, omit = value == null) }
        return s
    }
    @Test fun `three sets at target increase by 1_25kg only once`() {
        val e = exercise()
        val s = done(e, listOf(8, 8, 8))
        assertFalse(s.active)
        assertTrue(Progression.achieved(s, e))
        assertEquals(21_250, Progression.suggest(e, listOf(s)).weightGrams)
        assertEquals(21_250, Progression.suggest(e, listOf(s)).weightGrams)
    }
    @Test fun `higher rep counts satisfy target but smaller final set does not`() {
        val e = exercise()
        assertTrue(Progression.achieved(done(e, listOf(10, 9, 8)), e))
        assertFalse(Progression.achieved(done(e, listOf(8, 8, 7)), e))
    }
    @Test fun `fractional increment is exact`() {
        val e = exercise().copy(incrementGrams = 500)
        assertEquals(20_500, Progression.suggest(e, listOf(done(e, listOf(8, 8, 8)))).weightGrams)
        assertEquals(1250, parseKilograms("1,25"))
        assertEquals(500, parseKilograms("0.5"))
        assertNull(parseKilograms("-1"))
        assertNull(parseKilograms("1.0001"))
        assertEquals("1,25", kilograms(1250))
    }
    @Test fun `one missing result blocks progression without becoming zero`() {
        val e = exercise()
        val s = done(e, listOf(8, null, 8))
        assertFalse(Progression.achieved(s, e))
        assertEquals(ResultStatus.MISSING, s.results[s.steps[1].id]?.status)
        assertNull(s.results[s.steps[1].id]?.reps)
    }
    @Test fun `unilateral goals require both sides`() {
        val e = exercise(unilateral = true)
        val incomplete = done(e, listOf(8, 8, 8, 7, 8, 8))
        assertFalse(Progression.achieved(incomplete, e))
        assertTrue(Progression.achieved(done(e, List(6) { 8 }), e))
        assertEquals(listOf(Side.LEFT, Side.RIGHT, Side.LEFT, Side.RIGHT, Side.LEFT, Side.RIGHT), incomplete.steps.map { it.side })
    }
    @Test fun `rest comes after both sides`() {
        val s = start(exercise(2, true).copy(restSeconds = 90))
        assertEquals(listOf(StepKind.WORK, StepKind.WORK, StepKind.REST, StepKind.WORK, StepKind.WORK), s.steps.map { it.kind })
    }
    @Test fun `superset runs triceps biceps rest in each round`() {
        val a = exercise().copy(name = "Triceps", group = "pair", restSeconds = 120)
        val b = exercise().copy(name = "Biceps", group = "pair", restSeconds = 90)
        val s = start(a, b)
        assertEquals(listOf(a.entryId, b.entryId, b.entryId, a.entryId, b.entryId, b.entryId, a.entryId, b.entryId), s.steps.map { it.entryId })
        assertEquals(listOf(90, 90), s.steps.filter { it.kind == StepKind.REST }.map { it.seconds })
    }
    @Test fun `confirmed timer waits without silently saving reps`() {
        val s = start(exercise().copy(repLimitSeconds = 10))
        val next = WorkoutEngine.tick(s, 20000, 11000)
        assertTrue(next.waiting)
        assertEquals(s.index, next.index)
        assertTrue(next.results.isEmpty())
        assertEquals(next, WorkoutEngine.tick(next, 21000, 12000))
    }
    @Test fun `automatic reps timeout advances with missing result`() {
        val e = exercise().copy(repLimitSeconds = 10, workTransition = Transition.AUTO, restSeconds = 60)
        val s = WorkoutEngine.tick(start(e), 20000, 11000)
        assertEquals(StepKind.REST, s.current?.kind)
        assertEquals(ResultStatus.MISSING, s.results.values.single().status)
        assertNull(s.results.values.single().reps)
        assertEquals(71000L, s.deadlineMs)
    }
    @Test fun `automatic time stage records elapsed interval then rest starts`() {
        val e = exercise().copy(mode = ExerciseMode.TIME, weighted = false, seconds = 10, restSeconds = 30, workTransition = Transition.AUTO)
        val s = WorkoutEngine.tick(runningTimed(e), 20000, 11500)
        assertEquals(10, s.results.values.single().seconds)
        assertEquals(StepKind.REST, s.current?.kind)
        assertEquals(41500L, s.deadlineMs)
    }
    @Test fun `waiting confirmation excludes delay from performed time`() {
        val e = exercise().copy(mode = ExerciseMode.TIME, weighted = false, seconds = 10)
        val waiting = WorkoutEngine.tick(runningTimed(e), 20000, 11000)
        val saved = WorkoutEngine.complete(waiting, 80000, 71000)
        assertEquals(10, saved.results.values.first().seconds)
    }
    @Test fun `warmup automatically saves its duration and advances even in a restored session`() {
        val warmup = Exercise(name = "Rozgrzewka", mode = ExerciseMode.TIME, sets = 1, seconds = 10,
            weighted = false, restSeconds = 0, workTransition = Transition.CONFIRM)
        val next = exercise()
        val started = runningTimed(warmup, next)
        val oldSteps = started.steps.map { if (it.id == started.current?.id) it.copy(transition = Transition.CONFIRM) else it }
        val oldWaiting = WorkoutEngine.tick(started.copy(steps = oldSteps), 20000, 11000)
        assertTrue(oldWaiting.waiting)
        val recovered = WorkoutEngine.recover(oldWaiting, 11000, "boot-1")
        for (session in listOf(started, recovered)) {
            val advanced = WorkoutEngine.tick(session, 20000, 11000)
            assertEquals(next.entryId, advanced.current?.entryId)
            assertEquals(10, advanced.results.values.single().seconds)
            assertFalse(advanced.waiting)
        }
    }
    @Test fun `early save cancels timer and persists actual result`() {
        val e = exercise().copy(repLimitSeconds = 30, restSeconds = 60)
        val s = WorkoutEngine.complete(start(e), 15000, 6000, reps = 7)
        assertEquals(7, s.results.values.single().reps)
        assertEquals(66000L, s.deadlineMs)
        assertEquals(s, WorkoutEngine.tick(s, 30000, 31000))
    }
    @Test fun `rest advances automatically and can require confirmation`() {
        val e = exercise().copy(restSeconds = 30)
        val rest = WorkoutEngine.complete(start(e), 10001, 2000, reps = 8)
        val next = WorkoutEngine.tick(rest, 40001, 32000)
        assertEquals(StepKind.WORK, next.current?.kind)
        assertEquals(1, next.current?.set)
        val confirmed = e.copy(restTransition = Transition.CONFIRM)
        val r2 = WorkoutEngine.complete(start(confirmed), 10001, 2000, reps = 8)
        assertTrue(WorkoutEngine.tick(r2, 40001, 32000).waiting)
    }
    @Test fun `pause freezes countdown and resume uses remaining time`() {
        val e = exercise().copy(mode = ExerciseMode.TIME, seconds = 30)
        val paused = WorkoutEngine.pause(runningTimed(e), 11000)
        assertEquals(20000L, paused.remaining(90000))
        assertEquals(paused, WorkoutEngine.tick(paused, 99999, 90000))
        val resumed = WorkoutEngine.pause(paused, 90000)
        assertEquals(110000L, resumed.deadlineMs)
        assertEquals(10000L, resumed.elapsed(90000))
    }
    @Test fun `extending an expired rest resumes timer`() {
        val e = exercise().copy(restSeconds = 10, restTransition = Transition.CONFIRM)
        val rest = WorkoutEngine.complete(start(e), 10001, 2000, reps = 8)
        val waiting = WorkoutEngine.tick(rest, 20001, 12000)
        val extended = WorkoutEngine.extendRest(waiting, 14000)
        assertFalse(extended.waiting)
        assertEquals(19000L, extended.deadlineMs)
    }
    @Test fun `quick rest adjustments use five seconds and only change current rest`() {
        val e = exercise().copy(restSeconds = 120)
        val rest = WorkoutEngine.complete(start(e), 11000, 2000, reps = 8)
        val extended = WorkoutEngine.extendRest(rest, 12000)
        assertEquals(115000L, extended.remaining(12000))
        assertEquals(125, extended.current?.seconds)
        assertEquals(120, extended.exercise()?.restSeconds)
        assertEquals(120, extended.steps.last { it.kind == StepKind.REST }.seconds)
        val shortened = WorkoutEngine.shortenRest(extended, 21000, 12000)
        assertEquals(110000L, shortened.remaining(12000))
        assertEquals(120, shortened.current?.seconds)
        assertEquals(rest.results, shortened.results)
        assertFalse(WorkoutSignals.shouldSignal(rest, extended))
    }

    @Test fun `shortening expires automatic rest but confirmed rest waits`() {
        val e = exercise().copy(restSeconds = 10)
        val rest = WorkoutEngine.complete(start(e), 11000, 2000, reps = 8)
        val next = WorkoutEngine.shortenRest(rest, 19000, 10000)
        assertEquals(StepKind.WORK, next.current?.kind)
        assertEquals(rest.results, next.results)
        val confirmed = WorkoutEngine.complete(start(e.copy(restTransition = Transition.CONFIRM)), 11000, 2000, reps = 8)
        val waiting = WorkoutEngine.shortenRest(confirmed, 19000, 10000)
        assertEquals(StepKind.REST, waiting.current?.kind)
        assertTrue(waiting.waiting)
        assertEquals(0L, waiting.remaining(10000))
    }

    @Test fun `permanent rest length keeps elapsed time results ids and earlier rests`() {
        val e = exercise().copy(restSeconds = 120)
        val firstRest = WorkoutEngine.complete(start(e), 11000, 2000, reps = 8)
        val work = WorkoutEngine.complete(firstRest, 12000, 3000)
        val secondRest = WorkoutEngine.complete(work, 13000, 4000, reps = 7)
        val shorter = WorkoutEngine.setRestDuration(secondRest, 90, 23000, 14000)
        assertEquals(80000L, shorter.remaining(14000))
        assertEquals(90, shorter.current?.seconds)
        assertEquals(90, shorter.exercise()?.restSeconds)
        assertEquals(120, shorter.steps[firstRest.index].seconds)
        assertEquals(secondRest.steps.map { it.id }, shorter.steps.map { it.id })
        assertEquals(secondRest.results, shorter.results)
        assertEquals(secondRest.previousStepIndices, shorter.previousStepIndices)
        val longer = WorkoutEngine.setRestDuration(shorter, 150, 28000, 19000)
        assertEquals(135000L, longer.remaining(19000))
        assertEquals(15000L, longer.elapsed(19000))
    }

    @Test fun `rest resizing respects pause and resumes expired confirmed rests`() {
        val e = exercise().copy(restSeconds = 30, restTransition = Transition.CONFIRM)
        val rest = WorkoutEngine.complete(start(e), 11000, 2000, reps = 8)
        val paused = WorkoutEngine.pause(rest, 12000)
        val shorter = WorkoutEngine.setRestDuration(paused, 20, 100000, 91000)
        assertTrue(shorter.paused)
        assertEquals(10000L, shorter.remaining(91000))
        assertNull(shorter.deadlineMs)
        val waiting = WorkoutEngine.tick(rest, 41000, 32000)
        val extended = WorkoutEngine.extendRest(waiting, 92000)
        assertFalse(extended.waiting)
        assertEquals(5000L, extended.remaining(92000))
        assertEquals(30000L, extended.elapsed(92000))
        val resized = WorkoutEngine.setRestDuration(extended, 40, 102000, 93000)
        assertEquals(9000L, resized.remaining(93000))
    }

    @Test fun `setting rest during work changes only current exercise`() {
        val warmup = exercise(1).copy(restSeconds = 0)
        val e = exercise().copy(restSeconds = 120)
        val work = start(warmup, e)
        val updated = WorkoutEngine.setRestDuration(work, 60, 11000, 2000)
        assertEquals(work.current, updated.current)
        assertEquals(work.stageStartedMs, updated.stageStartedMs)
        assertEquals(listOf(60, 120), updated.plan.exercises.map { it.restSeconds })
        assertTrue(updated.steps.filter { it.kind == StepKind.REST }.all { it.seconds == 120 })
        assertEquals(0, updated.plan.exercises.first().restAfter())
        val restored = Json.decodeFromString<WorkoutSession>(Json.encodeToString(updated))
        assertEquals(updated, restored)
        val finished = WorkoutEngine.finish(updated, 12000)
        assertEquals(finished, WorkoutEngine.setRestDuration(finished, 90, 13000, 4000))
        assertThrows(IllegalArgumentException::class.java) { WorkoutEngine.setRestDuration(work, -1, 11000, 2000) }
        assertThrows(IllegalArgumentException::class.java) { WorkoutEngine.setRestDuration(work, 3601, 11000, 2000) }
    }

    @Test fun `set rests and exercise rests have independent durations`() {
        val a = exercise(3).copy(restSeconds = 45, restAfterSeconds = 150, unilateral = true)
        val b = exercise(2).copy(restSeconds = 75, restAfterSeconds = 240)
        val s = start(a, b)
        val rests = s.steps.filter { it.kind == StepKind.REST }
        assertEquals(listOf(45, 45, 150, 75), rests.map { it.seconds })
        assertEquals(listOf(false, false, true, false), rests.map { s.isExerciseRest(it) })
        assertEquals(8, s.steps.count { it.kind == StepKind.WORK })
    }

    @Test fun `editing set rests leaves exercise gap and other exercises unchanged`() {
        val a = exercise().copy(restSeconds = 120)
        val b = exercise(2).copy(restSeconds = 75, restAfterSeconds = 300)
        val rest = WorkoutEngine.complete(start(a, b), 11000, 2000, reps = 8)
        val updated = WorkoutEngine.setRestDuration(rest, 45, 21000, 12000)
        assertEquals(listOf(45, 45, 120, 75), updated.steps.filter { it.kind == StepKind.REST }.map { it.seconds })
        assertEquals(120, updated.plan.exercises.first().restAfter())
        assertEquals(b, updated.plan.exercises.last())
        assertEquals(rest.results, updated.results)
        assertEquals(35000L, updated.remaining(12000))
    }

    @Test fun `editing exercise gap keeps set rests and following exercise unchanged`() {
        val a = exercise(2).copy(restSeconds = 45, restAfterSeconds = 180)
        val b = exercise(2).copy(restSeconds = 90)
        var s = start(a, b)
        repeat(3) { s = WorkoutEngine.complete(s, 11000, 2000, reps = 8) }
        assertTrue(s.isExerciseRest(s.current!!))
        val updated = WorkoutEngine.setRestDuration(s, 60, 21000, 12000)
        assertEquals(listOf(45, 60, 90), updated.steps.filter { it.kind == StepKind.REST }.map { it.seconds })
        assertEquals(45, updated.plan.exercises.first().restSeconds)
        assertEquals(60, updated.plan.exercises.first().restAfter())
        assertEquals(b, updated.plan.exercises.last())
        assertEquals(s.results, updated.results)
    }

    @Test fun `zero disables only selected rest type and keeps recorded results`() {
        val a = exercise().copy(restSeconds = 120, restAfterSeconds = 180, restTransition = Transition.CONFIRM)
        val b = exercise(1)
        val rest = WorkoutEngine.complete(start(a, b), 11000, 2000, reps = 8)
        var updated = WorkoutEngine.setRestDuration(rest, 0, 21000, 12000)
        assertEquals(StepKind.WORK, updated.current?.kind)
        assertEquals(1, updated.current?.set)
        assertEquals(rest.results, updated.results)
        assertEquals(rest.steps.first(), WorkoutEngine.previousStep(updated, 21500, 12500).current)
        updated = WorkoutEngine.complete(updated, 22000, 13000, reps = 8)
        assertEquals(StepKind.WORK, updated.current?.kind)
        assertEquals(2, updated.current?.set)
        updated = WorkoutEngine.complete(updated, 23000, 14000, reps = 8)
        assertTrue(updated.isExerciseRest(updated.current!!))
        assertEquals(180, updated.current?.seconds)
        updated = WorkoutEngine.setRestDuration(updated, 0, 24000, 15000)
        assertEquals(b.entryId, updated.current?.entryId)
        assertEquals(3, updated.results.size)
    }

    @Test fun `supersets keep no gap between partners and independent gap after final round`() {
        val a = exercise(2).copy(group = "pair", restSeconds = 120, restAfterSeconds = 300)
        val b = exercise(2).copy(group = "pair", restSeconds = 30, restAfterSeconds = 150)
        val c = exercise(1)
        val s = start(a, b, c)
        assertEquals(listOf(30, 150), s.steps.filter { it.kind == StepKind.REST }.map { it.seconds })
        assertEquals(listOf(false, true), s.steps.filter { it.kind == StepKind.REST }.map { s.isExerciseRest(it) })
    }

    @Test fun `legacy exercises keep old rest duration when new field is missing`() {
        val e = Json.decodeFromString<Exercise>("""{"name":"Starsze ćwiczenie","restSeconds":90}""")
        assertEquals(90, e.restAfter())
        val updated = e.copy(restSeconds = 30, restAfterSeconds = e.restAfter())
        assertEquals(90, Json.decodeFromString<Exercise>(Json.encodeToString(updated)).restAfter())
    }

    @Test fun `skip preserves previous results and bypasses later rounds`() {
        val e = exercise()
        val next = exercise(1).copy(name = "Następne")
        val first = WorkoutEngine.complete(start(e, next), 10001, 2000, reps = 8)
        val skipped = WorkoutEngine.skipExercise(first, 10002, 3000, "Kontuzja")
        assertEquals(next.entryId, skipped.current?.entryId)
        assertEquals(1, skipped.results.values.count { it.status == ResultStatus.RECORDED })
        assertEquals(2, skipped.results.values.count { it.status == ResultStatus.SKIPPED })
        assertFalse(Progression.achieved(skipped, e))
    }
    @Test fun `skipped partner does not remove remaining partner rounds`() {
        val a = exercise(2).copy(group = "pair", restSeconds = 10)
        val b = exercise(2).copy(group = "pair", restSeconds = 10)
        var s = WorkoutEngine.skipExercise(start(a, b), 10001, 2000, null)
        assertEquals(b.entryId, s.current?.entryId)
        s = WorkoutEngine.complete(s, 10002, 3000, reps = 8)
        s = WorkoutEngine.tick(s, 20002, 13000)
        assertEquals(b.entryId, s.current?.entryId)
        assertEquals(1, s.current?.set)
    }
    @Test fun `return from rest restarts series and replaces its result`() {
        val e = exercise().copy(mode = ExerciseMode.TIME, seconds = 10, restSeconds = 30)
        val first = WorkoutEngine.complete(runningTimed(e), 20000, 11000, seconds = 10)
        val second = WorkoutEngine.complete(WorkoutEngine.startTimer(WorkoutEngine.complete(first, 21000, 12000), 12000), 31000, 22000, seconds = 10)
        val paused = WorkoutEngine.pause(second, 23000)
        val back = WorkoutEngine.previousSet(paused, 40000, 31000)
        assertEquals(1, back.current?.set)
        assertEquals(StepKind.WORK, back.current?.kind)
        assertTrue(back.awaitingStart)
        assertNull(back.deadlineMs)
        assertEquals(0L, back.elapsed(31000))
        assertFalse(back.paused)
        assertFalse(back.waiting)
        assertEquals(1, back.results.size)
        assertEquals(first.results, back.results)
        assertEquals(paused.revision + 1, back.revision)
        val repeated = WorkoutEngine.complete(WorkoutEngine.startTimer(back, 32000), 50000, 41000, seconds = 9)
        assertEquals(2, repeated.results.size)
        assertEquals(9, repeated.results[back.current!!.id]?.seconds)
    }

    @Test fun `back follows both sides and can return all the way to first series`() {
        var s = start(exercise(unilateral = true).copy(restSeconds = 30))
        assertFalse(WorkoutEngine.canGoBack(s))
        assertEquals(s, WorkoutEngine.previousSet(s, 10001, 1001))
        repeat(3) { s = WorkoutEngine.complete(s, 11000 + it.toLong(), 2000 + it.toLong(), reps = 8) }
        assertEquals(1, s.current?.set)
        s = WorkoutEngine.previousSet(s, 12000, 3000)
        assertEquals(Side.RIGHT, s.current?.side)
        assertEquals(0, s.current?.set)
        assertEquals(1, s.results.size)
        s = WorkoutEngine.previousSet(s, 13000, 4000)
        assertEquals(Side.LEFT, s.current?.side)
        assertEquals(0, s.index)
        assertTrue(s.results.isEmpty())
        assertFalse(WorkoutEngine.canGoBack(s))
    }

    @Test fun `undo skip returns to the skipped series and restores remaining rounds`() {
        val a = exercise()
        val b = exercise()
        val first = WorkoutEngine.complete(start(a, b), 11000, 2000, reps = 8)
        val skipped = WorkoutEngine.skipExercise(first, 12000, 3000)
        val back = WorkoutEngine.previousSet(skipped, 13000, 4000)
        assertEquals(first.current, back.current)
        assertEquals(first.results, back.results)
        assertTrue(back.skippedEntries.isEmpty())
        assertEquals(2, WorkoutEngine.complete(back, 14000, 5000, reps = 7).current?.set)
    }

    @Test fun `return within superset preserves an earlier skipped partner`() {
        val a = exercise().copy(group = "pair", restSeconds = 10)
        val b = exercise().copy(group = "pair", restSeconds = 10)
        val skipped = WorkoutEngine.skipExercise(start(a, b), 11000, 2000)
        val rest = WorkoutEngine.complete(skipped, 12000, 3000, reps = 8)
        val next = WorkoutEngine.tick(rest, 22000, 13000)
        val back = WorkoutEngine.previousSet(next, 23000, 14000)
        assertEquals(skipped.current, back.current)
        assertEquals(skipped.results, back.results)
        assertEquals(setOf(a.entryId), back.skippedEntries)
        val undoSkip = WorkoutEngine.previousSet(back, 24000, 15000)
        assertEquals(a.entryId, undoSkip.current?.entryId)
        assertEquals(0, undoSkip.current?.set)
        assertTrue(undoSkip.results.isEmpty())
        assertTrue(undoSkip.skippedEntries.isEmpty())
    }

    @Test fun `return clears waiting and time increase and survives serialization`() {
        val e = exercise().copy(mode = ExerciseMode.TIME, seconds = 10, restSeconds = 10, restTransition = Transition.CONFIRM)
        val rest = WorkoutEngine.toggleTimeIncrease(WorkoutEngine.complete(runningTimed(e), 11000, 2000, seconds = 10), e.entryId)
        val waiting = WorkoutEngine.tick(rest, 21000, 12000)
        val restored = Json.decodeFromString<WorkoutSession>(Json.encodeToString(waiting))
        val back = WorkoutEngine.previousSet(restored, 22000, 13000)
        assertFalse(back.waiting)
        assertTrue(back.timeIncreases.isEmpty())
        assertTrue(back.awaitingStart)
        assertNull(back.deadlineMs)
        assertTrue(back.results.isEmpty())
    }

    @Test fun `old sessions without navigation history can go back and finished sessions stay finished`() {
        val s = WorkoutEngine.complete(start(exercise()), 11000, 2000, reps = 8).copy(previousWorkIndices = emptyList())
        assertEquals(0, WorkoutEngine.previousSet(s, 12000, 3000).index)
        val finished = WorkoutEngine.finish(s, 12000)
        assertFalse(WorkoutEngine.canGoBack(finished))
        assertEquals(finished, WorkoutEngine.previousSet(finished, 13000, 4000))
    }

    @Test fun `one step back restores rest with full timer and preserves completed work`() {
        val e = exercise().copy(mode = ExerciseMode.TIME, seconds = 10, restSeconds = 30)
        val initial = runningTimed(e)
        val rest = WorkoutEngine.toggleTimeIncrease(WorkoutEngine.complete(initial, 11000, 2000, seconds = 10), e.entryId)
        val next = WorkoutEngine.tick(rest, 41000, 32000)
        val back = WorkoutEngine.previousStep(next, 42000, 33000)
        assertEquals(rest.current, back.current)
        assertEquals(rest.results, back.results)
        assertEquals(rest.timeIncreases, back.timeIncreases)
        assertEquals(30000L, back.remaining(33000))
        assertEquals(0L, back.elapsed(33000))
        assertEquals(next.revision + 1, back.revision)
        assertTrue(WorkoutSignals.shouldSignal(next, back))
        val first = WorkoutEngine.previousStep(back, 43000, 34000)
        assertEquals(initial.current, first.current)
        assertTrue(first.results.isEmpty())
        assertTrue(first.timeIncreases.isEmpty())
        assertFalse(WorkoutEngine.canGoBackStep(first))
        assertEquals(first, WorkoutEngine.previousStep(first, 44000, 35000))
    }

    @Test fun `repeating a rest does not duplicate navigation history`() {
        val initial = start(exercise().copy(restSeconds = 30))
        val rest = WorkoutEngine.complete(initial, 11000, 2000, reps = 8)
        var next = WorkoutEngine.complete(rest, 12000, 3000)
        repeat(3) {
            val back = WorkoutEngine.previousStep(next, 13000, 4000)
            assertEquals(rest.current, back.current)
            next = WorkoutEngine.complete(back, 14000, 5000)
        }
        val back = WorkoutEngine.previousStep(next, 15000, 6000)
        val first = WorkoutEngine.previousStep(back, 16000, 7000)
        assertEquals(initial.current, first.current)
        assertFalse(WorkoutEngine.canGoBackStep(first))
        // The existing shortcut also discards every stage after the chosen series.
        val shortcut = WorkoutEngine.previousSet(next, 17000, 8000)
        assertEquals(initial.current, shortcut.current)
        assertFalse(WorkoutEngine.canGoBackStep(shortcut))
    }

    @Test fun `one step back follows both sides and rests in reverse order`() {
        val initial = start(exercise(unilateral = true).copy(restSeconds = 30))
        var s = initial
        repeat(4) { s = WorkoutEngine.complete(s, 11000 + it.toLong(), 2000 + it.toLong(), reps = 8) }
        for (index in 3 downTo 0) {
            s = WorkoutEngine.previousStep(s, 12000, 3000)
            assertEquals(index, s.index)
            assertEquals(initial.steps[index], s.current)
            assertEquals(initial.steps.take(index).count { it.kind == StepKind.WORK }, s.results.size)
        }
        assertFalse(WorkoutEngine.canGoBackStep(s))
    }

    @Test fun `one step back undoes skipping without visiting bypassed rests or rounds`() {
        val a = exercise().copy(restSeconds = 30)
        val initial = start(a, exercise())
        val rest = WorkoutEngine.complete(initial, 11000, 2000, reps = 8)
        val work = WorkoutEngine.complete(rest, 12000, 3000)
        val skipped = WorkoutEngine.skipExercise(work, 13000, 4000)
        val back = WorkoutEngine.previousStep(skipped, 14000, 5000)
        assertEquals(work.current, back.current)
        assertEquals(work.results, back.results)
        assertTrue(back.skippedEntries.isEmpty())
        assertEquals(rest.current, WorkoutEngine.previousStep(back, 15000, 6000).current)
    }

    @Test fun `one step back to superset rest keeps an earlier skipped partner`() {
        val a = exercise().copy(group = "pair", restSeconds = 10)
        val b = exercise().copy(group = "pair", restSeconds = 10)
        val skipped = WorkoutEngine.skipExercise(start(a, b), 11000, 2000)
        val rest = WorkoutEngine.complete(skipped, 12000, 3000, reps = 8)
        val next = WorkoutEngine.tick(rest, 22000, 13000)
        val back = WorkoutEngine.previousStep(next, 23000, 14000)
        assertEquals(rest.current, back.current)
        assertEquals(rest.results, back.results)
        assertEquals(setOf(a.entryId), back.skippedEntries)
        val previousWork = WorkoutEngine.previousStep(back, 24000, 15000)
        assertEquals(skipped.current, previousWork.current)
        val undoSkip = WorkoutEngine.previousStep(previousWork, 25000, 16000)
        assertEquals(0, undoSkip.index)
        assertTrue(undoSkip.results.isEmpty())
        assertTrue(undoSkip.skippedEntries.isEmpty())
    }

    @Test fun `step navigation survives serialization and migrates legacy sessions`() {
        val initial = start(exercise().copy(restSeconds = 30))
        val rest = WorkoutEngine.complete(initial, 11000, 2000, reps = 8)
        val next = WorkoutEngine.complete(rest, 12000, 3000)
        listOf(next, next.copy(previousStepIndices = null), next.copy(previousStepIndices = null, previousWorkIndices = emptyList())).forEach {
            val restored = Json.decodeFromString<WorkoutSession>(Json.encodeToString(it))
            val back = WorkoutEngine.previousStep(restored, 13000, 4000)
            assertEquals(rest.current, back.current)
            assertEquals(rest.results, back.results)
            assertEquals(initial.current, WorkoutEngine.previousStep(back, 14000, 5000).current)
        }
        val skipped = WorkoutEngine.skipExercise(start(exercise().copy(restSeconds = 30), exercise()), 11000, 2000)
            .copy(previousStepIndices = null)
        assertEquals(0, WorkoutEngine.previousStep(skipped, 12000, 3000).index)
    }

    @Test fun `legacy skip keeps rests before the skipped series but excludes bypassed rounds`() {
        val initial = start(exercise().copy(restSeconds = 30), exercise())
        val rest = WorkoutEngine.complete(initial, 11000, 2000, reps = 8)
        val work = WorkoutEngine.complete(rest, 12000, 3000)
        val skipped = WorkoutEngine.skipExercise(work, 13000, 4000).copy(previousStepIndices = null)
        val back = WorkoutEngine.previousStep(skipped, 14000, 5000)
        assertEquals(work.current, back.current)
        assertEquals(rest.current, WorkoutEngine.previousStep(back, 15000, 6000).current)

        val a = exercise().copy(group = "pair", restSeconds = 10)
        val b = exercise(1).copy(group = "pair", restSeconds = 10)
        val partner = WorkoutEngine.skipExercise(start(a, b, exercise()), 11000, 2000)
        val pairRest = WorkoutEngine.complete(partner, 12000, 3000, reps = 8)
        val next = WorkoutEngine.complete(pairRest, 13000, 4000).copy(previousStepIndices = null)
        assertEquals(pairRest.current, WorkoutEngine.previousStep(next, 14000, 5000).current)
    }

    @Test fun `step navigation clears pause or waiting and finished workouts stay finished`() {
        val e = exercise().copy(restSeconds = 10, repLimitSeconds = 10)
        val rest = WorkoutEngine.complete(start(e), 11000, 2000, reps = 8)
        val next = WorkoutEngine.tick(rest, 21000, 12000)
        val waiting = WorkoutEngine.tick(next, 31000, 22000)
        val paused = WorkoutEngine.pause(next, 13000)
        listOf(waiting, paused).forEach {
            val back = WorkoutEngine.previousStep(it, 32000, 23000)
            assertEquals(rest.current, back.current)
            assertFalse(back.paused)
            assertFalse(back.waiting)
            assertEquals(10000L, back.remaining(23000))
        }
        val finished = WorkoutEngine.finish(next, 32000)
        assertFalse(WorkoutEngine.canGoBackStep(finished))
        assertEquals(finished, WorkoutEngine.previousStep(finished, 33000, 24000))
    }

    @Test fun `finishing an incomplete training does not block another completed exercise`() {
        val a = exercise(1)
        val b = exercise(1)
        var s = WorkoutEngine.complete(start(a, b), 10001, 2000, reps = 8)
        s = WorkoutEngine.finish(s, 10002)
        assertTrue(Progression.achieved(s, a))
        assertFalse(Progression.achieved(s, b))
    }
    @Test fun `different weights across sets block progression`() {
        val e = exercise(2)
        var s = WorkoutEngine.complete(start(e), 10001, 2000, reps = 8)
        s = WorkoutEngine.setWeight(s, e.entryId, 21000)
        s = WorkoutEngine.complete(s, 10002, 3000, reps = 8)
        assertFalse(Progression.achieved(s, e))
    }
    @Test fun `correction of latest session updates suggestion but older correction does not`() {
        val e = exercise()
        val old = done(e, listOf(8, 8, 7))
        val fixed = WorkoutEngine.editResult(old, old.steps.last().id, 8, null, 20000, 11000)
        assertEquals(21250, Progression.suggest(e, listOf(fixed)).weightGrams)
        val newer = done(e.copy(weightGrams = 21250), listOf(8, 7, 6), wall = 20000)
        assertEquals(21250, Progression.suggest(e, listOf(fixed, newer)).weightGrams)
    }
    @Test fun `manual duration increase is once per session and reversible`() {
        val e = exercise(1).copy(mode = ExerciseMode.TIME, seconds = 10, weighted = false)
        val done = WorkoutEngine.complete(runningTimed(e), 20000, 11000, seconds = 10)
        val increased = WorkoutEngine.toggleTimeIncrease(done, e.entryId)
        assertEquals(15, Progression.suggest(e, listOf(increased)).seconds)
        assertEquals(15, Progression.suggest(e, listOf(increased)).seconds)
        val reverted = WorkoutEngine.toggleTimeIncrease(increased, e.entryId)
        assertEquals(10, Progression.suggest(e, listOf(reverted)).seconds)
    }
    @Test fun `same boot preserves deadline while reboot pauses without recording`() {
        val s = runningTimed(exercise().copy(mode = ExerciseMode.TIME, seconds = 30))
        assertEquals(s, WorkoutEngine.recover(s, 5000, "boot-1"))
        val recovered = WorkoutEngine.recover(s, 100, "boot-2")
        assertTrue(recovered.paused)
        assertNull(recovered.deadlineMs)
        assertTrue(recovered.results.isEmpty())
        assertEquals(30000L, recovered.remaining(90000))
    }
    @Test fun `plan snapshot is independent of later edits`() {
        val e = exercise()
        val plan = WorkoutPlan(exercises = listOf(e))
        val s = WorkoutEngine.start(plan, 10000, 1000, "boot-1")
        val edited = plan.copy(exercises = listOf(e.copy(name = "Zmienione", sets = 5)))
        assertEquals("Wyciskanie", s.exercise()?.name)
        assertEquals(3, s.steps.size)
        assertNotEquals(edited, s.plan)
    }
    @Test fun `tiles stop at the target and show at most twelve values`() {
        assertEquals((1..8).toList(), Progression.repOptions(8))
        assertEquals((4..15).toList(), Progression.repOptions(15))
        assertEquals(12, Progression.repOptions(999).size)
    }
    @Test fun `source imports four plans with paired supersets and correct rests`() {
        val file = listOf(File("src/main/assets/starter-plans.json"), File("app/src/main/assets/starter-plans.json")).first { it.exists() }
        val seed = Json.decodeFromString<SeedPlans>(file.readText())
        assertEquals(listOf("GÓRA A", "DÓŁ A", "GÓRA B", "DÓŁ B"), seed.plans.map { it.name })
        seed.plans.forEach { p ->
            assertEquals(300, p.exercises.first().seconds)
            assertEquals(if (p.name == "DÓŁ B") listOf(180, 90, 120) else listOf(180, 180, 180),
                p.exercises.drop(1).take(3).map { it.restSeconds })
            assertTrue(p.exercises.all { it.restAfterSeconds != null && it.restAfter() in 0..3600 })
            assertEquals(p.exercises.size, p.exercises.map { it.entryId }.distinct().size)
        }
        for (lower in listOf(seed.plans[1], seed.plans[3])) {
            assertFalse(lower.exercises.any { it.name == "Core, stopy i guma" })
            val steps = WorkoutEngine.compile(lower)
            assertEquals(StepKind.WORK, steps.last().kind)
            assertEquals(lower.exercises.last().entryId, steps.last().entryId)
        }
        val lowerB = WorkoutPreparation.prepare(seed.plans.last(), emptyList(), emptyMap())
        assertEquals("RDL", lowerB.missingWeights.single().name)
        assertEquals(10, seed.plans.last().exercises.first { it.name == "Krzesełko przy ścianie" }.seconds)
        assertEquals(2, seed.plans.first().exercises.count { it.group != null })
    }
    @Test fun `editing plan duration overrides historic time suggestion`() {
        val e = exercise(1).copy(mode = ExerciseMode.TIME, weighted = false, seconds = 10)
        val previous = WorkoutEngine.toggleTimeIncrease(WorkoutEngine.complete(runningTimed(e), 20000, 11000, seconds = 10), e.entryId)
        val edited = e.copy(seconds = 40, secondsEditedAt = 30000)
        assertEquals(40, Progression.suggest(edited, listOf(previous)).seconds)
        assertFalse(Progression.suggest(edited, listOf(previous)).increased)
    }

    @Test fun `start requires missing loads in plan order but accepts zero and ignores notes and bodyweight`() {
        val first = Exercise(name = "RDL")
        val second = Exercise(name = "Marsz", mode = ExerciseMode.TIME)
        val plan = WorkoutPlan(exercises = listOf(Exercise(weighted = false), Exercise(mode = ExerciseMode.NOTE),
            Exercise(weightGrams = 0), first, second))
        val prepared = WorkoutPreparation.prepare(plan, emptyList(), emptyMap())
        assertEquals(listOf(first, second), prepared.missingWeights)
        val error = assertThrows(IllegalArgumentException::class.java) { WorkoutEngine.start(prepared, 1000, 1000, "test") }
        assertTrue(error.message!!.contains(first.name))
        val weights = mapOf(first.exerciseId to PreparedWeight(0, 1000), second.exerciseId to PreparedWeight(5000, 1000))
        val ready = WorkoutPreparation.prepare(plan, emptyList(), weights)
        assertTrue(ready.missingWeights.isEmpty())
        assertEquals(listOf(null, null, 0, 0, 5000), WorkoutEngine.start(ready, 1000, 1000, "test").plan.exercises.map { it.weightGrams })
    }

    @Test fun `first missing weight skips values from history and saved preparation`() {
        val prior = exercise()
        val saved = Exercise()
        val missing = Exercise()
        val plan = WorkoutPlan(exercises = listOf(prior.copy(weightGrams = null), saved, missing))
        val history = listOf(done(prior, listOf(8, 8, 8), wall = 10000))
        val prepared = WorkoutPreparation.prepare(plan, history, mapOf(saved.exerciseId to PreparedWeight(0, 1000)))
        assertEquals(listOf(21250, 0, null), prepared.exercises.map { it.weightGrams })
        assertEquals(missing, prepared.missingWeights.single())
    }

    @Test fun `prepared weight is used without starting any workout`() {
        val e = exercise().copy(weightGrams = null)
        val prepared = PreparedWeight(20500, 1000)
        assertEquals(20500, Progression.suggest(e, emptyList(), prepared).weightGrams)
        assertFalse(Progression.suggest(e, emptyList(), prepared).increased)
    }

    @Test fun `manual preparation overrides historic weight and progression`() {
        val e = exercise()
        val session = done(e, listOf(8, 8, 8), wall = 10000)
        val prepared = PreparedWeight(17500, 20000)
        assertEquals(17500, Progression.suggest(e, listOf(session), prepared).weightGrams)
        assertFalse(Progression.suggest(e, listOf(session), prepared).increased)
        assertEquals(20000, session.results.values.first().weightGrams)
    }

    @Test fun `later workout restores progression after manually prepared weight`() {
        val e = exercise().copy(weightGrams = 17500)
        val prepared = PreparedWeight(17500, 20000)
        val session = done(e, listOf(8, 8, 8), wall = 30000)
        assertEquals(18750, Progression.suggest(e, listOf(session), prepared).weightGrams)
        assertTrue(Progression.suggest(e, listOf(session), prepared).increased)
    }

}
