// Bölüm 28: "Tanık". Vaka verisi.

export const META = { title: 'Tanık', place: 'Tophane, Bursa', season: 3 };

export const CASE = {
  id: 28,
  fileNo: '2027/1211',
  owner: 'Recep Aydın',
  tagline: "Kenan Uslu davasının kilit tanığı, ifade vermesine iki gün kala sobadan zehirlendi. Öyle diyorlar.",
  briefing: [
    "Pazartesi 10:00, Anadolu 14. Ağır Ceza Mahkemesi. Gazeteci Selda Yurt'u öldürmekle yargılanan eski imar müdürü Kenan Uslu'nun davasında kilit tanık Recep Aydın dinlenecekti.",
    "27 Kasım, 09:40. Tophane, Bursa. Ev sahibi kira için kapıyı çalıyor, kömür kokusu alıyor, kapıyı kırıyor. Recep Aydın, 61 yaşında, sedirde ölü.",
    "Bursa itfaiyesi \"soba zehirlenmesi, bu kış altıncı\" diyor. Recep tehditler yüzünden İstanbul'dan buraya taşınmıştı. Adresini çok az kişi biliyordu.",
  ],
  radio: "Kenan Uslu'yu ben tutuklamıştım. Recep benim tanığımdı. Bursa'ya kendim geldim, dışarıdayım. Sen telefona bak; bu bir kaza değilse pazartesiye kadar bilmem lazım.",
  phone: "Sedirde, yastığın altında bulundu. Şarjı %22. Desen kilitli.",
  pinHints: [
    "Camdaki iz bir rakama benziyor. Kızının söylediği numarayı, izin en belirgin noktasından başlayarak çiz.",
    "Bir 7 çiz: üst sırada soldan sağa (1-2-3), sonra ortadan sol alta (5-7).",
  ],
  date: 'Cumartesi, 27 Kasım', dateShort: 'Cmt 27 Kasım', clock: '11:20', battery: 22,
  rain: false, wifi: 'Sonmez_Ev', device: 'Nova 5',
  weather: { temp: '-1°', place: 'Bursa, karlı', city: 'Bursa', now: 'Hafif kar · Hissedilen -5°', desc: 'Kar akşama kadar sürecek', note: "Cuma gecesi rüzgâr yoktu, hava durgundu. İtfaiyeye göre bacalar böyle gecelerde çekmez; ama bu evin bacası çekiyordu." },
  lock: [
    ['Esra (6)', 'baba ne olur aç', '10:15'],
    ['Esra', 'Cevapsız arama (5)', '10:12', 'phone'],
    ['Hayri Bey', 'kömür kokusu geliyor recep bey!!', '09:25'],
    ['GazAlarm', 'Dedektör çevrimdışı', '00:07', 'sms'],
  ],
  question: "Recep Aydın'ı kim öldürdü?",
  room: 'Sorgu odası · Bursa Emniyet · 18:10',
  victim: {
    name: 'Recep Aydın',
    age: 61,
    job: 'Emekli oto tamircisi, Kenan Uslu davasında tanık',
    facts: [
      ['Adres', 'Tophane Sk. No:14 zemin kat, Osmangazi, Bursa (kiracı, 8 aydır)'],
      ['Bulunduğu', '27 Kasım 09:40, oturma odasında, sedirde'],
      ['Ekrandaki iz', "Solaktı; telefonu sol eliyle tutup sol başparmağıyla açardı. Camda yağlı bir iz: üst sırada yatay bir çizgi, sağ üst köşeden sol alt köşeye inen bir çapraz. Sol üst köşedeki nokta en belirgin."],
      ['Kızının ifadesi', "\"Babam deseni hep eski dükkânının kapı numarası yapardı. Aydın Oto, Ataşehir Sanayi, 7 numara.\""],
    ],
    reportTitle: 'Adli tıp ön raporu',
    coroner: "Ölüm saati 27 Kasım 01:00 ile 04:00 arası. Karbonmonoksit zehirlenmesi. Kanda diazepam bulundu; Recep Aydın'a yazılmış böyle bir ilaç yok. Sobanın anahtarı kapalı konumda. Dolabın üst rafı boş, raf tozunda dikdörtgen bir iz var.",
    pin: '12357',
    lockType: 'pattern',
  },
  suspects: [
    { id: 'yavuz', name: 'Yavuz Kır', role: 'Kahvehane arkadaşı, "Erzurumlu inşaat ustası"', note: "İki haftadır mahallede. Recep'le okey oynuyordu, ona \"Yavuz Kara\" diye tanıtmış. Cuma akşamı kahvede ayrıldıklarını, evine hiç gitmediğini söylüyor.", color: '#8A6A4A' },
    { id: 'bulent', name: 'Bülent Uslu', role: "Kenan Uslu'nun kardeşi", note: "Haftalardır Recep'e ifadesini değiştirmesi için para teklif ediyor. En açık sebep onda.", color: '#3F5F8A' },
    { id: 'fikret', name: 'Fikret Yücel', role: "Recep'in eski çırağı", note: "Kendi ifadesinde \"o gece dükkânda kimse yoktu\" demişti; Recep'in tanıklığı onu yalancı çıkaracaktı. Cuma akşamı Bursa'ya gelip kahvede Recep'le kavga etti.", color: '#9A4A4A' },
    { id: 'hayri', name: 'Hayri Sönmez', role: 'Ev sahibi', note: "Cesedi o buldu. Üç aylık kira yüzünden Recep'le aralarında gerginlik vardı; soba ve baca onun sorumluluğunda. \"Kaza\" diyen ilk kişi o.", color: '#6F7A66' },
  ],
};

