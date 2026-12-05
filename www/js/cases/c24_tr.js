// "Muhtar": bölüm 24 vaka verisi (3. sezon).

export const META = { title: 'Muhtar', place: 'Kocapınar, Şuhut, Afyonkarahisar', season: 3 };

export const CASE = {
  id: 24,
  fileNo: '2027/0812',
  owner: 'Hasan Çetin',
  tagline: "Kocapınar'ın pınarı bu yaz kurudu. Pınarı savunan muhtar, köyün su deposunda boğulmuş bulundu.",
  briefing: [
    "Çoban Rüstem'in ifadesi: \"Sabah ezanından sonra koyunları çıkardım. Deponun kapağı açıktı. Baktım, muhtar suyun içinde.\"",
    "Hasan Çetin, 63, dört dönemdir Kocapınar muhtarı. Bu sabah 10:00'da kaymakamlıkta, köyün suyunu kurutan sondaj kuyusuna karşı itirazını anlatacaktı.",
    "Jandarma 'yaşlı adam karanlıkta merdivenden kaymış' diyor. Telefonu deponun dibinde, otların arasında bulundu.",
  ],
  radio: "Jandarma dosyayı bize yolladı, kaymakam da arayıp 'aile meselesi, uzatmayın' dedi. Kaymakam uzatmayın diyorsa ben uzatırım. Telefonu aç, muhtar dün gece kimle buluştu?",
  phone: "Depo merdiveninin dibinde, kuru otların arasında bulundu. Ekranında yağlı bir parmak izi var. Desen kilidiyle kilitli.",
  pinHints: [
    "Ekrandaki iz ile Ayşe'nin 'kuyu' sözü aynı şekli anlatıyor. Bir kuyunun ya da bardağın kesitini düşün.",
    "Sol üstten aşağı in, alt sırayı geç, sağdan yukarı çık: bir U. 1-4-7-8-9-6-3.",
  ],
  date: "Perşembe, 12 Ağustos", dateShort: "Per 12 Ağu", clock: '07:15', battery: 9,
  rain: false, wifi: 'Muhtarlik_Wifi', device: 'Nova 8',
  weather: { temp: '19°', place: "Şuhut, açık", city: "Şuhut", now: "Açık · Hissedilen 18°", desc: "Öğleden sonra 33°, kurak", note: "Dün gece açık ve rüzgârsız. Ay 22:40'ta battı; gece yarısına doğru zifiri karanlık. Son yağış 41 gün önce." },
  map: { street: 'Depo yolu', water: 'Kocapınar' },
  lock: [['Kocapınar Köyü 🌾 (14)', "Rüstem: MUHTAR DEPODA. jandarma çağırın", '05:44'], ['Mehmet oğlum (3)', "baba", '01:15'], ["Zeliha'm", "Cevapsız arama (2)", '01:10', 'phone']],
  question: "Muhtar Hasan Çetin'in ölümünden kim sorumlu?",
  room: 'Sorgu odası · Şuhut İlçe Jandarma · 13:30',
  victim: {
    name: 'Hasan Çetin',
    age: 63,
    job: 'Kocapınar köyü muhtarı',
    facts: [
      ["Adres", "Kocapınar köyü, Cami Sk. No:3, Şuhut / Afyonkarahisar"],
      ["Bulunduğu", "12 Ağustos 05:40, köyün su deposunda; çoban Rüstem buldu"],
      ["Telefonun kilidi", "Desen. Ekrandaki yağ izi sol üst köşeden dümdüz aşağı iniyor, alttan dönüp sağdan yukarı çıkıyor. Torunu Ayşe: \"Dedeme desen olarak kuyu çizmeyi öğrettim. Suyu unutmaz o.\""],
    ],
    reportTitle: 'Adli tıp ön raporu',
    coroner: "Ölüm saati 23:30 – 00:15. Suda boğulma. Başın arkasında metal basamakla uyumlu bir darbe. Gömleğin yakası yırtık, iki düğmesi kopuk; sağ elmacık kemiğinde düşmeyle açıklanamayan taze bir ezik.",
    pin: '1478963',
    lockType: 'pattern',
  },
  suspects: [
    { id: 'gokhan', name: 'Gökhan Uçar', role: 'Parlak Enerji GES projesinin saha temsilcisi', note: "Sondaj kuyusunu açan şirketin adamı. İfadesinde dün gece Afyon'da otelde olduğunu, muhtarla sadece telefonda konuştuğunu söyledi.", color: '#C9861B' },
    { id: 'alirza', name: 'Ali Rıza Doğan', role: 'Muhtarın rakibi, tarlasını şirkete kiraladı', note: "Geçen hafta köy grubunda muhtara 'seni o depoya atarız' yazdı. Herkes okudu.", color: '#6B4E3D' },
    { id: 'mehmet', name: 'Mehmet Çetin', role: 'Muhtarın oğlu, Afyon\'da yaşıyor', note: "Borç içinde. Babasından tarlayı şirkete kiraya vermesini istiyordu. Gece köye gelmiş.", color: '#4A7A9B' },
    { id: 'bekir', name: 'Bekir Aslan', role: 'Köyün sucusu, pompa ve depo onda', note: "Deponun anahtarı onda. Muhtar geçen hafta onu gece tankerlere su satmakla suçlamış.", color: '#6E8B3D' },
  ],
};

