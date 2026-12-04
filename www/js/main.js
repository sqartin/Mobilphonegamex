import { CASE, EVIDENCE, HINTS, ACCUSE } from './data.js';
import { art } from './art.js';
import { IC } from './icons.js';
import { initAudio, sfx, vibrate, startRain, setRain, stopRain, setMuted, isMuted } from './audio.js';
import { APPS, HOME_ORDER, DOCK_ORDER } from './apps.js';

const $ = (s, r = document) => r.querySelector(s);
const SAVE_KEY = 'sonkare.save.v1';

// ---------------- Durum ----------------
export const state = {
  evidence: [],
  unlocked: false,
  hint: 0,
  seen: {},
  started: false,
  solved: false,
};

function load() {
  try { Object.assign(state, JSON.parse(localStorage.getItem(SAVE_KEY)) || {}); } catch (e) { /* bozuk kayıt */ }
}
export function save() { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); }
function reset() { localStorage.removeItem(SAVE_KEY); Object.assign(state, { evidence: [], unlocked: false, hint: 0, seen: {}, started: false, solved: false }); }

export const hasEv = (id) => state.evidence.includes(id);

export function evBtn(id, { mini = false } = {}) {
  const got = hasEv(id);
  if (mini) return `<button class="evmini ${got ? 'got' : ''}" data-ev="${id}" aria-label="${got ? 'Dosyada' : 'Dosyaya ekle'}">${got ? IC.bookmarkF : IC.bookmark}</button>`;
  return `<button class="evb ${got ? 'got' : ''}" data-ev="${id}">${got ? IC.bookmarkF + 'Dosyada' : IC.bookmark + 'Dosyaya ekle'}</button>`;
}

export function addEvidence(id) {
  if (!EVIDENCE[id]) return;
  if (hasEv(id)) { toast(EVIDENCE[id].title, 'os', 1600, 'Zaten dosyada'); return; }
  state.evidence.push(id); save();
  sfx.evidence(); vibrate(40);
  toast(EVIDENCE[id].title, 'ev', 2400, 'Dosyaya eklendi');
  document.querySelectorAll(`[data-ev="${id}"]`).forEach((b) => {
    b.classList.add('got');
    b.innerHTML = b.classList.contains('evmini') ? IC.bookmarkF : IC.bookmarkF + 'Dosyada';
  });
  updateCount(true);
  // iki delil birbirine bağlanınca kısa bir not
  const pairs = [
    [['umbrella_photo', 'umbrella_post'], 'Bulanık fotoğraftaki şemsiye Ece\'nin şemsiyesi.'],
    [['raw_original', 'contest_win'], 'Ödül alan fotoğrafın ham dosyası Deniz\'de. Fotoğrafı Deniz çekmiş.'],
    [['ece_story', 'location'], 'Ece evde olduğunu söylüyor ama konumu 23:36\'da Deniz\'in binasında.'],
    [['kerem_story', 'kerem_left'], 'Kerem 22:52\'de gitmiş, 23:34\'te Beşiktaş\'ta. Ölüm saatinde orada değil.'],
    [['deleted_msgs', 'spare_key'], 'Ece\'de yedek anahtar varmış, geleceğini de yazmış.'],
  ];
  for (const [ids, line] of pairs) {
    if (ids.includes(id) && ids.every(hasEv)) setTimeout(() => toast(line, 'note', 4200), 1400);
  }
  if (state.evidence.length === 5) setTimeout(() => toast('Savcıya gidebilecek kadar delil var. Dosya > Suçla.', 'note', 4000), 3000);
}

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-ev]');
  if (b) { e.stopPropagation(); addEvidence(b.dataset.ev, b); }
}, true);

function updateCount(bump) {
  const c = $('#ev-count');
  c.textContent = state.evidence.length;
  if (bump) { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }
}

// ---------------- Toast ----------------
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
export function toast(text, type = 'os', ms = 2400, label) {
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  const k = label || (type === 'note' ? 'Not' : '');
  t.innerHTML = (k ? `<span class="k">${k}</span>` : '') + esc(text);
  $('#toasts').appendChild(t);
  const all = $('#toasts').children;
  if (all.length > 2) all[0].remove();
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 350); }, ms);
}

// ---------------- Saat ----------------
const startClock = Date.now();
export function nowStr() {
  const mins = 14 + Math.floor((Date.now() - startClock) / 60000);
  return `02:${String(mins % 60).padStart(2, '0')}`;
}
setInterval(() => { $('#sb-time').textContent = nowStr(); const lc = $('.lock-clock .t'); if (lc) lc.textContent = nowStr(); }, 5000);

