// "Düğün Fotoğrafçısı": vaka verisi (Bölüm 19, Mardin).

export const META = { title: 'Düğün Fotoğrafçısı', place: 'Eski Mardin', season: 2 };

export const CASE = {
  id: 19,
  fileNo: '2027/0613',
  owner: 'Dilan Aslan',
  tagline: 'Düğün fotoğrafçısı Dilan Aslan düğün gecesi terastan düştü. Üç yüz on iki kare çekmişti. Biri fazlaydı.',
  briefing: [
    '"Düğün gecesi terastan düşmüş." Bozkurt Konağı\'nın aşçısı Dilan Aslan\'ı sabah 06:20\'de aşağı avluda buldu.',
    'Dilan, 27, Mardin\'in en çok aranan düğün fotoğrafçısı. Dün akşam Berfin ile Rojhat Bozkurt\'un düğününü çekti, gece konağın misafir odasında kaldı.',
    'Terastaki tripod devrilmiş, telefonu bir minderin altına kaymış. Hafıza kartları yerinde. Ham dosyalar gece yarısı buluta yüklenmiş.',
  ],
  radio: 'Mardin\'deyim, saat yedi ve hava şimdiden otuz derece. Konaktakiler "kızcağız düştü" deyip kapıyı yüzüme kapatıyor. Fotoğrafçının telefonu bu. Bu insanlar her şeyi çeker; bak bakalım ne çekmiş.',
  phone: 'Terastaki bir minderin altında bulundu. Şarjı %22. Dört haneli PIN ile kilitli.',
  pinHints: ['Dört haneli bir yıl. Dövme Roma rakamlarıyla yazılmış.', 'M = 1000, CM = 900, L = 50, VIII = 8.'],
  date: 'Pazar, 13 Haziran', dateShort: 'Paz 13 Haz', clock: '07:40', battery: 22,
  rain: false, wifi: 'BozkurtKonak', device: 'Nova 8',
  weather: { temp: '24°', place: 'Mardin, açık', city: 'Mardin', now: 'Açık · Hissedilen 26°', desc: 'Öğleden sonra 36° bekleniyor', note: 'Dün gece rüzgârsız, gökyüzü kapalı değil ama ay yok (yeni ay). Konak avlusunu yalnızca fenerler aydınlatıyordu.' },
  lock: [
    ['Zelal 🌸 (5)', 'abla annem arıyo seni açsana', '07:05'],
    ['Şahin Amca', 'kızım sabah kahvaltıda fotoğraflara beraber bakalım…', '01:20'],
    ['Bulut Foto', 'Albümünüzde silme denemesi', '01:14', 'mail'],
  ],
  question: 'Dilan Aslan\'ın ölümünden kim sorumlu?',
  room: 'Sorgu odası · Mardin Emniyet Müdürlüğü · 11:15',
  victim: {
    name: 'Dilan Aslan', age: 27, job: 'Düğün fotoğrafçısı, Aslan Fotoğraf',
    facts: [
      ['Adres', 'Aslan Fotoğraf, Cumhuriyet Meydanı yanı, Eski Mardin'],
      ['Bulunduğu', '13 Haziran 06:20, Bozkurt Konağı aşağı avlusu, terasın 7 metre altı'],
      ['Dövmesi', 'Sol bileğinin içinde: MCMLVIII. Stüdyoyu kuran babası Kemal Aslan\'ın doğduğu yıl.'],
    ],
    coroner: 'Ölüm saati 00:45 ile 01:30 arası. Terasın alçak duvarından aşağı avluya düşme; kafa travması. Sağ elinin tırnaklarında yeşil yün lifleri var. Dilan\'ın üstündeki her şey siyah.',
    lockType: 'pin',
    pin: '1958',
  },
  suspects: [
    { id: 'rojhat', name: 'Rojhat Bozkurt', role: 'Damat', note: 'Gece fotoğrafları buluttan silmeye çalışan hesap onun. Gece yarısından önce gelinle Midyat\'a gittiğini söylüyor.', color: '#5B7CC9' },
    { id: 'serhat', name: 'Serhat Demir', role: 'Dilan\'ın asistanı', note: 'Düğünün ortasında para yüzünden kavga edip çıkmış. "Herkese anlatırım" demiş.', color: '#C9961B' },
    { id: 'zeki', name: 'Zeki Kaya', role: 'Nakliyeci', note: 'Gece aşağı avlunun önünde pikabıyla bekliyordu. Dilan\'a "çekme!" diye bağırmış.', color: '#9B5D8C' },
    { id: 'sahin', name: 'Şahin Bozkurt', role: 'Damadın amcası, düğünün masraflarını üstlenen', note: 'Dilan\'ı babasından tanıyor; düğünü çekmesi için onu o çağırmış. Gece yarısı yattığını söylüyor.', color: '#7A5C3E' },
  ],
};

