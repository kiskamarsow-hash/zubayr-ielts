# Soundtrack for the Zubayr IELTS launch video: 120 BPM, C major, one beat grid from frame 0.
import numpy as np, wave
SR = 48000; DUR = 20.0; N = int(SR * DUR); BEAT = 0.5; S16 = BEAT / 4
L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(7)
def place(sig, t, gain=1.0, pan=0.0):
    i = int(round(t * SR)); j = min(N, i + len(sig))
    if i >= N or j <= i: return
    s = sig[:j - i] * gain
    L[i:j] += s * np.sqrt(0.5 * (1 - pan)); R[i:j] += s * np.sqrt(0.5 * (1 + pan))
def env(n, a, d):  # attack/decay exponential-ish envelope
    t = np.arange(n) / SR; e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / d); return e
def sine_sweep(f0, f1, d, a=0.006, dec=None, shape='sine'):
    n = int(d * SR); t = np.arange(n) / SR
    f = f0 * (f1 / f0) ** (t / d) if f1 else np.full(n, f0)
    ph = 2 * np.pi * np.cumsum(f) / SR
    w = np.sin(ph) if shape == 'sine' else (2 / np.pi) * np.arcsin(np.sin(ph))
    e = np.minimum(1, t / a) * np.exp(-t / (dec or d / 4)); return w * e
def lowpass(x, fc):
    a = np.exp(-2 * np.pi * fc / SR); y = np.zeros_like(x); acc = 0.0
    for k in range(len(x)): acc = (1 - a) * x[k] + a * acc; y[k] = acc
    return y
NOTE = lambda m: 440 * 2 ** ((m - 69) / 12)
CH = {'C': [48, 52, 55, 60, 64, 67], 'Am': [45, 52, 57, 60, 64, 69], 'F': [41, 53, 57, 60, 65, 69], 'G': [43, 55, 59, 62, 67, 71]}
ROOT = {'C': 36, 'Am': 33, 'F': 29, 'G': 31}
def chord_at(t):  # half-bar chords: C Am F G ... ending on C
    return 'C' if t >= 19.0 else ['C', 'Am', 'F', 'G'][int(t // 1.0) % 4]

# --- pad: soft sustained chord per half bar ---
for k in range(20):
    c = chord_at(k + .01); n = int(1.05 * SR) if k < 19 else int(1.0 * SR); t = np.arange(n) / SR
    s = sum(np.sin(2 * np.pi * NOTE(m) * t + rng.random() * 6) for m in CH[c][1:4]) / 3
    e = np.minimum(1, t / .08) * np.minimum(1, (n / SR - t) / .1)
    place(lowpass(s * e, 1400), k, 0.05)
# --- pluck arpeggio on 16ths ---
for i in range(int(DUR / S16)):
    t = i * S16; c = CH[chord_at(t)]; m = c[[3, 4, 5, 4][i % 4]] + 12
    place(sine_sweep(NOTE(m), None, .22, a=.003, dec=.07, shape='tri'), t, 0.05 if t < 2 else 0.06, pan=(-.35 if i % 2 else .35))
# --- kick drops at the checkmark (2.0s), on every beat ---
kick = sine_sweep(120, 45, .32, a=.002, dec=.12)
for b in range(4, 40):
    place(kick, b * BEAT, 0.42 if b < 38 else 0.36)
# --- offbeat hats from the reveal ---
hat = lowpass(rng.standard_normal(int(.05 * SR)), 9000) * env(int(.05 * SR), .001, .012)
hat = hat - lowpass(hat, 4000)
for b in range(6, 38):
    place(hat, b * BEAT + BEAT / 2, 0.16, pan=.25)
# --- bass: eighth-note roots from the drop ---
for i in range(int(2.0 / (BEAT / 2)), int(19.0 / (BEAT / 2))):
    t = i * BEAT / 2; f = NOTE(ROOT[chord_at(t)] + 12)
    place(lowpass(sine_sweep(f, None, .24, a=.004, dec=.12, shape='tri'), 900), t, 0.22)
# final chord ring
fin = sum(sine_sweep(NOTE(m), None, 1.0, a=.005, dec=.45, shape='tri') for m in CH['C'][1:]) / 5
place(fin, 19.0, 0.22)
place(sine_sweep(NOTE(36), None, 1.0, a=.004, dec=.4), 19.0, 0.3)

# --- effects: the site's own sounds, sitting under the music ---
def site_key():  # dictation keystroke, as in english.js (sine 400->270, 190 body, tiny tick)
    a = sine_sweep(400 + rng.random() * 30, 270, .075, a=.006, dec=.025)
    b = sine_sweep(190, 130, .045, a=.006, dec=.015); c = sine_sweep(800 + rng.random() * 40, None, .012, a=.002, dec=.004)
    out = np.zeros(len(a)); out[:len(b)] += b * .6; out[:len(c)] += c * .06; return out + a
def site_bad(): return sine_sweep(220, 150, .16, a=.006, dec=.05)
KEYS = [.125, .25, .375, .5, 1.0, 1.125, 1.25, 1.375, 1.5, 1.625, 1.75]
for t in KEYS: place(site_key(), t, 0.30, pan=rng.uniform(-.15, .15))
place(site_bad(), .625, 0.34)
def chime(t, g=0.16):  # in-key two-note chime (E5 -> B5), synced to the checkmark draw
    place(sine_sweep(NOTE(76), None, .45, a=.004, dec=.16, shape='tri'), t, g)
    place(sine_sweep(NOTE(83), None, .5, a=.004, dec=.18, shape='tri'), t + .09, g * .9)
chime(2.18)
# listening test: soft ticks per marked answer (16ths of 16ths), a low tone on wrong ones
for k in range(40):
    t = 7.5 + k * .0625
    if k + 1 in (7, 19, 28, 33): place(sine_sweep(NOTE(57), None, .08, a=.003, dec=.03), t, 0.07)
    else: place(sine_sweep(NOTE(84 if k % 2 else 88), None, .05, a=.002, dec=.015), t, 0.035)
chime(10.0, 0.15)                          # Band 8.0
for t in (11.75, 12.5, 13.25): place(sine_sweep(NOTE(79), None, .3, a=.003, dec=.1, shape='tri'), t, 0.09)
chime(13.5, 0.10); chime(14.0, 0.13)       # band 7.0, 7.5
for i in range(6): place(sine_sweep(NOTE([72, 76, 79, 84, 88, 91][i]), None, .2, a=.003, dec=.07, shape='tri'), 15.25 + i * .125, 0.07)
place(site_key(), 18.5, 0.32)              # button press
# soft swells into each cut (filtered noise, half a beat... one beat long)
for cut in (3.0, 7.0, 11.0, 15.0, 17.5):
    n = int(BEAT * SR); t = np.arange(n) / SR
    sw = lowpass(rng.standard_normal(n), 2500) * (t / (n / SR)) ** 2.5
    place(sw, cut - BEAT, 0.05)

# --- mix: gentle glue + limiter, fade the last 0.25s ---
mix = np.stack([L, R]); mix = np.tanh(mix * 1.3) / np.tanh(1.3)
fade = np.ones(N); nf = int(.25 * SR); fade[-nf:] = np.linspace(1, 0, nf); mix *= fade
mix *= 0.89 / np.max(np.abs(mix))
pcm = (mix.T * 32767).astype(np.int16)
with wave.open('music.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print('ok', pcm.shape[0] / SR, 's')
