// "Maraton": bölüm 23 vaka verisi (3. sezon).

export const META = { title: 'Maraton', place: 'Ahırkapı, İstanbul', season: 3 };

export const CASE = {
  id: 23,
  fileNo: '2027/0425',
  owner: 'Gül Yıldız',
  tagline: "Gül Yıldız 17. kilometrede, canlı yayında yere yığıldı. Kırk bin kişi izledi. Kimse bir şey görmedi.",
  briefing: [
    "09:29. İstanbul Yarı Maratonu, Sarayburnu, 17. kilometre. Elit kadınların önünde koşan Gül Yıldız birden yavaşlıyor, sonra düşüyor.",
    "10:25'te Cerrahpaşa acilde hayatını kaybediyor. 27 yaşında, milli atlet. Kanında yüksek dozda yasaklı bir uyarıcı var.",
    "Spor basını 'doping, kalp' yazmaya başladı bile. Telefonu kolundaki koşu bandında, yarış modunda kalmış.",
  ],
  radio: "Federasyon 'dopingli sporcu, talihsiz kalp' diye kapatmak istiyor. Bir ölü sporcu kendini savunamaz. Telefonunu aç, kim ne zaman nerede, bana söyle.",
  phone: "Gül'ün kolundaki koşu bandının içinden çıktı. Ekranda hâlâ bir yarış takip bildirimi var. Dört haneli PIN ile kilitli.",
  pinHints: [
    "Nur'un söylediğine göre yarış sabahları şifreyi değiştiriyordu. Bugünkü yarışta üstünde ne yazıyordu?",
    "Göğüs numarası F1907. Harfi at: 1907.",
  ],
  date: "Pazar, 25 Nisan", dateShort: "Paz 25 Nis", clock: '11:40', battery: 61,
  rain: false, wifi: 'HotelYenikapi_Guest', device: 'Nova 8',
  weather: { temp: '21°', place: "Fatih, güneşli", city: "Fatih", now: "Güneşli · Hissedilen 23°", desc: "Öğleden sonra 24°, rüzgâr hafif", note: "Sabah 08:30'da 17°, 10:00'da 21°. Nem %78. Uzun mesafe için ağır bir sabah." },
  map: { street: 'Kennedy Cd.', water: 'Marmara' },
  lock: [['Nur abla (3)', "GÜL NEREDESİN HASTANEDE MİSİN", '10:02'], ['Takım Gül 🏃‍♀️ (9)', "Yılmaz Hoca: arkadaşlar kimse basına bir şey söylemesin", '09:55'], ['Yarış Takip', "F1907 · 17 km: kayıt alınamadı", '09:31', 'sms']],
  question: "Gül Yıldız'ın ölümünden kim sorumlu?",
  room: 'Sorgu odası · Fatih Emniyet · 14:40',
  victim: {
    name: 'Gül Yıldız',
    age: 27,
    job: 'Milli atlet, uzun mesafe',
    facts: [
      ["Yarış kaydı", "İstanbul Yarı Maratonu 2027 · Elit kadınlar · Göğüs no. F1907"],
      ["Bulunduğu", "25 Nisan 09:29, Sarayburnu, 17. km · 10:25'te Cerrahpaşa'da öldü"],
      ["Kız kardeşi Nur", "\"Her yarışın sabahı telefon şifresini göğüs numarası yapardı. Uğur getiriyor derdi. Harfleri sevmezdi.\""],
    ],
    reportTitle: 'Adli tıp ön raporu',
    coroner: "Ölüm 10:25. Ölümcül kalp ritim bozukluğu. Kanda yüksek dozda yasaklı bir uyarıcı ve bir idrar söktürücü. Midede yaklaşık 200 ml sporcu içeceği; maddenin çöküşten 10–15 dakika önce, yani 15. km civarında alındığıyla uyumlu.",
    pin: '1907',
    lockType: 'pin',
  },
  suspects: [
    { id: 'yilmaz', name: 'Yılmaz Koç', role: 'Antrenörü, 12 yıldır', note: "İfadesinde şişeleri 07:15'te teslim ettiğini, yarış boyunca 10. kilometrede beklediğini söyledi. Basına 'kızım gibiydi' dedi.", color: '#3E7D5A' },
    { id: 'kaan', name: 'Kaan Demirel', role: 'Fizyoterapisti ve sevgilisi', note: "15. kilometredeki şişeyi Gül'e o uzattı. Dün gece kavga etmişler.", color: '#C0563B' },
    { id: 'ebru', name: 'Ebru Kalkan', role: 'Rakip atlet', note: "Milli takımdaki yerini Gül'e kaptırdı. Geçen hafta 'bazı rekorlar laboratuvarda kırılır' diye paylaştı. Sabah şişe teslim çadırındaydı.", color: '#8E5BB0' },
    { id: 'ozan', name: 'Ozan Akgül', role: 'Menajeri', note: "Gül yeni sponsorla anlaşıp onun ajansından çıkacaktı. Cayma bedeli 2 milyon.", color: '#B08A2E' },
  ],
};

