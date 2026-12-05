import { CASE, EVIDENCE, HINTS, ACCUSE } from './data.js';
import { art } from './art.js';
import { IC } from './icons.js';
import { initAudio, sfx, vibrate, startRain, setRain, stopRain } from './audio.js';
import { APPS, HOME_ORDER, DOCK_ORDER } from './apps.js';
import { playCinema, titleBackdrop } from './cinema.js';
import { startLive, stopLive, restoreLive, resetLive } from './live.js';
import { settings, t, LANG, applyBodyFlags } from './settings.js';
import { openSettings, openSheet, confirmSheet, closeTopOverlay, HOWTO, ABOUT } from './menu.js';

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
function reset() { localStorage.removeItem(SAVE_KEY); resetLive(); Object.assign(state, { evidence: [], unlocked: false, hint: 0, seen: {}, started: false, solved: false, fired: {}, live: {} }); }

export const hasEv = (id) => state.evidence.includes(id);

export function evBtn(id, { mini = false } = {}) {
  const got = hasEv(id);
  if (mini) return `<button class="evmini ${got ? 'got' : ''}" data-ev="${id}" aria-label="${got ? t('Dosyada') : t('Dosyaya ekle')}">${got ? IC.bookmarkF : IC.bookmark}</button>`;
  return `<button class="evb ${got ? 'got' : ''}" data-ev="${id}">${got ? IC.bookmarkF + t('Dosyada') : IC.bookmark + t('Dosyaya ekle')}</button>`;
}

export function addEvidence(id) {
  if (!EVIDENCE[id]) return;
  if (hasEv(id)) { toast(EVIDENCE[id].title, 'os', 1600, t('Zaten dosyada')); return; }
  state.evidence.push(id); save();
  sfx.evidence(); vibrate(40);
  toast(EVIDENCE[id].title, 'ev', 2400, t('Dosyaya eklendi'));
  document.querySelectorAll(`[data-ev="${id}"]`).forEach((b) => {
    b.classList.add('got');
    b.innerHTML = b.classList.contains('evmini') ? IC.bookmarkF : IC.bookmarkF + t('Dosyada');
  });
  updateCount(true);
  // iki delil birbirine bağlanınca kısa bir not
  const pairs = [
    [['umbrella_photo', 'umbrella_post'], t('Bulanık fotoğraftaki şemsiye Ece\'nin şemsiyesi.')],
    [['raw_original', 'contest_win'], t('Ödül alan fotoğrafın ham dosyası Deniz\'de. Fotoğrafı Deniz çekmiş.')],
    [['ece_story', 'location'], t('Ece evde olduğunu söylüyor ama konumu 23:36\'da Deniz\'in binasında.')],
    [['kerem_story', 'kerem_left'], t('Kerem 22:52\'de gitmiş, 23:34\'te Beşiktaş\'ta. Ölüm saatinde orada değil.')],
    [['deleted_msgs', 'spare_key'], t('Ece\'de yedek anahtar varmış, geleceğini de yazmış.')],
  ];
  for (const [ids, line] of pairs) {
    if (settings.guide && ids.includes(id) && ids.every(hasEv)) setTimeout(() => toast(line, 'note', 4200), 1400);
  }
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
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  const k = label || (type === 'note' ? t('Not') : '');
  el.innerHTML = (k ? `<span class="k">${k}</span>` : '') + esc(text);
  $('#toasts').appendChild(el);
  const all = $('#toasts').children;
  if (all.length > 2) all[0].remove();
  const hide = () => { if (el.classList.contains('out')) return; el.classList.add('out'); setTimeout(() => el.remove(), 350); };
  setTimeout(hide, ms);
  el.onclick = hide; // dokununca kapanır, ekranı kapatmasın
}

// ---------------- Saat ----------------
const startClock = Date.now();
export function nowStr() {
  const mins = 14 + Math.floor((Date.now() - startClock) / 60000);
  return `02:${String(mins % 60).padStart(2, '0')}`;
}
setInterval(() => { $('#sb-time').textContent = nowStr(); const lc = $('.lock-clock .t'); if (lc) lc.textContent = nowStr(); }, 5000);

