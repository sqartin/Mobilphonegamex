// "Fidye": bölüm 22 vaka verisi (3. sezon).

export const META = { title: 'Fidye', place: 'Çankaya, Ankara', season: 3 };

export const CASE = {
  id: 22,
  fileNo: '2027/0209',
  owner: 'Tolga Ateş',
  tagline: "Hastane üç gündür fidye yazılımının elinde. Sistem yöneticisi, kendi sistem odasında, dışarıdan kilitlenmiş bir kapının arkasında öldü.",
  briefing: [
    "9 Şubat, 01:50. Çankaya Kent Hastanesi, B Blok bodrum. Dışarıda kar, içeride hâlâ bir alarm ötüyor.",
    "Tolga Ateş, 38, hastanenin bilgi işlem sorumlusu. Söndürme sistemi CO2 boşalttıktan sonra B-1 Sistem Odası'nda bulundu.",
    "Hastane cumartesi gecesinden beri fidye yazılımıyla kilitli. Yönetim 'teknik arıza' diyor. Kapı dışarıdan kilitlenmiş, düğmeye dışarıdan basılmış.",
  ],
  radio: "Yönetim basın açıklamasını yazmış bile: 'teknik arıza'. Ben kapıyı dışarıdan kimin kilitlediğini merak ediyorum. Telefon açılınca bana kim yalan söylüyor, onu bul.",
  phone: "Sistem odasının kapısının dibinde, yerde bulundu. Kılıfının arkasında katlanmış sarı bir yapışkan not var. Altı haneli PIN ile kilitli.",
  pinHints: [
    "Notun üstündeki sayı onaltılık (hex). Onluk tabana çevir: sağdan sola her hane 1, 16, 256, 4096, 65536 ile çarpılır. A=10, F=15.",
    "0x2F9A3 = 2·65536 + 15·4096 + 9·256 + 10·16 + 3 = 194979.",
  ],
  date: "Salı, 9 Şubat", dateShort: "Sal 9 Şub", clock: '02:20', battery: 22,
  rain: false, wifi: 'KentHst_Personel', device: 'Nova 8',
  weather: { temp: '-4°', place: "Çankaya, karlı", city: "Çankaya", now: "Kar · Hissedilen -9°", desc: "Gece boyunca kar, sabaha doğru diniyor", note: "Dün 21:00'den beri kar. Eskişehir yolu açık ama yavaş: gece yarısına doğru Ümitköy'den Çankaya'ya 15–20 dakika." },
  lock: [['Hakan Er (2)', "abi uyudun mu? sabah konuşalım", '00:44'], ['Pınar (3)', "sistem odasının orda alarm çalıyor", '00:08'], ['KBYS Uyarı', "ALARM: B-1 Sistem Odası · CO2", '00:07', 'mail']],
  question: "Tolga Ateş'in ölümünden kim sorumlu?",
  room: 'Sorgu odası · Çankaya Emniyet · 09:10',
  victim: {
    name: 'Tolga Ateş',
    age: 38,
    job: 'Bilgi işlem sorumlusu, Çankaya Kent Hastanesi',
    facts: [
      ["Adres", "Hoşdere Cad. 112/7, Ayrancı, Çankaya"],
      ["Bulunduğu", "9 Şubat 00:31, B Blok bodrum, B-1 Sistem Odası"],
      ["Kılıftaki not", "Kendi el yazısıyla: \"0x2F9A3 · PIN = bunun onluk hali\". Emre Yalçın: \"Abi şifreleri hep hex yazardı, 'okuyan anlamaz' derdi.\""],
    ],
    reportTitle: 'Adli tıp ön raporu',
    coroner: "Ölüm saati 00:07 – 00:30. Bulgular yüksek karbondioksite bağlı boğulmayla uyumlu. Sağ elinin kenarında ve parmak eklemlerinde taze ezikler: içeriden kapıya defalarca vurmuş. Söndürme sistemi kapının dışındaki panelden elle tetiklenmiş.",
    pin: '194979',
    lockType: 'pin',
  },
  suspects: [
    { id: 'hakan', name: 'Hakan Er', role: 'ErTek Bilişim sahibi, hastanenin bilişim tedarikçisi', note: "Saldırıdan beri 'kurtarma' için hastanede. İfadesinde 22:00'de çıktığını, gece Ümitköy'deki ofisinde çalıştığını söyledi.", color: '#4F7FB8' },
    { id: 'selim', name: 'Selim Varol', role: 'Başhekim yardımcısı', note: "Saldırının faturasını Tolga'ya kesmek istiyordu. Dün akşam 'yarın istifanı getir' yazmış.", color: '#9B5D5D' },
    { id: 'emre', name: 'Emre Yalçın', role: "Bilgi işlem teknisyeni, Tolga'nın yardımcısı", note: "Kartlı geçiş kaydına göre 23:49'da sistem odasına onun kartıyla girilmiş. Saldırıyı başlatan e-posta da onun bilgisayarında açılmış.", color: '#C98A2B' },
    { id: 'pinar', name: 'Pınar Ateş', role: 'Ayrı yaşadığı eşi, aynı hastanede hemşire', note: "Velayet davası perşembe. O gece çocuk servisinde nöbetteydi; alarmı ilk duyan ve olay yerine ilk gelen o.", color: '#7A6FB0' },
  ],
};

