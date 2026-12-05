// İçerik dile göre seçilir.
import * as tr from './data_tr.js';
import * as en from './data_en.js';
import { LANG } from './settings.js';
import { VOICE_TRACK } from './voice_times.js';
const D = LANG === 'en' ? en : tr;
export const { CASE, EVIDENCE, HINTS, CHATS, CALLS, MAILS, SMS, NOTES, PHOTOS, KARE, FIND, NOTIF_HISTORY, ACCUSE, CLOUD } = D;
// seslendirilmiş kayıt: süre ve satır zamanları ses dosyasından gelir
export const VOICE = { ...D.VOICE, ...VOICE_TRACK[LANG], src: `audio/kayit_${LANG}.mp3` };
