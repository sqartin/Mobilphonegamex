// İngilizce Play Store özellik grafiği: store/feature_1024x500_en.png
import { createRequire } from 'module';
import { mark, svg, C } from './logo.mjs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const b = await chromium.launch(); const page = await b.newPage({ viewport: { width: 1024, height: 500 } });
await page.setContent(`<html><head><style>html,body{margin:0;overflow:hidden}.wm{font-family:'Inter','Roboto','Helvetica Neue',Arial,sans-serif}</style></head><body>
  <div style="width:1024px;height:500px;position:relative;overflow:hidden;background:radial-gradient(ellipse at 30% 45%, ${C.ink2}, ${C.ink1} 50%, ${C.ink0})">
    <div style="position:absolute;left:70px;top:70px">${svg(360, 360, mark({ bg: false }), '0 0 100 100')}</div>
    <div style="position:absolute;left:470px;top:150px">
      <div class="wm" style="color:${C.amber};font-size:20px;letter-spacing:6px">DETECTIVE GAME</div>
      <div class="wm" style="color:${C.bone};font-size:92px;font-weight:800;letter-spacing:6px;line-height:1.05;margin-top:8px">SON KARE</div>
      <div class="wm" style="color:${C.bone};opacity:.7;font-size:24px;margin-top:18px;line-height:1.4">A locked phone. 30 cases.<br>The evidence is in your hands.</div>
    </div></div></body></html>`);
await page.screenshot({ path: 'store/feature_1024x500_en.png' });
await b.close();