export const EVIDENCE = {
  ransom_screen: { title: 'Fidye ekranı: 72 saat, 1,8 milyon dolar', time: '6 Şub 03:48', note: 'Şifreleme cumartesi 03:12\'de başlamış. Hastane o günden beri kâğıtla çalışıyor.', app: 'Galeri' },
  offer_pdf:     { title: 'ErTek teklifi saldırıdan 11 saat önce yazılmış', time: '5 Şub 16:20', note: 'PDF\'in özelliklerinde "Oluşturulma: 05.02.2027 16:20". Saldırı 6 Şubat 03:12\'de başladı.', app: 'Galeri', key: true },
  selim_threat:  { title: 'Selim Varol: "yarın istifanızı getirin"', time: '8 Şub 20:47', note: 'Öfkeli ve tehditkâr. Ama Selim\'in derdi suçu birine yıkmak.', app: 'Sohbet' },
  hakan_report:  { title: 'Hakan\'ın raporu: "giriş noktası oltalama e-postası"', time: '7 Şub 11:30', note: 'Suçu Emre\'nin açtığı bir e-postaya bağlıyor. Raporda hiç saat yok.', app: 'E-posta' },
  vpn_log:       { title: 'Tolga\'nın notu: ertek_destek 02:58, e-posta 08:40', time: '6 Şub 02:58', note: 'İçeri ErTek\'in destek hesabıyla, ErTek ofisinin IP\'sinden girilmiş. Emre\'nin e-postası saldırıdan beş buçuk saat SONRA açılmış.', app: 'Notlar', key: true },
  work_order:    { title: 'Servis formu: 15 Ocak güncellemesi, imza H. Er', time: '15 Oca 14:22', note: 'Zararlı dosya 15 Ocak 14:22\'de oluşturulmuş. O saatte sunucuda ErTek\'in "güncellemesi" vardı.', app: 'Galeri', key: true },
  card_lost:     { title: 'Emre: "kartımı hakan abinin çantasının yanına koymuştum"', time: '8 Şub 19:52', note: 'Emre\'nin geçiş kartı akşam toplantısından beri Hakan\'da.', app: 'Sohbet', key: true },
  badge_alert:   { title: 'Mesai dışı geçiş: Emre Yalçın kartı, 23:49', time: '8 Şub 23:49', note: 'Sistem odasına 23:49\'da Emre\'nin kartıyla girilmiş.', app: 'E-posta' },
  emre_alibi:    { title: 'Emre\'nin fotoğrafı: Eryaman halı saha, 23:46', time: '8 Şub 23:46', note: 'Kart okutulmadan üç dakika önce Emre hastaneden 25 km uzakta, Eryaman\'da.', app: 'Galeri', alibi: 'emre' },
  hakan_office:  { title: 'Hakan: "ümitköy\'deyim ofiste"', time: '8 Şub 22:51', note: 'Gece hastanede olmadığını söylüyor.', app: 'Sohbet' },
  deleted_msg:   { title: 'Silinen mesaj: "20 dk\'ya oradayım, kimseye söyleme"', time: '8 Şub 23:24', note: 'Hakan mesajı herkesten silmiş ama bildirim geçmişinde duruyor.', app: 'Ayarlar', key: true },
  wifi_notif:    { title: 'Misafir ağına yeni cihaz: HAKAN-ERTEK-LT', time: '8 Şub 23:41', note: 'Hakan\'ın dizüstü bilgisayarı 23:41\'de hastanenin misafir ağına, B Blok erişim noktasından bağlanmış. Misafir ağı bina dışından çekmez.', app: 'Ayarlar', key: true },
  cloud_delete:  { title: 'Hakan, 00:21\'de log dosyasını silmeye çalıştı, hastane ağından', time: '9 Şub 00:21', note: 'KasaBulut: "vpn_erisim_0206.csv silinemedi, klasör salt okunur." Cihaz KentMisafir ağında. Tolga öldükten sonra hâlâ binada.', app: 'KasaBulut', key: true },
  co2_mail:      { title: 'KBYS: kapı dış panelden kilitlendi, CO2 elle boşaltıldı', time: '9 Şub 00:07', note: '00:06 dış panelden acil kilit, Emre Yalçın kartıyla. 00:07 elle tetik. İçeriden 14 kez açma denemesi. Kaza değil.', app: 'E-posta', key: true },
  voice:         { title: 'Ses kaydı, 00:01', time: '9 Şub 00:01', note: 'Bir adam "yüzde yirmi" teklif ediyor, dosyaları sildirmek istiyor. Tolga reddediyor. Adam çıkıyor; beş dakika sonra kapı kilitleniyor.', app: 'Ses Kaydedici', key: true },
  pinar_custody: { title: 'Pınar: "avukatım haftada dört gece hastanede yattığını söyleyecek"', time: '8 Şub 21:34', note: 'Velayet davası perşembe. Aralarında öfke var.', app: 'Sohbet' },
  pinar_alarm:   { title: 'Pınar 00:08\'de sistem odasının önünde', time: '9 Şub 00:08', note: 'Alarmı duyup yazmış, 00:12\'de güvenliği aramış. Olay yerine en yakın kişi o.', app: 'Sohbet' },
};