export const EVIDENCE = {
  protection_denied: { title: 'Emniyet: tanık koruma talebi reddedildi', time: '29 Kas 15:40', note: "Recep koruma istemiş, verilmemiş. Bursa adresi bu yazışmayla resmî kayda girmiş.", app: 'E-posta' },
  bulent_offer:   { title: 'Bülent: "rakamı sen söyle usta"', time: '22 Kas 22:10', note: "Rüşvet teklifi, sonra kızına dair bir tehdit. Bülent'in sebebi çok açık.", app: 'Sohbet' },
  fikret_fight:   { title: 'Fikret: "beni bu işe karıştırma recep"', time: '26 Kas 21:15', note: "Fikret'in de korkacak bir şeyi var: kendi yalan ifadesi. Kavgadan sonra İstanbul'a dönüyor.", app: 'Sohbet' },
  fikret_story:   { title: "Fikret'in hikâyesi: Osmangazi Köprüsü, 22:58", time: '26 Kas 22:58', note: "Fikret 22:58'de Bursa'dan 90 km uzakta. Recep 23:20'de ve 23:40'ta hâlâ yazıyor.", app: 'Kare', alibi: 'fikret' },
  landlord_angry: { title: 'Hayri: "15\'inde ya kira ya anahtar"', time: '17 Kas 11:05', note: "Ev sahibi Recep'i çıkarmak istiyor. Ama ölü bir kiracı kira ödemez.", app: 'Sohbet' },
  chimney_receipt: { title: 'Baca temizlik fişi: 20 Kasım, soba ve baca temizlendi', time: '20 Kas 14:12', note: "Baca üç hafta önce temizlenmiş. \"Tıkalı bacadan kaza\" hikâyesi tutmuyor.", app: 'Galeri', key: true },
  watch_note:     { title: 'Not: "gri doblo 34 RK 0712 üç gündür karşıda"', time: '19 Kas 23:12', note: "Biri Recep'in evini günlerdir gözlüyormuş. Recep polise de söylemiş.", app: 'Notlar', key: true },
  plate_photo:    { title: 'Fotoğraf: karşı kaldırımda gri Doblo, 34 RK 0712', time: '19 Kas 23:10', note: "Evi gözleyen araç. İstanbul plakalı.", app: 'Galeri', key: true },
  ride_msg:       { title: 'Recep: "yavuz abi beni hastaneye bıraktı, gri doblosu var"', time: '24 Kas 13:40', note: "Kahvede tanıştığı \"Erzurumlu\" Yavuz, evi gözleyen gri Doblo'yu kullanıyor. Tanışmadan önce de oradaymış.", app: 'Sohbet', key: true },
  table_photo:    { title: 'Fotoğraf: Recep\'in sofrasında iki bardak, 22:05', time: '26 Kas 22:05', note: "\"Yavuz abinin Erzurum çayı.\" Yavuz 22:05'te Recep'in evinde.", app: 'Galeri', key: true },
  kahve_left:     { title: 'Kahveci Nuri: "21:40\'ta yavuz\'la beraber çıktılar"', time: '27 Kas 10:34', note: "Kahvede ayrılmamışlar; birlikte Recep'in evine doğru yürümüşler.", app: 'Sohbet' },
  borrow_msg:     { title: 'Recep: "yavuz abinin şarjı bitmiş, benimkinden aradı"', time: '26 Kas 23:20', note: "Yavuz o gece Recep'in telefonuyla birini aramış. Arama geçmişinde öyle bir arama yok: silinmiş.", app: 'Sohbet', key: true },
  order_sms:      { title: '0532 400 77 07: "Pazartesiden önce bitecek."', time: '26 Kas 22:21', note: "Silinmiş bir SMS, bildirim geçmişinde duruyor. Yavuz'un aradığı numara cevap vermiş: emir bu.", app: 'Ayarlar', key: true },
  detector_off:   { title: 'GazAlarm: dedektörün pil bölmesi açıldı, 00:07', time: '27 Kas 00:07', note: "23:58'de CO normal. 00:07'de biri dedektörün pilini çıkarmış. Recep o saatte ilaçla uyuyordu.", app: 'Ayarlar', key: true },
  detector_setup: { title: 'Esra: "dedektör telefona bağlı, pilini sakın çıkarma"', time: '21 Kas 18:30', note: "Dedektör her olayı Recep'in telefonuna bildiriyordu.", app: 'Sohbet' },
  rehearsal:      { title: 'Ses kaydı: mahkeme provası', time: '25 Kas 21:30', note: "Recep'in asıl delili: fren hortumunun başındaki adamın fotoğrafı, dolabın üst rafında bir zarfta. Olay yerinde zarf yok.", app: 'Ses Kaydedici' },
};

