package com.example.gymtracker

import android.Manifest
import android.graphics.Bitmap
import android.os.Build
import androidx.compose.ui.test.*
import androidx.compose.ui.unit.dp
import androidx.compose.ui.test.junit4.createAndroidComposeRule
import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.platform.app.InstrumentationRegistry
import com.example.gymtracker.domain.*
import kotlinx.coroutines.*
import kotlinx.coroutines.flow.first
import org.junit.*
import org.junit.runner.RunWith
import java.io.File

@RunWith(AndroidJUnit4::class)
class WorkoutUiTest {
    @get:Rule val compose = createAndroidComposeRule<MainActivity>()
    private val app get() = compose.activity.application as GymApplication
    private var plan: WorkoutPlan? = null

    @Before fun setup() {
        if (Build.VERSION.SDK_INT >= 33) InstrumentationRegistry.getInstrumentation().uiAutomation.grantRuntimePermission("com.example.gymtracker", Manifest.permission.POST_NOTIFICATIONS)
        runBlocking { withTimeout(10000) { app.repository.state.first { it.loaded } } }
    }
    @After fun cleanup() {
        runBlocking {
            app.repository.state.value.sessions.filter { it.plan.id == plan?.id }.forEach { app.repository.database.workouts().deleteSession(it.id) }
            plan?.let { app.repository.deletePlan(it.id) }
        }
    }
    private fun click(text: String) {
        val node = compose.onNodeWithText(text)
        if (!node.isDisplayed()) node.performScrollTo()
        node.performClick()
    }
    private fun waitText(text: String) { compose.waitUntil(10000) { compose.onAllNodesWithText(text).fetchSemanticsNodes().isNotEmpty() } }
    private fun screenshot(name: String) {
        InstrumentationRegistry.getInstrumentation().uiAutomation.executeShellCommand("screencap -p /sdcard/Download/gym-$name.png").use {
            java.io.FileInputStream(it.fileDescriptor).readBytes()
        }
    }
    private fun openPlan(p: WorkoutPlan) {
        plan = p
        runBlocking { app.repository.savePlan(p) }
        waitText(p.name)
        val details = compose.onNodeWithTag("plan-details-${p.id}")
        if (compose.onAllNodesWithTag("plan-details-${p.id}").fetchSemanticsNodes().isEmpty()) click(p.name)
        details.performScrollTo().performClick()
        click("Rozpocznij trening")
    }

    /** Run on an isolated emulator with no other media playing. */
    @Test fun repSetRingsWithDecreasingIntervalsUntilConfirmed() {
        val audio = compose.activity.getSystemService(android.media.AudioManager::class.java)
        val settings = app.preferences.state.value
        try {
            runBlocking {
                app.preferences.update(settings.copy(sound = true, voice = false))
                app.preferences.state.first { it.sound && !it.voice }
            }
            val exercise = Exercise(name = "Test gongu", mode = ExerciseMode.REPS, sets = 1,
                repLimitSeconds = 3, weighted = false, restSeconds = 0)
            openPlan(WorkoutPlan(name = "TEST • Gong", exercises = listOf(exercise)))
            compose.onNodeWithTag("rep-set-time").assertTextContains("/ 0:03", substring = true)
            compose.waitUntil(6000) { app.repository.state.value.active?.waiting == true }
            val expiry = android.os.SystemClock.elapsedRealtime()
            for (expectedSeconds in listOf(0, 5, 9, 12, 14)) {
                compose.waitUntil(6500) { audio.isMusicActive }
                val elapsed = android.os.SystemClock.elapsedRealtime() - expiry
                Assert.assertTrue("Alarm po ${elapsed} ms, oczekiwano ${expectedSeconds} s",
                    kotlin.math.abs(elapsed - expectedSeconds * 1000L) < 800)
                if (expectedSeconds < 14) compose.waitUntil(4000) { !audio.isMusicActive }
            }
            while (android.os.SystemClock.elapsedRealtime() - expiry < 24_000L) {
                Assert.assertTrue("Alarm zamilkł przed potwierdzeniem", audio.isMusicActive)
                Thread.sleep(100)
            }
            compose.onNodeWithTag("complete-step").performClick()
            waitText("Podsumowanie")
            compose.waitUntil(4000) { !audio.isMusicActive }
            val end = android.os.SystemClock.elapsedRealtime() + 11000
            while (android.os.SystemClock.elapsedRealtime() < end) {
                Assert.assertFalse("Alarm po potwierdzeniu serii", audio.isMusicActive)
                Thread.sleep(100)
            }
        } finally {
            runBlocking { app.preferences.update(settings) }
        }
    }

