// "Son Sipariş": vaka verisi. Oyundaki bütün metinler burada.

export const META = { title: 'Son Sipariş', place: 'Beşiktaş, İstanbul', season: 1 };

export const CASE = {
  id: 3,
  fileNo: '2026/1017',
  owner: 'Baran Çelik',
  tagline: 'Bir motokurye gece yarısı yokuşta arkadan çarpılıp öldü. Çarpan durmadı. Plaka sende olabilir.',
  briefing: [
    '17 Ekim, 00:31. Beşiktaş, Serencebey Yokuşu. Bir apartman görevlisi yolun kenarında devrilmiş bir motosiklet buluyor.',
    'Baran Çelik, 24, motokurye. Kaskı başında, sırtındaki çantada hâlâ ılık bir paket var. Ambulans geldiğinde ölmüştü.',
    'Arkadan çarpılmış. Çarpan araç durmamış. Sokakta kamera yok, kimse plakayı görmemiş.',
  ],
  radio: 'Kamera yok, tanık yok, fren izi yok. Sadece bu telefon var. Sabaha kadar bana bir plaka bul.',
  phone: 'Kaskın içinde, yanağının yanına sıkışmış bulundu. Ekranı çatlak, camda motor yağı izi var, şarjı %9. Desen kilidiyle kilitli.',
  pinHints: ['Yağ izi, parmağının her gün geçtiği yolu gösteriyor. Noktalar soldan sağa, yukarıdan aşağı 1\'den 9\'a.', 'Sol sütundan aşağı (1-4-7), alt sırada sağa (8-9), sonra bir nokta yukarı (6).'],
  date: 'Cumartesi, 17 Ekim', dateShort: 'Cmt 17 Ekim', clock: '02:50', battery: 9,
  rain: false, wifi: 'Kurye_Hotspot', device: 'Nova 5',
  weather: { temp: '12°', place: 'Beşiktaş, açık', city: 'Beşiktaş', now: 'Açık · Hissedilen 10°', desc: 'Gece boyunca açık ve kuru', note: 'Son üç gündür yağış yok. Yollar kuru.' },
  lock: [
    ['Paketçi', 'Sipariş #48213 teslim edilemedi. Hesabınıza 1 ceza puanı işlendi.', '00:45', 'mail'],
    ['Beşiktaş Kuryeler 🛵 (11)', 'Kemal: serencebeyde ambulans var kurye diyolar', '00:52'],
    ['Annem', 'Cevapsız arama (3)', '01:05', 'phone'],
    ['Dilek (6)', 'ABİ', '01:12'],
  ],
  question: 'Baran\'ı kim öldürdü?',
  room: 'Sorgu odası · Beşiktaş Emniyet · 08:30',
  victim: {
    name: 'Baran Çelik',
    age: 24,
    job: 'Motokurye (Paketçi), açıköğretim öğrencisi',
    facts: [
      ['Adres', 'Dolapdere, Bilezikçi Sk. No:14'],
      ['Bulunduğu', '17 Ekim 00:31, Serencebey Yokuşu'],
      ['Kardeşi', 'Dilek Çelik, 17, lise son sınıf'],
      ['Telefonun ekranı', 'Çatlak camda parmakla çizilmiş bir motor yağı izi: sol üst köşeden dümdüz aşağı iniyor, altta boydan boya sağa gidiyor, sağ kenarda yarım boy yukarı kıvrılıp bitiyor.'],
    ],
    coroner: 'Ölüm saati 00:10 ile 00:30 arası. Arkadan çarpma: sol baldırda tampon yüksekliğinde kırık, kask kayışı kopmuş. Motosikletin arka çamurluğunda siyah metalik boya. Kanında alkol yok.',
    lockType: 'pattern',
    pin: '147896',
  },
  suspects: [
    { id: 'arda', name: 'Arda Bilgin', role: 'Bilgin Ocakbaşı\'nın sahibinin oğlu', note: 'O gece babası İzmir\'deymiş, restoranı o kapatmış. Baran\'ın son paketini o vermiş.', color: '#D98E3B' },
    { id: 'sertac', name: 'Sertaç Yavuz', role: 'Restoranın müdavimi, siyah BMW sahibi', note: 'Baran motoruyla arabasını çizmiş. 18.000 lira istemiş, tehdit etmiş. O gece aynı restorandaymış.', color: '#3C4A5C' },
    { id: 'tayfun', name: 'Tayfun Kara', role: 'Motoru Baran\'a taksitle satan adam', note: 'Taksitler aksamış. "Motoru elinden alırım" diye yazmış.', color: '#6F8F4E' },
  ],
};

