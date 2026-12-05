// "Boğaz Partisi": vaka verisi. Oyundaki bütün metinler burada.

export const META = { title: 'Boğaz Partisi', place: 'Bebek, İstanbul', season: 1 };

export const CASE = {
  id: 5,
  fileNo: '2026/0913',
  owner: 'Can Erdem',
  tagline: 'Şirketin onuncu yıl partisinde, havai fişekler patlarken patron denize düştü. Herkes yukarı bakıyordu.',
  briefing: [
    '13 Eylül, 00:40. Bebek açıkları. Demirli bir yatın kıç tarafında, suda bir adam.',
    'Can Erdem, 38, Kuzgun Teknoloji\'nin kurucu ortağı. Şirketin onuncu yılını kendi teknesinde, otuz üç misafirle kutluyordu.',
    'Saat 23:30\'da havai fişekler başladı. Herkes gökyüzüne bakıyordu. Can\'ın düştüğünü kimse görmedi.',
  ],
  radio: 'Otuz üç tanık var ve hiçbiri bir şey görmemiş. Herkes fotoğraf çekiyormuş. O zaman fotoğraflara bakalım.',
  phone: 'Kıç güvertede bir minderin altında bulundu. Şarjı %63. Kelime şifreyle kilitli.',
  pinHints: ['Eşi, Can\'ın bütün şifrelerinin teknesinin adı olduğunu söylüyor. Can simidindeki yarım yazıyı tamamla: geceleri denizde ay ışığının parıltısı.', 'YAKA… + denizdeki ışıltı: YAKAMOZ.'],
  date: 'Pazar, 13 Eylül', dateShort: 'Paz 13 Eylül', clock: '01:40', battery: 63,
  rain: false, wifi: 'Yakamoz_Guest', device: 'Nova 8 Pro',
  weather: { temp: '22°', place: 'Bebek, açık', city: 'Bebek', now: 'Açık · Rüzgâr hafif', desc: 'Ilık ve açık bir gece', note: 'Dün gece deniz sakindi, akıntı kuzeyden güneye 2 knot.' },
  map: { street: 'Cevdetpaşa Cd.', water: 'Boğaz' },
  lock: [
    ['Kare', 'levent.sayar bir gönderi paylaştı: "havai fişekler başlarken ekiple 🎆"', '23:52'],
    ['Kuzgun 10. Yıl 🎉 (52)', 'İlknur: Can Bey\'i gören var mı?', '23:50'],
    ['NovaWatch', 'Sert düşme algılandı. Yanıt yok.', '23:37', 'mail'],
    ['Selma', 'eve geldim. çocuklar uyudu', '23:20'],
  ],
  question: 'Can Erdem\'in ölümünden kim sorumlu?',
  room: 'Sorgu odası · Bebek Polis Merkezi · 09:00',
  victim: {
    name: 'Can Erdem',
    age: 38,
    job: 'Kuzgun Teknoloji kurucu ortağı ve CEO\'su',
    facts: [
      ['Adres', 'Cevdetpaşa Cd., Bebek'],
      ['Bulunduğu', '13 Eylül 00:40, kendi teknesinin kıç tarafında, suda'],
      ['Kıçtaki can simidi', 'Turuncu; harflerin yarısı güneşten silinmiş: "YAKA… · İSTANBUL"'],
      ['Eşinin ifadesi', '"Bütün şifreleri teknesinin adıydı. Adını kızımız koydu: geceleri denizde ay ışığının parladığı o şey."'],
    ],
    coroner: 'Boğulma. Kanda 0,9 promil alkol. Sağ kulağın arkasında tek bir darbe izi; küpeşte ya da sert bir cisimle uyumlu. Ölüm saati 23:20 ile 00:20 arası.',
    lockType: 'word',
    pin: 'yakamoz',
  },
  suspects: [
    { id: 'levent', name: 'Levent Sayar', role: 'Kurucu ortak', note: 'On yıllık ortak, partinin ev sahibi. Havai fişekler boyunca üst güvertede misafirlerle olduğunu söylüyor; fotoğrafı da var.', color: '#2F4A7A' },
    { id: 'selma', name: 'Selma Erdem', role: 'Eşi (ayrı yaşıyorlar)', note: 'Boşanmanın eşiğindeler. Partide Can\'la herkesin önünde bağırıştı, sonra erkenden ayrıldı.', color: '#B0705A' },
    { id: 'oguz', name: 'Oğuz Kalender', role: 'Şirketten kovulan yazılımcı', note: 'Üç hafta önce kovuldu. Partiye davetsiz geldi; "herkesin önünde anlatacağım" diye mesaj atmıştı.', color: '#6A8D3A' },
  ],
};

