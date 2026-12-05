// Açılış sinematiği: canvas üzerinde gerçek zamanlı çizilen sahneler.
import { sfx, vibrate, setRain } from './audio.js';
import { t as T } from './settings.js';

const W = 400, H = 860;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (t) => 1 - Math.pow(1 - clamp(t), 3);
const easeIO = (t) => { t = clamp(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const rnd = (s) => { const x = Math.sin(s * 127.1) * 43758.5453; return x - Math.floor(x); };

// ---------- ortak: yağmur ----------
function makeRain(n, near) {
  return Array.from({ length: n }, () => ({
    x: Math.random() * W * 1.4 - 60, y: Math.random() * H,
    l: near ? 22 + Math.random() * 16 : 9 + Math.random() * 8,
    v: near ? 1100 + Math.random() * 300 : 620 + Math.random() * 200,
  }));
}
function rainStep(g, drops, dt, alpha, ground, splashes) {
  const wind = -0.16;
  g.strokeStyle = `rgba(170,195,220,${alpha})`;
  g.lineWidth = 1;
  g.beginPath();
  for (const d of drops) {
    d.y += d.v * dt; d.x += d.v * dt * wind;
    if (d.y > ground) {
      if (splashes && Math.random() < 0.35) splashes.push({ x: d.x, y: ground + Math.random() * (H - ground), t: 0 });
      d.y = -30 - Math.random() * 200; d.x = Math.random() * W * 1.4 - 60;
    }
    g.moveTo(d.x, d.y); g.lineTo(d.x - wind * d.l, d.y - d.l);
  }
  g.stroke();
}
function splashStep(g, splashes, dt) {
  g.strokeStyle = 'rgba(170,195,220,.35)';
  for (let i = splashes.length - 1; i >= 0; i--) {
    const s = splashes[i]; s.t += dt;
    if (s.t > 0.45) { splashes.splice(i, 1); continue; }
    const r = 2 + s.t * 26;
    g.globalAlpha = 1 - s.t / 0.45;
    g.beginPath(); g.ellipse(s.x, s.y, r, r * 0.28, 0, 0, Math.PI * 2); g.stroke();
  }
  g.globalAlpha = 1;
}
function vignette(g, strength = 0.75) {
  const v = g.createRadialGradient(W / 2, H / 2, H * 0.25, W / 2, H / 2, H * 0.72);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, `rgba(0,0,0,${strength})`);
  g.fillStyle = v; g.fillRect(0, 0, W, H);
}
function grain(g, t) {
  g.globalAlpha = 0.05;
  for (let i = 0; i < 160; i++) {
    g.fillStyle = Math.random() < 0.5 ? '#fff' : '#000';
    g.fillRect(Math.random() * W, Math.random() * H, 1.5, 1.5);
  }
  g.globalAlpha = 1;
}

// ---------- sahne: sokak ----------
function drawStreet(g, t, opt = {}) {
  const { push = 0, lightning = 0 } = opt;
  const s = 1 + push * 0.16;
  g.save();
  g.translate(W / 2, H * 0.42); g.scale(s, s); g.translate(-W / 2, -H * 0.42 + push * 30);

  const sky = g.createLinearGradient(0, 0, 0, 640);
  sky.addColorStop(0, lightning ? `rgb(${40 + lightning * 150},${50 + lightning * 150},${70 + lightning * 160})` : '#070b12');
  sky.addColorStop(1, '#101824');
  g.fillStyle = sky; g.fillRect(-100, -100, W + 200, 800);

  // komşu binalar
  g.fillStyle = '#0a0f16';
  g.fillRect(-60, 220, 120, 440); g.fillRect(340, 180, 140, 480);
  for (let i = 0; i < 10; i++) { if (rnd(i + 3) > 0.7) { g.fillStyle = 'rgba(230,170,90,.25)'; g.fillRect(-40 + (i % 2) * 50, 250 + Math.floor(i / 2) * 80, 22, 34); } }

  // 41 numara
  g.fillStyle = '#141c27'; g.fillRect(60, 110, 280, 560);
  g.fillStyle = '#0f151e'; g.fillRect(54, 104, 292, 14);
  for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) {
    const x = 80 + c * 64, y = 140 + r * 80;
    const lit = r === 2 && c === 2;
    if (lit) {
      const f = 0.85 + Math.sin(t * 7) * 0.05 + (rnd(Math.floor(t * 8)) > 0.93 ? -0.4 : 0);
      g.fillStyle = `rgba(233,170,85,${f})`; g.fillRect(x, y, 38, 54);
      const gl = g.createRadialGradient(x + 19, y + 27, 4, x + 19, y + 27, 70);
      gl.addColorStop(0, 'rgba(233,170,85,.25)'); gl.addColorStop(1, 'rgba(233,170,85,0)');
      g.fillStyle = gl; g.fillRect(x - 60, y - 50, 160, 160);
      g.fillStyle = 'rgba(30,20,10,.6)'; g.fillRect(x + 18, y, 2, 54); g.fillRect(x, y + 26, 38, 2);
    } else {
      g.fillStyle = rnd(r * 9 + c) > 0.8 ? '#1d2836' : '#18212d'; g.fillRect(x, y, 38, 54);
    }
  }
  // kapı
  g.fillStyle = '#1e2733'; g.fillRect(170, 560, 60, 110);
  g.fillStyle = 'rgba(240,200,120,.18)'; g.fillRect(176, 566, 48, 34);
  g.fillStyle = '#8b97a6'; g.font = '500 15px Roboto, sans-serif'; g.textAlign = 'center'; g.fillText('41', 200, 552);

  // sokak lambası
  const flick = rnd(Math.floor(t * 12)) > 0.96 ? 0.25 : 1;
  g.fillStyle = '#05080c'; g.fillRect(28, 380, 5, 300); g.fillRect(28, 380, 30, 4);
  const cone = g.createRadialGradient(58, 392, 2, 58, 560, 230);
  cone.addColorStop(0, `rgba(255,214,150,${0.33 * flick})`); cone.addColorStop(1, 'rgba(255,214,150,0)');
  g.fillStyle = cone;
  g.beginPath(); g.moveTo(50, 392); g.lineTo(-40, 690); g.lineTo(170, 690); g.lineTo(66, 392); g.fill();
  g.fillStyle = `rgba(255,230,180,${flick})`; g.fillRect(48, 384, 20, 6);

  // kaldırım ve ıslak yol
  g.fillStyle = '#0c1118'; g.fillRect(-100, 670, W + 200, 26);
  const road = g.createLinearGradient(0, 696, 0, 900);
  road.addColorStop(0, '#0b1017'); road.addColorStop(1, '#05080c');
  g.fillStyle = road; g.fillRect(-100, 696, W + 200, 300);

  // ekip araçları ve tepe lambaları
  const ph = Math.floor(t * 3.2) % 2;
  const cars = [[70, 760], [300, 790]];
  for (const [cx, cy] of cars) {
    g.fillStyle = '#03060a';
    g.beginPath(); g.moveTo(cx - 80, cy); g.lineTo(cx - 70, cy - 26); g.lineTo(cx - 38, cy - 30); g.lineTo(cx - 22, cy - 52); g.lineTo(cx + 34, cy - 52); g.lineTo(cx + 54, cy - 30); g.lineTo(cx + 82, cy - 24); g.lineTo(cx + 86, cy); g.closePath(); g.fill();
    const L = ph ? '#2f5bff' : '#ff2c3c', R = ph ? '#ff2c3c' : '#2f5bff';
    g.fillStyle = L; g.fillRect(cx - 14, cy - 58, 13, 6);
    g.fillStyle = R; g.fillRect(cx + 2, cy - 58, 13, 6);
  }
  // ışık yansımaları (bina + yol)
  g.globalCompositeOperation = 'lighter';
  const c1 = ph ? [47, 91, 255] : [255, 44, 60];
  const c2 = ph ? [255, 44, 60] : [47, 91, 255];
  for (const [[cx, cy], col] of [[cars[0], c1], [cars[1], c2]]) {
    const w = g.createRadialGradient(cx, cy - 60, 5, cx, cy - 200, 360);
    w.addColorStop(0, `rgba(${col},.3)`); w.addColorStop(1, `rgba(${col},0)`);
    g.fillStyle = w; g.fillRect(-100, 100, W + 200, 800);
    g.fillStyle = `rgba(${col},.22)`;
    g.beginPath(); g.ellipse(cx, cy + 50, 16, 70, 0, 0, Math.PI * 2); g.fill();
  }
  g.globalCompositeOperation = 'source-over';
  g.restore();
}

