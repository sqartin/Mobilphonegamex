// Bölüm 27: "Vasiyet". Vaka verisi.

export const META = { title: 'Vasiyet', place: 'Kaleiçi, Edirne', season: 3 };

export const CASE = {
  id: 27,
  fileNo: '2027/1020',
  owner: 'Nermin Tunalı',
  tagline: "Nermin Hanım uykusunda gitti dediler. Sabah dokuz buçukta noterde randevusu vardı.",
  briefing: [
    "Torunu Ege sabah 07:40'tan beri arıyor: \"Babaannemin insülin uygulamasında gece 02:14'te bir doz var. O saatte kimse iğne yapmaz.\"",
    "20 Ekim, 07:05. Kaleiçi, Edirne. Bakıcı Songül Ay, 81 yaşındaki Nermin Tunalı'yı yatağında ölü buluyor. Aile doktoru \"şekerine bağlı kalp yetmezliği\" diyor.",
    "İki hafta önce değiştirilen vasiyetle tarihi Tunalı Konağı bakıcıya kalıyor. Nermin Hanım'ın bu sabah 09:30'da noterde randevusu vardı.",
  ],
  radio: "Edirne savcılığı doğal ölüm deyip imzalamak üzere. Torun ısrar ediyor, ben de içimden bir şey diyor. Seksen bir yaşında bir kadının telefonu bu: acele etme, yavaş oku.",
  phone: "Komodinin üstünde, şarjda bulundu. Yazı boyutu en büyükte. Dört haneli PIN ile kilitli.",
  pinHints: [
    "Ege'ye göre babaannesi bütün şifrelerini evlendiği yılın tersinden yaparmış. Evlilik yılını dosyadaki yıldönümünden hesapla.",
    "50. evlilik yıldönümü 2018'deydi, yani evlilik yılı 1968. Tersten: 8691.",
  ],
  date: 'Çarşamba, 20 Ekim', dateShort: 'Çar 20 Ekim', clock: '08:40', battery: 64,
  rain: true, wifi: 'TunaliKonak', device: 'Nova 6',
  weather: { temp: '9°', place: 'Edirne, yağmurlu', city: 'Edirne', now: 'Yağmurlu · Hissedilen 6°', desc: 'Öğleden sonra hafifliyor', note: "Salı gecesi 01:00 ile 04:00 arası aralıksız yağmur. Meriç'te su seviyesi yükseldi." },
  lock: [
    ['Ege 💙 (11)', 'babaanne açsana ne olur', '08:12'],
    ['İnsülinim', 'Günlük rapor hazır: 2 doz kaydedildi', '07:00', 'mail'],
    ['Vildan (üst kat)', 'abla iyi misin ışığın yanıyor', '02:20'],
    ['Edirne 2. Noterliği', '20.10.2027 09:30 randevunuzu hatırlatırız.', 'Dün 18:00', 'sms'],
  ],
  question: "Nermin Hanım'ın ölümünden kim sorumlu?",
  room: 'Sorgu odası · Edirne Emniyet · 14:30',
  victim: {
    name: 'Nermin Tunalı',
    age: 81,
    job: 'Emekli tarih öğretmeni',
    facts: [
      ['Adres', 'Kaleiçi, Maarif Cad. No:19, Edirne (iki katlı tarihi konak)'],
      ['Bulunduğu', '20 Ekim 07:05, yatak odasında, bakıcısı tarafından'],
      ['Eşi', "Kemal Tunalı (vefat 2019). 50. evlilik yıldönümlerini 2018 yazında Selimiye'nin karşısında kutladılar."],
      ['Torununun ifadesi', "\"Babaannem bütün şifrelerini evlendikleri yılın tersinden yapardı. 'Kimse akıl etmez' derdi.\""],
      ['Sağlık', 'Tip 2 diyabet, akşamları insülin. Romatizma: sol elini zor kullanıyor.'],
    ],
    reportTitle: 'Adli tıp ön raporu',
    coroner: "Ölüm saati 02:00 ile 04:00 arası. Ağır hipoglisemi bulguları. Karında iki enjeksiyon izi: akşam dozu sağ tarafta, olağan yerinde; ikincisi sol alt karında, yeni. Nermin Hanım iğnesini hep sağ eliyle sağ tarafa yapardı.",
    pin: '8691',
    lockType: 'pin',
  },
  suspects: [
    { id: 'songul', name: 'Songül Ay', role: 'Yatılı bakıcı, iki yıldır yanında', note: "Cesedi o buldu. Gece 23:00'te yattığını, sabaha kadar uyuduğunu söylüyor. Yeni vasiyette konak ona kalıyor.", color: '#7A5BA8' },
    { id: 'levent', name: 'Levent Tunalı', role: "Oğlu, İstanbul'da yaşıyor", note: "İşleri batmış, borç içinde. Salı akşamı habersiz geldi, annesiyle bağırarak tartıştı: \"Ölmeden şu evi sat.\" Komşular duymuş.", color: '#3F6FA8' },
    { id: 'cemil', name: 'Cemil Özbay', role: 'Komşu, butik otel sahibi', note: "Konağı otel yapmak için aylardır teklif veriyor. Salı gecesi 22:34'te arabası kapının önündeydi.", color: '#A8763F' },
    { id: 'dilek', name: 'Dilek Saran', role: 'Evde bakım hemşiresi', note: "İnsülin dozunu pazartesi o değiştirdi. Songül \"hemşire dozu yanlış ayarlamış olabilir\" diyor.", color: '#4F9A8A' },
  ],
};