// ---------------- Başlık ekranı / ana menü ----------------
let stopBackdrop = null;
function showTitle() {
  const el = $('#title-screen');
  const has = state.started;
  const item = (a, label, sub = '') => `<button class="mitem" data-a="${a}"><span>${label}</span>${sub ? `<small>${sub}</small>` : ''}${IC.chevR}</button>`;
  el.innerHTML = `
    <canvas class="cine"></canvas><div class="shade"></div>
    <div class="ttop"><span class="case-no">${t('Dosya')} 2026/1123</span><button class="sound-t" data-a="settings" aria-label="${t('Ayarlar')}">${IC.gear}</button></div>
    <div class="title-inner">
      <div class="vf"><i class="c tl"></i><i class="c tr"></i><i class="c bl"></i><i class="c br"></i>
        <h1>Son Kare</h1><div class="rec"><b></b>02:14 · Moda</div></div>
      <p>${t('Deniz Aras merdivenden düşüp öldü. Herkes kaza diyor. Telefonu sende.')}</p>
      <div class="btns">
        ${has
          ? `<button class="tbtn" data-a="cont">${t('Devam et')} <small>${state.solved ? t('Çözüldü') : t('{n} delil', { n: state.evidence.length })}</small></button>`
          : `<button class="tbtn" data-a="new">${t('Yeni oyun')}</button>`}
        <div class="menu">
          ${has ? item('new', t('Yeni oyun')) : ''}
          ${item('settings', t('Ayarlar'))}
          ${item('howto', t('Nasıl oynanır'))}
          ${item('about', t('Hakkında'))}
        </div>
      </div>
    </div>
    <div class="tfoot">${LANG === 'en' ? 'EN' : 'TR'} · v1.2</div>
    <div class="shutter"></div>`;
  el.classList.add('on');
  stopBackdrop && stopBackdrop();
  stopBackdrop = titleBackdrop(el.querySelector('canvas'));
  setTimeout(() => { if (el.classList.contains('on')) { el.querySelector('.shutter').classList.add('go'); sfx.shutter(); } }, settings.reduceMotion ? 200 : 1900);
  // ilk dokunuşta yağmur sesi başlasın
  el.addEventListener('pointerdown', () => { initAudio(); startRain(); setRain(0.14); }, { once: true });
  const leave = (fn) => {
    el.classList.add('leaving');
    setTimeout(() => { stopBackdrop && stopBackdrop(); stopBackdrop = null; el.classList.remove('on', 'leaving'); el.innerHTML = ''; fn(); }, 700);
  };
  const startNew = () => { reset(); state.started = true; save(); leave(settings.intro ? playIntro : () => { startRain(); setRain(0.05); enterPhone(true); }); };
  el.querySelectorAll('[data-a]').forEach((b) => b.onclick = () => {
    initAudio(); sfx.tap(); vibrate(8);
    const a = b.dataset.a;
    if (a === 'new') {
      if (state.started && state.evidence.length) confirmSheet(t('Yeni oyun'), t('Kayıtlı ilerlemen ({n} delil) silinecek.', { n: state.evidence.length }), t('Baştan başla'), startNew);
      else startNew();
    } else if (a === 'cont') leave(() => { startRain(); setRain(0.05); enterPhone(); });
    else if (a === 'settings') openSettings({ onReset: () => { reset(); showTitle(); } });
    else if (a === 'howto') openSheet({ title: t('Nasıl oynanır'), body: HOWTO(), buttons: [{ label: t('Tamam') }], wide: true });
    else if (a === 'about') openSheet({ title: 'Son Kare', body: ABOUT(), buttons: [{ label: t('Kapat') }] });
  });
}

// Oyun içi menü (dosyadaki dişli simgesi)
function openGameMenu() {
  openSheet({ title: t('Menü'), buttons: [
    { label: t('Oyuna dön'), kind: '' },
    { label: t('Ayarlar'), kind: 'ghost', onClick: () => { openSettings({ onReset: () => { closeCase(); toMenu(); reset(); showTitle(); } }); } },
    { label: t('Nasıl oynanır'), kind: 'ghost', onClick: () => { setTimeout(() => openSheet({ title: t('Nasıl oynanır'), body: HOWTO(), buttons: [{ label: t('Tamam') }], wide: true }), 50); } },
    { label: t('Ana menüye dön'), kind: 'ghost', onClick: () => { closeCase(); toMenu(); showTitle(); } },
  ] });
}