// ---------------- Başlık ekranı ----------------
function showTitle() {
  const el = $('#title-screen');
  const has = state.started;
  el.innerHTML = `
    <div class="bg">${art('sceneStreet')}</div><div class="shade"></div>
    <button class="sound-t" aria-label="Sesi aç/kapat">${isMuted() ? IC.mute : IC.volume}</button>
    <div class="title-inner">
      <h1>Son Kare</h1>
      <p>Deniz Aras merdivenden düşüp öldü. Herkes kaza diyor. Telefonu sende.</p>
      <div class="btns">
        ${has ? `<button class="tbtn" data-a="cont">Devam et <small>${state.evidence.length} delil</small></button>` : ''}
        <button class="tbtn ${has ? 'alt' : ''}" data-a="new">${has ? 'Yeniden başla' : 'Başla'}</button>
      </div>
    </div>`;
  el.classList.add('on');
  el.querySelector('.sound-t').onclick = (e) => { setMuted(!isMuted()); e.currentTarget.innerHTML = isMuted() ? IC.mute : IC.volume; };
  el.querySelectorAll('[data-a]').forEach((b) => b.onclick = () => {
    initAudio(); sfx.tap();
    if (b.dataset.a === 'new') { reset(); state.started = true; save(); el.classList.remove('on'); playIntro(); }
    else { el.classList.remove('on'); startRain(); setRain(0.05); enterPhone(); }
  });
}

// ---------------- Giriş sahnesi ----------------
const INTRO = [
  { art: 'sceneStreet', ts: '23 Kasım, 02:04 · Moda, Kadıköy', tx: ['Moda Caddesi 41.', 'Gece yarısından beri yağmur yağıyor.'] },
  { art: 'sceneStairs', ts: '3. kat sahanlığı', tx: ['Deniz Aras, 28 yaşında, fotoğrafçı.', 'Alt kattaki komşu onu 00:10\'da merdivende buldu.'] },
  { art: 'sceneStairs', ts: 'İlk inceleme', tx: ['Ekip kaza olduğunu düşünüyor: basamaklar ıslak, ayakkabısının topuğu kırık.', 'Ama bileklerinde biri sıkıca tutmuş gibi morluklar var.'], pan: true },
  { art: 'scenePhone', ts: '02:11', tx: ['Telefonu kaloriferin arkasında bulundu.', 'Ekranı çatlak, şarjı %14.'] },
  { art: 'scenePhone', ts: 'Savcılık', tx: ['Savcı sabah dosyayı kaza olarak kapatacak.', 'O zamana kadar telefon sende.'], pan: true },
];

function playIntro() {
  const el = $('#intro');
  el.innerHTML = `${INTRO.map((s, i) => `<div class="scene" data-i="${i}"><div class="art ${s.pan ? 'pan-l' : ''}">${art(s.art)}</div><div class="vignette"></div></div>`).join('')}
    <div class="letterbox top"></div><div class="letterbox bot"></div>
    <div class="subtitle"><div class="ts"></div><div class="tx"></div></div>
    <button class="skip">Geç</button>
    <div class="tap-next">Devam etmek için dokun</div>
    <div class="bag"><div class="pkg"><div class="ph"><span>02:14</span></div></div></div>`;
  el.classList.add('on');
  startRain(); sfx.siren();
  setTimeout(() => el.classList.add('bars'), 100);

  let i = -1, done = false, timers = [];
  const ts = $('.subtitle .ts', el), tx = $('.subtitle .tx', el);
  const clear = () => { timers.forEach(clearTimeout); timers = []; };
  const showAll = () => { clear(); tx.querySelectorAll('span').forEach((s) => s.classList.add('on')); };
  const next = () => {
    if (done) return;
    const pending = tx.querySelector('span:not(.on)');
    if (pending) { showAll(); return; }
    i++;
    if (i >= INTRO.length) return finish();
    el.querySelectorAll('.scene').forEach((s) => s.classList.toggle('on', +s.dataset.i === i));
    ts.textContent = INTRO[i].ts;
    tx.innerHTML = INTRO[i].tx.map((l) => `<span>${l} </span>`).join('');
    if (i === 1) sfx.heartbeat();
    if (i === 3) { sfx.thud(); vibrate(60); }
    tx.querySelectorAll('span').forEach((s, k) => timers.push(setTimeout(() => s.classList.add('on'), 600 + k * 1300)));
  };
  const finish = () => {
    if (done) return; done = true; clear();
    $('.bag', el).classList.add('on');
    setRain(0.05);
    setTimeout(() => {
      el.style.transition = 'opacity .8s'; el.style.opacity = '0';
      setTimeout(() => { el.classList.remove('on'); el.style.opacity = ''; el.innerHTML = ''; enterPhone(true); }, 800);
    }, 3000);
  };
  el.onclick = (e) => { if (e.target.closest('.skip')) { finish(); return; } next(); };
  setTimeout(next, 900);
}

