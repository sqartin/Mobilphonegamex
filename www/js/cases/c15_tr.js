// "Villa": vaka verisi (Bölüm 15, 2. sezon).

export const META = { title: 'Villa', place: 'Gündoğan, Bodrum', season: 2 };

export const CASE = {
  id: 15,
  fileNo: '2027/0207',
  owner: 'Lara Demirel',
  tagline: '2,4 milyon takipçi doğum gününü kutladı. Sabah Lara havuzdaydı.',
  briefing: [
    "\"yarın 12:00 canlı. herkes her şeyi öğrenecek. #gerçekler\" Lara Demirel bunu gece 00:40'ta paylaştı. Bir saat sonra hikâye silinmişti.",
    "7 Şubat, 07:20. Bodrum, Gündoğan, Villa Mavi. Asistanı Ceren, Lara'yı ısıtmalı havuzun dibinde buldu. Önceki gece villada Lara'nın 27. yaş günü partisi vardı.",
    'Kanında alkol var, herkes "sarhoştu, düştü" diyor. Ama omuzlarında morluklar var ve hesabındaki o hikâyeyi kimin sildiğini kimse bilmiyor.',
  ],
  radio: 'Sosyal medya bizden hızlı. Bir saattir haber sitelerinde "trajik kaza" yazıyor. Telefonu açtıysan Kare\'ye bak; bu kız hayatını orada yaşıyordu.',
  phone: 'Havuz başındaki şezlongun üstünde, ıslak bir havlunun altında bulundu. Şarjı %22. Altı haneli PIN ile kilitli.',
  pinHints: ['Altı hane. Lara doğum gününün gecesinde öldü. Kaç yaşına girdiğini biliyorsun.', 'Doğum tarihi gün, ay, yılın son iki hanesi: 06.02.2000.'],
  date: 'Pazar, 7 Şubat', dateShort: 'Paz 7 Şubat', clock: '08:50', battery: 22,
  rain: false, wifi: 'VillaMavi_Guest', device: 'Nova 8 Pro',
  weather: { temp: '12°', place: 'Bodrum, açık', city: 'Bodrum', now: 'Açık · Hissedilen 10°', desc: 'Güneşli, rüzgâr hafif', note: 'Yarımadada son yağış 2 Şubat Salı. O günden beri gökyüzü açık; dün gece yıldızlı ve rüzgârsızdı.' },
  map: { street: 'Gündoğan Cd.', water: 'Gündoğan Koyu' },
  lock: [
    ['Annem', 'kızım ararım dedin aramadın 🙂', '08:30'],
    ['Kaan Ural (4)', 'lara?', '07:48'],
    ['Ceren 🌸 (3)', 'lara?? şimdi gördüm mesajları', '07:12'],
    ['Kare', '12.408 yeni bildirim', '08:44'],
  ],
  question: "Lara Demirel'in ölümünden kim sorumlu?",
  room: 'Sorgu odası · Bodrum Emniyet · 12:10',
  victim: {
    name: 'Lara Demirel', age: 27, job: 'Sosyal medya fenomeni (@laradmrl, 2,4 milyon takipçi)',
    facts: [
      ['Adres', 'Villa Mavi, Gündoğan Cd. No:31, Bodrum'],
      ['Bulunduğu', '7 Şubat 07:20, ısıtmalı havuzun dibinde'],
      ['Olay gecesi', "Villada kendi doğum günü partisi. Pastadaki mumlar: 2 ve 7. Parti 6 Şubat'ta, tam gününde yapıldı."],
      ['Menajeri', 'Kaan Ural, Ural Dijital (2022\'den beri)'],
    ],
    coroner: 'Ölüm 01:00 ile 02:00 arası. Boğulma. Kanında 1,1 promil alkol. Sol bileğinde ve iki omzunun önünde taze, parmak şeklinde morluklar: biri onu sıkıca tutmuş. Tırnaklarının altında lacivert bir kumaş lifi.',
    lockType: 'pin',
    pin: '060200',
  },
  suspects: [
    { id: 'kaan', name: 'Kaan Ural', role: 'Menajeri, Ural Dijital', note: "Partiden 23:30'da çıkıp Yalıkavak'taki oteline döndüğünü söylüyor. Haberi alınca villaya ilk gelen o oldu, gözleri kıpkırmızıydı.", color: '#2F3A5F' },
    { id: 'batu', name: 'Batu Karaca', role: 'Eski sevgilisi, DJ', note: 'Partide Lara\'yla bahçede herkesin önünde kavga etti. Giderken "bu iş burda bitmedi" diye yazdı.', color: '#C9455B' },
    { id: 'ceren', name: 'Ceren Toprak', role: 'Asistanı', note: "Lara'nın şifrelerini bildiğini söyleyen tek kişi. Üç aydır maaş alamamış. Cesedi sabah o buldu.", color: '#D4A23C' },
  ],
};

