// "Sınav Gecesi": vaka verisi. Oyundaki bütün metinler burada.

export const META = { title: "Sınav Gecesi", place: "Fatih, İstanbul", season: 1 };

export const CASE = {
  id: 9,
  fileNo: "2026/1218",
  owner: "Hakan Özer",
  tagline: "Sınav dokuzda. Soruları hazırlayan öğretmen bodrumda ölü bulundu.",
  briefing: [
    "18 Aralık, 07:05. Fatih, Fevzipaşa Anadolu Lisesi. Bodrumdaki evrak odası.",
    "Hakan Özer, 44 yaşında, matematik öğretmeni. Hizmetli Davut Usta onu devrilmiş bir metal rafın altında buldu.",
    "Rafta ilçe ortak yazılısının kapalı zarfları vardı. Sınav 09:00'da. Müdür sınavı iptal etmek istemiyor.",
  ],
  radio: "Saat sekize geliyor. Dokuzda altı yüz çocuk o zarfları açacak. Bir şey varsa ondan önce bulmamız lazım.",
  phone: "Evrak odasında, dağılmış zarfların arasında bulundu. Ekranı çatlak. Dört haneli PIN ile kilitli.",
  pinHints: ["Tahtadaki denklemi çöz. İki farklı toplam aynı sayıyı veriyor.", "1³ + 12³ = 1 + 1728. Ramanujan'ın sayısı: 1729."],
  date: "Cuma, 18 Aralık", dateShort: "Cum 18 Ara", clock: "07:52", battery: 18,
  rain: false, wifi: "MEB_Fevzipasa", device: "Nova 7",
  weather: { temp: "3°", place: "Fatih, ayaz", city: "Fatih", now: "Açık, ayaz · Hissedilen -1°", desc: "Gün boyu soğuk ve açık", note: "Gece 22:00'den sonra sıcaklık sıfıra düştü. Okulun arka bahçesi buz tuttu." },
  map: { street: "Fevzipaşa Cd.", water: "Haliç" },
  lock: [["İlçe MEM", "Ortak Yazılı: zarflar 08:30'da salon başkanlarına teslim edilecektir.", "07:30", "mail"], ["Esra ❤️ (3)", "hakan sınav 9'da, neredesin", "07:20"], ["Matematik Zümresi (5)", "Tülay Erdem: Arkadaşlar 08:15'te öğretmenler odasında…", "07:41"]],
  question: "Hakan Özer'in ölümünden kim sorumlu?",
  room: "Sorgu odası · Fatih Emniyet · 08:20",
  victim: {
    name: "Hakan Özer", age: 44, job: "Matematik öğretmeni, ortak yazılı komisyonu üyesi",
    facts: [
      ["Okul", "Fevzipaşa Anadolu Lisesi, Fatih. 2006'dan beri burada."],
      ["Bulunduğu", "18 Aralık 07:05, bodrumdaki evrak odası"],
      ["11-A tahtasında", "Son dersinden kalan, kendi el yazısı: '1³ + 12³ = 9³ + 10³ = ?' Altında: 'En sevdiğim sayı. Bulan +10 😄'"],
    ],
    coroner: "Ölüm saati 22:30 ile 23:30 arası. Başta ve omuzda darbe izleri. Raf onun üstüne devrilmiş gibi duruyor, ama rafın ayakları yerdeki tozda bir metre sürüklenmiş: biri rafı çekip devirmiş.",
    lockType: "pin",
    pin: "1729",
  },
  suspects: [
    { id: "tulay", name: "Tülay Erdem", role: "Müdür yardımcısı, 52", note: "Sınav güvenliğinden sorumlu. Hakan sızıntı iddiasını ilçeye taşırsa hakkında soruşturma açacağını yazmış.", color: "#9B5D8C" },
    { id: "okan", name: "Okan Demirci", role: "Matematik öğretmeni, komisyon üyesi, 31", note: "Taslağı gören üç kişiden biri. Hafta sonları karşı sokaktaki dershanede ders veriyor.", color: "#5B7CC9" },
    { id: "ferhat", name: "Ferhat Güneş", role: "Güneş Akademi'nin sahibi, 50", note: "Okulun eski matematik öğretmeni (2007–2019). İfadesinde dün gece 23:00'e kadar dershanede etüt yaptığını söyledi.", color: "#C9961B" },
  ],
};

