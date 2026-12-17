package com.example.gymtracker

import android.os.SystemClock
import android.provider.Settings
import androidx.room.Room
import androidx.test.core.app.ApplicationProvider
import androidx.test.ext.junit.runners.AndroidJUnit4
import com.example.gymtracker.data.*
import com.example.gymtracker.domain.*
import kotlinx.coroutines.*
import kotlinx.coroutines.flow.first
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.Json
import org.junit.Assert.*
import org.junit.Test
import org.junit.runner.RunWith

@RunWith(AndroidJUnit4::class)
class StarterRestUpgradeTest {
    @Test fun coreRemovalKeepsOtherEntriesCopiesAndSessionSnapshots(): Unit = runBlocking {
        val context = ApplicationProvider.getApplicationContext<GymApplication>()
        val name = "core-upgrade-${newId()}.db"
        val seed = Json.decodeFromString<SeedPlans>(context.assets.open("starter-plans.json").bufferedReader().use { it.readText() })
        val core = Exercise(name = "Core, stopy i guma", mode = ExerciseMode.NOTE, sets = 1, weighted = false,
            exerciseId = "e6c1e170-bd19-59d1-9134-eef6a11b6aa0", entryId = "e0465083-6d2a-501b-a4da-42e4c79515b5")
        val own = core.copy(entryId = newId())
        val a = seed.plans[1].let { it.copy(exercises = it.exercises + core + own) }
        val b = seed.plans[3].let { it.copy(exercises = it.exercises + core.copy(entryId = "c0091024-57d9-5dde-9791-d6bb7eaaa11b")) }
        val copy = a.copy(id = newId())
        val previous = b.copy(exercises = b.exercises.map { if (it.requiresWeight) it.copy(weightGrams = 20000) else it })
        val history = WorkoutEngine.finish(WorkoutEngine.start(previous, 1, 1, "test"), 100)
        val db = Room.databaseBuilder(context, WorkoutDatabase::class.java, name).build()
        try {
            val dao = db.workouts()
            for (key in listOf("starter-v1", "starter-rests-v2", "starter-exercise-loads")) dao.putMetadata(MetadataRow(key, "imported"))
            listOf(a, b, copy).forEachIndexed { index, p -> dao.putPlan(PlanRow(p.id, Json.encodeToString(p), index.toLong())) }
            dao.putSession(SessionRow(history.id, Json.encodeToString(history), history.startedAt, history.finishedAt))
        } finally { db.close() }

        val scope = CoroutineScope(SupervisorJob() + Dispatchers.IO)
        val repo = LocalWorkoutRepository(context, scope, name)
        try {
            val data = withTimeout(10000) { repo.state.first { it.loaded || it.error != null } }
            assertNull(data.error)
            assertEquals(listOf(a.copy(exercises = seed.plans[1].exercises + own), seed.plans[3], copy), data.plans)
            assertEquals(listOf(history), data.history)
            assertEquals("removed", repo.database.workouts().metadata("starter-remove-core-v1"))
        } finally {
            scope.cancel()
            repo.database.close()
            context.deleteDatabase(name)
        }
    }

