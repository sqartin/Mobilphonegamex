# Son Kare: bölüm dosyası biçimi

Her bölüm iki dosyadan oluşur: `www/js/cases/cNN_tr.js` (Türkçe) ve `www/js/cases/cNN_en.js` (İngilizce). İki dosya **yapıca aynıdır**: aynı kimlikler (delil, sohbet, fotoğraf, canlı olay), aynı PIN, aynı cevap. Sadece metinler çevrilir.

**Tam örnek:** `www/js/cases/c01_tr.js` ve `c01_en.js`. Bütün isteğe bağlı uygulamaları (KARE, VOICE, FIND, NOTIF_HISTORY, CLOUD) kullanır. Yeni bölüm yazmadan önce bu dosyayı baştan sona oku.

**Denetim:** `node tools/validate_cases.mjs NN`. Hata kalmayana kadar düzelt. Uyarılar da düzeltilmeli.

## Oyun nasıl oynanıyor (yazarken bunu düşün)

1. Oyuncu bir olay yerinde bulunan kilitli bir telefonu alır. Önce kısa bir brifing okur (`CASE.briefing` ve `CASE.radio`).
2. PIN'i bulması gerekir. Telefon kilitliyken görebildiği tek şey vaka dosyasıdır: kurban bilgileri (`victim.facts`) ve kilit ekranı bildirimleri (`CASE.lock`). **PIN'in ipucu `victim.facts` içinde olmalı**: bir doğum tarihi, plaka, kapı numarası, forma numarası, evlilik yıldönümü vb. `pinHints[0]` üç yanlış denemede, `pinHints[1]` altıda çıkar; ikincisi cevabı neredeyse söyler.
3. Telefonda uygulamalar arasında gezer. Önemli bir mesajın, fotoğrafın, e-postanın ya da notun yanında işaret simgesi vardır (o öğede `ev: 'delil_id'` alanı). Dokununca delil dosyaya eklenir.
4. En az 5 delille "Suçla"ya gider ve kim ile sebebi seçer.
5. Doğru kişi ve sebep seçildiyse **sorgu** başlar. Şüphelinin 3–5 yalan ifadesi (`ACCUSE.claims`) sırayla gelir. Oyuncu her biri için dosyasındaki delillerden birini sunar; delil `ok` listesindeyse ifade çürür ve şüpheli `reply` ile cevap verir. Üç yanlışta sorgu biter.
6. Final: `ENDING.title` ve `ENDING.paras` ile kısa, insani bir kapanış. Yanlış kişi seçildiyse `ENDING.wrong[id]` gösterilir.

**İyi bir bölüm:**
- Her kilit delil gerçek bir **gözlem** ister: saatleri karşılaştırmak, bir fotoğrafın Bilgi'sine bakmak, silinmiş bir mesajı bildirim geçmişinde bulmak, iki fotoğraftaki aynı nesneyi fark etmek. İşaret simgesini görmek yetmez; sorguda hangi delilin hangi yalanı çürüttüğünü anlamak gerekir.
- **Yanıltıcı şüpheliler vardır.** En az bir şüpheli en başta en suçlu görünmeli; mazereti telefonda bir yerde çürütülebilmeli (`alibi: 'suspect_id'` alanı olan bir delil, dosyada "Mazereti doğrulandı" rozeti çıkarır).
- Suçlu bariz olmamalı. Oyuncu ilk 2 dakikada tahmin edememeli.
- Bir **zaman çizelgesi çelişkisi** olmalı (biri "evdeydim" der, konumu, fişi, fotoğrafı ya da otoparkı başka yeri gösterir).
- Mesajlar gerçek insanlar gibi yazılır: küçük harf, kısaltma, emoji, yazım hatası serbest. Klişe ve açıklayıcı diyalog yok ("Biliyorsun ki seni öldürmek istiyorum" gibi şeyler YOK). Duygusal ağırlığı olsun: aile, aşk, para, utanç.
- Metinler doğal Türkçe olmalı; çeviri kokmamalı. İngilizce dosya da doğal İngilizce olmalı (yer adları Türkçe kalır).
- Şiddet sahnelenmez, ima edilir. Gore yok.