export const EVIDENCE = {
  boost_mail:     { title: 'BoostPanel faturası: @laradmrl için 250.000 takipçi', time: '31 Oca 16:02', note: 'Ödeyen: Ural Dijital kurumsal kartı. Lara\'nın takipçileri onun haberi olmadan satın alınıyordu.', app: 'E-posta', key: true },
  script_note:    { title: 'Not: "canlı · 7 şubat 12:00"', time: '6 Şub 18:40', note: 'Lara canlı yayında sahte takipçileri, sahte raporları ve menajerinin adını açıklayacaktı.', app: 'Notlar', key: true },
  brand_mail:     { title: 'Lumi Kozmetik: raporlar denetimde', time: '5 Şub 10:12', note: 'Markalar şüphelenmeye başlamış. Sahte raporlar çıkarsa dava Ural Dijital\'e açılır.', app: 'E-posta' },
  kaan_panic:     { title: 'Kaan: "sil şunu. beni de batırırsın kendini de"', time: '7 Şub 00:46', note: 'Hikâyeden altı dakika sonra. Sonra "sabah konuşuruz" diyor.', app: 'Sohbet', key: true },
  ceren_repost:   { title: "Ceren, Lara'nın silinen hikâyesini paylaşmış", time: '7 Şub 00:42', note: '"yarın 12:00 canlı. herkes her şeyi öğrenecek." Orijinali Lara\'nın hesabından silinmiş; kopyası Ceren\'de kalmış.', app: 'Kare' },
  car_photo:      { title: 'Gece 01:04, villanın önünde siyah araç', time: '7 Şub 01:04', note: 'Lara üst kattan fotoğraflamış. Plaka 48 KU 707.', app: 'Galeri', key: true },
  kaan_car_post:  { title: "Kaan'ın gönderisi: 48 KU 707", time: '12 Oca 13:20', note: '"ofisin yeni bebeği." Villanın önündeki araba Kaan\'ın.', app: 'Kare' },
  kaan_back:      { title: 'Lara: "kaan geri geldi 🙄"', time: '7 Şub 01:05', note: 'Kaan 23:30\'da gitmiş ve "sabah konuşuruz" demişti. 01:05\'te kapıda.', app: 'Sohbet', key: true },
  lara_last:      { title: 'Lara: "telefonumu istiyor. vermiyorum"', time: '7 Şub 01:21', note: 'Son mesajı. Canlı yayından vazgeçmemiş; Kaan\'la hiçbir şekilde barışmamış.', app: 'Sohbet', key: true },
  rain_story:     { title: "Kaan'ın hikâyesi: otel odası, 01:33", time: '7 Şub 01:33', note: 'Pencerede yağmur var. Bodrum\'a 2 Şubat\'tan beri tek damla yağmur düşmedi. Fotoğraf o geceye ait değil.', app: 'Kare', key: true },
  kaan_old_post:  { title: 'Kaan\'ın 2 Şubat gönderisi: aynı oda, aynı yağmur', time: '2 Şub 16:05', note: 'Gece paylaştığı "otel" hikâyesi beş gün önceki fotoğraf.', app: 'Kare' },
  login_notif:    { title: "Kare: \"Kaan'ın iPhone'u\" ile giriş, hikâye silindi", time: '7 Şub 01:29', note: '01:29\'da Lara\'nın hesabına Kaan\'ın telefonundan girilmiş, 01:31\'de canlı yayın duyurusu silinmiş. Ölüm saatinin tam ortası.', app: 'Ayarlar', key: true },
  batu_fight:     { title: 'Batu: "bu iş burda bitmedi lara"', time: '6 Şub 23:02', note: 'Kavgadan sonra yazmış. Öfkeli ama tek başına bir şey kanıtlamaz.', app: 'Sohbet' },
  batu_alibi:     { title: "Batu'nun hikâyesi: Gümbet'te sahnede, 01:20", time: '7 Şub 01:20', note: 'Ölüm saatinde Batu, villadan 20 km ötede, kulüpte çalıyordu.', app: 'Kare', alibi: 'batu' },
  ceren_debt:     { title: 'Ceren: "dm\'lerin bende, unutma"', time: '3 Şub 14:40', note: 'Ceren üç aydır maaş alamamış ve öfkeli. Ama kimseye bir şey sızdırmamış.', app: 'Sohbet' },
};

