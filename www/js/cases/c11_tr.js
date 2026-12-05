// "Zehirli Çay": 2. Sezon, 11. bölüm. Vaka verisi.

export const META = { title: 'Zehirli Çay', place: 'Güneysu, Rize', season: 2 };

export const CASE = {
  id: 11,
  fileNo: '2027/0116',
  owner: 'Fadime Bal',
  tagline: "Fadime Nine her akşam çayını ballı içerdi. Son kavanozu kim getirdi?",
  briefing: [
    "Sedirde yarım bir çay bardağı. Yanında kapağı açık bir bal kavanozu. Telefon, bardağın dibinde, hâlâ kayıtta.",
    "Ormanlı Köyü, Güneysu. 16 Ocak, 07:40. Fadime Bal, 84 yaşında, köyün en eski çay bahçesinin sahibi. Tavuklara çıkmayınca komşusu Sabri kapıyı açtı.",
    "Doktor kalp dedi. Kalbi zaten hastaydı. Ama pazartesi notere gidecekti, ve bu köyde herkes tarlasını isteyen bir otelciyi konuşuyor.",
  ],
  radio: "Rize'ye hoş geldin. Yağmur durmaz burada, alış. Kadının kalbi hastaydı, evet. Ama ben bir kavanozun peşindeyim. Telefonu aç.",
  phone: "Sedirde, bal kavanozunun yanında bulundu. Kılıfı yıpranmış, şarjı %41. Desen kilidi var.",
  pinHints: ["Kâğıt bir F diyor. Noktalar soldan sağa, yukarıdan aşağı 1'den 9'a. F'nin tepesi üst sırada, gövdesi sol sütunda.", "Sağ üstten başla: 3-2-1, bir aşağı 4, ortaya 5, sonra sol alta 7. Desen: 3-2-1-4-5-7."],
  date: 'Cumartesi, 16 Ocak', dateShort: 'Cmt 16 Oca', clock: '10:15', battery: 41,
  rain: true, wifi: 'TurkTelekom_F3A1', device: 'Nova 5',
  weather: { temp: '7°', place: 'Güneysu, yağmurlu', city: 'Güneysu', now: 'Yağmurlu · Hissedilen 4°', desc: 'Gün boyu sağanak, yükseklerde karla karışık', note: "Dün 17:00'den sonra sağanak. Köy yoluna dolmuştan başka araç pek çıkmadı." },
  lock: [
    ['Hatice (3)', 'içme!! o bal benim değil', '22:40'],
    ['Derya 🌸', 'nine günaydın, çay demledin mi', '07:55'],
    ['Elif kuzum 💚 (2)', 'ninee neden açmıyosun', '09:48'],
    ['Kadir', 'Cevapsız arama', '09:02', 'phone'],
  ],
  question: "Fadime Nine'nin ölümünden kim sorumlu?",
  room: 'Sorgu odası · Güneysu Jandarma · 14:00',
  victim: {
    name: 'Fadime Bal', age: 84, job: 'Çay üreticisi, çay bahçesi sahibi',
    facts: [
      ['Adres', 'Ormanlı Köyü No:7, Güneysu, Rize'],
      ['Bulunduğu', '16 Ocak 07:40, oturma odasında, sedirde'],
      ['İlaçları', 'Beloc 50 mg (kalp), her akşam. Haftalık ilaç kutusunu torununun eşi hazırlıyordu.'],
      ['Kılıf', "Kılıfın içinde katlanmış bir kâğıt, Elif'in yazısıyla: \"Ninem için: F harfi. Sağ üstten başla.\""],
    ],
    reportTitle: 'Adli tıp ön raporu',
    coroner: "Ölüm saati 22:00 ile 00:00 arası. Kalp çok yavaşlamış, ritim bozulmuş. Midede çay ve bal. Kanda grayanotoksin: orman gülü balı, halk arasında \"deli bal\". Sağlıklı bir yetişkini hasta eder; kalp ilacı kullanan 84 yaşında bir kalbi durdurabilir. Tezgâhta yarısı boş bir kavanoz: \"Hatice'nin Balı\" etiketli.",
    pin: '321457', lockType: 'pattern',
  },
  suspects: [
    { id: 'kadir', name: 'Kadir Bal', role: 'Oğlu, dolmuşçu', note: 'Tarlayı otele satmak istiyor. Dün sabah annesiyle telefonda bağırış çağırış kavga etmiş.', color: '#5B7CC9' },
    { id: 'hatice', name: 'Hatice Gür', role: 'Komşusu, arıcı', note: "Kavanozdaki etiket onun. Köyde bal satan tek kişi.", color: '#C9961B' },
    { id: 'burak', name: 'Burak Tezcan', role: 'Kaçkar Doğa Otelcilik temsilcisi', note: 'Aylardır tarlayı almaya çalışıyor. Dün öğlen eve gelip kapıya lokum bırakmış.', color: '#7E8A74' },
    { id: 'derya', name: 'Derya Bal', role: 'Torununun eşi, eczane teknisyeni', note: "Ninenin ilaçlarını o hazırlıyordu. Dün akşam Rize'de, eczanede ve evinde olduğunu söylüyor.", color: '#B85B8C' },
  ],
};