export const EVIDENCE = {
  draft_photo:   { title: "Ortak yazılı taslağı, 7. soru: x² − 14x + 45 = 0", time: "30 Kas 17:40", note: "Komisyonun gizli taslağı. Hakan'ın kendi yazdığı soru.", app: "Galeri", key: true },
  deneme_photo:  { title: "Güneş Akademi denemesi, 7. soru: x² − 14x + 45 = 0", time: "14 Ara 12:10", note: "Aynı soru, aynı sayılar. Deneme 12 Aralık'ta, yani taslaktan sonra ama sınavdan önce yapılmış.", app: "Galeri", key: true },
  panel_photo:   { title: "Kapı paneli: 21:12, 'genel kod (2019 öncesi)'", time: "17 Ara 21:36", note: "Evrak odası o gece eski genel kodla açılmış. Hakan o sırada yukarıdaydı.", app: "Galeri", key: true },
  code_note:     { title: "Not: eski kodu kimler biliyor?", time: "17 Ara 21:40", note: "Kod 2019'dan sonra değişmemiş. 2019'dan sonra gelenler bilmez. Bilenler arasında okuldan ayrılan biri var: Ferhat.", app: "Notlar", key: true },
  etut_story:    { title: "Güneş Akademi: 'Ferhat hoca yok diye kaçmak yok'", time: "17 Ara 22:15", note: "Dershane 22:15'te Ferhat'ın orada olmadığını kendisi paylaşmış.", app: "Kare", key: true },
  ferhat_find:   { title: "Ferhat'ın konumu: okul, 22:38, telefon kapandı", time: "17 Ara 22:38", note: "2018'den beri açık kalan konum paylaşımı. Ferhat'ın telefonu okulda kapanmış.", app: "Bul", key: true },
  esra_last:     { title: "Hakan, Esra'ya: 'ferhat geldi. zarfı istiyor, bağırıyor'", time: "17 Ara 22:33", note: "Hakan'ın son mesajı. Ferhat okuldaydı ve kavga vardı.", app: "Sohbet", key: true },
  ferhat_reply:  { title: "Ferhat: 'dershanedeyim, gelemem'", time: "17 Ara 21:58", note: "Hakan onu çağırmış, Ferhat gelmeyeceğini yazmış.", app: "Sohbet" },
  tulay_threat:  { title: "Tülay Erdem: 'okulun adını lekeletmem'", time: "15 Ara 16:30", note: "Hakan'ı susturmaya çalışmış. Sert ama bir tehditten öte değil.", app: "E-posta" },
  tulay_story:   { title: "Tülay'ın hikâyesi: kızının kınası, Bakırköy", time: "17 Ara 22:40", note: "Ölüm saatinde Bakırköy'de, kalabalık bir kına gecesinde.", app: "Kare", alibi: "tulay" },
  okan_dershane: { title: "Okan: 'dershanede ders veriyorum ama taslağı göstermedim'", time: "10 Ara 20:15", note: "Okan hem komisyonda hem dershanede. Şüpheli bir bağ.", app: "Sohbet" },
  okan_post:     { title: "Okan'ın gönderisi: 'hoş geldin Elif', 22:47", time: "17 Ara 22:47", note: "O gece Üsküdar'da, doğumhanede.", app: "Kare", alibi: "okan" },
  sibel_msg:     { title: "Veli: 'Ferhat Bey bu sorular birebir çıkacak demiş'", time: "14 Ara 11:50", note: "Ela'nın annesi denemeyi Hakan'a getirmiş.", app: "Sohbet" },
};

