// Reklamlar (AdMob, @capacitor-community/admob).
// Yalnızca Android uygulamasında çalışır; tarayıcıda her şey sessizce atlanır.
//
// REKLAMSIZ SÜRÜM: @capacitor-community/admob paketi kurulu değilken bu dosyadaki her şey
// kendiliğinden devre dışı kalır. Reklamlı sürüm için: npm i @capacitor-community/admob@9,
// AndroidManifest.xml'e APPLICATION_ID meta-data'sı ve strings.xml'e admob_app_id ekle.
//
// Uygulama kimliği android/app/src/main/res/values/strings.xml içindeki admob_app_id'de durur.
import { setMuted, isMuted } from './audio.js';
import { BUILD } from './build.js';

export const AD_IDS = {
  rewarded: 'ca-app-pub-9973251724023580/8377764917', // ödüllü: ipucu
  interstitial: 'ca-app-pub-9973251724023580/5639920938', // geçiş: bölüm arası
};
// Test APK'sı Google test reklamları gösterir; yalnızca yayın AAB'si gerçek reklam ister (CI build.js'i yazar).
const TEST = BUILD.adsTest !== false;

const MIN_GAP_MS = 3 * 60 * 1000; // iki geçiş reklamı arasında en az 3 dk
const LAST_KEY = 'sonkare.ads.last';

const plugin = () => window.Capacitor?.Plugins?.AdMob;
// Reklam eklentisi pakete eklenmemişse (reklamsız sürüm) false: ipuçları reklamsız açılır.
const native = () => !!(window.Capacitor?.isNativePlatform?.() && window.Capacitor?.isPluginAvailable?.('AdMob') && plugin());
export const adsAvailable = native;

// Test sürümünde reklam adımlarını ekranın altında gösterir (telefonda log göremediğimiz için).
const logLines = [];
let logEl = null, logTimer = 0;
function dbg(msg) {
  if (!TEST) return;
  logLines.push(`${new Date().toTimeString().slice(0, 8)} ${msg}`);
  while (logLines.length > 8) logLines.shift();
  if (!logEl) {
    logEl = document.createElement('div');
    logEl.style.cssText = 'position:fixed;left:8px;right:8px;bottom:70px;z-index:99999;background:rgba(0,0,0,.85);color:#9f9;font:11px/1.4 monospace;padding:8px 10px;border-radius:8px;pointer-events:none;white-space:pre-wrap';
    document.body.appendChild(logEl);
  }
  logEl.textContent = 'REKLAM TEST\n' + logLines.join('\n');
  logEl.style.display = 'block';
  clearTimeout(logTimer); logTimer = setTimeout(() => { logEl.style.display = 'none'; }, 12000);
}
const errText = (e) => String(e?.code || '') + ' ' + String(e?.message || e?.errorMessage || (typeof e === 'object' ? JSON.stringify(e) : e));

let ready = false;
let npa = false; // izin alınamadıysa kişiselleştirilmemiş reklam
let privacyRequired = false;
let rewardLoaded = false, interLoaded = false;

async function preload() {
  const A = plugin();
  if (!rewardLoaded) A.prepareRewardVideoAd({ adId: AD_IDS.rewarded, isTesting: TEST, npa }).then(() => { rewardLoaded = true; dbg('ödüllü yüklendi'); }).catch((e) => dbg('ödüllü yüklenemedi: ' + errText(e)));
  if (!interLoaded) A.prepareInterstitial({ adId: AD_IDS.interstitial, isTesting: TEST, npa }).then(() => { interLoaded = true; dbg('geçiş yüklendi'); }).catch((e) => dbg('geçiş yüklenemedi: ' + errText(e)));
}

// Oyun açılırken bir kez: izin formu (AB/İngiltere'de) + SDK başlatma + reklamları önden yükleme.
export async function initAds() {
  dbg(`başlat: native=${!!window.Capacitor?.isNativePlatform?.()} eklenti=${!!plugin()} uygun=${!!window.Capacitor?.isPluginAvailable?.('AdMob')}`);
  if (!native() || ready) return;
  const A = plugin();
  // 1) İzin (UMP). Hata verirse (ör. AdMob'da izin mesajı henüz yok) reklamları kapatma:
  //    kişiselleştirilmemiş reklamla devam et.
  try {
    let info = await A.requestConsentInfo();
    dbg(`izin: ${info.status} form=${info.isConsentFormAvailable} reklamİzni=${info.canRequestAds}`);
    if (info.isConsentFormAvailable && info.status === 'REQUIRED') info = await A.showConsentForm();
    privacyRequired = info.privacyOptionsRequirementStatus === 'REQUIRED';
    if (!info.canRequestAds) { dbg('izin yok, reklam istenmiyor'); return; }
  } catch (e) {
    npa = true;
    dbg('izin formu alınamadı, kişiselleştirilmemiş reklamla devam: ' + errText(e).slice(0, 80));
  }
  // 2) SDK
  try {
    await A.initialize();
    ready = true;
    dbg('SDK başladı, reklamlar yükleniyor');
    preload();
  } catch (e) { dbg('başlatma hatası: ' + errText(e)); /* reklam yoksa oyun aynen devam eder */ }
}

export const privacyOptionsAvailable = () => native() && privacyRequired;
export async function showPrivacyOptions() {
  try { await plugin().showPrivacyOptionsForm(); } catch (e) { /* yok */ }
}

// Reklam süresince oyun sesini kıs.
async function withMute(fn) {
  const was = isMuted(); setMuted(true);
  try { return await fn(); } finally { setMuted(was); }
}

// Ödüllü reklam. Dönüş: 'reward' (izledi), 'cancel' (yarıda kapattı), 'none' (reklam yok/yüklenemedi).
// 'none' durumunda oyuncu cezalandırılmaz, ödülü yine alır.
export async function showRewarded() {
  dbg(`ödüllü istendi: hazır=${ready} yüklü=${rewardLoaded}`);
  if (!ready) return 'none';
  const A = plugin();
  if (!rewardLoaded) {
    try { await A.prepareRewardVideoAd({ adId: AD_IDS.rewarded, isTesting: TEST, npa }); rewardLoaded = true; } catch (e) { dbg('ödüllü yüklenemedi: ' + errText(e)); return 'none'; }
  }
  rewardLoaded = false;
  const r = await withMute(() => A.showRewardVideoAd().then(() => 'reward', (e) => { dbg('ödüllü gösterim: ' + errText(e)); return String(e?.code || e?.message || e).includes('CANCEL') ? 'cancel' : 'none'; }));
  dbg('ödüllü sonuç: ' + r);
  preload();
  return r;
}

// Geçiş reklamı (bölümler arası). Hazır değilse ya da çok yakın zamanda gösterildiyse atlanır.
export async function maybeInterstitial() {
  const last = +localStorage.getItem(LAST_KEY) || 0;
  dbg(`geçiş istendi: hazır=${ready} yüklü=${interLoaded} son=${Math.round((Date.now() - last) / 1000)}sn önce`);
  if (!ready || !interLoaded) return;
  if (Date.now() - last < MIN_GAP_MS) return;
  interLoaded = false;
  try {
    await withMute(() => plugin().showInterstitial());
    localStorage.setItem(LAST_KEY, String(Date.now()));
  } catch (e) { dbg('geçiş gösterilemedi: ' + errText(e)); }
  preload();
}
