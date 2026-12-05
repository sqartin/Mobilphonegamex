// Bölüm verisi: seçili bölüm ve dile göre yüklenir (bölüm değişince sayfa yeniden açılır).
import { LANG } from './settings.js';
import { CASES } from './cases/index.js';
import { VOICE_TRACK } from './voice_times.js';

export { CASES };
export const CASE_ID = (() => { const n = +localStorage.getItem('sonkare.case') || 1; return CASES.some((c) => c.id === n) ? n : 1; })();
const D = await import(`./cases/c${String(CASE_ID).padStart(2, '0')}_${LANG}.js`);

export const { CASE, EVIDENCE, ACCUSE, META } = D;
export const HINTS = D.HINTS || [];
export const CHATS = D.CHATS || [];
export const CALLS = D.CALLS || [];
export const MAILS = D.MAILS || [];
export const SMS = D.SMS || [];
export const NOTES = D.NOTES || [];
export const PHOTOS = D.PHOTOS || [];
export const KARE = D.KARE || null;
export const FIND = D.FIND || null;
export const NOTIF_HISTORY = D.NOTIF_HISTORY || null;
export const CLOUD = D.CLOUD || null;
export const CONTACTS = D.CONTACTS || [];
export const VOICE_OTHERS = D.VOICE_OTHERS || [];
export const PAIRS = D.PAIRS || [];
export const TIMELINE = D.TIMELINE || [];
export const TIPS = D.TIPS || {};
export const ENDING = D.ENDING;
export const LIVE = D.LIVE || [];
// Bölüm 1'in kaydı gerçek sesle seslendirildi; diğerlerinde kayıt sessiz, döküm metniyle oynar.
export const VOICE = D.VOICE ? (CASE_ID === 1 ? { ...D.VOICE, ...VOICE_TRACK[LANG], src: `audio/kayit_${LANG}.mp3` } : D.VOICE) : null;