export const EVIDENCE = {
  will_photo:     { title: "Yeni vasiyetname: konak Songül Ay'a", time: '5 Eki 11:20', note: "İki hafta önce değiştirilmiş vasiyet. Lehtar: Songül Ay.", app: 'Galeri', key: true },
  notary_appt:    { title: 'Noter: 5 Ekim randevusu, iletişim 0543 612 21 08', time: '1 Eki 16:02', note: "Vasiyet randevusunu alan telefon numarası Nermin Hanım'ın değil.", app: 'E-posta', key: true },
  phone_list:     { title: 'Not: "Songül kızım 0543 612 21 08"', time: '—', note: "Noter randevusunu alan numara Songül'ün.", app: 'Notlar' },
  hidden_calls:   { title: "Levent'in cevapsız aramaları: arama kaydında yoklar", time: '17 Eki 20:05', note: "Arama geçmişinde Levent hiç yok ama bildirim geçmişinde beş cevapsız arama duruyor. Biri kayıtları silmiş.", app: 'Ayarlar', key: true },
  levent_plea:    { title: 'Levent: "anne üç haftadır arıyorum, neden açmıyorsun"', time: '14 Eki 21:30', note: "Levent arıyordu. Nermin Hanım ise Ege'ye \"oğlum beni aramıyor artık\" yazmış.", app: 'Sohbet' },
  revert_appt:    { title: 'Noter: 20 Ekim 09:30, "vasiyetnamenin iptali"', time: '19 Eki 11:40', note: "Nermin Hanım vasiyeti ertesi sabah geri alacaktı.", app: 'E-posta', key: true },
  songul_knew:    { title: 'Songül\'ün silinen mesajı: "çarşamba noter randevusu neymiş??"', time: '19 Eki 18:12', note: "Songül randevuyu biliyordu. Mesajı gece silmiş; bildirim geçmişinde duruyor.", app: 'Ayarlar', key: true },
  voice_night:    { title: 'Gönderilmemiş sesli mesaj, 02:11', time: '20 Eki 02:11', note: "Nermin Hanım 02:11'de uyanık. Odada Songül var ve \"bir doz daha\" diyor.", app: 'Ses Kaydedici', key: true },
  insulin_report: { title: "İnsülinim: 02:14'te 40 ünite", time: '20 Eki 02:14', note: "Akşam dozu 21:02'de 14 ünite. Gece 02:14'te 40 ünite daha: neredeyse üç katı.", app: 'E-posta', key: true },
  nurse_rule:     { title: 'Hemşire Dilek: "gece ek doz kesinlikle yok"', time: '18 Eki 10:15', note: "Yazılı talimat: ölçüm yüksek olsa bile gece ek doz yapılmayacak, önce hemşire aranacak.", app: 'Sohbet', key: true },
  glucose_last:   { title: 'Songül: "şeker 148, iğne yapıldı 14 ünite ✓"', time: '19 Eki 21:03', note: "Akşam şekeri normal. Gece ölçüm yapıldığına dair hiçbir kayıt yok.", app: 'Sohbet' },
  levent_fight:   { title: 'Nermin, Ege\'ye: "levent geldi, evi sat diye bağırdı"', time: '19 Eki 21:40', note: "Tartışma gerçek. Ama Levent 21:30'da kapıyı çarpıp gitmiş.", app: 'Sohbet' },
  levent_story:   { title: "Levent'in hikâyesi: gece otobüsü, Silivri", time: '20 Eki 01:58', note: "Ölüm saatinde Levent İstanbul yolunda, Edirne'den 170 km uzakta.", app: 'Kare', alibi: 'levent' },
  cemil_offer:    { title: 'Cemil: "son teklifim 18 milyon"', time: '16 Eki 12:00', note: "Baskı yapıyor. Ama evin anahtarı da insüline erişimi de yok.", app: 'E-posta' },
  cemil_car:      { title: "Fotoğraf: Cemil'in arabası kapıda, 22:34", time: '19 Eki 22:34', note: "Gece kapıda bir araba. Ölüm saatinden üç buçuk saat önce.", app: 'Galeri' },
  dilek_dose:     { title: 'Hemşire Dilek: "dozu 12\'den 14\'e çıkardım"', time: '18 Eki 10:12', note: "Küçük ve yazılı bir değişiklik. 40 üniteyle bir ilgisi yok.", app: 'Sohbet' },
  pen_setup:      { title: 'Ege: "kalemi telefonuna bağladım, her doz kaydediliyor"', time: '13 Eki 20:20', note: "Bir haftadır kalem her dozu saatiyle telefona yazıyor. Songül'ün bundan haberi yok.", app: 'Sohbet' },
};

