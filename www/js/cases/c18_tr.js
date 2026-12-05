// "Kar Fırtınası": vaka verisi (Bölüm 18, Palandöken).

export const META = { title: 'Kar Fırtınası', place: 'Palandöken, Erzurum', season: 2 };

export const CASE = {
  id: 18,
  fileNo: '2027/0116',
  owner: 'Doruk Ay',
  tagline: 'Kayak hocası Doruk Ay tipide karın içinde bulundu. Otel "gece kayağa çıktı" diyor. Kayakları hiç ayağına girmemiş.',
  briefing: [
    '16 Ocak, 07:10. Palandöken, Ejder üst istasyonunun 400 metre altı. Bütün gece tipi vardı.',
    'Doruk Ay, 31 yaşında, Kristal Dağ Otel\'in baş kayak hocası. Pist ekibi onu sabah kar motorunun yanında, karın içinde buldu.',
    'Otel "fırtınada gece kayağına çıkmış, kaybolmuş" diyor. Ama kayakları hâlâ kar motorunun sepetinde, bağlıydı.',
  ],
  radio: 'Eksi on dört derece, parmaklarım donuyor. Telefon sende. Herkes "kaza" deyip otele dönmek istiyor. Bir sebep ver bana.',
  phone: 'Montunun iç cebinde, karın altında bulundu. Soğuktan şarjı %9. Desen kilidi var; buzlanmış camda parmak izi duruyor.',
  pinHints: ['Desen kilidi. Camdaki iz bir şekil çiziyor; Doruk\'un hayalindeki okulun adıyla aynı şey.', 'Bir zirve: sol alt köşeden başla, bir yukarı, tepede ortaya, sonra sağdan aşağı. 7-4-2-6-9.'],
  date: 'Cumartesi, 16 Ocak', dateShort: 'Cmt 16 Oca', clock: '08:05', battery: 9,
  rain: false, wifi: 'KristalDag_Personel', device: 'Nova 8',
  weather: { temp: '-14°', place: 'Palandöken, karlı', city: 'Erzurum', now: 'Kar · Hissedilen -22°', desc: 'Tipi sabaha karşı diniyor', note: 'Dün 22:00 – 02:00: tipi, rüzgâr 70 km/sa, görüş 20 metrenin altında. Teleferikler 17:00\'de kapandı.' },
  map: { street: 'Kayak Merkezi Yolu', water: 'Ejder Tepesi' },
  lock: [
    ['Seda ❤️ (6)', 'lütfen bir şey yaz', '00:42'],
    ['Efe (2)', 'abi neredesin', '23:20'],
    ['Kristal Kayak Okulu (9)', 'Hamit: 1 numaralı kar motoru garajda yok', '06:31'],
    ['Anam', 'Cevapsız arama', '07:50', 'phone'],
  ],
  question: 'Doruk Ay\'ın ölümünden kim sorumlu?',
  room: 'Sorgu odası · Palandöken Jandarma Karakolu · 10:30',
  victim: {
    name: 'Doruk Ay', age: 31, job: 'Kayak hocası, Kristal Dağ Otel',
    facts: [
      ['Adres', 'Kristal Dağ Otel personel lojmanı, Palandöken'],
      ['Bulunduğu', '16 Ocak 07:10, Ejder üst istasyonunun 400 m altı'],
      ['Hayali', 'Kendi okulu: "Zirve 3176 Kayak Okulu". Adını Ejder Tepesi\'nin yüksekliğinden alacaktı.'],
      ['Telefon', 'Desen kilitli. Buzlanmış camda eldivensiz bir parmağın bıraktığı iz: sol alttan çıkıp tepeye varan, sonra sağ alta inen kırık bir çizgi.'],
    ],
    coroner: 'Ölüm saati 22:30 ile 01:00 arası. Ölüm nedeni hipotermi. Ama başın arkasında düşmeyle zor açıklanan bir darbe var; darbeden sonra bir dakika içinde bilincini kaybetmiş olmalı. Ayağında kayak botu değil kar botu var. Kolunda akıllı saati takılı.',
    lockType: 'pattern',
    pin: '74269',
  },
  suspects: [
    { id: 'kaan', name: 'Kaan Bayraktar', role: 'Rakip kayak okulunun hocası', note: 'Doruk onu federasyona şikâyet etmiş, lisansı askıya alınmış. Dün öğlen pistte herkesin önünde kavga ettiler.', color: '#5B7CC9' },
    { id: 'necdet', name: 'Necdet Sarı', role: 'Kristal Dağ Otel\'in sahibi', note: 'Doruk sezon sonunda ayrılıp kendi okulunu açacaktı. Gece otelin kar motorlarından biri Necdet\'in kartıyla çıkmış.', color: '#7E6B4F' },
    { id: 'seda', name: 'Seda Koç', role: 'Resepsiyonist, Doruk\'un sevgilisi', note: 'Akşam Doruk\'la kavga etmiş. Gece nöbetindeydi. Doruk\'u en son o görmüş.', color: '#9B5D8C' },
    { id: 'efe', name: 'Efe Sarı', role: 'Otel sahibinin oğlu, çocukluk arkadaşı', note: 'Sabah arama ekibine ilk katılan o oldu. Gece otelden hiç çıkmadığını söylüyor.', color: '#C9961B' },
  ],
};

