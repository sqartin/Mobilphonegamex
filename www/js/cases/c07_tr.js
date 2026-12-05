// "Antikacı": vaka verisi. Oyundaki bütün metinler burada.

export const META = { title: "Antikacı", place: "Çukurcuma, İstanbul", season: 1 };

export const CASE = {
  id: 7,
  fileNo: "2026/1210",
  owner: "Nuri Baysal",
  tagline: "Nuri Baysal kırk yıl sahteyi gerçekten ayırdı. Son gece kendi dükkânında öldü.",
  briefing: [
    "10 Aralık, 09:20. Çukurcuma, Baysal Antika. Sabahtan beri ince ince yağmur yağıyor.",
    "Nuri Baysal, 67 yaşında, antikacı. Çırağı Kadir dükkânı açınca onu tezgâhın arkasında buldu.",
    "Kasa kapalı, çekmecede para duruyor. Ama gece alarm kurulmuş, ışık açık kalmış. Nuri Bey'in hiç yapmadığı bir şey.",
  ],
  radio: "Telefonu açtın mı? Güzel. Dükkânda yüz tane şey var, hangisi eksik kimse bilmiyor. Telefon bilir.",
  phone: "Dükkândaki sedirin minderleri arasına kaymış halde bulundu. Sessizde. Kelime şifreyle kilitli.",
  pinHints: ["Şifre bir kelime. Dükkânda Nuri Bey'i her sabah kapıda bekleyen biri vardı.", "Tezgâhın altındaki mama kabında yazan isim: sultan."],
  date: "Perşembe, 10 Aralık", dateShort: "Prş 10 Ara", clock: "10:35", battery: 41,
  rain: true, wifi: "BaysalAntika", device: "Nova 6",
  weather: { temp: "8°", place: "Beyoğlu, yağmurlu", city: "Beyoğlu", now: "Hafif yağmur · Hissedilen 5°", desc: "Gün boyu aralıklı yağmur", note: "Dün 20:00'den sonra yağmur başladı. Çukurcuma'nın yokuşları gece boyu ıslaktı." },
  map: { street: "Çukurcuma Cd.", water: "Haliç" },
  lock: [["Selma 🇩🇪", "Cevapsız arama", "10:02", "phone"], ["GüvenAlarm", "Baysal Antika: sistem devre dışı (Kullanıcı 3)", "09:17", "sms"], ["Sinan", "abi günaydın, açıyor musun bugün?", "08:52"], ["Kadir", "usta simit alayım mı", "08:40"]],
  question: "Nuri Baysal'ı kim öldürdü?",
  room: "Sorgu odası · Beyoğlu Emniyet · 13:20",
  victim: {
    name: "Nuri Baysal", age: 67, job: "Antikacı, Baysal Antika'nın sahibi",
    facts: [
      ["Dükkân", "Baysal Antika, Çukurcuma Cad. No:27. 1986'dan beri."],
      ["Bulunduğu", "10 Aralık 09:20, tezgâhın arkasında"],
      ["Eşi", "Saniye Baysal (2019'da vefat)"],
      ["Tezgâhın altında", "Pirinç bir mama kabı. Kenarına kazınmış harfler: S-U-L-T-A-N. Kadir'e göre dükkânın kedisi sabah kapıda miyavlıyordu."],
    ],
    coroner: "Ölüm saati 21:00 ile 22:30 arası. Başın arkasına tek ve ağır darbe. Gömlek yakasında ve sağ elinde ince altın varak tozu var; dükkânda varakla yapılan bir iş bulunmadı. Kasa açılmamış, para çekmecesi dolu.",
    lockType: "word",
    pin: "sultan",
  },
  suspects: [
    { id: "cem", name: "Cem Baysal", role: "Yeğeni, tek varisi", note: "Kumar borcu var. Komşu esnaf onu o akşam saat sekizde dükkânın kapısında görmüş.", color: "#5B7CC9" },
    { id: "feridun", name: "Feridun Akalın", role: "Koleksiyoncu, 58", note: "Dükkândan 1,2 milyona aldığı el yazması sahte çıkmış. Dün akşam dükkânda bağırdığını bütün sokak duymuş.", color: "#9B5D8C" },
    { id: "sinan", name: "Sinan Er", role: "Restoratör, Balat", note: "Otuz yıldır dükkânın restoratörü. İfadeye avukatıyla geldi; o akşam atölyesinden hiç çıkmadığını söylüyor.", color: "#4F8A6E" },
  ],
};

