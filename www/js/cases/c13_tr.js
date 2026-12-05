// "Sisli Yayla": 2. Sezon, 13. bölüm. Vaka verisi.

export const META = { title: 'Sisli Yayla', place: 'Ayder, Rize', season: 2 };

export const CASE = {
  id: 13,
  fileNo: '2027/0320',
  owner: 'Melis Aksoy',
  tagline: "Melis Aksoy rehberiyle sise girdi. Yaylaya sadece köpeği döndü.",
  briefing: [
    "Köpek akşam 18:10'da yaylaya tek başına döndü. Ön patisi kanıyordu. Pansiyonun kapısında sabaha kadar havladı.",
    "Ayder, 20 Mart, 07:30. Arama ekibi Melis Aksoy'u (31) Huser yolunda, kuzey yamacın kayalıklarının dibinde buldu. Telefonu montunun cebindeydi.",
    "Rehberi Serkan Doğru'ya göre siste ayrılmışlar, Melis köpeğin peşinden patikadan çıkmış. Jandarma \"dağ kazası\" diyor. Köpek ise Serkan'ı görünce hırlıyor.",
  ],
  radio: "Sis hâlâ kalkmadı, burada kendi elimi göremiyorum. Rehberin hikâyesi düzgün, fazla düzgün. Telefona bak, bana o yamaçta ne olduğunu söyle.",
  phone: "Montunun iç cebinde bulundu. Soğuktan şarjı %9'a düşmüş. Kelime şifreyle kilitli.",
  pinHints: ["Ceren 'dünyada en çok sevdiği şey' diyor. Melis'in yanında kim vardı? Tasmadaki künyeye bak.", "Köpeğinin adı: Poyraz. Şifre: poyraz."],
  date: 'Cumartesi, 20 Mart', dateShort: 'Cmt 20 Mar', clock: '10:40', battery: 9,
  rain: false, wifi: 'UzunPansiyon', device: 'Nova 8',
  weather: { temp: '3°', place: 'Ayder, sisli', city: 'Ayder', now: 'Yoğun sis · Hissedilen -1°', desc: 'Öğleden sonra sis kalkabilir', note: "Dün 15:00'ten itibaren yoğun sis, görüş 5–10 metre. Yüksek kesimlerde yer yer kar." },
  map: { street: 'Huser yolu', water: 'Fırtına Deresi' },
  lock: [
    ['Ceren 🐻 (9)', 'melis neredesin lütfen bir şey yaz', '08:02'],
    ['Veteriner Can', "Poyraz'ın aşı hatırlatması: 25 Mart", '09:00', 'sms'],
    ['Serkan · Rehber (2)', 'Melis Hanım neredesiniz?? sesimi duyuyor musunuz', '16:05'],
    ['AFAD', 'Ayder ve çevresinde yoğun sis. Yaylalara çıkmayınız.', '14:48', 'sms'],
  ],
  question: "Melis Aksoy'un ölümünden kim sorumlu?",
  room: 'Sorgu odası · Çamlıhemşin Jandarma · 15:30',
  victim: {
    name: 'Melis Aksoy', age: 31, job: 'Grafik tasarımcı, "Patika Sesleri" podcast\'i',
    facts: [
      ['Bulunduğu', '20 Mart 07:30, Huser yolu, kuzey yamaç kayalıklarının dibi'],
      ['Yanında', 'Köpeği. Gece yaylaya tek başına döndü. Tasmasındaki pirinç künyede kazılı bir ad ve bir telefon numarası var.'],
      ['Künye', '"POYRAZ · beni bulursan sahibimi ara: 0544 318 22 61"'],
      ["Kız kardeşi Ceren'in ifadesi", '"Telefon şifresi rakam değildi, kelimeydi. Dünyada en çok sevdiği şeyin adı."'],
    ],
    reportTitle: 'Adli tıp ön raporu',
    coroner: "Ölüm saati 15:30 ile 17:00 arası. Yüksekten düşme. Sağ avucunda sıkıca kavranmış kırmızı bir fermuar çekeceği var, üzerinde \"KR\" harfleri. Tırnaklarının altında kırmızı polar lifleri. Melis'in montu mavi.",
    pin: 'poyraz', lockType: 'word',
  },
  suspects: [
    { id: 'ufuk', name: 'Ufuk Demirtaş', role: 'Eski sevgilisi', note: "Davetsiz Ayder'e gelmiş. O sabah \"sana bir şey olsa umrumda değil\" diye yazmış.", color: '#5B7CC9' },
    { id: 'gulsum', name: 'Gülsüm Doğru', role: 'Pansiyon sahibinin kızı, Serkan\'ın karısı', note: 'Melis\'e "kocamdan uzak durun" diye mesaj atmış. Melis\'i kocasıyla dağa çıkan bir kadın olarak görüyordu.', color: '#9B5D8C' },
    { id: 'esra', name: 'Esra Uzun', role: 'Gülsüm\'ün yengesi, kuaför', note: 'Melis\'in çektiği bir fotoğrafta olabilir. Kendisi o hafta yaylaya hiç çıkmadığını söylüyor.', color: '#C9961B' },
    { id: 'serkan', name: 'Serkan Doğru', role: 'Dağ rehberi, Kaçkar Rehberlik', note: "Melis'le sise giren son kişi. 15:20'de ayrıldıklarını, patikada kalıp onu aradığını söylüyor. Jandarmayı 16:40'ta aradı.", color: '#C0392B' },
  ],
};