export const HINTS = [
  "Tahtadaki denklemi çöz: iki farklı küp toplamı aynı sayıyı veriyor.",
  "Galeride iki belge fotoğrafı var: ortak yazılı taslağı ve bir dershanenin denemesi. 7. soruyu karşılaştır.",
  "Hakan'ın 21:40'taki notunu oku. Eski genel kodu kimler biliyordu?",
  "Ferhat 'dershanedeydim' diyor. Güneş Akademi'nin Kare hikâyesini oku.",
  "Bul'da Hakan'la hâlâ konum paylaşan biri var. Son konumuna bak.",
  "Tülay Hanım ve Okan Bey o gece neredeydi? Kare'ye bak.",
  "Hakan'ın eşine 22:33'te yazdığı son mesaj Ferhat'ın 'gitmedim' yalanını bitirir.",
];

export const CHATS = [
  {
    id: "esra", name: "Esra ❤️", initials: "E", color: "#B85B5B", last: "07:20", unread: 3,
    status: "çevrimiçi",
    days: [
      { day: "17 Aralık", msgs: [
        ["them", "yemek soğudu", "21:00"],
        ["me", "zarflar geldi, nöbetteyim. 23'te evdeyim", "21:05"],
        ["me", "bir şey oldu ama. gelince anlatırım", "21:46"],
        ["them", "ne oldu? korkutma", "21:50"],
        ["me", "ferhat geldi. zarfı istiyor, bağırıyor. merak etme, hallederim", "22:33", { ev: "esra_last" }],
        ["them", "hakan?", "23:10"],
        ["them", "nöbet uzadı herhalde. uyuyorum, sabah anlatırsın 😴", "23:40"],
      ]},
      { day: "18 Aralık", msgs: [
        ["them", "uyandım gelmemişsin", "06:50"],
        ["them", "defne'yi okula ben bırakıyorum", "07:02"],
        ["them", "hakan sınav 9'da, neredesin", "07:20"],
      ]},
    ],
  },
  {
    id: "ferhat", name: "Ferhat Güneş", initials: "F", color: "#C9961B", last: "21:58", unread: 0,
    status: "son görülme dün 22:37",
    days: [
      { day: "7 Temmuz 2018", msgs: [
        ["them", "konumumu paylaştım, sisin içinde kaybolursan beni bul 😄", "06:12"],
        ["me", "kaçkar bizi yutmadan dönelim hocam", "06:15"],
      ]},
      { day: "14 Aralık", msgs: [
        ["me", "ferhat, denemenizin 7. sorusu. bunu kim yazdı", "13:02"],
        ["them", "ekip yazıyor hakan. benzer soru her yerde var", "15:40"],
        ["me", "sayılar bile aynı", "15:41"],
      ]},
      { day: "17 Aralık", msgs: [
        ["me", "kapı panelinde 21:12'de eski genel kod girilmiş. o kodu bilen kaç kişi kaldı ferhat", "21:44"],
        ["me", "11-A zarfının bandı yeniden yapıştırılmış. buradayım. gel konuşalım, yoksa sabah 8'de ilçedeyim", "21:44"],
        ["them", "saçmalama hakan. dershanedeyim, etüt var, gelemem. yarın konuşuruz", "21:58", { ev: "ferhat_reply" }],
      ]},
    ],
  },
  {
    id: "okan", name: "Okan Demirci", initials: "O", color: "#5B7CC9", last: "22:48", unread: 0,
    status: "son görülme 05:12",
    days: [
      { day: "10 Aralık", msgs: [
        ["me", "okan, güneş akademi'de hafta sonu derse giriyor musun hâlâ", "19:50"],
        ["them", "hocam giriyorum biliyorsunuz, ek gelir lazım bebek geliyor", "20:12"],
        ["them", "ama yemin ederim taslağı kimseye göstermedim. benim çıktım hâlâ evrak odasındaki dolapta", "20:15", { ev: "okan_dershane" }],
        ["me", "biliyorum. sana sormam gerekiyordu", "20:30"],
      ]},
      { day: "17 Aralık", msgs: [
        ["them", "hocam doğumhanedeyiz! yarın sabahki nöbeti devredebilir miyim 🙏", "19:20"],
        ["me", "git git, ben buradayım. hayırlısıyla", "19:22"],
        ["them", "geldi hocam 🥹 elif", "22:48"],
      ]},
    ],
  },
  {
    id: "sibel", name: "Sibel Akın (Ela'nın annesi)", initials: "SA", color: "#4F8A6E", last: "11:55", unread: 0,
    status: "son görülme dün",
    days: [
      { day: "14 Aralık", msgs: [
        ["them", "Hakan Bey merhaba, Ela size dershanedeki deneme kitapçığını verdi mi", "11:48"],
        ["them", "Ferhat Bey çocuklara 'bu sorular ortak yazılıda birebir çıkacak' demiş. Ela çok rahatsız oldu, hocamıza göster dedim", "11:50", { ev: "sibel_msg" }],
        ["me", "verdi Sibel Hanım. çok teşekkür ederim. lütfen şimdilik kimseye söylemeyin", "11:55"],
      ]},
    ],
  },
  {
    id: "zumre", name: "Matematik Zümresi", initials: "MZ", color: "#6F7A66", last: "07:41", unread: 5, group: true,
    status: "Tülay Erdem, Okan, Gökçe, Davut Usta, Sen",
    days: [
      { day: "17 Aralık", msgs: [
        ["Tülay Erdem", "Arkadaşlar zarflar 17:00'de geldi, evrak odasında. Nöbet Hakan Bey'de.", "17:10"],
        ["Okan", "ben bu gece yokum arkadaşlar, doğum 🙏", "19:25"],
        ["Gökçe", "okan hocam hayırlı olsun 💙", "19:30"],
      ]},
      { day: "18 Aralık", msgs: [
        ["Davut Usta", "Tülay hanım acil arayın", "07:08"],
        ["Davut Usta", "Hakan hoca bodrumda", "07:09"],
        ["Gökçe", "ne demek bu", "07:15"],
        ["Tülay Erdem", "Arkadaşlar 08:15'te öğretmenler odasında olun. Kimse bodruma inmesin. Polis burada.", "07:41"],
      ]},
    ],
  },
];