// ---------------- Telefon ----------------
function enterPhone(first) {
  $('#case-tab').classList.remove('hidden-tab');
  updateCount();
  if (state.unlocked) { $('#lock').style.display = 'none'; $('#navbar').classList.remove('locked'); buildHome(true); }
  else { buildHome(false); buildLock(); }
  if (first) setTimeout(() => !state.unlocked && toast('Telefon kilitli. Şifre için sağ alttaki dosyaya bak.', 'note', 4500), 1600);
}

function buildLock() {
  const el = $('#lock');
  el.style.display = '';
  el.className = '';
  $('#navbar').classList.add('locked');
  const n = (ic, color, who, text, t) => `<div class="lnotif"><div class="ic" style="background:${color}">${ic}</div><div><b>${who}</b><span>${text}</span></div><small>${t}</small></div>`;
  el.innerHTML = `<div class="wall">${art('wallpaper')}</div>
    <div class="lock-layer">
      <div class="lock-clock"><div class="t">${nowStr()}</div><div class="d">Pazartesi, 23 Kasım</div></div>
      <div class="lock-notifs">
        ${n(IC.chat, '#2BAA72', 'Kerem (3)', 'seni hâlâ seviyorum', '23:56')}
        ${n(IC.chat, '#2BAA72', 'Ece 💛 (2)', 'yarın konuşalım mı ❤️', '23:52')}
        ${n(IC.chat, '#2BAA72', 'Moda 41 Yönetim (4)', 'Haluk Bey: Deniz Hanım merdivende yatıyor…', '00:10')}
      </div>
      <div class="lock-hint"><svg class="chev" viewBox="0 0 24 24"><path d="M6 15l6-6 6 6" fill="none" stroke="#fff" stroke-width="2"/></svg>Kilidi açmak için yukarı kaydır</div>
    </div>
    <div class="pinpad">
      <div class="lbl">PIN'i girin</div>
      <div class="dots"><i></i><i></i><i></i><i></i></div>
      <div class="keys">${[['1', ''], ['2', 'ABC'], ['3', 'DEF'], ['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO'], ['7', 'PQRS'], ['8', 'TUV'], ['9', 'WXYZ']].map(([k, s]) => `<button data-k="${k}">${k}<small>${s || '&nbsp;'}</small></button>`).join('')}
        <button class="ghost" data-k="cancel">İptal</button><button data-k="0">0<small>+</small></button><button class="ghost" data-k="del">Sil</button></div>
      <div class="att"></div>
    </div>`;
  const layer = el.querySelector('.lock-layer');
  let pin = '', fails = 0;
  const toPin = () => {
    if (el.classList.contains('pinmode')) return;
    layer.style.transition = 'transform .35s cubic-bezier(.2,.8,.2,1), opacity .3s';
    layer.style.transform = 'translateY(-40%)'; layer.style.opacity = '0'; layer.style.pointerEvents = 'none';
    el.classList.add('pinmode'); sfx.open();
  };
  const toLock = () => {
    el.classList.remove('pinmode');
    layer.style.transition = 'transform .4s cubic-bezier(.2,.8,.2,1), opacity .3s';
    layer.style.transform = ''; layer.style.opacity = ''; layer.style.pointerEvents = '';
  };
  // parmağı takip eden yukarı kaydırma
  let drag = null;
  layer.addEventListener('pointerdown', (e) => {
    drag = { y: e.clientY, t: e.timeStamp, dy: 0 };
    layer.style.transition = 'none';
    layer.setPointerCapture(e.pointerId);
  });
  layer.addEventListener('pointermove', (e) => {
    if (!drag) return;
    drag.dy = Math.min(0, e.clientY - drag.y);
    const h = el.clientHeight;
    layer.style.transform = `translateY(${drag.dy}px)`;
    layer.style.opacity = String(1 + drag.dy / (h * 0.45));
    el.querySelector('.wall').style.filter = `blur(${Math.min(14, -drag.dy / 20)}px) brightness(${1 - Math.min(0.45, -drag.dy / 800)})`;
  });
  const end = (e) => {
    if (!drag) return;
    const { dy, t } = drag; drag = null;
    const v = dy / Math.max(1, e.timeStamp - t);
    el.querySelector('.wall').style.filter = '';
    if (dy < -el.clientHeight * 0.18 || v < -0.5 || Math.abs(dy) < 6) toPin(); else toLock();
  };
  layer.addEventListener('pointerup', end);
  layer.addEventListener('pointercancel', end);
  const dots = el.querySelectorAll('.dots i');
  const draw = () => dots.forEach((d, i) => d.classList.toggle('on', i < pin.length));
  el.querySelectorAll('[data-k]').forEach((b) => b.onclick = () => {
    const k = b.dataset.k; sfx.key(); vibrate(8);
    if (k === 'cancel') { toLock(); pin = ''; draw(); return; }
    if (k === 'del') { pin = pin.slice(0, -1); draw(); return; }
    if (pin.length >= 4) return;
    pin += k; draw();
    if (pin.length === 4) setTimeout(() => {
      if (pin === CASE.victim.pin) unlock();
      else {
        fails++; sfx.error(); vibrate(120);
        const d = el.querySelector('.dots'); d.classList.remove('shake'); void d.offsetWidth; d.classList.add('shake');
        el.querySelector('.att').textContent = `Yanlış PIN (${fails})`;
        pin = ''; setTimeout(draw, 300);
        if (fails === 3) toast('Dört haneli bir tarih olabilir. Dosyadaki kurban bilgilerine bak.', 'note', 4600);
        if (fails === 6) toast('Annesinin doğum günü 14 Mart. Gün ve ay: 1403.', 'note', 5000);
      }
    }, 180);
  });
}

