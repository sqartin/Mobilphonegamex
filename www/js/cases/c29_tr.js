// "Avukat": 29. bölüm. Av. Sedat Kaya'nın telefonu.

export const META = { title: 'Avukat', place: 'Kavaklıdere, Ankara', season: 3 };

export const CASE = {
  id: 29,
  fileNo: '2027/1210',
  owner: 'Sedat Kaya',
  tagline: 'Yıllarca katilleri savunan avukat bürosunda ölü bulundu. Ankara soygun diyor. Telefonu sende.',
  briefing: [
    '10 Aralık, 00:40. Ankara, Kavaklıdere. Tunalı Hilmi Caddesi 88, altıncı kat.',
    'Av. Sedat Kaya, 61 yaşında, bürosunda ölü bulundu. Kasa açık, dizüstü bilgisayarı yok. Ankara polisi soygun diyor.',
    'Ama telefonundaki son yazışmalardan biri bir İstanbul komiseriyle: Aylin Sarp. Telefon sabaha karşı bize ulaştı.',
  ],
  radio: 'Sedat Kaya. Yıllardır sorgu odasında karşımda oturan adam. Telefonu açınca neden bize geldiğini göreceksin. Soyguna inanmıyorum.',
  phone: 'Deri kanepenin altında bulundu. Ekranı sağlam, şarjı %22. Altı haneli PIN ile kilitli. Cüzdanında yarısı kazınmış bir kartvizit vardı.',
  pinHints: [
    'Kızı şifrenin baro sicil numarası olduğunu söylüyor. Kartvizitte ilk iki hane kazınmış; baro bilgisine bak.',
    'Sicil numarası ruhsat yılının son iki hanesiyle başlar: 91. Kartta kalan: 0347. Şifre 910347.',
  ],
  date: 'Cuma, 10 Aralık', dateShort: 'Cum 10 Ara', clock: '05:40', battery: 22,
  rain: true, wifi: 'KAYA_HUKUK', device: 'Nova 8',
  weather: { temp: '0°', place: 'Çankaya, sulu kar', city: 'Çankaya', now: 'Sulu kar · Hissedilen -4°', desc: 'Sabaha kadar sulu kar, yollar yer yer buzlu', note: 'Dün 22:15\'ten sonra Kavaklıdere\'de yoğun sulu kar. Gece yarısı Bolu Dağı\'nda sis ve kar; Ankara–İstanbul yolu normalden en az bir saat uzun.' },
  map: { street: 'Tunalı Hilmi Cd.', water: 'Kuğulu Park' },
  lock: [
    ['Kasa', 'Yeni cihazdan giriş denemesi. Doğrulama kodu: ••••••', '01:14', 'sms'],
    ['Defne', 'baba?', '00:55'],
    ['Cengiz Aksoy', 'abi istanbuldayım şimdi gördüm aramışsın…', '23:52'],
    ['Tarık (4)', 'baba açsana', '23:05'],
  ],
  question: 'Sedat Kaya\'yı kim öldürdü?',
  room: 'Sorgu odası · Ankara Emniyet · 11:30',
  victim: {
    name: 'Sedat Kaya', age: 61, job: 'Ceza avukatı',
    facts: [
      ['Büro', 'Tunalı Hilmi Cad. No:88 Kat 6, Kavaklıdere (Nişantaşı\'ndaki İstanbul bürosunu kasımda kapattı)'],
      ['Bulunduğu', '10 Aralık 00:40, bürosunda. Gece bekçisi buldu.'],
      ['Cüzdanındaki kartvizit', 'Av. Sedat Kaya · Ankara Barosu · Sicil No: ••0347 (ilk iki hane kazınmış, anahtarla çizilmiş gibi)'],
      ['Baro', 'Ankara Barosu sicil numaraları ruhsat yılının son iki hanesiyle başlar. Sedat Kaya ruhsatını 1991\'de aldı.'],
      ['Kızı', 'Defne Kaya: "Babam telefonuna da sicil numarasını koyardı. Otuz beş yıldır aynı numara, hep onunla övünürdü."'],
    ],
    coroner: 'Ölüm saati 22:40 ile 23:30 arası. Başın arka tarafına tek, sert bir darbe. Kasa zorlanmamış, şifreyle açılmış. Masada tek bir çay bardağı var: misafire bir şey ikram edilmemiş.',
    pin: '910347', lockType: 'pin',
  },
  suspects: [
    { id: 'tarik', name: 'Tarık Kaya', role: 'Oğlu, 34', note: 'O akşam babasıyla telefonda bağıra bağıra kavga etti. Büronun anahtarı onda. Borçları var; mirasın yarısı onun.', color: '#5B7CC9' },
    { id: 'nurten', name: 'Nurten Akgül', role: 'Sekreteri, 15 yıl', note: 'Üç gün önce bir mesajla işten çıkarıldı. Gece bekçisi onu 21:40\'ta binaya girerken görmüş.', color: '#C9961B' },
    { id: 'kenan', name: 'Kenan Uslu', role: 'Eski müvekkili, imar müdürü', note: 'Sedat geçen hafta onun davasından çekildi. Kenan mesajla tehdit etmiş: "beni satarsan ikimiz de batarız."', color: '#9B5D8C' },
    { id: 'cengiz', name: 'Cengiz Aksoy', role: 'Eski müvekkili, özel şoför', note: 'Sedat\'ı 90\'lardan tanıyor. İfadesinde o gece İstanbul\'da olduğunu, Sedat\'la aylardır görüşmediğini söyledi.', color: '#7E8A74' },
  ],
};

