// Tüm sesler WebAudio ile anlık üretiliyor (dosya yok).
import { settings, onSettings } from './settings.js';
let ctx = null;
let master = null, sfxBus = null, ambBus = null;
let rainNode = null;
let muted = false;

export function initAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  master = ctx.createGain();
  master.connect(ctx.destination);
  sfxBus = ctx.createGain(); sfxBus.connect(master);
  ambBus = ctx.createGain(); ambBus.connect(master);
  applyVolumes();
}

// ses düzeyleri ayarlardan (0–1). Kulak logaritmik duyduğu için kare alınıyor.
export function applyVolumes() {
  if (!ctx) return;
  const c = (v) => Math.max(0, Math.min(1, v)) ** 2 * 1.25;
  const t = ctx.currentTime;
  master.gain.setTargetAtTime(muted ? 0 : c(settings.master), t, 0.03);
  sfxBus.gain.setTargetAtTime(c(settings.sfx), t, 0.03);
  ambBus.gain.setTargetAtTime(c(settings.ambient), t, 0.03);
}
onSettings((k) => { if (k === 'master' || k === 'sfx' || k === 'ambient') applyVolumes(); });

export function setMuted(m) { muted = m; applyVolumes(); }
export function isMuted() { return muted; }

function noiseBuffer(sec = 2) {
  const b = ctx.createBuffer(1, ctx.sampleRate * sec, ctx.sampleRate);
  const d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return b;
}

function env(g, t, a, peak, r) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t + a + r);
}

function tone(freq, dur = 0.12, type = 'sine', vol = 0.2, when = 0, bus = sfxBus) {
  if (!ctx) return;
  const t = ctx.currentTime + when;
  const o = ctx.createOscillator(); const g = ctx.createGain();
  o.type = type; o.frequency.value = freq;
  env(g, t, 0.005, vol, dur);
  o.connect(g).connect(bus); o.start(t); o.stop(t + dur + 0.05);
}

function noiseHit(dur, freq, q = 1, vol = 0.3, when = 0, type = 'bandpass', bus = sfxBus) {
  if (!ctx) return;
  const t = ctx.currentTime + when;
  const s = ctx.createBufferSource(); s.buffer = noiseBuffer(Math.max(dur + 0.1, 0.2));
  const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
  const g = ctx.createGain(); env(g, t, 0.004, vol, dur);
  s.connect(f).connect(g).connect(bus); s.start(t); s.stop(t + dur + 0.1);
}

export const sfx = {
  tap() { tone(1800, 0.03, 'sine', 0.05); },
  key() { noiseHit(0.03, 3000, 2, 0.12); },
  type() { noiseHit(0.025, 2200 + Math.random() * 800, 3, 0.09); },
  error() { tone(180, 0.12, 'square', 0.08); tone(140, 0.16, 'square', 0.08, 0.12); },
  unlock() { tone(660, 0.08, 'sine', 0.12); tone(990, 0.14, 'sine', 0.12, 0.07); },
  open() { noiseHit(0.12, 1200, 0.6, 0.05, 0, 'highpass'); },
  close() { noiseHit(0.1, 700, 0.6, 0.04, 0, 'lowpass'); },
  notif() { tone(1318, 0.1, 'sine', 0.1); tone(1760, 0.18, 'sine', 0.1, 0.09); },
  evidence() {
    noiseHit(0.08, 200, 1, 0.5, 0, 'lowpass');
    tone(110, 0.2, 'triangle', 0.25);
    tone(880, 0.1, 'sine', 0.06, 0.08); tone(1320, 0.2, 'sine', 0.06, 0.14);
  },
  shutter() { noiseHit(0.04, 4000, 1, 0.3); noiseHit(0.06, 2500, 1, 0.25, 0.07); },
  thud() { tone(60, 0.5, 'sine', 0.6); noiseHit(0.3, 150, 1, 0.5, 0, 'lowpass'); },
  heartbeat() { tone(55, 0.18, 'sine', 0.5); tone(50, 0.2, 'sine', 0.4, 0.22); },
  siren() {
    if (!ctx) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator(); const g = ctx.createGain();
    o.type = 'triangle';
    for (let i = 0; i < 6; i++) { o.frequency.setValueAtTime(700, t + i * 0.5); o.frequency.linearRampToValueAtTime(950, t + i * 0.5 + 0.25); }
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.025, t + 0.6); g.gain.linearRampToValueAtTime(0.0001, t + 3);
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1200;
    o.connect(f).connect(g).connect(ambBus); o.start(t); o.stop(t + 3.1);
  },
  buzz() { for (let i = 0; i < 3; i++) { tone(170, 0.16, 'square', 0.05, i * 0.22); tone(85, 0.16, 'sawtooth', 0.04, i * 0.22); } },
  thunder() { noiseHit(2.4, 90, 0.6, 0.55, 0.15, 'lowpass', ambBus); noiseHit(1.2, 220, 0.8, 0.25, 0.05, 'lowpass', ambBus); },
  whoosh() { noiseHit(0.9, 900, 0.4, 0.12, 0, 'bandpass'); },
  radio() { noiseHit(0.18, 2200, 0.7, 0.18); noiseHit(0.08, 1500, 1, 0.12, 0.2); tone(1200, 0.05, 'square', 0.04, 0.02); },
  click() { noiseHit(0.02, 5000, 1, 0.25); },
  ring() { for (let i = 0; i < 2; i++) { tone(440, 0.4, 'sine', 0.08, i * 0.6); tone(480, 0.4, 'sine', 0.08, i * 0.6); } },
  unreachable() { tone(950, 0.3, 'sine', 0.1); tone(1400, 0.3, 'sine', 0.1, 0.33); tone(1800, 0.35, 'sine', 0.1, 0.66); },
};

