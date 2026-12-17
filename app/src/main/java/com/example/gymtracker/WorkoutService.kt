package com.example.gymtracker

import android.app.*
import android.content.*
import android.media.AudioAttributes
import android.media.MediaPlayer
import android.media.SoundPool
import android.os.*
import androidx.core.app.NotificationCompat
import androidx.core.content.ContextCompat
import com.example.gymtracker.domain.*
import com.example.gymtracker.data.AppPreferences
import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

class WorkoutService : Service() {
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.Main.immediate)
    private val app get() = application as GymApplication
    private var wakeLock: PowerManager.WakeLock? = null
    private var lastNotification = ""
    private var bell: MediaPlayer? = null
    private var speaker: WorkoutSpeaker? = null
    private var narration: Job? = null
    override fun onBind(intent: Intent?) = null

    override fun onCreate() {
        super.onCreate()
        if (Build.VERSION.SDK_INT >= 26) {
            getSystemService(NotificationManager::class.java).createNotificationChannel(
                NotificationChannel(CHANNEL, "Aktywny trening", NotificationManager.IMPORTANCE_LOW).apply { description = "Czas i sterowanie treningiem" })
        }
        startForeground(NOTIFICATION, notification(null))
        scope.launch {
            var previous: WorkoutSession? = null
            var voiceEnabled: Boolean? = null
            combine(app.repository.state.filter { it.loaded }.map { it.active }.distinctUntilChanged(), app.preferences.state) { current, settings ->
                current to settings
            }.collect { (current, settings) ->
                if (previous?.id != current?.id || previous?.index != current?.index || current == null ||
                    current.paused || current.waiting || !settings.voice) stopNarration()
                val signalled = WorkoutSignals.shouldSignal(previous, current)
                if (signalled) signal(settings, current)
                else if (!settings.sound) releaseBell()
                if (settings.voice) {
                    // Re-enabling also picks up a voice installed while this workout was running.
                    if (voiceEnabled == false) { speaker?.close(); speaker = null }
                    WorkoutSignals.announcement(if (voiceEnabled == false) null else previous, current)?.let { text ->
                        announce(text, current!!, afterBell = signalled && settings.sound)
                    }
                }
                voiceEnabled = settings.voice
                previous = current
                if (current == null) {
                    // Let the 1.2-second bell finish before releasing the player.
                    delay(1400)
                    if (app.repository.state.value.active == null) stopSelf()
                }
            }
        }
        scope.launch {
            combine(app.repository.state, app.preferences.state) { data, prefs ->
                data.active?.takeIf { prefs.sound && WorkoutSignals.needsReminder(it) }?.let { it.id to it.current!!.id }
            }.distinctUntilChanged().collectLatest { key ->
                if (key == null) return@collectLatest
                playReminders(key.first, key.second)
            }
        }
        scope.launch {
            val data = app.repository.state.first { it.loaded || it.error != null }
            if (data.error != null) { stopSelf(); return@launch }
            while (isActive) {
                val before = app.repository.state.value.active
                if (before == null) { delay(200); continue }
                val now = SystemClock.elapsedRealtime()
                val expired = !before.paused && !before.waiting && before.deadlineMs?.let { now >= it } == true
                if (expired) {
                    app.repository.change(before.id, before.revision) { WorkoutEngine.tick(it, System.currentTimeMillis(), now) }
                }
                val session = if (expired) app.repository.active() else app.repository.state.value.active
                val needsLock = session?.let { (!it.paused && !it.waiting && it.deadlineMs != null) || (app.preferences.state.value.sound && WorkoutSignals.needsReminder(it)) } == true
                if (needsLock && wakeLock?.isHeld != true) {
                    wakeLock = getSystemService(PowerManager::class.java).newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "GymTracker:interval").apply { acquire(86_410_000L) }
                } else if (!needsLock) releaseWakeLock()
                if (session == null) { delay(200); continue }
                val key = "${session.id}:${session.revision}:${session.remaining(now)?.div(1000)}"
                if (key != lastNotification) {
                    getSystemService(NotificationManager::class.java).notify(NOTIFICATION, notification(session))
                    lastNotification = key
                }
                delay(200)
            }
        }
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        val id = intent?.getStringExtra("session")
        val revision = intent?.getLongExtra("revision", -1)
        if (id != null && revision != null && revision >= 0) scope.launch {
            app.repository.change(id, revision) { session ->
                when (intent.action) {
                    START_TIMER -> WorkoutEngine.startTimer(session, SystemClock.elapsedRealtime())
                    PAUSE -> WorkoutEngine.pause(session, SystemClock.elapsedRealtime())
                    NEXT -> if (session.current?.kind == StepKind.REST) WorkoutEngine.complete(session, System.currentTimeMillis(), SystemClock.elapsedRealtime()) else session
                    else -> session
                }
            }
        }
        return START_STICKY
    }

    private fun notification(s: WorkoutSession?): Notification {
        val open = PendingIntent.getActivity(this, 0, Intent(this, MainActivity::class.java), PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
        val step = s?.current
        val title = when { s == null -> "Przygotowanie treningu"; s.paused -> "Trening wstrzymany"; step?.kind == StepKind.REST -> "Odpoczynek"; else -> s.exercise()?.name ?: "Trening" }
        val time = s?.remaining(SystemClock.elapsedRealtime())?.let { clockText((it + 999) / 1000) }
        val text = if (s?.waiting == true) "Czas minął · potwierdź w aplikacji" else listOfNotNull(time, s?.plan?.name).joinToString(" · ")
        val builder = NotificationCompat.Builder(this, CHANNEL).setSmallIcon(R.drawable.ic_notification)
            .setContentTitle(title).setContentText(text).setContentIntent(open).setOngoing(true).setOnlyAlertOnce(true)
            .setCategory(NotificationCompat.CATEGORY_WORKOUT).setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
        if (s?.awaitingStart == true) builder.addAction(0, "Start", action(s, START_TIMER, 3))
        else if (s != null && !s.waiting) builder.addAction(0, if (s.paused) "Wznów" else "Pauza", action(s, PAUSE, 1))
        if (s != null && step?.kind == StepKind.REST && !s.paused) builder.addAction(0, "Zakończ przerwę", action(s, NEXT, 2))
        return builder.build()
    }
    private fun action(s: WorkoutSession, action: String, request: Int): PendingIntent = PendingIntent.getService(this, request,
        Intent(this, WorkoutService::class.java).setAction(action).putExtra("session", s.id).putExtra("revision", s.revision),
        PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)

    private val soundAttributes = AudioAttributes.Builder()
        .setUsage(AudioAttributes.USAGE_MEDIA)
        .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
        .build()

    private suspend fun playReminders(sessionId: String, stepId: String) {
        val pool = SoundPool.Builder().setMaxStreams(1).setAudioAttributes(soundAttributes).build()
        try {
            val loaded = CompletableDeferred<Boolean>()
            pool.setOnLoadCompleteListener { _, _, status -> loaded.complete(status == 0) }
            val alarm = pool.load(this, R.raw.overdue_alarm, 1)
            if (alarm == 0 || !loaded.await()) {
                android.util.Log.w("WorkoutService", "Could not load overdue alarm")
                return
            }
            while (currentCoroutineContext().isActive) {
                val active = app.repository.state.value.active
                if (active?.id != sessionId || active.current?.id != stepId ||
                    !app.preferences.state.value.sound || !WorkoutSignals.needsReminder(active)) return
                val elapsed = SystemClock.elapsedRealtime() - active.stageStartedMs
                // The sample includes the gap and lasts exactly one second. Loop it without
                // draining and restarting the output device between consecutive signals.
                val loop = WorkoutSignals.loopReminder(elapsed)
                val stream = pool.play(alarm, 1f, 1f, 1, if (loop) -1 else 0, 1f)
                if (loop && stream != 0) awaitCancellation()
                delay(WorkoutSignals.reminderDelayMs(elapsed))
            }
        } finally {
            pool.release()
        }
    }

    private fun createPlayer(sound: Int): MediaPlayer? {
        val player = MediaPlayer.create(this, sound, soundAttributes, 0) ?: return null
        player.setWakeMode(this, PowerManager.PARTIAL_WAKE_LOCK)
        player.setVolume(1f, 1f)
        return player
    }

    private fun signal(settings: AppPreferences, current: WorkoutSession?) {
        releaseBell()
        // The reminder loop owns the expiry sound. Vibrate only once at expiry.
        if (settings.sound && !WorkoutSignals.needsReminder(current)) runCatching {
            val sound = if (current?.current?.kind == StepKind.REST) R.raw.rest_bell else R.raw.workout_bell
            val player = createPlayer(sound) ?: return@runCatching
            bell = player
            player.setOnCompletionListener { completed -> if (bell === completed) releaseBell() }
            player.setOnErrorListener { failed, _, _ -> if (bell === failed) releaseBell(); true }
            player.start()
        }.onFailure { releaseBell() }
        if (settings.vibration) {
            @Suppress("DEPRECATION") val vibrator = getSystemService(Context.VIBRATOR_SERVICE) as Vibrator
            if (Build.VERSION.SDK_INT >= 26) vibrator.vibrate(VibrationEffect.createWaveform(longArrayOf(0, 180, 100, 180), -1))
            else { @Suppress("DEPRECATION") vibrator.vibrate(300) }
        }
    }
    private fun announce(text: String, session: WorkoutSession, afterBell: Boolean) {
        narration?.cancel()
        val voice = speaker ?: WorkoutSpeaker(this).also { speaker = it }
        narration = scope.launch {
            if (afterBell) delay(1250)
            val active = app.repository.state.value.active
            if (active?.id == session.id && active.current?.id == session.current?.id && !active.paused && !active.waiting &&
                app.preferences.state.value.voice) voice.speak(text)
        }
    }
    private fun stopNarration() { narration?.cancel(); narration = null; speaker?.stop() }
    private fun releaseBell() { bell?.release(); bell = null }
    private fun releaseWakeLock() { if (wakeLock?.isHeld == true) wakeLock?.release(); wakeLock = null }
    override fun onDestroy() { scope.cancel(); speaker?.close(); releaseWakeLock(); releaseBell(); super.onDestroy() }
    companion object {
        private const val CHANNEL = "active_workout"
        private const val NOTIFICATION = 41
        private const val START_TIMER = "gym.startTimer"
        private const val PAUSE = "gym.pause"
        private const val NEXT = "gym.next"
        fun start(context: Context) { ContextCompat.startForegroundService(context, Intent(context, WorkoutService::class.java)) }
    }
}