export const EVIDENCE = {
  lab_result:     { title: 'Sporlab: "FERRO-K" ampulünde demir yok, EPO var', time: '22 Nis 16:40', note: 'Yılmaz\'ın üç yıldır "demir takviyesi" diye verdiği ampul yasaklı EPO çıktı.', app: 'E-posta', key: true },
  lab_cc:         { title: 'Sporlab: rapor ikinci alıcıya iletildi, Y. KOÇ', time: '22 Nis 16:41', note: 'Hesapta kayıtlı ikinci adres Yılmaz\'ınki. Gül\'ün bildiğini o da aynı dakika öğrendi.', app: 'Ayarlar', key: true },
  ampul_photo:    { title: 'Fotoğraf: FERRO-K ampulleri', time: '19 Nis 08:40', note: 'Kutuda Türkçe tek kelime yok. Üstünde Yılmaz\'ın el yazısı: "her pazartesi".', app: 'Galeri', key: true },
  bottles_hotel:  { title: 'Otel, 06:52: dört şişe, dördü de mavi kapaklı', time: '25 Nis 06:52', note: 'Gül şişeleri her yarış sabahı fotoğraflardı. 15\'lik de mavi kapaklı.', app: 'Galeri', key: true },
  kaan_story:     { title: 'Kaan\'ın hikâyesi, 09:20: elinde kırmızı kapaklı şişe', time: '25 Nis 09:20', note: 'Gül\'e 15. km\'de uzatılan şişe, otelde doldurulanlardan biri değil.', app: 'Kare', key: true },
  yilmaz_find:    { title: 'Yılmaz\'ın konumu: Ahırkapı, 15. km masası, 08:58', time: '25 Nis 08:58', note: 'Konum paylaşımını 09:02\'de kapatmış. 10. km noktası Yedikule\'de, beş kilometre ötede.', app: 'Bul', key: true },
  kaan_group:     { title: 'Kaan: "hoca 15\'e uğradı, gül\'ün şişesini buzluğa koydu"', time: '25 Nis 09:01', note: 'Yılmaz 15. km masasındaki şişeye elle dokunmuş.', app: 'Sohbet', key: true },
  red_cap_msg:    { title: 'Silinen mesaj: "kırmızı kapaklı olan senin"', time: '23 Nis 21:14', note: 'Yılmaz iki gün önce 15\'liği ayrı, "yeni karışımla" hazırlayacağını yazmış. Gül öldükten sonra silmiş.', app: 'Ayarlar', key: true },
  health_report:  { title: 'Federasyon taraması: kalp sağlam', time: '10 Nis 11:00', note: 'EKG, eko, efor testi normal. On beş gün önce.', app: 'E-posta', key: true },
  yilmaz_10k:     { title: 'Yılmaz: "10\'dayım, gül geçti, uçuyor"', time: '25 Nis 09:06', note: 'Yarış boyunca 10. km\'de olduğunu söylüyor. Süreyi takip SMS\'inden almış olabilir.', app: 'Sohbet' },
  gul_plan:       { title: 'Not: "pazartesi federasyon. hocaya söyleme"', time: '24 Nis 23:40', note: 'Gül pazartesi ampullerle federasyona gidecekti.', app: 'Notlar' },
  kaan_fight:     { title: 'Kaan: "o mesaj yanlış anladığın gibi değil"', time: '24 Nis 23:12', note: 'Gece ikide gelen bir mesaj yüzünden kavga etmişler.', app: 'Sohbet' },
  ebru_post:      { title: 'Ebru: "bazıları laboratuvarda kırılır"', time: '19 Nis 20:30', note: 'Herkes Gül\'e laf soktuğunu düşündü.', app: 'Kare' },
  ebru_droppoint: { title: 'Teslim çadırı, 07:18: arkada Ebru', time: '25 Nis 07:18', note: 'Ebru şişelerin teslim edildiği çadırda. Ama şişeler 08:00\'de istasyonlara taşındı; o sırada Ebru start alanındaydı.', app: 'Galeri' },
  ozan_threat:    { title: 'Ozan: "cayma bedeli 2 milyon"', time: '20 Nis 11:03', note: 'Gül ajanstan çıkarsa Ozan büyük para kaybediyordu.', app: 'Sohbet' },
  ozan_tv:        { title: 'Ozan canlı yayında, Ataköy stüdyosu', time: '25 Nis 09:12', note: 'Yarış boyunca 08:55–10:10 canlı yayın yorumcusu. Ahırkapı\'dan 15 km uzakta.', app: 'Kare', alibi: 'ozan' },
};