export const CALLS = [
  { name: "Esra ❤️", type: "missed", time: "06:51", day: "Bugün" },
  { name: "Esra ❤️", type: "missed", time: "23:11", day: "Dün" },
  { name: "Esra ❤️", type: "out", time: "21:47", day: "Dün", dur: "3 dk" },
  { name: "Müdür Kemal Bey", type: "out", time: "21:41", day: "Dün", dur: "cevap yok" },
  { name: "Okan Demirci", type: "in", time: "19:18", day: "Dün", dur: "1 dk" },
  { name: "Sibel Akın", type: "in", time: "12:01", day: "14 Ara", dur: "7 dk" },
];

export const MAILS = [
  {
    id: "m1", from: "Tülay Erdem", addr: "tulay.erdem@fevzipasa.meb.k12.tr", subject: "Re: Ortak yazılı hakkında", time: "16:30", date: "15 Ara", unread: false, ev: "tulay_threat",
    body: [
      "Hakan Bey,",
      "Bir dershanenin denemesindeki benzerliği 'sızıntı' diye ilçeye taşırsanız hakkınızda disiplin soruşturması açmak zorunda kalırım.",
      "Yirmi yıllık okulun adını bir dershane kitapçığı yüzünden lekeletmem. Sınav yapılacak.",
      "Tülay Erdem\nMüdür Yardımcısı",
    ],
    quote: "15 Ara 14:10 tarihinde Hakan Özer yazdı:\nTülay Hanım, Güneş Akademi'nin 12 Aralık denemesinde taslağımızdaki 7. soru birebir var. Evrak odasının kodunun değiştirilmesini ve ilçeye bildirilmesini istiyorum.",
  },
  {
    id: "m2", from: "İlçe Milli Eğitim", addr: "olcme@fatihmem.meb.gov.tr", subject: "Ortak Yazılı Sınavı: teslim ve uygulama", time: "07:30", date: "18 Ara", unread: true,
    body: [
      "Sınav evrakı 17 Aralık 17:00'de okulunuza teslim edilmiştir.",
      "Zarflar 18 Aralık 08:30'da salon başkanlarına teslim edilecek, sınav 09:00'da başlayacaktır.",
      "Zarfların bandında herhangi bir bozulma fark edilirse sınav başlatılmadan ilçeye bildirilecektir.",
    ],
  },
  {
    id: "m3", from: "KapıSis Panel", addr: "bildirim@kapisis.com", subject: "Yönetici uyarısı: eski kod kullanımı", time: "22:47", date: "3 Ara", unread: false,
    body: ["Evrak Odası kapısı 3 Aralık 22:47'de 'GENEL (2019 öncesi)' koduyla açıldı.", "Bu kodun devre dışı bırakılması önerilir. Bu e-posta okul yöneticilerine ve komisyon üyelerine gönderilmiştir."],
  },
];

