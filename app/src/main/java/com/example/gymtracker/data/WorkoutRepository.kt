package com.example.gymtracker.data

import android.content.Context
import android.os.SystemClock
import android.provider.Settings
import androidx.room.*
import com.example.gymtracker.domain.*
import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.Json

@Entity(tableName = "plans") data class PlanRow(@PrimaryKey val id: String, val content: String, val updatedAt: Long)
@Entity(tableName = "sessions") data class SessionRow(@PrimaryKey val id: String, val content: String, val startedAt: Long, val finishedAt: Long?)
@Entity(tableName = "metadata") data class MetadataRow(@PrimaryKey val key: String, val value: String)

@Dao interface WorkoutDao {
    @Query("SELECT * FROM plans ORDER BY updatedAt, id") fun plans(): Flow<List<PlanRow>>
    @Query("SELECT * FROM plans WHERE id = :id") suspend fun plan(id: String): PlanRow?
    @Query("SELECT * FROM sessions ORDER BY startedAt DESC") fun sessions(): Flow<List<SessionRow>>
    @Query("DELETE FROM sessions WHERE id = :id") suspend fun deleteSession(id: String)
    @Query("SELECT * FROM sessions WHERE id = :id") suspend fun session(id: String): SessionRow?
    @Query("SELECT * FROM sessions WHERE finishedAt IS NULL ORDER BY startedAt DESC LIMIT 1") suspend fun active(): SessionRow?
    @Query("SELECT * FROM metadata WHERE `key` LIKE 'prepared-weight:%'") fun preparedWeights(): Flow<List<MetadataRow>>
    @Query("SELECT value FROM metadata WHERE `key` = :key") suspend fun metadata(key: String): String?
    @Upsert suspend fun putPlan(row: PlanRow)
    @Upsert suspend fun putSession(row: SessionRow)
    @Upsert suspend fun putMetadata(row: MetadataRow)
    @Query("DELETE FROM plans WHERE id = :id") suspend fun deletePlan(id: String)
}

@Database(entities = [PlanRow::class, SessionRow::class, MetadataRow::class], version = 1, exportSchema = true)
abstract class WorkoutDatabase : RoomDatabase() { abstract fun workouts(): WorkoutDao }

data class AppData(val plans: List<WorkoutPlan> = emptyList(), val sessions: List<WorkoutSession> = emptyList(),
    val loaded: Boolean = false, val error: String? = null, val weeklyNote: String = "",
    val preparedWeights: Map<String, PreparedWeight> = emptyMap()) {
    val active: WorkoutSession? get() = sessions.firstOrNull { it.active }
    val history: List<WorkoutSession> get() = sessions.filter { !it.active }
}

interface PlanRepository {
    suspend fun savePlan(plan: WorkoutPlan)
    suspend fun deletePlan(id: String)
}
interface ExercisePreferencesRepository {
    fun rememberWeight(exerciseId: String, weightGrams: Int): Job
}
interface SessionRepository {
    val state: StateFlow<AppData>
    suspend fun start(plan: WorkoutPlan): WorkoutSession
    suspend fun change(id: String, expectedRevision: Long? = null, transform: (WorkoutSession) -> WorkoutSession)
}

class LocalWorkoutRepository(private val context: Context, private val scope: CoroutineScope, databaseName: String = "interval-workouts.db") : PlanRepository, SessionRepository, ExercisePreferencesRepository {
    private val json = Json { ignoreUnknownKeys = true; encodeDefaults = true }
    val database = Room.databaseBuilder(context, WorkoutDatabase::class.java, databaseName).build()
    private val dao = database.workouts()
    private val mutex = Mutex()
    private val weightWrites = Mutex()
    private val writeErrors = MutableSharedFlow<String>(extraBufferCapacity = 1)
    val errors = writeErrors.asSharedFlow()
    private val ready = CompletableDeferred<Unit>()
    private val mutable = MutableStateFlow(AppData())
    override val state = mutable.asStateFlow()
    private val boot: String get() = Settings.Global.getInt(context.contentResolver, Settings.Global.BOOT_COUNT, 0).toString()