// ---------- sahne: merdiven ----------
const MARKERS = [[86, 478, 2.4], [252, 372, 3.2], [348, 512, 4.0]];
function drawStairs(g, t, beamX, beamY, flash) {
  const camY = -60 + ease(t / 9) * 40;
  g.save(); g.translate(0, -camY);
  g.fillStyle = '#16130f'; g.fillRect(0, -100, W, H + 200);
  // basamaklar (sol üstten sağ alta)
  for (let i = 0; i < 10; i++) {
    const y = -60 + i * 36, x = -20 + i * 22;
    g.fillStyle = i % 2 ? '#2a2520' : '#332d27'; g.fillRect(x, y, W, 36);
    g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x, y + 30, W, 6);
    g.fillStyle = 'rgba(180,200,220,.06)'; g.fillRect(x, y, W, 2);
  }
  g.strokeStyle = '#0b0a09'; g.lineWidth = 5;
  g.beginPath(); g.moveTo(-10, -100); g.lineTo(230, 280); g.stroke();
  g.lineWidth = 2;
  for (let i = 0; i < 10; i++) { g.beginPath(); g.moveTo(8 + i * 22, -70 + i * 36); g.lineTo(8 + i * 22, -40 + i * 36); g.stroke(); }
  // sahanlık
  g.fillStyle = '#2b2621'; g.fillRect(0, 300, W, 700);
  g.fillStyle = 'rgba(160,180,200,.05)';
  g.beginPath(); g.ellipse(230, 440, 170, 40, 0, 0, Math.PI * 2); g.fill();
  // tebeşir/şerit: yerde yatan beden, kendini çiziyor
  const prog = ease((t - 0.6) / 3);
  g.save();
  g.strokeStyle = '#e9e4d6'; g.lineWidth = 3; g.lineCap = 'round'; g.lineJoin = 'round';
  g.setLineDash([prog * 1500, 1500]);
  g.beginPath();
  g.arc(110, 421, 21, -0.9, Math.PI * 2 - 1.2);
  g.moveTo(130, 410);
  const body = [[160,397],[186,362],[200,342],[214,348],[200,374],[184,404],[205,404],[266,400],[310,385],[350,360],[364,370],[324,398],[302,416],[302,426],[332,440],[374,458],[368,472],[322,457],[284,442],[240,446],[200,450],[170,472],[150,482],[143,470],[166,454],[182,440],[132,432]];
  body.forEach(([x, y]) => g.lineTo(x, y));
  g.stroke();
  g.restore();
  // kırık topuk
  g.fillStyle = '#8f2424'; g.beginPath(); g.moveTo(226, 512); g.lineTo(240, 488); g.lineTo(244, 512); g.closePath(); g.fill();
  // delil numaraları
  MARKERS.forEach(([x, y, at], i) => {
    const k = (t - at);
    if (k < 0) return;
    const sc = k < 0.35 ? ease(k / 0.35) * 1.15 : 1 + Math.max(0, 0.15 - (k - 0.35)) ;
    g.save(); g.translate(x, y); g.scale(sc, sc);
    g.fillStyle = '#E2A93B'; g.beginPath(); g.moveTo(-16, 14); g.lineTo(0, -18); g.lineTo(16, 14); g.closePath(); g.fill();
    g.fillStyle = '#1b1b1b'; g.font = '700 13px Roboto, sans-serif'; g.textAlign = 'center'; g.fillText(String(i + 1), 0, 9);
    g.restore();
  });
  g.restore();

  // karanlık + el feneri
  const dk = drawStairs.dk || (drawStairs.dk = document.createElement('canvas'));
  dk.width = W; dk.height = H;
  const d = dk.getContext('2d');
  d.globalCompositeOperation = 'source-over';
  d.fillStyle = 'rgba(0,0,0,.93)'; d.fillRect(0, 0, W, H);
  d.globalCompositeOperation = 'destination-out';
  const beam = d.createRadialGradient(beamX, beamY, 10, beamX, beamY, 170);
  beam.addColorStop(0, 'rgba(0,0,0,1)'); beam.addColorStop(0.6, 'rgba(0,0,0,.75)'); beam.addColorStop(1, 'rgba(0,0,0,0)');
  d.fillStyle = beam; d.fillRect(0, 0, W, H);
  const src = d.createLinearGradient(W * 0.75, H, beamX, beamY);
  src.addColorStop(0, 'rgba(0,0,0,.5)'); src.addColorStop(1, 'rgba(0,0,0,0)');
  d.fillStyle = src;
  d.beginPath(); d.moveTo(W * 0.72, H + 20); d.lineTo(beamX - 120, beamY); d.lineTo(beamX + 120, beamY); d.lineTo(W * 0.9, H + 20); d.fill();
  g.drawImage(dk, 0, 0);
  // ışıkta toz
  g.fillStyle = 'rgba(255,240,210,.5)';
  for (let i = 0; i < 40; i++) {
    const px = (rnd(i) * W + t * 8 * (rnd(i + 9) - 0.5) * 6 + W) % W;
    const py = (rnd(i + 2) * H + t * 6) % H;
    const dd = Math.hypot(px - beamX, py - beamY);
    if (dd < 150) { g.globalAlpha = (1 - dd / 150) * 0.6; g.fillRect(px, py, 1.6, 1.6); }
  }
  g.globalAlpha = 1;
  // sıcak fener tonu
  g.globalCompositeOperation = 'soft-light';
  const warm = g.createRadialGradient(beamX, beamY, 0, beamX, beamY, 170);
  warm.addColorStop(0, 'rgba(255,220,170,.5)'); warm.addColorStop(1, 'rgba(255,220,170,0)');
  g.fillStyle = warm; g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = 'source-over';
  if (flash > 0) { g.fillStyle = `rgba(255,255,255,${flash})`; g.fillRect(0, 0, W, H); }
}