export const EVIDENCE = {
  kadir_fight:    { title: 'Kadir: "sen gidince de satılacak o tarla"', time: '15 Oca 08:14', note: 'Ağır bir söz. Ama Kadir dün akşam neredeydi?', app: 'Sohbet' },
  kadir_hopa:     { title: "Aile grubu: Kadir Hopa'da, kız istemede", time: '15 Oca 18:52', note: "Kadir 18:00'den gece yarısına kadar Hopa'da. Köye bir buçuk saat.", app: 'Sohbet', alibi: 'kadir' },
  burak_lokum:    { title: 'Burak: "kapıya lokum bıraktım"', time: '15 Oca 12:40', note: 'Nine lokumu yememiş. Adli tıp zehri balda buldu.', app: 'Sohbet' },
  protocol_mail:  { title: 'Kaçkar Doğa: "kapora Derya Hanım\'a ödendi"', time: '14 Oca 10:22', note: "Derya, ninenin tarlası için 750.000 TL kapora almış. Satış olmazsa iki katını ödeyecek.", app: 'E-posta', key: true },
  murat_msg:      { title: 'Murat: "derya o kağıdı bana sormadan imzalamış"', time: '15 Oca 13:10', note: 'Torun bile protokolü yeni öğrenmiş.', app: 'Sohbet', key: true },
  notary_msg:     { title: 'Nine: "pazartesi notere gideyrum, tarla Elif\'e"', time: '15 Oca 14:02', note: 'Nine tarlayı torunu Elif\'e verecekti. Murat\'a yazdı; Murat da Derya\'ya söyledi.', app: 'Sohbet', key: true },
  derya_early:    { title: 'Derya: "bugün erken çıkıyorum eczaneden"', time: '15 Oca 15:40', note: "Akşama kadar eczanede değildi.", app: 'Sohbet', key: true },
  derya_deleted:  { title: 'Derya\'nın silinen mesajı: "yoldayım, baldan getiriyorum 🍯"', time: '15 Oca 16:50', note: 'Derya mesajı bir dakika sonra silmiş. Bildirim geçmişinde duruyor.', app: 'Ayarlar', key: true },
  voice_memo:     { title: 'Ses kaydı "Osman\'a", 21:12', time: '15 Oca 21:12', note: 'Nine: "Akşamüstü Derya geldi, bal getirdi, kooperatiften dedi." Sonra: "Bu bal acımsı."', app: 'Ses Kaydedici', key: true },
  jar_msg:        { title: 'Nine Hatice\'ye kavanozu soruyor', time: '15 Oca 20:14', note: '"Derya kooperatiften dedi ama senin etiket." Kavanozun rengi koyu.', app: 'Galeri', key: true },
  hatice_alibi:   { title: "Hatice: çarşambadan beri Trabzon'da, hastanede", time: '13 Oca 11:30', note: 'Kocası kalp ameliyatında. Hatice üç gündür köyde değil.', app: 'Sohbet', alibi: 'hatice' },
  deli_bal_post:  { title: 'Derya: "çamlıhemşinden deli bal aldım 😂"', time: '28 Ara 16:05', note: 'Aile grubunda. Orman gülü balını kendisi almış.', app: 'Sohbet', key: true },
  pill_msg:       { title: 'Derya: "beloc\'u aksatma nine, ben kutuya koydum"', time: '9 Oca 19:20', note: 'Ninenin hangi kalp ilacını içtiğini en iyi o biliyordu.', app: 'Sohbet', key: true },
  derya_check:    { title: 'Derya, 23:30: "nine uyudun mu 😊"', time: '15 Oca 23:30', note: 'Hiç bu saatte yazmazdı. Cevap gelmedi.', app: 'Sohbet' },
};

