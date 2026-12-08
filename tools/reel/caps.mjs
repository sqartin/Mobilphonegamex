// Altyazı PNG'leri: node caps.mjs <klasör> '<json dizi>'
import fs from 'fs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const [OUT, J] = process.argv.slice(2); const caps = JSON.parse(J);
fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 440 } });
for (const [i, c] of caps.entries()) {
  await p.setContent(`<html><head><style>html,body{margin:0;background:transparent;font-family:Inter,Roboto,Arial,sans-serif}</style></head><body>
  <div style="width:1080px;height:440px;display:flex;align-items:center;justify-content:center;text-align:center;color:#ECE6DA;font-size:80px;line-height:1.1;font-weight:700;letter-spacing:-1.5px;text-shadow:0 4px 24px rgba(0,0,0,.6)">
  <div>${c.replace(/<b>/g, '<b style="color:#F2A33A;font-weight:800">')}</div></div></body></html>`);
  await p.screenshot({ path: `${OUT}/cap${i}.png`, omitBackground: true });
}
await b.close();