export const EVIDENCE = {
  melis_saw:      { title: 'Melis: "rehberimizi bir kadınla gördüm, evli değil miydi"', time: '18 Mar 19:10', note: 'Melis Kavrun\'da bir şey görmüş ve ablasına yazmış.', app: 'Sohbet', key: true },
  hut_photo:      { title: 'Kavrun\'da karşı kulübe: kırmızı mont, sarı bere', time: '18 Mar 16:20', note: 'Kış yaylası bomboş. Kulübenin önünde iki kişi: biri rehber montu giymiş, diğerinde sarı bir bere.', app: 'Galeri', key: true },
  serkan_knew:    { title: 'Serkan: "Bugün Kavrun\'a mı çıktınız?"', time: '18 Mar 21:30', note: 'Melis\'in Kavrun\'da olduğunu biliyordu. Melis "kimseyi görmedim 😉" diye cevap vermiş.', app: 'Sohbet', key: true },
  esra_beret:     { title: 'Esra\'nın gönderisi: sarı bere', time: '6 Mar 13:40', note: 'Aynı sarı bere. Altında Serkan\'ın bir kalbi var.', app: 'Kare', key: true },
  jacket_post:    { title: 'Kaçkar Rehberlik: yeni sezon montları, "KR"', time: '1 Mar 10:00', note: 'Kırmızı montlar, fermuarında KR logosu. Sadece rehberlere verilmiş.', app: 'Kare', key: true },
  voice_fog:      { title: 'Ses kaydı 15:33: "patika sağda kalmadı mı?"', time: '19 Mar 15:33', note: 'Serkan, ayrıldıklarını söylediği saatten 13 dakika sonra hâlâ Melis\'in yanında. Onu kuzeye, patikanın dışına götürüyor.', app: 'Ses Kaydedici', key: true },
  serkan_find:    { title: 'Serkan\'ın konumu: Huser kuzey yamaç, 15:41', time: '19 Mar 15:41', note: 'Patikadan 400 metre uzakta. Paylaşımı 15:44\'te durdurmuş.', app: 'Bul', key: true },
  last_photo:     { title: 'Son fotoğraf 15:38: "KUZEY YAMAÇ · GİRMEYİNİZ"', time: '19 Mar 15:38', note: 'Melis uyarı tabelasını geçerken çekmiş. Kendi başına değil, rehberinin peşinden.', app: 'Galeri' },
  serkan_staged:  { title: 'Serkan, 16:05: "neredesiniz?? sesimi duyuyor musunuz"', time: '19 Mar 16:05', note: 'Konum paylaşımını kapattıktan 20 dakika sonra yazılmış. Jandarmayı ise 16:40\'ta arıyor.', app: 'Sohbet' },
  ufuk_fight:     { title: 'Ufuk: "sana bir şey olsa umrumda değil artık"', time: '19 Mar 12:07', note: 'Kırgın ve öfkeli. Ama öğleden sonra neredeydi?', app: 'Sohbet' },
  ufuk_story:     { title: 'Ufuk\'un hikâyesi: Ayder Kaplıcaları, 15:32', time: '19 Mar 15:32', note: 'Melis yamaçtayken Ufuk yaylanın aşağısında, kaplıcada. Huser\'e iki saat.', app: 'Kare', alibi: 'ufuk' },
  gulsum_msg:     { title: 'Gülsüm: "kocamla dağa çıkan kadınlar hep böyle başlar"', time: '17 Mar 22:15', note: 'Gülsüm yanlış kadından şüpheleniyordu.', app: 'Sohbet' },
  route_plan:     { title: 'Not: "ana patika, sis olursa dön"', time: '19 Mar 12:30', note: 'Melis\'in planı kuzey yamaca gitmek değildi.', app: 'Notlar' },
};