export const HINTS = [
  'Şifre altı haneli. Lara doğum gününün gecesinde öldü; dosyada kaç yaşına girdiği yazıyor. Gün, ay, yıl.',
  'Kaan\'la sohbeti oku: gece 00:40\'tan sonra neler yazılmış?',
  'Lara\'nın kendi hikâyesi hesabında yok. Ama biri onu paylaşmıştı: Kare\'deki hikâyelere bak.',
  'Galerideki gece fotoğrafına bak. Plakayı Kare\'de bir yerde gördün mü?',
  'Lara son mesajlarını kime yazdı? Ceren\'le sohbetin sonuna in.',
  'Kaan\'ın 01:33 hikâyesine dikkatli bak, sonra hava durumundaki notu oku.',
  'Hikâyeyi kim sildi? Kare\'nin giriş bildirimleri telefonda kaldı: Ayarlar > Bildirimler.',
];

export const CHATS = [
  {
    id: 'kaan', name: 'Kaan Ural', initials: 'K', color: '#2F3A5F', last: '07:48', unread: 4,
    status: 'son görülme 08:31',
    days: [
      { day: '31 Ocak', msgs: [
        ['me', 'boostpanel diye bir fatura geldi. benim hesap için. kartta ural dijital yazıyor', '16:30', { ev: 'boost_mail' }],
        ['them', 'lara takılma, standart büyüme hizmeti. sektörde herkes yapıyor', '16:41'],
        ['me', '1,1 milyon kaan. analize baktım. takipçilerimin neredeyse yarısı bot', '16:44'],
        ['me', 'lumi\'ye, mavi bank\'a giden raporlar ne o zaman', '16:44'],
        ['them', 'telefonda olmaz. yüz yüze konuşuruz', '16:52'],
      ]},
      { day: '6 Şubat', msgs: [
        ['them', 'iyi ki doğdun yıldızım 🎂⭐ bu sene senin senen', '00:03'],
        ['me', 'görüşürüz akşam', '11:20'],
        ['them', 'çıktım. yarın 11de konuşalım. sakın bir şey yapma lütfen', '23:34'],
      ]},
      { day: '7 Şubat', msgs: [
        ['them', 'lara ne yapıyorsun', '00:44'],
        ['them', 'sil şunu. hemen. beni de batırırsın kendini de', '00:46', { ev: 'kaan_panic' }],
        ['me', 'silmiyorum. yarın 12de her şeyi anlatacağım. senin adınla', '00:47'],
        ['them', 'tamam. sabah konuşuruz. iyi geceler', '00:52'],
        ['them', 'lara iyi geceler, sabah konuşalım 🙏', '01:40'],
        ['them', 'lara?', '07:48'],
        ['them', 'ceren aradı', '07:49'],
        ['them', 'geliyorum', '07:49'],
      ]},
    ],
  },
  {
    id: 'ceren', name: 'Ceren 🌸', initials: 'C', color: '#D4A23C', last: '07:12', unread: 3,
    status: 'son görülme 07:30',
    days: [
      { day: '3 Şubat', msgs: [
        ['them', 'lara 3 aydır maaş yok', '14:38'],
        ['them', 'ben de kira ödüyorum biliyorsun', '14:39'],
        ['them', "dm'lerin bende, unutma", '14:40', { ev: 'ceren_debt' }],
        ['me', 'tehdit mi ediyorsun beni', '14:52'],
        ['them', 'hayır ya şaka yaptım. pardon. sadece paramı istiyorum', '14:53'],
        ['me', 'kaan ödemiyor ceren. bu da ayrı bir konu. pazar konuşacağız hepsini', '15:10'],
      ]},
      { day: '6 Şubat', msgs: [
        ['them', 'ben çıkıyorum, bulaşıkçılar sabah 9da gelir. iyi geceler doğum günü kızı 🎂', '23:52'],
        ['me', '❤️ sağ ol her şey için', '23:53'],
      ]},
      { day: '7 Şubat', msgs: [
        ['them', '😳 ne oluyor lara', '00:43'],
        ['me', 'kaan geri geldi 🙄 kapıda. "sabah konuşuruz" demişti', '01:05', { ev: 'kaan_back' }],
        ['me', 'uyuma. bitince ararım', '01:06'],
        ['me', 'telefonumu istiyor. vermiyorum. sabah 12de canlıdayım ne olursa olsun', '01:21', { ev: 'lara_last' }],
        ['them', 'lara?? şimdi gördüm mesajları', '07:12'],
        ['them', 'kaan mı geldi? neden aramadın', '07:12'],
        ['them', 'geliyorum', '07:13'],
      ]},
    ],
  },
  {
    id: 'batu', name: 'Batu', initials: 'B', color: '#C9455B', last: '23:02', unread: 0,
    status: 'son görülme 03:41',
    days: [
      { day: '6 Şubat', msgs: [
        ['them', 'mutlu yıllar', '00:00'],
        ['them', 'gelebilir miyim akşam. 5 dk. hediyeni vereyim', '19:40'],
        ['me', 'gel ama sahne yapma batu', '19:52'],
        ['them', 'beni herkesin önünde rezil ettin', '22:58'],
        ['them', 'bu iş burda bitmedi lara', '23:02', { ev: 'batu_fight' }],
      ]},
    ],
  },
  {
    id: 'parti', name: 'Lara 27 🎂', initials: '27', color: '#9B5D8C', last: '23:31', unread: 0, group: true,
    status: 'Kaan, Ceren, Selin, Mert, Ece K., +18',
    days: [
      { day: '6 Şubat', msgs: [
        ['Ceren', 'villa mavi, 21:00. mayonuzu alın havuz ısıtmalı 🔥', '12:00'],
        ['Mert', 'batu ile lara bahçede kavga ediyor 😬', '22:41'],
        ['Selin', 'batu gitti, rahat olun', '22:55'],
        ['Kaan', 'arkadaşlar ben kaçıyorum, yarın erken toplantı. iyi ki doğdun lara ⭐', '23:29'],
        ['Mert', 'kaan gitti parti bitti mi 😂', '23:31'],
      ]},
    ],
  },
  {
    id: 'anne', name: 'Annem', initials: 'A', color: '#7FA7C9', last: '08:30', unread: 1,
    status: 'son görülme 08:30',
    days: [
      { day: '6 Şubat', msgs: [
        ['them', 'doğum günün kutlu olsun kızım 🎂 27 yaş! seni doğurduğum gece de böyle soğuktu', '00:01'],
        ['me', 'annecim ❤️ akşam parti var, yarın ararım', '10:14'],
        ['them', 'üşütme. havuza girme bu soğukta', '10:15'],
      ]},
      { day: '7 Şubat', msgs: [
        ['them', 'kızım ararım dedin aramadın 🙂', '08:30'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Ceren 🌸', type: 'missed', time: '07:14', day: 'Bugün' },
  { name: 'Ceren 🌸', type: 'missed', time: '07:13', day: 'Bugün' },
  { name: 'Kaan Ural', type: 'missed', time: '00:45', day: 'Bugün' },
  { name: 'Kaan Ural', type: 'missed', time: '00:44', day: 'Bugün' },
  { name: 'Annem', type: 'in', time: '10:16', day: 'Dün', dur: '14 dk' },
  { name: 'Lumi Kozmetik', type: 'in', time: '10:30', day: '5 Şub', dur: '6 dk' },
];

export const MAILS = [
  {
    id: 'm1', from: 'BoostPanel', addr: 'billing@boostpanel.io', subject: 'Faturanız: Sipariş #88412', time: '16:02', date: '31 Oca', unread: false, ev: 'boost_mail',
    body: [
      'Siparişiniz için teşekkürler.',
      'Hizmet: Premium Takipçi · 250.000 adet · "doğal görünümlü" dağıtım (30 gün)\nHesap: @laradmrl\nTutar: 38.500 TL',
      'Ödeme yöntemi: Kurumsal kart •••• 4410 (URAL DIJITAL AJANS LTD)',
      'Bu hesap için önceki siparişler: 4 (toplam 850.000 adet).',
    ],
  },
  {
    id: 'm2', from: 'Lumi Kozmetik', addr: 'pazarlama@lumikozmetik.com', subject: 'Ocak kampanyası raporları hakkında', time: '10:12', date: '5 Şub', unread: false, ev: 'brand_mail',
    body: [
      'Lara Hanım merhaba,',
      'Ajansınızın ilettiği etkileşim raporlarıyla kendi ölçümlerimiz arasında ciddi farklar gördük. Raporlar bağımsız bir denetim firmasına gönderildi.',
      'Sonuçlanana kadar Mart kampanyasını askıya alıyoruz. Bu konuda doğrudan sizinle görüşmek isteriz.',
    ],
  },
  {
    id: 'm3', from: 'Kare', addr: 'guvenlik@kare.app', subject: 'Hesabına yeni bir cihazdan giriş yapıldı', time: '01:29', date: '7 Şub', unread: true, ev: 'login_notif',
    body: [
      '@laradmrl hesabına yeni bir cihazdan giriş yapıldı.',
      "Cihaz: Kaan'ın iPhone'u\nKonum: Bodrum, Muğla (yaklaşık)\nSaat: 7 Şubat 01:29",
      'Bu sen değilsen şifreni hemen değiştir.',
    ],
  },
  {
    id: 'm4', from: 'Villa Mavi Kiralama', addr: 'rezervasyon@villamavi.com', subject: 'Rezervasyon onayı', time: '09:00', date: '20 Oca', unread: false,
    body: ['5–9 Şubat tarihleri için Villa Mavi rezervasyonunuz onaylandı. Havuz ısıtması 26°C olarak ayarlanacaktır.', 'Fatura: Ural Dijital Ajans Ltd.'],
  },
];

export const SMS = [
  { from: 'Kare', text: 'Kare doğrulama kodun: 551203. Bu kodu kimseyle paylaşma.', time: '7 Şub 01:28' },
  { from: 'Mavi Bank', text: 'Hesabınıza 12.000,00 TL gelen EFT: URAL DIJITAL AJANS. Açıklama: ocak avans', time: '2 Şub' },
  { from: 'Kargo', text: 'Lumi Kozmetik gönderiniz teslim edildi.', time: '29 Oca' },
];

export const NOTES = [
  { id: 'n1', title: 'canlı · 7 şubat 12:00', date: '6 Şub 18:40', ev: 'script_note', body: 'ilk cümle: sizi kandırdım. bilmeden ama kandırdım.\n- 2,4 milyonun 1,1 milyonu bot. ben almadım, menajerim aldı (kaan ural, ural dijital). faturalar bende\n- lumi, mavi bank ve 12 markaya şişirilmiş rapor gitti\n- ural dijital\'in diğer 14 hesabı da aynı panelden\n- özür. markalara para iadesi\n- ağlama lara. ağlama.' },
  { id: 'n2', title: 'doğum günü', date: '1 Şub', body: 'pasta: fıstıklı, mumlar 2 ve 7\nbatu\'yu çağırma??\nannemi ara\nceren\'in maaşı!!!' },
  { id: 'n3', title: 'içerik takvimi', date: '25 Oca', body: 'pzt lumi serum\nçrş mavi bank reels\ncuma bodrum vlog\nkaan: "rakamları ben hallederim"' },
];

export const PHOTOS = [
  { id: 'p_car', art: 'car|48 KU 707|night|#1E1E1E', date: '7 Şub 2027', time: '01:04', file: 'IMG_20270207_010422.jpg', cam: 'Arka kamera · Gece modu', size: '2,0 MB', loc: 'Villa Mavi, Gündoğan', ev: 'car_photo' },
  { id: 'p_cake', art: 'party|27 🎂|night', date: '6 Şub 2027', time: '22:15', file: 'IMG_20270206_221530.jpg', cam: 'Arka kamera', size: '3,3 MB', loc: 'Villa Mavi, Gündoğan' },
  { id: 'p_pool', art: 'pool|Villa Mavi|night', date: '6 Şub 2027', time: '21:08', file: 'IMG_20270206_210801.jpg', cam: 'Arka kamera', size: '3,9 MB', loc: 'Villa Mavi, Gündoğan' },
  { id: 'p_stats', art: 'screenshot|takipçi analizi · gerçek: 1,3 Mn · bot: 1,1 Mn · şüpheli oran %46', date: '30 Oca 2027', time: '23:10', file: 'Screenshot_20270130_231004.png', cam: 'Ekran görüntüsü', size: '0,6 MB', loc: 'Bodrum', ev: 'boost_mail' },
  { id: 'p_rain', art: 'street|BODRUM KALESİ|rain', date: '2 Şub 2027', time: '15:30', file: 'IMG_20270202_153012.jpg', cam: 'Arka kamera', size: '2,8 MB', loc: 'Bodrum merkez' },
  { id: 'p_mom', art: 'portrait|annemle|day|#7FA7C9', date: '24 Ara 2026', time: '13:02', file: 'IMG_20261224_130244.jpg', cam: 'Ön kamera', size: '2,2 MB', loc: 'Eskişehir' },
];

export const KARE = {
  me: { user: 'laradmrl', name: 'Lara Demirel', bio: 'bodrum ☀️ güzellik · seyahat\niş birlikleri: kaan@uraldijital.com', posts: 1204, followers: '2,4 Mn', following: 318 },
  stories: [
    { user: 'kaan.ural', color: '#2F3A5F', art: 'room|dosyalar bitmiyor|rain', time: '7 sa', caption: 'otelde gece mesaisi. ajans hayatı 💻', meta: 'Yalıkavak Marina Hotel · 01:33', ev: 'rain_story' },
    { user: 'batu.karaca', color: '#C9455B', art: 'party|DJ BATU|night', time: '7 sa', caption: 'kafayı dağıtmanın tek yolu', meta: 'Club Halikarnas, Gümbet · 01:20', ev: 'batu_alibi' },
    { user: 'ceren.toprak', color: '#D4A23C', art: 'screenshot|laradmrl · yarın 12:00 canlı · herkes her şeyi öğrenecek · #gerçekler', time: '8 sa', caption: '😳 @laradmrl', meta: "@laradmrl'in hikâyesini paylaştı · 00:42", ev: 'ceren_repost' },
    { user: 'lumikozmetik', color: '#E3A1B5', art: 'bottle|Lumi Serum·30 ml', time: '1 g', caption: 'yeni serumumuz raflarda ✨', meta: 'Sponsorlu' },
  ],
  feed: [
    { user: 'laradmrl', color: '#9B5D8C', art: 'party|27|night', loc: 'Villa Mavi', likes: '182.403', caption: '27 🎂 iyi ki varsınız', time: '10 saat önce', comments: [['user83920147', 'Nice pic 🔥🔥'], ['user83920148', 'Nice pic 🔥🔥'], ['user83920151', 'Amazing 😍😍'], ['ceren.toprak', 'doğum günü kızı ❤️']] },
    { user: 'kaan.ural', color: '#2F3A5F', art: 'room|Yalıkavak Marina|rain', loc: 'Yalıkavak Marina Hotel', likes: '1.204', caption: 'yağmurda dosya maratonu ☔ #uraldijital', time: '2 Şubat', ev: 'kaan_old_post', comments: [['laradmrl', 'çalış çalış 😂']] },
    { user: 'kaan.ural', color: '#2F3A5F', art: 'car|48 KU 707|day|#1E1E1E', loc: 'Bodrum', likes: '2.381', caption: 'ofisin yeni bebeği 🖤 #uraldijital', time: '12 Ocak', ev: 'kaan_car_post', comments: [['batu.karaca', 'bot takipçiler iyi para getiriyor demek 😉'], ['kaan.ural', '@batu.karaca 🙂']] },
    { user: 'batu.karaca', color: '#C9455B', art: 'party|CLUB HALİKARNAS · CMT 01:00|night', loc: 'Gümbet', likes: '3.880', caption: 'bu cumartesi 01:00 – 03:30 bendeyiz 🎧', time: '4 gün önce', comments: [] },
  ],
  myGrid: ['party|27|night', 'pool||day', 'sea||dusk', 'bottle|Lumi Serum·30 ml', 'cafe', 'portrait||day|#E3A1B5', 'sea||day', 'street|BODRUM|dusk', 'pool||night'],
};

export const NOTIF_HISTORY = [
  { app: 'Sohbet', who: 'Annem', text: 'kızım ararım dedin aramadın 🙂', time: '08:30' },
  { app: 'Sohbet', who: 'Kaan Ural', text: 'lara?', time: '07:48' },
  { app: 'Sohbet', who: 'Ceren 🌸', text: 'lara?? şimdi gördüm mesajları', time: '07:12' },
  { app: 'Sohbet', who: 'Kaan Ural', text: 'lara iyi geceler, sabah konuşalım 🙏', time: '01:40' },
  { app: 'Kare', who: 'kaan.ural', text: 'bir hikâye paylaştı', time: '01:33' },
  { app: 'Kare', who: 'Kare', text: 'Hikâyen kaldırıldı: "yarın 12:00 canlı. herkes her şeyi öğrenecek…"', time: '01:31', ev: 'login_notif' },
  { app: 'Kare', who: 'Kare', text: "Hesabına yeni bir cihazdan giriş yapıldı: Kaan'ın iPhone'u · Bodrum", time: '01:29', key: true, ev: 'login_notif' },
  { app: 'Mesajlar', who: 'Kare', text: 'Kare doğrulama kodun: 551203', time: '01:28' },
  { app: 'Kare', who: 'batu.karaca', text: 'bir hikâye paylaştı', time: '01:20' },
  { app: 'Sohbet', who: 'Kaan Ural', text: 'tamam. sabah konuşuruz. iyi geceler', time: '00:52' },
  { app: 'Sohbet', who: 'Kaan Ural', text: 'sil şunu. hemen. beni de batırırsın kendini de', time: '00:46' },
  { app: 'Kare', who: 'ceren.toprak', text: 'hikâyeni paylaştı', time: '00:42' },
];

export const CONTACTS = [['Annem', '#7FA7C9'], ['Ceren 🌸', '#D4A23C'], ['Kaan Ural', '#2F3A5F'], ['Batu', '#C9455B'], ['Lumi Kozmetik', '#E3A1B5']];

export const PAIRS = [
  [['car_photo', 'kaan_car_post'], 'Gece 01:04\'te villanın önündeki siyah araba, Kaan\'ın arabası.'],
  [['rain_story', 'kaan_old_post'], 'Kaan\'ın "otelde gece mesaisi" hikâyesi, 2 Şubat\'taki yağmurlu fotoğrafın aynısı.'],
  [['login_notif', 'kaan_panic'], 'Kaan hikâyeyi silmesini istedi; Lara silmedi. 01:31\'de Kaan kendi telefonundan girip sildi.'],
  [['boost_mail', 'script_note'], 'Takipçileri Kaan satın alıyordu ve Lara bunu canlı yayında söyleyecekti.'],
  [['batu_fight', 'batu_alibi'], 'Batu öfkeliydi ama ölüm saatinde 20 km ötede, sahnedeydi.'],
];

export const TIMELINE = [
  ['6 Şub 23:30', 'Kaan partiden ayrılıyor', false],
  ['7 Şub 00:40', 'Lara canlı yayın duyurusunu paylaşıyor', false],
  ['7 Şub 01:00', 'Adli tıp: ölüm saati 01:00 – 02:00', true],
  ['7 Şub 07:20', 'Ceren cesedi buluyor', false],
];

export const TIPS = {
  p_car: '01:04. Lara bunu üst kattaki odasından çekmiş. Plakayı yakınlaştır.',
  p_stats: 'Lara bunu 30 Ocak gecesi kaydetmiş, faturadan bir gün önce.',
  p_rain: 'Bodrum\'a o hafta yağmur yağan tek gün.',
  notif: '01:29 ve 01:31. Ölüm saatinin tam ortası. Giriş hangi cihazdan yapılmış?',
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 30, title: 'Son dakika', text: 'Fenomen Lara Demirel, Bodrum\'daki villasının havuzunda ölü bulundu. Doğum gününün ertesi sabahı…' },
  { id: 'kaan1', kind: 'msg', chat: 'kaan', after: 95, texts: ['telefon sizde mi', 'hesabına sabahtan beri binlerce yorum geliyor, ajans olarak bir açıklama yapmamız lazım', 'şifresini verebilir misiniz? sadece taziye paylaşımı için'] },
  { id: 'ceren1', kind: 'msg', chat: 'ceren', ev: 'login_notif', texts: ["kaan'ın iphone'u mu??", 'şifreyi geçen ay "ajans paneli için" istemişti', 'ben verdim. benim yüzümden mi'] },
  { id: 'r_batu', kind: 'radio', ev: 'batu_alibi', text: 'Batu Karaca\'nın seti doğrulandı. 01:00 – 03:30 arası sahnedeymiş, yüzlerce telefon kaydı var. Kızgın eski sevgili bizim adamımız değil.' },
  { id: 'r_hotel', kind: 'radio', ev: 'rain_story', text: 'Yalıkavak\'taki oteli aradık. Kaan Ural odasına gece 02:10\'da girmiş. Kendisi bize 23:45 dedi.' },
  { id: 'news2', kind: 'news', count: 8, title: 'Magazin', text: 'Lumi Kozmetik, Ural Dijital ajansıyla bütün iş birliklerini askıya aldı. Sebep: "raporlardaki tutarsızlıklar".' },
];

export const ACCUSE = {
  who: [
    { id: 'kaan', label: 'Kaan Ural' },
    { id: 'batu', label: 'Batu Karaca' },
    { id: 'ceren', label: 'Ceren Toprak' },
    { id: 'accident', label: 'Kimse, sarhoştu ve düştü' },
  ],
  why: [
    { id: 'followers', label: 'Sahte takipçi düzeninin ortaya çıkması' },
    { id: 'jealousy', label: 'Kıskançlık, ayrılık' },
    { id: 'salary', label: 'Ödenmeyen maaş, şantaj' },
    { id: 'contract', label: 'Sponsorluk sözleşmesi, komisyon' },
  ],
  answer: { who: 'kaan', why: 'followers' },
  claims: [
    { text: "Partiden 23:30'da çıktım. Yalıkavak'taki otelime döndüm, sabaha kadar odada çalıştım. Hikâyemde de var, bakın.", ok: ['car_photo', 'kaan_back', 'rain_story'], reply: 'Bir… bir dakikalığına uğradım. Konuşmak için. Sonra otele döndüm, gerçekten.' },
    { text: 'O takipçileri ben almadım. Lara her şeyi biliyordu, kendisi istedi. Şimdi ölünce her şey menajerin suçu oluyor.', ok: ['boost_mail', 'script_note'], reply: 'Sektör böyle. Herkes alıyor. Ben onu büyüttüm. O rakamlarla iş aldık, ikimiz de kazandık. Kimse zarar görmedi.' },
    { text: "Lara'nın Kare hesabına benim girişim yok. Şifreleri Ceren tutardı. O hikâyeyi kim sildiyse Ceren'e sorun.", ok: ['login_notif'], reply: 'Hikâyeyi sildim, evet. Onu korumak için. Sabah ayılınca bana teşekkür edecekti.' },
    { text: 'Hikâyeyi beraber sildik, barıştık. Ben çıkarken iyiydi, havuz başında şarabını içiyordu.', ok: ['lara_last', 'kaan_panic'], reply: 'Telefonu istedim. Vermedi. Havuzun kenarındaydık… Bileğinden tuttum, çekti, kaydı. Su sıcaktı ama o çok içmişti. Ben… eğilmedim. Bir dakika. Sadece bir dakika bekledim. Sonra telefonumu çıkardım ve hikâyeyi sildim.' },
  ],
};

export const ENDING = {
  title: "Kaan Ural saat 13:05'te tutuklandı.",
  paras: [
    "Saat 12:00'de @laradmrl hesabında canlı yayın yoktu. 2,4 milyon takipçi, onların 1,1 milyonu bot, bir taziye mesajı bekliyordu.",
    'Kaan gece 01:00\'de villaya geri dönmüştü. Lara\'nın telefonunu almak, hikâyeyi sildirmek istedi. Havuz kenarında bileğinden tuttu, Lara suya düştü. Kaan bir dakika bekledi. Sonra kendi telefonundan hesabına girip duyuruyu sildi, otele dönerken eski bir fotoğrafla "gece mesaisi" hikâyesi paylaştı.',
    "Ural Dijital'in on dört müşterisinin hesabında aynı panel çıktı. Markalar dava açtı.",
    'Ceren, Lara\'nın notunu bir hafta sonra kendi hesabından okudu. İlk cümle şuydu: "Sizi kandırdım. Bilmeden ama kandırdım."',
  ],
  art: 'pool|Villa Mavi|dusk', credit: '@laradmrl · 06.02.2000 – 07.02.2027',
  motive: 'Kaan\'ı buldun ama sebebi yanlış kurdun. Avukatı "kıskanç bir menajer" hikâyesini bir saatte çürüttü; sahte takipçi meselesi dosyaya hiç girmedi.',
  weak: 'Kaan\'ın yalanlarını çürütemedin. "Sarhoştu, ben gittiğimde hayattaydı" dedi. Dosya kaza olarak kapandı.',
  wrong: {
    batu: 'Batu Karaca gözaltına alındı. Ama Lara öldüğünde Gümbet\'te sahnedeydi; yüzlerce kişi çekmişti. Kavgası gerçekti, katil değildi.',
    ceren: 'Ceren Toprak gözaltına alındı. Ama Lara\'nın son mesajları ona gitmişti ve o uyuyordu. Hikâyeyi silen cihaz onun değildi.',
    accident: 'Dosya "alkollü, kazayla boğulma" diye kapandı. Ural Dijital bir taziye paylaştı; altına binlerce "Nice pic 🔥🔥" yorumu geldi.',
  },
};
