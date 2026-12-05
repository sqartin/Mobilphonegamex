// "Kayıp Gelin": vaka verisi. Oyundaki bütün metinler burada.

export const META = { title: 'Kayıp Gelin', place: 'Rumelifeneri, Sarıyer', season: 1 };

export const CASE = {
  id: 2,
  fileNo: '2026/0927',
  owner: 'Selin Akay',
  tagline: 'Selin Akay düğününden bir gece önce fenerin altındaki kayalıklarda bulundu. Telefonu sende.',
  briefing: [
    '27 Eylül, 06:10. Rumelifeneri, fenerin altındaki kayalıklar. Bir balıkçı kıyıda bir kadın görüyor.',
    'Selin Akay, 29, iç mimar. Bugün saat 16:00\'da evlenecekti. Dün gece 23:00\'ten beri kimse ondan haber alamamış.',
    'Herkes "gece yürüyüşünde ayağı kaydı" diyor. Ama telefonu düştüğü yerden otuz metre ötede, iki taşın arasına sıkıştırılmış bulundu.',
  ],
  radio: 'Düğün salonu çiçek dolu, damat koridorda ağlıyor. Savcı öğlene kadar "kaza" yazmak istiyor. Telefonda ne varsa bul.',
  phone: 'Kayalıklarda, iki taşın arasına sıkışmış halde bulundu. Ekranında tuz izleri var, şarjı %22. Dört haneli PIN ile kilitli.',
  pinHints: ['Kaan\'ın kilit ekranındaki mesajı: şifre düğün günü, yani gün ve ay. Davetiyedeki tarihi çöz; yıl seni oyalamasın.', 'IX dokuzuncu ay. Yirmi yedi Eylül: 2709.'],
  date: 'Pazar, 27 Eylül', dateShort: 'Paz 27 Eylül', clock: '07:15', battery: 22,
  rain: false, wifi: 'FenerButik_Misafir', device: 'Nova 8',
  weather: { temp: '16°', place: 'Rumelifeneri, rüzgârlı', city: 'Sarıyer', now: 'Parçalı bulutlu · Poyraz 35 km/s', desc: 'Gün boyu poyraz, öğleden sonra açık', note: 'Dün gece 22:00\'den sonra kuvvetli poyraz. Kayalıklarda dalga 1,5 metre; balıkçılar tekneleri limana çekti. Yağış yok.' },
  map: { street: 'Fener Yolu', water: 'Karadeniz' },
  lock: [
    ['Kaan 🤍 (14)', 'selin lütfen', '05:52'],
    ['Kaan 🤍', 'Cevapsız arama (9)', '05:50', 'phone'],
    ['Düğün Ekibi 💍 (23)', 'Defne: kimse uyumasın, jandarma sahili arıyor', '04:10'],
    ['Annem', 'günaydın gelinim 💐 kalktın mı', '06:58'],
    ['Kaan 🤍', 'şifren hâlâ bizim gün mü? açınca beni ara', '02:40'],
  ],
  question: 'Selin\'in ölümünden kim sorumlu?',
  room: 'Sorgu odası · Sarıyer Emniyet · 11:30',
  victim: {
    name: 'Selin Akay',
    age: 29,
    job: 'İç mimar, Ersoy Mimarlık ortağı',
    facts: [
      ['Kaldığı yer', 'Fener Butik Otel, oda 3 (düğün için)'],
      ['Bulunduğu', '27 Eylül 06:10, fenerin altındaki kayalıklar'],
      ['Düğünü', 'Kaan Ersoy ile, bugün 16:00, Kavak Koru Davet'],
      ['Çantasındaki davetiye', 'Selin\'in kendi el yazısı: "S & K · yirmi yedi · IX · 6202 · aynada okuyun 🙂"'],
    ],
    coroner: 'Ölüm saati 23:00 ile 00:30 arası. Yaralanmalar yaklaşık sekiz metreden düşmeyle uyumlu. Düştüğü yerin üstündeki patikada iki ayrı ayakkabı izi var: biri Selin\'in, diğeri 43 numara bir erkek ayakkabısı.',
    lockType: 'pin',
    pin: '2709',
  },
  suspects: [
    { id: 'onur', name: 'Onur Tekin', role: 'Damadın sağdıcı, şirketin finans müdürü', note: 'Kaan\'ın çocukluk arkadaşı. Gece boyunca otelde, Kaan\'ın yanında olduğunu söylüyor.', color: '#4F7CAC' },
    { id: 'emir', name: 'Emir Karataş', role: 'Selin\'in eski sevgilisi', note: 'İki yıl birlikte kalmışlar. Dün gece otelin önünde görülmüş; resepsiyon doğruluyor.', color: '#B5523B' },
    { id: 'nevin', name: 'Nevin Ersoy', role: 'Damadın annesi', note: 'Bu evliliğe baştan beri karşıydı. Prova yemeğinde Selin\'le tartıştığı görülmüş.', color: '#8E6FA8' },
  ],
};