export const HINTS = [
  "Kilit bir desen. Kılıftaki kâğıt bir harf söylüyor. Nine o harfi sağ üstten başlayarak çizerdi.",
  "Nine yazmayı sevmezdi, konuşurdu. Ses Kaydedici'de her akşam rahmetli kocasına kayıt bırakmış.",
  "Kavanozun fotoğrafını Hatice'ye göndermiş. Hatice ne cevap vermiş, o sırada neredeymiş?",
  "Derya'nın sohbetinde silinen bir mesaj var. Ayarlar > Bildirimler > Bildirim geçmişi.",
  "Aile grubunda aralık sonuna bak. Çamlıhemşin'den kim ne almış?",
  "Otel şirketinin e-postasını oku: kapora kimin hesabına yatmış?",
  "Nine pazartesi ne yapacaktı, bunu kime söyledi? Murat'la yazışmasına bak, sonra Derya'nın saatlerine.",
];

export const CHATS = [
  {
    id: 'elif', name: 'Elif kuzum 💚', initials: 'E', color: '#3F8F7A', last: '09:48', unread: 2,
    status: 'son görülme 09:49',
    days: [
      { day: '15 Ocak', msgs: [
        ['me', 'kuzum yağmur hiç durmay burda sende nasil', '11:02'],
        ['them', 'ninee istanbul da yağmurlu 😅 sınav haftasıyım', '11:20'],
        ['me', 'oku oku ama yemek de ye zayıflama', '11:21'],
        ['me', 'kuzum sana bişey diyecağum kimseye deme. pazartesi notere gideyrum', '14:05'],
        ['them', 'ne noteri nine', '14:09'],
        ['me', 'tarla sana kalacak. çay da kalacak. otel olmayacak orda dedenun mezari bakar o bahçeye', '14:11'],
        ['them', 'ninee ağlatma beni 😭 tamam deme kimseye', '14:13'],
        ['them', 'cumartesi ararım seni sınavdan sonra', '14:14'],
      ]},
      { day: '16 Ocak', msgs: [
        ['them', 'günaydın ninee sınava giriyorum dua et', '08:30'],
        ['them', 'ninee neden açmıyosun', '09:48'],
      ]},
    ],
  },
  {
    id: 'aile', name: 'Bal Ailesi 🍃', initials: 'BA', color: '#4E8A3E', last: '18:52', unread: 0, group: true,
    status: 'Kadir, Derya, Murat, Elif, Sen',
    days: [
      { day: '28 Aralık', msgs: [
        ['Derya', '📷 Fotoğraf', '16:04'],
        ['Derya', 'çamlıhemşinden deli bal aldım 😂 murat\'a iyi gelir dediler', '16:05', { ev: 'deli_bal_post' }],
        ['Murat', 'bana ne iyi gelecek ya 😂', '16:30'],
        ['Kadir', 'dikkat edin onunla. bizim köyde bir adam bayıldı geçen sene', '16:41'],
        ['Derya', 'bir kaşık bir şey olmaz kadir amca', '16:42'],
      ]},
      { day: '15 Ocak', msgs: [
        ['Derya', 'bugün erken çıkıyorum eczaneden, kimse aramasın 🙃', '15:40', { ev: 'derya_early' }],
        ['Kadir', '📷 Fotoğraf', '18:52', { ev: 'kadir_hopa' }],
        ['Kadir', 'hopadayız. kız istemeye geldik, dua edin', '18:52'],
        ['Elif', 'aaa hayırlı olsun 💐', '19:10'],
        ['Murat', 'hayırlı olsun amca. ben gemideyim sinyal yok, sonra ararım', '21:44'],
      ]},
    ],
  },
  {
    id: 'derya', name: 'Derya 🌸', initials: 'D', color: '#B85B8C', last: '07:55', unread: 2,
    status: 'son görülme 09:41',
    days: [
      { day: '9 Ocak', msgs: [
        ['them', '📷 Fotoğraf', '19:19'],
        ['them', 'nine beloc\'u aksatma, her akşam bir tane. ben haftalık kutuya koydum', '19:20', { ev: 'pill_msg' }],
        ['me', 'tamam kizum allah razi olsun', '19:40'],
      ]},
      { day: '15 Ocak', msgs: [
        ['them', 'Bu mesaj silindi', '16:50', { deleted: true }],
        ['them', 'nine uyudun mu 😊', '23:30', { ev: 'derya_check' }],
      ]},
      { day: '16 Ocak', msgs: [
        ['them', 'nine günaydın, çay demledin mi', '07:55'],
      ]},
    ],
  },
  {
    id: 'murat', name: 'Murat torunum', initials: 'M', color: '#2E6F73', last: '14:30', unread: 0,
    status: 'son görülme dün 21:44',
    days: [
      { day: '15 Ocak', msgs: [
        ['them', 'nine derya o kağıdı bana sormadan imzalamış. ben de dün öğrendim', '13:10', { ev: 'murat_msg' }],
        ['them', 'kapora da onun hesabına yatmış. kızma ne olur, gemiden inince konuşuruz', '13:11'],
        ['me', 'murat pazartesi notere gideyrum. tarlayi elife yapacağum', '14:02', { ev: 'notary_msg' }],
        ['me', 'derya bir daha bu kapiya gelmesun. sen de ona söyle', '14:02'],
        ['them', 'nine yapma böyle. söylerim tamam', '14:30'],
      ]},
    ],
  },
  {
    id: 'hatice', name: 'Hatice', initials: 'H', color: '#C9961B', last: '22:40', unread: 3,
    status: 'son görülme 09:20',
    days: [
      { day: '13 Ocak', msgs: [
        ['them', 'fadime abla bizim adamı trabzona getirdik, kalp ameliyatı olacak', '11:29'],
        ['them', '📷 Fotoğraf', '11:30', { ev: 'hatice_alibi' }],
        ['me', 'allah şifa versun hatice. tavuklarina bakarum ben', '12:10'],
      ]},
      { day: '15 Ocak', msgs: [
        ['me', '📷 Fotoğraf', '20:14', { ev: 'jar_msg' }],
        ['me', 'hatice bu senin bal mi. derya kooperatiften dedi ama senin etiket. rengi koyu bunun', '20:15', { ev: 'jar_msg' }],
        ['them', 'abla ben çarşambadan beri trabzondayım kimseye bal vermedim', '22:39'],
        ['them', 'o etiket eski kavanoz. kooperatif kapalı kışın', '22:40'],
        ['them', 'içme!! o bal benim değil', '22:40'],
      ]},
    ],
  },
  {
    id: 'kadir', name: 'Kadir', initials: 'K', color: '#5B7CC9', last: '08:20', unread: 0,
    status: 'son görülme 09:02',
    days: [
      { day: '15 Ocak', msgs: [
        ['them', 'ana otelci yine aramış beni. 4 milyon diyo', '08:10'],
        ['me', 'satmayacağum dedum kadir', '08:12'],
        ['them', 'inat etme. sen gidince de satılacak o tarla, bunu bil', '08:14', { ev: 'kadir_fight' }],
        ['me', 'ben gidince ne olacaği belli olacak. sen merak etme', '08:20'],
      ]},
    ],
  },
  {
    id: 'burak', name: 'Burak (otel)', initials: 'B', color: '#7E8A74', last: '12:40', unread: 0,
    status: 'son görülme dün',
    days: [
      { day: '15 Ocak', msgs: [
        ['them', 'Fadime teyzeciğim kapıyı açmadınız, lokum bıraktım. Pazartesi bir de çay içelim, son teklifimizi konuşalım 🙏', '12:40', { ev: 'burak_lokum' }],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Elif kuzum 💚', type: 'missed', time: '09:48', day: 'Bugün' },
  { name: 'Kadir', type: 'missed', time: '09:02', day: 'Bugün' },
  { name: 'Derya 🌸', type: 'missed', time: '23:31', day: 'Dün' },
  { name: 'Hatice', type: 'missed', time: '22:41', day: 'Dün' },
  { name: 'Derya 🌸', type: 'in', time: '16:52', day: 'Dün', dur: '1 dk' },
  { name: 'Kadir', type: 'in', time: '08:05', day: 'Dün', dur: '6 dk' },
  { name: 'Şifa Eczanesi', type: 'in', time: '10:30', day: '9 Oca', dur: '2 dk' },
];

export const MAILS = [
  {
    id: 'm1', from: 'Kaçkar Doğa Otelcilik', addr: 'satinalma@kackardoga.com.tr', subject: 'Ormanlı 112 ada 4 parsel · ön protokol', time: '10:22', date: '14 Oca', unread: false, ev: 'protocol_mail',
    body: [
      'Sayın Fadime Bal,',
      'Torununuzun eşi Derya Bal Hanım ile 2 Aralık 2026 tarihinde imzaladığımız ön protokol gereği, 750.000 TL kapora 3 Aralık\'ta Derya Hanım\'ın hesabına ödenmiştir.',
      'Tapu devri için malik sıfatıyla imzanızı 20 Ocak\'a kadar bekliyoruz. Satışın gerçekleşmemesi durumunda protokoldeki cezai şart gereği kaporanın iki katı Derya Hanım\'dan talep edilecektir.',
      'Bilginize sunarız.\nBurak Tezcan\nKaçkar Doğa Otelcilik A.Ş.',
    ],
  },
  {
    id: 'm2', from: 'Elif Bal', addr: 'elif.bal@ogr.edu.tr', subject: 'ninem için telefon notları', time: '21:10', date: '2 Eyl', unread: false,
    body: [
      'ninee bunu sana mail attım dursun diye 💚',
      'kilit: F harfi, sağ üstten başla. unutursan kılıfın içinde kağıt var.',
      'mavi tuş: dedeme kayıt. kırmızıya bas konuş, bitince yine bas.',
      'yeşil: beni ara. bu kadar 😘',
    ],
  },
  {
    id: 'm3', from: 'Ziraat Bankası', addr: 'bilgi@ziraatbank.com.tr', subject: 'Çay bedeli ödemesi', time: '09:00', date: '5 Oca', unread: false,
    body: ['2026 yaş çay bedeliniz hesabınıza yatırılmıştır.'],
  },
];

export const SMS = [
  { from: 'GUNEYSU NOTER', text: 'Sayın FADIME BAL, 18.01.2027 Pzt 10:00 randevunuz oluşturulmuştur. Bağış/devir işlemi için kimliğinizi getiriniz.', time: '15 Oca 14:20' },
  { from: 'SIFA ECZ', text: 'Reçeteli ilaçlarınız hazırdır. Şifa Eczanesi, Rize.', time: '9 Oca' },
  { from: 'Turk Telekom', text: 'Faturanız 89,90 TL.', time: '3 Oca' },
];

export const NOTES = [
  { id: 'n1', title: 'kızuma tarif', date: '20 Kas', body: 'mısır ekmeği\nun 2 su bardağı\nyoğurt\nbir kaşık bal (hatice nin)\nfırın 200' },
  { id: 'n2', title: 'ilaclar', date: '9 Oca', body: 'beloc akşam bir tane\nderya kutuya koydu\naspirin sabah' },
  { id: 'n3', title: 'notere', date: '15 Oca 14:25', body: 'pazartesi 10 da\nkimlik\ntapu kağıdı sandıkta\nkadir götürmez sabri götürür' },
];

export const PHOTOS = [
  { id: 'p_jar', art: "bottle|Hatice'nin Balı·450 g|night", date: '15 Oca 2027', time: '20:14', file: 'IMG_20270115_201402.jpg', cam: 'Arka kamera · Flaş', size: '2,0 MB', loc: 'Ormanlı Köyü, Güneysu', ev: 'jar_msg' },
  { id: 'p_delibal', art: 'shop|ORMAN GÜLÜ BALI · ÇAMLIHEMŞİN|day|#7A4A1E', date: '28 Ara 2026', time: '16:04', file: 'IMG-20261228-WA0011.jpg', cam: 'Sohbet · Bal Ailesi grubundan kaydedildi', size: '0,9 MB', loc: 'Çamlıhemşin', ev: 'deli_bal_post' },
  { id: 'p_hopa', art: 'group|KIZ İSTEME · HOPA|night', date: '15 Oca 2027', time: '18:52', file: 'IMG-20270115-WA0007.jpg', cam: 'Sohbet · Bal Ailesi grubundan kaydedildi', size: '1,1 MB', loc: 'Hopa, Artvin', ev: 'kadir_hopa' },
  { id: 'p_hosp', art: 'corridor|KTÜ FARABİ · KARDİYOLOJİ|night', date: '13 Oca 2027', time: '11:30', file: 'IMG-20270113-WA0003.jpg', cam: 'Sohbet · Hatice tarafından gönderildi', size: '0,7 MB', loc: 'Ortahisar, Trabzon', ev: 'hatice_alibi' },
  { id: 'p_pills', art: 'bottle|Beloc·50 mg', date: '9 Oca 2027', time: '19:19', file: 'IMG-20270109-WA0002.jpg', cam: 'Sohbet · Derya tarafından gönderildi', size: '0,6 MB', loc: 'Rize', ev: 'pill_msg' },
  { id: 'p_garden', art: 'mountain|ÇAY BAHÇESİ|rain', date: '2 Eyl 2026', time: '17:20', file: 'IMG_20260902_172000.jpg', cam: 'Arka kamera', size: '3,4 MB', loc: 'Ormanlı Köyü, Güneysu' },
  { id: 'p_osman', art: 'portrait|osman · 1974|dusk|#5A5A5A', date: '2 Eyl 2026', time: '17:31', file: 'IMG_20260902_173100.jpg', cam: 'Arka kamera · eski fotoğrafın fotoğrafı', size: '2,2 MB', loc: 'Ormanlı Köyü, Güneysu' },
];

export const CONTACTS = [['Elif kuzum 💚', '#3F8F7A'], ['Kadir', '#5B7CC9'], ['Murat torunum', '#2E6F73'], ['Derya 🌸', '#B85B8C'], ['Hatice', '#C9961B'], ['Sabri komşu', '#7E6A4A'], ['Burak (otel)', '#7E8A74']];

export const VOICE = {
  name: "Osman'a · 15 Ocak", date: '15 Oca 2027, 21:12', dur: 110, ev: 'voice_memo',
  lines: [
    [1, '[çaydanlık fokurduyor, camda yağmur]', 'sfx'],
    [5, 'Fadime: Osman... bugün de geçti. Yağmur hiç durmadi.', 'v1'],
    [12, 'Fadime: Otelci uşak geldi öğlen, lokum getirmiş. Kapidan çevirdum.', 'v1'],
    [20, 'Fadime: Kadir sabah telefonda bağirdi. Senin oğlun, senin inadun.', 'v1'],
    [28, 'Fadime: Akşamüstü Derya geldi. Bal getirdi, kooperatiften dedi. Bir tatli oldi birden, nine nine diye...', 'v1'],
    [39, 'Fadime: Pazartesi notere gideyrum Osman. Tarla Elif\'e kalacak. Çay da kalacak, otel olmayacak.', 'v1'],
    [48, '[bardak, kaşık sesi]', 'sfx'],
    [53, 'Fadime: Bu bal acımsi... Hatice\'ninki böyle değildi.', 'v1'],
    [61, '[uzun sessizlik, duvar saati]', 'sfx'],
    [69, 'Fadime: Başum döner... Elum karincalanayi.', 'v1'],
    [77, 'Fadime: Bir uzanayim. Sabah yine konuşuruz, ha.', 'v1'],
    [85, '[telefon sedire bırakılıyor]', 'sfx'],
    [100, '[kayıt devam ediyor, sadece yağmur]', 'sfx'],
  ],
};
export const VOICE_OTHERS = [["Osman'a · 14 Ocak", '14 Oca 2027 · 21:05', 64], ["Osman'a · 13 Ocak", '13 Oca 2027 · 20:58', 51], ["Osman'a · 12 Ocak", '12 Oca 2027 · 21:20', 88]];

export const NOTIF_HISTORY = [
  { app: 'Sohbet', who: 'Elif kuzum 💚', text: 'ninee neden açmıyosun', time: '09:48' },
  { app: 'Sohbet', who: 'Derya 🌸', text: 'nine günaydın, çay demledin mi', time: '07:55' },
  { app: 'Telefon', who: 'Derya 🌸', text: 'Cevapsız arama', time: '23:31' },
  { app: 'Sohbet', who: 'Derya 🌸', text: 'nine uyudun mu 😊', time: '23:30' },
  { app: 'Sohbet', who: 'Hatice', text: 'içme!! o bal benim değil', time: '22:40' },
  { app: 'Sohbet', who: 'Bal Ailesi 🍃', text: 'Kadir: hopadayız. kız istemeye geldik, dua edin', time: '18:52' },
  { app: 'Telefon', who: 'Derya 🌸', text: 'Gelen arama', time: '16:52' },
  { app: 'Sohbet', who: 'Derya 🌸', text: 'nine yoldayım, akşama uğrarım konuşalım. sevdiğin baldan getiriyorum 🍯', time: '16:50', key: true, ev: 'derya_deleted' },
  { app: 'Mesajlar', who: 'GUNEYSU NOTER', text: '18.01.2027 Pzt 10:00 randevunuz oluşturulmuştur.', time: '14:20' },
];

export const PAIRS = [
  [['jar_msg', 'hatice_alibi'], "Hatice çarşambadan beri Trabzon'da. Kavanozu o getiremezdi. Nine \"Derya kooperatiften dedi\" yazmış."],
  [['deli_bal_post', 'pill_msg'], 'Derya deli bal almıştı ve ninenin her akşam hangi kalp ilacını içtiğini en iyi o biliyordu.'],
  [['notary_msg', 'derya_deleted'], 'Nine 14:02\'de notere gideceğini yazdı. 16:50\'de Derya "yoldayım, baldan getiriyorum" yazıp sildi.'],
  [['protocol_mail', 'murat_msg'], 'Kapora Derya\'nın hesabına yatmış, kocası bile bilmiyormuş. Satış olmazsa borç 1,5 milyon.'],
];

export const TIMELINE = [
  ['15 Oca 21:12', 'Fadime\'nin son ses kaydı: "bu bal acımsı"', true],
  ['15 Oca 22:00', 'Adli tıp: ölüm saati 22:00 – 00:00', true],
  ['16 Oca 07:40', 'Komşu Sabri cesedi buluyor', false],
];

export const TIPS = {
  p_jar: 'Etiket Hatice\'nin. Ama nine bunu neden fotoğraflamış?',
  voice: 'Nine her akşam rahmetli kocasına anlatırdı. Bu son kayıt.',
  notif: '16:50: Derya\'nın sohbetinde silinen mesaj bu.',
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 35, title: 'Rize Haber', text: "Güneysu'da 84 yaşındaki çay üreticisi Fadime Bal evinde ölü bulundu. Jandarma inceleme başlattı." },
  { id: 'hatice1', kind: 'msg', chat: 'hatice', read: 'hatice', after: 50, texts: ['fadime abla', 'telefonuna kim bakıyor', 'sabri aradı şimdi duydum, ben trabzondayım hala', 'o kavanoz benim değil vallahi billahi'] },
  { id: 'derya1', kind: 'msg', chat: 'derya', after: 100, texts: ['ninemin telefonu kimde', 'fotoğraflarımız var içinde, bize verin lütfen'] },
  { id: 'r_tox', kind: 'radio', ev: 'jar_msg', text: 'Adli tıp ilk sonucu gönderdi: grayanotoksin. Deli bal. Kalp ilacıyla birleşince yaşlı bir kalbi durdurur. Kavanozu kim getirdiyse onu bul.' },
  { id: 'r_money', kind: 'radio', ev: 'protocol_mail', text: 'Otel şirketini aradım. Kapora 3 Aralık\'ta Derya Bal\'ın hesabına yatmış. Bugün hesapta kırk bin lira kalmış.' },
  { id: 'derya2', kind: 'msg', chat: 'derya', ev: 'deli_bal_post', texts: ['aile grubundaki eski fotoları silin lütfen', 'özel onlar', 'murat bilmesin bir şey'] },
];

export const ACCUSE = {
  who: [
    { id: 'kadir', label: 'Kadir Bal' },
    { id: 'hatice', label: 'Hatice Gür' },
    { id: 'burak', label: 'Burak Tezcan' },
    { id: 'derya', label: 'Derya Bal' },
    { id: 'accident', label: 'Kimse, kalp yetmezliği' },
  ],
  why: [
    { id: 'land', label: 'Tarla, miras ve otelden alınan kapora' },
    { id: 'feud', label: 'Ailede eski kırgınlık' },
    { id: 'honey', label: 'Bal satışında rekabet' },
    { id: 'mercy', label: 'Yaşlı ve hasta bir kadına "kurtuluş"' },
  ],
  answer: { who: 'derya', why: 'land' },
  claims: [
    { text: "Cuma günü köye hiç gitmedim. Akşama kadar eczanedeydim, sonra Rize'de evime geçtim.", ok: ['derya_deleted', 'voice_memo', 'derya_early'], reply: 'Uğradım, tamam. On dakika. Ninemi merak ettim, yağmurda tek başına... ne var bunda?' },
    { text: "O kavanozu ben götürmedim. Etiketine bakın: Hatice'nin Balı. Köyde bal satan Hatice abla.", ok: ['jar_msg', 'hatice_alibi'], reply: 'Mutfakta boş kavanoz çok. Ninem eskileri saklardı... Ben ne bileyim hangisi hangisi.' },
    { text: 'Deli bal nedir bilmem. Hem bal kimseyi öldürmez, ninemin kalbi zaten hastaydı.', ok: ['deli_bal_post', 'pill_msg'], reply: '...Murat için almıştım. Bir kaşığı bir şey yapmaz. Beloc\'u ben koyuyordum kutuya, evet. Herkes biliyordu bunu.' },
    { text: 'Tarla ninemindi, ne yaparsa yapsın. Otelcilerle benim hiçbir işim olmadı.', ok: ['protocol_mail', 'murat_msg', 'notary_msg'], reply: 'Yedi yüz elli bin... Murat\'ın borcunu kapattım onunla. Pazartesi notere giderse iki katını ödeyecektim, nereden bulacaktım? Sadece hasta olsun istedim. Bir hafta yatsın, imza atamasın. Kalbini biliyordum. Bilmez olaydım.' },
  ],
};

export const ENDING = {
  title: "Derya Bal öğleden sonra 15:20'de tutuklandı.",
  paras: [
    'Kavanozu Çamlıhemşin\'den aldığı balla doldurup Hatice\'nin eski etiketini yapıştırmıştı. Cuma akşamüstü, eczaneden erken çıkıp son dolmuşla köye geldi. "Kooperatiften," dedi. Ninesi inanmadı ama ikram geri çevrilmez, kavanozu aldı.',
    'Derya ninesinin her akşam saat dokuzda çayını ballı içtiğini, sonra Beloc\'unu aldığını biliyordu. Haftalık kutuyu kendi elleriyle doldurmuştu. Gece 23:30\'da "uyudun mu 😊" yazdı. Cevap gelmeyince bir daha yazmadı.',
    'Pazartesi sabah saat onda Güneysu Noterliği\'nde bir sandalye boş kaldı. Tarla, vasiyetname olmadığı için mirasçılara kaldı. Elif, sınavlarından sonra köye döndü; ilk iş, bahçenin kenarına "SATILIK DEĞİLDİR" yazan bir tahta çaktı.',
    'Komiser Aylin dönüş yolunda bir şey demedi. Sadece Güneysu\'dan bir kilo çay aldı. "Balsız," dedi satıcıya.',
  ],
  art: 'mountain|ÇAY BAHÇESİ|rain', credit: 'Ormanlı Köyü · Fadime Bal\'ın bahçesi',
  motive: "Derya'yı doğru buldun ama sebebi yanlış kurdun. Avukatı \"aile içi bir talihsizlik\" dedi ve kapora hiç konuşulmadı.",
  weak: "Derya'nın ifadesindeki yalanları çürütemedin. \"Ninemi merak ettim, uğradım\" dedi ve akşam evine döndü.",
  wrong: {
    kadir: "Kadir Bal gözaltına alındı. Ama dün 18:00'den gece yarısına kadar Hopa'da, oğlunun kız isteme törenindeydi. Kırk kişi şahitlik etti.",
    hatice: "Hatice Gür çarşambadan beri Trabzon'da, kocasının başındaydı. Etiket onundu, kavanoz değil. Nine'ye \"içme!!\" diye yazan da oydu.",
    burak: "Burak Tezcan baskıcı bir satıcıydı ama lokumu kapıda kalmıştı. Zehir balın içindeydi. Şirket bir hafta sonra protokolü Derya'ya karşı icraya koydu.",
    accident: "Dosya kalp yetmezliği diye kapandı. Tarla mirasçılara kaldı ve üç ay sonra otel şirketine satıldı.",
  },
};
