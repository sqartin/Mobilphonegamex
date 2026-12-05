import { CASE, CHATS, CALLS, MAILS, SMS, NOTES, PHOTOS, KARE, VOICE, FIND, NOTIF_HISTORY, CLOUD, CONTACTS, VOICE_OTHERS, TIPS } from './data.js';
import { art } from './art.js';
import { IC } from './icons.js';
import { sfx, vibrate, initAudio, loadTrack, playTrack, setRain } from './audio.js';
import { evBtn, toast, state, save } from './main.js';
import { t as T } from './settings.js';

const bar = (title, { sub = '', right = '', back = true } = {}) =>
  `<div class="bar">${back ? `<button class="ib" data-back aria-label="${T('Geri')}">${IC.back}</button>` : '<span style="width:8px"></span>'}<h1>${title}${sub ? `<small>${sub}</small>` : ''}</h1>${right}</div>`;
const wireBack = (pg, ctx) => pg.querySelectorAll('[data-back]').forEach((b) => b.onclick = () => ctx.pop());
const av = (initials, color, size = 46) => `<div class="avatar" style="background:${color};width:${size}px;height:${size}px">${initials}</div>`;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const WHO_COL = ['#E8A65B', '#B48EE0', '#6FC3E8', '#7BD88F', '#F07C8C', '#E6D36A'];
const captured = []; // kamerayla çekilen kareler (oturumluk)
let pendingChat = null;
export function queueChat(id) { pendingChat = id; }
const bubbleHTML = (c, [from, text, time, x = {}]) => {
  const me = from === 'me';
  if (x.sys) return `<div class="bub sys">${text} · ${time}</div>`;
  const cls = `bub ${me ? 'me' : 'them'} ${x.deleted ? 'del' : ''}`;
  const who = c.group && !me ? `<span class="who" style="color:${WHO_COL[[...from].reduce((h, ch) => h + ch.charCodeAt(0), 0) % WHO_COL.length]}">${from}</span>` : '';
  const ticks = me ? `<span style="color:#53BDEB">${IC.ticks}</span>` : '';
  const bubble = `<div class="${cls}">${who}${esc(text)}<span class="meta">${time}${ticks}</span></div>`;
  return x.ev ? `<div class="bub-row ${me ? 'me' : ''}">${bubble}${evBtn(x.ev, { mini: true })}</div>` : bubble;
};
// açık sohbete canlı mesaj ekle; sohbet ekranda değilse false
export function appendLive(id, m) {
  const pg = document.querySelector(`.page[data-chat="${id}"]:last-child`);
  if (!pg) return false;
  const c = CHATS.find((x) => x.id === id);
  const box = pg.querySelector('.msgs');
  if (!box.querySelector('.dayp.live')) box.insertAdjacentHTML('beforeend', `<div class="dayp live">${T('Bugün')}</div>`);
  box.insertAdjacentHTML('beforeend', bubbleHTML(c, m).replace('class="bub ', 'class="bub new '));
  const sc = pg.querySelector('.scroll'); sc.scrollTo({ top: sc.scrollHeight, behavior: 'smooth' });
  state.seen['chat_' + id] = true;
  return true;
}
export function setTyping(id, on) {
  const pg = document.querySelector(`.page[data-chat="${id}"]`);
  if (!pg) return;
  const st = pg.querySelector('.bar small');
  if (!st.dataset.orig) st.dataset.orig = st.textContent;
  st.textContent = on ? T('yazıyor…') : T('çevrimiçi');
  st.classList.toggle('typing', on);
}

// ================= SOHBET =================
function chatList(pg, ctx) {
  pg.innerHTML = `${bar(T('Sohbet'), { back: false, right: `<button class="ib" aria-label="${T('Ara')}">${IC.search}</button><button class="ib" aria-label="${T('Menü')}">${IC.more}</button>` })}
    <div class="scroll">${CHATS.map((c) => {
      const lastMsg = c.days.at(-1).msgs.at(-1);
      const who = lastMsg[0] === 'me' ? T('Sen: ') : (c.group ? lastMsg[0] + ': ' : '');
      const unread = c.unread && !state.seen['chat_' + c.id];
      return `<div class="row" data-c="${c.id}" role="button" tabindex="0">${av(c.initials, c.color)}<div class="mid"><b>${c.name}</b><span>${who}${esc(lastMsg[1])}</span></div><div class="end ${unread ? 'hot' : ''}">${c.last}${unread ? `<span class="un">${c.unread}</span>` : ''}</div></div>`;
    }).join('')}</div>`;
  pg.querySelectorAll('[data-c]').forEach((r) => r.onclick = () => {
    state.seen['chat_' + r.dataset.c] = true; save();
    r.querySelector('.un')?.remove(); r.querySelector('.end').classList.remove('hot');
    ctx.push((p) => chatView(p, ctx, CHATS.find((c) => c.id === r.dataset.c)));
  });
  if (pendingChat) { const id = pendingChat; pendingChat = null; pg.querySelector(`[data-c="${id}"]`)?.click(); }
}

function chatView(pg, ctx, c) {
  pg.classList.add('chat-wall');
  pg.dataset.chat = c.id;
  let html = '';
  c.days.forEach((d) => {
    html += `<div class="dayp ${d._live ? 'live' : ''}">${d.day}</div>`;
    d.msgs.forEach((m) => { html += bubbleHTML(c, m); });
  });
  pg.innerHTML = `<div class="bar" style="background:#16202A">${`<button class="ib" data-back aria-label="${T('Geri')}">${IC.back}</button>`}${av(c.initials, c.color, 38)}<h1 style="font-size:17px">${c.name}<small>${c.status}</small></h1><button class="ib" aria-label="${T('Ara')}">${IC.phone}</button></div>
    <div class="scroll"><div class="msgs">${html}</div></div>
    <div class="composer"><div class="inp">${T('Mesaj')}</div><button class="snd" aria-label="${T('Gönder')}">${IC.send}</button></div>`;
  wireBack(pg, ctx);
  const sc = pg.querySelector('.scroll');
  requestAnimationFrame(() => { sc.scrollTop = sc.scrollHeight; });
  pg.querySelector('.composer').onclick = () => toast(T('Bu telefondan mesaj gönderemezsin, delil bozulur.'), 'note', 3000);
  pg.querySelectorAll('.bub.del').forEach((b) => b.onclick = () => toast(T('Mesaj silinmiş. Ama bildirimi telefona gelmişti.'), 'note', 3200));
}

