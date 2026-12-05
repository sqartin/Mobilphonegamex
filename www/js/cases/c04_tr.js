// "Gece Nöbeti": vaka verisi. Oyundaki bütün metinler burada.

export const META = { title: 'Gece Nöbeti', place: 'Şişli, İstanbul', season: 1 };

export const CASE = {
  id: 4,
  fileNo: '2026/1201',
  owner: 'Elif Duran',
  tagline: 'Gece nöbetindeki hemşire ilaç deposunda, kolunda boş bir şırıngayla bulundu. Hastane bir an önce unutmak istiyor.',
  briefing: [
    '1 Aralık, 04:40. Şişli Kent Hastanesi, dahiliye katı, ilaç deposu. Nöbetteki hemşire yerde, kolunda boş bir şırınga.',
    'Elif Duran, 31, sorumlu hemşire. Altı yaşında bir oğlu var. Eski eşiyle velayet davası sürüyor.',
    'Yönetim "aşırı doz, maalesef bağımlılık" diyor ve dosyanın bugün kapanmasını istiyor. Ama Elif\'in kimseye anlatmadığı bir şey vardı.',
  ],
  radio: 'Başhekim "skandal istemiyoruz" diye üç kere aradı. Bu, bana inat etmek için yeterli sebep. Telefonda ne varsa bul.',
  phone: 'Deponun zemininde, rafın altına kaymış halde bulundu. Ekranı sağlam, şarjı %41. Altı haneli PIN ile kilitli.',
  pinHints: ['Arkadaşları, Elif\'in şifresinin hep sicil numarasının son altı hanesi olduğunu söylüyor. Kartta bir hane eksik; kilit ekranındaki bildirime bak.', 'Kart: 34-11820… Bildirim: ••••207. Son altı hane: 118207.'],
  date: 'Salı, 1 Aralık', dateShort: 'Sal 1 Aralık', clock: '06:20', battery: 41,
  rain: true, wifi: 'SKH_Personel', device: 'Nova 8',
  weather: { temp: '7°', place: 'Şişli, çiseliyor', city: 'Şişli', now: 'Hafif yağmur · Hissedilen 4°', desc: 'Sabaha kadar çiseleme', note: 'Gece 01:00\'den beri çiseleyen yağmur.' },
  lock: [
    ['Personel Sistemi', 'Sicil ••••207 · Aralık nöbet çizelgeniz yayınlandı', '05:30', 'mail'],
    ['Okul Servisi', 'Kuzey\'in servisi 07:15\'te kapınızda 🚌', '06:00', 'sms'],
    ['Serdar', 'kuzey seni sordu', '06:02'],
    ['Hande (3)', 'elif neredesin', '04:24'],
  ],
  question: 'Elif\'in ölümünden kim sorumlu?',
  room: 'Sorgu odası · Şişli Emniyet · 13:00',
  victim: {
    name: 'Elif Duran',
    age: 31,
    job: 'Sorumlu hemşire, dahiliye servisi',
    facts: [
      ['Adres', 'Kuştepe Mah., Şişli'],
      ['Bulunduğu', '1 Aralık 04:40, 4. kat ilaç deposu'],
      ['Oğlu', 'Kuzey, 6 yaşında. Velayet davası 14 Aralık\'ta.'],
      ['Yaka kartı', 'Köşesi kırık: "Hmş. Elif DURAN · Sicil 34-11820…" Son hane kopmuş. İş arkadaşlarına göre telefon şifresi hep sicilinin son altı hanesi.'],
    ],
    coroner: 'Ölüm saati 03:15 ile 04:00 arası. Kanda yüksek doz morfin. Enjeksiyon izi sol ön kolun iç yüzünde; iğnenin giriş açısı sağ elle yapılmış bir enjeksiyonla uyumlu. Kollarında başka iğne izi yok. Sağ elinin parmak eklemlerinde taze sıyrık.',
    lockType: 'pin',
    pin: '118207',
  },
  suspects: [
    { id: 'cenk', name: 'Dr. Cenk Aydemir', role: 'Dahiliye uzmanı', note: 'Servisteki narkotik order\'ları imzalayan hekimlerden. O gece nöbetçi olmadığını, evde uyuduğunu söylüyor.', color: '#3E7C8C' },
    { id: 'serdar', name: 'Serdar Polat', role: 'Eski eşi', note: 'Velayet için Elif\'in gece nöbetlerini mahkemeye taşıyordu. Mesajları öfkeli.', color: '#9A5B3C' },
    { id: 'hande', name: 'Hande Yücel', role: 'Aynı servisteki hemşire', note: 'O gece Elif\'le aynı nöbetteydi, cesedi o buldu. Bir hafta önce koridorda bağırıştıkları görülmüş.', color: '#B04F7A' },
  ],
};

