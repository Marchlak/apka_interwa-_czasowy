package com.example.gymtracker

import android.Manifest
import android.os.Build
import android.os.Bundle
import android.view.WindowManager
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.activity.SystemBarStyle
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.background
import androidx.compose.foundation.selection.selectable
import androidx.compose.ui.Alignment
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.unit.sp
import androidx.core.view.WindowCompat
import androidx.compose.material.icons.outlined.*
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.example.gymtracker.domain.*
import com.example.gymtracker.ui.*
import kotlinx.coroutines.launch

class MainActivity : ComponentActivity() {
    private val app get() = application as GymApplication
    private val permission = registerForActivityResult(ActivityResultContracts.RequestPermission()) { }
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge(statusBarStyle = SystemBarStyle.dark(android.graphics.Color.TRANSPARENT), navigationBarStyle = SystemBarStyle.dark(android.graphics.Color.TRANSPARENT))
        setContent { GymTheme { App() } }
    }

    @Composable private fun App() {
        val data by app.repository.state.collectAsStateWithLifecycle()
        val settings by app.preferences.state.collectAsStateWithLifecycle()
        val scope = rememberCoroutineScope()
        val snackbar = remember { SnackbarHostState() }
        var page by rememberSaveable { mutableStateOf("plans") }
        var initialWeightEntryId by remember { mutableStateOf<String?>(null) }
        var planId by rememberSaveable { mutableStateOf<String?>(null) }
        var sessionId by rememberSaveable { mutableStateOf<String?>(null) }
        var editingPlan by rememberSaveable(stateSaver = NullablePlanSaver) { mutableStateOf<WorkoutPlan?>(null) }
        var busy by remember { mutableStateOf(false) }
        val plan = data.plans.find { it.id == planId }
        fun run(block: suspend () -> Unit) {
            if (busy) return
            busy = true
            scope.launch { try { block() } catch (e: Exception) { snackbar.showSnackbar(e.localizedMessage ?: "Nie udało się zapisać. Spróbuj ponownie.") } finally { busy = false } }
        }
        fun startWorkout(prepared: WorkoutPlan) {
            run {
                val session = app.repository.start(prepared)
                sessionId = session.id
                if (Build.VERSION.SDK_INT >= 33) permission.launch(Manifest.permission.POST_NOTIFICATIONS)
                WorkoutService.start(this@MainActivity)
                page = "workout"
            }
        }
        fun openWorkout(prepared: WorkoutPlan) {
            planId = prepared.id
            val missing = prepared.missingWeights.firstOrNull()
            when {
                data.active != null -> page = "workout"
                missing != null -> {
                    initialWeightEntryId = missing.entryId
                    page = "setup"
                }
                else -> startWorkout(prepared)
            }
        }
        fun back() { page = when (page) { "setup", "editor" -> if (planId == null) "plans" else "plan"; "detail" -> "history"; else -> "plans" } }
        BackHandler(page !in listOf("plans", "workout")) { back() }
        DisposableEffect(data.active?.id, settings.keepScreenOn) {
            if (data.active != null && settings.keepScreenOn) window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
            else window.clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
            onDispose { window.clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON) }
        }
        LaunchedEffect(Unit) {
            app.repository.errors.collect { snackbar.showSnackbar(it) }
        }
        LaunchedEffect(data.active?.id) {
            data.active?.let { sessionId = it.id; WorkoutService.start(this@MainActivity) }
            if (data.loaded && page == "workout" && data.active == null && sessionId != null) page = "detail"
        }
        val blueTimer = page == "workout" && data.active?.let { it.current?.kind == StepKind.REST || it.exercise()?.isWarmup == true } == true
        SideEffect {
            WindowCompat.getInsetsController(window, window.decorView).isAppearanceLightStatusBars = blueTimer
        }
        Column(Modifier.fillMaxSize().background(Ink)) {
            Spacer(Modifier.fillMaxWidth().background(if (blueTimer) Info else Mantle).windowInsetsTopHeight(WindowInsets.statusBars))
            Scaffold(contentWindowInsets = WindowInsets.safeDrawing.only(WindowInsetsSides.Horizontal + WindowInsetsSides.Bottom),
                containerColor = Ink, snackbarHost = { SnackbarHost(snackbar) }, bottomBar = {
                if (page in listOf("plans", "history", "settings") || page == "workout" && data.active == null) {
                    Box(Modifier.fillMaxWidth().background(Mantle).navigationBarsPadding()) {
                        JournalNavigation(page) { page = it }
                    }
                }
            }) { padding ->
                Column(Modifier.fillMaxSize().padding(padding).padding(horizontal = if (page in listOf("setup", "editor", "plan", "settings")) 12.dp else 0.dp)) {
                    if (!data.loaded) {
                        Spacer(Modifier.height(60.dp)); Text(data.error ?: "Ładowanie planów…")
                        if (data.error == null) CircularProgressIndicator(Modifier.padding(top = 20.dp))
                    } else when (page) {
                        "plans" -> PlansScreen(data, busy, onPlan = { planId = it.id; page = "plan" }, onStart = ::openWorkout, onResume = { page = "workout" },
                            onFinish = { id -> run { app.repository.change(id, null) { WorkoutEngine.finish(it, System.currentTimeMillis()) } } },
                            onNew = { planId = null; editingPlan = WorkoutPlan(); page = "editor" },
                            onLoadChange = { id, exercise -> run { app.repository.setExerciseLoads(id, exercise) } })
                        "plan" -> if (plan != null) PlanScreen(plan, data.history, data.preparedWeights, busy = busy, active = data.active != null, onBack = { page = "plans" },
                            onStart = ::openWorkout, onSetup = { initialWeightEntryId = null; page = "setup" },
                            onEdit = { editingPlan = plan; page = "editor" },
                            onLoadChange = { exercise -> run { app.repository.setExerciseLoads(plan.id, exercise) } },
                            onCopy = { run { val copied = plan.copy(id = newId(), name = plan.name + " · kopia", exercises = plan.exercises.map { it.copy(entryId = newId()) }); app.repository.savePlan(copied); planId = copied.id } },
                            onDelete = { run { app.repository.deletePlan(plan.id); page = "plans" } }) else Text("Nie znaleziono planu")
                        "setup" -> if (plan != null) SetupScreen(plan, data.history, data.preparedWeights, busy,
                            initialWeightEntryId = initialWeightEntryId,
                            onLoadChange = { exercise -> run { app.repository.setExerciseLoads(plan.id, exercise) } },
                            onRestChange = { entryId, seconds, afterSeconds -> run { app.repository.setExerciseRests(plan.id, entryId, seconds, afterSeconds) } },
                            onWeightChange = { exerciseId, grams -> app.repository.rememberWeight(exerciseId, grams) }, onBack = ::back, onStart = ::startWorkout)
                        "editor" -> editingPlan?.let { EditorScreen(it, onBack = ::back, onSave = { updated -> run { app.repository.savePlan(updated); planId = updated.id; page = "plan" } }, busy = busy) }
                        "workout" -> data.active?.let { session -> WorkoutScreen(session, data.history, busy,
                            onChange = { transform -> run { app.repository.change(session.id, session.revision, transform) } },
                            onHistory = { sessionId = session.id; page = "detail" },
                            onRestDuration = { owner, after, seconds -> run {
                                session.current?.let { app.repository.setRestDuration(session.id, it.id, seconds, owner, after) }
                            } }) } ?: EmptyWorkout { page = "plans" }
                        "history" -> HistoryScreen(data.history, data.preparedWeights, onSession = { sessionId = it.id; page = "detail" })
                        "detail" -> data.sessions.find { it.id == sessionId }?.let { session -> SessionDetailScreen(session, data.history,
                            onBack = { page = if (session.active) "workout" else "history" },
                            onChange = { transform -> run { app.repository.change(session.id, null, transform) } }) } ?: Text("Nie znaleziono treningu")
                        "settings" -> SettingsScreen(settings, data.weeklyNote, onChange = { run { app.preferences.update(it) } })
                    }
                }
            }
        }
    }
}

@Composable internal fun JournalNavigation(page: String, onPage: (String) -> Unit) {
    Column(Modifier.fillMaxWidth().background(Mantle)) {
        HorizontalDivider(color = CardColor)
        Row(Modifier.fillMaxWidth().height(64.dp)) {
            listOf(Triple("plans", "Plany", Icons.Outlined.GridView), Triple("workout", "Trening", Icons.Outlined.Timer),
                Triple("history", "Historia", Icons.Outlined.BarChart), Triple("settings", "Ustawienia", Icons.Rounded.Tune)).forEach { (route, label, icon) ->
                val selected = page == route
                val tint = if (selected) Accent else Muted
                Column(Modifier.weight(1f).fillMaxHeight().selectable(selected, role = Role.Tab) { onPage(route) },
                    horizontalAlignment = Alignment.CenterHorizontally) {
                    Spacer(Modifier.width(48.dp).height(2.dp).background(if (selected) Accent else Mantle))
                    Spacer(Modifier.weight(1f))
                    Icon(icon, label, Modifier.size(22.dp), tint = tint)
                    Text(label, color = tint, fontSize = 11.5.sp)
                    Spacer(Modifier.weight(1f))
                }
            }
        }
    }
}