export const SMS = [
  { from: "Turkcell", text: "Aralık faturanız 389,90 TL.", time: "12 Ara" },
  { from: "Okul Servis", text: "Defne'nin servisi yarın 07:15'te.", time: "17 Ara" },
];

export const NOTES = [
  { id: "n1", title: "tutanak taslağı", date: "17 Ara 21:40", body: "21:12 evrak odası kapısı ESKİ GENEL KODLA açılmış. ben yukarıdaydım.\n3 aralık 22:47'de de aynı kod (panel maili).\nbu kod 2019'da iptal edilecekti. edilmemiş.\n2019'dan sonra gelenler bilmez: okan, gökçe bilmez.\nbilenler: ben, tülay hanım, davut usta, emekliler... ve okuldan ayrılanlar.\nferhat.\n11-A zarfının bandı yeniden yapıştırılmış. fotoğrafladım.", ev: "code_note" },
  { id: "n2", title: "7. soru", date: "14 Ara 13:00", body: "x² − 14x + 45 = 0\nkökler 5 ve 9\nben yazdım bunu. 30 kasım. kimse görmedi komisyon dışında\nnasıl?" },
  { id: "n3", title: "defne", date: "10 Ara", body: "matematik ödevi: üçgenler\nyılbaşı hediyesi: teleskop?\n'baba ramanujan kimdi' diye sordu 🥹 anlatacağım" },
];

export const PHOTOS = [
  { id: "p_draft", art: "doc|ORTAK YAZILI TASLAĞI · 30.11 · S7: x² − 14x + 45 = 0", date: "30 Kas 2026", time: "17:40", file: "IMG_20261130_174012.jpg", cam: "Arka kamera · Belge tarama", size: "1,8 MB", loc: "Fevzipaşa Anadolu Lisesi", ev: "draft_photo" },
  { id: "p_deneme", art: "doc|GÜNEŞ AKADEMİ DENEME · 12.12 · S7: x² − 14x + 45 = 0", date: "14 Ara 2026", time: "12:10", file: "IMG_20261214_121004.jpg", cam: "Arka kamera · Belge tarama", size: "1,7 MB", loc: "Fevzipaşa Anadolu Lisesi", ev: "deneme_photo" },
  { id: "p_panel", art: "doc|KAPI PANELİ · 17.12 21:12 · GENEL KOD (2019 ÖNCESİ) · AÇILDI", date: "17 Ara 2026", time: "21:36", file: "IMG_20261217_213602.jpg", cam: "Arka kamera · Gece modu", size: "2,0 MB", loc: "Fevzipaşa Anadolu Lisesi, bodrum", ev: "panel_photo" },
  { id: "p_env", art: "office|11-A · BANT YENİDEN YAPIŞTIRILMIŞ|night", date: "17 Ara 2026", time: "21:34", file: "IMG_20261217_213415.jpg", cam: "Arka kamera · Gece modu", size: "2,3 MB", loc: "Fevzipaşa Anadolu Lisesi, bodrum" },
  { id: "p_board", art: "doc|1³ + 12³ = 9³ + 10³ = ?|day", date: "17 Ara 2026", time: "15:20", file: "IMG_20261217_152044.jpg", cam: "Arka kamera", size: "2,6 MB", loc: "Fevzipaşa Anadolu Lisesi, 11-A" },
  { id: "p_kackar", art: "mountain|KAÇKAR 2018|day", date: "7 Tem 2018", time: "08:40", file: "IMG_20180707_084011.jpg", cam: "Arka kamera", size: "3,9 MB", loc: "Kaçkar Dağları, Rize" },
  { id: "p_defne", art: "portrait|Defne, teleskop vitrininde|dusk|#5B7CC9", date: "12 Ara 2026", time: "17:30", file: "IMG_20261212_173055.jpg", cam: "Arka kamera", size: "3,1 MB", loc: "Beyoğlu" },
];

