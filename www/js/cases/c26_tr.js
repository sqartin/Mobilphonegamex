// Bölüm 26: "Kripto". Vaka verisi.

export const META = { title: 'Kripto', place: 'Ataşehir, İstanbul', season: 3 };

export const CASE = {
  id: 26,
  fileNo: '2027/0314',
  owner: 'Barış Önal',
  tagline: "Genç trader Barış Önal iki gün kayıptı. Kayışdağı'nda kendi arabasında bulundu. Cüzdanı bomboş.",
  briefing: [
    "14 Mart, 07:20. Kayışdağı orman yolu, Ataşehir. Koşuya çıkan biri yol cebinde duran beyaz bir Egea'nın içinde kıpırdamayan bir adam görüyor.",
    "Barış Önal, 26 yaşında, kripto trader. Ev arkadaşı Taylan Er cumartesi akşamı kayıp ihbarında bulunmuştu: \"Cuma 22:00 gibi nakit takasına çıktı, bir daha dönmedi.\"",
    "Arabada nakit yok. Barış'ın borsa hesabı cumartesi gecesi boşaltılmış. Herkes takasın soyguna döndüğünü düşünüyor.",
  ],
  radio: "Soygun deyip dosyayı kapatmak kolay. Okan denen aracıyı arıyoruz ama telefonu kapalı. Sen şu telefona bak. Para nereye gittiyse katil de oraya gider.",
  phone: "Yolcu koltuğunun altında bulundu. Şarjı %9. Rakam değil, bir kelime şifreyle kilitli.",
  pinHints: [
    "Taylan şifrenin kurtarma kelimelerinin ilki olduğunu söylüyor. Torpidodaki çelik plakanın ilk satırına bak: paslanan harfleri tamamla.",
    "İlk satır H _ R B _ R. İngilizce, liman demek: harbor.",
  ],
  date: 'Pazar, 14 Mart', dateShort: 'Paz 14 Mart', clock: '08:55', battery: 9,
  rain: false, wifi: 'OnalEr_5G', device: 'Nova 8',
  weather: { temp: '7°', place: 'Ataşehir, parçalı bulutlu', city: 'Ataşehir', now: 'Parçalı bulutlu · Hissedilen 4°', desc: 'Sabah sisi öğlene doğru dağılıyor', note: "Cuma gecesi açık ve ayaz. En düşük 2°, saat 04:00 civarı. Kayışdağı'nda gece hiç yağış olmadı." },
  map: { street: 'Kayışdağı Cd.', water: 'Kayışdağı Göleti' },
  lock: [
    ['Defne Abla (9)', 'barışım ne olur bir ses ver', '08:31'],
    ['Defne Abla', 'Cevapsız arama (14)', '08:29', 'phone'],
    ['Taylan (4)', 'abi neredesin cevap ver artık', 'Cmt 22:40'],
    ['KriptoKasa', 'Çekim işleminiz tamamlandı: 4,10 BTC', 'Cmt 01:14', 'sms'],
  ],
  question: "Barış Önal'ı kim öldürdü?",
  room: 'Sorgu odası · Ataşehir Emniyet · 13:10',
  victim: {
    name: 'Barış Önal',
    age: 26,
    job: 'Kripto trader, ücretli sinyal grubu yöneticisi',
    facts: [
      ['Adres', 'Mavi Konaklar Sitesi B Blok D:14, Ataşehir (ev arkadaşı Taylan Er ile)'],
      ['Bulunduğu', '14 Mart 07:20, Kayışdağı orman yolu, kendi aracının sürücü koltuğunda'],
      ['Torpidoda bulunan', "Çelik bir kurtarma plakası: 24 İngilizce kelime damgalanmış. İlk satır paslanmış, okunabilen harfler: H _ R B _ R. İkinci satır: OYSTER."],
      ['Ev arkadaşının ifadesi', "\"Telefon şifresi kurtarma kelimelerinin ilkiydi. 'Unutursam plakaya bakarım' derdi.\""],
    ],
    reportTitle: 'Adli tıp ön raporu',
    coroner: "Ölüm saati 12 Mart 23:00 ile 13 Mart 02:00 arası. Başın arkasında künt travma, sert bir köşeye çarpmayla uyumlu. Ölü lekeleri sırtta sabitlenmiş: ölümden sonra saatlerce sırtüstü yatmış, sonra oturur hâlde araca konmuş. Sürücü koltuğu en arka konumda; Barış 1,71 boyunda.",
    pin: 'harbor',
    lockType: 'word',
  },
  suspects: [
    { id: 'taylan', name: 'Taylan Er', role: 'Ev arkadaşı, üniversiteden', note: "Kayıp ihbarını o verdi. Barış'ın cuma 22:00'de nakit takasına çıktığını, kendisinin 00:30'da yatıp sabaha kadar uyuduğunu söylüyor.", color: '#5B7CC9' },
    { id: 'okan', name: 'Okan Demirkol', role: 'OTC aracısı, nakitle kripto alıp satıyor', note: "Barış'la cuma gecesi Kayışdağı'nda buluşacaktı. Ceset tam o buluşma noktasında bulundu. Cumartesiden beri telefonu kapalı.", color: '#C9561B' },
    { id: 'melis', name: 'Melis Karan', role: 'Kız arkadaşı', note: "Barış'a yatırım için 120.000 ₺ vermişti, para eridi. Cuma akşamı evde kavga ettiler; 21:40'ta konum paylaşımını kapattı.", color: '#B04A7A' },
    { id: 'selim', name: 'Selim Yaz', role: 'Ücretli sinyal grubunun üyesi', note: "Barış'ın \"kesin yükselir\" dediği coin'de 60.000 ₺ kaybetti. Grupta \"evini biliyorum\" yazdı.", color: '#6F8A3C' },
  ],
};

