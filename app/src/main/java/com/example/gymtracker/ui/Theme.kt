package com.example.gymtracker.ui

import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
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

// Catppuccin Mocha, matching ~/.config/polybar/config.ini and i3 themes.conf.
val Ink = Color(0xFF1E1E2E)
val Mantle = Color(0xFF181825)
val Crust = Color(0xFF11111B)
val CardColor = Color(0xFF313244)
val Edge = Color(0xFF45475A)
val Accent = Color(0xFFCBA6F7)
val Muted = Color(0xFFA6ADC8)
val Info = Color(0xFF89B4FA)
val Warning = Color(0xFFFAB387)
val TextColor = Color(0xFFCDD6F4)
val Success = Color(0xFFA6E3A1)
val Dim = Color(0xFF9399B2)
private val Teal = Color(0xFF94E2D5)
private val Alert = Color(0xFFF38BA8)

private val MochaColors = darkColorScheme(
    primary = Accent,
    onPrimary = Crust,
    primaryContainer = CardColor,
    onPrimaryContainer = Accent,
    inversePrimary = Ink,
    secondary = Info,
    onSecondary = Crust,
    secondaryContainer = CardColor,
    onSecondaryContainer = Info,
    tertiary = Teal,
    onTertiary = Crust,
    tertiaryContainer = CardColor,
    onTertiaryContainer = Teal,
    background = Ink,
    onBackground = TextColor,
    surface = Ink,
    onSurface = TextColor,
    surfaceVariant = CardColor,
    onSurfaceVariant = Muted,
    surfaceTint = Accent,
    inverseSurface = TextColor,
    inverseOnSurface = Ink,
    error = Alert,
    onError = Crust,
    errorContainer = CardColor,
    onErrorContainer = Alert,
    outline = Color(0xFF6C7086),
    outlineVariant = Edge,
    scrim = Crust,
    surfaceBright = CardColor,
    surfaceDim = Mantle,
    surfaceContainerLowest = Crust,
    surfaceContainerLow = Mantle,
    surfaceContainer = Ink,
    surfaceContainerHigh = CardColor,
    surfaceContainerHighest = Edge,
)