// telefon arayüzünü kapatıp ana menüye dönmeye hazırla
function toMenu() {
  stopLive();
  closeApp(true); hideRecents();
  $('#case-tab').classList.add('hidden-tab');
  $('#home').innerHTML = ''; $('#lock').innerHTML = '';
  setRain(0.14);
}

// ---------------- Giriş sinematiği ----------------
function playIntro() {
  const el = $('#intro');
  el.classList.add('on');
  startRain();
  playCinema(el, () => {
    enterPhone(true);
    el.style.transition = 'opacity .6s'; el.style.opacity = '0';
    setTimeout(() => { el.classList.remove('on', 'bars'); el.style.opacity = ''; el.style.transition = ''; el.innerHTML = ''; }, 650);
  });
}

// ---------------- Telefon ----------------
function enterPhone(first) {
  $('#case-tab').classList.remove('hidden-tab');
  updateCount();
  if (state.unlocked) { $('#lock').style.display = 'none'; $('#navbar').classList.remove('locked'); buildHome(true); startLive(); }
  else { buildHome(false); buildLock(); }
  if (first) setTimeout(() => !state.unlocked && settings.guide && toast(t('Telefon kilitli. Şifre için sağ alttaki dosyaya bak.'), 'note', 4500), 1600);
}

function buildLock() {
  const el = $('#lock');
  el.style.display = '';
  el.className = '';
  $('#navbar').classList.add('locked');
  const n = (ic, color, who, text, t) => `<div class="lnotif"><div class="ic" style="background:${color}">${ic}</div><div><b>${who}</b><span>${text}</span></div><small>${t}</small></div>`;
  el.innerHTML = `<div class="wall">${art('wallpaper')}</div>
    <div class="lock-layer">
      <div class="lock-clock"><div class="t">${nowStr()}</div><div class="d">${t('Pazartesi, 23 Kasım')}</div></div>
      <div class="lock-notifs">
        ${n(IC.chat, '#2BAA72', 'Kerem (3)', t('seni hâlâ seviyorum'), '23:56')}
        ${n(IC.chat, '#2BAA72', 'Ece 💛 (2)', t('yarın konuşalım mı ❤️'), '23:52')}
        ${n(IC.chat, '#2BAA72', t('Moda 41 Yönetim (4)'), t('Haluk Bey: Deniz Hanım merdivende yatıyor…'), '00:10')}
      </div>
      <div class="lock-hint"><svg class="chev" viewBox="0 0 24 24"><path d="M6 15l6-6 6 6" fill="none" stroke="#fff" stroke-width="2"/></svg>${t('Kilidi açmak için yukarı kaydır')}</div>
    </div>
    <div class="pinpad">
      <div class="lbl">${t("PIN'i girin")}</div>
      <div class="dots"><i></i><i></i><i></i><i></i></div>
      <div class="keys">${[['1', ''], ['2', 'ABC'], ['3', 'DEF'], ['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO'], ['7', 'PQRS'], ['8', 'TUV'], ['9', 'WXYZ']].map(([k, s]) => `<button data-k="${k}">${k}<small>${s || '&nbsp;'}</small></button>`).join('')}
        <button class="ghost" data-k="cancel">${t('İptal')}</button><button data-k="0">0<small>+</small></button><button class="ghost" data-k="del">${t('Sil')}</button></div>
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
    const { dy, t: t0 } = drag; drag = null;
    const v = dy / Math.max(1, e.timeStamp - t0);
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
        el.querySelector('.att').textContent = t('Yanlış PIN ({n})', { n: fails });
        pin = ''; setTimeout(draw, 300);
        if (fails === 3) toast(t('Dört haneli bir tarih olabilir. Dosyadaki kurban bilgilerine bak.'), 'note', 4600);
        if (fails === 6) toast(t('Annesinin doğum günü 14 Mart. Gün ve ay: 1403.'), 'note', 5000);
      }
    }, 180);
  });
}

function unlock() {
  sfx.unlock(); vibrate(30);
  state.unlocked = true; save();
  startLive();
  const el = $('#lock');
  el.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(-8%) scale(1.04)', opacity: 0 }], { duration: 520, easing: 'cubic-bezier(.4,0,.2,1)' }).onfinish = () => { el.style.display = 'none'; };
  $('#navbar').classList.remove('locked');
  buildHome(true);
  settings.guide && setTimeout(() => toast(t('Önemli gördüğün mesajı, fotoğrafı ya da kaydı yanındaki işaret simgesiyle dosyaya ekle.'), 'note', 5200), 900);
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
      <div class="widget"><div class="wt">${nowStr()}</div><div class="wd">${t('Pzt 23 Kasım')} · ${IC.weather} 9° ${t('Kadıköy, yağmurlu')}</div></div>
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
  if (closeTopOverlay()) return;
  if ($('#title-screen').classList.contains('on') || $('#intro').classList.contains('on')) return;
  if ($('#casefile').classList.contains('on')) { closeCase(); return; }
  if ($('#recents').classList.contains('on')) { hideRecents(); return; }
  if (!current) return;
  const top = current.pages[current.pages.length - 1];
  if (top.onBack && top.onBack() === true) return;
  makeCtx(current).pop();
}

function showRecents() {
  const el = $('#recents');
  if (!recents.length) { toast(t('Son kullanılan uygulama yok'), 'os', 1400); return; }
  el.innerHTML = recents.map((id) => `<div class="rcard" data-app="${id}"><header><span class="sq" style="background:${APPS[id].bg};color:${APPS[id].fg || '#fff'}">${APPS[id].icon}</span>${APPS[id].name}</header><div class="body">${t('Açmak için dokun')}</div></div>`).join('');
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
let accuse = { who: null, why: null };

function openCase(tab) {
  initAudio();
  if (tab) caseTab = tab;
  const el = $('#casefile');
  el.innerHTML = `<div class="shade"></div><div class="folder" role="dialog" aria-label="${t('Vaka dosyası')}">
    <header><div class="top"><div><div class="no">${t('Dosya')} 2026/1123</div><h2>Deniz Aras</h2></div><div class="hb"><button class="x menu-b" aria-label="${t('Menü')}">${IC.gear}</button><button class="x close-b" aria-label="${t('Kapat')}">${IC.close}</button></div></div>
    <div class="ftabs">${[['victim', t('Kurban')], ['suspects', t('Şüpheliler')], ['evidence', `${t('Deliller')} ${state.evidence.length}`], ['timeline', t('Zaman çizelgesi')], ['hint', t('İpucu')], ['accuse', t('Suçla')]].map(([k, l]) => `<button data-t="${k}" class="${caseTab === k ? 'on' : ''}">${l}</button>`).join('')}</div></header>
    <div class="fbody"></div></div>`;
  el.classList.add('on'); el.setAttribute('aria-hidden', 'false');
  sfx.open();
  el.querySelector('.shade').onclick = closeCase;
  el.querySelector('.close-b').onclick = closeCase;
  el.querySelector('.menu-b').onclick = () => { sfx.tap(); openGameMenu(); };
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
      <dl><dt>${t('Adres')}</dt><dd>${v.address}</dd><dt>${t('Bulunduğu')}</dt><dd>${v.found}</dd><dt>${t('Annesi')}</dt><dd>${v.mother}</dd></dl>
      <h3>${t('Adli tıp ön raporu')}</h3><p>${v.coroner}</p>
      <h3>${t('Telefon')}</h3><p>${t('Kaloriferin arkasında bulundu. Ekranı çatlak, şarjı %14. Dört haneli PIN ile kilitli.')}</p>
      <h3>${t('Nasıl oynanır')}</h3><p class="muted">${t('Telefonda gez. Önemli bir mesajın, fotoğrafın ya da kaydın yanındaki işaret simgesine dokununca dosyaya eklenir. Yeterli delil toplayınca Suçla sekmesinden savcıya sun.')}</p>`;
  } else if (caseTab === 'suspects') {
    body.innerHTML = CASE.suspects.map((s) => {
      const alibi = Object.keys(EVIDENCE).some((k) => EVIDENCE[k].alibi === s.id && hasEv(k));
      return `<div class="sus"><div class="mug" style="background:${s.color}">${s.name[0]}</div><div><b>${s.name}</b><div class="r">${s.role}</div><div>${s.note}</div>${alibi ? `<span class="alibi">${t('Mazereti doğrulandı')}</span>` : ''}</div></div>`;
    }).join('');
  } else if (caseTab === 'evidence') {
    body.innerHTML = state.evidence.length
      ? state.evidence.slice().reverse().map((id) => { const e = EVIDENCE[id]; return `<div class="evcard"><div class="tm">${e.time}</div><div><b>${e.title}</b><div class="nt">${e.note}</div><div class="src">${e.app}</div></div></div>`; }).join('')
      : `<p class="muted">${t('Henüz delil yok. Telefonda önemli bir şey bulduğunda yanındaki işaret simgesine dokun.')}</p>`;
  } else if (caseTab === 'timeline') {
    const MO = { Eyl: 9, Eki: 10, Kas: 11, Sep: 9, Oct: 10, Nov: 11 };
    const ord = (t) => { const m = t.match(/(\d+) (\S+) (\d+):(\d+)/); if (!m) return 0; let d = +m[1]; const h = +m[3]; if (m[1] === '23' && h < 5) d = 22.9; return (MO[m[2]] || 0) * 1e6 + d * 1e4 + (h < 5 && d === 22.9 ? 2400 + h * 100 : h * 100) + +m[4]; };
    const items = state.evidence.filter((id) => EVIDENCE[id].time !== '—').map((id) => ({ t: EVIDENCE[id].time, l: EVIDENCE[id].title, k: EVIDENCE[id].key }));
    items.push({ t: t('22 Kas 23:30'), l: t('Adli tıp: ölüm saati 23:30 – 00:15'), k: true, fixed: true });
    items.push({ t: t('23 Kas 00:10'), l: t('Haluk Sezer cesedi buluyor'), fixed: true });
    items.sort((a, b) => ord(a.t) - ord(b.t));
    body.innerHTML = `<div class="tl">${items.map((x) => `<div class="it ${x.k ? 'k' : ''}"><div class="tm">${x.t}</div>${x.fixed ? `<span class="lk">${x.l}</span>` : x.l}</div>`).join('')}</div>
      ${state.evidence.length < 3 ? `<p class="muted">${t('Delil ekledikçe burası dolacak.')}</p>` : ''}`;
  } else if (caseTab === 'hint') {
    const shown = HINTS.slice(0, state.hint);
    body.innerHTML = `${shown.map((h, i) => `<div class="hint-card"><span>${t('İpucu')} ${i + 1}</span>${h}</div>`).join('') || `<p class="muted">${t('Takılırsan buradan ipucu alabilirsin.')}</p>`}
      ${state.hint < HINTS.length ? `<button class="fbtn ghost" id="more-hint">${t('İpucu göster')}</button>` : `<p class="muted">${t('Bütün ipuçları açıldı.')}</p>`}`;
    const mh = $('#more-hint'); if (mh) mh.onclick = () => { state.hint++; save(); sfx.tap(); renderCase(); };
  } else if (caseTab === 'accuse') {
    renderAccuse(body);
  }
}

