// Reels için görsel parçalar: arka plan, telefon maskesi, altyazılar, kapanış kartı kareleri.
// Kullanım: NODE_PATH=$(npm root -g) node tools/reel/assets.mjs <çıkış klasörü> [tr|en]
import fs from 'fs';
import { createRequire } from 'module';
import { mark, svg, C } from '../brand/logo.mjs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const OUT = process.argv[2]; const LANG = process.argv[3] || 'tr';
fs.mkdirSync(OUT + '/end', { recursive: true });
const T = {
  tr: {
    caps: [
      'Bu telefon bir cinayetin<br><b>tek tanığı.</b>',
      'Şifresini<br><b>çözebilir misin?</b>',
      'Silinen mesajlar<br><b>yalanı ele veriyor.</b>',
      'Her fotoğrafta<br><b>bir ipucu var.</b>',
      'Şüpheliyi<br><b>delille köşeye sıkıştır.</b>',
      '<b>Katili sen bul.</b>',
    ],
    tag: 'DEDEKTİF OYUNU', sub: '1 telefon · 30 dosya · 1 katil', cta: 'Yakında Google Play\'de',
  },
  en: {
    caps: [
      'This phone is the only<br><b>witness to a murder.</b>',
      'Can you<br><b>crack the code?</b>',
      'Deleted messages<br><b>expose the lie.</b>',
      'Every photo<br><b>hides a clue.</b>',
      'Corner the suspect<br><b>with evidence.</b>',
      '<b>Find the killer.</b>',
    ],
    tag: 'DETECTIVE GAME', sub: '1 phone · 30 cases · 1 killer', cta: 'Coming soon on Google Play',
  },
}[LANG];
const b = await chromium.launch(); const p = await b.newPage();
const shot = async (file, w, h, html, transparent) => {
  await p.setViewportSize({ width: w, height: h });
  await p.setContent(`<html><head><style>html,body{margin:0;overflow:hidden;background:transparent;font-family:Inter,Roboto,Arial,sans-serif}</style></head><body>${html}</body></html>`);
  await p.waitForTimeout(100);
  await p.screenshot({ path: file, omitBackground: !!transparent });
};
await shot(`${OUT}/bg.png`, 1080, 1920, `<div style="width:1080px;height:1920px;background:radial-gradient(ellipse at 50% 18%,#2a3550,#121826 50%,#07090D)"></div>`);
await shot(`${OUT}/mask.png`, 760, 1351, `<div style="width:760px;height:1351px;background:#000"><div style="width:760px;height:1351px;border-radius:64px;background:#fff"></div></div>`);
await shot(`${OUT}/frame.png`, 1080, 1920, `<div style="position:absolute;left:150px;top:458px;width:760px;height:1351px;border-radius:70px;border:10px solid #05070b;box-shadow:0 0 0 2px #2c3548,0 40px 120px rgba(0,0,0,.7)"></div>`, true);
for (const [i, c] of T.caps.entries()) {
  await shot(`${OUT}/cap${i}.png`, 1080, 440, `<div style="width:1080px;height:440px;display:flex;align-items:center;justify-content:center;text-align:center;color:#ECE6DA;font-size:80px;line-height:1.1;font-weight:700;letter-spacing:-1.5px;text-shadow:0 4px 24px rgba(0,0,0,.6)">
    <div>${c.replace(/<b>/g, `<b style="color:${C.amber};font-weight:800">`)}</div></div>`, true);
}
// kapanış kartı: 3 sn, 30 fps
await p.setViewportSize({ width: 1080, height: 1920 });
await p.setContent(`<html><head><style>
  html,body{margin:0;overflow:hidden;font-family:Inter,Roboto,Arial,sans-serif}
  .w{width:1080px;height:1920px;background:radial-gradient(ellipse at 50% 40%,#2a3550,#121826 50%,#07090D);display:flex;flex-direction:column;align-items:center;justify-content:center}
  .logo{animation:pop .7s cubic-bezier(.2,1.4,.4,1) both}
  .t{color:${C.amber};font-size:34px;letter-spacing:12px;margin-top:10px;animation:up .6s .35s both}
  .n{color:${C.bone};font-size:150px;font-weight:800;letter-spacing:10px;line-height:1;margin-top:18px;animation:up .6s .45s both}
  .s{color:${C.bone};opacity:.75;font-size:42px;margin-top:34px;animation:up .6s .6s both}
  .c{margin-top:80px;background:${C.amber};color:#121826;font-size:46px;font-weight:800;padding:28px 56px;border-radius:999px;animation:up .6s .8s both, pulse 1.2s 1.4s ease-in-out infinite}
  @keyframes pop{from{transform:scale(.6);opacity:0}to{transform:scale(1);opacity:1}}
  @keyframes up{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}
  @keyframes pulse{50%{transform:scale(1.05)}}
</style></head><body><div class="w">
  <div class="logo">${svg(460, 460, mark({ bg: false }), '0 0 100 100')}</div>
  <div class="t">${T.tag}</div><div class="n">SON KARE</div><div class="s">${T.sub}</div><div class="c">${T.cta}</div>
</div></body></html>`);
await p.waitForTimeout(200);
for (let i = 0; i < 105; i++) {
  await p.evaluate((ms) => document.getAnimations().forEach((a) => { a.pause(); a.currentTime = ms; }), i * 1000 / 30);
  await p.screenshot({ path: `${OUT}/end/${String(i).padStart(4, '0')}.png` });
}
await b.close();
console.log('ok');
