import { CHATS, CALLS, MAILS, SMS, NOTES, PHOTOS, KARE, VOICE, FIND, NOTIF_HISTORY } from './data.js';
import { art } from './art.js';
import { IC } from './icons.js';
import { sfx, vibrate, playVoiceSegment, initAudio } from './audio.js';
import { evBtn, toast, state, save } from './main.js';

const bar = (title, { sub = '', right = '', back = true } = {}) =>
  `<div class="bar">${back ? `<button class="ib" data-back aria-label="Geri">${IC.back}</button>` : '<span style="width:8px"></span>'}<h1>${title}${sub ? `<small>${sub}</small>` : ''}</h1>${right}</div>`;
const wireBack = (pg, ctx) => pg.querySelectorAll('[data-back]').forEach((b) => b.onclick = () => ctx.pop());
const av = (initials, color, size = 46) => `<div class="avatar" style="background:${color};width:${size}px;height:${size}px">${initials}</div>`;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const captured = []; // kamerayla çekilen kareler (oturumluk)

// ================= SOHBET =================
function chatList(pg, ctx) {
  pg.innerHTML = `${bar('Sohbet', { back: false, right: `<button class="ib" aria-label="Ara">${IC.search}</button><button class="ib" aria-label="Menü">${IC.more}</button>` })}
    <div class="scroll">${CHATS.map((c) => {
      const lastMsg = c.days.at(-1).msgs.at(-1);
      const who = lastMsg[0] === 'me' ? 'Sen: ' : (c.group ? lastMsg[0] + ': ' : '');
      const unread = c.unread && !state.seen['chat_' + c.id];
      return `<div class="row" data-c="${c.id}" role="button" tabindex="0">${av(c.initials, c.color)}<div class="mid"><b>${c.name}</b><span>${who}${esc(lastMsg[1])}</span></div><div class="end ${unread ? 'hot' : ''}">${c.last}${unread ? `<span class="un">${c.unread}</span>` : ''}</div></div>`;
    }).join('')}</div>`;
  pg.querySelectorAll('[data-c]').forEach((r) => r.onclick = () => {
    state.seen['chat_' + r.dataset.c] = true; save();
    r.querySelector('.un')?.remove(); r.querySelector('.end').classList.remove('hot');
    ctx.push((p) => chatView(p, ctx, CHATS.find((c) => c.id === r.dataset.c)));
  });
}

function chatView(pg, ctx, c) {
  pg.classList.add('chat-wall');
  let html = '';
  c.days.forEach((d) => {
    html += `<div class="dayp">${d.day}</div>`;
    d.msgs.forEach(([from, text, time, x = {}]) => {
      const me = from === 'me';
      if (x.sys) { html += `<div class="bub sys">${text} · ${time}</div>`; return; }
      const cls = `bub ${me ? 'me' : 'them'} ${x.deleted ? 'del' : ''}`;
      const who = c.group && !me ? `<span class="who" style="color:${from.startsWith('Haluk') ? '#E8A65B' : from.startsWith('Sevgi') ? '#B48EE0' : '#6FC3E8'}">${from}</span>` : '';
      const ticks = me ? `<span style="color:#53BDEB">${IC.ticks}</span>` : '';
      const bubble = `<div class="${cls}">${who}${esc(text)}<span class="meta">${time}${ticks}</span></div>`;
      html += x.ev ? `<div class="bub-row ${me ? 'me' : ''}">${bubble}${evBtn(x.ev, { mini: true })}</div>` : bubble;
    });
  });
  pg.innerHTML = `<div class="bar" style="background:#16202A">${`<button class="ib" data-back aria-label="Geri">${IC.back}</button>`}${av(c.initials, c.color, 38)}<h1 style="font-size:17px">${c.name}<small>${c.status}</small></h1><button class="ib" aria-label="Ara">${IC.phone}</button></div>
    <div class="scroll"><div class="msgs">${html}</div></div>
    <div class="composer"><div class="inp">Mesaj</div><button class="snd" aria-label="Gönder">${IC.send}</button></div>`;
  wireBack(pg, ctx);
  const sc = pg.querySelector('.scroll');
  requestAnimationFrame(() => { sc.scrollTop = sc.scrollHeight; });
  pg.querySelector('.composer').onclick = () => toast('Kurbanın telefonundan kimseye yazmamalıyım. Delilleri bozarım.', 'note', 3000);
  pg.querySelectorAll('.bub.del').forEach((b) => b.onclick = () => toast('Silinmiş… Ama bildirimler bir yerde kayıtlı kalmış olabilir.', 'note', 3200));
}