    init {
        scope.launch {
            try {
                val seed = json.decodeFromString<SeedPlans>(context.assets.open("starter-plans.json").bufferedReader().use { it.readText() })
                database.withTransaction {
                    if (dao.metadata("starter-v1") == null) {
                        seed.plans.forEachIndexed { index, plan -> dao.putPlan(PlanRow(plan.id, json.encodeToString(plan), index.toLong())) }
                        dao.putMetadata(MetadataRow("starter-v1", "imported"))
                    }
                    // Apply the agreed rest schedule once to existing starter plans as well.
                    // Match stable IDs; preserve user exercises, plan order and session snapshots.
                    if (dao.metadata("starter-rests-v2") == null) {
                        seed.plans.forEach { template ->
                            val row = dao.plan(template.id) ?: return@forEach
                            val saved = json.decodeFromString<WorkoutPlan>(row.content)
                            val defaults = template.exercises.associateBy { it.entryId }
                            val updated = saved.copy(exercises = saved.exercises.map { exercise ->
                                defaults[exercise.entryId]?.let { rest ->
                                    exercise.copy(restSeconds = rest.restSeconds, restAfterSeconds = rest.restAfter())
                                } ?: exercise
                            })
                            if (updated != saved) dao.putPlan(row.copy(content = json.encodeToString(updated)))
                        }
                        dao.putMetadata(MetadataRow("starter-rests-v2", "imported"))
                    }
                    if (dao.metadata("starter-exercise-loads") == null) {
                        for (template in seed.plans) {
                            val row = dao.plan(template.id) ?: continue
                            val saved = json.decodeFromString<WorkoutPlan>(row.content)
                            val defaults = template.exercises.associateBy { it.entryId }
                            val updated = saved.copy(exercises = saved.exercises.map { e ->
                                val preset = defaults[e.entryId]?.takeIf { it.exerciseId == e.exerciseId } ?: return@map e
                                val enableKg = preset.weighted && preset.weightGrams == 0 && !e.weighted
                                e.copy(
                                    weighted = e.weighted || enableKg,
                                    weightGrams = if (enableKg) e.weightGrams ?: 0 else e.weightGrams,
                                    alternativeWeighted = e.alternativeWeighted ||
                                        (preset.alternativeWeighted && preset.alternativeId == e.alternativeId),
                                    extraLoads = e.extraLoads.copy(bandGrams = e.extraLoads.bandGrams ?: preset.extraLoads.bandGrams),
                                )
                            })
                            if (updated != saved) dao.putPlan(row.copy(content = json.encodeToString(updated)))
                        }
                        dao.putMetadata(MetadataRow("starter-exercise-loads", "imported"))
                    }
                    if (dao.metadata("starter-remove-core-v1") == null) {
                        // Only the two original checklist entries. Copies, renamed exercises and
                        // session snapshots must remain intact, including their original order.
                        val retiredEntries = mapOf(
                            "5184ae3b-099f-5d31-9ab6-f682bea928fb" to "e0465083-6d2a-501b-a4da-42e4c79515b5",
                            "d96844bf-9eff-5259-996a-5c55adb81467" to "c0091024-57d9-5dde-9791-d6bb7eaaa11b",
                        )
                        for ((planId, entryId) in retiredEntries) {
                            val row = dao.plan(planId) ?: continue
                            val plan = json.decodeFromString<WorkoutPlan>(row.content)
                            val kept = plan.exercises.filterNot {
                                it.entryId == entryId && it.exerciseId == "e6c1e170-bd19-59d1-9134-eef6a11b6aa0" &&
                                    it.mode == ExerciseMode.NOTE && it.name == "Core, stopy i guma"
                            }
                            if (kept.size != plan.exercises.size) {
                                dao.putPlan(row.copy(content = json.encodeToString(plan.copy(exercises = kept))))
                            }
                        }
                        dao.putMetadata(MetadataRow("starter-remove-core-v1", "removed"))
                    }
                    dao.active()?.let { row ->
                        val old = json.decodeFromString<WorkoutSession>(row.content)
                        val recovered = WorkoutEngine.recover(old, SystemClock.elapsedRealtime(), boot)
                        if (recovered != old) put(recovered)
                    }
                }
                ready.complete(Unit)
                combine(dao.plans(), dao.sessions(), dao.preparedWeights()) { plans, sessions, weights ->
                    AppData(plans.map { json.decodeFromString<WorkoutPlan>(it.content) },
                        sessions.map { json.decodeFromString<WorkoutSession>(it.content) }, loaded = true, weeklyNote = seed.weeklyNote,
                        preparedWeights = weights.associate { it.key.removePrefix("prepared-weight:") to json.decodeFromString<PreparedWeight>(it.value) })
                }.collect { mutable.value = it }
            } catch (e: Exception) {
                if (e is CancellationException) throw e
                mutable.value = AppData(error = "Nie udało się otworzyć danych: ${e.localizedMessage}")
                if (!ready.isCompleted) ready.completeExceptionally(e)
            }
        }
    }

    /** Application-scoped writes survive leaving the screen; FIFO prevents an older keystroke winning. */
    override fun rememberWeight(exerciseId: String, weightGrams: Int): Job {
        require(exerciseId.isNotBlank() && weightGrams in 0..2_000_000)
        // Capture edit time before queuing so a later workout takes precedence over this preparation.
        val prepared = PreparedWeight(weightGrams, System.currentTimeMillis())
        return scope.launch(start = CoroutineStart.UNDISPATCHED) {
            try {
                ready.await()
                weightWrites.withLock {
                    dao.putMetadata(MetadataRow("prepared-weight:$exerciseId", json.encodeToString(prepared)))
                }
            } catch (e: Exception) {
                if (e is CancellationException) throw e
                writeErrors.emit("Nie udało się zapisać ciężaru. Wpisz go ponownie.")
            }
        }
    }

