// Ayarlar paneli ve basit alt sayfa (sheet) bileşeni.
import { settings, setSetting, t, LANG, applyBodyFlags } from './settings.js';
import { IC } from './icons.js';
import { initAudio, sfx, vibrate } from './audio.js';
import { privacyOptionsAvailable, showPrivacyOptions } from './ads.js';

const VERSION = '2.0';
let layer = null;

function host() {
  if (!layer) { layer = document.createElement('div'); layer.id = 'overlay'; document.body.appendChild(layer); }
  return layer;
}

// Alt sayfa: başlık, gövde HTML'i ve düğmeler. Düğme fonksiyonu false dönerse sayfa açık kalır.

export function openSheet({ title, body = '', buttons = [], wide = false }) {
  const root = host();
  const w = document.createElement('div');
  w.className = 'sheet-wrap';
  w.innerHTML = `<div class="sheet-shade"></div><div class="sheet ${wide ? 'wide' : ''}" role="dialog" aria-label="${title}">
    <div class="grab"></div>
    ${title ? `<h2>${title}</h2>` : ''}
    <div class="sheet-body">${body}</div>
    <div class="sheet-btns">${buttons.map((b, i) => `<button class="sbtn ${b.kind || ''}" data-i="${i}">${b.label}</button>`).join('')}</div>
  </div>`;
  root.appendChild(w);
  requestAnimationFrame(() => w.classList.add('on'));
  const close = () => { w.classList.remove('on'); setTimeout(() => w.remove(), 320); };
  w.querySelector('.sheet-shade').onclick = () => { sfx.close(); close(); };
  w.querySelectorAll('[data-i]').forEach((b) => b.onclick = () => {
    sfx.tap(); vibrate(8);
    const fn = buttons[+b.dataset.i].onClick;
    if (!fn || fn() !== false) close();
  });
  sfx.open();
  return { el: w, close };
}

export function confirmSheet(title, text, okLabel, onOk, danger = true) {
  return openSheet({ title, body: `<p>${text}</p>`, buttons: [
    { label: t('Vazgeç'), kind: 'ghost' },
    { label: okLabel, kind: danger ? 'danger' : '', onClick: onOk },
  ] });
}

// ---------------- Ayarlar ----------------
const slider = (k, label, hint) => `<div class="row col"><div class="rl"><span>${label}${hint ? `<small>${hint}</small>` : ''}</span><b class="val" data-v="${k}">${Math.round(settings[k] * 100)}</b></div>
  <input type="range" min="0" max="100" step="1" value="${Math.round(settings[k] * 100)}" data-s="${k}" aria-label="${label}"></div>`;
const toggle = (k, label, hint) => `<button class="row tg" data-t="${k}" role="switch" aria-checked="${!!settings[k]}"><span>${label}${hint ? `<small>${hint}</small>` : ''}</span><i class="sw ${settings[k] ? 'on' : ''}"></i></button>`;