// ================= KARE =================
function kareHome(pg, ctx) {
  let tab = 'feed';
  const draw = () => {
    const body = tab === 'feed' ? `
      <div class="stories">
        <div class="st"><div class="ring seen"><div style="background:#2E6F73">${KARE.me.name[0]}</div></div><span>${T('Hikâyen')}</span></div>
        ${KARE.stories.map((s, i) => `<button class="st" data-s="${i}"><div class="ring ${state.seen['st' + i] ? 'seen' : ''}"><div style="background:${s.color}">${s.user[0].toUpperCase()}</div></div><span>${s.user}</span></button>`).join('')}
      </div>
      ${KARE.feed.map((p, i) => `<article class="post">
        <div class="ph"><div class="av" style="background:${p.color}">${p.user[0].toUpperCase()}</div><div><b>${p.user}</b><small>${p.loc}</small></div></div>
        <div class="img" data-p="${i}">${art(p.art)}<div class="heart-pop">${IC.heartF}</div></div>
        <div class="acts"><button data-like="${i}" aria-label="${T('Beğen')}">${IC.heart}</button>${IC.comment}${IC.share}<span class="sp"></span>${p.ev ? evBtn(p.ev) : ''}${IC.bookmark}</div>
        <div class="txt"><b>${p.likes} ${T('beğenme')}</b></div>
        ${p.caption ? `<div class="txt"><b>${p.user}</b> ${esc(p.caption)}</div>` : ''}
        ${p.comments.map(([u, t]) => `<div class="cm"><b>${u}</b> ${esc(t)}</div>`).join('')}
        <div class="when">${p.time}</div></article>`).join('')}`
      : `<div class="prof"><div class="top"><div class="av">${KARE.me.name[0]}</div><div class="stats"><div><b>${KARE.me.posts}</b>${T('gönderi')}</div><div><b>${KARE.me.followers}</b>${T('takipçi')}</div><div><b>${KARE.me.following}</b>${T('takip')}</div></div></div>
        <div class="bio"><b>${KARE.me.name}</b>\n${KARE.me.bio}</div></div>
        <div class="pgrid">${KARE.myGrid.map((a) => `<div>${art(a)}</div>`).join('')}</div>`;
    pg.innerHTML = `<div class="bar"><span class="kare-logo">${tab === 'feed' ? 'Kare' : KARE.me.user}</span><button class="ib" aria-label="${T('Bildirimler')}">${IC.heart}</button><button class="ib" aria-label="${T('Mesajlar')}">${IC.share}</button></div>
      <div class="scroll">${body}</div>
      <div class="tabs-b"><button data-tab="feed" class="${tab === 'feed' ? 'on' : ''}" aria-label="${T('Akış')}">${IC.home}</button><button aria-label="${T('Ara')}">${IC.search}</button><button data-tab="me" class="${tab === 'me' ? 'on' : ''}" aria-label="${T('Profil')}">${IC.user}</button></div>`;
    pg.querySelectorAll('[data-tab]').forEach((b) => b.onclick = () => { tab = b.dataset.tab; sfx.tap(); draw(); });
    pg.querySelectorAll('[data-s]').forEach((b) => b.onclick = () => openStory(pg, ctx, +b.dataset.s));
    pg.querySelectorAll('[data-like]').forEach((b) => b.onclick = () => like(b));
    pg.querySelectorAll('.img[data-p]').forEach((im) => {
      let last = 0;
      im.onclick = () => {
        const n = Date.now();
        if (n - last < 320) { const h = im.querySelector('.heart-pop'); h.classList.remove('go'); void h.offsetWidth; h.classList.add('go'); like(pg.querySelector(`[data-like="${im.dataset.p}"]`), true); }
        last = n;
      };
    });
  };
  const like = (b, force) => {
    const on = force || !b.classList.contains('liked');
    b.classList.toggle('liked', on); b.innerHTML = on ? IC.heartF : IC.heart; vibrate(10); sfx.tap();
  };
  draw();
}

function openStory(pg, ctx, i) {
  const s = KARE.stories[i];
  if (!s) return;
  state.seen['st' + i] = true; save();
  pg.querySelector(`[data-s="${i}"] .ring`)?.classList.add('seen');
  const old = pg.querySelector('.story-view');
  const v = document.createElement('div');
  v.className = 'story-view';
  if (old) { v.style.animation = 'none'; old.remove(); }
  v.innerHTML = `<div class="prog"><i></i></div><div class="sh"><div class="av" style="background:${s.color}">${s.user[0].toUpperCase()}</div>${s.user} <small>${s.time}</small></div>
    <div class="sim">${art(s.art)}</div><div class="cap">${esc(s.caption)}</div>${s.meta ? `<div class="meta"><span>${s.meta}</span></div>` : ''}
    ${s.ev ? `<div class="sev">${evBtn(s.ev)}</div>` : ''}`;
  pg.appendChild(v);
  sfx.open();
  let timer = setTimeout(() => go(1), 7000);
  const close = () => {
    clearTimeout(timer); ctx.setBack(null);
    v.style.transition = 'transform .25s ease-in, opacity .25s'; v.style.transform = 'translateY(30%) scale(.9)'; v.style.opacity = '0';
    setTimeout(() => v.remove(), 250);
  };
  const go = (d) => { clearTimeout(timer); const n = i + d; if (KARE.stories[n] && n >= 0) openStory(pg, ctx, n); else close(); };
  ctx.setBack(() => { close(); return true; });
  let g = null;
  v.addEventListener('pointerdown', (e) => {
    if (e.target.closest('[data-ev]')) return;
    g = { x: e.clientX, y: e.clientY, t: Date.now(), dy: 0 };
    v.classList.add('paused'); clearTimeout(timer);
    v.setPointerCapture(e.pointerId);
  });
  v.addEventListener('pointermove', (e) => {
    if (!g) return;
    g.dy = Math.max(0, e.clientY - g.y);
    v.style.transform = `translateY(${g.dy}px) scale(${1 - g.dy / 2000})`;
  });
  const up = (e) => {
    if (!g) return;
    const { x, dy, t } = g; g = null;
    v.classList.remove('paused');
    if (dy > 100) { close(); return; }
    v.style.transition = 'transform .25s ease-out'; v.style.transform = '';
    setTimeout(() => { v.style.transition = ''; }, 260);
    if (Date.now() - t < 250 && dy < 10) { go(x - v.getBoundingClientRect().left < v.clientWidth * 0.3 ? -1 : 1); return; }
    timer = setTimeout(() => go(1), 3000);
  };
  v.addEventListener('pointerup', up);
  v.addEventListener('pointercancel', up);
}