    override suspend fun savePlan(plan: WorkoutPlan) {
        require(plan.name.isNotBlank())
        require(plan.exercises.all { it.name.isNotBlank() && it.sets in 1..20 && it.seconds in 1..86400 &&
            it.restSeconds in 0..3600 && it.restAfter() in 0..3600 && it.targets.all { value -> value in 0..999 } && it.incrementGrams in 1..100000 })
        ready.await()
        val updated = plan.copy(updatedAt = System.currentTimeMillis())
        dao.putPlan(PlanRow(updated.id, json.encodeToString(updated), updated.updatedAt))
    }
    override suspend fun deletePlan(id: String) { ready.await(); dao.deletePlan(id) }

    suspend fun setExerciseLoads(planId: String, edited: Exercise) {
        ready.await()
        weightWrites.withLock {
            database.withTransaction {
                val row = checkNotNull(dao.plan(planId))
                val plan = json.decodeFromString<WorkoutPlan>(row.content)
                val entry = plan.exercises.single { it.entryId == edited.entryId }
                val updated = when (edited.exerciseId) {
                    entry.exerciseId -> entry.copy(weighted = edited.weighted, weightGrams = edited.weightGrams, extraLoads = edited.extraLoads)
                    entry.alternativeId -> entry.copy(alternativeWeighted = edited.weighted, alternativeLoads = edited.extraLoads)
                    else -> error("Ćwiczenie zostało zmienione.")
                }
                val changed = plan.copy(exercises = plan.exercises.map { if (it.entryId == entry.entryId) updated else it })
                dao.putPlan(row.copy(content = json.encodeToString(changed)))
                edited.weightGrams?.takeIf { edited.weighted }?.let {
                    val weight = PreparedWeight(it, System.currentTimeMillis())
                    dao.putMetadata(MetadataRow("prepared-weight:${edited.exerciseId}", json.encodeToString(weight)))
                }
            }
        }
    }

    suspend fun setExerciseRests(planId: String, entryId: String, seconds: Int, afterSeconds: Int) {
        require(seconds in 0..3600 && afterSeconds in 0..3600)
        ready.await()
        mutex.withLock {
            database.withTransaction { updateExerciseRests(planId, entryId) {
                it.copy(restSeconds = seconds, restAfterSeconds = afterSeconds)
            } }
        }
    }

    /** Commit the timer and this plan entry together; a timer transition cannot target another exercise. */
    suspend fun setRestDuration(sessionId: String, stepId: String, seconds: Int, entryId: String? = null, betweenExercises: Boolean? = null) {
        require(seconds in 0..3600)
        ready.await()
        mutex.withLock {
            database.withTransaction {
                val current = dao.session(sessionId)?.let { json.decodeFromString<WorkoutSession>(it.content) } ?: return@withTransaction
                val step = current.current ?: return@withTransaction
                check(current.active && step.id == stepId) { "Etap treningu już się zmienił. Ustaw przerwę ponownie." }
                val owner = entryId ?: step.entryId
                val after = betweenExercises ?: current.isExerciseRest(step)
                check(current.plan.exercises.any { it.entryId == owner })
                val updated = WorkoutEngine.setRestDuration(current, seconds, System.currentTimeMillis(), SystemClock.elapsedRealtime(), owner, after)
                put(updated)
                updateExerciseRests(current.plan.id, owner) { exercise ->
                    if (after) exercise.copy(restAfterSeconds = seconds)
                    else exercise.copy(restSeconds = seconds, restAfterSeconds = exercise.restAfter())
                }
            }
        }
    }

    private suspend fun updateExerciseRests(planId: String, entryId: String, transform: (Exercise) -> Exercise) {
        val row = dao.plan(planId) ?: return
        val plan = json.decodeFromString<WorkoutPlan>(row.content)
        val updated = plan.copy(exercises = plan.exercises.map { if (it.entryId == entryId) transform(it) else it },
            updatedAt = System.currentTimeMillis())
        dao.putPlan(PlanRow(updated.id, json.encodeToString(updated), updated.updatedAt))
    }

    override suspend fun start(plan: WorkoutPlan): WorkoutSession = mutex.withLock {
        ready.await()
        database.withTransaction {
            check(dao.active() == null) { "Najpierw zakończ lub wznów aktywny trening." }
            val session = WorkoutEngine.start(plan, System.currentTimeMillis(), SystemClock.elapsedRealtime(), boot)
            put(session)
            session
        }
    }

    override suspend fun change(id: String, expectedRevision: Long?, transform: (WorkoutSession) -> WorkoutSession) {
        ready.await()
        mutex.withLock {
            database.withTransaction {
                val current = dao.session(id)?.let { json.decodeFromString<WorkoutSession>(it.content) } ?: return@withTransaction
                if (expectedRevision != null && current.revision != expectedRevision) return@withTransaction
                val next = transform(current)
                if (next != current) put(next)
            }
        }
    }

    suspend fun active(): WorkoutSession? {
        ready.await()
        return dao.active()?.let { json.decodeFromString<WorkoutSession>(it.content) }
    }
    private suspend fun put(s: WorkoutSession) = dao.putSession(SessionRow(s.id, json.encodeToString(s), s.startedAt, s.finishedAt))
}