export const EVIDENCE = {
  kaan_threat:   { title: 'Kaan: "bunu ödeyeceksin"', time: '15 Oca 13:20', note: 'Pistteki kavgadan sonra yazılmış. Tehdit gibi, ama tek başına bir şey kanıtlamaz.', app: 'Sohbet' },
  kaan_story:    { title: 'Kaan\'ın hikâyesi: Erzurum Havalimanı', time: '15 Oca 22:44', note: 'Doruk\'un saati 22:47\'de düşme algıladı. Kaan o sırada 25 km uzakta, gelen yolcu salonunda.', app: 'Kare', alibi: 'kaan' },
  necdet_mail:   { title: 'Necdet: "cezai şartı mahkemede konuşuruz"', time: '13 Oca 18:12', note: 'Necdet, Doruk\'un ayrılıp müşterileri götürmesinden korkuyordu.', app: 'E-posta' },
  necdet_card:   { title: 'Necdet: "kartımı Efe\'ye bıraktım"', time: '15 Oca 21:40', note: 'Necdet gece hastanede. Garaj kartı oğlu Efe\'de.', app: 'Sohbet', key: true, alibi: 'necdet' },
  seda_fight:    { title: 'Seda: "ya o dağ ya ben"', time: '15 Oca 20:03', note: 'Akşam kavga etmişler. Ama Seda gece nöbetteydi.', app: 'Sohbet' },
  seda_story:    { title: 'Seda\'nın hikâyesi: lobi bomboş', time: '15 Oca 22:46', note: 'Seda 22:46\'da resepsiyonda. Şömine başındaki koltuklar boş: Efe orada değil.', app: 'Kare', key: true, alibi: 'seda' },
  snow_log:      { title: 'Garaj: 2 numara N. SARI kartıyla çıktı', time: '15 Oca 23:04', note: 'Kar motoru 1 (Doruk) 22:12\'de çıktı, dönmedi. Kar motoru 2 Necdet\'in kartıyla 22:21\'de çıktı, 23:04\'te döndü.', app: 'E-posta', key: true },
  find_efe:      { title: 'Efe\'nin konumu: Ejder üst istasyonu', time: '15 Oca 22:41', note: 'Otelden çıkmadığını söyleyen Efe 22:41\'de dağın tepesinde. 22:51\'de paylaşımı kapatmış.', app: 'Bul', key: true },
  deleted_meet:  { title: 'Silinen mesaj: "ejder üst istasyon 22:30"', time: '15 Oca 22:03', note: 'Efe buluşmayı ayarlamış, sonra mesajları silmiş. Bildirim geçmişinde duruyorlar.', app: 'Ayarlar', key: true },
  fall_cancel:   { title: 'Saat: "İyiyim" seçildi, acil arama iptal', time: '15 Oca 22:48', note: 'Düşme 22:47\'de algılandı. Bir dakika sonra biri "İyiyim"e bastı. Doruk o sırada baygındı.', app: 'Ayarlar', key: true },
  efe_alibi_msg: { title: 'Efe: "abi neredesin"', time: '15 Oca 23:20', note: 'Kar motoru 2 garaja 23:04\'te dönmüş. Efe 16 dakika sonra merak ediyormuş gibi yazıyor.', app: 'Sohbet', key: true },
  loan_receipt:  { title: 'Dekont: Efe Sarı\'ya 380.000 ₺', time: '12 Eki 14:05', note: 'Doruk okul için biriktirdiği paranın neredeyse tamamını Efe\'ye vermiş.', app: 'E-posta', key: true },
  senet_photo:   { title: 'Senet: 380.000 ₺, vade 15.01.2027', time: '12 Eki 14:20', note: 'Efe\'nin imzası var. Son gün, Doruk\'un öldüğü gün.', app: 'Galeri', key: true },
  efe_bet:       { title: 'Efe: "bi iki maç tutsa hepsini kapatıcam"', time: '28 Ara 23:12', note: 'Para bahiste gitmiş.', app: 'Sohbet' },
  blur_sled:     { title: 'Gece fotoğrafı: üst istasyona gelen kar motoru', time: '15 Oca 22:39', note: 'Kaputta büyük bir "2" var. Doruk\'un motoru 1 numaraydı.', app: 'Galeri', key: true },
  deadline_note: { title: 'Not: "efe 15 ocak son gün"', time: '14 Oca 23:30', note: '"Olmazsa Necdet abiye söyleyeceğim." Efe\'nin babası her şeyi öğrenecekti.', app: 'Notlar' },
};