export const HINTS = [
  "Şifre bir kelime. Ceren 'en çok sevdiği şey' diyor. Künyede ne yazıyor?",
  "Serkan 15:20'de ayrıldıklarını söylüyor. Ses Kaydedici'deki kaydın saatine bak.",
  "Serkan rehber olarak konumunu müşterileriyle paylaşıyordu. Bul uygulamasına bak.",
  "Melis bir gün önce Kavrun'a çıkmış. Ablasına ne yazmış, galeride ne çekmiş?",
  "Kavrun fotoğrafındaki sarı bereyi Kare'de de göreceksin. Altındaki yorumları oku.",
  "Adli tıp raporu: avucunda bir fermuar çekeceği. KR ne demek? Kare'deki gönderilere bak.",
  "Serkan Kavrun'u nereden biliyordu? 18 Mart akşamı Melis'e ne yazdı?",
];

export const CHATS = [
  {
    id: 'ceren', name: 'Ceren 🐻', initials: 'C', color: '#E07A5F', last: '08:02', unread: 9,
    status: 'son görülme 08:03',
    days: [
      { day: '18 Mart', msgs: [
        ['me', 'abla bugün kavrun\'a çıktım tek başıma, bomboş kar her yerde 😍', '19:08'],
        ['me', 'bi şey diycem ama 🙈 rehberimizi gördüm orda, eski kulübelerden birinin önünde bir kadınla', '19:10', { ev: 'melis_saw' }],
        ['me', 'evli değil miydi bu adam. karısı pansiyonda yemek yapıyo', '19:10'],
        ['them', 'melis karışma 😂 sen tatildesin', '19:22'],
        ['me', 'karışmıcam tabi. ama yarın onunla dağa çıkıcam garip olcak', '19:23'],
        ['them', 'başka rehber yok mu', '19:24'],
        ['me', 'yok kışın tek o var', '19:25'],
      ]},
      { day: '19 Mart', msgs: [
        ['me', 'çıkıyoruz. huser yolu. sis bastırırsa dönerim söz 🤞', '12:40'],
        ['them', 'poyraz\'a dikkat et kar yemesin 😂', '12:44'],
        ['them', 'melis', '18:30'],
        ['them', 'pansiyondan aradılar. poyraz tek başına gelmiş', '18:31'],
        ['them', 'melis telefonu aç', '18:32'],
        ['them', 'jandarma arıyormuş', '19:40'],
      ]},
      { day: '20 Mart', msgs: [
        ['them', 'uyumadım', '05:10'],
        ['them', 'ilk uçakla geliyorum trabzona', '06:15'],
        ['them', 'melis neredesin lütfen bir şey yaz', '08:02'],
      ]},
    ],
  },
  {
    id: 'serkan', name: 'Serkan · Rehber', initials: 'S', color: '#C0392B', last: '16:30', unread: 2,
    status: 'son görülme 10:12',
    days: [
      { day: '17 Mart', msgs: [
        ['me', 'merhaba, ben melis. pansiyondan numaranızı aldım. cuma huser yolu için rehber arıyorum, köpeğimle', '18:02'],
        ['them', 'Merhaba Melis Hanım. Cuma 13:00 olur. Köpek sorun değil, tasma şart.', '18:20'],
      ]},
      { day: '18 Mart', msgs: [
        ['them', 'Melis Hanım bugün Kavrun\'a mı çıktınız? Kış yaylası tehlikelidir, tek başınıza çıkmayın 🙂', '21:30', { ev: 'serkan_knew' }],
        ['me', 'çıktım :) merak etmeyin, kimseyi görmedim 😉', '21:41'],
        ['them', 'İyi. Yarın 13:00.', '21:43'],
      ]},
      { day: '19 Mart', msgs: [
        ['them', 'Pansiyon önündeyim. Konumumu paylaştım, sis olursa beni buradan bulursunuz 🙂', '12:50'],
        ['them', 'Melis Hanım neredesiniz?? sesimi duyuyor musunuz', '16:05', { ev: 'serkan_staged' }],
        ['them', 'lütfen bir işaret verin', '16:30'],
      ]},
    ],
  },
  {
    id: 'ufuk', name: 'Ufuk', initials: 'U', color: '#5B7CC9', last: '12:07', unread: 0,
    status: 'son görülme 09:10',
    days: [
      { day: '19 Mart', msgs: [
        ['them', 'ayderdeyim', '11:50'],
        ['them', 'konuşmamız lazım melis', '11:50'],
        ['me', 'seni çağırmadım ufuk. dön git lütfen', '11:58'],
        ['them', 'tamam. kaplıcadayım akşama kadar, istersen gel', '12:05'],
        ['them', 'sana bir şey olsa umrumda değil artık zaten', '12:07', { ev: 'ufuk_fight' }],
      ]},
    ],
  },
  {
    id: 'pansiyon', name: 'Uzun Pansiyon 🏔', initials: 'UP', color: '#4E8A3E', last: '18:40', unread: 0, group: true,
    status: 'Temel Uzun, Gülsüm, misafirler, Sen',
    days: [
      { day: '19 Mart', msgs: [
        ['Temel Uzun', 'Sis bastı. Dağdaki misafirlerimiz dönsün lütfen.', '15:02'],
        ['Gülsüm', 'akşam yemeği 19:30 da, hamsi var', '15:40'],
        ['Gülsüm', 'köpek geldi tek başına. ayağı kanıyor. melis hanımın köpeği', '18:10'],
        ['Temel Uzun', 'Jandarma arama başlattı. Serkan da onlarla.', '18:40'],
      ]},
    ],
  },
  {
    id: 'gulsum', name: 'Gülsüm (pansiyon)', initials: 'G', color: '#9B5D8C', last: '22:20', unread: 0,
    status: 'son görülme 07:50',
    days: [
      { day: '17 Mart', msgs: [
        ['them', 'melis hanım kocamla dağa çıkacakmışsınız', '22:12'],
        ['them', 'kocamla dağa çıkan kadınlar hep böyle başlar. uzak durun.', '22:15', { ev: 'gulsum_msg' }],
        ['me', 'yanlış anlıyorsunuz gülsüm hanım, ben sadece müşteriyim. köpeğimle yürüyüş yapacağım', '22:20'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Ceren 🐻', type: 'missed', time: '08:04', day: 'Bugün' },
  { name: 'Ceren 🐻', type: 'missed', time: '06:16', day: 'Bugün' },
  { name: 'Ceren 🐻', type: 'missed', time: '18:33', day: 'Dün' },
  { name: 'Serkan · Rehber', type: 'missed', time: '16:07', day: 'Dün' },
  { name: 'Ufuk', type: 'missed', time: '11:52', day: 'Dün' },
  { name: 'Uzun Pansiyon', type: 'out', time: '17:10', day: '17 Mar', dur: '3 dk' },
];

export const MAILS = [
  {
    id: 'm1', from: 'Patika Sesleri', addr: 'yayin@patikasesleri.com', subject: 'Bölüm 24 · Kaçkarlar taslağı', time: '22:10', date: '18 Mar', unread: false,
    body: [
      'Melis,',
      'Kaçkar bölümü için ses kayıtlarını cuma akşama kadar atarsan pazartesi yayına alırız. Kavrun\'dan ses aldın mı? Rüzgârlı bir giriş iyi olur.',
      'Mehmet · kurgu',
    ],
  },
  {
    id: 'm2', from: 'Uzun Pansiyon', addr: 'rezervasyon@uzunpansiyon.com', subject: 'Rezervasyon onayı', time: '17:20', date: '15 Mar', unread: false,
    body: ['Sayın Melis Aksoy, 17–21 Mart tarihleri arasında 1 kişi + 1 köpek rezervasyonunuz onaylanmıştır. Rehberlik hizmeti için damadımız Serkan Doğru\'yu arayabilirsiniz.', 'Temel Uzun'],
  },
  {
    id: 'm3', from: 'Pegasus', addr: 'bilet@flypgs.com', subject: 'Uçuşunuz: Trabzon → İstanbul', time: '09:00', date: '14 Mar', unread: false,
    body: ['21 Mart 2027 · 18:45 · TZX → SAW. Evcil hayvan: 1 (kargo bölümü).'],
  },
];

export const SMS = [
  { from: 'AFAD', text: 'Ayder ve çevresinde yoğun sis. Yaylalara çıkmayınız.', time: '19 Mar 14:48' },
  { from: 'Veteriner Can', text: "Poyraz'ın aşı hatırlatması: 25 Mart.", time: '20 Mar 09:00' },
  { from: 'Banka', text: 'Kartınızdan 1.800,00 TL harcama yapıldı. KACKAR REHBERLIK', time: '19 Mar 12:52' },
];

export const NOTES = [
  { id: 'n1', title: 'huser rotası', date: '19 Mar 12:30', ev: 'route_plan',
    body: 'ayder → gito → huser\nANA PATİKA. rehber: serkan\n13:00 – 18:00\nsis olursa dön (söz verdim ceren\'e)\nkuzey yamaç YOK, tabela var\npoyraz tasmalı' },
  { id: 'n2', title: 'podcast · kaçkar', date: '18 Mar 20:15', body: 'giriş: kavrun rüzgârı\nbölüm: sis ve köpek\nsoru: insanlar dağda neden daha dürüst?' },
  { id: 'n3', title: 'poyraz', date: '2 Oca', body: 'mama: 300 gr sabah akşam\naşı 25 mart\nkünye yenilendi ✓' },
];

export const PHOTOS = [
  { id: 'p_sign', art: 'sign|KUZEY YAMAÇ · GİRMEYİNİZ|snow', date: '19 Mar 2027', time: '15:38', file: 'IMG_20270319_153811.jpg', cam: 'Arka kamera', size: '1,9 MB', loc: 'Huser yolu, kuzey yamaç', ev: 'last_photo' },
  { id: 'p_gito', art: 'forest|GİTO ↑ · HUSER ↑|snow', date: '19 Mar 2027', time: '14:10', file: 'IMG_20270319_141002.jpg', cam: 'Arka kamera', size: '2,6 MB', loc: 'Gito yaylası yolu' },
  { id: 'p_hut', art: 'blur|kavrun · karşı kulübe|snow|#C0392B', date: '18 Mar 2027', time: '16:20', file: 'IMG_20270318_162004.jpg', cam: 'Arka kamera · 5x yakınlaştırma', size: '2,2 MB', loc: 'Kavrun yaylası', ev: 'hut_photo' },
  { id: 'p_hut2', art: 'portrait|kırmızı mont · sarı bere|snow|#E0B020', date: '18 Mar 2027', time: '16:21', file: 'IMG_20270318_162109.jpg', cam: 'Arka kamera · 10x yakınlaştırma', size: '1,7 MB', loc: 'Kavrun yaylası', ev: 'hut_photo' },
  { id: 'p_kavrun', art: 'mountain|KAVRUN|snow', date: '18 Mar 2027', time: '16:02', file: 'IMG_20270318_160200.jpg', cam: 'Arka kamera', size: '3,4 MB', loc: 'Kavrun yaylası' },
  { id: 'p_poyraz', art: 'portrait|poyraz ile|day|#8A6A3A', date: '17 Mar 2027', time: '17:45', file: 'IMG_20270317_174500.jpg', cam: 'Ön kamera', size: '2,8 MB', loc: 'Ayder' },
  { id: 'p_ayder', art: 'mountain|AYDER|dusk', date: '17 Mar 2027', time: '18:30', file: 'IMG_20270317_183002.jpg', cam: 'Arka kamera', size: '3,1 MB', loc: 'Ayder' },
];

export const CONTACTS = [['Ceren 🐻', '#E07A5F'], ['Serkan · Rehber', '#C0392B'], ['Ufuk', '#5B7CC9'], ['Gülsüm (pansiyon)', '#9B5D8C'], ['Uzun Pansiyon', '#4E8A3E'], ['Veteriner Can', '#3F8F7A']];

export const KARE = {
  me: { user: 'melis.patika', name: 'Melis Aksoy', bio: 'patika sesleri 🎙 · poyraz\'ın sahibi\nyavaş yürü, çok dinle', posts: 233, followers: '9.870', following: 512 },
  stories: [
    { user: 'ufuk.dmrts', color: '#5B7CC9', art: 'pool|AYDER KAPLICASI|dusk', time: '19 sa', caption: 'tek başına kaplıca. idare eder', meta: 'Ayder Kaplıcaları · 15:32', ev: 'ufuk_story' },
    { user: 'uzunpansiyon', color: '#4E8A3E', art: 'building|UZUN PANSİYON|snow', time: '16 sa', caption: 'sisli bir akşam, sıcak bir çorba', meta: 'Ayder · 18:20' },
    { user: 'melis.patika', color: '#2E6F73', art: 'mountain|KAVRUN|snow', time: '1 g', caption: 'kavrun kışın kimseye ait değil', meta: 'Kavrun yaylası · 16:05' },
  ],
  feed: [
    { user: 'kackarrehberlik', color: '#C0392B', art: 'group|KAÇKAR REHBERLİK · KR|snow|#C0392B', loc: 'Ayder', likes: '341', caption: 'yeni sezon montlarımız geldi 🔴 fermuarında KR, sırtında dört rehberimiz. dağda bizi uzaktan tanıyın.', time: '1 Mart', ev: 'jacket_post', comments: [['serkan.kackar', 'kırmızı yakışıyo bize 💪'], ['melis.patika', 'sisli günlerde iyi fikir']] },
    { user: 'esra.uzun', color: '#C9961B', art: 'portrait|sarı bere|day|#E0B020', loc: 'Pazar, Rize', likes: '96', caption: 'yeni beremi çok sevdim 💛 kim ördü dersiniz', time: '6 Mart', ev: 'esra_beret', comments: [['serkan.kackar', '💛'], ['gulsum.dogru', 'yakışmış yenge']] },
    { user: 'melis.patika', color: '#2E6F73', art: 'portrait|poyraz ile|day|#8A6A3A', loc: 'Ayder', likes: '1.204', caption: 'poyraz ilk kez kar gördü. ben de onu ilk kez bu kadar mutlu gördüm.', time: '3 gün önce', comments: [['ceren.aksoy', '🐻❤️'], ['ufuk.dmrts', '❤️']] },
  ],
  myGrid: ['mountain|KAVRUN|snow', 'portrait|poyraz|day|#8A6A3A', 'forest||snow', 'mountain|AYDER|dusk', 'sea||dusk', 'cafe', 'forest|PATİKA|day', 'street||night', 'mountain||day'],
};

export const VOICE = {
  name: 'Patika Sesleri · Huser', date: '19 Mar 2027, 15:33', dur: 104, ev: 'voice_fog',
  lines: [
    [1, '[rüzgâr, köpek soluğu, ayak altında kar]', 'sfx'],
    [5, 'Melis: Patika Sesleri, Huser yolu. Sis... beş metre ötesi görünmüyor.', 'v1'],
    [13, 'Melis: Serkan Bey, patika sağda kalmadı mı? Az önce bir tabela vardı.', 'v1'],
    [21, 'Serkan: Kestirme. Bu dağı ezbere bilirim. Siz arkamdan gelin.', 'v2'],
    [29, '[köpek huzursuz, kısa kısa havlıyor]', 'sfx'],
    [34, 'Melis: Poyraz, gel buraya. Gel oğlum.', 'v1'],
    [41, 'Serkan: Dün Kavrun\'da fotoğraf çekmişsiniz.', 'v2'],
    [48, 'Melis: Manzara çektim.', 'v1'],
    [53, 'Serkan: Bir bakayım. Telefonu verir misiniz?', 'v2'],
    [60, 'Melis: Kayıttayım şu an. Sonra.', 'v1'],
    [66, '[uzun sessizlik, rüzgâr]', 'sfx'],
    [74, 'Serkan: Kapatın onu. Pil gider, soğukta.', 'v2'],
    [81, 'Melis: Tamam... Poyraz, yanımda kal.', 'v1'],
    [88, '[kayıt durduruluyor]', 'sfx'],
  ],
};
export const VOICE_OTHERS = [['Patika Sesleri · Kavrun rüzgârı', '18 Mar 2027 · 16:12', 142], ['Patika Sesleri · Fırtına Deresi', '17 Mar 2027 · 15:40', 96]];

export const FIND = [
  { name: 'Serkan · Rehber', color: '#C0392B', place: 'Huser yolu, kuzey yamaç (patikadan 400 m)', time: 'Son konum dün 15:41', status: 'Paylaşımı dün 15:44\'te durdurdu', x: 0.38, y: 0.26, ev: 'serkan_find' },
  { name: 'Ceren 🐻', color: '#E07A5F', place: 'Trabzon Havalimanı', time: 'Şimdi', status: 'Paylaşıyor', x: 0.86, y: 0.82 },
];

export const PAIRS = [
  [['hut_photo', 'esra_beret'], 'Kulübedeki sarı bere Esra Uzun\'un. Gönderisinin altında Serkan\'ın kalbi var.'],
  [['serkan_find', 'last_photo'], "15:38'de Melis kuzey yamaçtaki uyarı tabelasının önünde. 15:41'de Serkan da orada. Paylaşımı 15:44'te kapatmış."],
  [['serkan_knew', 'melis_saw'], "Melis ablasına 'rehberi bir kadınla gördüm' yazdı. Aynı akşam Serkan 'Kavrun'a mı çıktınız?' diye sordu."],
  [['voice_fog', 'serkan_staged'], '15:33\'te Melis\'in yanında, telefonunu istiyor. 16:05\'te "neredesiniz??" yazıyor.'],
];

export const TIMELINE = [
  ['19 Mar 15:00', 'Sis Ayder\'e iniyor', false],
  ['19 Mar 15:20', 'Serkan\'ın ifadesi: "siste ayrıldık"', false],
  ['19 Mar 18:10', 'Poyraz pansiyona tek başına dönüyor', true],
  ['20 Mar 07:30', 'Arama ekibi Melis\'i kuzey yamacın dibinde buluyor', false],
];

export const TIPS = {
  p_hut: 'Çok uzaktan çekilmiş. Bir sonraki fotoğrafa geç, daha yakın.',
  p_sign: 'Melis\'in son fotoğrafı. Saatine bak, sonra rotasına.',
  voice: 'Kayıt 15:33\'te başlıyor. Serkan "15:20\'de ayrıldık" diyor.',
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 30, title: 'Karadeniz Haber', text: "Ayder'de siste kaybolan yürüyüşçü Melis Aksoy, Huser yolunda ölü bulundu. Köpeği gece yaylaya tek başına dönmüştü." },
  { id: 'ceren1', kind: 'msg', chat: 'ceren', read: 'ceren', after: 40, texts: ['melis', 'jandarma aradı', 'yalan söylüyorlar di mi', 'poyraz nerde. poyraz\'ı kimseye vermeyin'] },
  { id: 'serkan1', kind: 'msg', chat: 'serkan', after: 120, texts: ["Melis Hanım'ın ailesine:", 'Elimden geleni yaptım. Sis çok ağırdı. Başınız sağ olsun.'] },
  { id: 'r_zip', kind: 'radio', ev: 'jacket_post', text: 'Fermuar çekeceğini Kaçkar Rehberlik\'e götürdüm. Bu sezonun montlarından, sadece rehberlere verilmiş: dört kişi. Üçü dün Rize\'deydi.' },
  { id: 'serkan2', kind: 'msg', chat: 'serkan', ev: 'serkan_find', texts: ['konum uygulaması dağda yanlış gösterir', 'herkes bilir bunu', 'telefonu kim okuyorsa yanlış anlamasın'] },
  { id: 'r_hut', kind: 'radio', ev: 'hut_photo', text: 'Kavrun\'daki kulübe Temel Uzun\'un, anahtarı damadı Serkan\'da. Sarı bereli kadını da bulduk: Esra Uzun. Gülsüm\'ün yengesi. Ağlayarak anlattı.' },
];

export const ACCUSE = {
  who: [
    { id: 'ufuk', label: 'Ufuk Demirtaş' },
    { id: 'gulsum', label: 'Gülsüm Doğru' },
    { id: 'esra', label: 'Esra Uzun' },
    { id: 'serkan', label: 'Serkan Doğru' },
    { id: 'accident', label: 'Kimse, siste kayboldu ve düştü' },
  ],
  why: [
    { id: 'witness', label: 'Gördüğü yasak ilişkinin ortaya çıkması' },
    { id: 'jealousy', label: 'Kocasını kıskanmak' },
    { id: 'breakup', label: 'Ayrılığı kabullenememek' },
    { id: 'money', label: 'Rehberlik ücreti yüzünden tartışma' },
  ],
  answer: { who: 'serkan', why: 'witness' },
  claims: [
    { text: 'Kavrun\'a kışın kimse çıkmaz, ben de çıkmadım. Melis Hanım\'ın orada bir şey gördüğünden de haberim yoktu.', ok: ['serkan_knew', 'hut_photo'], reply: 'Kulübe kayınpederimin. Bir şey kontrol etmeye çıktım, o kadar. Yanımdaki... bir akraba. Kimseyi karıştırmayın.' },
    { text: 'Saat 15:20\'de siste ayrıldık. Ben patikada kaldım, saatlerce bağırdım. Sesime cevap vermedi.', ok: ['voice_fog', 'serkan_find'], reply: 'Kestirmeden gidiyorduk, sonra ayrıldık. Saati karıştırmışım. Konumu da... soğukta pil gider diye kapattım.' },
    { text: 'Kayalığa ben gitmedim, yanına yaklaşmadım bile. Köpeğin peşinden gitmiş, kaymış.', ok: ['jacket_post', 'last_photo'], reply: 'Fermuar mı? Bizim montlardan dört tane var... Yırtılmış olabilir, dalda, taşta.' },
    { text: 'Neden öldüreyim? İki gün önce tanıdığım bir turisti? Benim evliliğim, işim, her şeyim yolunda.', ok: ['melis_saw', 'esra_beret', 'gulsum_msg'], reply: 'Gülsüm duysaydı... Temel Bey beni dağdan da evden de atardı. Esra\'nın kocası... Ben sadece telefonu istedim. Fotoğrafı silecektim. Çekti, ben çektim, sis vardı, taş kaydı. Tutmadım. Tutabilirdim. Tutmadım.' },
  ],
};

export const ENDING = {
  title: "Serkan Doğru öğleden sonra 16:20'de tutuklandı.",
  paras: [
    'Kavrun\'daki kulübe iki yıldır Serkan ile Esra\'nın buluşma yeriydi. Kışın yaylaya kimse çıkmazdı. Melis çıktı. Uzaktan, manzara diye çekti; akşam rehberine "kimseyi görmedim 😉" yazdı, şaka olsun diye.',
    'Ertesi gün Serkan onu sise, patikanın dışına götürdü. Telefonu istedi. Melis vermedi. Montunun fermuarını tutarak düştü; çekecek avucunda kaldı. Serkan konum paylaşımını kapattı, yirmi dakika bekledi, sonra "neredesiniz??" yazdı.',
    'Poyraz o akşam yaylaya tek başına indi. Sabah arama ekibini yamacın dibine o götürdü. Ceren onu İstanbul\'a götürdü. Künyeyi değiştirmedi; sadece arkasına bir satır ekletti: "Patika Sesleri".',
    'Komiser Aylin dağdan inerken sis kalkıyordu. "Burada insanlar dağda daha dürüst olur derler," dedi. "Hepsi değil."',
  ],
  art: 'forest|HUSER|snow', credit: 'Huser yolu · 19 Mart 2027',
  motive: "Serkan'ı doğru buldun ama sebebi yanlış kurdun. Avukatı \"ücret tartışması\" diye bir şey olmadığını gösterdi; Kavrun hiç konuşulmadı.",
  weak: "Serkan'ın ifadesindeki yalanları çürütemedin. \"Sis vardı, ayrıldık,\" dedi. Dağda sisin şahidi olmaz.",
  wrong: {
    ufuk: "Ufuk Demirtaş öğleden sonrayı Ayder Kaplıcaları'nda geçirmişti, kayıtlar ve kendi hikâyesi bunu gösteriyordu. Kırgındı, ama Melis'i en son kaplıcada beklerken düşündü.",
    gulsum: "Gülsüm Doğru yanlış kadından şüphelenmişti. O gün pansiyonun mutfağındaydı ve köpeği kapıda ilk o gördü. Gerçeği öğrendiğinde kocasının montunu kendi eliyle jandarmaya verdi.",
    esra: "Esra Uzun o gün Pazar'da, kuaförde çalışıyordu. Kulübedeki kadın oydu, ama yamaçta değildi. Her şeyi ağlayarak anlattı.",
    accident: "Dosya dağ kazası diye kapandı. Serkan ertesi hafta yeni bir grubu Huser'e çıkardı. Poyraz onu her gördüğünde hırladı.",
  },
};
