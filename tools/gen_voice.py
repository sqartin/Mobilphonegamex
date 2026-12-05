"""Ses kaydedicideki 23:41 kaydını üretir (seslendirme + efektler).

Kullanım: python3 tools/gen_voice.py <piper ses modelleri klasörü>
Gerekli: piper-tts, numpy, scipy, ffmpeg.
Çıktı: www/audio/kayit_tr.mp3, www/audio/kayit_en.mp3 ve www/js/voice_times.js
"""
import json, subprocess, sys, os, glob
import numpy as np
from scipy import signal
from piper import PiperVoice, SynthesisConfig

SR = 22050
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODELS = sys.argv[1] if len(sys.argv) > 1 else '.'
rng = np.random.default_rng(7)

# (tür, ses, metin, hız, ifade, sonrasında boşluk)
# ses: v1 = kadın (failin sesi), v2 = Deniz, v3 = alt kattaki erkek
SCRIPT = {
    'tr': [
        ('sfx', 'rustle', '[hışırtı, merdiven boşluğu]', 0, 0, 0.3),
        ('v1', None, 'Deniz, bir dakika. Lütfen. Sadece konuşalım.', 1.0, 0.75, 0.7),
        ('v2', None, 'Konuşacak bir şey kalmadı.', 0.95, 0.6, 0.9),
        ('v1', None, 'Kimse bilmeyecek. Jüri, galeri... kimse.', 1.05, 0.8, 0.6),
        ('v2', None, 'Ben biliyorum.', 1.15, 0.5, 1.1),
        ('v1', None, 'Paranın yarısını al. Yetmiş beş bin. Al, unut gitsin.', 0.95, 0.8, 0.7),
        ('v2', None, 'Para istemiyorum. O fotoğraf benim.', 1.0, 0.7, 0.5),
        ('v1', None, 'Sil şu dosyaları. Hepsini sil, Deniz!', 0.85, 0.9, 0.2),
        ('sfx', 'scuffle', '[anlaşılmıyor]', 0, 0, 0.2),
        ('v2', None, 'Bırak kolumu! Canımı acıtıyorsun!', 0.8, 1.0, 0.2),
        ('v1', None, 'Bu ne? Kayıt mı alıyorsun? Ver şunu!', 0.8, 1.0, 0.15),
        ('v2', None, 'Hayır! Bırak!', 0.75, 1.0, 0.0),
        ('sfx', 'drop', '[boğuşma, telefon yere düşüyor]', 0, 0, 0.5),
        ('sfx', 'fall', '[merdivenden düşme sesi]', 0, 0, 0.3),
        ('sfx', 'silence', '[sessizlik]', 0, 0, 0.2),
        ('v1', 'whisper', 'Deniz? ... Deniz?', 1.25, 0.6, 1.6),
        ('v3', 'far', 'Kim var orada? Ne oluyor?', 0.95, 0.8, 0.6),
        ('sfx', 'run', '[aşağı koşan adımlar]', 0, 0, 0.3),
        ('sfx', 'door', '[dış kapı çarpıyor]', 0, 0, 0.5),
        ('sfx', 'tail', '[kayıt devam ediyor, ses yok]', 0, 0, 0),
    ],
    'en': [
        ('sfx', 'rustle', '[rustling, stairwell]', 0, 0, 0.3),
        ('v1', None, 'Deniz, wait. Please. Just talk to me.', 1.0, 0.75, 0.7),
        ('v2', None, "There's nothing left to talk about.", 0.95, 0.6, 0.9),
        ('v1', None, 'No one will ever know. The jury, the gallery... no one.', 1.05, 0.8, 0.6),
        ('v2', None, 'I know.', 1.15, 0.5, 1.1),
        ('v1', None, 'Take half the money. Seventy-five thousand. Take it and forget it.', 0.95, 0.8, 0.7),
        ('v2', None, "I don't want money. That photo is mine.", 1.0, 0.7, 0.5),
        ('v1', None, 'Delete those files. Delete all of them, Deniz!', 0.85, 0.9, 0.2),
        ('sfx', 'scuffle', '[unintelligible]', 0, 0, 0.2),
        ('v2', None, "Let go of my arm! You're hurting me!", 0.8, 1.0, 0.2),
        ('v1', None, 'What is that? Are you recording this? Give it to me!', 0.8, 1.0, 0.15),
        ('v2', None, 'No! Let go!', 0.75, 1.0, 0.0),
        ('sfx', 'drop', '[struggle, the phone hits the floor]', 0, 0, 0.5),
        ('sfx', 'fall', '[sound of a fall down the stairs]', 0, 0, 0.3),
        ('sfx', 'silence', '[silence]', 0, 0, 0.2),
        ('v1', 'whisper', 'Deniz? ... Deniz?', 1.25, 0.6, 1.6),
        ('v3', 'far', "Who's there? What's going on?", 0.95, 0.8, 0.6),
        ('sfx', 'run', '[footsteps running downstairs]', 0, 0, 0.3),
        ('sfx', 'door', '[the front door slams]', 0, 0, 0.5),
        ('sfx', 'tail', '[still recording, no sound]', 0, 0, 0),
    ],
}
PREFIX = {
    'tr': {'v1': 'Kadın: ', 'v2': 'Deniz: ', 'v3': 'Erkek, uzaktan: ', 'whisper': 'Kadın, fısıltıyla: '},
    'en': {'v1': 'Woman: ', 'v2': 'Deniz: ', 'v3': 'Man, distant: ', 'whisper': 'Woman, whispering: '},
}
# Türkçe piper sesleri erkek; kadın sesleri perde (rubberband, formant korunarak)
# + formant kaydırma (asetrate) ile elde ediliyor. (model, perde çarpanı, formant çarpanı)
VOICES = {
    'tr': {'v1': ('tr_TR-fettah-medium', 1.0, 1.2), 'v2': ('tr_TR-dfki-medium', 1.75, 1.17), 'v3': ('tr_TR-fahrettin-medium', 0.97, 1.0)},
    'en': {'v1': ('en_US-hfc_female-medium', 1.0, 1.0), 'v2': ('en_US-amy-medium', 1.0, 1.02), 'v3': ('en_US-ryan-medium', 0.92, 0.97)},
}

