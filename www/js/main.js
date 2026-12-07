import { CASE, EVIDENCE, HINTS, ACCUSE, CASE_ID, CASES, PAIRS, TIMELINE, ENDING, META } from './data.js';
import { art } from './art.js';
import { IC } from './icons.js';
import { initAudio, sfx, vibrate, startRain, setRain, stopRain } from './audio.js';
import { APPS, HOME_ORDER, DOCK_ORDER } from './apps.js';
import { playCinema, titleBackdrop } from './cinema.js';
import { startLive, stopLive, restoreLive, resetLive } from './live.js';
import { settings, t, LANG, applyBodyFlags } from './settings.js';
import { initAds, showRewarded, maybeInterstitial, adsAvailable } from './ads.js';
import { openSettings, openSheet, confirmSheet, closeTopOverlay, HOWTO, ABOUT } from './menu.js';

const $ = (s, r = document) => r.querySelector(s);
const SAVE_KEY = CASE_ID === 1 ? 'sonkare.save.v1' : `sonkare.save.c${CASE_ID}`;
const PROG_KEY = 'sonkare.progress';
export function progress() { try { return JSON.parse(localStorage.getItem(PROG_KEY)) || {}; } catch (e) { return {}; } }
const isOpen = (id) => id === 1 || !!progress()[id - 1] || !!progress()[id];
const chapterNo = (id = CASE_ID) => t('Bölüm {n}', { n: id });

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
  const pairs = PAIRS;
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
  const [h0, m0] = (CASE.clock || '02:14').split(':').map(Number);
  const tot = h0 * 60 + m0 + Math.floor((Date.now() - startClock) / 60000);
  return `${String(Math.floor(tot / 60) % 24).padStart(2, '0')}:${String(tot % 60).padStart(2, '0')}`;
}
const WALLS = ['sea||dusk', 'mountain||night', 'street||rain', 'building||night', 'forest||dusk', 'sea||night', 'mountain||snow', 'street||dusk', 'building||dusk'];
const WALL = CASE.wall || (CASE.id === 1 ? 'wallpaper' : WALLS[(CASE.id || 0) % WALLS.length]);
{
  const bt = CASE.battery ?? 14;
  $('#sb-time').textContent = nowStr(); $('#sb-pct').textContent = bt + '%';
  const bi = $('#sb-batt i'); if (bi) { bi.style.width = bt + '%'; bi.style.background = bt <= 20 ? '#FF5A4E' : '#fff'; }
}
setInterval(() => { $('#sb-time').textContent = nowStr(); const lc = $('.lock-clock .t'); if (lc) lc.textContent = nowStr(); }, 5000);

