package com.example.gymtracker

import androidx.test.core.app.ApplicationProvider
import androidx.test.ext.junit.runners.AndroidJUnit4
import com.example.gymtracker.data.LocalWorkoutRepository
import com.example.gymtracker.domain.*
import kotlinx.coroutines.*
import kotlinx.coroutines.flow.first
import org.junit.Assert.*
import org.junit.Test
import org.junit.runner.RunWith

@RunWith(AndroidJUnit4::class)
class RestPreferencesTest {
    @Test fun exerciseRestsPersistIndependentlyAndDoNotChangeOtherPlans(): Unit = runBlocking {
        val context = ApplicationProvider.getApplicationContext<GymApplication>()
        val name = "rests-${newId()}.db"
        val scope = CoroutineScope(SupervisorJob() + Dispatchers.IO)
        val repo = LocalWorkoutRepository(context, scope, name)
        val a = Exercise(name = "Przysiad", sets = 2, weightGrams = 20000, restSeconds = 120, restAfterSeconds = 180)
        val b = a.copy(entryId = newId(), name = "Wyciskanie", restSeconds = 75, restAfterSeconds = 90)
        val plan = WorkoutPlan(exercises = listOf(a, b))
        val other = plan.copy(id = newId())
        try {
            repo.savePlan(plan)
            repo.savePlan(other)
            val session = repo.start(plan)
            repo.setExerciseRests(plan.id, a.entryId, 0, 300)
            assertEquals(plan, repo.active()!!.plan)
            repo.change(session.id, session.revision) { WorkoutEngine.complete(it, 11000, android.os.SystemClock.elapsedRealtime(), reps = 8) }
            val rest = repo.active()!!
            repo.setRestDuration(session.id, rest.current!!.id, 45)
            val updated = repo.active()!!
            assertEquals(45, updated.current?.seconds)
            assertEquals(rest.results, updated.results)
            assertEquals(180, updated.plan.exercises.first().restAfter())
            assertEquals(b, updated.plan.exercises.last())
            repo.change(updated.id, null) { WorkoutEngine.complete(it, 12000, android.os.SystemClock.elapsedRealtime()) }
            try {
                repo.setRestDuration(session.id, rest.current!!.id, 999)
                fail("A stale rest dialog must not change the next step")
            } catch (_: IllegalStateException) { }
        } finally {
            scope.cancel()
            repo.database.close()
        }
        val reopenedScope = CoroutineScope(SupervisorJob() + Dispatchers.IO)
        val reopened = LocalWorkoutRepository(context, reopenedScope, name)
        try {
            val data = withTimeout(10000) { reopened.state.first { it.loaded } }
            val saved = data.plans.single { it.id == plan.id }
            assertEquals(45, saved.exercises.first().restSeconds)
            assertEquals(300, saved.exercises.first().restAfter())
            assertEquals(b, saved.exercises.last())
            assertEquals(other.exercises, data.plans.single { it.id == other.id }.exercises)
            assertEquals(180, data.active!!.plan.exercises.first().restAfter())
        } finally {
            reopenedScope.cancel()
            reopened.database.close()
            context.deleteDatabase(name)
        }
    }
}