export const EVIDENCE = {
  serhat_fight:    { title: 'Serhat: "yoksa herkese anlatırım"', time: '12 Haz 22:20', note: 'Para kavgası. Serhat 22:30 gibi düğünden çıkmış.', app: 'Sohbet' },
  serhat_story:    { title: 'Serhat\'ın hikâyesi: Sur, Diyarbakır', time: '13 Haz 00:52', note: 'Ölüm saatinde Serhat 95 km uzakta, Diyarbakır\'da.', app: 'Kare', alibi: 'serhat' },
  rojhat_story:    { title: 'Rojhat\'ın hikâyesi: Midyat', time: '13 Haz 01:10', note: 'Silme denemesi 01:12 – 01:14 arası. Damat o sırada gelinle Midyat\'taki otelde.', app: 'Kare', key: true, alibi: 'rojhat' },
  rojhat_seen:     { title: 'Dilan\'ın Rojhat\'a sorusu: "görüldü 00:31"', time: '13 Haz 00:28', note: 'Dilan pikabı damada sormuş. Rojhat o saatte yoldaydı; mesajı konakta kalan iPad\'den biri okumuş.', app: 'Sohbet', key: true },
  family_photo:    { title: 'Aile portresi: Şahin amca yeşil yün ceketle', time: '12 Haz 20:30', note: 'Düğünde yeşil ceket giyen tek kişi Şahin Bozkurt.', app: 'Galeri', key: true },
  table_empty:     { title: 'DSC_2209: baş köşedeki sandalye boş', time: '12 Haz 21:46', note: 'Şahin\'in sandalyesi boş, tespihi masada duruyor. Bütün gece masadan kalkmadığını söylüyor.', app: 'Galeri', key: true },
  dance_bg:        { title: 'DSC_2210: ilk dansın arkasında aşağı avlu', time: '12 Haz 21:47', note: 'Arka planda, fener ışığında: yeşil ceketli bir adam pikaba sandık yükletiyor.', app: 'Galeri', key: true },
  crate_crop:      { title: 'Yakın kırpım: sandıkta "M.M. ENV. 2019/114"', time: '13 Haz 00:22', note: 'Mardin Müzesi envanter etiketi. Sandık bir müze deposundan çıkmış.', app: 'Galeri', key: true },
  plate_crop:      { title: 'Yakın kırpım: pikabın plakası 47 AŞ 812', time: '13 Haz 00:20', note: 'Zeki Kaya\'nın pikabı.', app: 'Galeri' },
  rental_mail:     { title: 'Masa sandalye kamyonu: 47 ER 330', time: '11 Haz 15:02', note: 'Düğün eşyalarını getiren araç başka. Pikabın düğünle ilgisi yok.', app: 'E-posta', key: true },
  zeki_warn:       { title: 'Not: "pikabın yanındaki adam çekme diye bağırdı"', time: '12 Haz 21:52', note: 'Zeki flaşı görmüş. Tehditkâr, ama Dilan\'ın kaygısı fotoğraftı.', app: 'Notlar' },
  zelal_last:      { title: 'Dilan: "biri terasa çağırdı, 10 dk"', time: '13 Haz 00:43', note: 'Dilan\'dan kardeşine son mesaj. Kim çağırdığını yazmamış.', app: 'Sohbet', key: true },
  deleted_terrace: { title: 'Silinen mesajlar: "terasa çık iki dakika"', time: '13 Haz 00:40', note: 'Şahin Bozkurt yazmış, 01:08\'de herkesten silmiş. Bildirim geçmişinde duruyor.', app: 'Ayarlar', key: true },
  cloud_delete:    { title: 'Bulut: R. Bozkurt hesabı, konaktaki iPad\'den silme denemesi', time: '13 Haz 01:14', note: 'DSC_2208 – 2212 silinmek istenmiş. Aynı dakikalarda Rojhat\'ın kendi telefonu Midyat\'ta.', app: 'Bulut Foto', key: true },
  sahin_late:      { title: 'Şahin: "sabah kahvaltıda bakalım, iyi geceler"', time: '13 Haz 01:20', note: 'Ölüm saatinin içinde, sanki hiçbir şey olmamış gibi yazılmış.', app: 'Sohbet' },
};

