// "Podcast": vaka verisi (Bölüm 21, Cihangir, 3. sezon açılışı).

export const META = { title: 'Podcast', place: 'Cihangir, İstanbul', season: 3 };

export const CASE = {
  id: 21,
  fileNo: '2027/0311',
  owner: 'Nil Ersoy',
  tagline: 'Podcast\'çi Nil Ersoy, 2009\'da öldürülen bir liseliyi araştırıyordu. İki gün kayıp kaldı. Telefonunda yüzlerce saat kayıt var; biri fazla konuşmuş.',
  briefing: [
    '"Ben Nil Ersoy. Bazı dosyalar kapanmaz; birileri onları kapalı tutar." Podcast\'in 7. bölümü böyle başlıyordu. 8. bölüm hiç kaydedilmedi.',
    '11 Mart, 08:30. Cihangir\'de restorasyondaki eski Firuzağa Okulu. İşçiler bodrumdaki kömürlükte Nil Ersoy\'u, 34, buldu. Salı akşamından beri kayıptı.',
    'Nil, 2009\'da bu okulun bahçesinde ölü bulunan Gizem Akın\'ı araştırıyordu. O dosya on sekiz yıldır açık.',
  ],
  radio: 'Telefon şarja takıldı, açılmayı bekliyor. İçinde yüzlerce saat kayıt var. Hepsini dinlemene gerek yok. Dinlemen gereken bir cümleyi bul.',
  phone: 'Paltosunun iç cebinde bulundu, şarjı bitmişti. Karakolda şarja takıldı: %18. Kelime şifreyle kilitli.',
  pinHints: ['Kılıftaki çıkartmanın eksik harflerini tamamla. Nil geceleri tuttuğu notları anlatıyordu.', 'Podcast\'in adı: Gece Defteri. Boşluksuz da yazabilirsin.'],
  date: 'Perşembe, 11 Mart', dateShort: 'Per 11 Mar', clock: '11:20', battery: 18,
  rain: false, wifi: 'Cihangir_Ev', device: 'Nova 8',
  weather: { temp: '8°', place: 'Beyoğlu, kapalı', city: 'İstanbul', now: 'Kapalı · Hissedilen 5°', desc: 'Akşama doğru çisenti', note: 'Salı akşamı 21:00\'de 7°, hafif poyraz. Eski okul binasında elektrik yok; restorasyon iskelesinde tek bir projektör var.' },
  map: { street: 'Sıraselviler Cd.', water: 'Boğaz' },
  lock: [
    ['Ilgın (7)', 'telefonun açıldı mı? biri mi açtı? nil?', '09:40'],
    ['Muzaffer Hoca', 'Ablan aradı, seni soruyor…', '19:30'],
    ['Sevim Akın', 'Nil kızım neredesin', '18:02'],
    ['Podcast Stüdyo', 'B08 taslağı 2 gündür açılmadı', '09:00', 'mail'],
  ],
  question: 'Nil Ersoy\'un ölümünden kim sorumlu?',
  room: 'Sorgu odası · Beyoğlu İlçe Emniyet · 14:10',
  victim: {
    name: 'Nil Ersoy', age: 34, job: 'Gerçek suç podcast\'çisi',
    facts: [
      ['Adres', 'Akarsu Yokuşu, Cihangir'],
      ['Bulunduğu', '11 Mart 08:30, eski Firuzağa Okulu, bodrum kömürlüğü'],
      ['Kılıfında', 'Yarısı kazınmış bir çıkartma: "_ECE DEF_ER_ · her salı yeni bölüm". Kendi podcast\'inin logosu: bir ay ve açık bir defter.'],
      ['Araştırdığı', 'Gizem Akın, 17. 15 Kasım 2009\'da aynı okulun arka bahçesinde ölü bulundu. Fail bulunamadı.'],
    ],
    coroner: 'Ölüm saati Salı 21:00 ile 23:00 arası. Bodrum merdiveninden düşmeyle uyumlu yaralar var; ama ensede, düşmeyle açıklanamayan ikinci bir darbe var. Paltosunun cebinde telefonu ve bir ses kayıt cihazının boş kılıfı. Cihaz yok.',
    lockType: 'word',
    pin: 'gecedefteri',
  },
  suspects: [
    { id: 'ufuk', name: 'Ufuk Sever', role: '2009\'daki şüpheli', note: 'Gizem\'in o zamanki sevgilisi. 2009\'da gözaltına alınıp bırakıldı. Nil podcast\'te adını andığından beri öfkeli.', color: '#5B7CC9' },
    { id: 'emir', name: 'Emir Doğan', role: 'Eski yapımcı ve ortak', note: 'Ocak\'ta ayrıldılar. Podcast\'in adı ve parası için mahkemeye gitmekle tehdit ediyordu.', color: '#C9961B' },
    { id: 'kader', name: 'Kader Yıldız', role: 'Restorasyon müteahhidi', note: 'Ceset onun şantiyesinde bulundu. Nil\'e "bir daha girersen polisi ararım" diye yazmış.', color: '#6F7A66' },
    { id: 'muzaffer', name: 'Muzaffer Tan', role: 'Gizem\'in edebiyat öğretmeni, emekli', note: 'Podcast\'e röportaj veren tanık. Salı akşamı evinde olduğunu söylüyor.', color: '#8A6E4B' },
  ],
};