export const EVIDENCE = {
  okan_meet:      { title: 'Okan: "cuma 22:30, kayışdağı orman yolu, ikinci cep"', time: '10 Mar 19:12', note: "Buluşma noktası cesedin bulunduğu yer. İlk akla gelen Okan.", app: 'Sohbet' },
  okan_cancel:    { title: 'Okan: "bolu dağındayım, takas pazartesiye"', time: '12 Mar 21:50', note: "Takas 21:50'de iptal edilmiş, Barış da \"tamam\" demiş. 22:00'de buluşmaya çıkması için bir sebep kalmamış.", app: 'Sohbet', key: true },
  okan_story:     { title: "Okan'ın hikâyesi: Bolu Dağı Tüneli", time: '12 Mar 22:48', note: "Ölüm saatinde Okan 250 km uzakta, kapanmış bir tünelin kuyruğunda.", app: 'Kare', alibi: 'okan' },
  melis_fight:    { title: 'Melis: "120 binimi geri istiyorum"', time: '12 Mar 21:34', note: "Kavga da para da gerçek. Ama Melis 21:20'de evden çıkmış ve anahtarı bırakmış; Barış 23:04'te hâlâ evde.", app: 'Sohbet' },
  selim_threat:   { title: 'Selim: "evini biliyorum, mavi konaklar b blok"', time: '11 Mar 00:12', note: "Açık bir tehdit. Ama Selim'in o gece Barış'la hiçbir teması yok.", app: 'Sohbet' },
  told_taylan:    { title: 'Barış, Taylan\'a: "okan iptal etti, nakit kasada"', time: '12 Mar 21:55', note: "Taylan takasın iptal olduğunu ve paranın evde olduğunu 21:55'te biliyordu.", app: 'Sohbet', key: true },
  voice_log:      { title: 'Ses kaydı: "işlem günlüğü", 23:04', time: '12 Mar 23:04', note: "Barış 23:04'te evde, soğuk cüzdanın kaybolduğunu anlatıyor. Kaydın sonunda kapıyı Taylan çalıyor.", app: 'Ses Kaydedici', key: true },
  wallet_note:    { title: 'Not: "kasa mini pinini değiştir, T. omzumdan gördü"', time: '11 Mar 10:05', note: "Soğuk cüzdanın pinini Barış dışında bilen tek kişi Taylan'mış.", app: 'Notlar' },
  deleted_taylan: { title: 'Taylan\'ın silinen mesajları: "kasayı ben almadım"', time: '12 Mar 22:49', note: "Taylan iki mesajı herkesten silmiş ama bildirim geçmişinde duruyorlar. Kasa meselesini biliyordu.", app: 'Ayarlar', key: true },
  cloud_login:    { title: 'KriptoKasa: yeni cihazdan giriş, evin Wi‑Fi ağından', time: '13 Mar 01:11', note: "Redmi Note 12 ile, OnalEr_5G ağından girilmiş. SMS kodu Barış'ın kilit ekranından okunmuş olmalı: telefon o saatte evdeydi.", app: 'KriptoKasa', key: true },
  cloud_withdraw: { title: '4,10 BTC çekildi: bc1q8xrv…e4k2', time: '13 Mar 01:14', note: "Bütün bakiye üç dakika içinde tek bir adrese gitmiş. Aynı adrese şubatta da para gönderilmiş.", app: 'KriptoKasa', key: true },
  taylan_address: { title: 'Taylan: "şu adrese at kanka bc1q8xrv…e4k2"', time: '18 Şub 14:31', note: "Bitcoin'lerin gittiği adres, Taylan'ın şubatta borç istediği adres.", app: 'Sohbet', key: true },
  guard_car:      { title: 'Güvenlik: "egea 01:38\'de çıktı, kapşonlu biri"', time: '13 Mar 19:24', note: "Barış'ın arabası 22:00'de değil 01:38'de çıkmış. Otoparka inen kişi gri kapşonlu, sırtında sarı 42.", app: 'Sohbet', key: true },
  hoodie_photo:   { title: 'Halı saha: Taylan, gri kapşonlu, sırtında sarı 42', time: '6 Mar 22:10', note: "Güvenliğin kamerada gördüğü kapşonlu.", app: 'Galeri', key: true },
  taylan_find:    { title: "Taylan'ın konumu: Kayışdağı orman yolu, 01:57", time: '13 Mar 01:57', note: "\"Evde uyuyordum\" diyen Taylan'ın telefonu gece 01:57'de cesedin bulunduğu yolda. 02:03'te paylaşımı kapatmış.", app: 'Bul', key: true },
  seat_tease:     { title: 'Barış: "koltuğu yine en arkaya atmışsın"', time: '24 Oca 11:02', note: "Egea'yı Taylan da kullanıyordu; 1,92 boyuyla koltuğu hep en arkaya itiyordu. Arabada koltuk en arkadaydı.", app: 'Sohbet' },
};