export const KARE = {
  me: { user: "hakan.ozer.mat", name: "Hakan Özer", bio: "matematik · fatih\n1729 ∞", posts: 37, followers: "612", following: 140 },
  stories: [
    { user: "gunesakademi", color: "#C9961B", art: "office|ETÜT · 22:15|night", time: "10 sa", caption: "Ferhat hoca yok diye kaçmak yok 😄 etüt 23:00'e kadar, ortak yazılıya son gece!", meta: "Güneş Akademi, Fatih · 22:15", ev: "etut_story" },
    { user: "tulay.erdem", color: "#9B5D8C", art: "party|KINA GECESİ|night", time: "9 sa", caption: "kızımın kınası 🥹 gözyaşı serbest", meta: "Bakırköy · 22:40", ev: "tulay_story" },
    { user: "defne.ozr", color: "#5B7CC9", art: "street|Fatih|dusk", time: "14 sa", caption: "babam yine okulda 🙄", meta: "Aksaray · 18:02" },
  ],
  feed: [
    { user: "okan.demirci", color: "#5B7CC9", art: "portrait|hoş geldin Elif|night|#F2C6D0", loc: "Üsküdar", likes: "214", caption: "17.12.2026 · 22:47 · 3.150 gr. hayatımız değişti 🥹", time: "9 saat önce", ev: "okan_post", comments: [["gokce.mat", "çok tebrikler hocam 💙"], ["hakan.ozer.mat", "Elif'e hoş geldin. ilk matematik dersi benden 😄"]] },
    { user: "gunesakademi", color: "#C9961B", art: "doc|GÜNEŞ AKADEMİ · DENEME 12.12|day", loc: "Fatih", likes: "388", caption: "Deneme 12.12 sonuçları açıklandı. Ortak yazılıya %100 hazırız 💪 Kayıtlar devam ediyor.", time: "5 gün önce", comments: [["veli_34", "ferhat hocam sayesinde 🙏"], ["hakan.ozer.mat", "%100 mü? 🤔"]] },
    { user: "hakan.ozer.mat", color: "#4F8A6E", art: "doc|1729|day", loc: "Fevzipaşa Anadolu Lisesi", likes: "96", caption: "Bugünün sayısı. 1³ + 12³ = 9³ + 10³. Hardy taksinin numarasını sıkıcı bulmuştu. Ramanujan bulmamıştı.", time: "3 Ekim", comments: [["defne.ozr", "baba yine mi 😂"]] },
  ],
  myGrid: ["doc|1729|day", "mountain|Kaçkar|day", "group|11-A mezuniyet|day", "street|Fatih|dusk", "cafe", "sea|Haliç|dusk"],
};