function renderAccuse(body) {
  const n = state.evidence.length;
  if (n < 5) {
    body.innerHTML = `<p>${t('Savcıya gitmek için en az 5 delil gerekiyor. Şu an {n} delilin var.', { n })}</p><p class="muted">${t('Henüz açmadığın uygulamalara bak.')}</p>`;
    return;
  }
  const ch = (group, list, sel) => `<div class="choices">${list.map((o) => `<button class="choice ${sel === o.id ? 'on' : ''}" data-g="${group}" data-id="${o.id}"><span class="box"></span>${o.label}</button>`).join('')}</div>`;
  body.innerHTML = `<p class="muted">${t('Şüpheliyi sorguya alacaksın. Onun ifadesindeki her yalanı bir delille çürütmen gerekecek. Üç yanlış delilde savcı sorguyu bitirir.')}</p>
    <h3>${t("Deniz'in ölümünden kim sorumlu?")}</h3>${ch('who', ACCUSE.who, accuse.who)}
    <h3>${t('Sebep')}</h3>${ch('why', ACCUSE.why, accuse.why)}
    <button class="fbtn" id="do-accuse" ${accuse.who && accuse.why ? '' : 'disabled'}>${accuse.who === 'accident' ? t('Dosyayı kapat') : t('Sorguya al')}</button>`;
  body.querySelectorAll('.choice').forEach((b) => b.onclick = () => {
    const g = b.dataset.g, id = b.dataset.id; sfx.key();
    accuse[g] = accuse[g] === id ? null : id;
    const st = body.scrollTop; renderAccuse(body); body.scrollTop = st;
  });
  const go = $('#do-accuse');
  if (go) go.onclick = () => {
    closeCase();
    const ok = accuse.who === ACCUSE.answer.who && accuse.why === ACCUSE.answer.why;
    setTimeout(() => (ok ? interrogate() : showEnding(accuse.who === ACCUSE.answer.who ? 'motive' : 'wrong')), 400);
  };
}

