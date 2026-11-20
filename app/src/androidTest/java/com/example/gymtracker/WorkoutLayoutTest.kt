package com.example.gymtracker

import android.os.SystemClock
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.requiredSize
import androidx.compose.material3.Surface
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.mutableStateOf
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.semantics.SemanticsProperties
import androidx.compose.ui.semantics.SemanticsActions
import androidx.compose.ui.test.*
import androidx.compose.ui.test.junit4.createComposeRule
import androidx.compose.ui.text.TextLayoutResult
import androidx.compose.ui.unit.Density
import androidx.compose.ui.unit.dp
import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.platform.app.InstrumentationRegistry
import com.example.gymtracker.domain.*
import com.example.gymtracker.ui.GymTheme
import com.example.gymtracker.ui.WorkoutScreen
import com.example.gymtracker.ui.dateText
import org.junit.Assert.*
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import java.io.FileInputStream

@RunWith(AndroidJUnit4::class)
class WorkoutLayoutTest {
    @get:Rule val compose = createComposeRule()

    private val exercise = Exercise(name = "Uginanie z supinacją w oparciu o kolano", weightGrams = 20000,
        unilateral = true, group = "pair", note = "Kontroluj ruch. ".repeat(50))
    private val warmup = Exercise(name = "Deska bokiem", mode = ExerciseMode.TIME, weighted = false, sets = 1, restSeconds = 0)
    private fun start(vararg exercises: Exercise) = WorkoutEngine.start(WorkoutPlan(name = "Trening", exercises = exercises.toList()),
        System.currentTimeMillis(), SystemClock.elapsedRealtime(), "test")
    private fun complete(session: WorkoutSession) = WorkoutEngine.complete(WorkoutEngine.startTimer(session, SystemClock.elapsedRealtime()), System.currentTimeMillis(), SystemClock.elapsedRealtime(), reps = 8, seconds = 30)
    private fun workSession() = complete(start(warmup, exercise))

    private fun visible(tag: String, minHeight: Int = 0) {
        val node = compose.onNodeWithTag(tag).assertIsDisplayed()
        if (minHeight > 0) node.assertHeightIsAtLeast(minHeight.dp)
        val bounds = node.getUnclippedBoundsInRoot()
        val screen = compose.onNodeWithTag("workout-screen").getUnclippedBoundsInRoot()
        assertTrue("$tag above screen: $bounds", bounds.top >= screen.top)
        assertTrue("$tag below screen: $bounds", bounds.bottom <= screen.bottom)
        assertTrue("$tag left of screen: $bounds", bounds.left >= screen.left)
        assertTrue("$tag right of screen: $bounds", bounds.right <= screen.right)
    }

    private fun screenshot(name: String) {
        InstrumentationRegistry.getInstrumentation().uiAutomation.executeShellCommand("screencap -p /sdcard/Download/workout-$name.png").use {
            FileInputStream(it.fileDescriptor).readBytes()
        }
    }