export const FIND = [
  { name: "Ferhat Güneş", color: "#C9961B", place: "Fevzipaşa Anadolu Lisesi, Fatih", time: "Son konum 17 Ara 22:38 · Telefon kapalı", status: "Paylaşım açık (7 Tem 2018'den beri)", x: 0.46, y: 0.42, ev: "ferhat_find" },
  { name: "Esra ❤️", color: "#B85B5B", place: "Aksaray, Fatih", time: "Şimdi", status: "Paylaşıyor", x: 0.58, y: 0.62 },
  { name: "Defne", color: "#5B7CC9", place: "Aksaray, Fatih", time: "Şimdi", status: "Paylaşıyor", x: 0.6, y: 0.64 },
];

export const CONTACTS = [["Esra ❤️", "#B85B5B"], ["Defne", "#5B7CC9"], ["Ferhat Güneş", "#C9961B"], ["Okan Demirci", "#5B7CC9"], ["Tülay Erdem", "#9B5D8C"], ["Müdür Kemal Bey", "#6F7A66"], ["Davut Usta", "#7E8A74"], ["Sibel Akın", "#4F8A6E"]];

export const PAIRS = [
  [["draft_photo", "deneme_photo"], "Gizli taslaktaki 7. soru, sayılarına kadar Güneş Akademi'nin denemesinde."],
  [["panel_photo", "code_note"], "Kapı 2019 öncesinin genel koduyla açılmış. Okan ve Gökçe bu kodu bilmez; okuldan ayrılan Ferhat bilir."],
  [["etut_story", "ferhat_find"], "Ferhat 'dershanedeydim' diyor. Dershane 22:15'te 'Ferhat hoca yok' diye paylaşmış; telefonu 22:38'de okulda kapanmış."],
  [["tulay_story", "okan_post"], "Tülay Hanım kınada, Okan Bey doğumhanede. İkisi de ölüm saatinde okulda değil."],
];

export const TIMELINE = [["17 Ara 22:30", "Adli tıp: ölüm saati 22:30 – 23:30", true], ["18 Ara 07:05", "Davut Usta Hakan'ı evrak odasında buluyor", false], ["18 Ara 09:00", "İlçe ortak yazılısı başlıyor", false]];

export const TIPS = {
  p_draft: "Komisyonun gizli taslağı. 7. sorunun sayılarını aklında tut.",
  p_deneme: "Bir dershanenin deneme kitapçığı. Bilgi'ye ve 7. soruya bak.",
  p_panel: "21:36. Hakan kapı panelinin ekranını fotoğraflamış.",
  p_board: "Tahtadaki denklem. Hakan'ın en sevdiği sayı.",
};

export const LIVE = [
  { id: "news1", kind: "news", after: 35, text: "Fatih'te matematik öğretmeni okulun bodrumunda ölü bulundu. İlçe ortak yazılısının 09:00'da yapılması bekleniyor." },
  { id: "r_exam", kind: "radio", after: 70, text: "Müdür sınavı ertelemek istemiyor, 'zarflara dokunulmadı' diyor. Ben pek emin değilim. Dokuza kadar vaktin var." },
  { id: "okan1", kind: "msg", chat: "okan", read: "okan", after: 100, texts: ["hocam inanamıyorum", "polis beni de sordu, dün gece hastanedeydim", "size elif'i gösteremedim 😔"] },
  { id: "r_code", kind: "radio", ev: "panel_photo", text: "Panel firması kaydı gönderdi. Eski genel kod 2019'dan önce okulda çalışan herkeste varmış. Liste uzun. Daralt." },
  { id: "ferhat1", kind: "msg", chat: "ferhat", ev: "ferhat_find", texts: ["hakan dün yazdıklarını şimdi gördüm", "gelemedim kusura bakma, etüt uzadı", "sınavdan sonra konuşalım"] },
];

