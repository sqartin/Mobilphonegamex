// "Son Kare": vaka verisi. Oyundaki bütün metinler burada.

export const META = { title: 'Son Kare', place: 'Moda, İstanbul', season: 1 };

export const CASE = {
  id: 1,
  fileNo: '2026/1123',
  owner: 'Deniz Aras',
  tagline: "Deniz Aras merdivenden düşüp öldü. Herkes kaza diyor. Telefonu sende.",
  phone: "Kaloriferin arkasında bulundu. Ekranı çatlak, şarjı %14. Dört haneli PIN ile kilitli.",
  pinHints: ["Dört haneli bir tarih olabilir. Dosyadaki kurban bilgilerine bak.", "Annesinin doğum günü 14 Mart. Gün ve ay: 1403."],
  date: "Pazartesi, 23 Kasım", dateShort: "Pzt 23 Kasım", clock: '02:14', battery: 14,
  rain: true, wifi: 'Moda41_5G', device: 'Nova 8',
  weather: { temp: '9°', place: "Kadıköy, yağmurlu", city: "Kadıköy", now: "Yağmurlu · Hissedilen 6°", desc: "Gece boyunca sağanak, sabaha doğru azalıyor", note: "Dün 23:00 — 23:59: kuvvetli yağış. 22:30'dan itibaren şemsiyesiz dışarı çıkmak mümkün değildi." },
  map: { street: 'Moda Cd.', water: "Kalamış Koyu" },
  lock: [['Kerem (3)', "seni hâlâ seviyorum", '23:56'], ['Ece 💛 (2)', "yarın konuşalım mı ❤️", '23:52'], ["Moda 41 Yönetim (4)", "Haluk Bey: Deniz Hanım merdivende yatıyor…", '00:10']],
  briefing: ["23 Kasım, 02:04. Moda Caddesi 41. Gece yarısından beri yağmur yağıyor.", "Deniz Aras, 28 yaşında, fotoğrafçı. Üçüncü kat sahanlığında ölü bulundu. Alt kattaki komşu düşme sesi duymuş.", "Herkes kaza diyor. Ama telefonu kaloriferin arkasında, kilitli bulundu."],
  radio: "Telefonu açmışsın, güzel. Savcı sabah sekizde dosyayı kaza diye kapatacak. Ne bulursan dosyaya ekle.",
  question: "Deniz'in ölümünden kim sorumlu?",
  title: 'Son Kare',
  victim: {
    name: 'Deniz Aras',
    age: 28,
    job: 'Serbest fotoğrafçı',
    address: 'Moda Cad. No:41 D:6, Kadıköy',
    found: '23 Kasım 00:10, üçüncü kat sahanlığı',
    coroner: 'Ölüm saati 23:30 ile 00:15 arası. Kafa travması, düşmeyle uyumlu. İki bileğinde de yeni morluklar var; biri sıkıca tutmuş gibi.',
    facts: [["Adres", 'Moda Cad. No:41 D:6, Kadıköy'], ["Bulunduğu", "23 Kasım 00:10, üçüncü kat sahanlığı"], ["Annesi", "Nesrin Aras, doğum tarihi 14.03.1971"]],
    mother: 'Nesrin Aras, doğum tarihi 14.03.1971',
    pin: '1403',
  },
  suspects: [
    { id: 'kerem', name: 'Kerem Yalın', role: 'Eski sevgilisi', note: 'Üç hafta önce ayrılmışlar. Komşular o akşam kapıyı yumrukladığını söylüyor.', color: '#5B7CC9' },
    { id: 'ece', name: 'Ece Tunç', role: 'En yakın arkadaşı, fotoğrafçı', note: 'İfadesinde bütün gece evde olduğunu, erkenden uyuduğunu söyledi.', color: '#C9961B' },
    { id: 'haluk', name: 'Haluk Sezer', role: 'Alt kat komşusu, 71 yaşında', note: 'Cesedi o buldu. Deniz hakkında daha önce gürültü şikâyetinde bulunmuş.', color: '#7E8A74' },
    { id: 'murat', name: 'Murat Erkmen', role: 'Galeri sahibi, yarışma jürisi', note: 'Deniz o akşam ona e-posta göndermiş.', color: '#9B5D8C' },
  ],
};