// ================= GALERİ =================
function gallery(pg, ctx) {
  const all = [...captured.map((c, i) => ({ id: 'cap' + i, cap: c })), ...PHOTOS];
  pg.innerHTML = `${bar(T('Galeri'), { back: false, right: `<button class="ib" aria-label="${T('Ara')}">${IC.search}</button>` })}
    <div class="scroll"><div class="section-h">${T('Son eklenenler')} · ${all.length} ${T('öğe')}</div>
    <div class="gal-grid">${all.map((p, i) => `<button data-i="${i}" style="animation-delay:${i * 0.03}s" aria-label="${T('Fotoğraf')}">${p.cap ? `<img src="${p.cap}" style="width:100%;height:100%;object-fit:cover" alt="">` : art(p.art)}${p.id === 'p_gull' ? '<span class="vid">RAW</span>' : ''}</button>`).join('')}</div></div>`;
  pg.querySelectorAll('[data-i]').forEach((b) => b.onclick = () => openViewer(pg, ctx, all, +b.dataset.i, b));
}

function openViewer(pg, ctx, all, start, fromEl) {
  let idx = start;
  const v = document.createElement('div');
  v.className = 'viewer';
  v.innerHTML = `<div class="vhead"></div><div class="vimg"><div class="vframe"></div></div>
    <div class="vbar"><button data-a="info">${IC.info}${T('Bilgi')}</button><button data-a="share">${IC.share}${T('Paylaş')}</button><button data-a="edit">${IC.edit}${T('Düzenle')}</button><button data-a="del">${IC.trash}${T('Sil')}</button></div>
    <div class="info-sheet"></div>`;
  pg.appendChild(v);
  const img = v.querySelector('.vimg'), frame = v.querySelector('.vframe'), sheet = v.querySelector('.info-sheet');
  let z = 1;
  const render = () => {
    const p = all[idx];
    v.querySelector('.vhead').innerHTML = bar(p.cap ? T('Az önce') : p.date, { sub: `${p.cap ? '' : p.time + ' · '}${idx + 1} / ${all.length}` });
    v.querySelector('[data-back]').onclick = close;
    frame.innerHTML = p.cap ? `<img src="${p.cap}" alt="">` : art(p.art).replace('slice', 'meet');
    z = 1; frame.style.transform = '';
    sheet.innerHTML = p.cap ? '<div class="grab"></div><dl><dt>' + IC.calendar + '</dt><dd>' + T('Az önce') + '</dd></dl>' : `<div class="grab"></div>
      <dl><dt>${IC.calendar}</dt><dd>${p.date}, ${p.time}</dd>
      <dt>${IC.file}</dt><dd>${p.file}<small>${p.size}</small></dd>
      <dt>${IC.aperture}</dt><dd>${p.cam}</dd>
      <dt>${IC.pin}</dt><dd>${p.loc}</dd></dl>
      ${p.ev ? `<div style="margin-top:18px">${evBtn(p.ev)}</div>` : ''}`;
    if (TIPS[p.id] && !state.seen['tip_' + p.id]) { state.seen['tip_' + p.id] = true; save(); setTimeout(() => toast(TIPS[p.id], 'note', 4200), 700); }
  };
  const close = () => { ctx.setBack(null); v.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200 }).onfinish = () => v.remove(); };
  render();
  const r = fromEl.getBoundingClientRect(), pr = pg.getBoundingClientRect();
  v.animate([{ clipPath: `inset(${r.top - pr.top}px ${pr.right - r.right}px ${pr.bottom - r.bottom}px ${r.left - pr.left}px round 8px)` }, { clipPath: 'inset(0 0 0 0 round 0)' }], { duration: 380, easing: 'cubic-bezier(.2,.9,.25,1)' });
  sfx.open();
  ctx.setBack(() => { if (sheet.classList.contains('on')) { sheet.classList.remove('on'); return true; } close(); return true; });

  const slide = (d) => {
    const n = idx + d;
    if (n < 0 || n >= all.length) { frame.style.transition = 'transform .25s ease-out'; frame.style.transform = ''; return; }
    frame.style.transition = 'transform .2s ease-in, opacity .2s'; frame.style.transform = `translateX(${-d * 100}%)`; frame.style.opacity = '0';
    setTimeout(() => {
      idx = n; sheet.classList.remove('on'); render();
      frame.style.transition = 'none'; frame.style.transform = `translateX(${d * 40}%)`; frame.style.opacity = '0';
      requestAnimationFrame(() => { frame.style.transition = 'transform .28s cubic-bezier(.2,.8,.2,1), opacity .2s'; frame.style.transform = ''; frame.style.opacity = '1'; });
    }, 190);
    sfx.tap();
  };

  // hareketler: yatay = önceki/sonraki, yukarı = bilgi, aşağı = kapat, çift dokunma = yakınlaştır
  let g = null, lastTap = 0;
  img.addEventListener('pointerdown', (e) => {
    g = { x: e.clientX, y: e.clientY, dx: 0, dy: 0, axis: null, t: e.timeStamp, px: 0, py: 0 };
    frame.style.transition = 'none';
    img.setPointerCapture(e.pointerId);
  });
  img.addEventListener('pointermove', (e) => {
    if (!g) return;
    g.dx = e.clientX - g.x; g.dy = e.clientY - g.y;
    if (!g.axis && Math.hypot(g.dx, g.dy) > 8) g.axis = Math.abs(g.dx) > Math.abs(g.dy) ? 'x' : 'y';
    if (z > 1) { frame.style.transform = `translate(${g.dx}px, ${g.dy}px) scale(${z})`; return; }
    if (g.axis === 'x') frame.style.transform = `translateX(${g.dx}px)`;
    if (g.axis === 'y' && g.dy > 0) { frame.style.transform = `translateY(${g.dy}px) scale(${1 - g.dy / 1500})`; v.style.background = `rgba(0,0,0,${1 - g.dy / 500})`; }
  });
  const up = (e) => {
    if (!g) return;
    const { dx, dy, axis, t } = g; g = null;
    const fast = e.timeStamp - t < 250;
    v.style.background = '';
    if (!axis) {
      const now = Date.now();
      if (now - lastTap < 300) {
        z = z === 1 ? 2.4 : 1;
        const rr = img.getBoundingClientRect();
        frame.style.transition = 'transform .25s ease-out';
        frame.style.transformOrigin = `${e.clientX - rr.left}px ${e.clientY - rr.top}px`;
        frame.style.transform = z > 1 ? `scale(${z})` : '';
        lastTap = 0;
      } else lastTap = now;
      return;
    }
    if (z > 1) { frame.style.transition = 'transform .25s ease-out'; frame.style.transform = `scale(${z})`; return; }
    if (axis === 'x' && (Math.abs(dx) > img.clientWidth * 0.22 || (fast && Math.abs(dx) > 30))) { slide(dx < 0 ? 1 : -1); return; }
    if (axis === 'y' && dy > 110) { close(); return; }
    if (axis === 'y' && dy < -50) { sheet.classList.add('on'); sfx.open(); }
    frame.style.transition = 'transform .25s ease-out'; frame.style.transform = '';
  };
  img.addEventListener('pointerup', up);
  img.addEventListener('pointercancel', up);
  // bilgi sayfasını aşağı kaydırarak kapat
  let sg = null;
  sheet.addEventListener('pointerdown', (e) => { if (e.target.closest('[data-ev]')) return; sg = { y: e.clientY }; sheet.style.transition = 'none'; sheet.setPointerCapture(e.pointerId); });
  sheet.addEventListener('pointermove', (e) => { if (sg) sheet.style.transform = `translateY(${Math.max(0, e.clientY - sg.y)}px)`; });
  const sup = (e) => { if (!sg) return; const d = e.clientY - sg.y; sg = null; sheet.style.transition = ''; sheet.style.transform = ''; if (d > 60) sheet.classList.remove('on'); };
  sheet.addEventListener('pointerup', sup); sheet.addEventListener('pointercancel', sup);

  v.querySelectorAll('[data-a]').forEach((b) => b.onclick = () => {
    const a = b.dataset.a; sfx.tap();
    if (a === 'info') sheet.classList.toggle('on');
    else if (a === 'del') toast(T('Delil silinemez.'), 'os', 1800);
    else toast(T('İnceleme modunda bu işlem kapalı.'), 'os', 1600);
  });
}