// Delil kataloğu
export const EVIDENCE = {
  last_photo:    { title: 'Baran\'ın son fotoğrafı: arkasındaki araba', time: '17 Eki 00:11', note: 'Gece, bulanık. Siyah bir araba; plakanın yarısı okunuyor: 34 SY 40··', app: 'Galeri', key: true },
  scratch_photo: { title: 'Çizilen kapı: Sertaç\'ın arabası', time: '2 Eki 14:20', note: 'Siyah BMW, plaka 34 SY 4061. Baran borcun sebebini fotoğraflamış.', app: 'Galeri', key: true },
  voice:         { title: 'Ses kaydı, 23:47: Arda anahtarı alıyor', time: '16 Eki 23:47', note: 'Sarhoş Arda, valeden Sertaç Bey\'in arabasının anahtarını zorla alıyor. "Yokuşta yakalarsam geçerim seni."', app: 'Ses Kaydedici', key: true },
  arda_story:    { title: 'Arda\'nın hikâyesi: direksiyonda', time: '16 Eki 23:58', note: 'Plaka 34 SY 4061. Ehliyeti olmayan Arda, Sertaç\'ın arabasının içinde.', app: 'Kare', key: true },
  rest_story:    { title: 'Restoranın hikâyesi: "patron kaçtı, masa bizde"', time: '17 Eki 00:13', note: 'Sertaç 00:13\'te hâlâ masada. Arda ise restoranda yok.', app: 'Kare', key: true, alibi: 'sertac' },
  group_msg:     { title: 'Baran: "siyah bi bmw yapıştı arkama"', time: '17 Eki 00:09', note: 'Ölümünden beş dakika önce. Arabadaki kişi onu kovalıyormuş.', app: 'Sohbet', key: true },
  arda_msg:      { title: 'Arda, 00:26: "yokuş kayganmış bu gece"', time: '17 Eki 00:26', note: 'Baran 00:31\'de bulundu. Arda beş dakika önce yokuştan bahsediyor. Üç gündür yağmur yağmadı.', app: 'Sohbet', key: true },
  order_fail:    { title: 'Paketçi: son paket teslim edilemedi', time: '17 Eki 00:45', note: 'Rota kaydı: 23:50 Bilgin Ocakbaşı, 00:02 Akaretler, 00:14 Serencebey Yokuşu, sonra hareket yok.', app: 'E-posta' },
  no_license:    { title: 'Arda: "ehliyetten yine kaldım"', time: '19 Eyl 16:40', note: 'Üçüncü kez. Arda\'nın ehliyeti yok.', app: 'Sohbet' },
  sertac_threat: { title: 'Sertaç: "cumaya kadar yatmazsa seni bulurum"', time: '12 Eki 19:05', note: 'Açık bir tehdit. Bugün cuma.', app: 'Sohbet' },
  tayfun_threat: { title: 'Tayfun: "motoru elinden alırım"', time: '15 Eki 18:30', note: 'Üç taksit gecikmiş.', app: 'Sohbet' },
  tayfun_ok:     { title: 'Tayfun: "ay sonuna kadar bekliyorum, antepteyim"', time: '16 Eki 23:05', note: 'Tayfun ödemeyi ertelemiş. O gece Gaziantep\'te bir düğündeymiş.', app: 'Sohbet' },
};

