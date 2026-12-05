// "Mantar Sezonu": vaka verisi (Bölüm 17, 2. sezon).

export const META = { title: 'Mantar Sezonu', place: 'Kastamonu', season: 2 };

export const CASE = {
  id: 17,
  fileNo: '2027/0411',
  owner: 'Ilgaz Er',
  tagline: 'Açılış gecesi, imza tabağı, geri gönderilen bir yemek. Şef sabahı göremedi.',
  briefing: [
    'Açılış menüsünün en altında altın harflerle: "★ şefin imzası". Kastamonu, 10 Nisan, Kökler Lokantası\'nın ilk gecesi.',
    'Şef Ilgaz Er, 41 yaşında, servisin ortasında 21:50\'de mutfakta yere yığıldı. Sabaha karşı 03:20\'de hastanede öldü. Mantar zehirlenmesi.',
    'O akşam salonda, onun mutfağına "köksüz" diyen ünlü eleştirmen oturuyordu ve tabağını geri göndermişti. Bütün şehir ona bakıyor.',
  ],
  radio: 'Bütün Kastamonu eleştirmen kadını konuşuyor. Ben mantarı konuşmak istiyorum. Telefon kelime şifreli; menü kartı dosyada, ona bak.',
  phone: 'Şef ceketinin göğüs cebinde. Hastanede eşi Melek Hanım teslim etti. Şarjı %9. Bir kelimeyle kilitli.',
  pinHints: ['Şifre bir kelime. Ilgaz kendini hangi yemekle tanıtıyordu? Menü kartında yıldızlı tabağa bak.', 'Yıldızlı tabak: banduma.'],
  date: 'Pazar, 11 Nisan', dateShort: 'Paz 11 Nisan', clock: '07:30', battery: 9,
  rain: true, wifi: 'Kokler_Mutfak', device: 'Nova 7',
  weather: { temp: '8°', place: 'Kastamonu, yağmurlu', city: 'Kastamonu', now: 'Hafif yağmur · Hissedilen 5°', desc: 'Sabah çisenti, öğleden sonra açılıyor', note: 'Haftanın yağmurları ormanda mantarı patlattı. Kuzugöbeği sezonu açıldı; il sağlık müdürlüğü "sahte kuzugöbeğine dikkat" uyarısı yayımladı.' },
  map: { street: 'Nasrullah Cd.', water: 'Karaçomak Deresi' },
  lock: [
    ['Kökler Mutfak (9)', 'Melek: ilgaz\'ı kaybettik', '03:30'],
    ['Oya Berk', 'ilgaz… duydum. ben…', '07:05'],
    ['Cafer Usta', 'Cevapsız arama (2)', '07:12', 'phone'],
  ],
  question: "Ilgaz Er'in ölümünden kim sorumlu?",
  room: 'Sorgu odası · Kastamonu Emniyet · 11:30',
  victim: {
    name: 'Ilgaz Er', age: 41, job: 'Şef, Kökler Lokantası',
    facts: [
      ['Adres', 'Kökler Lokantası (üst kat), Nasrullah Cd. No:12, Kastamonu'],
      ['Bulunduğu', '10 Nisan 21:50 mutfakta fenalaştı · 11 Nisan 03:20, Kastamonu Eğitim ve Araştırma Hastanesi'],
      ['Menü kartı', 'Kuzugöbekli tarhana · Siyez pilavı · Banduma ★ · Çekme helvalı keçi peyniri. Kartın altında: "★ şefin imzası"'],
      ['Ortakları', 'Eşi Melek Er (%50), sous-chef Bora Kılıç (%15)'],
    ],
    reportTitle: 'Hastane ve adli tıp ön raporu',
    coroner: 'Sahte kuzugöbeği zehirlenmesi (Gyromitra, halk arasında "beyin mantarı"). Belirtiler yemekten 6 ila 12 saat sonra başlar. Midede akşam yemeğinden neredeyse hiçbir şey yok; şef servis boyunca yemek yememiş.',
    lockType: 'word',
    pin: 'banduma',
  },
  suspects: [
    { id: 'oya', name: 'Oya Berk', role: 'Yemek eleştirmeni', note: 'Ilgaz\'ın eski okul arkadaşı, şimdi en sert eleştirmeni. Açılışta salondaydı, bandumayı geri gönderdi. Ilgaz ona dava açmakla tehdit ediyordu.', color: '#9B3D4E' },
    { id: 'cafer', name: 'Cafer Usta', role: 'Mantar toplayıcısı, 64', note: 'Kökler\'in kuzugöbeğini o topluyor. O sabah mantarları kendi eliyle teslim etti. Bir tane yanlış mantar yeter.', color: '#6E7F3C' },
    { id: 'bora', name: 'Bora Kılıç', role: 'Sous-chef, %15 ortak', note: 'Ilgaz\'la on iki yıldır aynı mutfakta. Gece boyunca hastanede, Melek Hanım\'ın yanındaydı.', color: '#3F5E8C' },
  ],
};

