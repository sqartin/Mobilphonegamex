// "Liman": vaka verisi (Bölüm 20, İzmir, 2. sezon finali).

export const META = { title: 'Liman', place: 'Alsancak, İzmir', season: 2 };

export const CASE = {
  id: 20,
  fileNo: '2027/1022',
  owner: 'Hülya Tan',
  tagline: 'Gümrük memuru Hülya Tan limanda, denizde bulundu. Arabasında bir telefon, telefonda bir tablo, tabloda iki harf.',
  briefing: [
    'Tutanak: 22 Ekim 2027, 06:10. Alsancak Limanı, 3. rıhtım. Kılavuz botu personeli suda bir kadın cesedi bildirdi.',
    'Hülya Tan, 46, gümrük muayene memuru. Yirmi iki yıldır bu limanda. Arabası rıhtımın otoparkında, anahtarı kontakta, telefonu şarjda.',
    'Liman işletmesi "gece kontrol yaparken ayağı kaymış" diyor. Hülya üç gün önce bir konteyneri kırmızı hatta durdurmuştu.',
  ],
  radio: 'Sezonun son dosyası, ama öncekilere benzemiyor. Bu limanda herkes birine borçlu. Ne bulursan önce bana söyle. Başka kimseye değil.',
  phone: 'Arabasında, rıhtım otoparkında, şarj kablosuna takılı bulundu. Şarjı %31. Altı haneli PIN ile kilitli.',
  pinHints: ['Altı rakam. Kılıftaki not "son dosya" diyor.', 'Konteyner numarasının rakamları, tireden sonraki kontrol hanesi hariç: 774120.'],
  date: 'Cuma, 22 Ekim', dateShort: 'Cum 22 Eki', clock: '07:15', battery: 31,
  rain: false, wifi: 'Hulya_Corolla', device: 'Nova 8',
  weather: { temp: '14°', place: 'İzmir, rüzgârlı', city: 'İzmir', now: 'Parçalı bulutlu · Hissedilen 11°', desc: 'Poyraz öğlene kadar sürecek', note: 'Dün gece poyraz 45 km/sa, körfezde dalga 1,5 m. 3. rıhtımın aydınlatması 22:00\'den sonra yarı yarıya kapalı.' },
  map: { street: 'Atatürk Cd.', water: 'İzmir Körfezi' },
  lock: [
    ['Tülin (4)', 'abla ne olur', '06:45'],
    ['Ozan 💙 (2)', 'anne telefonunu aç babam bi şey diyo', '07:10'],
    ['0532 400 77 07', 'Konuşma.', '22:03', 'sms'],
    ['Av. Sedat Kaya', 'Müvekkilim Karaca Lojistik A.Ş. hk.', '16:40', 'mail'],
  ],
  question: 'Hülya Tan\'ın ölümünden kim sorumlu?',
  room: 'Sorgu odası · İzmir Emniyet Müdürlüğü · 13:00',
  victim: {
    name: 'Hülya Tan', age: 46, job: 'Gümrük muayene memuru, Alsancak',
    facts: [
      ['Görevi', 'Alsancak Gümrük Müdürlüğü, muayene memuru, 22 yıl'],
      ['Bulunduğu', '22 Ekim 06:10, Alsancak Limanı 3. rıhtım, denizde'],
      ['Son dosyası', 'Kırmızı hatta tuttuğu konteyner: MSKU 774120-3'],
      ['Kılıfın içinde', 'Katlanmış bir kâğıt, Tülin\'e yazılmış: "şifreyi değiştirdim. son dosya. kontrol hanesi yok."'],
    ],
    coroner: 'Ölüm saati 22:50 ile 23:40 arası. Boğulma. İki kolunun üst kısmında parmak şeklinde morluklar var: biri onu karşıdan, sıkıca tutmuş. Kol saati suyun içinde 23:07\'de durmuş.',
    lockType: 'pin',
    pin: '774120',
  },
  suspects: [
    { id: 'cem', name: 'Cem Tan', role: 'Eski eşi', note: 'Nafaka davası sürüyor. Dün akşam "pişman olursun" diye yazmış.', color: '#5B7CC9' },
    { id: 'tulin', name: 'Tülin Akgün', role: 'Karaca Lojistik muhasebecisi', note: 'Hülya\'ya "bu gece limana gitme" diye yazan o. Nereden bildiği belli değil.', color: '#C9961B' },
    { id: 'selim', name: 'Selim Ok', role: 'Vardiya arkadaşı, gümrük memuru', note: 'O gece limanda nöbetteydi. Hülya\'ya "bu işi büyütme, hepimiz yanarız" demiş.', color: '#6F7A66' },
    { id: 'orhan', name: 'Orhan Karaca', role: 'Karaca Lojistik\'in sahibi', note: 'Durdurulan konteyner onun şirketinin. Gece Çeşme\'deki yazlığında olduğunu söylüyor.', color: '#8A5A80' },
  ],
};