export const HINTS = [
  'Desen bir rakam çiziyor. Kızının söylediği numarayı, izin en belirgin noktasından başlayarak çiz.',
  "Esra'yla son konuşmayı oku. O gece evde kim vardı?",
  "Galeri'deki fotoğrafların saatine ve içine bak. 22:05'te masada kaç bardak var?",
  "Notlar'da bir plaka var. Aynı arabadan başka bir sohbette söz ediliyor mu?",
  "Biri Recep'in telefonuyla bir yeri aramış ama arama geçmişinde yok. Cevap gelmiş miydi? Ayarlar > Bildirimler.",
  "Karbonmonoksit dedektörü telefona bağlıydı. Bildirim geçmişinde gece yarısından sonrasına bak.",
  "Ev sahibinin sohbetinde bacayla ilgili bir fiş var; Galeri'de de duruyor.",
];

export const CHATS = [
  {
    id: 'esra', name: 'Esra kızım', initials: 'E', color: '#B04A4A', last: '10:15', unread: 6,
    status: 'çevrimiçi',
    days: [
      { day: '21 Kasım', msgs: [
        ['them', 'baba dedektörü taktım, telefonuna bağlı. pilini sakın çıkarma, öterse camı aç', '18:30', { ev: 'detector_setup' }],
        ['me', 'tamam kızım sen merak etme', '18:41'],
      ]},
      { day: '19 Kasım', msgs: [
        ['me', 'esra karşıda bir araba var 3 gündür. içinde biri oturuyor', '23:14'],
        ['them', 'baba polisi ara lütfen', '23:15'],
        ['me', 'aradım. dilekçe verin dediler', '23:20'],
      ]},
      { day: '24 Kasım', msgs: [
        ['me', 'kahvedeki yavuz abi beni hastaneye bıraktı tansiyon kontrolüne. gri bi doblosu var, iyi adam', '13:40', { ev: 'ride_msg' }],
        ['them', 'oh iyi, yalnız değilsin bari', '13:52'],
      ]},
      { day: '26 Kasım', msgs: [
        ['me', 'yavuz abi geldi, erzurumdan getirdiği çayı demledik 😊', '22:06'],
        ['them', 'baba alkol yok di mi, tansiyon ilacın var', '22:10'],
        ['me', 'yok kızım çay. yavuz abinin şarjı bitmiş, benimkinden ustasını aradı. yarın işe geç gidecekmiş', '23:20', { ev: 'borrow_msg' }],
        ['me', 'pazartesi otogarda bekle beni, 07:00', '23:21'],
        ['them', 'tamam babacım ❤️ iyi ki gidiyorsun ama korkuyorum', '23:25'],
        ['me', 'korkma. doğruyu söyleyeceğim o kadar', '23:40'],
      ]},
      { day: '27 Kasım', msgs: [
        ['them', 'günaydın baba ☀️', '08:00'],
        ['them', 'baba?', '09:00'],
        ['them', 'hayri bey aradı. baba ne olur aç', '10:15'],
      ]},
    ],
  },
  {
    id: 'yavuz', name: 'Yavuz Abi (kahve)', initials: 'Y', color: '#8A6A4A', last: 'Dün 21:50', unread: 0,
    status: 'son görülme dün 23:58',
    days: [
      { day: '26 Kasım', msgs: [
        ['them', 'recep abi ben yavuz kahveden. numaramı kaydet', '20:10'],
        ['me', 'kaydettim hemşehrim', '20:15'],
      ]},
      { day: '24 Kasım', msgs: [
        ['them', 'abi hastaneye bırakayım seni, arabam aşağıda', '08:32'],
        ['me', 'allah razı olsun', '08:35'],
      ]},
      { day: '26 Kasım', msgs: [
        ['them', 'abi erzurum çayını getiriyorum, 10 dakkaya ordayım', '21:50'],
        ['me', 'gel kapı açık', '21:51'],
      ]},
    ],
  },
  {
    id: 'kahve', name: 'Tophane Kahvesi ☕', initials: 'TK', color: '#7E6A3C', last: '10:40', unread: 7, group: true,
    status: 'Nuri (kahveci), Cemal, Yavuz Abi, Sen',
    days: [
      { day: '25 Kasım', msgs: [
        ['Yavuz Abi', 'yarın akşam okey var mı beyler', '18:00'],
        ['me', 'var', '18:05'],
        ['Cemal', 'recep abi pazartesi istanbula gidiyormuş, uğurlama okeyi 😄', '18:10'],
      ]},
      { day: '26 Kasım', msgs: [
        ['Nuri', 'fikret denen adam kahvede bağırdı, bi daha gelmesin', '21:05'],
        ['Yavuz Abi', 'recep abi ben de çıkıyorum, yürüyelim beraber', '21:35'],
      ]},
      { day: '27 Kasım', msgs: [
        ['Nuri', 'recep abiyi kaybettik. soba zehirlemiş', '10:30'],
        ['Cemal', 'allah rahmet eylesin', '10:31'],
        ['Nuri', "dün gece 21:40'ta yavuz'la beraber çıktılar, recep abinin eve doğru yürüdüler", '10:34', { ev: 'kahve_left' }],
        ['Cemal', 'yavuz bugün gelmedi', '10:38'],
        ['Nuri', 'telefonu da kapalı', '10:40'],
      ]},
    ],
  },
  {
    id: 'bulent', name: 'Bülent Uslu', initials: 'BU', color: '#3F5F8A', last: '25 Kas', unread: 1,
    status: 'son görülme dün 19:06',
    days: [
      { day: '29 Kasım', msgs: [
        ['them', 'Recep Usta, Bülent Uslu. Bir kahve içelim, konuşalım.', '12:30'],
      ]},
      { day: '22 Kasım', msgs: [
        ['them', 'rakamı sen söyle usta. pazartesi o salona girmezsen herkes kazanır', '22:10', { ev: 'bulent_offer' }],
        ['me', 'ben o gece ne gördüysem onu söyleyeceğim. bir daha yazma', '22:31'],
      ]},
      { day: '25 Kasım', msgs: [
        ['them', "son kez soruyorum. kızın kadıköy'de oturuyor değil mi, ne güzel semt", '21:44'],
      ]},
    ],
  },
  {
    id: 'fikret', name: 'Fikret', initials: 'F', color: '#9A4A4A', last: 'Dün 21:22', unread: 0,
    status: 'son görülme dün 22:59',
    days: [
      { day: '26 Kasım', msgs: [
        ['them', "bursa'dayım, kahveye geliyorum", '17:10'],
        ['them', 'beni bu işe karıştırma recep. o gece dükkanda kimse yoktu dedim, öyle kalsın', '21:15', { ev: 'fikret_fight' }],
        ['me', 'sen kendi vicdanına bak fikret. ben gördüğümü söyleyeceğim', '21:20'],
        ['them', 'dönüyorum. allah belanı versin', '21:22'],
      ]},
    ],
  },
  {
    id: 'hayri', name: 'Hayri Bey (ev sahibi)', initials: 'H', color: '#6F7A66', last: '09:25', unread: 2,
    status: 'son görülme 10:02',
    days: [
      { day: '20 Kasım', msgs: [
        ['them', 'bacacı geldi, soba da baca da temizlendi. fişini atıyorum', '14:12'],
        ['me', 'sağol hayri bey', '14:30'],
      ]},
      { day: '17 Kasım', msgs: [
        ['them', "Recep Bey üç aydır kira yok. 15'inde ya kira ya anahtar", '11:05', { ev: 'landlord_angry' }],
        ['me', 'hayri bey pazartesi mahkemem var, ondan sonra hallederim söz', '11:20'],
      ]},
      { day: '27 Kasım', msgs: [
        ['them', 'Recep Bey kapıyı açın kira için geldim', '09:20'],
        ['them', 'kömür kokusu geliyor recep bey!!', '09:25'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Esra kızım', type: 'missed', time: '10:12', day: 'Bugün' },
  { name: 'Hayri Bey (ev sahibi)', type: 'missed', time: '09:18', day: 'Bugün' },
  { name: 'Esra kızım', type: 'missed', time: '09:00', day: 'Bugün' },
  { name: 'Esra kızım', type: 'out', time: '20:30', day: 'Dün', dur: '9 dk' },
  { name: 'Bülent Uslu', type: 'missed', time: '19:05', day: 'Dün' },
  { name: 'Fikret', type: 'in', time: '17:10', day: 'Dün', dur: '1 dk' },
  { name: 'Bülent Uslu', type: 'missed', time: '21:40', day: '25 Kas' },
  { name: 'Anadolu C. Başsavcılığı', type: 'in', time: '11:00', day: '24 Kas', dur: '4 dk' },
  { name: 'Yavuz Abi (kahve)', type: 'in', time: '08:30', day: '24 Kas', dur: '1 dk' },
];

export const MAILS = [
  {
    id: 'm1', from: 'İstanbul Emniyet Müdürlüğü', addr: 'tanikkoruma@iem.pol.tr', subject: 'Tanık koruma talebiniz hk.', time: '15:40', date: '29 Kas', unread: false, ev: 'protection_denied',
    body: [
      'Sayın Recep Aydın,',
      '2027/88 Esas sayılı dosyada tanık sıfatıyla yaptığınız koruma talebi Müdür Yardımcılığımızca değerlendirilmiştir.',
      'Somut bir tehdit unsuru tespit edilemediğinden talebiniz uygun görülmemiştir.',
      'Bildirdiğiniz yeni adres (Tophane Sk. No:14, Osmangazi/Bursa) kayıtlarımıza işlenmiştir.',
    ],
  },
  {
    id: 'm2', from: 'Anadolu 14. Ağır Ceza Mahkemesi', addr: 'uyap-bildirim@adalet.gov.tr', subject: 'Tanık davetiyesi · 2027/88 Esas', time: '09:00', date: '18 Kas', unread: false,
    body: [
      'Sanık: Kenan Uslu. Suç: Kasten öldürme.',
      '29.11.2027 Pazartesi saat 10:00\'da tanık olarak dinlenmeniz için mahkememizde hazır bulunmanız gerekmektedir.',
      'Gelmemeniz hâlinde zorla getirilmenize karar verilebilir.',
    ],
  },
  {
    id: 'm3', from: 'Anadolu C. Başsavcılığı', addr: 'savcilik@adalet.gov.tr', subject: 'Duruşma öncesi bilgilendirme', time: '11:20', date: '24 Kas', unread: false,
    body: [
      'Recep Bey,',
      'Pazartesi 09:30\'da adliye girişinde sizi karşılayacağız. Fotoğrafın aslını yanınızda getirmeyi unutmayın; kopyası yeterli olmayabilir.',
    ],
  },
  {
    id: 'm4', from: 'GazAlarm', addr: 'destek@gazalarm.com', subject: 'Cihazınız eşleştirildi', time: '18:26', date: '21 Kas', unread: false,
    body: [
      'CO dedektörünüz telefonunuza bağlandı.',
      'Karbonmonoksit seviyesi, alarm ve cihaz durumu (pil, bağlantı) anlık olarak bildirim olarak gönderilecektir.',
    ],
  },
];

export const SMS = [
  { from: 'Bursa Büyükşehir', text: 'Cuma gecesinden itibaren yoğun kar bekleniyor. Soba kullanan vatandaşlarımız havalandırmaya dikkat etsin.', time: '26 Kas' },
  { from: 'GazAlarm', text: 'Kurulum tamamlandı. Cihaz adı: Salon.', time: '21 Kas' },
  { from: 'Eczane Uludağ', text: 'Tansiyon ilacınız hazırdır.', time: '23 Kas' },
];

export const NOTES = [
  { id: 'n1', title: 'araba', date: '19 Kas 23:12', body: "gri doblo 34 RK 0712\nüç gündür karşı kaldırımda\nakşamları içinde biri oturuyor, sigara içiyor\npolise söyledim. dilekçe verin dediler", ev: 'watch_note' },
  { id: 'n2', title: 'pazartesi', date: '25 Kas', body: "07:00 otogar, esra karşılayacak\nkimlik, davetiye\nzarfı unutma (dolap üst raf)\nkravat?" },
  { id: 'n3', title: 'ilaçlar', date: '23 Kas', body: "tansiyon sabah 1\nbaşka ilaç yok. uyku ilacı kullanmam (dr. aksu)" },
];

export const PHOTOS = [
  { id: 'p_table', art: 'cafe|yavuz abinin erzurum çayı · iki bardak|night', date: '26 Kas 2027', time: '22:05', file: 'IMG_20271126_220511.jpg', cam: 'Arka kamera', size: '2,2 MB', loc: 'Tophane, Osmangazi', ev: 'table_photo' },
  { id: 'p_plate', art: 'car|34 RK 0712|night|#8A8D91', date: '19 Kas 2027', time: '23:10', file: 'IMG_20271119_231004.jpg', cam: 'Arka kamera · Gece modu', size: '1,7 MB', loc: 'Tophane Sk., karşı kaldırım', ev: 'plate_photo' },
  { id: 'p_chimney', art: 'receipt|ULUDAĞ BACA TEMİZLİK · 20.11.2027 · Tophane Sk. No:14 · Soba + baca temizlendi · ÖDENDİ', date: '20 Kas 2027', time: '14:12', file: 'IMG-20271120-WA0003.jpg', cam: 'Sohbetten kaydedildi', size: '0,4 MB', loc: '—', ev: 'chimney_receipt' },
  { id: 'p_detector', art: 'doc|GAZALARM CO DEDEKTÖRÜ · telefona bağlandı ✓', date: '21 Kas 2027', time: '18:27', file: 'IMG_20271121_182740.jpg', cam: 'Arka kamera', size: '1,9 MB', loc: 'Tophane, Osmangazi' },
  { id: 'p_summons', art: 'doc|TANIK DAVETİYESİ · 29.11.2027 10:00', date: '18 Kas 2027', time: '09:14', file: 'IMG_20271118_091422.jpg', cam: 'Arka kamera', size: '2,0 MB', loc: 'Tophane, Osmangazi' },
  { id: 'p_shop', art: 'shop|AYDIN OTO · 7|day|#C25B2B', date: '30 Haz 2025', time: '18:00', file: 'IMG_20250630_180002.jpg', cam: 'Arka kamera', size: '3,2 MB', loc: 'Ataşehir Sanayi Sitesi' },
  { id: 'p_esra', art: 'portrait|esra · kadıköy|day|#B04A4A', date: '14 Eyl 2027', time: '16:20', file: 'IMG_20270914_162033.jpg', cam: 'Arka kamera', size: '2,8 MB', loc: 'Kadıköy, İstanbul' },
  { id: 'p_snow', art: 'street|TOPHANE|snow', date: '25 Kas 2027', time: '08:10', file: 'IMG_20271125_081019.jpg', cam: 'Arka kamera', size: '2,5 MB', loc: 'Tophane, Osmangazi' },
];

export const KARE = {
  me: { user: 'recepusta61', name: 'Recep Aydın', bio: 'Aydın Oto · 1994–2025\nartık emekli', posts: 4, followers: '37', following: 9 },
  stories: [
    { user: 'fikret.yucel', color: '#9A4A4A', art: 'street|OSMANGAZİ KÖPRÜSÜ|night', time: '12 sa', caption: 'eve dönüş. kafam bozuk', meta: 'Osmangazi Köprüsü · Cum 22:58', ev: 'fikret_story' },
    { user: 'esraaydin', color: '#B04A4A', art: 'portrait|babamla · pazartesi büyük gün|day|#B04A4A', time: '1 g', caption: 'dünyanın en dürüst adamı', meta: 'Galeriden · 14 Eylül' },
  ],
  feed: [
    { user: 'esraaydin', color: '#B04A4A', art: 'shop|AYDIN OTO · 7|day|#C25B2B', loc: 'Ataşehir', likes: '88', caption: "31 yıl. dükkânın son günü. babacım 🧡", time: 'Haziran 2025', comments: [['recepusta61', 'kızım']] },
    { user: 'hayri.sonmez', color: '#6F7A66', art: 'building|14|snow', loc: 'Tophane, Bursa', likes: '6', caption: "Ocak'ta boşalıyor. Sobalı zemin kat, kiralık. Ciddi alıcılar arasın.", time: '9 gün önce', comments: [] },
  ],
  myGrid: ['shop|AYDIN OTO · 7|day|#C25B2B', 'street|TOPHANE|snow', 'portrait|esra|day|#B04A4A', 'cafe||night'],
};

export const VOICE = {
  name: 'Kayıt: pazartesi için',
  date: '25 Kas 2027, 21:30',
  dur: 76,
  ev: 'rehearsal',
  lines: [
    [1, '[soba çıtırtısı]', 'sfx'],
    [4, "Recep: Sayın hâkim... 2026 mart, gece on bir buçuk. Selda Hanım'ın arabası dükkândaydı, ön balata değişecekti.", 'v1'],
    [15, "Recep: Kapı çaldı. Bir adam. \"Kenan Bey'in selamı var, arabaya bir bakacağım\" dedi. Benim dükkânımda benden habersiz kimse bir şeye dokunamaz.", 'v1'],
    [28, '[öksürük]', 'sfx'],
    [31, 'Recep: Fotoğrafını çektim. Gizlice. Fren hortumunun başındaydı.', 'v1'],
    [40, "Recep: Fotoğrafın aslı zarfta. Dolabın üst rafında. Esra'ya da bir kopya...", 'v1'],
    [50, "Recep: Yok. Esra'yı karıştırmayayım.", 'v1'],
    [56, '[uzun sessizlik]', 'sfx'],
    [62, 'Recep: Selda Hanım dükkâna gelince çay getirirdi. Kızım gibiydi.', 'v1'],
    [72, '[kayıt durduruldu]', 'sfx'],
  ],
};

export const VOICE_OTHERS = [['Kayıt: pazartesi için (1)', '23 Kas 2027 · 22:05', 48], ['Kayıt 003', '19 Kas 2027 · 10:40', 12]];

export const NOTIF_HISTORY = [
  { app: 'Sohbet', who: 'Esra kızım', text: 'hayri bey aradı. baba ne olur aç', time: 'Cmt 10:15' },
  { app: 'Sohbet', who: 'Hayri Bey (ev sahibi)', text: 'kömür kokusu geliyor recep bey!!', time: 'Cmt 09:25' },
  { app: 'GazAlarm', who: 'Salon', text: 'Dedektör çevrimdışı: pil bölmesi açıldı. CO ölçümü durdu.', time: 'Cmt 00:07', key: true, ev: 'detector_off' },
  { app: 'GazAlarm', who: 'Salon', text: 'CO seviyesi 9 ppm · normal', time: 'Cum 23:58' },
  { app: 'Sohbet', who: 'Esra kızım', text: 'tamam babacım ❤️ iyi ki gidiyorsun ama korkuyorum', time: 'Cum 23:25' },
  { app: 'Mesajlar', who: '0532 400 77 07', text: 'Bu numarayı bir daha arama. Pazartesiden önce bitecek.', time: 'Cum 22:21', key: true, ev: 'order_sms' },
  { app: 'Sohbet', who: 'Yavuz Abi (kahve)', text: 'abi erzurum çayını getiriyorum, 10 dakkaya ordayım', time: 'Cum 21:50' },
  { app: 'Sohbet', who: 'Fikret', text: 'dönüyorum. allah belanı versin', time: 'Cum 21:22' },
  { app: 'GazAlarm', who: 'Salon', text: 'CO seviyesi 7 ppm · normal', time: 'Cum 20:00' },
  { app: 'Sohbet', who: 'Bülent Uslu', text: "son kez soruyorum. kızın kadıköy'de oturuyor değil mi…", time: 'Per 21:44' },
];

export const CONTACTS = [['Esra kızım', '#B04A4A'], ['Yavuz Abi (kahve)', '#8A6A4A'], ['Hayri Bey (ev sahibi)', '#6F7A66'], ['Fikret', '#9A4A4A'], ['Bülent Uslu', '#3F5F8A'], ['Nuri (kahveci)', '#7E6A3C'], ['Anadolu C. Başsavcılığı', '#2E4A6F']];

export const PAIRS = [
  [['plate_photo', 'ride_msg'], "Üç gündür evi gözleyen gri Doblo, Recep'i hastaneye bırakan \"kahvedeki Yavuz abi\"nin arabası. Tanışmaları tesadüf değil."],
  [['borrow_msg', 'order_sms'], "Yavuz Recep'in telefonundan bir numarayı aradı; kısa süre sonra o numaradan \"pazartesiden önce bitecek\" mesajı geldi."],
  [['detector_off', 'chimney_receipt'], "Baca üç hafta önce temizlenmiş, dedektörün pili gece 00:07'de çıkarılmış. Bu bir kaza değil."],
  [['table_photo', 'kahve_left'], "Yavuz 21:40'ta Recep'le kahveden çıkmış; 22:05'te Recep'in sofrasında iki bardak var."],
  [['fikret_story', 'borrow_msg'], "Fikret 22:58'de köprüdeydi; Recep 23:20'de hâlâ yazıyordu."],
];

export const TIMELINE = [
  ['26 Kas 23:40', "Recep'in son mesajı", false],
  ['27 Kas 01:00', 'Adli tıp: ölüm saati 01:00 – 04:00', true],
  ['27 Kas 09:40', 'Ev sahibi kapıyı kırıyor, ceset bulunuyor', false],
  ['29 Kas 10:00', 'Kenan Uslu davası, duruşma', false],
];

export const TIPS = {
  p_table: "22:05. Sofrada kaç bardak var? Kimin?",
  p_plate: 'Bu plakayı Recep bir yere daha yazmış.',
  voice: "Zarf dolabın üst rafındaydı. Adli tıp raporu o raf için ne diyor?",
  notif: 'Cuma 22:21 ve Cumartesi 00:07. İkisi de telefonun başka hiçbir yerinde yok.',
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 35, title: 'Bursa', text: "Osmangazi'de sobadan zehirlenen 61 yaşındaki adamın, İstanbul'da görülen Kenan Uslu davasının kilit tanığı olduğu ortaya çıktı." },
  { id: 'esra1', kind: 'msg', chat: 'esra', after: 80, texts: ['babamın telefonu sizdeymiş', 'yavuz diye biri vardı. son iki haftada her konuşmada ondan bahsediyordu', 'babam kimseye bu kadar çabuk güvenmezdi'] },
  { id: 'r_fikret', kind: 'radio', ev: 'fikret_story', text: "Komiser Aylin: Fikret'in aracı köprüden 22:58'de geçmiş, OGS kaydı var. Recep 23:20'de hâlâ yazıyordu. Fikret yalancı ama katil değil." },
  { id: 'bulent1', kind: 'msg', chat: 'bulent', after: 150, texts: ['Bu numarayı kim okuyorsa:', "Recep Usta'nın ölümüyle hiçbir ilgim yoktur.", 'Avukatım sizinle iletişime geçecek.'] },
  { id: 'r_plate', kind: 'radio', ev: 'plate_photo', text: "Komiser Aylin: 34 RK 0712 kiralık çıktı. Kiralayan Yavuz Kır. Kara değil, Kır. Sahte soyadını hep gerçeğine yakın seçerler, unutmasınlar diye." },
  { id: 'r_order', kind: 'radio', ev: 'order_sms', text: "Komiser Aylin: 0532 400 77 07... Bekle. Ben bu numarayı biliyorum. Dosyaya ekle. Ve kimseye söyleme. Kimseye." },
];

export const ACCUSE = {
  who: [
    { id: 'yavuz', label: 'Yavuz Kır' },
    { id: 'bulent', label: 'Bülent Uslu' },
    { id: 'fikret', label: 'Fikret Yücel' },
    { id: 'hayri', label: 'Hayri Sönmez' },
    { id: 'accident', label: 'Kimse, soba zehirlenmesi' },
  ],
  why: [
    { id: 'silence', label: 'Tanığı susturmak: pazartesi ifade verecekti' },
    { id: 'rent', label: 'Kira borcu, evden çıkarma' },
    { id: 'lie', label: 'Kendi yalan ifadesinin ortaya çıkması' },
    { id: 'robbery', label: 'Hırsızlık' },
  ],
  answer: { who: 'yavuz', why: 'silence' },
  claims: [
    { text: "Recep abiyle kahvede okey oynadık, 21:40'ta kapıda ayrıldık. Ben evime gittim. Onun evine hiç gitmedim.", ok: ['table_photo', 'kahve_left'], reply: "Tamam, bir çay içtim. Yarım saat. Sonra çıktım. Bunu söylemedim çünkü başım derde girer diye korktum." },
    { text: "Recep abiyi iki hafta önce kahvede tanıdım. Tesadüf. Ben Erzurumlu bir inşaat ustasıyım, kimseyi takip etmedim.", ok: ['plate_photo', 'watch_note', 'ride_msg'], reply: "Araba kiralık... Bursa'da iş arıyordum, arabada yatıyordum. O sokak sakindi." },
    { text: "Telefonunu elime bile almadım. Benim kendi telefonum var, kimseyi aramadım.", ok: ['borrow_msg'], reply: "Şarjım bitmişti. Ustamı aradım. Yarın işe geç kalacağım dedim. Bu mu suç?" },
    { text: "Soba eskiydi, baca tıkalıydı. Ev sahibi yıllardır temizletmedi. Bu bir kaza.", ok: ['chimney_receipt', 'detector_off'], reply: "Pilini ben çıkardım. Öterse Recep abi uyanırdı. Uyusun istedim... Anahtarı da ben kapattım." },
    { text: "Ben kimseden emir almadım. O numarayı hayatımda görmedim.", ok: ['order_sms'], reply: "Ben o numarayı aramam. O beni arar. Para gelir, adres gelir, tarih gelir. Kim olduğunu bilmiyorum. Bilseydim de söylemezdim. Siz de bilmek istemezsiniz, komiserim." },
  ],
};

export const ENDING = {
  title: "Yavuz Kır saat 19:40'ta tutuklandı.",
  paras: [
    "Altı saat boyunca masaya baktı. Kiralık Doblo'nun bagajında bir zarf bulununca sadece bir cümle kurdu: \"Ben o numarayı aramam. O beni arar.\"",
    "Doblo'yu, Recep'in Bursa adresi Emniyet kayıtlarına girdikten iki gün sonra kiralamıştı. Kahvede okey oynadı, Recep'i hastaneye götürdü, çay getirdi. Cuma gecesi \"şarjım bitti\" deyip Recep'in telefonundan bir numarayı aradı; cevap SMS olarak geldi. Sonra çaya ilacı kattı, dedektörün pilini çıkardı, soba anahtarını kapattı, zarfı aldı, mesajı ve aramayı sildi.",
    "Pazartesi duruşmada Recep Aydın'ın savcılık ifadesi okundu. Zarftaki fotoğraf delil olarak dosyaya girdi: gece yarısı, bir arabanın altında, fren hortumunun başında eğilmiş bir adam. Esra salonun en önünde, babasının hiç takamadığı kravatı elinde oturdu.",
    "Akşam Komiser Aylin telsizi açtı: \"Recep'in Bursa adresini üç yer biliyordu. Kızı, ev sahibi, bir de koruma talebini reddeden masa. 0532 400 77 07. Selda Yurt'un dosyasında vardı. İzmir limanında vardı. Beyoğlu'ndaki radyocunun telefonunda vardı. Şimdi burada. Bu numara kimin?\"",
  ],
  art: 'street|TOPHANE|snow',
  credit: 'Tophane Sk. No:14, Osmangazi',
  motive: "Yavuz'u doğru buldun ama sebebi yanlış kurdun. Avukatı \"iki arkadaş arasında çıkan bir hırsızlık\" dedi. Davayla bağlantı dosyadan düştü; numara da onunla birlikte.",
  weak: "Yavuz'un ifadesindeki yalanları çürütemedin. Hiç konuşmadı zaten. Kırk sekiz saat sonra kapıdan çıktı ve biri onu bekliyordu.",
  wrong: {
    bulent: "Bülent Uslu'nun teklifleri ve Esra'ya dair tehdidi ayrı bir dosyaya girdi. Ama o gece İstanbul'da bir düğündeydi; yüz kişi gördü. Gerçek katil Bursa'dan çoktan çıkmıştı.",
    fikret: "Fikret 22:58'de Osmangazi Köprüsü'ndeydi, Recep 23:20'de hâlâ yazıyordu. Yalan ifadesi için ayrıca yargılanacak. Ama Recep'i o öldürmedi.",
    hayri: "Hayri Bey bacayı üç hafta önce temizletmişti, fişi de duruyordu. Kapıyı kırıp Recep'i bulan oydu; günlerce o kokuyu anlattı.",
    accident: "Dosya soba zehirlenmesi diye kapandı. Pazartesi tanık sırası boş kaldı. Kenan Uslu'nun avukatı buna \"iddianamenin çöküşü\" dedi.",
  },
};
