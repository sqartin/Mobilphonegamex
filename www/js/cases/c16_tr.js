// "Doğu Ekspresi": vaka verisi (Bölüm 16, 2. sezon).

export const META = { title: 'Doğu Ekspresi', place: 'Ankara – Kars hattı', season: 2 };

export const CASE = {
  id: 16,
  fileNo: '2027/0309',
  owner: 'Ahmet Karahan',
  tagline: 'Ahmet Bey memleketine son bir yolculuk yapıyordu. Kars\'a varamadı.',
  briefing: [
    '"Sayın yolcularımız, trenimiz kısa bir süre İliç istasyonunda bekleyecektir." Anons sabah 08:05\'te yapıldı. Tren o saatten beri kıpırdamadı.',
    'Doğu Ekspresi, yataklı vagon 3. Ahmet Karahan, 63 yaşında, emekli tekstilci. Görevli onu sabah 07:40\'ta kahvaltıya uyandırmaya geldiğinde yatağında ölüydü.',
    'Kalp hastasıydı, digoksin kullanıyordu; ilk bakışta ilacını fazla içmiş yaşlı bir adam. Ama aynı vagonda, iki kapı ötede, on sekiz yıl önce iflas ettirdiği eski ortağı yolculuk ediyordu.',
  ],
  radio: 'İliç\'te bir tren durduruldu, iki yüz yolcu bize bakıyor. TCDD öğlene kadar süre verdi. Telefonu aç, o vagonda dün gece ne olduysa bul.',
  phone: 'Kompartımanın küçük masasında, şarj kablosuna takılı bulundu. Şarjı %88. Dört haneli PIN ile kilitli.',
  pinHints: ['Ahmet Bey her şeyini kâğıda yazan, numarayı unutmayan bir adamdı. Bu yolculuğun numarası dosyadaki bilette.', 'Vagon ve kompartıman, ikişer haneyle yan yana.'],
  date: 'Salı, 9 Mart', dateShort: 'Sal 9 Mart', clock: '09:20', battery: 88,
  rain: false, wifi: 'TCDD_Wifi', device: 'Nova 6',
  weather: { temp: '-6°', place: 'İliç, karlı', city: 'İliç', now: 'Kar · Hissedilen -11°', desc: 'Gün boyu hafif kar, Fırat vadisinde sis', note: 'Dün gece Kayseri – Sivas arası yoğun kar. Tren gece boyunca yaklaşık 40 dakika rötarla ilerledi; hiçbir durakta kimse inmedi.' },
  lock: [
    ['Leyla 🌹 (4)', 'ahmet aç telefonu', '08:05'],
    ['Efe 🦁', "dede kars'a vardın mı 🚂", '08:40'],
    ['Taner', 'amca kahvaltıya geliyor musun', '07:35'],
  ],
  question: "Ahmet Karahan'ın ölümünden kim sorumlu?",
  room: 'Sorgu odası · İliç Jandarma Karakolu · 11:10',
  victim: {
    name: 'Ahmet Karahan', age: 63, job: 'Emekli tekstilci, Karahan Tekstil\'in kurucusu',
    facts: [
      ['Adres', 'Çekirge Cad. No:118, Osmangazi, Bursa'],
      ['Bulunduğu', '9 Mart 07:40, Doğu Ekspresi, yatağında'],
      ['Bileti', 'Doğu Ekspresi, Ankara – Kars, 8 Mart 17:55. Yataklı; vagon 3, kompartıman 7.'],
      ['Sağlığı', 'Kalp yetmezliği. Günde bir kez, akşamları 0,25 mg digoksin.'],
    ],
    coroner: 'Ölüm 02:00 ile 04:00 arası. Digoksin zehirlenmesi: kandaki düzey tedavi dozunun beş katı. Bulantı ve ritim bozukluğu alımdan 30 dakika ile 2 saat sonra başlar. Midede ekşi, bitki çayı benzeri bir sıvı. Cüzdanında kimlik var, para yok.',
    lockType: 'pin',
    pin: '0307',
  },
  suspects: [
    { id: 'nevzat', name: 'Nevzat Tok', role: 'Eski ortağı, 68 yaşında', note: "Aynı vagonda, 9 numaralı kompartımanda. 2009'da ortak fabrikaları battı; borçlar onun üstünde kaldı, karısı onu terk etti. İfade vermiyor: avukatı Av. Sedat Kaya İstanbul'dan yolda.", color: '#6B5B4E' },
    { id: 'taner', name: 'Taner Karahan', role: 'Yeğeni, şirketin genel müdürü', note: 'Aynı trende, vagon 2\'de. Akşam yemeğini amcasıyla yedi. Amcası onu 15 Mart\'ta yönetimden almaya hazırlanıyordu.', color: '#3F6E8C' },
    { id: 'ismail', name: 'İsmail Doğan', role: 'Yataklı vagon görevlisi', note: "Ahmet Bey'i en son gören ve sabah bulan kişi. Gece 23:20'de kompartımana ıhlamur götürmüş. Cüzdandaki para kayıp.", color: '#8C7B3F' },
  ],
};

