package com.example.gymtracker

import android.app.Application
import com.example.gymtracker.data.LocalWorkoutRepository
import com.example.gymtracker.data.Preferences
import kotlinx.coroutines.*

class GymApplication : Application() {
    private val appScope = CoroutineScope(SupervisorJob() + Dispatchers.IO)
    val repository by lazy { LocalWorkoutRepository(this, appScope) }
    val preferences by lazy { Preferences(this, appScope) }
    override fun onCreate() { super.onCreate(); repository; preferences }
}