export const ACCUSE = {
  who: [
    { id: "tulay", label: "Tülay Erdem" },
    { id: "okan", label: "Okan Demirci" },
    { id: "ferhat", label: "Ferhat Güneş" },
    { id: "accident", label: "Kimse: raf devrildi, kaza" },
  ],
  why: [
    { id: "discipline", label: "Okulun itibarı, disiplin soruşturması" },
    { id: "leak", label: "Sızıntının ortaya çıkması: sınav sorularını satıyordu" },
    { id: "rivalry", label: "Eski meslektaş kıskançlığı" },
    { id: "money", label: "Borç" },
  ],
  answer: { who: "ferhat", why: "leak" },
  claims: [
    { text: "Dün akşam 23:00'e kadar dershanedeydim. Etüt vardı, otuz öğrenci şahit.", ok: ["etut_story"], reply: "Etütte... bir ara çıktım. Hava almaya. Çocuklar abartır." },
    { text: "Hakan çağırdı ama gitmedim. 'Gelemem' diye yazdım, bakın. O okula 2019'dan beri adım atmadım.", ok: ["ferhat_find", "esra_last"], reply: "Konum... Kaçkar'dan beri açık mıymış? ...Tamam. Gittim. Konuşmaya gittim." },
    { text: "Denemelerimizi kendi ekibim hazırlar. Ortak yazılıyla benzerlik tesadüf. İkinci dereceden denklem, her yerde var.", ok: ["deneme_photo", "draft_photo"], reply: "Sayılar... Ekipten biri bir yerden bulmuştur. Ben her soruyu kontrol etmem." },
    { text: "Evrak odasının kodunu nereden bileyim? Zarflara dokunmadım. Hakan'a gelince, raf devrildi. Kazaydı.", ok: ["code_note", "panel_photo"], reply: "...On iki yıl o koridorda yürüdüm. Kod hiç değişmedi. Hakan telefonumu istedi, soruların fotoğrafını. 'Sabah ilçedeyim' dedi. İttim. Kalkmadı. Rafı ben çektim. Kaza gibi görünsün diye." },
  ],
};

export const ENDING = {
  title: "Ferhat Güneş sabah 08:40'ta tutuklandı. Sınav iptal edildi.",
  paras: [
    "Ferhat okuldan 2019'da ayrıldı ama evrak odasının kodu ondan ayrılmadı. Üç dönemdir deneme sınavlarını ortak yazılının taslaklarıyla hazırlıyordu. Velilere '%100 hazırız' diyordu ve haklıydı.",
    "Dün gece 21:12'de 11-A zarfını açıp soruları fotoğrafladı, bandı yeniden yapıştırdı. Hakan onu çağırdığında 'gelemem' yazdı ve geldi. Soruların fotoğrafını, notu, telefonu istedi. Hakan vermedi.",
    "Rafı Hakan'ın üstüne o devirdi, kaza gibi görünsün diye. Telefonunu kapattı. Unuttuğu tek şey, 2018'de Kaçkar'da sisin içinde açtığı konum paylaşımıydı.",
    "Sınav ocakta yeni sorularla yapıldı. 11-A'nın tahtasındaki denklemi kimse silmedi. Bir sabah altına bir öğrenci el yazısı eklenmişti: '1729. Bulduk hocam.'",
  ],
  art: "doc|1³ + 12³ = 9³ + 10³ = 1729|day", credit: "Hakan Özer, 1982 – 2026",
  motive: "Ferhat'ı buldun ama sebebi yanlış kurdun. Avukatı 'iki eski dostun kavgası' dedi; sızıntı dosyası ayrı bir dava olarak yıllarca sürünecek.",
  weak: "Ferhat'ın yalanlarını çürütemedin. Öğlen serbest kaldı. Güneş Akademi ertesi hafta yeni bir deneme duyurdu.",
  wrong: {
    tulay: "Tülay Erdem o gece kızının kınasındaydı; yüz kişi gördü. Hakan'ı susturmaya çalıştığı doğruydu. Disiplin soruşturması sonunda onun hakkında açıldı.",
    okan: "Okan Demirci o gece doğumhanedeydi. Dershanede ders verdiği doğruydu; taslağı kimseye göstermediği de. Kızı Elif, Hakan'ın öldüğü saatlerde doğdu.",
    accident: "Dosya kaza olarak kapandı. Sınav dokuzda yapıldı. Güneş Akademi'nin kırk öğrencisinin hepsi 7. soruyu doğru cevapladı.",
  },
};