export const EVIDENCE = {
  kare_comment:  { title: 'n.tok58: "iyi yolculuklar ahmet. 18 yıl oldu."', time: '1 Mar 21:14', note: 'Ahmet Bey treni, vagonu, kompartımanı herkese açık paylaşmış. Altına kimliği belirsiz biri yorum yazmış. 18 yıl: 2009.', app: 'Kare', key: true },
  old_sin:       { title: 'Not: "yasal ama doğru değildi"', time: '2 Mar 23:40', note: 'Ahmet Bey 2009\'da borçları ortağının imzasıyla bırakmış. Nevzat\'ın evi gitmiş, karısı Gülsüm onu terk etmiş.', app: 'Notlar', key: true },
  depot_msg:     { title: 'Taner: "nevzat tok bir ecza deposunda çalışıyor"', time: '14 Şub 19:22', note: 'Nevzat Tok Ankara\'da bir ilaç deposunda çalışıyor. Digoksine ulaşabilecek biri.', app: 'Sohbet', key: true },
  taner_fight:   { title: 'Taner: "20 yıl verdim, beni kapı dışarı mı ediyorsun"', time: '3 Mar 18:05', note: 'Yeğen, yönetimden alınacağını öğrenmiş ve öfkeli.', app: 'Sohbet' },
  notary_mail:   { title: 'Yönetim kurulu çağrısı: genel müdür değişikliği', time: '3 Mar 11:00', note: '15 Mart toplantısında Taner\'in görevden alınması gündemde. Taner\'in bir sebebi var.', app: 'E-posta' },
  pillbox:       { title: 'İlaç kutusunun fotoğrafı, 20:45', time: '8 Mar 20:45', note: 'Haftalık kutuda yalnızca pazartesi akşamı bölmesi boş. Ahmet Bey tek dozunu içmiş, fazlasını değil.', app: 'Galeri', key: true },
  visitor_msg:   { title: 'Ahmet: "kapıma kim geldi bil bakalım"', time: '8 Mar 22:26', note: 'Gece 22:26\'da kompartımana biri gelmiş. Ahmet Bey adını yazmamış.', app: 'Sohbet', key: true },
  voice:         { title: 'Ses kaydı 22:31: "on sekiz yıl, ortak"', time: '8 Mar 22:31', note: 'Torunu için başladığı kayıtta misafir giriyor. Kuşburnu getirmiş; kendisi içmiyor, Ahmet\'e iki bardak içiriyor. 2009\'u konuşuyorlar.', app: 'Ses Kaydedici', key: true },
  tray_photo:    { title: 'Masada iki bardak, biri dolu, yeşil termos', time: '8 Mar 22:48', note: 'Misafirin bardağı hiç içilmemiş. Aynı termostan "ikimiz de içtik" denemez.', app: 'Galeri', key: true },
  nausea_msg:    { title: 'Ahmet: "midem bulanıyor, kuşburnu ağır geldi"', time: '8 Mar 23:15', note: 'Bulantı 23:15\'te başlamış. Zehir bundan en fazla iki saat önce alınmış: kuşburnu saatinde.', app: 'Sohbet', key: true },
  ismail_tea:    { title: 'Ahmet: "görevli ıhlamur getirdi, içemedim"', time: '8 Mar 23:22', note: 'İsmail\'in ıhlamuru bulantı başladıktan sonra gelmiş ve içilmemiş.', app: 'Sohbet', alibi: 'ismail' },
  taner_alibi:   { title: "Taner'in hikâyesi: yemekli vagonda tavla, 22:50", time: '8 Mar 22:50', note: 'Kuşburnu içilirken Taner başka vagonda, kalabalık bir masada tavla oynuyordu.', app: 'Kare', alibi: 'taner' },
  wallet_msg:    { title: 'Leyla: "cüzdanına 5 bin koydum"', time: '8 Mar 16:02', note: 'Sabah cüzdanda para yoktu. Kim aldı?', app: 'Sohbet' },
};