function unlock() {
  sfx.unlock(); vibrate(30);
  state.unlocked = true; save();
  const el = $('#lock');
  el.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(-8%) scale(1.04)', opacity: 0 }], { duration: 520, easing: 'cubic-bezier(.4,0,.2,1)' }).onfinish = () => { el.style.display = 'none'; };
  $('#navbar').classList.remove('locked');
  buildHome(true);
  setTimeout(() => toast('Önemli gördüğün mesajı, fotoğrafı ya da kaydı yanındaki işaret simgesiyle dosyaya ekle.', 'note', 5200), 900);
}

// ---------------- Ana ekran ----------------
function iconHTML(id) {
  const a = APPS[id];
  const badge = a.badge && !state.seen[id] ? `<span class="badge">${a.badge}</span>` : '';
  return `<button class="app-ic" data-app="${id}" aria-label="${a.name}"><span class="sq" style="background:${a.bg};color:${a.fg || '#fff'}">${a.icon}</span>${badge}<span class="lbl">${a.name}</span></button>`;
}

function buildHome(animate) {
  const el = $('#home');
  el.innerHTML = `<div class="wall">${art('wallpaper')}</div>
    <div class="home-inner ${animate ? 'enter' : ''}">
      <div class="widget"><div class="wt">${nowStr()}</div><div class="wd">Pzt 23 Kasım · ${IC.weather} 9° Kadıköy, yağmurlu</div></div>
      <div class="grid">${HOME_ORDER.map(iconHTML).join('')}</div>
      <div class="dock">${DOCK_ORDER.map(iconHTML).join('')}</div>
    </div>`;
  if (animate) el.querySelectorAll('.app-ic').forEach((b, i) => { b.style.animationDelay = `${0.15 + i * 0.03}s`; });
  el.querySelectorAll('[data-app]').forEach((b) => b.onclick = () => openApp(b.dataset.app, b));
  setInterval(() => { const w = el.querySelector('.wt'); if (w) w.textContent = nowStr(); }, 5000);
}

// ---------------- Uygulama yöneticisi ----------------
let current = null; // { id, win, pages: [], origin }
const recents = [];