export const EVIDENCE = {
  feridun_mail:   { title: "Feridun Akalın: 'paramı iade etmezseniz bu iş bitmez'", time: "7 Ara 10:12", note: "Londra'daki laboratuvar Divan'ın sahte olduğunu söylemiş. Feridun çok öfkeli.", app: "E-posta" },
  feridun_flight: { title: "Feridun: 'havalimanındayım', biniş kartı 21:40", time: "9 Ara 20:58", note: "Ölüm saatinde İstanbul Havalimanı'nda, Londra uçağında.", app: "E-posta", alibi: "feridun" },
  lab_report:     { title: "Laboratuvar raporu: üç örnek de aynı elden", time: "9 Ara 16:20", note: "Sadece Divan değil: Nuri Bey'in gönderdiği üç parça da modern kâğıt, aynı parti, aynı mürekkep.", app: "E-posta", key: true },
  konya_check:    { title: "Not: 'Konya'da öyle bir aile yok'", time: "8 Ara 19:05", note: "Sinan'ın 'Konya'daki eski aile' hikâyesi uydurma.", app: "Notlar", key: true },
  voice:          { title: "Ses kaydı, 21:02", time: "9 Ara 21:02", note: "Nuri Bey bir parçayı incelerken biri geliyor. 'Konya'daki aile' diyor. Sonra bir devrilme sesi.", app: "Ses Kaydedici", key: true },
  alarm_log:      { title: "Alarm raporu: 21:44'te 'Kullanıcı 2' kurdu", time: "9 Ara 21:44", note: "Nuri Bey 20:52'de kendi koduyla açmış. Dükkânı kapatan başka biri.", app: "E-posta", key: true },
  alarm_note:     { title: "Not: alarm kodları, 2 = Sinan", time: "—", note: "Kullanıcı 1 Nuri Bey, 2 Sinan, 3 Kadir. Cem'in kodu yok.", app: "Notlar", key: true },
  sinan_msg:      { title: "Sinan: 'aradın mı abi? telefona bakamadım'", time: "9 Ara 22:16", note: "Ama 20:44'te Nuri Bey'le iki dakika konuşmuş. Arama kaydında duruyor.", app: "Sohbet", key: true },
  varak_photo:    { title: "Sinan'ın atölyesi: altın varak", time: "14 Kas 15:20", note: "Masada 23 ayar varak. Adli tıp Nuri Bey'in yakasında varak tozu bulmuş.", app: "Galeri", key: true },
  sedat_mail:     { title: "Av. Sedat Kaya: 'müvekkilim sadece restorasyon yaptı'", time: "8 Ara 17:30", note: "Sinan suçlamadan önce avukat tutmuş. Pahalı bir avukat.", app: "E-posta" },
  cem_debt:       { title: "Cem: 'beni yarı yolda bırakırsan görürsün'", time: "9 Ara 20:14", note: "Para istemiş, alamamış. Tehdit gibi.", app: "Sohbet" },
  cem_find:       { title: "Cem'in konumu: Bostancı, 21:05 – 23:10", time: "9 Ara 21:05", note: "Ölüm saati boyunca karşı yakada.", app: "Bul", alibi: "cem" },
  sinan_find:     { title: "Sinan konum paylaşımını 20:42'de durdurdu", time: "9 Ara 20:42", note: "Son konumu Balat. İki dakika sonra Nuri Bey onu aramış.", app: "Bul" },
  esnaf_light:    { title: "Hamdi: 'ışık açık kalmış ama alarm kurulu'", time: "9 Ara 21:52", note: "Nuri Bey ışığı açık bırakıp alarm kurmazdı. Dükkânı başkası kapatmış.", app: "Sohbet" },
};

