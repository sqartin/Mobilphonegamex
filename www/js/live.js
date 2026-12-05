// Canlı olaylar: soruşturma sürerken telefona mesaj, arama ve bildirim gelir;
// amir telsizden konuşur. Her olay bir kez tetiklenir ve kayda yazılır.
import { CASE, CHATS, EVIDENCE, CASE_ID, LIVE } from './data.js';
import { t, settings, LANG } from './settings.js';
import { IC } from './icons.js';
import { sfx, vibrate, loadTrack, playTrack, setRain } from './audio.js';
import { state, save, toast, nowStr, hasEv, openApp } from './main.js';
import { APPS, appendLive, queueChat, setTyping } from './apps.js';

const $ = (s, r = document) => r.querySelector(s);
let timer = 0, elapsed = 0, busy = false;

const fired = (k) => state.fired?.[k];
const fire = (k) => { state.fired = state.fired || {}; state.fired[k] = Date.now(); save(); };
const since = (k) => (Date.now() - fired(k)) / 1000;
const BADGE0 = APPS.chat.badge;

// ---- kayıttan canlı mesajları geri yükle ----
export function restoreLive() {
  for (const [id, msgs] of Object.entries(state.live || {})) {
    const c = CHATS.find((x) => x.id === id);
    if (!c || c._restored) continue;
    c._restored = true;
    c.days.push({ day: t('Bugün'), msgs: [], _live: true });
    msgs.forEach((m) => { c.days.at(-1).msgs.push(m); c.last = m[2]; });
  }
}

function pushMsg(id, text, opt = {}) {
  const c = CHATS.find((x) => x.id === id);
  const m = ['them', text, nowStr(), opt];
  state.live = state.live || {};
  if (!state.live[id]) { state.live[id] = []; c.days.push({ day: t('Bugün'), msgs: [], _live: true }); c._restored = true; }
  state.live[id].push(m); c.days.at(-1).msgs.push(m);
  c.last = m[2]; c.unread = (state.seen['chat_' + id] ? 0 : c.unread) + 1;
  state.seen['chat_' + id] = false; state.seen.chat = false;
  APPS.chat.badge = (APPS.chat.badge || 0) + 1;
  save();
  const shown = appendLive(id, m);
  // ana ekrandaki rozet
  const ic = document.querySelector('#home [data-app="chat"]');
  if (ic) { let b = ic.querySelector('.badge'); if (!b) { b = document.createElement('span'); b.className = 'badge'; ic.appendChild(b); } b.textContent = APPS.chat.badge; }
  if (!shown) headsUp({ app: 'chat', title: c.name, text, onTap: () => { queueChat(id); openApp('chat', null); } });
  else { sfx.type(); vibrate(10); }
}

// sırayla, "yazıyor…" göstergesiyle mesaj gönder
function sendSeq(id, texts, done) {
  let i = 0;
  const next = () => {
    if (i >= texts.length || !timer) { setTyping(id, false); done && done(); return; }
    setTyping(id, true);
    setTimeout(() => { setTyping(id, false); if (!timer) return; pushMsg(id, texts[i++]); setTimeout(next, 1400 + Math.random() * 900); }, 1600 + texts[i].length * 35);
  };
  next();
}

// ---- telefonun üstünden inen bildirim ----
export function headsUp({ app, icon, color, title, text, onTap }) {
  const a = APPS[app] || {};
  const el = document.createElement('div');
  el.className = 'headsup';
  el.innerHTML = `<span class="hi" style="background:${color || a.bg || '#3A4048'};color:${a.fg || '#fff'}">${icon || a.icon || IC.bell}</span><div><b>${title}</b><span>${text}</span></div><small>${t('şimdi')}</small>`;
  $('#screen').appendChild(el);
  requestAnimationFrame(() => el.classList.add('on'));
  sfx.notif(); vibrate(30);
  const hide = () => { el.classList.remove('on'); setTimeout(() => el.remove(), 400); };
  const tm = setTimeout(hide, 4800);
  el.onclick = () => { clearTimeout(tm); hide(); onTap && onTap(); };
  // yukarı kaydırarak kapat
  let y0 = null;
  el.addEventListener('pointerdown', (e) => { y0 = e.clientY; });
  el.addEventListener('pointerup', (e) => { if (y0 !== null && e.clientY - y0 < -20) { clearTimeout(tm); hide(); } y0 = null; });
}

// ---- telsiz ----
function radio(text) {
  sfx.radio();
  toast(text, 'radio', 5200, CASE.radioFrom || t('Telsiz · Komiser Aylin'));
}