export const EVIDENCE = {
  aylin_meeting:   { title: 'Sedat, Komiser Aylin\'le buluşacaktı', time: '7 Ara 18:10', note: 'Pazartesi 10:00, Moda İskelesi. "Elimde bir defter var." Emniyet binasında buluşmak istememiş.', app: 'Sohbet', key: true },
  defter_pages:    { title: 'Kasa: defterin 14 sayfası yüklendi', time: '9 Ara 19:31', note: '2015\'ten bu yana ödemeler. K.U., O.K., N.T. ve her ayın 15\'inde aynı satır: "R.D. payı".', app: 'Kasa', key: true },
  cengiz_plate:    { title: 'Cengiz: "siyah passat 34 KCA 418"', time: '22 Ağu 14:10', note: 'Ağustosta Sedat\'ı havalimanından Cengiz almış. Aylardır görüşmemişler mi?', app: 'Sohbet', key: true },
  cengiz_warning:  { title: 'Cengiz: "pazartesi istanbul\'a gelmeyin"', time: '9 Ara 20:10', note: '"Müdür selam söyledi." Bir tavsiye mi, bir tehdit mi? Mesaj yine "selametle" diye bitiyor.', app: 'Sohbet' },
  car_photo:       { title: 'Pencereden: siyah Passat, 34 KCA 418', time: '9 Ara 22:39', note: 'Sedat altıncı kattan yakınlaştırıp çekmiş. Araba binanın önünde, sulu karın altında.', app: 'Galeri', key: true },
  cengiz_deleted:  { title: 'Silinen mesaj: "aşağıdayım abi"', time: '9 Ara 22:40', note: 'Cengiz mesajı sonradan silmiş ama bildirim geçmişinde duruyor: "kimse zarar görmesin. selametle."', app: 'Ayarlar', key: true },
  building_log:    { title: 'Bina kaydı: 22:41\'de kapı içeriden açıldı', time: '9 Ara 23:59', note: 'Nurten 22:07\'de kartıyla çıkmış, geri dönmemiş. 22:41\'de Sedat ziyaretçiye interkomdan kapıyı açmış; 23:09\'da yangın merdiveni.', app: 'E-posta', key: true, alibi: 'nurten' },
  voice:           { title: 'Ses kaydı, 22:40', time: '9 Ara 22:40', note: 'Sedat kaydı kendisi başlatmış. Ziyaretçi defteri istiyor. Sedat ona otuz beş yıl önce kurtardığı davayı hatırlatıyor.', app: 'Ses Kaydedici', key: true },
  first_case:      { title: '1992: ilk beraat, müvekkil C. Aksoy (19)', time: '03 Eyl 11:05', note: 'Sedat\'ın ilk davası. Kayıttaki "otuz beş yıl önce, on dokuz yaşındaydın" cümlesi buna denk geliyor.', app: 'Galeri', key: true },
  cengiz_istanbul: { title: 'Cengiz: "abi istanbuldayım"', time: '9 Ara 23:52', note: 'Ankara\'dan İstanbul\'a dört buçuk saat. 22:40\'ta Kavaklıdere\'deydi.', app: 'Sohbet', key: true },
  cloud_gerede:    { title: 'Sedat\'ın bilgisayarı 01:14\'te Gerede\'de', time: '10 Ara 01:14', note: 'Çalınan MacBook\'tan Kasa\'ya giriş denenmiş. Gerede, Ankara–İstanbul yolu. "İstanbul\'dayım" mesajından bir buçuk saat sonra.', app: 'Kasa', key: true },
  passat_note:     { title: 'Not: "müdürün adamı binanın önündeydi"', time: '6 Ara 21:02', note: 'Hangi müdür? Kenan Uslu da bir müdür. Siyah bir Passat.', app: 'Notlar' },
  tarik_fight:     { title: 'Tarık: "ölünce de mi vermeyeceksin"', time: '9 Ara 19:48', note: 'Para kavgası. Kötü duruyor; ama yirmi dakika sonra barışmışlar.', app: 'Sohbet' },
  tarik_er:        { title: 'Tarık bütün gece çocuk acilde', time: '9 Ara 22:58', note: 'Konumu 22:21\'den sabaha kadar Hacettepe Çocuk Hastanesi\'nde. Kızı Elif\'in ateşi 39,4.', app: 'Bul', alibi: 'tarik' },
  nurten_fired:    { title: 'Nurten: "on beş yıl sonra bir mesajla mı"', time: '6 Ara 09:20', note: 'Kırgın ve kızgın. Ama Sedat onu "bu işten uzak tutmak" için çıkarmış.', app: 'Sohbet' },
  kenan_threat:    { title: 'Kenan: "beni satarsan ikimiz de batarız"', time: '5 Ara 23:14', note: 'Açık bir tehdit. Ama "müdür de duydu" diye ekliyor: başka bir müdürden söz ediyor.', app: 'Sohbet' },
  kenan_tag:       { title: 'Kenan Uslu elektronik kelepçeyle evde', time: '3 Ara 16:40', note: '3 Aralık\'den beri Göztepe\'deki evinden çıkması yasak, kelepçeyle izleniyor. O gece Ankara\'da olamaz.', app: 'E-posta', alibi: 'kenan' },
};