// ================= KAMERA =================
function camera(pg, ctx) {
  pg.innerHTML = `<div class="cam-view"><canvas></canvas><div class="grid3"></div><div class="focus"></div><div class="flash"></div><div class="cam-note"></div></div>
    <div class="cam-modes"><span>${T('Gece')}</span><span class="on">${T('Fotoğraf')}</span><span>${T('Video')}</span><span>${T('Portre')}</span></div>
    <div class="cam-ctrl"><button class="thumb" aria-label="${T('Galeri')}">${captured[0] ? `<img src="${captured[0]}" alt="">` : art('blurUmbrella')}</button><button class="shut" aria-label="${T('Çek')}"><i></i></button><button class="flip" aria-label="${T('Kamerayı çevir')}">${IC.flip}</button></div>`;
  const view = pg.querySelector('.cam-view');
  const cv = pg.querySelector('canvas');
  const note = pg.querySelector('.cam-note');
  let stream = null, video = null, raf = 0, facing = 'environment';
  const g = cv.getContext('2d');

  // sahte vizör: karanlık merdiven + gren
  const fake = () => {
    cv.width = 270; cv.height = 480;
    let t = 0;
    const loop = () => {
      t++;
      const grd = g.createLinearGradient(0, 0, 0, 480);
      grd.addColorStop(0, '#1B1713'); grd.addColorStop(1, '#0B0907');
      g.fillStyle = grd; g.fillRect(0, 0, 270, 480);
      for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? '#2B2621' : '#332D27'; g.fillRect(0, 300 + i * 22 + Math.sin(t / 40) * 2, 270 - i * 18, 22); }
      g.fillStyle = 'rgba(255,220,160,.06)'; g.beginPath(); g.arc(200 + Math.sin(t / 60) * 6, 120, 90, 0, 7); g.fill();
      const id = g.getImageData(0, 0, 270, 480);
      for (let i = 0; i < id.data.length; i += 4) { const n = (Math.random() - 0.5) * 36; id.data[i] += n; id.data[i + 1] += n; id.data[i + 2] += n; }
      g.putImageData(id, 0, 0);
      raf = requestAnimationFrame(loop);
    };
    loop();
    note.textContent = T('Merdiven sahanlığı · düşük ışık');
  };

  const start = async () => {
    cancelAnimationFrame(raf);
    if (stream) stream.getTracks().forEach((t) => t.stop());
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error('yok');
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: facing }, audio: false });
      video = document.createElement('video'); video.playsInline = true; video.muted = true; video.srcObject = stream;
      view.insertBefore(video, view.firstChild); cv.style.display = 'none';
      await video.play();
      note.textContent = '';
    } catch (e) { cv.style.display = ''; fake(); }
  };
  start();

  view.onclick = (e) => {
    const f = view.querySelector('.focus'); const r = view.getBoundingClientRect();
    f.style.left = `${e.clientX - r.left}px`; f.style.top = `${e.clientY - r.top}px`;
    f.classList.remove('go'); void f.offsetWidth; f.classList.add('go'); sfx.tap();
  };
  pg.querySelector('.shut').onclick = () => {
    sfx.shutter(); vibrate(25);
    const fl = view.querySelector('.flash'); fl.classList.remove('go'); void fl.offsetWidth; fl.classList.add('go');
    const c = document.createElement('canvas');
    if (video && video.videoWidth) { c.width = video.videoWidth / 2; c.height = video.videoHeight / 2; c.getContext('2d').drawImage(video, 0, 0, c.width, c.height); }
    else { c.width = cv.width; c.height = cv.height; c.getContext('2d').drawImage(cv, 0, 0); }
    const url = c.toDataURL('image/jpeg', 0.7);
    captured.unshift(url);
    const th = pg.querySelector('.thumb'); th.innerHTML = `<img src="${url}" alt="">`;
    th.animate([{ transform: 'scale(1.4)' }, { transform: 'scale(1)' }], { duration: 300, easing: 'cubic-bezier(.3,1.4,.5,1)' });
  };
  pg.querySelector('.flip').onclick = () => { facing = facing === 'environment' ? 'user' : 'environment'; sfx.tap(); video?.remove(); video = null; start(); };
  pg.querySelector('.thumb').onclick = () => ctx.goApp('gallery');
  return () => { cancelAnimationFrame(raf); if (stream) stream.getTracks().forEach((t) => t.stop()); };
}

