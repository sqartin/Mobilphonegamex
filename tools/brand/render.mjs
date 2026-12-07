// Android simgeleri, açılış ekranları ve Play Store görsellerini üretir.
// Kullanım: NODE_PATH=$(npm root -g) node tools/brand/render.mjs
import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
import { mark, svg, C } from './logo.mjs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const RES = path.resolve('android/app/src/main/res');
const OUT = path.resolve('store');
fs.mkdirSync(OUT, { recursive: true });

const b = await chromium.launch();
const page = await b.newPage();
async function png(file, w, h, body, { transparent = false } = {}) {
  await page.setViewportSize({ width: w, height: h });
  await page.setContent(`<html><head><style>html,body{margin:0;background:transparent;overflow:hidden}
    .wm{font-family:'Inter','Roboto','Helvetica Neue',Arial,sans-serif}</style></head><body>${body}</body></html>`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  await page.screenshot({ path: file, omitBackground: transparent, clip: { x: 0, y: 0, width: w, height: h } });
}
const icon = (n, opt) => svg(n, n, mark(opt), '0 0 100 100');

// Eski (adaptive olmayan) simgeler
const LEG = { mdpi: 48, hdpi: 72, xhdpi: 96, xxhdpi: 144, xxxhdpi: 192 };
const FG = { mdpi: 108, hdpi: 162, xhdpi: 216, xxhdpi: 324, xxxhdpi: 432 };
for (const [d, n] of Object.entries(LEG)) {
  await png(`${RES}/mipmap-${d}/ic_launcher.png`, n, n,
    `<div style="width:${n}px;height:${n}px;border-radius:${n * 0.2}px;overflow:hidden">${icon(n)}</div>`, { transparent: true });
  await png(`${RES}/mipmap-${d}/ic_launcher_round.png`, n, n,
    `<div style="width:${n}px;height:${n}px;border-radius:50%;overflow:hidden">${icon(n)}</div>`, { transparent: true });
}
// Adaptive: ön plan (güvenli alanda, saydam) + arka plan
for (const [d, n] of Object.entries(FG)) {
  await png(`${RES}/mipmap-${d}/ic_launcher_foreground.png`, n, n, icon(n, { bg: false, scale: 0.72 }), { transparent: true });
  await png(`${RES}/mipmap-${d}/ic_launcher_background.png`, n, n,
    svg(n, n, mark({ content: false }), '0 0 100 100'));
}

// Açılış ekranları: mevcut her splash.png aynı boyutta yeniden çizilir
const wordmark = (w, h) => {
  const m = Math.round(Math.min(w, h) * 0.34);
  const fs1 = Math.round(m * 0.2), fs2 = Math.round(m * 0.075);
  return `<div style="width:${w}px;height:${h}px;background:radial-gradient(ellipse at 50% 42%, ${C.ink2}, ${C.ink1} 55%, ${C.ink0});
    display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${Math.round(m * 0.08)}px">
    ${svg(m, m, mark({ bg: false }), '0 0 100 100')}
    <div class="wm" style="color:${C.bone};font-size:${fs1}px;font-weight:700;letter-spacing:${fs1 * 0.18}px;margin-left:${fs1 * 0.18}px">SON KARE</div>
    <div class="wm" style="color:${C.amber};font-size:${fs2}px;letter-spacing:${fs2 * 0.35}px;opacity:.85">BİR TELEFON · BİR GECE · BİR KATİL</div></div>`;
};
for (const dir of fs.readdirSync(RES).filter((x) => x.startsWith('drawable'))) {
  const f = `${RES}/${dir}/splash.png`;
  if (!fs.existsSync(f)) continue;
  const buf = fs.readFileSync(f);
  const w = buf.readUInt32BE(16), h = buf.readUInt32BE(20);
  await png(f, w, h, wordmark(w, h));
}

// Play Store
await png(`${OUT}/icon_512.png`, 512, 512, icon(512));
await png(`${OUT}/feature_1024x500.png`, 1024, 500, `
  <div style="width:1024px;height:500px;position:relative;overflow:hidden;background:radial-gradient(ellipse at 30% 45%, ${C.ink2}, ${C.ink1} 50%, ${C.ink0})">
    <div style="position:absolute;left:70px;top:70px">${svg(360, 360, mark({ bg: false }), '0 0 100 100')}</div>
    <div style="position:absolute;left:470px;top:150px">
      <div class="wm" style="color:${C.amber};font-size:20px;letter-spacing:6px">DEDEKTİF OYUNU</div>
      <div class="wm" style="color:${C.bone};font-size:92px;font-weight:800;letter-spacing:6px;line-height:1.05;margin-top:8px">SON KARE</div>
      <div class="wm" style="color:${C.bone};opacity:.7;font-size:24px;margin-top:18px;line-height:1.4">Kilitli bir telefon. 30 dosya.<br>Kanıt cebinde, katil karşında.</div>
    </div>
  </div>`);
await png(`${OUT}/logo_1024.png`, 1024, 1024, icon(1024));
await b.close();
console.log('tamam');