// Delil kataloğu
export const EVIDENCE = {
  elif_saw:       { title: 'Elif: "aydemir burda. nöbetçi değil"', time: '1 Ara 02:44', note: 'Elif, Aydemir\'i gece yarısı sivil kıyafetle koridorda görmüş, kabine gittiğini yazmış.', app: 'Sohbet', key: true },
  cabinet_log:    { title: 'NarkoKabin: Aydemir\'in kartıyla 3 ampul morfin', time: '1 Ara 02:51', note: 'Kabin 4B, kart C. AYDEMİR. Elif sorumlu hemşire olduğu için bildirim ona da düşmüş.', app: 'Ayarlar', key: true },
  register_photo: { title: 'Narkotik defteri: son kayıt 22:15', time: '1 Ara 03:02', note: 'Elif defteri fotoğraflamış. 02:51\'de alınan morfin deftere yazılmamış.', app: 'Galeri', key: true },
  depot_door:     { title: 'Depo kapısı: 03:14 Elif, 03:16 Aydemir', time: '1 Ara 03:16', note: 'Elif\'ten iki dakika sonra depoya Aydemir\'in kartıyla girilmiş.', app: 'Ayarlar', key: true },
  voice:          { title: 'Elif\'in sesli notu, 03:04', time: '1 Ara 03:04', note: 'Taburcu hastalar, eksik ampuller, sabah başhemşireye gidecek. Sonunda bir erkek sesi onu depoya çağırıyor.', app: 'Ses Kaydedici', key: true },
  lefty:          { title: 'Elif solak: "sağ elimle kan bile alamam"', time: '29 Eki 08:12', note: 'Adli tıp, iğnenin sağ elle yapıldığını söylüyor. Elif kendine sağ eliyle iğne yapamazdı.', app: 'Sohbet', key: true },
  elif_note:      { title: 'Elif\'in notu: dokuz eksik ampul', time: '28 Kas 07:50', note: 'Tarih tarih sayım farkı. Taburcu sonrası order\'ların hepsinde "dr. c.a." imzası. Hande izinliyken de eksik var.', app: 'Notlar', key: true },
  cenk_warn:      { title: 'Aydemir: "telefonda konuşmayalım. kimseye söylemeden"', time: '30 Kas 22:20', note: 'Elif ona sayım farkını yazmış, Aydemir konuyu kapatmaya çalışmış.', app: 'Sohbet' },
  shift_chart:    { title: 'Kasım nöbet çizelgesi', time: '2 Kas 08:15', note: '30 Kasım gecesi dahiliye nöbetçisi Dr. Pınar Kalkan. Aydemir nöbetçi değil.', app: 'Galeri' },
  serdar_threat:  { title: 'Serdar: "mahkemede seni bitiririm"', time: '29 Kas 21:10', note: 'Velayet kavgası çirkinleşmiş.', app: 'Sohbet' },
  serdar_photo:   { title: 'Serdar, 03:03: Kuzey\'in ateşi, Esenyurt', time: '1 Ara 03:03', note: 'Serdar o saatte Esenyurt\'ta, oğlunun başında. Hastaneye otuz beş kilometre.', app: 'Galeri', alibi: 'serdar' },
  hande_fight:    { title: 'Hande: "bunu ödeyeceksin elif"', time: '23 Kas 09:40', note: 'Sayım eksikleri Hande\'nin nöbetlerine yazılmış. Elif\'in onu şikâyet ettiğini sanıyor.', app: 'Sohbet' },
  code_blue:      { title: 'Mavi kod: Hande 03:08\'de acile iniyor', time: '1 Ara 03:08', note: 'Hastane çağrı sistemi. Hande 03:08\'den 04:15\'e kadar acilde, ekipte.', app: 'Ayarlar', alibi: 'hande' },
};