// ---- gelen arama ----
function incomingCall(name, color, clip, after) {
  busy = true;
  const el = document.createElement('div');
  el.className = 'incall';
  el.innerHTML = `<div class="ic-top"><small>${t('Sohbet · sesli arama')}</small><div class="ava" style="background:${color}">${name[0]}</div><h2>${name}</h2><p class="st">${t('Gelen arama')}</p></div>
    <div class="ic-act"><div class="ic-btns"><button class="dec" aria-label="${t('Reddet')}">${IC.phone}</button><button class="acc" aria-label="${t('Cevapla')}">${IC.phone}</button></div>
    <div class="ic-lbl"><span>${t('Reddet')}</span><span>${t('Cevapla')}</span></div></div>`;
  $('#screen').appendChild(el);
  document.body.classList.add('in-call');
  requestAnimationFrame(() => el.classList.add('on'));
  let ringT = 0, done = false;
  const ring = () => { sfx.ring(); vibrate(400); };
  ring(); ringT = setInterval(ring, 2600);
  const finish = (how) => {
    if (done) return; done = true; clearInterval(ringT);
    el.querySelector('.st').textContent = t('Arama sonlandı');
    el.classList.add('ended');
    setTimeout(() => { el.classList.remove('on'); document.body.classList.remove('in-call'); setTimeout(() => el.remove(), 400); busy = false; after && after(how); }, how === 'answered' ? 1400 : 500);
  };
  const missT = setTimeout(() => finish('missed'), 18000);
  el.querySelector('.dec').onclick = () => { clearTimeout(missT); sfx.tap(); finish('declined'); };
  el.querySelector('.acc').onclick = async () => {
    clearTimeout(missT); clearInterval(ringT); sfx.tap(); vibrate(20);
    el.classList.add('live');
    el.querySelector('.ic-btns').innerHTML = `<button class="dec" aria-label="${t('Kapat')}">${IC.phone}</button>`;
    el.querySelector('.ic-lbl').innerHTML = '';
    const st = el.querySelector('.st');
    let s = 0; const clock = setInterval(() => { s++; st.textContent = `0:${String(s).padStart(2, '0')}`; }, 1000);
    st.textContent = '0:00';
    setRain(0.01);
    let h = null;
    const end = () => { clearInterval(clock); h && h.stop(); setRain(0.05); finish('answered'); };
    el.querySelector('.dec').onclick = end;
    try { const buf = await loadTrack(clip); if (!done) h = playTrack(buf, 0, end); } catch (e) { setTimeout(end, 4000); }
  };
}

// ---- senaryo ----
const EVENTS_C1 = [
  { id: 'radio1', when: () => elapsed > 10, run: () => radio(t('Telefonu açmışsın, güzel. Savcı sabah sekizde dosyayı kaza diye kapatacak. Ne bulursan dosyaya ekle.')) },
  { id: 'news', when: () => elapsed > 45, run: () => headsUp({ icon: IC.bell, color: '#C0392B', title: t('Haberler'), text: t('Moda\'da 28 yaşındaki fotoğrafçı apartman merdiveninde ölü bulundu. Polis kaza ihtimali üzerinde duruyor.') }) },
  { id: 'ece1', when: () => elapsed > 80 || (elapsed > 40 && state.evidence.length >= 3), run: () => sendSeq('ece', [t('deniz'), t('polis aradı az önce. haluk bey bulmuş seni'), t('keşke dün gece gelseydim 😭')], () => {
    if (settings.guide && hasEv('location')) setTimeout(() => toast(t('"Keşke gelseydim" mi? Konum kaydına göre 23:36\'da binadaydı.'), 'note', 4800), 2500);
  }) },
  // mesajlar okununca Ece arar
  { id: 'ece2', when: () => fired('ece1') && state.seen.chat_ece && since('ece1') > 25, run: () => sendSeq('ece', [t('mesajlarım okundu görünüyor'), t('telefonun kimde?')], () => setTimeout(() => {
    if (!timer) return;
    const c = CHATS.find((x) => x.id === 'ece');
    incomingCall(c.name, c.color, `audio/ece_call_${LANG}.mp3`, (how) => {
      if (how === 'answered') {
        setTimeout(() => toast(state.seen.voicetip ? t('Bu ses… Ses kaydındaki kadının sesi.') : t('Bu sesi bir yerden tanıyor gibiyim. Ses kaydedicide bir kayıt vardı.'), 'note', 5200), 900);
        fire('ece_answered');
      } else {
        setTimeout(() => timer && sendSeq('ece', [how === 'declined' ? t('neden reddediyorsun') : t('aç şu telefonu')]), 3000);
      }
    });
  }, 4000)) },
  { id: 'kerem', when: () => elapsed > 260 && fired('ece1'), run: () => sendSeq('kerem', [t('deniz\'in telefonu kimde'), t('polis mi aldı'), t('ona son yazdığım şey o saçmalıklar olmasın istemiştim')]) },
  { id: 'radio_key', when: () => state.evidence.some((id) => EVIDENCE[id]?.key), run: () => radio(t('Bu önemli. Kaza olsaydı bunun açıklaması olmazdı. Devam et.')) },
  { id: 'radio_5', when: () => state.evidence.length >= 5, run: () => radio(t('Savcıya götürecek kadar şeyin var. Hazır olduğunda dosyadan Suçla\'ya geç. Tek şansın olacak.')) },
  // kilit delil birikince Ece telaşlanıyor; Komiser baskı yapıyor
  { id: 'ece3', when: () => hasEv('voice') && fired('ece1') && !busy, run: () => sendSeq('ece', [t('o kaydı dinlediysen'), t('yanlış anlıyorsun. her şeyi açıklayabilirim'), t('kimsen lütfen önce benimle konuş. polise verme')], () => {
    setTimeout(() => timer && radio(t('Ece Tunç az önce binanın önünden geçti, ekip gördü. Bir şeyden haberi var. Acele et.')), 6000);
  }) },
  { id: 'ece_find', when: () => fired('ece3') && since('ece3') > 50, run: () => { state.ecelive = true; save(); headsUp({ app: 'find', title: t('Bul'), text: t('Ece Tunç konumunu yeniden paylaşmaya başladı · Moda Cad. 120 m'), onTap: () => openApp('find', null) }); } },
  { id: 'radio_time', when: () => elapsed > 420 && state.evidence.length < 5, run: () => radio(t('Saat üçü geçti. Sekizde savcı dosyayı kaza diye kapatıyor. Neredeyiz?')) },
  { id: 'cloud_hint', when: () => elapsed > 300 && !state.cloud && state.seen.sms, run: () => headsUp({ app: 'cloud', title: 'Bulut Foto', text: t('Yeni cihazdan giriş denemesi. Doğrulama kodunu gir.'), onTap: () => openApp('cloud', null) }) },
  { id: 'radio_alibi', when: () => hasEv('kerem_left') && hasEv('kerem_story'), run: () => radio(t('Kerem\'in mazereti sağlam görünüyor. Başka birine bak.')) },
];