export const HINTS = [
  'Şifre dört haneli. Dosyadaki bilet bilgisine bak: vagon ve kompartıman.',
  'Leyla Hanım\'la sohbeti baştan sona oku. Ahmet Bey gece kime kapısını açtı, midesi kaçta bulandı?',
  'Adli tıp raporunu yeniden oku: bulantı zehirden en fazla iki saat sonra başlıyor. Saatleri karşılaştır.',
  'Galerideki ilaç kutusu fotoğrafına bak. Hangi bölme boş?',
  'Ses Kaydedici\'deki kayıt torunu için başlıyor ama başka bir şeye dönüşüyor. Misafir içiyor mu?',
  'Ahmet Bey\'in Kare\'deki son gönderisinin yorumlarını oku. 18 yıl önce ne oldu? Notlar\'a bak.',
  'Taner, bir ay önce amcasına kimi gördüğünü yazmıştı? O kişi nerede çalışıyor?',
];

export const CHATS = [
  {
    id: 'leyla', name: 'Leyla 🌹', initials: 'L', color: '#B8506E', last: '08:05', unread: 4,
    status: 'son görülme 08:06',
    days: [
      { day: '8 Mart', msgs: [
        ['them', 'cüzdanına 5 bin koydum, yolda lazım olur. kartla uğraşma', '16:02', { ev: 'wallet_msg' }],
        ['me', 'Sağ ol hanım. Tren kalktı, Ankara arkada kaldı. 🌹', '18:01'],
        ['them', 'ilacını içtin mi? fotosunu at', '20:40'],
        ['me', 'Attım bak. Pazartesi akşamı boş, gerisi dolu. Rahat ol.', '20:46'],
        ['me', 'Leyla, kapıma kim geldi bil bakalım. Sonra anlatırım. Barışmak istiyor galiba 🌹', '22:26', { ev: 'visitor_msg' }],
        ['them', 'kim?? ahmet kim geldi', '22:40'],
        ['them', 'ahmet', '22:58'],
        ['me', 'Sonra anlatırım. Midem bulanıyor biraz, kuşburnu ağır geldi galiba.', '23:15', { ev: 'nausea_msg' }],
        ['me', 'Görevli çocuk ıhlamur getirdi, sağ olsun. İçemedim.', '23:22', { ev: 'ismail_tea' }],
        ['them', 'doktor arayalım mı? trende doktor var mıdır', '23:25'],
        ['me', 'Yok yok. Uzanıyorum. Sabah ararım.', '23:31'],
      ]},
      { day: '9 Mart', msgs: [
        ['them', 'günaydın, kars\'a ne zaman varıyorsun', '07:30'],
        ['them', 'ahmet?', '07:52'],
        ['them', 'taner aradı. ne oluyor', '08:03'],
        ['them', 'ahmet aç telefonu', '08:05'],
      ]},
    ],
  },
  {
    id: 'taner', name: 'Taner', initials: 'T', color: '#3F6E8C', last: '07:35', unread: 1,
    status: 'son görülme 08:44',
    days: [
      { day: '14 Şubat', msgs: [
        ['them', 'amca bir şey diyeceğim', '19:20'],
        ['them', 'geçen ay ostim\'de nevzat tok\'u gördüm. bir ecza deposunda çalışıyor, forklift falan sürüyor. seni sordu, hâlâ', '19:22', { ev: 'depot_msg' }],
        ['me', 'Ne sordu?', '19:40'],
        ['them', '"ahmet hâlâ bursada mı, sağlığı nasıl" dedi. tuhaf baktı', '19:41'],
        ['me', 'Allah ona da sağlık versin.', '19:55'],
      ]},
      { day: '3 Mart', msgs: [
        ['them', 'yönetim kurulu çağrısını gördüm', '18:01'],
        ['them', '20 yıl verdim bu şirkete. beni kapı dışarı mı ediyorsun amca', '18:05', { ev: 'taner_fight' }],
        ['me', 'Kapı dışarı değil Taner. Fabrikayı değil, kendini düzelt. Kars\'ta konuşuruz, birlikte gidiyoruz.', '18:30'],
        ['them', 'tamam. trende konuşuruz', '18:42'],
      ]},
      { day: '8 Mart', msgs: [
        ['them', 'amca yemekli vagondayım. 19:30 yer ayırttım', '19:10'],
        ['me', 'Geliyorum.', '19:12'],
        ['them', 'amca tavla var gelsene, sivaslı amcalar yeniyor beni 😄', '22:52'],
      ]},
      { day: '9 Mart', msgs: [
        ['them', 'amca kahvaltıya geliyor musun', '07:35'],
      ]},
    ],
  },
  {
    id: 'efe', name: 'Efe 🦁', initials: 'E', color: '#E0A23C', last: '08:40', unread: 1,
    status: 'son görülme 08:40',
    days: [
      { day: '8 Mart', msgs: [
        ['them', 'dede trenden foto at!!!', '18:20'],
        ['me', 'Atacağım aslanım. Sana bir de ses kaydı yapacağım, dedenin yolculuk günlüğü.', '18:33'],
        ['them', 'karlı olsun 😁', '18:34'],
      ]},
      { day: '9 Mart', msgs: [
        ['them', "dede kars'a vardın mı 🚂", '08:40'],
      ]},
    ],
  },
  {
    id: 'nurhan', name: 'Nurhan Ablam', initials: 'N', color: '#7E8A74', last: '07:58', unread: 1,
    status: 'son görülme 07:58',
    days: [
      { day: '7 Mart', msgs: [
        ['them', 'Ahmet istasyona Cemil gelecek. Annemin mezarına sabah gideriz', '20:10'],
        ['me', 'Tamam abla. Bu sefer bir mektup da bırakacağım oraya.', '20:30'],
        ['them', 'Kime mektup?', '20:31'],
        ['me', 'Eski bir hesaba.', '20:44'],
      ]},
      { day: '9 Mart', msgs: [
        ['them', 'Tren rötarlıymış, Cemil bekliyor. Kahvaltı hazır 🌸', '07:58'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Leyla 🌹', type: 'missed', time: '08:04', day: 'Bugün' },
  { name: 'Leyla 🌹', type: 'missed', time: '07:53', day: 'Bugün' },
  { name: 'Taner', type: 'missed', time: '07:36', day: 'Bugün' },
  { name: 'Leyla 🌹', type: 'out', time: '18:05', day: 'Dün', dur: '6 dk' },
  { name: 'Nurhan Ablam', type: 'in', time: '20:12', day: '7 Mar', dur: '9 dk' },
  { name: 'Av. Ferda Yılmaz', type: 'out', time: '11:20', day: '3 Mar', dur: '18 dk' },
];

export const MAILS = [
  {
    id: 'm1', from: 'TCDD Taşımacılık', addr: 'eticket@tcddtasimacilik.gov.tr', subject: 'E-biletiniz: Doğu Ekspresi', time: '10:05', date: '2 Mar', unread: false,
    body: [
      'Sayın Ahmet Karahan,',
      'Sefer: Doğu Ekspresi · Ankara 8 Mart 17:55 → Kars 9 Mart 17:20 (tahmini)\nVagon 3 (Yataklı) · Kompartıman 7 · Tek kişilik',
      'İyi yolculuklar dileriz.',
    ],
  },
  {
    id: 'm2', from: 'Karahan Tekstil A.Ş.', addr: 'yk@karahantekstil.com.tr', subject: 'Olağanüstü yönetim kurulu toplantısı · 15 Mart', time: '11:00', date: '3 Mar', unread: false, ev: 'notary_mail',
    body: [
      'Yönetim kurulu üyelerinin dikkatine,',
      'Gündem: 1) 2026 mali tablolar 2) Genel müdür Taner Karahan\'ın görevden alınması ve yerine dışarıdan atama 3) Dilekler',
      'Toplantıya çağıran: Ahmet Karahan, yönetim kurulu başkanı (%80 pay).',
    ],
  },
  {
    id: 'm3', from: 'Av. Ferda Yılmaz', addr: 'ferda@yilmazhukuk.av.tr', subject: 'Re: 2009 iflası hakkında', time: '16:40', date: '4 Mar', unread: false,
    body: [
      'Ahmet Bey,',
      'Sorunuzun cevabı: Evet, o tarihteki devir işlemleri yasaldı ve zamanaşımına uğradı. Nevzat Bey\'in size karşı açabileceği bir dava yok.',
      'Ancak bir özür mektubunun hukuki sonucu olmaz. Vicdani sonucunu siz bilirsiniz.',
    ],
  },
];

export const SMS = [
  { from: 'TCDD', text: 'Doğu Ekspresi seferiniz İliç istasyonunda geçici olarak beklemektedir. Anlayışınız için teşekkür ederiz.', time: '9 Mar 08:06' },
  { from: 'Eczane', text: 'Digoksin 0,25 mg reçeteniz hazırdır. Şifa Eczanesi, Çekirge.', time: '1 Mar' },
  { from: 'Banka', text: 'Hesabınızdan 5.000,00 TL çekildi. ATM Çekirge', time: '8 Mar' },
];

export const NOTES = [
  { id: 'n1', title: '2009', date: '2 Mar 23:40', ev: 'old_sin', body: 'Fabrikayı kapatırken borçları Nevzat\'ın imzasıyla bıraktım. Avukat yasal dedi.\nYasal ama doğru değildi.\nNevzat\'ın evi gitti. Gülsüm onu bıraktı. Oğlu onunla konuşmuyormuş.\nKars\'ta annemin mezarına gidince ona bir mektup yazacağım. Göndermesem de.' },
  { id: 'n2', title: 'yolculuk günlüğü', date: '8 Mar 18:30', body: 'Her akşam Efe\'ye bir ses kaydı.\n1. akşam: Kırıkkale, kar, yemekli vagon, Taner\'le konuşmak.\n2. akşam: Erzurum.\n3. gün: Kars. Anne.' },
  { id: 'n3', title: 'ilaç', date: '15 Oca', body: 'digoksin 0,25 her akşam 1 tane. ASLA 2 değil.\nLeyla her akşam foto istiyor 🙂' },
];

export const PHOTOS = [
  { id: 'p_tray', art: 'cafe|iki bardak · biri dolu · yeşil termos|night', date: '8 Mar 2027', time: '22:48', file: 'IMG_20270308_224812.jpg', cam: 'Arka kamera', size: '1,8 MB', loc: 'Doğu Ekspresi · Vagon 3', ev: 'tray_photo' },
  { id: 'p_pills', art: 'bottle|Digoksin·0,25 mg', date: '8 Mar 2027', time: '20:45', file: 'IMG_20270308_204530.jpg', cam: 'Arka kamera', size: '1,5 MB', loc: 'Doğu Ekspresi · Vagon 3', ev: 'pillbox' },
  { id: 'p_receipt', art: 'receipt|YEMEKLİ VAGON · 08.03.2027 20:22 · 2 kuzu tandır · 1 ayran · 2 çay · 1.480,00 TL', date: '8 Mar 2027', time: '20:24', file: 'IMG_20270308_202402.jpg', cam: 'Arka kamera', size: '0,9 MB', loc: 'Doğu Ekspresi · Yemekli vagon' },
  { id: 'p_platform', art: 'train|ANKARA GARI · DOĞU EKSPRESİ|dusk', date: '8 Mar 2027', time: '17:48', file: 'IMG_20270308_174811.jpg', cam: 'Arka kamera', size: '3,2 MB', loc: 'Ankara Garı' },
  { id: 'p_snow', art: 'train|KIRIKKALE|snow', date: '8 Mar 2027', time: '19:02', file: 'IMG_20270308_190244.jpg', cam: 'Arka kamera', size: '2,9 MB', loc: 'Kırıkkale' },
  { id: 'p_old', art: 'group|KARAHAN & TOK İPLİK · AÇILIŞ 2006|day', date: '12 Haz 2006', time: '11:00', file: 'SCAN_2006_0612.jpg', cam: 'Tarayıcı', size: '4,1 MB', loc: 'Bursa' },
  { id: 'p_efe', art: 'portrait|Efe 12 yaşında|day|#E0A23C', date: '14 Şub 2027', time: '13:30', file: 'IMG_20270214_133012.jpg', cam: 'Arka kamera', size: '2,4 MB', loc: 'Bursa' },
];

export const KARE = {
  me: { user: 'ahmet.karahan', name: 'Ahmet Karahan', bio: 'Emekli. Karslı. Efe\'nin dedesi.', posts: 41, followers: '212', following: 38 },
  stories: [
    { user: 'taner.karahan', color: '#3F6E8C', art: 'train|YEMEKLİ VAGON · TAVLA|night', time: '10 sa', caption: 'sivaslı amcalar acımıyor 🎲', meta: 'Doğu Ekspresi, yemekli vagon · 22:50', ev: 'taner_alibi' },
    { user: 'efe.krhn', color: '#E0A23C', art: 'sign|BURSA · OKUL YOLU|snow', time: '1 sa', caption: 'dedem trende ben okulda 😒', meta: 'Bursa · 08:10' },
  ],
  feed: [
    { user: 'ahmet.karahan', color: '#6B5B4E', art: 'train|DOĞU EKSPRESİ · VAGON 3|snow', loc: 'Ankara Garı', likes: '64', caption: '8 Mart\'ta Doğu Ekspresi ile memlekete. Babamla 1972\'de gittiğimiz yataklı vagonda yer buldum. Kars, geliyorum.', time: '1 Mart', ev: 'kare_comment', comments: [['efe.krhn', 'dede beni de götür 😭'], ['n.tok58', 'iyi yolculuklar ahmet. 18 yıl oldu.'], ['ahmet.karahan', '@n.tok58 tanıyamadım, kimsiniz?']] },
    { user: 'taner.karahan', color: '#3F6E8C', art: 'office|KARAHAN TEKSTİL · 20. YIL|day', loc: 'Bursa', likes: '138', caption: 'bu şirkette 20. yılım. her şeyimi verdim 🙏', time: '5 Mart', comments: [['leyla.karahan', 'helal olsun']] },
    { user: 'leyla.karahan', color: '#B8506E', art: 'cafe|Çekirge|day', loc: 'Bursa', likes: '41', caption: 'ahmet yolda, ben çayda ☕', time: '1 gün önce', comments: [] },
  ],
  myGrid: ['train|DOĞU EKSPRESİ|snow', 'portrait||day|#E0A23C', 'mountain||snow', 'cafe', 'group||day', 'sign|KARS|snow'],
};

export const VOICE = {
  name: 'Kayıt 22:31',
  date: '8 Mar 2027, 22:31',
  dur: 150,
  ev: 'voice',
  lines: [
    [1, '[tren tekerleklerinin ritmi]', 'sfx'],
    [4, "Ahmet: Efe'ciğim, deden konuşuyor. Kayseri'ye yaklaşıyoruz. Dışarısı bembeyaz, karlar diz boyu…", 'v1'],
    [13, '[kapı vuruluyor]', 'sfx'],
    [16, 'Ahmet: Buyurun? …Sen misin? Gel, gel. Kaç yıl oldu.', 'v1'],
    [23, 'Misafir: On sekiz. On sekiz yıl, ortak.', 'v2'],
    [29, 'Ahmet: Otur. Yer dar ama… otur.', 'v1'],
    [34, "Misafir: Kuşburnu getirdim. Evde demledim. Annen yapardı Kars'ta, hatırlar mısın?", 'v2'],
    [43, 'Ahmet: Hatırlamaz olur muyum. Sen de iç.', 'v1'],
    [48, 'Misafir: Şekerim var, içemiyorum artık. Sen iç.', 'v2'],
    [54, '[bardağa sıvı dökülüyor]', 'sfx'],
    [58, 'Ahmet: Ekşiymiş… Annemin ki daha tatlıydı.', 'v1'],
    [64, 'Misafir: Hepsini iç. Isıtır.', 'v2'],
    [70, 'Misafir: Fabrikayı kapattığın gün ne dedin bana, hatırlıyor musun? "Yasal, ortak. Her şey yasal."', 'v2'],
    [80, 'Ahmet: Biliyorum. Her gün biliyorum. Evini… Gülsüm\'ü…', 'v1'],
    [88, "Misafir: Gülsüm gitti. Ev gitti. Oğlum benimle konuşmuyor. Sen Bodrum'da yazlık aldın.", 'v2'],
    [98, "Ahmet: Kars'a annemin mezarına gidiyorum. Orada sana bir mektup yazacaktım.", 'v1'],
    [106, 'Misafir: Gerek yok. Bardağını doldurayım.', 'v2'],
    [112, '[bardak dolduruluyor]', 'sfx'],
    [118, 'Ahmet: Sen hiç içmedin.', 'v1'],
    [123, 'Misafir: Ben içtim, Ahmet. On sekiz yıl içtim.', 'v2'],
    [131, '[kapı açılıyor, koridor sesi]', 'sfx'],
    [138, '[telefon cebe giriyor, hışırtı]', 'sfx'],
    [146, '[kayıt devam ediyor]', 'sfx'],
  ],
};

export const VOICE_OTHERS = [['Efe için masal', '20 Şub 2027 · 21:10', 312], ['Kayıt 002', '2 Mar 2027 · 23:45', 41]];

export const CONTACTS = [['Leyla 🌹', '#B8506E'], ['Taner', '#3F6E8C'], ['Efe 🦁', '#E0A23C'], ['Nurhan Ablam', '#7E8A74'], ['Av. Ferda Yılmaz', '#5B6C8C']];

export const PAIRS = [
  [['nausea_msg', 'ismail_tea'], 'Bulantı 23:15\'te başladı, ıhlamur 23:20\'de geldi ve içilmedi. Zehir İsmail\'in bardağında değildi.'],
  [['nausea_msg', 'voice'], 'Bulantı zehirden en fazla iki saat sonra başlar. 22:31\'deki kuşburnu tam o pencerede.'],
  [['pillbox', 'depot_msg'], 'Ahmet Bey fazladan ilaç içmemişti. Digoksin başka yerden geldi: bir ilaç deposundan.'],
  [['kare_comment', 'old_sin'], '"18 yıl oldu." 2009\'daki iflas. Yorumu yazan, borçları sırtına yüklenen eski ortak.'],
  [['taner_alibi', 'visitor_msg'], 'Kapıya gelen misafir Taner değildi: o saatte yemekli vagonda tavla oynuyordu.'],
];

export const TIMELINE = [
  ['8 Mar 17:55', 'Doğu Ekspresi Ankara\'dan kalkıyor', false],
  ['8 Mar 20:30', 'Ahmet ile Taner akşam yemeğini bitiriyor', false],
  ['9 Mar 02:00', 'Adli tıp: ölüm saati 02:00 – 04:00', true],
  ['9 Mar 07:40', 'İsmail Doğan cesedi buluyor', false],
];

export const TIPS = {
  p_pills: 'Haftalık ilaç kutusu: pazartesi akşamı bölmesi boş, salı sabahından itibaren hepsi dolu. Ahmet Bey her akşam Leyla Hanım\'a bu fotoğrafı atıyormuş.',
  p_tray: 'Sağdaki bardak ağzına kadar dolu ve dokunulmamış. Termos Ahmet Bey\'in değil.',
  voice: 'Kayıt torunu Efe için başlıyor. 48. saniyeye ve 118. saniyeye dikkat.',
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 40, title: 'Son dakika', text: 'Doğu Ekspresi İliç\'te durduruldu: yataklı vagonda bir yolcu ölü bulundu.' },
  { id: 'taner1', kind: 'msg', chat: 'taner', after: 100, texts: ['telefonu siz mi aldınız', 'amcamın ilaçları çantasındaydı, leyla yengem her akşam foto istiyordu, bakın', 'ben sadece akşam yemeği yedim onunla. yemin ederim'] },
  { id: 'r_ticket', kind: 'radio', ev: 'kare_comment', text: 'TCDD kayıtları geldi. Nevzat Tok biletini 2 Mart sabahı almış, Ahmet Bey\'in paylaşımından bir gün sonra. Aynı vagon, 9 numara.' },
  { id: 'r_ismail', kind: 'radio', ev: 'ismail_tea', text: 'Görevli İsmail Doğan cüzdandaki parayı aldığını itiraf etti. Sabah cesedi bulunca, panikle. Hırsız, ama ıhlamur bardağı dokunulmamış duruyormuş.' },
  { id: 'r_lawyer', kind: 'radio', ev: 'voice', text: 'Nevzat Tok\'un avukatı Erzincan\'a indi: Sedat Kaya. İflas etmiş bir depo memuru İstanbul\'un en pahalı ceza avukatını nasıl tutar, onu da sonra konuşacağız.' },
  { id: 'leyla1', kind: 'msg', chat: 'leyla', count: 5, texts: ['siz kimsiniz bilmiyorum ama', 'ahmet dün gece kapısına birinin geldiğini yazdı', 'kim olduğunu söylemedi. bulun onu ne olur'] },
];

export const ACCUSE = {
  who: [
    { id: 'nevzat', label: 'Nevzat Tok' },
    { id: 'taner', label: 'Taner Karahan' },
    { id: 'ismail', label: 'İsmail Doğan' },
    { id: 'accident', label: 'Kimse, ilacını fazla içti' },
  ],
  why: [
    { id: 'revenge', label: 'Yıllar önceki iflasın intikamı' },
    { id: 'company', label: 'Şirket yönetimi, miras' },
    { id: 'robbery', label: 'Para, hırsızlık' },
    { id: 'mercy', label: 'Hastalığına son vermek' },
  ],
  answer: { who: 'nevzat', why: 'revenge' },
  claims: [
    { text: "Avukatım Sedat Bey'in tavsiyesiyle kısaca söyleyeyim: Ahmet'in o trende olduğunu bilmiyordum. Kars'a kız kardeşime gidiyordum. Tesadüf.", ok: ['kare_comment'], reply: 'Herkese açık yazmış. Babasıyla gittiği kompartıman… Ben de görmek istedim. Bu suç mu?' },
    { text: "On sekiz yıldır Ahmet'le tek kelime konuşmadım. Dün gece koridorda gördüm, başımı çevirdim. Kompartımanına girmedim.", ok: ['voice', 'visitor_msg'], reply: 'Girdim. Bir çay içtik. Yaşlı iki adam. Ne var bunda?' },
    { text: 'Kuşburnunu ikimiz de içtik, aynı termostan. Zehir olsaydı ben de ölürdüm.', ok: ['tray_photo', 'voice'], reply: 'Şekerim var. Doktor yasakladı. …Bardağım dolu kaldı, evet.' },
    { text: 'Ahmet kalp hastasıydı. İlacını fazla içmiş, yaşlı adam karıştırmış. Benim ne suçum var?', ok: ['pillbox', 'depot_msg', 'nausea_msg'], reply: 'Annesi kuşburnunu tatlı yapardı. Ben ekşi yaptım, ilacın tadını bastırsın diye. Depodan üç ayda azar azar aldım. O içti, ben baktım. Sonra kompartımanıma döndüm ve uyudum. On sekiz yıldır ilk defa uyudum.' },
  ],
};

export const ENDING = {
  title: "Nevzat Tok saat 11:40'ta İliç'te trenden indirildi.",
  paras: [
    'Kuşburnunu Ankara\'daki evinde, kendi mutfağında demlemişti. Digoksini çalıştığı ilaç deposundan, üç ay boyunca azar azar almıştı.',
    'Ahmet\'in Kare\'deki paylaşımını gördüğü gece bileti aldı. "Babamla gittiğimiz kompartıman" yazıyordu. "Ben de onunla son bir kez gitmek istedim," dedi.',
    'Avukatı Sedat Kaya sorgunun sonunda geldi ve ifadeyi "yaşlı bir adamdan baskıyla alınmış" saydı. Bir depo memurunun onun ücretini nasıl ödediğini kimse sormadı. Henüz.',
    'Ahmet Bey\'in çantasından, Nevzat\'a yazılmış ama gönderilmemiş bir mektup çıktı. İlk satırı şuydu: "Ortak, sana borçluyum."',
  ],
  art: 'train|KARS|snow', credit: 'Doğu Ekspresi · 8 Mart 2027',
  motive: 'Nevzat\'ı buldun ama sebebi yanlış kurdun. Sedat Kaya bunu ilk dakikada fark etti; ifade dosyadan çıkarıldı.',
  weak: 'Nevzat\'ın yalanlarını çürütemedin. Sedat Kaya müvekkilini bir saat içinde trene geri bindirdi. Kars\'ta indi ve bir daha görülmedi.',
  wrong: {
    taner: 'Taner Karahan gözaltına alındı. Ama zehrin içildiği saatte yemekli vagonda, yarım vagonun önünde tavla oynuyordu. Amcasıyla kavgası gerçekti; kuşburnu onun değildi.',
    ismail: 'İsmail Doğan cüzdandaki parayı almıştı. Ama Ahmet Bey onun getirdiği ıhlamura dokunmamıştı bile; bulantı ondan önce başlamıştı.',
    accident: 'Dosya "dozunu karıştıran yaşlı bir kalp hastası" diye kapandı. Nevzat Tok Kars\'ta trenden indi, yeşil termosunu bir çöp kutusuna attı.',
  },
};