function makeCtx(appRec) {
  const ctx = {
    app: appRec,
    push(build, opts = {}) {
      const pg = document.createElement('div');
      pg.className = 'page';
      appRec.win.appendChild(pg);
      const prev = appRec.pages[appRec.pages.length - 1];
      const cleanup = build(pg, ctx) || null;
      appRec.pages.push({ el: pg, cleanup, onBack: null });
      if (prev && !opts.instant) {
        pg.classList.add('slide-in'); prev.el.classList.remove('over'); prev.el.classList.add('under');
        sfx.open();
      }
      return pg;
    },
    pop() {
      if (appRec.pages.length <= 1) { closeApp(); return; }
      const top = appRec.pages.pop();
      const prev = appRec.pages[appRec.pages.length - 1];
      top.cleanup && top.cleanup();
      top.el.classList.remove('slide-in'); top.el.classList.add('slide-out');
      prev.el.classList.remove('under'); prev.el.classList.add('over');
      setTimeout(() => top.el.remove(), 300);
      sfx.close();
    },
    setBack(fn) { appRec.pages[appRec.pages.length - 1].onBack = fn; },
    close: () => closeApp(),
    goApp: (id) => { closeApp(true); setTimeout(() => openApp(id, null), 50); },
  };
  return ctx;
}

export function openApp(id, fromEl) {
  if (current) closeApp(true);
  const a = APPS[id];
  if (!a) return;
  sfx.tap(); vibrate(10);
  if (!state.seen[id]) { state.seen[id] = true; save(); const b = fromEl?.querySelector('.badge'); b && b.remove(); }
  const win = document.createElement('div');
  win.className = `appwin app-${id}`;
  $('#apps').appendChild(win);
  const rec = { id, win, pages: [], origin: fromEl };
  current = rec;
  const ctx = makeCtx(rec);
  ctx.push(a.render, { instant: true });
  $('#statusbar').classList.toggle('dark-text', !!a.lightStatus);
  $('#home').classList.add('behind');

  // ikondan büyüme animasyonu
  const scr = $('#screen').getBoundingClientRect();
  let ox = scr.width / 2, oy = scr.height / 2;
  if (fromEl) { const r = fromEl.querySelector('.sq')?.getBoundingClientRect() || fromEl.getBoundingClientRect(); ox = r.left + r.width / 2 - scr.left; oy = r.top + r.height / 2 - scr.top; }
  win.style.transformOrigin = `${ox}px ${oy}px`;
  win.animate([
    { transform: 'scale(.12)', opacity: 0, borderRadius: '60px' },
    { transform: 'scale(1)', opacity: 1, borderRadius: '0px' },
  ], { duration: 420, easing: 'cubic-bezier(.2,.9,.25,1)' });
  sfx.open();
  const i = recents.indexOf(id); if (i >= 0) recents.splice(i, 1); recents.unshift(id);
}

export function closeApp(instant) {
  if (!current) return;
  const rec = current; current = null;
  rec.pages.forEach((p) => p.cleanup && p.cleanup());
  $('#home').classList.remove('behind');
  $('#statusbar').classList.remove('dark-text');
  if (instant) { rec.win.remove(); return; }
  sfx.close();
  const an = rec.win.animate([
    { transform: 'scale(1)', opacity: 1, borderRadius: '0px' },
    { transform: 'scale(.12)', opacity: 0, borderRadius: '60px' },
  ], { duration: 340, easing: 'cubic-bezier(.4,0,.6,1)' });
  an.onfinish = () => rec.win.remove();
}

function back() {
  if ($('#casefile').classList.contains('on')) { closeCase(); return; }
  if ($('#recents').classList.contains('on')) { hideRecents(); return; }
  if (!current) return;
  const top = current.pages[current.pages.length - 1];
  if (top.onBack && top.onBack() === true) return;
  makeCtx(current).pop();
}

function showRecents() {
  const el = $('#recents');
  if (!recents.length) { toast('Son kullanılan uygulama yok', 'os', 1400); return; }
  el.innerHTML = recents.map((id) => `<div class="rcard" data-app="${id}"><header><span class="sq" style="background:${APPS[id].bg};color:${APPS[id].fg || '#fff'}">${APPS[id].icon}</span>${APPS[id].name}</header><div class="body">Açmak için dokun</div></div>`).join('');
  el.classList.add('on');
  el.querySelectorAll('.rcard').forEach((c) => c.onclick = (e) => { e.stopPropagation(); hideRecents(); openApp(c.dataset.app, null); });
  el.onclick = hideRecents;
}
function hideRecents() { $('#recents').classList.remove('on'); }

$('#navbar').addEventListener('click', (e) => {
  const b = e.target.closest('[data-nav]'); if (!b) return;
  vibrate(8);
  const n = b.dataset.nav;
  if (n === 'back') back();
  if (n === 'home') { hideRecents(); closeApp(); }
  if (n === 'recents') { if ($('#recents').classList.contains('on')) hideRecents(); else showRecents(); }
});
// Android donanım geri tuşu (Capacitor)
document.addEventListener('backbutton', back);
try { window.Capacitor?.Plugins?.App?.addListener('backButton', back); } catch (e) { /* yok */ }

