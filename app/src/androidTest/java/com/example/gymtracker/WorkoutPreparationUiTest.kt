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
import com.example.gymtracker.ui.PlansScreen
import com.example.gymtracker.data.AppData
import org.junit.Assert.*
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith

@RunWith(AndroidJUnit4::class)
class WorkoutPreparationUiTest {
    @get:Rule val compose = createComposeRule()

    @Test fun unsetRdlOffersSetupOrDirectEditingOnPlanCard() {
        val rdl = Exercise(name = "RDL")
        val plan = WorkoutPlan(name = "DÓŁ B", exercises = listOf(rdl))
        var started: WorkoutPlan? = null
        var saved: Pair<String, Exercise>? = null
        compose.setContent {
            GymTheme {
                PlansScreen(AppData(plans = listOf(plan)), false, {}, { started = it }, {}, {}, {},
                    onLoadChange = { id, e -> saved = id to e })
            }
        }
        compose.onNodeWithText("Start").assertDoesNotExist()
        compose.onNodeWithText("Wpisz").assertIsDisplayed()
        compose.onNodeWithText("Uzupełnij ciężary").assertIsEnabled().performClick()
        compose.runOnIdle { assertEquals(rdl, started!!.missingWeights.single()) }
        compose.onNodeWithTag("plan-load-${rdl.entryId}").performClick()
        compose.onNodeWithText("Zapisz").assertIsNotEnabled()
        compose.onNode(hasSetTextAction()).performTextReplacement("42,5")
        compose.onNodeWithText("Zapisz").performClick()
        compose.runOnIdle { assertEquals(plan.id to rdl.copy(weightGrams = 42_500), saved) }
    }

    @Test fun invalidWeightNamesExerciseAndFocusesItsField() {
        val rdl = Exercise(name = "RDL")
        val other = Exercise(name = "Inne")
        val plan = WorkoutPlan(exercises = listOf(rdl, other))
        var started: WorkoutPlan? = null
        compose.setContent {
            GymTheme { SetupScreen(plan, emptyList(), emptyMap(), false, { _, _, _ -> }, { _, _ -> }, {}, { started = it }) }
        }
        val field = compose.onNodeWithTag("prepared-weight-${rdl.exerciseId}")
        field.performScrollTo().performTextReplacement("1,2,3")
        compose.onNodeWithText("Zaczynam trening").assertDoesNotExist()
        compose.onNodeWithText("Popraw pole „Ciężar” · RDL").performScrollTo().performClick()
        field.assertIsFocused().assertIsDisplayed().performTextClearance()
        compose.onNodeWithText("Uzupełnij ciężary").performScrollTo().performClick()
        field.assertIsFocused().assertIsDisplayed().performTextReplacement("0")
        field.assertIsFocused()
        compose.onNodeWithText("Uzupełnij ciężary").performScrollTo().performClick()
        compose.onNodeWithTag("prepared-weight-${other.exerciseId}").assertIsFocused().assertIsDisplayed().performTextReplacement("12,5")
        compose.runOnIdle { assertNull(started) }
        compose.onNodeWithText("Zaczynam trening").performScrollTo().performClick()
        compose.runOnIdle { assertEquals(listOf(0, 12500), started!!.exercises.map { it.weightGrams }) }
    }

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