    @Test fun existingPlansUpgradeOnceWithoutChangingSessionsWeightsOrCustomExercises(): Unit = runBlocking {
        val context = ApplicationProvider.getApplicationContext<GymApplication>()
        val name = "rest-upgrade-${newId()}.db"
        val json = Json { ignoreUnknownKeys = true; encodeDefaults = true }
        val seed = json.decodeFromString<SeedPlans>(context.assets.open("starter-plans.json").bufferedReader().use { it.readText() })
        val legacy = seed.plans.map { plan -> plan.copy(exercises = plan.exercises.mapIndexed { index, e ->
            e.copy(restSeconds = if (index == 0 || e.mode == ExerciseMode.NOTE) 0 else if (index <= 3) 180 else 120,
                restAfterSeconds = null)
        }) }
        val extra = Exercise(name = "Własne ćwiczenie", weightGrams = 12500, restSeconds = 37, restAfterSeconds = 53)
        val first = legacy.first().copy(name = "Moja góra", note = "Własna wskazówka", exercises = legacy.first().exercises.mapIndexed { i, e ->
            if (i == 1) e.copy(sets = 4, targets = listOf(7, 7, 7, 7), weightGrams = 35000, note = "Zachowaj tempo") else e
        } + extra)
        val copied = first.copy(id = newId(), name = "Kopia")
        val boot = Settings.Global.getInt(context.contentResolver, Settings.Global.BOOT_COUNT, 0).toString()
        val mono = SystemClock.elapsedRealtime()
        val wall = System.currentTimeMillis()
        val sessionPlan = first.copy(exercises = first.exercises.map { if (it.weighted && it.weightGrams == null) it.copy(weightGrams = 20000) else it })
        val active = WorkoutEngine.pause(WorkoutEngine.start(sessionPlan, wall, mono, boot), mono)
        val history = WorkoutEngine.finish(WorkoutEngine.start(sessionPlan, wall - 10000, mono, boot), wall - 1000)
        val weight = PreparedWeight(42500, wall)
        val originalDatabase = Room.databaseBuilder(context, WorkoutDatabase::class.java, name).build()
        try {
            val dao = originalDatabase.workouts()
            // DÓŁ A was deleted by the user; the upgrade must not import it again.
            listOf(first, legacy[2], legacy[3], copied).forEachIndexed { i, plan ->
                dao.putPlan(PlanRow(plan.id, json.encodeToString(plan), i.toLong()))
            }
            dao.putMetadata(MetadataRow("starter-v1", "imported"))
            dao.putMetadata(MetadataRow("prepared-weight:${extra.exerciseId}", json.encodeToString(weight)))
            listOf(active, history).forEach { s -> dao.putSession(SessionRow(s.id, json.encodeToString(s), s.startedAt, s.finishedAt)) }
        } finally { originalDatabase.close() }

        var scope = CoroutineScope(SupervisorJob() + Dispatchers.IO)
        var repo = LocalWorkoutRepository(context, scope, name)
        try {
            val data = withTimeout(10000) { repo.state.first { it.loaded || it.error != null } }
            assertNull(data.error)
            assertEquals(listOf(first.id, legacy[2].id, legacy[3].id, copied.id), data.plans.map { it.id })
            val expectedFirst = first.copy(exercises = first.exercises.map { e ->
                val target = seed.plans.first().exercises.find { it.entryId == e.entryId }
                if (target == null) e else e.copy(restSeconds = target.restSeconds, restAfterSeconds = target.restAfter())
            })
            assertEquals(expectedFirst, data.plans.first())
            assertEquals(copied, data.plans.last())
            assertEquals(extra, data.plans.first().exercises.last())
            assertEquals(listOf(180, 90, 120), data.plans.single { it.id == legacy[3].id }.exercises.drop(1).take(3).map { it.restSeconds })
            assertEquals(active, data.active)
            assertEquals(listOf(history), data.history)
            assertEquals(weight, data.preparedWeights[extra.exerciseId])
            assertEquals("imported", repo.database.workouts().metadata("starter-rests-v2"))

            val entryId = first.exercises[1].entryId
            repo.setExerciseRests(first.id, entryId, 77, 88)
            scope.cancel(); repo.database.close()
            scope = CoroutineScope(SupervisorJob() + Dispatchers.IO)
            repo = LocalWorkoutRepository(context, scope, name)
            val reopened = withTimeout(10000) { repo.state.first { it.loaded || it.error != null } }
            assertNull(reopened.error)
            val edited = reopened.plans.single { it.id == first.id }.exercises.single { it.entryId == entryId }
            assertEquals(77, edited.restSeconds)
            assertEquals(88, edited.restAfter())
            assertEquals(active, reopened.active)
            assertEquals(listOf(history), reopened.history)
            assertEquals(weight, reopened.preparedWeights[extra.exerciseId])
            assertEquals(copied, reopened.plans.single { it.id == copied.id })
        } finally {
            scope.cancel()
            repo.database.close()
            context.deleteDatabase(name)
        }
    }
}