// ---------- sahne: kalorifer ----------
function drawRadiator(g, t, beamX, beamY, glow, jitter) {
  g.fillStyle = '#1a1714'; g.fillRect(0, 0, W, H);
  // duvar dokusu
  g.fillStyle = 'rgba(255,255,255,.02)';
  for (let i = 0; i < 30; i++) g.fillRect(rnd(i) * W, rnd(i + 5) * 600, 60, 1);
  g.fillStyle = '#100e0c'; g.fillRect(0, 500, W, H - 500);
  // telefon (kaloriferin arkasında, yerde)
  const px = 210 + jitter * (Math.random() - 0.5) * 4, py = 500 + jitter * (Math.random() - 0.5) * 3;
  g.save(); g.translate(px, py); g.rotate(-0.12);
  g.fillStyle = '#0b0b0c'; roundRect(g, -46, -82, 92, 164, 12); g.fill();
  g.fillStyle = glow > 0 ? `rgba(${40 + glow * 60},${80 + glow * 90},${120 + glow * 110},1)` : '#121518';
  roundRect(g, -41, -76, 82, 152, 8); g.fill();
  if (glow > 0) {
    g.fillStyle = `rgba(255,255,255,${glow})`; g.font = '300 22px Roboto, sans-serif'; g.textAlign = 'center'; g.fillText('02:14', 0, -30);
    g.fillStyle = `rgba(255,255,255,${glow * 0.25})`; roundRect(g, -34, -6, 68, 18, 5); g.fill(); roundRect(g, -34, 16, 68, 18, 5); g.fill();
    g.strokeStyle = `rgba(230,240,255,${glow * 0.7})`; g.lineWidth = 0.8;
    g.beginPath(); g.moveTo(41, -50); g.lineTo(16, -30); g.lineTo(6, -38); g.lineTo(-12, -6); g.moveTo(16, -30); g.lineTo(22, 4); g.lineTo(14, 30); g.stroke();
  }
  g.restore();
  if (glow > 0) {
    g.globalCompositeOperation = 'lighter';
    const gl = g.createRadialGradient(px, py, 10, px, py, 220);
    gl.addColorStop(0, `rgba(110,160,230,${glow * 0.45})`); gl.addColorStop(1, 'rgba(110,160,230,0)');
    g.fillStyle = gl; g.fillRect(0, 0, W, H);
    g.globalCompositeOperation = 'source-over';
  }
  // kalorifer dilimleri
  for (let i = 0; i < 9; i++) {
    const x = 34 + i * 38;
    const gr = g.createLinearGradient(x, 0, x + 30, 0);
    gr.addColorStop(0, '#4a443e'); gr.addColorStop(0.5, '#6b635a'); gr.addColorStop(1, '#3a352f');
    g.fillStyle = gr; roundRect(g, x, 90, 30, 360, 12); g.fill();
  }
  g.fillStyle = '#3a352f'; g.fillRect(24, 110, 352, 10); g.fillRect(24, 420, 352, 10);
  g.fillStyle = '#2a2622'; g.fillRect(40, 450, 8, 60); g.fillRect(352, 450, 8, 60);

  const dk = drawRadiator.dk || (drawRadiator.dk = document.createElement('canvas'));
  dk.width = W; dk.height = H;
  const d = dk.getContext('2d');
  d.fillStyle = 'rgba(0,0,0,.9)'; d.fillRect(0, 0, W, H);
  d.globalCompositeOperation = 'destination-out';
  const beam = d.createRadialGradient(beamX, beamY, 10, beamX, beamY, 180);
  beam.addColorStop(0, 'rgba(0,0,0,1)'); beam.addColorStop(1, 'rgba(0,0,0,0)');
  d.fillStyle = beam; d.fillRect(0, 0, W, H);
  if (glow > 0) {
    const sg = d.createRadialGradient(210, 500, 10, 210, 500, 200);
    sg.addColorStop(0, `rgba(0,0,0,${glow * 0.8})`); sg.addColorStop(1, 'rgba(0,0,0,0)');
    d.fillStyle = sg; d.fillRect(0, 0, W, H);
  }
  d.globalCompositeOperation = 'source-over';
  g.drawImage(dk, 0, 0);
}