    @Test fun recordsWorkoutAndRecalculatesProgressionAfterCorrection() {
        val e = Exercise(name = "Wyciskanie hantli", sets = 2, targets = listOf(8, 8), weightGrams = 20000, restSeconds = 60)
        val timed = Exercise(name = "Deska bokiem", mode = ExerciseMode.TIME, weighted = false, unilateral = true, sets = 1, seconds = 2, restSeconds = 0)
        val p = WorkoutPlan(name = "TEST • Pełny trening", exercises = listOf(e, timed))
        openPlan(p)
        waitText(e.name)
        compose.onNodeWithTag("reps-8").assertIsDisplayed().performClick()
        screenshot("02-powtorzenia")
        compose.onNodeWithTag("complete-step").performClick()
        compose.waitUntil(10000) { compose.onAllNodesWithTag("edit-rest-duration").fetchSemanticsNodes().isNotEmpty() }
        screenshot("03-odpoczynek")
        compose.onNodeWithTag("complete-step").performClick()
        compose.onNodeWithTag("reps-8").assertIsDisplayed().performClick()
        compose.onNodeWithTag("complete-step").performClick()
        compose.waitUntil(10000) { compose.onAllNodesWithTag("edit-rest-duration").fetchSemanticsNodes().isNotEmpty() }
        compose.onNodeWithTag("complete-step").performClick()
        waitText("Lewa strona")
        click("Start")
        compose.waitUntil(10000) { app.repository.state.value.active?.waiting == true }
        screenshot("04-na-czas")
        click("Zapisz czas")
        waitText("Prawa strona")
        click("Start")
        compose.waitUntil(10000) { app.repository.state.value.active?.waiting == true }
        click("Zapisz czas")
        waitText("Podsumowanie")
        screenshot("05-podsumowanie")
        val session = app.repository.state.value.history.first { it.plan.id == p.id }
        Assert.assertEquals(21250, Progression.suggest(e, listOf(session)).weightGrams)
        Assert.assertEquals(4, session.results.size)
        compose.onAllNodesWithContentDescription("Edytuj wynik")[0].performScrollTo().performClick()
        compose.onNodeWithText("Powtórzenia").performTextReplacement("7")
        click("Zapisz wynik")
        compose.waitUntil(5000) { app.repository.state.value.history.first { it.plan.id == p.id }.results.values.any { it.reps == 7 } }
        val corrected = app.repository.state.value.history.first { it.plan.id == p.id }
        Assert.assertEquals(20000, Progression.suggest(e, listOf(corrected)).weightGrams)
        compose.activityRule.scenario.recreate()
        waitText("Podsumowanie")
    }