export const HINTS = [
  "Şifre bir kelime. Dükkânda Nuri Bey'i her sabah bekleyen biri vardı. Dosyaya bak.",
  "Leyla Ertem'in e-postasını oku. Sahte olan sadece Feridun Bey'in Divan'ı mı?",
  "Sinan'la sohbeti baştan sona oku. 20:44'teki aramaya ve 22:16'daki mesaja dikkat et.",
  "Alarm firmasının raporunda dükkân kaçta, hangi kullanıcı koduyla kurulmuş?",
  "Kullanıcı numaralarının kime ait olduğu Notlar'da yazıyor.",
  "Bul'da kimler konum paylaşıyordu? Cem'in o akşamki konum geçmişine bak.",
  "Ses Kaydedici'de 21:02'den bir kayıt var. Gelen adam kâğıtların nereden geldiğini söylüyor.",
];

export const CHATS = [
  {
    id: "sinan", name: "Sinan", initials: "S", color: "#4F8A6E", last: "08:52", unread: 1,
    status: "son görülme 08:53",
    days: [
      { day: "8 Eylül", msgs: [
        ["them", "abi divan'ı temizledim, varakları tazeledim", "17:20"],
        ["them", "konya'dan gelenlerin en güzeli bu", "17:20"],
        ["me", "eline sağlık evladım. feridun bey bakmaya gelecek", "18:02"],
      ]},
      { day: "20 Ekim", msgs: [
        ["them", "abi yeni parti geldi, sekiz parça", "12:14"],
        ["them", "yine konya'daki aileden. dedelerinden kalma", "12:14"],
        ["me", "aile kim, bir kere de yüzlerini görelim", "12:30"],
        ["them", "abi adlarını vermiyorlar, miras kavgası varmış. bana güven", "12:31"],
      ]},
      { day: "8 Aralık", msgs: [
        ["me", "sinan, feridun bey'in divan'ı londra'da sahte çıkmış", "11:02"],
        ["them", "abi imkansız. ben sadece temizledim, kâğıt eski", "11:40"],
        ["me", "konya'daki ailenin adresini ver", "11:45"],
        ["them", "veremem abi söz verdim", "12:30"],
        ["them", "abi bu işi avukatıma danıştım. sedat bey size yazacak. kusura bakma, ben de kendimi korumalıyım", "16:10"],
        ["me", "otuz yıl sonra avukatla mı konuşacağız sinan", "17:50"],
      ]},
      { day: "9 Aralık", msgs: [
        ["me", "bu akşam dükkâna gel. konuşacağız", "20:30"],
        ["them", "abi bu akşam olmaz, balattayım. tutkal kurumadı. yarın sabah ilk iş", "20:38"],
        ["me", "Giden sesli arama · 2 dk", "20:44", { sys: true }],
        ["them", "Cevapsız sesli arama", "21:21", { sys: true }],
        ["them", "abi aradın mı? telefona bakamadım akşam boyu atölyedeydim", "22:16", { ev: "sinan_msg" }],
        ["them", "yarın sabah uğrarım", "22:17"],
      ]},
      { day: "10 Aralık", msgs: [
        ["them", "abi günaydın, açıyor musun bugün?", "08:52"],
      ]},
    ],
  },
  {
    id: "cem", name: "Cem (yeğen)", initials: "C", color: "#5B7CC9", last: "20:40", unread: 0,
    status: "son görülme 23:58",
    days: [
      { day: "1 Aralık", msgs: [
        ["them", "dayı 300 lazım. son kez", "02:14"],
        ["me", "cem uyu", "08:30"],
      ]},
      { day: "9 Aralık", msgs: [
        ["them", "dayı dükkân kapalı neredesin", "19:58"],
        ["me", "meyhanedeyim. gelme. para yok cem", "20:05"],
        ["them", "o dükkân bir gün bana kalacak zaten", "20:12"],
        ["them", "beni yarı yolda bırakırsan görürsün", "20:14", { ev: "cem_debt" }],
        ["them", "vapurdayım. bir daha gelmem", "20:40"],
      ]},
    ],
  },
  {
    id: "esnaf", name: "Çukurcuma Esnaf", initials: "ÇE", color: "#8A5A2B", last: "09:30", unread: 3, group: true,
    status: "Hamdi, Rıfat Usta, Gönül Hanım, Sen",
    days: [
      { day: "9 Aralık", msgs: [
        ["Rıfat Usta", "nuri abinin dükkânında bağırış var, takım elbiseli biri. hayırdır", "18:05"],
        ["Gönül Hanım", "feridun akalın o. geçen ay divan alan", "18:07"],
        ["me", "yok bir şey rıfat, iş meselesi", "18:20"],
        ["Hamdi", "nuri abi yeğenin yine kapıda dikiliyor, haberin olsun", "20:02"],
        ["Hamdi", "nuri abi dükkânın ışığı açık kalmış ama alarm kurulu. unuttun herhalde, sabah söndürürsün", "21:52", { ev: "esnaf_light" }],
      ]},
      { day: "10 Aralık", msgs: [
        ["Gönül Hanım", "Allah rahmet eylesin. inanamıyorum", "09:26"],
        ["Rıfat Usta", "polis herkesi soruyor. dün akşam kim ne gördüyse söylesin", "09:30"],
      ]},
    ],
  },
  {
    id: "kadir", name: "Kadir", initials: "K", color: "#C9961B", last: "08:41", unread: 2,
    status: "son görülme 09:12",
    days: [
      { day: "9 Aralık", msgs: [
        ["me", "kadir yarın 9'da gel. lot 9'dan 16'ya kadar ne varsa vitrinden kaldır, kimseye satma", "19:30"],
        ["them", "tamam usta. hayırdır?", "19:34"],
        ["me", "sonra anlatırım evladım", "19:40"],
      ]},
      { day: "10 Aralık", msgs: [
        ["them", "usta ben geliyorum simit alayım mı", "08:40"],
        ["them", "susamlı 😊", "08:41"],
      ]},
    ],
  },
  {
    id: "selma", name: "Selma 🇩🇪", initials: "S", color: "#B85B5B", last: "21:30", unread: 1,
    status: "son görülme 10:03",
    days: [
      { day: "6 Aralık", msgs: [
        ["me", "kızım sultan yine vitrine çıkmış, müşteriyi kovaladı", "15:10"],
        ["them", "baba 😂 o kedi dükkânın asıl sahibi", "15:30"],
      ]},
      { day: "9 Aralık", msgs: [
        ["them", "baba noel'de geliyoruz! ada da geliyor, dedesini çok özlemiş 🎄", "21:30"],
      ]},
    ],
  },
];

