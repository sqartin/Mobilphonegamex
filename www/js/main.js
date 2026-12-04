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

export function evBtn(id, { mini = false, label = 'Delil olarak işaretle', pulse = true } = {}) {
  const got = hasEv(id);
  if (mini) return `<button class="evmini ${got ? 'got' : ''}" data-ev="${id}" aria-label="${got ? 'Dosyada' : label}">${got ? IC.check : IC.mag}</button>`;
  return `<button class="evb ${got ? 'got' : ''} ${pulse ? 'pulse' : ''}" data-ev="${id}">${got ? IC.check + 'Dosyada' : IC.mag + label}</button>`;
}

export function addEvidence(id, el) {
  if (!EVIDENCE[id]) return;
  if (hasEv(id)) { toast(`<b>Zaten dosyada</b>${EVIDENCE[id].title}`, 'os', 1600); return; }
  state.evidence.push(id); save();
  sfx.evidence(); vibrate(50);
  toast(`<span class="stamp">${IC.stamp}</span><b>Delil eklendi</b>${EVIDENCE[id].title}`, 'ev', 2600);
  document.querySelectorAll(`[data-ev="${id}"]`).forEach((b) => {
    b.classList.add('got');
    b.innerHTML = b.classList.contains('evmini') ? IC.check : IC.check + 'Dosyada';
  });
  updateCount(true);
  // dedektifin iç sesi: belirli bağlantılar kurulunca
  const pairs = [
    [['umbrella_photo', 'umbrella_post'], 'Aynı şemsiye… Ece o gece oradaydı!'],
    [['raw_original', 'contest_win'], 'Ödül kazanan fotoğrafın orijinali Deniz\'in telefonunda. Ece çalmış.'],
    [['ece_story', 'location'], 'Hikâye "evdeyim" diyor ama konumu Deniz\'in binasında. Mazeret çöktü.'],
    [['kerem_story', 'kerem_left'], 'Kerem 22:52\'de gitmiş, 23:34\'te Beşiktaş\'ta. Kerem değil.'],
    [['deleted_msgs', 'spare_key'], 'Ece\'nin yedek anahtarı vardı ve geleceğini yazmış. Sonra mesajları silmiş.'],
  ];
  for (const [ids, line] of pairs) {
    if (ids.includes(id) && ids.every(hasEv)) setTimeout(() => toast(line, 'note', 4200), 1500);
  }
  if (state.evidence.length === 6) setTimeout(() => toast('Yeterince delil var. Dosyadan suçlamayı yapabilirsin — ama acele etme.', 'note', 4200), 3200);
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
export function toast(html, type = 'os', ms = 2200) {
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = html;
  $('#toasts').appendChild(t);
  const all = $('#toasts').children;
  if (all.length > 3) all[0].remove();
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 400); }, ms);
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
  const word = 'Son Kare';
  el.innerHTML = `
    <div class="bg">${art('sceneStreet')}</div>
    <div class="tape t1"><span>${'OLAY YERİ — GİRMEYİNİZ — '.repeat(12)}</span></div>
    <div class="tape t2"><span>${'DELİL NO 07 — KADIKÖY CUMHURİYET BAŞSAVCILIĞI — '.repeat(8)}</span></div>
    <button class="sound-t" aria-label="Sesi aç/kapat">${isMuted() ? IC.mute : IC.volume}</button>
    <div class="title-inner">
      <div class="case-no">Dosya 2026/1123 · Kadıköy</div>
      <h1>${[...word].map((c, i) => `<span style="animation-delay:${0.5 + i * 0.07}s">${c === ' ' ? '&nbsp;' : c}</span>`).join('')}</h1>
      <p>Bir fotoğrafçı merdivenin dibinde öldü. Herkes kaza diyor. Elinde yalnızca onun telefonu var.</p>
      <div class="btns">
        ${has ? '<button class="tbtn" data-a="cont">Soruşturmaya devam et <small>' + state.evidence.length + ' delil</small></button>' : ''}
        <button class="tbtn ${has ? 'alt' : ''}" data-a="new">${has ? 'Baştan başla' : 'Vakayı aç'}</button>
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
  { art: 'sceneStreet', ts: '23 Kasım 2026 — 02:04 · Moda, Kadıköy', tx: 'Yağmur akşamdan beri dinmedi. Moda Caddesi 41 numaranın önünde iki ekip aracı, mavi-kırmızı ışıklar ıslak asfaltta.' },
  { art: 'sceneStairs', ts: 'Üçüncü kat sahanlığı', tx: 'Deniz Aras, 28 yaşında, serbest fotoğrafçı. Saat 00:10\'da alt kat komşusu tarafından merdiven boşluğunda bulundu.' },
  { art: 'sceneStairs', ts: 'İlk değerlendirme', tx: 'Islak basamaklar. Kırık bir topuk. Ekip "kaza" diye not düştü bile. Ama bileklerindeki morluklar bir düşüşle açıklanamıyor.', pan: true },
  { art: 'scenePhone', ts: '02:11 — Kalorifer peteğinin arkası', tx: 'Ve telefonu. Cebinde değil, çantasında değil… Kaloriferin arkasına sıkışmış. Ekranı çatlak, pil %14.' },
  { art: 'scenePhone', ts: 'Savcılık', tx: 'Savcı dosyayı sabah kapatmak istiyor. Sana bu gece kalan saatleri ve bu telefonu verdi.', pan: true },
  { art: 'sceneStreet', ts: 'Sen', tx: 'Gerçek, bu ekranın içinde bir yerde. Mesajlar, fotoğraflar, silinmiş izler… Deniz\'in son gecesini yeniden kur.' },
];

function playIntro() {
  const el = $('#intro');
  el.innerHTML = `${INTRO.map((s, i) => `<div class="scene" data-i="${i}"><div class="art ${s.pan ? 'pan-l' : ''}">${art(s.art)}</div><div class="vignette"></div></div>`).join('')}
    <div class="letterbox top"></div><div class="letterbox bot"></div>
    <div class="subtitle"><div class="ts"></div><div class="tx"></div></div>
    <button class="skip">Geç ›</button>
    <div class="tap-next">dokun ›</div>
    <div class="bag"><div class="pkg"><div class="ph"><span>02:14</span></div><div class="plastic"></div><div class="seal"></div>
      <div class="lbl">DELİL NO: 07<br>Cep telefonu — D. Aras<br>Bulunduğu yer: kalorifer arkası</div></div></div>`;
  el.classList.add('on');
  startRain(); sfx.siren();
  setTimeout(() => el.classList.add('bars'), 100);

  let i = -1, typing = null, done = false, full = '';
  const ts = $('.subtitle .ts', el), tx = $('.subtitle .tx', el);

  const type = (text) => {
    clearInterval(typing); full = text; let n = 0;
    tx.innerHTML = '<span class="cur"></span>';
    typing = setInterval(() => {
      n++;
      tx.innerHTML = text.slice(0, n) + '<span class="cur"></span>';
      if (text[n - 1] && text[n - 1] !== ' ') sfx.type();
      if (n >= text.length) { clearInterval(typing); typing = null; }
    }, 34);
  };
  const next = () => {
    if (done) return;
    if (typing) { clearInterval(typing); typing = null; tx.innerHTML = full + '<span class="cur"></span>'; return; }
    i++;
    if (i >= INTRO.length) return finish();
    el.querySelectorAll('.scene').forEach((s) => s.classList.toggle('on', +s.dataset.i === i));
    ts.textContent = INTRO[i].ts;
    if (i === 1) sfx.heartbeat();
    if (i === 3) { sfx.thud(); vibrate(60); }
    setTimeout(() => type(INTRO[i].tx), 500);
  };
  const finish = () => {
    if (done) return; done = true; clearInterval(typing);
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
  if (first) setTimeout(() => !state.unlocked && toast('Kilitli. Önce şifreyi bulmalıyım. Kurbanın dosyasında bir şey olabilir.', 'note', 4500), 1600);
}

function buildLock() {
  const el = $('#lock');
  el.style.display = '';
  el.className = '';
  $('#navbar').classList.add('locked');
  const n = (ic, color, who, text, t) => `<div class="lnotif"><div class="ic" style="background:${color}">${ic}</div><div><b>${who}</b><span>${text}</span></div><small>${t}</small></div>`;
  el.innerHTML = `<div class="wall">${art('wallpaper')}</div>
    <div class="lock-clock"><div class="t">${nowStr()}</div><div class="d">Pazartesi, 23 Kasım</div></div>
    <div class="lock-notifs">
      ${n(IC.chat, '#2BAA72', 'Kerem (2)', 'Hâlâ seviyorum seni', '23:55')}
      ${n(IC.chat, '#2BAA72', 'Ece 💛', 'Neredesin? Uyudum ben bu arada…', '23:52')}
      ${n(IC.chat, '#2BAA72', 'Moda 41 Yönetim (4)', 'Haluk Bey: DENİZ HANIM MERDİVENDE…', '00:10')}
    </div>
    <div class="lock-hint"><svg class="chev" viewBox="0 0 24 24"><path d="M6 15l6-6 6 6" fill="none" stroke="#fff" stroke-width="2"/></svg>Kilidi açmak için yukarı kaydır</div>
    <div class="pinpad">
      <div class="lbl">PIN girin</div>
      <div class="dots"><i></i><i></i><i></i><i></i></div>
      <div class="keys">${[['1', ''], ['2', 'ABC'], ['3', 'DEF'], ['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO'], ['7', 'PQRS'], ['8', 'TUV'], ['9', 'WXYZ']].map(([k, s]) => `<button data-k="${k}">${k}<small>${s || '&nbsp;'}</small></button>`).join('')}
        <button class="ghost" data-k="cancel">İptal</button><button data-k="0">0<small>+</small></button><button class="ghost" data-k="del">Sil</button></div>
      <div class="att"></div>
    </div>`;
  let pin = '', fails = 0, sy = null;
  const toPin = () => { if (!el.classList.contains('pinmode')) { el.classList.add('pinmode'); sfx.open(); } };
  el.addEventListener('pointerdown', (e) => { sy = e.clientY; });
  el.addEventListener('pointerup', (e) => { if (sy !== null && sy - e.clientY > 40) toPin(); sy = null; });
  el.querySelector('.lock-hint').onclick = toPin;
  el.querySelector('.lock-clock').onclick = toPin;
  el.querySelector('.lock-notifs').onclick = () => { toPin(); };
  const dots = el.querySelectorAll('.dots i');
  const draw = () => dots.forEach((d, i) => d.classList.toggle('on', i < pin.length));
  el.querySelectorAll('[data-k]').forEach((b) => b.onclick = () => {
    const k = b.dataset.k; sfx.key(); vibrate(8);
    if (k === 'cancel') { el.classList.remove('pinmode'); pin = ''; draw(); return; }
    if (k === 'del') { pin = pin.slice(0, -1); draw(); return; }
    if (pin.length >= 4) return;
    pin += k; draw();
    if (pin.length === 4) setTimeout(() => {
      if (pin === CASE.victim.pin) unlock();
      else {
        fails++; sfx.error(); vibrate(120);
        const d = el.querySelector('.dots'); d.classList.remove('shake'); void d.offsetWidth; d.classList.add('shake');
        el.querySelector('.att').textContent = `Yanlış PIN · ${fails} deneme`;
        pin = ''; setTimeout(draw, 300);
        if (fails === 3) toast('Dört haneli… Bir tarih olabilir mi? Vaka dosyasında kurbanın ailesine bak.', 'note', 4600);
        if (fails === 6) toast('Annesinin doğum günü: 14 Mart. GGAA → 1403', 'note', 5000);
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
  setTimeout(() => toast('İçerdeyim. Deniz\'in son gecesine bakalım. Önemli bulduğum her şeyi sarı etiketle dosyaya eklemeliyim.', 'note', 5200), 900);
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
    <header><div class="top"><div><div class="no">Dosya 2026/1123</div><h2>${CASE.title}</h2></div><div class="stamp-r">Gizli</div><button class="x" aria-label="Kapat">×</button></div>
    <div class="ftabs">${[['victim', 'Kurban'], ['suspects', 'Şüpheliler'], ['evidence', `Deliller (${state.evidence.length})`], ['timeline', 'Zaman'], ['hint', 'İpucu'], ['accuse', 'Suçla']].map(([k, l]) => `<button data-t="${k}" class="${caseTab === k ? 'on' : ''}">${l}</button>`).join('')}</div></header>
    <div class="fbody"></div></div>`;
  el.classList.add('on'); el.setAttribute('aria-hidden', 'false');
  sfx.open();
  el.querySelector('.shade').onclick = closeCase;
  el.querySelector('.x').onclick = closeCase;
  el.querySelectorAll('[data-t]').forEach((b) => b.onclick = () => { caseTab = b.dataset.t; sfx.tap(); el.querySelectorAll('[data-t]').forEach((x) => x.classList.toggle('on', x === b)); renderCase(); });
  renderCase();
}
function closeCase() { const el = $('#casefile'); el.classList.remove('on'); el.setAttribute('aria-hidden', 'true'); sfx.close(); }
$('#case-tab').onclick = () => openCase();