_cache = {}
def voice(name):
    if name not in _cache:
        m = glob.glob(f'{MODELS}/vits-piper-{name}/*.onnx')[0]
        _cache[name] = PiperVoice.load(m)
    return _cache[name]

def to_sr(x, sr):
    if sr == SR: return x
    return signal.resample_poly(x, SR, sr)

SRC = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'voice_src')

def load_clip(path):
    # hazır seslendirme (ör. ElevenLabs): mono SR'ye çevir, baştaki/sondaki sessizliği kırp
    p = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-af', 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-'], capture_output=True, check=True)
    x = np.frombuffer(p.stdout, '<i2').astype(np.float64) / 32767
    return x / (np.max(np.abs(x)) + 1e-9)

def clip_for(lang, name):
    f = os.path.join(SRC, lang, name + '.mp3')
    return load_clip(f) if os.path.exists(f) else None

def speak(lang, v, text, speed, expr, clip=None):
    if clip is not None:
        x = clip_for(lang, clip)
        if x is not None: return x
    name, pitch, shift = VOICES[lang][v]
    pv = voice(name)
    cfg = SynthesisConfig(length_scale=1 / speed, noise_scale=0.55 + 0.35 * expr, noise_w_scale=0.7 + 0.4 * expr)
    chunks = list(pv.synthesize(text, syn_config=cfg))
    x = np.concatenate([c.audio_float_array for c in chunks]).astype(np.float64)
    x = to_sr(x, pv.config.sample_rate)
    af = []
    if pitch != 1.0: af.append(f'rubberband=pitch={pitch}:formant=preserved')
    if shift != 1.0: af.append(f'asetrate={int(SR * shift)},aresample={SR},atempo={1 / shift:.4f}')
    if af: x = ffmpeg_filter(x, ','.join(af))
    return x / (np.max(np.abs(x)) + 1e-9)