// ================= TELEFON =================
function phone(pg, ctx) {
  let tab = 'log', num = '';
  const draw = () => {
    let body = '';
    if (tab === 'log') {
      body = `<div class="scroll">${CALLS.map((c) => {
        const ic = c.type === 'missed' ? IC.callMiss : c.type === 'in' ? IC.callIn : IC.callOut;
        const col = c.type === 'missed' ? '#FF6B6B' : c.type === 'in' ? '#53BDEB' : '#2BAA72';
        return `<div class="row ${c.type === 'missed' ? 'miss' : ''}" data-call="${c.name}">${av(c.name[0], '#2A3644')}<div class="mid"><b>${c.name}</b><span style="display:flex;gap:4px;align-items:center"><span style="color:${col};display:inline-flex" class="call-ic">${ic}</span>${c.day} ${c.time}${c.dur ? ' · ' + c.dur : ''}</span></div><span style="color:#2BAA72">${IC.phone.replace('<svg', '<svg width="22" height="22"')}</span></div>`;
      }).join('')}</div>`;
    } else if (tab === 'pad') {
      body = `<div class="dial-num">${num || '&nbsp;'}</div><div class="keypad">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'].map((k) => `<button data-k="${k}">${k}</button>`).join('')}</div><button class="call-btn" data-dial aria-label="${T('Ara')}">${IC.phone}</button>`;
    } else {
      body = `<div class="scroll">${CONTACTS.map(([n, c]) => `<div class="row" data-call="${n}">${av(n[0], c)}<div class="mid"><b>${n}</b></div></div>`).join('')}</div>`;
    }
    pg.innerHTML = `${bar(T('Telefon'), { back: false })}<div class="seg"><button data-t="log" class="${tab === 'log' ? 'on' : ''}">${T('Son aramalar')}</button><button data-t="pad" class="${tab === 'pad' ? 'on' : ''}">${T('Tuş takımı')}</button><button data-t="ppl" class="${tab === 'ppl' ? 'on' : ''}">${T('Kişiler')}</button></div>${body}`;
    pg.querySelectorAll('[data-t]').forEach((b) => b.onclick = () => { tab = b.dataset.t; sfx.tap(); draw(); });
    pg.querySelectorAll('[data-k]').forEach((b) => b.onclick = () => { if (num.length < 14) num += b.dataset.k; sfx.key(); pg.querySelector('.dial-num').textContent = num; });
    pg.querySelectorAll('[data-call]').forEach((r) => r.onclick = () => call(r.dataset.call));
    const d = pg.querySelector('[data-dial]'); if (d) d.onclick = () => num && call(num);
  };
  const call = (name) => {
    const c = document.createElement('div');
    c.className = 'calling';
    c.innerHTML = `${av(name[0], '#2A3644')}<h2>${esc(name)}</h2><p>${T('Aranıyor…')}</p><button class="end" aria-label="${T('Kapat')}">${IC.phone}</button>`;
    pg.appendChild(c); sfx.ring();
    const t = setTimeout(() => { c.querySelector('p').textContent = name.startsWith('155') ? T('Bağlanılıyor…') : T('Ulaşılamıyor'); sfx.unreachable(); }, 2400);
    const close = () => { clearTimeout(t); c.remove(); ctx.setBack(null); };
    c.querySelector('.end').onclick = close;
    ctx.setBack(() => { close(); return true; });
    setTimeout(() => toast(T('Bu telefondan aramak şüphelileri uyarır.'), 'note', 3200), 3200);
  };
  draw();
}

// ================= MESAJLAR (SMS) =================
function sms(pg) {
  pg.innerHTML = `${bar(T('Mesajlar'), { back: false })}<div class="scroll">${SMS.map((s) => `<div class="row">${av(s.from[0], '#34495E')}<div class="mid"><b>${s.from}</b><span style="white-space:normal">${esc(s.text)}</span></div><div class="end">${s.time}</div></div>`).join('')}</div>`;
}

// ================= E-POSTA =================
function mail(pg, ctx) {
  pg.innerHTML = `${bar(T('Gelen kutusu'), { back: false, right: `<button class="ib" aria-label="${T('Ara')}">${IC.search}</button>` })}<div class="scroll">${MAILS.map((m) => `<div class="row ${m.unread && !state.seen['mail' + m.id] ? 'unread' : ''}" data-m="${m.id}">${av(m.from[0], '#3E5466', 40)}<div class="mid"><b>${m.from}</b><span class="s">${esc(m.subject)}</span><span>${esc(m.body[0])}</span></div><div class="end">${m.date}</div></div>`).join('')}</div>`;
  pg.querySelectorAll('[data-m]').forEach((r) => r.onclick = () => {
    const m = MAILS.find((x) => x.id === r.dataset.m);
    state.seen['mail' + m.id] = true; save(); r.classList.remove('unread');
    ctx.push((p) => {
      p.innerHTML = `${bar('', { right: `<button class="ib">${IC.trash}</button>` })}<div class="scroll"><div class="mail-body"><h2>${esc(m.subject)}</h2>
        <div class="from">${av(m.from[0], '#3E5466', 40)}<div><b>${m.from}</b><small>${m.addr} · ${m.date} ${m.time}</small></div></div>
        ${m.body.map((t) => `<p>${esc(t)}</p>`).join('')}
        ${m.img ? `<div class="att">${art(m.img)}</div>` : ''}
        ${m.quote ? `<div class="q">${esc(m.quote)}</div>` : ''}
        ${m.ev ? `<div style="margin-top:18px">${evBtn(m.ev)}</div>` : ''}</div></div>`;
      wireBack(p, ctx);
    });
  });
}

// ================= NOTLAR =================
function notes(pg, ctx) {
  pg.innerHTML = `${bar(T('Notlar'), { back: false })}<div class="scroll">${NOTES.map((n) => `<button class="note-card" data-n="${n.id}" style="display:block;width:calc(100% - 28px);text-align:left"><b>${n.title}</b><span>${n.date} · ${esc(n.body.split('\n')[0])}</span></button>`).join('')}</div>`;
  pg.querySelectorAll('[data-n]').forEach((b) => b.onclick = () => {
    const n = NOTES.find((x) => x.id === b.dataset.n);
    ctx.push((p) => {
      p.style.background = '#15130F';
      p.innerHTML = `${bar('')}<div class="scroll"><div class="note-full"><h2>${n.title}</h2><small>${n.date}</small>${esc(n.body)}${n.ev ? `<div style="margin-top:20px">${evBtn(n.ev)}</div>` : ''}</div></div>`;
      wireBack(p, ctx);
    });
  });
}