export const HINTS = [
  "Şifre bir kelime: çelik plakadaki ilk kelime. Eksik harfleri tamamla; İngilizce bir kelime.",
  "Okan'la sohbeti sonuna kadar oku. Takas gerçekten yapıldı mı?",
  "Taylan'ın anlattığı saatleri telefondaki kayıtlarla karşılaştır: Ses Kaydedici ve site grubu.",
  "Taylan'ın sohbetinde iki mesaj silinmiş. Bildirimleri çoktan gelmişti: Ayarlar > Bildirimler.",
  "KriptoKasa bir doğrulama kodu istiyor. Mesajlar'da iki kod var; o geceye ait olanı dene.",
  "Paranın gittiği adresi daha önce bir sohbette gördün mü? Taylan'la konuşmada geriye git.",
  "Bul uygulamasında Taylan'ın son konumuna, saatine ve telefonunun modeline bak.",
  "Güvenliğin tarif ettiği kapşonluyu Galeri'de ara.",
];

export const CHATS = [
  {
    id: 'taylan', name: 'Taylan', initials: 'T', color: '#5B7CC9', last: 'Cmt 22:40', unread: 4,
    status: 'son görülme bugün 06:12',
    days: [
      { day: '24 Ocak', msgs: [
        ['me', 'arabamı yine aldın', '11:00'],
        ['me', 'koltuğu yine en arkaya atmışsın 1.92 adam, ayağım pedala yetişmedi 😤', '11:02', { ev: 'seat_tease' }],
        ['them', 'kusura bakma prens 👑', '11:05'],
      ]},
      { day: '18 Şubat', msgs: [
        ['them', 'kanka acil bi iyilik', '14:28'],
        ['them', '0,05 btc atabilir misin ayın birinde öderim', '14:29'],
        ['me', 'yine mi kaldıraç taylan', '14:30'],
        ['them', 'şu adrese at kanka bc1q8xrv…e4k2', '14:31', { ev: 'taylan_address' }],
        ['them', 'son kez yemin', '14:31'],
        ['me', 'attım. son kez', '14:47'],
      ]},
      { day: '11 Mart', msgs: [
        ['them', 'kanka kira bu ay biraz gecikcek', '20:10'],
        ['me', 'sorun değil', '20:31'],
        ['them', 'sen olmasan napardım bilmiyorum', '20:32'],
      ]},
      { day: '12 Mart', msgs: [
        ['me', 'okan iptal etti bu arada, bolu\'da kalmış. nakit kasada duruyor', '21:55', { ev: 'told_taylan' }],
        ['them', 'tamamdır kanka. ben odadayım kulaklık takılı', '21:57'],
        ['them', 'Bu mesaj silindi', '22:46', { deleted: true }],
        ['them', 'Bu mesaj silindi', '22:49', { deleted: true }],
      ]},
      { day: '13 Mart', msgs: [
        ['them', 'kanka nerdesin? okanla iş nasıl gitti yazsana', '01:20'],
        ['me', 'Cevapsız sesli arama', '01:22', { sys: true }],
        ['them', 'abi uyandım yoksun', '09:40'],
        ['them', 'telefonun da kapalı mı ne', '09:41'],
        ['them', 'abi neredesin cevap ver artık', '22:40'],
      ]},
    ],
  },
  {
    id: 'okan', name: 'Okan OTC', initials: 'OK', color: '#C9561B', last: 'Cmt 11:30', unread: 1,
    status: 'son görülme dün 11:31',
    days: [
      { day: '10 Mart', msgs: [
        ['them', 'kardeş cuma olur', '19:10'],
        ['them', 'cuma 22:30, kayışdağı orman yolu, ikinci cep. nakit sende usdt bende', '19:12', { ev: 'okan_meet' }],
        ['me', 'tamam abi 380 hazır olur', '19:20'],
        ['them', 'yeri kimseye söyleme 👍', '19:21'],
      ]},
      { day: '12 Mart', msgs: [
        ['them', 'Cevapsız sesli arama', '21:46', { sys: true }],
        ['them', 'kardeş bolu dağındayım tünelde kaza var kıpırdamıyoruz', '21:50', { ev: 'okan_cancel' }],
        ['them', 'takas pazartesiye kalsın kusura bakma', '21:50'],
        ['me', 'tamam abi. nakit kasada duruyor, pazartesi aynı saat', '21:52'],
      ]},
      { day: '13 Mart', msgs: [
        ['them', 'kardeş pazartesi saat aynı mı, teyit et', '11:30'],
      ]},
    ],
  },
  {
    id: 'melis', name: 'Melis 🤍', initials: 'M', color: '#B04A7A', last: '08:10', unread: 5,
    status: 'son görülme 08:11',
    days: [
      { day: '14 Şubat', msgs: [
        ['them', 'masayı ben ayırttım moda\'da, geç kalma', '17:02'],
        ['me', 'kalmam 🤍', '17:03'],
      ]},
      { day: '12 Mart', msgs: [
        ['them', '120 binimi geri istiyorum barış. annemin altınlarını bozdurdum ben o para için', '21:34', { ev: 'melis_fight' }],
        ['them', 'bir daha arama beni', '21:35'],
        ['them', 'anahtarını masaya bıraktım', '21:36'],
        ['me', 'haklısın. nisana kadar hepsini öderim söz', '22:20'],
        ['me', 'özür dilerim melis', '22:21'],
      ]},
      { day: '13 Mart', msgs: [
        ['them', 'taylan aradı. eve gelmemişsin?', '10:12'],
        ['them', 'barış bu yaptığın çocukça', '10:13'],
        ['them', 'tamam korkmaya başladım', '20:40'],
      ]},
      { day: '14 Mart', msgs: [
        ['them', 'barış ne olur', '08:10'],
      ]},
    ],
  },
  {
    id: 'vip', name: 'Önal Sinyal VIP 🚀', initials: 'VIP', color: '#6F8A3C', last: 'Cmt 13:02', unread: 12, group: true,
    status: 'Sen, Selim Y., Kaan, Mert, +38',
    days: [
      { day: '2 Mart', msgs: [
        ['me', 'PEPEX 3x yapar. giriş 0,0041 sabır 🚀', '10:02'],
        ['Kaan', 'girdim hocam', '10:05'],
        ['Selim Y.', 'birikimin hepsi girdi 🙏 sana güveniyorum', '10:09'],
      ]},
      { day: '10 Mart', msgs: [
        ['Selim Y.', '-%71 hocam???', '09:12'],
        ['me', 'piyasa genel düştü, panik yok', '09:40'],
        ['Selim Y.', 'panik yok mu 60 bin gitti', '09:41'],
      ]},
      { day: '11 Mart', msgs: [
        ['Selim Y.', 'evini biliyorum. mavi konaklar b blok. paramı geri ver', '00:12', { ev: 'selim_threat' }],
        ['Kaan', 'selim abi abartma', '00:15'],
        ['me', 'selim özelden konuşalım', '00:20'],
      ]},
      { day: '13 Mart', msgs: [
        ['Mert', 'hoca 2 gündür yok', '12:58'],
        ['Selim Y.', 'kaçmış 😂 grubu kapatın', '13:02'],
      ]},
    ],
  },
  {
    id: 'site', name: 'Mavi Konaklar B Blok', initials: 'MK', color: '#6F7A66', last: 'Cmt 19:31', unread: 6, group: true,
    status: 'Güvenlik Bekir, Nurten H., Taylan, Sen, +21',
    days: [
      { day: '8 Mart', msgs: [
        ['Yönetim', 'Otopark kumandaları yenilendi, eskiler çalışmayacaktır.', '10:00'],
      ]},
      { day: '13 Mart', msgs: [
        ['Taylan', 'B-14\'ten Barış\'ı gören oldu mu? dün geceden beri ulaşamıyoruz 🙏', '19:10'],
        ['Nurten H.', 'yok yavrum görmedim, inşallah bir şey yoktur', '19:15'],
        ['Güvenlik Bekir', 'Barış Bey\'in beyaz Egea gece 01:38\'de çıktı kapıdan. 01:35\'te otoparka inen birini kamerada gördüm, gri kapşonlu, sırtında sarı 42 gibi bi şey yazıyordu. Barış Bey sandım', '19:24', { ev: 'guard_car' }],
        ['Taylan', 'o barıştı herhalde', '19:27'],
        ['Güvenlik Bekir', 'kayıt duruyor, polis isterse veririm', '19:30'],
        ['Taylan', 'gerek yok abi, polise ben söylerim', '19:31'],
      ]},
    ],
  },
  {
    id: 'defne', name: 'Defne Abla', initials: 'D', color: '#C9961B', last: '08:31', unread: 9,
    status: 'çevrimiçi',
    days: [
      { day: '12 Mart', msgs: [
        ['me', 'abla pazar kahvaltıya geliyorum', '22:52'],
        ['me', 'duru\'ya lego aldım uzay gemisi olan 🚀', '22:52'],
        ['them', 'yaşasın 😍 ara bi sesini duyayım', '22:53'],
        ['them', 'sesin tuhaftı. taylan\'la bi şey mi oldu?', '23:02'],
        ['me', 'yok abla pazar anlatırım. duru\'yu öp benim için', '23:03'],
      ]},
      { day: '13 Mart', msgs: [
        ['them', 'barış?', '12:10'],
        ['them', 'taylan aradı, polise gidiyormuş. barışım neredesin', '18:30'],
      ]},
      { day: '14 Mart', msgs: [
        ['them', 'kahvaltıyı hazırladım. duru kapıda bekliyor', '08:20'],
        ['them', 'barışım ne olur bir ses ver', '08:31'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Defne Abla', type: 'missed', time: '08:29', day: 'Bugün' },
  { name: 'Defne Abla', type: 'missed', time: '18:31', day: 'Dün' },
  { name: 'Taylan', type: 'missed', time: '01:22', day: 'Dün' },
  { name: 'Defne Abla', type: 'out', time: '22:55', day: 'Cuma', dur: '6 dk' },
  { name: 'Okan OTC', type: 'missed', time: '21:46', day: 'Cuma' },
  { name: 'Melis 🤍', type: 'in', time: '21:25', day: 'Cuma', dur: 'reddedildi' },
  { name: 'Anadolu Bank', type: 'in', time: '15:20', day: 'Cuma', dur: '2 dk' },
  { name: 'Selim (VIP)', type: 'missed', time: '00:18', day: '11 Mar' },
];

export const MAILS = [
  {
    id: 'm1', from: 'KriptoKasa Güvenlik', addr: 'guvenlik@kriptokasa.com', subject: 'Yeni cihazdan giriş yapıldı', time: '01:11', date: '13 Mar', unread: true,
    body: [
      'Merhaba Barış,',
      'Hesabınıza yeni bir cihazdan giriş yapıldı: Redmi Note 12 · Ataşehir, İstanbul.',
      'Giriş, telefonunuza gönderilen SMS doğrulama kodu ile onaylandı.',
      'Bu siz değilseniz hemen şifrenizi değiştirin ve destek ekibimize yazın.',
    ],
  },
  {
    id: 'm2', from: 'KriptoKasa', addr: 'bildirim@kriptokasa.com', subject: 'Çekim talebiniz tamamlandı', time: '01:14', date: '13 Mar', unread: true,
    body: [
      '4,10000000 BTC tutarındaki çekim talebiniz blokzincire gönderildi.',
      'Alıcı adres ve işlem ayrıntıları için uygulamaya giriş yapın.',
      'Çekimler geri alınamaz.',
    ],
  },
  {
    id: 'm3', from: 'Anadolu Bank', addr: 'dekont@anadolubank.com.tr', subject: 'Nakit çekim dekontu', time: '15:42', date: '12 Mar', unread: false,
    body: [
      'Sayın Barış Önal,',
      'Ataşehir Şubesi\'nden 380.000,00 TL nakit çekim işleminiz gerçekleşmiştir.',
      'Dekont ektedir.',
    ],
  },
  {
    id: 'm4', from: 'Kasa Mini', addr: 'siparis@kasamini.com', subject: 'Soğuk cüzdanınız yola çıktı', time: '09:40', date: '2 Oca', unread: false,
    body: [
      'Kasa Mini donanım cüzdanınız kargoya verildi.',
      'Unutmayın: 24 kelimelik kurtarma kartınızı ve pin kodunuzu kimseyle paylaşmayın. Cihazı bulan ve pini bilen herkes varlıklarınıza erişebilir.',
    ],
  },
  {
    id: 'm5', from: 'Mavi Konaklar Yönetimi', addr: 'yonetim@mavikonaklar.com', subject: 'Mart aidatı', time: '10:00', date: '1 Mar', unread: false,
    body: ['B-14 için mart aidatı 2.850 TL\'dir. Son ödeme 15 Mart.'],
  },
];

export const SMS = [
  { from: 'KriptoKasa', text: 'Yeni cihaz giriş kodunuz: 731964. Bu kodu kimseyle paylaşmayın.', time: '13 Mar 01:11' },
  { from: 'Anadolu Bank', text: 'Hesabınızdan 380.000,00 TL nakit çekilmiştir. ATAŞEHİR ŞB.', time: '12 Mar 15:42' },
  { from: 'KriptoKasa', text: 'Giriş kodunuz: 508213. Bu kodu kimseyle paylaşmayın.', time: '11 Mar 16:38' },
  { from: 'Turkcell', text: 'Faturanız 412,50 TL. Son ödeme 18 Mart.', time: '9 Mar' },
];

export const NOTES = [
  { id: 'n1', title: 'yapılacaklar', date: '11 Mar 10:05', body: "- kasa mini pinini değiştir (T. bi kere omzumdan gördü!!)\n- okan cuma 22:30, nakit 380\n- melis'e ödeme planı yap\n- duru'ya lego 🚀", ev: 'wallet_note' },
  { id: 'n2', title: 'işlem kuralları', date: '2 Oca', body: "1) kaldıraç yok\n2) spot'taki btc'ye dokunma\n3) kimseye adres verme\n4) taylan'a borç verme (!!)" },
  { id: 'n3', title: 'duru', date: '1 Mar', body: "23 mart 6 yaşında\nlego uzay gemisi\nabla pastayı kendisi yapacakmış" },
];

export const PHOTOS = [
  { id: 'p_drawer', art: 'office|ÇEKMECE 2 · BOŞ??|night', date: '12 Mar 2027', time: '22:38', file: 'IMG_20270312_223802.jpg', cam: 'Arka kamera', size: '2,4 MB', loc: 'Mavi Konaklar B Blok D:14' },
  { id: 'p_cash', art: 'receipt|ANADOLU BANK ATAŞEHİR ŞB. · 12.03.2027 15:42 · NAKİT ÇEKİM · 380.000,00 TL', date: '12 Mar 2027', time: '15:44', file: 'IMG_20270312_154410.jpg', cam: 'Arka kamera', size: '1,9 MB', loc: 'Ataşehir' },
  { id: 'p_hoodie', art: 'portrait|taylan · halı saha · sırtında sarı 42|night|#7A7F87', date: '6 Mar 2027', time: '22:10', file: 'IMG_20270306_221002.jpg', cam: 'Arka kamera', size: '2,8 MB', loc: 'Ataşehir Halı Saha', ev: 'hoodie_photo' },
  { id: 'p_chart', art: 'screenshot|BTC 3.412.000 ₺ · spot: 4,10 BTC · hedef 5 🚀', date: '11 Mar 2027', time: '16:41', file: 'Screenshot_20270311_164102.png', cam: 'Ekran görüntüsü', size: '0,6 MB', loc: 'Ataşehir' },
  { id: 'p_car', art: 'car|34 BNR 126|day|#E9E9E6', date: '2 Mar 2027', time: '13:20', file: 'IMG_20270302_132011.jpg', cam: 'Arka kamera', size: '3,1 MB', loc: 'Mavi Konaklar otoparkı' },
  { id: 'p_wallet', art: 'doc|KASA MINI · KURTARMA KARTI · 24 KELİME', date: '3 Oca 2027', time: '21:15', file: 'IMG_20270103_211544.jpg', cam: 'Arka kamera', size: '2,2 MB', loc: 'Mavi Konaklar B Blok D:14' },
  { id: 'p_melis', art: 'cafe|14 şubat · melis 🤍|dusk', date: '14 Şub 2027', time: '18:30', file: 'IMG_20270214_183020.jpg', cam: 'Arka kamera', size: '2,6 MB', loc: 'Moda, Kadıköy' },
];

export const KARE = {
  me: { user: 'barisonal.btc', name: 'Barış Önal', bio: 'trader · ataşehir\nyatırım tavsiyesi değildir 🙃', posts: 61, followers: '8.412', following: 189 },
  stories: [
    { user: 'okan.otc', color: '#C9561B', art: 'street|BOLU DAĞI TÜNELİ|night', time: '1 g', caption: 'tünelde kaza, 2 saattir buradayız 🙄', meta: 'Bolu Dağı Tüneli · Cum 22:48', ev: 'okan_story' },
    { user: 'taylaner', color: '#5B7CC9', art: 'portrait|KAYIP · Barış Önal|day|#2E4A7A', time: '14 sa', caption: 'kardeşimi gören duyan ulaşsın 🙏', meta: 'Ataşehir · Cmt 18:20' },
    { user: 'selimyaz', color: '#6F8A3C', art: 'screenshot|PEPEX -%71 · teşekkürler hocam 👏', time: '2 g', caption: '', meta: 'Galeriden · 10 Mart' },
  ],
  feed: [
    { user: 'barisonal.btc', color: '#C9961B', art: 'screenshot|BTC/TRY 3.412.000 · +%4,2', loc: 'Ataşehir', likes: '1.204', caption: 'sabır. hep sabır.', time: '3 gün önce', comments: [['taylaner', 'kral 👑'], ['selimyaz', 'pepex ne oldu hocam']] },
    { user: 'taylaner', color: '#5B7CC9', art: 'group|perşembe halı saha · 7-5|night', loc: 'Ataşehir Halı Saha', likes: '64', caption: 'kaleci yine biz 🧤', time: '8 Mart', comments: [['barisonal.btc', 'sarı 42 sahanın kralı']] },
    { user: 'melis.karan', color: '#B04A7A', art: 'cafe||dusk', loc: 'Moda', likes: '212', caption: '🤍', time: '14 Şubat', comments: [['barisonal.btc', 'her şey için']] },
  ],
  myGrid: ['screenshot|BTC · +%12', 'sea||dusk', 'car|34 BNR 126|day|#E9E9E6', 'cafe||day', 'group|halı saha|night', 'mountain||snow'],
};

export const VOICE = {
  name: 'İşlem günlüğü 12.03',
  date: '12 Mar 2027, 23:04',
  dur: 68,
  ev: 'voice_log',
  lines: [
    [1, '[klavye sesi]', 'sfx'],
    [4, 'Barış: İşlem günlüğü. Cuma, on iki mart. Okan takası pazartesiye attı. Nakit kasada, üç yüz seksen.', 'v1'],
    [14, "Barış: BTC üç milyon dört yüzün üstünde kapattı. Spot'taki dört virgül bire dokunmuyorum.", 'v1'],
    [24, '[uzun bir nefes]', 'sfx'],
    [27, 'Barış: Bir de... Kasa Mini çekmecede yok. Kurtarma kartı da yok. Perşembe yerindeydi.', 'v1'],
    [37, 'Barış: Melis anahtarı bıraktı gitti, pini nereden bilsin. Pini bilen bir tek...', 'v1'],
    [45, '[kapı tıklatılıyor]', 'sfx'],
    [48, 'Taylan: Kanka, uyumadın mı? Bi çıksana, bi şey konuşalım.', 'v2'],
    [54, 'Barış: Geliyorum. Ben de seninle konuşacaktım zaten.', 'v1'],
    [60, '[kapı kapanıyor]', 'sfx'],
    [66, '[kayıt durduruldu]', 'sfx'],
  ],
};

export const VOICE_OTHERS = [['İşlem günlüğü 11.03', '11 Mar 2027 · 23:40', 52], ['İşlem günlüğü 10.03', '10 Mar 2027 · 23:58', 71], ['Kayıt 014', '27 Şub 2027 · 14:10', 9]];

export const FIND = [
  { name: 'Taylan Er', color: '#5B7CC9', place: 'Kayışdağı orman yolu, Ataşehir', time: 'Son konum Cmt 01:57', status: "Redmi Note 12 · Paylaşımı Cmt 02:03'te durdurdu", x: 0.72, y: 0.26, ev: 'taylan_find' },
  { name: 'Melis Karan', color: '#B04A7A', place: 'Mavi Konaklar Sitesi, Ataşehir', time: 'Son konum Cum 21:38', status: "Paylaşımı Cum 21:40'ta durdurdu", x: 0.44, y: 0.58 },
  { name: 'Defne Abla', color: '#C9961B', place: 'Kozyatağı, Kadıköy', time: 'Şimdi', status: 'Paylaşıyor', x: 0.18, y: 0.82 },
];

export const NOTIF_HISTORY = [
  { app: 'Sohbet', who: 'Defne Abla', text: 'barışım ne olur bir ses ver', time: 'Paz 08:31' },
  { app: 'Sohbet', who: 'Taylan', text: 'abi neredesin cevap ver artık', time: 'Cmt 22:40' },
  { app: 'Sohbet', who: 'Mavi Konaklar B Blok', text: "Güvenlik Bekir: Barış Bey'in beyaz Egea gece 01:38'de çıktı…", time: 'Cmt 19:24' },
  { app: 'Sohbet', who: 'Taylan', text: 'kanka nerdesin? okanla iş nasıl gitti yazsana', time: 'Cmt 01:20' },
  { app: 'Mesajlar', who: 'KriptoKasa', text: 'Çekim işleminiz tamamlandı: 4,10 BTC', time: 'Cmt 01:14' },
  { app: 'Mesajlar', who: 'KriptoKasa', text: 'Yeni cihaz giriş kodunuz: 731964. Bu kodu kimseyle paylaşmayın.', time: 'Cmt 01:11' },
  { app: 'Sohbet', who: 'Defne Abla', text: "sesin tuhaftı. taylan'la bi şey mi oldu?", time: 'Cum 23:02' },
  { app: 'Sohbet', who: 'Taylan', text: "kartı da kasayı da ben almadım tamam mı. melis'e sor", time: 'Cum 22:49', key: true, ev: 'deleted_taylan' },
  { app: 'Sohbet', who: 'Taylan', text: 'abi o kasa meselesini yarın konuşalım, sinirliyim şu an', time: 'Cum 22:46', key: true, ev: 'deleted_taylan' },
  { app: 'Sohbet', who: 'Okan OTC', text: 'kardeş bolu dağındayım tünelde kaza var…', time: 'Cum 21:50' },
  { app: 'Sohbet', who: 'Melis 🤍', text: 'bir daha arama beni', time: 'Cum 21:35' },
];

export const CLOUD = {
  name: 'KriptoKasa',
  code: '731964',
  album: 'Hesap: barisonal · Spot cüzdan',
  members: 'Bağlı cihazlar: Nova 8, Redmi Note 12',
  files: ['BTC 0,00000', 'ETH 0,0000', 'USDT 12,40', 'TRY 0,00'],
  log: [
    { who: 'Hesap', text: '4,10 BTC çekildi. Alıcı adres: bc1q8xrv…e4k2. Ağ ücreti 0,00021 BTC.', time: '13 Mar 01:14', dev: 'Redmi Note 12 · OnalEr_5G · Ataşehir', ev: 'cloud_withdraw', alert: true },
    { who: 'Hesap', text: 'Çekim için kayıtlı adres seçildi: bc1q8xrv…e4k2.', time: '13 Mar 01:13', dev: 'Redmi Note 12 · OnalEr_5G · Ataşehir', alert: true },
    { who: 'Hesap', text: 'Yeni cihazdan giriş: Redmi Note 12. SMS doğrulama kodu ile onaylandı.', time: '13 Mar 01:11', dev: 'Redmi Note 12 · OnalEr_5G · Ataşehir', ev: 'cloud_login', alert: true },
    { who: 'Hesap', text: 'Piyasa satışı: 0,2 BTC → TRY.', time: '11 Mar 16:40', dev: 'Nova 8 · OnalEr_5G' },
    { who: 'Hesap', text: 'Giriş yapıldı.', time: '11 Mar 16:38', dev: 'Nova 8 · OnalEr_5G' },
    { who: 'Hesap', text: '0,05 BTC çekildi. Alıcı adres: bc1q8xrv…e4k2. Adres kaydedildi.', time: '18 Şub 14:46', dev: 'Nova 8 · Ataşehir' },
  ],
};

export const CONTACTS = [['Defne Abla', '#C9961B'], ['Taylan', '#5B7CC9'], ['Melis 🤍', '#B04A7A'], ['Okan OTC', '#C9561B'], ['Site Güvenlik', '#6F7A66'], ['Selim (VIP)', '#6F8A3C'], ['Anadolu Bank', '#2E6F73']];

export const PAIRS = [
  [['guard_car', 'hoodie_photo'], "Güvenliğin kamerada gördüğü kapşonlu Taylan'ın halı saha kapşonlusu: gri, sırtında sarı 42."],
  [['cloud_withdraw', 'taylan_address'], "Bitcoin'ler Taylan'ın şubatta borç istediği adrese gitmiş."],
  [['told_taylan', 'okan_cancel'], "Taylan takasın iptal olduğunu 21:55'te öğrenmişti. 01:20'deki \"okanla iş nasıl gitti\" mesajı tiyatro."],
  [['seat_tease', 'taylan_find'], "Koltuk en arkadaydı. Egea'yı Kayışdağı'na 1,92 boyunda biri sürmüş; Taylan'ın telefonu da 01:57'de oradaymış."],
  [['okan_meet', 'okan_story'], "Ceset Okan'la buluşma noktasında bulundu ama Okan o saatte Bolu'daydı. Biri bu buluşmayı biliyordu ve kullandı."],
];

export const TIMELINE = [
  ['12 Mar 23:00', 'Adli tıp: ölüm saati 23:00 – 02:00', true],
  ['13 Mar 18:05', 'Taylan Er kayıp ihbarında bulunuyor', false],
  ['14 Mar 07:20', 'Ceset Kayışdağı orman yolunda, aracın içinde bulunuyor', false],
];

export const TIPS = {
  p_drawer: '22:38. Barış boş çekmeceyi fotoğraflamış. Hemen ardından kime ne sordu?',
  p_hoodie: 'Bu kapşonluyu biri başka bir yerde de tarif etti.',
  voice: "23:04. Taylan'a göre Barış bu saatte çoktan evden çıkmıştı.",
  notif: "Cuma 22:46 ve 22:49: Taylan'ın sohbetinde silinen iki mesaj bunlar.",
  cloud: 'Kod telefona Cmt 01:11\'de geldi. O saatte telefon evdeydi. Kodu kilit ekranından kim okudu?',
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 40, title: 'Ataşehir', text: "Kayışdağı'nda aracında ölü bulunan 26 yaşındaki trader'ın kripto hesabının boşaltıldığı ortaya çıktı. Polis, nakit takası için buluşacağı kişiyi arıyor." },
  { id: 'taylan1', kind: 'msg', chat: 'taylan', after: 95, texts: ['telefonunu polis bulmuş dediler', 'kim bakıyorsa okan denen adamı bulun lütfen', 'o gece nakit çantasıyla çıktı, gözümle gördüm'] },
  { id: 'r_okan', kind: 'radio', ev: 'okan_story', text: "Komiser Aylin: Okan'ı Bolu'da HGS kaydı da gösteriyor, tünelden 01:30'da çıkmış. En kolay şüphelimiz gitti. Tebrikler, cidden." },
  { id: 'melis1', kind: 'msg', chat: 'melis', read: 'melis', after: 60, texts: ['bu numaraya polis bakıyormuş', 'taylan dün beni aradı, "kasayı sen mi aldın" diye sordu', 'barış bana o kasadan hiç bahsetmemişti ki'] },
  { id: 'taylan2', kind: 'msg', chat: 'taylan', ev: 'cloud_withdraw', texts: ['bi şey diyecem', "melis'te de evin anahtarı vardı", 'kasanın yerini o da biliyordu bence'] },
  { id: 'r_find', kind: 'radio', ev: 'taylan_find', text: "Komiser Aylin: Taylan'ı merkeze çağırdım, \"ifadeni imzalaman lazım\" diye. Telefonunu da yanında getirsin dedim. Sen dosyayı doldur." },
];

export const ACCUSE = {
  who: [
    { id: 'taylan', label: 'Taylan Er' },
    { id: 'okan', label: 'Okan Demirkol' },
    { id: 'melis', label: 'Melis Karan' },
    { id: 'selim', label: 'Selim Yaz' },
  ],
  why: [
    { id: 'wallet', label: 'Soğuk cüzdan ve borsa hesabındaki Bitcoin' },
    { id: 'cash', label: 'Takas için çekilen nakit, soygun' },
    { id: 'jealousy', label: 'Kıskançlık, ayrılık' },
    { id: 'loss', label: 'Sinyal grubunda kaybettirilen para' },
  ],
  answer: { who: 'taylan', why: 'wallet' },
  claims: [
    { text: "Barış cuma 22:00 gibi evden çıktı. Okan'la takas yapacaktı, nakit çantası elindeydi. O adamı bulun.", ok: ['okan_cancel', 'voice_log', 'guard_car'], reply: "Belki 22:00 değildi, saati karıştırmışımdır. Ama çıktı. Ben kapının sesini duydum." },
    { text: "Takasın iptal olduğunu bilmiyordum ki. Bilsem gece 01:20'de \"okanla iş nasıl gitti\" diye yazar mıydım?", ok: ['told_taylan'], reply: "...Görmemişimdir. Kulaklık takılıydı dedim ya." },
    { text: "Ben bütün gece evdeydim. 00:30'da yattım, sabah 09:40'ta kalktım. Kapıdan dışarı adım atmadım.", ok: ['taylan_find', 'hoodie_photo', 'guard_car'], reply: "Uyuyamadım, yürüyüşe çıktım. Kayışdağı'na yürürüm ben, sorun halı sahadakilere." },
    { text: "Soğuk cüzdan mı? Barış'ın öyle bir şeyi olduğunu bile bilmiyordum. Ben kriptodan anlamam.", ok: ['deleted_taylan', 'wallet_note'], reply: "Tamam, konuştuk. Kasayı soruyordu. Almadım dedim, o kadar." },
    { text: "Hesaba ben girmedim. O adres de benim değil. Barış parayı kendisi bir yere saklamıştır.", ok: ['cloud_login', 'taylan_address', 'cloud_withdraw'], reply: "...Kasayı perşembe aldım. Borcum vardı, adamlar kapıya gelecekti, geri koyacaktım. Cuma gecesi odaya girdi, \"sen misin\" dedi. Bağırdık, ittim. Masanın köşesine düştü. Kalkmadı. Sonra kod ekrana düştü. Ben sadece... okudum." },
  ],
};

export const ENDING = {
  title: "Taylan Er saat 15:20'de tutuklandı.",
  paras: [
    "Önce ağladı, sonra anlattı. Kaldıraçlı işlemlerde batmıştı. Borç aldığı adamlar kapıya gelmeye başlamıştı.",
    "Kasa Mini'yi perşembe çekmeceden aldı. Pinini aylar önce Barış'ın omzunun üstünden görmüştü. Cuma gecesi Barış boş çekmeceyi fark edince her şey çözüldü. Odada tartıştılar, Barış masanın köşesine düştü.",
    "Taylan saatlerce oturdu. Sonra borsaya kendi telefonundan girmeyi denedi; doğrulama kodu Barış'ın kilit ekranına düştü. Parayı kendi adresine çekti, Barış'ı arabaya taşıdı, Okan'ın buluşma yerine bıraktı, dört kilometre yürüyerek eve döndü. 01:20'de \"kanka nerdesin\" diye yazdı.",
    "380.000 lira halı saha çantasında bulundu. Defne pazar sabahı kahvaltı sofrasını kurmuştu. Duru'nun legosu hâlâ paketinde.",
  ],
  art: 'forest|KAYIŞDAĞI|dusk',
  credit: 'Kayışdağı orman yolu, ikinci cep',
  motive: "Taylan'ı doğru buldun ama sebebi yanlış kurdun. Avukatı \"nakit hiç evden çıkmadı, soygun yok\" dedi ve dosyan dağıldı.",
  weak: "Taylan'ın ifadesindeki yalanları çürütemedin. \"Yürüyüşe çıktım\" dedi, avukatı geri kalanını halletti.",
  wrong: {
    okan: "Okan gözaltına alındı. Ama Bolu Dağı Tüneli'ndeki kaza kuyruğunda, HGS ve trafik kameralarında 01:30'a kadar görünüyordu. Ertesi gün bırakıldı.",
    melis: "Melis'in öfkesi gerçekti, parası da. Ama 21:20'de evden çıkmış, anahtarı masaya bırakmıştı. Barış 23:04'te hâlâ hayattaydı.",
    selim: "Selim'in tehdidi ayrı bir dosyaya girdi. O gece Pendik'te gece vardiyasındaydı; kart giriş kayıtları sabaha kadar fabrikadaydı.",
  },
};