function roundRect(g, x, y, w, h, r) {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}

// ---------- sahne: telefon delil poşetinde, ekrana yakınlaşma ----------
function drawPhone(g, t, dur) {
  g.fillStyle = '#050608'; g.fillRect(0, 0, W, H);
  const tbl = g.createRadialGradient(W / 2, H * 0.5, 20, W / 2, H * 0.5, 420);
  tbl.addColorStop(0, '#1b1f25'); tbl.addColorStop(1, '#050608');
  g.fillStyle = tbl; g.fillRect(0, 0, W, H);
  const rise = ease(t / 1.6);
  const zoomT = easeIO((t - (dur - 2.2)) / 2.0);
  const pw = 170, ph = 360;
  const baseS = 1;
  const targetS = (W / (pw - 14)) * 1.02;
  const sc = baseS + (targetS - baseS) * zoomT;
  const rot = (-0.22 * (1 - rise)) * (1 - zoomT);
  g.save();
  g.translate(W / 2, H / 2 - 80 * (1 - zoomT) + (1 - rise) * 260);
  g.rotate(rot); g.scale(sc, sc);
  // gölge
  g.fillStyle = `rgba(0,0,0,${0.5 * (1 - zoomT)})`; roundRect(g, -pw / 2 + 10, -ph / 2 + 16, pw, ph, 26); g.fill();
  g.fillStyle = '#0b0c0e'; roundRect(g, -pw / 2, -ph / 2, pw, ph, 26); g.fill();
  g.strokeStyle = '#2b3037'; g.lineWidth = 2; g.stroke();
  const sw = pw - 14, sh = ph - 14;
  const scr = g.createLinearGradient(0, -sh / 2, 0, sh / 2);
  scr.addColorStop(0, '#0B1F2E'); scr.addColorStop(0.55, '#1C3F55'); scr.addColorStop(0.8, '#C46A3A'); scr.addColorStop(1, '#3a2a2a');
  g.fillStyle = scr; roundRect(g, -sw / 2, -sh / 2, sw, sh, 20); g.fill();
  const on = clamp((t - 1.2) / 0.6);
  g.fillStyle = `rgba(0,0,0,${1 - on})`; roundRect(g, -sw / 2, -sh / 2, sw, sh, 20); g.fill();
  g.fillStyle = `rgba(255,255,255,${on})`; g.textAlign = 'center';
  g.font = '300 42px Roboto, sans-serif'; g.fillText('02:14', 0, -sh / 2 + 80);
  g.font = '400 9px Roboto, sans-serif'; g.fillText(T('Pazartesi, 23 Kasım'), 0, -sh / 2 + 96);
  g.strokeStyle = `rgba(230,240,255,${0.5 * on})`; g.lineWidth = 0.8;
  g.beginPath(); g.moveTo(sw / 2, -sh / 2 + 30); g.lineTo(sw / 2 - 34, -sh / 2 + 56); g.lineTo(sw / 2 - 52, -sh / 2 + 50); g.lineTo(sw / 2 - 70, -sh / 2 + 80);
  g.moveTo(sw / 2 - 34, -sh / 2 + 56); g.lineTo(sw / 2 - 30, -sh / 2 + 96); g.stroke();
  // delil poşeti
  const bagA = 1 - zoomT;
  if (bagA > 0) {
    g.globalAlpha = bagA;
    const pl = g.createLinearGradient(-pw / 2 - 20, -ph / 2, pw / 2 + 20, ph / 2);
    pl.addColorStop(0, 'rgba(255,255,255,.16)'); pl.addColorStop(0.4, 'rgba(255,255,255,.03)'); pl.addColorStop(0.6, 'rgba(255,255,255,.12)'); pl.addColorStop(1, 'rgba(255,255,255,.02)');
    g.fillStyle = pl; roundRect(g, -pw / 2 - 22, -ph / 2 - 40, pw + 44, ph + 70, 6); g.fill();
    g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 1; g.stroke();
    g.fillStyle = '#9b2c2c'; g.fillRect(-pw / 2 - 22, -ph / 2 - 40, pw + 44, 14);
    const tagIn = ease((t - 1.8) / 0.7);
    g.save(); g.translate(0, ph / 2 + 2 + (1 - tagIn) * 30); g.globalAlpha = bagA * tagIn;
    g.fillStyle = '#E9E5DA'; g.fillRect(-70, 0, 140, 28);
    g.fillStyle = '#23262D'; g.font = '500 9px Roboto, sans-serif'; g.textAlign = 'left';
    g.fillText(T('Delil 07 · Cep telefonu'), -62, 12); g.fillStyle = '#5a5f66'; g.fillText('D. Aras · 23.11.2026 02:11', -62, 23);
    g.restore();
    g.globalAlpha = 1;
  }
  g.restore();
}