## Kilit türleri (her bölümde farklı!)

`victim.lockType` alanı kilidin türünü seçer. `victim.pin` cevabı tutar. TR ve EN dosyalarında ikisi de aynıdır.

- `'pin'` (varsayılan): 4 ya da 6 haneli rakam, ör. `pin: '0906'` veya `pin: '482913'`.
- `'pattern'`: 3x3 desen. Noktalar soldan sağa, yukarıdan aşağı 1–9 diye numaralanır. Desen geçtiği noktaların sırasıdır, her nokta en fazla bir kez kullanılır, en az 4 nokta: ör. `pin: '14789'` bir "L" çizer. İpucu genelde ekrandaki yağ izi, kılıftaki bir şekil ya da bir alışkanlıktır ("hep baş harfini çizerdi: Z").
- `'word'`: kelime şifre. Büyük/küçük harf ve boşluk önemsizdir; Türkçe harfler olabilir. Ör. `pin: 'mavikız'`. İki dilde aynı kelimedir; bir ad olması en iyisi.

İpucu her zaman `victim.facts` içinde ya da kilit ekranı bildirimlerinde (`CASE.lock`) bulunur. Bir çıkarım gerektirmeli; düz cevap olmamalı. `pinHints[1]` neredeyse cevabı söyler.

## Dosya şablonu (bütün exportlar)