export const HINTS = [
  'Ekrandaki yağ izi bir desen. Kurban bilgilerinde tarif ediliyor; noktalar 1–9.',
  'Kurye grubunu oku. Baran ölmeden önce ne yazdı?',
  'Galeride 00:11\'deki fotoğrafa bak. Plakanın yarısı okunuyor.',
  'Aynı plakanın tamamı başka bir fotoğrafta var. Borç nereden çıkmıştı?',
  'Kare\'deki hikâyelerin altındaki saatleri oku. 00:13\'te kim nerede?',
  'Ses Kaydedici\'de restorandan bir kayıt var. Anahtar kimin eline geçiyor?',
  'Arda 00:26\'da ne yazdı? Baran kaçta bulundu, hava nasıldı?',
];

export const CHATS = [
  {
    id: 'kurye', name: 'Beşiktaş Kuryeler 🛵', initials: '🛵', color: '#E0563B', last: '01:05', unread: 11, group: true,
    status: 'Yusuf, Kemal, Rıdvan, Sen',
    days: [
      { day: '16 Ekim', msgs: [
        ['Kemal', 'akaretlerde polis çevirmesi var dikkat', '22:12'],
        ['Rıdvan', 'bilgin yine paketi geç veriyo, 25 dk bekledim', '23:20'],
        ['me', 'ben de ordayım şimdi. arda bey kafayı bulmuş 😑', '23:44'],
        ['me', 'serencebeyde siyah bi bmw yapıştı arkama. selektör yapıyo korna çalıyo', '00:09', { ev: 'group_msg' }],
        ['Yusuf', 'çek kenara bırak geçsin abi deli dolu', '00:10'],
        ['me', 'çektim plakasını. ayık değil bu', '00:11'],
        ['me', 'tanıdık gibi geldi ama', '00:12'],
        ['Yusuf', 'baran vardın mı', '00:29'],
        ['Yusuf', 'baran??', '00:41'],
        ['Kemal', 'serencebeyde ambulans var kurye diyolar', '00:52'],
        ['Yusuf', 'biri baranı arasın açmıyo', '01:05'],
      ]},
    ],
  },
  {
    id: 'arda', name: 'Arda Bilgin', initials: 'A', color: '#D98E3B', last: '00:52', unread: 3,
    status: 'son görülme 01:58',
    days: [
      { day: '19 Eylül', msgs: [
        ['them', 'kanka ehliyetten yine kaldım 😂 üçüncü', '16:40', { ev: 'no_license' }],
        ['me', 'abi direksiyon değil rakı kursuna yazıl', '16:52'],
        ['them', '😂😂😂', '16:53'],
      ]},
      { day: '3 Ekim', msgs: [
        ['them', 'geçen ayki şikayet için kusura bakma, babam yaptı ben değil', '12:10'],
        ['me', '3 gün hesabım kapandı abi. kira var', '12:31'],
        ['them', 'telafi ederim söz', '12:33'],
      ]},
      { day: '16 Ekim', msgs: [
        ['them', 'babam izmirde dükkan bende bu akşam 😎 gel bi tek at', '22:58'],
        ['me', '#48213 hazır mı abi 20 dk oldu', '23:30'],
        ['them', 'geliii hazır hazır 🍻', '23:31'],
        ['me', 'Cevapsız sesli arama', '00:24', { sys: true }],
        ['them', 'kanka iyi misin 🙏 bi ses ver', '00:26', { ev: 'arda_msg' }],
        ['them', 'yokuş kayganmış bu gece dikkat et', '00:27', { ev: 'arda_msg' }],
        ['them', 'kanka', '00:52'],
      ]},
    ],
  },
  {
    id: 'sertac', name: 'Sertaç Bey (BMW)', initials: 'S', color: '#3C4A5C', last: '21:34', unread: 0,
    status: 'son görülme 00:40',
    days: [
      { day: '3 Ekim', msgs: [
        ['them', 'Kardeşim arka kapıyı çizdin. Boya 18.000 TL. Sigortaya yazmam, nakit istiyorum.', '10:15'],
        ['me', 'abi o kadar param yok. ayda 2 bin versem', '10:40'],
        ['them', 'Ayda 2 bin mi? Dalga mı geçiyorsun.', '10:41'],
      ]},
      { day: '12 Ekim', msgs: [
        ['them', 'Cumaya kadar yatmazsa seni bulurum. Kuryelerin nerede toplandığını biliyorum.', '19:05', { ev: 'sertac_threat' }],
        ['me', 'abi yatıracağım söz', '19:30'],
      ]},
      { day: '16 Ekim', msgs: [
        ['them', 'Bu akşam Bilgin\'deyim. Gel konuşalım.', '21:30'],
        ['me', 'paket alırken uğrarım abi', '21:34'],
      ]},
    ],
  },
  {
    id: 'tayfun', name: 'Tayfun Abi (motor)', initials: 'T', color: '#6F8F4E', last: '23:05', unread: 0,
    status: 'son görülme 23:40',
    days: [
      { day: '15 Ekim', msgs: [
        ['them', 'taksit yine yatmadı baran. üç oldu', '18:28'],
        ['them', 'pazartesi gelir motoru elinden alırım, kusura bakma', '18:30', { ev: 'tayfun_threat' }],
        ['me', 'abi bu hafta yatırıcam yemin ederim. kardeşimin okulu var', '18:45'],
      ]},
      { day: '16 Ekim', msgs: [
        ['them', 'annen aradı. tamam ay sonuna kadar bekliyorum', '23:05', { ev: 'tayfun_ok' }],
        ['them', 'antepteyim kardeşimin düğünü var, dönünce konuşuruz. kendine dikkat et', '23:05', { ev: 'tayfun_ok' }],
        ['me', 'sağol abi 🙏 hayırlı olsun', '23:09'],
      ]},
    ],
  },
  {
    id: 'dilek', name: 'Dilek', initials: 'D', color: '#5B8DD9', last: '01:12', unread: 6,
    status: 'çevrimiçi',
    days: [
      { day: '16 Ekim', msgs: [
        ['them', 'abi pazartesi kayıt parası son gün 🙏 7.500', '22:10'],
        ['me', 'bu gece hallederim. 3 paket daha atarsam tamam', '22:14'],
        ['them', 'en iyi abi sensin', '22:14'],
        ['me', 'ders çalış 😤', '22:15'],
        ['them', 'çalışıyorum 😤😤', '22:15'],
        ['them', 'abi geldin mi', '00:40'],
        ['them', 'annem uyuyamıyo', '00:58'],
        ['them', 'abi biri aradı annemi', '01:09'],
        ['them', 'annem ağlıyo', '01:10'],
        ['them', 'ABİ', '01:12'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Dilek', type: 'missed', time: '01:12', day: 'Bugün' },
  { name: 'Annem', type: 'missed', time: '01:05', day: 'Bugün' },
  { name: 'Annem', type: 'missed', time: '00:59', day: 'Bugün' },
  { name: 'Yusuf Kurye', type: 'missed', time: '00:43', day: 'Bugün' },
  { name: 'Arda Bilgin', type: 'missed', time: '00:24', day: 'Bugün' },
  { name: 'Bilgin Ocakbaşı', type: 'out', time: '23:29', day: 'Dün', dur: '1 dk' },
  { name: 'Annem', type: 'in', time: '20:02', day: 'Dün', dur: '3 dk' },
  { name: 'Tayfun Abi (motor)', type: 'in', time: '18:20', day: '15 Eki', dur: '2 dk' },
];

export const MAILS = [
  {
    id: 'm1', from: 'Paketçi Kurye', addr: 'kurye@paketci.app', subject: 'Sipariş #48213 teslim edilemedi', time: '00:45', date: '17 Eki', unread: true, ev: 'order_fail',
    body: [
      'Sayın kuryemiz,',
      'Sipariş #48213 (Bilgin Ocakbaşı → Serencebey Yokuşu No:31) 45 dakikadır teslim edilmedi. Müşteri siparişi iptal etti.',
      'Rota kaydı: 23:50 restorandan alındı · 00:02 #48207 teslim edildi (Akaretler) · 00:09 Yıldız Posta Cd. · 00:11 durdu · 00:13 hareket · 00:14 Serencebey Yokuşu, hareket yok.',
      'Hesabınıza 1 ceza puanı işlendi. Tekrarında hesabınız askıya alınabilir.',
    ],
  },
  {
    id: 'm2', from: 'Paketçi Kurye', addr: 'kurye@paketci.app', subject: 'Haftalık kazanç özetiniz', time: '09:00', date: '12 Eki', unread: false,
    body: ['Geçen hafta 142 teslimat yaptınız. Kazancınız: 9.860 TL. Puanınız: 4,9 ⭐', 'Gece bonusu kampanyası devam ediyor: 23:00 – 02:00 arası her paket +15 TL.'],
  },
  {
    id: 'm3', from: 'Açıköğretim Fakültesi', addr: 'bilgi@aof.edu.tr', subject: 'Ara sınav giriş belgeniz', time: '11:20', date: '9 Eki', unread: false,
    body: ['İşletme 2. sınıf ara sınavınız 8 Kasım Pazar, 09:30, Beşiktaş Anadolu Lisesi.'],
  },
];

export const SMS = [
  { from: 'Banka', text: 'Hesabiniza PAKETCI KURYE A.S. 2.340,00 TL yatirildi.', time: '16 Eki' },
  { from: 'Okul', text: 'Sayin veli, Dilek CELIK kayit ucreti son odeme 19.10.2026 Pazartesi.', time: '14 Eki' },
  { from: 'Paketçi', text: 'Gece bonusu aktif: 23:00-02:00 arasi her paket +15 TL. Iyi yollar!', time: '16 Eki' },
];

export const NOTES = [
  { id: 'n1', title: 'borçlar', date: '14 Eki',
    body: 'tayfun abi (motor): 6 taksit kaldı x 4.000\nsertaç bey: 18.000 ?? kapı. avukata sor, adamın kaskosu var\ndilek kayıt: 7.500 → pazartesi\nkira: 9.000 (ayın 5i)\n\ngece bonusu var. her gece 2ye kadar.' },
  { id: 'n2', title: 'kayıt', date: '3 Eki',
    body: 'bilgin\'de artık her şeyi kaydediyorum.\ngeçen ay "paketi kurye yedi" diye şikayet ettiler, 3 gün hesabım kapandı.\narda sarhoşken ne dediğini hatırlamıyo, sonra babası bana kızıyo.' },
  { id: 'n3', title: 'vize', date: '9 Eki',
    body: 'muhasebe 3-4-5. üniteler\nişletme matematiği tekrar\n8 kasım 09:30 → o gece paket alma!!' },
];

export const PHOTOS = [
  { id: 'p_last', art: 'car|34 SY 40··|night|#1C1C1C', date: '17 Eki 2026', time: '00:11', file: 'IMG_20261017_001108.jpg', cam: 'Arka kamera · Gece modu · Hareket bulanıklığı', size: '1,8 MB', loc: 'Serencebey Yokuşu, Beşiktaş', ev: 'last_photo' },
  { id: 'p_receipt', art: 'receipt|BİLGİN OCAKBAŞI · 16.10.2026 23:50 · #48207 Adana dürüm x2 · #48213 Karışık ızgara x1 · Kurye: Baran Ç.', date: '16 Eki 2026', time: '23:50', file: 'IMG_20261016_235002.jpg', cam: 'Arka kamera', size: '1,1 MB', loc: 'Beşiktaş Çarşı' },
  { id: 'p_scratch', art: 'car|34 SY 4061|day|#1C1C1C', date: '2 Eki 2026', time: '14:20', file: 'IMG_20261002_142031.jpg', cam: 'Arka kamera', size: '3,2 MB', loc: 'Şair Nedim Cd., Beşiktaş', ev: 'scratch_photo' },
  { id: 'p_sea', art: 'sea|Ortaköy|dusk', date: '10 Eki 2026', time: '18:41', file: 'IMG_20261010_184102.jpg', cam: 'Arka kamera', size: '3,5 MB', loc: 'Ortaköy' },
  { id: 'p_shop', art: 'shop|BİLGİN OCAKBAŞI|night|#C8281E', date: '9 Eki 2026', time: '23:12', file: 'IMG_20261009_231245.jpg', cam: 'Arka kamera', size: '2,6 MB', loc: 'Beşiktaş Çarşı' },
  { id: 'p_dilek', art: 'portrait|Dilek · karne günü|day|#5B8DD9', date: '19 Haz 2026', time: '13:05', file: 'IMG_20260619_130512.jpg', cam: 'Arka kamera', size: '2,9 MB', loc: 'Dolapdere' },
];

export const CONTACTS = [['Annem', '#C25B5B'], ['Dilek', '#5B8DD9'], ['Arda Bilgin', '#D98E3B'], ['Bilgin Ocakbaşı', '#C8281E'], ['Sertaç Bey (BMW)', '#3C4A5C'], ['Tayfun Abi (motor)', '#6F8F4E'], ['Yusuf Kurye', '#E0563B'], ['Kemal Kurye', '#8A6D4E']];

export const KARE = {
  me: { user: 'baran.clk', name: 'Baran Çelik', bio: '🛵 beşiktaş\naöf işletme 2. sınıf', posts: 23, followers: '412', following: 380 },
  stories: [
    { user: 'arda.bilgin', color: '#D98E3B', art: 'car|34 SY 4061|night|#1C1C1C', time: '3 sa', caption: 'gece daha yeni başlıyo 🏎️💨', meta: 'Beşiktaş · 23:58', ev: 'arda_story' },
    { user: 'bilginocakbasi', color: '#C8281E', art: 'party|SON MASA|night|#C9455B', time: '2 sa', caption: 'patron kaçtı, masa bizde 😂 @sertac.yvz abi gecenin kralı', meta: 'Bilgin Ocakbaşı, Beşiktaş · 00:13', ev: 'rest_story' },
    { user: 'yusuf.krye', color: '#E0563B', art: 'street|BARBAROS BLV.|night', time: '4 sa', caption: 'gece mesaisi 🛵', meta: 'Beşiktaş · 22:40' },
  ],
  feed: [
    { user: 'sertac.yvz', color: '#3C4A5C', art: 'car|34 SY 4061|day|#1C1C1C', loc: 'Beşiktaş', likes: '64', caption: 'kapı yenilendi 🖤 bazıları hâlâ borcunu ödemedi', time: '4 gün önce', comments: [['bilginocakbasi', 'abi bu akşam masan hazır']] },
    { user: 'dilek.clk', color: '#5B8DD9', art: 'portrait|lise son 📚|day|#5B8DD9', loc: 'Dolapdere', likes: '58', caption: 'son sene. abim > herkes', time: '2 hafta önce', comments: [['baran.clk', 'ders çalış 😤'], ['dilek.clk', '@baran.clk 🙄❤️']] },
    { user: 'bilginocakbasi', color: '#C8281E', art: 'shop|BİLGİN OCAKBAŞI|night|#C8281E', loc: 'Beşiktaş Çarşı', likes: '311', caption: '1987\'den beri ateş başında 🔥', time: '1 hafta önce', comments: [['arda.bilgin', 'patron benim artık 😎']] },
  ],
  myGrid: ['sea|Ortaköy|dusk', 'street||night', 'portrait||day|#5B8DD9', 'shop|BİLGİN|night|#C8281E', 'sea||day', 'street|DOLAPDERE|day'],
};

export const VOICE = {
  name: 'Kayıt 23:47 · Bilgin',
  date: '16 Eki 2026, 23:47',
  dur: 92,
  ev: 'voice',
  lines: [
    [1, '[motor rölantide, arkada müzik]', 'sfx'],
    [5, 'Baran: Abi #48213, yarım saattir bekliyorum. Müşteri iptal edecek.', 'v1'],
    [11, 'Arda: Baraaan! Gel otur bi tek at, paket kaçmaz.', 'v2'],
    [17, 'Baran: Abi işteyim. Sen de baya içmişsin bu akşam.', 'v1'],
    [23, '[gülüşmeler, kadeh sesi]', 'sfx'],
    [28, 'Arda: Hakan! Sertaç abinin anahtarını ver, arabayı ben çekerim kapının önünden.', 'v2'],
    [35, 'Vale, uzaktan: Abi Sertaç Bey kimseye vermeyin dedi, masada uyuyor.', 'v3'],
    [41, 'Arda: Babam yokken patron benim. Ver dedim.', 'v2'],
    [48, 'Baran: Abi sen ehliyetsizsin, bırak Hakan çeksin.', 'v1'],
    [55, 'Arda: Ehliyet mehliyet... Sana mı soracağım kurye efendi?', 'v2'],
    [62, '[anahtarlık şıngırtısı]', 'sfx'],
    [68, 'Arda: Ver paketi çocuğa. Hadi uç bakalım. Yokuşta yakalarsam geçerim seni.', 'v2'],
    [76, 'Baran: Komik değil abi.', 'v1'],
    [82, '[kask takılıyor, motor gaz alıyor]', 'sfx'],
    [90, '[kayıt bitiyor]', 'sfx'],
  ],
};

export const VOICE_OTHERS = [['Kayıt 23:12 · Bilgin', '9 Eki 2026 · 23:12', 41], ['Ders · muhasebe 3. ünite', '5 Eki 2026 · 14:02', 1260]];

export const PAIRS = [
  [['last_photo', 'scratch_photo'], '34 SY 40·· ve 34 SY 4061: Baran\'ı kovalayan araba Sertaç Yavuz\'un BMW\'si.'],
  [['arda_story', 'rest_story'], 'Sertaç 00:13\'te masada. Arabası ise 23:58\'de Arda\'nın elinde.'],
  [['voice', 'no_license'], 'Ehliyeti olmayan, sarhoş Arda arabanın anahtarını valeden zorla almış.'],
  [['arda_msg', 'order_fail'], 'Baran 00:14\'ten beri kıpırdamıyor. Arda 00:26\'da "yokuş kaygan" diyor. O saatte yokuşta ne olduğunu kimse bilmiyordu.'],
];

export const TIMELINE = [
  ['17 Eki 00:10', 'Adli tıp: ölüm saati 00:10 – 00:30', true],
  ['17 Eki 00:31', 'Apartman görevlisi Baran\'ı buluyor', false],
];

export const TIPS = {
  p_last: '00:11. Ölümünden üç dakika önce. Plakanın ne kadarı okunuyor?',
  p_scratch: 'Sertaç Bey\'in "çizilen kapı" dediği araba. Plakaya dikkat.',
  voice: 'Baran restoranda her şeyi kaydediyormuş. Bir satıra dokunarak o ana atlayabilirsin.',
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 40, title: 'Haberler', text: 'Beşiktaş\'ta motokuryeye çarpıp kaçtılar. Kuryeler yarın öğlen Barbaros Bulvarı\'nda kornalı eylem yapacak.' },
  { id: 'r_plate', kind: 'radio', ev: 'last_photo', text: 'Yarım plaka: 34 SY 40.. Beşiktaş\'ta bu harflerle başlayan dört siyah araç var. Biri Sertaç Yavuz adına. Telefonda tam plakayı gösteren başka bir kare var mı?' },
  { id: 'arda1', kind: 'msg', chat: 'arda', ev: 'voice', texts: ['bu telefon kimdeyse lütfen arayın', 'ben barana çok yakındım, abisi gibiydim', 'bu arada dükkanın kamerası haftalardır bozuk, boşuna bakmayın'] },
  { id: 'r_story', kind: 'radio', ev: 'arda_story', text: 'Arda Bilgin\'in hesabındaki o hikâye az önce silindi. Ama sen ondan önce gördün. Dosyada duruyor.' },
  { id: 'r_sertac', kind: 'radio', ev: 'rest_story', text: 'Sertaç Yavuz 00:13\'te masadaymış, garsonlar da doğruluyor. Arabası ise çoktan gitmiş. Arabayı kim aldı?' },
];

export const ACCUSE = {
  who: [
    { id: 'arda', label: 'Arda Bilgin' },
    { id: 'sertac', label: 'Sertaç Yavuz' },
    { id: 'tayfun', label: 'Tayfun Kara' },
    { id: 'accident', label: 'Kimse, Baran kendi düştü' },
  ],
  why: [
    { id: 'cover', label: 'Alkollü ve ehliyetsiz çarpıp kazayı örtbas etmek' },
    { id: 'debt', label: 'Ödenmeyen motor borcu' },
    { id: 'revenge', label: 'Çizilen araba yüzünden intikam' },
    { id: 'complaint', label: 'Restoranla kurye arasındaki şikâyet kavgası' },
  ],
  answer: { who: 'arda', why: 'cover' },
  claims: [
    { text: 'O gece dükkândan hiç çıkmadım. Kapanışı ben yaptım, sabaha kadar oradaydım.', ok: ['rest_story', 'arda_story'], reply: 'Hakan şakasına yazmıştır onu. Ben... arkada, depodaydım.' },
    { text: 'Sertaç abinin arabasına ben dokunmadım. Anahtar valedeydi, Hakan\'daydı.', ok: ['voice', 'arda_story'], reply: 'Tamam, anahtarı aldım. Arabayı kapının önünden çekecektim. Direksiyona oturup bir fotoğraf çektim, o kadar.' },
    { text: 'Beşiktaş\'ta yüzlerce siyah BMW var. Baran\'a çarpan araba o değil.', ok: ['last_photo', 'scratch_photo', 'group_msg'], reply: '...Yarım plaka bu. Bir şey kanıtlamaz. Gece, bulanık.' },
    { text: 'Baran\'ın başına ne geldiğini sabah haberlerden öğrendim.', ok: ['arda_msg'], reply: 'Şaka yapıyordum. Yemin ederim şakaydı. Selektör yaptım, korna çaldım, o kenara çekti, telefonu çıkardı. Kızdım, gaza bastım, yanından geçip korkutacaktım. Ayağım... Aynada düştüğünü gördüm. Durmadım. Arabayı dükkânın önüne bıraktım, anahtarı Hakan\'a verdim. Sonra yazdım ona. Cevap vermedi.' },
  ],
};

export const ENDING = {
  title: 'Arda Bilgin sabah 07:50\'de karakola getirildi.',
  paras: [
    'Babası İzmir\'den ilk uçakla döndü ve oğlunu karakola kendisi getirdi. Arda yol boyunca ağlamış.',
    'O gece Arda dükkânı arkadaşlarına açmış, rakı masası kurmuştu. Valeden müdavim Sertaç Yavuz\'un arabasının anahtarını aldı. Baran\'ı Serencebey\'de görünce "şaka olsun" diye peşine takıldı. Baran kenara çekip plakayı çekti. Arda gaza bastı.',
    'Durmadı. Arabayı dükkânın önüne bıraktı, anahtarı valeye geri verdi. 00:26\'da "iyi misin" diye yazdı. Hikâyeyi silmeyi unutmuştu.',
    'Ertesi gün öğlen Beşiktaş\'taki bütün kuryeler Barbaros Bulvarı\'nda aynı anda kornaya bastı. Dilek\'in okul kaydını pazartesi, aralarında topladıkları parayla yaptırdılar.',
  ],
  art: 'street|SERENCEBEY YOKUŞU|night', credit: 'Beşiktaş · 17 Ekim',
  motive: 'Arda\'yı buldun ama ona olmayan bir sebep yükledin. Avukatı bunu kolayca çürüttü, dosya dağıldı.',
  weak: 'Arda\'nın yalanlarını çürütemedin. Babasının avukatı öğlene kadar onu eve götürdü.',
  wrong: {
    sertac: 'Sertaç Yavuz gözaltına alındı. Ama 00:13\'teki hikâye ve garsonlar onu masada gösteriyordu. Arabasını kimin aldığını sabah kaputu görünce anladı.',
    tayfun: 'Tayfun Kara o gece Gaziantep\'te kardeşinin düğünündeydi. Yüz kişi onu halay başında gördü.',
    accident: 'Dosya "sürücüsü bulunamayan kaza" diye kapandı. Siyah BMW iki gün sonra bir kaporta ustasında yeni tamponuyla göründü.',
  },
};
