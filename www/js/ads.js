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

let ready = false;
let privacyRequired = false;
let rewardLoaded = false, interLoaded = false;

async function preload() {
  const A = plugin();
  if (!rewardLoaded) A.prepareRewardVideoAd({ adId: AD_IDS.rewarded, isTesting: TEST }).then(() => { rewardLoaded = true; }).catch(() => {});
  if (!interLoaded) A.prepareInterstitial({ adId: AD_IDS.interstitial, isTesting: TEST }).then(() => { interLoaded = true; }).catch(() => {});
}

// Oyun açılırken bir kez: izin formu (AB/İngiltere'de) + SDK başlatma + reklamları önden yükleme.
export async function initAds() {
  if (!native() || ready) return;
  const A = plugin();
  try {
    let info = await A.requestConsentInfo();
    if (info.isConsentFormAvailable && info.status === 'REQUIRED') info = await A.showConsentForm();
    privacyRequired = info.privacyOptionsRequirementStatus === 'REQUIRED';
    if (!info.canRequestAds) return;
    await A.initialize();
    ready = true;
    preload();
  } catch (e) { /* reklam yoksa oyun aynen devam eder */ }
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
  if (!ready) return 'none';
  const A = plugin();
  if (!rewardLoaded) {
    try { await A.prepareRewardVideoAd({ adId: AD_IDS.rewarded, isTesting: TEST }); rewardLoaded = true; } catch (e) { return 'none'; }
  }
  rewardLoaded = false;
  const r = await withMute(() => A.showRewardVideoAd().then(() => 'reward', (e) => (String(e?.code || e?.message || e).includes('CANCEL') ? 'cancel' : 'none')));
  preload();
  return r;
}

// Geçiş reklamı (bölümler arası). Hazır değilse ya da çok yakın zamanda gösterildiyse atlanır.
export async function maybeInterstitial() {
  if (!ready || !interLoaded) return;
  const last = +localStorage.getItem(LAST_KEY) || 0;
  if (Date.now() - last < MIN_GAP_MS) return;
  interLoaded = false;
  try {
    await withMute(() => plugin().showInterstitial());
    localStorage.setItem(LAST_KEY, String(Date.now()));
  } catch (e) { /* gösterilemedi */ }
  preload();
}