export const EVIDENCE = {
  emir_threat:  { title: 'Emir: "bensiz yayınlarsan seni bitiririm"', time: '9 Mar 16:02', note: 'Podcast\'in adı ve sponsor parası yüzünden. Öfkeli, ama tek başına bir şey kanıtlamaz.', app: 'Sohbet' },
  emir_story:   { title: 'Emir\'in hikâyesi: Moda Sahnesi, canlı', time: '9 Mar 21:20', note: 'Emir salı akşamı Kadıköy\'de, sahnede. Konumu 21:05 – 23:40 arası Moda\'da.', app: 'Kare', alibi: 'emir' },
  ufuk_mail:    { title: 'Ufuk: "adımı bir daha anarsan"', time: '9 Mar 21:40', note: 'On sekiz yıl "katil" diye yaşamış bir adamın öfkesi.', app: 'E-posta' },
  kader_mail:   { title: 'Müteahhit: "anahtar sadece bende ve Muzaffer Hoca\'da"', time: '8 Mar 10:15', note: 'Okulun kapısını açabilen iki kişi var. Biri o akşam Bursa\'daydı.', app: 'E-posta', key: true },
  kader_story:  { title: 'Kader\'in hikâyesi: Bursa', time: '9 Mar 21:15', note: 'Müteahhit salı akşamı Bursa\'da, iş yemeğinde.', app: 'Kare', alibi: 'kader' },
  voice_slip:   { title: 'B07 kaydı: "o gümüş ay küpeleri"', time: '6 Mar 15:10', note: 'Muzaffer küpenin şeklini söylüyor. Nil "nereden biliyorsunuz" diye sorunca konuyu değiştiriyor.', app: 'Ses Kaydedici', key: true },
  mother_msg:   { title: 'Sevim Akın: "ay olduğunu kimseye söylemedim"', time: '8 Mar 11:41', note: 'Küpeyi annesi almış. Şeklini polise bile söylememiş.', app: 'Sohbet', key: true },
  report_2009:  { title: '2009 olay yeri tutanağı: "tek küpe (gümüş)"', time: '2 Mar 16:30', note: 'Resmî kayıtta şekil yok. Diğer tek hiç bulunamamış.', app: 'Galeri', key: true },
  press_mail:   { title: 'Gazete arşivi: hiçbir haberde şekil yok', time: '7 Mar 12:05', note: '41 haber taranmış. "Küpe" üç kez geçiyor, "ay" hiç.', app: 'E-posta' },
  roster_2009:  { title: 'Nöbet çizelgesi: 14.11.2009 etüt nöbetçisi M. TAN', time: '9 Mar 14:22', note: 'Gizem\'in öldüğü cumartesi okulda nöbetçi olan öğretmen Muzaffer Tan. Polise "evdeydim" demiş.', app: 'Galeri', key: true },
  note_meet:    { title: 'Not: "21:00 eski okulun kapısı. anahtar onda"', time: '9 Mar 17:50', note: 'Muzaffer 17:42\'de aramış, buluşmayı o istemiş.', app: 'Notlar', key: true },
  gate_photo:   { title: 'Okul kapısı, 21:02: bastonlu, bereli biri', time: '9 Mar 21:02', note: 'Nil\'in çektiği son fotoğraf. Kapıda bej paltolu, bereli, bastonlu bir adam bekliyor.', app: 'Galeri', key: true },
  sister_last:  { title: 'Nil: "hoca geldi. içeri giriyoruz"', time: '9 Mar 21:06', note: 'Nil\'in kardeşine son mesajı.', app: 'Sohbet', key: true },
  coat_post:    { title: 'Mezunlar: "Muzaffer Hocamız her gün orada"', time: '17 Şub 13:00', note: 'Bej palto, bere, baston. Ve restorasyonda gönüllü.', app: 'Kare', key: true },
  muz_wait:     { title: 'Muzaffer: "dün akşam gelmedin, bekledim"', time: '10 Mar 09:15', note: 'Ertesi sabah, sanki buluşma hiç olmamış gibi yazılmış.', app: 'Sohbet' },
};