export const CALLS = [
  { name: "Selma 🇩🇪", type: "missed", time: "10:02", day: "Bugün" },
  { name: "Kadir", type: "missed", time: "09:12", day: "Bugün" },
  { name: "Sinan", type: "missed", time: "21:21", day: "Dün" },
  { name: "Sinan", type: "out", time: "20:44", day: "Dün", dur: "2 dk" },
  { name: "Cem (yeğen)", type: "in", time: "19:59", day: "Dün", dur: "reddedildi" },
  { name: "Feridun Akalın", type: "in", time: "17:40", day: "Dün", dur: "1 dk" },
  { name: "Doç. Dr. Leyla Ertem", type: "in", time: "16:25", day: "Dün", dur: "5 dk" },
  { name: "Selma 🇩🇪", type: "out", time: "11:00", day: "6 Ara", dur: "24 dk" },
];

export const MAILS = [
  {
    id: "m1", from: "GüvenAlarm", addr: "rapor@guvenalarm.com.tr", subject: "Günlük hareket raporu · 9 Aralık", time: "06:00", date: "10 Ara", unread: true, ev: "alarm_log",
    body: [
      "Abone: Baysal Antika · Çukurcuma Cad. No:27",
      "9 Aralık hareketleri:\n19:31 Sistem kuruldu (Kullanıcı 1)\n20:52 Sistem devre dışı (Kullanıcı 1)\n21:44 Sistem kuruldu (Kullanıcı 2)",
      "Kullanıcı kodlarınızı uygulamadan yönetebilirsiniz.",
    ],
  },
  {
    id: "m2", from: "Doç. Dr. Leyla Ertem", addr: "l.ertem@kagitkoruma.org", subject: "Örnek analizi: sonuçlar", time: "16:20", date: "9 Ara", unread: false, ev: "lab_report",
    body: [
      "Nuri Bey merhaba,",
      "Gönderdiğiniz üç örneğin (Lot 9, 11, 14) üçünde de kâğıtta optik beyazlatıcı var. Bu madde 1950'lerden önce kullanılmıyordu. Mürekkepteki pigment de sentetik.",
      "Üç parça aynı kâğıt partisinden, büyük olasılıkla aynı elden çıkmış. Yaşlandırma çayla ve ısıyla yapılmış; varaklar yeni.",
      "Telefonda da söylediğim gibi: bu bir restorasyon değil, üretim. Raporun imzalı aslı yarın kargoda.",
      "Saygılarımla,\nLeyla Ertem",
    ],
  },
  {
    id: "m3", from: "Feridun Akalın", addr: "f.akalin@akalinholding.com", subject: "Divan", time: "10:12", date: "7 Ara", unread: false, ev: "feridun_mail",
    body: [
      "Nuri Bey,",
      "Londra'daki laboratuvarın raporu ekte. Bana 'H. 1094, Konya'dan bir aileden' diye sattığınız Divan'ın kâğıdı benim yaşımda bile değil.",
      "1.200.000 lirayı pazartesiye kadar iade etmezseniz bu iş burada bitmez. Kırk yıllık adınızı bu şehirde bir daha kimse anmaz.",
      "F. Akalın",
    ],
  },
  {
    id: "m4", from: "Feridun Akalın", addr: "f.akalin@akalinholding.com", subject: "Re: Divan", time: "20:58", date: "9 Ara", unread: true, ev: "feridun_flight", img: "doc|BİNİŞ KARTI · İST → LHR · 21:40 · KAPI D4",
    body: [
      "Havalimanındayım. Raporun aslını kendim almak için Londra'ya gidiyorum.",
      "Pazartesi döndüğümde ya paramı alırım ya da avukatlarımla gelirim.",
      "Bu akşam bağırdığım için özür dilemeyeceğim. Ama sizin de kandırıldığınıza artık inanmaya başladım.",
    ],
  },
  {
    id: "m5", from: "Av. Sedat Kaya", addr: "sedat.kaya@kayahukuk.com.tr", subject: "Müvekkilim Sinan Er hakkında", time: "17:30", date: "8 Ara", unread: false, ev: "sedat_mail",
    body: [
      "Sayın Nuri Baysal,",
      "Müvekkilim Sinan Er'in işletmenize yalnızca restorasyon hizmeti verdiğini, eserlerin menşeinden ve satışından hiçbir şekilde sorumlu olmadığını hatırlatırım.",
      "Müvekkilim hakkında üçüncü kişilere yapılacak her beyan hukuki takibe konu olacaktır.",
      "Av. Sedat Kaya\nKaya Hukuk Bürosu · Nişantaşı",
    ],
  },
];

