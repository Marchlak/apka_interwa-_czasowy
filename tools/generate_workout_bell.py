"""Generate the original, bundled ding-dong cue; uses only Python's standard library."""
import math
from pathlib import Path
import struct
import wave

SAMPLE_RATE = 44100
DURATION = 1.2
# Slightly inharmonic overtones make each strike sound like a small metal bell.
PARTIALS = ((1.0, 1.0, 0.30), (2.01, 0.35, 0.18), (2.74, 0.18, 0.12), (4.07, 0.08, 0.08))
STRIKES = ((0.0, 1046.50, 1.0), (0.28, 783.99, 0.85))


def sample(t):
    value = 0.0
    for start, frequency, amplitude in STRIKES:
        elapsed = t - start
        if elapsed < 0:
            continue
        attack = 1 - math.exp(-elapsed / 0.002)
        value += amplitude * attack * sum(
            strength * math.exp(-elapsed / decay) * math.sin(2 * math.pi * frequency * ratio * elapsed)
            for ratio, strength, decay in PARTIALS
        )
    # Smoothly silence the tail, avoiding a click at the end of the resource.
    fade = min(1.0, max(0.0, (DURATION - t) / 0.08))
    return value * fade


def main():
    samples = [sample(i / SAMPLE_RATE) for i in range(round(DURATION * SAMPLE_RATE))]
    gain = 0.85 * 32767 / max(abs(value) for value in samples)
    output = Path(__file__).resolve().parents[1] / "app/src/main/res/raw/workout_bell.wav"
    output.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(output), "wb") as audio:
        audio.setnchannels(1)
        audio.setsampwidth(2)
        audio.setframerate(SAMPLE_RATE)
        audio.writeframes(b"".join(struct.pack("<h", round(value * gain)) for value in samples))
    print(f"Generated {output.name}: {DURATION}s, mono, {SAMPLE_RATE} Hz")


if __name__ == "__main__":
    main()
