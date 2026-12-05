// Oyun ayarları + basit çeviri.
import { EN } from './strings_en.js';

const KEY = 'sonkare.settings.v1';
const sysLang = (navigator.language || 'tr').toLowerCase().startsWith('tr') ? 'tr' : 'en';
export const DEFAULTS = { lang: sysLang, master: 0.8, sfx: 0.9, ambient: 0.7, vibration: true, intro: true, reduceMotion: false, guide: true };

export const settings = { ...DEFAULTS };
try { Object.assign(settings, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* bozuk kayıt */ }

export const LANG = settings.lang === 'en' ? 'en' : 'tr';
const listeners = new Set();
export function onSettings(fn) { listeners.add(fn); }

export function setSetting(k, v) {
  settings[k] = v;
  try { localStorage.setItem(KEY, JSON.stringify(settings)); } catch (e) { /* yoksay */ }
  listeners.forEach(fn => fn(k, v));
}

export function applyBodyFlags() {
  const b = document.documentElement;
  b.classList.toggle('reduce-motion', !!settings.reduceMotion);
  b.lang = LANG;
}

// t('Türkçe metin {x}', {x}) → seçili dilde
export function t(s, vars) {
  let r = LANG === 'en' ? (EN[s] ?? s) : s;
  if (vars) r = r.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
  return r;
}