export const SMS = [
  { from: "GüvenAlarm", text: "Baysal Antika: sistem kuruldu (Kullanıcı 1) 19:31", time: "9 Ara" },
  { from: "GüvenAlarm", text: "Baysal Antika: sistem devre dışı (Kullanıcı 1) 20:52", time: "9 Ara" },
  { from: "GüvenAlarm", text: "Baysal Antika: sistem kuruldu (Kullanıcı 2) 21:44", time: "9 Ara" },
  { from: "GüvenAlarm", text: "Baysal Antika: sistem devre dışı (Kullanıcı 3) 09:17", time: "10 Ara" },
  { from: "Banka", text: "Hesabınıza 1.200.000,00 TL havale geldi. Gönderen: F. AKALIN", time: "12 Eki" },
];

export const NOTES = [
  { id: "n1", title: "alarm", date: "2 Kas", body: "kodlar:\n1 — ben\n2 — sinan (gece teslimleri için)\n3 — kadir\ncem'e kod VERME. ne olursa olsun", ev: "alarm_note" },
  { id: "n2", title: "konya", date: "8 Ara 19:05", body: "hacı selim'e sordum. meram'da, sinan'ın dediği mahallede öyle bir aile yok. konak da yok, sandık da.\notuz yıldır tanıyorum bu çocuğu.\nsaniye olsaydı 'ben sana demiştim' derdi.", ev: "konya_check" },
  { id: "n3", title: "yarın", date: "9 Ara 19:40", body: "- feridun bey'e 1.200.000 iade (10:00 banka)\n- leyla hoca'nın raporu + örnekler → savcılık\n- lot 9–16 vitrinden kalksın\n- sultan'a mama" },
];

