package com.example.gymtracker

import android.graphics.Bitmap
import android.os.SystemClock
import androidx.compose.foundation.layout.*
import androidx.compose.material3.Surface
import androidx.compose.runtime.mutableStateOf
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.asAndroidBitmap
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.test.*
import androidx.compose.ui.test.junit4.createComposeRule
import androidx.compose.ui.unit.dp
import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.platform.app.InstrumentationRegistry
import com.example.gymtracker.data.AppData
import com.example.gymtracker.domain.*
import com.example.gymtracker.ui.*
import kotlinx.serialization.json.Json
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import java.io.File
import java.util.Calendar

@RunWith(AndroidJUnit4::class)
class JournalScreenshotTest {
    @get:Rule val compose = createComposeRule()

    // Keep the comparison reproducible without adding any sessions to the user's database.
    @Test fun referenceScreens() {
        val context = InstrumentationRegistry.getInstrumentation().targetContext
        val seed = context.assets.open("starter-plans.json").bufferedReader().use { Json.decodeFromString<SeedPlans>(it.readText()) }
        val date = Calendar.getInstance().apply { set(2026, Calendar.NOVEMBER, 16, 18, 5, 0) }.timeInMillis
        val loads = listOf(0, 61250, 50000, 16000, 10000, 8000, 25000, 14000)
        val source = seed.plans.first()
        fun loaded(weeksAgo: Int) = source.copy(exercises = source.exercises.mapIndexed { i, e ->
            e.copy(weightGrams = if (e.weighted) (loads.getOrElse(i) { 10000 } - (if (i == 1) weeksAgo else (weeksAgo - 1).coerceAtLeast(0)) * 1250).coerceAtLeast(0) else null)
        })
        val plan = loaded(0)
        fun training(p: WorkoutPlan, day: Long): WorkoutSession {
            val ready = p.copy(exercises = p.exercises.map { if (it.weighted && it.weightGrams == null) it.copy(weightGrams = 20000) else it })
            val s = WorkoutEngine.start(ready, day, 0L, "sample")
            val results = s.steps.filter { it.kind == StepKind.WORK }.associate { step ->
                val e = s.exercise(step)!!
                val index = ready.exercises.indexOf(e)
                val reps = if (e.mode == ExerciseMode.REPS) e.target(step.set) - when { index > 2 -> step.set; index == 2 && day < date && step.set == 2 -> 1; else -> 0 } else null
                step.id to SetResult(step.id, ResultStatus.RECORDED, reps, e.seconds.takeIf { e.mode == ExerciseMode.TIME }, e.weightGrams, savedAt = day)
            }
            return s.copy(finishedAt = day + 3600000L, results = results)
        }
        val dayMs = 86400000L
        val past = (1..4).map { training(loaded(it), date - it * 7 * dayMs) }
        val done = training(plan, date)
        val history = listOf(done) + listOf(3,2,1).mapIndexed { i, index -> training(seed.plans[index], date - (i+1) * dayMs) } + past
        val fresh = WorkoutEngine.start(plan, date, SystemClock.elapsedRealtime(), "sample")
        val third = fresh.steps.indexOfFirst { it.entryId == plan.exercises[1].entryId && it.kind == StepKind.WORK && it.set == 2 }
        fun at(index: Int): WorkoutSession {
            val now = SystemClock.elapsedRealtime()
            val step = fresh.steps[index]
            val saved = fresh.steps.take(index).filter { it.kind == StepKind.WORK }.associate { s ->
                val e = fresh.exercise(s)!!
                s.id to SetResult(s.id, ResultStatus.RECORDED, e.target(s.set), s.seconds, e.weightGrams, savedAt = date)
            }
            return fresh.copy(index = index, previousStepIndices = (0 until index).toList(), results = saved, awaitingStart = false, stageStartedMs = now - 34000,
                deadlineMs = if (step.kind == StepKind.REST) now + 83000 else null)
        }
        val series = at(third)
        val rest = at(third + 1)
        val page = mutableStateOf("plans")
        compose.setContent {
            GymTheme {
                Surface(Modifier.requiredSize(360.dp, 748.dp).testTag("capture"), color = Ink) {
                    Column {
                        Box(Modifier.weight(1f)) {
                            when (page.value) {
                                "plans" -> PlansScreen(AppData(plans = seed.plans, sessions = past), false, {}, {}, {}, {}, {}, date)
                                "series", "rest" -> WorkoutScreen(if (page.value == "rest") rest else series, past, false, {}, {}, { _, _, _ -> })
                                "history" -> HistoryScreen(history, emptyMap()) {}
                                "summary" -> SessionDetailScreen(done, history, {}, {})
                            }
                        }
                        if (page.value in listOf("plans", "history")) JournalNavigation(page.value) {}
                    }
                }
            }
        }
        listOf("plans", "series", "rest", "history", "summary").forEach { name ->
            compose.runOnIdle { page.value = name }
            val bitmap = compose.onNodeWithTag("capture").captureToImage().asAndroidBitmap()
            File(context.cacheDir, "journal-$name.png").outputStream().use { bitmap.compress(Bitmap.CompressFormat.PNG, 100, it) }
        }
    }
}
