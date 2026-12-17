package com.example.gymtracker.ui

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Add
import androidx.compose.material.icons.rounded.Remove
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import com.example.gymtracker.domain.*

@Composable
fun LoadEditorButton(exercise: Exercise, enabled: Boolean, onSave: (Exercise) -> Unit) {
    if (exercise.mode == ExerciseMode.NOTE) return
    var open by rememberSaveable(exercise.entryId, exercise.exerciseId) { mutableStateOf(false) }
    OutlinedButton({ open = true }, enabled = enabled) { Text("Edytuj obciążenie") }
    if (open) LoadDialog(exercise, { open = false }) {
        onSave(it)
        open = false
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
internal fun LoadDialog(e: Exercise, dismiss: () -> Unit, save: (Exercise) -> Unit) {
    var kg by rememberSaveable { mutableStateOf(e.weighted) }
    var band by rememberSaveable { mutableStateOf(e.extraLoads.bandGrams != null) }
    var custom by rememberSaveable { mutableStateOf(e.extraLoads.custom != null) }
    var weight by rememberSaveable { mutableStateOf(kilograms(e.weightGrams)) }
    var resistance by rememberSaveable { mutableStateOf(kilograms(e.extraLoads.bandGrams ?: 0)) }
    var amount by rememberSaveable { mutableStateOf(kilograms(e.extraLoads.custom?.thousandths ?: 0)) }
    var unit by rememberSaveable { mutableStateOf(e.extraLoads.custom?.unit.orEmpty()) }
    val weightValue = parseKilograms(weight)
    val bandValue = parseKilograms(resistance)
    val customValue = parseKilograms(amount)
    val valid = (!kg || weightValue != null) && (!band || bandValue != null) &&
        (!custom || (customValue != null && unit.isNotBlank()))
    AlertDialog(onDismissRequest = dismiss, title = {
        Column {
            Text("Obciążenie")
            Text(e.name, style = MaterialTheme.typography.bodyMedium, color = Muted)
        }
    }, text = {
        Column(Modifier.fillMaxWidth().verticalScroll(rememberScrollState()),
            verticalArrangement = Arrangement.spacedBy(10.dp)) {
            FlowRow(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                val chipColors = FilterChipDefaults.filterChipColors(selectedContainerColor = Edge, selectedLabelColor = TextColor)
                FilterChip(kg, { kg = !kg }, label = { Text("Ciężar") }, colors = chipColors)
                FilterChip(band, { band = !band }, label = { Text("Guma") }, colors = chipColors)
                FilterChip(custom, { custom = !custom }, label = { Text("Własna") }, colors = chipColors)
            }
            if (kg) LoadField("Dodatkowy ciężar", "kg", weight, e.incrementGrams) { weight = it }
            if (band) LoadField("Opór gumy", "kg", resistance, 1000) { resistance = it }
            if (custom) {
                OutlinedTextField(unit, { if (it.length <= 24) unit = it }, Modifier.fillMaxWidth(),
                    label = { Text("Jednostka własna") }, placeholder = { Text("np. poziom") }, singleLine = true)
                LoadField("Wartość własna", unit.trim(), amount, 1000) { amount = it }
            }
            if (!kg && !band && !custom) Text("Bez dodatkowego obciążenia", color = Muted)
        }
    }, confirmButton = {
        TextButton({
            val extra = ExtraLoads(if (band) bandValue else null,
                if (custom) CustomLoad(unit.trim(), requireNotNull(customValue)) else null)
            save(e.copy(weighted = kg, weightGrams = if (kg) weightValue else null, extraLoads = extra))
        }, enabled = valid) { Text("Zapisz") }
    }, dismissButton = { TextButton(dismiss) { Text("Anuluj") } })
}

@Composable
internal fun LoadField(label: String, unit: String, text: String, step: Int, change: (String) -> Unit) {
    val value = parseKilograms(text)
    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(4.dp)) {
        OutlinedTextField(text, change, Modifier.weight(1f), singleLine = true, label = { Text(label) },
            suffix = { Text(unit, maxLines = 1) }, isError = value == null,
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal))
        FilledTonalIconButton({ change(kilograms(((value ?: 0) - step).coerceAtLeast(0))) },
            enabled = value != null && value > 0) { Icon(Icons.Rounded.Remove, "Zmniejsz: $label") }
        FilledTonalIconButton({ change(kilograms(((value ?: 0) + step).coerceAtMost(2_000_000))) },
            enabled = value == null || value < 2_000_000) { Icon(Icons.Rounded.Add, "Zwiększ: $label") }
    }
}