// ================= KARE =================
function kareHome(pg, ctx) {
  let tab = 'feed';
  const draw = () => {
    const body = tab === 'feed' ? `
      <div class="stories">
        <div class="st"><div class="ring seen"><div style="background:#2E6F73">D</div></div><span>Hikâyen</span></div>
        ${KARE.stories.map((s, i) => `<button class="st" data-s="${i}"><div class="ring ${state.seen['st' + i] ? 'seen' : ''}"><div style="background:${s.color}">${s.user[0].toUpperCase()}</div></div><span>${s.user}</span></button>`).join('')}
      </div>
      ${KARE.feed.map((p, i) => `<article class="post">
        <div class="ph"><div class="av" style="background:${p.color}">${p.user[0].toUpperCase()}</div><div><b>${p.user}</b><small>${p.loc}</small></div></div>
        <div class="img" data-p="${i}">${art(p.art)}<div class="heart-pop">${IC.heartF}</div></div>
        <div class="acts"><button data-like="${i}" aria-label="Beğen">${IC.heart}</button>${IC.comment}${IC.share}<span class="sp"></span>${p.ev ? evBtn(p.ev) : ''}${IC.bookmark}</div>
        <div class="txt"><b>${p.likes} beğenme</b></div>
        <div class="txt"><b>${p.user}</b> ${esc(p.caption)}</div>
        ${p.comments.map(([u, t]) => `<div class="cm"><b>${u}</b> ${esc(t)}</div>`).join('')}
        <div class="when">${p.time}</div></article>`).join('')}`
      : `<div class="prof"><div class="top"><div class="av">D</div><div class="stats"><div><b>${KARE.me.posts}</b>gönderi</div><div><b>${KARE.me.followers}</b>takipçi</div><div><b>${KARE.me.following}</b>takip</div></div></div>
        <div class="bio"><b>${KARE.me.name}</b>\n${KARE.me.bio}</div></div>
        <div class="pgrid">${KARE.myGrid.map((a) => `<div>${art(a)}</div>`).join('')}</div>`;
    pg.innerHTML = `<div class="bar"><span class="kare-logo">${tab === 'feed' ? 'Kare' : KARE.me.user}</span><button class="ib" aria-label="Bildirimler">${IC.heart}</button><button class="ib" aria-label="Mesajlar">${IC.share}</button></div>
      <div class="scroll">${body}</div>
      <div class="tabs-b"><button data-tab="feed" class="${tab === 'feed' ? 'on' : ''}" aria-label="Akış">${IC.home}</button><button aria-label="Ara">${IC.search}</button><button data-tab="me" class="${tab === 'me' ? 'on' : ''}" aria-label="Profil">${IC.user}</button></div>`;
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
  pg.querySelector('.story-view')?.remove();
  const v = document.createElement('div');
  v.className = 'story-view';
  v.innerHTML = `<div class="prog"><i></i></div><div class="sh"><div class="av" style="background:${s.color}">${s.user[0].toUpperCase()}</div>${s.user} <small>${s.time}</small></div>
    <div class="sim">${art(s.art)}</div><div class="cap">${esc(s.caption)}</div>${s.meta ? `<div class="meta"><span>${s.meta}</span></div>` : ''}
    ${s.ev ? `<div class="sev">${evBtn(s.ev)}</div>` : ''}`;
  pg.appendChild(v);
  sfx.open();
  let timer = setTimeout(() => next(), 7000);
  const close = () => { clearTimeout(timer); v.remove(); ctx.setBack(null); };
  const next = () => { clearTimeout(timer); v.remove(); if (KARE.stories[i + 1]) openStory(pg, ctx, i + 1); else ctx.setBack(null); };
  ctx.setBack(() => { close(); return true; });
  let downAt = 0;
  v.addEventListener('pointerdown', () => { downAt = Date.now(); v.classList.add('paused'); clearTimeout(timer); });
  v.addEventListener('pointerup', (e) => {
    v.classList.remove('paused');
    if (e.target.closest('[data-ev]')) { timer = setTimeout(next, 4000); return; }
    if (Date.now() - downAt < 250) next(); else timer = setTimeout(next, 3000);
  });
}

// ================= GALERİ =================
function gallery(pg, ctx) {
  const all = [...captured.map((c, i) => ({ id: 'cap' + i, cap: c })), ...PHOTOS];
  pg.innerHTML = `${bar('Galeri', { back: false, right: `<button class="ib" aria-label="Ara">${IC.search}</button>` })}
    <div class="scroll"><div class="section-h">Son eklenenler · ${all.length} öğe</div>
    <div class="gal-grid">${all.map((p, i) => `<button data-i="${i}" style="animation-delay:${i * 0.03}s" aria-label="Fotoğraf">${p.cap ? `<img src="${p.cap}" style="width:100%;height:100%;object-fit:cover" alt="">` : art(p.art)}${p.id === 'p_gull' ? '<span class="vid">RAW</span>' : ''}</button>`).join('')}</div></div>`;
  pg.querySelectorAll('[data-i]').forEach((b) => b.onclick = () => openViewer(pg, ctx, all, +b.dataset.i, b));
}

function openViewer(pg, ctx, all, i, fromEl) {
  const p = all[i];
  const v = document.createElement('div');
  v.className = 'viewer';
  v.innerHTML = `${bar(p.cap ? 'Az önce' : p.date, { sub: p.cap ? '' : p.time })}
    <div class="vimg">${p.cap ? `<img src="${p.cap}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain" alt="">` : art(p.art).replace('slice', 'meet')}</div>
    <div class="vbar"><button data-a="info">${IC.info}Bilgi</button><button data-a="share">${IC.share}Paylaş</button><button data-a="edit">${IC.edit}Düzenle</button><button data-a="del">${IC.trash}Sil</button></div>
    ${p.cap ? '' : `<div class="info-sheet"><div class="grab"></div>
      ${p.caption ? `<div class="cap">${esc(p.caption)}</div>` : ''}
      <dl><dt>${IC.calendar}</dt><dd>${p.date}, ${p.time}</dd>
      <dt>${IC.file}</dt><dd>${p.file}<small>${p.size}</small></dd>
      <dt>${IC.aperture}</dt><dd>${p.cam}</dd>
      <dt>${IC.pin}</dt><dd>${p.loc}</dd></dl>
      ${p.ev ? `<div style="margin-top:16px">${evBtn(p.ev)}</div>` : ''}</div>`}`;
  pg.appendChild(v);
  const r = fromEl.getBoundingClientRect(), pr = pg.getBoundingClientRect();
  v.animate([{ clipPath: `inset(${r.top - pr.top}px ${pr.right - r.right}px ${pr.bottom - r.bottom}px ${r.left - pr.left}px round 8px)` }, { clipPath: 'inset(0 0 0 0 round 0)' }], { duration: 380, easing: 'cubic-bezier(.2,.9,.25,1)' });
  sfx.open();
  const sheet = v.querySelector('.info-sheet');
  const close = () => { v.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200 }).onfinish = () => v.remove(); ctx.setBack(null); };
  ctx.setBack(() => { if (sheet?.classList.contains('on')) { sheet.classList.remove('on'); return true; } close(); return true; });
  v.querySelector('[data-back]').onclick = close;
  // yakınlaştırma
  const img = v.querySelector('.vimg');
  let z = 1, last = 0;
  img.onclick = (e) => {
    const n = Date.now();
    if (n - last < 300) { z = z === 1 ? 2.4 : 1; const svg = img.firstElementChild; const rr = img.getBoundingClientRect(); svg.style.transformOrigin = `${e.clientX - rr.left}px ${e.clientY - rr.top}px`; svg.style.transform = `scale(${z})`; }
    last = n;
  };
  let sy = null;
  img.addEventListener('pointerdown', (e) => { sy = e.clientY; });
  img.addEventListener('pointerup', (e) => { if (sy !== null && sy - e.clientY > 50 && sheet) { sheet.classList.add('on'); sfx.open(); } sy = null; });
  v.querySelectorAll('[data-a]').forEach((b) => b.onclick = () => {
    const a = b.dataset.a; sfx.tap();
    if (a === 'info') { if (sheet) { sheet.classList.toggle('on'); } else toast('Bu fotoğrafı sen çektin.', 'os'); }
    else if (a === 'del') toast('Delili silemem.', 'note', 2000);
    else toast('Bu işlem soruşturma sırasında devre dışı.', 'os', 1600);
  });
  if (p.id === 'p_blur' && !state.seen.blurtip) { state.seen.blurtip = true; save(); setTimeout(() => toast('23:38… ölümden hemen önce. Çift dokunup yakınlaştırayım. Bilgi\'ye de bakmalıyım.', 'note', 4200), 700); }
  if (p.id === 'p_gull' && !state.seen.gulltip) { state.seen.gulltip = true; save(); setTimeout(() => toast('Bu fotoğrafı bir yerde gördüm… Bilgi\'sine bakayım.', 'note', 3600), 700); }
}