// ================= BUL =================
function find(pg) {
  const map = `<svg class="mapsvg" viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice">
    <rect width="300" height="300" fill="#E4E7DE"/>
    <path d="M0 0 L120 0 Q90 60 60 80 Q30 120 0 130Z" fill="#AFCFE0"/>
    <path d="M0 210 Q60 220 90 300 L0 300Z" fill="#AFCFE0"/>
    <path d="M40 70 Q80 120 140 140 T260 190" stroke="#FFF" stroke-width="10" fill="none"/>
    <path d="M40 70 Q80 120 140 140 T260 190" stroke="#F3CF7A" stroke-width="5" fill="none"/>
    <path d="M165 0 L165 300 M0 170 L300 210 M220 0 L200 300 M100 160 L130 300" stroke="#fff" stroke-width="6"/>
    <g fill="#D3D8CC">${Array.from({ length: 30 }, (_, i) => `<rect x="${110 + (i % 6) * 32}" y="${20 + Math.floor(i / 6) * 50}" width="22" height="30" rx="3"/>`).join('')}</g>
    <path d="M60 80 Q90 60 120 0" stroke="#86B7CE" stroke-width="2" fill="none"/>
    <text x="20" y="40" fill="#6E95AA" font-size="10" font-family="sans-serif">${CASE.map?.water || ''}</text>
    <text x="172" y="160" fill="#6B6F66" font-size="8" font-family="sans-serif">${CASE.map?.street || ''}</text></svg>`;
  pg.innerHTML = `${bar(T('Bul'), { back: false, sub: T('Konum paylaşımı') })}
    <div class="map">${map}${FIND.map((f, i) => `<div class="pin ${f.ev ? 'stale' : ''}" style="left:${f.x * 100}%;top:${f.y * 100}%"><div class="pa" style="background:${f.color};animation-delay:${0.2 + i * 0.25}s">${f.name[0]}</div><div class="pulse"></div></div>`).join('')}${state.ecelive ? `<div class="pin live-e" style="left:62%;top:58%"><div class="pa" style="background:#C9961B">E</div><div class="pulse"></div></div>` : ''}</div>
    <div class="find-list">${FIND.map((f) => `<div class="row" style="align-items:flex-start">${av(f.name[0], f.color, 42)}<div class="mid"><b>${f.name}</b><span>${f.place}</span><span>${f.time}</span><span style="color:${f.ev ? '#FF9B6B' : '#2BAA72'}">${f.status}</span>${f.ev && state.ecelive ? `<span class="live-st">${T('Şimdi canlı · binaya 120 m · yaklaşıyor')}</span>` : ''}${f.ev ? `<div style="margin-top:10px">${evBtn(f.ev)}</div>` : ''}</div></div>`).join('')}</div>`;
}

// ================= SES KAYDEDİCİ =================
function voice(pg, ctx) {
  const recs = [{ ...VOICE }, ...VOICE_OTHERS.map(([name, date, dur]) => ({ name, date, dur }))];
  const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  pg.innerHTML = `${bar(T('Ses Kaydedici'), { back: false })}<div class="scroll">${recs.map((r, i) => `<div class="rec-row" data-r="${i}" role="button" tabindex="0"><span class="play">${IC.play}</span><div class="mid"><b style="display:block;font-weight:500">${r.name}</b><small style="color:#8C9AA8">${r.date} · ${mmss(r.dur)}</small></div></div>`).join('')}</div>`;
  pg.querySelectorAll('[data-r]').forEach((b) => b.onclick = () => {
    const r = recs[+b.dataset.r];
    if (!r.lines) { toast(T('Kayıtta sadece hışırtı var.'), 'os', 1800); return; }
    ctx.push((p) => player(p, ctx, r));
  });

  function player(p, ctx2, r) {
    const N = 64;
    p.innerHTML = `${bar(r.name, { sub: r.date })}<div class="player">
      <div class="wave loading">${Array.from({ length: N }, () => '<i style="height:6%"></i>').join('')}</div>
      <div class="ptime"><span class="cur">0:00</span><span>${mmss(r.dur)}</span></div>
      <div class="pctrl"><button class="sm" data-j="-10">−10</button><button class="big" aria-label="${T('Oynat')}">${IC.play}</button><button class="sm" data-j="10">+10</button></div>
      <div class="transcript">${r.lines.map(([s, t, k]) => `<p class="${k}" data-s="${s}"><span class="tl">${mmss(s)}</span>${esc(t)}</p>`).join('')}
      <div style="margin-top:12px">${evBtn(r.ev)}</div></div></div>`;
    wireBack(p, ctx2);
    let pos = 0, playing = null, raf = 0, lastLine = -1, buf = null, alive = true;
    const waveEl = p.querySelector('.wave');
    const wave = p.querySelectorAll('.wave i');
    const lines = p.querySelectorAll('.transcript p');
    const big = p.querySelector('.big');
    const fallAt = (r.lines.find(([, t]) => /düşme|fall/.test(t)) || [])[0];
    // seslendirmesi olmayan kayıt: sessiz, döküm metniyle ilerler
    const silent = !r.src;
    if (silent) {
      buf = 'silent';
      wave.forEach((w, i) => { const near = r.lines.some(([s0, , k]) => Math.abs(s0 / r.dur * N - i) < 2.2 && k !== 'sfx'); w.style.height = `${near ? 30 + ((i * 37) % 60) : 4 + ((i * 13) % 12)}%`; });
      waveEl.classList.remove('loading');
    }
    (silent ? Promise.reject(0) : loadTrack(r.src)).then((b) => {
      if (!alive) return;
      buf = b;
      // dalga formu gerçek sesten
      const d = b.getChannelData(0), step = Math.floor(d.length / N);
      const peaks = Array.from({ length: N }, (_, i) => { let m = 0; for (let j = i * step; j < (i + 1) * step; j += 32) m = Math.max(m, Math.abs(d[j])); return m; });
      const mx = Math.max(...peaks) || 1;
      wave.forEach((w, i) => { w.style.height = `${Math.max(4, Math.round(peaks[i] / mx * 100))}%`; });
      waveEl.classList.remove('loading');
    }).catch(() => { waveEl.classList.remove('loading'); });
    const render = () => {
      p.querySelector('.cur').textContent = mmss(pos);
      wave.forEach((w, i) => w.classList.toggle('p', i / N <= pos / r.dur));
      let cur = -1;
      lines.forEach((l, i) => { const on = +l.dataset.s <= pos + 0.05; l.classList.toggle('on', on); if (on) cur = i; });
      if (cur !== lastLine && cur >= 0) {
        if (playing) {
          lines[cur].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
          if (r.lines[cur][0] === fallAt && lastLine === cur - 1) {
            vibrate(220); p.classList.remove('jolt'); void p.offsetWidth; p.classList.add('jolt');
          }
        }
        lastLine = cur;
      }
    };
    const loop = () => { if (!playing) return; pos = playing.pos(); render(); raf = requestAnimationFrame(loop); };
    const start = () => {
      if (!buf) { toast(T('Kayıt yükleniyor…'), 'os', 1200); return; }
      if (pos >= r.dur - 0.2) { pos = 0; lastLine = -1; }
      if (buf === 'silent') {
        const t0 = performance.now() - pos * 1000;
        let ended = false;
        playing = { pos: () => { const x = (performance.now() - t0) / 1000; if (x >= r.dur && !ended) { ended = true; setTimeout(() => { stop(); pos = r.dur; render(); }); } return Math.min(r.dur, x); }, stop: () => {} };
        sfx.radio();
      } else playing = playTrack(buf, pos, () => { stop(); pos = r.dur; render(); });
      big.innerHTML = IC.pause; setRain(0.02);
      loop();
    };
    const stop = () => { if (playing) { pos = playing.pos(); playing.stop(); playing = null; } cancelAnimationFrame(raf); big.innerHTML = IC.play; setRain(0.05); };
    const seek = (t) => { const was = !!playing; stop(); pos = Math.max(0, Math.min(r.dur, t)); lastLine = -1; render(); if (was) start(); };
    big.onclick = () => (playing ? stop() : start());
    p.querySelectorAll('[data-j]').forEach((b) => b.onclick = () => seek(pos + +b.dataset.j));
    lines.forEach((l) => l.onclick = () => seek(+l.dataset.s));
    waveEl.onclick = (e) => { const rr = e.currentTarget.getBoundingClientRect(); seek(((e.clientX - rr.left) / rr.width) * r.dur); };
    render();
    if (!state.seen.voicetip) { state.seen.voicetip = true; save(); setTimeout(() => toast(TIPS.voice || T('Bir satıra dokunarak kaydın o anına atlayabilirsin.'), 'note', 4600), 600); }
    return () => { alive = false; stop(); };
  }
}

