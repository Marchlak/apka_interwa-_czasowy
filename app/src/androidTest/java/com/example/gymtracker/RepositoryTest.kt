package com.example.gymtracker

import androidx.test.core.app.ApplicationProvider
import androidx.test.ext.junit.runners.AndroidJUnit4
import com.example.gymtracker.data.LocalWorkoutRepository
import com.example.gymtracker.domain.*
import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*
import org.junit.Assert.*
import org.junit.Test
import org.junit.runner.RunWith

@RunWith(AndroidJUnit4::class)
class RepositoryTest {
    @Test fun seedIsOnceAndRevisionProtectsAgainstDoubleSave(): Unit = runBlocking {
        val context = ApplicationProvider.getApplicationContext<GymApplication>()
        val name = "test-${newId()}.db"
        val scope = CoroutineScope(SupervisorJob() + Dispatchers.IO)
        val repo = LocalWorkoutRepository(context, scope, name)
        val data = withTimeout(10000) { repo.state.first { it.loaded } }
        assertEquals(4, data.plans.size)
        repo.deletePlan(data.plans.first().id)
        val e = Exercise(name = "Test", weightGrams = 20000, sets = 2, restSeconds = 0)
        val s = repo.start(WorkoutPlan(exercises = listOf(e)))
        coroutineScope {
            repeat(2) { launch { repo.change(s.id, s.revision) { WorkoutEngine.complete(it, 10000, 20000, reps = 8) } } }
        }
        assertEquals(1, repo.active()!!.results.size)
        val current = repo.active()!!
        repo.change(current.id, current.revision) { WorkoutEngine.finish(it, 20000) }
        assertNull(repo.active())
        scope.cancel()
        repo.database.close()
        val secondScope = CoroutineScope(SupervisorJob() + Dispatchers.IO)
        val reopened = LocalWorkoutRepository(context, secondScope, name)
        val secondData = withTimeout(10000) { reopened.state.first { it.loaded } }
        assertEquals(3, secondData.plans.size)
        assertEquals(1, secondData.history.size)
        assertEquals(8, secondData.history.first().results.values.first { it.status == ResultStatus.RECORDED }.reps)
        secondScope.cancel(); reopened.database.close(); context.deleteDatabase(name)
        Unit
    }
    @Test fun preparedWeightsSurviveReopeningAndKeepLastTypedValue(): Unit = runBlocking {
        val context = ApplicationProvider.getApplicationContext<GymApplication>()
        val name = "weights-${newId()}.db"
        val scope = CoroutineScope(SupervisorJob() + Dispatchers.IO)
        val repo = LocalWorkoutRepository(context, scope, name)
        withTimeout(10000) { repo.state.first { it.loaded } }
        val firstId = newId()
        val secondId = newId()
        // Queue successive keystrokes without waiting between them.
        val writes = listOf(
            repo.rememberWeight(firstId, 2000),
            repo.rememberWeight(firstId, 20000),
            repo.rememberWeight(secondId, 12500),
            repo.rememberWeight(firstId, 20500),
        )
        writes.joinAll()
        assertNull(repo.active())
        scope.cancel(); repo.database.close()
        val reopenedScope = CoroutineScope(SupervisorJob() + Dispatchers.IO)
        val reopened = LocalWorkoutRepository(context, reopenedScope, name)
        try {
            val data = withTimeout(10000) { reopened.state.first { it.loaded } }
            assertEquals(20500, data.preparedWeights[firstId]?.weightGrams)
            assertEquals(12500, data.preparedWeights[secondId]?.weightGrams)
            assertTrue(data.sessions.isEmpty())
            assertEquals(4, data.plans.size)
        } finally {
            reopenedScope.cancel(); reopened.database.close(); context.deleteDatabase(name)
        }
    }

}
