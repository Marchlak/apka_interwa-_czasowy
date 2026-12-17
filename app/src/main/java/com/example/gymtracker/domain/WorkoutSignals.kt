package com.example.gymtracker.domain

/** Stage cues and reminders for expired sets awaiting confirmation. */
object WorkoutSignals {
    fun announcement(previous: WorkoutSession?, current: WorkoutSession?): String? {
        if (current == null || !current.active || current.paused || current.waiting) return null
        val step = current.current?.takeIf { it.kind == StepKind.WORK } ?: return null
        if (previous?.id == current.id && previous.index == current.index) return null
        val exercise = current.exercise() ?: return null
        val side = when (step.side) { Side.LEFT -> " Lewa strona."; Side.RIGHT -> " Prawa strona."; Side.BOTH -> "" }
        return "Teraz: ${exercise.name}. Seria ${step.set + 1} z ${exercise.sets}.$side"
    }

    // Anchor the ramp to expiry, including after a service restart. Never play catch-up bursts.
    private val reminderOffsetsMs = longArrayOf(5_000, 9_000, 12_000, 14_000)
    fun loopReminder(overdueMs: Long): Boolean = overdueMs >= reminderOffsetsMs.last()

    fun reminderDelayMs(overdueMs: Long): Long {
        val next = reminderOffsetsMs.firstOrNull { it > overdueMs } ?: return 1_000L
        return (next - overdueMs).coerceAtLeast(1_000L)
    }

    fun needsReminder(s: WorkoutSession?): Boolean = s != null && s.active && s.waiting && !s.paused &&
        s.current?.kind == StepKind.WORK && s.current?.transition == Transition.CONFIRM &&
        s.exercise()?.let { it.mode == ExerciseMode.REPS || it.mode == ExerciseMode.TIME } == true

    fun shouldSignal(previous: WorkoutSession?, current: WorkoutSession?): Boolean {
        if (current == null) return previous?.active == true
        if (previous?.id != current.id) return current.active && !current.paused && (!current.waiting || needsReminder(current))
        if (previous.active && !current.active) return true
        if (!current.active) return false
        return previous.index != current.index || (!previous.waiting && current.waiting)
    }
}