    @Test fun changesRestPermanentlyDuringWorkoutAndKeepsQuickAdjustmentsLocal() {
        val originalSettings = app.preferences.state.value
        try {
            val e = Exercise(name = "Przysiad testowy", sets = 3, weightGrams = 20000, restSeconds = 120)
            openPlan(WorkoutPlan(name = "TEST • Zmiana przerw", exercises = listOf(e)))
            compose.onNodeWithTag("complete-step").performClick()
            compose.waitUntil(10000) { compose.onAllNodesWithTag("edit-rest-duration").fetchSemanticsNodes().isNotEmpty() }
            compose.onNodeWithTag("edit-rest-duration").performClick()
            compose.onNodeWithTag("workout-rest-seconds").performTextReplacement("-1")
            compose.onNodeWithTag("save-workout-rest").assertIsNotEnabled()
            compose.onNodeWithTag("workout-rest-seconds").performTextReplacement("90")
            compose.onNodeWithTag("increase-rest-duration").performClick()
            compose.onNodeWithTag("workout-rest-seconds").assertTextContains("95")
            compose.onNodeWithTag("decrease-rest-duration").performClick()
            compose.onNodeWithTag("save-workout-rest").performClick()
            compose.waitUntil(5000) { app.repository.state.value.plans.find { it.id == plan?.id }?.exercises?.single()?.restSeconds == 90 &&
                app.repository.state.value.active?.current?.seconds == 90 }
            compose.onNodeWithTag("extend-rest").performClick()
            compose.waitUntil(5000) { app.repository.state.value.active?.current?.seconds == 95 }
            Assert.assertEquals(originalSettings, app.preferences.state.value)
            val active = app.repository.state.value.active!!
            Assert.assertTrue(active.steps.drop(active.index + 1).filter { it.kind == StepKind.REST }.all { it.seconds == 90 })
            compose.activityRule.scenario.recreate()
            Assert.assertEquals(95, app.repository.state.value.active?.current?.seconds)
            compose.onNodeWithTag("complete-step").performClick()
            compose.waitUntil(5000) { app.repository.state.value.active?.current?.kind == StepKind.WORK }
            compose.onNodeWithContentDescription("Cofnij o jeden etap").performClick()
            compose.waitUntil(10000) { compose.onAllNodesWithTag("edit-rest-duration").fetchSemanticsNodes().isNotEmpty() }
            Assert.assertEquals(StepKind.REST, app.repository.state.value.active?.current?.kind)
            Assert.assertEquals(1, app.repository.state.value.active?.results?.size)
            Assert.assertEquals(95, app.repository.state.value.active?.current?.seconds)
            Assert.assertEquals(90, app.repository.state.value.plans.single { it.id == plan!!.id }.exercises.single().restSeconds)
            Assert.assertEquals(120, app.repository.state.value.plans.single { it.id == plan!!.id }.exercises.single().restAfter())
        } finally {
            runBlocking { app.preferences.update(originalSettings) }
        }
    }

    @Test fun finishesWorkoutFromPlansAndPreservesRecordedResults() {
        val p = WorkoutPlan(name = "TEST • Zakończenie z planów", exercises = listOf(
            Exercise(name = "Przysiad testowy", sets = 3, weightGrams = 20000, restSeconds = 600)))
        plan = p
        val started = runBlocking {
            app.repository.savePlan(p)
            app.repository.start(p).also { session ->
                app.repository.change(session.id, null) {
                    WorkoutEngine.complete(it, System.currentTimeMillis(), android.os.SystemClock.elapsedRealtime(), reps = 8)
                }
            }
        }
        waitText("Wróć do treningu")
        val recorded = app.repository.state.value.active!!.results
        compose.onNodeWithTag("finish-active-workout").assertIsDisplayed().assertHeightIsAtLeast(48.dp)
        screenshot("zakonczenie-z-planow")
        click("Zakończ trening")
        click("Ćwiczę dalej")
        Assert.assertEquals(started.id, app.repository.state.value.active?.id)
        Assert.assertEquals(recorded, app.repository.state.value.active?.results)
        click("Zakończ trening")
        compose.activityRule.scenario.recreate()
        waitText("Zakończyć trening?")
        // A timer may advance while confirmation is open; finish the same session in its latest state.
        runBlocking { app.repository.change(started.id, null) {
            WorkoutEngine.complete(it, System.currentTimeMillis(), android.os.SystemClock.elapsedRealtime())
        } }
        compose.waitUntil(5000) { app.repository.state.value.active?.current?.kind == StepKind.WORK }
        click("Zakończ i zapisz")
        compose.waitUntil(5000) { app.repository.state.value.active == null }
        compose.onNodeWithText("Wróć do treningu").assertDoesNotExist()
        compose.onNodeWithTag("finish-active-workout").assertDoesNotExist()
        val finished = app.repository.state.value.history.single { it.id == started.id }
        Assert.assertNotNull(finished.finishedAt)
        Assert.assertNull(finished.deadlineMs)
        recorded.forEach { (id, result) -> Assert.assertEquals(result, finished.results[id]) }
        Assert.assertEquals(2, finished.results.values.count { it.status == ResultStatus.MISSING })
        compose.activityRule.scenario.recreate()
        compose.onNodeWithText("Wróć do treningu").assertDoesNotExist()
        Assert.assertEquals(finished, runBlocking { app.repository.database.workouts().session(started.id) }?.let {
            kotlinx.serialization.json.Json.decodeFromString<WorkoutSession>(it.content)
        })
    }

