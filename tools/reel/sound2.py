# Plan dosyasına göre gerilim müziği + efektler (sentez): python3 sound2.py <plan.json> <çıkış.wav>
import json, sys, numpy as np
from scipy.signal import butter, sosfilt, sosfilt_zi
from scipy.io import wavfile
P = json.load(open(sys.argv[1])); SR = 44100; DUR = P['dur']; END = P['end']
rng = np.random.default_rng(P['seed']); N = int(SR * DUR); t = np.arange(N) / SR
L = np.zeros(N); R = np.zeros(N)
lp = lambda x, f: sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x)
hp = lambda x, f: sosfilt(butter(2, f, 'high', fs=SR, output='sos'), x)
bp = lambda x, a, b: sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)
def add(sig, at, g=1.0, pan=0.0):
    i = int(at * SR); n = min(len(sig), N - i)
    if n <= 0 or i < 0: return
    L[i:i+n] += sig[:n] * g * (1 - max(pan, 0)); R[i:i+n] += sig[:n] * g * (1 + min(pan, 0))
def env(n, a, d):
    e = np.ones(n); ka, kd = max(1, int(a*SR)), max(1, int(d*SR)); e[:ka] = np.linspace(0, 1, ka); e[-kd:] *= np.linspace(1, 0, kd); return e
saw = lambda f, n: 2 * ((np.arange(n) * f / SR) % 1) - 1
# tonalite seed'e göre: A, C, D, E, F# minör
ROOT = [55, 65.41, 73.42, 82.41, 46.25][P['seed'] % 5]
n = int(END * SR); tt = np.arange(n) / SR
pad = sum(saw(ROOT * m, n) * g for m, g in [(1, .5), (1.003, .5), (1.498, .35), (2, .25), (2.378, .2), (2.997, .12)])
cut = 250 + 1500 * (tt / max(END, 1)) ** 1.5
padf = np.zeros(n); zi = None; blk = 2048
for s in range(0, n, blk):
    sos = butter(2, cut[s], 'low', fs=SR, output='sos')
    if zi is None: zi = sosfilt_zi(sos) * 0
    padf[s:s+blk], zi = sosfilt(sos, pad[s:s+blk], zi=zi)
padf *= env(n, 1.2, 0.3) * (0.55 + 0.1 * np.sin(2 * np.pi * 0.25 * tt))
add(padf, 0, 0.3, -0.1); add(np.roll(padf, 900), 0, 0.3, 0.1)
# arpej (seed'e göre bazı videolarda)
if P['seed'] % 2 == 0:
    notes = [4, 4.757, 6, 5.993/1.0, 4.757, 3.996]
    step = 60 / P['bpm'] / 2; k = 0; x = 1.0
    while x < END - 0.3:
        f = ROOT * notes[k % len(notes)]; kk = np.arange(int(step * 0.9 * SR)) / SR
        tone = (np.sin(2*np.pi*f*kk) + 0.3*np.sin(4*np.pi*f*kk)) * np.exp(-kk * 7)
        add(tone, x, 0.06 + 0.06 * x / END, 0.3 if k % 2 else -0.3); x += step; k += 1
def kick(f0=60, d=0.35):
    k = np.arange(int(d*SR)) / SR; fr = f0 * (1 + 2.5*np.exp(-k*30)); return np.sin(2*np.pi*np.cumsum(fr)/SR) * np.exp(-k*9)
beat = 60 / P['bpm']; x = P['cuts'][0] if P['cuts'] else 1.5
while x < END - 0.2:
    g = 0.5 + 0.35 * x / END; add(kick(), x, g); add(kick(52, .3), x + 0.22, g * 0.55); x += beat
x = P['cuts'][0] if P['cuts'] else 1.5
while x < END - 0.2:
    m = int(0.03*SR); c = hp(rng.standard_normal(m), 3000) * np.exp(-np.arange(m) / SR * 180)
    add(c, x, 0.09, 0.4 if int(x / beat * 2) % 2 else -0.4); x += beat / 2
def click(f=1800, g=1):
    k = np.arange(int(0.05*SR)) / SR; return np.sin(2*np.pi*f*k) * np.exp(-k*90) * g
def impact(d=2.5, f=45):
    k = np.arange(int(d*SR)) / SR; fr = f * (1 + 3*np.exp(-k*20))
    return np.sin(2*np.pi*np.cumsum(fr)/SR) * np.exp(-k*2.2) + lp(rng.standard_normal(len(k)), 1800) * np.exp(-k*6) * 0.6
for e in P['events']:
    ty, at = e['type'], e['t']
    if ty == 'vibrate':
        for s in (0, 0.45):
            k = np.arange(int(0.36*SR)) / SR; add(lp(np.sign(np.sin(2*np.pi*170*k)), 900) * env(len(k), .01, .05), at + s, 0.22)
    elif ty == 'tap': add(click(), at, 0.22)
    elif ty == 'tick': add(click(2400), at, 0.12)
    elif ty == 'error':
        k = np.arange(int(0.28*SR)) / SR; add(lp(np.sign(np.sin(2*np.pi*120*k)), 600) * env(len(k), .005, .08), at, 0.24)
    elif ty == 'unlock':
        k = np.arange(int(0.9*SR)) / SR; add((np.sin(2*np.pi*880*k) + 0.6*np.sin(2*np.pi*1318.5*k)*(k > .09)) * np.exp(-k*5), at, 0.16)
    elif ty == 'hit': add(impact(2.0), at, 0.75)
for c in P['cuts']:
    d = 0.4; k = np.arange(int(d*SR)) / SR
    add(bp(rng.standard_normal(len(k)), 400, 5000) * (k/d)**2.5 * np.exp(-np.maximum(k-d+.04, 0)*60), c - d + 0.03, 0.2)
d = 1.0; k = np.arange(int(d*SR)) / SR
add(bp(rng.standard_normal(len(k)), 600, 7000) * (k/d)**3, END - d, 0.3)
add(impact(3.5, 38), END, 1.0)
k = np.arange(int(3.5*SR)) / SR
add(lp(sum(np.sin(2*np.pi*ROOT*m*k) * g for m, g in [(2, .4), (3, .3), (4, .25), (4.757, .18)]) * np.exp(-k*.9), 2000), END, 0.28)
mix = np.stack([L, R], 1); mix *= np.minimum(1, (DUR - t) / 0.4)[:, None]
mix = np.tanh(mix * 1.2) / np.tanh(1.2); mix /= np.abs(mix).max() / 0.95
wavfile.write(sys.argv[2], SR, (mix * 32767).astype(np.int16))
