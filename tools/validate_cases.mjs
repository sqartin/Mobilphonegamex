// Bölüm dosyalarını denetler. Kullanım: node tools/validate_cases.mjs [02 03 ...]
// Hata varsa çıkış kodu 1. Her bölüm için TR ve EN dosyası yapıca aynı olmalı.
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

const dir = path.resolve('www/js/cases');
const artSrc = fs.readFileSync('www/js/art.js', 'utf8');
const ARTS = new Set([...artSrc.matchAll(/^  (\w+)\(\) \{/gm)].map((m) => m[1]));
const GENS = new Set([...artSrc.slice(artSrc.indexOf('const GEN = {')).matchAll(/^  (\w+)\(L/gm)].map((m) => m[1]));
const TONES = new Set(['', 'day', 'dusk', 'night', 'rain', 'snow']);
const TIME_RE = /^\d{1,2} (Oca|Şub|Mar|Nis|May|Haz|Tem|Ağu|Eyl|Eki|Kas|Ara|Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d\d:\d\d$/;

const want = process.argv.slice(2);
const ids = [...new Set(fs.readdirSync(dir).map((f) => f.match(/^c(\d\d)_(tr|en)\.js$/)?.[1]).filter(Boolean))].filter((n) => !want.length || want.includes(n)).sort();
let bad = 0;

function artOk(a) {
  if (ARTS.has(a)) return true;
  const [k, , tone = '', c = ''] = String(a).split('|');
  return GENS.has(k) && TONES.has(tone) && (!c || /^#[0-9A-Fa-f]{6}$/.test(c));
}

async function check(n) {
  const E = [], W = [];
  const err = (m) => E.push(m), warn = (m) => W.push(m);
  let tr, en;
  try { tr = await import(pathToFileURL(path.join(dir, `c${n}_tr.js`))); } catch (e) { err('TR yüklenemedi: ' + e.message); }
  try { en = await import(pathToFileURL(path.join(dir, `c${n}_en.js`))); } catch (e) { err('EN yüklenemedi: ' + e.message); }
  if (!tr || !en) return [E, W];
  for (const [L, D] of [['tr', tr], ['en', en]]) {
    const p = (m) => `[${L}] ${m}`;
    for (const k of ['META', 'CASE', 'EVIDENCE', 'HINTS', 'CHATS', 'CALLS', 'MAILS', 'SMS', 'NOTES', 'PHOTOS', 'CONTACTS', 'ACCUSE', 'ENDING', 'PAIRS', 'TIMELINE', 'LIVE']) if (!(k in D)) err(p(`eksik export: ${k}`));
    const C = D.CASE || {}, V = C.victim || {};
    if (C.id !== +n) err(p(`CASE.id ${C.id} != ${+n}`));
    for (const k of ['fileNo', 'owner', 'tagline', 'phone', 'date', 'dateShort', 'clock', 'question', 'radio']) if (!C[k]) err(p(`CASE.${k} yok`));
    if (!Array.isArray(C.briefing) || C.briefing.length < 2) err(p('CASE.briefing en az 2 satır'));
    if (!Array.isArray(C.pinHints) || C.pinHints.length !== 2) err(p('CASE.pinHints 2 öğe'));
    if (!Array.isArray(C.lock) || !C.lock.length) err(p('CASE.lock boş'));
    if (!C.weather?.temp || !C.weather?.place || !C.weather?.city) err(p('CASE.weather {temp, place, city, now, desc, note}'));
    if (!/^\d\d:\d\d$/.test(C.clock || '')) err(p('CASE.clock SS:DD'));
    const LT = V.lockType || 'pin';
    if (!['pin', 'pattern', 'word'].includes(LT)) err(p('victim.lockType pin | pattern | word'));
    if (LT === 'pin' && !/^(\d{4}|\d{6})$/.test(V.pin || '')) err(p('victim.pin 4 ya da 6 hane'));
    if (LT === 'pattern' && (!/^[1-9]{4,9}$/.test(V.pin || '') || new Set(V.pin).size !== V.pin.length)) err(p('desen: 1–9 arası 4–9 farklı rakam (ör. "14789")'));
    if (LT === 'word' && !/^[a-zçğıöşü0-9]{4,16}$/i.test(V.pin || '')) err(p('kelime şifre: 4–16 harf/rakam, boşluksuz'));
    for (const k of ['name', 'job', 'coroner']) if (!V[k]) err(p(`victim.${k} yok`));
    if (!Array.isArray(V.facts) || V.facts.length < 2) err(p('victim.facts en az 2'));
    if (!D.META?.title || !D.META?.place || !D.META?.season) err(p('META {title, place, season}'));
    const EV = D.EVIDENCE || {};
    const evIds = Object.keys(EV);
    for (const [id, e] of Object.entries(EV)) {
      for (const k of ['title', 'time', 'note', 'app']) if (!e[k]) err(p(`EVIDENCE.${id}.${k} yok`));
      if (e.time !== '—' && !TIME_RE.test(e.time)) err(p(`EVIDENCE.${id}.time biçimi "${e.time}" (ör. "22 Kas 23:41" / "22 Nov 23:41" ya da "—")`));
    }
    const keys = evIds.filter((k) => EV[k].key);
    if (evIds.length < 10) err(p(`delil sayısı ${evIds.length} < 10`));
    if (keys.length < 5) err(p(`kilit delil ${keys.length} < 5`));
    // delile ulaşılabiliyor mu?
    const reach = new Set();
    const scan = (x) => { if (!x || typeof x !== 'object') return; if (Array.isArray(x)) { x.forEach(scan); return; } if (typeof x.ev === 'string') reach.add(x.ev); Object.values(x).forEach(scan); };
    for (const k of ['CHATS', 'MAILS', 'NOTES', 'PHOTOS', 'KARE', 'VOICE', 'FIND', 'NOTIF_HISTORY', 'CLOUD']) scan(D[k]);
    for (const r of reach) if (!EV[r]) err(p(`ev: "${r}" EVIDENCE'da yok`));
    for (const id of evIds) if (!reach.has(id)) err(p(`delil "${id}" hiçbir yerden eklenemiyor (ev: ile bağla)`));
    // uygulamalar
    if ((D.CHATS || []).length < 3) err(p('en az 3 sohbet'));
    const chatIds = new Set((D.CHATS || []).map((c) => c.id));
    for (const c of D.CHATS || []) {
      for (const k of ['id', 'name', 'initials', 'color', 'last', 'status', 'days']) if (c[k] == null) err(p(`CHATS.${c.id}.${k} yok`));
      for (const d of c.days || []) for (const m of d.msgs || []) if (!Array.isArray(m) || m.length < 3) err(p(`CHATS.${c.id} mesaj biçimi`));
    }
    for (const ph of D.PHOTOS || []) {
      if (!artOk(ph.art)) err(p(`PHOTOS.${ph.id}.art geçersiz: ${ph.art}`));
      for (const k of ['id', 'date', 'time', 'file', 'cam', 'size', 'loc']) if (!ph[k]) err(p(`PHOTOS.${ph.id}.${k} yok`));
    }
    if ((D.PHOTOS || []).length < 4) err(p('en az 4 fotoğraf'));
    if (D.KARE) {
      for (const s of D.KARE.stories || []) if (!artOk(s.art)) err(p(`KARE story art: ${s.art}`));
      for (const s of D.KARE.feed || []) if (!artOk(s.art)) err(p(`KARE feed art: ${s.art}`));
      for (const a of D.KARE.myGrid || []) if (!artOk(a)) err(p(`KARE myGrid art: ${a}`));
      if (!D.KARE.me?.name || !D.KARE.me?.user) err(p('KARE.me'));
    }
    for (const m of D.MAILS || []) { if (m.img && !artOk(m.img)) err(p(`MAIL img: ${m.img}`)); if (!Array.isArray(m.body)) err(p(`MAIL ${m.id} body dizi olmalı`)); }
    if (D.VOICE) { const v = D.VOICE; if (!v.name || !v.date || !v.dur || !Array.isArray(v.lines)) err(p('VOICE {name,date,dur,lines,ev}')); for (const l of v.lines || []) if (l[0] > v.dur) err(p('VOICE satırı süreden sonra')); }
    if (D.CLOUD) {
      if (!/^\d{6}$/.test(D.CLOUD.code || '')) err(p('CLOUD.code 6 hane'));
      const all = JSON.stringify([D.SMS, D.MAILS, D.NOTES, D.CHATS]);
      if (!all.includes(D.CLOUD.code)) err(p('CLOUD.code telefonda bir yerde (SMS/e-posta/not) geçmeli'));
    }
    const optional = ['KARE', 'VOICE', 'FIND', 'NOTIF_HISTORY', 'CLOUD'].filter((k) => D[k]);
    if (optional.length < 2) err(p('KARE/VOICE/FIND/NOTIF_HISTORY/CLOUD içinden en az 2 tane kullan'));
    // suçlama
    const A = D.ACCUSE || {}, sus = new Set((C.suspects || []).map((s) => s.id));
    if (sus.size < 3) err(p('en az 3 şüpheli'));
    for (const s of C.suspects || []) for (const k of ['id', 'name', 'role', 'note', 'color']) if (!s[k]) err(p(`suspect.${k}`));
    if (!sus.has(A.answer?.who)) err(p('ACCUSE.answer.who şüpheli değil'));
    const who = new Set((A.who || []).map((x) => x.id)), why = new Set((A.why || []).map((x) => x.id));
    for (const s of sus) if (!who.has(s)) err(p(`ACCUSE.who "${s}" eksik`));
    if (!why.has(A.answer?.why)) err(p('ACCUSE.answer.why listede yok'));
    if (why.size < 3) err(p('en az 3 sebep seçeneği'));
    if (!Array.isArray(A.claims) || A.claims.length < 3 || A.claims.length > 5) err(p('ACCUSE.claims 3–5 iddia'));
    for (const [i, c] of (A.claims || []).entries()) {
      if (!c.text || !c.reply || !Array.isArray(c.ok) || !c.ok.length) err(p(`claim ${i} {text, ok[], reply}`));
      for (const o of c.ok || []) if (!EV[o]) err(p(`claim ${i} ok "${o}" delil değil`));
      if (!(c.ok || []).some((o) => EV[o]?.key)) warn(p(`claim ${i} hiçbir kilit delille çürütülmüyor`));
    }
    const EN_ = D.ENDING || {};
    for (const k of ['title', 'paras', 'motive', 'weak', 'wrong']) if (!EN_[k]) err(p(`ENDING.${k} yok`));
    for (const w of who) if (w !== A.answer?.who && !EN_.wrong?.[w]) err(p(`ENDING.wrong.${w} yok`));
    if (EN_.art && !artOk(EN_.art)) err(p(`ENDING.art: ${EN_.art}`));
    for (const [ids] of D.PAIRS || []) for (const id of ids) if (!EV[id]) err(p(`PAIRS "${id}" yok`));
    for (const [tm] of D.TIMELINE || []) if (!TIME_RE.test(tm)) err(p(`TIMELINE zamanı "${tm}"`));
    for (const l of D.LIVE || []) {
      if (!l.id || !['msg', 'radio', 'news'].includes(l.kind)) err(p(`LIVE ${l.id} kind msg|radio|news`));
      if (l.kind === 'msg' && !chatIds.has(l.chat)) err(p(`LIVE ${l.id} chat "${l.chat}" yok`));
      if (l.ev && !EV[l.ev]) err(p(`LIVE ${l.id} ev yok`));
      if (l.read && !chatIds.has(l.read)) err(p(`LIVE ${l.id} read sohbeti yok`));
    }
    if (n !== '01' && (D.LIVE || []).length < 3) err(p('LIVE en az 3 olay'));
    if ((D.HINTS || []).length < 5) err(p('HINTS en az 5'));
    const photoIds = new Set((D.PHOTOS || []).map((x) => x.id));
    for (const k of Object.keys(D.TIPS || {})) if (!photoIds.has(k) && !['voice', 'notif', 'cloud'].includes(k)) err(p(`TIPS.${k} geçersiz anahtar`));
    // metin içinde yanlışlıkla şablon kalmasın
    const txt = JSON.stringify(D);
    if (/\$\{|TODO|XXX|lorem/i.test(txt)) err(p('metinde ${ / TODO / lorem kalmış'));
  }
  // TR ↔ EN yapı eşleşmesi
  const same = (a, b, m) => { if (JSON.stringify(a) !== JSON.stringify(b)) err('TR/EN farklı: ' + m); };
  same(Object.keys(tr).sort(), Object.keys(en).sort(), 'export listesi');
  same(Object.keys(tr.EVIDENCE || {}), Object.keys(en.EVIDENCE || {}), 'delil kimlikleri');
  same(Object.keys(tr.EVIDENCE || {}).map((k) => !!tr.EVIDENCE[k].key), Object.keys(en.EVIDENCE || {}).map((k) => !!en.EVIDENCE[k].key), 'kilit delil işaretleri');
  same((tr.CHATS || []).map((c) => c.id), (en.CHATS || []).map((c) => c.id), 'sohbet kimlikleri');
  same((tr.PHOTOS || []).map((c) => [c.id, c.ev || null]), (en.PHOTOS || []).map((c) => [c.id, c.ev || null]), 'fotoğraflar');
  same(tr.ACCUSE?.answer, en.ACCUSE?.answer, 'cevap');
  same((tr.ACCUSE?.claims || []).map((c) => c.ok), (en.ACCUSE?.claims || []).map((c) => c.ok), 'iddia delilleri');
  same([tr.CASE?.victim?.pin, tr.CASE?.victim?.lockType], [en.CASE?.victim?.pin, en.CASE?.victim?.lockType], 'PIN / kilit türü');
  same(tr.CLOUD?.code, en.CLOUD?.code, 'bulut kodu');
  same((tr.LIVE || []).map((l) => l.id), (en.LIVE || []).map((l) => l.id), 'canlı olaylar');
  same(tr.META?.season, en.META?.season, 'sezon');
  return [E, W];
}

for (const n of ids) {
  const [E, W] = await check(n);
  if (E.length) bad++;
  console.log(`c${n}: ${E.length ? 'HATA ' + E.length : 'tamam'}${W.length ? ' · uyarı ' + W.length : ''}`);
  E.forEach((m) => console.log('  ✗ ' + m));
  W.forEach((m) => console.log('  ! ' + m));
}
process.exit(bad ? 1 : 0);