// Delil kataloğu
export const EVIDENCE = {
  program:       { title: 'Gece programı: 22:45 köprü altı, 23:30 fişek', time: '12 Eyl 19:48', note: 'Tekne 22:45\'te Ortaköy\'de köprünün altından geçiyor, 23:15\'ten sonra Bebek önünde demirli. Fişekler Bebek\'te.', app: 'Galeri', key: true },
  levent_upload: { title: 'Bulut: Levent\'in "fişek" fotoğrafı 22:52\'de çekilmiş', time: '12 Eyl 23:51', note: 'Levent fotoğrafı 23:51\'de yüklemiş ama dosyanın çekim saati 22:52, yeri Ortaköy açıkları.', app: 'Bulut Foto', key: true },
  levent_post:   { title: 'Levent\'in gönderisi: "havai fişekler başlarken"', time: '12 Eyl 23:52', note: 'Karede arkada köprü var. Fişekler köprüden iki kilometre kuzeyde, Bebek önünde atıldı.', app: 'Kare' },
  watch_alert:   { title: 'Saat: sert düşme algılandı, 23:36', time: '12 Eyl 23:36', note: 'Can\'ın saati düşmeyi 23:36\'da algılamış. Yanıt yok, nabız 23:38\'den sonra okunamıyor.', app: 'E-posta', key: true },
  stern_photo:   { title: 'Can\'ın son karesi: kıç güvertede biri', time: '12 Eyl 23:31', note: 'Can 23:31\'de hayatta ve kıç güvertede. Karede lacivert ceketli bir siluet var.', app: 'Galeri', key: true },
  levent_jacket: { title: 'Akşam başında Levent: lacivert keten ceket', time: '12 Eyl 20:12', note: 'Levent o akşam lacivert bir ceket giyiyormuş.', app: 'Galeri' },
  levent_msg:    { title: 'Levent: "kıç güverteye in, iki dk"', time: '12 Eyl 23:24', note: 'Fişeklerden altı dakika önce. "Herkes yukarıdayken."', app: 'Sohbet', key: true },
  policy_change: { title: 'Sigorta: kilit kişi teminatı 25 milyona çıkarılmış', time: '12 Eyl 17:10', note: 'Lehtar şirket. Değişiklik Can\'ın e-imzasıyla, "L.S." hesabından yapılmış. Can "ben imzalamadım" diye itiraz etmiş.', app: 'E-posta', key: true },
  debt_note:     { title: 'Can\'ın notu: "levent evini ipotek vermiş, 18 milyon"', time: '10 Eyl 23:30', note: 'Şirket batarsa Levent evini kaybediyor. Can bunu yeni öğrenmiş.', app: 'Notlar', key: true },
  selma_fight:   { title: 'Selma: "boşanırsak sigorta da ev de bana kalır"', time: '12 Eyl 22:11', note: 'Selma da Can\'ın ölümünden kazançlı çıkacak gibi.', app: 'Sohbet' },
  selma_find:    { title: 'Selma\'nın konumu: 23:38\'de Etiler', time: '12 Eyl 23:38', note: 'Selma 22:20\'de botla Kuruçeşme\'ye inmiş. Düşme anında evinde.', app: 'Bul', alibi: 'selma' },
  oguz_threat:   { title: 'Oğuz: "herkesin önünde anlatacağım"', time: '11 Eyl 01:14', note: 'Kovulan yazılımcı öfkeli ve partiye davetsiz gelmiş.', app: 'Sohbet' },
  dj_story:      { title: 'DJ\'in hikâyesi: Oğuz mikrofonda, 23:35', time: '12 Eyl 23:35', note: 'Oğuz düşme anında üst güvertede, DJ kabininde şarkı söylüyor.', app: 'Kare', alibi: 'oguz' },
};