    private fun verifyLayout(width: Int, height: Int, fontScale: Float, label: String) {
        val current = mutableStateOf(workSession())
        compose.setContent {
            val density = if (width > 400) 1.5f else LocalDensity.current.density
            Box(Modifier.padding(top = 32.dp)) {
                CompositionLocalProvider(LocalDensity provides Density(density, fontScale)) {
                    GymTheme {
                        Surface(Modifier.requiredSize(width.dp, height.dp)) {
                            WorkoutScreen(current.value, emptyList(), false, { current.value = it(current.value) }, {},
                        { seconds -> current.value = WorkoutEngine.setRestDuration(current.value, seconds, System.currentTimeMillis(), SystemClock.elapsedRealtime()) })
                        }
                    }
                }
            }
        }
        val timed = exercise.copy(mode = ExerciseMode.TIME, seconds = 600, unilateral = false)
        val cases = listOf(
            "reps" to current.value,
            "rest" to complete(start(timed)),
            "time" to start(timed),
            "warmup" to start(warmup, exercise),
            "note" to start(exercise.copy(mode = ExerciseMode.NOTE, weighted = false)),
        )
        cases.forEach { (name, session) ->
            compose.runOnIdle { current.value = session }
            compose.onAllNodes(SemanticsMatcher.keyIsDefined(SemanticsProperties.VerticalScrollAxisRange)).assertCountEquals(0)
            visible("complete-step", 48)
            visible("previous-step", 48)
            if (name == "reps" || name == "rest") compose.onNodeWithTag("previous-step").assertIsEnabled()
            else compose.onNodeWithTag("previous-step").assertIsNotEnabled()
            visible("countdown", 20)
            compose.onNodeWithContentDescription("Wyniki treningu").assertIsDisplayed()
            val details = compose.onNodeWithContentDescription("Szczegóły ćwiczenia")
            if (name == "rest") {
                compose.onNodeWithText("Przerwa").assertIsDisplayed()
                compose.onNodeWithText("Przerwa:", substring = true).assertDoesNotExist()
                compose.onNodeWithText("Między seriami").assertDoesNotExist()
                compose.onNodeWithText("Między ćwiczeniami").assertDoesNotExist()
                details.assertDoesNotExist()
            } else details.assertIsDisplayed()
            if (name != "rest") {
                visible("omit-result", 48)
                visible("skip-exercise", 48)
            }
            if (name == "reps") {
                visible("workout-weight", 48)
                visible("manual-reps")
                (1..12).forEach { visible("reps-$it", 44) }
                listOf("Cel: 8", "Powtórzenia").forEach { text ->
                    val layouts = mutableListOf<TextLayoutResult>()
                    compose.onNodeWithText(text).performSemanticsAction(SemanticsActions.GetTextLayoutResult) { it(layouts) }
                    assertTrue("Clipped repetition label: $text", layouts.isNotEmpty() && layouts.all { layout ->
                        layout.multiParagraph.height <= layout.size.height + 1f &&
                            (0 until layout.lineCount).all { line -> !layout.isLineEllipsized(line) && layout.getLineRight(line) <= layout.size.width + 1f }
                    })
                }
                compose.onNodeWithContentDescription("Popraw poprzednią serię").assertIsDisplayed()
            }
            if (name == "warmup") {
                visible("upcoming-exercise")
                visible("next-weight")
                compose.onNodeWithTag("upcoming-exercise").assertTextEquals(exercise.name)
                compose.onNodeWithText("Przygotuj 20 kg").assertIsDisplayed()
            }
            if (name == "rest") {
                visible("shorten-rest", 48)
                visible("edit-rest-duration", 48)
                visible("next-weight")
                compose.onNodeWithText("Przygotuj 20 kg").assertIsDisplayed()
                compose.onNodeWithTag("increase-time").assertDoesNotExist()
                compose.onNodeWithTag("extend-rest").assertIsDisplayed()
                compose.onNodeWithContentDescription("Popraw poprzednią serię").assertIsDisplayed()
            }
            if (name != "note") screenshot("$label-$name")
        }
    }

    @Test fun compactPortraitWithLargeText() = verifyLayout(328, 584, 1.3f, "compact")
    @Test fun regularPortrait() = verifyLayout(379, 850, 1f, "portrait")
    @Test fun landscape() = verifyLayout(608, 304, 1f, "landscape")

    @Test fun warmupPreviewShowsLastWorkoutDateAndIndividualSeries() {
        val next = Exercise(name = "Wyciskanie sztangi", sets = 2, weightGrams = 30_000, restSeconds = 0)
        val past = start(next)
        val first = WorkoutEngine.complete(past, past.startedAt + 1000, past.stageStartedMs + 1000, reps = 10)
        val adjusted = WorkoutEngine.setWeight(first, next.entryId, 32_500)
        val history = WorkoutEngine.complete(adjusted, past.startedAt + 2000, past.stageStartedMs + 2000, reps = 8)
        val session = start(warmup.copy(name = "Rozgrzewka"), next)
        compose.setContent {
            GymTheme {
                Surface(Modifier.requiredSize(328.dp, 584.dp)) {
                    WorkoutScreen(session, listOf(history), false, {}, {}, {})
                }
            }
        }
        compose.onNodeWithText("Ostatni trening · ${dateText(past.startedAt, "d MMM yyyy")}").assertIsDisplayed()
        compose.onNodeWithText("1. 10 powt. · 30 kg").assertIsDisplayed()
        compose.onNodeWithText("2. 8 powt. · 32,5 kg").assertIsDisplayed()
        visible("countdown", 20)
        visible("complete-step", 48)
    }

    @Test fun supersetShowsBothGoalsAndEachTimedSideWaitsForStart() {
        val first = warmup.copy(name = "Deska", group = "para", seconds = 60, unilateral = true)
        val second = exercise.copy(name = "Uginanie", group = "para", sets = 1, unilateral = false)
        val current = mutableStateOf(start(first, second))
        compose.setContent {
            GymTheme {
                WorkoutScreen(current.value, emptyList(), false, { current.value = it(current.value) }, {}, {})
            }
        }
        compose.onNodeWithText("Teraz: Deska · 60 s / strona").assertIsDisplayed()
        compose.onNodeWithText("Uginanie · 8 powt. · 20 kg").assertIsDisplayed()
        repeat(2) {
            compose.onNodeWithText("Start").assertIsDisplayed().performClick()
            compose.runOnIdle { assertNotNull(current.value.deadlineMs) }
            compose.onNodeWithText("Zapisz czas").performClick()
        }
        compose.onNodeWithText("Teraz: Uginanie · 8 powt. · 20 kg").assertIsDisplayed()
        compose.onNodeWithText("Deska · 60 s / strona").assertIsDisplayed()
    }