// Delil kataloğu
export const EVIDENCE = {
  kerem_threat:   { title: 'Kerem: "bu iş böyle bitmez deniz"', time: '22 Kas 21:14', note: 'Tehdit gibi duruyor ama tek başına bir şey kanıtlamaz.', app: 'Sohbet' },
  kerem_door:     { title: 'Komşu grubu: biri kapıyı yumrukluyor', time: '22 Kas 22:31', note: 'Kerem gelmiş, Deniz kapıyı açmamış.', app: 'Sohbet' },
  kerem_left:     { title: 'Kerem: "tamam gidiyorum"', time: '22 Kas 22:52', note: 'Kerem 22:52\'de gidiyor. Ölüm 23:30\'dan sonra.', app: 'Sohbet' },
  kerem_story:    { title: 'Kerem\'in hikâyesi, Beşiktaş', time: '22 Kas 23:34', note: 'Ölüm saatinde karşı yakada, Beşiktaş\'ta.', app: 'Kare', alibi: 'kerem' },
  contest_win:    { title: 'Yarışmayı Ece Tunç kazandı', time: '20 Kas 10:00', note: '"Galata\'da Martı", 150.000 ₺ ödül.', app: 'E-posta' },
  raw_original:   { title: 'DSC_4471, ödüllü fotoğrafın ham dosyası', time: '02 Eki 18:47', note: 'Orijinal dosya Deniz\'in telefonunda, Deniz\'in makinesiyle çekilmiş.', app: 'Galeri', key: true },
  album_download: { title: 'Ece ortak albümden 14 dosya indirdi', time: '03 Eki 09:12', note: 'Fotoğrafa buradan ulaşmış.', app: 'E-posta', key: true },
  confront:       { title: 'Deniz: "o martı fotoğrafı benim ece"', time: '22 Kas 20:15', note: 'Deniz ertesi gün her şeyi açıklayacakmış.', app: 'Sohbet', key: true },
  murat_mail:     { title: 'Jüri: "Pazartesi ham dosyalarla gelin"', time: '22 Kas 22:05', note: 'Ödül geri alınmak üzereymiş.', app: 'E-posta' },
  deleted_msgs:   { title: 'Silinen mesajlar: "geliyorum", "yedek anahtar bende"', time: '22 Kas 23:24', note: 'Ece mesajları silmiş ama bildirim geçmişinde duruyorlar.', app: 'Ayarlar', key: true },
  ece_story:      { title: 'Ece\'nin "film gecesi" hikâyesi', time: '22 Kas 23:10', note: 'Fotoğraf 19 Kasım\'da çekilmiş. O gece evde olduğunu göstermiyor.', app: 'Kare', key: true },
  location:       { title: 'Ece\'nin konumu: Moda Cad. No:41', time: '22 Kas 23:36', note: 'Olay saatinde binada. 23:49\'da konum paylaşımını kapatmış.', app: 'Bul', key: true },
  umbrella_photo: { title: 'Bulanık fotoğraf: kapıda sarı şemsiye', time: '22 Kas 23:38', note: 'Şemsiyede kırmızı "E" harfli bir anahtarlık var.', app: 'Galeri', key: true },
  umbrella_post:  { title: 'Ece\'nin gönderisi: sarı şemsiye', time: '09 Kas 14:20', note: 'Aynı şemsiye, aynı anahtarlık.', app: 'Kare', key: true },
  voice:          { title: 'Ses kaydı, 23:41', time: '22 Kas 23:41', note: 'Bir kadın paranın yarısını teklif ediyor. Ardından boğuşma ve düşme sesi.', app: 'Ses Kaydedici', key: true },
  haluk_noise:    { title: 'Haluk: "merdivende bir şey düştü"', time: '22 Kas 23:42', note: 'Düşme 23:42 civarı. Biri koşarak inmiş.', app: 'Sohbet' },
  ece_alibi_msg:  { title: 'Ece: "uyumuşum ya şimdi gördüm"', time: '22 Kas 23:52', note: 'Olaydan on dakika sonra yazılmış.', app: 'Sohbet', key: true },
  haluk_eviction: { title: 'Yönetim: Haluk Bey\'in şikâyeti', time: '15 Kas 11:02', note: 'Haluk ile Deniz arası kötü. Ama cinayet için yeterli bir sebep değil.', app: 'E-posta' },
  cloud_delete:   { title: 'Ece, ölümden 17 dk sonra ham dosyayı silmeye çalıştı', time: '22 Kas 23:58', note: 'Bulut Foto: "DSC_4471.NEF silinemedi, albümün sahibi değilsiniz." Uyuduğunu söylediği saatte.', app: 'Bulut Foto', key: true },
  spare_key:      { title: 'Not: yedek anahtar Ece\'de', time: '—', note: 'Ece binaya ve daireye istediği zaman girebiliyordu.', app: 'Notlar', key: true },
};