export const HINTS = [
  'Şifre bir kelime: teknenin adı. Can simidindeki yarım yazıyı ve eşinin ifadesini birleştir.',
  'Galeride akşam programının fotoğrafı var. Tekne saat kaçta neredeydi?',
  'E-postalarda Can\'ın saatinden gelen bir uyarı var. Can tam olarak kaçta düştü?',
  'Selma ve Oğuz düşme anında neredeydi? Bul uygulamasına ve Kare hikâyelerine bak.',
  'Bulut Foto girişte bir kod istiyor. Kod SMS ile gelmişti.',
  'Levent\'in "fişek" fotoğrafında yükleme saatine değil, çekim saatine bak.',
  'Can\'ın notlarında ve sigortadan gelen e-postada para var. Can ölünce kim kurtuluyordu?',
];

export const CHATS = [
  {
    id: 'levent', name: 'Levent', initials: 'L', color: '#2F4A7A', last: '00:15', unread: 3,
    status: 'son görülme 01:22',
    days: [
      { day: '10 Eylül', msgs: [
        ['me', 'bankadaki kefalet işi ne levent', '23:40'],
        ['them', 'abi kişisel mesele, şirketi etkilemez', '23:52'],
        ['them', 'partiden sonra anlatırım. cumartesi bizim gecemiz 🙏', '23:52'],
      ]},
      { day: '12 Eylül', msgs: [
        ['them', 'tekne harika görünüyo abi. 10 yıl 🥂', '19:10'],
        ['them', 'kıç güverteye in, iki dk konuşalım. herkes yukarıdayken', '23:24', { ev: 'levent_msg' }],
        ['me', 'geliyorum', '23:25'],
        ['them', 'abi neredesin herkes seni arıyor', '23:58'],
        ['them', 'can', '00:15'],
      ]},
    ],
  },
  {
    id: 'grup', name: 'Kuzgun 10. Yıl 🎉', initials: '10', color: '#9B5DE5', last: '00:41', unread: 52, group: true,
    status: 'İlknur (İK), Levent, Oğuz, +30',
    days: [
      { day: '12 Eylül', msgs: [
        ['İlknur (İK)', 'Tekne 20:00\'de Kuruçeşme\'den kalkıyor, geç kalmayın ⚓', '17:00'],
        ['Levent', 'program kartları masalarda 🙌 fişekler 23:30\'da, bebek önünde', '19:50'],
        ['Oğuz', 'davetiyem gelmedi ama ben geldim 😎', '20:20'],
        ['İlknur (İK)', 'köprünün altından geçiyoruz, herkes pruvaya 📸', '22:44'],
        ['Oğuz', 'CAN BEY NERDE 🎤', '23:44'],
        ['İlknur (İK)', 'Can Bey\'i gören var mı?', '23:50'],
        ['Levent', 'fişekler boyunca yukarıdaydım görmedim. kıçta mı acaba', '23:53'],
        ['Kaptan Sabri', 'Herkes salona. Lütfen kimse güverteye çıkmasın.', '00:41'],
      ]},
    ],
  },
  {
    id: 'selma', name: 'Selma', initials: 'S', color: '#B0705A', last: '00:52', unread: 1,
    status: 'son görülme 00:53',
    days: [
      { day: '12 Eylül', msgs: [
        ['them', 'herkesin önünde beni rezil ettin', '22:10'],
        ['them', 'avukatım pazartesi arayacak. boşanırsak hayat sigortası da ev de bana kalır, unutma', '22:11', { ev: 'selma_fight' }],
        ['me', 'selma çocukların yanına git. lütfen', '22:14'],
        ['them', 'bottayım kuruçeşmeye iniyorum. çocuklar ateşli', '22:24'],
        ['them', 'sen de içme bu kadar', '22:25'],
        ['them', 'eve geldim. çocuklar uyudu', '23:20'],
        ['them', 'can açsana. levent aradı. ne oluyor', '00:52'],
      ]},
    ],
  },
  {
    id: 'oguz', name: 'Oğuz Kalender', initials: 'O', color: '#6A8D3A', last: '23:41', unread: 1,
    status: 'son görülme 00:30',
    days: [
      { day: '21 Ağustos', msgs: [
        ['them', '10 yıl. 10 yıl verdim ve bir mail ile mi', '18:02'],
        ['me', 'oğuz kararı ben vermedim. üzgünüm', '18:40'],
      ]},
      { day: '11 Eylül', msgs: [
        ['them', 'cumartesi partiye geliyorum. herkesin önünde anlatacağım ne yaptığınızı', '01:14', { ev: 'oguz_threat' }],
      ]},
      { day: '12 Eylül', msgs: [
        ['them', 'can bey nerdesiniz şarkı söyledim size 🎤😂', '23:41'],
      ]},
    ],
  },
  {
    id: 'anne', name: 'Annem', initials: 'A', color: '#C25B5B', last: '18:05', unread: 0,
    status: 'son görülme 22:00',
    days: [
      { day: '12 Eylül', msgs: [
        ['them', 'oğlum 10 yıl. baban görse gurur duyardı', '18:00'],
        ['me', 'sağol anne ❤️ yarın kahvaltıya gelirim', '18:05'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Selma', type: 'missed', time: '00:50', day: 'Bugün' },
  { name: 'Levent', type: 'missed', time: '00:12', day: 'Bugün' },
  { name: 'Levent', type: 'missed', time: '23:59', day: 'Dün' },
  { name: 'Kalkan Sigorta', type: 'in', time: '17:02', day: 'Dün', dur: '6 dk' },
  { name: 'Annem', type: 'out', time: '18:06', day: 'Dün', dur: '3 dk' },
  { name: 'Banka · Kurumsal', type: 'in', time: '16:40', day: '10 Eyl', dur: '14 dk' },
];

export const MAILS = [
  {
    id: 'm1', from: 'NovaWatch', addr: 'alert@novawatch.app', subject: 'Sert düşme algılandı', time: '23:37', date: '12 Eyl', unread: true, ev: 'watch_alert',
    body: [
      'Saatiniz 12 Eylül 23:36\'da sert bir düşme algıladı. 60 saniye içinde yanıt alınamadı.',
      'Konum: Bebek açıkları (41.078° K, 29.047° D).',
      'Acil durum kişiniz Selma Erdem\'e SMS gönderildi.',
      'Nabız verisi 23:38\'den sonra alınamıyor (saat çıkarıldı ya da cilt teması yok).',
    ],
  },
  {
    id: 'm2', from: 'Kalkan Sigorta', addr: 'kurumsal@kalkansigorta.com', subject: 'Re: Kilit kişi poliçesi · değişiklik itirazı', time: '17:10', date: '12 Eyl', unread: false, ev: 'policy_change',
    body: [
      'Can Bey merhaba,',
      'Kuzgun Teknoloji A.Ş. adına düzenlenen kilit kişi poliçesinde 2 Eylül tarihli değişiklik: teminat 5.000.000 TL\'den 25.000.000 TL\'ye yükseltilmiş. Lehtar: Kuzgun Teknoloji A.Ş.',
      'Değişiklik formu sizin e-imzanızla, şirket yetkilisi "L.S." kullanıcı hesabından sistemimize yüklenmiştir.',
      'İtirazınızı aldık. İmza kayıtlarını pazartesi inceleyeceğiz; o güne kadar poliçe geçerlidir.',
    ],
    quote: '11 Eyl 14:30 tarihinde Can Erdem yazdı:\nBu değişikliği ben imzalamadım. Kim yaptı, hangi cihazdan? Pazartesi görüşmek istiyorum. Şimdilik kimseye bilgi vermeyin.',
  },
  {
    id: 'm3', from: 'İlknur Taş · Kuzgun İK', addr: 'ilknur@kuzgun.tech', subject: '10. yıl gecesi · son bilgiler', time: '11:00', date: '12 Eyl', unread: false,
    body: ['Sevgili ekip, tekne 20:00\'de Kuruçeşme\'den kalkıyor. Köprü altı geçişi 22:45 civarı, fişek gösterisi 23:30\'da Bebek önünde.', 'Dönüş 01:00, Kuruçeşme. Lütfen kimliklerinizi yanınıza alın.'],
  },
];

export const SMS = [
  { from: 'BulutFoto', text: 'Dogrulama kodunuz: 730514. Kodu kimseyle paylasmayin.', time: '12 Eyl 19:30' },
  { from: 'Marina', text: 'Kurucesme Marina: Yakamoz yatiniz icin yakit ikmali tamamlandi. 412 lt.', time: '12 Eyl' },
  { from: 'NovaWatch', text: 'ACIL: Can Erdem\'in saati sert bir dusme algiladi. Konum: Bebek acıkları. 23:37', time: '12 Eyl 23:37' },
];

export const NOTES = [
  { id: 'n1', title: 'levent?', date: '10 Eyl 23:30', ev: 'debt_note',
    body: 'banka müdürü ağzından kaçırdı:\nlevent şirket kredisine evini ipotek vermiş. 18 milyon.\nbatarsak evi gidiyor.\nbana neden söylemedi?\n\nsigortacı da bir şey dedi, poliçe? pzt ara' },
  { id: 'n2', title: '10. yıl konuşması', date: '12 Eyl',
    body: 'on yıl önce levent\'le moda\'da bir kafede, tek masada başladık.\nben kod yazıyordum, o satıyordu.\nbugün 140 kişiyiz.\n(oğuz\'dan bahset mi? hayır)' },
  { id: 'n3', title: 'selma', date: '5 Eyl',
    body: 'avukat: anlaşmalı olsun. çocuklar için.\nev selma\'da kalsın.\nhafta sonları ben, tatiller yarı yarıya.' },
];

export const PHOTOS = [
  { id: 'p_stern', art: 'blur|kıç güverte|night|#2F4A7A', date: '12 Eyl 2026', time: '23:31', file: 'IMG_20260912_233107.jpg', cam: 'Arka kamera · Gece modu', size: '1,6 MB', loc: 'Bebek açıkları', ev: 'stern_photo' },
  { id: 'p_bridge', art: 'sea|Boğaziçi Köprüsü|night', date: '12 Eyl 2026', time: '22:47', file: 'IMG_20260912_224702.jpg', cam: 'Arka kamera', size: '3,1 MB', loc: 'Ortaköy açıkları' },
  { id: 'p_party', art: 'party|10 YIL|night|#C9455B', date: '12 Eyl 2026', time: '21:30', file: 'IMG_20260912_213015.jpg', cam: 'Arka kamera', size: '2,9 MB', loc: 'Arnavutköy açıkları' },
  { id: 'p_levent', art: 'portrait|Levent · kaptan köşkü|dusk|#2F4A7A', date: '12 Eyl 2026', time: '20:12', file: 'IMG_20260912_201244.jpg', cam: 'Arka kamera', size: '2,7 MB', loc: 'Kuruçeşme açıkları', ev: 'levent_jacket' },
  { id: 'p_program', art: 'doc|PROGRAM · 22:45 köprü altı · 23:15 Bebek · 23:30 fişek', date: '12 Eyl 2026', time: '19:48', file: 'IMG_20260912_194810.jpg', cam: 'Arka kamera', size: '1,9 MB', loc: 'Kuruçeşme Marina', ev: 'program' },
  { id: 'p_boat', art: 'boat|YAKAMOZ|dusk', date: '12 Eyl 2026', time: '19:40', file: 'IMG_20260912_194022.jpg', cam: 'Arka kamera', size: '3,4 MB', loc: 'Kuruçeşme Marina' },
];

export const CONTACTS = [['Annem', '#C25B5B'], ['Selma', '#B0705A'], ['Levent', '#2F4A7A'], ['İlknur (İK)', '#9B5DE5'], ['Kaptan Sabri', '#3B6E8F'], ['Oğuz Kalender', '#6A8D3A'], ['Kalkan Sigorta', '#7A7A7A']];

export const KARE = {
  me: { user: 'can.erdem', name: 'Can Erdem', bio: 'kuzgun teknoloji · kurucu\n⚓ hafta sonları denizde', posts: 211, followers: '8.402', following: 301 },
  stories: [
    { user: 'dj.arman', color: '#9B5DE5', art: 'party|10 YIL 🎆|night|#9B5DE5', time: '2 sa', caption: '@oguz.kalender mikrofonu kaptı, bırakmıyo 😂', meta: 'Bebek açıkları · üst güverte · 23:35', ev: 'dj_story' },
    { user: 'selma.erdem', color: '#B0705A', art: 'room||night', time: '3 sa', caption: 'evdeyim. iyi geceler', meta: 'Etiler · 23:05' },
    { user: 'kuzgun.tech', color: '#2F4A7A', art: 'boat|YAKAMOZ|dusk', time: '6 sa', caption: '10 yıl ⚓', meta: 'Kuruçeşme · 20:05' },
  ],
  feed: [
    { user: 'levent.sayar', color: '#2F4A7A', art: 'sea|ekip · arkada köprü|night', loc: 'Bebek', likes: '214', caption: 'havai fişekler başlarken ekiple 🎆 @can.erdem nerdesin 😄', time: '1 saat önce', ev: 'levent_post', comments: [['ilknur.tas', 'ne güzel kare 😍'], ['oguz.kalender', 'fişek nerde abi 😂']] },
    { user: 'oguz.kalender', color: '#6A8D3A', art: 'office|10 yıl verdim|day', loc: 'Maslak', likes: '93', caption: 'kovuldum. 10 yıl. teşekkürler kuzgun 🙃', time: '3 hafta önce', comments: [['ilknur.tas', 'oğuz 😔']] },
    { user: 'kuzgun.tech', color: '#2F4A7A', art: 'group|Kuzgun · 2016|day', loc: 'Moda', likes: '1.204', caption: 'Bir masa, iki kişi. On yıl önce bugün.', time: '1 gün önce', comments: [['can.erdem', 'o masa hâlâ duruyor mu levent?'], ['levent.sayar', '@can.erdem bizim masa 🤝']] },
  ],
  myGrid: ['boat|YAKAMOZ|dusk', 'sea||day', 'group|ekip|day', 'office||day', 'sea|Bebek|dusk', 'portrait||day|#B0705A'],
};

export const CLOUD = {
  name: 'Bulut Foto',
  code: '730514',
  album: 'Kuzgun 10. Yıl 🎆',
  members: 'Sen, Levent Sayar, Selma Erdem, +30 kişi',
  files: ['IMG_7781.HEIC', 'DSC_0412.JPG', 'IMG_7790.HEIC', 'VID_2331.MOV'],
  log: [
    { who: 'Levent Sayar', text: 'IMG_7790.HEIC dosyasını albümden sildi.', time: '13 Eyl 00:22', dev: 'iPhone · Bebek açıkları', alert: true },
    { who: 'Levent Sayar', text: 'IMG_7781.HEIC yükledi · başlık: "fişekler başlarken" · çekim: 12 Eyl 22:52, Ortaköy açıkları', time: '12 Eyl 23:51', dev: 'iPhone · Bebek açıkları', ev: 'levent_upload', alert: true },
    { who: 'dj.arman', text: 'VID_2331.MOV yükledi · çekim: 12 Eyl 23:35, üst güverte', time: '12 Eyl 23:40', dev: 'Android' },
    { who: 'Selma Erdem', text: 'DSC_0412.JPG yükledi · çekim: 12 Eyl 21:40, Arnavutköy açıkları', time: '12 Eyl 22:05', dev: 'iPhone' },
    { who: 'Sen', text: '"Kuzgun 10. Yıl 🎆" albümünü oluşturdun ve 33 kişiyle paylaştın.', time: '12 Eyl 19:31', dev: 'Nova 8 Pro' },
    { who: 'Sen', text: 'Yeni cihazdan giriş yapıldı (doğrulama kodu ile).', time: '12 Eyl 19:30', dev: 'Nova 8 Pro' },
  ],
};

export const FIND = [
  { name: 'Selma', color: '#B0705A', place: 'Etiler, Nispetiye Cd.', time: 'Dün 22:31 Kuruçeşme İskelesi → 23:38 Etiler', status: 'Paylaşıyor', x: 0.3, y: 0.18, ev: 'selma_find' },
  { name: 'Levent', color: '#2F4A7A', place: 'Bebek Polis Merkezi', time: 'Şimdi', status: 'Paylaşıyor', x: 0.62, y: 0.4 },
  { name: 'Annem', color: '#C25B5B', place: 'Moda, Kadıköy', time: 'Şimdi', status: 'Paylaşıyor', x: 0.86, y: 0.9 },
];

export const PAIRS = [
  [['levent_upload', 'program'], 'Levent\'in "fişek anı" fotoğrafı 22:52\'de, köprünün altında çekilmiş. Fişekler 23:30\'da, Bebek önündeydi.'],
  [['watch_alert', 'stern_photo'], 'Can 23:31\'de kıç güvertede hayatta. 23:36\'da saati düşmeyi algılıyor.'],
  [['stern_photo', 'levent_jacket'], 'Can\'ın son karesindeki lacivert ceket, Levent\'in o akşamki ceketine benziyor.'],
  [['policy_change', 'debt_note'], 'Levent 18 milyonluk borcun altındaydı. Can\'ın imzasıyla poliçeyi 25 milyona çıkarmış.'],
  [['selma_fight', 'selma_find'], 'Selma öfkeliydi ama 22:24\'te tekneden inmiş, 23:38\'de Etiler\'deydi.'],
];

export const TIMELINE = [
  ['12 Eyl 23:20', 'Adli tıp: ölüm saati 23:20 – 00:20, boğulma', true],
  ['12 Eyl 23:30', 'Havai fişek gösterisi başlıyor (Bebek önü)', false],
  ['13 Eyl 00:40', 'Mürettebat Can\'ı teknenin kıç tarafında suda buluyor', false],
];

export const TIPS = {
  p_stern: '23:31. Can\'ın çektiği son kare. Siluetin rengine dikkat.',
  p_program: 'Teknenin gece rotası. Saatleri aklında tut.',
  cloud: 'Yükleme saati ile çekim saati aynı şey değil.',
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 40, title: 'Haberler', text: 'Bebek açıklarında yat partisinde acı olay: teknoloji şirketinin kurucusu denizde ölü bulundu.' },
  { id: 'levent1', kind: 'msg', chat: 'levent', after: 120, texts: ['bu telefon kimdeyse lütfen bana ulaşsın', 'ben can\'ın ortağıyım. polise her şeyi anlattım zaten', 'şirketle ilgili belgeler gizlidir, lütfen kimseyle paylaşmayın'] },
  { id: 'r_photo', kind: 'radio', ev: 'levent_post', text: 'Kaptanla konuştum: 23:15\'ten beri Bebek önünde demirliymişler. Köprü iki kilometre geride kalmış. Levent\'in fişek fotoğrafında köprü ne arıyor?' },
  { id: 'r_selma', kind: 'radio', ev: 'selma_find', text: 'Selma Erdem 23:38\'de Etiler\'de. Kuruçeşme\'deki botçu da 22:30\'da onu iskeleye bıraktığını söylüyor. Selma\'yı bırak.' },
  { id: 'levent2', kind: 'msg', chat: 'levent', ev: 'policy_change', texts: ['sigorta meselesini duydum', 'yanlış anlaşılmasın, kurumsal bir zorunluluk', 'can\'ın da haberi vardı. avukatım sizi arayacak'] },
];

export const ACCUSE = {
  who: [
    { id: 'levent', label: 'Levent Sayar' },
    { id: 'selma', label: 'Selma Erdem' },
    { id: 'oguz', label: 'Oğuz Kalender' },
    { id: 'accident', label: 'Kimse, sarhoştu ve düştü' },
  ],
  why: [
    { id: 'insurance', label: 'Şirketin kilit kişi sigortası' },
    { id: 'divorce', label: 'Boşanma ve hayat sigortası' },
    { id: 'fired', label: 'İşten çıkarılmanın intikamı' },
    { id: 'shares', label: 'Şirket hisselerinin kontrolü' },
  ],
  answer: { who: 'levent', why: 'insurance' },
  claims: [
    { text: 'Fişekler başladığında üst güvertedeydim, misafirlerle. Fotoğrafı bile var, bakın.', ok: ['levent_upload', 'program'], reply: 'Fotoğraf... Yanlışını yüklemişim demek. O kadar kare çektim ki.' },
    { text: 'Can çok daha erken düşmüş olmalı. En son on buçuk gibi gördüm, sonra ortadan kayboldu.', ok: ['watch_alert', 'stern_photo'], reply: 'Saatler yanılır. Telefonlar yanılır. Ben ne gördüysem onu söylüyorum.' },
    { text: 'Kıç güverteye hiç inmedim. Can\'la baş başa kalmadık bile.', ok: ['levent_msg', 'stern_photo'], reply: 'Konuşmak istedim, evet. Mesaj attım. Gelmedi sandım, yukarı çıktım.' },
    { text: 'Sigorta rutin bir şirket poliçesi. Can\'ın haberi vardı, kendisi imzaladı.', ok: ['policy_change', 'debt_note'], reply: '...İmzasını ben attım. Banka evimi alacaktı. Can pazartesi sigortacılarla oturacaktı. Kıçta, fişekler patlarken sadece konuşacaktık. "Seni ihbar edeceğim Levent" dedi. İttim. Kafasını küpeşteye çarptı. Sonra yukarı çıktım ve on dakika boyunca alkışladım.' },
  ],
};

export const ENDING = {
  title: 'Levent Sayar sabah 09:15\'te, avukatını beklerken tutuklandı.',
  paras: [
    'On yıl önce Moda\'da bir kafede, tek masada başlamışlardı: Can kod yazıyordu, Levent satıyordu. Şirket büyüdü, Levent\'in borçları daha hızlı büyüdü. Kişisel kefil olduğu 18 milyonluk kredi için evini ipotek etmişti.',
    'Eylül başında, Can\'ın e-imzasıyla kilit kişi poliçesini 25 milyona çıkardı. Lehtar şirketti; şirketin borcu da Levent\'in borcu. Can fark etti ve pazartesi sigortacılarla oturacaktı.',
    'Fişekler başlamadan Can\'ı kıç güverteye çağırdı. Konuşma kısa sürdü. Can küpeşteye çarpıp suya düştü. Levent yukarı çıktı, fişekleri alkışladı, sonra 22:52\'de köprünün altında çektiği bir kareyi "fişekler başlarken" diye paylaştı. Kıçta çekilmiş öbür kareyi buluttan sildi.',
    'Can\'ın konuşma metni notlarda yarım kaldı: "On yıl önce Levent\'le tek masada başladık."',
  ],
  art: 'boat|YAKAMOZ|night', credit: 'Bebek açıkları · 12 Eylül',
  motive: 'Levent\'i buldun ama sebebi yanlış kurdun. Avukatı "iki ortak arasında bir tartışma, kaza" dedi; sigorta hiç konuşulmadı.',
  weak: 'Levent\'in yalanlarını çürütemedin. Sigorta şirketi poliçeyi altı ay sonra ödedi.',
  wrong: {
    selma: 'Selma Erdem gözaltına alındı. Ama konumu ve Kuruçeşme\'deki botçu onu 22:30\'dan sonra karada gösteriyordu. Çocuklar o gece iki kez uyanıp annelerini sordu.',
    oguz: 'Oğuz Kalender gözaltına alındı. DJ\'in videosu onu 23:35\'te üst güvertede, mikrofonda gösteriyordu. Ertesi sabah işsizlik maaşı için başvurdu.',
    accident: 'Dosya "alkollü, kaza sonucu boğulma" diye kapandı. Kuzgun Teknoloji 25 milyon lira tazminat aldı; Levent ilk iş evinin ipoteğini kapattı.',
  },
};