export const HINTS = [
  'Şifre bugünkü yarışla ilgili. Kurban bilgilerinde Nur\'un söylediğini oku.',
  'Mesajlar\'daki yarış takip SMS\'leri saatleri veriyor: 10 km, 15 km, 17 km.',
  'Galeride sabahki şişe fotoğrafına bak, sonra Kare\'deki hikâyelere. Bir renk değişmiş.',
  'Takım grubunda kim nerede olduğunu söylüyor? Bul uygulaması aynı şeyi mi diyor?',
  'E-postadaki laboratuvar raporu kime gitmiş? Bildirim geçmişinde açıkça yazıyor.',
  'Sohbette silinmiş bir mesaj var. Ayarlar > Bildirimler > Bildirim geçmişi.',
  'Yılmaz "kalbi zayıftı" diyecek. Federasyondan gelen e-postaları oku.',
];

export const CHATS = [
  {
    id: 'yilmaz', name: 'Yılmaz Hoca', initials: 'YK', color: '#3E7D5A', last: '06:15', unread: 0,
    status: 'son görülme 09:52',
    days: [
      { day: '19 Nisan', msgs: [
        ['them', 'ampulü unutma bu hafta. ferro-k. demir değerlerin düşük', '08:10'],
        ['me', 'hocam bu ampuller bi tuhaf, kutuda türkçe tek kelime yok', '08:31'],
        ['them', 'kızım 12 yıldır sana zehir mi verdim. vur iğneni', '08:33'],
      ]},
      { day: '22 Nisan', msgs: [
        ['them', 'nerdesin', '17:20'],
        ['them', 'antrenmana gelmedin', '17:21'],
        ['me', 'başım ağrıyor hocam. yarın gelirim', '17:45'],
        ['them', 'başın değil. sen benden bir şey saklıyorsun', '18:02'],
      ]},
      { day: '23 Nisan', msgs: [
        ['them', 'Bu mesaj silindi', '21:14', { deleted: true }],
        ['me', 'tamam hocam', '21:20'],
        ['them', 'pazar 6:40 otel lobisi. şişeleri beraber dolduruyoruz', '21:22'],
        ['me', 'yarıştan sonra konuşmamız lazım', '22:05'],
        ['them', 'yarıştan sonra her şeyi konuşuruz kızım. sen koş', '22:07'],
      ]},
      { day: '25 Nisan', msgs: [
        ['them', 'bugün senin günün. kafanı boşalt 🙏', '06:15'],
      ]},
    ],
  },
  {
    id: 'kaan', name: 'Kaan 🤍', initials: 'K', color: '#C0563B', last: '09:34', unread: 4,
    status: 'son görülme 10:40',
    days: [
      { day: '24 Nisan', msgs: [
        ['me', 'o kız kim kaan', '22:48'],
        ['me', 'gece ikide "uyudun mu" yazan kız', '22:48'],
        ['them', 'danışanım. dizi sakat. o mesaj yanlış anladığın gibi değil', '23:12', { ev: 'kaan_fight' }],
        ['me', 'yarın 15\'te şişeyi sen vereceksin, sonra konuşacağız', '23:20'],
        ['me', 'bir şey daha var. sana da söylemedim daha', '23:20'],
        ['them', 'ne', '23:21'],
        ['me', 'yarın', '23:25'],
      ]},
      { day: '25 Nisan', msgs: [
        ['them', '15\'teyim. şişeler geldi, masada 👍', '08:34'],
        ['them', 'bekliyorum seni. geçerken bağır bana 😅', '09:12'],
        ['them', 'GÜL', '09:31'],
        ['them', 'sedyeye aldılar seni', '09:33'],
        ['them', 'ambulansın arkasından geliyorum', '09:34'],
      ]},
    ],
  },
  {
    id: 'takim', name: 'Takım Gül 🏃‍♀️', initials: 'TG', color: '#2E7D8C', last: '09:55', unread: 9, group: true,
    status: 'Yılmaz Hoca, Kaan, Nur abla, Sen',
    days: [
      { day: '24 Nisan', msgs: [
        ['Yılmaz Hoca', 'yarın plan: 6:40 lobi, 7:15 şişe teslim, 8:00 ısınma. herkes yerini biliyor', '20:00'],
        ['Kaan', 'ben 15\'teyim', '20:02'],
        ['Yılmaz Hoca', 'ben 10\'da olacağım, yokuştan sonra', '20:03'],
        ['Nur abla', 'ben bitişte ağlayan kişi olacağım 🥲', '20:05'],
      ]},
      { day: '25 Nisan', msgs: [
        ['Yılmaz Hoca', 'şişeler 07:15 teslim edildi ✅', '07:16'],
        ['Kaan', '15\'teyim', '08:34'],
        ['Kaan', 'hoca 15\'e uğradı, buzluğu getirdi. gül\'ün 15\'liğini buzluğa koydu soğuk kalsın diye 👍', '09:01', { ev: 'kaan_group' }],
        ['Yılmaz Hoca', '10\'dayım, gül geçti, uçuyor 🔥 33:21', '09:06', { ev: 'yilmaz_10k' }],
        ['Nur abla', 'yaşaaa 😍', '09:08'],
        ['Kaan', 'yere düştü', '09:30'],
        ['Kaan', 'ambulans geldi', '09:32'],
        ['Nur abla', 'NE', '09:32'],
        ['Yılmaz Hoca', 'arkadaşlar kimse basına bir şey söylemesin. her şeyi ben konuşacağım', '09:55'],
      ]},
    ],
  },
  {
    id: 'nur', name: 'Nur abla', initials: 'N', color: '#D6456B', last: '10:03', unread: 3,
    status: 'son görülme 10:58',
    days: [
      { day: '22 Nisan', msgs: [
        ['me', 'abla lab sonucu geldi', '16:50'],
        ['me', 'demir değilmiş. epo', '16:50'],
        ['them', 'ne demek epo', '16:52'],
        ['me', 'doping abla. üç yıldır vuruyormuş bana. ben vitamin diye', '16:53'],
        ['them', 'gül', '16:53'],
        ['them', 'pazartesi federasyona beraber gidiyoruz. izin alıyorum', '16:58'],
        ['me', 'hocaya söylemeyelim yarıştan önce. bu yarışı bitireyim, sonra', '17:02'],
        ['them', 'o adam seni 14 yaşından beri tanıyor gül', '17:03'],
        ['me', 'biliyorum. o yüzden', '17:05'],
      ]},
      { day: '25 Nisan', msgs: [
        ['them', 'bitişteyim kuzum 🏁 sarı ceketli benim', '08:20'],
        ['them', 'GÜL NEREDESİN HASTANEDE MİSİN', '10:02'],
        ['them', 'telefonunu aç', '10:03'],
      ]},
    ],
  },
  {
    id: 'ozan', name: 'Ozan Akgül', initials: 'OA', color: '#B08A2E', last: '08:58', unread: 1,
    status: 'son görülme 10:12',
    days: [
      { day: '20 Nisan', msgs: [
        ['them', 'nova spor teklifini duydum. hayırlı olsun 🙂', '11:02'],
        ['them', 'sözleşmeni okudun mu bilmiyorum. ajanstan çıkışın cayma bedeli 2 milyon', '11:03', { ev: 'ozan_threat' }],
        ['them', 'bunu yarışa kadar konuşmayalım ama, kafan dağılmasın', '11:04'],
        ['me', 'avukatım size dönecek', '13:40'],
      ]},
      { day: '25 Nisan', msgs: [
        ['them', 'stüdyodayız, canlıdayız. hadi gül 🇹🇷', '08:58'],
      ]},
    ],
  },
  {
    id: 'ebru', name: 'Ebru Kalkan', initials: 'EK', color: '#8E5BB0', last: '21:42', unread: 0,
    status: 'son görülme dün',
    days: [
      { day: '19 Nisan', msgs: [
        ['me', 'laboratuvar ne demek ebru', '21:10'],
        ['them', 'anlayan anlar', '21:40'],
        ['me', 'sen kendi kampındaki şişeleri say', '21:42'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Nur abla', type: 'missed', time: '10:01', day: 'Bugün' },
  { name: 'Nur abla', type: 'missed', time: '09:58', day: 'Bugün' },
  { name: 'Kaan 🤍', type: 'missed', time: '09:31', day: 'Bugün' },
  { name: 'Yılmaz Hoca', type: 'in', time: '06:30', day: 'Bugün', dur: '1 dk' },
  { name: 'Nur abla', type: 'out', time: '23:30', day: 'Dün', dur: '22 dk' },
  { name: 'Sporlab', type: 'in', time: '16:44', day: '22 Nis', dur: '4 dk' },
  { name: 'Ozan Akgül', type: 'in', time: '11:10', day: '20 Nis', dur: 'reddedildi' },
];

export const MAILS = [
  {
    id: 'm1', from: 'Sporlab Analiz Merkezi', addr: 'rapor@sporlab.com.tr', subject: 'Analiz sonucu · Numune SL-4471', time: '16:40', date: '22 Nis', unread: false, ev: 'lab_result',
    body: [
      'Sayın Gül Yıldız,',
      '"FERRO-K 2 ml" etiketli ampul içeriğinde demir (Fe) tespit edilmemiştir.',
      'Tespit edilen madde: rekombinant eritropoietin (rEPO). Bu madde Dünya Anti-Doping Ajansı yasaklı listesindedir.',
      'Rapor, hesabınızda kayıtlı tüm alıcılara iletilmiştir.',
      'Sporlab Analiz Merkezi, Maslak',
    ],
  },
  {
    id: 'm2', from: 'Atletizm Federasyonu Sağlık Kurulu', addr: 'saglik@atletizm.org.tr', subject: 'Periyodik tarama sonuçlarınız', time: '11:00', date: '10 Nis', unread: false, ev: 'health_report',
    body: [
      'Gül Yıldız · Milli takım periyodik taraması',
      'EKG: normal sinüs ritmi. Ekokardiyografi: yapısal bozukluk yok. Efor testi: aritmi saptanmadı.',
      'Yarışmaya engel durum yoktur.',
      'Dr. Leyla Sarı\nFederasyon Sağlık Kurulu',
    ],
  },
  {
    id: 'm3', from: 'İstanbul Yarı Maratonu', addr: 'elit@istanbulyarimaraton.org', subject: 'Elit sporcular: özel içecek teslimi', time: '10:00', date: '21 Nis', unread: false,
    body: [
      'Özel şişeler 25 Nisan 07:00–07:30 arası Yenikapı start alanındaki çadıra teslim edilir. 08:00\'de istasyonlara taşınır.',
      '15. km istasyonu: Ahırkapı. Masada yalnızca sporcunun bildirdiği görevli ve antrenörü şişelere dokunabilir.',
      'Gül Yıldız için bildirilen görevli: Kaan Demirel. Antrenör: Yılmaz Koç.',
    ],
  },
  {
    id: 'm4', from: 'Nova Spor', addr: 'sponsorluk@novaspor.com', subject: 'Yeni sezon teklifimiz', time: '15:12', date: '19 Nis', unread: false,
    body: [
      'Sayın Gül Yıldız,',
      'Yeni sezon sponsorluk ve yönetim teklifimiz ektedir. Antrenör seçimi tamamen size aittir; önerdiğiniz Selma Uğur ile görüştük, kendisi hazır.',
      'İmza için pazartesiyi bekliyoruz.',
    ],
  },
];

export const SMS = [
  { from: 'Yarış Takip', text: 'Gül Yıldız (F1907) · 17 km: kayıt alınamadı.', time: '25 Nis 09:31' },
  { from: 'Yarış Takip', text: 'Gül Yıldız (F1907) · 15 km: 50:04 (09:20:04)', time: '25 Nis 09:20' },
  { from: 'Yarış Takip', text: 'Gül Yıldız (F1907) · 10 km: 33:21 (09:03:21)', time: '25 Nis 09:03' },
  { from: 'Yarış Takip', text: 'F1907 · Start 08:30:00. İyi koşular!', time: '25 Nis 08:30' },
  { from: 'Sporlab', text: 'SL-4471 numaralı numunenizin raporu hazırdır. Ayrıntılar e-postanızda.', time: '22 Nis 16:40' },
];

export const NOTES = [
  { id: 'n1', title: 'pazartesi', date: '24 Nis 23:40', body: 'federasyon 10:00 · nur gelecek\nampuller (3 tane kaldı) + lab raporu\nhocaya yarıştan önce SÖYLEME\nnova\'ya imza. antrenör: selma hoca\n\n12 yıl. kastamonu\'da beni o buldu', ev: 'gul_plan' },
  { id: 'n2', title: 'yarış planı', date: '24 Nis 21:00', body: '5: su\n10: jel + su\n15: hoca kendi hazırlıyormuş. "yeni karışım" ??\n20: su\nhedef 1:09:30. 15\'ten sonra rüzgâr arkadan' },
  { id: 'n3', title: 'ampul', date: '19 Nis 09:02', body: 'FERRO-K. kutuda sadece yabancı yazı\neczanede sordum, böyle bir ilaç yok dediler\nbir tanesini sporlab\'a götür. hocaya deme' },
  { id: 'n4', title: 'alınacaklar', date: '18 Nis', body: 'jel (karpuz)\nyeni bağcık\nnur\'a doğum günü: kitap\nanneme ilaç' },
];

export const PHOTOS = [
  { id: 'p_bottles', art: 'bottle|GÜL 5 · 10 · 15 · 20·dördü de mavi kapak', date: '25 Nis 2027', time: '06:52', file: 'IMG_20270425_065214.jpg', cam: 'Arka kamera', size: '2,9 MB', loc: 'Otel lobisi, Yenikapı', ev: 'bottles_hotel' },
  { id: 'p_drop', art: 'group|ÖZEL İÇECEK ÇADIRI · YENİKAPI|day', date: '25 Nis 2027', time: '07:18', file: 'IMG_20270425_071803.jpg', cam: 'Arka kamera', size: '3,2 MB', loc: 'Yenikapı start alanı', ev: 'ebru_droppoint' },
  { id: 'p_start', art: 'portrait|F1907 · start çizgisi|day|#D6456B', date: '25 Nis 2027', time: '08:21', file: 'IMG_20270425_082140.jpg', cam: 'Ön kamera', size: '2,1 MB', loc: 'Yenikapı start alanı' },
  { id: 'p_ampul', art: 'bottle|FERRO-K·2 ml · "her pazartesi"', date: '19 Nis 2027', time: '08:40', file: 'IMG_20270419_084011.jpg', cam: 'Arka kamera', size: '2,4 MB', loc: 'Ataşehir', ev: 'ampul_photo' },
  { id: 'p_track', art: 'map|tempo 21,1 km · 1:11:02', date: '17 Nis 2027', time: '07:50', file: 'Screenshot_20270417_075012.png', cam: 'Ekran görüntüsü', size: '0,3 MB', loc: 'Belgrad Ormanı' },
  { id: 'p_kamp', art: 'mountain|KASTAMONU 2015|day', date: '14 Ağu 2015', time: '06:10', file: 'IMG_20150814_061002.jpg', cam: 'Eski telefon yedeği', size: '1,2 MB', loc: 'Ilgaz' },
  { id: 'p_nur', art: 'cafe|nur\'la pazar kahvaltısı|day', date: '11 Nis 2027', time: '10:32', file: 'IMG_20270411_103201.jpg', cam: 'Arka kamera', size: '3,0 MB', loc: 'Kuzguncuk' },
];

export const KARE = {
  me: { user: 'gulyildiz.run', name: 'Gül Yıldız', bio: '🇹🇷 milli atlet · 10K / yarı maraton\nkoş, sonra düşün', posts: 212, followers: '48,2 B', following: 301 },
  stories: [
    { user: 'kaan.fizyo', color: '#C0563B', art: 'bottle|GÜL 15·kırmızı kapak', time: '2 sa', caption: 'işte geliyor 🔥🔥 hazırım', meta: 'Ahırkapı, 15. km · 09:20', ev: 'kaan_story' },
    { user: 'ozanakgul.mgmt', color: '#B08A2E', art: 'office|CANLI · YARI MARATON ÖZEL|day', time: '2 sa', caption: 'canlı yayındayız, gül\'ü izliyoruz 🇹🇷', meta: 'Spor Arena stüdyosu, Ataköy · 09:12', ev: 'ozan_tv' },
    { user: 'istanbulyarimaraton', color: '#2E7D8C', art: 'street|START · YENİKAPI|day', time: '3 sa', caption: 'Elitler yola çıktı!', meta: 'Yenikapı · 08:30' },
  ],
  feed: [
    { user: 'ebru.kalkan', color: '#8E5BB0', art: 'mountain|PALANDÖKEN KAMP|day', loc: 'Palandöken', likes: '3.104', caption: 'bazı rekorlar pistte kırılır, bazıları laboratuvarda. ben pisttekileri seviyorum.', time: '6 gün önce', ev: 'ebru_post', comments: [['gulyildiz.run', 'kime diyorsun ebru'], ['ebru.kalkan', '@gulyildiz.run alınan alınır'], ['kaan.fizyo', 'ayıp']] },
    { user: 'yilmazkoc.coach', color: '#3E7D5A', art: 'group|TAKIM GÜL · 12 YIL|day', loc: 'Yenikapı', likes: '1.877', caption: 'on iki yıl önce Ilgaz\'da on dört yaşında bir kız. yarın yine uçacak. 🙏', time: '1 gün önce', comments: [['gulyildiz.run', '❤️'], ['nur.yildiz', 'hocam iyi ki']] },
    { user: 'novaspor', color: '#1F5FA8', art: 'street|NOVA · YENİ SEZON|dusk', loc: 'İstanbul', likes: '940', caption: 'yeni sezonda büyük bir isim aramıza katılıyor. pazartesi 👀', time: '3 gün önce', comments: [['ozanakgul.mgmt', '🙂']] },
  ],
  myGrid: ['sea||day', 'mountain|ILGAZ|day', 'street|BERLİN 1:09:48|day', 'cafe', 'portrait||day|#D6456B', 'map|tempo', 'group|MİLLİ TAKIM|day', 'sea||dusk', 'forest|BELGRAD|day'],
};

export const FIND = [
  { name: 'Yılmaz Hoca', color: '#3E7D5A', place: 'Ahırkapı, Kennedy Cd. · 15. km içecek masası', time: 'Son konum 08:58', status: 'Paylaşımı 09:02\'de durdurdu', x: 0.62, y: 0.44, ev: 'yilmaz_find' },
  { name: 'Nur abla', color: '#D6456B', place: 'Cerrahpaşa Tıp Fakültesi Hastanesi', time: 'Şimdi', status: 'Paylaşıyor', x: 0.38, y: 0.3 },
  { name: 'Kaan 🤍', color: '#C0563B', place: 'Fatih Emniyet Müdürlüğü', time: 'Şimdi', status: 'Paylaşıyor', x: 0.48, y: 0.22 },
];

export const NOTIF_HISTORY = [
  { app: 'Sohbet', who: 'Nur abla', text: 'GÜL NEREDESİN HASTANEDE MİSİN', time: '10:02' },
  { app: 'Sohbet', who: 'Takım Gül', text: 'Yılmaz Hoca: arkadaşlar kimse basına bir şey söylemesin…', time: '09:55' },
  { app: 'Mesajlar', who: 'Yarış Takip', text: 'F1907 · 17 km: kayıt alınamadı', time: '09:31' },
  { app: 'Kare', who: 'kaan.fizyo', text: 'bir hikâye paylaştı', time: '09:20' },
  { app: 'Sohbet', who: 'Takım Gül', text: 'Yılmaz Hoca: 10\'dayım, gül geçti, uçuyor 🔥', time: '09:06' },
  { app: 'Sohbet', who: 'Takım Gül', text: 'Kaan: hoca 15\'e uğradı, buzluğu getirdi…', time: '09:01' },
  { app: 'Sohbet', who: 'Yılmaz Hoca', text: '15\'liği bu sefer ben ayrı hazırlıycam, yeni karışım. kırmızı kapaklı olan senin, kimseye verme', time: 'Cum 21:14', key: true, ev: 'red_cap_msg' },
  { app: 'Sporlab', who: 'Hesap', text: 'SL-4471 raporunuz kayıtlı ikinci alıcıya iletildi: Y. KOÇ (yilmazkoc.atletizm@posta.com)', time: 'Per 16:41', key: true, ev: 'lab_cc' },
  { app: 'Sporlab', who: 'Hesap', text: 'SL-4471 raporunuz hazır', time: 'Per 16:40' },
];

export const CONTACTS = [['Annem', '#B85B5B'], ['Ebru Kalkan', '#8E5BB0'], ['Kaan 🤍', '#C0563B'], ['Nur abla', '#D6456B'], ['Ozan Akgül', '#B08A2E'], ['Sporlab', '#5E6B78'], ['Yılmaz Hoca', '#3E7D5A']];

export const PAIRS = [
  [['bottles_hotel', 'kaan_story'], "Otelde dört şişe de mavi kapaklı. 15. km'de uzatılan şişenin kapağı kırmızı. Şişe yolda değiştirilmiş."],
  [['yilmaz_find', 'yilmaz_10k'], "08:58'de Ahırkapı'da, konumu 09:02'de kapatıyor, 09:06'da '10'dayım' diyor. Kapalı yolda beş kilometre, dört dakika."],
  [['lab_cc', 'gul_plan'], "Gül hocasına söylememeye karar vermişti. Ama laboratuvar raporu aynı dakika Yılmaz'a da gitmişti."],
  [['ozan_tv', 'ozan_threat'], "Ozan'ın parası yanacaktı, ama yarış boyunca Ataköy'de canlı yayındaydı."],
];

export const TIMELINE = [
  ['25 Nis 07:15', 'Şişeler Yenikapı\'daki çadıra teslim ediliyor', false],
  ['25 Nis 09:20', 'Gül 15. km\'den geçiyor, şişeyi alıyor', true],
  ['25 Nis 09:29', 'Gül 17. km\'de yere yığılıyor', false],
];

export const TIPS = {
  p_bottles: "Gül her yarış sabahı şişelerini fotoğraflarmış. Kapaklara dikkat.",
  p_drop: "Ebru arka planda. Şişeler buradan 08:00'de istasyonlara taşındı.",
  notif: "İki tarih farklı günlere ait: Perşembe ve Cuma.",
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 30, text: "İstanbul Yarı Maratonu'nda milli atlet Gül Yıldız 17. kilometrede yere yığıldı, kurtarılamadı." },
  { id: 'yilmaz1', kind: 'msg', chat: 'yilmaz', after: 95, texts: ['nur kızım telefon sende mi', 'gül\'ün telefonunda özel şeyler var, federasyon falan. kimseye verme', 'akşam bana getir, ben hallederim'] },
  { id: 'r_kaan', kind: 'radio', ev: 'kaan_story', text: "Kaan Demirel'i aldık. Şişeyi o uzatmış, dün gece de kavga etmişler. Savcı sevindi. Ben henüz sevinmedim." },
  { id: 'ebru1', kind: 'msg', chat: 'ebru', after: 170, texts: ['duydum', 'o paylaşım seninle ilgili değildi gül. yemin ederim', 'ben de üç yıl onunla çalıştım. ferro-k bana da verdi'] },
  { id: 'r_find', kind: 'radio', ev: 'yilmaz_find', text: "Yılmaz Koç'un ifadesi: 'Bütün yarış 10. kilometredeydim.' Ahırkapı'daki masa görevlisi sabah buzlukla gelen bir antrenör hatırlıyor. Adını bilmiyor." },
  { id: 'yilmaz2', kind: 'msg', chat: 'yilmaz', ev: 'lab_cc', afterEvent: 'yilmaz1', delay: 60, texts: ['federasyondan aradılar', 'ampul meselesini kim söyledi bunlara', 'gül kızım ben seni korumaya çalışıyordum'] },
];

export const ACCUSE = {
  who: [
    { id: 'yilmaz', label: 'Yılmaz Koç' },
    { id: 'kaan', label: 'Kaan Demirel' },
    { id: 'ebru', label: 'Ebru Kalkan' },
    { id: 'ozan', label: 'Ozan Akgül' },
    { id: 'accident', label: 'Kimse, kalbi dayanmadı' },
  ],
  why: [
    { id: 'expose', label: 'Gül dopingi ifşa edip onu bırakacaktı' },
    { id: 'jealousy', label: 'Aldatma ve kıskançlık' },
    { id: 'rivalry', label: 'Milli takım rekabeti' },
    { id: 'contract', label: 'Cayma bedeli ve sponsorluk' },
  ],
  answer: { who: 'yilmaz', why: 'expose' },
  claims: [
    { text: "Gül'le aramız çok iyiydi. Federasyona gideceğini, beni bırakacağını bilmiyordum. Bilsem konuşurduk.", ok: ['lab_cc'], reply: "Laboratuvar... bana da yollamış. Evet, okudum. Yarıştan sonra konuşacaktık." },
    { text: "O ampuller demir takviyesiydi. On iki yıldır sporcularıma yasaklı tek bir şey vermedim.", ok: ['lab_result', 'ampul_photo'], reply: "Herkes bir şey kullanıyor. Kenya'dakiler, Etiyopya'dakiler... Ben sadece kızımı eşit koşullara getiriyordum." },
    { text: "Yarış boyunca 10. kilometredeydim, yokuşun bitiminde. 15'teki masaya hiç gitmedim.", ok: ['yilmaz_find', 'kaan_group'], reply: "Buzluğu bırakmaya uğradım, iki dakika. Hava sıcaktı. Bu suç mu?" },
    { text: "Kırmızı kapaklı şişeyi ilk kez görüyorum. Bizim şişelerin hepsi mavi kapaklıdır, Gül'ün sabah çektiği fotoğrafa bakın.", ok: ['red_cap_msg'], reply: "Sildim çünkü... Yeni bir karışımdı, elektrolit. Sadece elektrolit." },
    { text: "Gül'ün kalbi zayıftı. Ben sıcaktan korkuyordum zaten. Kaldıramadı.", ok: ['health_report'], reply: "...Ölsün istemedim. Testte çıksın istedim. Bitişte kan alınacaktı; 'dopingli Gül' olacaktı, pazartesi kimse ona inanmayacaktı. Doz fazla geldi. Nem, sıcak... On dört yaşından beri tanıyorum onu." },
  ],
};

export const ENDING = {
  title: "Yılmaz Koç öğleden sonra 15:30'da tutuklandı.",
  paras: [
    "Önce 'kalbi zayıftı' dedi. Sağlık raporunu önüne koyunca sustu.",
    "Gül'e üç yıldır 'demir' diye EPO veriyordu. Laboratuvar raporu ona da gelmişti; Gül'ün pazartesi federasyona gideceğini, yeni sponsorla onu da bırakacağını anladı. Gül konuşursa on iki yıl, bütün madalyalar, kendi adı bitecekti.",
    "Planı onu susturmaktı, öldürmek değil. Yarış sonrası testte uyarıcı çıksın, Gül dopingci diye düşsün, söyledikleri intikam gibi görünsün. 15. kilometreye buzlukla gitti, mavi kapaklıyı aldı, kırmızıyı koydu. Konumunu kapattı. Doz, nem ve on beş kilometre, Gül'ün kalbinin kaldıramayacağı bir şeydi.",
    "Pazartesi sabahı Nur federasyona yalnız gitti. Elinde iki ampul ve kardeşinin telefonu vardı. Ebru Kalkan da gitti, ifade verdi.",
  ],
  art: 'sea||day', credit: 'Ahırkapı, 15. kilometre',
  motive: "Yılmaz'ı doğru buldun ama sebebi yanlış kurdun. Doping dosyası açılmadı; dava 'antrenörün ihmali' diye sürdü.",
  weak: "Yılmaz'ın yalanlarını çürütemedin. Avukatı 'sporcu kendi dopingini kendi yapıyordu' dedi. Gül'ün adı lekeli kaldı.",
  wrong: {
    kaan: "Kaan şişeyi uzatan kişiydi, ama şişe masaya Yılmaz'ın buzluğundan geldi. Kavgaları gerçekti; ölümüyle ilgisi yoktu. İki gün sonra serbest bırakıldı.",
    ebru: "Ebru o sabah Gül'le aynı yarışta koşuyordu; şişeler istasyonlara taşınırken start alanındaydı. Sonradan ifade verdi: Yılmaz'ın ampullerini o da kullanmıştı.",
    ozan: "Ozan para konusunda acımasızdı, ama yarış boyunca Ataköy'de canlı yayındaydı. Gül'ün ölümüyle en çok parayı kaybeden de oydu.",
    accident: "Dosya 'kalp yetmezliği, doping şüphesi' diye kapandı. Gül'ün adı bir dopingci olarak anıldı. Yılmaz Koç yeni bir sporcuyla çalışmaya başladı.",
  },
};