export const HINTS = [
  'Altı haneli PIN, kılıftaki notta. 0x ile başlayan sayı onaltılık; onluk tabana çevir.',
  'Sohbet\'te Tolga\'nın o gece Hakan, Emre ve Pınar\'la yazışmalarını oku. Her saati not et.',
  'Kartlı geçiş e-postası Emre\'yi gösteriyor. Emre 23:46\'da neredeydi? Galeride fotoğrafın Bilgi\'sine bak.',
  'Notlar\'da Tolga bir sıra çıkarmış: saldırı mı önce, e-posta mı?',
  'Galerideki ekran görüntüsünde bir PDF\'in oluşturulma tarihi var. Saldırı kaçta başlamıştı?',
  'Silinen bir mesaj ve bir ağ bildirimi: Ayarlar > Bildirimler > Bildirim geçmişi.',
  'KasaBulut doğrulama kodu istiyor. Kod SMS ile gelmişti. Girişlerin hangi ağdan yapıldığına bak.',
  'Ses Kaydedici\'deki kayıt 00:01\'de başlıyor. Adam kaçta çıkıyor, kapı kaçta kilitleniyor?',
];

export const CHATS = [
  {
    id: 'hakan', name: 'Hakan Er', initials: 'HE', color: '#4F7FB8', last: '00:44', unread: 2,
    status: 'son görülme 00:46',
    days: [
      { day: '15 Ocak', msgs: [
        ['them', 'abi güncellemeyi bitirdik, sunucular ayağa kalktı', '16:05'],
        ['me', 'eyvallah. form imzalı mı', '16:07'],
        ['them', 'imzaladım masana bıraktım 👍', '16:08'],
      ]},
      { day: '6 Şubat', msgs: [
        ['them', 'abi haber aldım. yoldayım', '04:02'],
        ['them', 'bizim acil kurtarma ekibi hazır, sabah teklifi yönetime atarım', '04:05'],
        ['me', 'sabah mı? saat dört hakan, daha ne olduğunu bilmiyoruz', '04:09'],
        ['them', 'iş bu abi, hasta bekliyor', '04:10'],
      ]},
      { day: '8 Şubat', msgs: [
        ['me', 'emre kartını toplantıda unutmuş, senin çantanın oraya koymuş. bi bakar mısın', '20:02'],
        ['them', 'bakarım abi', '20:31'],
        ['them', 'ben çıktım bu arada, kar başladı', '22:03'],
        ['them', 'ümitköy\'deyim ofiste, yarınki sunumu hazırlıyorum', '22:51', { ev: 'hakan_office' }],
        ['me', 'vpn kayıtlarını buldum', '23:19'],
        ['me', 'ertek_destek. 6 şubat 02:58. sizin ofisin ip\'si', '23:19'],
        ['me', 'şifreleme 03:12\'de başlamış. emre\'nin maili 08:40\'ta açılmış. senin raporunda sıra ters hakan', '23:20'],
        ['me', 'yarın 9\'da yönetime ve savcılığa vereceğim. önce senden duymak istedim', '23:20'],
        ['me', 'Cevapsız sesli arama', '23:21', { sys: true }],
        ['them', 'abi telefonda olmaz bu', '23:22'],
        ['them', 'neredesin', '23:22'],
        ['me', 'sistem odasındayım. yedekleri dönüyorum', '23:23'],
        ['them', 'Bu mesaj silindi', '23:24', { deleted: true }],
        ['me', 'gel. bekliyorum', '23:25'],
        ['them', 'abi uyudun mu? sabah konuşalım', '00:44'],
        ['them', 'dokuzdan önce bir kahve içelim mi', '00:44'],
      ]},
    ],
  },
  {
    id: 'emre', name: 'Emre', initials: 'E', color: '#C98A2B', last: '23:48', unread: 2,
    status: 'son görülme 23:58',
    days: [
      { day: '6 Şubat', msgs: [
        ['them', 'abi o maili ben açtım galiba', '09:15'],
        ['them', 'hakan abi öyle diyor. kargo maili gibiydi, takip no falan', '09:15'],
        ['me', 'bakıcam emre panik yapma', '09:30'],
      ]},
      { day: '7 Şubat', msgs: [
        ['them', 'abi beni kovacaklar mı', '23:02'],
        ['them', 'annem soruyor ne oldu diye, anlatamıyorum', '23:03'],
        ['me', 'kimse kimseyi kovmuyor. bence sen bi şey yapmadın', '23:10'],
        ['them', 'nasıl yani', '23:10'],
        ['me', 'yarın anlatırım. uyu', '23:11'],
      ]},
      { day: '8 Şubat', msgs: [
        ['them', 'abi kartımı bulamıyorum', '19:50'],
        ['them', 'toplantıda laptopla beraber hakan abinin çantasının yanına koymuştum. o toplarken almış olabilir', '19:52', { ev: 'card_lost' }],
        ['me', 'ona yazdım. yarın alırsın', '20:03'],
        ['them', 'tamam ben halı sahaya geçiyorum, kafam dağılsın biraz', '20:40'],
        ['them', 'kazandık abi 7-5 😎', '23:47'],
        ['them', 'kart hâlâ yok bu arada. hakan abi cevap vermedi', '23:48'],
      ]},
    ],
  },
  {
    id: 'pinar', name: 'Pınar', initials: 'P', color: '#7A6FB0', last: '00:12', unread: 3,
    status: 'son görülme 00:15',
    days: [
      { day: '3 Şubat', msgs: [
        ['them', 'ada cumartesi seninle. 14:00\'te kapıda ol, geçen sefer gibi değil', '18:22'],
        ['me', 'olurum', '18:40'],
      ]},
      { day: '8 Şubat', msgs: [
        ['them', 'perşembe duruşma var. avukatım senin haftada dört gece hastanede yattığını söyleyecek, haberin olsun', '21:34', { ev: 'pinar_custody' }],
        ['me', 'hastane çöktü pınar. hastalar kâğıtla takip ediliyor', '21:41'],
        ['me', 'ada\'yla cumartesi buz pistine gidecektik. söz verdim, onu bozmam', '21:42'],
        ['them', 'hep söz veriyorsun', '21:50'],
        ['them', 'nöbetteyim, çocuk serviste. kar yüzünden yarısı gelmedi', '21:51'],
      ]},
      { day: '9 Şubat', msgs: [
        ['them', 'B blokta bir alarm çalıyor', '00:08'],
        ['them', 'sistem odasının orda alarm çalıyor tolga neredesin', '00:08', { ev: 'pinar_alarm' }],
        ['me', 'Cevapsız sesli arama', '00:09', { sys: true }],
        ['me', 'Cevapsız sesli arama', '00:10', { sys: true }],
        ['them', 'kapı açılmıyor. güvenliği aradım', '00:12'],
      ]},
    ],
  },
  {
    id: 'selim', name: 'Selim Varol', initials: 'SV', color: '#9B5D5D', last: '20:47', unread: 0,
    status: 'son görülme 23:30',
    days: [
      { day: '6 Şubat', msgs: [
        ['them', 'Tolga Bey, bakanlık arıyor. Sistem ne zaman açılıyor?', '07:40'],
        ['me', 'yedekler de şifrelenmiş hocam. en iyi ihtimalle üç gün', '07:52'],
        ['them', 'Üç gün mü? Diyaliz hastalarını Etlik\'e taşıyoruz şu an.', '07:53'],
      ]},
      { day: '8 Şubat', msgs: [
        ['them', 'Yarın 09:00 yönetim kurulu. ErTek\'in acil kurtarma sözleşmesini imzalıyoruz.', '20:40'],
        ['me', 'imzalamayın hocam. bir şey buldum, sabah anlatacağım', '20:44'],
        ['them', 'Sizin bulmadığınız şeyler yüzünden buradayız zaten.', '20:46'],
        ['them', 'Bu saldırının faturası size kesilecek. Yarın istifa dilekçenizi de getirin.', '20:47', { ev: 'selim_threat' }],
      ]},
    ],
  },
  {
    id: 'kriz', name: 'Kriz Masası 🖥️', initials: 'KM', color: '#5E6B78', last: '20:15', unread: 0, group: true,
    status: 'Selim Varol, Hakan Er, Emre, Sen',
    days: [
      { day: '6 Şubat', msgs: [
        ['Selim Varol', 'Herkes 08:00\'de A Blok toplantı salonunda.', '05:10'],
        ['Hakan Er', 'ErTek ekibi yolda. Fidyeyi kimse ödemesin, biz kurtarırız.', '05:12'],
      ]},
      { day: '7 Şubat', msgs: [
        ['Hakan Er', 'Ön rapor mailinizde. Giriş noktası oltalama e-postası.', '11:31'],
        ['Selim Varol', 'Emre Bey\'in hesabı kapatılsın.', '11:42'],
        ['Emre', 'özür dilerim herkesten', '11:50'],
      ]},
      { day: '8 Şubat', msgs: [
        ['Selim Varol', 'Akşam 18:00 toplantı. Kartlarınızla gelin, B Blok kilitli.', '16:00'],
        ['Hakan Er', 'Teklifin son hali mailde. Yarın imzaya hazır.', '20:15'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Pınar', type: 'missed', time: '00:10', day: 'Bugün' },
  { name: 'Pınar', type: 'missed', time: '00:09', day: 'Bugün' },
  { name: 'Hakan Er', type: 'out', time: '23:21', day: 'Dün', dur: 'cevapsız' },
  { name: 'Selim Varol', type: 'in', time: '20:45', day: 'Dün', dur: '3 dk' },
  { name: 'Ada 🐧', type: 'out', time: '20:15', day: 'Dün', dur: '6 dk' },
  { name: 'Emre', type: 'in', time: '19:49', day: 'Dün', dur: '1 dk' },
  { name: 'Hakan Er', type: 'in', time: '04:01', day: '6 Şub', dur: '2 dk' },
  { name: 'Selim Varol', type: 'in', time: '03:31', day: '6 Şub', dur: '5 dk' },
];

export const MAILS = [
  {
    id: 'm1', from: 'KBYS Bina Yönetim', addr: 'kbys@kenthastanesi.org', subject: 'ALARM: B-1 Sistem Odası', time: '00:07', date: '9 Şub', unread: true, ev: 'co2_mail',
    body: [
      'Otomatik bildirim. Bu ileti bilgi işlem sorumlusuna gönderilmiştir.',
      '00:06:12 · B-1 Sistem Odası kapısı: DIŞ PANEL ACİL KİLİT. Kart: EMRE YALÇIN (#20417).',
      '00:06:40 · Söndürme ön alarmı. Tetik: MANUEL, dış panel.',
      '00:07:10 · CO2 BOŞALTIMI GERÇEKLEŞTİ.',
      'İçeriden kapı açma talebi: 14 kez (00:06–00:09). Dış panel kilidi nedeniyle reddedildi.',
    ],
  },
  {
    id: 'm2', from: 'Kartlı Geçiş Sistemi', addr: 'pacs@kenthastanesi.org', subject: 'Mesai dışı geçiş bildirimi', time: '23:49', date: '8 Şub', unread: true, ev: 'badge_alert',
    body: [
      'B-1 Sistem Odası · GİRİŞ · 23:49:05 · Kart: EMRE YALÇIN (#20417)',
      'Önceki geçiş: 22:40:31 · TOLGA ATEŞ (#10022) · GİRİŞ',
      'Bu bildirim mesai dışı geçişlerde otomatik gönderilir.',
    ],
  },
  {
    id: 'm3', from: 'Hakan Er', addr: 'hakan@ertekbilisim.com.tr', subject: 'Ön rapor: 6 Şubat siber olayı', time: '11:30', date: '7 Şub', unread: false, ev: 'hakan_report',
    body: [
      'Sayın Yönetim,',
      'İlk incelemelerimize göre saldırı, Bilgi İşlem personeli E. Yalçın\'ın bilgisayarında 6 Şubat sabahı açılan bir oltalama e-postası ile başlamıştır.',
      'Personel farkındalık eğitimlerinin uzun süredir ihmal edildiği görülmektedir.',
      'Acil kurtarma ekibimiz hazırdır. Teklifimiz ektedir (ErTek_AcilKurtarma_Teklif.pdf).',
      'Hakan Er\nErTek Bilişim',
    ],
  },
  {
    id: 'm4', from: 'Selim Varol', addr: 'selim.varol@kenthastanesi.org', subject: 'Yönetim kurulu: 9 Şubat 09:00', time: '18:30', date: '8 Şub', unread: false,
    body: [
      'Gündem:',
      '1) ErTek Bilişim ile 14.200.000 TL bedelli acil kurtarma sözleşmesi (imza).',
      '2) Bilgi işlem biriminin yeniden yapılandırılması.',
      'Katılım zorunludur.',
    ],
  },
  {
    id: 'm5', from: 'Gençlik Parkı Buz Pisti', addr: 'rezervasyon@buzpisti.ank', subject: 'Rezervasyonunuz onaylandı', time: '10:12', date: '3 Şub', unread: false,
    body: ['13 Şubat Cumartesi 14:00 · 1 yetişkin, 1 çocuk (7 yaş).', 'Kiralık paten numaralarını girişte belirtiniz.'],
  },
];

export const SMS = [
  { from: 'KasaBulut', text: 'Doğrulama kodunuz: 604218. Bu kodu kimseyle paylaşmayın.', time: '8 Şub 22:12' },
  { from: 'KBYS', text: 'UYARI: B-1 Sistem Odası CO2 boşaltımı. 00:07', time: '9 Şub 00:07' },
  { from: 'e-Nabız', text: 'ADA ATEŞ için 10.02.2027 09:30 Çocuk Diş Polikliniği randevunuz hastane sistemindeki arıza nedeniyle iptal edilmiştir.', time: '7 Şub' },
  { from: 'Banka', text: 'Kredi kartı ekstreniz: 14.380,20 TL. Son ödeme 15.02.', time: '5 Şub' },
];

export const NOTES = [
  { id: 'n1', title: 'olay — sıra', date: '8 Şub 22:58', body: '6 şubat\n02:58 ertek_destek vpn girişi (ip: ertek ofis, ümitköy)\n03:01 yedek sunucusunda oturum\n03:12 şifreleme başlıyor\n08:40 emre\'nin pc\'sinde kargo maili açılıyor\n\n→ mail saldırıdan SONRA. emre değil.\n→ hakan\'ın raporunda neden hiç saat yok?\n→ ertek_destek şifresi sadece hakan\'da', ev: 'vpn_log' },
  { id: 'n2', title: 'zararlı dosya', date: '8 Şub 17:10', body: 'kent_upd.dll\noluşturulma: 15.01.2027 14:22\n15 ocak = ertek güncelleme günü (13:30–16:00)\nformun fotosunu çektim. imza hakan\n3 hafta uyumuş, sonra uyanmış', ev: 'work_order' },
  { id: 'n3', title: 'kasabulut', date: '8 Şub 22:17', body: 'logları "olay kayıtları"na yükledim\nertek de üye (sözleşme gereği, çıkaramıyorum)\nen azından salt okunur yaptım. silemezler' },
  { id: 'n4', title: 'sorular — yarın 9', date: '8 Şub 23:05', body: '1. teklif pdf 5 şubat 16:20. saldırıdan önce???\n2. ertek_destek hesabını kim kullandı\n3. emre\'nin kartı nerede\n4. selim hoca\'ya önce mi söylesem. yok. savcılık önce' },
  { id: 'n5', title: 'ada cumartesi', date: '3 Şub', body: 'buz pisti 14:00\nkırmızı eldiven (sol teki kayıp, sistem odasında olabilir)\nsucuklu tost DEĞİL. kaşarlı\npatenleri 31 numara' },
];

export const PHOTOS = [
  { id: 'p_server', art: 'office|yedek dönüşü %38 · kalan 03:40|night', date: '8 Şub 2027', time: '23:17', file: 'IMG_20270208_231702.jpg', cam: 'Arka kamera', size: '2,6 MB', loc: 'B-1 Sistem Odası' },
  { id: 'p_door', art: 'corridor|B-1 SİSTEM ODASI|night', date: '8 Şub 2027', time: '22:41', file: 'IMG_20270208_224107.jpg', cam: 'Arka kamera', size: '2,2 MB', loc: 'B Blok bodrum' },
  { id: 'p_hali', art: 'sign|ERYAMAN HALI SAHA · SKOR 7-5|night', date: '8 Şub 2027', time: '23:46', file: 'IMG-20270208-WA0031.jpg', cam: 'Sohbet\'ten kaydedildi · Emre · çekim 23:46', size: '1,1 MB', loc: 'Eryaman, Etimesgut', ev: 'emre_alibi' },
  { id: 'p_pdf', art: 'screenshot|ErTek_AcilKurtarma_Teklif.pdf · Yazar: hakan.er · Oluşturulma: 05.02.2027 16:20 · Değiştirilme: 06.02.2027 05:02', date: '8 Şub 2027', time: '21:05', file: 'Screenshot_20270208_210512.png', cam: 'Ekran görüntüsü', size: '0,4 MB', loc: 'Çankaya Kent Hastanesi', ev: 'offer_pdf' },
  { id: 'p_form', art: 'doc|SERVİS FORMU · ErTek · 15.01.2027 · İmza: H. Er', date: '8 Şub 2027', time: '17:02', file: 'IMG_20270208_170244.jpg', cam: 'Arka kamera', size: '2,8 MB', loc: 'Bilgi İşlem ofisi', ev: 'work_order' },
  { id: 'p_ransom', art: 'screenshot|DOSYALARINIZ ŞİFRELENDİ · 72 saat · 1.800.000 $ · yalnızca BTC', date: '6 Şub 2027', time: '03:48', file: 'IMG_20270206_034811.jpg', cam: 'Arka kamera', size: '2,4 MB', loc: 'Çankaya Kent Hastanesi', ev: 'ransom_screen' },
  { id: 'p_snow', art: 'street|MEVLANA BLV.|snow', date: '8 Şub 2027', time: '21:12', file: 'IMG_20270208_211230.jpg', cam: 'Arka kamera', size: '3,1 MB', loc: 'Çankaya Kent Hastanesi, otopark' },
  { id: 'p_ada', art: 'portrait|Ada · ilk düşüş, ilk kalkış|day|#C0392B', date: '23 Oca 2027', time: '14:36', file: 'IMG_20270123_143610.jpg', cam: 'Arka kamera', size: '3,4 MB', loc: 'Gençlik Parkı Buz Pisti' },
];

export const VOICE = {
  name: 'Kayıt 00:01',
  date: '9 Şub 2027, 00:01',
  dur: 420,
  ev: 'voice',
  lines: [
    [2, '[sunucu fanları, sürekli uğultu]', 'sfx'],
    [9, 'Adam: Yarın o kayıtları vermezsen hiçbir şey olmaz Tolga. Düşün bir.', 'v1'],
    [18, 'Tolga: Neyi düşüneyim? Diyaliz hastaları ambulansla Etlik\'e taşındı.', 'v2'],
    [28, 'Adam: Sözleşme imzalanınca yüzde yirmi senin. Kimse sormaz.', 'v1'],
    [37, 'Tolga: Kimse sormaz mı? Ameliyathane üç gün kâğıtla çalıştı.', 'v2'],
    [47, 'Adam: Klasörü aç. Sil şu dosyaları, bitsin.', 'v1'],
    [56, 'Tolga: Açmayacağım. Dokuzda savcılıktayım.', 'v2'],
    [66, '[uzun sessizlik]', 'sfx'],
    [74, 'Adam: Peki. Sen bilirsin.', 'v1'],
    [82, '[adımlar, kapı açılıp kapanıyor]', 'sfx'],
    [110, 'Tolga, kendi kendine: Eller titriyor ya...', 'v2'],
    [140, '[klavye sesi]', 'sfx'],
    [312, '[kapıda bip, kilit yerine oturuyor]', 'sfx'],
    [320, 'Anons: Dikkat. Söndürme sistemi otuz saniye içinde devreye girecek. Alanı derhal boşaltın.', 'v3'],
    [326, 'Tolga: Hey! Kapı! Kapıyı açın!', 'v2'],
    [333, '[kapıya vurma sesleri]', 'sfx'],
    [341, 'Tolga: Ne yapıyorsun?! Aç şu kapıyı!', 'v2'],
    [370, '[tıslama]', 'sfx'],
    [395, '[alarm devam ediyor]', 'sfx'],
    [415, '[alarm, başka ses yok]', 'sfx'],
  ],
};

export const VOICE_OTHERS = [["Kayıt 012 · yönetim notu", "6 Şub 2027 · 08:14", 96], ["Ada şarkı söylüyor", "23 Oca 2027 · 15:40", 41]];

export const NOTIF_HISTORY = [
  { app: 'Sohbet', who: 'Hakan Er', text: 'abi uyudun mu? sabah konuşalım', time: '00:44' },
  { app: 'KasaBulut', who: 'Güvenlik', text: 'Klasörünüzde silme denemesi reddedildi', time: '00:21' },
  { app: 'Sohbet', who: 'Pınar', text: 'kapı açılmıyor. güvenliği aradım', time: '00:12' },
  { app: 'Sohbet', who: 'Pınar', text: 'sistem odasının orda alarm çalıyor tolga neredesin', time: '00:08' },
  { app: 'E-posta', who: 'KBYS', text: 'ALARM: B-1 Sistem Odası', time: '00:07' },
  { app: 'E-posta', who: 'Kartlı Geçiş', text: 'Mesai dışı geçiş: EMRE YALÇIN · B-1', time: '23:49' },
  { app: 'Sohbet', who: 'Emre', text: 'kazandık abi 7-5 😎', time: '23:47' },
  { app: 'KentNet Yönetim', who: 'KentMisafir', text: 'Yeni cihaz bağlandı: HAKAN-ERTEK-LT · B Blok bodrum erişim noktası', time: '23:41', key: true, ev: 'wifi_notif' },
  { app: 'Sohbet', who: 'Hakan Er', text: '20 dk\'ya oradayım. kimseye bir şey söyleme, önce konuşalım', time: '23:24', key: true, ev: 'deleted_msg' },
  { app: 'KentNet Yönetim', who: 'KentMisafir', text: 'Yeni cihaz bağlandı: SM-A54 · A Blok acil erişim noktası', time: '22:58' },
  { app: 'Sohbet', who: 'Selim Varol', text: 'Bu saldırının faturası size kesilecek…', time: '20:47' },
];

export const CLOUD = {
  name: 'KasaBulut',
  code: '604218',
  album: 'KentHst · Olay kayıtları',
  members: 'Sen, Hakan Er (ErTek)',
  files: ['vpn_erisim_0206.csv', 'fw_log_0206.txt', 'servis_formu_1501.pdf', 'hash_listesi.txt'],
  log: [
    { who: 'Hakan Er (ErTek)', text: 'vpn_erisim_0206.csv dosyasını silmeye çalıştı. Reddedildi: klasör salt okunur.', time: '9 Şub 00:21', dev: 'Windows · HAKAN-ERTEK-LT · KentMisafir ağı', ev: 'cloud_delete', alert: true },
    { who: 'Hakan Er (ErTek)', text: 'klasörün paylaşım ayarlarını değiştirmeye çalıştı. Reddedildi.', time: '9 Şub 00:19', dev: 'Windows · HAKAN-ERTEK-LT · KentMisafir ağı', alert: true },
    { who: 'Hakan Er (ErTek)', text: '"Olay kayıtları" klasörünü görüntüledi.', time: '8 Şub 23:12', dev: 'Windows · HAKAN-ERTEK-LT · ErTek Ofis, Ümitköy' },
    { who: 'Sen', text: 'klasörü salt okunur yaptın. Silme yetkisi yalnızca sahibinde.', time: '8 Şub 22:16', dev: 'Nova 8' },
    { who: 'Sen', text: '4 dosya yükledin: vpn_erisim_0206.csv, fw_log_0206.txt, servis_formu_1501.pdf, hash_listesi.txt', time: '8 Şub 22:14', dev: 'Nova 8' },
    { who: 'Sen', text: 'yeni cihazdan giriş yaptın (doğrulama kodu ile).', time: '8 Şub 22:12', dev: 'Nova 8' },
  ],
};

export const CONTACTS = [['Ada 🐧', '#E07A5F'], ['Annem', '#B85B5B'], ['Emre', '#C98A2B'], ['Hakan Er', '#4F7FB8'], ['Pınar', '#7A6FB0'], ['Selim Varol', '#9B5D5D']];

export const PAIRS = [
  [['card_lost', 'badge_alert'], "23:49'da okutulan kart Emre'nin; ama kart akşamdan beri Hakan'ın çantasının yanındaymış."],
  [['emre_alibi', 'badge_alert'], "Emre 23:46'da Eryaman'da. Üç dakika sonra kartı 25 km ötede okutuluyor. Kartı o okutmamış."],
  [['offer_pdf', 'ransom_screen'], "Kurtarma teklifi saldırıdan 11 saat önce yazılmış. Hakan saldırının geleceğini biliyormuş."],
  [['wifi_notif', 'hakan_office'], "Hakan 22:51'de 'Ümitköy'deyim' diyor. Bilgisayarı 23:41'de hastanenin bodrumundaki misafir ağında."],
];

export const TIMELINE = [
  ['6 Şub 03:12', 'Fidye yazılımı hastane sistemlerini şifreliyor', false],
  ['9 Şub 00:07', 'B-1 Sistem Odası\'nda CO2 boşaltımı', true],
  ['9 Şub 00:31', 'Güvenlik Tolga Ateş\'i sistem odasından çıkarıyor', false],
];

export const TIPS = {
  p_door: "Kapının sağındaki kırmızı kutu söndürme sisteminin dış paneli. İçeriden ulaşılamıyor.",
  p_pdf: "Bir dosyanın 'Oluşturulma' tarihi, içindekinden daha çok şey söyleyebilir.",
  voice: "Kayıt 00:01'de başlıyor. Satırların saniyelerini saate çevir.",
  notif: "Bazı bildirimler sohbet uygulamasından gelmiyor.",
  cloud: "Girişlerin yanındaki cihaz ve ağ bilgisine bak.",
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 35, text: "Ankara'da fidye saldırısına uğrayan hastanede bilgi işlem sorumlusu ölü bulundu. Yönetim 'teknik arıza' açıklaması yaptı." },
  { id: 'hakan1', kind: 'msg', chat: 'hakan', after: 110, texts: ['pınar hanım siz misiniz', 'başınız sağolsun. inanamıyorum', 'o telefon kurum cihazı, içinde hasta verisi var. lütfen kimseye vermeyin, sabah ben teslim alırım'] },
  { id: 'r_emre', kind: 'radio', ev: 'badge_alert', text: "Emre Yalçın'ı gözaltına aldılar, kart onun. 'Kartımı akşamdan beri bulamıyorum' diyor. Herkes böyle der. Ama sen yine de bir bak." },
  { id: 'emre1', kind: 'msg', chat: 'emre', read: 'emre', after: 160, texts: ['tolga abinin telefonuna yazıyorum, saçma biliyorum', 'polis kartı sordu bana', 'ben eryamandaydım abi. sen bana inanırdın'] },
  { id: 'r_hakan', kind: 'radio', ev: 'deleted_msg', text: "Hakan Er'in şirket avukatı geldi: 'Müvekkilim gece Ümitköy'deydi.' Ümitköy'de bir ofis kamerası bulamadık. Sende ne var?" },
  { id: 'hakan2', kind: 'msg', chat: 'hakan', ev: 'cloud_delete', afterEvent: 'hakan1', delay: 60, texts: ['telefon kimde', 'kasabulut\'tan bildirim geldi, biri klasöre girmiş', 'o klasörde ham log var, uzman olmayan yanlış okur. lütfen dokunmayın'] },
];

export const ACCUSE = {
  who: [
    { id: 'hakan', label: 'Hakan Er' },
    { id: 'selim', label: 'Selim Varol' },
    { id: 'emre', label: 'Emre Yalçın' },
    { id: 'pinar', label: 'Pınar Ateş' },
    { id: 'accident', label: 'Kimse, bu bir kaza' },
  ],
  why: [
    { id: 'money', label: 'Saldırıdan ve kurtarma sözleşmesinden gelecek para' },
    { id: 'shame', label: 'Bir oltalama e-postasını açmanın utancı' },
    { id: 'job', label: 'Görevden alınma tehdidi' },
    { id: 'custody', label: 'Boşanma ve velayet kavgası' },
  ],
  answer: { who: 'hakan', why: 'money' },
  claims: [
    { text: "O gece hastanede değildim. Onda çıktım, Ümitköy'deki ofisime geçtim, sabaha kadar sunum hazırladım.", ok: ['wifi_notif', 'deleted_msg', 'cloud_delete'], reply: "Laptop... misafir ağına kendi kendine bağlanır, önceki günden kayıtlı. ...Peki. Bir ara uğradım. Tolga çağırdı, konuştuk, çıktım." },
    { text: "Sistem odasına girecek kartım bile yok. Kayda bakın: içeri giren Emre. O e-postayı açan da oydu zaten.", ok: ['card_lost', 'emre_alibi'], reply: "Çantamın yanında bir kart vardı, almışımdır. Fark etmedim. ...Tolga kapıyı açmadı. Başka nasıl girecektim?" },
    { text: "Saldırı oltalama e-postasıyla başladı, raporumda yazıyor. Destek hesabımızı kullanan varsa o da şifreyi çalmıştır.", ok: ['vpn_log', 'work_order'], reply: "Log sunucusunun saati kaymış olabilir. 15 Ocak sıradan bir güncellemeydi, her ay yapıyoruz. ...Bu imza benim, evet." },
    { text: "Kurtarma teklifini saldırı gecesi, sabaha kadar oturup hazırladım. Hastaneye iyilik yaptım; o fiyata kimse girmezdi.", ok: ['offer_pdf'], reply: "Bilgisayarın tarihi yanlış... Taslaktı o. Her ihtimale karşı hazırlanmış bir taslak." },
    { text: "Konuştuk, ayrıldık. Ben çıktığımda Tolga sapasağlamdı. Kapıyı kim kilitledi, düğmeye kim bastı, bilmiyorum.", ok: ['voice', 'co2_mail'], reply: "Yüzde yirmi dedim. Sil dedim. Dinlemedi. Sabah dokuzda her şey bitecekti: şirket, ev, çocukların okulu. ...Kapıyı kilitledim. Düğmeye basınca ne olacağını biliyordum. O sistemi ben kurdum." },
  ],
};

export const ENDING = {
  title: "Hakan Er sabah 11:20'de tutuklandı.",
  paras: [
    "Raporuna neden hiç saat yazmadığını sordular. Uzun süre cevap vermedi.",
    "Zararlıyı 15 Ocak'taki 'güncellemede' kendisi yerleştirmişti. Fidyeyi kimse ödemeyecekti; asıl para, çaresiz kalan hastanenin imzalayacağı 14 milyonluk kurtarma sözleşmesiydi. Suçu da bir kargo e-postasını açan yirmi üç yaşında bir teknisyene yıkacaktı.",
    "Tolga sıranın ters olduğunu bir gecede buldu. Hakan konuşmaya geldi, para teklif etti. Olmayınca Emre'nin kartıyla kapıyı dışarıdan kilitledi ve düğmeye bastı. Sonra otoparkta, arabasında oturup klasörü silmeye çalıştı.",
    "Yönetim kurulu sözleşmeyi imzalamadı. Emre işine döndü. Cumartesi Ada'yı buz pistine Pınar götürdü. Kırmızı eldivenin sol teki sistem odasındaki masanın çekmecesinden çıktı; Emre getirdi.",
  ],
  art: 'street|MEVLANA BLV.|snow', credit: 'Çankaya, 9 Şubat sabahı',
  motive: "Hakan'ı doğru buldun ama sebebi yanlış kurdun. Avukatı 'ani öfke' dedi; para izi dosyaya hiç girmedi.",
  weak: "Hakan'ın ifadesindeki yalanları çürütemedin. Şirket avukatı onu öğlene kadar çıkardı. ErTek sözleşmesi imzalandı.",
  wrong: {
    selim: "Selim Varol kaba ve korkak bir yöneticiydi; suçu Tolga'ya yıkmak istedi. Ama o gece 23:00 ile 01:00 arası İl Sağlık Müdürlüğü'ndeki kriz toplantısındaydı, tutanakta imzası var.",
    emre: "Emre iki gün gözaltında kaldı. Eryaman'daki halı sahanın kamerası onu 23:52'ye kadar sahada gösterdi. Kartı akşamdan beri yoktu.",
    pinar: "Pınar alarmı duyup güvenliği arayan kişiydi. Çocuk servisinin nöbet defterine göre 23:40 ile 00:05 arası bir kod mavideydi.",
    accident: "Dosya 'teknik arıza' diye kapandı. ErTek sözleşmeyi aldı. Emre işten çıkarıldı.",
  },
};
