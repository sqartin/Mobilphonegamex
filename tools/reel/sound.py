# Reels için gerilimli müzik ve efektler (tamamen sentez, telif yok).
# python3 tools/reel/sound.py <çıkış.wav>
import numpy as np, sys
from scipy.signal import butter, sosfilt
from scipy.io import wavfile
SR = 44100; DUR = 25.2
N = int(SR * DUR); t = np.arange(N) / SR
L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(7)
def lp(x, f): return sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x)
def hp(x, f): return sosfilt(butter(2, f, 'high', fs=SR, output='sos'), x)
def bp(x, a, b): return sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)
def add(sig, at, g=1.0, pan=0.0):
    i = int(at * SR); n = min(len(sig), N - i)
    if n <= 0: return
    L[i:i+n] += sig[:n] * g * (1 - max(pan, 0)); R[i:i+n] += sig[:n] * g * (1 + min(pan, 0))
def env(n, a, d): e = np.ones(n); ka = int(a*SR); kd = int(d*SR); e[:ka] = np.linspace(0, 1, ka); e[-kd:] *= np.linspace(1, 0, kd); return e
CUTS = [0, 2.7, 7.3, 11.3, 14.6, 18.2, 21.6]
# 1) karanlık pad: A minör, yavaş açılan filtre
def saw(f, n): ph = np.cumsum(np.full(n, f / SR)); return 2 * (ph % 1) - 1
pad_end = 21.6; n = int(pad_end * SR)
pad = np.zeros(n)
for f, g in [(55, .5), (55*1.003, .5), (82.41, .35), (110, .25), (130.81, .2), (164.81, .12)]:
    pad += saw(f, n) * g
tt = np.arange(n) / SR
cut = 250 + 1400 * (tt / pad_end) ** 1.6
# zaman değişken filtre: bloklar halinde
out = np.zeros(n); blk = 2048
for s in range(0, n, blk):
    out[s:s+blk] = pad[s:s+blk]
padf = np.zeros(n); zi = None
from scipy.signal import sosfilt_zi
for s in range(0, n, blk):
    sos = butter(2, cut[s], 'low', fs=SR, output='sos')
    if zi is None: zi = sosfilt_zi(sos) * 0
    padf[s:s+blk], zi = sosfilt(sos, out[s:s+blk], zi=zi)
padf *= env(n, 1.5, 0.4) * (0.55 + 0.1 * np.sin(2 * np.pi * 0.25 * tt))
add(padf, 0, 0.32, -0.1); add(np.roll(padf, 900), 0, 0.32, 0.1)
# 2) kalp atışı (80 bpm), 2.7'den sonra
def kick(f0=60, d=0.35):
    k = np.arange(int(d*SR)) / SR; fr = f0 * (1 + 2.5*np.exp(-k*30)); ph = 2*np.pi*np.cumsum(fr)/SR
    return np.sin(ph) * np.exp(-k * 9)
bt = 2.7; beat = 60 / 80
while bt < 21.4:
    g = 0.55 + 0.35 * (bt / 21.6)
    add(kick(), bt, g); add(kick(52, .3), bt + 0.22, g * 0.6); bt += beat
# 3) saat tıkırtısı
tk = 2.7
while tk < 21.4:
    c = hp(rng.standard_normal(int(0.03*SR)), 3000) * np.exp(-np.arange(int(0.03*SR)) / SR * 180)
    add(c, tk, 0.10, 0.4 if int(tk/beat*2) % 2 else -0.4); tk += beat / 2
# 4) titreşim (0-0.9 sn)
for s in (0.05, 0.5):
    k = np.arange(int(0.36*SR)) / SR
    bz = np.sign(np.sin(2*np.pi*170*k)) * env(len(k), .01, .05)
    add(lp(bz, 900), s, 0.22)
# 5) tuş sesleri ve hata/kilit açma
def click(f=1800):
    k = np.arange(int(0.05*SR)) / SR; return np.sin(2*np.pi*f*k) * np.exp(-k*90)
for s in (2.7, 2.83): add(click(1500), s, 0.18)
k = np.arange(int(0.28*SR)) / SR
add(lp(np.sign(np.sin(2*np.pi*120*k)), 600) * env(len(k), .005, .08), 2.98, 0.22)   # hata
for s in (4.07, 4.4, 4.73, 5.06): add(click(), s, 0.22)
k = np.arange(int(0.9*SR)) / SR
ch = (np.sin(2*np.pi*880*k) + 0.6*np.sin(2*np.pi*1318.5*k)*(k > 0.09)) * np.exp(-k*5)
add(ch, 5.4, 0.16)                                                                    # kilit açıldı
# 6) geçiş swoosh'ları
for c in CUTS[1:6]:
    d = 0.45; k = np.arange(int(d*SR)) / SR; nz = rng.standard_normal(len(k))
    sw = bp(nz, 400, 5000) * (k / d) ** 2.5 * np.exp(-np.maximum(k - d + 0.04, 0) * 60)
    add(sw, c - d + 0.03, 0.22)
# 7) "Katili sen bul" vuruşu ve kapanış darbesi
def impact(d=2.5, f=45):
    k = np.arange(int(d*SR)) / SR; fr = f * (1 + 3*np.exp(-k*20))
    b = np.sin(2*np.pi*np.cumsum(fr)/SR) * np.exp(-k*2.2)
    nz = lp(rng.standard_normal(len(k)), 1800) * np.exp(-k*6) * 0.6
    return b + nz
add(impact(2.0), 18.2, 0.8)
d = 1.0; k = np.arange(int(d*SR)) / SR
riser = bp(rng.standard_normal(len(k)), 600, 7000) * (k/d)**3
add(riser, 21.6 - d, 0.3)
add(impact(3.5, 38), 21.6, 1.0)
# kapanışta tek akor
k = np.arange(int(3.5*SR)) / SR
endpad = sum(np.sin(2*np.pi*f*k) * g for f, g in [(110, .4), (164.81, .3), (220, .25), (261.63, .18)]) * np.exp(-k*0.9)
add(lp(endpad, 2000), 21.6, 0.28)
mix = np.stack([L, R], 1)
mix *= np.minimum(1, (DUR - t) / 0.4)[:, None]
mix = np.tanh(mix * 1.2) / np.tanh(1.2)
mix /= np.abs(mix).max() / 0.95
wavfile.write(sys.argv[1], SR, (mix * 32767).astype(np.int16))
print('ok')