export function openSettings({ onReset, onClose } = {}) {
  initAudio();
  const root = host();
  const el = document.createElement('div');
  el.className = 'settings';
  el.innerHTML = `<header><button class="sb-back" aria-label="${t('Geri')}">${IC.back}</button><h2>${t('Ayarlar')}</h2></header>
  <div class="sbody">
    <section><h3>${t('Ses')}</h3>
      ${slider('master', t('Ana ses'))}
      ${slider('sfx', t('Efektler'), t('Dokunuş, bildirim, kilit'))}
      ${slider('ambient', t('Ortam'), t('Yağmur, gök gürültüsü, siren'))}
    </section>
    <section><h3>${t('Dokunuş')}</h3>
      ${toggle('vibration', t('Titreşim'), t('Tuşlarda ve delil eklerken'))}
    </section>
    <section><h3>${t('Dil')}</h3>
      <div class="seg" role="radiogroup">${[['tr', 'Türkçe'], ['en', 'English']].map(([k, l]) => `<button data-lang="${k}" role="radio" aria-checked="${LANG === k}" class="${LANG === k ? 'on' : ''}">${l}</button>`).join('')}</div>
    </section>
    <section><h3>${t('Oyun')}</h3>
      ${toggle('intro', t('Giriş sinematiği'), t('Yeni oyuna başlarken oynat'))}
      ${toggle('guide', t('Rehber notları'), t('Delilleri bağlayan kısa notlar'))}
      ${toggle('reduceMotion', t('Hareketi azalt'), t('Geçiş animasyonlarını kısaltır'))}
    </section>
    <section><h3>${t('Veri')}</h3>
      ${privacyOptionsAvailable() ? `<button class="row" data-act="privacy"><span>${t('Gizlilik seçenekleri')}<small>${t('Reklam izinlerini değiştir')}</small></span></button>` : ''}
      <button class="row danger" data-act="reset"><span>${t('İlerlemeyi sıfırla')}<small>${t('Toplanan deliller ve ipuçları silinir')}</small></span></button>
    </section>
    <p class="ver">Son Kare ${VERSION}</p>
  </div>`;
  root.appendChild(el);
  requestAnimationFrame(() => el.classList.add('on'));
  sfx.open();

  const close = () => { sfx.close(); el.classList.remove('on'); setTimeout(() => el.remove(), 350); onClose && onClose(); };
  el.querySelector('.sb-back').onclick = close;
  el._close = close;

  el.querySelectorAll('input[data-s]').forEach((r) => {
    const k = r.dataset.s;
    const paint = () => r.style.setProperty('--p', r.value + '%');
    paint();
    r.oninput = () => { paint(); setSetting(k, r.value / 100); el.querySelector(`[data-v="${k}"]`).textContent = r.value; };
    // bırakınca örnek ses
    r.onchange = () => { if (k === 'ambient') sfx.thunder(); else sfx.notif(); };
  });
  el.querySelectorAll('[data-t]').forEach((b) => b.onclick = () => {
    const k = b.dataset.t; const v = !settings[k];
    setSetting(k, v);
    b.setAttribute('aria-checked', v); b.querySelector('.sw').classList.toggle('on', v);
    applyBodyFlags();
    sfx.tap();
    if (k === 'vibration' && v) vibrate(60);
  });
  el.querySelectorAll('[data-lang]').forEach((b) => b.onclick = () => {
    const k = b.dataset.lang; if (k === LANG) return;
    sfx.tap();
    const msg = k === 'en' ? 'The game will restart in English. Your progress is kept.' : 'Oyun Türkçe olarak yeniden açılacak. İlerlemen korunur.';
    confirmSheet(k === 'en' ? 'English' : 'Türkçe', msg, k === 'en' ? 'Restart' : 'Yeniden aç', () => { setSetting('lang', k); location.reload(); }, false);
  });
  const pv = el.querySelector('[data-act="privacy"]'); if (pv) pv.onclick = () => { sfx.tap(); showPrivacyOptions(); };
  el.querySelector('[data-act="reset"]').onclick = () => {
    sfx.tap();
    confirmSheet(t('İlerlemeyi sıfırla'), t('Bütün deliller, ipuçları ve kilit durumu silinecek. Geri alınamaz.'), t('Sıfırla'), () => { onReset && onReset(); close(); });
  };
  return { close };
}

// Açık bir ayar paneli/sayfa varsa kapat (geri tuşu için). Kapattıysa true.
export function closeTopOverlay() {
  if (!layer) return false;
  const top = layer.lastElementChild;
  if (!top) return false;
  if (top.classList.contains('settings')) { top._close(); return true; }
  if (top.classList.contains('sheet-wrap')) { top.querySelector('.sheet-shade').click(); return true; }
  return false;
}

export const HOWTO = () => `
  <ol class="howto">
    <li><b>${t('Telefonu aç')}</b>${t('Kilit ekranını yukarı kaydır. PIN için vaka dosyasındaki kurban bilgilerine bak.')}</li>
    <li><b>${t('Uygulamaları incele')}</b>${t('Mesajlar, fotoğraflar, aramalar, e-postalar, notlar, ses kayıtları. Her şey ipucu olabilir.')}</li>
    <li><b>${t('Delil topla')}</b>${t('Önemli bir şeyin yanındaki işaret simgesine dokun; dosyaya eklenir.')}</li>
    <li><b>${t('Saatleri karşılaştır')}</b>${t('Zaman çizelgesi, kimin nerede olduğunu gösterir. Mazereti doğrulanan şüpheliler işaretlenir.')}</li>
    <li><b>${t('Suçla')}</b>${t('En az 5 delille şüpheliyi sorguya al. İfadesindeki her yalanı doğru delille çürüt; üç yanlışta sorgu biter.')}</li>
  </ol>
  <p class="muted">${t('Geri, ana ekran ve son uygulamalar tuşları gerçek bir telefondaki gibi çalışır. Takılırsan dosyadaki İpucu sekmesine bak.')}</p>`;

export const ABOUT = () => `
  <p>${t('Son Kare, bir olay yerinde bulunan telefonun içinde geçen bir dedektif oyunu.')}</p>
  <p class="muted">${t('Hikâye, kişiler ve yerler kurgudur. Bütün görseller ve sesler oyunun içinde üretilir; internet bağlantısı gerekmez.')}</p>
  <p class="muted">${t('Sürüm')} ${VERSION}</p>`;
