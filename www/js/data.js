// "Son Kare" — vaka verisi. Oyundaki tüm metinler ve ipuçları burada.

export const CASE = {
  title: 'Son Kare',
  victim: {
    name: 'Deniz Aras',
    age: 28,
    job: 'Serbest fotoğrafçı',
    address: 'Moda Cad. No:41 D:6, Kadıköy',
    found: '23 Kasım, 00:10 — apartman merdiveni, 3. kat sahanlığı',
    coroner: 'Ölüm saati tahmini 23:30 – 00:15. Kafa travması. Düşmeyle uyumlu, ancak bileklerde taze morluklar var.',
    mother: 'Nesrin Aras (d. 14.03.1971)',
    pin: '1403',
  },
  suspects: [
    { id: 'kerem', name: 'Kerem Yalın', role: 'Eski sevgili', note: 'Üç hafta önce ayrılmışlar. Komşular o gece kapıda bağırdığını söylüyor.', color: '#5B7CC9' },
    { id: 'ece', name: 'Ece Tunç', role: 'En yakın arkadaşı', note: 'Kendisi de fotoğrafçı. İfadesinde "bütün gece evdeydim" dedi.', color: '#D9A21B' },
    { id: 'haluk', name: 'Haluk Sezer', role: 'Alt kat komşusu, 71', note: 'Cesedi bulan kişi. Deniz ile sürekli gürültü kavgası.', color: '#7E8A74' },
    { id: 'murat', name: 'Murat Erkmen', role: 'Yarışma jürisi, galeri sahibi', note: 'Deniz o akşam ona e-posta atmış.', color: '#9B5D8C' },
  ],
};

// Delil kataloğu: id -> başlık, zaman (zaman çizelgesi için), dedektif notu, kilit delil mi
export const EVIDENCE = {
  kerem_threat:   { title: 'Kerem: "Bu iş burada bitmeyecek"', time: '22 Kas 21:14', note: 'Tehdit gibi. Ama tek başına bir şey kanıtlamaz.', app: 'Sohbet' },
  kerem_door:     { title: 'Komşu: kapıyı yumruklayan biri', time: '22 Kas 22:31', note: 'Kerem kapıya gelmiş. Deniz açmamış.', app: 'Sohbet' },
  kerem_left:     { title: 'Kerem: "Tamam. Gidiyorum."', time: '22 Kas 22:52', note: 'Saat 22:52\'de gidiyor. Ölüm 23:30 sonrası.', app: 'Sohbet' },
  kerem_story:    { title: 'Kerem\'in hikâyesi — Beşiktaş', time: '22 Kas 23:34', note: 'Ölüm saatinde Beşiktaş\'ta, karşı yakada. Kerem\'in mazereti sağlam görünüyor.', app: 'Kare', alibi: 'kerem' },
  contest_win:    { title: 'Yarışma kazananı: Ece Tunç', time: '20 Kas 10:00', note: '"Galata\'da Martı" — 150.000 ₺ ödül. Bu fotoğrafı bir yerde gördüm…', app: 'E-posta' },
  raw_original:   { title: 'DSC_4471 — orijinal dosya', time: '02 Eki 18:47', note: 'Ödüllü fotoğrafın orijinali Deniz\'in telefonunda. Çeken: Deniz.', app: 'Galeri', key: true },
  album_download: { title: 'Ece ortak albümden 14 dosya indirdi', time: '03 Eki 09:12', note: 'Fotoğrafa nasıl ulaştığı belli oldu.', app: 'E-posta', key: true },
  confront:       { title: 'Deniz: "O fotoğraf benim Ece"', time: '22 Kas 20:15', note: 'Deniz ertesi sabah her şeyi açıklayacakmış. Güçlü bir motiv.', app: 'Sohbet', key: true },
  murat_mail:     { title: 'Jüri: "Pazartesi RAW dosyalarıyla gelin"', time: '22 Kas 22:05', note: 'Ödül iptal edilmek üzereydi.', app: 'E-posta' },
  deleted_msgs:   { title: 'Silinen mesajlar: "Geliyorum. Yedek anahtar bende."', time: '22 Kas 23:24', note: 'Ece mesajlarını silmiş ama bildirim geçmişi kaydetmiş. O gece geliyormuş!', app: 'Ayarlar', key: true },
  ece_story:      { title: 'Ece\'nin "film gecesi" hikâyesi', time: '22 Kas 23:10', note: '"Kamera rulosundan · 3 gün önce çekildi." Eski bir fotoğraf. Sahte mazeret.', app: 'Kare', key: true },
  location:       { title: 'Ece\'nin konumu: Moda Cad. No:41', time: '22 Kas 23:36', note: 'Konum paylaşımı onu tam olay saatinde binada gösteriyor. 23:49\'da paylaşımı kapatmış.', app: 'Bul', key: true },
  umbrella_photo: { title: 'Bulanık fotoğraf — sarı şemsiye', time: '22 Kas 23:38', note: 'Kapının yanında sarı şemsiye, üstünde kırmızı "E" anahtarlık.', app: 'Galeri', key: true },
  umbrella_post:  { title: 'Ece\'nin paylaşımı: "Yeni şemsiyem 💛"', time: '09 Kas 14:20', note: 'Aynı sarı şemsiye, aynı kırmızı "E" anahtarlık!', app: 'Kare', key: true },
  voice:          { title: 'Ses kaydı 23:41', time: '22 Kas 23:41', note: '"Yarısını al" — ödül parasından mı bahsediyor? Sonra boğuşma ve düşme sesi.', app: 'Ses Kaydedici', key: true },
  haluk_noise:    { title: 'Haluk: "Merdivende ne oluyor gece gece!!"', time: '22 Kas 23:42', note: 'Düşüşün saati: 23:42 civarı. Haluk kapısını açınca katil kaçmış olabilir.', app: 'Sohbet' },
  ece_alibi_msg:  { title: 'Ece: "Uyudum ben bu arada"', time: '22 Kas 23:52', note: 'Olaydan 10 dakika sonra "uyuyordum" mesajı. Neden bu kadar acele?', app: 'Sohbet', key: true },
  haluk_eviction: { title: 'Yönetim: Haluk Bey\'in şikâyet dilekçesi', time: '15 Kas 11:02', note: 'Haluk Deniz\'den hoşlanmıyordu. Ama bu cinayet için yeterli mi?', app: 'E-posta' },
  spare_key:      { title: 'Not: "Yedek anahtar Ece\'de"', time: '—', note: 'Ece istediği zaman binaya girebiliyordu.', app: 'Notlar', key: true },
};