```js
export const META = { title: 'Bölüm adı', place: 'Semt, Şehir', season: 1 };

export const CASE = {
  id: 2,                          // bölüm numarası (dosya adındaki NN ile aynı)
  fileNo: '2026/1207',            // dosya numarası
  owner: 'Telefon sahibinin adı', // Ayarlar > Telefon hakkında
  tagline: 'Ana menüde görünen tek cümlelik özet.',
  briefing: ['Brifing satırı 1 (yer, saat).', 'Satır 2 (kim, ne oldu).', 'Satır 3 (neden şüpheli).'],
  radio: 'Komiser Aylin telsizden: oyuncuya kısa görev cümlesi.',
  // radioFrom: 'Telsiz · Başkomiser X',  // isteğe bağlı: telsizden başka biri konuşuyorsa
  phone: 'Telefonun nerede, ne durumda bulunduğu. Dört haneli PIN ile kilitli.',
  pinHints: ['3 yanlıştan sonra ipucu', '6 yanlıştan sonra neredeyse cevap'],
  date: 'Cumartesi, 7 Aralık', dateShort: 'Cmt 7 Aralık', clock: '03:40', battery: 31,
  rain: false,                    // true: yağmur sesi, false: sessiz gece
  wifi: 'EvAgi_5G', device: 'Nova 8',
  weather: { temp: '6°', place: 'Sarıyer, açık', city: 'Sarıyer', now: 'Açık · Hissedilen 3°', desc: 'Gece boyunca açık', note: 'Dün geceki hava hakkında, gerekirse ipucu veren bir cümle.' },
  map: { street: 'Sahil Yolu', water: 'Boğaz' },   // Bul haritasındaki iki etiket (FIND varsa)
  lock: [['Gönderen (2)', 'kilit ekranı bildirimi', '23:12'], ['Annem', 'kızım neredesin', '01:05', 'phone']], // 4. alan: 'chat' (varsayılan) | 'sms' | 'mail' | 'phone'
  question: 'Selin\'in ölümünden kim sorumlu?',
  room: 'Sorgu odası · Sarıyer Emniyet · 10:20',  // sorgu ekranı başlığı
  victim: {
    name: 'Ad Soyad', age: 29, job: 'Meslek',
    facts: [['Adres', '...'], ['Bulunduğu', '...'], ['Kızı', 'Ela, doğum tarihi 09.06.2019']], // PIN ipucu burada
    reportTitle: 'Adli tıp ön raporu',  // isteğe bağlı başlık (kayıp vakasında 'Olay yeri raporu' vb.)
    coroner: 'Adli tıp/olay yeri bulgusu. Bir çelişki tohumu içersin.',
    pin: '0906',
    // lockType: 'pin' | 'pattern' | 'word'  (bkz. Kilit türleri)
  },
  suspects: [
    { id: 'onur', name: 'Onur Kaya', role: 'Damadın sağdıcı', note: 'İfadesi / neden şüpheli', color: '#5B7CC9' },
    // 3–5 şüpheli; renkler birbirinden ayrı
  ],
};

// Delil kataloğu. time: '7 Ara 22:14' biçiminde (EN: '7 Dec 22:14') ya da zamansızsa '—'.
// TR ay kısaltmaları: Oca Şub Mar Nis May Haz Tem Ağu Eyl Eki Kas Ara · EN: Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec
// key: true → kilit delil (en az 5, tercihen 6–9). alibi: 'şüpheli_id' → o şüphelinin mazeretini doğrular.
// app: delilin geldiği uygulamanın görünen adı ('Sohbet', 'Galeri', 'E-posta', 'Notlar', 'Bul', 'Kare', 'Ses Kaydedici', 'Ayarlar', 'Mesajlar', 'Telefon' / EN: 'Chat', 'Gallery', 'Mail', 'Notes', 'Find', 'Kare', 'Voice Recorder', 'Settings', 'Messages', 'Phone')
export const EVIDENCE = {
  bank_sms: { title: 'Kısa başlık', time: '6 Ara 14:02', note: 'Bu neden önemli, bir cümle.', app: 'Mesajlar', key: true },
};

export const HINTS = ['PIN ipucu', 'ilk adım', '...']; // 5–8 ipucu, sırayla açılır; sonuncusu en kritik delile yönlendirir

// Sohbet: [kimden ('me' | 'them' | grupta kişi adı), metin, saat, { ev?, deleted?, sys? }]
// deleted: true → "Bu mesaj silindi" balonu. sys: true → sistem satırı (cevapsız arama vb.)
export const CHATS = [
  { id: 'onur', name: 'Onur', initials: 'O', color: '#5B7CC9', last: '23:40', unread: 2, status: 'son görülme 23:41',
    days: [ { day: '6 Aralık', msgs: [ ['them', 'naber', '21:02'], ['me', 'iyi', '21:05', { ev: 'bank_sms' }] ] } ] },
  // grup: group: true ve msgs[0] kişi adı
];
export const CALLS = [ { name: 'Annem', type: 'missed' /* missed | in | out */, time: '01:05', day: 'Bugün', dur: '' } ];
export const MAILS = [ { id: 'm1', from: 'Ad', addr: 'a@b.com', subject: 'Konu', time: '10:00', date: '5 Ara', unread: true, ev: 'x', body: ['paragraf', 'paragraf'], quote: 'isteğe bağlı alıntı', img: 'isteğe bağlı art' } ];
export const SMS = [ { from: 'Banka', text: '...', time: '6 Ara' } ];   // 0+ (doğrulama kodu, banka, kargo — ipucu taşıyabilir)
export const NOTES = [ { id: 'n1', title: 'başlık', date: '6 Ara 22:58', body: 'satır\nsatır', ev: 'x' } ];
// Fotoğraf: art alanı aşağıdaki sahne kütüphanesinden. Bilgi (i) sayfası date/time/file/cam/size/loc gösterir — ipucu buraya konabilir.
export const PHOTOS = [ { id: 'p1', art: 'car|34 KLM 21|night', date: '6 Ara 2026', time: '23:38', file: 'IMG_20261206_233812.jpg', cam: 'Arka kamera', size: '2,1 MB', loc: 'Sarıyer', ev: 'x' } ];
export const CONTACTS = [['Annem', '#C25B5B'], ['Onur', '#5B7CC9']]; // Telefon > Kişiler

// İSTEĞE BAĞLI (en az ikisini kullan; kullanmadığını hiç export etme):
export const KARE = { me: { user: 'kullanici', name: 'Ad Soyad', bio: 'bio', posts: 12, followers: '340', following: 210 },
  stories: [ { user: 'onur.k', color: '#5B7CC9', art: 'party||night', time: '3 sa', caption: '...', meta: 'konum · saat veya "Galeriden · 2 gün önce çekildi"', ev: 'x' } ],
  feed: [ { user: 'onur.k', color: '#5B7CC9', art: 'sea||dusk', loc: 'Sarıyer', likes: '120', caption: '...', time: '2 gün önce', comments: [['kisi', 'yorum']], ev: 'x' } ],
  myGrid: ['sea||day', 'cafe', 'street||night'] };          // Kare (Instagram benzeri)
export const VOICE = { name: 'Kayıt 23:41', date: '6 Ara 2026, 23:41', dur: 60, ev: 'x',
  lines: [[0.5, '[hışırtı]', 'sfx'], [3, 'Kadın: ...', 'v1'], [8, 'Adam: ...', 'v2']] }; // [saniye, metin, 'sfx'|'v1'|'v2'|'v3'] — sessiz oynar, döküm metniyle
export const VOICE_OTHERS = [['Kayıt 004', '2 Ara 2026 · 10:12', 34]];  // sadece liste süsü
export const FIND = [ { name: 'Onur Kaya', color: '#5B7CC9', place: 'Adres', time: 'Son konum 23:36', status: 'Paylaşımı 23:49\'da durdurdu', x: 0.55, y: 0.48, ev: 'x' } ]; // konum paylaşımı
export const NOTIF_HISTORY = [ { app: 'Sohbet', who: 'Onur', text: 'silinen mesajın metni', time: '23:24', key: true, ev: 'x' } ]; // Ayarlar > Bildirimler > Bildirim geçmişi
export const CLOUD = { name: 'Bulut Foto', code: '448190', album: 'Albüm', members: 'Sen, X', files: ['DSC_1.NEF'], log: [ { who: 'X', text: '...', time: '6 Ara 23:58', dev: 'iPhone · yer', ev: 'x', alert: true } ] };
// CLOUD.code 6 haneli ve telefonda bir yerde (SMS, e-posta, not) geçmeli: oyuncu bulup girmeli.

export const PAIRS = [ [['delil_a', 'delil_b'], 'İkisi birlikte dosyadayken çıkan kısa çıkarım notu.'] ];  // 2–4 adet
export const TIMELINE = [ ['6 Ara 23:30', 'Adli tıp: ölüm saati 23:30 – 00:15', true], ['7 Ara 00:10', 'Ceset bulunuyor', false] ]; // sabit olaylar
export const TIPS = { p1: 'Fotoğraf ilk açılınca çıkan not.', voice: '...', notif: '...', cloud: '...' }; // isteğe bağlı; anahtarlar: foto id | voice | notif | cloud

// Canlı olaylar: oyun sırasında gelir. kind: 'msg' (sohbete mesaj; chat: id, texts: []) | 'radio' (text) | 'news' (title?, text)
// Koşullar (hepsi sağlanınca bir kez tetiklenir): after: oyun saniyesi, ev: delil id dosyadaysa, count: delil sayısı, read: sohbet id okunduysa, afterEvent: başka olay id + delay saniye
export const LIVE = [
  { id: 'news1', kind: 'news', after: 40, text: 'Haber bildirimi' },
  { id: 'onur1', kind: 'msg', chat: 'onur', after: 90, texts: ['telefon kimde', 'cevap ver'] },
  { id: 'r1', kind: 'radio', ev: 'bank_sms', text: 'Komiser Aylin: ...' },
]; // 3–6 olay. Suçlu, oyuncu yaklaştıkça telaşlanmalı.

export const ACCUSE = {
  who: [ { id: 'onur', label: 'Onur Kaya' }, /* bütün şüpheliler */ { id: 'accident', label: 'Kimse, bu bir kaza' } /* isteğe bağlı */ ],
  why: [ { id: 'money', label: 'Zimmete geçirilen para' }, /* 3–5 sebep, biri doğru */ ],
  answer: { who: 'onur', why: 'money' },
  claims: [ // 3–5 iddia, sırayla. Her biri farklı bir delille çürütülür; ok listesinde 1–3 delil.
    { text: 'Şüphelinin yalan ifadesi (birinci ağızdan, savunmacı).', ok: ['bank_sms'], reply: 'Delil sunulunca verdiği tepki.' },
    // son iddianın reply'ı itiraf ya da çöküş olsun
  ],
};

export const ENDING = {
  title: 'Onur Kaya sabah 10:40\'ta tutuklandı.',
  paras: ['2–4 kısa paragraf: ne oldu, neden, sonrasında ne oldu. İnsani bir son cümle.'],
  art: 'sea||dusk', credit: 'isteğe bağlı alt yazı',   // isteğe bağlı final görseli
  motive: 'Doğru kişi ama yanlış sebep seçilince.',
  weak: 'Sorguda yalanlar çürütülemezse.',
  wrong: { other_suspect: 'Bu kişi seçilirse ne olur, neden yanlış.', accident: '...' }, // doğru cevap dışındaki her who
};
```