export const HINTS = [
  'PIN dört hane, bir yıl. Kurban bilgilerindeki dövmeyi Roma rakamından çevir.',
  'Galerideki düğün karelerinin Bilgi sayfasına bak. Çekim saatleri dakika dakika.',
  'Aile portresinde kim ne giyiyor? Sonra ilk dans karesinin arka planını yakınlaştır.',
  'Düğünün masa sandalyelerini hangi araç getirdi? E-postalara bak.',
  'Dilan\'ın damada gönderdiği mesajın altına bak: kim, ne zaman okudu?',
  'Bulut Foto bir doğrulama kodu istiyor. Kod SMS\'le gelmişti.',
  'Gece silinen mesajlar Ayarlar > Bildirimler\'de duruyor.',
  'Bulut Foto\'da silme denemesini yapan cihaz ile Kare\'deki Midyat hikâyesini karşılaştır.',
];

export const CHATS = [
  {
    id: 'zelal', name: 'Zelal 🌸', initials: 'Z', color: '#D16B8E', last: '07:05', unread: 5,
    status: 'son görülme 07:06',
    days: [
      { day: '12 Haziran', msgs: [
        ['them', 'gelin nasıl 😍 bi tane atsana', '19:02'],
        ['me', 'sonraa 😂 çalışıyoruz', '19:10'],
        ['them', 'serhat yine trip mi', '19:11'],
        ['me', 'sorma', '19:11'],
        ['me', 'uyudun mu', '23:55'],
      ]},
      { day: '13 Haziran', msgs: [
        ['them', 'yoo dizi', '00:02'],
        ['me', 'ilk dans karesinin arkasında bişey var', '00:14'],
        ['me', 'aşağı avluda pikaba sandık yüklüyolar. sandığın üstünde etiket var, M.M. ENV. yazıyo. mardin müzesi envanteri gibi', '00:22'],
        ['them', 'abla ciddi misin', '00:23'],
        ['them', 'karışma lütfen. sabah eve gel konuşuruz', '00:23'],
        ['me', 'yeşil ceketli biri başında duruyo, yüzü görünmüyo', '00:26'],
        ['me', 'damada sordum. albümde çıkmasın diye', '00:29'],
        ['me', 'biri terasa çağırdı, konuşmaya çıkıyorum. 10 dk', '00:43', { ev: 'zelal_last' }],
        ['them', 'kim??', '00:44'],
        ['them', 'abla', '01:02'],
        ['them', 'yattın mı', '01:30'],
        ['them', 'abla annem arıyo seni açsana', '07:05'],
      ]},
    ],
  },
  {
    id: 'sahin', name: 'Şahin Amca', initials: 'ŞB', color: '#7A5C3E', last: '01:20', unread: 1,
    status: 'son görülme 06:58',
    days: [
      { day: '2 Haziran', msgs: [
        ['them', 'Dilan kızım düğünün bütün masrafı benden. Sen en iyisini çek. Kemal\'in kızısın sonuçta', '10:14'],
        ['me', 'sağolun şahin amca. babam sizi hep anlatırdı 🙏', '10:30'],
      ]},
      { day: '12 Haziran', msgs: [
        ['them', 'kızım aşağı avluyu çekme. dağınık orası, misafir görmesin', '21:55'],
        ['me', 'tamam amca 👍 zaten terastayız', '21:57'],
      ]},
      { day: '13 Haziran', msgs: [
        ['them', 'Bu mesaj silindi', '00:40', { deleted: true }],
        ['them', 'Bu mesaj silindi', '00:41', { deleted: true }],
        ['them', 'kızım sabah kahvaltıda fotoğraflara beraber bakalım. iyi geceler', '01:20', { ev: 'sahin_late' }],
      ]},
    ],
  },
  {
    id: 'rojhat', name: 'Rojhat (damat)', initials: 'R', color: '#5B7CC9', last: '00:28', unread: 0,
    status: 'son görülme 01:16',
    days: [
      { day: '10 Haziran', msgs: [
        ['me', 'rojhat bey albümün linkini attım, ham dosyalar düğün gecesi oraya düşecek. siz sadece görüntüleyebilirsiniz', '16:20'],
        ['them', 'süper 🙏 ipad\'den de bakarız, annemler de görsün', '16:31'],
      ]},
      { day: '12 Haziran', msgs: [
        ['them', 'dilan hanım her şey için çok sağolun. çıkıyoruz midyat\'a 🙏', '23:18'],
        ['me', 'mutluluklar ❤️', '23:19'],
      ]},
      { day: '13 Haziran', msgs: [
        ['me', 'rojhat bey kusura bakmayın bu saatte. ilk dans karesinde arkada, aşağı avluda bir pikap var, sandık yüklüyorlar. kimin biliyor musunuz? albümden çıkarayım mı?', '00:28', { ev: 'rojhat_seen' }],
        ['them', 'Görüldü · 00:31', '00:31', { sys: true }],
      ]},
    ],
  },
  {
    id: 'serhat', name: 'Serhat (asistan)', initials: 'S', color: '#C9961B', last: '00:55', unread: 1,
    status: 'son görülme 01:04',
    days: [
      { day: '12 Haziran', msgs: [
        ['them', 'abla üç düğündür yarım para veriyosun', '22:15'],
        ['me', 'serhat şimdi sırası mı, gelinin kızları bekliyo', '22:16'],
        ['them', 'ben gidiyorum. sabah diyarbakır\'da işim var', '22:19'],
        ['them', 'paramı da isterim. yoksa herkese anlatırım nasıl çalıştırdığını', '22:20', { ev: 'serhat_fight' }],
        ['me', 'git serhat', '22:31'],
      ]},
      { day: '13 Haziran', msgs: [
        ['them', 'vardım. özür dilerim abla, sinirliydim', '00:55'],
        ['them', 'parayı boşver. babanın hatırına', '00:56'],
      ]},
    ],
  },
  {
    id: 'anne', name: 'Annem', initials: 'A', color: '#B85B5B', last: '22:40', unread: 0,
    status: 'son görülme 07:12',
    days: [
      { day: '12 Haziran', msgs: [
        ['them', 'Kızım gece dönme konakta kal. Yollar karanlık', '22:38'],
        ['me', 'kalıyorum anne. şahin amca oda verdi', '22:40'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Annem', type: 'missed', time: '07:12', day: 'Bugün' },
  { name: 'Annem', type: 'missed', time: '07:01', day: 'Bugün' },
  { name: 'Zelal 🌸', type: 'missed', time: '01:03', day: 'Bugün' },
  { name: 'Serhat (asistan)', type: 'in', time: '22:12', day: 'Dün', dur: '1 dk' },
  { name: 'Şahin Amca', type: 'in', time: '17:40', day: 'Dün', dur: '2 dk' },
  { name: 'Ercan Organizasyon', type: 'out', time: '15:10', day: '11 Haz', dur: '3 dk' },
];

export const MAILS = [
  {
    id: 'm1', from: 'Bulut Foto', addr: 'bildirim@bulutfoto.app', subject: 'Albümünüzde silme denemesi', time: '01:14', date: '13 Haz', unread: true, ev: 'cloud_delete',
    body: [
      '"Berfin & Rojhat · 12 Haziran" albümünüzde, görüntüleme yetkisi olan bir üye 5 dosyayı silmeye çalıştı. İşlem reddedildi.',
      'Ayrıntılar için uygulamaya giriş yapın.',
    ],
  },
  {
    id: 'm2', from: 'Ercan Organizasyon', addr: 'ercan@ercanorganizasyon.com', subject: 'Teslimat bilgisi · Bozkurt düğünü', time: '15:02', date: '11 Haz', unread: false, ev: 'rental_mail',
    body: [
      'Dilan Hanım merhaba,',
      '120 sandalye, 15 masa, sahne ve ışıklar: Araç 47 ER 330 (beyaz kamyon). Teslim 12 Haziran 16:00, iade 13 Haziran 14:00.',
      'Konağın aşağı avlusuna araç girmiyor, malzemeyi ön kapıdan alacağız. Başka araç göndermiyoruz.',
      'Ercan',
    ],
  },
  {
    id: 'm3', from: 'Berfin Bozkurt', addr: 'berfin.yilmaz@posta.com', subject: 'Çekim listemiz', time: '21:10', date: '5 Haz', unread: false,
    body: [
      'Dilan Hanım, listemiz ekte. İlk dans terasta, şehrin ışıkları arkada olsun istiyoruz. Bir de anneannemle tek kare, lütfen, yetmiş yıldır bu konakta.',
      'Şahin amca "masraf benden" dedi, ödeme konusunda onunla konuşabilirsiniz.',
    ],
  },
  {
    id: 'm4', from: 'Düğün Fotoğrafçıları Derneği', addr: 'bulten@dfd.org.tr', subject: 'Yılın Karesi başvuruları', time: '09:00', date: '1 Haz', unread: false,
    body: ['Yılın Karesi 2027 başvuruları 30 Haziran\'da kapanıyor.'],
  },
];

export const SMS = [
  { from: 'BulutFoto', text: 'Doğrulama kodunuz: 730412', time: '13 Haz 00:04' },
  { from: 'Banka', text: 'Hesabınıza ŞAHİN BOZKURT tarafından 40.000,00 TL gönderildi. Açıklama: düğün çekimi kapora', time: '3 Haz' },
  { from: 'Kargo', text: 'Canon LP-E6NH bataryanız yola çıktı.', time: '8 Haz' },
];

export const NOTES = [
  { id: 'n1', title: 'bozkurt düğünü', date: '12 Haz 21:52', ev: 'zeki_warn', body: '- 20:30 aile portresi (anneanne ayrı)\n- 21:45 ilk dans terasta, 35mm, flaş arkadan\n- aşağı avluda yabancı bir pikap var. yanındaki adam flaşı görünce "çekme!" diye bağırdı. düğünde ne işi var?\n- 23:00 pasta\n- serhat\'ın parasını pazartesi ver. ver dilan' },
  { id: 'n2', title: 'babam', date: '19 Ağu 2026', body: 'bugün yine mezara gittim.\n"fotoğrafçı gördüğünü çeker kızım, çektiğini de inkâr etmez" derdi.\nstüdyonun tabelasını değiştirmiyorum. aslan fotoğraf, 1984.' },
  { id: 'n3', title: 'ekipman', date: '1 Haz', body: 'R6 + 35mm 1.4 + 85mm\n2 flaş, 3 batarya (biri şişti, değiştir)\nyedek kart 128gb x4' },
];

export const PHOTOS = [
  { id: 'p_dance', art: 'party|İLK DANS · arkada aşağı avlu|night', date: '12 Haz 2027', time: '21:47', file: 'DSC_2210.CR3', cam: 'Canon R6 · 35 mm · f/1.4 · 1/160 sn · flaş', size: '31,4 MB', loc: 'Bozkurt Konağı terası, Mardin', ev: 'dance_bg' },
  { id: 'p_zoom', art: 'blur|aşağı avlu · fener · yeşil ceketli adam ve pikap|night|#4F6B3A', date: '13 Haz 2027', time: '00:19', file: 'DSC_2210_kirpim1.jpg', cam: 'Düzenleme · DSC_2210\'dan %800 kırpım', size: '0,6 MB', loc: 'Bozkurt Konağı terası, Mardin', ev: 'dance_bg' },
  { id: 'p_plate', art: 'plate|47 AŞ 812|night', date: '13 Haz 2027', time: '00:20', file: 'DSC_2210_kirpim2.jpg', cam: 'Düzenleme · DSC_2210\'dan kırpım', size: '0,3 MB', loc: 'Bozkurt Konağı terası, Mardin', ev: 'plate_crop' },
  { id: 'p_crate', art: 'doc|SANDIK ETİKETİ · M.M. ENV. 2019/114', date: '13 Haz 2027', time: '00:22', file: 'DSC_2211_kirpim.jpg', cam: 'Düzenleme · DSC_2211\'den kırpım', size: '0,4 MB', loc: 'Bozkurt Konağı terası, Mardin', ev: 'crate_crop' },
  { id: 'p_table', art: 'group|Bozkurt masası · baş köşe boş, tespih masada|night', date: '12 Haz 2027', time: '21:46', file: 'DSC_2209.CR3', cam: 'Canon R6 · 35 mm · f/1.4 · 1/160 sn', size: '30,9 MB', loc: 'Bozkurt Konağı terası, Mardin', ev: 'table_empty' },
  { id: 'p_family', art: 'group|Bozkurt ailesi · Şahin amca en solda, yeşil yün ceket|dusk', date: '12 Haz 2027', time: '20:30', file: 'DSC_2031.CR3', cam: 'Canon R6 · 85 mm · f/2.0 · 1/250 sn', size: '29,7 MB', loc: 'Bozkurt Konağı, ön avlu', ev: 'family_photo' },
  { id: 'p_bride', art: 'portrait|Berfin · gelin|dusk|#F2EDE4', date: '12 Haz 2027', time: '19:58', file: 'DSC_1984.CR3', cam: 'Canon R6 · 85 mm · f/1.8', size: '28,2 MB', loc: 'Bozkurt Konağı' },
  { id: 'p_konak', art: 'building|BOZKURT KONAĞI|dusk', date: '12 Haz 2027', time: '18:40', file: 'IMG_20270612_184011.jpg', cam: 'Arka kamera', size: '3,3 MB', loc: 'Eski Mardin' },
  { id: 'p_studio', art: 'shop|ASLAN FOTOĞRAF · 1984|day|#8B5E3C', date: '19 Ağu 2026', time: '10:02', file: 'IMG_20260819_100215.jpg', cam: 'Arka kamera', size: '2,9 MB', loc: 'Cumhuriyet Meydanı, Mardin' },
];

export const CONTACTS = [['Annem', '#B85B5B'], ['Zelal 🌸', '#D16B8E'], ['Şahin Amca', '#7A5C3E'], ['Rojhat (damat)', '#5B7CC9'], ['Serhat (asistan)', '#C9961B'], ['Ercan Organizasyon', '#6F7A66']];

export const KARE = {
  me: { user: 'aslanfotograf', name: 'Dilan Aslan', bio: 'Aslan Fotoğraf · 1984\'ten beri\nMardin · düğün, nişan, hikâye', posts: 812, followers: '24,6 B', following: 388 },
  stories: [
    { user: 'rojhatbozkurt', color: '#5B7CC9', art: 'building|KASR OTEL · MİDYAT|night', time: '6 sa', caption: 'karım 💍 sonunda', meta: 'Midyat · 01:10', ev: 'rojhat_story' },
    { user: 'serhat.dmr', color: '#C9961B', art: 'street|SUR · DİYARBAKIR|night', time: '7 sa', caption: 'yarın yine düğün. uyku yok', meta: 'Sur, Diyarbakır · 00:52', ev: 'serhat_story' },
    { user: 'berfinbozkurt', color: '#D16B8E', art: 'party|BERFİN & ROJHAT|night', time: '9 sa', caption: 'en güzel gece 🤍', meta: 'Bozkurt Konağı · 22:30' },
  ],
  feed: [
    { user: 'aslanfotograf', color: '#8B5E3C', art: 'portrait|gelin · Kasımiye Medresesi|dusk|#F2EDE4', loc: 'Kasımiye Medresesi, Mardin', likes: '3.102', caption: 'Işık taştan sekip gelinin yüzüne düştüğü o yarım dakika.', time: '1 hafta önce', comments: [['zelal.aslan', 'ablamm 😍'], ['serhat.dmr', 'reflektörü ben tuttum ama 😅']] },
    { user: 'sahinbozkurt47', color: '#7A5C3E', art: 'building|BOZKURT KONAĞI|day', loc: 'Eski Mardin', likes: '214', caption: 'Yeğenimizin düğünü atalarımızın konağında. Herkes davetlidir.', time: '2 hafta önce', comments: [['aslanfotograf', 'orada olacağız 🙏']] },
  ],
  myGrid: ['portrait||dusk|#F2EDE4', 'party||night', 'building||dusk', 'group||day', 'shop|ASLAN FOTOĞRAF|day|#8B5E3C', 'portrait||day|#D16B8E'],
};

export const CLOUD = {
  name: 'Bulut Foto',
  code: '730412',
  album: 'Berfin & Rojhat · 12 Haziran',
  members: 'Sen, Rojhat Bozkurt (görüntüleme)',
  files: ['DSC_2208.CR3', 'DSC_2209.CR3', 'DSC_2210.CR3', 'DSC_2211.CR3', 'DSC_2212.CR3'],
  log: [
    { who: 'R. Bozkurt', text: 'Albümü görüntüledi.', time: '13 Haz 01:16', dev: 'iPhone · Midyat' },
    { who: 'R. Bozkurt', text: 'DSC_2208 – DSC_2212 dosyalarını silmeye çalıştı. Reddedildi: yalnızca görüntüleme yetkisi.', time: '13 Haz 01:14', dev: 'iPad · Bozkurt Konağı, Mardin', ev: 'cloud_delete', alert: true },
    { who: 'R. Bozkurt', text: 'DSC_2210 dosyasını silmeye çalıştı. Reddedildi.', time: '13 Haz 01:12', dev: 'iPad · Bozkurt Konağı, Mardin', alert: true },
    { who: 'R. Bozkurt', text: 'DSC_2210 dosyasını açtı ve 4 dakika görüntüledi.', time: '13 Haz 00:33', dev: 'iPad · Bozkurt Konağı, Mardin' },
    { who: 'Sen', text: '312 dosya yükledin (ham).', time: '13 Haz 00:05', dev: 'Nova 8' },
    { who: 'Sen', text: 'Yeni cihazdan giriş yapıldı (doğrulama kodu ile).', time: '13 Haz 00:04', dev: 'Nova 8' },
    { who: 'Sen', text: 'Albümü Rojhat Bozkurt ile paylaştın (görüntüleme).', time: '10 Haz 16:18', dev: 'Nova 8' },
  ],
};

export const NOTIF_HISTORY = [
  { app: 'Sohbet', who: 'Zelal 🌸', text: 'abla annem arıyo seni açsana', time: '07:05' },
  { app: 'Sohbet', who: 'Şahin Amca', text: 'kızım sabah kahvaltıda fotoğraflara beraber bakalım. iyi geceler', time: '01:20' },
  { app: 'Bulut Foto', who: 'Berfin & Rojhat', text: 'Bir üye dosya silmeye çalıştı', time: '01:14' },
  { app: 'Sohbet', who: 'Zelal 🌸', text: 'abla', time: '01:02' },
  { app: 'Sohbet', who: 'Serhat (asistan)', text: 'vardım. özür dilerim abla…', time: '00:55' },
  { app: 'Sohbet', who: 'Zelal 🌸', text: 'kim??', time: '00:44' },
  { app: 'Sohbet', who: 'Şahin Amca', text: 'o fotoğrafı kimseye gösterme. rojhat\'a da yazma bir daha', time: '00:41', key: true, ev: 'deleted_terrace' },
  { app: 'Sohbet', who: 'Şahin Amca', text: 'kızım rojhat\'ın mesajlarına ben bakıyorum. terasa çık iki dakika, o pikabı anlatayım', time: '00:40', key: true, ev: 'deleted_terrace' },
  { app: 'Sohbet', who: 'Zelal 🌸', text: 'karışma lütfen. sabah eve gel konuşuruz', time: '00:23' },
  { app: 'Sohbet', who: 'Rojhat (damat)', text: 'dilan hanım her şey için çok sağolun…', time: '23:18' },
  { app: 'Sohbet', who: 'Şahin Amca', text: 'kızım aşağı avluyu çekme…', time: '21:55' },
];

export const PAIRS = [
  [['family_photo', 'dance_bg'], 'Arka plandaki yeşil ceketli adam Şahin Bozkurt. Düğünde o ceketi giyen tek kişi o.'],
  [['table_empty', 'dance_bg'], '21:46\'da Şahin\'in sandalyesi boş; 21:47\'de aşağı avluda, pikabın başında.'],
  [['crate_crop', 'rental_mail'], 'Düğün eşyaları kamyonla geldi. Pikaba yüklenen sandık müzeden.'],
  [['cloud_delete', 'rojhat_story'], 'Silme denemesi konaktaki iPad\'den. Rojhat o sırada Midyat\'ta.'],
  [['rojhat_seen', 'deleted_terrace'], 'Dilan\'ın damada yazdığı mesajı iPad\'den okuyan, dokuz dakika sonra onu terasa çağırdı.'],
];

export const TIMELINE = [
  ['13 Haz 00:45', 'Adli tıp: ölüm saati 00:45 – 01:30', true],
  ['13 Haz 06:20', 'Konağın aşçısı Dilan\'ı aşağı avluda buluyor', false],
];

export const TIPS = {
  p_dance: 'Gelinle damadın arkasına bak. Aşağıda, fenerin dibinde biri var. Çift dokunarak yakınlaştır.',
  p_family: 'Kim ne giymiş? Bu kareyi aklında tut.',
  p_table: 'Bilgi\'ye bak: ilk danstan bir dakika önce.',
  cloud: 'Aynı hesap, iki cihaz. Hangisi nerede?',
  notif: '00:40 ve 00:41: Şahin Amca\'nın silinen iki mesajı.',
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 45, title: 'Haberler', text: 'Mardin Müzesi deposundan kaybolan Artuklu dönemi sikkeler için soruşturma genişliyor.' },
  { id: 'rojhat1', kind: 'msg', chat: 'rojhat', after: 120, texts: ['polis aradı. inanamıyorum', 'telefonu kim okuyorsa: dilan hanımın dün geceki mesajını şimdi gördüm. ama "görüldü" yazıyo, ben hiç açmadım ki', 'ipad konakta kalmıştı. bizim hesap açık onda'] },
  { id: 'r_crate', kind: 'radio', ev: 'crate_crop', text: 'Müzeyi aradım. 2019/114 envanter numarası geçen ay depodan kaybolan sikke sandığı. O avludaki şey düğün değil, teslimatmış.' },
  { id: 'r_alibi', kind: 'radio', ev: 'serhat_story', text: 'Serhat Demir Diyarbakır\'da, Sur\'daki pansiyonda. Sahibi 00:40\'ta geldiğini söylüyor. Kızgın bir çırak, ama katil değil.' },
  { id: 'sahin1', kind: 'msg', chat: 'sahin', ev: 'cloud_delete', texts: ['kızım telefonun kimde', 'o fotoğraflar aile malı. kimseye gösterilmeyecek', 'rojhat\'ın düğünü onlar. bizi rezil etmeyin'] },
];

export const ACCUSE = {
  who: [
    { id: 'rojhat', label: 'Rojhat Bozkurt' },
    { id: 'serhat', label: 'Serhat Demir' },
    { id: 'zeki', label: 'Zeki Kaya' },
    { id: 'sahin', label: 'Şahin Bozkurt' },
    { id: 'accident', label: 'Kimse, terastan düştü' },
  ],
  why: [
    { id: 'pay', label: 'Ödenmeyen ücret, el emeği kavgası' },
    { id: 'shame', label: 'Aileyi utandıracak düğün kareleri' },
    { id: 'smuggle', label: 'Kaçakçılığı örtbas etmek' },
  ],
  answer: { who: 'sahin', why: 'smuggle' },
  claims: [
    { text: 'Bütün gece masamdaydım, misafirlerimin yanında. Aşağı avluya hiç inmedim.', ok: ['dance_bg', 'table_empty'], reply: 'Bir dakika kalktım diye... Aşağıda bir adam vardı, ne istiyor diye baktım.' },
    { text: 'O pikap nakliyecinin. Düğüne masa sandalye getirdi, o kadar.', ok: ['rental_mail', 'crate_crop'], reply: 'Eski eşya. Konağın eşyası. Satıyorum, kime ne?' },
    { text: 'O gece Dilan\'la konuşmadım. Ona mesaj falan atmadım.', ok: ['deleted_terrace', 'rojhat_seen'], reply: 'Babasının hatırına konuşmak istedim. Para teklif ettim, evet. Kızın iyiliği için.' },
    { text: 'Fotoğrafları silmeye çalışan Rojhat. Onun hesabı. Ben o iPad\'den anlamam bile.', ok: ['cloud_delete', 'rojhat_story'], reply: '..."Babam bu işi namusla yaptı" dedi. Telefonunu tuttum, ceketime yapıştı. Duvar alçaktı. Ben ittim mi, o mu kaydı, bilmiyorum. Bilmiyorum.' },
  ],
};

export const ENDING = {
  title: 'Şahin Bozkurt öğlen 12:10\'da tutuklandı.',
  paras: [
    'Yeğeni Rojhat odaya girene kadar tek kelime etmedi. Rojhat, "Amca, iPad dün gece sendeydi" dedi. Şahin başını önüne eğdi.',
    'Müzeden çıkan sandıkları aylardır konağın aşağı avlusundan Zeki\'nin pikabına yüklüyordu. Düğün gecesi en iyi örtüydü: kalabalık, müzik, ışık. Bir tek flaşı hesaba katmamıştı.',
    'Dilan\'ı terasa çağırdı, para teklif etti. Dilan reddedip telefonuna uzandı. Boğuşurken alçak duvardan düştü; yeşil ceketin yünü tırnaklarında kaldı. Şahin aşağı inmedi. İçeri girip iPad\'den fotoğrafları silmeye çalıştı, sonra "iyi geceler" yazdı.',
    'Zeki Kaya iki gün sonra Nusaybin yolunda kırk üç sikkeyle yakalandı. Berfin ile Rojhat\'ın albümü bir ay sonra Zelal\'in elinden teslim edildi. Son sayfaya Dilan\'ın kendi çektiği tek bir kare kondu: babasının stüdyosunun tabelası.',
  ],
  art: 'shop|ASLAN FOTOĞRAF · 1984|dusk|#8B5E3C', credit: 'Aslan Fotoğraf · Kemal ve Dilan Aslan',
  motive: 'Şahin\'den şüphelenmekte haklıydın, ama sebebi yanlış kurdun. Avukatı "aile meselesi" diyerek davayı küçülttü; sandıklardan hiç söz edilmedi.',
  weak: 'Şahin\'in ifadesindeki yalanları çürütemedin. Mardin\'in en eski ailelerinden birinin büyüğü, akşam evine döndü.',
  wrong: {
    rojhat: 'Rojhat gözaltına alındı. Ama Midyat\'taki otelin kamerası onu gece 00:55\'ten sabaha kadar gelinle birlikte gösteriyordu. Silme denemesi kendi hesabından yapılmıştı, kendi elinden değil.',
    serhat: 'Serhat o saatte Diyarbakır\'da, Sur\'daki bir pansiyondaydı. Ertesi sabah Dilan\'ın parasıyla aldığı lensle başka bir düğün çekti; haberi orada aldı.',
    zeki: 'Zeki Kaya kaçakçılıktan yakalandı. Ama pikabı 22:30\'da avludan çıkmıştı; Nusaybin yolundaki jandarma noktasından 23:40\'ta geçti. Dilan\'ı terasa çağıran o değildi.',
    accident: 'Dosya düşme olarak kapandı. Sikkeler Mardin\'den çıkmaya devam etti.',
  },
};