export const EVIDENCE = {
  cem_threat:     { title: 'Cem: "davayı çekmezsen pişman olursun"', time: '21 Eki 19:12', note: 'Nafaka kavgası. Kötü ama tek başına bir şey kanıtlamaz.', app: 'Sohbet' },
  cem_alibi:      { title: 'Ozan: "babam koltukta uyudu, horluyo"', time: '21 Eki 23:15', note: 'Cem o gece Bornova\'da, oğluyla maç izliyor.', app: 'Sohbet', alibi: 'cem' },
  tulin_warning:  { title: 'Tülin: "bu gece limana gitme abla"', time: '21 Eki 18:02', note: 'Tülin bir şey biliyordu. Ya Hülya\'yı korumaya çalışıyordu ya da...', app: 'Sohbet' },
  tulin_find:     { title: 'Tülin\'in konumu: Bostanlı, Karşıyaka', time: '21 Eki 22:00', note: 'Tülin konumunu Hülya\'yla paylaşıyordu. Bütün gece körfezin karşı yakasında.', app: 'Bul', alibi: 'tulin' },
  selim_plea:     { title: 'Selim: "bu işi büyütme, hepimiz yanarız"', time: '21 Eki 17:21', note: 'Selim tabloda "Vardiya A" olarak geçiyor. Hülya\'nın raporu onu da yakacaktı.', app: 'Sohbet' },
  selim_scan:     { title: 'Tarama raporu: S. Ok 22:41 – 23:22 röntgende', time: '21 Eki 23:45', note: 'Selim ölüm saatinde Kapı 1\'deki röntgen kabininde. Ve MSKU 774120-3 hiç taranmamış.', app: 'E-posta', alibi: 'selim' },
  ledger:         { title: 'Ödeme tablosu: "R.D. 250"', time: '19 Eki 23:10', note: 'Karaca Lojistik\'in ekim ödemeleri: vardiya, güvenlik, "S.K. hukuk" ve en büyük pay "R.D.".', app: 'Galeri', key: true },
  manifest_mail:  { title: 'Beyanname: "seramik karo, 18.000 kg"', time: '20 Eki 09:40', note: 'Karaca Lojistik\'in beyan ettiği yük.', app: 'E-posta' },
  kantar:         { title: 'Kantar fişi: brüt 24.620 kg', time: '20 Eki 14:12', note: 'Konteyner beyandan 6,6 ton ağır. İçinde seramikten başka bir şey var.', app: 'Galeri', key: true },
  sedat_mail:     { title: 'Av. Sedat Kaya: "bu dosyayı büyük görmeyin"', time: '20 Eki 16:40', note: 'Orhan\'ın avukatından resmî dilde bir tehdit.', app: 'E-posta', key: true },
  bribe_deleted:  { title: 'Silinen mesajlar: "200 yeter mi hülya hanım"', time: '20 Eki 21:12', note: 'Orhan Karaca rüşvet teklif etmiş, oğlunu anmış, sonra silmiş.', app: 'Ayarlar', key: true },
  gate_log:       { title: 'Kapı ekranı: 35 KRC 35 girişi 22:31', time: '21 Eki 22:35', note: 'Hülya\'nın çektiği fotoğraf. "Çeşme\'deyim" diyen Orhan\'ın arabası 22:31\'de limana giriyor.', app: 'Galeri', key: true },
  last_msg:       { title: 'Hülya: "orhan rıhtım 3\'te, konuşmaya gidiyorum"', time: '21 Eki 22:58', note: 'Hülya\'nın son mesajı. Telefonu arabada bırakmış.', app: 'Sohbet', key: true },
  report_draft:   { title: 'Not: Teftiş Kurulu\'na, pazartesi 09:00', time: '21 Eki 20:30', note: 'Hülya her şeyi pazartesi teftişe götürecekti: kantar, beyanname, tablo.', app: 'Notlar', key: true },
  dashcam:        { title: 'Araç kamerası: rıhtım 3\'te iki siluet', time: '21 Eki 23:04', note: 'Hareket algılanınca kaydedilmiş. Beyaz araç 35 KRC 35; kenarda iki kişi. Saat üç dakika sonra duracak.', app: 'Galeri', key: true },
  unknown_number: { title: '0532 400 77 07: "Konuşma."', time: '21 Eki 22:03', note: 'Kayıtlı olmayan bir numara. Önce arıyor, sonra tek kelime yazıyor.', app: 'Mesajlar' },
  cloud_leak:     { title: 'Bulut: tablo Karaca Lojistik ağından açıldı', time: '21 Eki 21:47', note: 'Paylaşım bağlantısı şirketin ağından açılmış. Orhan, Hülya\'nın elinde ne olduğunu biliyordu.', app: 'Bulut Belge' },
};