// ---------- oynatıcı ----------
function fitCanvas(cv) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const r = cv.getBoundingClientRect();
  cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr);
  const s = Math.max(cv.width / W, cv.height / H);
  return { s, ox: (cv.width - W * s) / 2, oy: (cv.height - H * s) / 2 };
}

export function titleBackdrop(cv) {
  const g = cv.getContext('2d');
  let fit = fitCanvas(cv), raf = 0, last = performance.now(), t0 = last, nextBolt = 2.5, bolt = 0;
  const far = makeRain(110, false), near = makeRain(45, true), spl = [];
  const onResize = () => { fit = fitCanvas(cv); };
  window.addEventListener('resize', onResize);
  const loop = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const t = (now - t0) / 1000;
    if (t > nextBolt) { bolt = 1; nextBolt = t + 7 + Math.random() * 6; sfx.thunder(); }
    bolt = Math.max(0, bolt - dt * 2.2);
    const lf = bolt > 0.6 ? 1 : bolt > 0.45 ? 0.2 : bolt > 0.3 ? 0.8 : bolt * 0.5;
    g.setTransform(fit.s, 0, 0, fit.s, fit.ox, fit.oy);
    drawStreet(g, t, { push: 0.15 + Math.sin(t * 0.15) * 0.05, lightning: lf });
    rainStep(g, far, dt, 0.2, 700, null);
    rainStep(g, near, dt, 0.32, 760, spl);
    splashStep(g, spl, dt);
    if (lf) { g.fillStyle = `rgba(200,215,255,${lf * 0.18})`; g.fillRect(0, 0, W, H); }
    vignette(g, 0.8);
    grain(g, t);
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
  return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); };
}