export const HINTS = [
  'Şifre dört haneli. Kurban bilgilerinde bir doğum tarihi var.',
  'Sohbet uygulamasında Deniz\'in o akşamki konuşmalarını oku.',
  'Galeride bir fotoğrafa dokun, sonra Bilgi\'ye bak. Çekim saatleri önemli.',
  'Kare\'deki hikâyelerin altındaki küçük yazıları oku.',
  'Silinen mesajların bildirimi telefona çoktan gelmişti. Ayarlar > Bildirimler.',
  'Deniz konumunu kimlerle paylaşıyordu? Bul uygulamasına bak.',
  'Ses Kaydedici\'de o geceden bir kayıt var.',
  'Bulut Foto girişte bir doğrulama kodu istiyor. Kod SMS olarak gelmişti: Mesajlar uygulamasına bak.',
];

// Bulut Foto: SMS'teki kodla açılan bulut uygulaması
export const CLOUD = {
  code: '448190',
  album: 'Karaköy 2 Ekim',
  members: 'Sen, Ece Tunç',
  files: ['DSC_4466.NEF', 'DSC_4468.NEF', 'DSC_4471.NEF', 'DSC_4473.NEF'],
  log: [
    { who: 'Ece Tunç', text: 'DSC_4471.NEF dosyasını silmeye çalıştı. İşlem reddedildi: albümün sahibi değil.', time: '22 Kas 23:58', dev: 'iPhone · Moda, Kadıköy', ev: 'cloud_delete', alert: true },
    { who: 'Ece Tunç', text: 'DSC_4471.NEF dosyasını silmeye çalıştı. İşlem reddedildi.', time: '22 Kas 23:57', dev: 'iPhone · Moda, Kadıköy', alert: true },
    { who: 'Sen', text: 'DSC_4471.NEF dosyasını murat@erkmengaleri.art ile paylaştın.', time: '22 Kas 21:29', dev: 'Nova 8' },
    { who: 'Sen', text: 'Yeni cihazdan giriş yapıldı (doğrulama kodu ile).', time: '22 Kas 21:28', dev: 'Nova 8' },
    { who: 'Ece Tunç', text: '14 dosya indirdi: DSC_4462 – DSC_4475.', time: '03 Eki 09:12', dev: 'MacBook', ev: 'album_download' },
    { who: 'Sen', text: '"Karaköy 2 Ekim" albümünü Ece Tunç ile paylaştın.', time: '02 Eki 22:40', dev: 'Nova 8' },
  ],
};