export const HINTS = [
  'Şifre bir kelime. Kılıftaki çıkartmanın eksik harflerini tamamla.',
  'Nil\'in kardeşiyle konuşmasını oku. Salı akşamı nereye, kiminle gidiyordu?',
  'Ses Kaydedici\'de B07 kaydını dinle. Bir satır, yalnızca katilin bilebileceği bir ayrıntı.',
  'Gizem\'in annesine ne sorulmuş? Galerideki 2009 tutanağıyla karşılaştır.',
  'Kare\'deki hikâyelerin altında yer ve saat yazıyor. Akıştaki mezunlar gönderisine de bak.',
  'Galerideki son fotoğrafın Bilgi\'sine bak. Kapıda bekleyen kim?',
  'Okulun anahtarı kimdeydi? E-postalara bak.',
  '2009\'da o cumartesi okulda kim nöbetçiydi? Galeride bir çizelge var.',
];

export const CHATS = [
  {
    id: 'ilgin', name: 'Ilgın', initials: 'I', color: '#D16B8E', last: '09:40', unread: 7,
    status: 'son görülme 09:41',
    days: [
      { day: '9 Mart', msgs: [
        ['me', 'bu akşam muzaffer hocayla okulda buluşuyorum. 9da', '18:10'],
        ['them', 'gece mi? nil delirdin mi', '18:11'],
        ['me', 'anahtar onda. gizem\'in sınıfını gösterecek', '18:12'],
        ['me', 've bir şey sormam lazım', '18:12'],
        ['them', 'neyi', '18:13'],
        ['me', 'küpeyi. yüzüne bakarak sormam lazım', '18:15'],
        ['them', 'emir\'i al yanına bari', '18:16'],
        ['me', 'emir\'le konuşmuyoruz biliyosun. konumum açık sana', '18:17'],
        ['me', 'hoca geldi. içeri giriyoruz', '21:06', { ev: 'sister_last' }],
        ['them', 'tamam çıkınca yaz', '21:07'],
        ['them', 'nil?', '22:30'],
        ['me', 'Cevapsız sesli arama', '23:10', { sys: true }],
        ['them', 'nil cevap ver', '23:45'],
      ]},
      { day: '10 Mart', msgs: [
        ['them', 'konumun okulda kalmış, telefon kapalı', '07:02'],
        ['them', 'polise gidiyorum', '07:05'],
      ]},
      { day: '11 Mart', msgs: [
        ['them', 'telefonun açıldı mı? biri mi açtı? nil?', '09:40'],
      ]},
    ],
  },
  {
    id: 'muzaffer', name: 'Muzaffer Hoca', initials: 'MT', color: '#8A6E4B', last: '19:30', unread: 2,
    status: 'son görülme dün',
    days: [
      { day: '4 Mart', msgs: [
        ['me', 'Muzaffer Hocam merhaba, ben Nil Ersoy. Gizem Akın için sizinle konuşmak isterim.', '10:20'],
        ['them', 'Kızım ben eski kafalıyım, telefonda konuşmayı sevmem. Cumartesi çaya gel. Firuzağa Camii\'nin karşısı, üçüncü kat.', '12:48'],
      ]},
      { day: '6 Mart', msgs: [
        ['me', 'çay için teşekkürler hocam 🙏', '17:30'],
        ['them', 'Yayından önce bana dinlet kızım. Yaşlıyım, saçmalamışımdır.', '17:52'],
      ]},
      { day: '10 Mart', msgs: [
        ['them', 'Kızım dün akşam gelmedin. Okulun önünde yarım saat bekledim, üşüdüm. Hayırdır inşallah.', '09:15', { ev: 'muz_wait' }],
        ['them', 'Ablan aradı, seni soruyor. Merak ettim.', '19:30'],
      ]},
    ],
  },
  {
    id: 'sevim', name: 'Sevim Akın', initials: 'SA', color: '#7E6B8F', last: '18:02', unread: 1,
    status: 'son görülme 18:10',
    days: [
      { day: '8 Mart', msgs: [
        ['me', 'sevim abla kusura bakmayın. bir şey soracağım. küpenin şeklini hiç kimseye söylediniz mi? gazeteye, polise?', '11:02'],
        ['them', 'Kimseye kızım. Polise bile "küpe" dedim, "gümüş" dedim. Şeklini sormadılar.', '11:40'],
        ['them', 'O ay küpelerini ona ben aldım. Kapalıçarşı\'dan, on altıncı yaş gününde. Bir tekini onunla gömdük. Öbürünü kimse görmedi.', '11:41', { ev: 'mother_msg' }],
        ['them', 'Neden sordun kızım', '11:45'],
        ['me', 'sonra anlatacağım. söz', '11:58'],
      ]},
      { day: '10 Mart', msgs: [
        ['them', 'Nil kızım neredesin', '18:02'],
      ]},
    ],
  },
  {
    id: 'emir', name: 'Emir', initials: 'E', color: '#C9961B', last: '16:05', unread: 0,
    status: 'son görülme 10:31',
    days: [
      { day: '14 Ocak', msgs: [
        ['them', 'sponsor anlaşmasını bensiz imzalamışsın', '23:40'],
        ['me', 'kanal benim adıma emir. her şey benim adıma', '23:52'],
        ['them', 'üç yıl. üç yıl o mikrofonu ben kurdum', '23:53'],
      ]},
      { day: '9 Mart', msgs: [
        ['them', 'gece defteri benim de emeğim nil. ya yarısı ya mahkeme', '16:01'],
        ['them', 'bu bölümü bensiz yayınlarsan seni bitiririm', '16:02', { ev: 'emir_threat' }],
        ['me', 'avukatına söyle bana yazsın', '16:05'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Ilgın', type: 'missed', time: '09:38', day: 'Bugün' },
  { name: 'Ilgın', type: 'missed', time: '07:00', day: '10 Mar' },
  { name: 'Ilgın', type: 'missed', time: '23:10', day: '9 Mar' },
  { name: 'Muzaffer Hoca', type: 'in', time: '17:42', day: '9 Mar', dur: '3 dk' },
  { name: 'Gülten Hanım (okul sekreteri)', type: 'out', time: '13:10', day: '9 Mar', dur: '6 dk' },
  { name: 'Sevim Akın', type: 'out', time: '11:00', day: '8 Mar', dur: 'cevapsız' },
  { name: 'Emir', type: 'missed', time: '00:12', day: '15 Oca' },
];

export const MAILS = [
  {
    id: 'm1', from: 'Ufuk Sever', addr: 'ufuksever.firin@posta.com', subject: '(konu yok)', time: '21:40', date: '9 Mar', unread: true, ev: 'ufuk_mail',
    body: [
      'Adımı bir daha podcast\'inde anarsan avukatla gelirim. Avukat da bulamazsam kendim gelirim.',
      'On sekiz yıl bu mahallede "katil" diye yaşadım. Annem bakkala gidemedi. Sen bunu üç bölümde para kazanmak için mi kurcalıyorsun?',
      'Ben Gizem\'i sevdim. Bunu kimse sormadı.',
    ],
  },
  {
    id: 'm2', from: 'Kader Yıldız', addr: 'kader@yildizrestorasyon.com.tr', subject: 'Şantiye hk.', time: '10:15', date: '8 Mar', unread: false, ev: 'kader_mail',
    body: [
      'Nil Hanım,',
      'Ekibim sizi cumartesi öğleden sonra şantiyenin bahçesinde görmüş. Bina tescilli ve tehlikeli; bodrum merdiveninin korkuluğu yok.',
      'Bir daha izinsiz girerseniz polisi ararım. Anahtar sadece bende ve gönüllümüz Muzaffer Hoca\'da. Hocamız bile akşamları girmez.',
      'Kader Yıldız\nYıldız Restorasyon',
    ],
  },
  {
    id: 'm3', from: 'Gazete Arşivi Hizmeti', addr: 'arsiv@gazetearsivi.com.tr', subject: 'Taramanızın sonucu: "Gizem Akın" 2009–2010', time: '12:05', date: '7 Mar', unread: false, ev: 'press_mail',
    body: [
      '41 haber bulundu.',
      '"küpe" kelimesi 3 haberde geçiyor: "bir küpesi kayıp" (2), "takıları yerinde" (1).',
      '"ay", "hilal", "yıldız" kelimeleri hiçbir haberde küpeyle birlikte geçmiyor.',
    ],
  },
  {
    id: 'm4', from: 'Podcast Stüdyo', addr: 'bildirim@podcaststudyo.app', subject: 'B08 taslağı 2 gündür açılmadı', time: '09:00', date: '11 Mar', unread: true,
    body: ['"Gece Defteri · B08" taslağınız salıdan beri düzenlenmedi. Yayın tarihi: 16 Mart Salı.'],
  },
  {
    id: 'm5', from: 'Podcast Stüdyo', addr: 'bildirim@podcaststudyo.app', subject: 'B06 bu hafta 120 bin dinlendi', time: '10:00', date: '5 Mar', unread: false,
    body: ['Tebrikler! "B06 · Bir annenin on sekiz yılı" bu hafta 120.412 kez dinlendi.'],
  },
];

export const SMS = [
  { from: 'Kargo', text: 'Zoom H1 kayıt cihazı yedek bataryanız teslim edildi.', time: '5 Mar' },
  { from: 'Banka', text: 'Kartınızdan 2.400,00 TL harcama: ARŞİV TARAMA HİZMETLERİ', time: '7 Mar' },
];

export const NOTES = [
  { id: 'n1', title: 'salı', date: '9 Mar 17:50', ev: 'note_meet', body: 'M.T. aradı 17:42. sesi tuhaf.\n"bölüm yayınlanmadan konuşalım. sana gizem\'in sınıfını göstereyim"\n21:00 eski okulun kapısı. anahtar onda.\nılgın\'a haber ver.\nH1\'i şarj et. kayıt al.' },
  { id: 'n2', title: 'küpe', date: '7 Mar 01:14', body: 'AY küpesi dedi.\nhiçbir haberde yok. tutanakta bile "tek küpe (gümüş)".\nM.T. nereden biliyor?\nsevim ablaya sor. ufuk\'a sorma.' },
  { id: 'n3', title: 'ufuk', date: '1 Mar', body: 'ufuk o cumartesi akşamı tophane\'deki fırında hamur yoğuruyormuş. 2009\'da kimse fırına sormamış.\nb08\'de ondan özür dile. açık açık.' },
  { id: 'n4', title: 'B08 giriş', date: '8 Mar 23:30', body: '"bazı dosyalar kapanmaz.\nsadece birileri onları kapalı tutar."\n\n(bu cümleyi kaydederken sesin titremesin)' },
];

export const PHOTOS = [
  { id: 'p_gate', art: 'street|ESKİ FİRUZAĞA OKULU · kapıda bekleyen biri|night|#C8B58A', date: '9 Mar 2027', time: '21:02', file: 'IMG_20270309_210244.jpg', cam: 'Arka kamera · Gece modu', size: '1,9 MB', loc: 'Firuzağa, Beyoğlu', ev: 'gate_photo' },
  { id: 'p_roster', art: 'doc|HAFTA SONU ETÜT NÖBETİ · 14.11.2009 Cmt · Nöbetçi: M. TAN', date: '9 Mar 2027', time: '14:22', file: 'IMG_20270309_142210.jpg', cam: 'Arka kamera · Belge', size: '1,4 MB', loc: 'Gülten Hanım\'ın evi, Cihangir', ev: 'roster_2009' },
  { id: 'p_report', art: 'doc|OLAY YERİ TUTANAĞI · 15.11.2009 · üzerinde: saat, kolye, tek küpe (gümüş)', date: '2 Mar 2027', time: '16:30', file: 'tutanak_2009_s3.jpg', cam: 'Belge tarayıcı', size: '0,9 MB', loc: 'Çağlayan Adliyesi arşivi', ev: 'report_2009' },
  { id: 'p_board', art: 'office|GİZEM · 14.11.2009 · ufuk? · M.T.?', date: '8 Mar 2027', time: '23:40', file: 'IMG_20270308_234011.jpg', cam: 'Arka kamera', size: '2,6 MB', loc: 'Akarsu Yokuşu, Cihangir' },
  { id: 'p_gizem', art: 'portrait|Gizem Akın · 2009|day|#2F4F7F', date: '27 Şub 2027', time: '14:40', file: 'IMG_20270227_144002.jpg', cam: 'Arka kamera (eski fotoğrafın fotoğrafı)', size: '1,7 MB', loc: 'Sevim Akın\'ın evi' },
  { id: 'p_tea', art: 'cafe|cumartesi · iki çay, biri soğumuş', date: '6 Mar 2027', time: '16:48', file: 'IMG_20270306_164801.jpg', cam: 'Arka kamera', size: '2,3 MB', loc: 'Firuzağa, Beyoğlu' },
  { id: 'p_school', art: 'building|ESKİ FİRUZAĞA OKULU · 1911|day', date: '6 Mar 2027', time: '13:05', file: 'IMG_20270306_130512.jpg', cam: 'Arka kamera', size: '3,4 MB', loc: 'Firuzağa, Beyoğlu' },
  { id: 'p_cihangir', art: 'street|CİHANGİR|dusk', date: '1 Mar 2027', time: '18:12', file: 'IMG_20270301_181200.jpg', cam: 'Arka kamera', size: '2,8 MB', loc: 'Cihangir' },
];

export const CONTACTS = [['Ilgın', '#D16B8E'], ['Sevim Akın', '#7E6B8F'], ['Muzaffer Hoca', '#8A6E4B'], ['Emir', '#C9961B'], ['Gülten Hanım (okul sekreteri)', '#6F7A66'], ['Annem', '#B85B5B']];

export const KARE = {
  me: { user: 'gecedefteri.pod', name: 'Nil Ersoy', bio: 'gerçek suç · İstanbul\nher salı yeni bölüm 🌙📓', posts: 96, followers: '48,3 B', following: 214 },
  stories: [
    { user: 'emirdogan.ses', color: '#C9961B', art: 'party|CANLI · MODA SAHNESİ|night', time: '2 g', caption: 'bu gece sahnedeyiz. salon full 🎙️', meta: 'Moda Sahnesi, Kadıköy · 21:20', ev: 'emir_story' },
    { user: 'yildizrestorasyon', color: '#6F7A66', art: 'cafe|Bursa · iş yemeği', time: '2 g', caption: 'Bursa\'da yeni proje imzalandı 🤝', meta: 'Bursa · 21:15', ev: 'kader_story' },
    { user: 'ilgin.ersoy', color: '#D16B8E', art: 'street||night', time: '1 g', caption: 'ablamı gören olursa lütfen haber verin', meta: 'Ankara · dün 08:10' },
  ],
  feed: [
    { user: 'firuzagaokulu.mezunlari', color: '#8A6E4B', art: 'portrait|Muzaffer Hoca · bej palto, bere, baston|day|#C8B58A', loc: 'Eski Firuzağa Okulu', likes: '412', caption: 'Emekli edebiyat öğretmenimiz Muzaffer Tan, eski binamızın restorasyonunda gönüllü. Bu kış neredeyse her gün orada! 🙏', time: '17 Şubat', ev: 'coat_post', comments: [['gecedefteri.pod', 'ne güzel 🙏'], ['eski.mezun_86', 'hocam hâlâ aynı bere 😄']] },
    { user: 'gecedefteri.pod', color: '#2F4F7F', art: 'portrait|Gizem Akın · 2009|day|#2F4F7F', loc: 'Cihangir', likes: '6.880', caption: 'B06 yayında: "Bir annenin on sekiz yılı." Sevim Akın ilk kez konuşuyor.', time: '5 Mart', comments: [['ufuk.sever', 'yeter artık'], ['sevim.akin', 'teşekkür ederim kızım']] },
  ],
  myGrid: ['portrait||day|#2F4F7F', 'street|CİHANGİR|dusk', 'office|B06', 'cafe||day', 'building||day', 'doc|2009'],
};

export const VOICE = {
  name: 'B07 · Muzaffer Tan (ham)',
  date: '6 Mar 2027, 15:10',
  dur: 150,
  ev: 'voice_slip',
  lines: [
    [1, '[çay kaşığı, bardak sesi]', 'sfx'],
    [5, 'Nil: Kayıt başladı. Hocam, kendinizi tanıtır mısınız?', 'v1'],
    [11, 'Muzaffer: Muzaffer Tan. Otuz bir yıl edebiyat öğretmenliği. Gizem benim öğrencimdi.', 'v2'],
    [20, 'Nil: Nasıl bir öğrenciydi?', 'v1'],
    [25, 'Muzaffer: Cemal Süreya okurdu. On yedi yaşında bir kız Cemal Süreya okur mu? O okurdu.', 'v2'],
    [36, '[uzun sessizlik]', 'sfx'],
    [42, 'Nil: 14 Kasım\'ı hatırlıyor musunuz?', 'v1'],
    [47, 'Muzaffer: Cumartesiydi. Ben evdeydim, rahmetli Nevin\'le. Polise de söyledim.', 'v2'],
    [58, 'Muzaffer: Gizem o gün de o gümüş ay küpelerini takmıştı. Biri hiç bulunamadı, değil mi? Yazık.', 'v2'],
    [70, '[kaşık tabağa bırakılıyor]', 'sfx'],
    [74, 'Nil: Küpelerin ay şeklinde olduğunu nereden biliyorsunuz hocam?', 'v1'],
    [80, 'Muzaffer: ...Her gün takardı. Öğretmen öğrencisini bilir.', 'v2'],
    [88, 'Nil: Ama o gün cumartesiydi. Siz evdeydiniz.', 'v1'],
    [94, 'Muzaffer: Çayın soğudu kızım.', 'v2'],
    [102, '[sandalye gıcırtısı]', 'sfx'],
    [108, 'Muzaffer: Okulun anahtarı hâlâ bende, biliyor musun? Restorasyonda gönüllüyüm. İstersen sana Gizem\'in sınıfını gösteririm.', 'v2'],
    [122, 'Nil: Belki başka bir gün.', 'v1'],
    [128, 'Muzaffer: Başka bir gün olsun.', 'v2'],
    [136, 'Nil: Kaydı kapatıyorum hocam. Teşekkürler.', 'v1'],
    [143, '[kayıt durduruluyor]', 'sfx'],
  ],
};

export const VOICE_OTHERS = [['B06 · Sevim Akın', '27 Şub 2027 · 14:02', 1840], ['B05 · Ufuk Sever (telefon, 4 dk sonra kapattı)', '20 Şub 2027 · 22:10', 241], ['B08 giriş denemesi', '8 Mar 2027 · 23:35', 22]];

export const FIND = [
  { name: 'Emir Doğan', color: '#C9961B', place: 'Moda Sahnesi, Kadıköy', time: 'Salı 21:05 – 23:40 burada', status: 'Ocak\'tan beri paylaşıyor (kapatmayı unutmuş)', x: 0.78, y: 0.72, ev: 'emir_story' },
  { name: 'Ilgın', color: '#D16B8E', place: 'Çankaya, Ankara', time: 'Şimdi', status: 'Paylaşıyor', x: 0.9, y: 0.12 },
];

export const PAIRS = [
  [['gate_photo', 'coat_post'], 'Kapıda bekleyen bej paltolu, bereli, bastonlu adam: Muzaffer Tan.'],
  [['voice_slip', 'mother_msg'], 'Küpenin ay olduğunu annesinden başka bilen tek kişi Muzaffer.'],
  [['report_2009', 'press_mail'], 'Ne tutanakta ne gazetede: küpenin şekli hiçbir yerde yazmıyor.'],
  [['muz_wait', 'sister_last'], '"Gelmedin, bekledim" diyor. Nil 21:06\'da "hoca geldi, içeri giriyoruz" yazmış.'],
  [['kader_mail', 'kader_story'], 'Anahtar iki kişideydi. Kader o akşam Bursa\'daydı.'],
];

export const TIMELINE = [
  ['9 Mar 21:00', 'Adli tıp: ölüm saati 21:00 – 23:00', true],
  ['11 Mar 08:30', 'Restorasyon işçileri Nil\'i bodrumda buluyor', false],
];

export const TIPS = {
  voice: 'Ham röportaj kaydı. 58. saniyeye ve sonrasına dikkat et.',
  p_gate: 'Nil\'in son fotoğrafı. Kapıdaki siluet: kıyafeti, eli. Bu adamı başka bir yerde gördün mü?',
  p_roster: '14 Kasım 2009 cumartesiydi.',
  p_report: 'Tutanakta küpenin nasıl tarif edildiğine bak.',
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 35, title: 'Haberler', text: 'Cihangir\'de restorasyondaki eski okul binasında, iki gündür kayıp olan podcast\'çi Nil Ersoy ölü bulundu.' },
  { id: 'muz1', kind: 'msg', chat: 'muzaffer', after: 110, texts: ['Bu telefonu kim açtıysa', 'Nil\'in kayıtlarını bana verin, ben ailesine ileteyim.', 'Yaşlı bir adamın sesini bölüm diye yayınlamayın. Rica ederim.'] },
  { id: 'r_voice', kind: 'radio', ev: 'voice_slip', text: 'Ay küpesi. Tutanakta şekil yok, gazetede yok. Bunu bir anne bilir, bir de küpeyi o gün kulağında gören biri.' },
  { id: 'emir1', kind: 'msg', chat: 'emir', read: 'emir', after: 150, texts: ['nil\'i bulmuşlar diyorlar', 'telefonunu kim açtıysa: salı gece modada sahnedeydim, iki yüz kişi gördü', 'b07\'yi silmeyin. o kayıt onun son işi'] },
  { id: 'r_alibi', kind: 'radio', ev: 'emir_story', text: 'Emir Doğan salı gecesi Moda Sahnesi\'nde. Biletli seyirci, kamera, ses masası kaydı. Kırgın bir ortak ama karşı yakadaydı.' },
  { id: 'r_roster', kind: 'radio', ev: 'roster_2009', text: '14 Kasım 2009, etüt nöbetçisi M. Tan. Eşi "evdeydi" demiş, kimse çizelgeye bakmamış. On sekiz yıl.' },
];

export const ACCUSE = {
  who: [
    { id: 'ufuk', label: 'Ufuk Sever' },
    { id: 'emir', label: 'Emir Doğan' },
    { id: 'kader', label: 'Kader Yıldız' },
    { id: 'muzaffer', label: 'Muzaffer Tan' },
    { id: 'accident', label: 'Kimse, bodrumda kaza' },
  ],
  why: [
    { id: 'money', label: 'Podcast\'in adı ve parası' },
    { id: 'stigma', label: 'Yıllardır taşınan "katil" damgası' },
    { id: 'site', label: 'Şantiyeye izinsiz girilmesi' },
    { id: 'past', label: '2009 cinayetinin gerçek failinin ortaya çıkması' },
  ],
  answer: { who: 'muzaffer', why: 'past' },
  claims: [
    { text: 'Salı akşamı buluşacaktık, evet. Ama Nil gelmedi. Kapının önünde yarım saat bekledim, eve döndüm. Ertesi sabah mesaj da attım.', ok: ['gate_photo', 'sister_last', 'coat_post'], reply: 'Geldi... Kapıda biraz konuştuk. Sonra ben gittim. İçeri girmedik.' },
    { text: 'İçeri giremezdik ki. Okulun anahtarı müteahhitte, bende değil.', ok: ['kader_mail', 'voice_slip'], reply: 'Gönüllüyüm diye bir kopya verdiler. Unutmuşum. Yaşlıyım.' },
    { text: 'Küpenin ay şeklinde olduğunu gazetede okumuşumdur. O zaman herkes biliyordu.', ok: ['mother_msg', 'report_2009', 'press_mail'], reply: 'Annesi söylemiştir o zaman bir ara... Ya da Gizem derste anlatmıştır. Hatırlamıyorum.' },
    { text: '2009\'da o cumartesi evdeydim. Rahmetli eşim ifade verdi. Okulda değildim.', ok: ['roster_2009'], reply: '...Nevin bilmiyordu. Ona "evdeydim" dedim, o da polise öyle dedi. Nil merdivenin başında bana küpeyi sordu. On sekiz yıl kimse sormamıştı.' },
  ],
};

export const ENDING = {
  title: 'Muzaffer Tan öğleden sonra 15:40\'ta tutuklandı.',
  paras: [
    'Son sorudan sonra gözlüğünü çıkardı, sildi, geri taktı. "Cemal Süreya okurdu," dedi. Sonra anlattı.',
    '14 Kasım 2009\'da okulda etüt nöbetindeydi. Gizem etütten sonra kalmış, onunla bir şeyi konuşmak istemişti. O konuşma arka bahçede bitti. Küpenin tekini on sekiz yıl bir tütün tabakasında sakladı. Eşi, ona inandığı için yalan söyledi.',
    'Röportajda ağzından kaçan tek kelime "ay"dı. Nil\'in yüzünü görünce anladı. Salı akşamı onu "Gizem\'in sınıfını göstermek" için okula götürdü. Bodrum merdiveninin başında Nil küpeyi sordu. Kayıt cihazını Nil\'in cebinden aldı ama telefonu fark etmedi.',
    'Polis Muzaffer\'in evinde iki şey buldu: tütün tabakasında tek bir gümüş ay küpe ve Nil\'in kayıt cihazı. Gece Defteri\'nin 8. bölümü bir ay sonra Ilgın\'ın sesiyle yayınlandı. Bölüm Ufuk Sever\'den bir özürle açıldı ve Sevim Akın\'ın tek cümlesiyle kapandı: "Öbür tekini de kızıma götürdüm."',
  ],
  art: 'building|ESKİ FİRUZAĞA OKULU|dusk', credit: 'Gece Defteri · B08 · Gizem ve Nil için',
  motive: 'Muzaffer\'den şüphelenmekte haklıydın, ama sebebi yanlış kurdun. Avukatı onu "kafası karışık yaşlı bir tanık" diye savundu; 2009 dosyası yine açık kaldı.',
  weak: 'Muzaffer\'in ifadesindeki yalanları çürütemedin. Yaşlı, saygın, bastonlu bir öğretmen akşam evine döndü. Tütün tabakası hiç açılmadı.',
  wrong: {
    ufuk: 'Ufuk ikinci kez gözaltına alındı. O akşam Tophane\'deki fırında, gece vardiyasındaydı; dört kişi onu hamurun başında gördü. On sekiz yıl sonra yine aynı sorgu odasındaydı. Çıkarken kimseye bakmadı.',
    emir: 'Emir salı gecesi Moda Sahnesi\'nde iki yüz kişinin önündeydi. Ertesi hafta Nil\'in ham kayıtlarını ailesine kendisi götürdü.',
    kader: 'Kader Yıldız o akşam Bursa\'daydı. Anahtarın ikinci kopyasını kime verdiğini ilk ifadesinde söyledi; kimse not almadı.',
    accident: 'Dosya bodrumda düşme olarak kapandı. Nil\'in kayıt cihazı hiç bulunamadı. 2009 dosyası on dokuzuncu yılına girdi.',
  },
};
