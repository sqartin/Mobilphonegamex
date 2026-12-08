// Reels senaryolarını oynar ve 1080x1920 kare kare kaydeder.
// Kullanım: NODE_PATH=$(npm root -g) node tools/reel/rec2.mjs <senaryo> <çıkış klasörü>
// Çıkış: frames/*.jpg + spec.json (kareler, parçalar, altyazılar, ses olayları)
import fs from 'fs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const [NAME, OUT] = process.argv.slice(2);
const FR = OUT + '/frames/';
fs.rmSync(FR, { recursive: true, force: true }); fs.mkdirSync(FR, { recursive: true });
const CASES = '/home/user/Mobilphonegamex/www/js/cases/';
const load = (n) => import(`${CASES}c${String(n).padStart(2, '0')}_tr.js`);

const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 540, height: 960 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const p = await ctx.newPage();
await p.route('**/js/build.js', (r) => r.fulfill({ contentType: 'text/javascript', body: 'export const BUILD = { adsTest: false };' }));
await p.addInitScript(() => { document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = '#toasts{display:none!important}'; document.head.appendChild(s); }); });
const cdp = await ctx.newCDPSession(p);
const frames = [], segs = [], events = [];
let t0 = 0, rec = false, cur = null;
cdp.on('Page.screencastFrame', (f) => {
  cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {});
  if (!rec) return;
  const ts = f.metadata.timestamp; if (!t0) t0 = ts;
  const name = `${String(frames.length).padStart(5, '0')}.jpg`;
  fs.writeFileSync(FR + name, Buffer.from(f.data, 'base64'));
  frames.push({ name, t: ts - t0 });
});
const now = () => (frames.length ? frames[frames.length - 1].t : 0);
const W = (ms) => p.waitForTimeout(ms);
const keep = () => p.evaluate(() => { if (window.__keep) return; window.__keep = 1; const d = document.createElement('div'); d.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;opacity:.01;z-index:999999;pointer-events:none'; document.body.appendChild(d); let x = 0; setInterval(() => { d.style.background = (x++ % 2) ? '#000' : '#010101'; }, 33); });
async function startRec() { await keep(); rec = true; await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: 1080, maxHeight: 1920 }); await W(250); }
async function stopRec() { await cdp.send('Page.stopScreencast'); rec = false; }
// parça: yazı ekranda kalırken kaydedilen görüntü
async function seg(cap, fn, opt = {}) { await W(40); const s = now(); await fn(); await W(40); segs.push({ s, e: now(), cap, ...opt }); }
const ev = (type) => events.push({ t: now(), type });
const hideNotifs = () => p.evaluate(() => document.querySelectorAll('.headsup').forEach((n) => n.remove()));

async function boot(n, { evidence = false } = {}) {
  if (rec) await stopRec();
  await p.goto('http://localhost:8765');
  await p.evaluate((id) => { localStorage.clear(); localStorage.setItem('sonkare.fast', '1'); localStorage.setItem('sonkare.settings.v1', JSON.stringify({ lang: 'tr', intro: false })); localStorage.setItem('sonkare.case', String(id)); const pr = {}; for (let i = 1; i < id; i++) pr[i] = { score: 90, rank: 'x' }; localStorage.setItem('sonkare.progress', JSON.stringify(pr)); sessionStorage.setItem('sonkare.auto', '1'); }, n);
  await p.reload(); await W(1300);
  await p.click('.brief .tbtn'); await W(1300);
  if (evidence) {
    const D = await load(n);
    await p.evaluate((ev) => { const k = Object.keys(localStorage).find((x) => x.startsWith('sonkare.save')); const s = JSON.parse(localStorage.getItem(k)); s.evidence = ev; s.unlocked = true; localStorage.setItem(k, JSON.stringify(s)); sessionStorage.setItem('sonkare.auto', '1'); }, Object.keys(D.EVIDENCE));
    await p.reload(); await W(1500);
  }
  await startRec();
}
async function openLock() { await p.click('.lock-layer'); await W(650); }
async function pin(code, gap = 300) { for (const k of code) { await p.click(`.pinpad [data-k="${k}"]`); ev('tap'); await W(gap); } }
async function pattern(code, stepMs = 180) {
  const c = await p.$$eval('.pat-grid [data-p]', (xs) => xs.map((x) => { const r = x.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }));
  const pt = (k) => c[+k - 1];
  await p.mouse.move(...pt(code[0])); await p.mouse.down(); ev('tap');
  for (let i = 1; i < code.length; i++) {
    const [x0, y0] = pt(code[i - 1]), [x1, y1] = pt(code[i]);
    for (let s = 1; s <= 8; s++) { await p.mouse.move(x0 + (x1 - x0) * s / 8, y0 + (y1 - y0) * s / 8); await W(stepMs / 8); }
    ev('tick');
  }
  await p.mouse.up();
}
async function word(w, gap = 170) { const f = await p.$('.word-f input'); await f.click(); for (const ch of w) { await p.keyboard.type(ch); ev('tick'); await W(gap); } await p.keyboard.press('Enter'); }
async function app(a) { await p.click(`#home [data-app="${a}"]`); ev('tap'); await W(700); }
async function home() { await p.click('[data-nav=home]'); await W(450); }
async function back() { await p.click('[data-nav=back]'); await W(400); }
async function scroll(px = 700, ms = 1600, sel = '.appwin') {
  await p.evaluate(async ([px, ms, sel]) => {
    const root = document.querySelector(sel) || document.body;
    const el = [root, ...root.querySelectorAll('*')].filter((e) => e.scrollHeight > e.clientHeight + 40 && /(auto|scroll)/.test(getComputedStyle(e).overflowY)).sort((a, b) => b.clientHeight - a.clientHeight)[0];
    if (!el) return; const st = el.scrollTop, n = Math.round(ms / 33);
    for (let i = 1; i <= n; i++) { const k = i / n; el.scrollTop = st + px * (k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2); await new Promise((r) => setTimeout(r, 33)); }
  }, [px, ms, sel]);
}
async function scrollTop(sel = '.appwin') { await p.evaluate((sel) => { const root = document.querySelector(sel); if (!root) return; [root, ...root.querySelectorAll('*')].forEach((e) => { if (e.scrollHeight > e.clientHeight) e.scrollTop = 0; }); }, sel); }
async function caseTab(t) { await p.evaluate(() => document.querySelector('#case-tab')?.classList.remove('hidden-tab')); if (!(await p.$('#casefile.open, #casefile.show'))) { await p.click('#case-tab'); await W(500); } await p.click(`[data-t=${t}]`); ev('tap'); await W(400); }