export const EVIDENCE = {
  menu_bora:       { title: 'Bora: "o banduma benim anneannemin tarifi"', time: '2 Nis 23:12', note: 'Menünün yıldızlı tabağı, kitabın kapağı, imza: hepsi Ilgaz\'ın adına. Bora bunu kabul etmiyor.', app: 'Sohbet' },
  book_mail:       { title: 'Yayınevi: "Kökler · yazar: Ilgaz Er · 42 tarif"', time: '1 Nis 15:30', note: 'Tariflerin yarısı Bora\'nın ailesinden. Kitapta adı yok.', app: 'E-posta' },
  partner_mail:    { title: 'Avukat: Bora\'nın hissesinin geri alımı, 12 Nisan noter', time: '5 Nis 10:20', note: 'Ilgaz açılıştan iki gün sonra Bora\'yı ortaklıktan çıkaracaktı. Bora 6 Nisan\'da bunu öğrenmiş.', app: 'E-posta', key: true },
  cafer_warn:      { title: 'Cafer: "bora sahte kuzugöbeğini sordu"', time: '3 Nis 18:40', note: 'Açılıştan bir hafta önce Bora, Cafer Usta\'ya sahte kuzugöbeğinin nerede çıktığını sormuş: Gölköy çamlığı.', app: 'Sohbet', key: true },
  crate_photo:     { title: 'Sabah 07:20: Cafer Usta\'nın kasası, hepsi gerçek', time: '10 Nis 07:20', note: 'Ilgaz kasayı tek tek kontrol edip fotoğraflamış. Hepsi petekli, gerçek kuzugöbeği. Zehir bu kasadan çıkmadı.', app: 'Galeri', key: true, alibi: 'cafer' },
  tasting_photo:   { title: 'Öğlen 12:41: şefin tadım tabağı', time: '10 Nis 12:41', note: 'Tabaktaki mantarların şapkası beyin gibi kıvrım kıvrım. Sabahki kasadakilere benzemiyor.', app: 'Galeri', key: true },
  tasting_chat:    { title: 'Bora: "sabahkiler şef" · "personelde yedim"', time: '10 Nis 12:52', note: 'Ilgaz tadın farklı olduğunu fark edip soruyor. Bora mantarların sabahki kasadan olduğunu ve kendisinin de yediğini söylüyor.', app: 'Sohbet', key: true },
  staff_meal:      { title: 'Selim: "personel yemeği mercimek + pilav"', time: '10 Nis 11:30', note: 'O gün personel yemeğinde mantar yoktu. Bora o mantarlardan yemedi.', app: 'Sohbet' },
  deleted_special: { title: 'Silinen mesaj: "kimse dokunmasın. özel parti 🍄"', time: '10 Nis 12:36', note: 'Bora tadım tabağını kendisinin hazırladığını ve mantarların "özel parti" olduğunu yazmış, sonra silmiş.', app: 'Ayarlar', key: true },
  bora_find:       { title: 'Bora\'nın konumu: Gölköy çamlığı, 05:48', time: '11 Nis 05:48', note: 'Ilgaz 03:20\'de öldü. Bora 03:40\'ta "eve gidiyorum" deyip çıktı. 05:48\'de ormanda; 05:52\'de paylaşımı kapatmış.', app: 'Bul', key: true },
  melek_msg:       { title: 'Melek: "bora da çıktı, eve gidiyorum dedi"', time: '11 Nis 03:41', note: 'Bora hastaneden 03:40 civarı ayrılmış.', app: 'Sohbet' },
  oya_review:      { title: 'Oya Berk\'in yazısı: "Köksüz bir şef"', time: '28 Mar 09:00', note: 'Oya, Ilgaz\'ı yerden yere vurmuş. Ilgaz dava açmakla tehdit etmiş.', app: 'E-posta' },
  oya_alibi:       { title: 'Oya\'nın hikâyesi: Ankara, Ulus, 12:40', time: '10 Nis 12:40', note: 'Ilgaz öğlen tadım yaparken Oya 240 km ötede, Ankara\'da öğle yemeğindeydi.', app: 'Kare', alibi: 'oya' },
  dinner_plate:    { title: 'Mutfak: "oya berk bandumayı geri gönderdi"', time: '10 Nis 20:42', note: 'Herkesin aklına ilk gelen sahne. Ama şef o akşam hiçbir şey yememişti.', app: 'Sohbet' },
};