    @Test fun skipsOnlyAfterHoldingAndReturnsToSkippedSeries() {
        val initial = start(exercise, warmup)
        val current = mutableStateOf(initial)
        compose.setContent {
            GymTheme {
                Surface(Modifier.requiredSize(328.dp, 584.dp)) {
                    WorkoutScreen(current.value, emptyList(), false, { current.value = it(current.value) }, {},
                        { seconds -> current.value = WorkoutEngine.setRestDuration(current.value, seconds, System.currentTimeMillis(), SystemClock.elapsedRealtime()) })
                }
            }
        }
        compose.onNodeWithTag("previous-step").assertIsNotEnabled()
        compose.onNodeWithText("Przytrzymaj").assertIsDisplayed()
        compose.onNodeWithTag("skip-exercise").performClick()
        compose.onNodeWithTag("skip-exercise").performTouchInput { click() }
        compose.runOnIdle { assertEquals(initial, current.value) }
        compose.onNodeWithTag("skip-exercise").performTouchInput { longClick(durationMillis = 1500) }
        compose.onNodeWithText("Kontuzja").assertDoesNotExist()
        compose.onNodeWithText("Pomiń bez powodu").assertDoesNotExist()
        compose.runOnIdle {
            assertEquals(warmup.entryId, current.value.exercise()?.entryId)
            assertEquals(6, current.value.results.size)
            assertTrue(current.value.results.values.all { it.status == ResultStatus.SKIPPED && it.reason == null })
        }
        compose.onNodeWithTag("previous-step").performClick()
        compose.runOnIdle {
            assertEquals(initial.current, current.value.current)
            assertTrue(current.value.results.isEmpty())
            assertTrue(current.value.skippedEntries.isEmpty())
        }
        compose.onNodeWithTag("previous-step").assertIsNotEnabled()
        compose.onNodeWithTag("complete-step").performClick()
        compose.runOnIdle { assertEquals(Side.RIGHT, current.value.current?.side) }
        compose.onNodeWithTag("previous-step").performClick()
        compose.runOnIdle {
            assertEquals(Side.LEFT, current.value.current?.side)
            assertTrue(current.value.results.isEmpty())
        }
    }

    @Test fun goesBackOneStageThroughRestAndThenWork() {
        val initial = start(exercise.copy(unilateral = false))
        val current = mutableStateOf(initial)
        compose.setContent {
            GymTheme {
                Surface(Modifier.requiredSize(328.dp, 584.dp)) {
                    WorkoutScreen(current.value, emptyList(), false, { current.value = it(current.value) }, {},
                        { seconds -> current.value = WorkoutEngine.setRestDuration(current.value, seconds, System.currentTimeMillis(), SystemClock.elapsedRealtime()) })
                }
            }
        }
        compose.onNodeWithTag("complete-step").performClick()
        val rest = current.value
        compose.onNodeWithTag("complete-step").performClick()
        compose.onNodeWithTag("previous-step").performClick()
        compose.onNodeWithText("Przerwa", substring = false).assertIsDisplayed()
        compose.onNodeWithTag("previous-set").assertDoesNotExist()
        compose.runOnIdle {
            assertEquals(rest.current, current.value.current)
            assertEquals(rest.results, current.value.results)
            assertEquals(120000L, current.value.remaining(current.value.stageStartedMs))
        }
        compose.onNodeWithTag("previous-step").performClick()
        compose.runOnIdle {
            assertEquals(initial.current, current.value.current)
            assertTrue(current.value.results.isEmpty())
        }
        compose.onNodeWithTag("previous-step").assertIsNotEnabled()
    }

    @Test fun cancelledAndDisabledHoldsDoNotSkip() {
        val initial = start(exercise, warmup)
        val current = mutableStateOf(initial)
        val busy = mutableStateOf(false)
        compose.setContent {
            GymTheme {
                Surface(Modifier.requiredSize(328.dp, 584.dp)) {
                    WorkoutScreen(current.value, emptyList(), busy.value, { current.value = it(current.value) }, {},
                        { seconds -> current.value = WorkoutEngine.setRestDuration(current.value, seconds, System.currentTimeMillis(), SystemClock.elapsedRealtime()) })
                }
            }
        }
        compose.onNodeWithTag("skip-exercise").performTouchInput {
            down(center)
            advanceEventTime(100)
            cancel()
        }
        compose.mainClock.advanceTimeBy(1000)
        compose.runOnIdle { assertEquals(initial, current.value); busy.value = true }
        compose.onNodeWithTag("skip-exercise").assertIsNotEnabled().performTouchInput { longClick() }
        compose.runOnIdle { assertEquals(initial, current.value) }
    }

