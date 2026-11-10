package com.example.gymtracker.ui

import android.content.Intent
import android.provider.Settings
import android.speech.tts.TextToSpeech
import android.widget.Toast
import androidx.compose.foundation.layout.*
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.VolumeUp
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.LifecycleEventObserver
import androidx.lifecycle.compose.LocalLifecycleOwner
import com.example.gymtracker.SpeechState
import com.example.gymtracker.WorkoutSpeaker

@Composable fun NarratorControls() {
    val context = LocalContext.current
    val owner = LocalLifecycleOwner.current
    val speaker = remember(context) { WorkoutSpeaker(context, notifyErrors = false) }
    val state by speaker.state.collectAsState()
    DisposableEffect(speaker, owner) {
        val observer = LifecycleEventObserver { _, event -> if (event == Lifecycle.Event.ON_RESUME) speaker.retry() }
        owner.lifecycle.addObserver(observer)
        onDispose { owner.lifecycle.removeObserver(observer); speaker.close() }
    }
    Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(8.dp)) {
        Text(state.message, color = if (state in listOf(SpeechState.MISSING_VOICE, SpeechState.ENGINE_ERROR, SpeechState.PLAYBACK_ERROR)) Warning else Muted,
            style = MaterialTheme.typography.bodyMedium)
        OutlinedButton(onClick = {
            speaker.retry()
            speaker.speak("Teraz: przysiad. Seria pierwsza z trzech. Lewa strona.")
        }, enabled = state != SpeechState.INITIALIZING && state != SpeechState.SPEAKING) {
            Icon(Icons.AutoMirrored.Rounded.VolumeUp, null, Modifier.size(18.dp))
            Text("Sprawdź lektora", Modifier.padding(start = 8.dp))
        }
        Text("Głośność lektora regulujesz głośnością multimediów.", color = Muted, style = MaterialTheme.typography.bodySmall)
        TextButton(onClick = {
            val intents = listOf(
                Intent(TextToSpeech.Engine.ACTION_INSTALL_TTS_DATA).apply { speaker.enginePackage?.let { setPackage(it) } },
                Intent("com.android.settings.TTS_SETTINGS"),
                Intent(Settings.ACTION_ACCESSIBILITY_SETTINGS),
            )
            if (intents.none { runCatching { context.startActivity(it) }.isSuccess }) {
                Toast.makeText(context, "Otwórz systemowe ustawienia zamiany tekstu na mowę i pobierz polski głos.", Toast.LENGTH_LONG).show()
            }
        }) { Text(if (state == SpeechState.MISSING_VOICE) "Pobierz polski głos" else "Ustawienia głosu") }
    }
}