const SCENES = [
  { id: 'street', dur: 8.5, subs: [[0.8, T('23 Kasım, 02:04 · Moda, Kadıköy'), [T('Moda Caddesi 41.'), T('Gece yarısından beri yağmur yağıyor.')]]] },
  { id: 'stairs', dur: 9.5, subs: [[0.6, T('3. kat sahanlığı'), [T('Deniz Aras, 28 yaşında, fotoğrafçı.'), T('Alt kattaki komşu onu 00:10\'da burada buldu.')]], [5.2, T('İlk inceleme'), [T('Ekip kaza diyor: basamaklar ıslak, topuğu kırık.'), T('Ama bileklerinde biri sıkıca tutmuş gibi morluklar var.')]]] },
  { id: 'radiator', dur: 8, subs: [[0.8, '02:11', [T('Telefonu kaloriferin arkasında bulundu.'), T('Ekranı çatlak, şarjı %14.')]]] },
  { id: 'phone', dur: 7.5, subs: [[0.6, T('Savcılık'), [T('Savcı sabah dosyayı kaza olarak kapatacak.'), T('O zamana kadar telefon sende.')]]] },
];

export function playCinema(root, onDone) {
  root.innerHTML = `<canvas class="cine"></canvas>
    <div class="letterbox top"></div><div class="letterbox bot"></div>
    <div class="subtitle"><div class="ts"></div><div class="tx"></div></div>
    <button class="skip">${T('Geç')}</button>
    <div class="chapter"></div>`;
  const cv = root.querySelector('canvas'), g = cv.getContext('2d');
  let fit = fitCanvas(cv);
  const onResize = () => { fit = fitCanvas(cv); };
  window.addEventListener('resize', onResize);
  const ts = root.querySelector('.ts'), tx = root.querySelector('.tx');
  setTimeout(() => root.classList.add('bars'), 50);

  let si = 0, st = 0, last = performance.now(), raf = 0, done = false, subIdx = -1, fade = 1;
  const far = makeRain(110, false), near = makeRain(45, true), spl = [];
  let flash = 0, flashes = [], buzzes = [], glow = 0, jitter = 0, cues = {};

  const setSub = (s) => {
    ts.style.opacity = 0; tx.innerHTML = '';
    setTimeout(() => {
      ts.textContent = s[1]; ts.style.opacity = 1;
      tx.innerHTML = s[2].map((l) => `<span>${l} </span>`).join('');
      tx.querySelectorAll('span').forEach((sp, k) => setTimeout(() => sp.classList.add('on'), 250 + k * 1200));
    }, 250);
  };
  const startScene = (i) => {
    si = i; st = 0; subIdx = -1; cues = {};
    flashes = i === 1 ? [3.0, 3.25, 6.4] : [];
    buzzes = i === 2 ? [2.4, 5.0] : [];
    if (i === 0) { sfx.siren(); setRain(0.18); }
    if (i === 1) { setRain(0.06); sfx.heartbeat(); }
    if (i === 3) setRain(0.03);
    fade = 1;
  };
  const finish = () => {
    if (done) return; done = true;
    cancelAnimationFrame(raf); window.removeEventListener('resize', onResize);
    onDone();
  };
  const next = () => { if (si < SCENES.length - 1) startScene(si + 1); else finish(); };

  root.onclick = (e) => {
    if (e.target.closest('.skip')) { finish(); return; }
    const pending = tx.querySelector('span:not(.on)');
    if (pending) { tx.querySelectorAll('span').forEach((s) => s.classList.add('on')); return; }
    const sc = SCENES[si];
    const nextSub = sc.subs.findIndex((s, k) => k > subIdx);
    if (nextSub >= 0) { st = sc.subs[nextSub][0]; return; }
    next();
  };

  const loop = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    st += dt;
    const sc = SCENES[si];
    const k = sc.subs.findIndex((s, j) => j > subIdx && st >= s[0]);
    if (k >= 0) { subIdx = k; setSub(sc.subs[k]); }
    g.setTransform(fit.s, 0, 0, fit.s, fit.ox, fit.oy);

    if (sc.id === 'street') {
      drawStreet(g, st, { push: easeIO(st / sc.dur) });
      rainStep(g, far, dt, 0.2, 700, null);
      rainStep(g, near, dt, 0.34, 760, spl);
      splashStep(g, spl, dt);
    } else if (sc.id === 'stairs') {
      while (flashes.length && st >= flashes[0]) { flashes.shift(); flash = 0.9; sfx.shutter(); }
      flash = Math.max(0, flash - dt * 3);
      const bx = W / 2 + Math.sin(st * 0.55 - 1.2) * 110, by = 470 + Math.cos(st * 0.8) * 40;
      drawStairs(g, st, bx, by, flash);
      MARKERS.forEach(([, , at], i) => { if (st >= at && !cues['m' + i]) { cues['m' + i] = 1; sfx.click(); } });
    } else if (sc.id === 'radiator') {
      while (buzzes.length && st >= buzzes[0]) { buzzes.shift(); jitter = 1; sfx.buzz(); vibrate(300); }
      if (st > 2.4) glow = Math.min(1, glow + dt * 2.5); else glow = 0;
      if (jitter > 0) jitter = Math.max(0, jitter - dt * 1.4);
      const toward = ease((st - 2.6) / 1.4);
      const sweepX = W / 2 + Math.sin(st * 0.9) * 130, sweepY = 300 + Math.sin(st * 0.6) * 110;
      drawRadiator(g, st, sweepX + (210 - sweepX) * toward, sweepY + (500 - sweepY) * toward, glow * (0.75 + jitter * 0.25), jitter);
    } else if (sc.id === 'phone') {
      drawPhone(g, st, sc.dur);
      if (st > sc.dur - 2.2 && !cues.zoom) { cues.zoom = 1; sfx.whoosh(); root.classList.remove('bars'); ts.style.opacity = 0; tx.style.transition = 'opacity .6s'; tx.style.opacity = 0; }
    }
    if (sc.id !== 'phone') { vignette(g, 0.7); grain(g, st); }
    // sahne geçişi: siyahtan aç
    if (fade > 0) { g.fillStyle = `rgba(0,0,0,${fade})`; g.fillRect(0, 0, W, H); fade = Math.max(0, fade - dt * 1.4); }
    if (st >= sc.dur - 0.5 && sc.id !== 'phone') { g.fillStyle = `rgba(0,0,0,${clamp((st - (sc.dur - 0.5)) / 0.5)})`; g.fillRect(0, 0, W, H); }
    if (st >= sc.dur) { if (sc.id === 'phone') { finish(); return; } next(); }
    raf = requestAnimationFrame(loop);
  };
  startScene(0);
  raf = requestAnimationFrame(loop);
}