// ---------------- Başlık ekranı / ana menü ----------------
let stopBackdrop = null;
function showTitle() {
  const el = $('#title-screen');
  const has = state.started;
  const item = (a, label, sub = '') => `<button class="mitem" data-a="${a}"><span>${label}</span>${sub ? `<small>${sub}</small>` : ''}${IC.chevR}</button>`;
  const solvedN = Object.keys(progress()).length;
  el.innerHTML = `
    <canvas class="cine"></canvas><div class="shade"></div>
    <div class="ttop"><span class="case-no">${chapterNo()} · ${META.title}</span><button class="sound-t" data-a="settings" aria-label="${t('Ayarlar')}">${IC.gear}</button></div>
    <div class="title-inner">
      <div class="vf"><i class="c tl"></i><i class="c tr"></i><i class="c bl"></i><i class="c br"></i>
        <h1>Son Kare</h1><div class="rec"><b></b>${CASE.clock} · ${META.place.split(',')[0]}</div></div>
      <p><b class="chap">${chapterNo()}: ${META.title}</b><br>${CASE.tagline}</p>
      <div class="btns">
        ${has
          ? `<button class="tbtn" data-a="cont">${t('Devam et')} <small>${state.solved ? t('Çözüldü') : t('{n} delil', { n: state.evidence.length })}</small></button>`
          : `<button class="tbtn" data-a="new">${CASE_ID === 1 ? t('Yeni oyun') : t('Bölüme başla')}</button>`}
        <div class="menu">
          ${item('chapters', t('Bölümler'), `${solvedN}/${CASES.length}`)}
          ${has ? item('new', t('Bölümü baştan oyna')) : ''}
          ${item('settings', t('Ayarlar'))}
          ${item('howto', t('Nasıl oynanır'))}
          ${item('about', t('Hakkında'))}
        </div>
      </div>
    </div>
    <div class="tfoot">${LANG === 'en' ? 'EN' : 'TR'} · v2.0</div>
    <div class="shutter"></div>`;
  el.classList.add('on');
  stopBackdrop && stopBackdrop();
  stopBackdrop = titleBackdrop(el.querySelector('canvas'));
  setTimeout(() => { if (el.classList.contains('on')) { el.querySelector('.shutter').classList.add('go'); sfx.shutter(); } }, settings.reduceMotion ? 200 : 1900);
  // ilk dokunuşta ortam sesi başlasın
  el.addEventListener('pointerdown', () => { initAudio(); startRain(); rain(0.14); }, { once: true });
  el.querySelectorAll('[data-a]').forEach((b) => b.onclick = () => {
    initAudio(); sfx.tap(); vibrate(8);
    const a = b.dataset.a;
    if (a === 'new') {
      if (state.started && state.evidence.length) confirmSheet(t('Bölümü baştan oyna'), t('Bu bölümdeki ilerlemen ({n} delil) silinecek.', { n: state.evidence.length }), t('Baştan başla'), startNew);
      else startNew();
    } else if (a === 'cont') leaveTitle(() => { startRain(); rain(0.05); enterPhone(); });
    else if (a === 'chapters') openChapters();
    else if (a === 'settings') openSettings({ onReset: () => { reset(); showTitle(); } });
    else if (a === 'howto') openSheet({ title: t('Nasıl oynanır'), body: HOWTO(), buttons: [{ label: t('Tamam') }], wide: true });
    else if (a === 'about') openSheet({ title: 'Son Kare', body: ABOUT(), buttons: [{ label: t('Kapat') }] });
  });
}

const rain = (v) => setRain(CASE.rain === false ? v * 0.15 : v);

function leaveTitle(fn) {
  const el = $('#title-screen');
  el.classList.add('leaving');
  setTimeout(() => { stopBackdrop && stopBackdrop(); stopBackdrop = null; el.classList.remove('on', 'leaving'); el.innerHTML = ''; fn(); }, 700);
}
function startNew() {
  reset(); state.started = true; save();
  leaveTitle(CASE_ID === 1 && settings.intro ? playIntro : briefing);
}

// Bölüm başında kısa dosya brifingi (bölüm 1'de sinematik var)
function briefing() {
  startRain(); rain(0.05);
  const el = $('#intro');
  const v = CASE.victim;
  el.innerHTML = `<div class="brief"><div class="b-no">${chapterNo()} · ${t('Dosya')} ${CASE.fileNo}</div><h1>${META.title}</h1><div class="b-place">${META.place}</div>
    <div class="b-lines">${(CASE.briefing || [CASE.tagline]).map((l, i) => `<p style="animation-delay:${0.5 + i * 0.9}s">${l}</p>`).join('')}</div>
    <div class="b-radio" style="animation-delay:${0.8 + (CASE.briefing || [1]).length * 0.9}s"><span>${CASE.radioFrom || t('Telsiz · Komiser Aylin')}</span>${CASE.radio || t('Telefon sende. Sabaha kadar vaktin var.')}</div>
    <button class="tbtn" style="animation-delay:${1.2 + (CASE.briefing || [1]).length * 0.9}s">${t('Telefonu al')} ${IC.chevR}</button></div>`;
  el.classList.add('on');
  sfx.radio();
  el.querySelector('.tbtn').onclick = () => {
    sfx.tap();
    el.style.transition = 'opacity .5s'; el.style.opacity = '0';
    enterPhone(true);
    setTimeout(() => { el.classList.remove('on'); el.style.opacity = ''; el.style.transition = ''; el.innerHTML = ''; }, 520);
  };
  void v;
}