// ================= KAMERA =================
function camera(pg, ctx) {
  pg.innerHTML = `<div class="cam-view"><canvas></canvas><div class="grid3"></div><div class="focus"></div><div class="flash"></div><div class="cam-note"></div></div>
    <div class="cam-modes"><span>Gece</span><span class="on">Fotoğraf</span><span>Video</span><span>Portre</span></div>
    <div class="cam-ctrl"><button class="thumb" aria-label="Galeri">${captured[0] ? `<img src="${captured[0]}" alt="">` : art('blurUmbrella')}</button><button class="shut" aria-label="Çek"><i></i></button><button class="flip" aria-label="Kamerayı çevir">${IC.flip}</button></div>`;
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
    note.textContent = 'Merdiven sahanlığı · düşük ışık';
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
      body = `<div class="dial-num">${num || '&nbsp;'}</div><div class="keypad">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'].map((k) => `<button data-k="${k}">${k}</button>`).join('')}</div><button class="call-btn" data-dial aria-label="Ara">${IC.phone}</button>`;
    } else {
      const people = [['Annem', '#C25B5B'], ['Ece 💛', '#D9A21B'], ['Haluk Bey (alt kat)', '#7E8A74'], ['Kerem', '#5B7CC9'], ['Murat Erkmen', '#9B5D8C']];
      body = `<div class="scroll">${people.map(([n, c]) => `<div class="row" data-call="${n}">${av(n[0], c)}<div class="mid"><b>${n}</b></div></div>`).join('')}</div>`;
    }
    pg.innerHTML = `${bar('Telefon', { back: false })}<div class="seg"><button data-t="log" class="${tab === 'log' ? 'on' : ''}">Son aramalar</button><button data-t="pad" class="${tab === 'pad' ? 'on' : ''}">Tuş takımı</button><button data-t="ppl" class="${tab === 'ppl' ? 'on' : ''}">Kişiler</button></div>${body}`;
    pg.querySelectorAll('[data-t]').forEach((b) => b.onclick = () => { tab = b.dataset.t; sfx.tap(); draw(); });
    pg.querySelectorAll('[data-k]').forEach((b) => b.onclick = () => { if (num.length < 14) num += b.dataset.k; sfx.key(); pg.querySelector('.dial-num').textContent = num; });
    pg.querySelectorAll('[data-call]').forEach((r) => r.onclick = () => call(r.dataset.call));
    const d = pg.querySelector('[data-dial]'); if (d) d.onclick = () => num && call(num);
  };
  const call = (name) => {
    const c = document.createElement('div');
    c.className = 'calling';
    c.innerHTML = `${av(name[0], '#2A3644')}<h2>${esc(name)}</h2><p>Aranıyor…</p><button class="end" aria-label="Kapat">${IC.phone}</button>`;
    pg.appendChild(c); sfx.ring();
    const t = setTimeout(() => { c.querySelector('p').textContent = name.startsWith('155') ? 'Bağlanılıyor…' : 'Ulaşılamıyor'; sfx.unreachable(); }, 2400);
    const close = () => { clearTimeout(t); c.remove(); ctx.setBack(null); };
    c.querySelector('.end').onclick = close;
    ctx.setBack(() => { close(); return true; });
    setTimeout(() => toast('Kurbanın telefonundan şüphelileri aramak onları uyarır. Ararsam her şey mahvolur.', 'note', 3600), 3200);
  };
  draw();
}