// ---------------- Vaka dosyası ----------------
let caseTab = 'victim';
let accuse = { who: null, why: null, proof: [] };

function openCase(tab) {
  initAudio();
  if (tab) caseTab = tab;
  const el = $('#casefile');
  el.innerHTML = `<div class="shade"></div><div class="folder" role="dialog" aria-label="Vaka dosyası">
    <header><div class="top"><div><div class="no">Dosya 2026/1123</div><h2>Deniz Aras</h2></div><button class="x" aria-label="Kapat">${IC.close}</button></div>
    <div class="ftabs">${[['victim', 'Kurban'], ['suspects', 'Şüpheliler'], ['evidence', `Deliller ${state.evidence.length}`], ['timeline', 'Zaman çizelgesi'], ['hint', 'İpucu'], ['accuse', 'Suçla']].map(([k, l]) => `<button data-t="${k}" class="${caseTab === k ? 'on' : ''}">${l}</button>`).join('')}</div></header>
    <div class="fbody"></div></div>`;
  el.classList.add('on'); el.setAttribute('aria-hidden', 'false');
  sfx.open();
  el.querySelector('.shade').onclick = closeCase;
  el.querySelector('.x').onclick = closeCase;
  el.querySelectorAll('[data-t]').forEach((b) => b.onclick = () => { caseTab = b.dataset.t; sfx.tap(); el.querySelectorAll('[data-t]').forEach((x) => x.classList.toggle('on', x === b)); b.scrollIntoView({ inline: 'nearest', block: 'nearest' }); renderCase(); });
  renderCase();
}
function closeCase() { const el = $('#casefile'); el.classList.remove('on'); el.setAttribute('aria-hidden', 'true'); sfx.close(); }
$('#case-tab').onclick = () => openCase();

function renderCase() {
  const body = $('#casefile .fbody');
  body.scrollTop = 0;
  const v = CASE.victim;
  if (caseTab === 'victim') {
    body.innerHTML = `<div class="victim"><div class="ph">D</div><div><b>${v.name}, ${v.age}</b><span class="muted">${v.job}</span></div></div>
      <dl><dt>Adres</dt><dd>${v.address}</dd><dt>Bulunduğu</dt><dd>${v.found}</dd><dt>Annesi</dt><dd>${v.mother}</dd></dl>
      <h3>Adli tıp ön raporu</h3><p>${v.coroner}</p>
      <h3>Telefon</h3><p>Kaloriferin arkasında bulundu. Ekranı çatlak, şarjı %14. Dört haneli PIN ile kilitli.</p>
      <h3>Nasıl oynanır</h3><p class="muted">Telefonda gez. Önemli bir mesajın, fotoğrafın ya da kaydın yanındaki işaret simgesine dokununca dosyaya eklenir. Yeterli delil toplayınca Suçla sekmesinden savcıya sun.</p>`;
  } else if (caseTab === 'suspects') {
    body.innerHTML = CASE.suspects.map((s) => {
      const alibi = Object.keys(EVIDENCE).some((k) => EVIDENCE[k].alibi === s.id && hasEv(k));
      return `<div class="sus"><div class="mug" style="background:${s.color}">${s.name[0]}</div><div><b>${s.name}</b><div class="r">${s.role}</div><div>${s.note}</div>${alibi ? '<span class="alibi">Mazereti doğrulandı</span>' : ''}</div></div>`;
    }).join('');
  } else if (caseTab === 'evidence') {
    body.innerHTML = state.evidence.length
      ? state.evidence.slice().reverse().map((id) => { const e = EVIDENCE[id]; return `<div class="evcard"><div class="tm">${e.time}</div><div><b>${e.title}</b><div class="nt">${e.note}</div><div class="src">${e.app}</div></div></div>`; }).join('')
      : '<p class="muted">Henüz delil yok. Telefonda önemli bir şey bulduğunda yanındaki işaret simgesine dokun.</p>';
  } else if (caseTab === 'timeline') {
    const MO = { Eyl: 9, Eki: 10, Kas: 11 };
    const ord = (t) => { const m = t.match(/(\d+) (\S+) (\d+):(\d+)/); if (!m) return 0; let d = +m[1]; const h = +m[3]; if (m[1] === '23' && h < 5) d = 22.9; return (MO[m[2]] || 0) * 1e6 + d * 1e4 + (h < 5 && d === 22.9 ? 2400 + h * 100 : h * 100) + +m[4]; };
    const items = state.evidence.filter((id) => EVIDENCE[id].time !== '—').map((id) => ({ t: EVIDENCE[id].time, l: EVIDENCE[id].title, k: EVIDENCE[id].key }));
    items.push({ t: '22 Kas 23:30', l: 'Adli tıp: ölüm saati 23:30 – 00:15', k: true, fixed: true });
    items.push({ t: '23 Kas 00:10', l: 'Haluk Sezer cesedi buluyor', fixed: true });
    items.sort((a, b) => ord(a.t) - ord(b.t));
    body.innerHTML = `<div class="tl">${items.map((x) => `<div class="it ${x.k ? 'k' : ''}"><div class="tm">${x.t}</div>${x.fixed ? `<span class="lk">${x.l}</span>` : x.l}</div>`).join('')}</div>
      ${state.evidence.length < 3 ? '<p class="muted">Delil ekledikçe burası dolacak.</p>' : ''}`;
  } else if (caseTab === 'hint') {
    const shown = HINTS.slice(0, state.hint);
    body.innerHTML = `${shown.map((h, i) => `<div class="hint-card"><span>İpucu ${i + 1}</span>${h}</div>`).join('') || '<p class="muted">Takılırsan buradan ipucu alabilirsin.</p>'}
      ${state.hint < HINTS.length ? '<button class="fbtn ghost" id="more-hint">İpucu göster</button>' : '<p class="muted">Bütün ipuçları açıldı.</p>'}`;
    const mh = $('#more-hint'); if (mh) mh.onclick = () => { state.hint++; save(); sfx.tap(); renderCase(); };
  } else if (caseTab === 'accuse') {
    renderAccuse(body);
  }
}