export const HINTS = [
  'Şifre altı haneli: baro sicil numarası. Kartvizitteki eksik iki haneyi baro bilgisinden tamamla.',
  'Sedat o akşam kimlerle yazıştı? Sohbet\'teki son mesajların saatlerini karşılaştır.',
  'Binanın giriş-çıkış özeti gece yarısı e-postayla gelmiş. Nurten kaçta çıktı, 22:41\'de kapıyı kim açtı?',
  'Galeride pencereden çekilmiş bir araba var. Bu plakayı başka bir yerde de gördün mü?',
  'Silinen mesajlar bildirim geçmişinde durur. Ayarlar > Bildirimler.',
  'Ses Kaydedici\'deki 22:40 kaydını dinle. Ziyaretçinin son kelimesini başka kim kullanıyor?',
  'Kasa bir doğrulama kodu istiyor. Kod gece 01:14\'te SMS olarak gelmiş. Giriş denemesi nereden yapılmış?',
];

export const CHATS = [
  {
    id: 'cengiz', name: 'Cengiz Aksoy', initials: 'C', color: '#7E8A74', last: '23:52', unread: 1,
    status: 'son görülme 23:53',
    days: [
      { day: '22 Ağustos', msgs: [
        ['them', 'abi esenboğadayım. iç hatlar çıkışı', '14:08'],
        ['them', 'siyah passat 34 KCA 418. selametle', '14:10', { ev: 'cengiz_plate' }],
        ['me', 'Geliyorum. Müdür Bey de orada mı?', '14:14'],
        ['them', 'yok abi sizi otele bırakıcam. akşam yemekte görüşürsünüz. selametle', '14:15'],
      ]},
      { day: '9 Aralık', msgs: [
        ['them', 'abi müdür selam söyledi', '20:09'],
        ['them', 'pazartesi istanbul\'a gelmenize gerek yokmuş. hava bozacakmış dedi. selametle', '20:10', { ev: 'cengiz_warning' }],
        ['me', 'Hava benim sorunum Cengiz.', '20:31'],
        ['me', 'Cevapsız sesli arama', '21:15', { sys: true }],
        ['them', 'Bu mesaj silindi', '22:40', { deleted: true }],
        ['them', 'abi istanbuldayım şimdi gördüm aramışsın. hayırdır? selametle', '23:52', { ev: 'cengiz_istanbul' }],
      ]},
    ],
  },
  {
    id: 'aylin', name: 'Komiser Aylin Sarp', initials: 'AS', color: '#2E6F73', last: '21:50', unread: 0,
    status: 'son görülme 01:20',
    days: [
      { day: '7 Aralık', msgs: [
        ['me', 'Komiser Aylin Sarp? Av. Sedat Kaya. Numaranızı savcılıktan aldım.', '17:52'],
        ['them', 'buyrun avukat bey. müvekkiliniz yine mi bir şey yaptı', '17:58'],
        ['me', 'Müvekkillerimi birer birer içeri attınız. Sinan Er, Kenan Uslu, Nevzat Tok, Orhan Karaca.', '18:01'],
        ['me', 'Şimdi size onların kime çalıştığını anlatmak istiyorum.', '18:01'],
        ['them', 'dinliyorum', '18:02'],
        ['me', 'Telefonda olmaz. Pazartesi. Elimde bir defter var.', '18:06'],
        ['them', 'vatan\'a gelin, kapıda ben karşılarım', '18:07'],
        ['me', 'Sizin binada olmaz Komiser Hanım. Başka bir yer söyleyin.', '18:09'],
        ['them', '…anladım. moda iskelesi, pazartesi 10:00. yalnız gelin', '18:10', { ev: 'aylin_meeting' }],
        ['them', 'avukatınız gelmeden konuşmam demeyeceksiniz herhalde 🙂', '18:10'],
        ['me', 'Avukatım benim. 🙂', '18:12'],
      ]},
      { day: '8 Aralık', msgs: [
        ['them', 'R.D. mi', '09:31'],
        ['me', 'Pazartesi.', '09:40'],
      ]},
      { day: '9 Aralık', msgs: [
        ['me', 'Bana bir şey olursa kopyası bende değil. Size bir bağlantı göndereceğim.', '21:50'],
      ]},
    ],
  },
  {
    id: 'tarik', name: 'Tarık', initials: 'T', color: '#5B7CC9', last: '00:48', unread: 4,
    status: 'son görülme 00:49',
    days: [
      { day: '9 Aralık', msgs: [
        ['them', 'baba elif\'in okul taksiti yine gecikti', '19:12'],
        ['me', 'Yatırdım Tarık. Ama bu son.', '19:20'],
        ['them', 'son mu? geçen ay da son demiştin', '19:44'],
        ['them', 'senin o defterin, o dosyaların, o adamların için hep vaktin var', '19:45'],
        ['me', 'Bunu telefonda konuşmayalım.', '19:46'],
        ['them', 'ölünce de mi vermeyeceksin bu parayı baba', '19:48', { ev: 'tarik_fight' }],
        ['me', 'Sesli arama · 8 dk', '19:50', { sys: true }],
        ['them', 'bağırdım. özür dilerim', '20:05'],
        ['me', 'Ben de. Pazar kahvaltı?', '20:09'],
        ['them', 'olur. elif dedesinin börekli kahvaltısını soruyor zaten', '20:10'],
        ['them', 'elif\'in ateşi 39.4 baba acildeyiz hacettepe', '22:58', { ev: 'tarik_er' }],
        ['them', 'sana fotoğraf attım', '22:59'],
        ['me', 'Cevapsız sesli arama', '23:02', { sys: true }],
        ['them', 'baba açsana', '23:05'],
        ['them', 'ateşi düştü. uyudu. sabah ararım', '00:48'],
      ]},
    ],
  },
  {
    id: 'defne', name: 'Defne', initials: 'D', color: '#B85B5B', last: '00:55', unread: 3,
    status: 'son görülme 00:57',
    days: [
      { day: '8 Aralık', msgs: [
        ['them', 'baba pazartesi geliyorsun di mi, odanı hazırladım 🌿', '21:14'],
        ['me', 'Geliyorum kızım. Sabah uçağıyla.', '21:20'],
        ['them', 'bir şey mi var? sesin tuhaftı dün', '21:21'],
        ['me', 'Bir işi bitireceğim. Yıllardır bitirmem gerekiyordu.', '21:25'],
      ]},
      { day: '9 Aralık', msgs: [
        ['me', 'Defne, bana bir şey olursa: Komiser Aylin Sarp. Başka kimse değil.', '22:20'],
        ['me', 'Annenin fotoğrafının arkasına bir not bıraktım.', '22:20'],
        ['them', 'baba?', '00:55'],
        ['them', 'şimdi gördüm. ne demek bir şey olursa', '00:55'],
        ['them', 'açar mısın lütfen', '00:56'],
      ]},
    ],
  },
  {
    id: 'nurten', name: 'Nurten Hanım (büro)', initials: 'N', color: '#C9961B', last: '22:12', unread: 0,
    status: 'son görülme 22:30',
    days: [
      { day: '6 Aralık', msgs: [
        ['me', 'Nurten Hanım, cumadan itibaren büroya gelmenize gerek yok. Tazminatınız eksiksiz yatacak.', '09:02'],
        ['them', 'on beş yıl sonra bir mesajla mı sedat bey', '09:20', { ev: 'nurten_fired' }],
        ['them', 'ne yaptım ben', '09:21'],
        ['me', 'Hiçbir şey. O yüzden.', '09:40'],
      ]},
      { day: '9 Aralık', msgs: [
        ['them', 'eşyalarımı almaya geliyorum. sizi görmek istemiyorum açıkçası', '21:31'],
        ['me', 'Ben buradayım. Çay demledim, gelin.', '21:33'],
        ['them', 'anahtarı masanıza bıraktım. kaktüsü de aldım', '22:06'],
        ['them', 'on beş yıl için teşekkürler. gerçekten', '22:07'],
        ['me', 'Sizi bu işten uzak tutmak için yaptım. Bir gün anlarsınız. Kaktüse iyi bakın.', '22:12'],
      ]},
    ],
  },
  {
    id: 'kenan', name: 'Kenan Uslu', initials: 'KU', color: '#9B5D8C', last: '23:20', unread: 0,
    status: 'son görülme 5 Ara',
    days: [
      { day: '3 Aralık', msgs: [
        ['them', 'kelepçeyi taktılar sedat. göztepe\'deki evden adımımı atamıyorum', '17:02'],
        ['them', 'sen neredesin', '17:02'],
        ['me', 'Vekâletten çekildim Kenan Bey. Mail attım.', '17:30'],
        ['them', 'ne demek çekildim', '17:31'],
        ['them', 'on yıllık hesap var aramızda', '17:31'],
      ]},
      { day: '5 Aralık', msgs: [
        ['them', 'pazartesiyi duydum', '23:12'],
        ['them', 'beni satarsan ikimiz de batarız sedat', '23:14', { ev: 'kenan_threat' }],
        ['them', 'müdür de duydu. bilmiş ol', '23:15'],
        ['me', 'Hangi müdür Kenan Bey? Siz de müdürsünüz.', '23:18'],
        ['them', 'sen anladın', '23:20'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Defne', type: 'missed', time: '00:55', day: 'Bugün', dur: '' },
  { name: 'Tarık', type: 'missed', time: '23:02', day: 'Dün', dur: '' },
  { name: '0532 400 77 07', type: 'missed', time: '21:58', day: 'Dün', dur: '' },
  { name: 'Nurten Hanım (büro)', type: 'in', time: '21:30', day: 'Dün', dur: '1 dk' },
  { name: 'Cengiz Aksoy', type: 'out', time: '21:15', day: 'Dün', dur: 'cevapsız' },
  { name: 'Cengiz Aksoy', type: 'in', time: '20:08', day: 'Dün', dur: '1 dk' },
  { name: 'Tarık', type: 'out', time: '19:50', day: 'Dün', dur: '8 dk' },
  { name: 'Komiser Aylin Sarp', type: 'out', time: '18:15', day: '7 Ara', dur: '4 dk' },
];

export const MAILS = [
  {
    id: 'm1', from: 'Tunalı Plaza Yönetim', addr: 'guvenlik@tunaliplaza.com.tr', subject: 'Kat 6 · Günlük giriş-çıkış özeti (14.10.2027)', time: '23:59', date: '9 Ara', unread: true, ev: 'building_log',
    body: [
      'Sayın kiracımız, Kat 6 için günlük erişim özeti aşağıdadır.',
      '08:52 Kart girişi · Sedat Kaya\n21:38 Kart girişi · Nurten Akgül\n22:07 Kart çıkışı · Nurten Akgül\n22:41 Ziyaretçi · Kat 6 interkomundan bina kapısı açıldı (ziyaretçi kaydı girilmedi)\n23:09 Yangın merdiveni kapısı · zemin kat · açıldı (alarm devre dışı)',
      'Not: Bina önü kamerası 1 Aralık\'den beri arızalıdır. Arıza kaydı açıktır.',
      'Tunalı Plaza Güvenlik',
    ],
  },
  {
    id: 'm2', from: 'UYAP Bilgi Sistemi', addr: 'bildirim@uyap.gov.tr', subject: 'İstanbul 14. Ağır Ceza · Kenan Uslu · Adli kontrol kararı', time: '16:40', date: '3 Ara', unread: false, ev: 'kenan_tag',
    body: [
      'Dosya: 2027/311 Esas. Sanık: Kenan Uslu.',
      'Sanık hakkında "konutunu terk etmeme" ve "elektronik kelepçe ile takip" şeklinde adli kontrol tedbirine hükmedilmiştir (08.10.2027).',
      'İkamet: Göztepe, Kadıköy / İstanbul. İhlal halinde izleme merkezi derhal Cumhuriyet Başsavcılığına bildirir.',
      'Bu bildirim vekil sıfatıyla size gönderilmiştir.',
    ],
  },
  {
    id: 'm3', from: 'Sedat Kaya', addr: 'sedat@kayahukuk.av.tr', subject: 'Vekâletten çekilme', time: '17:28', date: '3 Ara', unread: false,
    body: [
      'Sayın Kenan Uslu,',
      'Bugün itibarıyla 2027/311 Esas sayılı dosyadaki vekâletimden çekildiğimi bildiririm. Mahkemeye gerekli dilekçe verilmiştir.',
      'Size bir sonraki avukatınızla daha iyi bir savunma dilerim. Benim artık savunacak bir şeyim kalmadı.',
      'Av. Sedat Kaya',
    ],
  },
  {
    id: 'm4', from: 'AJet', addr: 'noreply@ajet.com', subject: 'Biletiniz: Ankara (ESB) – İstanbul (SAW), 13 Aralık', time: '11:02', date: '8 Ara', unread: false,
    body: ['Sayın SEDAT KAYA,', 'VF3011 · 13 Aralık 2027 Pazartesi · 07:10 ESB → 08:20 SAW', 'Koltuk: 3A. Online check-in uçuştan 24 saat önce açılır.'],
  },
  {
    id: 'm5', from: 'Ankara Barosu', addr: 'duyuru@ankarabarosu.org.tr', subject: 'Meslekte 35. yıl plaketi', time: '10:00', date: '20 Eyl', unread: false,
    body: ['Değerli meslektaşımız,', 'Meslekteki 35. yılınızı kutlarız. Plaketiniz 17 Aralık\'taki törende takdim edilecektir.'],
  },
];

export const SMS = [
  { from: 'Kasa', text: 'Kasa: yeni cihazdan giriş denemesi (MacBook Pro). Doğrulama kodunuz: 730914. Siz değilseniz şifrenizi hemen değiştirin.', time: '10 Ara 01:14' },
  { from: '0532 400 77 07', text: 'Konuşma.', time: '9 Ara 20:02' },
  { from: 'Banka', text: 'Hesabınızdan Tarık Kaya adına 25.000,00 TL EFT yapılmıştır.', time: '9 Ara 19:19' },
  { from: 'AJet', text: '13 Ara VF3011 ESB-SAW 07:10. İyi uçuşlar dileriz.', time: '8 Ara' },
];

export const NOTES = [
  { id: 'n1', title: 'pazartesi', date: '8 Ara 23:10', body: '- 07:10 esenboğa → sabiha\n- 10:00 moda iskelesi, komiser sarp. yalnız.\n- defter + kasa bağlantısı\n- defne\'de kal. tarık\'a söyleme, üzülür.\n- nurten çıktı. kızgın ama güvende.', ev: 'aylin_meeting' },
  { id: 'n2', title: 'siyah passat', date: '6 Ara 21:02', body: 'müdürün adamı bu hafta iki kez binanın önündeydi. siyah passat.\nselam vermedi. eskiden verirdi.\nkasanın şifresini değiştirme. kızın bilir.', ev: 'passat_note' },
  { id: 'n3', title: 'ilk dava', date: '03 Eyl 11:10', body: 'otuz beş yıl oldu.\nilk beraatim: c.a., on dokuz yaşında, ulus\'taki kavga.\nduruşmadan sonra babası elimi öptü.\nyanlış adamı mı kurtardım bilmiyorum. şimdi başkasının arabasını sürüyor, başkasının işini görüyor.\nbazen havalimanında beni o alıyor. ikimiz de hiçbir şey olmamış gibi yapıyoruz.', ev: 'first_case' },
  { id: 'n4', title: 'ifade taslağı', date: '7 Ara 23:35', body: '1. müvekkiller: s.e., k.u., n.t., o.k.\n2. ödemeler: her ayın 15\'i, nakit, benim büromdan.\n3. R.D.\n\n3. bölümü yazma. yüz yüze anlat.' },
  { id: 'n5', title: 'defne doğum günü', date: '26 Kas', body: 'ocak 9\nkitap değil (kızıyor)\nannesinin yüzüğü? sor.' },
];

export const PHOTOS = [
  { id: 'p_car', art: 'car|34 KCA 418|snow|#1C1C20', date: '9 Ara 2027', time: '22:39', file: 'IMG_20271209_223904.jpg', cam: 'Arka kamera · 4x yakınlaştırma · 6. kat penceresinden', size: '1,8 MB', loc: 'Tunalı Hilmi Cad. No:88, Kavaklıdere', ev: 'car_photo' },
  { id: 'p_defter', art: 'doc|SİYAH DEFTER · 2015–2027|night', date: '9 Ara 2027', time: '19:28', file: 'IMG_20271209_192811.jpg', cam: 'Arka kamera', size: '2,6 MB', loc: 'Büro, Kavaklıdere', ev: 'defter_pages' },
  { id: 'p_er', art: 'corridor|ÇOCUK ACİL|night', date: '9 Ara 2027', time: '22:58', file: 'IMG-20271209-WA0012.jpg', cam: 'Sohbet ile alındı · Gönderen: Tarık', size: '0,4 MB', loc: 'Hacettepe Çocuk Hastanesi, Sıhhiye', ev: 'tarik_er' },
  { id: 'p_airport', art: 'car|34 KCA 418|day|#1C1C20', date: '22 Ağu 2027', time: '14:21', file: 'IMG_20270822_142133.jpg', cam: 'Arka kamera', size: '2,9 MB', loc: 'Esenboğa Havalimanı, iç hatlar', ev: 'cengiz_plate' },
  { id: 'p_clip', art: 'doc|ULUS · 1992 · GENÇ AVUKATIN İLK BERAATİ|day', date: '3 Eyl 2027', time: '11:05', file: 'IMG_20270903_110512.jpg', cam: 'Arka kamera · Çerçeveli kupür: "Müvekkil C. Aksoy (19), Ulus\'taki kavga davasından beraat etti."', size: '2,2 MB', loc: 'Büro, Kavaklıdere', ev: 'first_case' },
  { id: 'p_desk', art: 'office|PZT 10:00 MODA İSKELESİ|day', date: '8 Ara 2027', time: '17:40', file: 'IMG_20271208_174002.jpg', cam: 'Arka kamera', size: '2,4 MB', loc: 'Büro, Kavaklıdere' },
  { id: 'p_family', art: 'group|DEFNE MEZUNİYET · 2024|day', date: '28 Haz 2024', time: '15:12', file: 'IMG_20240628_151244.jpg', cam: 'Arka kamera', size: '3,8 MB', loc: 'ODTÜ, Ankara' },
  { id: 'p_park', art: 'street|KUĞULU PARK|snow', date: '9 Ara 2027', time: '18:10', file: 'IMG_20271209_181020.jpg', cam: 'Arka kamera', size: '3,1 MB', loc: 'Kuğulu Park, Kavaklıdere' },
];

export const CONTACTS = [['Defne', '#B85B5B'], ['Tarık', '#5B7CC9'], ['Nurten Hanım (büro)', '#C9961B'], ['Cengiz Aksoy', '#7E8A74'], ['Kenan Uslu', '#9B5D8C'], ['Komiser Aylin Sarp', '#2E6F73']];

export const VOICE = {
  name: 'Kayıt 22:40', date: '9 Ara 2027, 22:40', dur: 140, ev: 'voice',
  lines: [
    [1, '[sulu kar cama vuruyor]', 'sfx'],
    [4, 'Sedat: Saat yirmi iki kırk. Aşağıda yine o araba var. Bu kaydı açık bırakıyorum.', 'v1'],
    [12, '[telefon titriyor, bir bildirim]', 'sfx'],
    [16, 'Sedat: Geldi.', 'v1'],
    [21, '[interkom sesi, kapı açılıyor]', 'sfx'],
    [34, '[asansör, koridorda adımlar]', 'sfx'],
    [42, 'Erkek: İyi akşamlar abi. Islandık.', 'v2'],
    [47, 'Sedat: Bu saatte gelen misafire çay koymam. Ne istiyorsun?', 'v1'],
    [54, 'Erkek: Defteri. Müdür pazartesi gitmeni istemiyor.', 'v2'],
    [62, 'Sedat: Otuz beş yıl önce seni o davadan ben çıkardım. Hatırlıyor musun? On dokuz yaşındaydın.', 'v1'],
    [71, 'Erkek: Hatırlıyorum abi. O yüzden kendim geldim. Başkası gelse konuşmazdı.', 'v2'],
    [79, 'Sedat: Defter burada değil.', 'v1'],
    [84, 'Erkek: Kasayı aç o zaman.', 'v2'],
    [90, '[şifre tuşları, metal kapak açılıyor]', 'sfx'],
    [97, 'Sedat: Bunu sana o mu yaptırıyor, yoksa sen mi istiyorsun?', 'v1'],
    [104, '[anlaşılmıyor]', 'sfx'],
    [110, '[ani bir gürültü, sandalye devriliyor]', 'sfx'],
    [116, '[sessizlik]', 'sfx'],
    [124, 'Erkek, alçak sesle: Kusura bakma abi. Selametle.', 'v2'],
    [132, '[adımlar uzaklaşıyor, bir kapı]', 'sfx'],
  ],
};
export const VOICE_OTHERS = [['Duruşma notu · Uslu', '1 Ara 2027 · 15:20', 182], ['Kayıt 0112', '29 Eyl 2027 · 09:02', 41]];

export const FIND = [
  { name: 'Tarık', color: '#5B7CC9', place: 'Hacettepe Çocuk Hastanesi, Sıhhiye', time: 'Son konum 00:48', status: 'Paylaşıyor · 22:21\'den beri aynı yerde', x: 0.38, y: 0.22, ev: 'tarik_er' },
  { name: 'Defne', color: '#B85B5B', place: 'Moda, Kadıköy / İstanbul', time: 'Son konum 00:56', status: 'Paylaşıyor · harita dışında', x: 0.92, y: 0.08 },
];

export const NOTIF_HISTORY = [
  { app: 'Mesajlar', who: 'Kasa', text: 'Yeni cihazdan giriş denemesi. Doğrulama kodu: 730914', time: '01:14' },
  { app: 'Sohbet', who: 'Defne', text: 'baba?', time: '00:55' },
  { app: 'Sohbet', who: 'Cengiz Aksoy', text: 'abi istanbuldayım şimdi gördüm aramışsın. hayırdır? selametle', time: '23:52' },
  { app: 'Sohbet', who: 'Tarık', text: 'baba açsana', time: '23:05' },
  { app: 'Sohbet', who: 'Tarık', text: 'elif\'in ateşi 39.4 baba acildeyiz hacettepe', time: '22:58' },
  { app: 'Sohbet', who: 'Cengiz Aksoy', text: 'aşağıdayım abi. aç da konuşalım, kimse zarar görmesin. selametle', time: '22:40', key: true, ev: 'cengiz_deleted' },
  { app: 'Sohbet', who: 'Nurten Hanım (büro)', text: 'on beş yıl için teşekkürler. gerçekten', time: '22:07' },
  { app: 'Telefon', who: '0532 400 77 07', text: 'Cevapsız arama', time: '21:58' },
  { app: 'Sohbet', who: 'Cengiz Aksoy', text: 'abi müdür selam söyledi', time: '20:09' },
  { app: 'Mesajlar', who: '0532 400 77 07', text: 'Konuşma.', time: '20:02' },
];

export const CLOUD = {
  name: 'Kasa', code: '730914', album: 'Defter', members: 'Sen',
  files: ['defter_01.jpg', 'defter_02.jpg', 'defter_07.jpg', 'defter_13.jpg', 'defter_14.jpg', 'ifade_taslak_v3.pdf'],
  log: [
    { who: 'MacBook Pro (Sedat)', text: 'Kayıtlı şifreyle giriş denendi. Doğrulama kodu girilmedi, erişim reddedildi.', time: '10 Ara 01:14', dev: 'MacBook Pro · Gerede, Bolu', ev: 'cloud_gerede', alert: true },
    { who: 'MacBook Pro (Sedat)', text: 'Kayıtlı şifreyle giriş denendi. Erişim reddedildi.', time: '10 Ara 01:12', dev: 'MacBook Pro · Gerede, Bolu', alert: true },
    { who: 'Sen', text: '"Defter" klasörü için paylaşım bağlantısı oluşturdun. Bağlantı henüz kimseye gönderilmedi.', time: '9 Ara 19:35', dev: 'Nova 8 · Kavaklıdere' },
    { who: 'Sen', text: '14 fotoğraf yükledin: defter_01 – defter_14.', time: '9 Ara 19:31', dev: 'Nova 8 · Kavaklıdere', ev: 'defter_pages' },
    { who: 'Sen', text: 'ifade_taslak_v3.pdf yükledin.', time: '7 Ara 23:40', dev: 'MacBook Pro · Kavaklıdere' },
  ],
};

export const PAIRS = [
  [['car_photo', 'cengiz_plate'], 'Pencereden çekilen Passat, Ağustosta Sedat\'ı havalimanından alan araba: Cengiz\'in arabası.'],
  [['cengiz_istanbul', 'cloud_gerede'], 'Cengiz 23:52\'de "İstanbul\'dayım" yazıyor. Sedat\'ın bilgisayarı 01:14\'te hâlâ Gerede\'de, İstanbul yolunda.'],
  [['voice', 'first_case'], 'Kayıttaki adamı Sedat otuz beş yıl önce beraat ettirmiş: C. Aksoy, 19 yaşında.'],
  [['voice', 'cengiz_warning'], 'Kayıttaki adam da Cengiz de sözü aynı kelimeyle bağlıyor: "Selametle."'],
];

export const TIMELINE = [
  ['9 Ara 22:40', 'Adli tıp: ölüm saati 22:40 – 23:30', true],
  ['10 Ara 00:40', 'Gece bekçisi Sedat Kaya\'yı bürosunda buluyor', false],
];

export const TIPS = {
  p_car: '22:39. Sedat pencereden bakıp yakınlaştırmış. Plakayı oku.',
  p_airport: 'Bu plakayı başka bir yerde de gördün.',
  p_clip: 'Çift dokunarak yakınlaştır. Bilgi\'de kupürün altındaki satırı oku.',
  voice: 'Sedat kaydı 22:40\'ta kendisi başlatmış. Birini bekliyordu.',
  notif: '22:40: Cengiz\'in silinen mesajı bu.',
  cloud: '01:12 ve 01:14. Gerede, Ankara–İstanbul yolu.',
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 30, text: 'Ankara\'da tanınmış ceza avukatı Sedat Kaya, Kavaklıdere\'deki bürosunda ölü bulundu. Polis hırsızlık ihtimali üzerinde duruyor.' },
  { id: 'aylin_r', kind: 'radio', read: 'aylin', text: 'Evet. Bana yazmıştı. Pazartesi Moda\'da buluşacaktık. Gelmedi diye kızacaktım. …Bu dosya artık benim de dosyam. Acele et.' },
  { id: 'tarik1', kind: 'msg', chat: 'tarik', after: 120, texts: ['babamın telefonu sizde mi', 'polis aradı. bütün gece elif\'le acildeydik', 'son konuşmamızda bağırdım ona. bir defterden bahsetmişti. "bana bir şey olursa komiser sarp\'a götür" dedi, ben de ne defteri dedim'] },
  { id: 'cengiz1', kind: 'msg', chat: 'cengiz', ev: 'car_photo', texts: ['abi haberi şimdi duydum', 'allah rahmet eylesin', 'kime başsağlığı diyeceğimi bilemedim. selametle'] },
  { id: 'r_gerede', kind: 'radio', ev: 'cloud_gerede', text: 'Gerede. Ankara–İstanbul yolu, gece bir buçuk. Bilgisayarı alan İstanbul\'a gidiyordu. Bu gece kim "İstanbul\'dayım" diye yazdı?' },
  { id: 'news2', kind: 'news', count: 8, text: 'Emniyet Müdür Yardımcısı Rıza Demir: "Sedat Kaya cinayeti kısa sürede aydınlatılacak. Kimse endişe etmesin."' },
];

export const ACCUSE = {
  who: [
    { id: 'tarik', label: 'Tarık Kaya' },
    { id: 'nurten', label: 'Nurten Akgül' },
    { id: 'kenan', label: 'Kenan Uslu' },
    { id: 'cengiz', label: 'Cengiz Aksoy' },
    { id: 'burglar', label: 'Bir hırsız, bu bir soygun' },
  ],
  why: [
    { id: 'defter', label: 'Sedat\'ın ifade vermesini engellemek, defteri almak' },
    { id: 'debt', label: 'Eski bir borç, kişisel hesaplaşma' },
    { id: 'inherit', label: 'Miras ve para' },
    { id: 'fired', label: 'İşten çıkarılmanın intikamı' },
    { id: 'betrayal', label: 'Davadan çekilmesi, ihanet' },
  ],
  answer: { who: 'cengiz', why: 'defter' },
  claims: [
    { text: 'Sedat Bey\'i tanırım, o kadar. Eskiden bir davama baktı. Yıllardır görüşmedik.', ok: ['cengiz_plate', 'first_case'], reply: 'Bir iki kere havalimanından aldım, iş icabı. Buna görüşmek mi diyorsunuz?' },
    { text: 'O gece İstanbul\'daydım. Ona yazdım bile, bakın: 23:52, "İstanbul\'dayım".', ok: ['car_photo', 'cengiz_deleted'], reply: 'Tamam. Ankara\'daydım. Aşağıdan yazdım. Ama açmadı, yukarı çıkmadım, döndüm gittim.' },
    { text: 'Yukarı çıkmadım. Kapıyı açmadı. Arabada biraz bekledim, sonra yola çıktım.', ok: ['building_log', 'voice'], reply: '…Açtı. Çıktım. Konuştuk, o kadar. Ben çıkarken adam sağdı.' },
    { text: 'Ben çıktığımda sağdı. Sonra biri girmiş; bilgisayarı da kasayı da o boşaltmış. Ben dümdüz İstanbul\'a döndüm.', ok: ['cloud_gerede', 'cengiz_istanbul'], reply: 'Gerede\'de mola verdim, evet. Bilgisayar… Bilgisayar arabada ne arıyor, bilmiyorum.' },
    { text: 'Defter mefter bilmem. Kimse beni göndermedi. Eski bir hesap vardı aramızda, onu konuşmaya gittim.', ok: ['voice', 'aylin_meeting', 'defter_pages'], reply: '"Kusura bakma abi" dedim. Duydunuz işte. Gerisini sormayın. Kimin için gittiğimi söylemeyeceğim. Avukat da istemiyorum. Avukatım öldü zaten.' },
  ],
};

export const ENDING = {
  title: 'Cengiz Aksoy sabah 08:20\'de Ataşehir\'de, bir otoparkta gözaltına alındı.',
  paras: [
    'Son sorudan sonra başını kaldırmadı. Otuz beş yıl önce kendisini hapisten kurtaran adamı kısa cümlelerle anlattı. Defteri istemiş, Sedat vermemiş. Kasayı açtırmış. Sonrasını anlatmadı; kayıt anlatıyordu.',
    'Sedat\'ın dizüstü bilgisayarı Gerede\'de bir akaryakıt istasyonunun çöp konteynerinde bulundu. Defter yoktu. Kime verdiğini sorduklarında Cengiz yalnızca "selametle" dedi ve bir daha konuşmadı.',
    'Telefonunda kayıtlı tek bir numara vardı: 0532 400 77 07. Hat sahte bir kimlikle alınmıştı. Son sinyali sabah 07:50\'de geldi: İstanbul, Fatih, Vatan Caddesi.',
    'Defne Kaya, annesinin fotoğrafının arkasında babasının notunu buldu: "Kasa\'nın kodu Komiser Sarp\'a." Komiser Aylin telsizde uzun süre bir şey söylemedi. Sonra: "Sayfaları bana gönder. Başka kimseye değil. Kimseye."',
  ],
  art: 'doc|R.D. · SAYFA 14|night', credit: 'Sedat Kaya\'nın defteri, 14. sayfa',
  motive: 'Cengiz\'den şüphelenmekte haklıydın, ama sebebi yanlış kurdun. "Eski bir hesaplaşma" dosyaya öyle girdi; defterden hiç söz edilmedi.',
  weak: 'Cengiz\'in yalanlarını çürütemedin. Ağzını açmadı; akşam serbest bırakıldı ve aynı gece İstanbul\'a döndü.',
  wrong: {
    tarik: 'Tarık gözaltına alındı. Ama Hacettepe\'nin kayıtları onu bütün gece kızının başında gösteriyordu. Babasıyla son konuşması bir kavgaydı; onu ömür boyu taşıyacak.',
    nurten: 'Nurten Akgül 22:07\'de binadan çıkmıştı ve kartı bir daha okutulmadı. Kaktüsü hâlâ masasında duruyor. Sedat\'ın onu neden işten çıkardığını ancak cenazede anladı.',
    kenan: 'Kenan Uslu o gece Göztepe\'deki evindeydi; kelepçe kayıtları bir saniye bile boşluk göstermedi. Tehdidi gerçekti ama elini kirletecek adam o değildi.',
    burglar: 'Dosya soygun olarak kapandı. Kasayı şifreyle açan, tek çay bardağı bırakan hırsız hiç aranmadı. Defter de.',
  },
};