@Composable fun GymTheme(content: @Composable () -> Unit) {
    MaterialTheme(colorScheme = MochaColors,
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
    Row(Modifier.fillMaxWidth().background(Mantle).heightIn(min = 54.dp).padding(horizontal = 16.dp), verticalAlignment = Alignment.CenterVertically) {
        if (onBack != null) IconButton(onClick = onBack, modifier = Modifier.padding(end = 4.dp)) { Icon(Icons.AutoMirrored.Rounded.ArrowBack, "Wstecz") }
        Column(Modifier.weight(1f)) {
            Text(title, fontSize = 24.sp, lineHeight = 29.sp, fontWeight = FontWeight.Bold)
            if (subtitle != null) Text(subtitle, color = Muted, style = MaterialTheme.typography.bodyMedium)
        }
        action?.invoke()
    }
}
@Composable fun Panel(modifier: Modifier = Modifier, color: Color = Ink, content: @Composable ColumnScope.() -> Unit) {
    Column(modifier.background(color)) {
        Column(Modifier.padding(horizontal = 16.dp, vertical = 12.dp), verticalArrangement = Arrangement.spacedBy(8.dp), content = content)
        HorizontalDivider(color = CardColor)
    }
}

@Composable internal fun Figures(value: String, modifier: Modifier = Modifier, size: Int = 14,
    color: Color = TextColor, bold: Boolean = false, align: TextAlign = TextAlign.Start) {
    Text(value, modifier, color = color, fontFamily = FontFamily.Monospace, fontSize = size.sp,
        lineHeight = (size + 4).sp, fontWeight = if (bold) FontWeight.Bold else FontWeight.Normal,
        maxLines = 1, overflow = TextOverflow.Ellipsis, textAlign = align)
}

@Composable internal fun ColumnLabel(label: String, modifier: Modifier = Modifier, align: TextAlign = TextAlign.Start) {
    Text(label, modifier, color = Dim, fontSize = 10.5.sp, lineHeight = 13.sp, letterSpacing = 1.sp,
        fontWeight = FontWeight.Bold, maxLines = 1, textAlign = align)
}

internal fun setCountText(count: Int): String = when {
    count == 1 -> "1 seria"
    count % 10 in 2..4 && count % 100 !in 12..14 -> "$count serie"
    else -> "$count serii"
}

internal fun shortClock(seconds: Long): String = "%d:%02d".format(Locale.ROOT, seconds / 60, seconds % 60)

internal fun setLabel(step: Step): String = (step.set + 1).toString() + when (step.side) {
    Side.LEFT -> " L"
    Side.RIGHT -> " P"
    Side.BOTH -> ""
}

internal fun amountText(e: Exercise, result: SetResult?): String = when (result?.status) {
    ResultStatus.RECORDED -> when (e.mode) {
        ExerciseMode.REPS -> result.reps?.toString() ?: "—"
        ExerciseMode.TIME -> result.seconds?.let { shortClock(it.toLong()) } ?: "—"
        ExerciseMode.NOTE -> "✓"
    }
    ResultStatus.SKIPPED -> "Pomiń."
    else -> "—"
}

internal fun repetitionGoals(e: Exercise, separator: String): String {
    val goals = List(e.sets) { e.target(it) }
    return if (goals.all { it == e.target(0) }) e.target(0).toString() else goals.joinToString(separator)
}

internal fun scheme(e: Exercise): String = when (e.mode) {
    ExerciseMode.REPS -> "${e.sets}×${repetitionGoals(e, "/")}"
    ExerciseMode.TIME -> (if (e.sets > 1) "${e.sets}×" else "") + shortClock(e.seconds.toLong())
    ExerciseMode.NOTE -> "✓"
}

@Composable fun PrimaryButton(text: String, modifier: Modifier = Modifier, enabled: Boolean = true, icon: ImageVector = Icons.AutoMirrored.Rounded.ArrowForward, onClick: () -> Unit) {
    Button(onClick, modifier.fillMaxWidth().heightIn(min = 56.dp), enabled = enabled, shape = RoundedCornerShape(18.dp), contentPadding = PaddingValues(18.dp)) {
        Text(text, Modifier.weight(1f), style = MaterialTheme.typography.titleMedium)
        Icon(icon, contentDescription = null, Modifier.size(21.dp))
    }
}
@Composable fun Tag(text: String, color: Color = Accent) {
    Surface(color = color.copy(alpha = .10f), shape = RoundedCornerShape(8.dp)) {
        Text(text, Modifier.padding(horizontal = 10.dp, vertical = 6.dp), color = color, fontSize = 12.sp, fontWeight = FontWeight.Medium)
    }
}
@Composable fun SettingRow(title: String, subtitle: String? = null, value: Boolean, onChange: (Boolean) -> Unit) {
    Row(Modifier.fillMaxWidth().clickable { onChange(!value) }.padding(vertical = 7.dp), verticalAlignment = Alignment.CenterVertically) {
        Column(Modifier.weight(1f).padding(end = 12.dp)) { Text(title, style = MaterialTheme.typography.titleMedium); if (subtitle != null) Text(subtitle, color = Muted, style = MaterialTheme.typography.bodyMedium) }
        Switch(value, onCheckedChange = onChange)
    }
}
fun exerciseSummary(e: Exercise): String = when (e.mode) {
    ExerciseMode.REPS -> "${e.sets} × ${repetitionGoals(e, "/")} powt."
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
    } + if (e.weighted) r.weightGrams?.let { " · ${kilograms(it)} kg" } ?: " · ciężar nieznany" else ""
}
fun dateText(ms: Long, pattern: String = "d MMMM · HH:mm"): String = SimpleDateFormat(pattern, Locale.forLanguageTag("pl-PL")).format(Date(ms))