function renderCase() {
  const body = $('#casefile .fbody');
  body.scrollTop = 0;
  const v = CASE.victim;
  if (caseTab === 'victim') {
    body.innerHTML = `<div class="victim"><div class="polaroid"><div class="ph">D</div><div class="hand">Deniz A.</div></div>
      <div><div class="hand">Kaza değil. Bundan eminim.</div></div></div>
      <h3>Kurban</h3><dl><dt>Ad</dt><dd>${v.name}, ${v.age}</dd><dt>Meslek</dt><dd>${v.job}</dd><dt>Adres</dt><dd>${v.address}</dd><dt>Bulunuş</dt><dd>${v.found}</dd><dt>Annesi</dt><dd>${v.mother}</dd></dl>
      <h3>Adli tıp ön raporu</h3><p>${v.coroner}</p>
      <h3>Delil No: 07</h3><p>Cep telefonu. Kalorifer peteğinin arkasında bulundu. Ekran çatlak, pil %14. Kilitli — 4 haneli PIN.</p>
      <p class="hand">Önemli gördüğün her şeyde sarı etiketi ara. Etiketle → dosyaya eklenir.</p>`;
  } else if (caseTab === 'suspects') {
    body.innerHTML = CASE.suspects.map((s) => {
      const alibi = Object.values(EVIDENCE).some((e, i) => e.alibi === s.id && hasEv(Object.keys(EVIDENCE)[i]));
      return `<div class="sus"><div class="mug" style="background:${s.color}">${s.name[0]}</div><div><b>${s.name}</b><div class="r">${s.role}</div><div>${s.note}</div>${alibi ? '<span class="alibi">Mazeret doğrulandı</span>' : ''}</div></div>`;
    }).join('') + '<p class="hand" style="margin-top:14px">Kim yalan söylüyor? Saatleri karşılaştır.</p>';
  } else if (caseTab === 'evidence') {
    body.innerHTML = state.evidence.length
      ? state.evidence.slice().reverse().map((id) => { const e = EVIDENCE[id]; return `<div class="evcard"><div class="src">${e.app} · ${e.time}</div><b>${e.title}</b><div class="hand">${e.note}</div></div>`; }).join('')
      : '<p>Henüz delil yok.</p><p class="hand">Telefonda gezin; önemli bir şey gördüğünde sarı "Delil olarak işaretle" etiketine dokun.</p>';
  } else if (caseTab === 'timeline') {
    const ord = (t) => { const m = t.match(/(\d+) (\w+) (\d+):(\d+)/); if (!m) return 0; const mo = { Eki: 10, Kas: 11 }[m[2]] || 0; return mo * 1e6 + +m[1] * 1e4 + +m[3] * 100 + +m[4] + (+m[3] < 5 && m[1] === '23' ? 2400 : 0); };
    const items = state.evidence.filter((id) => EVIDENCE[id].time !== '—').sort((a, b) => ord(EVIDENCE[a].time) - ord(EVIDENCE[b].time));
    const fixed = [['22 Kas 23:30 – 00:15', 'Adli tıp: tahmini ölüm aralığı', true], ['23 Kas 00:10', 'Haluk Sezer cesedi buluyor', false]];
    body.innerHTML = `<div class="tl">${items.map((id) => `<div class="it ${EVIDENCE[id].key ? 'k' : ''}"><div class="tm">${EVIDENCE[id].time}</div>${EVIDENCE[id].title}</div>`).join('')}
      ${fixed.map(([t, l, k]) => `<div class="it ${k ? 'k' : ''}"><div class="tm">${t}</div><span class="lk">${l}</span></div>`).join('')}</div>
      ${items.length < 3 ? '<p class="hand">Delil topladıkça zaman çizelgesi dolacak.</p>' : ''}`;
  } else if (caseTab === 'hint') {
    const shown = HINTS.slice(0, state.hint);
    body.innerHTML = `${shown.map((h) => `<div class="hint-card hand">${h}</div>`).join('') || '<p>İpucu almadan çözmeye çalış — ama takılırsan sorun yok.</p>'}
      ${state.hint < HINTS.length ? '<button class="fbtn ghost" id="more-hint">Bir ipucu daha göster</button>' : '<p class="hand">Tüm ipuçları açıldı.</p>'}`;
    const mh = $('#more-hint'); if (mh) mh.onclick = () => { state.hint++; save(); sfx.tap(); renderCase(); };
  } else if (caseTab === 'accuse') {
    renderAccuse(body);
  }
}