function renderAccuse(body) {
  const n = state.evidence.length;
  if (n < 5) {
    body.innerHTML = `<p>Savcıya gitmek için en az 5 delil gerekiyor. Şu an ${n} delilin var.</p><p class="muted">Henüz açmadığın uygulamalara bak.</p>`;
    return;
  }
  const ch = (group, list, sel) => `<div class="choices">${list.map((o) => `<button class="choice ${sel === o.id ? 'on' : ''}" data-g="${group}" data-id="${o.id}"><span class="box"></span>${o.label}</button>`).join('')}</div>`;
  body.innerHTML = `<p class="muted">Savcı kararını sunduğun delillere göre verecek. Tek hakkın var.</p>
    <h3>Deniz'in ölümünden kim sorumlu?</h3>${ch('who', ACCUSE.who, accuse.who)}
    <h3>Sebep</h3>${ch('why', ACCUSE.why, accuse.why)}
    <h3>En güçlü üç delilin (${accuse.proof.length}/3)</h3>
    <div class="choices">${state.evidence.map((id) => `<button class="choice ${accuse.proof.includes(id) ? 'on' : ''}" data-g="proof" data-id="${id}"><span class="box"></span><span>${EVIDENCE[id].title}<small>${EVIDENCE[id].app} · ${EVIDENCE[id].time}</small></span></button>`).join('')}</div>
    <button class="fbtn" id="do-accuse" ${accuse.who && accuse.why && accuse.proof.length === 3 ? '' : 'disabled'}>Savcıya sun</button>`;
  body.querySelectorAll('.choice').forEach((b) => b.onclick = () => {
    const g = b.dataset.g, id = b.dataset.id; sfx.key();
    if (g === 'proof') {
      const i = accuse.proof.indexOf(id);
      if (i >= 0) accuse.proof.splice(i, 1); else if (accuse.proof.length < 3) accuse.proof.push(id); else { toast('En fazla üç delil seçebilirsin.', 'os', 1600); return; }
    } else accuse[g] = accuse[g] === id ? null : id;
    const st = body.scrollTop; renderAccuse(body); body.scrollTop = st;
  });
  const go = $('#do-accuse');
  if (go) go.onclick = () => { closeCase(); setTimeout(() => showEnding(), 400); };
}