export const HINTS = [
  'Telefonun şifresi bir doğum günü olabilir. Kurbanın dosyasına bak: GGAA.',
  'Sohbet uygulamasındaki konuşmaları oku. Deniz o akşam kiminle tartışıyordu?',
  'Galerideki fotoğrafların bilgilerine (ⓘ) bak. Bazı fotoğrafların bir hikâyesi var.',
  'Kare\'deki hikâyelerin altındaki küçük yazılar önemli olabilir.',
  'Silinen mesajlar gerçekten silinir mi? Ayarlar\'da bildirimlere bak.',
  'Deniz konumunu kimlerle paylaşıyordu? "Bul" uygulamasını aç.',
  'Ses Kaydedici\'de o geceye ait bir kayıt var.',
];

// Sohbet (mesajlaşma) uygulaması
// m: [kimden ('me' | 'them' | isim), metin, saat, ekstra]
export const CHATS = [
  {
    id: 'ece', name: 'Ece 💛', initials: 'E', color: '#D9A21B', last: '23:52', unread: 1,
    status: 'son görülme 23:51',
    days: [
      { day: '9 Kasım', msgs: [
        ['them', 'Yeni şemsiyemi gördün mü 😍 anahtarlığa baş harfimi taktım', '14:22'],
        ['me', 'Çok sen 😂 sarı mı yaa', '14:25'],
        ['them', 'Kaybolmasın diye 💛', '14:25'],
      ]},
      { day: '20 Kasım', msgs: [
        ['them', 'Deniz!!! Kazandım 😭😭😭 İstanbul Işıkları birincilik!!', '10:04'],
        ['me', 'Hangi fotoğrafla?', '11:40'],
        ['them', 'Galata\'daki martı. Kutlamaya gelsene akşam', '11:41'],
      ]},
      { day: '22 Kasım', msgs: [
        ['me', 'Yarışma sonuçlarını gördüm. O fotoğraf benim Ece. Galata\'daki martı. BENİM.', '20:15', { ev: 'confront' }],
        ['them', 'Saçmalama. Aynı yerde ikimiz de çektik', '20:17'],
        ['me', 'Sen o an yanımda selfie çekiyordun. Ham dosyası bende. RAW, EXIF, her şey.', '20:18'],
        ['me', 'Ortak albümden indirdiğin 14 dosyanın içinde o da vardı değil mi?', '20:19'],
        ['them', 'Lütfen bir dur. Bunu telefonda konuşmayalım', '20:26'],
        ['me', 'Yarın sabah her şeyi paylaşıyorum. Jüriye de yazdım.', '20:31'],
        ['them', 'Deniz lütfen yapma. Hayatımı mahvedersin', '20:31'],
        ['me', 'Sen benim fotoğrafımı çaldın.', '20:40'],
        ['me', 'Murat Bey pazartesi görüşecek. RAW\'ları gönderdim. Bitti Ece.', '23:22'],
        ['them', '🚫 Bu mesaj silindi', '23:24', { deleted: true }],
        ['them', '🚫 Bu mesaj silindi', '23:26', { deleted: true }],
        ['me', 'Gelme.', '23:27'],
        ['them', 'Neredesin? Uyudum ben bu arada, yarın konuşuruz ❤️', '23:52', { ev: 'ece_alibi_msg', ticks: 2 }],
      ]},
    ],
  },
  {
    id: 'kerem', name: 'Kerem', initials: 'K', color: '#5B7CC9', last: '23:55', unread: 2,
    status: 'son görülme 00:03',
    days: [
      { day: '1 Kasım', msgs: [
        ['me', 'Bitti Kerem. Lütfen artık yazma.', '01:12'],
        ['them', 'Peki.', '01:30'],
      ]},
      { day: '22 Kasım', msgs: [
        ['them', 'Eşyalarımı alacağım. Bu gece geliyorum.', '21:02'],
        ['me', 'Gelme. Kutuladım, pazartesi Ece getirir.', '21:06'],
        ['them', 'Ece Ece Ece. Her şey Ece. Ondan duydum zaten yeni biriyle görüştüğünü', '21:11'],
        ['them', 'Bu iş burada bitmeyecek Deniz.', '21:14', { ev: 'kerem_threat' }],
        ['me', '📞 Cevapsız sesli arama', '22:05', { sys: true }],
        ['me', '📞 Cevapsız sesli arama', '22:12', { sys: true }],
        ['me', '📞 Cevapsız sesli arama', '22:24', { sys: true }],
        ['them', 'Kapıdayım. Aç.', '22:29'],
        ['me', 'Git artık. Kapıyı açmayacağım. Komşular polis çağıracak.', '22:47'],
        ['them', 'Tamam. Gidiyorum. Pişman olacaksın.', '22:52', { ev: 'kerem_left' }],
        ['them', 'Özür dilerim. Sarhoşum. Beşiktaş\'tayım, maçtan çıktık', '23:55'],
        ['them', 'Hâlâ seviyorum seni', '23:55'],
      ]},
    ],
  },
  {
    id: 'apt', name: 'Moda 41 Yönetim', initials: '41', color: '#7E8A74', last: '00:10', unread: 4, group: true,
    status: 'Haluk, Sevgi, Tarık, Sen',
    days: [
      { day: '15 Kasım', msgs: [
        ['Haluk Bey', '6 numaradaki hanımefendi gece 2\'de topuklu ayakkabıyla merdivenden iniyor. Yönetime dilekçe verdim.', '11:02'],
        ['Sevgi H.', 'Haluk Bey lütfen 🙏', '11:10'],
      ]},
      { day: '22 Kasım', msgs: [
        ['Haluk Bey', 'Kapıyı yumruklayan kim?? Polis çağıracağım!', '22:31', { ev: 'kerem_door' }],
        ['Tarık', 'Bir adam 6\'nın kapısındaydı, gitti galiba', '22:55'],
        ['Haluk Bey', 'Merdivende ne oluyor gece gece!! Bir şey düştü. Biri koşarak indi.', '23:42', { ev: 'haluk_noise' }],
        ['Sevgi H.', 'Ben de duydum, kapı çarptı', '23:44'],
        ['Haluk Bey', 'DENİZ HANIM MERDİVENDE YATIYOR. AMBULANS ÇAĞIRDIM', '00:10'],
        ['Tarık', 'Geliyorum', '00:11'],
      ]},
    ],
  },
  {
    id: 'anne', name: 'Annem', initials: 'A', color: '#C25B5B', last: '21:40', unread: 0,
    status: 'son görülme 22:15',
    days: [
      { day: '22 Kasım', msgs: [
        ['them', 'Kızım cumartesi kahvaltıya geliyor musun? Börek yapacağım', '21:30'],
        ['me', 'Gelirim anneciğim ❤️ biraz kafam karışık, anlatırım', '21:38'],
        ['them', 'Ne oldu? Ece\'yle mi yine?', '21:39'],
        ['me', 'Cumartesi konuşuruz. Seni seviyorum', '21:40'],
      ]},
    ],
  },
  {
    id: 'murat', name: 'Murat Erkmen', initials: 'M', color: '#9B5D8C', last: '22:06', unread: 0,
    status: 'son görülme dün',
    days: [
      { day: '22 Kasım', msgs: [
        ['them', 'Deniz Hanım, e-postanızı aldım. Lütfen kimseyle paylaşmayın, pazartesi görüşelim.', '22:06'],
        ['me', 'Teşekkürler. Orada olacağım.', '22:09'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Kerem', type: 'missed', time: '22:24', day: 'Dün' },
  { name: 'Kerem', type: 'missed', time: '22:12', day: 'Dün' },
  { name: 'Kerem', type: 'missed', time: '22:05', day: 'Dün' },
  { name: 'Annem', type: 'out', time: '21:41', day: 'Dün', dur: '12 dk' },
  { name: 'Ece 💛', type: 'in', time: '20:28', day: 'Dün', dur: '0 sn — reddedildi' },
  { name: 'Murat Erkmen', type: 'in', time: '19:02', day: 'Dün', dur: '1 dk' },
  { name: 'Ece 💛', type: 'out', time: '11:42', day: '20 Kas', dur: '3 dk' },
  { name: '0216 ••• 41 41', type: 'in', time: '16:10', day: '15 Kas', dur: '4 dk' },
];

export const MAILS = [
  {
    id: 'm1', from: 'Murat Erkmen', addr: 'murat@erkmengaleri.art', subject: 'Re: "Galata\'da Martı" hakkında', time: '22:05', date: '22 Kas', unread: true, ev: 'murat_mail',
    body: [
      'Deniz Hanım,',
      'Gönderdiğiniz RAW dosyasını ve EXIF bilgilerini inceledim. Çekim tarihi, kamera seri numarası ve dosya adı yarışmaya sunulan JPEG ile birebir örtüşüyor.',
      'Bu çok ciddi bir iddia. Jüri olarak ödülü askıya alma yetkimiz var. Pazartesi 10:00\'da RAW dosyalarıyla ofisime gelin.',
      'Bu arada lütfen konuyu kimseyle, özellikle de Ece Hanım\'la paylaşmayın.',
      'Saygılarımla,\nMurat Erkmen — Erkmen Galeri / İstanbul Işıkları Jürisi',
    ],
    quote: '> 21:30 tarihinde Deniz Aras yazdı:\n> Ekte DSC_4471.NEF ham dosyası var. Bu fotoğrafı 2 Ekim\'de ben çektim. Kazanan fotoğraf benim.',
  },
  {
    id: 'm2', from: 'İstanbul Işıkları Ödülü', addr: 'bulten@istanbulisiklari.org', subject: '2026 kazananları açıklandı 🏆', time: '10:00', date: '20 Kas', unread: false, ev: 'contest_win', img: 'gull',
    body: [
      'Bu yıl 3.400 başvuru arasından birincilik ödülü Ece Tunç\'un "Galata\'da Martı" fotoğrafına verildi.',
      'Jüri notu: "Işığın ve hareketin tek bir anda donduğu, şehrin ruhunu yakalayan bir kare."',
      'Birincilik ödülü: 150.000 ₺ ve Erkmen Galeri\'de kişisel sergi.',
    ],
  },
  {
    id: 'm3', from: 'Bulut Fotoğraf', addr: 'bildirim@bulutfoto.app', subject: 'Ortak albümünüzden dosya indirildi', time: '09:12', date: '03 Eki', unread: false, ev: 'album_download',
    body: [
      'Merhaba Deniz,',
      'Ece Tunç, "Karaköy — 2 Ekim" ortak albümünüzden 14 dosya indirdi.',
      'İndirilen dosyalar: DSC_4462.NEF, DSC_4463.NEF … DSC_4471.NEF … DSC_4475.NEF',
      'Albüm erişimini Ayarlar > Paylaşım\'dan değiştirebilirsiniz.',
    ],
  },
  {
    id: 'm4', from: 'Moda 41 Apt. Yönetimi', addr: 'yonetim.moda41@posta.com', subject: 'Şikâyet dilekçesi hk.', time: '11:02', date: '15 Kas', unread: false, ev: 'haluk_eviction',
    body: [
      'Sayın Deniz Aras,',
      'Daire 4 sakini Haluk Sezer tarafından gece saatlerinde gürültü yapıldığına dair yazılı şikâyet alınmıştır. Dilekçede "bu böyle devam ederse kendi yöntemlerimle hallederim" ifadesi geçmektedir.',
      'Komşuluk ilişkilerine özen göstermenizi rica ederiz.',
    ],
  },
  {
    id: 'm5', from: 'KargoNet', addr: 'no-reply@kargonet.com', subject: 'Paketiniz teslim edildi', time: '13:40', date: '21 Kas', unread: false,
    body: ['50mm f/1.8 lens siparişiniz teslim edildi. İyi çekimler!'],
  },
];

export const SMS = [
  { from: 'BANKA', text: 'Kartınızdan 1.240,00 TL Fotoğrafçı Malzemeleri harcaması yapıldı.', time: '21 Kas' },
  { from: 'KargoNet', text: 'Gönderiniz bugün teslim edilecektir. Takip: KN88213', time: '21 Kas' },
  { from: 'BulutFoto', text: 'Giriş kodunuz: 448190. Kimseyle paylaşmayın.', time: '22 Kas 21:28' },
];

export const NOTES = [
  { id: 'n1', title: 'Yarın yapılacaklar', date: '22 Kas 22:58', body: '— RAW dosyalarını harici diske yedekle!!\n— Murat Bey pazartesi 10:00\n— Kare\'de paylaşım: önce/sonra karşılaştırma, EXIF ekran görüntüsü\n— Annemin böreği 🥐\n— Ece\'den yedek anahtarı geri al', ev: 'spare_key' },
  { id: 'n2', title: 'Anahtarlar', date: '04 Kas', body: 'Kerem\'deki anahtarı aldım ✔\nYedek anahtar Ece\'de (çiçekleri sulasın diye vermiştim, Ağustos)\nAlt kapı şifresi: 4141', ev: 'spare_key' },
  { id: 'n3', title: 'Lens alışveriş listesi', date: '18 Kas', body: '50mm 1.8 ✔\nND filtre\nYeni kayış' },
  { id: 'n4', title: 'Galata — 2 Ekim', date: '02 Eki', body: 'Gün batımı 18:44. Martılar Karaköy iskelesinde. Ece de geldi, selfie çekip durdu 🙄\nEn iyisi: DSC_4471. Bunu bir yarışmaya mı göndersem?' },
];

// Galeri — art: art.js içindeki çizim fonksiyonu adı
export const PHOTOS = [
  { id: 'p_blur', art: 'blurUmbrella', date: '22 Kas 2026', time: '23:38', file: 'IMG_20261122_233812.jpg', cam: 'Arka kamera · Hızlı çekim (güç tuşu 2x) · Flaş yok', size: '2.1 MB', loc: 'Moda Cad. No:41', ev: 'umbrella_photo', caption: 'Bulanık, aceleyle çekilmiş. Kapının yanında bir şemsiye…' },
  { id: 'p_window', art: 'rainWindow', date: '22 Kas 2026', time: '19:05', file: 'IMG_20261122_190530.jpg', cam: 'Arka kamera', size: '3.4 MB', loc: 'Moda Cad. No:41' },
  { id: 'p_lens', art: 'lens', date: '21 Kas 2026', time: '14:02', file: 'IMG_20261121_140211.jpg', cam: 'Arka kamera', size: '2.9 MB', loc: 'Moda' },
  { id: 'p_cat', art: 'cat', date: '17 Kas 2026', time: '09:31', file: 'IMG_20261117_093102.jpg', cam: 'Arka kamera', size: '3.0 MB', loc: 'Moda Sahil' },
  { id: 'p_ferry', art: 'ferry', date: '12 Kas 2026', time: '17:20', file: 'IMG_20261112_172044.jpg', cam: 'Arka kamera', size: '3.6 MB', loc: 'Kadıköy İskelesi' },
  { id: 'p_cake', art: 'cake', date: '14 Mar 2026', time: '20:11', file: 'IMG_20260314_201100.jpg', cam: 'Arka kamera', size: '2.7 MB', loc: 'Bostancı', caption: 'Annemin doğum günü 🎂 14 Mart' },
  { id: 'p_gull', art: 'gull', date: '2 Eki 2026', time: '18:47', file: 'DSC_4471.NEF → DSC_4471.jpg', cam: 'Nikon Z6 · Seri no 3014472 · 85mm · f/2.8 · 1/2000', size: '48.2 MB (RAW)', loc: 'Karaköy İskelesi', ev: 'raw_original', caption: 'Orijinal ham dosya. Çeken: Deniz Aras.' },
  { id: 'p_selfie', art: 'selfie', date: '2 Eki 2026', time: '18:52', file: 'IMG_20261002_185210.jpg', cam: 'Ön kamera', size: '2.2 MB', loc: 'Karaköy İskelesi', caption: 'Ece ile Karaköy. Ece\'nin elinde telefon, Deniz\'in boynunda fotoğraf makinesi.' },
  { id: 'p_stairs', art: 'stairs', date: '28 Eyl 2026', time: '16:40', file: 'IMG_20260928_164002.jpg', cam: 'Arka kamera', size: '3.1 MB', loc: 'Moda Cad. No:41' },
];

// Kare (sosyal medya)
export const KARE = {
  me: { user: 'denizaras.foto', name: 'Deniz Aras', bio: 'Işık avcısı 📷 İstanbul\nSerbest fotoğrafçı · iş için DM', posts: 148, followers: '2.381', following: 412 },
  stories: [
    { user: 'kerem.yln', color: '#5B7CC9', art: 'barStory', time: '2 sa', caption: 'Beşiktaş 🍻 maç sonrası #unutmak', meta: '📍 Çarşı, Beşiktaş · 23:34', ev: 'kerem_story' },
    { user: 'ecetunc', color: '#D9A21B', art: 'tvStory', time: '3 sa', caption: 'Bu gece evde film gecesi 🍿🎬 kimse aramasın', meta: 'Kamera rulosundan · 3 gün önce çekildi', ev: 'ece_story' },
    { user: 'istanbulisiklari', color: '#2E6F73', art: 'gull', time: '1 g', caption: 'Kazananımızı tebrik ederiz! 🏆', meta: '' },
  ],
  feed: [
    { user: 'ecetunc', color: '#D9A21B', art: 'gull', loc: 'Galata', likes: '4.812', caption: '"Galata\'da Martı" ile İstanbul Işıkları birinciliği 😭🏆 Emek verdiğim her an için…', time: '2 gün önce', comments: [['denizaras.foto', 'Emek mi? 🙂'], ['ecetunc', '@denizaras.foto ❤️']] },
    { user: 'ecetunc', color: '#D9A21B', art: 'umbrellaPost', loc: 'Moda', likes: '231', caption: 'Yeni şemsiyem 💛 kaybolmasın diye baş harfimi taktım', time: '9 Kasım', ev: 'umbrella_post', comments: [['denizaras.foto', 'Seni her yerden tanırım artık 😂']] },
    { user: 'kerem.yln', color: '#5B7CC9', art: 'ferry', loc: 'Kadıköy', likes: '88', caption: 'Her şeyin bir sonu var.', time: '1 Kasım', comments: [] },
  ],
  myGrid: ['rainWindow', 'cat', 'ferry', 'stairs', 'lens', 'cake', 'selfie', 'ferry', 'rainWindow'],
};

export const VOICE = {
  name: 'Kayıt 23:41',
  date: '22 Kas 2026 · 23:41',
  dur: 112,
  // [saniye, metin, tür]
  lines: [
    [2, '[cebe sürtünme sesi]', 'sfx'],
    [7, 'Kadın 1: …kimse bilmeyecek. Lütfen Deniz.', 'v1'],
    [14, 'Deniz: Ben biliyorum. Bu yeterli.', 'v2'],
    [21, 'Kadın 1: Para var… yarısını al. Yetmiş beş bin. Al ve sus.', 'v1'],
    [30, 'Deniz: Ben para istemiyorum. O fotoğraf benim.', 'v2'],
    [38, 'Kadın 1: Sil şu dosyaları! Sil hepsini!', 'v1'],
    [46, '[anlaşılmıyor]', 'sfx'],
    [52, 'Deniz: Bırak kolumu— canımı acıtıyorsun!', 'v2'],
    [58, 'Kadın 1: O ne… kayıt mı alıyorsun?! Ver şu telefonu!', 'v1'],
    [64, '[boğuşma] [telefon yere düşüyor]', 'sfx'],
    [70, '[merdivenden düşme sesi]', 'sfx'],
    [78, '[sessizlik]', 'sfx'],
    [86, '[aceleyle inen adımlar]', 'sfx'],
    [93, 'Erkek (uzaktan): Kim var orada?! Merdivende ne oluyor?!', 'v3'],
    [100, '[bina kapısı çarpıyor]', 'sfx'],
    [107, '[kayıt sonu — telefon kaloriferin arkasına kaymış]', 'sfx'],
  ],
  ev: 'voice',
};

export const FIND = [
  { name: 'Ece Tunç', color: '#D9A21B', place: 'Moda Cad. No:41, Kadıköy', time: 'Son güncelleme 23:36', status: 'Konum paylaşımı 23:49\'da durduruldu', x: 0.55, y: 0.48, ev: 'location' },
  { name: 'Annem', color: '#C25B5B', place: 'Bostancı Mah., Kadıköy', time: 'Şimdi', status: 'Paylaşılıyor', x: 0.86, y: 0.82 },
];

export const NOTIF_HISTORY = [
  { app: 'Sohbet', who: 'Kerem', text: 'Hâlâ seviyorum seni', time: '23:55' },
  { app: 'Sohbet', who: 'Ece 💛', text: 'Neredesin? Uyudum ben bu arada, yarın konuşuruz ❤️', time: '23:52' },
  { app: 'Sohbet', who: 'Moda 41 Yönetim', text: 'Haluk Bey: Merdivende ne oluyor gece gece!!', time: '23:42' },
  { app: 'Sohbet', who: 'Ece 💛', text: 'Yedek anahtar hâlâ bende. Kapıyı açmazsan kendim açarım.', time: '23:26', key: true },
  { app: 'Sohbet', who: 'Ece 💛', text: 'Geliyorum. 10 dakikaya oradayım. Sakın bir şey paylaşma.', time: '23:24', key: true },
  { app: 'Kare', who: 'ecetunc', text: 'yeni bir hikâye paylaştı', time: '23:10' },
  { app: 'E-posta', who: 'Murat Erkmen', text: 'Re: "Galata\'da Martı" hakkında', time: '22:05' },
  { app: 'Sohbet', who: 'Kerem', text: 'Bu iş burada bitmeyecek Deniz.', time: '21:14' },
];

export const ACCUSE = {
  who: [
    { id: 'kerem', label: 'Kerem Yalın' },
    { id: 'ece', label: 'Ece Tunç' },
    { id: 'haluk', label: 'Haluk Sezer' },
    { id: 'murat', label: 'Murat Erkmen' },
    { id: 'accident', label: 'Kimse — bu bir kazaydı' },
  ],
  why: [
    { id: 'jealousy', label: 'Kıskançlık, ayrılık öfkesi' },
    { id: 'photo', label: 'Çalınan fotoğrafın ve ödülün ortaya çıkması' },
    { id: 'noise', label: 'Komşu kavgası' },
    { id: 'money', label: 'Borç / para' },
  ],
  answer: { who: 'ece', why: 'photo' },
};
