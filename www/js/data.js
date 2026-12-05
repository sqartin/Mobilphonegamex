// İçerik dile göre seçilir.
import * as tr from './data_tr.js';
import * as en from './data_en.js';
import { LANG } from './settings.js';
const D = LANG === 'en' ? en : tr;
export const { CASE, EVIDENCE, HINTS, CHATS, CALLS, MAILS, SMS, NOTES, PHOTOS, KARE, VOICE, FIND, NOTIF_HISTORY, ACCUSE } = D;
