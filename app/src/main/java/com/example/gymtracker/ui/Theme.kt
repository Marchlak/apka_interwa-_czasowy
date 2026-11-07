package com.example.gymtracker.ui

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowForward
import androidx.compose.material.icons.automirrored.rounded.ArrowBack
import androidx.compose.material.icons.rounded.*
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.gymtracker.domain.*
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

val Ink = Color(0xFF101510)
val CardColor = Color(0xFF1C231D)
val Edge = Color(0xFF333E33)
val Lime = Color(0xFFD1F98A)
val Muted = Color(0xFF9EA99B)
val Ice = Color(0xFFBAD9ED)
val Orange = Color(0xFFFFBD8A)
val White = Color(0xFFF0F3E9)

@Composable fun GymTheme(content: @Composable () -> Unit) {
    MaterialTheme(colorScheme = darkColorScheme(primary = Lime, onPrimary = Ink, secondary = Ice,
        background = Ink, surface = Ink, surfaceVariant = CardColor, onSurface = White,
        onSurfaceVariant = Muted, outline = Edge, error = Color(0xFFFFB4A9)),
        typography = Typography(
            headlineLarge = androidx.compose.ui.text.TextStyle(fontSize = 34.sp, lineHeight = 38.sp, fontWeight = FontWeight.Bold, letterSpacing = (-1).sp),
            headlineMedium = androidx.compose.ui.text.TextStyle(fontSize = 28.sp, lineHeight = 32.sp, fontWeight = FontWeight.Bold, letterSpacing = (-0.6).sp),
            titleLarge = androidx.compose.ui.text.TextStyle(fontSize = 21.sp, lineHeight = 26.sp, fontWeight = FontWeight.SemiBold),
            titleMedium = androidx.compose.ui.text.TextStyle(fontSize = 16.sp, lineHeight = 22.sp, fontWeight = FontWeight.SemiBold),
            bodyLarge = androidx.compose.ui.text.TextStyle(fontSize = 16.sp, lineHeight = 23.sp),
            bodyMedium = androidx.compose.ui.text.TextStyle(fontSize = 14.sp, lineHeight = 20.sp),
            labelLarge = androidx.compose.ui.text.TextStyle(fontSize = 14.sp, lineHeight = 20.sp, fontWeight = FontWeight.SemiBold),
        ), content = content)
}

@Composable fun Eyebrow(text: String, color: Color = Muted) {
    Text(text.uppercase(Locale.forLanguageTag("pl")), color = color, fontSize = 11.sp, letterSpacing = 1.6.sp, fontWeight = FontWeight.Bold)
}
@Composable fun PageHeader(title: String, subtitle: String? = null, onBack: (() -> Unit)? = null, action: (@Composable () -> Unit)? = null) {
    Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
        if (onBack != null) IconButton(onClick = onBack, modifier = Modifier.padding(end = 4.dp)) { Icon(Icons.AutoMirrored.Rounded.ArrowBack, "Wstecz") }
        Column(Modifier.weight(1f)) {
            Text(title, style = MaterialTheme.typography.headlineMedium)
            if (subtitle != null) Text(subtitle, color = Muted, style = MaterialTheme.typography.bodyMedium)
        }
        action?.invoke()
    }
}
@Composable fun Panel(modifier: Modifier = Modifier, color: Color = CardColor, content: @Composable ColumnScope.() -> Unit) {
    Surface(modifier, color = color, contentColor = White, shape = RoundedCornerShape(24.dp), border = BorderStroke(1.dp, if (color == CardColor) Edge else color)) {
        Column(Modifier.padding(20.dp), verticalArrangement = Arrangement.spacedBy(12.dp), content = content)
    }
}
@Composable fun PrimaryButton(text: String, modifier: Modifier = Modifier, enabled: Boolean = true, icon: ImageVector = Icons.AutoMirrored.Rounded.ArrowForward, onClick: () -> Unit) {
    Button(onClick, modifier.fillMaxWidth().heightIn(min = 56.dp), enabled = enabled, shape = RoundedCornerShape(18.dp), contentPadding = PaddingValues(18.dp)) {
        Text(text, Modifier.weight(1f), style = MaterialTheme.typography.titleMedium)
        Icon(icon, contentDescription = null, Modifier.size(21.dp))
    }
}
@Composable fun Tag(text: String, color: Color = Lime) {
    Surface(color = color.copy(alpha = .10f), shape = RoundedCornerShape(8.dp)) {
        Text(text, Modifier.padding(horizontal = 10.dp, vertical = 6.dp), color = color, fontSize = 12.sp, fontWeight = FontWeight.Medium)
    }
}
@Composable fun SettingRow(title: String, subtitle: String, value: Boolean, onChange: (Boolean) -> Unit) {
    Row(Modifier.fillMaxWidth().clickable { onChange(!value) }.padding(vertical = 7.dp), verticalAlignment = Alignment.CenterVertically) {
        Column(Modifier.weight(1f).padding(end = 12.dp)) { Text(title, style = MaterialTheme.typography.titleMedium); Text(subtitle, color = Muted, style = MaterialTheme.typography.bodyMedium) }
        Switch(value, onCheckedChange = onChange)
    }
}
fun exerciseSummary(e: Exercise): String = when (e.mode) {
    ExerciseMode.REPS -> "${e.sets} × ${if (e.repMin == e.target(0)) e.target(0).toString() else "${e.repMin}–${e.target(0)}"} powt."
    ExerciseMode.TIME -> "${e.sets} × ${e.seconds} s"
    ExerciseMode.NOTE -> "Do odhaczenia"
} + if (e.unilateral) " / strona" else ""
fun sideLabel(side: Side): String = when (side) { Side.LEFT -> "Lewa"; Side.RIGHT -> "Prawa"; Side.BOTH -> "" }
fun resultText(r: SetResult?, e: Exercise): String = when (r?.status) {
    null, ResultStatus.MISSING -> "Brak wyniku"
    ResultStatus.SKIPPED -> "Pominięto" + (r.reason?.let { " · $it" } ?: "")
    ResultStatus.RECORDED -> when (e.mode) {
        ExerciseMode.REPS -> "${r.reps ?: "—"} powt."
        ExerciseMode.TIME -> "${r.seconds ?: "—"} s"
        ExerciseMode.NOTE -> "Wykonano"
    } + if (e.weighted) " · ${kilograms(r.weightGrams)} kg" else ""
}
fun dateText(ms: Long, pattern: String = "d MMMM · HH:mm"): String = SimpleDateFormat(pattern, Locale.forLanguageTag("pl-PL")).format(Date(ms))