// ================= MESAJLAR (SMS) =================
function sms(pg) {
  pg.innerHTML = `${bar('Mesajlar', { back: false })}<div class="scroll">${SMS.map((s) => `<div class="row">${av(s.from[0], '#34495E')}<div class="mid"><b>${s.from}</b><span style="white-space:normal">${esc(s.text)}</span></div><div class="end">${s.time}</div></div>`).join('')}</div>`;
}

// ================= E-POSTA =================
function mail(pg, ctx) {
  pg.innerHTML = `${bar('Gelen kutusu', { back: false, right: `<button class="ib" aria-label="Ara">${IC.search}</button>` })}<div class="scroll">${MAILS.map((m) => `<div class="row ${m.unread && !state.seen['mail' + m.id] ? 'unread' : ''}" data-m="${m.id}">${av(m.from[0], '#3E5466', 40)}<div class="mid"><b>${m.from}</b><span class="s">${esc(m.subject)}</span><span>${esc(m.body[0])}</span></div><div class="end">${m.date}</div></div>`).join('')}</div>`;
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
  pg.innerHTML = `${bar('Notlar', { back: false })}<div class="scroll">${NOTES.map((n) => `<button class="note-card" data-n="${n.id}" style="display:block;width:calc(100% - 28px);text-align:left"><b>${n.title}</b><span>${n.date} · ${esc(n.body.split('\n')[0])}</span></button>`).join('')}</div>`;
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
    <text x="20" y="40" fill="#6E95AA" font-size="10" font-family="sans-serif">Kalamış Koyu</text>
    <text x="172" y="160" fill="#6B6F66" font-size="8" font-family="sans-serif">Moda Cd.</text></svg>`;
  pg.innerHTML = `${bar('Bul', { back: false, sub: 'Konum paylaşımı' })}
    <div class="map">${map}${FIND.map((f, i) => `<div class="pin ${f.ev ? 'stale' : ''}" style="left:${f.x * 100}%;top:${f.y * 100}%"><div class="pa" style="background:${f.color};animation-delay:${0.2 + i * 0.25}s">${f.name[0]}</div><div class="pulse"></div></div>`).join('')}</div>
    <div class="find-list">${FIND.map((f) => `<div class="row" style="align-items:flex-start">${av(f.name[0], f.color, 42)}<div class="mid"><b>${f.name}</b><span>${f.place}</span><span>${f.time}</span><span style="color:${f.ev ? '#FF9B6B' : '#2BAA72'}">${f.status}</span>${f.ev ? `<div style="margin-top:10px">${evBtn(f.ev)}</div>` : ''}</div></div>`).join('')}</div>`;
}

// ================= SES KAYDEDİCİ =================
function voice(pg, ctx) {
  const recs = [{ ...VOICE }, { name: 'Ders notu — ışık ölçümü', date: '14 Kas 2026 · 10:12', dur: 245 }, { name: 'Kayıt 003', date: '30 Eki 2026 · 18:40', dur: 18 }];
  const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  pg.innerHTML = `${bar('Ses Kaydedici', { back: false })}<div class="scroll">${recs.map((r, i) => `<div class="rec-row" data-r="${i}" role="button" tabindex="0"><span class="play">${IC.play}</span><div class="mid"><b style="display:block;font-weight:500">${r.name}</b><small style="color:#8C9AA8">${r.date} · ${mmss(r.dur)}</small></div></div>`).join('')}</div>`;
  pg.querySelectorAll('[data-r]').forEach((b) => b.onclick = () => {
    const r = recs[+b.dataset.r];
    if (!r.lines) { toast('Bu kayıt bozuk görünüyor. Sadece hışırtı.', 'os', 1800); return; }
    ctx.push((p) => player(p, ctx, r));
  });

  function player(p, ctx2, r) {
    const N = 64;
    const bars = Array.from({ length: N }, (_, i) => {
      const t = (i / N) * r.dur;
      let h = 10 + Math.random() * 25;
      if (t > 60 && t < 74) h = 60 + Math.random() * 40;
      if (t > 74 && t < 90) h = 4 + Math.random() * 6;
      return h;
    });
    p.innerHTML = `${bar(r.name, { sub: r.date })}<div class="player">
      <div class="wave">${bars.map((h) => `<i style="height:${h}%"></i>`).join('')}</div>
      <div class="ptime"><span class="cur">0:00</span><span>${mmss(r.dur)}</span></div>
      <div class="pctrl"><button class="sm" data-j="-10">−10</button><button class="big" aria-label="Oynat">${IC.play}</button><button class="sm" data-j="10">+10</button></div>
      <div class="transcript">${r.lines.map(([s, t, k]) => `<p class="${k}" data-s="${s}"><span class="tl">${mmss(s)}</span>${esc(t)}</p>`).join('')}
      <div style="margin-top:12px">${evBtn(r.ev)}</div></div></div>`;
    wireBack(p, ctx2);
    let pos = 0, playing = false, tm = 0, lastLine = -1;
    const wave = p.querySelectorAll('.wave i');
    const lines = p.querySelectorAll('.transcript p');
    const big = p.querySelector('.big');
    const render = () => {
      p.querySelector('.cur').textContent = mmss(pos);
      wave.forEach((w, i) => w.classList.toggle('p', i / N <= pos / r.dur));
      let cur = -1;
      lines.forEach((l, i) => { const on = +l.dataset.s <= pos; l.classList.toggle('on', on); if (on) cur = i; });
      if (cur !== lastLine && cur >= 0) {
        lastLine = cur;
        if (playing) {
          const [s, , k] = r.lines[cur];
          const nextS = r.lines[cur + 1]?.[0] ?? r.dur;
          if (r.lines[cur][1].includes('düşme')) { sfx.thud(); vibrate(80); } else playVoiceSegment(k, Math.min(3, (nextS - s) * 0.35));
          lines[cur].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        }
      }
    };
    const tick = () => { pos = Math.min(r.dur, pos + 0.25 * 6); render(); if (pos >= r.dur) stop(); };
    const play = () => { initAudio(); playing = true; big.innerHTML = IC.pause; tm = setInterval(tick, 250); if (pos >= r.dur) { pos = 0; lastLine = -1; } };
    const stop = () => { playing = false; big.innerHTML = IC.play; clearInterval(tm); };
    big.onclick = () => (playing ? stop() : play());
    p.querySelectorAll('[data-j]').forEach((b) => b.onclick = () => { pos = Math.max(0, Math.min(r.dur, pos + +b.dataset.j)); lastLine = -1; render(); });
    lines.forEach((l) => l.onclick = () => { pos = +l.dataset.s; lastLine = -1; render(); });
    p.querySelector('.wave').onclick = (e) => { const rr = e.currentTarget.getBoundingClientRect(); pos = ((e.clientX - rr.left) / rr.width) * r.dur; lastLine = -1; render(); };
    render();
    if (!state.seen.voicetip) { state.seen.voicetip = true; save(); setTimeout(() => toast('23:41… Deniz konuşmayı kaydetmiş. Dinlemeliyim. (Kayıt hızlandırılmış oynatılır.)', 'note', 4200), 600); }
    return () => clearInterval(tm);
  }
}

// ================= AYARLAR =================
function settings(pg, ctx) {
  const item = (ic, color, t, s, key) => `<div class="row" ${key ? `data-s="${key}"` : ''} role="button" tabindex="0"><span class="si" style="background:${color}">${ic}</span><div class="mid"><b>${t}</b><span>${s}</span></div></div>`;
  pg.innerHTML = `${bar('Ayarlar', { back: false })}<div class="scroll">
    <div class="set-card">${item(IC.wifi, '#3B82F6', 'Ağ ve internet', 'Moda41_5G', 'wifi')}${item(IC.battery, '#E5484D', 'Pil', '%14 — Pil tasarrufu açık', 'batt')}</div>
    <div class="set-card">${item(IC.bell, '#F59E0B', 'Bildirimler', 'Bildirim geçmişi, uygulama bildirimleri', 'notif')}${item(IC.pin, '#10B981', 'Konum', 'Konum paylaşımı: 2 kişi', 'loc')}${item(IC.lock, '#6366F1', 'Güvenlik', 'Ekran kilidi: PIN', 'sec')}</div>
    <div class="set-card">${item(IC.phoneinfo, '#64748B', 'Telefon hakkında', 'Nova 8 · NovaOS 15', 'about')}</div></div>`;
  pg.querySelectorAll('[data-s]').forEach((r) => r.onclick = () => {
    const k = r.dataset.s; sfx.tap();
    if (k === 'notif') ctx.push((p) => {
      p.innerHTML = `${bar('Bildirimler')}<div class="scroll"><div class="set-card">
        <div class="row" data-h role="button" tabindex="0"><div class="mid"><b>Bildirim geçmişi</b><span>Son 24 saatte gelen bildirimler</span></div></div>
        <div class="row"><div class="mid"><b>Uygulama bildirimleri</b><span>12 uygulama</span></div></div></div></div>`;
      wireBack(p, ctx);
      p.querySelector('[data-h]').onclick = () => ctx.push((p2) => {
        p2.innerHTML = `${bar('Bildirim geçmişi', { sub: 'Son 24 saat' })}<div class="scroll"><div class="set-card">${NOTIF_HISTORY.map((n) => `<div class="nh ${n.key ? 'key' : ''}"><b>${n.app} · ${n.who}</b><small>${n.time}</small><span>${esc(n.text)}</span>${n.key ? `<div class="evrow">${evBtn('deleted_msgs')}</div>` : ''}</div>`).join('')}</div></div>`;
        wireBack(p2, ctx);
        if (!state.seen.nhtip) { state.seen.nhtip = true; save(); setTimeout(() => toast('23:24 ve 23:26… Sohbet\'te silinen mesajlar bunlar!', 'note', 3800), 900); }
      });
    });
    else if (k === 'loc') ctx.goApp('find');
    else if (k === 'batt') toast('Pil %14. Fişe takılı — veri kaybı yok.', 'os');
    else if (k === 'about') toast('Nova 8 · Sahibi: Deniz Aras · IMEI 35•••••••4471', 'os', 2600);
    else if (k === 'sec') toast('PIN değiştirmek delil bütünlüğünü bozar.', 'note', 2400);
    else toast('Moda41_5G — bağlı', 'os');
  });
}

// ================= HAVA =================
function weather(pg) {
  pg.style.background = '#121A23';
  pg.innerHTML = `${bar('Kadıköy', { back: false })}<div class="weather"><div class="big">9°</div><div>Yağmurlu · Hissedilen 6°</div><div style="opacity:.7;margin-top:4px">Gece boyunca sağanak, sabaha doğru azalıyor</div>
    <div class="hrs">${[['Şimdi', '9°'], ['03', '8°'], ['04', '8°'], ['05', '7°'], ['06', '7°']].map(([h, t]) => `<div><span>${h}</span>${IC.weather.replace('<svg', '<svg width="22" height="22" style="margin:auto"')}<b>${t}</b></div>`).join('')}</div>
    <p style="margin-top:40px;color:#8C9AA8;font-size:13px">Dün 23:00 — 23:59: kuvvetli yağış. 22:30'dan itibaren şemsiyesiz dışarı çıkmak mümkün değildi.</p></div>`;
}

