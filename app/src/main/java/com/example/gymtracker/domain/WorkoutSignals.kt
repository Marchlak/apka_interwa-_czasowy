package com.example.gymtracker.domain

/** One cue for each stage entry, confirmed timer expiry, or workout completion. */
object WorkoutSignals {
    fun announcement(previous: WorkoutSession?, current: WorkoutSession?): String? {
        if (current == null || !current.active || current.paused || current.waiting) return null
        val step = current.current?.takeIf { it.kind == StepKind.WORK } ?: return null
        if (previous?.id == current.id && previous.index == current.index) return null
        val exercise = current.exercise() ?: return null
        val side = when (step.side) { Side.LEFT -> " Lewa strona."; Side.RIGHT -> " Prawa strona."; Side.BOTH -> "" }
        return "Teraz: ${exercise.name}. Seria ${step.set + 1} z ${exercise.sets}.$side"
    }

    fun shouldSignal(previous: WorkoutSession?, current: WorkoutSession?): Boolean {
        if (current == null) return previous?.active == true
        if (previous?.id != current.id) return current.active && !current.paused && !current.waiting
        if (previous.active && !current.active) return true
        if (!current.active) return false
        return previous.index != current.index || (!previous.waiting && current.waiting)
    }
}