export const HINTS = [
  'Kilit bir desen. Kurban bilgilerinde camdaki parmak izi anlatılıyor: bir dağ zirvesi gibi.',
  'Sohbet\'teki kayak okulu grubunu oku. Gece kim neredeydi?',
  'Garajın otomatik e-postası hangi kar motorunun kimin kartıyla çıktığını yazıyor.',
  'Galerideki gece fotoğrafını yakınlaştır. Kaputta bir numara var.',
  'Kare\'deki hikâyelerin altında yer ve saat yazıyor.',
  'Eğitmenler güvenlik için birbirleriyle konum paylaşıyordu. Bul uygulamasına bak.',
  'Efe\'nin silinen mesajları bildirim geçmişinde. Aynı listede Doruk\'un saatinden gelen iki bildirim de var: Ayarlar > Bildirimler.',
];

export const CHATS = [
  {
    id: 'seda', name: 'Seda ❤️', initials: 'S', color: '#9B5D8C', last: '06:40', unread: 6,
    status: 'son görülme 07:58',
    days: [
      { day: '15 Ocak', msgs: [
        ['them', 'ankara meselesini düşündün mü', '19:40'],
        ['me', 'seda şimdi değil', '19:44'],
        ['them', 'hep şimdi değil', '19:44'],
        ['them', 'ben bu dağda bi kış daha yapamam doruk. ayda bi kere şehre iniyoruz', '19:46'],
        ['me', 'okulu açınca her şey değişecek söz', '19:49'],
        ['them', 'hangi parayla açacaksın o okulu', '19:52'],
        ['them', 'o parayı hâlâ geri almadın di mi', '19:52'],
        ['me', 'karışma buna lütfen', '19:58'],
        ['them', 'ya o dağ ya ben', '20:03', { ev: 'seda_fight' }],
        ['me', 'yarım saatlik bi işim var. dönünce konuşalım. kızma bana', '22:10'],
        ['them', 'nöbetteyim. lobi bomboş, tipi camları dövüyo', '22:46'],
        ['them', 'efe de yok ortada, babası hastaneden 3 kere aradı resepsiyonu', '22:47'],
        ['them', 'doruk neredesin', '23:30'],
        ['me', 'Cevapsız sesli arama', '23:31', { sys: true }],
        ['me', 'Cevapsız sesli arama', '23:45', { sys: true }],
        ['them', 'tipi çok kötü lütfen dön', '23:58'],
        ['them', 'kızgın değilim. ankara falan boşver', '00:20'],
        ['them', 'lütfen bir şey yaz', '00:42'],
      ]},
      { day: '16 Ocak', msgs: [
        ['them', 'ekip çıkıyo. seni bulacaklar', '06:39'],
        ['them', 'bulacaklar di mi', '06:40'],
      ]},
    ],
  },
  {
    id: 'efe', name: 'Efe', initials: 'E', color: '#C9961B', last: '23:21', unread: 2,
    status: 'son görülme 07:44',
    days: [
      { day: '12 Ekim', msgs: [
        ['them', 'abi sağol. hayatımı kurtardın', '14:31'],
        ['them', 'mart sonuna kadar dönerim yemin ederim', '14:31'],
        ['me', 'babana bi şey demiyorum ama bu son', '14:40'],
        ['them', 'aramızda kalsın abi 🙏', '14:41'],
      ]},
      { day: '28 Aralık', msgs: [
        ['me', 'efe 15 ocak. unutma', '22:50'],
        ['them', 'unutmadım abi', '23:05'],
        ['them', 'bi iki maç tutsa hepsini kapatıcam zaten', '23:12', { ev: 'efe_bet' }],
        ['me', 'maç mı??', '23:13'],
        ['me', 'sen o parayı bahise mi bastın efe', '23:13'],
        ['them', 'abi abartma herkes oynuyo', '23:20'],
        ['them', 'hepsi gitmedi daha', '23:21'],
      ]},
      { day: '15 Ocak', msgs: [
        ['me', 'bugün 15i efe', '18:30'],
        ['them', 'biliyorum abi akşam konuşalım', '18:52'],
        ['me', 'akşam oldu', '21:55'],
        ['them', 'Bu mesaj silindi', '22:01', { deleted: true }],
        ['them', 'Bu mesaj silindi', '22:03', { deleted: true }],
        ['me', 'tamam', '22:05'],
        ['them', 'abi neredesin', '23:20', { ev: 'efe_alibi_msg' }],
        ['them', 'seda arıyo seni, otelde herkes seni soruyo', '23:20'],
        ['me', 'Cevapsız sesli arama', '23:21', { sys: true }],
      ]},
    ],
  },
  {
    id: 'okul', name: 'Kristal Kayak Okulu', initials: 'KK', color: '#2E6F8E', last: '07:22', unread: 9, group: true,
    status: 'Necdet Abi, Hamit, Seda, Efe, Sen',
    days: [
      { day: '9 Ocak', msgs: [
        ['Necdet Abi', 'Arkadaşlar, dağda herkes konumunu açık tutacak. Kural bu. Bul uygulamasından birbirinizi görün.', '09:12'],
        ['Efe', 'tamam baba', '09:14'],
      ]},
      { day: '15 Ocak', msgs: [
        ['Hamit', 'teleferik 17de kapanıyo, tipi geliyo. akşam kimse yukarı çıkmasın', '16:55'],
        ['Necdet Abi', 'Duydunuz. Kar motorları garajda kalacak.', '17:02'],
        ['Necdet Abi', 'Hanımın tansiyonu çıktı, Atatürk Üniversitesi acile götürüyorum. Otel Efe\'de. Kartımı resepsiyonda Efe\'ye bıraktım, garajı o açar.', '21:40', { ev: 'necdet_card' }],
        ['Efe', 'tamam baba sen merak etme 👍', '21:42'],
        ['Seda', 'geçmiş olsun necdet abi', '21:43'],
        ['Necdet Abi', 'Doktor çıktı, iyi. Sabaha kadar buradayız. Efe telefonunu aç oğlum.', '23:05'],
      ]},
      { day: '16 Ocak', msgs: [
        ['Hamit', 'sabah 7de ratrak çıkıyo', '06:30'],
        ['Hamit', '1 numaralı kar motoru garajda yok. kim aldı', '06:31'],
        ['Seda', 'doruk dün akşam çıktı dönmedi', '06:33'],
        ['Efe', 'ben de geliyorum ekiple', '06:35'],
        ['Hamit', 'buldum. üst istasyonun altında. ambulans çağırın', '07:12'],
        ['Necdet Abi', 'Allahım', '07:22'],
      ]},
    ],
  },
  {
    id: 'kaan', name: 'Kaan Bayraktar', initials: 'KB', color: '#5B7CC9', last: '22:52', unread: 1,
    status: 'son görülme 01:15',
    days: [
      { day: '15 Ocak', msgs: [
        ['them', 'federasyona beni sen yazdın di mi', '12:58'],
        ['me', 'lisanssız çocuk grubu çıkarıyodun kaan. kırmızı pistten. biri ölecekti', '13:02'],
        ['them', 'herkesin önünde rezil ettin beni', '13:19'],
        ['them', 'bunu ödeyeceksin', '13:20', { ev: 'kaan_threat' }],
        ['them', 'kardeşim geliyo bu akşam, havaalanındayım. yarın konuşucaz seninle', '20:30'],
        ['them', 'uçak indi sonunda. 3 saat rötar. yarın 9da kafeteryada ol, erkek gibi konuşalım', '22:52'],
      ]},
    ],
  },
  {
    id: 'anne', name: 'Anam', initials: 'A', color: '#B85B5B', last: '07:50', unread: 1,
    status: 'son görülme 07:50',
    days: [
      { day: '15 Ocak', msgs: [
        ['them', 'Oğlum haberlerde Palandöken\'e tipi diyor sakın dışarı çıkma', '21:15'],
        ['me', 'çıkmam ana merak etme. odadayım', '21:20'],
        ['them', 'Seda kızla barıştınız mı', '21:21'],
        ['me', 'barışırız ana 😊 sen yat', '21:24'],
      ]},
      { day: '16 Ocak', msgs: [
        ['them', 'Oğlum telefonu aç', '07:50'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Anam', type: 'missed', time: '07:50', day: 'Bugün' },
  { name: 'Seda ❤️', type: 'missed', time: '00:40', day: 'Bugün' },
  { name: 'Seda ❤️', type: 'missed', time: '23:45', day: 'Dün' },
  { name: 'Seda ❤️', type: 'missed', time: '23:31', day: 'Dün' },
  { name: 'Efe', type: 'missed', time: '23:21', day: 'Dün' },
  { name: 'Anam', type: 'in', time: '21:10', day: 'Dün', dur: '4 dk' },
  { name: 'Necdet Abi', type: 'in', time: '17:05', day: 'Dün', dur: '2 dk' },
  { name: 'Kaan Bayraktar', type: 'missed', time: '13:05', day: 'Dün' },
];

export const MAILS = [
  {
    id: 'm1', from: 'Kristal Dağ Garaj', addr: 'garaj@kristaldag.com.tr', subject: 'Gece çıkış bildirimi', time: '23:04', date: '15 Oca', unread: true, ev: 'snow_log',
    body: [
      'Bu bildirim, 21:00 – 07:00 arasındaki kar motoru hareketlerinde eğitmenlere otomatik gönderilir.',
      'Kar motoru 1 · kart: D. AY · çıkış 22:12 · dönüş: —',
      'Kar motoru 2 · kart: N. SARI · çıkış 22:21 · dönüş 23:04',
      'Kar motoru 3 · garajda',
    ],
  },
  {
    id: 'm2', from: 'Necdet Sarı', addr: 'necdet@kristaldag.com.tr', subject: 'Re: Sezon sonu', time: '18:12', date: '13 Oca', unread: false, ev: 'necdet_mail',
    body: [
      'Doruk,',
      'Sözleşmen sezon sonuna kadar. Okulunu açacaksan aç, kimse bir şey demez. Ama benim otelimin müşterilerini götürürsen cezai şartı mahkemede konuşuruz.',
      'Bunca yıl bu otel sana ekmek verdi. Efe\'yle kardeş gibi büyüdünüz. Bunu da düşün.',
      'Necdet Sarı',
    ],
    quote: '13 Oca 11:02 tarihinde Doruk Ay yazdı:\nNecdet abi, sezon sonunda ayrılıyorum. Kendi okulumu açacağım. Size yüz yüze söylemek istedim ama fırsat olmadı.',
  },
  {
    id: 'm3', from: 'Bankam', addr: 'dekont@bankam.com.tr', subject: 'EFT dekontunuz', time: '14:05', date: '12 Eki', unread: false, ev: 'loan_receipt',
    body: [
      'Sayın Doruk Ay,',
      'Hesabınızdan EFE SARI adına 380.000,00 TL EFT işlemi gerçekleştirilmiştir.',
      'Açıklama: borç - mart sonu',
      'Kalan bakiye: 32.418,60 TL',
    ],
  },
  {
    id: 'm4', from: 'Türkiye Kayak Federasyonu', addr: 'disiplin@tkf.org.tr', subject: 'Şikâyetiniz hakkında', time: '10:30', date: '9 Oca', unread: false,
    body: [
      'Kaan Bayraktar hakkındaki şikâyetiniz incelenmiştir. Adı geçen eğitmenin lisansı soruşturma süresince askıya alınmıştır.',
      'Şikâyetçi bilgileriniz gizli tutulur.',
    ],
  },
];

export const SMS = [
  { from: 'AFAD', text: 'ERZURUM: 15 Ocak 20:00 – 16 Ocak 04:00 arası Palandöken\'de kuvvetli tipi bekleniyor. Zorunlu olmadıkça dışarı çıkmayınız.', time: '15 Oca' },
  { from: 'Bankam', text: 'Kartınızdan 640,00 TL harcama: PALANDOKEN SPOR MAGAZA', time: '11 Oca' },
  { from: 'Turkcell', text: 'Paketinizde 2 GB internet kaldı.', time: '14 Oca' },
];

export const NOTES = [
  { id: 'n1', title: 'zirve 3176', date: '14 Oca 23:30', ev: 'deadline_note', body: '- ruhsat başvurusu şubatta\n- kasa: 412.000 (efe\'deki 380 dahil)\n- efe 15 ocak son gün. olmazsa necdet abiye söylerim. başka yolu yok\n- 6 kar motoru, 2 ratrak saati kirala\n- seda\'yla ankara\'yı konuş. gerçekten konuş' },
  { id: 'n2', title: 'kırmızı pist', date: '8 Oca', body: 'kaan yine lisanssız grup çıkardı. 7-8 yaşında 5 çocuk, kırmızı pistten\nfederasyona yaz. isim verme dese de yaz' },
  { id: 'n3', title: 'çocuk grubu', date: '3 Oca', body: 'ayaz: kar sabanı tamam, paralel değil\nelif: korkuyo, yavaş\nberk: çok hızlı. çok.' },
];

export const PHOTOS = [
  { id: 'p_sled', art: 'blur|ışık yaklaşıyor · kaputta "2"|night|#C9961B', date: '15 Oca 2027', time: '22:39', file: 'IMG_20270115_223951.jpg', cam: 'Arka kamera · Gece modu', size: '1,8 MB', loc: 'Ejder Üst İstasyonu, Palandöken', ev: 'blur_sled' },
  { id: 'p_station', art: 'mountain|EJDER ÜST İSTASYON · 3.100 m|snow', date: '15 Oca 2027', time: '22:33', file: 'IMG_20270115_223310.jpg', cam: 'Arka kamera · Gece modu', size: '2,0 MB', loc: 'Ejder Üst İstasyonu, Palandöken' },
  { id: 'p_lodge', art: 'snowlodge|KRİSTAL DAĞ OTEL', date: '15 Oca 2027', time: '16:48', file: 'IMG_20270115_164802.jpg', cam: 'Arka kamera', size: '3,1 MB', loc: 'Kristal Dağ Otel, Palandöken' },
  { id: 'p_kids', art: 'mountain|çocuk grubu · ayaz, elif, berk|day', date: '13 Oca 2027', time: '11:20', file: 'IMG_20270113_112044.jpg', cam: 'Arka kamera', size: '3,4 MB', loc: 'Palandöken, mavi pist' },
  { id: 'p_plan', art: 'map|ZİRVE 3176 KAYAK OKULU · yer planı', date: '10 Oca 2027', time: '22:15', file: 'IMG_20270110_221530.jpg', cam: 'Arka kamera', size: '2,2 MB', loc: 'Palandöken' },
  { id: 'p_seda', art: 'portrait|seda · ilk kar|dusk|#9B5D8C', date: '2 Ara 2026', time: '17:05', file: 'IMG_20261202_170512.jpg', cam: 'Arka kamera · Portre', size: '2,8 MB', loc: 'Palandöken' },
  { id: 'p_senet', art: 'doc|BORÇ SENEDİ · 380.000 ₺ · vade 15.01.2027 · Efe Sarı', date: '12 Eki 2026', time: '14:20', file: 'IMG_20261012_142003.jpg', cam: 'Arka kamera · Belge', size: '1,6 MB', loc: 'Kristal Dağ Otel', ev: 'senet_photo' },
  { id: 'p_univ', art: 'portrait|2011 Universiade · Erzurum|day|#C0392B', date: '29 Oca 2011', time: '12:02', file: 'universiade_2011.jpg', cam: 'Taranmış fotoğraf', size: '0,9 MB', loc: 'Palandöken' },
];

export const CONTACTS = [['Anam', '#B85B5B'], ['Seda ❤️', '#9B5D8C'], ['Efe', '#C9961B'], ['Necdet Abi', '#7E6B4F'], ['Hamit Ratrak', '#2E6F8E'], ['Kaan Bayraktar', '#5B7CC9']];

export const KARE = {
  me: { user: 'doruk.ay', name: 'Doruk Ay', bio: 'Palandöken · kayak hocası 🎿\nzirve 3176 yakında', posts: 64, followers: '1.208', following: 301 },
  stories: [
    { user: 'seda.koc', color: '#9B5D8C', art: 'room|lobi · şömine başı bomboş|night', time: '9 sa', caption: 'gece nöbeti + tipi 🥶 kimse yok', meta: 'Kristal Dağ Otel · 22:46', ev: 'seda_story' },
    { user: 'kaan.bayraktar', color: '#5B7CC9', art: 'street|ERZURUM HAVALİMANI · GELİŞ|night|#5B7CC9', time: '9 sa', caption: 'uçak 3 saat rötarlı. bekliyoruz ❄️✈️', meta: 'Erzurum Havalimanı · 22:44', ev: 'kaan_story' },
    { user: 'efesari', color: '#C9961B', art: 'party|MAÇ GECESİ|night', time: '10 sa', caption: 'lobide maç keyfi 🔥', meta: 'Kristal Dağ Otel · 21:50' },
  ],
  feed: [
    { user: 'doruk.ay', color: '#2E6F8E', art: 'map|ZİRVE 3176 · yakında', loc: 'Palandöken', likes: '342', caption: 'üç yıldır biriktiriyorum. bir kış daha. sonra bizim okul ⛷️', time: '6 gün önce', comments: [['seda.koc', '❤️'], ['efesari', 'kardeşimm 🔥🔥']] },
    { user: 'kristaldagotel', color: '#7E6B4F', art: 'snowlodge|KRİSTAL DAĞ OTEL', loc: 'Palandöken', likes: '1.022', caption: 'Sezonun en güzel karı. Kayak okulumuz baş hocamız Doruk Ay\'la sizi bekliyor.', time: '2 hafta önce', comments: [['doruk.ay', '🙏']] },
    { user: 'kaan.bayraktar', color: '#5B7CC9', art: 'mountain|KIRMIZI PİST|day', loc: 'Palandöken', likes: '87', caption: 'dağ herkesin. lisans kâğıt parçası.', time: '1 hafta önce', comments: [] },
  ],
  myGrid: ['mountain||day', 'snowlodge|KRİSTAL DAĞ', 'map|ZİRVE 3176', 'portrait||dusk|#9B5D8C', 'mountain||snow', 'group|çocuk grubu|day'],
};

export const FIND = [
  { name: 'Efe Sarı', color: '#C9961B', place: 'Ejder Üst İstasyonu, Palandöken', time: 'Son konum 22:41', status: 'Paylaşımı 22:51\'de durdurdu', x: 0.28, y: 0.24, ev: 'find_efe' },
  { name: 'Seda Koç', color: '#9B5D8C', place: 'Kristal Dağ Otel', time: 'Şimdi', status: 'Paylaşıyor', x: 0.66, y: 0.7 },
  { name: 'Hamit', color: '#2E6F8E', place: 'Ejder Üst İstasyonu altı', time: 'Şimdi', status: 'Paylaşıyor', x: 0.34, y: 0.34 },
];

export const NOTIF_HISTORY = [
  { app: 'Sohbet', who: 'Seda ❤️', text: 'bulacaklar di mi', time: '06:40' },
  { app: 'Sohbet', who: 'Seda ❤️', text: 'lütfen bir şey yaz', time: '00:42' },
  { app: 'Sohbet', who: 'Efe', text: 'abi neredesin', time: '23:20' },
  { app: 'Sohbet', who: 'Kristal Kayak Okulu', text: 'Necdet Abi: Doktor çıktı, iyi…', time: '23:05' },
  { app: 'Sohbet', who: 'Kaan Bayraktar', text: 'uçak indi sonunda. 3 saat rötar…', time: '22:52' },
  { app: 'Saat', who: 'Düşme algılama', text: '"İyiyim" seçildi. Acil durum araması iptal edildi.', time: '22:48', key: true, ev: 'fall_cancel' },
  { app: 'Saat', who: 'Düşme algılama', text: 'Sert bir düşme algılandı. 60 saniye içinde yanıt vermezsen acil durum kişin (Seda ❤️) aranacak.', time: '22:47', key: true, ev: 'fall_cancel' },
  { app: 'Kare', who: 'seda.koc', text: 'bir hikâye paylaştı', time: '22:46' },
  { app: 'Sohbet', who: 'Efe', text: 'ejder üst istasyon 22:30. kimse görmesin, seda da bilmesin', time: '22:03', key: true, ev: 'deleted_meet' },
  { app: 'Sohbet', who: 'Efe', text: 'abi babama söyleme ne olur. bi kısmını getiriyorum bu gece', time: '22:01', key: true, ev: 'deleted_meet' },
  { app: 'Sohbet', who: 'Kristal Kayak Okulu', text: 'Necdet Abi: Hanımın tansiyonu çıktı…', time: '21:40' },
  { app: 'Sohbet', who: 'Kaan Bayraktar', text: 'bunu ödeyeceksin', time: '13:20' },
];

export const PAIRS = [
  [['blur_sled', 'snow_log'], 'Üst istasyona gelen kar motoru 2 numara: Necdet Sarı\'nın kartıyla çıkan motor.'],
  [['necdet_card', 'snow_log'], 'Necdet hastanedeydi, kartı Efe\'deydi. 2 numarayı Efe sürmüş.'],
  [['find_efe', 'efe_alibi_msg'], 'Efe 22:41\'de üst istasyonda. 23:20\'de "abi neredesin" diye yazıyor.'],
  [['fall_cancel', 'deleted_meet'], 'Doruk düştükten bir dakika sonra biri "İyiyim"e bastı. Buluşmayı ayarlayan Efe\'ydi.'],
  [['kaan_story', 'kaan_threat'], 'Kaan tehdit etmiş ama 22:44\'te havalimanında.'],
];

export const TIMELINE = [
  ['15 Oca 22:30', 'Adli tıp: ölüm saati 22:30 – 01:00', true],
  ['16 Oca 07:10', 'Pist ekibi Doruk\'u buluyor', false],
];

export const TIPS = {
  p_sled: 'Gece modunda, titrek bir kare. Kaputtaki numaraya bak. Çift dokunarak yakınlaştırabilirsin.',
  p_senet: 'Vade tarihine bak.',
  notif: '22:01 ve 22:03: Efe\'nin silinen iki mesajı. 22:47 ve 22:48\'deki "Saat" bildirimlerine de bak.',
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 40, title: 'Haberler', text: 'Palandöken\'de gece tipisi: Erzurum Havalimanı\'na inen uçuşlar 3 saate varan rötar yaptı.' },
  { id: 'efe1', kind: 'msg', chat: 'efe', after: 100, texts: ['telefon sizde mi', 'ben efe, doruk abinin en yakın arkadaşı', 'telefonunda otelle ilgili özel şeyler var. babam merak ediyo sadece 🙏'] },
  { id: 'seda1', kind: 'msg', chat: 'seda', read: 'seda', after: 160, texts: ['telefonunu siz mi açtınız', 'bana yarım saat demişti', 'kiminle buluşacaktı o tipide'] },
  { id: 'r_alibi', kind: 'radio', ev: 'kaan_story', text: 'Havalimanı kameraları Kaan Bayraktar\'ı 22:15 ile 23:05 arası gelen yolcu salonunda gösteriyor. Ağzı bozuk ama dağda değildi.' },
  { id: 'r_fall', kind: 'radio', ev: 'fall_cancel', text: 'Adli tıp teyit etti: o darbeden sonra Doruk bir dakika bile kendinde kalamazdı. "İyiyim"e basan o değil. Yanında biri vardı.' },
  { id: 'efe2', kind: 'msg', chat: 'efe', ev: 'find_efe', texts: ['konum mu? o eski kayıttır', 'ben gece otelden hiç çıkmadım', 'avukat mı tutmam lazım şimdi'] },
];

export const ACCUSE = {
  who: [
    { id: 'kaan', label: 'Kaan Bayraktar' },
    { id: 'necdet', label: 'Necdet Sarı' },
    { id: 'seda', label: 'Seda Koç' },
    { id: 'efe', label: 'Efe Sarı' },
    { id: 'accident', label: 'Kimse, fırtınada kaza' },
  ],
  why: [
    { id: 'grudge', label: 'Lisans şikâyeti ve pistteki kavga' },
    { id: 'contract', label: 'Ayrılık ve rakip okul' },
    { id: 'jealousy', label: 'Kırgınlık, ayrılık tartışması' },
    { id: 'debt', label: 'Kumarda batan, geri istenen borç' },
  ],
  answer: { who: 'efe', why: 'debt' },
  claims: [
    { text: 'Bütün gece oteldeydim. Lobide şöminenin başında maç izledim, hikâyemi de attım. Seda görmüştür.', ok: ['seda_story', 'find_efe'], reply: 'Belki biraz odama çıktım... O dağda sinyal yok, konumlar saçmalıyor.' },
    { text: 'Kar motoru babamın kartıyla çıkmış. Ben binmedim, babama sorun.', ok: ['necdet_card'], reply: 'Kartı bana bırakmıştı, evet. Garajı kontrol etmeye çıktım. O kadar.' },
    { text: 'Doruk\'la aramızda para meselesi yoktu. Kardeş gibiydik, bizde borç harç olmaz.', ok: ['loan_receipt', 'senet_photo', 'efe_bet'], reply: 'Tamam. Borç aldım. Ödeyecektim. Bir iki maç tutsa her şeyi ödeyecektim.' },
    { text: 'O gece Doruk\'u hiç görmedim. Fırtınada tek başına yukarı çıkmış, düşmüş. Kaza işte.', ok: ['fall_cancel', 'deleted_meet'], reply: '...Saati titredi. Ekranda Seda\'nın adı yazıyordu, altmış saniye diyordu. Bastım. Bassaydım ne olacaktı, basmasaydım... Onu orada bıraktım.' },
  ],
};

export const ENDING = {
  title: 'Efe Sarı sabah 11:20\'de gözaltına alındı.',
  paras: [
    'Önce susup duvara baktı. Sonra babası geldi, karşısına oturdu. Efe ağlamaya başladı ve anlattı.',
    '380 bini üç ayda bahis sitelerinde kaybetmişti. Doruk\'u "paranın bir kısmını getiriyorum" diye üst istasyona çağırdı. Elinde para yoktu. Doruk "sabah babana söylüyorum" deyince tartıştılar; Efe onu itti, Doruk başını istasyonun demir korkuluğuna çarptı.',
    'Saat titredi. Ekranda Seda\'nın adı ve geri sayım vardı. Efe "İyiyim"e bastı, konumunu kapattı, babasının kartıyla çıktığı kar motoruyla aşağı indi. 23:20\'de "abi neredesin" diye yazdı.',
    'Zirve 3176 Kayak Okulu hiç açılmadı. Seda şubatta Erzurum\'dan ayrıldı. Gitmeden önce Doruk\'un kayaklarını otelin girişine, herkesin göreceği yere astırdı.',
  ],
  art: 'mountain|ZİRVE 3176|dusk', credit: 'Ejder Tepesi · 3.176 m',
  motive: 'Efe\'den şüphelenmekte haklıydın, ama sebebi yanlış kurdun. Babasının tuttuğu avukat bunu ilk duruşmada kullandı.',
  weak: 'Efe\'nin ifadesindeki yalanları çürütemedin. Babasının avukatı onu öğleden önce çıkardı.',
  wrong: {
    kaan: 'Kaan gözaltına alındı. Ama havalimanı kameraları onu 22:15 ile 23:05 arası gelen yolcu salonunda, kardeşini beklerken gösteriyordu. Öfkesi gerçekti; dağda değildi.',
    necdet: 'Necdet Sarı bütün gece Atatürk Üniversitesi Hastanesi\'nde, karısının yanındaydı. Kartını kime bıraktığını ilk ifadesinde söyledi. Sonra bir daha konuşmadı.',
    seda: 'Seda bütün gece resepsiyondaydı; 22:46\'da boş lobiyi çeken oydu. Doruk\'un saatindeki acil durum kişisi de oydu. O arama hiç gelmedi.',
    accident: 'Dosya fırtına kazası olarak kapandı. Ertesi kış otelin kayak okulunu Efe devraldı.',
  },
};
