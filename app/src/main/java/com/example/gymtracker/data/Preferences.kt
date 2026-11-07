package com.example.gymtracker.data

import android.content.Context
import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.*
import androidx.datastore.preferences.preferencesDataStore
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.flow.*
import java.io.IOException

private val Context.settingsStore by preferencesDataStore("preferences")
data class AppPreferences(val sound: Boolean = true, val vibration: Boolean = true, val keepScreenOn: Boolean = true, val voice: Boolean = true)
class Preferences(context: Context, scope: CoroutineScope, private val store: DataStore<androidx.datastore.preferences.core.Preferences> = context.settingsStore) {
    private val sound = booleanPreferencesKey("sound")
    private val vibration = booleanPreferencesKey("vibration")
    private val voice = booleanPreferencesKey("voice")
    private val screen = booleanPreferencesKey("screen")
    val state = store.data.catch { if (it is IOException) emit(emptyPreferences()) else throw it }.map {
        AppPreferences(it[sound] ?: true, it[vibration] ?: true, it[screen] ?: true, it[voice] ?: true)
    }.stateIn(scope, SharingStarted.Eagerly, AppPreferences())
    suspend fun update(p: AppPreferences) {
        store.edit {
            it[sound] = p.sound; it[vibration] = p.vibration; it[screen] = p.keepScreenOn; it[voice] = p.voice
        }
    }
}