export const EVIDENCE = {
  hydro_report:   { title: 'Üniversite raporu: pınarı sondaj kuyusu kurutuyor', time: '28 Tem 14:10', note: 'Kaynağın debisi Mart\'tan bu yana %81 düşmüş; 320 m ötedeki 190 m derinlikli kuyuyla aynı yeraltı suyundan besleniyor.', app: 'E-posta', key: true },
  kaymakam_mail:  { title: 'Kaymakamlık: itiraz geri çekilmezse ruhsat askıya alınacak', time: '9 Ağu 16:05', note: 'Bütün proje 12 Ağustos sabah 10:00\'daki toplantıya bağlıydı.', app: 'E-posta', key: true },
  bribe_msg:      { title: 'Gökhan: "konuştuğumuz rakam masada. iki yüz"', time: '6 Ağu 14:22', note: 'Muhtara para teklif etmiş, üstüne "köye bir güzellik".', app: 'Sohbet', key: true },
  vehicle_permit: { title: 'Mera giriş izni: 03 PE 417, tek yetkili Gökhan Uçar', time: '2 Ağu 10:00', note: 'Şirketin beyaz pikabını yalnızca Gökhan kullanıyor.', app: 'E-posta', key: true },
  gokhan_hotel:   { title: 'Gökhan, 22:40: "afyon\'dayım otelde"', time: '11 Ağu 22:40', note: 'İki dakika önce muhtarla dört dakika telefonda konuşmuş.', app: 'Sohbet', key: true },
  depot_photo:    { title: 'Muhtarın son fotoğrafı: depoda 03 PE 417', time: '11 Ağu 23:31', note: 'Flaşla çekilmiş. Depo başında, farları yanık bir beyaz pikap. Plaka okunuyor.', app: 'Galeri', key: true },
  bekir_deleted:  { title: 'Bekir\'in sildiği mesaj: "gökhan beyin kamyoneti depo yoluna saptı"', time: '11 Ağu 23:29', note: 'Köy grubuna yazmış, hemen silmiş. Bildirim geçmişinde duruyor.', app: 'Ayarlar', key: true },
  hatice_msg:     { title: 'Hatice Teyze: "depo yolundan beyaz bi kamyonet indi hızlı hızlı"', time: '11 Ağu 23:52', note: 'Ölüm saatinin hemen ardından, depo yolundan inen beyaz bir araç.', app: 'Sohbet', key: true },
  voice:          { title: 'Ses kaydı, 23:34', time: '11 Ağu 23:34', note: 'Bir adam "panelleri yıkamaya su lazım" diyor, rakamı üç yüze çıkarıyor. Muhtar kayıt aldığını söyleyince boğuşma, düşme, su.', app: 'Ses Kaydedici', key: true },
  petition:       { title: 'Dilekçe: 147 imza, kaymakamlığa', time: '10 Ağu 19:20', note: 'Köyün yarısından çoğu muhtarın arkasında.', app: 'Galeri' },
  alirza_threat:  { title: 'Ali Rıza: "gerekirse seni o depoya atarız"', time: '4 Ağu 21:07', note: 'Köyün önünde açık tehdit. Tarlasını şirkete kiralamış.', app: 'Sohbet' },
  alirza_wedding: { title: 'Dereköy düğünü, 23:36: Ali Rıza halayın başında', time: '11 Ağu 23:36', note: 'Kayıt sürerken Ali Rıza 8 km ötede, düğünde.', app: 'Galeri', alibi: 'alirza' },
  mehmet_debt:    { title: 'Mehmet: "imzala şu kira kağıdını baba"', time: '11 Ağu 20:58', note: 'Bankaya borçlu. Babasıyla sert konuşmuş.', app: 'Sohbet' },
  mehmet_find:    { title: 'Mehmet\'in konumu: 23:47 Afyon, 00:41 köy', time: '12 Ağu 00:41', note: 'Ölüm saatinde 40 km ötede, Afyon\'da. Köye muhtar öldükten sonra varmış.', app: 'Bul', alibi: 'mehmet' },
  water_theft:    { title: 'Gece tankeri: 03 AK 552, köyün deposunda', time: '2 Ağu 01:20', note: 'Biri köyün suyunu geceleri tankerle satıyor. Bekir\'in haberi var.', app: 'Notlar' },
};