def ffmpeg_filter(x, af):
    raw = (np.clip(x, -1, 1) * 32767).astype('<i2').tobytes()
    p = subprocess.run(['ffmpeg', '-v', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', af, '-f', 's16le', '-ar', str(SR), '-ac', '1', '-'], input=raw, capture_output=True, check=True)
    return np.frombuffer(p.stdout, '<i2').astype(np.float64) / 32767

def bp(x, lo, hi, order=2):
    sos = signal.butter(order, [lo, hi], 'bandpass', fs=SR, output='sos')
    return signal.sosfilt(sos, x)

def lp(x, f, order=2):
    return signal.sosfilt(signal.butter(order, f, 'lowpass', fs=SR, output='sos'), x)

def hp(x, f, order=2):
    return signal.sosfilt(signal.butter(order, f, 'highpass', fs=SR, output='sos'), x)

def reverb(x, sec=1.1, wet=0.25):
    n = int(SR * sec)
    ir = rng.standard_normal(n) * np.exp(-np.linspace(0, 7, n))
    ir = lp(ir, 3500)
    ir /= np.sqrt(np.sum(ir ** 2))
    y = signal.fftconvolve(x, ir)[: len(x) + n]
    out = np.zeros(len(y)); out[: len(x)] = x
    return out * (1 - wet) + y * wet

def noise(sec):
    return rng.standard_normal(int(SR * sec))

def env(n, a, d):
    e = np.ones(n)
    ai = max(1, int(a * SR)); e[:ai] = np.linspace(0, 1, ai)
    return e * np.exp(-np.arange(n) / (SR * d))

def thud(f=60, dec=0.18, amp=1.0, click=0.5):
    n = int(SR * (dec * 5))
    t = np.arange(n) / SR
    body = np.sin(2 * np.pi * f * t * (1 - 0.25 * t)) * np.exp(-t / dec)
    tr = lp(rng.standard_normal(n), 1800) * np.exp(-t / 0.02) * click
    return (body + tr) * amp

def place(buf, x, at):
    i = int(at * SR)
    if i + len(x) > len(buf): buf = np.concatenate([buf, np.zeros(i + len(x) - len(buf))])
    buf[i: i + len(x)] += x
    return buf

def sfx(kind):
    if kind == 'rustle':
        x = bp(noise(1.6), 800, 5000) * 0.25
        e = np.clip(np.convolve(rng.random(len(x)) > 0.9994, np.hanning(2500), 'same'), 0, 1)
        return x * (0.2 + e)
    if kind == 'scuffle':
        x = np.zeros(int(SR * 1.6))
        for i in range(7):
            x = place(x, bp(noise(0.18), 500, 4000) * env(int(SR * 0.18), 0.01, 0.06) * rng.uniform(0.3, 0.7), rng.uniform(0, 1.3))
        for i in range(3):
            x = place(x, thud(rng.uniform(90, 140), 0.06, 0.5), rng.uniform(0.1, 1.3))
        return x
    if kind == 'drop':
        x = np.zeros(int(SR * 1.2))
        for i in range(5):
            x = place(x, bp(noise(0.15), 400, 3500) * env(int(SR * 0.15), 0.005, 0.05) * 0.6, i * 0.09)
        clack = bp(noise(0.25), 1500, 6000) * env(int(SR * 0.25), 0.001, 0.03) * 1.6
        x = place(x, clack, 0.5)
        x = place(x, thud(180, 0.04, 0.8), 0.5)
        x = place(x, clack * 0.4, 0.68)
        x = place(x, clack * 0.15, 0.78)
        return x
    if kind == 'fall':
        x = np.zeros(int(SR * 2.4))
        t = 0.0
        for i, gap in enumerate([0.0, 0.32, 0.27, 0.36, 0.3, 0.42]):
            t += gap
            x = place(x, thud(rng.uniform(50, 70), 0.2 + 0.05 * i, 1.0 - 0.06 * i, 0.9), t)
        x = place(x, bp(noise(0.5), 300, 2000) * env(int(SR * 0.5), 0.01, 0.12) * 0.25, 0.1)
        return x
    if kind == 'silence':
        return np.zeros(int(SR * 2.6))
    if kind == 'run':
        x = np.zeros(int(SR * 3.4))
        for i in range(11):
            g = 1.0 - i * 0.075
            at = 0.2 + i * 0.27 + rng.uniform(-0.02, 0.02)
            x = place(x, thud(rng.uniform(110, 150), 0.05, 0.6 * g, 0.8), at)
            x = place(x, bp(noise(0.06), 1000, 4000) * env(int(SR * 0.06), 0.002, 0.015) * 0.3 * g, at)
        return x
    if kind == 'door':
        x = thud(55, 0.3, 1.0, 1.0)
        x = np.concatenate([x, np.zeros(int(SR * 1.5))])
        return reverb(x * 0.7, 1.6, 0.55)
    if kind == 'tail':
        return np.zeros(int(SR * 4.0))
    raise ValueError(kind)

def build(lang):
    track = np.zeros(int(SR * 0.6))
    t = 0.6
    times = []
    muffled = False
    for i, (kind, mode, text, speed, expr, gap) in enumerate(SCRIPT[lang]):
        if kind == 'sfx':
            x = sfx(mode)
        else:
            x = speak(lang, kind, text, speed, expr, f'{i:02d}')
            if mode == 'whisper':
                x = hp(x, 400) * 0.35
            elif mode == 'far':
                x = reverb(lp(x, 2200) * 0.32, 1.4, 0.6)
            else:
                x = x * (0.75 if kind == 'v2' else 0.9)
        if muffled and kind != 'sfx':
            x = lp(x, 1800)
        times.append(round(t, 1))
        track = place(track, x, t)
        t += len(x) / SR + gap
        if mode == 'drop':
            muffled = True
    track = np.concatenate([track, np.zeros(int(SR * 0.5))])
    n = len(track)
    # telefon mikrofonu: bant geçiren + merdiven yankısı + zemin gürültüsü + uzaktan yağmur
    track = bp(track, 160, 5200)
    track = reverb(track, 0.9, 0.22)[:n]
    floor = hp(rng.standard_normal(n), 2000) * 0.012 + lp(rng.standard_normal(n), 600) * 0.03
    track = track + floor
    track = np.tanh(track * 1.6) / np.tanh(1.6)
    track /= np.max(np.abs(track)) * 1.05
    out = os.path.join(ROOT, 'www', 'audio', f'kayit_{lang}.mp3')
    os.makedirs(os.path.dirname(out), exist_ok=True)
    raw = (track * 32767).astype('<i2').tobytes()
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '64k', out], input=raw, check=True)
    lines = []
    for (kind, mode, text, *_), tm in zip(SCRIPT[lang], times):
        if kind == 'sfx': lines.append([tm, text, 'sfx'])
        else: lines.append([tm, PREFIX[lang]['whisper' if mode == 'whisper' else kind] + text, kind])
    return {'dur': round(n / SR, 1), 'lines': lines}

