"""Original music + SFX from the timing map, mixed under the voiceover, normalised to -14 LUFS.

usage: python3 audio.py WORKDIR sfx.json
sfx.json: {"chimes": [[event_or_seconds, "cyan|amber|coral"], ...],
           "whoosh": [seconds_or_event...], "swell": [[start, end], ...], "build": [seconds...]}
Writes WORKDIR/stems/{voice,music,sfx}.wav and WORKDIR/mix.wav (+ loudness report).
"""
import json, sys, os, subprocess
import numpy as np
import soundfile as sf

SR = 48000
wd = sys.argv[1]
tl = json.load(open(f"{wd}/timeline.json"))
spec = json.load(open(sys.argv[2]))
T = tl["duration"]
N = int(T * SR) + 1
rng = np.random.default_rng(5)
ev = lambda x: tl["events"][x] if isinstance(x, str) else float(x)
os.makedirs(f"{wd}/stems", exist_ok=True)

# ---- voice ----
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", f"{wd}/voice.mp3", "-ar", str(SR), "-ac", "1", f"{wd}/stems/voice_raw.wav"], check=True)
voice, _ = sf.read(f"{wd}/stems/voice_raw.wav")
voice = np.pad(voice, (0, max(0, N - len(voice))))[:N]

def note(f, dur, kind="piano"):
    n = int(dur * SR); t = np.arange(n) / SR
    if kind == "piano":
        s = sum((1 / h ** 1.9) * np.sin(2 * np.pi * h * f * (1 + 0.0004 * h * h) * t) * np.exp(-t * (1.6 + 0.9 * h)) for h in range(1, 7))
        s *= np.minimum(1, t / 0.008)
        s += 0.02 * rng.standard_normal(n) * np.exp(-t * 60)        # felt thump
    elif kind == "bass":
        s = (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(4 * np.pi * f * t)) * np.exp(-t * 0.9) * np.minimum(1, t / 0.02)
    return s

def add(buf, x, t0, g=1.0):
    i = int(t0 * SR)
    if i >= len(buf): return
    x = x[: len(buf) - i]; buf[i:i + len(x)] += g * x

mid = lambda m: 440 * 2 ** ((m - 69) / 12)
PROG = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]   # Am F C G
music = np.zeros(N)
BLOCK = 4.0
nblocks = int(np.ceil(T / BLOCK)) + 1
pad = np.zeros(N)
tt = np.arange(N) / SR
for b in range(nblocks):
    t0 = T - (b + 1) * BLOCK               # blocks aligned to the end: last block is Am
    ch = PROG[(-b) % 4]
    if t0 + BLOCK < 0: continue
    # bass
    add(music, note(mid(ch[0] - 24), 4.2, "bass"), max(0, t0), 0.5)
    # arpeggio (felt piano), 8ths
    pat = [0, 1, 2, 1, 0, 2, 1, 2]
    for k, ix in enumerate(pat):
        tk = t0 + k * 0.5
        if tk < 0: continue
        m = ch[ix] + (12 if k in (2, 6) else 0)
        add(music, note(mid(m), 2.4), tk, 0.22 if k % 2 == 0 else 0.15)
    # warm pad
    s0, s1 = max(0, int(t0 * SR)), min(N, int((t0 + BLOCK + 0.6) * SR))
    if s1 > s0:
        tl_ = tt[s0:s1] - t0
        env = np.minimum(1, np.maximum(0, tl_) / 1.0) * np.minimum(1, np.maximum(0, (BLOCK + 0.6 - tl_)) / 1.0)
        p = sum(np.sin(2 * np.pi * mid(m - 12) * (1 + d) * tt[s0:s1]) for m in ch for d in (-0.003, 0.003))
        pad[s0:s1] += 0.05 * env * p
music += pad
# slow pulse (soft low thump each beat)
for k in range(int(T)):
    t = np.arange(int(0.4 * SR)) / SR
    add(music, np.sin(2 * np.pi * 52 * t) * np.exp(-t * 14), k, 0.12)