export const HINTS = [
  'Kilit bir desen. Kurban bilgilerinde ekrandaki iz ve torununun sözü var.',
  'Köy grubunu oku. Dün gece 23:00\'ten sonra kim ne yazmış?',
  'Galeride muhtarın son fotoğrafına bak. Plaka kimin? E-postalarda bir izin yazısı var.',
  'Gökhan saat kaçta "oteldeyim" yazmış? Arama kaydında ondan hemen önce ne var?',
  'Gruptan silinmiş bir mesaj var. Ayarlar > Bildirimler > Bildirim geçmişi.',
  'Ali Rıza ve Mehmet\'in o saatte nerede olduğunu gösteren bir fotoğraf ve bir konum var.',
  'Ayşe dedesine kayıt tuşunu öğretmiş. Ses Kaydedici\'ye bak.',
];

export const CHATS = [
  {
    id: 'koy', name: 'Kocapınar Köyü 🌾', initials: 'KK', color: '#7A8B4E', last: '05:46', unread: 14, group: true,
    status: 'Ali Rıza, Hatice, Bekir, Rüstem, Murat ve 79 kişi',
    days: [
      { day: '4 Ağustos', msgs: [
        ['me', 'cuma namazından sonra dilekçeye imza toplıycaz. pınar kurudu, görmeyen kalmadı', '13:10'],
        ['Ali Rıza', 'senin inadın yüzünden bu köy fakir kalacak muhtar', '21:02'],
        ['Ali Rıza', 'şirket bize yol yapacak, iş verecek. sen su diyon', '21:03'],
        ['Ali Rıza', 'gerekirse seni o depoya atarız, köy de kurtulur', '21:07', { ev: 'alirza_threat' }],
        ['Hatice', 'ayıp ali rıza. yaşına başına bak', '21:10'],
        ['me', 'ben suyumu satmam ali rıza. sen tarlanı sat istersen', '21:15'],
      ]},
      { day: '11 Ağustos', msgs: [
        ['me', 'sular gene kesildi. depoya bakıcam. bekir sen de pompaya bak', '23:08'],
        ['Bekir', 'Bu mesaj silindi', '23:29', { deleted: true }],
        ['Murat', 'dereköy düğününden selam 🎉 ali rıza emmi halayın başında, bırakmıyo mendili', '23:36'],
        ['Hatice', 'depo yolundan farı yanık bi beyaz kamyonet indi hızlı hızlı. tanker mi gene', '23:52', { ev: 'hatice_msg' }],
        ['Bekir', 'benim değil ben evdeyim', '23:55'],
      ]},
      { day: '12 Ağustos', msgs: [
        ['Rüstem', 'MUHTAR DEPODA. jandarma çağırın', '05:44'],
        ['Hatice', 'ya rabbim', '05:46'],
      ]},
    ],
  },
  {
    id: 'gokhan', name: 'Gökhan Bey (Parlak)', initials: 'GU', color: '#C9861B', last: '22:40', unread: 1,
    status: 'son görülme 06:58',
    days: [
      { day: '2 Ağustos', msgs: [
        ['them', 'muhtarım mera giriş iznimiz kaymakamlıkta. araç plakası falan hepsi yazılı. siz de bir uygunluk imzası atarsanız iş kolaylaşır', '10:12'],
        ['me', 'atmam', '10:40'],
      ]},
      { day: '6 Ağustos', msgs: [
        ['them', 'muhtarım konuştuğumuz rakam masada. iki yüz. köye de bi güzellik yaparız, cami avlusu, ne isterseniz 🙂', '14:22', { ev: 'bribe_msg' }],
        ['me', 'gökhan bey ben bu köyün suyunu satmam. git başka kapıya', '14:50'],
        ['them', 'su devletin muhtarım. ruhsat bizde. ben sizin iyiliğiniz için söylüyorum', '14:52'],
      ]},
      { day: '11 Ağustos', msgs: [
        ['them', 'muhtarım afyon\'dayım otelde. yarın 10\'da kaymakamlıkta görüşürüz inşallah', '22:40', { ev: 'gokhan_hotel' }],
      ]},
    ],
  },
  {
    id: 'mehmet', name: 'Mehmet oğlum', initials: 'M', color: '#4A7A9B', last: '01:15', unread: 3,
    status: 'son görülme 07:02',
    days: [
      { day: '11 Ağustos', msgs: [
        ['them', 'baba imzala şu kira kağıdını. 450 bin veriyorlar sadece aşağı tarlaya', '20:58', { ev: 'mehmet_debt' }],
        ['them', 'bankadan gene aradılar', '20:59'],
        ['me', 'o tarla dedenin. su da köyün. imzalamam oğlum', '21:30'],
        ['them', 'sen o kuyuyla beraber gömüleceksin baba', '21:31'],
        ['me', 'sen bilirsin', '21:40'],
        ['them', 'baba yola çıktım geliyorum. yüz yüze konuşcaz', '23:50'],
        ['them', 'baba neredesin anam ağlıyor', '00:52'],
        ['them', 'baba', '01:15'],
      ]},
    ],
  },
  {
    id: 'bekir', name: 'Bekir sucu', initials: 'B', color: '#6E8B3D', last: '23:01', unread: 0,
    status: 'son görülme 06:40',
    days: [
      { day: '3 Ağustos', msgs: [
        ['me', 'bekir gece depodan tankere su veren kim', '08:15'],
        ['them', 'vallah billah benim haberim yok muhtarım', '08:40'],
        ['me', 'yalan söyleme bana. babanı da tanırdım ben', '08:42'],
        ['them', 'muhtarım... sonra konuşalım', '08:50'],
      ]},
      { day: '11 Ağustos', msgs: [
        ['them', 'muhtarım pompa gene attı, depo boşalıyo', '22:55'],
        ['me', 'çıkıcam bakmaya', '23:01'],
      ]},
    ],
  },
  {
    id: 'ayse', name: 'Ayşe kızım 🌸', initials: 'A', color: '#B5527A', last: '06:31', unread: 2,
    status: 'son görülme 06:45',
    days: [
      { day: '1 Ağustos', msgs: [
        ['them', 'dedecim telefonun hazır 📱 desen şifren: kuyu 😄 soldan aşağı in, alttan geç, sağdan çık', '15:20'],
        ['them', 'bi de kırmızı yuvarlak tuş ses kaydı. önemli bi şey olursa bas dede', '15:21'],
        ['me', 'tamam kızım. sen okuluna bak', '15:40'],
      ]},
      { day: '11 Ağustos', msgs: [
        ['me', 'ayşe kızım yarın kaymakama gidicem. dua et', '22:15'],
        ['them', 'dede sen haklısın. pınar kurudu ya, herkes görüyo 💧', '22:30'],
        ['them', 'ben de gelcem cumartesi, çeşmeye beraber bakarız', '22:31'],
      ]},
      { day: '12 Ağustos', msgs: [
        ['them', 'dede?', '06:20'],
        ['them', 'anneannem aradı. dede lütfen aç', '06:31'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: "Zeliha'm", type: 'missed', time: '01:10', day: 'Bugün' },
  { name: "Zeliha'm", type: 'missed', time: '00:30', day: 'Bugün' },
  { name: 'Gökhan Bey (Parlak)', type: 'in', time: '22:38', day: 'Dün', dur: '4 dk' },
  { name: 'Ayşe kızım 🌸', type: 'out', time: '22:20', day: 'Dün', dur: '2 dk' },
  { name: 'Mehmet oğlum', type: 'in', time: '21:15', day: 'Dün', dur: '6 dk' },
  { name: 'Şuhut Kaymakamlığı', type: 'in', time: '15:20', day: 'Dün', dur: '3 dk' },
  { name: 'Bekir sucu', type: 'out', time: '08:12', day: '3 Ağu', dur: '1 dk' },
];

export const MAILS = [
  {
    id: 'm1', from: 'Şuhut Kaymakamlığı', addr: 'yaziisleri@suhut.gov.tr', subject: 'Toplantı: Parlak Enerji GES projesi, 12.08.2027 10:00', time: '16:05', date: '9 Ağu', unread: false, ev: 'kaymakam_mail',
    body: [
      'Kocapınar Köyü Muhtarlığına,',
      'Muhtarlığınızın Parlak Enerji A.Ş. sondaj kuyusuna ilişkin itirazı 12.08.2027 Perşembe saat 10:00\'da kaymakamlık toplantı salonunda görüşülecektir.',
      'İtirazın geri çekilmemesi ve bilimsel raporun kurulca kabul edilmesi halinde mera tahsis değişikliği ve sondaj ruhsatı askıya alınacaktır.',
      'Şirket temsilcisi Gökhan Uçar\'ın da katılımı sağlanmıştır.',
    ],
  },
  {
    id: 'm2', from: 'Afyon Kocatepe Üniv. Jeoloji Müh.', addr: 'hidrojeoloji@aku.edu.tr', subject: 'Kocapınar kaynağı ön raporu', time: '14:10', date: '28 Tem', unread: false, ev: 'hydro_report',
    body: [
      'Sayın Muhtar,',
      'Kocapınar kaynağının debisi Mart ayında 4,1 l/sn iken Temmuz sonunda 0,8 l/sn olarak ölçülmüştür (%81 azalma).',
      'Kaynak, 320 m mesafedeki 190 m derinlikli sondaj kuyusu ile aynı akiferden beslenmektedir. Düşüşün kuraklıkla açıklanması mümkün değildir; komşu köylerin kaynaklarında aynı dönemde azalma %12\'dir.',
      'Doç. Dr. Serap Yüce',
    ],
  },
  {
    id: 'm3', from: 'Parlak Enerji A.Ş.', addr: 'saha@parlakenerji.com.tr', subject: 'Mera giriş izni talebi (bilgi)', time: '10:00', date: '2 Ağu', unread: false, ev: 'vehicle_permit',
    body: [
      'Kocapınar Köyü Muhtarlığına bilgi için,',
      'Sondaj sahasına giriş yapacak araç: 03 PE 417 (beyaz pikap, şirket logolu).',
      'Aracın tek yetkili kullanıcısı saha temsilcimiz Gökhan Uçar\'dır. Başka personel aracı kullanmamaktadır.',
      'Parlak Enerji A.Ş. · Afyon Şantiye',
    ],
  },
  {
    id: 'm4', from: 'e-Devlet', addr: 'bildirim@turkiye.gov.tr', subject: 'Muhtarlık bilgi sistemi: şifre yenileme', time: '09:12', date: '1 Ağu', unread: false,
    body: ['Muhtarlık Bilgi Sistemi şifreniz yenilenmiştir. Bu işlemi siz yapmadıysanız ilçe yazı işlerine başvurunuz.'],
  },
];

export const SMS = [
  { from: 'e-Devlet', text: 'Sayın Hasan ÇETİN, 12.08.2027 10:00 Şuhut Kaymakamlığı toplantı hatırlatması.', time: '11 Ağu 20:00' },
  { from: 'Banka', text: 'Tarımsal kredi taksidiniz 8.450,00 TL. Son ödeme 15.08.2027.', time: '10 Ağu' },
  { from: 'Eczane', text: 'Reçeteniz hazır: Zeliha ÇETİN göz damlası. Şuhut Merkez Eczanesi.', time: '9 Ağu' },
];

export const NOTES = [
  { id: 'n1', title: 'kaymakam perşembe', date: '11 Ağu 21:50', body: 'dilekçe 147 imza\nüniversite raporu (ayşe çıktı aldı)\npınar martta 4 litre, şimdi bir avuç\ngökhan beyin 200 lük teklifini de söyliycem\nkravat. zeliha ütüledi' },
  { id: 'n2', title: 'bekir', date: '3 Ağu 08:30', body: 'gece tanker kimin?\n2 ağustos 01:20 depo başında tanker gördüm, fotosunu çektim. 03 AK 552\nsabah depo yarı\nbekir ağlamaklı. biri para veriyo buna', ev: 'water_theft' },
  { id: 'n3', title: 'ilaçlar', date: '1 Ağu', body: 'tansiyon sabah\nşeker akşam\nzeliha\'nın göz damlası (eczane)' },
  { id: 'n4', title: 'pınar', date: '20 Tem', body: 'babam derdi ki pınar kurursa köy dağılır\n1987 kuraklığında bile akmıştı\nşimdi taş' },
];

export const PHOTOS = [
  { id: 'p_depot', art: 'car|03 PE 417|night|#EDEDED', date: '11 Ağu 2027', time: '23:31', file: 'IMG_20270811_233108.jpg', cam: 'Arka kamera · flaş', size: '1,9 MB', loc: 'Kocapınar su deposu', ev: 'depot_photo' },
  { id: 'p_wedding', art: 'party|DEREKÖY DÜĞÜNÜ|night', date: '11 Ağu 2027', time: '23:36', file: 'IMG-20270811-WA0112.jpg', cam: 'Sohbet\'ten kaydedildi · köy grubu · Murat · çekim 23:36', size: '1,4 MB', loc: 'Dereköy, Şuhut', ev: 'alirza_wedding' },
  { id: 'p_truck', art: 'car|03 PE 417|day|#EDEDED', date: '3 Ağu 2027', time: '11:05', file: 'IMG_20270803_110512.jpg', cam: 'Arka kamera', size: '3,0 MB', loc: 'Kocapınar, kahvehane önü' },
  { id: 'p_tanker', art: 'car|03 AK 552 · TANKER|night|#8C8C8C', date: '2 Ağu 2027', time: '01:20', file: 'IMG_20270802_012040.jpg', cam: 'Arka kamera', size: '1,7 MB', loc: 'Kocapınar su deposu', ev: 'water_theft' },
  { id: 'p_petition', art: 'doc|ŞUHUT KAYMAKAMLIĞINA · 147 İMZA', date: '10 Ağu 2027', time: '19:20', file: 'IMG_20270810_192033.jpg', cam: 'Arka kamera', size: '2,6 MB', loc: 'Kocapınar, muhtarlık', ev: 'petition' },
  { id: 'p_spring', art: 'mountain|KOCAPINAR ÇEŞMESİ · 1952|day', date: '9 Ağu 2027', time: '07:40', file: 'IMG_20270809_074002.jpg', cam: 'Arka kamera', size: '3,3 MB', loc: 'Kocapınar, köy meydanı' },
  { id: 'p_drill', art: 'sign|PARLAK ENERJİ · SONDAJ SAHASI · GİRİLMEZ|day', date: '9 Ağu 2027', time: '08:05', file: 'IMG_20270809_080511.jpg', cam: 'Arka kamera', size: '2,8 MB', loc: 'Kocapınar merası' },
  { id: 'p_ayse', art: 'portrait|Ayşe · lise mezuniyeti|day|#5B7CC9', date: '21 Haz 2026', time: '17:12', file: 'IMG_20260621_171244.jpg', cam: 'Arka kamera', size: '3,1 MB', loc: 'Afyonkarahisar' },
];

export const VOICE = {
  name: 'Kayıt 23:34',
  date: '11 Ağu 2027, 23:34',
  dur: 200,
  ev: 'voice',
  lines: [
    [3, '[rüzgâr yok, uzakta köpek havlıyor]', 'sfx'],
    [10, 'Adam: Muhtarım, bu kuyu sizin kuyunuz değil. Devletin. Ruhsat bizde.', 'v1'],
    [19, 'Hasan: Ruhsat senin olsun. Su köyün. Kırk yıldır bu pınardan içtik, pınar kurudu oğlum.', 'v2'],
    [31, 'Adam: Panelleri yıkamaya su lazım. Ben de istemezdim böyle olsun.', 'v1'],
    [40, 'Adam: Masadaki rakamı üçe çıkarıyorum. Yarın sabah itirazı geri çekin, yeter.', 'v1'],
    [52, 'Hasan: Üç yüz binle köyün çeşmesini mi alacan? Yok.', 'v2'],
    [60, 'Hasan: Bak, bu telefon kaydediyo. Yarın kaymakama da dinletcem.', 'v2'],
    [68, 'Adam: Ne? Ver şunu. Muhtarım ver şunu!', 'v1'],
    [74, '[boğuşma, metal kapağın üstünde ayak sesleri]', 'sfx'],
    [81, 'Hasan: Bırak! Bırak yakamı!', 'v2'],
    [86, '[merdivende tangırtı]', 'sfx'],
    [90, '[suya düşme sesi]', 'sfx'],
    [104, 'Adam, nefes nefese: Muhtarım? ...Muhtarım!', 'v1'],
    [118, '[uzun sessizlik, su şıpırtısı]', 'sfx'],
    [140, '[otların arasında adımlar; biri bir şey arıyor]', 'sfx'],
    [165, '[araba kapısı, motor çalışıyor]', 'sfx'],
    [180, '[motor sesi uzaklaşıyor]', 'sfx'],
    [195, '[cırcır böcekleri]', 'sfx'],
  ],
};

export const VOICE_OTHERS = [["Kayıt 001 · deneme dede 😄", "1 Ağu 2027 · 15:25", 6], ["Kayıt 002 · köy toplantısı", "4 Ağu 2027 · 13:30", 412]];

export const FIND = [
  { name: 'Mehmet oğlum', color: '#4A7A9B', place: 'Kocapınar köyü, Cami Sk. No:3', time: 'Son konum 07:10', status: 'Paylaşıyor · konum geçmişi: 23:47 Afyon, Erenler Mh. → 00:41 Kocapınar', x: 0.46, y: 0.52, ev: 'mehmet_find' },
  { name: 'Ayşe kızım 🌸', color: '#B5527A', place: 'Afyonkarahisar, Kız Öğrenci Yurdu', time: 'Şimdi', status: 'Paylaşıyor', x: 0.12, y: 0.18 },
];

export const NOTIF_HISTORY = [
  { app: 'Sohbet', who: 'Ayşe kızım 🌸', text: 'anneannem aradı. dede lütfen aç', time: '06:31' },
  { app: 'Sohbet', who: 'Kocapınar Köyü 🌾', text: 'Rüstem: MUHTAR DEPODA. jandarma çağırın', time: '05:44' },
  { app: 'Sohbet', who: 'Mehmet oğlum', text: 'baba', time: '01:15' },
  { app: 'Telefon', who: "Zeliha'm", text: 'Cevapsız arama', time: '00:30' },
  { app: 'Sohbet', who: 'Kocapınar Köyü 🌾', text: 'Hatice: depo yolundan farı yanık bi beyaz kamyonet indi…', time: '23:52' },
  { app: 'Sohbet', who: 'Mehmet oğlum', text: 'baba yola çıktım geliyorum', time: '23:50' },
  { app: 'Sohbet', who: 'Kocapınar Köyü 🌾', text: 'Murat: dereköy düğününden selam 🎉', time: '23:36' },
  { app: 'Sohbet', who: 'Kocapınar Köyü 🌾', text: 'Bekir: gökhan beyin beyaz kamyoneti depo yoluna saptı. muhtar sen depodasın di mi', time: '23:29', key: true, ev: 'bekir_deleted' },
  { app: 'Sohbet', who: 'Gökhan Bey (Parlak)', text: 'muhtarım afyon\'dayım otelde…', time: '22:40' },
  { app: 'Mesajlar', who: 'e-Devlet', text: 'Kaymakamlık toplantı hatırlatması', time: '20:00' },
];

export const CONTACTS = [['Ayşe kızım 🌸', '#B5527A'], ['Bekir sucu', '#6E8B3D'], ['Gökhan Bey (Parlak)', '#C9861B'], ['Hatice bacı', '#A0705A'], ['Mehmet oğlum', '#4A7A9B'], ['Rüstem çoban', '#8A7F5A'], ['Şuhut Kaymakamlığı', '#5E6B78'], ["Zeliha'm", '#B85B5B']];

export const PAIRS = [
  [['depot_photo', 'vehicle_permit'], "Depodaki pikap 03 PE 417. Şirketin yazısına göre o aracı tek kullanan Gökhan Uçar."],
  [['gokhan_hotel', 'depot_photo'], "22:40'ta 'Afyon'dayım otelde'. 23:31'de pikabı Kocapınar'ın deposunda. Afyon kırk dakika."],
  [['bekir_deleted', 'hatice_msg'], "Bekir 23:29'da pikabın depoya çıktığını yazıp silmiş. Hatice 23:52'de aynı aracın hızla indiğini görmüş."],
  [['mehmet_find', 'mehmet_debt'], "Mehmet babasına ağır konuşmuş, ama ölüm saatinde Afyon'daymış. Köye 00:41'de varmış."],
];

export const TIMELINE = [
  ['11 Ağu 23:08', 'Muhtar köy grubuna "depoya bakıcam" yazıyor', false],
  ['11 Ağu 23:30', 'Adli tıp: ölüm saati 23:30 – 00:15', true],
  ['12 Ağu 05:40', 'Çoban Rüstem muhtarı depoda buluyor', false],
];

export const TIPS = {
  p_depot: "Muhtar arabanın gelişini fotoğraflamış. Ay batmıştı; flaş olmasa plaka görünmezdi.",
  p_truck: "Kapısında bir güneş logosu var.",
  voice: "Kayıt 23:34'te başlıyor. Adam hangi rakamdan bahsediyor? Daha önce nerede iki yüz geçti?",
  notif: "Silinen mesaj köy grubundan.",
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 40, text: "Afyon Şuhut'ta köy muhtarı su deposunda ölü bulundu. Jandarma kaza ihtimali üzerinde duruyor." },
  { id: 'r_mehmet', kind: 'radio', after: 90, text: "Jandarma oğlu Mehmet'i aldı. Gece köydeymiş, akşam babasıyla kavga etmiş. Kaymakam 'aile meselesi' diyor, savcı da hevesli. Acele etme ama yavaş da olma." },
  { id: 'gokhan1', kind: 'msg', chat: 'gokhan', after: 130, texts: ['Zeliha Hanım bu telefona bakıyorsa başınız sağolsun', 'şirket olarak cenaze masraflarını üstleniyoruz', 'muhtarın evrakları, dilekçe falan varsa kimseye vermeyin. ben uğrar alırım'] },
  { id: 'ayse1', kind: 'msg', chat: 'ayse', read: 'ayse', after: 180, texts: ['dedemin telefonuna kim bakıyorsa', 'dedem kayıt tuşunu öğrenmişti. önemli bi şey olursa bas demiştim', 'lütfen bakın'] },
  { id: 'bekir1', kind: 'msg', chat: 'bekir', ev: 'bekir_deleted', texts: ['muhtarım', 'sen yoksun artık biliyom. ama yazıyom', 'ben gördüm o kamyoneti. korktum sildim. o adam bana para veriyodu. affet beni'] },
  { id: 'r_plate', kind: 'radio', ev: 'depot_photo', text: "03 PE 417, Parlak Enerji'nin aracı. Gökhan Uçar 'oteldeydim' diyor; resepsiyon yarın ifade verecek. Bana ondan önce bir şey lazım." },
];

export const ACCUSE = {
  who: [
    { id: 'gokhan', label: 'Gökhan Uçar' },
    { id: 'alirza', label: 'Ali Rıza Doğan' },
    { id: 'mehmet', label: 'Mehmet Çetin' },
    { id: 'bekir', label: 'Bekir Aslan' },
    { id: 'accident', label: 'Kimse, karanlıkta kaydı düştü' },
  ],
  why: [
    { id: 'water', label: 'Su hakkı ve arazi: GES projesinin durması' },
    { id: 'debt', label: 'Borç ve tarla kirası' },
    { id: 'election', label: 'Muhtarlık kavgası' },
    { id: 'theft', label: 'Su hırsızlığının ortaya çıkması' },
  ],
  answer: { who: 'gokhan', why: 'water' },
  claims: [
    { text: "Dün gece Afyon'daydım, otelde. Akşam muhtarla telefonda konuştum, o kadar. Köye adım atmadım.", ok: ['depot_photo', 'bekir_deleted', 'hatice_msg'], reply: "Pikap... Peki. Gittim. Muhtar 'telefonda olmaz, depoya gel' dedi. Konuşmaya gittim." },
    { text: "O pikabı şantiyede herkes kullanır, anahtarı konteynerde asılı durur. Gece kim aldıysa ona sorun.", ok: ['vehicle_permit'], reply: "Kendi şirketimin yazısı. ...Evet, tek kullanan benim." },
    { text: "Muhtarın itirazı bizim için önemsizdi. Proje onaylıydı; pınar da kuraklıktan kurudu, kuyuyla ilgisi yok.", ok: ['kaymakam_mail', 'hydro_report'], reply: "Kurul raporu kabul etse ruhsat giderdi, yatırım giderdi. Benim işim giderdi. Önemsiz değildi, tamam." },
    { text: "Muhtara hiçbir zaman para teklif etmedim. Biz kurumsal bir şirketiz.", ok: ['bribe_msg'], reply: "Köye bağıştı o. Cami avlusu için... Herkes böyle yapıyor." },
    { text: "Diyelim depoya gittim. Konuştuk, ayrıldık. Muhtar karanlıkta merdivenden kendi düşmüş olmalı.", ok: ['voice'], reply: "Kaydediyorum dedi. Telefona uzandım, yakasına yapıştım... Kapağın üstündeydik. Düştü. Seslendim, ses gelmedi. Telefonu aradım, bulamadım. Sonra... gittim. Ambulans çağırmadım. Çağırsaydım her şey çıkacaktı." },
  ],
};

export const ENDING = {
  title: "Gökhan Uçar öğleden sonra 14:10'da Şuhut'ta gözaltına alındı.",
  paras: [
    "Ses kaydını dinletince bir süre pencereden dışarı baktı. Sonra 'Muhtarım diye seslendim' dedi. 'Ses gelmedi.'",
    "Şirketin bütün projesi sabahki toplantıya bağlıydı. Muhtar itirazını çekmezse ruhsat askıya alınacak, yatırım duracaktı. Gece depoda buluşmayı telefonda kendisi istedi, ardından 'oteldeyim' diye yazdı. Rakamı üç yüze çıkardı. Muhtar kaydı açtığını söyleyince telefona uzandı.",
    "Muhtar depoya düştü. Gökhan karanlıkta telefonu aradı, bulamadı, pikabına binip gitti. Hatice Teyze farları gördü. Bekir de gördü, korktu, sildi.",
    "Kaymakamlık sondaj ruhsatını askıya aldı. Ekimde Kocapınar'ın çeşmesinden yeniden su aktı; ince, ama aktı. İlk bardağı Ayşe doldurdu, anneannesine götürdü.",
  ],
  art: 'mountain|KOCAPINAR|dusk', credit: 'Kocapınar çeşmesi, Ekim',
  motive: "Gökhan'ı doğru buldun ama sebebi yanlış kurdun. Şirket 'bireysel bir kavga' dedi, proje dosyası hiç açılmadı.",
  weak: "Gökhan'ın yalanlarını çürütemedin. Şirket avukatları 'kaza' dedi, itiraz geri çekildi, sondaj devam etti.",
  wrong: {
    alirza: "Ali Rıza muhtarla yıllardır kavgalıydı, köyün önünde tehdit de etmişti. Ama o gece Dereköy'de halayın başındaydı; düğün videosu sabaha kadar elden ele dolaştı.",
    mehmet: "Mehmet babasıyla son konuşmasında ağır şeyler söyledi ve bunu ömür boyu taşıyacak. Ama köye 00:41'de vardı; babası bir saat önce ölmüştü.",
    bekir: "Bekir köyün suyunu gece tankerlere satıyordu, parası Gökhan'dan geliyordu. O gece pikabı gördü ve korkup sustu. Ama depoda değildi.",
    accident: "Dosya 'yaşlı muhtar karanlıkta merdivenden kaydı' diye kapandı. İtiraz geri çekildi, sondaj sürdü. Kocapınar o yıl bir daha akmadı.",
  },
};