// Diğer bölümler: olaylar veriden gelir.
// { id, after: sn, ev: 'delil', count: n, read: 'sohbetId', kind: 'msg'|'radio'|'news', chat, texts, title, text }
const GENERIC = [
  { id: 'radio_key', when: () => state.evidence.some((id) => EVIDENCE[id]?.key), run: () => radio(t('Bu önemli. Kaza olsaydı bunun açıklaması olmazdı. Devam et.')) },
  { id: 'radio_5', when: () => state.evidence.length >= 5, run: () => radio(t('Savcıya götürecek kadar şeyin var. Hazır olduğunda dosyadan Suçla\'ya geç. Tek şansın olacak.')) },
];
function fromData(e) {
  return {
    id: e.id,
    when: () => (e.after == null || elapsed > e.after) && (!e.ev || hasEv(e.ev)) && (!e.count || state.evidence.length >= e.count) && (!e.read || state.seen['chat_' + e.read]) && (!e.afterEvent || (fired(e.afterEvent) && since(e.afterEvent) > (e.delay || 20))),
    run: () => {
      if (e.kind === 'radio') radio(e.text);
      else if (e.kind === 'news') headsUp({ icon: IC.bell, color: '#C0392B', title: e.title || t('Haberler'), text: e.text });
      else if (e.kind === 'msg' && CHATS.some((c) => c.id === e.chat)) sendSeq(e.chat, e.texts || [e.text]);
    },
  };
}
const EVENTS = CASE_ID === 1 ? EVENTS_C1 : [...LIVE.map(fromData), ...GENERIC];

function tick() {
  if (document.hidden) return;
  if ($('#title-screen.on, #intro.on, #ending.on, #casefile.on')) return;
  elapsed++;
  state.play = (state.play || 0) + STEP / 1000;
  if (elapsed % 10 === 0) save();
  if (busy) return;
  for (const e of EVENTS) {
    if (fired(e.id)) continue;
    if (e.when()) { fire(e.id); e.run(); break; }
  }
}

// yeni oyunda canlı mesajları geri al
export function resetLive() {
  stopLive();
  CHATS.forEach((c) => { c.days = c.days.filter((d) => !d._live); c._restored = false; });
  APPS.chat.badge = BADGE0;
}

// test için: localStorage 'sonkare.fast' = 1 iken olaylar 10 kat hızlı
const STEP = localStorage.getItem('sonkare.fast') ? 100 : 1000;
export function startLive() { if (!timer) timer = setInterval(tick, STEP); }
export function stopLive() { clearInterval(timer); timer = 0; elapsed = 0; document.querySelectorAll('.incall, .headsup').forEach((n) => n.remove()); document.body.classList.remove('in-call'); busy = false; }