    @Test fun changingStageDuringHoldDoesNotSkipNextExercise() {
        val initial = start(warmup, exercise)
        val current = mutableStateOf(initial)
        compose.setContent {
            GymTheme {
                Surface(Modifier.requiredSize(328.dp, 584.dp)) {
                    WorkoutScreen(current.value, emptyList(), false, { current.value = it(current.value) }, {},
                        { seconds -> current.value = WorkoutEngine.setRestDuration(current.value, seconds, System.currentTimeMillis(), SystemClock.elapsedRealtime()) })
                }
            }
        }
        compose.onNodeWithTag("skip-exercise").performTouchInput { down(center); advanceEventTime(100) }
        compose.runOnIdle { current.value = complete(current.value) }
        compose.onNodeWithTag("skip-exercise").performTouchInput { advanceEventTime(1000); up() }
        compose.runOnIdle {
            assertEquals(exercise.entryId, current.value.exercise()?.entryId)
            assertTrue(current.value.skippedEntries.isEmpty())
            assertEquals(1, current.value.results.size)
        }
    }

    @Test fun recordsAndCorrectsResultsWithoutScrolling() {
        val current = mutableStateOf(workSession())
        compose.setContent {
            GymTheme {
                Surface(Modifier.requiredSize(328.dp, 584.dp)) {
                    WorkoutScreen(current.value, emptyList(), false, { current.value = it(current.value) }, {},
                        { seconds -> current.value = WorkoutEngine.setRestDuration(current.value, seconds, System.currentTimeMillis(), SystemClock.elapsedRealtime()) })
                }
            }
        }
        compose.onNodeWithTag("reps-12").performClick()
        compose.onNodeWithContentDescription("Więcej powtórzeń").performClick()
        compose.onNodeWithText("Zapisz 13 powt.").assertIsDisplayed()
        compose.onNodeWithTag("manual-reps").performClick()
        compose.onNode(hasSetTextAction()).performTextReplacement("999")
        compose.onNodeWithText("Zastosuj").performClick()
        compose.onNodeWithContentDescription("Mniej powtórzeń").performClick()
        compose.onNodeWithText("Zapisz 998 powt.").assertIsDisplayed()
        compose.onNodeWithTag("reps-8").performClick()
        compose.onNodeWithTag("workout-weight").performClick()
        compose.onNode(hasSetTextAction()).performTextReplacement("21,5")
        compose.onNodeWithText("Zastosuj").performClick()
        compose.runOnIdle { assertEquals(21500, current.value.exercise()!!.weightGrams) }
        compose.onNodeWithContentDescription("Pauza").performClick()
        compose.onNodeWithTag("complete-step").assertIsNotEnabled()
        compose.onNodeWithContentDescription("Wznów").performClick()
        val leftStep = current.value.current!!.id
        compose.onNodeWithTag("complete-step").performClick()
        compose.runOnIdle {
            assertEquals(8, current.value.results[leftStep]!!.reps)
            assertEquals(21500, current.value.results[leftStep]!!.weightGrams)
            assertEquals(Side.RIGHT, current.value.current!!.side)
        }
        compose.onNodeWithContentDescription("Popraw poprzednią serię").performClick()
        compose.onNode(hasText("Powtórzenia") and hasSetTextAction()).performTextReplacement("7")
        compose.onNodeWithText("Zapisz wynik").performClick()
        compose.runOnIdle { assertEquals(7, current.value.results[leftStep]!!.reps) }
        compose.onNodeWithTag("complete-step").performClick()
        compose.runOnIdle { assertEquals(StepKind.REST, current.value.current!!.kind) }
        compose.onNodeWithText("Przygotuj 21,5 kg").assertIsDisplayed()
        val deadline = current.value.deadlineMs!!
        compose.onNodeWithTag("extend-rest").performClick()
        compose.runOnIdle { assertEquals(deadline + 30000, current.value.deadlineMs) }
        compose.runOnIdle { assertEquals(150, current.value.current!!.seconds) }
        compose.onNodeWithTag("shorten-rest").performClick()
        compose.runOnIdle { assertEquals(120, current.value.current!!.seconds) }
        compose.onNodeWithTag("complete-step").performClick()
        compose.runOnIdle { assertEquals(StepKind.WORK, current.value.current!!.kind) }
    }
}