CALL = {
    'tr': [('...', 0), ('Alo?', 1.6), ('Alo? Kimsiniz?', 1.4), ('Bu telefon nasıl sizde?', 2.2)],
    'en': [('...', 0), ('Hello?', 1.6), ('Hello? Who is this?', 1.4), ('How do you have this phone?', 2.2)],
}

def build_call(lang):
    # Ece telefonu arıyor: önce sessizlik/nefes, sonra aynı kadın sesi (v1). Telefon hattı filtresi.
    track = np.zeros(int(SR * 1.2))
    breath = bp(noise(0.9), 300, 1800) * np.hanning(int(SR * 0.9)) * 0.05
    track = place(track, breath, 0.2)
    t = 1.4
    for j, (text, gap) in enumerate(CALL[lang][1:], 1):
        t += gap * 0.3
        x = speak(lang, 'v1', text, 0.92, 0.7, f'call_{j}') * 0.8
        track = place(track, x, t)
        t += len(x) / SR + gap
    track = place(track, breath * 1.4, t - 0.6)
    n = len(track) + int(SR * 0.3)
    track = np.concatenate([track, np.zeros(n - len(track))])
    track = bp(track, 300, 3400, 3) + hp(rng.standard_normal(n), 3000) * 0.004
    # kapatma tıkı
    track = place(track, bp(noise(0.05), 800, 3000) * env(int(SR * 0.05), 0.001, 0.01) * 0.5, n / SR - 0.2)
    track /= np.max(np.abs(track)) * 1.1
    out = os.path.join(ROOT, 'www', 'audio', f'ece_call_{lang}.mp3')
    raw = (track * 32767).astype('<i2').tobytes()
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '48k', out], input=raw, check=True)
    return round(n / SR, 1)

if __name__ == '__main__':
    langs = [a.split('=')[1] for a in sys.argv if a.startswith('--lang=')] or ['tr', 'en']
    for lang in langs: print('call', lang, build_call(lang), 's')
    if '--call-only' in sys.argv: sys.exit()
    vt = os.path.join(ROOT, 'www', 'js', 'voice_times.js')
    res = {}
    if os.path.exists(vt):
        txt = open(vt).read()
        res = json.loads(txt[txt.index('=') + 1:].strip().rstrip(';'))
    res.update({lang: build(lang) for lang in langs})
    with open(os.path.join(ROOT, 'www', 'js', 'voice_times.js'), 'w') as f:
        f.write('// tools/gen_voice.py tarafından üretildi. Elle düzenleme.\nexport const VOICE_TRACK = ' + json.dumps(res, ensure_ascii=False, indent=1) + ';\n')
    for k, v in res.items(): print(k, v['dur'], 's')
