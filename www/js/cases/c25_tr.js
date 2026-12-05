// "Son Yayın": bölüm 25 vaka verisi (3. sezon).

export const META = { title: 'Son Yayın', place: 'Asmalımescit, Beyoğlu', season: 3 };

export const CASE = {
  id: 25,
  fileNo: '2027/1113',
  owner: 'Arda Sezgin',
  tagline: "Saat ikide binlerce kişi onun 'iyi geceler İstanbul' dediğini duydu. Bir saat sonra plak arşivinde ölü bulundu.",
  briefing: [
    "\"...ve böylece bu geceyi de kapatıyoruz. İyi geceler İstanbul.\" Radyo Pera, FM 98.7, 13 Kasım, 01:59.",
    "Arda Sezgin, 34, on bir yıldır 'Gece Yarısı Postası'nın sesi. 02:58'de binanın bekçisi onu beşinci kattaki plak arşivinde, devrilmiş bir rafın altında buldu.",
    "Yayın 02:00'de bitti, yapımcı 02:05'te çıktı, kapıda bir hayran bekliyordu. Herkesin bir saati var. Telefonu stüdyoda, mikser masasında şarjda.",
  ],
  radio: "Ölüm saati geniş, herkesin mazereti 'yayın'. Ben radyo dinlemem ama şunu bilirim: kulağa gelen her şey canlı değildir. Telefonu aç.",
  phone: "Stüdyo 1'de, mikser masasında, şarj kablosuna takılı bulundu. Dört haneli PIN ile kilitli.",
  pinHints: [
    "Barış'a göre şifreleri hep frekansmış. Programın frekansı kurban bilgilerinde yazıyor.",
    "FM 98.7: rakamlar 9, 8, 7, sonuna bir sıfır. 9870.",
  ],
  date: "Cumartesi, 13 Kasım", dateShort: "Cmt 13 Kas", clock: '03:50', battery: 88,
  rain: true, wifi: 'RadyoPera_Studio', device: 'Nova 8',
  weather: { temp: '11°', place: "Beyoğlu, yağmurlu", city: "Beyoğlu", now: "Yağmurlu · Hissedilen 8°", desc: "Sabaha kadar sağanak", note: "Dün 22:00'den bu yana kesintisiz yağmur. Gece boyunca kapalı; ay hiç görünmedi. Perşembe öğleden sonra ise gökyüzü açıktı." },
  lock: [['Annem (3)', "ay muhabbeti güzeldi ama burada şakır şakır yağmur var 😊", '01:58'], ['Sevim abla', "çıkıyorum, sen de çok kalma. güzel yayındı 🖤", '02:06'], ['0532 400 77 07', "Cevapsız arama", '01:43', 'phone']],
  question: "Arda Sezgin'in ölümünden kim sorumlu?",
  room: 'Sorgu odası · Beyoğlu Emniyet · 10:40',
  victim: {
    name: 'Arda Sezgin',
    age: 34,
    job: 'Radyo programcısı, Radyo Pera',
    facts: [
      ["Program", "Gece Yarısı Postası · Radyo Pera, FM 98.7 · her gece 00:00–02:00"],
      ["Bulunduğu", "13 Kasım 02:58, Radyo Pera binası, 5. kat plak arşivi"],
      ["Barış Gündoğdu'nun ifadesi", "\"Şifreleri hep frekanstı. Rakamları yazar, sonuna bir sıfır koyardı. 'Yayın kapanışı gibi' derdi.\""],
    ],
    reportTitle: 'Adli tıp ön raporu',
    coroner: "Ölüm saati 01:30 – 02:30. Sağ şakakta yuvarlak tabanlı, ağır bir nesneyle uyumlu tek darbe; rafın köşesiyle uyuşmuyor. Metal raf ölümden sonra devrilmiş.",
    pin: '9870',
    lockType: 'pin',
  },
  suspects: [
    { id: 'sevim', name: 'Sevim Kara', role: 'Programın yapımcısı, 11 yıldır', note: "İfadesinde yayın bitene kadar reji masasında olduğunu, Arda'nın 02:00'de 'iyi geceler' dediğini, kendisinin 02:05'te çıktığını söyledi. Bekçi onu çıkarken görmüş.", color: '#B03A48' },
    { id: 'cem', name: 'Cem Ural', role: 'Radyo Pera\'nın sahibi', note: "Arda'nın Nova FM'e geçeceğini duyunca 'seni mahkemelerde süründürürüm' yazmış. Binanın anahtarları onda.", color: '#2F4F6F' },
    { id: 'baris', name: 'Barış Gündoğdu', role: 'Ses teknisyeni, Arda\'nın en yakın arkadaşı', note: "Arda onu Nova'ya götürmeyi reddetmiş, akşam tartışmışlar. Yayının ortasında, 01:30'da binadan çıkmış.", color: '#4F9A8A' },
    { id: 'tuna', name: 'Tuna Aksoy', role: 'Dinleyici, "gecekusu_34"', note: "Aylardır Arda'ya mesaj atıyor, her gece programı arıyor. Gece 02:00'den sonra kapıda bekledi, zili çaldı.", color: '#7B6FA0' },
  ],
};

