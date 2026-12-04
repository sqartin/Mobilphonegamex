# Son Kare

Telefon arayüzünde geçen bir dedektif oyunu (Android).

Moda'da bir fotoğrafçı, Deniz Aras, apartman merdiveninde ölü bulunur ve herkes kaza der. Olay yeri ekibinin bulduğu tek şey kaloriferin arkasına kaymış, ekranı çatlak telefonudur. Oyun bu telefonun arayüzünde geçer. Kilidi aç, uygulamalarda gez, delilleri vaka dosyasına ekle ve katili savcıya sun.

## Oyunda neler var

- **Sinematik giriş:** yağmur, siren ışıkları, daktilo altyazılar ve delil poşetine giren telefon
- **Kilit ekranı:** PIN bulmacası (ipucu vaka dosyasında)
- **12 uygulama:** Sohbet (WhatsApp benzeri), Kare (Instagram benzeri, hikâyeleriyle), Galeri (EXIF bilgileri), Kamera (gerçek kamera ya da simüle edilmiş vizör), Telefon, Mesajlar, E-posta, Notlar, Bul (konum paylaşımı), Ses Kaydedici (altyazılı kayıt), Ayarlar (bildirim geçmişi), Hava
- **Vaka dosyası:** kurban, şüpheliler, deliller, kendiliğinden dolan zaman çizelgesi, kademeli ipuçları ve suçlama ekranı
- **Üç farklı son:** çözüldü / yetersiz delil / yanlış kişi
- Bütün görseller SVG, bütün sesler WebAudio ile üretiliyor. Harici bir dosya yok, oyun çevrimdışı çalışıyor.
- İlerleme otomatik kaydediliyor.

## APK'yı indirme

Bu depoya yapılan her push, GitHub Actions'ta bir debug APK derler:
**Actions → Android APK → son çalıştırma → Artifacts → `SonKare-debug-apk`**

Zip'i aç, `app-debug.apk` dosyasını telefona at ve kur. Bunun için "Bilinmeyen kaynaklara izin ver" seçeneğinin açık olması gerekir.

## Yerelde çalıştırma

```bash
npm install
npm start               # tarayıcıda http://localhost:8080 (telefon görünümü)
npm run sync            # www/ değişikliklerini Android projesine kopyalar
npm run android         # Android Studio'da açar → Run
```

## Yapı

```
www/                 oyunun kendisi (HTML/CSS/JS, framework yok)
  js/data.js         hikâye, mesajlar, deliller (bütün metinler burada)
  js/apps.js         telefon uygulamaları
  js/main.js         motor: giriş, kilit, ana ekran, vaka dosyası, sonlar
  js/art.js          SVG illüstrasyonlar
  js/audio.js        prosedürel sesler
android/             Capacitor Android projesi
```

<details>
<summary>Çözüm (spoiler)</summary>

PIN: 1403. Katil Ece Tunç; sebep çalınan fotoğraf ve ödül. En güçlü deliller: Bul'daki 23:36 konumu, 23:38'de çekilmiş bulanık şemsiye fotoğrafı, 23:41 ses kaydı ve bildirim geçmişindeki silinmiş mesajlar.
</details>