    @Test fun automaticTimerWorksInBackgroundWithoutInventingRepResult() {
        val e = Exercise(name = "Interwał testowy", weighted = false, sets = 1, repLimitSeconds = 2, workTransition = Transition.AUTO, restSeconds = 2)
        val next = Exercise(name = "Kolejne ćwiczenie", weighted = false, sets = 1, restSeconds = 0)
        openPlan(WorkoutPlan(name = "TEST • Tło", exercises = listOf(e, next)))
        InstrumentationRegistry.getInstrumentation().uiAutomation.executeShellCommand("input keyevent 3").close()
        compose.waitUntil(15000) { app.repository.state.value.active?.exercise()?.entryId == next.entryId }
        val active = app.repository.state.value.active!!
        Assert.assertEquals(ResultStatus.MISSING, active.results.values.first().status)
        Assert.assertNull(active.results.values.first().reps)
        runBlocking { app.repository.change(active.id, null) { WorkoutEngine.finish(it, System.currentTimeMillis()) } }
    }
    @Test fun createsAndEditsPlanWithFractionalProgression() {
        click(" Nowy")
        compose.onNodeWithText("Nazwa planu").performTextReplacement("TEST • Edycja")
        click(" Dodaj ćwiczenie")
        compose.onNodeWithText("Nazwa ćwiczenia").performTextReplacement("Przysiad testowy")
        compose.onNodeWithText("Liczba serii (1–20)").performScrollTo().performTextReplacement("2")
        compose.onNodeWithText("Cel każdej serii").performScrollTo().performTextReplacement("8")
        compose.onNodeWithText("Ciężar początkowy (opcjonalnie)").performScrollTo().performTextReplacement("20")
        compose.onNodeWithText("Krok progresji").performScrollTo().performTextReplacement("0,5")
        compose.onNodeWithText("Przerwa między seriami (s), 0 = bez przerwy").performScrollTo().performTextReplacement("45")
        compose.onNodeWithText("Przerwa przed następnym ćwiczeniem (s)").performScrollTo().performTextReplacement("180")
        compose.onNodeWithText("Wskazówki").performScrollTo().performTextReplacement("Kontroluj ruch.")
        compose.onNodeWithText("Gotowe").performScrollTo().performClick()
        click("Zapisz plan")
        waitText("Rozpocznij trening")
        plan = app.repository.state.value.plans.first { it.name == "TEST • Edycja" }
        val e = plan!!.exercises.single()
        Assert.assertEquals(500, e.incrementGrams)
        Assert.assertEquals(listOf(8, 8), e.targets)
        Assert.assertEquals(45, e.restSeconds)
        Assert.assertEquals(180, e.restAfter())
        compose.onNodeWithContentDescription("Edytuj plan").performClick()
        compose.onNodeWithText("Nazwa planu").performTextReplacement("TEST • Po zmianie")
        compose.activityRule.scenario.recreate()
        waitText("TEST • Po zmianie")
        click("Zapisz plan")
        waitText("Rozpocznij trening")
        Assert.assertEquals("TEST • Po zmianie", app.repository.state.value.plans.first { it.id == plan!!.id }.name)
        screenshot("06-edytowany-plan")
    }

    @Test fun timerContinuesWithLockedScreenAndNotificationsDenied() {
        val e = Exercise(name = "Czas przy blokadzie", mode = ExerciseMode.TIME, weighted = false, sets = 1, seconds = 4, workTransition = Transition.AUTO, restSeconds = 0)
        val next = Exercise(name = "Po odblokowaniu", weighted = false, sets = 1, restSeconds = 0)
        openPlan(WorkoutPlan(name = "TEST • Blokada", exercises = listOf(e, next)))
        click("Start")
        val automation = InstrumentationRegistry.getInstrumentation().uiAutomation
        automation.executeShellCommand("appops set com.example.gymtracker POST_NOTIFICATION deny").use { java.io.FileInputStream(it.fileDescriptor).readBytes() }
        automation.executeShellCommand("input keyevent 223").use { java.io.FileInputStream(it.fileDescriptor).readBytes() }
        try {
            compose.waitUntil(15000) { app.repository.state.value.active?.exercise()?.entryId == next.entryId }
            val active = app.repository.state.value.active!!
            Assert.assertEquals(4, active.results.values.first().seconds)
            runBlocking { app.repository.change(active.id, null) { WorkoutEngine.finish(it, System.currentTimeMillis()) } }
        } finally {
            automation.executeShellCommand("input keyevent 224").use { java.io.FileInputStream(it.fileDescriptor).readBytes() }
            automation.executeShellCommand("wm dismiss-keyguard").use { java.io.FileInputStream(it.fileDescriptor).readBytes() }
            automation.executeShellCommand("appops set com.example.gymtracker POST_NOTIFICATION allow").use { java.io.FileInputStream(it.fileDescriptor).readBytes() }
        }
    }