export const EVIDENCE = {
  nova_contract:   { title: 'Nova FM taslağı: program adıyla gidiyor, yapımcı "Nova kadrosu"', time: '12 Kas 14:10', note: 'Gece Yarısı Postası, adı ve jeneriğiyle Nova\'ya geçiyor. Sevim\'in adı sözleşmede yok.', app: 'E-posta', key: true },
  sevim_knew:      { title: 'Sevim, 23:10: "nova\'yı cem\'den duydum"', time: '12 Kas 23:10', note: 'Yayından bir saat önce Nova\'yı ve sözleşmede adının olmadığını biliyordu.', app: 'Sohbet', key: true },
  backup_request:  { title: 'Sevim: "20 dk\'lık bir yedek blok kaydedelim"', time: '11 Kas 14:30', note: 'Yedek bloğu Sevim istemiş: "genel olsun, tarih saat verme".', app: 'Sohbet', key: true },
  voice_rehearsal: { title: 'Prova kaydı: "ay tam Galata\'nın tepesinde"', time: '11 Kas 15:58', note: 'Perşembe öğleden sonra kaydedilmiş. Arda "saat biri kırk geçiyor" diye başlıyor, "iyi geceler İstanbul" diye bitiriyor.', app: 'Ses Kaydedici', key: true },
  moon_post:       { title: 'Dinleyici, 01:52: "ay pırıl pırıl diyor, sağanak var"', time: '13 Kas 01:52', note: '01:52\'de yayında duyulan ses, yağmurlu bir gecede açık gökyüzünü anlatıyor. Canlı değil.', app: 'Kare', key: true },
  playout_log:     { title: 'Pera Arşiv: sevim.k, 01:41\'de yedek bloğu yayına aldı', time: '13 Kas 01:41', note: '01:40\'ta Stüdyo 1 mikrofonu kapanmış. 01:41\'den 02:00\'ye kadar yayında Perşembe\'nin kaydı vardı.', app: 'Pera Arşiv', key: true },
  archive_delete:  { title: 'Sevim, 02:33\'te yedek bloğu evden silmeye çalıştı', time: '13 Kas 02:33', note: '"Reddedildi: yayına giren dosyalar 1 yıl saklanır." Cihaz: MacBook, Kurtuluş.', app: 'Pera Arşiv', key: true },
  baris_msg:       { title: 'Barış, 01:33: "sevim abla erken saldı beni"', time: '13 Kas 01:33', note: 'Sevim teknisyeni yayın bitmeden göndermiş. Binada Arda\'yla yalnız kalmış.', app: 'Sohbet', key: true },
  cem_threat:      { title: 'Cem Ural: "seni mahkemelerde süründürürüm"', time: '12 Kas 21:30', note: 'Patron öfkeli. Anahtarlar da onda.', app: 'Sohbet' },
  baris_fight:     { title: 'Barış: "on yıl senin sesini ben yaptım"', time: '12 Kas 19:11', note: 'Arda onu Nova\'ya götürmüyordu. Kırgın.', app: 'Sohbet' },
  baris_alibi:     { title: 'Barış\'ın hikâyesi: Moda, 01:52', time: '13 Kas 01:52', note: '01:30\'da Beyoğlu\'ndan çıkmış, 01:52\'de Kadıköy\'de, arkadaşlarıyla.', app: 'Kare', alibi: 'baris' },
  tuna_dm:         { title: 'Tuna: "sen orada değilsin değil mi"', time: '13 Kas 01:54', note: 'Takıntılı dinleyici de yayındaki havanın yanlış olduğunu fark etmiş.', app: 'Ayarlar' },
  tuna_story:      { title: 'Tuna\'nın hikâyesi: "kapıdayım 🌙"', time: '13 Kas 02:12', note: 'Binanın önünde bekliyor. Ürkütücü.', app: 'Kare' },
  sevim_exit:      { title: 'Sevim, 02:06: "güzel yayındı 🖤"', time: '13 Kas 02:06', note: 'Çıkarken her şey normalmiş gibi yazıyor.', app: 'Sohbet' },
  rain_photo:      { title: 'Stüdyo penceresi, 23:48: yağmur', time: '12 Kas 23:48', note: 'Yayın başlamadan önce Asmalımescit\'te sağanak.', app: 'Galeri' },
};