export const PHOTOS = [
  { id: "p_lot14", art: "doc|LOT 14 · UV ALTINDA MAVİ PARLIYOR|night", date: "9 Ara 2026", time: "20:58", file: "IMG_20261209_205833.jpg", cam: "Arka kamera · Gece modu", size: "2,6 MB", loc: "Çukurcuma Cad. No:27" },
  { id: "p_varak", art: "office|altın varak · 23 ayar · tutkal|day", date: "14 Kas 2026", time: "15:20", file: "IMG_20261114_152012.jpg", cam: "Arka kamera", size: "3,1 MB", loc: "Atölye Er, Balat", ev: "varak_photo" },
  { id: "p_divan", art: "doc|DİVAN · H. 1094|day", date: "8 Eyl 2026", time: "18:10", file: "IMG_20260908_181044.jpg", cam: "Arka kamera", size: "3,4 MB", loc: "Çukurcuma Cad. No:27" },
  { id: "p_receipt", art: "receipt|BAYSAL ANTİKA · 12.10.2026 · Divan (el yazması) · 1.200.000 ₺ · Alıcı: F. Akalın", date: "12 Eki 2026", time: "14:30", file: "IMG_20261012_143002.jpg", cam: "Arka kamera", size: "1,8 MB", loc: "Çukurcuma Cad. No:27" },
  { id: "p_shop", art: "shop|BAYSAL ANTİKA · 1986|dusk|#8A5A2B", date: "1 Kas 2026", time: "17:02", file: "IMG_20261101_170211.jpg", cam: "Arka kamera", size: "3,0 MB", loc: "Çukurcuma" },
  { id: "p_kadir", art: "portrait|Kadir ve Sultan, vitrinde|day|#6B4F3A", date: "6 Ara 2026", time: "15:08", file: "IMG_20261206_150822.jpg", cam: "Arka kamera", size: "2,9 MB", loc: "Çukurcuma" },
];

export const VOICE = {
  name: "Kayıt 21:02",
  date: "9 Ara 2026, 21:02",
  dur: 150,
  ev: "voice",
  lines: [
    [1, "[büyüteç masaya bırakılıyor]", "sfx"],
    [4, "Nuri: Lot on dört. Minyatürlü cüz, sözde on yedinci yüzyıl.", "v1"],
    [12, "Nuri: Ultraviyole altında kâğıt mavi parlıyor. Eski kâğıt parlamaz.", "v1"],
    [20, "Nuri: Bu da ötekiler gibi. Allah kahretsin.", "v1"],
    [28, "[kapı çanı]", "sfx"],
    [31, "Nuri: Gel. Kapıyı kilitle arkandan.", "v1"],
    [36, "Adam: Abi telefonda öyle konuşunca korktum. Ne oldu?", "v2"],
    [44, "Nuri: Feridun Bey'in Divan'ı Londra'dan döndü. Leyla Hoca'nın raporu da geldi. Üçü aynı kâğıt.", "v1"],
    [55, "Adam: Abi o kâğıtlar Konya'daki aileden geldi. Ben sadece temizledim.", "v2"],
    [63, "Nuri: Konya'da aile yok. Sordum. Öyle bir ev yok.", "v1"],
    [71, "[uzun sessizlik]", "sfx"],
    [80, "Nuri: Yarın sabah Feridun Bey'in parasını ödeyeceğim. Sonra savcılığa gideceğim.", "v1"],
    [90, "Adam: Abi beni yakarsın. Kendi adını da yakarsın. Kırk yıllık adını.", "v2"],
    [99, "Nuri: Benim adım zaten yandı, evlat.", "v1"],
    [107, "Adam: Ver şu raporu. Ver dedim!", "v2"],
    [113, "[anlaşılmıyor]", "sfx"],
    [119, "[ağır bir şeyin devrilme sesi]", "sfx"],
    [128, "[sessizlik]", "sfx"],
    [137, "[çekmeceler açılıyor, kâğıt hışırtısı]", "sfx"],
    [146, "[kayıt devam ediyor, ses yok]", "sfx"],
  ],
};