// ---------------- Sorgu ----------------
function interrogate() {
  stopLive();
  const el = $('#ending');
  const claims = ACCUSE.claims;
  let i = 0, strikes = 0, sel = null, msg = '';
  const MAX = 3;
  el.classList.add('on'); el.scrollTop = 0;
  setRain(0.02);
  const draw = (fresh = true) => {
    const c = claims[i];
    el.innerHTML = `<div class="interro">
      <header><div><small>${t('Sorgu odası · Kadıköy Emniyet · 09:10')}</small><b>${t('İfade')} ${i + 1}/${claims.length}</b></div>
        <div class="pat" aria-label="${t('Savcının sabrı')}">${Array.from({ length: MAX }, (_, k) => `<i class="${k < MAX - strikes ? 'on' : ''}"></i>`).join('')}<span>${t('Savcının sabrı')}</span></div></header>
      <div class="suspect"><div class="mug">E</div><div><b>Ece Tunç</b><small>${t('Şüpheli')}</small></div></div>
      <blockquote class="claim ${fresh ? 'type' : ''}">“${c.text}”</blockquote>
      <div class="ask">${t('Bu ifadeyi hangi delil çürütüyor?')}</div>${msg ? `<div class="pros">${msg}</div>` : ''}
      <div class="evpick">${state.evidence.map((id) => `<button class="pk ${sel === id ? 'on' : ''}" data-id="${id}"><b>${EVIDENCE[id].title}</b><small>${EVIDENCE[id].app} · ${EVIDENCE[id].time}</small></button>`).join('')}</div>
      <div class="ibar"><button class="ghostb" data-a="quit">${t('Geri çekil')}</button><button class="tbtn sm" data-a="present" ${sel ? '' : 'disabled'}>${t('Delili sun')}</button></div>
    </div>`;
    if (fresh) { sfx.notif(); }
    el.querySelectorAll('.pk').forEach((b) => b.onclick = () => { sel = sel === b.dataset.id ? null : b.dataset.id; sfx.key(); vibrate(8); const st = el.scrollTop; draw(false); el.scrollTop = st; });
    el.querySelector('[data-a=quit]').onclick = () => { sfx.tap(); confirmSheet(t('Geri çekil'), t('Sorgu biter ve Ece serbest kalır. Telefona dönüp daha fazla delil arayabilirsin.'), t('Geri çekil'), () => showEnding('weak', strikes)); };
    el.querySelector('[data-a=present]').onclick = present;
  };
  const present = () => {
    const c = claims[i];
    const box = el.querySelector('.interro');
    if (c.ok.includes(sel)) {
      sfx.evidence(); vibrate([30, 60, 80]);
      box.insertAdjacentHTML('beforeend', `<div class="objection"><span>${t('ÇELİŞKİ')}</span></div>`);
      setTimeout(() => {
        el.innerHTML = `<div class="interro"><header><div><small>${t('Sorgu odası · Kadıköy Emniyet · 09:10')}</small><b>${t('İfade')} ${i + 1}/${claims.length}</b></div></header>
          <div class="suspect"><div class="mug shaken">E</div><div><b>Ece Tunç</b><small>${t('Şüpheli')}</small></div></div>
          <blockquote class="claim struck">“${c.text}”</blockquote>
          <div class="shown">${IC.bookmarkF}<span>${EVIDENCE[sel].title}</span></div>
          <blockquote class="claim reply type">“${c.reply}”</blockquote>
          <div class="ibar"><span></span><button class="tbtn sm" data-a="next">${i + 1 < claims.length ? t('Devam') : t('Sorguyu bitir')}</button></div></div>`;
        el.scrollTop = 0;
        el.querySelector('[data-a=next]').onclick = () => { sfx.tap(); i++; sel = null; msg = ''; if (i < claims.length) draw(); else showEnding('ok', strikes); };
      }, 1100);
    } else {
      strikes++; sfx.error(); vibrate(160);
      box.classList.remove('shake'); void box.offsetWidth; box.classList.add('shake');
      const lines = [t('Savcı: "Bu, söylediğini çürütmüyor. Başka bir şeyin var mı?"'), t('Ece\'nin avukatı gülümsüyor: "Müvekkilim bununla ne alakası olduğunu soruyor."'), t('Savcı dosyayı kapatıyor: "Yeter. Elimizde bir şey yok."')];
      msg = lines[Math.min(strikes, MAX) - 1];
      if (strikes >= MAX) { setTimeout(() => showEnding('weak', strikes), 1600); return; }
      sel = null; setTimeout(() => { const st = el.scrollTop; draw(false); el.scrollTop = st; }, 500);
    }
  };
  draw();
}

