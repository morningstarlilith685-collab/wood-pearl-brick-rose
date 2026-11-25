"""Original score for the three diary scenes. Not derived from any recording."""
import math
import struct
import wave
from pathlib import Path

SR = 44100
OUT = Path("/tmp/diary-score")
OUT.mkdir(parents=True, exist_ok=True)

def env(t, dur, attack=0.4, release=0.8):
    if t < attack:
        return t / attack
    if t > dur - release:
        return max(0.0, (dur - t) / release)
    return 1.0

def render(duration, events, drone, path):
    n = int(SR * duration)
    samples = [0.0] * n
    for start, freq, dur, vol in events:
        begin = int(start * SR)
        count = int(dur * SR)
        for i in range(count):
            idx = begin + i
            if idx >= n:
                break
            t = i / SR
            e = env(t, dur)
            # soft tone: fundamental plus a quiet fifth, no bright buzz
            s = math.sin(2 * math.pi * freq * t)
            s += 0.22 * math.sin(2 * math.pi * freq * 1.5 * t)
            samples[idx] += s * vol * e
    for i in range(n):
        t = i / SR
        breath = 0.85 + 0.15 * math.sin(2 * math.pi * 0.25 * t)
        d = 0.0
        for freq, vol in drone:
            d += math.sin(2 * math.pi * freq * t) * vol
        samples[i] = (samples[i] + d) * breath * env(t, duration, 0.6, 1.1)
    peak = max(abs(x) for x in samples) or 1
    with wave.open(str(path), "w") as handle:
        handle.setnchannels(1)
        handle.setsampwidth(2)
        handle.setframerate(SR)
        frames = b"".join(struct.pack("<h", int(max(-1, min(1, x / peak * 0.72)) * 32767)) for x in samples)
        handle.writeframes(frames)
    print(path, duration)

# D minor, uneasy, a little high. The island.
render(
    6.04,
    [
        (0.2, 293.66, 1.3, 0.18),
        (1.4, 349.23, 1.2, 0.16),
        (2.5, 440.00, 1.1, 0.14),
        (3.5, 349.23, 1.1, 0.15),
        (4.5, 329.63, 1.4, 0.16),
    ],
    [(146.83, 0.12), (220.00, 0.05)],
    OUT / "island.wav",
)
# Warmer, F major color. The house.
render(
    6.04,
    [
        (0.3, 349.23, 1.4, 0.16),
        (1.6, 440.00, 1.2, 0.14),
        (2.7, 523.25, 1.1, 0.12),
        (3.7, 440.00, 1.2, 0.14),
        (4.8, 392.00, 1.2, 0.15),
    ],
    [(87.31, 0.14), (174.61, 0.06)],
    OUT / "house.wav",
)
# Low, tidal, a narrow dissonance. The breakwater.
render(
    6.04,
    [
        (0.4, 174.61, 1.6, 0.14),
        (1.8, 207.65, 1.4, 0.12),
        (3.1, 196.00, 1.3, 0.1),
        (4.3, 174.61, 1.6, 0.13),
    ],
    [(73.42, 0.16), (110.00, 0.07), (116.54, 0.03)],
    OUT / "tide.wav",
)