// ================= AYARLAR =================
function settings(pg, ctx) {
  const item = (ic, color, t, s, key) => `<div class="row" ${key ? `data-s="${key}"` : ''} role="button" tabindex="0"><span class="si" style="background:${color}">${ic}</span><div class="mid"><b>${t}</b><span>${s}</span></div></div>`;
  pg.innerHTML = `${bar(T('Ayarlar'), { back: false })}<div class="scroll">
    <div class="set-card">${item(IC.wifi, '#3B82F6', T('Ağ ve internet'), CASE.wifi || '—', 'wifi')}${item(IC.battery, '#E5484D', T('Pil'), T('%{n} — Pil tasarrufu açık', { n: CASE.battery || 14 }), 'batt')}</div>
    <div class="set-card">${item(IC.bell, '#F59E0B', T('Bildirimler'), T('Bildirim geçmişi, uygulama bildirimleri'), 'notif')}${FIND ? item(IC.pin, '#10B981', T('Konum'), T('Konum paylaşımı: {n} kişi', { n: FIND.length }), 'loc') : ''}${item(IC.lock, '#6366F1', T('Güvenlik'), T('Ekran kilidi: PIN'), 'sec')}</div>
    <div class="set-card">${item(IC.phoneinfo, '#64748B', T('Telefon hakkında'), `${CASE.device || 'Nova 8'} · NovaOS 15`, 'about')}</div></div>`;
  pg.querySelectorAll('[data-s]').forEach((r) => r.onclick = () => {
    const k = r.dataset.s; sfx.tap();
    if (k === 'notif') ctx.push((p) => {
      p.innerHTML = `${bar(T('Bildirimler'))}<div class="scroll"><div class="set-card">
        <div class="row" data-h role="button" tabindex="0"><div class="mid"><b>${T('Bildirim geçmişi')}</b><span>${T('Son 24 saatte gelen bildirimler')}</span></div></div>
        <div class="row"><div class="mid"><b>${T('Uygulama bildirimleri')}</b><span>${T('12 uygulama')}</span></div></div></div></div>`;
      wireBack(p, ctx);
      p.querySelector('[data-h]').onclick = () => ctx.push((p2) => {
        const list = NOTIF_HISTORY || [];
        p2.innerHTML = `${bar(T('Bildirim geçmişi'), { sub: T('Son 24 saat') })}<div class="scroll"><div class="set-card">${list.length ? list.map((n) => `<div class="nh ${n.key ? 'key' : ''}"><b>${n.app} · ${n.who}</b><small>${n.time}</small><span>${esc(n.text)}</span>${n.ev ? `<div class="evrow">${evBtn(n.ev)}</div>` : ''}</div>`).join('') : `<div class="nh"><span>${T('Bildirim geçmişi kapalı.')}</span></div>`}</div></div>`;
        wireBack(p2, ctx);
        if (TIPS.notif && !state.seen.nhtip) { state.seen.nhtip = true; save(); setTimeout(() => toast(TIPS.notif, 'note', 3800), 900); }
      });
    });
    else if (k === 'loc') ctx.goApp('find');
    else if (k === 'batt') toast(T('Pil %{n}. Şarja takılı.', { n: CASE.battery || 14 }), 'os');
    else if (k === 'about') toast(`${CASE.device || 'Nova 8'} · ${CASE.owner}`, 'os', 2000);
    else if (k === 'sec') toast(T('İnceleme modunda güvenlik ayarları değiştirilemez.'), 'os', 2200);
    else toast(CASE.wifi ? T('{w} ağına bağlı', { w: CASE.wifi }) : T('Bağlı ağ yok'), 'os');
  });
}