export const APPS = {
  chat: { name: 'Sohbet', icon: IC.chat, bg: 'linear-gradient(160deg,#36C083,#1E8C5B)', render: chatList, badge: 7 },
  kare: { name: 'Kare', icon: IC.kare, bg: 'linear-gradient(45deg,#F0C419,#E8505B 55%,#9A3BC9)', render: kareHome, badge: 2 },
  camera: { name: 'Kamera', icon: IC.camera, bg: 'linear-gradient(160deg,#4A5260,#252A33)', render: camera },
  gallery: { name: 'Galeri', icon: IC.gallery, bg: 'linear-gradient(160deg,#F5F0E6,#D9CFBD)', fg: '#B8322A', render: gallery },
  phone: { name: 'Telefon', icon: IC.phone, bg: 'linear-gradient(160deg,#4C8DF6,#2A62D0)', render: phone, badge: 3 },
  sms: { name: 'Mesajlar', icon: IC.sms, bg: 'linear-gradient(160deg,#7AA7FF,#4E6FD8)', render: sms },
  mail: { name: 'E-posta', icon: IC.mail, bg: 'linear-gradient(160deg,#F2F4F7,#CBD2DC)', fg: '#D9442F', render: mail, badge: 1 },
  notes: { name: 'Notlar', icon: IC.notes, bg: 'linear-gradient(160deg,#FFD866,#F2B705)', fg: '#4A3A00', render: notes },
  find: { name: 'Bul', icon: IC.find, bg: 'linear-gradient(160deg,#33C7A3,#178A74)', render: find },
  voice: { name: 'Ses Kaydedici', icon: IC.mic, bg: 'linear-gradient(160deg,#FF6B6B,#C92A3A)', render: voice },
  settings: { name: 'Ayarlar', icon: IC.settings, bg: 'linear-gradient(160deg,#6B7686,#3F4855)', render: settings },
  weather: { name: 'Hava', icon: IC.weather, bg: 'linear-gradient(160deg,#5AA9E6,#2F6FB0)', render: weather },
};
export const HOME_ORDER = ['kare', 'mail', 'notes', 'find', 'voice', 'sms', 'settings', 'weather'];
export const DOCK_ORDER = ['phone', 'chat', 'gallery', 'camera'];