export const HINTS = [
  'Şifre bir kelime. Dosyadaki menü kartında yıldızlı tabağı bul.',
  'Kökler Mutfak grubunu baştan oku. Ilgaz o gün ne zaman, ne yedi?',
  'Adli tıp raporundaki süreyi hatırla: belirtiler yemekten 6–12 saat sonra. Şef 21:50\'de yığıldı. Geriye say.',
  'Galerideki iki mantar fotoğrafını karşılaştır: sabah kasadakiler ve öğlen tabaktakiler. Fotoğrafları açınca çıkan notları oku.',
  'Grupta silinmiş bir mesaj var. Bildirimi telefona gelmişti: Ayarlar > Bildirimler.',
  'Cafer Usta\'yla eski yazışmaları oku. Sahte kuzugöbeğini kim, ne zaman sormuş?',
  'Bora hastaneden çıktıktan sonra gerçekten eve mi gitti? Bul uygulamasına bak.',
];

export const CHATS = [
  {
    id: 'mutfak', name: 'Kökler Mutfak', initials: 'KM', color: '#8A5A2B', last: '03:41', unread: 9, group: true,
    status: 'Bora, Selim, Melek, Sen',
    days: [
      { day: '10 Nisan', msgs: [
        ['Selim', 'personel yemeği: mercimek + pilav 🙃 şef bugün kimse mantara dokunmuyor dedi', '11:30', { ev: 'staff_meal' }],
        ['Bora', 'Bu mesaj silindi', '12:36', { deleted: true }],
        ['me', 'bora bugünkü kuzugöbekleri farklı. daha toprak, daha acımsı. bunlar cafer\'in sabahki kasası mı?', '12:50'],
        ['Bora', 'evet şef sabahkiler. tereyağı fazla geldi belki', '12:52', { ev: 'tasting_chat' }],
        ['me', 'sen yedin mi', '12:53'],
        ['Bora', 'personelde yedim şef 👍 süper', '12:54', { ev: 'tasting_chat' }],
        ['me', 'tamam bir tabak daha yap. akşam tarhana bundan olacak, emin olayım', '12:55'],
        ['Melek', 'salon hazır. 46 kişi, oya berk 7 numarada 😬', '19:30'],
        ['Selim', 'oya berk bandumayı geri gönderdi 😡 "tuzlu" diyor', '20:42', { ev: 'dinner_plate' }],
        ['Bora', 'boşver şef, servis akıyor', '20:44'],
        ['Selim', 'ŞEF FENALAŞTI!! ambulans', '21:52'],
        ['Melek', 'hastaneye gidiyoruz. bora sen de gel', '22:05'],
      ]},
      { day: '11 Nisan', msgs: [
        ['Melek', 'ilgaz\'ı kaybettik', '03:30'],
        ['Melek', 'bora da çıktı, eve gidiyorum dedi. herkes biraz dinlensin', '03:41', { ev: 'melek_msg' }],
      ]},
    ],
  },
  {
    id: 'bora', name: 'Bora', initials: 'B', color: '#3F5E8C', last: '23:20', unread: 0,
    status: 'son görülme 05:51',
    days: [
      { day: '2 Nisan', msgs: [
        ['them', 'kitabın kapağını gördüm', '23:05'],
        ['them', 'kökler · ilgaz er. benim adım nerde', '23:06'],
        ['them', 'o banduma benim anneannemin tarifi ilgaz. tarhana da. 12 yıldır senin mutfağındayım', '23:12', { ev: 'menu_bora' }],
        ['me', 'mutfakta kimin anneannesi olduğu önemli değil bora. imza benim, menü benim', '23:20'],
      ]},
      { day: '6 Nisan', msgs: [
        ['them', 'avukatın aradı beni. yanlışlıkla mı aradı bilmiyorum', '17:02'],
        ['them', '12 nisan noter ne ilgaz. hissemi mi alıyorsun', '17:03'],
        ['me', 'açılıştan sonra konuşalım. şimdi değil', '17:30'],
        ['them', 'tamam şef. açılıştan sonra', '17:31'],
      ]},
    ],
  },
  {
    id: 'cafer', name: 'Cafer Usta 🍄', initials: 'C', color: '#6E7F3C', last: '07:22', unread: 0,
    status: 'son görülme 07:10',
    days: [
      { day: '3 Nisan', msgs: [
        ['them', 'şef sana bir şey diyecem', '18:38'],
        ['them', 'senin bora geçen hafta bana sahte kuzugöbeğini sordu. nerde çıkar, nasıl ayırılır diye. gölköy çamlığında çıkar dedim, beyin gibi kıvrık olur, peteği olmaz', '18:40', { ev: 'cafer_warn' }],
        ['me', 'merak etmiştir usta 🙂 açılış menüsü için her şeyi okuyor', '19:02'],
        ['them', 'iyi. ben de öyle dedim', '19:05'],
      ]},
      { day: '10 Nisan', msgs: [
        ['them', 'kasa kapıda şef. 2,4 kilo. yağmurdan sonra mis gibi', '07:15'],
        ['me', 'eline sağlık usta. tek tek baktım, hepsi gerçek, hepsi petekli 👌', '07:22', { ev: 'crate_photo' }],
      ]},
    ],
  },
  {
    id: 'oya', name: 'Oya Berk', initials: 'O', color: '#9B3D4E', last: '07:05', unread: 2,
    status: 'son görülme 07:06',
    days: [
      { day: '28 Mart', msgs: [
        ['me', 'okudum yazını. "köksüz bir şef". 20 yıllık arkadaşlık bu mu oya', '10:14'],
        ['them', 'arkadaşlık başka, tabak başka ilgaz', '10:40'],
        ['me', 'avukatım seninle görüşecek', '10:42'],
        ['them', 'açılışa geleceğim. masa ayır 😘', '11:00'],
      ]},
      { day: '11 Nisan', msgs: [
        ['them', 'ilgaz… duydum. ben…', '07:05'],
        ['them', 'bandumayı tuzlu diye geri gönderdim. son tabağı', '07:06'],
      ]},
    ],
  },
  {
    id: 'melek', name: 'Melek ❤️', initials: 'M', color: '#C27A5B', last: '19:12', unread: 0,
    status: 'son görülme 07:20',
    days: [
      { day: '10 Nisan', msgs: [
        ['them', 'bugün senin günün. 15 yıldır bekliyorduk', '07:01'],
        ['me', 'bizim günümüz ❤️ kasaya bak, mantarlar harika', '07:25'],
        ['them', 'yorgun görünüyorsun, iyi misin', '19:10'],
        ['me', 'heyecandan. servis bitince yatarım', '19:12'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Cafer Usta 🍄', type: 'missed', time: '07:12', day: 'Bugün' },
  { name: 'Cafer Usta 🍄', type: 'missed', time: '07:08', day: 'Bugün' },
  { name: 'Oya Berk', type: 'missed', time: '07:04', day: 'Bugün' },
  { name: 'Av. Kenan Sarı', type: 'out', time: '10:25', day: '5 Nis', dur: '7 dk' },
  { name: 'Bora', type: 'in', time: '17:05', day: '6 Nis', dur: 'reddedildi' },
];

export const MAILS = [
  {
    id: 'm1', from: 'Av. Kenan Sarı', addr: 'kenan@sarihukuk.av.tr', subject: 'Bora Kılıç payının geri alımı', time: '10:20', date: '5 Nis', unread: false, ev: 'partner_mail',
    body: [
      'Ilgaz Bey merhaba,',
      'Ortaklık sözleşmesinin 9. maddesine göre Bora Kılıç\'ın %15 payını nominal bedelle geri alma hakkınız var. Noter randevusu: 12 Nisan Pazartesi 10:00.',
      'Tarifler ve "Kökler" markası üzerindeki bütün haklar şirkette, yani sizde kalacaktır.',
      'Karşı tarafa henüz bilgi verilmedi. Açılıştan sonra kendisine bildirmenizi öneririm.',
    ],
  },
  {
    id: 'm2', from: 'Kırmızı Kedi Yayınları', addr: 'editor@kirmizikedi.com.tr', subject: 'Kitap kapağı onayı', time: '15:30', date: '1 Nis', unread: false, ev: 'book_mail',
    body: [
      'Ilgaz Bey,',
      '"Kökler: Kastamonu Mutfağı" kapağı ektedir. Yazar: Ilgaz Er. 42 tarif, 180 sayfa.',
      'Teşekkürler sayfası için isim listenizi bekliyoruz.',
    ],
    img: 'doc|KÖKLER · ILGAZ ER',
  },
  {
    id: 'm3', from: 'Lezzet Gazetesi', addr: 'bulten@lezzetgazetesi.com', subject: 'Haftanın yazısı: Köksüz bir şef', time: '09:00', date: '28 Mar', unread: false, ev: 'oya_review',
    body: [
      'Oya Berk yazdı:',
      '"Ilgaz Er İstanbul\'da köksüzdü; şimdi Kastamonu\'da kök arıyor. Bandumasını yedim: anneanne tarifi diyor, kimin anneannesi olduğunu söylemiyor."',
      '"Açılışta orada olacağım. Bu sefer tabak konuşsun."',
    ],
  },
  {
    id: 'm4', from: 'İl Sağlık Müdürlüğü', addr: 'duyuru@kastamonusaglik.gov.tr', subject: 'Mantar sezonu uyarısı', time: '09:00', date: '8 Nis', unread: false,
    body: ['Kuzugöbeği mantarı ile karıştırılan sahte kuzugöbeği (beyin mantarı) ölümcül olabilir. Belirtiler 6–12 saat sonra başlar. Şapkası peteksiz, beyin gibi kıvrımlıdır.'],
  },
];

export const SMS = [
  { from: 'Turkcell', text: 'Faturanız 412,00 TL. Son ödeme 18 Nisan.', time: '9 Nis' },
  { from: 'Noter', text: 'Kastamonu 2. Noterliği: 12.04.2027 10:00 randevunuz onaylandı.', time: '5 Nis' },
  { from: 'Toptancı', text: 'Siyez bulgur 25 kg siparişiniz yola çıktı.', time: '8 Nis' },
];

export const NOTES = [
  { id: 'n1', title: 'açılış menüsü', date: '7 Nis', body: 'kuzugöbekli tarhana (cafer\'in mantarı, sabah teslim)\nsiyez pilavı\nBANDUMA ★ imza\nçekme helvalı keçi peyniri\n\n12:30 şef tadımı. her şeyi ben tadacağım, her tabağı.' },
  { id: 'n2', title: 'bora', date: '6 Nis 22:10', body: 'avukat yanlışlıkla aramış. bora biliyor.\naçılıştan sonra konuşacağım. hak ettiği bir para vereceğim, hak ettiği isim değil.\nya da… teşekkür sayfasına yazsam?' },
  { id: 'n3', title: 'kuzugöbeği', date: '1 Nis', body: 'gerçek: petek petek, içi boş\nsahte: beyin gibi kıvrık, içi pamuk gibi. ZEHİRLİ\ncafer usta asla karıştırmaz' },
];

export const PHOTOS = [
  { id: 'p_crate', art: 'cafe|Cafer Usta · 2,4 kg · hepsi petekli|day', date: '10 Nis 2027', time: '07:20', file: 'IMG_20270410_072011.jpg', cam: 'Arka kamera · Makro', size: '3,1 MB', loc: 'Kökler Lokantası, arka kapı', ev: 'crate_photo' },
  { id: 'p_tasting', art: 'cafe|şef tadımı · kuzugöbeği tereyağında|day', date: '10 Nis 2027', time: '12:41', file: 'IMG_20270410_124102.jpg', cam: 'Arka kamera · Makro', size: '2,7 MB', loc: 'Kökler Lokantası, pass', ev: 'tasting_photo' },
  { id: 'p_menu', art: 'doc|KÖKLER · AÇILIŞ MENÜSÜ', date: '9 Nis 2027', time: '21:10', file: 'IMG_20270409_211002.jpg', cam: 'Arka kamera', size: '1,9 MB', loc: 'Kastamonu' },
  { id: 'p_shop', art: 'shop|KÖKLER|night|#8A5A2B', date: '10 Nis 2027', time: '19:40', file: 'IMG_20270410_194015.jpg', cam: 'Arka kamera', size: '3,5 MB', loc: 'Nasrullah Cd., Kastamonu' },
  { id: 'p_forest', art: 'forest|ILGAZ DAĞI · YILDIZTEPE|rain', date: '27 Mar 2027', time: '08:12', file: 'IMG_20270327_081240.jpg', cam: 'Arka kamera', size: '3,8 MB', loc: 'Ilgaz Dağı' },
  { id: 'p_team', art: 'group|Kökler ekibi · Ilgaz, Melek, Bora, Selim|day', date: '1 Nis 2027', time: '16:00', file: 'IMG_20270401_160033.jpg', cam: 'Arka kamera · zamanlayıcı', size: '3,0 MB', loc: 'Kökler Lokantası' },
];

export const KARE = {
  me: { user: 'sefilgazer', name: 'Ilgaz Er', bio: 'Şef · Kökler, Kastamonu\ntoprağın tadı', posts: 389, followers: '41,2 B', following: 602 },
  stories: [
    { user: 'oya.berk', color: '#9B3D4E', art: 'cafe|ULUS · İSKENDER|day', time: '19 sa', caption: 'kastamonu\'dan önce son durak. akşam büyük açılış 🍄', meta: 'Ulus, Ankara · 12:40', ev: 'oya_alibi' },
    { user: 'bora.kilic', color: '#3F5E8C', art: 'shop|KÖKLER|night|#8A5A2B', time: '12 sa', caption: 'bugün bizim gün', meta: 'Kastamonu · 19:30' },
  ],
  feed: [
    { user: 'bora.kilic', color: '#3F5E8C', art: 'portrait|anneannem · banduma|day|#C27A5B', loc: 'Taşköprü', likes: '214', caption: 'anneannemin bandumasını 20 yıl sonra yeniden yaptım. tarif ondan, el benden', time: '2025', comments: [['sefilgazer', 'efsane. menüye koyalım'], ['bora.kilic', '@sefilgazer anneannemin adıyla 🙏']] },
    { user: 'kokler.lokanta', color: '#8A5A2B', art: 'doc|KÖKLER · ILGAZ ER', loc: 'Kastamonu', likes: '1.120', caption: 'Şefimizin kitabı yolda: "Kökler: Kastamonu Mutfağı" 📖', time: '1 Nisan', comments: [['bora.kilic', '👏']] },
  ],
  myGrid: ['shop|KÖKLER|night|#8A5A2B', 'forest||rain', 'cafe', 'group||day', 'doc|KÖKLER', 'mountain||day'],
};

export const FIND = [
  { name: 'Bora Kılıç', color: '#3F5E8C', place: 'Gölköy çamlığı, orman yolu', time: 'Son konum 05:48', status: "Paylaşımı 05:52'de durdurdu", x: 0.3, y: 0.28, ev: 'bora_find' },
  { name: 'Melek ❤️', color: '#C27A5B', place: 'Kastamonu Eğitim ve Araştırma Hastanesi', time: 'Şimdi', status: 'Paylaşıyor', x: 0.62, y: 0.55 },
  { name: 'Cafer Usta 🍄', color: '#6E7F3C', place: 'Şenpazar yolu, köy evi', time: 'Şimdi', status: 'Paylaşıyor', x: 0.85, y: 0.18 },
];

export const NOTIF_HISTORY = [
  { app: 'Sohbet', who: 'Oya Berk', text: 'ilgaz… duydum. ben…', time: '07:05' },
  { app: 'Sohbet', who: 'Kökler Mutfak', text: 'Melek: bora da çıktı, eve gidiyorum dedi…', time: '03:41' },
  { app: 'Sohbet', who: 'Kökler Mutfak', text: 'Melek: ilgaz\'ı kaybettik', time: '03:30' },
  { app: 'Sohbet', who: 'Kökler Mutfak', text: 'Selim: ŞEF FENALAŞTI!! ambulans', time: '21:52' },
  { app: 'Sohbet', who: 'Kökler Mutfak', text: 'Selim: oya berk bandumayı geri gönderdi 😡', time: '20:42' },
  { app: 'Sohbet', who: 'Kökler Mutfak', text: 'Bora: personelde yedim şef 👍 süper', time: '12:54' },
  { app: 'Kare', who: 'oya.berk', text: 'bir hikâye paylaştı', time: '12:40' },
  { app: 'Sohbet', who: 'Kökler Mutfak', text: 'Bora: şef tadım tabağını ben hazırladım, kimse dokunmasın. özel parti 🍄', time: '12:36', key: true, ev: 'deleted_special' },
  { app: 'Sohbet', who: 'Kökler Mutfak', text: 'Selim: personel yemeği: mercimek + pilav 🙃', time: '11:30' },
  { app: 'Sohbet', who: 'Cafer Usta 🍄', text: 'kasa kapıda şef. 2,4 kilo', time: '07:15' },
];

export const CONTACTS = [['Melek ❤️', '#C27A5B'], ['Bora', '#3F5E8C'], ['Cafer Usta 🍄', '#6E7F3C'], ['Oya Berk', '#9B3D4E'], ['Selim (commis)', '#7A8A9C'], ['Av. Kenan Sarı', '#5B6C8C']];

export const PAIRS = [
  [['crate_photo', 'tasting_photo'], 'Sabahki kasada hepsi petekliydi. Öğlen tabağındakiler beyin gibi kıvrık: başka mantar.'],
  [['tasting_chat', 'staff_meal'], 'Bora "personelde yedim" dedi. Personel yemeği mercimekle pilavdı.'],
  [['cafer_warn', 'bora_find'], 'Cafer, Bora\'ya sahte kuzugöbeğinin Gölköy çamlığında çıktığını söyledi. Ilgaz öldükten iki saat sonra Bora oradaydı.'],
  [['partner_mail', 'menu_bora'], 'Tarifler, isim ve hisse: Bora hepsini aynı hafta kaybediyordu.'],
  [['oya_alibi', 'dinner_plate'], 'Oya akşam tabağı geri gönderdi; ama zehir öğlen alındı ve Oya öğlen Ankara\'daydı.'],
];

export const TIMELINE = [
  ['10 Nis 07:20', 'Ilgaz, Cafer Usta\'nın kasasını kontrol ediyor', false],
  ['10 Nis 12:41', 'Şef tadımı', false],
  ['10 Nis 21:50', 'Ilgaz mutfakta yığılıyor (belirtiler yemekten 6–12 saat sonra)', true],
  ['11 Nis 03:20', 'Ilgaz hastanede ölüyor', false],
];

export const TIPS = {
  p_crate: 'Ilgaz bunu çekip Cafer Usta\'ya "hepsi gerçek, hepsi petekli" yazmış. Şapkalar bal peteği gibi delik delik.',
  p_tasting: 'Tabaktaki mantarların şapkası beyin gibi kıvrım kıvrım; petek yok. Sabahki kasayla karşılaştır.',
  notif: '12:36: Bora\'nın Kökler Mutfak grubundan sildiği mesaj.',
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 40, title: 'Son dakika', text: 'Kastamonu\'da yeni açılan Kökler Lokantası\'nın şefi Ilgaz Er, açılış gecesinin ardından hayatını kaybetti. Mantar zehirlenmesinden şüpheleniliyor.' },
  { id: 'oya1', kind: 'msg', chat: 'oya', after: 100, texts: ['herkes bana bakıyor biliyorum', 'tabağı tuzlu diye geri gönderdim. ilgaz\'ın tuzu hep fazladır, 20 yıldır', 'ben öğlen ankara\'daydım. sormadan söyleyeyim'] },
  { id: 'bora1', kind: 'msg', chat: 'bora', after: 170, texts: ['şefin telefonu sizde mi', 'cafer usta\'nın kasasını kontrol ettiniz mi', '15 yıldır mantarla çalışırım. o tabakta bir şey olsa anlardım'] },
  { id: 'r_tox', kind: 'radio', ev: 'tasting_photo', text: 'Toksikoloji kesinleşti: sahte kuzugöbeği. Belirtiler 6 ila 12 saat sonra başlıyor. Akşam yemeğini unut. Öğlene bak.' },
  { id: 'r_forest', kind: 'radio', ev: 'bora_find', text: 'Gölköy çamlığına ekip gönderdim. Toprak yeni kazılmış. İçinden bir kavanoz çıktı: beyin gibi kıvrık mantarlar, yarım kilo.' },
  { id: 'cafer1', kind: 'msg', chat: 'cafer', count: 6, texts: ['şefe sabah kendi elimle verdim, hepsine tek tek baktı', '40 yıldır topluyorum, benim kasama sahte girmez', 'bora\'ya sorun. nerde çıktığını ona ben söyledim. allah affetsin beni'] },
];

export const ACCUSE = {
  who: [
    { id: 'oya', label: 'Oya Berk' },
    { id: 'cafer', label: 'Cafer Usta' },
    { id: 'bora', label: 'Bora Kılıç' },
    { id: 'accident', label: 'Kimse, mantar kazayla karıştı' },
  ],
  why: [
    { id: 'recipes', label: 'Tariflerin sahipliği, ortaklıktan çıkarılma' },
    { id: 'review', label: 'Eleştiri kavgası, mesleki kin' },
    { id: 'money', label: 'Mantar parası, borç' },
    { id: 'love', label: 'Gizli bir ilişki' },
  ],
  answer: { who: 'bora', why: 'recipes' },
  claims: [
    { text: 'Şef açılış yemeğinde zehirlendi. Salonda Oya Berk vardı, bandumayı geri gönderen de o. Mutfakta değil, salonda arayın.', ok: ['tasting_chat', 'tasting_photo'], reply: 'Öğlen tadımı… Her mutfakta tadım yapılır. Bu bir şey göstermez.' },
    { text: 'O tabaktaki mantarlar Cafer Usta\'nın sabahki kasasındandı. Bir tane sahte karıştıysa suç onun.', ok: ['crate_photo', 'deleted_special'], reply: 'Belki… belki şef bir tanesini gözden kaçırmıştır. Kasada çok mantar vardı.' },
    { text: 'Ben de aynı mantarlardan yedim, bana bir şey olmadı. Zehir olsa ben de hastanelik olurdum.', ok: ['staff_meal', 'tasting_chat'], reply: 'Yemedim. Tadına bakmadım. Şef her şeyi kendi tadardı, biliyorsunuz.' },
    { text: 'Sahte kuzugöbeğini hayatımda elime almadım. Hastaneden çıkınca eve gittim, yattım.', ok: ['bora_find', 'cafer_warn'], reply: 'Kavanoz gömdüğüm yerde, bulmuşsunuzdur. Bandumayı anneannem yapardı, Taşköprü\'de, kuzinenin başında. On iki yıl onun tabaklarını onun adıyla yaptım. Pazartesi beni noterde silecekti. Kitaptan, menüden, mutfaktan. Ben sadece… şef bir kez de benim tabağımı tatsın istedim.' },
  ],
};

export const ENDING = {
  title: "Bora Kılıç saat 12:15'te tutuklandı.",
  paras: [
    'Sahte kuzugöbeklerini açılıştan dört gün önce Gölköy çamlığından kendisi toplamıştı. Cafer Usta\'ya "merak ettim" demişti.',
    'Öğlen şefin tadım tabağını kendi hazırladı; sabahki kasadan değil, kendi kavanozundan. Ilgaz tadın farklı olduğunu fark etti ve sordu. Bora "sabahkiler şef" dedi. Ilgaz emin olmak için bir tabak daha istedi.',
    'Gece boyunca hastanede Melek Hanım\'ın elini tuttu. Ilgaz öldükten yirmi dakika sonra çıktı ve kalan mantarları gömmeye gitti.',
    'Kökler bir ay sonra yeniden açıldı. Menüde banduma yok. Kitap Melek Hanım\'ın isteğiyle bir sayfa eklenerek basıldı: "Banduma tarifi: Hatice Kılıç, Taşköprü, 1931 – 2009."',
  ],
  art: 'shop|KÖKLER|night|#8A5A2B', credit: 'Kökler Lokantası · Kastamonu',
  motive: 'Bora\'yı buldun ama sebebi yanlış kurdun. Avukatı "kıskançlık" hikâyesini dağıttı; noter randevusu dosyaya hiç girmedi.',
  weak: 'Bora\'nın yalanlarını çürütemedin. "Bir mantar karışmış, olur böyle şeyler" dedi. Dosya taksirle ölüm olarak Cafer Usta\'nın üstüne kaldı.',
  wrong: {
    oya: 'Oya Berk gözaltına alındı. Ama zehir öğlen alınmıştı ve Oya öğlen Ankara\'daydı. Tabağı tuzlu diye geri göndermişti; o kadar.',
    cafer: 'Cafer Usta gözaltına alındı. Ama Ilgaz onun kasasını sabah tek tek kontrol edip fotoğraflamıştı: hepsi gerçekti. Kırk yıllık toplayıcı mahkemede ağladı.',
    accident: 'Dosya "kazayla karışan zehirli mantar" diye kapandı. Cafer Usta\'nın lisansı iptal edildi. Kökler, menüsünde bandumayla yeniden açıldı; şefi Bora Kılıç.',
  },
};