// Delil kataloğu
export const EVIDENCE = {
  bank_sms:        { title: 'Banka: Boreal Danışmanlık\'a 240.000 ₺', time: '25 Eyl 14:12', note: 'Şirket hesabından dördüncü transfer. Selin ikinci yetkili olduğu için banka ona da yazmış; ekran görüntüsünü almış.', app: 'Galeri', key: true },
  accountant_mail: { title: 'Muhasebe: "Boreal ödemelerini Onur Bey onaylıyor"', time: '26 Eyl 11:40', note: 'Dört ödeme, toplam 860.000 ₺. Sözleşme yok. Muhasebeci aynı sabah Onur\'a da sormuş.', app: 'E-posta', key: true },
  villa_receipt:   { title: 'Villa kaporasını Boreal Danışmanlık ödemiş', time: '12 Eyl 13:01', note: 'Onur\'un ayarladığı Kilyos villası. Fişte ödeyen: BOREAL DANISMANLIK LTD, kurumsal kart.', app: 'Galeri', key: true },
  selin_note:      { title: 'Selin\'in notu: "kaan\'a nasıl söylerim"', time: '26 Eyl 01:20', note: 'Selin paranın nereye gittiğini hesaplamış. Kaan\'a söylemeden önce emin olmak istiyormuş.', app: 'Notlar', key: true },
  deleted_msg:     { title: 'Silinen mesajlar: "fenerin altındaki merdivenler. 23:00"', time: '26 Eyl 22:48', note: 'Onur iki mesajı silmiş ama bildirim geçmişinde duruyorlar. Selin\'in "5 dakika." cevabı buna.', app: 'Ayarlar', key: true },
  kaan_cig:        { title: 'Kaan: "onur sigara almaya gitti, dönmedi"', time: '26 Eyl 23:24', note: 'Onur 22:55 civarı otelden çıkmış. Köyün bakkalı 22:00\'de kapanıyor.', app: 'Sohbet', key: true },
  plate_photo:     { title: 'Selin\'in son fotoğrafı: fener yolunda bir araba', time: '26 Eyl 23:16', note: 'Plaka 34 OT 2710. Selin ölmeden dakikalar önce, fenerin dibinde çekmiş.', app: 'Galeri', key: true },
  onur_car:        { title: 'Kilyos: Onur\'un yeni arabası', time: '12 Eyl 13:40', note: 'Onur\'un "erken düğün hediyesi". Plaka 34 OT 2710.', app: 'Galeri', key: true },
  emir_threat:     { title: 'Emir: "o adamla evlenirsen pişman olursun"', time: '26 Eyl 21:40', note: 'Tehdit gibi duruyor. Tek başına bir şey kanıtlamaz.', app: 'Sohbet' },
  emir_here:       { title: 'Emir: "rumelifeneri\'ndeyim, otelin önündeyim"', time: '26 Eyl 22:15', note: 'Emir o gece buradaymış. 22:41\'de gittiğini yazıyor.', app: 'Sohbet' },
  emir_location:   { title: 'Emir\'in konumu: 23:31\'de Asmalımescit', time: '26 Eyl 23:31', note: 'Rumelifeneri\'nden arabayla 45 dakika. Selin 23:16\'da hâlâ fotoğraf çekiyordu.', app: 'Bul', alibi: 'emir' },
  nevin_msg:       { title: 'Nevin Hn.: "bu düğün olmasa herkes için daha iyiydi"', time: '26 Eyl 21:52', note: 'Kayınvalide adayı Selin\'i hiç istememiş. Yemekten erken çıkmış.', app: 'Sohbet' },
  nevin_landline:  { title: 'Nevin Hn. 23:14\'te Nişantaşı\'ndaki ev telefonundan aramış', time: '26 Eyl 23:14', note: 'Sabit hat. O saatte şehrin öbür ucunda, evindeymiş.', app: 'Ayarlar', alibi: 'nevin' },
};