export const HINTS = [
  'Şifre altı haneli: sicil numarasının son altı hanesi. Kartta bir hane eksik; kilit ekranındaki bildirime bak.',
  'Hande\'yle son mesajlarını oku. Elif gece kimi gördü?',
  'Elif sorumlu hemşireydi; ilaç kabini her açıldığında telefonuna bildirim düşüyordu. Ayarlar > Bildirimler.',
  'Galeride 03:02\'de çekilen fotoğrafa bak. Defterdeki son kayıt kaçta?',
  'Ses Kaydedici\'de Elif\'in kendine bıraktığı bir not var. Sonuna kadar dinle.',
  'Hande ve Serdar 03:00 ile 04:00 arasında neredeydi? Bildirimlere ve galeriye bak.',
  'Adli tıp raporu iğnenin hangi elle yapıldığını söylüyor. Elif hangi elini kullanırdı? Hande\'yle eski mesajlarına bak.',
];

export const CHATS = [
  {
    id: 'hande', name: 'Hande', initials: 'H', color: '#B04F7A', last: '04:24', unread: 3,
    status: 'son görülme 05:10',
    days: [
      { day: '29 Ekim', msgs: [
        ['them', 'solak hanım yine benim makası almış 😂', '08:10'],
        ['me', 'sağ elimle kan bile alamam biliyosun 😩 makas da öyle', '08:12', { ev: 'lefty' }],
        ['them', 'sana solak makas alıcam doğum gününde', '08:13'],
      ]},
      { day: '23 Kasım', msgs: [
        ['them', 'beni nuran hanıma sen şikayet ettin değil mi', '09:38'],
        ['them', 'sayım eksikleri benim nöbetlerime yazılıyo! bunu ödeyeceksin elif', '09:40', { ev: 'hande_fight' }],
        ['me', 'ben değilim hande. yemin ederim', '10:02'],
        ['me', 'kim olduğunu bulacağım. sana da söz', '10:03'],
      ]},
      { day: '30 Kasım', msgs: [
        ['them', 'özür dilerim o gün için. kafam gitmişti', '20:15'],
        ['me', 'biliyorum 🤍 bu gece kahve benden', '20:17'],
        ['me', 'aydemir burda', '02:44', { ev: 'elif_saw' }],
        ['me', 'nöbetçi değil. sivil kıyafetle. kabine gitti', '02:44', { ev: 'elif_saw' }],
        ['them', 'gece 3te ne işi var', '02:45'],
        ['me', 'bilmiyorum. sayıma bakıcam', '02:46'],
        ['them', 'dikkat et', '02:46'],
        ['them', 'acile mavi kod, ben iniyorum. kat sende', '03:09'],
        ['them', 'döndüm. kaybettik hastayı', '04:22'],
        ['them', 'elif neredesin', '04:24'],
      ]},
    ],
  },
  {
    id: 'cenk', name: 'Dr. Cenk Aydemir', initials: 'CA', color: '#3E7C8C', last: '22:24', unread: 0,
    status: 'son görülme 03:41',
    days: [
      { day: '12 Kasım', msgs: [
        ['them', 'Elif Hanım, 407\'nin ağrı kesici order\'ını ben yazdım, sorun yok.', '18:05'],
        ['me', 'tamam hocam', '18:06'],
      ]},
      { day: '30 Kasım', msgs: [
        ['me', 'Hocam iyi akşamlar. 412\'deki hastanın taburcu sonrası morfin order\'ı hâlâ açık, sizin imzanız var.', '21:30'],
        ['them', 'Sistem hatasıdır. Sabah düzeltirim.', '21:48'],
        ['me', 'Hocam bu ay üçüncü. Sayımda dokuz ampul eksik. Yarın sabah Nuran Hanım\'a bildirmem gerekiyor.', '21:49'],
        ['them', 'Elif Hanım bunu telefonda konuşmayalım. Sabah 8\'de odama gelin. Kimseye bir şey söylemeden.', '22:20', { ev: 'cenk_warn' }],
        ['me', 'Görüşürüz hocam.', '22:24'],
      ]},
    ],
  },
  {
    id: 'serdar', name: 'Serdar', initials: 'S', color: '#9A5B3C', last: '06:02', unread: 1,
    status: 'son görülme 06:02',
    days: [
      { day: '29 Kasım', msgs: [
        ['them', 'kuzey\'i bana vermezsen mahkemede seni bitiririm', '21:09'],
        ['them', 'gece nöbeti tutan anne olur mu. hakime tek tek anlatacağım', '21:10', { ev: 'serdar_threat' }],
        ['me', 'serdar çocuğun yanında bunları konuşma lütfen', '21:30'],
      ]},
      { day: '30 Kasım', msgs: [
        ['me', 'kuzey\'in şurubu çantada. ateşi çıkarsa 5 ml', '19:40'],
        ['them', 'biliyorum ben de babasıyım', '19:52'],
        ['them', 'yine nöbettesin, çocuk yine bende. bunu da yazacağım', '23:50'],
        ['them', 'kuzey uyandı seni sordu. ateşi 38,4. şurubu verdim', '03:03'],
        ['them', '📷 Fotoğraf', '03:03', { ev: 'serdar_photo' }],
        ['me', 'Cevapsız görüntülü arama', '03:06', { sys: true }],
        ['them', 'uyudu şimdi. kızgınım sana ama merak etme', '03:20'],
      ]},
      { day: '1 Aralık', msgs: [
        ['them', 'kuzey seni sordu', '06:02'],
      ]},
    ],
  },
  {
    id: 'anne', name: 'Annem', initials: 'A', color: '#C25B5B', last: '22:40', unread: 0,
    status: 'son görülme 23:05',
    days: [
      { day: '30 Kasım', msgs: [
        ['them', 'kızım nöbet mi yine bu gece', '22:31'],
        ['me', 'evet anne. sabah 8de çıkıyorum, sonra önemli bir işim var', '22:36'],
        ['them', 'neymiş', '22:37'],
        ['me', 'doğru olanı yapıcam. sonra anlatırım ❤️', '22:40'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Hande', type: 'missed', time: '04:24', day: 'Bugün' },
  { name: 'Serdar', type: 'missed', time: '03:06', day: 'Bugün', dur: 'görüntülü' },
  { name: 'Dr. Cenk Aydemir', type: 'in', time: '02:58', day: 'Bugün', dur: '0:41' },
  { name: 'Annem', type: 'out', time: '19:05', day: 'Dün', dur: '8 dk' },
  { name: 'Av. Gülşen Ateş', type: 'in', time: '15:20', day: 'Dün', dur: '12 dk' },
  { name: 'Serdar', type: 'in', time: '21:12', day: '29 Kas', dur: '4 dk' },
];

export const MAILS = [
  {
    id: 'm1', from: 'Taslak · Elif Duran', addr: 'kime: nuran.aksoy@sisli-kent.org', subject: 'Narkotik sayım farkı (gizli)', time: '23:58', date: '30 Kas', unread: false,
    body: [
      'Nuran Hanım,',
      'Kasım ayında 4B kabininde dokuz ampul morfin 10 mg eksik çıktı. Eksikler Hande Yücel\'in nöbetlerine yazıldı ama 19 Kasım\'da Hande izinliydi.',
      'Taburcu olmuş üç hasta (407, 412, 415) için taburcudan sonra morfin order\'ı açık kalmış. Üçünde de imza aynı hekime ait. Adını yazılı olarak vermek istemiyorum, yüz yüze söyleyeceğim.',
      'Sabah 8\'de fotoğraflarla birlikte yanınıza geleceğim. Lütfen şimdilik kimseye söylemeyin.',
      '(gönderilmedi)',
    ],
  },
  {
    id: 'm2', from: 'Personel Sistemi', addr: 'ik@sisli-kent.org', subject: 'Sicil ••••207 · Aralık nöbet çizelgesi', time: '05:30', date: '1 Ara', unread: true,
    body: ['Aralık 2026 nöbet çizelgeniz yayınlanmıştır. 12 gece nöbeti atanmıştır.', 'Değişiklik talepleri sorumlu hekim onayıyla yapılır.'],
  },
  {
    id: 'm3', from: 'Av. Gülşen Ateş', addr: 'gulsen@atesavukatlik.com', subject: 'Velayet · 14 Aralık duruşması', time: '15:40', date: '30 Kas', unread: false,
    body: ['Elif Hanım, karşı taraf gece nöbetlerinizle ilgili tanık dinletmek istiyor.', 'Endişelenmeyin; çalışan bir anne olmak velayete engel değil. Duruşmadan önce bir kez daha görüşelim.'],
  },
];

export const SMS = [
  { from: 'Okul Servisi', text: 'Kuzey\'in servisi 07:15\'te kapinizda.', time: '1 Ara 06:00' },
  { from: 'Banka', text: 'Hesabiniza SISLI KENT HASTANESI maas odemesi 48.210,00 TL yatirildi.', time: '15 Kas' },
  { from: 'Eczane', text: 'Kuzey DURAN adina recete hazir: Parasetamol surup 120 ml.', time: '29 Kas' },
];

export const NOTES = [
  { id: 'n1', title: 'sayım 4B', date: '28 Kas 07:50', ev: 'elif_note',
    body: 'kabin 4B · morfin 10 mg\n14 kas: -2\n19 kas: -3 (hande İZİNLİ!)\n24 kas: -2\n28 kas: -2\n= 9 ampul\n\ntaburcu sonrası order: 407, 412, 415\nhepsi dr. c.a.\n\nnuran hanıma salı sabahı. fotoğrafla.' },
  { id: 'n2', title: 'kuzey', date: '27 Kas',
    body: 'cuma veli toplantısı 17:00\nkışlık bot 31 numara\ndoğum günü 19 nisan → dinozor pasta 🦖' },
  { id: 'n3', title: 'mahkeme', date: '30 Kas',
    body: '14 aralık 10:30\nnöbet listesi çıktısı\nkreş + servis faturaları\nannem tanık' },
];

export const PHOTOS = [
  { id: 'p_register', art: 'doc|NARKOTİK KAYIT · 30.11 · son satır 22:15', date: '1 Ara 2026', time: '03:02', file: 'IMG_20261201_030214.jpg', cam: 'Arka kamera', size: '2,2 MB', loc: 'Şişli Kent Hastanesi, 4. kat', ev: 'register_photo' },
  { id: 'p_kuzey', art: 'room|Kuzey · 38,4°|night', date: '1 Ara 2026', time: '03:03', file: 'IMG-20261201-WA0003.jpg', cam: 'Sohbet\'ten kaydedildi · Serdar', size: '0,8 MB', loc: 'Esenyurt', ev: 'serdar_photo' },
  { id: 'p_coffee', art: 'cafe|nöbet kahvesi ☕|night', date: '30 Kas 2026', time: '23:40', file: 'IMG_20261130_234011.jpg', cam: 'Arka kamera', size: '1,9 MB', loc: 'Şişli Kent Hastanesi' },
  { id: 'p_rain', art: 'street|ŞİŞLİ|rain', date: '30 Kas 2026', time: '19:22', file: 'IMG_20261130_192205.jpg', cam: 'Arka kamera', size: '2,7 MB', loc: 'Halaskargazi Cd., Şişli' },
  { id: 'p_shift', art: 'doc|DAHİLİYE NÖBET · KASIM · 30.11 Dr. P. Kalkan', date: '2 Kas 2026', time: '08:15', file: 'IMG_20261102_081530.jpg', cam: 'Arka kamera', size: '2,4 MB', loc: 'Şişli Kent Hastanesi', ev: 'shift_chart' },
  { id: 'p_son', art: 'portrait|Kuzey · ilk düşen diş 🦷|day|#E0A33B', date: '8 Kas 2026', time: '11:30', file: 'IMG_20261108_113002.jpg', cam: 'Arka kamera', size: '3,0 MB', loc: 'Kuştepe' },
];

export const CONTACTS = [['Annem', '#C25B5B'], ['Kuzey\'in Servisi', '#E0A33B'], ['Hande', '#B04F7A'], ['Dr. Cenk Aydemir', '#3E7C8C'], ['Nuran Hn. (başhemşire)', '#6B7A8F'], ['Serdar', '#9A5B3C'], ['Av. Gülşen Ateş', '#5E6B4E']];

export const VOICE = {
  name: 'Not 03:04',
  date: '1 Ara 2026, 03:04',
  dur: 72,
  ev: 'voice',
  lines: [
    [1, '[koridor uğultusu, uzakta bir monitör]', 'sfx'],
    [4, 'Elif: Kendime not. Saat üç. Aydemir iki elli birde 4B\'yi açtı, üç ampul morfin aldı.', 'v1'],
    [12, 'Elif: Deftere yazmadı. Baktım, son kayıt 22:15. O da benim.', 'v1'],
    [19, 'Elif: 407, 412, 415. Üçü de taburcu, üçünde de taburcudan sonra morfin order\'ı var. Hepsi onun imzası.', 'v1'],
    [29, 'Elif: Bu ay dokuz ampul. Hande değil. Hande izinliyken de eksik çıktı.', 'v1'],
    [37, 'Elif: Sabah sekizde Nuran Hanım\'a gidiyorum. Fotoğrafları da götürüyorum.', 'v1'],
    [44, '[derin bir nefes]', 'sfx'],
    [48, 'Elif: Kuzey\'i servise ben bindireceğim yarın. Söz verdim.', 'v1'],
    [55, '[kapı açılıyor]', 'sfx'],
    [58, 'Erkek: Elif Hanım. Depodayım. On dakika sonra gelin, sayıma birlikte bakalım.', 'v2'],
    [65, 'Elif: ...Peki hocam.', 'v1'],
    [70, '[kayıt durduruldu]', 'sfx'],
  ],
};

export const VOICE_OTHERS = [['Not · 412 order', '24 Kas 2026 · 04:12', 28], ['Kuzey · şarkı 🎵', '19 Nis 2026 · 20:05', 46]];

export const NOTIF_HISTORY = [
  { app: 'Sohbet', who: 'Hande', text: 'elif neredesin', time: '04:24' },
  { app: 'Hastane Çağrı', who: 'Sistem', text: 'Mavi kod sona erdi · Acil Servis', time: '04:15' },
  { app: 'NarkoKabin', who: 'Kabin 4B', text: 'Kabin açıldı · Kart: E. DURAN · Morfin 10 mg × 2 ampul', time: '03:38' },
  { app: 'NarkoKabin', who: '4. Kat Depo', text: 'Depo kapısı açıldı · Kart: C. AYDEMİR', time: '03:16', key: true, ev: 'depot_door' },
  { app: 'NarkoKabin', who: '4. Kat Depo', text: 'Depo kapısı açıldı · Kart: E. DURAN', time: '03:14', ev: 'depot_door' },
  { app: 'Hastane Çağrı', who: 'Sistem', text: 'MAVİ KOD · Acil Servis · Ekip: Dr. S. Arık, Hmş. H. Yücel', time: '03:08', ev: 'code_blue' },
  { app: 'Sohbet', who: 'Serdar', text: 'kuzey uyandı seni sordu. ateşi 38,4…', time: '03:03' },
  { app: 'NarkoKabin', who: 'Kabin 4B', text: 'Kabin açıldı · Kart: C. AYDEMİR · Morfin 10 mg × 3 ampul', time: '02:51', key: true, ev: 'cabinet_log' },
  { app: 'Sohbet', who: 'Dr. Cenk Aydemir', text: 'Elif Hanım bunu telefonda konuşmayalım…', time: '22:20' },
  { app: 'NarkoKabin', who: 'Kabin 4B', text: 'Kabin açıldı · Kart: E. DURAN · Parasetamol 1 g × 2', time: '22:15' },
];

export const PAIRS = [
  [['cabinet_log', 'register_photo'], 'Kabin 02:51\'de Aydemir\'in kartıyla açılmış; deftere tek satır yazılmamış.'],
  [['elif_saw', 'shift_chart'], 'Aydemir o gece nöbetçi değildi. Ama Elif onu 02:44\'te koridorda görmüş.'],
  [['lefty', 'voice'], 'Elif solaktı, kolundaki iğne sağ elle yapılmış. Ve ölmeden dakikalar önce Aydemir\'i ihbar etmeye hazırlanıyordu.'],
  [['code_blue', 'hande_fight'], 'Hande Elif\'e kızgındı ama 03:08\'den 04:15\'e kadar acilde, mavi koddaydı.'],
];

export const TIMELINE = [
  ['1 Ara 03:15', 'Adli tıp: ölüm saati 03:15 – 04:00', true],
  ['1 Ara 04:40', 'Hande Yücel, Elif\'i depoda buluyor', false],
];

export const TIPS = {
  p_register: '03:02. Defterin son satırı 22:15. Kabin en son kaçta açılmıştı?',
  p_kuzey: 'Sohbetten kaydedilmiş. Bilgi\'deki saate ve yere bak.',
  voice: 'Elif kendine not bırakmış. Kaydın sonunu atlama.',
  notif: 'Elif sorumlu hemşireydi: ilaç kabini ve depo kapısı her açıldığında telefonuna haber geliyordu.',
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 45, title: 'Haberler', text: 'Şişli\'de bir hastanede nöbetteki hemşire ölü bulundu. Hastane yönetimi: "Münferit bir olay."' },
  { id: 'r_cab', kind: 'radio', ev: 'cabinet_log', text: 'Kart kayıtlarını hastaneden istedim, iki saattir "sistem yavaş" diyorlar. Ama sorumlu hemşirenin telefonuna düşen bildirimler orada duruyor. Güzel.' },
  { id: 'cenk1', kind: 'msg', chat: 'cenk', after: 150, texts: ['Elif Hanım\'ın yakınlarıysanız başınız sağ olsun.', 'Kendisi son zamanlarda çok yorgundu, ben de fark etmiştim.', 'Bir ihtiyacınız olursa buradayım.'] },
  { id: 'r_serdar', kind: 'radio', ev: 'serdar_photo', text: 'Serdar Polat 03:03\'te Esenyurt\'ta, çocuğun yanında. Hastaneye otuz beş kilometre, kapı kayıtlarında adı yok. Başkasına bak.' },
  { id: 'cenk2', kind: 'msg', chat: 'cenk', ev: 'voice', texts: ['Telefonda ses kaydı varsa hasta mahremiyeti içerir.', 'Silinmesi gerekir. Hastanenin avukatı sizi arayacak.'] },
];

export const ACCUSE = {
  who: [
    { id: 'cenk', label: 'Dr. Cenk Aydemir' },
    { id: 'serdar', label: 'Serdar Polat' },
    { id: 'hande', label: 'Hande Yücel' },
    { id: 'accident', label: 'Kimse, kendi aldı (aşırı doz)' },
  ],
  why: [
    { id: 'exposure', label: 'Morfin hırsızlığının ortaya çıkması' },
    { id: 'custody', label: 'Velayet kavgası' },
    { id: 'grudge', label: 'Meslektaşlar arası kin, şikâyet' },
    { id: 'affair', label: 'Gizli bir ilişki' },
  ],
  answer: { who: 'cenk', why: 'exposure' },
  claims: [
    { text: 'O gece evdeydim. Nöbetçi bile değildim, hastaneye neden geleyim?', ok: ['elif_saw', 'cabinet_log'], reply: 'Bir hastama bakmak için uğradım, evet. Yarım saat. Önemsiz olduğu için söylemedim.' },
    { text: 'Kabini bir hasta için açtım. Her şey kayıtlıdır, deftere bakın.', ok: ['register_photo'], reply: 'Deftere sonra yazacaktım. Yoğundu. Bunu her hekim yapar.' },
    { text: 'Elif Hanım\'la o gece karşılaşmadım. Depoya hiç girmedim.', ok: ['depot_door'], reply: 'Kapıyı açtım, içeri baktım. Kimse yoktu. Hemen çıktım.' },
    { text: 'Elif bağımlıydı. Aylardır kabinden eksik çıkıyordu, sonunda kendi yaptı. Kartıyla kabin 03:38\'de açılmış, bakın.', ok: ['lefty', 'voice', 'elif_note'], reply: '...Kariyerim, ailem. Bir hemşirenin sayım defteri yüzünden. Konuşmaya çağırdım, dinlemedi. "Sabah sekiz" deyip durdu. Şırınga cebimdeydi. Hazırdı. Sonra kartıyla kabini açtım ki... ki öyle görünsün.' },
  ],
};

export const ENDING = {
  title: 'Dr. Cenk Aydemir öğlen 12:10\'da hastanedeki odasında gözaltına alındı.',
  paras: [
    'Aylardır taburcu olmuş hastaların adına morfin order\'ı yazıyor, ampulleri kendisi alıyordu. Önce kendisi için, sonra satmak için.',
    'Sayım tutmayınca suçu gece hemşirelerine, Hande\'ye yazdılar. Elif kabul etmedi; tarihleri tek tek karşılaştırdı. Salı sabahı her şeyi başhemşireye götürecekti.',
    'O gece Aydemir sivil kıyafetle geldi ve Elif\'i depoya çağırdı. Konuşmak için değil. Sonra Elif\'in kartıyla kabini bir kez daha açtı, iki ampul daha çekti ve sahneyi kurdu. Elif\'in solak olduğunu bilmiyordu.',
    'Kuzey o sabah servise babasıyla bindi. Hande, Elif\'in dolabından çıkan solak makası bir zarfa koyup Kuzey\'e verdi.',
  ],
  art: 'corridor|DAHİLİYE · 4. KAT|night', credit: 'Şişli Kent Hastanesi · 1 Aralık',
  motive: 'Aydemir\'i buldun ama sebebi yanlış kurdun. Hastanenin avukatları "kişisel husumet iddiası" diyerek dosyayı bulandırdı.',
  weak: 'Aydemir\'in yalanlarını çürütemedin. Dosya "bağımlılık, aşırı doz" diye kapandı. Elif\'in adı da öyle kaldı.',
  wrong: {
    serdar: 'Serdar Polat gözaltına alındı. Ama 03:03\'te Esenyurt\'ta ateşli oğlunun başındaydı; hastanenin kapı kayıtlarında adı hiç yoktu. Kuzey o gün ne annesini ne babasını yanında buldu.',
    hande: 'Hande Yücel gözaltına alındı. Ama mavi kod kayıtları onu 03:08\'den 04:15\'e kadar acilde gösteriyordu. Serbest bırakıldığı gün istifa dilekçesini yazdı.',
    accident: 'Dosya "aşırı doz" diye kapandı. Elif\'in sicil dosyasına "madde kullanımı" yazıldı. 4B kabininden eksik çıkmaya devam etti.',
  },
};