export const VOICE_OTHERS = [["Kayıt — lot 9–13", "8 Ara 2026 · 19:20", 212], ["Ada'ya masal", "14 Kas 2026 · 21:10", 186]];

export const FIND = [
  { name: "Cem Baysal", color: "#5B7CC9", place: "Bostancı Sahil, Kadıköy", time: "Konum geçmişi: 21:05 – 23:10 aynı yer", status: "Paylaşıyor", x: 0.82, y: 0.74, ev: "cem_find" },
  { name: "Sinan Er", color: "#4F8A6E", place: "Balat, Fatih", time: "Son konum 20:41", status: "Paylaşımı 20:42'de durdurdu", x: 0.22, y: 0.3, ev: "sinan_find" },
  { name: "Kadir", color: "#C9961B", place: "Çukurcuma Cad., Beyoğlu", time: "Şimdi", status: "Paylaşıyor", x: 0.5, y: 0.46 },
];

export const CONTACTS = [["Selma 🇩🇪", "#B85B5B"], ["Kadir", "#C9961B"], ["Sinan", "#4F8A6E"], ["Cem (yeğen)", "#5B7CC9"], ["Feridun Akalın", "#9B5D8C"], ["Doç. Dr. Leyla Ertem", "#2E6F73"], ["Hacı Selim (Konya)", "#7E8A74"]];

export const PAIRS = [
  [["alarm_log", "alarm_note"], "Dükkân 21:44'te 2 numaralı kodla kapatılmış. 2 numara Sinan'ın."],
  [["voice", "konya_check"], "Kayıttaki adam 'Konya'daki aile' diyor. Nuri Bey öyle bir ailenin olmadığını öğrenmişti."],
  [["sinan_msg", "sinan_find"], "Sinan 20:42'de konumunu kapatmış, 20:44'te Nuri Bey'le iki dakika konuşmuş. Sonra 'telefona bakamadım' yazmış."],
  [["cem_find", "cem_debt"], "Cem tehdit etmiş ama 21:05'ten gece yarısına kadar Bostancı'daymış."],
];

export const TIMELINE = [["9 Ara 21:00", "Adli tıp: ölüm saati 21:00 – 22:30", true], ["10 Ara 09:20", "Kadir dükkânı açıyor, Nuri Bey'i buluyor", false]];

export const TIPS = {
  p_lot14: "20:58. Nuri Bey o saatte dükkândaydı ve çalışıyordu.",
  p_varak: "Masada altın varak. Adli tıp raporunu hatırla.",
  voice: "21:02. Kapı çanından sonra gelen adam adını söylemiyor. Ne söylediğine dikkat et.",
};

export const LIVE = [
  { id: "news1", kind: "news", after: 40, text: "Çukurcuma'da 67 yaşındaki antikacı dükkânında ölü bulundu. Kasaya dokunulmamış." },
  { id: "r_sedat", kind: "radio", after: 95, text: "Sinan Er'in avukatı aradı. Sedat Kaya. Müvekkili onsuz tek kelime etmeyecekmiş. Saatlik ücretini sorma. Bir restoratör bunu nasıl ödüyor, ben onu merak ediyorum." },
  { id: "r_alarm", kind: "radio", ev: "alarm_log", text: "Alarm firmasını aradım. Kodları Nuri Bey kendisi dağıtıyormuş, hangi numara kimin, onlar bilmiyor. Telefonda bir yerde yazıyordur." },
  { id: "sinan1", kind: "msg", chat: "sinan", ev: "alarm_note", after: 120, texts: ["abi?", "dükkânın önünde polis var diyorlar", "kadir telefonu açmıyor. biri bana bir şey söylesin"] },
  { id: "r_flight", kind: "radio", ev: "feridun_flight", text: "Feridun Akalın'ın uçağı 21:40'ta kalkmış, yolcu listesinde adı var. Onu bırakabilirsin." },
];