    @Test fun missingLoadOpensFirstEmptyFieldFromCardAndDetails() {
        val first = Exercise(name = "RDL")
        val second = Exercise(name = "Wiosłowanie")
        val p = WorkoutPlan(name = "TEST • Brak ciężaru", exercises =
            List(5) { Exercise(name = "Gotowe $it", weightGrams = 0) } + Exercise(weighted = false) + first + second)
        plan = p
        runBlocking { app.repository.savePlan(p) }
        waitText(p.name)
        val start = "plan-start-${p.id}"
        if (compose.onAllNodesWithTag(start).fetchSemanticsNodes().isEmpty()) click(p.name)
        compose.onNodeWithTag(start).assertTextContains("Uzupełnij ciężary").performScrollTo().performClick()
        val field = compose.onNodeWithTag("prepared-weight-${first.exerciseId}")
        field.assertIsFocused().assertIsDisplayed()
        Assert.assertNull(app.repository.state.value.active)
        compose.onNodeWithContentDescription("Wstecz").performScrollTo().performClick()
        click("Uzupełnij ciężary")
        field.assertIsFocused().assertIsDisplayed().performTextReplacement("20,5")
        field.assertIsFocused().performImeAction()
        compose.onNodeWithTag("prepared-weight-${second.exerciseId}").assertIsFocused().assertIsDisplayed()
        Assert.assertNull(app.repository.state.value.active)
    }

    @Test fun remembersWeightsAfterLeavingSetupWithoutStartingTraining() {
        val first = Exercise(name = "Pierwsze ćwiczenie", weightGrams = null)
        val second = Exercise(name = "Drugie ćwiczenie", weightGrams = null)
        val p = WorkoutPlan(name = "TEST • Automatyczny zapis", exercises = listOf(first, second))
        plan = p
        runBlocking { app.repository.savePlan(p) }
        waitText(p.name)
        val details = compose.onNodeWithTag("plan-details-${p.id}")
        if (compose.onAllNodesWithTag("plan-details-${p.id}").fetchSemanticsNodes().isEmpty()) click(p.name)
        details.performScrollTo().performClick()
        click("Dostosuj trening")
        compose.onNodeWithTag("prepared-weight-${first.exerciseId}").performScrollTo().performTextReplacement("20,5")
        compose.onNodeWithTag("prepared-weight-${second.exerciseId}").performScrollTo().performTextReplacement("12,5")
        compose.onNodeWithContentDescription("Wstecz").performScrollTo().performClick()
        compose.activityRule.scenario.recreate()
        waitText("Rozpocznij trening")
        click("Dostosuj trening")
        compose.onNodeWithTag("prepared-weight-${first.exerciseId}").assertTextContains("20,5")
        compose.onNodeWithTag("prepared-weight-${second.exerciseId}").assertTextContains("12,5")
        Assert.assertNull(app.repository.state.value.active)
        Assert.assertTrue(app.repository.state.value.sessions.none { it.plan.id == p.id })
        // An unfinished/invalid edit must not replace the most recent valid stored weight.
        compose.onNodeWithTag("prepared-weight-${first.exerciseId}").performScrollTo().performTextReplacement("-1")
        compose.onNodeWithContentDescription("Wstecz").performScrollTo().performClick()
        click("Rozpocznij trening")
        compose.waitUntil(5000) { app.repository.state.value.active?.plan?.id == p.id }
        Assert.assertEquals(listOf(20500, 12500), app.repository.state.value.active!!.plan.exercises.map { it.weightGrams })
        compose.onNodeWithTag("complete-step").assertIsDisplayed()
    }

}