export const HINTS = [
  'Şifre dört haneli: düğün günü. Davetiyedeki tarihi çöz; yıl ters yazılmış ama şifrede yıl yok.',
  'Sohbet\'te Kaan\'la son konuşmasını oku. Selin kaçta, nereye gitti?',
  'Emir o gece Rumelifeneri\'ndeydi. Bul uygulamasında sonra nereye gittiği görünüyor.',
  'Onur\'un sohbetinde iki mesaj silinmiş. Bildirimler telefona çoktan gelmişti: Ayarlar > Bildirimler.',
  'Selin\'in notlarında bir şirket adı var. Aynı ad galerideki bir fişte de geçiyor.',
  'Galeride 23:16\'daki fotoğrafın plakasını başka bir fotoğrafta ara.',
  'Onur "Garipçe\'ye sigara almaya gittim" diyor. Kaan\'ın 23:24\'teki mesajına ve 23:16\'daki fotoğrafın yerine bak.',
];

export const CHATS = [
  {
    id: 'kaan', name: 'Kaan 🤍', initials: 'K', color: '#C08A5B', last: '05:52', unread: 14,
    status: 'son görülme 06:30',
    days: [
      { day: '25 Eylül', msgs: [
        ['them', 'yarın akşam prova yemeği 8de, annem de geliyor 🙈', '18:20'],
        ['me', 'biliyorum 🙃 annene çok güzel davranacağım söz', '18:24'],
        ['them', 'sen hep güzel davranıyosun, sorun onda', '18:25'],
        ['me', 'iki gün kaldı kaan', '18:31'],
        ['them', 'iki gün 🤍', '18:31'],
      ]},
      { day: '26 Eylül', msgs: [
        ['them', 'annem için özür dilerim. gerçekten', '22:41'],
        ['me', 'önemli değil', '22:44'],
        ['me', 'biraz yürüyeceğim. kafam dolu', '22:51'],
        ['them', 'emir mi yine? otelin önünde arabasını gördüm', '22:52'],
        ['me', 'değil. o gitti. yarın anlatırım, düğünden sonra. söz', '22:54'],
        ['them', 'tamam 🤍 onurla bahçedeyiz', '22:55'],
        ['me', 'fenere kadar yürüdüm. rüzgar deli gibi. 15 dk ya dönerim 🤍', '23:08'],
        ['them', 'onur sigara almaya gitti yarım saat oldu hala yok 😂 köyde bakkal 10da kapanıyo zaten', '23:24', { ev: 'kaan_cig' }],
        ['them', 'selin?', '23:41'],
        ['them', 'neredesin', '23:58'],
        ['me', 'Cevapsız sesli arama', '00:05', { sys: true }],
        ['them', 'onur döndü, yolda seni görmemiş. defneyle sahile iniyoruz', '00:22'],
        ['them', 'jandarmayı aradım', '01:04'],
        ['me', 'Cevapsız sesli arama', '03:12', { sys: true }],
        ['them', 'şifren hâlâ bizim gün mü? açınca beni ara', '02:40'],
        ['them', 'selin lütfen', '05:52'],
      ]},
    ],
  },
  {
    id: 'onur', name: 'Onur', initials: 'O', color: '#4F7CAC', last: '00:14', unread: 2,
    status: 'son görülme 06:44',
    days: [
      { day: '12 Eylül', msgs: [
        ['them', 'kapora tamam, villa bizim 🙌 şirket kartından çektim sonra hallederiz', '13:02'],
        ['me', 'süpersin onur', '13:05'],
      ]},
      { day: '25 Eylül', msgs: [
        ['them', 'yüzükler bende merak etme 💍', '19:30'],
        ['me', 'kaan kaybeder diye zaten sana verdik 😅', '19:31'],
      ]},
      { day: '26 Eylül', msgs: [
        ['them', 'Bu mesaj silindi', '22:48', { deleted: true }],
        ['them', 'Bu mesaj silindi', '22:49', { deleted: true }],
        ['me', '5 dakika.', '22:52'],
        ['them', 'selin kaan seni arıyor nerdesin', '23:52'],
        ['me', 'Cevapsız sesli arama', '00:14', { sys: true }],
        ['them', 'telefonu aç', '00:14'],
      ]},
    ],
  },
  {
    id: 'ekip', name: 'Düğün Ekibi 💍', initials: '💍', color: '#C9961B', last: '04:10', unread: 23, group: true,
    status: 'Kaan, Onur, Defne, İpek (organizasyon), Sen',
    days: [
      { day: '12 Eylül', msgs: [
        ['Onur', 'villa kaporası ödendi beyler bayanlar 🙌 fişi atıyorum', '13:01'],
        ['Onur', '📷 Fotoğraf', '13:01'],
        ['Defne', 'onur bey cömert 😍', '13:06'],
      ]},
      { day: '26 Eylül', msgs: [
        ['İpek', 'Yarın 12:00 çiçekçi, 13:00 ses kontrolü. Gelin hanım 09:00 kuaför 💐', '20:02'],
        ['Defne', 'prova yemeği efsane, balıklar 🐟', '21:10'],
        ['Kaan', '@Onur nerdesin ya sigara mı ekiyosun 😂', '23:48'],
        ['Onur', 'bakkal kapalıydı garipçeye kadar gittim, o da kapalı. otelin önündeyim geliyorum', '23:50'],
        ['Kaan', 'yolda selin\'i gördün mü', '23:50'],
        ['Onur', 'yok görmedim', '23:51'],
        ['Defne', 'selin hala yok mu?', '00:30'],
        ['Kaan', 'yok. telefonu da açmıyo', '00:31'],
        ['İpek', 'ben de çıkıyorum, fener tarafına bakalım', '00:40'],
        ['Defne', 'kimse uyumasın, jandarma sahili arıyor', '04:10'],
      ]},
    ],
  },
  {
    id: 'emir', name: 'Emir', initials: 'E', color: '#B5523B', last: '23:30', unread: 1,
    status: 'son görülme dün 23:38',
    days: [
      { day: '2 Ağustos', msgs: [
        ['them', 'davetiyeyi annenden duydum. tebrikler', '23:10'],
        ['me', 'teşekkür ederim emir. umarım sen de iyisindir', '23:40'],
      ]},
      { day: '26 Eylül', msgs: [
        ['them', 'yarın evleniyomuşsun gerçekten', '21:38'],
        ['them', 'o adamla evlenirsen pişman olursun selin. ben seni tanıyorum', '21:40', { ev: 'emir_threat' }],
        ['me', 'emir lütfen', '21:47'],
        ['them', 'rumelifenerindeyim. otelin önündeyim. bir kere konuşalım son kez', '22:15', { ev: 'emir_here' }],
        ['me', 'emir git. kaan görürse olay çıkar', '22:20'],
        ['me', 'cidden. gelmiyorum', '22:31'],
        ['them', 'tamam. gidiyorum', '22:41'],
        ['them', 'mutlu ol. gerçekten', '22:41'],
        ['them', 'beyoğluna geldim kafa dağıtıyorum. bi daha yazmicam', '23:30'],
      ]},
    ],
  },
  {
    id: 'nevin', name: 'Nevin Hn.', initials: 'N', color: '#8E6FA8', last: '23:15', unread: 1,
    status: 'son görülme dün 23:16',
    days: [
      { day: '20 Eylül', msgs: [
        ['them', 'Selin, masa düzeninde beni Kaan\'ın babasının ailesinden uzak oturtun lütfen.', '11:02'],
        ['me', 'tamam nevin hanım, ayarladım', '11:30'],
      ]},
      { day: '26 Eylül', msgs: [
        ['them', 'Başım ağrıdığı için erken çıktım, Hüseyin beni eve bıraktı.', '21:50'],
        ['them', 'Sofrada söylemedim ama söyleyeyim: Kaan\'ı bu acele evliliğe sen ittin. Bu düğün olmasa herkes için daha iyiydi.', '21:52', { ev: 'nevin_msg' }],
        ['me', 'nevin hanım yarın düğünümüz. lütfen', '22:03'],
        ['them', 'Evden aradım, açmadın. Sert konuştum, kusura bakma. Yarın 9\'da kuaförde ol, ben de geleceğim.', '23:15', { ev: 'nevin_landline' }],
      ]},
    ],
  },
  {
    id: 'anne', name: 'Annem', initials: 'A', color: '#C25B5B', last: '06:58', unread: 1,
    status: 'son görülme 06:58',
    days: [
      { day: '26 Eylül', msgs: [
        ['them', 'kızım yarın 9 kuaför unutma 💐', '20:15'],
        ['me', 'unutmam anne 😊', '20:20'],
        ['them', 'babanın kravatını da ütüledim, iki kere 😄', '20:21'],
        ['me', 'seni çok seviyorum biliyosun dimi', '22:58'],
        ['them', 'ben de kuzum. erken yat, gözlerin şiş olmasın', '23:02'],
      ]},
      { day: '27 Eylül', msgs: [
        ['them', 'günaydın gelinim 💐 kalktın mı', '06:58'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Kaan 🤍', type: 'missed', time: '05:50', day: 'Bugün' },
  { name: 'Kaan 🤍', type: 'missed', time: '03:12', day: 'Bugün' },
  { name: 'Defne', type: 'missed', time: '00:35', day: 'Bugün' },
  { name: 'Onur', type: 'missed', time: '00:14', day: 'Bugün' },
  { name: 'Kaan 🤍', type: 'missed', time: '00:05', day: 'Bugün' },
  { name: 'Nevin Hn. (Ev)', type: 'missed', time: '23:14', day: 'Dün' },
  { name: 'Annem', type: 'out', time: '20:24', day: 'Dün', dur: '6 dk' },
  { name: 'Nurten Hn. (muhasebe)', type: 'out', time: '11:52', day: 'Dün', dur: '4 dk' },
  { name: 'İpek (organizasyon)', type: 'in', time: '10:15', day: 'Dün', dur: '9 dk' },
];

export const MAILS = [
  {
    id: 'm1', from: 'Nurten Aydoğan', addr: 'nurten@ersoymimarlik.com', subject: 'Re: Boreal Danışmanlık ödemeleri', time: '11:40', date: '26 Eyl', unread: false, ev: 'accountant_mail',
    body: [
      'Selin Hanım merhaba,',
      'Sorduğunuz dört ödeme (12 Haziran, 30 Temmuz, 28 Ağustos, 25 Eylül) toplam 860.000 TL. Hepsi "proje danışmanlığı" faturasıyla kayda girmiş, onayları Onur Bey vermiş.',
      'Klasörde bir sözleşme göremedim. Boreal Danışmanlık\'ın hangi projede çalıştığını ben de bilmiyorum.',
      'Bu sabah Onur Bey\'e de sordum, size kendisi açıklayacağını söyledi.',
      'Düğününüz için şimdiden çok mutluluklar.\nNurten Aydoğan\nErsoy Mimarlık · Muhasebe',
    ],
    quote: '26 Eyl 09:12 tarihinde Selin Akay yazdı:\nNurten Hanım, Boreal Danışmanlık\'a giden ödemeler neyin karşılığı? Kaan\'a sormadan önce sizden duymak istiyorum.',
  },
  {
    id: 'm2', from: 'Kavak Koru Davet', addr: 'rezervasyon@kavakkoru.com', subject: 'Düğün programınız · 27 Eylül', time: '16:30', date: '24 Eyl', unread: false,
    body: [
      'Sevgili Selin Hanım ve Kaan Bey,',
      '27 Eylül Pazar günü 16:00 nikâh, 17:00 kokteyl, 19:00 yemek. 180 kişilik oturma düzeniniz onaylandı.',
      'Rüzgâr ihtimaline karşı bahçe çadırı kurulacaktır.',
    ],
  },
  {
    id: 'm3', from: 'Ersoy Mimarlık', addr: 'ofis@ersoymimarlik.com', subject: 'Ataşehir ofis projesi · teslim', time: '17:05', date: '23 Eyl', unread: false,
    body: [
      'Selin Hanım, Ataşehir ofis katının iç mimari çizimleri müşteriye teslim edildi. Ellerinize sağlık.',
      'Balayı dönüşü yeni proje toplantısını 12 Ekim\'e aldık.',
    ],
  },
];

export const SMS = [
  { from: 'Banka', text: 'ERSOY MIMARLIK LTD hesabindan 240.000,00 TL giden EFT. Alici: BOREAL DANISMANLIK LTD. Ikinci yetkili bilgilendirmesidir.', time: '25 Eyl 14:12' },
  { from: 'Banka', text: 'ERSOY MIMARLIK LTD hesabindan 210.000,00 TL giden EFT. Alici: BOREAL DANISMANLIK LTD. Ikinci yetkili bilgilendirmesidir.', time: '28 Ağu' },
  { from: 'Kavak Koru', text: 'Yarin 16:00 nikah toreniniz icin ekibimiz hazir. Mutluluklar!', time: '26 Eyl' },
  { from: 'Kuafor Lal', text: 'Selin Hanim, 27.09 saat 09:00 gelin paketi randevunuz onaylandi.', time: '25 Eyl' },
];

export const NOTES = [
  { id: 'n1', title: 'boreal?', date: '26 Eyl 01:20', ev: 'selin_note',
    body: 'boreal danışmanlık\n12 haz 180.000\n30 tem 230.000\n28 ağu 210.000\n25 eyl 240.000\n= 860.000 ?!\n\nhangi proje? kaan bilmiyor bence\nnurten hanıma sor (kaan\'a sormadan)\nkaan\'a nasıl söylerim. düğünden önce mi sonra mı' },
  { id: 'n2', title: 'düğün günü', date: '24 Eyl',
    body: '09:00 kuaför (annem + nevin hn. 🙃)\n12:00 çiçekçi\n14:00 fotoğrafçı, otel bahçesi\n16:00 nikah\nyüzükler → onur\'da' },
  { id: 'n3', title: 'yemin', date: '20 Eyl',
    body: 'kaan,\nseni ilk gördüğümde bir binanın planına bakıyordun ve "burası çok karanlık" demiştin.\nbenim hayatımda pencere açan sensin.\n(devamını yarın sabah yaz)' },
];

export const PHOTOS = [
  { id: 'p_plate', art: 'car|34 OT 2710|night|#22262E', date: '26 Eyl 2026', time: '23:16', file: 'IMG_20260926_231604.jpg', cam: 'Arka kamera · Gece modu', size: '2,4 MB', loc: 'Fener Yolu, Rumelifeneri', ev: 'plate_photo' },
  { id: 'p_dinner', art: 'group|prova yemeği · Fener Balık|night', date: '26 Eyl 2026', time: '21:05', file: 'IMG_20260926_210512.jpg', cam: 'Arka kamera', size: '3,1 MB', loc: 'Fener Balık, Rumelifeneri' },
  { id: 'p_sunset', art: 'sea|Rumelifeneri|dusk', date: '26 Eyl 2026', time: '19:12', file: 'IMG_20260926_191230.jpg', cam: 'Arka kamera', size: '3,6 MB', loc: 'Rumelifeneri Limanı' },
  { id: 'p_bank', art: 'screenshot|Banka · ERSOY MIMARLIK LTD · 240.000,00 TL giden EFT · Alıcı: BOREAL DANISMANLIK LTD', date: '25 Eyl 2026', time: '14:13', file: 'Screenshot_20260925_141322.png', cam: 'Ekran görüntüsü', size: '0,4 MB', loc: 'Ataşehir', ev: 'bank_sms' },
  { id: 'p_dress', art: 'portrait|son prova|day|#EDE6DA', date: '19 Eyl 2026', time: '15:30', file: 'IMG_20260919_153002.jpg', cam: 'Arka kamera', size: '2,8 MB', loc: 'Nişantaşı' },
  { id: 'p_car', art: 'car|34 OT 2710|day|#22262E', date: '12 Eyl 2026', time: '13:40', file: 'IMG_20260912_134011.jpg', cam: 'Arka kamera', size: '3,0 MB', loc: 'Kilyos', ev: 'onur_car' },
  { id: 'p_receipt', art: 'receipt|KİLYOS SAHİL VİLLA · 12.09.2026 13:01 · Kapora 45.000,00 TL · Kurumsal kart · BOREAL DANISMANLIK LTD', date: '12 Eyl 2026', time: '13:01', file: 'IMG-20260912-WA0014.jpg', cam: 'Sohbet\'ten kaydedildi · Düğün Ekibi', size: '0,6 MB', loc: 'Kilyos', ev: 'villa_receipt' },
];

export const CONTACTS = [['Annem', '#C25B5B'], ['Kaan 🤍', '#C08A5B'], ['Onur', '#4F7CAC'], ['Defne', '#5BA88E'], ['Nevin Hn.', '#8E6FA8'], ['Nevin Hn. (Ev)', '#8E6FA8'], ['Emir', '#B5523B'], ['İpek (organizasyon)', '#C9961B'], ['Nurten Hn. (muhasebe)', '#7A7A7A']];

// Bul: Selin'le konum paylaşan kişiler
export const FIND = [
  { name: 'Emir Karataş', color: '#B5523B', place: 'Asmalımescit, Beyoğlu', time: 'Dün 22:40 Rumelifeneri → 23:31 Asmalımescit', status: 'Telefonu 23:40\'tan beri kapalı', x: 0.14, y: 0.86, ev: 'emir_location' },
  { name: 'Onur Tekin', color: '#4F7CAC', place: 'Fener Butik Otel, Rumelifeneri', time: 'Son konum dün 22:54', status: 'Paylaşımı 22:54\'te durdurdu', x: 0.52, y: 0.42 },
  { name: 'Kaan 🤍', color: '#C08A5B', place: 'Rumelifeneri Jandarma Karakolu', time: 'Şimdi', status: 'Paylaşıyor', x: 0.46, y: 0.55 },
  { name: 'Annem', color: '#C25B5B', place: 'Ataşehir', time: 'Şimdi', status: 'Paylaşıyor', x: 0.88, y: 0.9 },
];

export const NOTIF_HISTORY = [
  { app: 'Sohbet', who: 'Kaan 🤍', text: 'selin lütfen', time: '05:52' },
  { app: 'Sohbet', who: 'Düğün Ekibi 💍', text: 'Defne: kimse uyumasın, jandarma sahili arıyor', time: '04:10' },
  { app: 'Sohbet', who: 'Onur', text: 'selin kaan seni arıyor nerdesin', time: '23:52' },
  { app: 'Sohbet', who: 'Kaan 🤍', text: 'onur sigara almaya gitti yarım saat oldu hala yok 😂', time: '23:24' },
  { app: 'Telefon', who: 'Nevin Hn. (Ev)', text: 'Cevapsız arama · 0212 ••• 31 48 · sabit hat, Nişantaşı', time: '23:14', key: true, ev: 'nevin_landline' },
  { app: 'Sohbet', who: 'Onur', text: 'lütfen selin. 5 dakika. sonra ne istersen yap', time: '22:49', key: true, ev: 'deleted_msg' },
  { app: 'Sohbet', who: 'Onur', text: 'fenerin altındaki merdivenler. 23:00. kaan\'a bir şey söylemeden önce beni bir dinle', time: '22:48', key: true, ev: 'deleted_msg' },
  { app: 'Sohbet', who: 'Emir', text: 'rumelifenerindeyim. otelin önündeyim…', time: '22:15' },
  { app: 'E-posta', who: 'Nurten Aydoğan', text: 'Re: Boreal Danışmanlık ödemeleri', time: '11:40' },
];

export const PAIRS = [
  [['plate_photo', 'onur_car'], 'Selin\'in 23:16\'da fenerin dibinde çektiği araba Onur\'un arabası. Onur "Garipçe\'ye sigara almaya gittim" diyor.'],
  [['bank_sms', 'villa_receipt'], 'Şirketten para çekilen Boreal Danışmanlık, Onur\'un ayarladığı villanın kaporasını da ödemiş.'],
  [['emir_here', 'emir_location'], 'Emir 22:41\'de Rumelifeneri\'nden ayrılmış, 23:31\'de Beyoğlu\'nda. Selin 23:16\'da hayattaydı.'],
  [['deleted_msg', 'kaan_cig'], 'Onur, Selin\'i 23:00\'te fenerin altına çağırmış; kendisi 22:55\'te "sigara almaya" çıkmış.'],
];

export const TIMELINE = [
  ['26 Eyl 23:00', 'Adli tıp: ölüm saati 23:00 – 00:30', true],
  ['27 Eyl 06:10', 'Bir balıkçı Selin\'i kayalıklarda buluyor', false],
];

export const TIPS = {
  p_plate: '23:16. Telefondaki son fotoğraf. Bu plakayı başka bir yerde gördün mü?',
  p_receipt: 'Fişin son satırını oku. Kaporayı kim ödemiş?',
  notif: '22:48 ve 22:49: Onur\'un sohbetinde silinen iki mesaj bunlar.',
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 40, title: 'Haberler', text: 'Rumelifeneri\'nde düğünden bir gece önce acı ölüm: gelin adayı kayalıklarda bulundu.' },
  { id: 'onur1', kind: 'msg', chat: 'onur', after: 110, texts: ['bu telefon kimdeyse lütfen beni arasın', 'ben kaan\'ın sağdıcıyım. kaan konuşacak durumda değil', 'aileyle ilgili bir şey çıkarsa önce bana söyleyin, ben idare ederim'] },
  { id: 'r_plate', kind: 'radio', ev: 'plate_photo', text: 'Plakayı sorgulattım: 34 OT 2710 bir şirket aracı. Kayıtlı olduğu firma Boreal Danışmanlık Ltd. Bu isim sana bir şey söylüyor mu?' },
  { id: 'r_emir', kind: 'radio', ev: 'emir_location', text: 'Emir 23:31\'de Beyoğlu\'nda. Selin 23:16\'da fener yolunda fotoğraf çekiyordu. Emir yetişemezdi. Başkasına bak.' },
  { id: 'onur2', kind: 'msg', chat: 'onur', ev: 'deleted_msg', texts: ['mesajları okuyorsanız yanlış anlamayın', 'selin\'le düğün sürprizini konuşacaktık sadece', 'kaan\'a söylemeyin lütfen. sürprizdi'] },
];

export const ACCUSE = {
  who: [
    { id: 'onur', label: 'Onur Tekin' },
    { id: 'emir', label: 'Emir Karataş' },
    { id: 'nevin', label: 'Nevin Ersoy' },
    { id: 'accident', label: 'Kimse, ayağı kaydı' },
  ],
  why: [
    { id: 'money', label: 'Şirketten çekilen paranın ortaya çıkması' },
    { id: 'jealousy', label: 'Kıskançlık, eski ilişki' },
    { id: 'family', label: 'Ailenin bu evliliği istememesi' },
    { id: 'love', label: 'Selin\'e karşılıksız aşk' },
  ],
  answer: { who: 'onur', why: 'money' },
  claims: [
    { text: 'Boreal Danışmanlık şirketin dışarıdan çalıştığı bir firma. Ben sadece faturaları onaylıyorum, kimin olduğunu bile bilmem.', ok: ['villa_receipt'], reply: 'Kart... Villayı ben ayarladım, kartları karıştırmışım. Sonra şirkete geri ödeyecektim.' },
    { text: 'Selin\'in para meselesinden haberi yoktu. Olsa Kaan\'a söylerdi, benimle ne işi var?', ok: ['bank_sms', 'accountant_mail', 'selin_note'], reply: 'Nurten Hanım sabah söyledi, evet. Selin sormuş. Ben de açıklayacaktım. Düğünden sonra.' },
    { text: 'O gece Selin\'le hiç konuşmadım. Bir yere çağırmadım.', ok: ['deleted_msg'], reply: 'Konuşmak istedim, evet. Fenerin altına çağırdım. Ama o gelmedi. Bekledim, gelmedi.' },
    { text: 'Ben Garipçe\'ye sigara almaya gittim. Fenerin oraya hiç uğramadım.', ok: ['plate_photo', 'kaan_cig'], reply: '...Geldi. Bağırmadı bile. "Kaan\'a bu gece söyleyeceğim" dedi, telefonu çıkardı. Telefonu almak için koluna uzandım. Kaya ıslaktı. Sonra telefonu taşların arasına ittim ve otele döndüm. Bütün gece Kaan\'ın yanında oturdum. Yüzükler cebimdeydi.' },
  ],
};

export const ENDING = {
  title: 'Onur Tekin öğleden sonra 14:20\'de tutuklandı.',
  paras: [
    'Nikâh saati 16:00\'ydı. Kavak Koru\'daki sandalyeler akşama kadar dizili kaldı.',
    'Onur bir yıldır Ersoy Mimarlık\'tan para çekiyordu. Boreal Danışmanlık\'ı kendi kurmuş, sahte danışmanlık faturalarıyla 860.000 lirayı oraya aktarmıştı. Selin şirketin ikinci yetkilisiydi; banka her transferde ona da mesaj atıyordu.',
    'Muhasebeci sabah sorunca Onur, Selin\'in bildiğini anladı. Fenerin altına "konuşmak için" çağırdı. Selin o gece Kaan\'a söyleyeceğini söyleyince telefonunu almak istedi. Rüzgârlı kayalıklarda Selin düştü. Selin\'in son fotoğrafı, Onur\'un arabasıydı.',
    'Kaan yüzükleri Onur\'un ceketinin cebinden çıkan bir zarfın içinde teslim aldı. Hiçbir şey söylemedi.',
  ],
  art: 'sea|Rumelifeneri|dusk', credit: 'Rumelifeneri · 26 Eylül, 19:12 · Selin\'in son gün batımı',
  motive: 'Onur\'dan şüphelenmekte haklıydın ama sebebi yanlış kurdun. Avukatı "kanıtsız bir aşk hikâyesi" dedi, dosya zayıf kaldı.',
  weak: 'Onur\'un yalanlarını çürütemedin. Cenazede tabutu Kaan\'la birlikte o taşıdı.',
  wrong: {
    emir: 'Emir gözaltına alındı. Ama telefonunun konumu ve Asmalımescit\'teki bir barın kamerası onu 23:31\'de Beyoğlu\'nda gösteriyordu. Ertesi gün serbest kaldı.',
    nevin: 'Nevin Ersoy gözaltına alındı. Sabit hattan yapılan arama onu 23:14\'te Nişantaşı\'ndaki evinde gösteriyordu. Kaan annesiyle uzun süre konuşmadı.',
    accident: 'Dosya kaza olarak kapandı. Onur, iptal edilen düğünün kaporasını da şirketten ödedi.',
  },
};