// ================= BULUT FOTO =================
function cloud(pg, ctx) {
  const draw = () => {
    if (!state.cloud) {
      let code = '';
      pg.innerHTML = `${bar(CLOUD.name || 'Bulut Foto', { back: false })}<div class="cloud-login">
        <div class="cl-ic">${IC.cloud}</div>
        <h2>${T('Yeni cihazdan giriş')}</h2>
        <p>${T('Güvenliğin için hesabına kayıtlı telefona 6 haneli bir doğrulama kodu gönderdik.')}</p>
        <div class="otp">${'<i></i>'.repeat(6)}</div><div class="cl-err"></div>
        <div class="keypad sm">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].map((k) => k ? `<button data-k="${k}">${k}</button>` : '<span></span>').join('')}</div></div>`;
      const cells = pg.querySelectorAll('.otp i');
      const paint = () => cells.forEach((c, i) => { c.textContent = code[i] || ''; c.classList.toggle('on', i === code.length); });
      paint();
      pg.querySelectorAll('[data-k]').forEach((b) => b.onclick = () => {
        sfx.key(); vibrate(8);
        const k = b.dataset.k;
        if (k === '⌫') { code = code.slice(0, -1); paint(); return; }
        if (code.length >= 6) return;
        code += k; paint();
        if (code.length < 6) return;
        setTimeout(() => {
          if (code === CLOUD.code) { state.cloud = true; save(); sfx.unlock(); vibrate(30); draw(); return; }
          sfx.error(); vibrate(120);
          const o = pg.querySelector('.otp'); o.classList.remove('shake'); void o.offsetWidth; o.classList.add('shake');
          pg.querySelector('.cl-err').textContent = T('Kod hatalı. Kodu SMS ile göndermiştik.');
          code = ''; setTimeout(paint, 300);
        }, 200);
      });
      return;
    }
    pg.innerHTML = `${bar(CLOUD.name || 'Bulut Foto', { back: false, sub: CLOUD.album })}<div class="scroll">
      <div class="cl-album"><div class="cl-thumbs">${CLOUD.files.map((f, i) => `<div>${art(CLOUD.thumbs?.[i] || (CASE.id === 1 ? ['ferry', 'stairs', 'gull', 'lens'][i] : `doc|${f}|night`))}<span>${f}</span></div>`).join('')}</div>
      <div class="cl-mem">${T('Paylaşılan albüm')} · ${CLOUD.members}</div></div>
      <div class="section-h">${T('Etkinlik')}</div>
      ${CLOUD.log.map((l) => `<div class="cl-log ${l.alert ? 'alert' : ''}"><div class="cl-dot"></div><div class="mid"><b>${l.who}</b> ${esc(l.text)}<small>${l.time} · ${l.dev}</small>${l.ev ? `<div style="margin-top:8px">${evBtn(l.ev)}</div>` : ''}</div></div>`).join('')}</div>`;
    if (TIPS.cloud && !state.seen.cloudtip) { state.seen.cloudtip = true; save(); setTimeout(() => toast(TIPS.cloud, 'note', 4200), 900); }
  };
  draw();
}

// ================= HAVA =================
function weather(pg) {
  pg.style.background = '#121A23';
  const W = CASE.weather || {};
  const deg = parseInt(W.temp, 10) || 9;
  const h0 = parseInt(CASE.clock, 10) || 2;
  pg.innerHTML = `${bar(W.city || '', { back: false })}<div class="weather"><div class="big">${W.temp || ''}</div><div>${W.now || ''}</div><div style="opacity:.7;margin-top:4px">${W.desc || ''}</div>
    <div class="hrs">${[0, 1, 2, 3, 4].map((i) => [i ? String((h0 + i) % 24).padStart(2, '0') : T('Şimdi'), `${deg - Math.floor(i / 2)}°`]).map(([h, t]) => `<div><span>${h}</span>${IC.weather.replace('<svg', '<svg width="22" height="22" style="margin:auto"')}<b>${t}</b></div>`).join('')}</div>
    ${W.note ? `<p style="margin-top:40px;color:#8C9AA8;font-size:13px">${W.note}</p>` : ''}</div>`;
}

const unreadChats = CHATS.reduce((n, c) => n + (c.unread || 0), 0);
const unreadMail = MAILS.filter((m) => m.unread).length;
const missed = CALLS.filter((c) => c.type === 'missed').length;
export const APPS = {
  chat: { name: T('Sohbet'), icon: IC.chat, bg: '#1FA463', render: chatList, badge: unreadChats },
  kare: { name: 'Kare', icon: IC.kare, bg: '#D6456B', render: kareHome, badge: KARE?.stories?.length || 0 },
  camera: { name: T('Kamera'), icon: IC.camera, bg: '#3A4048', render: camera },
  gallery: { name: T('Galeri'), icon: IC.gallery, bg: '#ECE7DF', fg: '#B8322A', render: gallery },
  phone: { name: T('Telefon'), icon: IC.phone, bg: '#2F6FE0', render: phone, badge: missed },
  sms: { name: T('Mesajlar'), icon: IC.sms, bg: '#4E74D9', render: sms },
  mail: { name: T('E-posta'), icon: IC.mail, bg: '#ECEFF3', fg: '#D9442F', render: mail, badge: unreadMail },
  notes: { name: T('Notlar'), icon: IC.notes, bg: '#F2C230', fg: '#4A3A00', render: notes },
  find: { name: T('Bul'), icon: IC.find, bg: '#19977C', render: find },
  voice: { name: T('Ses Kaydedici'), icon: IC.mic, bg: '#D93A45', render: voice },
  settings: { name: T('Ayarlar'), icon: IC.settings, bg: '#5D6672', render: settings },
  cloud: { name: CLOUD?.name || 'Bulut Foto', icon: IC.cloud, bg: '#2C6CB0', render: cloud, badge: 1 },
  weather: { name: T('Hava'), icon: IC.weather, bg: '#3D8BD1', render: weather },
};
const has = { kare: !!KARE, find: !!FIND, voice: !!VOICE, cloud: !!CLOUD, sms: SMS.length > 0, mail: MAILS.length > 0, notes: NOTES.length > 0 };
export const HOME_ORDER = ['kare', 'mail', 'notes', 'find', 'voice', 'sms', 'cloud', 'settings', 'weather'].filter((k) => has[k] !== false);
export const DOCK_ORDER = ['phone', 'chat', 'gallery', 'camera'];