export const HINTS = [
  'Şifre altı rakam. Kılıftaki notla "son dosyası" satırını birleştir.',
  'E-postadaki beyannameyi Galeri\'deki kantar fişiyle karşılaştır.',
  'Hülya gece limanda bir ekranın fotoğrafını çekmiş. Kapı kaydına bak.',
  'Tülin\'le konuşmayı sonuna kadar oku. Son mesaj saat kaçta?',
  'Bulut Belge bir kod istiyor; SMS\'lere bak. Kaydı satır satır oku.',
  'Orhan Karaca\'yla konuşmada iki silinen mesaj var. Ayarlar > Bildirimler.',
  'Hülya\'nın arabasında araç kamerası vardı. Kareleri Galeri\'ye düşüyor; saatlerine bak.',
];

export const CHATS = [
  {
    id: 'tulin', name: 'Tülin', initials: 'T', color: '#C9961B', last: '06:45', unread: 4,
    status: 'son görülme 06:46',
    days: [
      { day: '19 Ekim', msgs: [
        ['them', 'yükledim. kimse görmesin abla', '23:11'],
        ['me', 'r.d. kim tülin', '23:15'],
        ['them', 'bilmiyorum. orhan bey hiç adını söylemiyo. o satırı hep kendi eliyle doldurur', '23:17'],
        ['them', 'en büyük zarf hep o', '23:17'],
      ]},
      { day: '21 Ekim', msgs: [
        ['them', 'bu gece limana gitme abla', '18:02', { ev: 'tulin_warning' }],
        ['them', 'orhan bey bişey sezmiş. öğlen beni odasına çağırdı, bilgisayarıma baktı', '18:03'],
        ['me', 'sen bişey söyledin mi', '18:05'],
        ['them', 'hayır yemin ederim', '18:05'],
        ['them', 'konumumu açtım sana. bi şey olursa bil', '18:10'],
        ['me', 'orhan limana girdi. "çeşmedeyim" diyordu', '22:36'],
        ['them', 'abla lütfen çık oradan', '22:37'],
        ['me', 'orhan rıhtım 3\'te. konuşmaya gidiyorum. telefon arabada şarjda kalıyo, bir saatte dönmezsem ara', '22:58', { ev: 'last_msg' }],
        ['me', 'Cevapsız sesli arama', '23:14', { sys: true }],
        ['them', 'abla??', '23:59'],
      ]},
      { day: '22 Ekim', msgs: [
        ['them', 'klasörden çıktım özür dilerim çok korkuyorum', '00:12'],
        ['me', 'Cevapsız sesli arama', '00:30', { sys: true }],
        ['them', 'abla ne olur', '06:45'],
      ]},
    ],
  },
  {
    id: 'orhan', name: 'Orhan Karaca', initials: 'OK', color: '#8A5A80', last: '23:34', unread: 1,
    status: 'son görülme 23:35',
    days: [
      { day: '20 Ekim', msgs: [
        ['them', 'Hülya Hanım iyi akşamlar. Orhan Karaca. Numaranızı bir dosttan aldım.', '21:10'],
        ['them', 'Bu mesaj silindi', '21:12', { deleted: true }],
        ['them', 'Bu mesaj silindi', '21:13', { deleted: true }],
        ['me', 'Bana bu numaradan bir daha yazmayın. Tutanak tutanaktır.', '21:30'],
      ]},
      { day: '21 Ekim', msgs: [
        ['me', 'Konteyneriniz bu gece gemiye yükleniyormuş. Kırmızı hattaki bir konteyner. Haberiniz var mı?', '22:12'],
        ['them', 'Çeşme\'deyim Hülya Hanım. Liman işlerini pazartesi konuşalım.', '22:20'],
        ['them', 'Pazartesi ofiste görüşelim. İyi geceler.', '23:34'],
      ]},
    ],
  },
  {
    id: 'ozan', name: 'Ozan 💙', initials: 'O', color: '#3F7FBF', last: '07:10', unread: 2,
    status: 'son görülme 07:11',
    days: [
      { day: '21 Ekim', msgs: [
        ['me', 'babana git bu akşam, ben geç kalırım. yemeğini ye', '18:20'],
        ['them', 'tmm', '18:41'],
        ['them', 'anne babamlayım maç izliyoz', '22:40'],
        ['them', 'babam koltukta uyudu yine 😂 horluyo', '23:15', { ev: 'cem_alibi' }],
        ['them', 'yarın ne zaman geliyosun', '23:16'],
      ]},
      { day: '22 Ekim', msgs: [
        ['them', 'anne?', '07:02'],
        ['them', 'anne telefonunu aç babam bi şey diyo polis aramış', '07:10'],
      ]},
    ],
  },
  {
    id: 'cem', name: 'Cem', initials: 'C', color: '#5B7CC9', last: '19:20', unread: 0,
    status: 'son görülme 07:05',
    days: [
      { day: '21 Ekim', msgs: [
        ['them', 'avukatının mektubu geldi. nafakayı mı artırıyosun', '19:05'],
        ['me', 'ozan\'ın dershanesi var cem. üniversite senesi', '19:08'],
        ['them', 'davayı çekmezsen bu iş böyle gitmez hülya. pişman olursun', '19:12', { ev: 'cem_threat' }],
        ['me', 'ozan bu gece sende, unutma', '19:15'],
        ['them', 'biliyorum. maç var zaten', '19:20'],
      ]},
    ],
  },
  {
    id: 'selim', name: 'Selim Ok', initials: 'SO', color: '#6F7A66', last: '06:50', unread: 2,
    status: 'son görülme 06:51',
    days: [
      { day: '21 Ekim', msgs: [
        ['them', 'abla sen bu işi büyütme', '17:20'],
        ['them', 'hepimiz yanarız. benim de iki çocuğum var', '17:21', { ev: 'selim_plea' }],
        ['me', 'selim sen o tabloda varsın biliyosun di mi', '17:30'],
        ['them', 'biliyorum. o yüzden diyorum', '17:31'],
        ['them', 'abla tarama bitti. senin konteyner sıraya hiç gelmedi. rıhtımdan çekmişler', '23:52'],
      ]},
      { day: '22 Ekim', msgs: [
        ['them', 'abla 3. rıhtımda polis var. sen nerdesin', '06:50'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Ozan 💙', type: 'missed', time: '07:03', day: 'Bugün' },
  { name: 'Tülin', type: 'missed', time: '00:30', day: 'Bugün' },
  { name: 'Tülin', type: 'missed', time: '23:14', day: 'Dün' },
  { name: '0532 400 77 07', type: 'missed', time: '21:58', day: 'Dün' },
  { name: 'Cem', type: 'in', time: '19:22', day: 'Dün', dur: 'reddedildi' },
  { name: 'Ozan 💙', type: 'out', time: '18:18', day: 'Dün', dur: '2 dk' },
  { name: 'Orhan Karaca', type: 'missed', time: '21:05', day: '20 Eki' },
];

export const MAILS = [
  {
    id: 'm1', from: 'Liman Tarama Sistemi', addr: 'tarama@alsancak-gumruk.gov.tr', subject: 'Tarama raporu · vardiya özeti 21.10', time: '23:45', date: '21 Eki', unread: true, ev: 'selim_scan',
    body: [
      'Kapı 1 röntgen · operatör S. OK',
      '22:41 TGHU 551209-8 · 22:55 CMAU 310476-1 · 23:09 MSCU 882305-0 · 23:22 TCKU 190554-2',
      'MSKU 774120-3 · durum: KIRMIZI HAT · TARANMADI. Konum: 3. rıhtım. 22:05\'te girilen yükleme talimatı 23:30\'da sistemden geri çekildi.',
    ],
  },
  {
    id: 'm2', from: 'Av. Sedat Kaya', addr: 'sedat.kaya@kayahukuk.av.tr', subject: 'Müvekkilim Karaca Lojistik A.Ş. hk.', time: '16:40', date: '20 Eki', unread: false, ev: 'sedat_mail',
    body: [
      'Sayın Hülya Tan,',
      'MSKU 774120-3 numaralı konteyner hakkında tuttuğunuz tutanağın usulsüz olduğunu, müvekkilimin ticari itibarını zedelediğini bildiririm.',
      'Tutanağı geri çekmemeniz hâlinde hakkınızda görevi kötüye kullanmaktan suç duyurusunda bulunacağız.',
      'Kişisel bir tavsiye de ekleyeyim: bu dosyayı bir memurun taşıyabileceğinden büyük görmeyin.',
      'Av. Sedat Kaya\nKaya Hukuk · İstanbul',
    ],
  },
  {
    id: 'm3', from: 'Gümrük Sistemi', addr: 'bildirim@alsancak-gumruk.gov.tr', subject: 'Beyanname özeti · MSKU 774120-3', time: '09:40', date: '20 Eki', unread: false, ev: 'manifest_mail',
    body: [
      'Beyan sahibi: Karaca Lojistik A.Ş.',
      'Eşya: seramik karo (yer), 22 palet',
      'Beyan edilen brüt ağırlık: 18.000 kg',
      'Varış: MV Ayla Star · Muayene: KIRMIZI HAT (memur H. Tan)',
    ],
  },
  {
    id: 'm4', from: 'Liman İşletmesi', addr: 'operasyon@alsancakliman.com.tr', subject: 'Yükleme talimatı · MSKU 774120-3', time: '22:05', date: '21 Eki', unread: false,
    body: [
      'MSKU 774120-3 için yükleme talimatı girilmiştir. Gemi: MV Ayla Star, kalkış 22.10.2027 05:00.',
      'Uyarı: konteyner muayene onayı almamıştır.',
    ],
  },
  {
    id: 'm5', from: 'Ticaret Bakanlığı Teftiş Kurulu', addr: 'randevu@ticaret.gov.tr', subject: 'Görüşme talebiniz', time: '11:20', date: '21 Eki', unread: false,
    body: ['Sayın Hülya Tan, görüşme talebiniz 25.10.2027 Pazartesi 09:00 için onaylanmıştır. Belgelerinizin asıllarını getirmeniz rica olunur.'],
  },
];

export const SMS = [
  { from: '0532 400 77 07', text: 'Konuşma.', time: '21 Eki 22:03' },
  { from: 'BulutBelge', text: 'Doğrulama kodunuz: 519026', time: '21 Eki 20:28' },
  { from: 'Banka', text: 'Kartınızdan 1.850,00 TL harcama: KÜLTÜR DERSHANESİ BORNOVA', time: '18 Eki' },
];

export const NOTES = [
  { id: 'n1', title: 'teftişe', date: '21 Eki 20:30', ev: 'report_draft', body: 'pazartesi 09:00 teftiş kurulu\n- MSKU 774120-3: beyan 18.000, kantar 24.620. 6,6 ton nereden?\n- sedat kaya\'nın maili (çıktısını al)\n- ekim tablosu: vardiya A, güvenlik, S.K., R.D.\n- selim\'in adını ben vermeyeceğim. kendisi gelsin\n- ozan\'a söyleme. şimdilik' },
  { id: 'n2', title: 'tablo', date: '19 Eki 23:20', ev: 'ledger', body: 'ekim (tülin\'in fotoğrafından)\nvardiya A ...... 40\nliman güvenlik .. 25\nS.K. hukuk ..... 120\nR.D. ........... 250 ✓\n\nR.D. kim? orhan\'dan bile büyük para alan kim?' },
  { id: 'n3', title: 'ozan', date: '2 Eki', body: 'dershane taksidi 18\'inde\nveli toplantısı 7 kasım\nmatematik iyi, edebiyat felaket 😅' },
];

export const PHOTOS = [
  { id: 'p_dash2', art: 'blur|rıhtım 3 · kenarda iki siluet · beyaz araç|night|#E8E8E8', date: '21 Eki 2027', time: '23:04', file: 'DASH_20271021_230412.jpg', cam: 'Araç kamerası (Wi-Fi) · ön · hareket algılandı', size: '0,8 MB', loc: 'Alsancak Limanı, 3. rıhtım otoparkı', ev: 'dashcam' },
  { id: 'p_dash1', art: 'car|35 KRC 35|night|#F2F2F2', date: '21 Eki 2027', time: '22:59', file: 'DASH_20271021_225931.jpg', cam: 'Araç kamerası (Wi-Fi) · ön · hareket algılandı', size: '0,8 MB', loc: 'Alsancak Limanı, 3. rıhtım otoparkı', ev: 'dashcam' },
  { id: 'p_gate', art: 'screenshot|KAPI 2 · GİRİŞ · 35 KRC 35 · KARACA LOJ. · 22:31', date: '21 Eki 2027', time: '22:35', file: 'IMG_20271021_223502.jpg', cam: 'Arka kamera', size: '2,4 MB', loc: 'Alsancak Limanı, Kapı 2 güvenlik kulübesi', ev: 'gate_log' },
  { id: 'p_ledger', art: 'doc|EKİM ÖDEMELERİ · Vardiya A 40 · Güvenlik 25 · S.K. 120 · R.D. 250', date: '19 Eki 2027', time: '23:10', file: 'ekim_odemeler.jpg', cam: 'Bulut Belge\'den kaydedildi · gönderen Tülin Akgün', size: '1,1 MB', loc: '—', ev: 'ledger' },
  { id: 'p_kantar', art: 'receipt|ALSANCAK LİMANI KANTAR · MSKU 774120-3 · BRÜT 24.620 KG · 20.10.2027 14:12', date: '20 Eki 2027', time: '14:14', file: 'IMG_20271020_141402.jpg', cam: 'Arka kamera', size: '1,9 MB', loc: 'Alsancak Limanı, kantar', ev: 'kantar' },
  { id: 'p_ship', art: 'boat|MV AYLA STAR|dusk', date: '20 Eki 2027', time: '18:02', file: 'IMG_20271020_180244.jpg', cam: 'Arka kamera', size: '3,0 MB', loc: 'Alsancak Limanı' },
  { id: 'p_port', art: 'sea|Alsancak · 3. rıhtım|dusk', date: '14 Eki 2027', time: '18:31', file: 'IMG_20271014_183100.jpg', cam: 'Arka kamera', size: '3,2 MB', loc: 'Alsancak Limanı' },
  { id: 'p_ozan', art: 'portrait|ozan · 17. yaş|day|#3F7FBF', date: '6 May 2027', time: '19:40', file: 'IMG_20270506_194012.jpg', cam: 'Arka kamera · Portre', size: '2,7 MB', loc: 'Bornova' },
];

export const CONTACTS = [['Ozan 💙', '#3F7FBF'], ['Tülin', '#C9961B'], ['Selim Ok', '#6F7A66'], ['Cem', '#5B7CC9'], ['Orhan Karaca', '#8A5A80'], ['Müdür Bey', '#7E6B4F']];

export const FIND = [
  { name: 'Tülin Akgün', color: '#C9961B', place: 'Bostanlı, Karşıyaka', time: 'Şimdi · dün 22:00\'den beri burada', status: 'Paylaşıyor', x: 0.3, y: 0.22, ev: 'tulin_find' },
  { name: 'Ozan', color: '#3F7FBF', place: 'Bornova', time: 'Şimdi', status: 'Paylaşıyor', x: 0.86, y: 0.7 },
];

export const CLOUD = {
  name: 'Bulut Belge',
  code: '519026',
  album: 'Dosya K',
  members: 'Sen, Tülin Akgün',
  files: ['ekim_odemeler.jpg', 'kantar_MSKU774120.pdf', 'beyanname_MSKU774120.pdf', 'teftis_taslak.docx'],
  log: [
    { who: 'Tülin Akgün', text: 'Klasörden ayrıldı.', time: '22 Eki 00:12', dev: 'iPhone · Karşıyaka' },
    { who: 'Bilinmeyen cihaz', text: 'Paylaşım bağlantısıyla ekim_odemeler.jpg dosyasını açtı ve indirdi.', time: '21 Eki 21:47', dev: 'Windows · Karaca Lojistik A.Ş. ağı', ev: 'cloud_leak', alert: true },
    { who: 'Sen', text: 'teftis_taslak.docx yükledin.', time: '21 Eki 20:31', dev: 'Nova 8' },
    { who: 'Sen', text: 'Yeni cihazdan giriş yapıldı (doğrulama kodu ile).', time: '21 Eki 20:28', dev: 'Nova 8' },
    { who: 'Tülin Akgün', text: 'ekim_odemeler.jpg için herkese açık paylaşım bağlantısı oluşturdu.', time: '21 Eki 12:40', dev: 'Windows · Karaca Lojistik A.Ş. ağı' },
    { who: 'Sen', text: 'kantar_MSKU774120.pdf ve beyanname_MSKU774120.pdf yükledin.', time: '20 Eki 15:02', dev: 'Nova 8' },
    { who: 'Tülin Akgün', text: 'ekim_odemeler.jpg yükledi.', time: '19 Eki 23:10', dev: 'iPhone · Karşıyaka' },
  ],
};

export const NOTIF_HISTORY = [
  { app: 'Sohbet', who: 'Ozan 💙', text: 'anne telefonunu aç babam bi şey diyo polis aramış', time: '07:10' },
  { app: 'Sohbet', who: 'Selim Ok', text: 'abla 3. rıhtımda polis var…', time: '06:50' },
  { app: 'Bulut Belge', who: 'Dosya K', text: 'Tülin Akgün klasörden ayrıldı', time: '00:12' },
  { app: 'Sohbet', who: 'Selim Ok', text: 'abla tarama bitti…', time: '23:52' },
  { app: 'Sohbet', who: 'Orhan Karaca', text: 'Pazartesi ofiste görüşelim. İyi geceler.', time: '23:34' },
  { app: 'Sohbet', who: 'Ozan 💙', text: 'babam koltukta uyudu yine 😂', time: '23:15' },
  { app: 'Sohbet', who: 'Tülin', text: 'abla lütfen çık oradan', time: '22:37' },
  { app: 'Sohbet', who: 'Orhan Karaca', text: 'Çeşme\'deyim Hülya Hanım…', time: '22:20' },
  { app: 'Mesajlar', who: '0532 400 77 07', text: 'Konuşma.', time: '22:03', key: true, ev: 'unknown_number' },
  { app: 'Telefon', who: '0532 400 77 07', text: 'Cevapsız arama', time: '21:58' },
  { app: 'Bulut Belge', who: 'Dosya K', text: 'Bağlantınız bilinmeyen bir cihazdan açıldı', time: '21:47' },
  { app: 'Sohbet', who: 'Orhan Karaca', text: 'yarın akşama kadar düşünün. oğlunuz üniversiteye hazırlanıyormuş, kolay gelsin', time: 'Çar 21:13', key: true, ev: 'bribe_deleted' },
  { app: 'Sohbet', who: 'Orhan Karaca', text: '200 yeter mi hülya hanım. nakit. kimse bilmez', time: 'Çar 21:12', key: true, ev: 'bribe_deleted' },
];

export const PAIRS = [
  [['gate_log', 'last_msg'], '"Çeşme\'deyim" diyen Orhan 22:31\'de limanda. 22:58\'de Hülya onu 3. rıhtımda görüyor.'],
  [['kantar', 'manifest_mail'], 'Beyan 18.000 kg, kantar 24.620 kg. 6,6 tonluk bir fark.'],
  [['ledger', 'cloud_leak'], 'Tablo 21:47\'de Karaca Lojistik\'in ağından açılmış. Orhan, Hülya\'nın elinde ne olduğunu biliyordu.'],
  [['dashcam', 'gate_log'], 'Rıhtımdaki beyaz araç, Kapı 2\'den 22:31\'de giren araç: 35 KRC 35.'],
  [['selim_scan', 'selim_plea'], 'Selim tabloda var, ama 22:41 – 23:22 arası röntgen kabininde.'],
];

export const TIMELINE = [
  ['21 Eki 22:50', 'Adli tıp: ölüm saati 22:50 – 23:40', true],
  ['21 Eki 23:07', 'Hülya\'nın kol saati suda duruyor', true],
  ['22 Eki 06:10', 'Kılavuz botu personeli cesedi buluyor', false],
];

export const TIPS = {
  p_dash2: 'Araç kamerası hareket algılayınca kare kaydeder. Saatine bak, sonra adli tıp raporundaki kol saatini hatırla.',
  p_ledger: 'Baş harflere dikkat. Birini tanıyor olabilirsin.',
  p_gate: 'Hülya bir güvenlik ekranını çekmiş. Plaka ve saat.',
  cloud: '21:47: bilinmeyen bir cihaz. Hangi ağdan?',
  notif: 'Orhan Karaca\'nın iki gün önce silinen mesajları. Ve tek kelimelik bir SMS.',
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 40, title: 'Haberler', text: 'Alsancak Limanı\'nda bir gümrük memuru denizde ölü bulundu. Liman işletmesi: "Talihsiz bir kaza."' },
  { id: 'tulin1', kind: 'msg', chat: 'tulin', after: 100, texts: ['telefonunu kim açtı', 'ben tülin. abla bana bişey olursa diye kâğıda yazmıştı şifreyi', 'klasörü silmeyin ne olur. o tablonun başka kopyası yok'] },
  { id: 'r_unknown', kind: 'radio', ev: 'unknown_number', text: '0532 400 77 07. Bu numarayı daha önce gördüm: Selda Yurt dosyasında. Kayıtlı değil, sahibi yok. Bir kenara yaz. Kimseye söyleme.' },
  { id: 'r_sedat', kind: 'radio', ev: 'sedat_mail', text: 'Sedat Kaya. Yine o. İstanbul\'un en pahalı ceza avukatı, İzmir\'de bir gümrük memuruna mektup yazıyor. Kimin parasıyla?' },
  { id: 'orhan1', kind: 'msg', chat: 'orhan', ev: 'gate_log', texts: ['Bu telefonu kimin kullandığını bilmiyorum.', 'Buradaki yazışmalar özel ticari yazışmadır. Avukatım Sedat Kaya sizinle iletişime geçecek.'] },
  { id: 'r_alibi', kind: 'radio', ev: 'selim_scan', text: 'Selim Ok\'un tarama kayıtları tutuyor: 22:41\'den 23:22\'ye kadar röntgen kabininde. Zarf almış olabilir ama o gece rıhtımda değildi.' },
];

export const ACCUSE = {
  who: [
    { id: 'cem', label: 'Cem Tan' },
    { id: 'tulin', label: 'Tülin Akgün' },
    { id: 'selim', label: 'Selim Ok' },
    { id: 'orhan', label: 'Orhan Karaca' },
    { id: 'accident', label: 'Kimse, rıhtımda kaza' },
  ],
  why: [
    { id: 'alimony', label: 'Nafaka ve velayet kavgası' },
    { id: 'exposure', label: 'Tablodaki kendi adının ortaya çıkması' },
    { id: 'smuggling', label: 'Kaçakçılığın ve rüşvet ağının ortaya çıkması' },
  ],
  answer: { who: 'orhan', why: 'smuggling' },
  claims: [
    { text: 'O gece Çeşme\'deydim, yazlıkta. Limana gelmedim.', ok: ['gate_log', 'last_msg'], reply: 'Şirketin limanda işi var, gece de olur. Kapıdan girmiş olabilirim. Hülya Hanım\'ı görmedim.' },
    { text: 'Hülya Hanım\'la kişisel bir meselem yoktu. Avukatımın yazısı prosedürdür, o kadar.', ok: ['bribe_deleted'], reply: 'Bir teklifti. Ticarette buna teşvik derler. Sildim, çünkü yanlış anlaşılır.' },
    { text: 'O konteynerde seramik var. Beyanname ortada: on sekiz ton.', ok: ['kantar', 'selim_scan'], reply: 'Kantarlar şaşar. Konteyner taranmadıysa bu benim suçum mu?' },
    { text: 'Ödeme tablosu dediğiniz şey uydurma. Benim şirketimde öyle bir defter yok.', ok: ['ledger', 'cloud_leak'], reply: 'Bu tablo hakkında avukatım Sedat Bey gelmeden tek kelime etmem. Baş harflerin kime ait olduğunu da bana sormayın. Bilseniz siz de sormazdınız.' },
    { text: 'Rıhtıma indiyse kendi indi. Karanlıkta ayağı kaymış. Ben yanında değildim.', ok: ['dashcam'], reply: '...Çantasını istedim, kâğıtları. Vermedi. Kollarından tuttum, sarstım. Arkasında beton bitiyordu. Düştü. Çığlık bile atmadı. Arabaya bindim, gittim.' },
  ],
};

export const ENDING = {
  title: 'Orhan Karaca öğleden sonra 16:30\'da tutuklandı.',
  paras: [
    'Avukatı Sedat Kaya İstanbul\'dan ilk uçakla geldi, sorgu odasının kapısında bekledi. Son sorudan sonra Orhan avukatına bakmadı bile.',
    'Konteynerde seramik karoların altında altı ton beyan dışı yük vardı. Hülya rıhtımda Orhan\'a pazartesi teftişe gideceğini söyledi. Orhan çantadaki kâğıtları istedi; Hülya vermedi. Saat 23:07\'de durdu.',
    'Orhan\'ın telefonunda o geceden tek bir kayıt vardı: 23:24\'te 0532 400 77 07\'ye giden bir mesaj. Tek kelime: "Halledildi."',
    'Pazartesi sabahı 09:00\'da Tülin, Hülya\'nın dosyasıyla Teftiş Kurulu\'nun kapısındaydı. Akşam Komiser Aylin, dosyayı kapatmadan önce tablonun fotoğrafına uzun uzun baktı. "S.K.\'yı tanıyoruz," dedi. "Bu R.D. kim?"',
  ],
  art: 'sea|ALSANCAK · 3. RIHTIM|dusk', credit: 'Hülya Tan · 1981 – 2027',
  motive: 'Orhan\'dan şüphelenmekte haklıydın, ama sebebi yanlış kurdun. Sedat Kaya bunu bir saatte paramparça etti.',
  weak: 'Orhan\'ın ifadesindeki yalanları çürütemedin. Sedat Kaya onu akşam yemeğinden önce çıkardı. Tablo, dosyadan "delil niteliği taşımıyor" notuyla çıkarıldı.',
  wrong: {
    cem: 'Cem gözaltına alındı. Ama Bornova\'daki evinde oğluyla maç izliyordu; Ozan babasının koltukta uyuyakaldığını yazmıştı. Ozan o gece hem annesini kaybetti hem de babasının nezarethanede olduğunu öğrendi.',
    tulin: 'Tülin gözaltına alındı. Ama bütün gece Karşıyaka\'daydı ve konumunu Hülya\'yla paylaşıyordu. Bağlantıyı iş bilgisayarından açması bir hataydı; o hata Orhan\'ı uyardı. Tülin bunu hiç affetmeyecek.',
    selim: 'Selim\'in adı tablodaydı ve bunun için ayrıca yargılanacak. Ama ölüm saatinde Kapı 1\'deki röntgen kabinindeydi; kayıtlar dakika dakika tutuyordu.',
    accident: 'Dosya iş kazası olarak kapandı. MV Ayla Star bir hafta sonra aynı konteynerle denize açıldı.',
  },
};
