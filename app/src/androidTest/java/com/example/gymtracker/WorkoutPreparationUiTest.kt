package com.example.gymtracker

import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Surface
import androidx.compose.ui.Modifier
import androidx.compose.ui.test.*
import androidx.compose.ui.test.junit4.createComposeRule
import androidx.compose.ui.unit.dp
import androidx.test.ext.junit.runners.AndroidJUnit4
import com.example.gymtracker.domain.*
import com.example.gymtracker.ui.GymTheme
import com.example.gymtracker.ui.SetupScreen
import org.junit.Assert.*
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith

@RunWith(AndroidJUnit4::class)
class WorkoutPreparationUiTest {
    @get:Rule val compose = createComposeRule()

    @Test fun individualRestSettingsUpdateEstimateAndStartedPlanIndependently() {
        val a = Exercise(name = "Przysiad", sets = 2, weightGrams = 20000, restSeconds = 120, restAfterSeconds = 180)
        val b = Exercise(name = "Wyciskanie", sets = 2, weightGrams = 10000, restSeconds = 60, restAfterSeconds = 90)
        val plan = WorkoutPlan(name = "Test", exercises = listOf(a, b))
        val saved = mutableMapOf<String, Pair<Int, Int>>()
        var started: WorkoutPlan? = null
        compose.setContent {
            GymTheme {
                Surface(Modifier.padding(horizontal = 16.dp, vertical = 32.dp)) {
                    SetupScreen(plan, emptyList(), emptyMap(), false,
                        { entry, seconds, after -> saved[entry] = seconds to after }, { _, _ -> }, {}, { started = it })
                }
            }
        }
        fun setRest(tag: String, value: String) {
            compose.onNodeWithTag(tag).performScrollTo().performClick()
            compose.onNodeWithTag("exercise-rest-seconds").performTextReplacement(value)
            compose.onNodeWithTag("save-exercise-rest").performClick()
        }
        compose.onNodeWithText("Około 9 min").performScrollTo().assertIsDisplayed()
        setRest("set-rest-${a.entryId}", "60")
        compose.onNodeWithText("Około 8 min").performScrollTo().assertIsDisplayed()
        setRest("exercise-rest-${a.entryId}", "30")
        compose.onNodeWithText("Około 6 min").performScrollTo().assertIsDisplayed()
        compose.onNodeWithText("Zaczynam trening").performScrollTo().performClick()
        compose.runOnIdle {
            assertEquals(60 to 30, saved[a.entryId])
            assertFalse(saved.containsKey(b.entryId))
            assertEquals(b, started!!.exercises.last())
            assertEquals(listOf(60, 30, 60), WorkoutEngine.compile(started!!).filter { it.kind == StepKind.REST }.map { it.seconds })
            assertEquals(120, plan.exercises.first().restSeconds)
        }
        compose.onNodeWithTag("set-rest-${a.entryId}").performScrollTo().performClick()
        listOf("3601", "-1", "").forEach { value ->
            compose.onNodeWithTag("exercise-rest-seconds").performTextReplacement(value)
            compose.onNodeWithTag("save-exercise-rest").assertIsNotEnabled()
        }
        compose.onNodeWithTag("exercise-rest-seconds").performTextReplacement("0")
        compose.onNodeWithTag("save-exercise-rest").performClick()
        compose.onNodeWithText("Zaczynam trening").performScrollTo().performClick()
        compose.runOnIdle {
            assertEquals(0 to 30, saved[a.entryId])
            assertEquals(listOf(30, 60), WorkoutEngine.compile(started!!).filter { it.kind == StepKind.REST }.map { it.seconds })
        }
    }
}