export const HINTS = [
  'Şifre frekansla ilgili. Kurban bilgilerinde Barış ne demiş?',
  'Sohbet\'te Sevim\'le yazışmalar Perşembe\'den başlıyor. Yedek blok kimin fikriydi?',
  'Hava durumu dün gece için ne diyor? Kare\'de 01:52\'de yayını dinleyen biri ne yazmış?',
  'Ses Kaydedici\'deki prova kaydı ne zaman çekilmiş, Arda ilk cümlede saati kaç diyor?',
  'Pera Arşiv doğrulama kodu istiyor. Kod SMS ile gelmişti. 01:40 ve 01:41\'e bak.',
  'Barış neden yayın bitmeden çıkmış? Ona kim "git" demiş?',
  'Yayından sonra eve giden biri dosya silmeye kalkar mı? Arşiv kaydının en üstüne bak.',
];

export const CHATS = [
  {
    id: 'sevim', name: 'Sevim abla', initials: 'SK', color: '#B03A48', last: '02:06', unread: 1,
    status: 'son görülme 02:34',
    days: [
      { day: '11 Kasım', msgs: [
        ['them', 'bugün 16:00\'da 20 dk\'lık bi yedek blok kaydedelim. cuma geç kalırsan diye', '14:30', { ev: 'backup_request' }],
        ['them', 'genel olsun. gece, hava, şehir. tarih saat verme', '14:31'],
        ['me', 'ne geç kalması abla, on bir yılda bir kere geç kaldım mı', '14:40'],
        ['them', 'olur olur. kaydet işte 🙂', '14:41'],
      ]},
      { day: '12 Kasım', msgs: [
        ['them', 'nova\'yı cem\'den duydum', '23:10', { ev: 'sevim_knew' }],
        ['them', 'on bir yıl arda. gece yarısı postası\'nın adını ben koydum. jeneriği ben buldum', '23:11'],
        ['them', 'sözleşmede benim adım var mı', '23:11'],
        ['me', 'abla yayından sonra konuşalım. lütfen', '23:25'],
        ['them', 'konuşuruz', '23:26'],
      ]},
      { day: '13 Kasım', msgs: [
        ['them', 'çıkıyorum, sen de çok kalma. güzel yayındı 🖤', '02:06', { ev: 'sevim_exit' }],
      ]},
    ],
  },
  {
    id: 'baris', name: 'Barış 🎚️', initials: 'B', color: '#4F9A8A', last: '01:34', unread: 2,
    status: 'son görülme 03:12',
    days: [
      { day: '12 Kasım', msgs: [
        ['them', 'nova\'ya beni de götürsene kanka', '19:02'],
        ['me', 'nova kendi teknisyenini veriyor barış. elimde değil', '19:10'],
        ['them', 'on yıl arda. on yıl senin sesini ben yaptım', '19:11', { ev: 'baris_fight' }],
        ['them', 'neyse. yayında görüşürüz', '19:30'],
      ]},
      { day: '13 Kasım', msgs: [
        ['them', 'sevim abla erken saldı beni, "ben kapatırım" dedi. yarın konuşuruz kanka', '01:33', { ev: 'baris_msg' }],
        ['them', 'kızgın değilim bu arada. biraz kırgınım sadece', '01:34'],
      ]},
    ],
  },
  {
    id: 'annem', name: 'Annem', initials: 'A', color: '#C27C5B', last: '02:01', unread: 3,
    status: 'son görülme 02:01',
    days: [
      { day: '12 Kasım', msgs: [
        ['them', 'oğlum pazar yemeğe gel, dolma yaptım', '18:00'],
        ['me', 'gelirim anne 🖤', '18:20'],
      ]},
      { day: '13 Kasım', msgs: [
        ['them', 'yayını dinliyorum oğlum, uyuyamadım', '01:20'],
        ['them', 'ay muhabbeti güzeldi ama burada şakır şakır yağmur var 😊 sen camdan neye bakıyorsun', '01:58'],
        ['them', 'iyi geceler oğlum', '02:01'],
      ]},
    ],
  },
  {
    id: 'cem', name: 'Cem Ural', initials: 'CU', color: '#2F4F6F', last: '21:50', unread: 0,
    status: 'son görülme 02:40',
    days: [
      { day: '12 Kasım', msgs: [
        ['them', 'Nova\'yla görüştüğünü duydum.', '21:28'],
        ['them', 'Sözleşmende rekabet yasağı var Arda. Seni mahkemelerde süründürürüm. Bu sektörde iş de bulamazsın.', '21:30', { ev: 'cem_threat' }],
        ['me', 'avukatım bakıyor cem bey', '21:45'],
        ['them', 'Sevim\'e de söyledim. O da benim kadar şaşırdı.', '21:50'],
      ]},
    ],
  },
  {
    id: 'leyla', name: 'Leyla Aksoy · Nova', initials: 'LA', color: '#3A6EA5', last: '14:50', unread: 0,
    status: 'son görülme dün',
    days: [
      { day: '12 Kasım', msgs: [
        ['them', 'Arda Bey sözleşme taslağı mailinizde. Pazartesi 11:00 imza.', '14:12'],
        ['me', 'yapımcı kısmı boş kalmış', '14:30'],
        ['them', 'Nova kendi yapımcılarıyla çalışıyor, biliyorsunuz. Format adı ve jenerik bizde güvende.', '14:35'],
        ['me', 'tamam. sevim\'e ben söyleyeceğim. yayından sonra', '14:50'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: '0532 400 77 07', type: 'missed', time: '01:43', day: 'Bugün' },
  { name: 'Annem', type: 'in', time: '23:30', day: 'Dün', dur: '4 dk' },
  { name: 'Cem Ural', type: 'in', time: '21:31', day: 'Dün', dur: 'reddedildi' },
  { name: 'Leyla Aksoy · Nova', type: 'in', time: '14:05', day: 'Dün', dur: '9 dk' },
  { name: 'Barış 🎚️', type: 'out', time: '19:12', day: 'Dün', dur: '1 dk' },
  { name: 'Sevim abla', type: 'out', time: '14:32', day: '11 Kas', dur: '2 dk' },
];

export const MAILS = [
  {
    id: 'm1', from: 'Leyla Aksoy · Nova FM', addr: 'leyla.aksoy@novafm.com.tr', subject: 'Sözleşme taslağı · Gece Yarısı Postası', time: '14:10', date: '12 Kas', unread: false, ev: 'nova_contract',
    body: [
      'Sayın Arda Sezgin,',
      'Ekte sözleşme taslağımız var. "Gece Yarısı Postası" program adı, jeneriği ve formatıyla birlikte 1 Ocak 2028\'den itibaren Nova FM\'de yayınlanacaktır.',
      'Sunucu: Arda Sezgin. Yapım: Nova FM kadrosu.',
      'İmza: 15 Kasım Pazartesi 11:00, Nova FM, Maslak.',
      'Leyla Aksoy\nProgram Direktörü',
    ],
  },
  {
    id: 'm2', from: 'Pera Arşiv', addr: 'sistem@radyopera.com.tr', subject: 'Saklama politikası güncellendi', time: '10:00', date: '1 Kas', unread: false,
    body: ['Yayına giren tüm ses dosyaları mevzuat gereği 1 yıl süreyle silinemez. Silme denemeleri kayda geçer.', 'Radyo Pera Teknik'],
  },
  {
    id: 'm3', from: 'Radyo Pera Yönetim', addr: 'yonetim@radyopera.com.tr', subject: 'Kasım yayın akışı', time: '09:30', date: '29 Eki', unread: false,
    body: ['Gece Yarısı Postası · 00:00–02:00 · Sunucu: Arda Sezgin · Yapımcı: Sevim Kara · Teknik: Barış Gündoğdu', 'Reji gece boyunca Stüdyo 2\'dedir. Otomasyon yalnızca reji tarafından başlatılabilir.'],
  },
  {
    id: 'm4', from: 'Altın Mikrofon Ödülleri', addr: 'odul@altinmikrofon.org', subject: 'Tebrikler: En İyi Gece Programı', time: '11:00', date: '4 Mar', unread: false,
    body: ['"Gece Yarısı Postası" 2025 En İyi Gece Programı ödülünü kazanmıştır. Ödül, sunucu Arda Sezgin ve yapımcı Sevim Kara adına verilecektir.'],
  },
];

export const SMS = [
  { from: 'Pera Arşiv', text: 'Giriş kodunuz: 271104. Kodu kimseyle paylaşmayın.', time: '12 Kas 23:40' },
  { from: 'Banka', text: 'Kartınızdan 486,00 TL harcama yapıldı. PLAKÇI MEHMET BEYOĞLU', time: '11 Kas' },
  { from: 'Kargo', text: 'Siparişiniz (2 adet plak) yarın dağıtımda.', time: '10 Kas' },
];

export const NOTES = [
  { id: 'n1', title: 'pazartesi', date: '12 Kas 22:10', body: 'nova 11:00 · leyla\nsevim\'e yayından sonra söyle. önce sen söyle, cem\'den duymasın\n(geç kaldın galiba)\nbarış\'ı leyla\'ya bir daha sor' },
  { id: 'n2', title: 'son hafta playlist', date: '10 Kas', body: '— sezen aksu, git\n— cem karaca, resimdeki gözyaşları\n— bir de sevim\'in sevdiği o şarkı. kapanışa' },
  { id: 'n3', title: 'arşivden indir', date: '12 Kas 23:41', body: 'kendi yayınlarımın kopyası. 2016\'dan beri\nilk yayın 4 ekim 2016\nşifre kodu sms\'le geliyor' },
];

export const PHOTOS = [
  { id: 'p_rain', art: 'street|ASMALIMESCİT|rain', date: '12 Kas 2027', time: '23:48', file: 'IMG_20271112_234810.jpg', cam: 'Arka kamera', size: '2,7 MB', loc: 'Radyo Pera, 4. kat penceresi', ev: 'rain_photo' },
  { id: 'p_studio', art: 'office|ON AIR · 98.7 · 00:00|night', date: '12 Kas 2027', time: '23:57', file: 'IMG_20271112_235702.jpg', cam: 'Arka kamera', size: '2,2 MB', loc: 'Radyo Pera, Stüdyo 1' },
  { id: 'p_galata', art: 'street|GALATA · açık gökyüzü|day', date: '11 Kas 2027', time: '16:40', file: 'IMG_20271111_164021.jpg', cam: 'Arka kamera', size: '3,4 MB', loc: 'Şahkulu, Beyoğlu' },
  { id: 'p_archive', art: 'room|plak arşivi · 5. kat|night', date: '8 Kas 2027', time: '00:50', file: 'IMG_20271108_005033.jpg', cam: 'Arka kamera', size: '2,9 MB', loc: 'Radyo Pera, 5. kat' },
  { id: 'p_award', art: 'portrait|Altın Mikrofon 2025 · Sevim ve Arda|night|#B03A48', date: '6 Mar 2025', time: '22:15', file: 'IMG_20250306_221507.jpg', cam: 'Arka kamera', size: '3,1 MB', loc: 'Harbiye' },
  { id: 'p_team', art: 'group|GYP 10. YIL · Sevim, Arda, Barış|night', date: '4 Eki 2026', time: '02:10', file: 'IMG_20261004_021002.jpg', cam: 'Ön kamera', size: '2,6 MB', loc: 'Radyo Pera' },
  { id: 'p_mom', art: 'cafe|annemle pazar|day', date: '31 Eki 2027', time: '13:05', file: 'IMG_20271031_130512.jpg', cam: 'Arka kamera', size: '3,0 MB', loc: 'Feriköy' },
];

export const KARE = {
  me: { user: 'ardasezgin.gece', name: 'Arda Sezgin', bio: '🎙️ Gece Yarısı Postası · Radyo Pera 98.7\nher gece 00:00–02:00\nuyuyamayanlara', posts: 388, followers: '61,4 B', following: 220 },
  stories: [
    { user: 'gecekusu_34', color: '#7B6FA0', art: 'street|RADYO PERA|rain', time: '1 sa', caption: 'kapıdayım 🌙 bu gece çıkacaksın', meta: 'Asmalımescit, Beyoğlu · 02:12', ev: 'tuna_story' },
    { user: 'baris.ses', color: '#4F9A8A', art: 'party|MODA|night', time: '2 sa', caption: 'erken paydos 🍻', meta: 'Moda, Kadıköy · 01:52', ev: 'baris_alibi' },
    { user: 'radyopera', color: '#B03A48', art: 'office|ON AIR · 98.7|night', time: '4 sa', caption: 'Gece Yarısı Postası başladı 🎙️', meta: 'Radyo Pera · 00:00' },
  ],
  feed: [
    { user: 'nehir.dinliyor', color: '#5B8FB0', art: 'street|CİHANGİR|rain', loc: 'Cihangir', likes: '214', caption: '01:52. arda şu an "bu gece gökyüzü pırıl pırıl, ay galata\'nın tepesinde" diyor 😂 abi cihangir\'de sağanak var, cama vuruyor. kayıt mı veriyorsunuz yoksa', time: '2 sa önce', ev: 'moon_post', comments: [['gecekusu_34', 'ben de duydum. bu gece başka'], ['lale.k', 'beyoğlu\'nda da yağıyor 🌧️'], ['nehir.dinliyor', 'neyse ses yine güzel 🖤']] },
    { user: 'novafm', color: '#3A6EA5', art: 'party|NOVA FM · ÇOK YAKINDA|night', loc: 'Maslak', likes: '3.880', caption: 'gece yarısı yeni bir ses geliyor. pazartesi.', time: '1 gün önce', comments: [['sevimkara', '👀'], ['baris.ses', '...']] },
    { user: 'cemural', color: '#2F4F6F', art: 'cafe|BEBEK · reklam yemeği|night', loc: 'Bebek', likes: '96', caption: 'yeni sezon, yeni ortaklıklar 🥂', time: '5 sa önce', comments: [] },
  ],
  myGrid: ['office|ON AIR|night', 'street|İSTİKLAL|rain', 'room|plaklar|night', 'group|GYP|night', 'portrait||night|#B03A48', 'cafe', 'street|GALATA|dusk', 'sea||night', 'party|10. YIL|night'],
};

export const VOICE = {
  name: 'Yedek blok · prova',
  date: '11 Kas 2027, 15:58',
  dur: 110,
  ev: 'voice_rehearsal',
  lines: [
    [2, '[stüdyo sessizliği, kulaklık cızırtısı]', 'sfx'],
    [6, 'Sevim (reji): Kayıttayız. Genel konuş, tarih verme.', 'v1'],
    [12, 'Arda: Saat biri kırk geçiyor İstanbul. Uyuyamayanlar buradaysa, ben de buradayım.', 'v2'],
    [22, 'Arda: Bu gece gökyüzü pırıl pırıl. Ay tam Galata\'nın tepesinde, camdan görüyorum.', 'v2'],
    [33, 'Arda: Beyoğlu sakin, sokaklar kupkuru, Asmalımescit\'te bir kedi yürüyor...', 'v2'],
    [45, '[şarkı girişi]', 'sfx'],
    [70, 'Arda: ...ve böylece bu geceyi de kapatıyoruz. İyi geceler İstanbul.', 'v2'],
    [80, 'Sevim (reji): Tamam, süper. Her geceye uyar bu.', 'v1'],
    [88, 'Arda: Neden "biri kırk" dedirttin bana?', 'v2'],
    [95, 'Sevim (reji): Cuma geç kalırsan tam oradan gireriz. Sen merak etme.', 'v1'],
    [105, '[kayıt durduruluyor]', 'sfx'],
  ],
};

export const VOICE_OTHERS = [["Jenerik fikri · ıslık", "2 Kas 2027 · 03:10", 22], ["Annemin dolma tarifi 😄", "24 Eki 2027 · 14:02", 140]];

export const NOTIF_HISTORY = [
  { app: 'Kare', who: 'gecekusu_34', text: 'bir hikâye paylaştı', time: '02:12' },
  { app: 'Sohbet', who: 'Sevim abla', text: 'çıkıyorum, sen de çok kalma. güzel yayındı 🖤', time: '02:06' },
  { app: 'Sohbet', who: 'Annem', text: 'iyi geceler oğlum', time: '02:01' },
  { app: 'Kare', who: 'gecekusu_34 (mesaj)', text: 'neden yayında ay diyorsun. yağmur yağıyor. sen orada değilsin değil mi', time: '01:54', ev: 'tuna_dm' },
  { app: 'Kare', who: 'nehir.dinliyor', text: 'seni bir gönderide etiketledi', time: '01:52' },
  { app: 'Kare', who: 'gecekusu_34 (mesaj)', text: 'çıkışta bekliyorum 🌙', time: '01:47' },
  { app: 'Telefon', who: '0532 400 77 07', text: 'Cevapsız arama', time: '01:43' },
  { app: 'Sohbet', who: 'Barış 🎚️', text: 'sevim abla erken saldı beni…', time: '01:33' },
  { app: 'Pera Arşiv', who: 'Güvenlik', text: 'Yeni cihazdan giriş yapıldı', time: '23:40' },
];

export const CLOUD = {
  name: 'Pera Arşiv',
  code: '271104',
  album: 'Gece Yarısı Postası · Kasım',
  members: 'Sen, Sevim Kara, Barış Gündoğdu',
  files: ['GYP_1113_0000.mp3', 'GYP_1113_0100.mp3', 'GYP_yedek_1111.wav', 'jenerik_v3.wav'],
  log: [
    { who: 'sevim.k', text: 'GYP_yedek_1111.wav dosyasını kalıcı olarak silmeye çalıştı. Reddedildi: yayına giren dosyalar 1 yıl saklanır.', time: '13 Kas 02:33', dev: 'MacBook · Kurtuluş', ev: 'archive_delete', alert: true },
    { who: 'Otomasyon', text: 'yayını kapattı. Kapanış jeneriği: jenerik_v3.wav', time: '13 Kas 02:00', dev: 'Reji · Stüdyo 2' },
    { who: 'sevim.k', text: 'GYP_yedek_1111.wav dosyasını yayına aldı (01:41:10 – 01:59:40).', time: '13 Kas 01:41', dev: 'Reji · Stüdyo 2', ev: 'playout_log', alert: true },
    { who: 'Sistem', text: 'Stüdyo 1 mikrofonu kapandı.', time: '13 Kas 01:40', dev: 'Stüdyo 1' },
    { who: 'Sen', text: 'yeni cihazdan giriş yaptın (doğrulama kodu ile).', time: '12 Kas 23:40', dev: 'Nova 8' },
    { who: 'Sen', text: 'GYP_yedek_1111.wav yükledin (19 dk 30 sn).', time: '11 Kas 16:22', dev: 'Stüdyo 1' },
  ],
};

export const CONTACTS = [['Annem', '#C27C5B'], ['Barış 🎚️', '#4F9A8A'], ['Cem Ural', '#2F4F6F'], ['Leyla Aksoy · Nova', '#3A6EA5'], ['Plakçı Mehmet', '#8A6E4B'], ['Sevim abla', '#B03A48']];

export const PAIRS = [
  [['moon_post', 'voice_rehearsal'], "01:52'de yayında duyulan cümleler Perşembe öğleden sonraki provadan. Yağmurlu gecede 'ay pırıl pırıl'."],
  [['playout_log', 'backup_request'], "Yedek bloğu kaydetmesini Sevim istedi, 01:41'de yayına da Sevim aldı."],
  [['baris_msg', 'playout_log'], "Sevim 01:30'da Barış'ı gönderdi, 01:41'de bloğu başlattı. Binada Arda'yla yalnızdı."],
  [['baris_alibi', 'baris_fight'], "Barış kırgındı, ama 01:52'de Moda'daydı."],
];

export const TIMELINE = [
  ['13 Kas 01:40', 'Stüdyo 1 mikrofonu kapanıyor', false],
  ['13 Kas 02:00', 'Yayın "iyi geceler İstanbul" ile kapanıyor', true],
  ['13 Kas 02:58', 'Bekçi Arda\'yı plak arşivinde buluyor', false],
];

export const TIPS = {
  p_galata: "Perşembe öğleden sonra. Gökyüzü açık.",
  p_archive: "Rafın en üstünde Altın Mikrofon duruyor. Ağır, yuvarlak tabanlı.",
  voice: "Bu kayıt Perşembe günü yapılmış. Arda hangi saati söylüyor?",
  cloud: "01:40 ile 01:41 arasındaki farka bak.",
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 35, text: "Radyo Pera'nın gece programcısı Arda Sezgin yayından sonra binada ölü bulundu." },
  { id: 'sevim1', kind: 'msg', chat: 'sevim', after: 100, texts: ['arda', 'polis aradı. ne oluyor, kimse bir şey söylemiyor', 'telefonun kimde? açan kişi lütfen beni arasın'] },
  { id: 'r_tuna', kind: 'radio', ev: 'tuna_story', text: "Kapıdaki adamı aldık: Tuna Aksoy. Aylardır Arda'yı takip ediyor. Bekçiyi yukarı yollayan da o. Savcı 'tamam, bu' diyor. Sen ne diyorsun?" },
  { id: 'annem1', kind: 'msg', chat: 'annem', read: 'annem', after: 170, texts: ['oğlum', 'kapıya polisler geldi', 'oğlum bir şey yaz bana'] },
  { id: 'r_playout', kind: 'radio', ev: 'moon_post', text: "Sevim Kara ifadesinde 'yayın bitene kadar reji masasındaydım, Arda mikrofondaydı' diyor. Binlerce kişi duymuş. Bana duyduklarını değil, olanları getir." },
  { id: 'sevim2', kind: 'msg', chat: 'sevim', ev: 'playout_log', afterEvent: 'sevim1', delay: 60, texts: ['arşive biri girmiş, bildirim geldi', 'o kayıtlar teknik, yayıncı olmayan yanlış okur', 'lütfen dokunmayın'] },
];

export const ACCUSE = {
  who: [
    { id: 'sevim', label: 'Sevim Kara' },
    { id: 'cem', label: 'Cem Ural' },
    { id: 'baris', label: 'Barış Gündoğdu' },
    { id: 'tuna', label: 'Tuna Aksoy' },
    { id: 'accident', label: 'Kimse, raf devrildi' },
  ],
  why: [
    { id: 'show', label: 'Programı alıp onu geride bırakarak Nova\'ya geçmesi' },
    { id: 'contract', label: 'Rekabet yasağı ve reklam geliri' },
    { id: 'obsession', label: 'Takıntı ve reddedilme' },
    { id: 'betrayal', label: 'Arkadaşını işsiz bırakması' },
  ],
  answer: { who: 'sevim', why: 'show' },
  claims: [
    { text: "Arda'nın Nova'ya geçeceğinden haberim yoktu. Bilsem otururduk, konuşurduk. On bir yıl beraber çalıştık.", ok: ['sevim_knew'], reply: "Cem söyledi, evet. Yayından bir saat önce. İnanmadım. Arda'dan duymak istedim." },
    { text: "Arda saat ikiye kadar mikrofonun başındaydı. 'İyi geceler İstanbul' dediğini binlerce kişi duydu.", ok: ['moon_post', 'voice_rehearsal'], reply: "Dinleyiciler... her şeye takılır. Belki havayı yanlış söyledi. ...Prova mı? Öyle bir kayıt olduğunu unutmuşum." },
    { text: "Son bölümü ben başlatmadım. Otomasyon kendiliğinden geçer; ben sadece reji masasında oturuyordum.", ok: ['playout_log'], reply: "Arda mikrofonu kapattı, yorgunum dedi. Ben de bloğu açtım. Olur böyle şeyler, dinleyici fark etmez." },
    { text: "Yedek blok kaydetmek Arda'nın fikriydi. Öyle bir dosyayı ben istemedim.", ok: ['backup_request'], reply: "Her ihtimale karşı... Yapımcı her ihtimali düşünür." },
    { text: "Yayından sonra çıktım, eve gittim, uyudum. Arşive de dosyalara da dokunmadım.", ok: ['archive_delete'], reply: "On bir yıl. Adını ben koydum, jeneriğini ben ıslıkla buldum, onun sesini ben kurdum. Sözleşmede bir satır bile değildim. Arşive gel dedim, konuşalım dedim. 'Abla, Nova kendi yapımcısıyla çalışıyor' dedi. Raftaki ödül elimdeydi. Bizim ödülümüz. ...Sonra reji masasına dönüp yayını kapattım. İyi geceler İstanbul." },
  ],
};

export const ENDING = {
  title: "Sevim Kara sabah 08:15'te Kurtuluş'taki evinde gözaltına alındı.",
  paras: [
    "Yedek bloğun neden 'saat biri kırk geçiyor' diye başladığını sordular. 'Arda öyle istedi' dedi. Provayı dinletince sustu.",
    "Gece Yarısı Postası'nı on bir yıl önce beraber kurmuşlardı. Adını o koymuş, jeneriğini o bulmuştu. Nova'nın sözleşmesinde adı yoktu. Arda pazartesi imza atacak, programı alıp onu geride bırakacaktı.",
    "Perşembe günü yedek bloğu kaydettirdi. Cuma gecesi Barış'ı erken gönderdi; 01:40'ta Arda mikrofonu kapatınca bloğu yayına aldı ve onu plak arşivine çağırdı. Altın Mikrofon'la vurdu, rafı üstüne devirdi, reji masasına dönüp yayını saat ikide kapattı. Binlerce kişi Arda'nın 'iyi geceler İstanbul' dediğini duydu. O sırada Arda yirmi dakikadır ölüydü.",
    "Ertesi gece 00:00'da FM 98.7'de yirmi saniye hiçbir şey çalmadı. Sonra Barış eski bir kaydı açtı: Arda'nın ilk yayını, 4 Ekim 2016. \"Uyuyamayanlar buradaysa, ben de buradayım.\"",
  ],
  art: 'street|ASMALIMESCİT|rain', credit: 'Radyo Pera · FM 98.7',
  motive: "Sevim'i doğru buldun ama sebebi yanlış kurdun. Avukatı 'anlık öfke, yıllanmış bir dostluk' dedi; plan dosyaya hiç girmedi.",
  weak: "Sevim'in yalanlarını çürütemedin. Binlerce tanık Arda'yı saat ikide duymuştu; avukatı bunu tekrarlamakla yetindi.",
  wrong: {
    cem: "Cem Ural tehditkâr bir patrondu. Ama o gece Bebek'te reklamcılarla yemekteydi; restoranın hesabı 02:24'te kapandı.",
    baris: "Barış kırgındı ama 01:30'da binadan çıktı, 01:52'de Moda'daydı. Sevim'in onu neden erken gönderdiğini ilk anlayan da o oldu.",
    tuna: "Tuna Aksoy ürkütücü bir hayrandı ve kapıda bekledi. Ama kapı kamerası onu hiç içeri girerken göstermedi. Bekçiyi yukarı yollayan oydu.",
    accident: "Dosya 'raf devrildi' diye kapandı. Nova programı yeni bir sunucuyla kurmaya karar verdi. Yapımcı olarak Sevim Kara'yı aradılar.",
  },
};