export const ACCUSE = {
  who: [
    { id: "cem", label: "Cem Baysal" },
    { id: "feridun", label: "Feridun Akalın" },
    { id: "sinan", label: "Sinan Er" },
    { id: "accident", label: "Tanıdık biri değil: sıradan bir soygun" },
  ],
  why: [
    { id: "inheritance", label: "Miras: dükkân ve borçlar" },
    { id: "refund", label: "Kandırılmanın öfkesi, 1,2 milyon" },
    { id: "forgery", label: "Sahteciliğin ortaya çıkması" },
    { id: "robbery", label: "Kasadaki para" },
  ],
  answer: { who: "sinan", why: "forgery" },
  claims: [
    { text: "Avukatım Sedat Bey'in tavsiyesiyle söylüyorum: o akşam Balat'taki atölyemdeydim. Hiç çıkmadım.", ok: ["alarm_log", "alarm_note"], reply: "Kod... Nuri abi o kodu başkasına da vermiş olabilir. Ben nereden bileyim." },
    { text: "Nuri abiyle o akşam konuşmadım bile. Aramış, açamadım. Sonra mesaj attım, bakın.", ok: ["sinan_msg"], reply: "İki dakika... Evet, açtım. 'Gel' dedi. Gitmedim ama." },
    { text: "Ben restoratörüm. Kâğıtlar Konya'daki bir aileden geliyordu, menşe benim işim değil. Sedat Bey de yazdı bunu.", ok: ["lab_report", "konya_check"], reply: "Laboratuvarlar da yanılır. Hacı Selim de her şeyi bilmez." },
    { text: "Dükkâna girmedim. Nuri abiye elimi bile sürmedim. Yaşlı adam, düşmüştür.", ok: ["voice", "varak_photo"], reply: "...'Benim adım zaten yandı' dedi. Ben yanmasın istedim. Otuz yıl o adamın gölgesinde... Raporu istedim sadece. Masadaki pirinç lamba elimdeydi. Sedat Bey'i çağırın." },
  ],
};

export const ENDING = {
  title: "Sinan Er öğleden sonra 14:10'da tutuklandı.",
  paras: [
    "Av. Sedat Kaya ifadeye kırk dakika geç geldi. Geldiğinde müvekkili konuşmuştu. Kravatını düzeltti, 'müvekkilim ağır baskı altındaydı' dedi ve bir daha ağzını açmadı. Ücretini kimin ödediğini kimse sormadı.",
    "Sinan sahte el yazmalarını on bir yıldır yapıyordu. Kâğıdı çayla eskitmeyi, varağı sürmeyi, mürekkebi pasla karartmayı biliyordu. 'Konya'daki aile' hiç olmamıştı. Nuri Baysal'ın kırk yıllık adı onun en iyi sertifikasıydı.",
    "O akşam Nuri Bey ona sabah savcılığa gideceğini söyledi. Sinan kırk dakika dükkânda kaldı: raporu, örnekleri, defteri aradı. Telefonu bulamadı; sedirin minderleri arasına kaymıştı ve hâlâ kaydediyordu. Çıkarken kendi koduyla alarmı kurdu.",
    "Feridun Akalın parasını mirastan aldı. Selma noelde geldi, dükkânı kapattı. Sultan bir hafta kapının önünde bekledi. Sonra Kadir onu eve götürdü.",
  ],
  art: "shop|BAYSAL ANTİKA · 1986|dusk|#8A5A2B", credit: "Baysal Antika · 1986 – 2026",
  motive: "Sinan'ı buldun ama sebebi yanlış kurdun. Sedat Kaya bunu ilk dakikada yakaladı: 'Soygun mu? Kasaya dokunulmamış.'",
  weak: "Sinan'ın yalanlarını çürütemedin. Sedat Kaya onu bir saat içinde çıkardı. Atölye ertesi gün boşaltılmıştı.",
  wrong: {
    cem: "Cem gözaltına alındı. Ama telefonunun konum geçmişi ve Bostancı'daki kahvenin kamerası onu 21:05'ten gece yarısına kadar karşı yakada gösteriyordu. Dayısının cenazesinde en çok o ağladı.",
    feridun: "Feridun Akalın o gece Londra uçağındaydı. Döndüğünde avukatlarıyla değil, bir çelenkle geldi.",
    accident: "Dosya faili meçhul soygun olarak kaldı. Kasaya kimse dokunmamıştı ama kimse bunu sormadı. Lot 9'dan 16'ya kadar her şey bir ay sonra başka bir dükkânın vitrinindeydi.",
  },
};