# builds: sparkle at reveals
for x in spec.get("build", []):
    t0 = ev(x)
    blk = int((T - t0) // BLOCK); ch = PROG[(-blk) % 4]
    for k, m in enumerate(ch):
        add(music, note(mid(m + 24), 2.0), t0 + k * 0.12, 0.1)
# fade in / resolve
env = np.minimum(1, tt / 1.0) * np.minimum(1, (T - tt) / 1.6).clip(0, 1)
music *= env

# ducking from word timings
speak = np.zeros(N)
for w in tl["words"]:
    speak[int(max(0, w["start"] - 0.08) * SR): int((w["end"] + 0.12) * SR)] = 1
k = int(0.15 * SR); speak = np.convolve(speak, np.ones(k) / k, mode="same")
music *= 1 - 0.45 * speak

# ---- sfx ----
sfx = np.zeros(N)
def chime(t0, col):
    base = {"cyan": 1318.5, "amber": 1046.5, "coral": 659.3}[col]
    t = np.arange(int(1.6 * SR)) / SR
    s = sum(a * np.sin(2 * np.pi * base * r * t) * np.exp(-t * d) for r, a, d in ((1, 1, 3.5), (2.76, 0.35, 6), (5.4, 0.12, 9)))
    add(sfx, s * np.minimum(1, t / 0.003), t0, 0.5)
def whoosh(t0, dur=0.8):
    n = int(dur * SR); x = rng.standard_normal(n); t = np.arange(n) / SR
    y = np.zeros(n); a = 0.0
    alpha = 0.02 + 0.25 * np.sin(np.pi * t / dur) ** 2
    for i in range(n): a += alpha[i] * (x[i] - a); y[i] = a
    add(sfx, y * np.sin(np.pi * t / dur) ** 2, t0 - dur / 2, 1.6)
def swell(t0, t1):
    n = int((t1 - t0 + 0.8) * SR); t = np.arange(n) / SR
    e = np.clip(t / (t1 - t0), 0, 1) ** 2 * np.clip((t1 - t0 + 0.8 - t) / 0.8, 0, 1)
    br = np.cumsum(rng.standard_normal(n)); br -= np.convolve(br, np.ones(4800) / 4800, mode="same")
    s = (np.sin(2 * np.pi * 55 * t) + 0.5 * np.sin(2 * np.pi * 82.4 * t)) * 0.6 + 0.004 * br
    add(sfx, s * e, t0, 0.35)
for x, col in spec.get("chimes", []): chime(ev(x) - 0.02, col)
for x in spec.get("whoosh", []): whoosh(ev(x))
for a, b in spec.get("swell", []): swell(ev(a), ev(b))
room = np.cumsum(rng.standard_normal(N)); room -= np.convolve(room, np.ones(2400) / 2400, mode="same")
sfx += room / (np.abs(room).max() + 1e-9) * 0.006

# ---- levels ----
rms = lambda x: np.sqrt(np.mean(x ** 2) + 1e-12)
v_rms = rms(voice[speak > 0.5])
music *= (v_rms * 10 ** (-19 / 20)) / rms(music[speak < 0.5] if (speak < 0.5).any() else music)
if np.abs(sfx).max() > 0: sfx *= (np.abs(voice).max() * 10 ** (-9 / 20)) / np.abs(sfx).max()
mix = voice + music + sfx

import pyloudnorm as pyln
meter = pyln.Meter(SR)
g = 10 ** ((-14 - meter.integrated_loudness(mix)) / 20)
for name, x in (("voice", voice), ("music", music), ("sfx", sfx)):
    sf.write(f"{wd}/stems/{name}.wav", (x * g).astype(np.float32), SR, subtype="FLOAT")
sf.write(f"{wd}/mix_pre.wav", (mix * g).astype(np.float32), SR, subtype="FLOAT")
# true-peak safe final via ffmpeg limiter
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", f"{wd}/mix_pre.wav", "-af",
                "alimiter=limit=0.75:level=false:attack=2:release=60,aresample=48000", "-c:a", "pcm_s24le", f"{wd}/mix.wav"], check=True)
r = subprocess.run(["ffmpeg", "-hide_banner", "-i", f"{wd}/mix.wav", "-af", "ebur128=peak=true", "-f", "null", "-"],
                   capture_output=True, text=True).stderr
summ = r[r.rfind("Summary:"):]
I = [l for l in summ.splitlines() if l.strip().startswith("I:")][0].split()[1]
P = [l for l in summ.splitlines() if l.strip().startswith("Peak:")][0].split()[1]
print(f"integrated {I} LUFS, true peak {P} dBTP; music sits ~19 dB under speech")