// ---------------- Final ----------------
function showEnding() {
  const whoOk = accuse.who === ACCUSE.answer.who;
  const whyOk = accuse.why === ACCUSE.answer.why;
  const keyN = accuse.proof.filter((id) => EVIDENCE[id].key).length;
  const el = $('#ending');
  let verdict, cls, title, paras, showArt = false;
  if (whoOk && whyOk && keyN >= 2) {
    verdict = 'Dava çözüldü'; cls = 'ok'; showArt = true;
    title = 'Ece Tunç sabah 09:40\'ta gözaltına alındı.';
    paras = [
      'Konum kaydını, şemsiye fotoğrafını ve ses kaydını görünce uzun süre konuşmadı. Sonra anlattı.',
      'Deniz\'i ikna etmeye gitmişti. Deniz\'in konuşmayı kaydettiğini fark edince telefonu almaya çalıştı, bileklerinden tuttu. Boğuşurken Deniz merdivenden düştü.',
      'Haluk Bey kapısını açtığında Ece karanlıkta telefonu arıyordu. Bulamadı; telefon kaloriferin arkasına kaymıştı. Koşarak indi. Eve gidince "uyumuşum" diye yazdı, konum paylaşımını kapattı, mesajlarını sildi.',
      'Jüri ödülü geri aldı. "Galata\'da Martı" bir ay sonra Erkmen Galeri\'de, Deniz Aras adıyla sergilendi.',
    ];
  } else if (whoOk) {
    verdict = 'Yetersiz delil'; cls = 'mid';
    title = 'Doğru kişi, ama savcı ikna olmadı.';
    paras = [
      whyOk ? 'Sebebi doğru buldun. Ama sunduğun deliller Ece\'nin o saatte binada olduğunu kanıtlamıyor.' : 'Ece\'den şüphelenmekte haklıydın, ama sebebi yanlış kurdun. Avukatı bunu hemen kullandı.',
      'Ece serbest bırakıldı. Telefona dönüp onu olay yerine bağlayan delilleri bulabilirsin.',
    ];
  } else {
    verdict = 'Yanlış sonuç'; cls = 'bad';
    const wrong = {
      kerem: 'Kerem gözaltına alındı. Ama Beşiktaş\'taki kameralar onu 23:00\'ten sonra karşı yakada gösteriyordu. İki gün sonra serbest bırakıldı.',
      haluk: 'Haluk Bey huysuz bir komşuydu ama düşme sesini duyup kapısını açan da oydu. Merdivenden koşarak inen birini gördüğünü anlattı.',
      murat: 'Murat Erkmen o gece bir sergi açılışındaydı. Üstelik Deniz\'e yardım etmeye çalışan tek kişiydi.',
      accident: 'Dosya kaza olarak kapandı. Deniz\'in fotoğrafı başka birinin adıyla sergilenmeye devam etti.',
    };
    title = accuse.who === 'accident' ? 'Dosya kapandı.' : 'Yanlış kişi.';
    paras = [wrong[accuse.who] || '', 'Telefona dönüp saatleri yeniden karşılaştırabilirsin.'];
  }
  const total = Object.keys(EVIDENCE).length, keys = Object.keys(EVIDENCE).filter((k) => EVIDENCE[k].key).length, keyFound = state.evidence.filter((k) => EVIDENCE[k].key).length;
  el.innerHTML = `<div class="end-inner"><div class="verdict ${cls}">${verdict}</div><h2>${title}</h2>
    ${showArt ? `<div class="end-art" style="animation-delay:.7s">${art('gull')}<div class="credit">Galata'da Martı · Fotoğraf: Deniz Aras</div></div>` : ''}
    ${paras.map((p, i) => `<p style="animation-delay:${0.9 + i * 0.4}s">${p}</p>`).join('')}
    <div class="score" style="animation-delay:${1.1 + paras.length * 0.4}s"><span>Bulunan delil</span><b>${state.evidence.length} / ${total}</b><span>Kilit delil</span><b>${keyFound} / ${keys}</b><span>Kullanılan ipucu</span><b>${state.hint}</b></div>
    ${cls === 'ok' ? '<button class="tbtn" data-a="title">Ana menü</button>' : '<button class="tbtn" data-a="retry">Telefona dön</button>'}
  </div>`;
  el.classList.add('on'); el.scrollTop = 0;
  if (cls === 'ok') { state.solved = true; save(); sfx.unlock(); stopRain(); } else { sfx.thud(); }
  el.querySelector('[data-a]').onclick = (e) => {
    sfx.tap(); el.classList.remove('on');
    accuse = { who: null, why: null, proof: [] };
    if (e.currentTarget.dataset.a === 'title') { closeApp(true); showTitle(); }
  };
}

// ---------------- Başlat ----------------
load();
updateCount();
$('#case-tab').classList.add('hidden-tab');
try { window.Capacitor?.Plugins?.StatusBar?.hide(); } catch (e) { /* tarayıcı */ }
showTitle();