## Sahne kütüphanesi (art)

`'tür|yazı|ton|#renk'` biçiminde; yazı, ton ve renk isteğe bağlı (ör. `'car|34 KLM 21|night'`, `'receipt|ECZANE ŞİFA · 06.12.2026 23:14 · Diazem 10mg'`, `'portrait||day|#C9961B'`).
Tonlar: `day`, `dusk`, `night`, `rain`, `snow`.

| tür | ne çizer | yazı ne olur |
|---|---|---|
| street | sokak, binalar, lamba (renk verilirse bir insan silueti) | tabela |
| building | apartman cephesi | kapı numarası |
| car | araba (renk = araba rengi) | plaka |
| plate | yakın plaka | plaka |
| room | oturma odası | alt yazı |
| office | masa, ekran, yapışkan not | nottaki yazı |
| cafe | masa, kahve, tatlı | alt yazı |
| sea | deniz, kıyı | alt yazı |
| boat | yelkenli/tekne | tekne adı |
| mountain | dağ, çam | üst yazı |
| forest | sisli orman, patika | tabela |
| pool | havuz | alt yazı |
| party | ışıklar, siluetler | parlak başlık |
| portrait | tek kişi (renk = kıyafet) | alt yazı |
| group | dört kişi | alt yazı |
| doc | belge kağıdı | belge başlığı |
| receipt | fiş | `·` ile ayrılmış satırlar |
| screenshot | sohbet ekran görüntüsü | `·` ile ayrılmış balonlar |
| sign | yol tabelası | tabela yazısı |
| shop | dükkan cephesi (renk = tabela) | dükkan adı |
| corridor | hastane/otel koridoru | yeşil tabela |
| train | tren penceresi | üst yazı |
| balloon | sıcak hava balonları | alt yazı |
| bottle | ilaç kutusu/şişe | `ad·doz` |
| keys | anahtarlık | anahtarlıktaki harf |
| map | harita, rota | üst yazı |
| blur | bulanık, karanlık kare (renk = siluet) | alt yazı |

Bölüm 1'e özel hazır çizimler de var: gull, selfie, blurUmbrella, umbrellaPost, tvStory, barStory, rainWindow, lens, cat, ferry, cake, stairs. Başka bölümlerde kullanma.