const S = {
  // 1) Desen kilidi
  async desen() {
    const D = await load(3); await boot(3);
    await seg('Kurbanın telefonu<br><b>desenle kilitli.</b>', async () => { ev('vibrate'); await W(2600); });
    await openLock();
    await seg('Deseni<br><b>çözebilir misin?</b>', async () => { await W(500); await pattern('1235', 160); await W(900); await pattern(D.CASE.victim.pin, 230); await W(1300); ev('unlock'); });
    await seg('Açıldı.<br><b>Her şey burada.</b>', async () => { await W(700); await app('chat'); await p.click(`[data-c="${D.CHATS[0].id}"]`); await W(700); await scroll(-500, 1500); await W(400); });
    await home();
    await seg('Kimse bunu<br><b>görmemeliydi.</b>', async () => { await app('mail'); await p.click(`[data-m="${D.MAILS[0].id}"]`); ev('tap'); await W(1700); await scroll(300, 900); });
    await home(); await hideNotifs();
    await seg('<b>Katil hâlâ aramızda.</b>', async () => { await caseTab('suspects'); await W(2300); }, { hit: true });
  },
  // 2) Kelime şifresi
  async kelime() {
    const D = await load(5); await boot(5);
    await seg('Bu telefonun şifresi<br><b>bir kelime.</b>', async () => { ev('vibrate'); await W(2500); });
    await openLock();
    await seg('İlk tahmin...<br><b>yanlış.</b>', async () => { await W(300); await word('DENIZ', 200); await W(200); ev('error'); await W(1300); });
    await seg('İpucu hep<br><b>gözünün önündeydi.</b>', async () => { await p.fill('.word-f input', ''); await word(D.CASE.victim.pin.toUpperCase(), 190); await W(1500); ev('unlock'); });
    await seg('Fotoğraflar<br><b>konuşuyor.</b>', async () => { await app('gallery'); await W(1500); });
    await seg('Sen fark edebilecek<br><b>misin?</b>', async () => { await p.click('.gal-grid [data-i="1"]'); ev('tap'); await W(2700); }, { hit: true });
  },
  // 3) Katil kim? (yorum)
  async katilkim() {
    const D = await load(12); await boot(12, { evidence: true });
    await seg('4 şüpheli.<br><b>1 katil.</b>', async () => { await caseTab('suspects'); await W(900); await scroll(450, 2200, '#casefile'); await W(300); });
    await seg('Herkesin bir<br><b>bahanesi var.</b>', async () => { await caseTab('evidence'); await W(400); await scroll(900, 2400, '#casefile'); });
    await seg('Ama saatler<br><b>yalan söylemez.</b>', async () => { await caseTab('timeline'); await W(400); await scroll(700, 2400, '#casefile'); });
    await seg('Sence katil kim?<br><b>Yorumlara yaz ↓</b>', async () => { await caseTab('accuse'); await W(3400); }, { hit: true });
  },
  // 4) Ses kaydı
  async seskaydi() {
    const D = await load(10); await boot(10);
    await seg('Kurban ölmeden önce<br><b>bir ses kaydı aldı.</b>', async () => { ev('vibrate'); await W(1200); await openLock(); await pin(D.CASE.victim.pin, 200); await W(1000); ev('unlock'); });
    await seg('Kayıtta<br><b>ne var?</b>', async () => { await app('voice'); await W(500); await p.click('[data-r="0"]'); ev('tap'); await W(700); await p.click('.player .big'); ev('tap'); await W(3000); });
    await back(); await home();
    await seg('Arama kayıtları<br><b>başka bir şey söylüyor.</b>', async () => { await app('phone').catch(() => app('calls')); await W(2600); });
    await home();
    await seg('Her kayıt<br><b>bir delil.</b>', async () => { await app('sms').catch(() => app('chat')); await W(800); await p.click('[data-s], [data-c]').catch(() => {}); ev('tap'); await W(2000); }, { hit: true });
  },
  // 5) Yanlış suçlama
  async yanlis() {
    const D = await load(2); await boot(2, { evidence: true });
    const wrong = D.ACCUSE.who.map((x) => x.id || x).find((x) => x !== D.ACCUSE.answer.who && x !== 'accident');
    await seg('Herkes onun yaptığını<br><b>düşündü.</b>', async () => { await caseTab('accuse'); await W(600); await p.click(`[data-g=who][data-id="${wrong}"]`); ev('tap'); await W(500); await p.click(`[data-g=why][data-id="${D.ACCUSE.answer.why}"]`); ev('tap'); await W(900); await p.click('#do-accuse'); ev('tap'); await W(1300); });
    await seg('Savcının sabrı<br><b>tükeniyor...</b>', async () => {
      for (let i = 0; i < 4; i++) {
        const done = await p.$('#ending.show, #ending.open'); if (done) break;
        const ids = await p.$$eval('.pk[data-id]', (xs) => xs.map((x) => x.dataset.id));
        const c = D.ACCUSE.claims[0]; const bad = ids.find((x) => !c.ok.includes(x)) || ids[0];
        if (!bad) break;
        await p.click(`.pk[data-id="${bad}"]`); await W(350); await p.click('[data-a=present]'); ev('error'); await W(1500);
        const nx = await p.$('[data-a=next]'); if (nx && await nx.isVisible()) { await nx.click(); await W(500); }
      }
    });
    await seg('<b>Yanlış kişi.</b>', async () => { await W(2800); }, { hit: true });
    await seg('Gerçek katil<br><b>hâlâ dışarıda.</b>', async () => { await scroll(500, 2000, '#ending'); });
  },
  // 6) 30 dava montajı
  async otuz() {
    const list = [1, 3, 5, 7, 9, 11, 13, 15, 18, 21, 24, 27, 30];
    const caps = ['<b>30 dava.</b>', '<b>30 farklı telefon.</b>', '<b>30 farklı katil.</b>'];
    for (const [i, n] of list.entries()) {
      await boot(n);
      await seg(caps[Math.min(2, Math.floor(i / (list.length / 3)))], async () => { if (i === 0) ev('vibrate'); await W(620); }, { flash: true });
    }
    const D = await load(30); await boot(30);
    await openLock();
    await seg('Sonuncusu<br><b>en zoru.</b>', async () => { await word(D.CASE.victim.pin.toUpperCase(), 150); await W(1500); ev('unlock'); }, { hit: true });
  },
  // 7) Sosyal medya + bulut
  async bulut() {
    const D = await load(19); await boot(19);
    await openLock(); await pin(D.CASE.victim.pin, 120); await W(1100);
    await seg('Sosyal medyada<br><b>her şey mükemmel.</b>', async () => { await app('kare'); await W(800); await p.click('[data-s="0"]'); ev('tap'); await W(2200); });
    await back(); await home();
    await seg('Ama bulutta<br><b>gizli bir hesap var.</b>', async () => { await app('cloud'); await W(600); for (const k of D.CLOUD.code) { await p.click(`.cloud-login [data-k="${k}"]`); ev('tap'); await W(230); } await W(1300); ev('unlock'); });
    await seg('Silinen fotoğraflar<br><b>geri geldi.</b>', async () => { await scroll(500, 2200); await W(300); });
    await home(); await hideNotifs();
    await seg('Gerçeği<br><b>sen ortaya çıkar.</b>', async () => { await caseTab('suspects'); await W(2500); }, { hit: true });
  },
};
try { await S[NAME](); } finally {
  if (rec) await stopRec();
  fs.writeFileSync(OUT + '/spec.json', JSON.stringify({ frames, segs, events }, null, 1));
  console.log(NAME, frames.length, 'kare', segs.map((s) => (s.e - s.s).toFixed(1)).join(' '));
  await b.close();
}