// Bölüm listesi
function openChapters() {
  const pr = progress();
  const seasons = [...new Set(CASES.map((c) => c.season))];
  const SN = { 1: t('1. Sezon · İstanbul'), 2: t('2. Sezon · Anadolu'), 3: t('3. Sezon · Son Dosya') };
  const body = seasons.map((sn) => `<h3 class="sea">${SN[sn] || t('{n}. Sezon', { n: sn })}</h3><div class="chaps">${CASES.filter((c) => c.season === sn).map((c) => {
    const m = c[LANG] || c.tr; const open = isOpen(c.id); const p = pr[c.id];
    let st = '';
    try { const sv = JSON.parse(localStorage.getItem(c.id === 1 ? 'sonkare.save.v1' : `sonkare.save.c${c.id}`) || 'null'); if (sv?.started && !p) st = t('Devam ediyor'); } catch (e) { /* yok */ }
    return `<button class="chap-c ${open ? '' : 'locked'} ${p ? 'done' : ''} ${c.id === CASE_ID ? 'cur' : ''}" data-id="${c.id}" ${open ? '' : 'aria-disabled="true"'}>
      <span class="n">${String(c.id).padStart(2, '0')}</span><span class="tt"><b>${open ? m.title : '• • •'}</b><small>${open ? m.place : t('Önceki bölümü çöz')}</small></span>
      <span class="st">${p ? `<i>${p.rank}</i>` : open ? (st ? `<em>${st}</em>` : '') : IC.lock}</span></button>`;
  }).join('')}</div>`).join('');
  const sh = openSheet({ title: t('Bölümler'), body, wide: true, buttons: [{ label: t('Kapat'), kind: 'ghost' }] });
  sh.el.querySelectorAll('.chap-c').forEach((b) => b.onclick = () => {
    const id = +b.dataset.id;
    if (!isOpen(id)) { sfx.error(); vibrate(60); toast(t('Bu bölüm, önceki bölüm çözülünce açılır.'), 'os', 2000); return; }
    sfx.tap();
    if (id === CASE_ID) { sh.close(); return; }
    goChapter(id);
  });
  setTimeout(() => sh.el.querySelector('.chap-c.cur')?.scrollIntoView({ block: 'center' }), 350);
}
function goChapter(id) {
  localStorage.setItem('sonkare.case', String(id));
  sessionStorage.setItem('sonkare.auto', '1');
  document.body.style.transition = 'opacity .4s'; document.body.style.opacity = '0';
  setTimeout(() => location.reload(), 420);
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
  rain(0.14);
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
  const LT = CASE.victim.lockType || 'pin', PL = CASE.victim.pin.length;
  const n = (ic, color, who, text, t) => `<div class="lnotif"><div class="ic" style="background:${color}">${ic}</div><div><b>${who}</b><span>${text}</span></div><small>${t}</small></div>`;
  el.innerHTML = `<div class="wall">${art(WALL)}</div>
    <div class="lock-layer">
      <div class="lock-clock"><div class="t">${nowStr()}</div><div class="d">${CASE.date}</div></div>
      <div class="lock-notifs">
        ${(CASE.lock || []).map(([who, text, tm, app]) => n(app === 'sms' ? IC.sms : app === 'mail' ? IC.mail : app === 'phone' ? IC.phone : IC.chat, app === 'sms' ? '#4E74D9' : app === 'mail' ? '#D9442F' : app === 'phone' ? '#2F6FE0' : '#2BAA72', who, text, tm)).join('')}
      </div>
      <div class="lock-hint"><svg class="chev" viewBox="0 0 24 24"><path d="M6 15l6-6 6 6" fill="none" stroke="#fff" stroke-width="2"/></svg>${t('Kilidi açmak için yukarı kaydır')}</div>
    </div>
    <div class="pinpad lt-${LT}">
      <div class="lbl">${LT === 'pattern' ? t('Deseni çizin') : LT === 'word' ? t('Şifreyi girin') : t("PIN'i girin")}</div>
      ${LT === 'pattern' ? `<div class="pat-grid">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => `<i data-p="${k}"></i>`).join('')}<svg class="pat-line"><polyline points=""/></svg></div>
        <button class="ghost pat-cancel">${t('İptal')}</button>`
      : LT === 'word' ? `<form class="word-f" autocomplete="off"><input type="text" autocapitalize="none" spellcheck="false" aria-label="${t('Şifre')}"><button type="submit">${t('Tamam')}</button></form>
        <button type="button" class="ghost pat-cancel">${t('İptal')}</button>`
      : `<div class="dots">${'<i></i>'.repeat(PL)}</div>
      <div class="keys">${[['1', ''], ['2', 'ABC'], ['3', 'DEF'], ['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO'], ['7', 'PQRS'], ['8', 'TUV'], ['9', 'WXYZ']].map(([k, s]) => `<button data-k="${k}">${k}<small>${s || '&nbsp;'}</small></button>`).join('')}
        <button class="ghost" data-k="cancel">${t('İptal')}</button><button data-k="0">0<small>+</small></button><button class="ghost" data-k="del">${t('Sil')}</button></div>`}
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
  const fail = (box) => {
    fails++; sfx.error(); vibrate(120);
    if (box) { box.classList.remove('shake'); void box.offsetWidth; box.classList.add('shake'); }
    el.querySelector('.att').textContent = LT === 'pattern' ? t('Yanlış desen ({n})', { n: fails }) : LT === 'word' ? t('Yanlış şifre ({n})', { n: fails }) : t('Yanlış PIN ({n})', { n: fails });
    if (fails === 3 && CASE.pinHints?.[0]) toast(CASE.pinHints[0], 'note', 4600);
    if (fails === 6 && CASE.pinHints?.[1]) toast(CASE.pinHints[1], 'note', 5000);
  };
  el.querySelectorAll('.pat-cancel').forEach((b) => b.onclick = () => { sfx.key(); toLock(); });
  if (LT === 'word') {
    const f = el.querySelector('.word-f'), inp = f.querySelector('input');
    f.onsubmit = (e) => {
      e.preventDefault(); sfx.key();
      const norm = (x) => x.trim().toLocaleLowerCase('tr').replace(/\s+/g, '').replace(/ı/g, 'i');
      if (norm(inp.value) === norm(CASE.victim.pin)) { inp.blur(); unlock(); } else { fail(f); inp.value = ''; }
    };
    return;
  }
  if (LT === 'pattern') {
    const grid = el.querySelector('.pat-grid'), line = grid.querySelector('polyline'), cells = [...grid.querySelectorAll('[data-p]')];
    let seq = [], drawing = false;
    const ctr = (c) => { const r = c.getBoundingClientRect(), g = grid.getBoundingClientRect(); return [r.left + r.width / 2 - g.left, r.top + r.height / 2 - g.top]; };
    const paint = (extra) => { line.setAttribute('points', [...seq.map((k) => ctr(cells[k - 1]).join(',')), extra || ''].join(' ')); cells.forEach((c) => c.classList.toggle('on', seq.includes(+c.dataset.p))); };
    const hit = (x, y) => cells.find((c) => { const r = c.getBoundingClientRect(); return Math.hypot(x - (r.left + r.width / 2), y - (r.top + r.height / 2)) < r.width * 0.9; });
    const add = (c) => { const k = +c.dataset.p; if (c && !seq.includes(k)) { seq.push(k); sfx.key(); vibrate(8); } };
    grid.addEventListener('pointerdown', (e) => { drawing = true; seq = []; grid.classList.remove('bad'); grid.setPointerCapture(e.pointerId); const c = hit(e.clientX, e.clientY); if (c) add(c); paint(); });
    grid.addEventListener('pointermove', (e) => { if (!drawing) return; const c = hit(e.clientX, e.clientY); if (c) add(c); const g = grid.getBoundingClientRect(); paint(`${e.clientX - g.left},${e.clientY - g.top}`); });
    const up = () => {
      if (!drawing) return; drawing = false; paint();
      if (seq.length < 2) { seq = []; paint(); return; }
      if (seq.join('') === CASE.victim.pin) unlock();
      else { grid.classList.add('bad'); fail(grid); setTimeout(() => { seq = []; grid.classList.remove('bad'); paint(); }, 600); }
    };
    grid.addEventListener('pointerup', up); grid.addEventListener('pointercancel', up);
    // test ve erişilebilirlik için: noktalara sırayla dokunmak da çalışır
    el.patternInput = (str) => { seq = str.split('').map(Number); drawing = true; up(); };
    return;
  }
  const dots = el.querySelectorAll('.dots i');
  const draw = () => dots.forEach((d, i) => d.classList.toggle('on', i < pin.length));
  el.querySelectorAll('[data-k]').forEach((b) => b.onclick = () => {
    const k = b.dataset.k; sfx.key(); vibrate(8);
    if (k === 'cancel') { toLock(); pin = ''; draw(); return; }
    if (k === 'del') { pin = pin.slice(0, -1); draw(); return; }
    if (pin.length >= PL) return;
    pin += k; draw();
    if (pin.length === PL) setTimeout(() => {
      if (pin === CASE.victim.pin) unlock();
      else { fail(el.querySelector('.dots')); pin = ''; setTimeout(draw, 300); }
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
  el.innerHTML = `<div class="wall">${art(WALL)}</div>
    <div class="home-inner ${animate ? 'enter' : ''}">
      <div class="widget"><div class="wt">${nowStr()}</div><div class="wd">${CASE.dateShort} · ${IC.weather} ${CASE.weather?.temp || ''} ${CASE.weather?.place || ''}</div></div>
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
    <header><div class="top"><div><div class="no">${chapterNo()} · ${t('Dosya')} ${CASE.fileNo}</div><h2>${CASE.victim.name}</h2></div><div class="hb"><button class="x menu-b" aria-label="${t('Menü')}">${IC.gear}</button><button class="x close-b" aria-label="${t('Kapat')}">${IC.close}</button></div></div>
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
    body.innerHTML = `<div class="victim"><div class="ph">${v.name[0]}</div><div><b>${v.name}${v.age ? ', ' + v.age : ''}</b><span class="muted">${v.job}</span></div></div>
      <dl>${(v.facts || []).map(([k, x]) => `<dt>${k}</dt><dd>${x}</dd>`).join('')}</dl>
      <h3>${v.reportTitle || t('Adli tıp ön raporu')}</h3><p>${v.coroner}</p>
      <h3>${t('Telefon')}</h3><p>${CASE.phone}</p>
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
    const MO = { Oca: 1, Şub: 2, Mar: 3, Nis: 4, May: 5, Haz: 6, Tem: 7, Ağu: 8, Eyl: 9, Eki: 10, Kas: 11, Ara: 12, Jan: 1, Feb: 2, Apr: 4, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 };
    const ord = (x) => { const m = String(x).match(/(\d+) (\S+?)\.? (\d+):(\d+)/); if (!m) return 0; return (MO[m[2]] || 0) * 1e6 + +m[1] * 1e4 + +m[3] * 100 + +m[4]; };
    const items = state.evidence.filter((id) => EVIDENCE[id].time !== '—').map((id) => ({ t: EVIDENCE[id].time, l: EVIDENCE[id].title, k: EVIDENCE[id].key }));
    TIMELINE.forEach(([tm, l, k]) => items.push({ t: tm, l, k, fixed: true }));
    items.sort((a, b) => ord(a.t) - ord(b.t));
    body.innerHTML = `<div class="tl">${items.map((x) => `<div class="it ${x.k ? 'k' : ''}"><div class="tm">${x.t}</div>${x.fixed ? `<span class="lk">${x.l}</span>` : x.l}</div>`).join('')}</div>
      ${state.evidence.length < 3 ? `<p class="muted">${t('Delil ekledikçe burası dolacak.')}</p>` : ''}`;
  } else if (caseTab === 'hint') {
    const shown = HINTS.slice(0, state.hint);
    body.innerHTML = `${shown.map((h, i) => `<div class="hint-card"><span>${t('İpucu')} ${i + 1}</span>${h}</div>`).join('') || `<p class="muted">${t('Takılırsan buradan ipucu alabilirsin.')}</p>`}
      ${state.hint < HINTS.length ? `<button class="fbtn ghost" id="more-hint">${state.hint >= 1 && adsAvailable() ? t('Reklam izle, ipucu al') : t('İpucu göster')}</button>` : `<p class="muted">${t('Bütün ipuçları açıldı.')}</p>`}`;
    const mh = $('#more-hint');
    if (mh) mh.onclick = async () => {
      sfx.tap();
      // ilk ipucu bedava; sonrakiler için kısa bir ödüllü reklam (reklam yoksa yine verilir)
      if (state.hint >= 1 && adsAvailable()) {
        mh.disabled = true;
        const r = await showRewarded();
        mh.disabled = false;
        if (r === 'cancel') { toast(t('Reklam yarıda kaldı, ipucu açılmadı.'), 'note', 2600); return; }
      }
      state.hint++; save(); renderCase();
    };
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
    <h3>${CASE.question}</h3>${ch('who', ACCUSE.who, accuse.who)}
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
  rain(0.02);
  const sus = CASE.suspects.find((x) => x.id === ACCUSE.answer.who);
  const mug = (cls = '') => `<div class="suspect"><div class="mug ${cls}" style="background:${sus.color}">${sus.name[0]}</div><div><b>${sus.name}</b><small>${t('Şüpheli')}</small></div></div>`;
  const draw = (fresh = true) => {
    const c = claims[i];
    el.innerHTML = `<div class="interro">
      <header><div><small>${(CASE.room || t('Sorgu odası · 09:10'))}</small><b>${t('İfade')} ${i + 1}/${claims.length}</b></div>
        <div class="pat" aria-label="${t('Savcının sabrı')}">${Array.from({ length: MAX }, (_, k) => `<i class="${k < MAX - strikes ? 'on' : ''}"></i>`).join('')}<span>${t('Savcının sabrı')}</span></div></header>
      ${mug()}
      <blockquote class="claim ${fresh ? 'type' : ''}">“${c.text}”</blockquote>
      <div class="ask">${t('Bu ifadeyi hangi delil çürütüyor?')}</div>${msg ? `<div class="pros">${msg}</div>` : ''}
      <div class="evpick">${state.evidence.map((id) => `<button class="pk ${sel === id ? 'on' : ''}" data-id="${id}"><b>${EVIDENCE[id].title}</b><small>${EVIDENCE[id].app} · ${EVIDENCE[id].time}</small></button>`).join('')}</div>
      <div class="ibar"><button class="ghostb" data-a="quit">${t('Geri çekil')}</button><button class="tbtn sm" data-a="present" ${sel ? '' : 'disabled'}>${t('Delili sun')}</button></div>
    </div>`;
    if (fresh) { sfx.notif(); }
    el.querySelectorAll('.pk').forEach((b) => b.onclick = () => { sel = sel === b.dataset.id ? null : b.dataset.id; sfx.key(); vibrate(8); const st = el.scrollTop; draw(false); el.scrollTop = st; });
    el.querySelector('[data-a=quit]').onclick = () => { sfx.tap(); confirmSheet(t('Geri çekil'), t('Sorgu biter ve {name} serbest kalır. Telefona dönüp daha fazla delil arayabilirsin.', { name: sus.name }), t('Geri çekil'), () => showEnding('weak', strikes)); };
    el.querySelector('[data-a=present]').onclick = present;
  };
  const present = () => {
    const c = claims[i];
    const box = el.querySelector('.interro');
    if (c.ok.includes(sel)) {
      sfx.evidence(); vibrate([30, 60, 80]);
      box.insertAdjacentHTML('beforeend', `<div class="objection"><span>${t('ÇELİŞKİ')}</span></div>`);
      setTimeout(() => {
        el.innerHTML = `<div class="interro"><header><div><small>${(CASE.room || t('Sorgu odası · 09:10'))}</small><b>${t('İfade')} ${i + 1}/${claims.length}</b></div></header>
          ${mug('shaken')}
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
      const lines = [t('Savcı: "Bu, söylediğini çürütmüyor. Başka bir şeyin var mı?"'), t('Avukat gülümsüyor: "Müvekkilim bununla ne alakası olduğunu soruyor."'), t('Savcı dosyayı kapatıyor: "Yeter. Elimizde bir şey yok."')];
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
  const sus = CASE.suspects.find((x) => x.id === ACCUSE.answer.who);
  let verdict, cls, title, paras, showArt = false;
  if (kind === 'ok') {
    verdict = t('Dava çözüldü'); cls = 'ok'; showArt = !!ENDING.art;
    title = ENDING.title;
    paras = ENDING.paras;
  } else if (kind === 'weak' || kind === 'motive') {
    verdict = t('Yetersiz delil'); cls = 'mid';
    title = t('Doğru kişi, ama savcı ikna olmadı.');
    paras = [
      kind === 'motive' ? ENDING.motive : ENDING.weak,
      t('{name} serbest bırakıldı. Telefona dönüp onu olaya bağlayan delilleri bulabilirsin.', { name: sus.name }),
    ];
  } else {
    verdict = t('Yanlış sonuç'); cls = 'bad';
    title = accuse.who === 'accident' ? t('Dosya kapandı.') : t('Yanlış kişi.');
    paras = [ENDING.wrong?.[accuse.who] || '', t('Telefona dönüp saatleri yeniden karşılaştırabilirsin.')];
  }
  const total = Object.keys(EVIDENCE).length, keys = Object.keys(EVIDENCE).filter((k) => EVIDENCE[k].key).length, keyFound = state.evidence.filter((k) => EVIDENCE[k].key).length;
  const r = kind === 'ok' ? rank(strikes) : null;
  const mins = Math.max(1, Math.round((state.play || 0) / 60));
  const next = CASES.find((c) => c.id === CASE_ID + 1);
  if (r) {
    const pr = progress(); const old = pr[CASE_ID];
    if (!old || r.score > old.score) { pr[CASE_ID] = { score: r.score, rank: r.title }; localStorage.setItem(PROG_KEY, JSON.stringify(pr)); }
  }
  el.innerHTML = `<div class="end-inner"><div class="verdict ${cls}">${chapterNo()} · ${verdict}</div><h2>${title}</h2>
    ${showArt ? `<div class="end-art" style="animation-delay:.7s">${art(ENDING.art)}${ENDING.credit ? `<div class="credit">${ENDING.credit}</div>` : ''}</div>` : ''}
    ${paras.map((p, i) => `<p style="animation-delay:${0.9 + i * 0.4}s">${p}</p>`).join('')}
    ${r ? `<div class="rank" style="animation-delay:${1.1 + paras.length * 0.4}s"><small>${t('Rütben')}</small><b>${r.title}</b><span>${r.score} / 100</span></div>` : ''}
    <div class="score" style="animation-delay:${1.2 + paras.length * 0.4}s"><span>${t('Bulunan delil')}</span><b>${state.evidence.length} / ${total}</b><span>${t('Kilit delil')}</span><b>${keyFound} / ${keys}</b>${kind === 'ok' ? `<span>${t('Yanlış delil')}</span><b>${strikes}</b>` : ''}<span>${t('Kullanılan ipucu')}</span><b>${state.hint}</b><span>${t('Süre')}</span><b>${t('{n} dk', { n: mins })}</b></div>
    ${cls === 'ok' ? `${next ? `<button class="tbtn" data-a="next">${t('Sonraki bölüm')} <small>${(next[LANG] || next.tr).title}</small></button>` : `<p class="fin">${t('Bütün dosyaları kapattın. Teşekkürler, Komiser.')}</p>`}<button class="tbtn alt" data-a="title">${t('Ana menü')}</button>` : `<button class="tbtn" data-a="retry">${t('Telefona dön')}</button>`}
  </div>`;
  el.classList.add('on'); el.scrollTop = 0;
  if (cls === 'ok') { state.solved = true; save(); sfx.unlock(); stopRain(); } else { sfx.thud(); rain(0.05); }
  el.querySelectorAll('[data-a]').forEach((b) => b.onclick = async (e) => {
    sfx.tap();
    const a = e.currentTarget.dataset.a;
    if (a === 'next') { if (next.id >= 3) await maybeInterstitial(); goChapter(next.id); return; }
    el.classList.remove('on');
    accuse = { who: null, why: null };
    if (a === 'title') { toMenu(); showTitle(); } else startLive();
  });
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
if (sessionStorage.getItem('sonkare.auto')) {
  sessionStorage.removeItem('sonkare.auto');
  initAudio();
  if (state.started) { startRain(); rain(0.05); enterPhone(); } else { reset(); state.started = true; save(); (CASE_ID === 1 && settings.intro ? playIntro : briefing)(); }
} else showTitle();
setTimeout(initAds, 1200);