function renderAccuse(body) {
  const n = state.evidence.length;
  if (n < 5) {
    body.innerHTML = `<p>Savcıya gitmeden önce en az <b>5 delil</b> toplamalısın.</p><p>Şu an: <b>${n}/5</b></p><p class="hand">Telefonda henüz bakmadığın uygulamalar var mı?</p>`;
    return;
  }
  const ch = (group, list, sel) => `<div class="choices">${list.map((o) => `<button class="choice ${sel === o.id ? 'on' : ''}" data-g="${group}" data-id="${o.id}"><span class="box"></span>${o.label}</button>`).join('')}</div>`;
  body.innerHTML = `<p class="hand">Bir kez suçladığında savcı kararını verir. Emin ol.</p>
    <h3>1. Deniz'in ölümünden kim sorumlu?</h3>${ch('who', ACCUSE.who, accuse.who)}
    <h3>2. Sebep neydi?</h3>${ch('why', ACCUSE.why, accuse.why)}
    <h3>3. Savcıya sunacağın en güçlü 3 delil</h3><div class="step-lbl">${accuse.proof.length}/3 seçildi</div>
    <div class="choices">${state.evidence.map((id) => `<button class="choice ${accuse.proof.includes(id) ? 'on' : ''}" data-g="proof" data-id="${id}"><span class="box"></span><span>${EVIDENCE[id].title}<small>${EVIDENCE[id].app} · ${EVIDENCE[id].time}</small></span></button>`).join('')}</div>
    <button class="fbtn red" id="do-accuse" ${accuse.who && accuse.why && accuse.proof.length === 3 ? '' : 'disabled'}>Savcıya sun</button>`;
  body.querySelectorAll('.choice').forEach((b) => b.onclick = () => {
    const g = b.dataset.g, id = b.dataset.id; sfx.key();
    if (g === 'proof') {
      const i = accuse.proof.indexOf(id);
      if (i >= 0) accuse.proof.splice(i, 1); else if (accuse.proof.length < 3) accuse.proof.push(id); else { toast('En fazla 3 delil seçebilirsin', 'os', 1400); return; }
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
    verdict = 'Çözüldü'; cls = 'ok'; showArt = true;
    title = 'Ece Tunç, sabah 09:40\'ta gözaltına alındı.';
    paras = [
      'Konum kaydı, şemsiye fotoğrafı ve ses kaydı karşısında Ece uzun süre sustu. Sonra anlattı: Yalnızca konuşmaya gitmişti. Deniz telefonu kayda aldığını fark ettirince telefonu almak istedi. Bilekten tuttu, çekiştirdi… ve Deniz basamakları göremedi.',
      'Haluk Bey kapısını açtığında Ece karanlıkta telefonu arıyordu. Bulamadı. Kaloriferin arkasına kaymıştı. Koşarak indi, eve gidip "uyudum" mesajını yazdı, konum paylaşımını kapattı, mesajlarını sildi.',
      'Ama telefon her şeyi hatırlıyordu.',
      'İstanbul Işıkları jürisi ödülü geri aldı. "Galata\'da Martı" ertesi ay Erkmen Galeri\'de, asıl sahibinin adıyla sergilendi.',
    ];
  } else if (whoOk) {
    verdict = 'Yetersiz delil'; cls = 'mid';
    title = 'Doğru kişi. Ama savcı ikna olmadı.';
    paras = [
      whyOk ? 'Motivi doğru kurdun. Ancak sunduğun deliller Ece\'yi o gece olay yerine bağlamaya yetmedi.' : 'Ece\'den şüphelenmekte haklıydın ama sebebi yanlış kurdun. Savunma avukatı tutarsızlığı hemen yakaladı.',
      'Ece serbest bırakıldı. Dosya hâlâ açık — telefona dön ve o gece onu binaya bağlayan izleri bul.',
    ];
  } else {
    verdict = 'Dosya kapandı'; cls = 'bad';
    const wrong = {
      kerem: 'Kerem gözaltına alındı ama Beşiktaş\'taki kameralar ve taksi kaydı onu 23:00\'ten sonra karşı yakada gösterdi. 48 saat sonra serbest kaldı.',
      haluk: 'Haluk Bey yaşlı ve öfkeliydi, ama düşme sesini duyup kapısını açan oydu. İfadesi, merdivenden koşarak inen birini anlatıyordu.',
      murat: 'Murat Erkmen o gece bir açılış davetindeydi. Üstelik Deniz\'e yardım etmeye çalışan tek kişiydi.',
      accident: 'Dosya "kaza" olarak kapandı. Deniz\'in fotoğrafı başka birinin adıyla sergilenmeye devam etti.',
    };
    title = 'Yanlış kişi.';
    paras = [wrong[accuse.who] || '', 'Gerçek katil o gece kendi evine döndü ve hiçbir şey olmamış gibi davranmaya devam etti.', 'Telefona dön. Saatleri karşılaştır. Kim yalan söylüyor?'];
  }
  const found = state.evidence.length, keys = Object.keys(EVIDENCE).filter((k) => EVIDENCE[k].key).length, keyFound = state.evidence.filter((k) => EVIDENCE[k].key).length;
  el.innerHTML = `<div class="end-inner"><div class="verdict ${cls}">${verdict}</div><h2>${title}</h2>
    ${showArt ? `<div class="end-art" style="animation-delay:.6s">${art('gull')}<div class="credit">"Galata'da Martı" — Fotoğraf: Deniz Aras (1998–2026)</div></div>` : ''}
    ${paras.map((p, i) => `<p style="animation-delay:${0.8 + i * 0.5}s">${p}</p>`).join('')}
    <div class="score" style="animation-delay:${1 + paras.length * 0.5}s">Toplanan delil: ${found}/${Object.keys(EVIDENCE).length}<br>Kilit delil: ${keyFound}/${keys}<br>Kullanılan ipucu: ${state.hint}/${HINTS.length}</div>
    ${cls === 'ok' ? '<button class="tbtn" data-a="title">Ana menüye dön</button>' : '<button class="tbtn" data-a="retry">Soruşturmaya geri dön</button>'}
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