// ---------------- Final ----------------
function rank(strikes) {
  const keys = Object.keys(EVIDENCE).filter((k) => EVIDENCE[k].key);
  const keyFound = state.evidence.filter((k) => EVIDENCE[k].key).length;
  const score = Math.max(0, Math.round(100 - strikes * 15 - state.hint * 6 - (keys.length - keyFound) * 3));
  const title = score >= 90 ? t('Başkomiser') : score >= 70 ? t('Komiser') : score >= 50 ? t('Komiser yardımcısı') : t('Stajyer');
  return { score, title };
}

function showEnding(kind, strikes = 0) {
  stopLive();
  const el = $('#ending');
  let verdict, cls, title, paras, showArt = false;
  if (kind === 'ok') {
    verdict = t('Dava çözüldü'); cls = 'ok'; showArt = true;
    title = t('Ece Tunç sabah 09:40\'ta tutuklandı.');
    paras = [
      t('Son sorudan sonra uzun süre konuşmadı. Sonra anlattı.'),
      t('Deniz\'i ikna etmeye gitmişti. Deniz\'in konuşmayı kaydettiğini fark edince telefonu almaya çalıştı, bileklerinden tuttu. Boğuşurken Deniz merdivenden düştü.'),
      t('Haluk Bey kapısını açtığında Ece karanlıkta telefonu arıyordu. Bulamadı; telefon kaloriferin arkasına kaymıştı. Koşarak indi. Eve gidince "uyumuşum" diye yazdı, konum paylaşımını kapattı, mesajlarını sildi, ham dosyayı buluttan silmeye çalıştı.'),
      t('Jüri ödülü geri aldı. "Galata\'da Martı" bir ay sonra Erkmen Galeri\'de, Deniz Aras adıyla sergilendi.'),
    ];
  } else if (kind === 'weak' || kind === 'motive') {
    verdict = t('Yetersiz delil'); cls = 'mid';
    title = t('Doğru kişi, ama savcı ikna olmadı.');
    paras = [
      kind === 'motive' ? t('Ece\'den şüphelenmekte haklıydın, ama sebebi yanlış kurdun. Avukatı bunu hemen kullandı.') : t('Ece\'nin ifadesindeki yalanları çürütemedin. Avukatı onu bir saat içinde çıkardı.'),
      t('Ece serbest bırakıldı. Telefona dönüp onu olay yerine bağlayan delilleri bulabilirsin.'),
    ];
  } else {
    verdict = t('Yanlış sonuç'); cls = 'bad';
    const wrong = {
      kerem: t('Kerem gözaltına alındı. Ama Beşiktaş\'taki kameralar onu 23:00\'ten sonra karşı yakada gösteriyordu. İki gün sonra serbest bırakıldı.'),
      haluk: t('Haluk Bey huysuz bir komşuydu ama düşme sesini duyup kapısını açan da oydu. Merdivenden koşarak inen birini gördüğünü anlattı.'),
      murat: t('Murat Erkmen o gece bir sergi açılışındaydı. Üstelik Deniz\'e yardım etmeye çalışan tek kişiydi.'),
      accident: t('Dosya kaza olarak kapandı. Deniz\'in fotoğrafı başka birinin adıyla sergilenmeye devam etti.'),
    };
    title = accuse.who === 'accident' ? t('Dosya kapandı.') : t('Yanlış kişi.');
    paras = [wrong[accuse.who] || '', t('Telefona dönüp saatleri yeniden karşılaştırabilirsin.')];
  }
  const total = Object.keys(EVIDENCE).length, keys = Object.keys(EVIDENCE).filter((k) => EVIDENCE[k].key).length, keyFound = state.evidence.filter((k) => EVIDENCE[k].key).length;
  const r = kind === 'ok' ? rank(strikes) : null;
  const mins = Math.max(1, Math.round((state.play || 0) / 60));
  if (r) { const best = +localStorage.getItem('sonkare.best') || 0; if (r.score > best) localStorage.setItem('sonkare.best', r.score); }
  el.innerHTML = `<div class="end-inner"><div class="verdict ${cls}">${verdict}</div><h2>${title}</h2>
    ${showArt ? `<div class="end-art" style="animation-delay:.7s">${art('gull')}<div class="credit">${t("Galata'da Martı · Fotoğraf: Deniz Aras")}</div></div>` : ''}
    ${paras.map((p, i) => `<p style="animation-delay:${0.9 + i * 0.4}s">${p}</p>`).join('')}
    ${r ? `<div class="rank" style="animation-delay:${1.1 + paras.length * 0.4}s"><small>${t('Rütben')}</small><b>${r.title}</b><span>${r.score} / 100</span></div>` : ''}
    <div class="score" style="animation-delay:${1.2 + paras.length * 0.4}s"><span>${t('Bulunan delil')}</span><b>${state.evidence.length} / ${total}</b><span>${t('Kilit delil')}</span><b>${keyFound} / ${keys}</b>${kind === 'ok' ? `<span>${t('Yanlış delil')}</span><b>${strikes}</b>` : ''}<span>${t('Kullanılan ipucu')}</span><b>${state.hint}</b><span>${t('Süre')}</span><b>${t('{n} dk', { n: mins })}</b></div>
    ${cls === 'ok' ? `<button class="tbtn" data-a="title">${t('Ana menü')}</button>` : `<button class="tbtn" data-a="retry">${t('Telefona dön')}</button>`}
  </div>`;
  el.classList.add('on'); el.scrollTop = 0;
  if (cls === 'ok') { state.solved = true; save(); sfx.unlock(); stopRain(); } else { sfx.thud(); setRain(0.05); }
  el.querySelector('[data-a]').onclick = (e) => {
    sfx.tap(); el.classList.remove('on');
    accuse = { who: null, why: null };
    if (e.currentTarget.dataset.a === 'title') { toMenu(); showTitle(); } else startLive();
  };
}

// ---------------- Başlat ----------------
load();
restoreLive();
applyBodyFlags();
$('#case-tab span').textContent = t('Dosya');
$('#case-tab').setAttribute('aria-label', t('Vaka dosyası'));
if (LANG === 'en') document.querySelectorAll('#navbar [data-nav]').forEach((b) => b.setAttribute('aria-label', { back: 'Back', home: 'Home', recents: 'Recent apps' }[b.dataset.nav]));
updateCount();
$('#case-tab').classList.add('hidden-tab');
try { window.Capacitor?.Plugins?.StatusBar?.hide(); } catch (e) { /* tarayıcı */ }
showTitle();