export const HINTS = [
  'Şifre dört haneli bir yıl, tersten yazılmış. 50. evlilik yıldönümü hangi yıldaydı?',
  "Ege'yle konuşmayı baştan oku. İnsülin kalemi hakkında ne söylüyor?",
  "Levent \"her hafta aradım\" diyor ama arama geçmişinde yok. Ayarlar > Bildirimler'e bak.",
  "Vasiyet randevusunu alan numara kimin? Notlar'da bir numara listesi var.",
  "Songül'ün sohbetinde silinmiş bir mesaj var. Ne zaman ve neden silinmiş olabilir?",
  "Gece 02:11'de bir ses kaydı başlamış. Ses Kaydedici'ye bak.",
  "Bakım grubundaki hemşire talimatını ve akşam ölçümünü oku. Gece ek doza gerek var mıydı?",
];

export const CHATS = [
  {
    id: 'ege', name: 'Ege 💙', initials: 'E', color: '#3F6FA8', last: '08:12', unread: 11,
    status: 'çevrimiçi',
    days: [
      { day: '13 Ekim', msgs: [
        ['them', 'babaanne kalemi telefonuna bağladım 💙', '20:18'],
        ['them', 'artık her doz saatiyle kaydediliyor, ben de istanbul\'dan görüyorum', '20:20', { ev: 'pen_setup' }],
        ['me', 'Aferin benim akıllı kuzuma. Ben bu işlerden anlamam ama sen anlarsın.', '20:31'],
      ]},
      { day: '15 Ekim', msgs: [
        ['me', "Ege'm, Levent beni hiç aramıyor artık. Üç hafta oldu.", '19:02'],
        ['them', 'babaanne o seni arıyormuş?? bana söyledi, hiç açmıyormuşsun', '19:10'],
        ['me', 'Telefon hep yanımda kızım. Çalmadı.', '19:12'],
        ['them', 'çok garip. songül abla telefonu kurcalıyor mu', '19:13'],
        ['me', 'Yok canım. Songül olmasa ben ne yaparım.', '19:20'],
      ]},
      { day: '18 Ekim', msgs: [
        ['me', 'Ege\'m bir şey düşünüyorum. Vasiyeti geri alacağım. Dedenin evi sizin.', '21:05'],
        ['them', 'babaanne 😭', '21:06'],
        ['them', 'ben sana noterden randevu alayım mı', '21:06'],
        ['me', "Al kuzum. Songül'e söyleme şimdilik, kırılmasın.", '21:10'],
      ]},
      { day: '19 Ekim', msgs: [
        ['them', 'randevu tamam! yarın 09:30. mailine geldi', '11:42'],
        ['me', 'Levent geldi. Bağırdı. Evi sat diyor, borcu varmış. Kapıyı çarpıp gitti.', '21:40', { ev: 'levent_fight' }],
        ['them', 'babaanne üzülme ne olur', '21:44'],
        ['them', 'yarın noterden sonra ararım seni', '21:44'],
        ['me', 'Kalbim biraz sıkışıyor. Songül iğnemi yaptı, yatıyorum. Seni çok seviyorum.', '22:02'],
      ]},
      { day: '20 Ekim', msgs: [
        ['them', 'babaanne??', '07:40'],
        ['them', 'uygulamada 02:14 diye bi doz yazıyor 40 ünite?? bu ne', '07:41'],
        ['them', 'songül abla telefonu açmıyor', '08:05'],
        ['them', 'babaanne açsana ne olur', '08:12'],
      ]},
    ],
  },
  {
    id: 'levent', name: 'Levent (oğlum)', initials: 'L', color: '#3F6FA8', last: '08:20', unread: 7,
    status: 'son görülme 08:21',
    days: [
      { day: '28 Eylül', msgs: [
        ['them', 'anne aradım açmadın', '18:52'],
      ]},
      { day: '6 Ekim', msgs: [
        ['them', 'anne noterde ne işin vardı? mahallede konuşuyorlar', '13:15'],
      ]},
      { day: '14 Ekim', msgs: [
        ['them', 'anne üç haftadır arıyorum, neden açmıyorsun', '21:30', { ev: 'levent_plea' }],
        ['them', 'bir şey mi yaptım', '21:31'],
      ]},
      { day: '19 Ekim', msgs: [
        ['them', 'otobüse bindim. bağırdığım için özür dilerim anne', '23:05'],
        ['them', 'ege söyledi, yarın notere ben de gelirim. evi satmayalım, haklısın', '23:06'],
      ]},
      { day: '20 Ekim', msgs: [
        ['them', 'anne ege aradı. ne oluyor', '08:20'],
      ]},
    ],
  },
  {
    id: 'songul', name: 'Songül kızım', initials: 'S', color: '#7A5BA8', last: 'Dün 18:20', unread: 0,
    status: 'son görülme 07:58',
    days: [
      { day: '5 Ekim', msgs: [
        ['them', 'Taksi kapıda Nermin Hanım, kimliğinizi çantaya koydum', '10:05'],
        ['me', 'Geliyorum kızım.', '10:07'],
      ]},
      { day: '12 Ekim', msgs: [
        ['them', 'pazardayım, ayva aldım tatlı yaparım akşama', '11:20'],
        ['me', 'Sen olmasan ne yaparım.', '11:31'],
      ]},
      { day: '19 Ekim', msgs: [
        ['them', 'Bu mesaj silindi', '18:12', { deleted: true }],
        ['them', 'eczaneden kalem iğnesi aldım geliyorum', '18:20'],
      ]},
    ],
  },
  {
    id: 'bakim', name: 'Nermin Hanım Bakım 🌿', initials: 'NB', color: '#4F9A8A', last: '08:31', unread: 3, group: true,
    status: 'Dilek Hemşire, Songül, Ege, Sen',
    days: [
      { day: '18 Ekim', msgs: [
        ['Dilek Hemşire', "Ölçümler son bir haftadır yüksek. Akşam dozunu 12'den 14 üniteye çıkardım.", '10:12', { ev: 'dilek_dose' }],
        ['Dilek Hemşire', "Önemli: Gece kesinlikle ek doz yapılmayacak. Ölçüm yüksek bile olsa önce beni arayın. 70'in altına düşerse meyve suyu.", '10:15', { ev: 'nurse_rule' }],
        ['Songül', 'Tamam hemşire hanım 👍', '10:20'],
        ['Ege', 'teşekkürler dilek hanım 💙', '10:24'],
      ]},
      { day: '19 Ekim', msgs: [
        ['Songül', 'Şeker 148, iğne yapıldı 14 ünite sağ taraf ✓', '21:03', { ev: 'glucose_last' }],
        ['Dilek Hemşire', 'Güzel 👍 Yarın sabah 08:00 açlık ölçümü.', '21:20'],
      ]},
      { day: '20 Ekim', msgs: [
        ['Dilek Hemşire', 'Songül Hanım açlık değeri?', '08:02'],
        ['Songül', 'Dilek Hanım, Nermin Hanım vefat etti', '08:30'],
        ['Ege', '?????', '08:31'],
      ]},
    ],
  },
  {
    id: 'vildan', name: 'Vildan (üst kat)', initials: 'V', color: '#B8695B', last: '02:21', unread: 2,
    status: 'son görülme 07:30',
    days: [
      { day: '17 Ekim', msgs: [
        ['them', 'abla ayva reçeli yaptım getiriyorum', '16:40'],
        ['me', "Zahmet etme Vildan'cığım. Gel bir kahve iç.", '16:52'],
      ]},
      { day: '20 Ekim', msgs: [
        ['them', 'abla iyi misin ışığın yanıyor', '02:20'],
        ['them', "songül'ün odasının ışığı da yanık, bi şey mi oldu", '02:21'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Ege 💙', type: 'missed', time: '08:10', day: 'Bugün' },
  { name: 'Ege 💙', type: 'missed', time: '07:44', day: 'Bugün' },
  { name: 'Ege 💙', type: 'out', time: '22:05', day: 'Dün', dur: '4 dk' },
  { name: 'Edirne 2. Noterliği', type: 'in', time: '11:30', day: 'Dün', dur: '3 dk' },
  { name: 'Dilek Hemşire', type: 'in', time: '10:05', day: '18 Eki', dur: '6 dk' },
  { name: 'Vildan (üst kat)', type: 'in', time: '16:35', day: '17 Eki', dur: '2 dk' },
  { name: 'Songül kızım', type: 'in', time: '11:18', day: '12 Eki', dur: '1 dk' },
  { name: 'Ege 💙', type: 'in', time: '19:15', day: '15 Eki', dur: '18 dk' },
];

export const MAILS = [
  {
    id: 'm1', from: 'İnsülinim', addr: 'rapor@insulinim.app', subject: 'Günlük doz raporu · 20 Ekim', time: '07:00', date: '20 Eki', unread: true, ev: 'insulin_report',
    body: [
      'Kalem: NovoKalem · Kullanıcı: Nermin Tunalı',
      '19 Eki 21:02 · 14 ünite',
      '20 Eki 02:14 · 40 ünite ⚠ Olağan dışı yüksek doz',
      'Son 24 saatte kalemde başka işlem yok.',
      'Bu rapor ege.tunali@posta.com ile de paylaşılmaktadır.',
    ],
  },
  {
    id: 'm2', from: 'Edirne 2. Noterliği', addr: 'randevu@edirne2noter.org', subject: 'Randevu onayı · 20.10.2027', time: '11:40', date: '19 Eki', unread: false, ev: 'revert_appt',
    body: [
      'Sayın Nermin Tunalı,',
      'Randevunuz oluşturulmuştur: 20.10.2027 Çarşamba, 09:30.',
      'İşlem: Vasiyetnamenin iptali ve yeni vasiyetname düzenlenmesi.',
      'İletişim: ege.tunali@posta.com',
      'Lütfen nüfus cüzdanınızla gelin.',
    ],
  },
  {
    id: 'm3', from: 'Edirne 2. Noterliği', addr: 'randevu@edirne2noter.org', subject: 'Randevu onayı · 05.10.2027', time: '16:02', date: '1 Eki', unread: false, ev: 'notary_appt',
    body: [
      'Sayın Nermin Tunalı,',
      'Randevunuz oluşturulmuştur: 05.10.2027 Salı, 10:30.',
      'İşlem: Vasiyetname düzenlenmesi (resmî şekilde).',
      'Randevuyu oluşturan iletişim numarası: 0543 612 21 08',
    ],
  },
  {
    id: 'm4', from: 'Cemil Özbay', addr: 'cemil@ozbaykonak.com', subject: 'Son teklifim', time: '12:00', date: '16 Eki', unread: false, ev: 'cemil_offer',
    body: [
      'Nermin Hanımefendi,',
      'Konak için son teklifim 18 milyon liradır. Bu, piyasanın çok üstünde.',
      'Belediyede tescilli yapılarla ilgili yeni bir düzenleme konuşuluyor. Çıkarsa bu evin değeri yarıya düşer, bunu bilmenizi isterim.',
      'Cevabınızı bekliyorum. Saygılarımla.',
    ],
  },
  {
    id: 'm5', from: 'Trakya Üniv. Hastanesi', addr: 'randevu@trakya.edu.tr', subject: 'Kontrol randevusu hatırlatma', time: '09:00', date: '11 Eki', unread: false,
    body: ['Endokrinoloji polikliniği kontrol randevunuz 2 Kasım 2027, 10:15.'],
  },
];

export const SMS = [
  { from: 'Edirne 2. Noterliği', text: '20.10.2027 09:30 randevunuzu hatırlatırız. Nüfus cüzdanınızı unutmayınız.', time: '19 Eki 18:00' },
  { from: 'Ziraat Bankası', text: 'Emekli maaşınız hesabınıza yatırılmıştır.', time: '17 Eki' },
  { from: 'Şifa Eczanesi', text: 'İnsülin kalem iğneleriniz hazırdır.', time: '19 Eki 15:10' },
];

export const NOTES = [
  { id: 'n1', title: 'Telefon numaraları', date: '—', body: "(Ege yazdı)\nEge 0535 208 44 19\nLevent 0533 771 40 12\nSongül kızım 0543 612 21 08\nDilek hemşire 0542 390 17 65\nVildan üst kat 0544 118 63 02", ev: 'phone_list' },
  { id: 'n2', title: 'İlaçlar', date: '18 Eki', body: "Sabah: tansiyon 1 tane\nAkşam 21:00: insülin, 14 ünite (Songül yapar)\nGECE EK DOZ YOK (Dilek Hanım)\nŞeker 70'in altı: meyve suyu" },
  { id: 'n3', title: "Kemal'e", date: '12 Eki', body: "Ayvalar sarardı bugün. Sen olsan reçel yapardık, sen karıştırırdın ben şikâyet ederdim.\nLevent aramıyor. Ege büyüdü.\nEvimizi kimseye bırakmam dedim ya, bilmiyorum Kemal. Kafam karışık." },
];

export const PHOTOS = [
  { id: 'p_will', art: 'doc|VASİYETNAME · Lehtar: Songül Ay · 05.10.2027', date: '5 Eki 2027', time: '11:20', file: 'IMG_20271005_112012.jpg', cam: 'Arka kamera', size: '2,3 MB', loc: 'Edirne 2. Noterliği', ev: 'will_photo' },
  { id: 'p_cemil', art: 'car|22 AFC 418|night|#2B2B2B', date: '19 Eki 2027', time: '22:34', file: 'IMG_20271019_223401.jpg', cam: 'Arka kamera', size: '1,8 MB', loc: 'Maarif Cad. No:19 önü', ev: 'cemil_car' },
  { id: 'p_pen', art: 'bottle|NovoKalem·14 ünite', date: '13 Eki 2027', time: '20:15', file: 'IMG_20271013_201530.jpg', cam: 'Arka kamera', size: '2,0 MB', loc: 'Kaleiçi, Edirne' },
  { id: 'p_quince', art: 'cafe|ayva tatlısı · songül yaptı|day', date: '12 Eki 2027', time: '20:40', file: 'IMG_20271012_204011.jpg', cam: 'Arka kamera', size: '2,4 MB', loc: 'Kaleiçi, Edirne' },
  { id: 'p_family', art: 'group|Bayram 2026 · Levent, Ege, ben|day', date: '9 Haz 2026', time: '13:05', file: 'IMG_20260609_130512.jpg', cam: 'Arka kamera', size: '3,3 MB', loc: 'Kaleiçi, Edirne' },
  { id: 'p_kemal', art: 'portrait|Kemal · 50. yılımız · 1968–2018|dusk|#4A5A6A', date: '14 Tem 2018', time: '19:50', file: 'IMG_20180714_195002.jpg', cam: 'Arka kamera', size: '2,9 MB', loc: 'Selimiye Camii, Edirne' },
  { id: 'p_house', art: 'building|MAARİF CD. 19|rain', date: '2 Eki 2027', time: '16:10', file: 'IMG_20271002_161044.jpg', cam: 'Arka kamera', size: '3,0 MB', loc: 'Kaleiçi, Edirne' },
];

export const KARE = {
  me: { user: 'nermin.ogretmen', name: 'Nermin Tunalı', bio: 'Emekli tarih öğretmeni\nEdirne 🌷', posts: 3, followers: '41', following: 12 },
  stories: [
    { user: 'leventtunali', color: '#3F6FA8', art: 'street|SİLİVRİ DİNLENME TESİSİ|night', time: '7 sa', caption: 'annem haklıydı. her şeyi baştan konuşacağız', meta: 'Silivri · Çar 01:58', ev: 'levent_story' },
    { user: 'ege.tunali', color: '#5B8FC9', art: 'portrait|babaanneme 💙|day|#3F6FA8', time: '2 g', caption: 'dünyanın en inatçı tarih öğretmeni', meta: 'Galeriden · 1 hafta önce çekildi' },
  ],
  feed: [
    { user: 'ozbaykonakotel', color: '#A8763F', art: 'building|ÖZBAY KONAK OTEL|dusk', loc: 'Kaleiçi, Edirne', likes: '318', caption: "Kaleiçi'ndeki ikinci konağımız için geri sayım ✨", time: '4 gün önce', comments: [['vildan.k', 'hangi konak?']] },
    { user: 'ege.tunali', color: '#5B8FC9', art: 'group|bayram · babaannem, babam, ben|day', loc: 'Edirne', likes: '92', caption: 'en sevdiğim ev', time: 'Haziran', comments: [['nermin.ogretmen', 'Kuzum ❤️']] },
  ],
  myGrid: ['building|MAARİF CD. 19|rain', 'portrait|Kemal|dusk|#4A5A6A', 'cafe||day'],
};

export const VOICE = {
  name: "Ege'ye sesli mesaj (gönderilmedi)",
  date: '20 Eki 2027, 02:11',
  dur: 82,
  ev: 'voice_night',
  lines: [
    [1, '[yağmur, pencere camı]', 'sfx'],
    [4, "Nermin: Ege'm... Uyuyamadım kuzum. Kalbim çarpıyor biraz.", 'v1'],
    [12, 'Nermin: Yarın dokuz buçukta notere gidiyoruz. Dedenin evi sizin. Söz.', 'v1'],
    [21, '[kapı gıcırdıyor]', 'sfx'],
    [24, 'Nermin: Songül? Kızım, saat kaç?', 'v1'],
    [29, 'Songül: Şekeriniz yükselmiş Nermin Hanım. Bir doz daha yapacağım.', 'v2'],
    [37, 'Nermin: Ölçmedin ki... Akşam yaptın ya iğnemi.', 'v1'],
    [44, 'Songül: Ölçtüm. Siz uyurken ölçtüm. Sol tarafı açın, sağ taraf morarmış.', 'v2'],
    [53, 'Nermin: Dilek Hanım gece olmaz dedi...', 'v1'],
    [59, 'Songül: Dilek Hanım burada mı? Ben buradayım. İki yıldır ben buradayım.', 'v2'],
    [68, '[örtü hışırtısı]', 'sfx'],
    [74, '[telefon yastığa düşüyor]', 'sfx'],
    [80, '[kayıt kesiliyor]', 'sfx'],
  ],
};

export const VOICE_OTHERS = [["Ege'ye sesli mesaj", '15 Eki 2027 · 19:30', 41], ['Kayıt 002', '3 Eki 2027 · 09:12', 6]];

export const NOTIF_HISTORY = [
  { app: 'Sohbet', who: 'Ege 💙', text: 'babaanne açsana ne olur', time: 'Çar 08:12' },
  { app: 'E-posta', who: 'İnsülinim', text: 'Günlük doz raporu · 20 Ekim', time: 'Çar 07:00' },
  { app: 'Sohbet', who: 'Vildan (üst kat)', text: 'abla iyi misin ışığın yanıyor', time: 'Çar 02:20' },
  { app: 'İnsülinim', who: 'NovoKalem', text: 'Doz kaydedildi: 40 ünite', time: 'Çar 02:14' },
  { app: 'Sohbet', who: 'Songül kızım', text: 'çarşamba noter randevusu neymiş?? noterden mesaj gelmiş telefonunuza', time: 'Sal 18:12', key: true, ev: 'songul_knew' },
  { app: 'Mesajlar', who: 'Edirne 2. Noterliği', text: '20.10.2027 09:30 randevunuzu hatırlatırız.', time: 'Sal 18:00' },
  { app: 'Telefon', who: 'Levent (oğlum)', text: 'Cevapsız arama', time: '17 Eki 20:05', key: true, ev: 'hidden_calls' },
  { app: 'Telefon', who: 'Levent (oğlum)', text: 'Cevapsız arama', time: '14 Eki 21:28', key: true, ev: 'hidden_calls' },
  { app: 'İnsülinim', who: 'NovoKalem', text: 'Kalem telefona bağlandı. Dozlar otomatik kaydedilecek.', time: '13 Eki 20:16' },
  { app: 'Telefon', who: 'Levent (oğlum)', text: 'Cevapsız arama', time: '9 Eki 19:40' },
  { app: 'Telefon', who: 'Levent (oğlum)', text: 'Cevapsız arama', time: '2 Eki 20:15' },
  { app: 'Telefon', who: 'Levent (oğlum)', text: 'Cevapsız arama', time: '28 Eyl 18:50' },
];

export const CONTACTS = [['Ege 💙', '#3F6FA8'], ['Levent (oğlum)', '#2F5F98'], ['Songül kızım', '#7A5BA8'], ['Dilek Hemşire', '#4F9A8A'], ['Vildan (üst kat)', '#B8695B'], ['Edirne 2. Noterliği', '#6F7A66']];

export const PAIRS = [
  [['notary_appt', 'phone_list'], "Vasiyet randevusu Songül'ün telefon numarasıyla alınmış."],
  [['hidden_calls', 'levent_plea'], "Levent haftalardır arıyordu. Aramalar Nermin Hanım görmeden kayıttan silinmiş."],
  [['songul_knew', 'revert_appt'], "Songül ertesi sabahki noter randevusunu biliyordu. Vasiyet o sabah iptal edilecekti."],
  [['voice_night', 'insulin_report'], "02:11'de Songül odada \"bir doz daha\" diyor; 02:14'te kalem 40 ünite kaydediyor."],
  [['nurse_rule', 'glucose_last'], "Akşam şekeri 148'di ve hemşire gece ek dozu yasaklamıştı. 40 ünite için hiçbir sebep yok."],
];

export const TIMELINE = [
  ['19 Eki 21:02', 'Akşam insülin dozu: 14 ünite', false],
  ['20 Eki 02:00', 'Adli tıp: ölüm saati 02:00 – 04:00', true],
  ['20 Eki 07:05', 'Songül Ay cesedi buluyor', false],
  ['20 Eki 09:30', 'Noter randevusu (gidilemedi)', false],
];

export const TIPS = {
  p_will: "5 Ekim. Bu randevuyu kim almış?",
  p_cemil: '22:34. Gece kapıda bir araba. Adli tıp ölüm saatini 02:00 sonrası diyor.',
  voice: "02:11. Songül'e göre bu saatte evdeki herkes uyuyordu.",
  notif: "Levent'in aramaları burada var, arama geçmişinde yok. Bir de Salı 18:12'de silinen bir mesaj.",
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 30, title: 'Edirne', text: "Kaleiçi'nin tarihi konaklarından Tunalı Konağı'nın sahibi emekli öğretmen Nermin Tunalı hayatını kaybetti. Konağın bakıcısına kaldığı mahallede konuşuluyor." },
  { id: 'ege1', kind: 'msg', chat: 'ege', after: 70, texts: ['bu telefona polis mi bakıyor?', 'ben ege, torunuyum', 'lütfen o 02:14 dozuna bakın. babaannem kendi kendine gece iğne yapamaz, sol eli tutmuyor'] },
  { id: 'r_levent', kind: 'radio', ev: 'levent_story', text: "Komiser Aylin: Otobüs firması doğruladı, Levent 23:00 otobüsündeymiş, Silivri molası 01:50. Bağıran oğul en kolay cevaptı. Ben kolay cevapları sevmem." },
  { id: 'levent1', kind: 'msg', chat: 'levent', ev: 'hidden_calls', texts: ['bu telefon sizdeyse söyleyeyim', 'ben annemi her hafta aradım. bir kere açmadı', 'kayıtlarıma bakabilirsiniz, ne isterseniz'] },
  { id: 'songul1', kind: 'msg', chat: 'songul', count: 7, texts: ['telefonu size vermişler dediler', 'Nermin Hanım son günlerde çok karışık yazıyordu, her şeyi birbirine karıştırıyordu', 'mesajlarına çok güvenmeyin. Allah rahmet eylesin'] },
  { id: 'r_voice', kind: 'radio', ev: 'voice_night', text: "Komiser Aylin: Kaydı dinledim. İki kere. Songül'ü çağırıyorum; kapıda şemsiyesiyle bekliyormuş zaten. Sanki çağrılmayı bekliyormuş." },
];

export const ACCUSE = {
  who: [
    { id: 'songul', label: 'Songül Ay' },
    { id: 'levent', label: 'Levent Tunalı' },
    { id: 'cemil', label: 'Cemil Özbay' },
    { id: 'dilek', label: 'Dilek Saran' },
    { id: 'accident', label: 'Kimse, doğal ölüm' },
  ],
  why: [
    { id: 'will', label: 'Vasiyet ve konak: ertesi sabah geri alınacaktı' },
    { id: 'debt', label: 'Borç, evin satılması' },
    { id: 'hotel', label: 'Konağı otel yapmak' },
    { id: 'mistake', label: 'İhmal, yanlış ayarlanan doz' },
  ],
  answer: { who: 'songul', why: 'will' },
  claims: [
    { text: "Vasiyeti Nermin Hanım kendisi istedi. Randevuyu da o aldı. Ben sadece taksiyi çağırdım.", ok: ['notary_appt', 'phone_list'], reply: "Telefondan anlamıyordu, ben yardım ettim. Yardım etmek de mi suç oldu şimdi?" },
    { text: "Oğlu aylardır aramıyordu. Kadıncağız yapayalnızdı. Bir tek ben vardım.", ok: ['hidden_calls', 'levent_plea'], reply: "Arayınca ağlıyordu... Üzülmesin diye sessize aldım. Sonra sildim. Onun iyiliği içindi." },
    { text: "Çarşamba noter randevusundan haberim yoktu. Olsa ne olacak, onun hakkı.", ok: ['songul_knew', 'revert_appt'], reply: "Telefonuna bir mesaj düştü, sordum, evet. Bana söylemedi. İki yıl baktım, bana söylemedi." },
    { text: "O gece 23:00'te yattım. Sabah 07:00'ye kadar odasına girmedim.", ok: ['voice_night', 'insulin_report'], reply: "...Girdim. Sesini duydum, terlemişti. Şekeri yükselmiş gibiydi." },
    { text: "Şekeri yükselmişti, ölçtüm. Hemşire hanımın dediği gibi bir doz yaptım, o kadar.", ok: ['nurse_rule', 'glucose_last'], reply: "Kırk ünite. Ben yaptım. İki yıl gece kalktım, üstünü örttüm, elini tuttum. Oğlu bir kere gelmedi. Bir telefonla hepsini geri alacaktı, sabah dokuz buçukta. Ben sadece... sabah olmasın istedim." },
  ],
};

export const ENDING = {
  title: "Songül Ay saat 16:05'te tutuklandı.",
  paras: [
    "Uzun süre pencereden dışarı baktı. Sonra anlattı, sesini hiç yükseltmeden.",
    "İki yıl önce bir ilanla gelmişti. Nermin Hanım'ın yalnızlığını herkesten iyi biliyordu. Levent'in aramalarını önce sessize aldı, sonra kayıttan sildi. Vasiyet randevusunu kendi telefonundan aldı, taksiyi de kendisi çağırdı.",
    "Salı akşamı 18:00'de kilit ekranına noterin hatırlatması düştü. Songül sordu, cevap alamadı, mesajını sildi. Gece 02:11'de odaya girdi. Ege'nin bir hafta önce telefona bağladığı kalemin her dozu kaydettiğini bilmiyordu.",
    "Vasiyet iptal edildi. Konak Levent'le Ege'ye kaldı. Ege, babaannesinin gönderilmemiş sesli mesajını \"Dedenin evi sizin. Söz.\" kısmına kadar dinledi. Gerisini hiç dinlemedi.",
  ],
  art: 'building|MAARİF CD. 19|rain',
  credit: 'Tunalı Konağı, Kaleiçi',
  motive: "Songül'ü doğru buldun ama sebebi yanlış kurdun. Avukatı \"yorgun bir bakıcının dozu karıştırması\" dedi; dosya taksirle ölüme döndü.",
  weak: "Songül'ün ifadesindeki yalanları çürütemedin. Ağladı, \"iki yıl baktım\" dedi. Savcı ikna oldu.",
  wrong: {
    levent: "Levent gözaltına alındı. Ama otobüs firmasının kayıtları ve Silivri'deki mola onu ölüm saatinde 170 kilometre uzakta gösteriyordu. Ertesi sabah, annesinin cenazesinde serbest bırakıldı.",
    cemil: "Cemil o gece posta kutusuna teklif zarfını bırakıp otelinin resepsiyonuna döndü; kameralar sabaha kadar oradaydı. Ne anahtarı vardı ne de insüline erişimi.",
    dilek: "Dilek Hanım'ın doz değişikliği yazılı ve doğruydu. Gece ek doz yapılmamasını da yazan oydu. Gözaltından çıkınca ilk Ege'yi aradı; uzun süre telefonu kapatamadı.",
    accident: "Dosya doğal ölüm diye kapandı. Konak Songül Ay'a kaldı. Ege kalemin raporunu üç kurumda daha anlattı; kimse dinlemedi.",
  },
};