// Sohbet: [kimden ('me' | 'them' | isim), metin, saat, ekstra]
export const CHATS = [
  {
    id: 'ece', name: 'Ece 💛', initials: 'E', color: '#C9961B', last: '23:52', unread: 2,
    status: 'son görülme 23:51',
    days: [
      { day: '9 Kasım', msgs: [
        ['them', 'şemsiyeyi aldım sonunda', '14:22'],
        ['them', 'anahtarlığa da E taktım kaybetmeyeyim diye', '14:22'],
        ['me', 'sarı mı yaa', '14:25'],
        ['me', 'tam sen', '14:25'],
      ]},
      { day: '20 Kasım', msgs: [
        ['them', 'DENİZ', '10:04'],
        ['them', 'birinci oldum!!! istanbul ışıkları', '10:04'],
        ['me', 'hangi fotoyla', '11:40'],
        ['them', 'galata\'daki martı. akşam kutlayalım mı', '11:41'],
      ]},
      { day: '22 Kasım', msgs: [
        ['me', 'sonuçlara baktım', '20:14'],
        ['me', 'o martı fotoğrafı benim ece', '20:15', { ev: 'confront' }],
        ['them', 'ne diyorsun', '20:17'],
        ['them', 'ikimiz de aynı yerdeydik', '20:17'],
        ['me', 'sen o sırada selfie çekiyordun', '20:18'],
        ['me', 'ham dosyası bende. exif\'i bile duruyor', '20:18'],
        ['me', 'ortak albümden indirdiklerinin içinde o da vardı di mi', '20:19'],
        ['them', 'bunu telefonda konuşmayalım lütfen', '20:26'],
        ['me', 'yarın paylaşacağım. jüriye de mail attım', '20:31'],
        ['them', 'deniz yapma', '20:31'],
        ['them', 'hayatım biter', '20:32'],
        ['me', 'fotoğrafımı çaldın', '20:40'],
        ['me', 'murat bey pazartesi bakacak. ham dosyaları gönderdim', '23:22'],
        ['them', 'Bu mesaj silindi', '23:24', { deleted: true }],
        ['them', 'Bu mesaj silindi', '23:26', { deleted: true }],
        ['me', 'gelme', '23:27'],
        ['them', 'uyumuşum ya şimdi gördüm', '23:52', { ev: 'ece_alibi_msg' }],
        ['them', 'yarın konuşalım mı ❤️', '23:52'],
      ]},
    ],
  },
  {
    id: 'kerem', name: 'Kerem', initials: 'K', color: '#5B7CC9', last: '23:55', unread: 3,
    status: 'son görülme 00:03',
    days: [
      { day: '1 Kasım', msgs: [
        ['me', 'kerem lütfen artık yazma', '01:12'],
        ['them', 'tamam', '01:30'],
      ]},
      { day: '22 Kasım', msgs: [
        ['them', 'eşyalarımı almaya geliyorum bu akşam', '21:02'],
        ['me', 'gelme. kutuya koydum, pazartesi ece getirir', '21:06'],
        ['them', 'ece ece ece', '21:11'],
        ['them', 'yeni biriyle görüştüğünü de ondan duydum zaten', '21:11'],
        ['them', 'bu iş böyle bitmez deniz', '21:14', { ev: 'kerem_threat' }],
        ['me', 'Cevapsız sesli arama', '22:05', { sys: true }],
        ['me', 'Cevapsız sesli arama', '22:12', { sys: true }],
        ['me', 'Cevapsız sesli arama', '22:24', { sys: true }],
        ['them', 'kapıdayım aç', '22:29'],
        ['me', 'git kerem. açmayacağım. komşular polisi arayacak', '22:47'],
        ['them', 'tamam gidiyorum', '22:52', { ev: 'kerem_left' }],
        ['them', 'özür dilerim', '23:55'],
        ['them', 'biraz içtim, beşiktaştayım maçtan sonra çıktık', '23:55'],
        ['them', 'seni hâlâ seviyorum', '23:56'],
      ]},
    ],
  },
  {
    id: 'apt', name: 'Moda 41 Yönetim', initials: '41', color: '#6F7A66', last: '00:10', unread: 4, group: true,
    status: 'Haluk Bey, Sevgi, Tarık, Sen',
    days: [
      { day: '15 Kasım', msgs: [
        ['Haluk Bey', '6 numaradaki hanım gece ikide topuklu ayakkabıyla merdivenden iniyor. Yönetime dilekçe verdim.', '11:02'],
        ['Sevgi H.', 'Haluk Bey lütfen ama', '11:10'],
      ]},
      { day: '22 Kasım', msgs: [
        ['Haluk Bey', 'Kim yumrukluyor o kapıyı? Polisi arayacağım.', '22:31', { ev: 'kerem_door' }],
        ['Tarık', '6\'nın kapısında bir adam vardı, gitti şimdi', '22:55'],
        ['Haluk Bey', 'Merdivende bir şey düştü. Biri koşarak aşağı indi. Ne oluyor bu saatte?', '23:42', { ev: 'haluk_noise' }],
        ['Sevgi H.', 'ben de duydum, dış kapı çarptı', '23:44'],
        ['Haluk Bey', 'Deniz Hanım merdivende yatıyor. Ambulansı aradım.', '00:10'],
        ['Tarık', 'geliyorum', '00:11'],
      ]},
    ],
  },
  {
    id: 'anne', name: 'Annem', initials: 'A', color: '#B85B5B', last: '21:40', unread: 0,
    status: 'son görülme 22:15',
    days: [
      { day: '22 Kasım', msgs: [
        ['them', 'Kızım cumartesi kahvaltıya gelir misin? Börek yapacağım', '21:30'],
        ['me', 'gelirim anne ❤️ kafam biraz karışık, gelince anlatırım', '21:38'],
        ['them', 'Ece\'yle mi yine bir şey oldu?', '21:39'],
        ['me', 'cumartesi konuşuruz. seni seviyorum', '21:40'],
      ]},
    ],
  },
  {
    id: 'murat', name: 'Murat Erkmen', initials: 'M', color: '#8A5A80', last: '22:09', unread: 0,
    status: 'son görülme dün',
    days: [
      { day: '22 Kasım', msgs: [
        ['them', 'Deniz Hanım, mailinizi aldım. Pazartesi konuşalım, o zamana kadar lütfen kimseye bir şey söylemeyin.', '22:06'],
        ['me', 'tamam, teşekkür ederim', '22:09'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Kerem', type: 'missed', time: '22:24', day: 'Dün' },
  { name: 'Kerem', type: 'missed', time: '22:12', day: 'Dün' },
  { name: 'Kerem', type: 'missed', time: '22:05', day: 'Dün' },
  { name: 'Annem', type: 'out', time: '21:41', day: 'Dün', dur: '12 dk' },
  { name: 'Ece 💛', type: 'in', time: '20:28', day: 'Dün', dur: 'reddedildi' },
  { name: 'Murat Erkmen', type: 'in', time: '19:02', day: 'Dün', dur: '1 dk' },
  { name: 'Ece 💛', type: 'out', time: '11:42', day: '20 Kas', dur: '3 dk' },
  { name: '0216 ••• 41 41', type: 'in', time: '16:10', day: '15 Kas', dur: '4 dk' },
];

export const MAILS = [
  {
    id: 'm1', from: 'Murat Erkmen', addr: 'murat@erkmengaleri.art', subject: 'Re: Galata\'da Martı', time: '22:05', date: '22 Kas', unread: true, ev: 'murat_mail',
    body: [
      'Deniz Hanım merhaba,',
      'Gönderdiğiniz ham dosyaya baktım. Çekim tarihi, makinenin seri numarası ve dosya adı yarışmaya gönderilen fotoğrafla birebir tutuyor.',
      'Bu ciddi bir iddia. Jüri gerekirse ödülü askıya alabilir. Pazartesi saat 10:00\'da ham dosyalarla ofise gelebilir misiniz?',
      'O zamana kadar konuyu kimseyle, özellikle Ece Hanım\'la konuşmamanızı rica ederim.',
      'Murat Erkmen\nErkmen Galeri',
    ],
    quote: '22 Kas 21:30 tarihinde Deniz Aras yazdı:\nEkte DSC_4471.NEF dosyası var. Bu fotoğrafı 2 Ekim\'de ben çektim.',
  },
  {
    id: 'm2', from: 'İstanbul Işıkları', addr: 'bulten@istanbulisiklari.org', subject: '2026 kazananları açıklandı', time: '10:00', date: '20 Kas', unread: false, ev: 'contest_win', img: 'gull',
    body: [
      'Bu yıl 3.400 başvuru arasından birincilik ödülünü Ece Tunç, "Galata\'da Martı" fotoğrafıyla kazandı.',
      'Ödül 150.000 ₺ ve Erkmen Galeri\'de kişisel sergiden oluşuyor.',
    ],
  },
  {
    id: 'm3', from: 'Bulut Foto', addr: 'bildirim@bulutfoto.app', subject: 'Paylaşılan albümünüzden dosya indirildi', time: '09:12', date: '03 Eki', unread: false, ev: 'album_download',
    body: [
      'Ece Tunç, "Karaköy 2 Ekim" albümünüzden 14 dosya indirdi.',
      'DSC_4462.NEF – DSC_4475.NEF',
      'Paylaşım ayarlarını uygulamadan değiştirebilirsiniz.',
    ],
  },
  {
    id: 'm4', from: 'Moda 41 Apt. Yönetimi', addr: 'yonetim.moda41@posta.com', subject: 'Şikâyet hakkında', time: '11:02', date: '15 Kas', unread: false, ev: 'haluk_eviction',
    body: [
      'Deniz Hanım,',
      '4 numarada oturan Haluk Sezer gece saatlerindeki gürültüden yazılı olarak şikâyetçi oldu. Dilekçesinde "bu böyle giderse kendi bildiğim gibi hallederim" yazıyor.',
      'Bilginize sunarız.',
    ],
  },
  {
    id: 'm5', from: 'KargoNet', addr: 'no-reply@kargonet.com', subject: 'Paketiniz teslim edildi', time: '13:40', date: '21 Kas', unread: false,
    body: ['KN88213 numaralı gönderiniz teslim edildi.'],
  },
];

export const SMS = [
  { from: 'Banka', text: 'Kartınızdan 1.240,00 TL harcama yapıldı. FOTOMARKET KADIKOY', time: '21 Kas' },
  { from: 'KargoNet', text: 'KN88213 numaralı gönderiniz bugün dağıtımda.', time: '21 Kas' },
  { from: 'BulutFoto', text: 'Doğrulama kodunuz: 448190', time: '22 Kas 21:28' },
];

export const NOTES = [
  { id: 'n1', title: 'yarın', date: '22 Kas 22:58', body: '- ham dosyaları harici diske yedekle\n- 10:00 murat bey\n- kare\'ye karşılaştırma at, exif ekran görüntüsüyle\n- ece\'den anahtarı geri al', ev: 'spare_key' },
  { id: 'n2', title: 'anahtarlar', date: '04 Kas', body: 'kerem\'deki anahtarı aldım ✓\nyedek anahtar ece\'de (ağustosta çiçekleri sulasın diye vermiştim)\nbina kapısı 4141', ev: 'spare_key' },
  { id: 'n3', title: 'alınacaklar', date: '18 Kas', body: '50mm 1.8 ✓\nnd filtre\nyeni kayış' },
  { id: 'n4', title: 'galata 2 ekim', date: '02 Eki', body: 'gün batımı 18:44. martılar karaköy iskelesinde\nece de geldi, sürekli selfie çekti\nen iyisi DSC_4471. bir yarışmaya mı göndersem' },
];

export const PHOTOS = [
  { id: 'p_blur', art: 'blurUmbrella', date: '22 Kas 2026', time: '23:38', file: 'IMG_20261122_233812.jpg', cam: 'Arka kamera · Hızlı çekim', size: '2,1 MB', loc: 'Moda Cad. No:41', ev: 'umbrella_photo' },
  { id: 'p_window', art: 'rainWindow', date: '22 Kas 2026', time: '19:05', file: 'IMG_20261122_190530.jpg', cam: 'Arka kamera', size: '3,4 MB', loc: 'Moda Cad. No:41' },
  { id: 'p_lens', art: 'lens', date: '21 Kas 2026', time: '14:02', file: 'IMG_20261121_140211.jpg', cam: 'Arka kamera', size: '2,9 MB', loc: 'Moda' },
  { id: 'p_cat', art: 'cat', date: '17 Kas 2026', time: '09:31', file: 'IMG_20261117_093102.jpg', cam: 'Arka kamera', size: '3,0 MB', loc: 'Moda Sahil' },
  { id: 'p_ferry', art: 'ferry', date: '12 Kas 2026', time: '17:20', file: 'IMG_20261112_172044.jpg', cam: 'Arka kamera', size: '3,6 MB', loc: 'Kadıköy İskelesi' },
  { id: 'p_cake', art: 'cake', date: '14 Mar 2026', time: '20:11', file: 'IMG_20260314_201100.jpg', cam: 'Arka kamera', size: '2,7 MB', loc: 'Bostancı' },
  { id: 'p_gull', art: 'gull', date: '2 Eki 2026', time: '18:47', file: 'DSC_4471.NEF', cam: 'Nikon Z6 · Seri no 3014472 · 85 mm · f/2.8 · 1/2000 sn', size: '48,2 MB', loc: 'Karaköy İskelesi', ev: 'raw_original' },
  { id: 'p_selfie', art: 'selfie', date: '2 Eki 2026', time: '18:52', file: 'IMG_20261002_185210.jpg', cam: 'Ön kamera', size: '2,2 MB', loc: 'Karaköy İskelesi' },
  { id: 'p_stairs', art: 'stairs', date: '28 Eyl 2026', time: '16:40', file: 'IMG_20260928_164002.jpg', cam: 'Arka kamera', size: '3,1 MB', loc: 'Moda Cad. No:41' },
];

export const KARE = {
  me: { user: 'denizaras.foto', name: 'Deniz Aras', bio: 'İstanbul · fotoğraf\niş için mesaj atabilirsiniz', posts: 148, followers: '2.381', following: 412 },
  stories: [
    { user: 'kerem.yln', color: '#5B7CC9', art: 'barStory', time: '2 sa', caption: 'maçtan sonra', meta: 'Çarşı, Beşiktaş · 23:34', ev: 'kerem_story' },
    { user: 'ecetunc', color: '#C9961B', art: 'tvStory', time: '3 sa', caption: 'film gecesi, kimse aramasın', meta: 'Galeriden · 19 Kasım\'da çekildi', ev: 'ece_story' },
    { user: 'istanbulisiklari', color: '#2E6F73', art: 'gull', time: '1 g', caption: 'Kazananımızı tebrik ederiz', meta: '' },
  ],
  feed: [
    { user: 'ecetunc', color: '#C9961B', art: 'gull', loc: 'Galata', likes: '4.812', caption: 'Galata\'da Martı ile İstanbul Işıkları birincisi oldum. Hâlâ inanamıyorum.', time: '2 gün önce', comments: [['denizaras.foto', 'tebrikler'], ['ecetunc', '@denizaras.foto ❤️']] },
    { user: 'ecetunc', color: '#C9961B', art: 'umbrellaPost', loc: 'Moda', likes: '231', caption: 'yeni şemsiye 💛', time: '9 Kasım', ev: 'umbrella_post', comments: [['denizaras.foto', 'artık seni her yerde tanırım']] },
    { user: 'kerem.yln', color: '#5B7CC9', art: 'ferry', loc: 'Kadıköy', likes: '88', caption: '', time: '1 Kasım', comments: [] },
  ],
  myGrid: ['rainWindow', 'cat', 'ferry', 'stairs', 'lens', 'cake', 'selfie', 'ferry', 'rainWindow'],
};

export const VOICE = {
  name: 'Kayıt 23:41',
  date: '22 Kas 2026, 23:41',
  dur: 112,
  lines: [
    [2, '[hışırtı]', 'sfx'],
    [7, 'Kadın: Kimse bilmeyecek Deniz, lütfen.', 'v1'],
    [14, 'Deniz: Ben biliyorum.', 'v2'],
    [21, 'Kadın: Paranın yarısını al. Yetmiş beş bin. Al, unut gitsin.', 'v1'],
    [30, 'Deniz: Para istemiyorum. O fotoğraf benim.', 'v2'],
    [38, 'Kadın: Sil şu dosyaları. Hepsini sil.', 'v1'],
    [46, '[anlaşılmıyor]', 'sfx'],
    [52, 'Deniz: Bırak kolumu, canımı acıtıyorsun!', 'v2'],
    [58, 'Kadın: Bu ne? Kayıt mı alıyorsun? Ver şunu!', 'v1'],
    [64, '[boğuşma, telefon yere düşüyor]', 'sfx'],
    [70, '[merdivenden düşme sesi]', 'sfx'],
    [78, '[sessizlik]', 'sfx'],
    [86, '[aşağı koşan adımlar]', 'sfx'],
    [93, 'Erkek, uzaktan: Kim var orada? Ne oluyor?', 'v3'],
    [100, '[dış kapı çarpıyor]', 'sfx'],
    [107, '[kayıt devam ediyor, ses yok]', 'sfx'],
  ],
  ev: 'voice',
};

export const FIND = [
  { name: 'Ece Tunç', color: '#C9961B', place: 'Moda Cad. No:41, Kadıköy', time: 'Son konum 23:36', status: 'Paylaşımı 23:49\'da durdurdu', x: 0.55, y: 0.48, ev: 'location' },
  { name: 'Annem', color: '#B85B5B', place: 'Bostancı, Kadıköy', time: 'Şimdi', status: 'Paylaşıyor', x: 0.86, y: 0.82 },
];

export const NOTIF_HISTORY = [
  { app: 'Sohbet', who: 'Kerem', text: 'seni hâlâ seviyorum', time: '23:56' },
  { app: 'Sohbet', who: 'Ece 💛', text: 'uyumuşum ya şimdi gördüm', time: '23:52' },
  { app: 'Sohbet', who: 'Moda 41 Yönetim', text: 'Haluk Bey: Merdivende bir şey düştü…', time: '23:42' },
  { app: 'Sohbet', who: 'Ece 💛', text: 'yedek anahtar hâlâ bende. açmazsan kendim açarım', time: '23:26', key: true, ev: 'deleted_msgs' },
  { app: 'Sohbet', who: 'Ece 💛', text: 'geliyorum, 10 dakikaya oradayım. sakın bir şey paylaşma', time: '23:24', key: true, ev: 'deleted_msgs' },
  { app: 'Kare', who: 'ecetunc', text: 'bir hikâye paylaştı', time: '23:10' },
  { app: 'E-posta', who: 'Murat Erkmen', text: 'Re: Galata\'da Martı', time: '22:05' },
  { app: 'Sohbet', who: 'Kerem', text: 'bu iş böyle bitmez deniz', time: '21:14' },
];

export const ACCUSE = {
  who: [
    { id: 'kerem', label: 'Kerem Yalın' },
    { id: 'ece', label: 'Ece Tunç' },
    { id: 'haluk', label: 'Haluk Sezer' },
    { id: 'murat', label: 'Murat Erkmen' },
    { id: 'accident', label: 'Kimse, bu bir kaza' },
  ],
  why: [
    { id: 'jealousy', label: 'Kıskançlık, ayrılık' },
    { id: 'photo', label: 'Çalınan fotoğraf ve ödülün ortaya çıkması' },
    { id: 'noise', label: 'Komşuluk kavgası' },
    { id: 'money', label: 'Borç' },
  ],
  answer: { who: 'ece', why: 'photo' },
  // Sorgu: Ece'nin ifadesi. Her iddiayı çürütecek bir delil sun.
  claims: [
    { text: 'O gece evdeydim. Film izledim, erkenden uyudum. Hikâyemi de paylaştım, bakın.', ok: ['location', 'ece_story', 'umbrella_photo', 'cloud_delete'], reply: 'Konum... Telefonum bazen saçma yerler gösteriyor. Belki eski bir kayıttır.' },
    { text: 'Gitsem bile içeri giremezdim. Deniz kapıyı açmazdı, benimle konuşmak istemiyordu.', ok: ['spare_key', 'deleted_msgs'], reply: 'Anahtarı... geri vermeyi unutmuşum. Bu bir şey kanıtlamaz.' },
    { text: 'O martı fotoğrafını ben çektim. Deniz kıskanıyordu, her şeyi uydurdu.', ok: ['raw_original', 'album_download', 'cloud_delete'], reply: 'Ben... Albüm ortaktı. Herkes oradan bir şey alıyordu.' },
    { text: 'Merdivende ne olduysa ben orada değildim. Deniz düşmüş. Kaza.', ok: ['voice'], reply: '...Bırak dedi. Ben sadece telefonu istiyordum. İtmedim. Yemin ederim itmedim.' },
  ],
};

export const CONTACTS = [["Annem", '#C25B5B'], ['Ece 💛', '#D9A21B'], ["Haluk Bey (alt kat)", '#7E8A74'], ['Kerem', '#5B7CC9'], ['Murat Erkmen', '#9B5D8C']];

export const VOICE_OTHERS = [["Ders notu — ışık ölçümü", "14 Kas 2026 · 10:12", 245], ["Kayıt 003", "30 Eki 2026 · 18:40", 18]];

// İki delil birlikte dosyadayken çıkan kısa not
export const PAIRS = [
  [['umbrella_photo', 'umbrella_post'], "Bulanık fotoğraftaki şemsiye Ece'nin şemsiyesi."],
  [['raw_original', 'contest_win'], "Ödül alan fotoğrafın ham dosyası Deniz'de. Fotoğrafı Deniz çekmiş."],
  [['ece_story', 'location'], "Ece evde olduğunu söylüyor ama konumu 23:36'da Deniz'in binasında."],
  [['kerem_story', 'kerem_left'], "Kerem 22:52'de gitmiş, 23:34'te Beşiktaş'ta. Ölüm saatinde orada değil."],
  [['deleted_msgs', 'spare_key'], "Ece'de yedek anahtar varmış, geleceğini de yazmış."],
];

// Zaman çizelgesinde her zaman görünen olaylar: [zaman, metin, kilit mi]
export const TIMELINE = [["22 Kas 23:30", "Adli tıp: ölüm saati 23:30 – 00:15", true], ["23 Kas 00:10", "Haluk Sezer cesedi buluyor", false]];

// Uygulamalarda ilk kez görülünce çıkan notlar
export const TIPS = {
  p_blur: "23:38, ölümden birkaç dakika önce. Çift dokunarak yakınlaştırabilirsin.",
  p_gull: "Bu fotoğrafı başka bir yerde de gördün. Bilgi'ye bak.",
  voice: "Kayıt 23:41'de, ölümden hemen önce başlamış. Bir satıra dokunarak o ana atlayabilirsin.",
  notif: "23:24 ve 23:26: Sohbet'te silinen iki mesaj bunlar.",
  cloud: "23:57 ve 23:58. Ece o saatte \"uyuyordu\".",
};

export const ENDING = {
  title: "Ece Tunç sabah 09:40'ta tutuklandı.",
  paras: [
    "Son sorudan sonra uzun süre konuşmadı. Sonra anlattı.",
    "Deniz'i ikna etmeye gitmişti. Deniz'in konuşmayı kaydettiğini fark edince telefonu almaya çalıştı, bileklerinden tuttu. Boğuşurken Deniz merdivenden düştü.",
    "Haluk Bey kapısını açtığında Ece karanlıkta telefonu arıyordu. Bulamadı; telefon kaloriferin arkasına kaymıştı. Koşarak indi. Eve gidince \"uyumuşum\" diye yazdı, konum paylaşımını kapattı, mesajlarını sildi, ham dosyayı buluttan silmeye çalıştı.",
    "Jüri ödülü geri aldı. \"Galata'da Martı\" bir ay sonra Erkmen Galeri'de, Deniz Aras adıyla sergilendi.",
  ],
  art: 'gull', credit: "Galata'da Martı · Fotoğraf: Deniz Aras",
  motive: "Ece'den şüphelenmekte haklıydın, ama sebebi yanlış kurdun. Avukatı bunu hemen kullandı.",
  weak: "Ece'nin ifadesindeki yalanları çürütemedin. Avukatı onu bir saat içinde çıkardı.",
  wrong: {
    kerem: "Kerem gözaltına alındı. Ama Beşiktaş'taki kameralar onu 23:00'ten sonra karşı yakada gösteriyordu. İki gün sonra serbest bırakıldı.",
    haluk: "Haluk Bey huysuz bir komşuydu ama düşme sesini duyup kapısını açan da oydu. Merdivenden koşarak inen birini gördüğünü anlattı.",
    murat: "Murat Erkmen o gece bir sergi açılışındaydı. Üstelik Deniz'e yardım etmeye çalışan tek kişiydi.",
    accident: "Dosya kaza olarak kapandı. Deniz'in fotoğrafı başka birinin adıyla sergilenmeye devam etti.",
  },
};

// Bölüm 1'in canlı olayları live.js içinde özel olarak yazıldı.
export const LIVE = [];