export function vibrate(ms = 20) {
  if (!settings.vibration) return;
  try {
    const H = window.Capacitor?.Plugins?.Haptics;
    if (H) { H.impact({ style: ms > 40 ? 'HEAVY' : 'LIGHT' }); return; }
  } catch (e) { /* tarayıcıda yoksay */ }
  if (navigator.vibrate) navigator.vibrate(ms);
}

export function startRain() {
  if (!ctx || rainNode) return;
  const s = ctx.createBufferSource(); s.buffer = noiseBuffer(4); s.loop = true;
  const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900;
  const f2 = ctx.createBiquadFilter(); f2.type = 'highpass'; f2.frequency.value = 200;
  const g = ctx.createGain(); g.gain.value = 0.0001;
  g.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 2);
  s.connect(f).connect(f2).connect(g).connect(ambBus); s.start();
  rainNode = { s, g };
}

export function setRain(level) {
  if (!rainNode) return;
  rainNode.g.gain.linearRampToValueAtTime(Math.max(0.0001, level), ctx.currentTime + 1.2);
}

export function stopRain() {
  if (!rainNode) return;
  const { s, g } = rainNode; rainNode = null;
  g.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 1.5);
  setTimeout(() => s.stop(), 1600);
}

// ---- Kayıtlı ses dosyaları (ses kaydedici) ----
const tracks = {};
export async function loadTrack(url) {
  initAudio();
  if (!tracks[url]) tracks[url] = fetch(url).then((r) => r.arrayBuffer()).then((ab) => new Promise((ok, no) => ctx.decodeAudioData(ab, ok, no)));
  return tracks[url];
}
export function playTrack(buf, offset = 0, onEnd) {
  initAudio();
  const s = ctx.createBufferSource();
  s.buffer = buf; s.connect(sfxBus);
  const t0 = ctx.currentTime - offset;
  let stopped = false;
  s.onended = () => { if (!stopped && onEnd) onEnd(); };
  s.start(0, Math.max(0, offset));
  return {
    pos: () => Math.min(buf.duration, ctx.currentTime - t0),
    stop: () => { stopped = true; try { s.stop(); } catch (e) { /* zaten durdu */ } s.disconnect(); },
  };
}

// Ses kaydı oynatımı: boğuk "konuşma" (filtrelenmiş gürültü + titreşen tonlar)
export function playVoiceSegment(kind, dur = 1.6) {
  if (!ctx) return;
  const t = ctx.currentTime;
  if (kind === 'sfx') { noiseHit(dur * 0.6, 400, 0.7, 0.12, 0, 'lowpass'); return; }
  const base = kind === 'v3' ? 120 : kind === 'v2' ? 210 : 240;
  const syll = Math.floor(dur * 5);
  for (let i = 0; i < syll; i++) {
    const w = t + i * 0.19 + Math.random() * 0.05;
    const o = ctx.createOscillator(); o.type = 'sawtooth';
    o.frequency.setValueAtTime(base * (0.9 + Math.random() * 0.3), w);
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 500 + Math.random() * 400; f.Q.value = 2;
    const g = ctx.createGain(); env(g, w, 0.02, 0.06, 0.13);
    o.connect(f).connect(g).connect(sfxBus); o.start(w); o.stop(w + 0.2);
  }
  noiseHit(dur, 600, 0.5, 0.03, 0, 'lowpass');
}
