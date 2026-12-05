// "Telefon Dolandırıcıları": vaka verisi. Oyundaki bütün metinler burada.

export const META = { title: "Telefon Dolandırıcıları", place: "Moda, İstanbul", season: 1 };

export const CASE = {
  id: 8,
  fileNo: "2026/1215",
  owner: "Saadet Ercan",
  tagline: "Ekranda 'Emniyet' yazıyordu. Saadet Hanım da açtı.",
  briefing: [
    "15 Aralık, 19:20. Moda, Kalamış Apartmanı, daire 7. Akşam yemeği saati.",
    "Saadet Ercan, 78 yaşında, emekli edebiyat öğretmeni. Kızı Nur onu salondaki koltukta buldu. Kalp krizi.",
    "Öğleden sonra kendini polis diye tanıtan biri aramış. 640 bin lirası ve altınları gitmiş. Bu bir cinayet değil. Ama biri sorumlu.",
  ],
  radio: "Biri benim mesleğimi kullanıp yetmiş sekiz yaşında bir kadını soymuş. Çeteyi bulmak zor, biliyorum. Ama bu insanlar onu nereden tanıyordu? Onu bul.",
  phone: "Saadet Hanım'ın elinde bulundu. Yazı tipi en büyük boyda, ses sonuna kadar açık. Dört haneli PIN ile kilitli.",
  pinHints: ["Cüzdandaki not bir yıl diyor. Torununun yaşı dosyada; hesap yapman gerekecek.", "Emir 2026'da 19 yaşında: 2026 − 19 = 2007."],
  date: "Salı, 15 Aralık", dateShort: "Sal 15 Ara", clock: "21:40", battery: 9,
  rain: false, wifi: "Kalamis_Apt_7", device: "Nova 3 Kolay",
  weather: { temp: "10°", place: "Kadıköy, bulutlu", city: "Kadıköy", now: "Bulutlu · Hissedilen 8°", desc: "Gece boyunca kapalı", note: "Dün öğleden sonra hava kapalı ama kuruydu. Moda Caddesi'nde bankanın önü 14:00 civarı kalabalıktı." },
  map: { street: "Moda Cd.", water: "Moda Koyu" },
  lock: [["Nur 👩‍👧", "Cevapsız arama (3)", "18:31", "phone"], ["Mert", "teyze emir aradı, iyi misin? 🙏", "18:40"], ["Emir 💙 (3)", "neden açmıyorsun, annemi arıyorum", "18:10"], ["Banka", "Vadeli hesabınız kapatıldı. 640.000,00 TL nakit…", "14:05", "sms"]],
  question: "Saadet Hanım'ın ölümünden kim sorumlu?",
  room: "Sorgu odası · Kadıköy Emniyet · 23:50",
  victim: {
    name: "Saadet Ercan", age: 78, job: "Emekli edebiyat öğretmeni",
    facts: [
      ["Adres", "Kalamış Apt. No:12 D:7, Moda"],
      ["Bulunduğu", "15 Aralık 19:20, salondaki koltukta"],
      ["Cüzdanında", "Katlanmış bir kâğıt, el yazısı: 'telefon şifresi: torunumun doğduğu yıl'"],
      ["Torunu", "Emir Tunalı, 19 yaşında, Ankara'da üniversite birinci sınıf"],
    ],
    coroner: "Akut kalp krizi. Ölüm saati 15:55 ile 16:45 arası. Darbe ya da boğuşma izi yok. Telefonu elinde sıkıca tutuyormuş. Sehpada açık bir cüzdan ve boş bir altın kesesi var.",
    lockType: "pin",
    pin: "2007",
  },
  suspects: [
    { id: "emir", name: "Emir Tunalı", role: "Torunu, 19", note: "Ankara'da okuyor. Geçen hafta anneannesinden gizlice 50 bin istemiş. Dolandırıcılar onun adını biliyordu.", color: "#5B7CC9" },
    { id: "suleyman", name: "Süleyman Kaplan", role: "Apartmanın kapıcısı, 61", note: "'Kargocuyu' binaya o almış, yukarı o çıkarmış. Saadet Hanım'ın salıları yalnız olduğunu bilir.", color: "#7E8A74" },
    { id: "mert", name: "Mert Yazıcı", role: "Emir'in çocukluk arkadaşı, 19", note: "Moda'da bir telefon tamircisinde çalışıyor. Bu ay Saadet Hanım'ın yeni telefonunu kurmuş. Haberi alınca çok üzülmüş.", color: "#3C6E8F" },
  ],
};

export const EVIDENCE = {
  voice_call:    { title: "Arama kaydı: 'Komiser Necati', 13:15", time: "15 Ara 13:15", note: "Arayan 640 bini, sandıktaki altınları ve Emir'in adını biliyor. Arkadaki ses: 'çocuk doğru söylemiş, salı yalnızmış'.", app: "Ses Kaydedici", key: true },
  note_640:      { title: "Not: 'ekranda 640 bin göründü, kimseye söylemedim'", time: "2 Ara 17:10", note: "Vadeli hesaptaki tutarı Saadet Hanım'dan başka bir tek telefonu kuran kişi görmüş.", app: "Notlar", key: true },
  mert_call:     { title: "Mert: 'teyzecim evde misin?'", time: "15 Ara 13:04", note: "Dolandırıcılar aramadan on bir dakika önce. Saadet Hanım 'kimse yok, salı hep yalnızım' diye cevap vermiş.", app: "Sohbet", key: true },
  slip_msg:      { title: "Silinen mesaj, Mert: 'kadın verdi, benim payı nakit'", time: "15 Ara 15:31", note: "Mert yanlış sohbete yazmış, bir dakika sonra silmiş. Bildirim telefona çoktan düşmüştü.", app: "Ayarlar", key: true },
  saved_contact: { title: "Mert: 'emniyetin bilgi hattını kaydettim'", time: "2 Ara 16:48", note: "Dolandırıcıların aradığı numara rehberde 'Emniyet Bilgi Hattı' diye kayıtlı. Kaydeden Mert.", app: "Sohbet", key: true },
  setup_photo:   { title: "Fotoğraf: 'Mert evladım telefonumu kurdu'", time: "2 Ara 16:20", note: "Telefonu Mert kurmuş, Emir o gün Ankara'daymış.", app: "Galeri", key: true },
  bank_withdraw: { title: "Banka: vadeli hesap kapatıldı, 640.000 ₺ nakit", time: "15 Ara 14:05", note: "Saadet Hanım 'polisin' talimatıyla parayı çekmiş, dekontun fotoğrafını da çekmiş.", app: "Galeri" },
  emir_debt:     { title: "Emir: 'anneanne 50 bin lazım, anneme söyleme'", time: "8 Ara 23:40", note: "Emir'in borcu var. Ama bu dolandırıcılara bilgi verdiğini göstermiyor.", app: "Sohbet" },
  emir_find:     { title: "Emir'in konumu: bütün gün Ankara", time: "15 Ara 15:00", note: "08:30'dan akşama kadar Ankara'da. Kurye o değil.", app: "Bul", alibi: "emir" },
  courier_msg:   { title: "Kapıcı: 'kargo geldi, yukarı çıkardım'", time: "15 Ara 14:58", note: "Süleyman Efendi 'kurye'yi binaya almış. Kargocu sanmış.", app: "Sohbet" },
  last_msg:      { title: "Saadet Hanım, kızına: 'ben çok utanıyorum'", time: "15 Ara 15:53", note: "Son yazdığı mesaj. Dolandırıldığını anlamış.", app: "Sohbet" },
  mert_after:    { title: "Mert: 'teyze iyi misin? 🙏'", time: "15 Ara 18:40", note: "Saat 15:31'de yazdığını sildikten üç saat sonra.", app: "Sohbet" },
};

export const HINTS = [
  "Şifre dört haneli bir yıl. Cüzdandaki notu ve torununun yaşını birlikte düşün.",
  "Ses Kaydedici'de bir arama kaydı var. Arayan neleri biliyor?",
  "Saadet Hanım'ı arayan numara ekranda nasıl görünüyordu? O numarayı rehbere kim kaydetti?",
  "Notlar'da Saadet Hanım'ın kendine yazdığı bir not var. 640 bini kim görmüştü?",
  "Dolandırıcılar aramadan on bir dakika önce biri Saadet Hanım'ın evde olup olmadığını sormuş.",
  "Emir o gün neredeydi? Bul'a bak.",
  "Mert'in sohbetinde 15:31'de silinmiş bir mesaj var. Ayarlar > Bildirimler > Bildirim geçmişi.",
];

export const CHATS = [
  {
    id: "mert", name: "Mert (Emir'in arkadaşı)", initials: "M", color: "#3C6E8F", last: "18:40", unread: 1,
    status: "son görülme 18:41",
    days: [
      { day: "2 Aralık", msgs: [
        ["them", "teyzecim emir yolladı beni, telefonunu kurmaya geliyorum. 20 dkya oradayım", "15:50"],
        ["me", "gel yavrum çay demledim", "15:52"],
        ["them", "teyzecim emniyetin bilgi hattını kaydettim telefonuna. biri polisim diye ararsa önce buradan teyit edersin 👍", "16:48", { ev: "saved_contact" }],
        ["me", "Allah razı olsun evladım. bankayı da gösterdin sağ ol", "17:02"],
        ["them", "ne demek teyze 🙏", "17:05"],
      ]},
      { day: "15 Aralık", msgs: [
        ["them", "teyzecim evde misin? emir'in kitapları bende, bırakayım diyecektim", "13:04", { ev: "mert_call" }],
        ["me", "evdeyim yavrum. kimse yok, salı hep yalnızım. gel çay koyarım", "13:06"],
        ["them", "yok teyze bugün olmadı, yarın getiririm", "13:11"],
        ["them", "Bu mesaj silindi", "15:31", { deleted: true }],
        ["them", "teyze emir aradı, iyi misin? 🙏", "18:40", { ev: "mert_after" }],
      ]},
    ],
  },
  {
    id: "emir", name: "Emir 💙", initials: "E", color: "#5B7CC9", last: "18:10", unread: 3,
    status: "son görülme 18:12",
    days: [
      { day: "2 Aralık", msgs: [
        ["them", "anneanne mert geliyor bugün, ben ankaradayım. telefonunu o kursun, çok iyi anlar", "14:00"],
        ["me", "tamam kuzum. sen derslerine bak", "14:10"],
      ]},
      { day: "8 Aralık", msgs: [
        ["them", "anneanne 50 bin lazım. anneme söyleme lütfen", "23:40", { ev: "emir_debt" }],
        ["me", "yavrum o kadar param yok, emekli maaşıyla mı", "23:52"],
        ["them", "tamam anneanne. boşver", "23:58"],
        ["them", "özür dilerim. bir daha sorma olur mu, hallettim", "00:10"],
      ]},
      { day: "15 Aralık", msgs: [
        ["me", "Cevapsız giden arama", "15:34", { sys: true }],
        ["them", "anneanne derstim, aradın mı?", "16:10"],
        ["them", "anneanne?", "17:20"],
        ["them", "neden açmıyorsun, annemi arıyorum", "18:10"],
      ]},
    ],
  },
  {
    id: "nur", name: "Nur 👩‍👧", initials: "N", color: "#B85B5B", last: "18:30", unread: 3,
    status: "son görülme 19:18",
    days: [
      { day: "14 Aralık", msgs: [
        ["them", "anne yarın gelemiyorum, çarşamba geliyorum. ilaçlarını içtin mi", "19:00"],
        ["me", "içtim kızım. salı benim tek başıma çay günüm 😊", "19:05"],
      ]},
      { day: "15 Aralık", msgs: [
        ["me", "nur kızım bir şey oldu", "15:52"],
        ["me", "ben çok utanıyorum", "15:53", { ev: "last_msg" }],
        ["them", "anne?? ne oldu", "16:40"],
        ["them", "anne arıyorum açsana", "17:05"],
        ["them", "geliyorum", "18:30"],
      ]},
    ],
  },
  {
    id: "apt", name: "Kalamış Apt. 12", initials: "12", color: "#6F7A66", last: "19:35", unread: 2, group: true,
    status: "Süleyman Efendi, Necla Hanım, Doktor Bey, Sen",
    days: [
      { day: "15 Aralık", msgs: [
        ["Süleyman Efendi", "Saadet hanıma kargo geldi, yukarı çıkardım çocuğu", "14:58", { ev: "courier_msg" }],
        ["Necla Hanım", "kargocu niye elinde çantayla indi 🤔 neyse", "15:04"],
        ["Süleyman Efendi", "iade herhalde abla", "15:06"],
        ["Süleyman Efendi", "Saadet hanım ekmeğinizi kapıya astım, zil çaldım açmadınız", "16:30"],
        ["Necla Hanım", "ambulans geldi... Saadet hocam...", "19:35"],
      ]},
    ],
  },
  {
    id: "ogrenci", name: "Saadet Hocam 💐", initials: "SH", color: "#9B5D8C", last: "11:12", unread: 0, group: true,
    status: "Kadıköy Kız Lisesi '89, 31 kişi",
    days: [
      { day: "15 Aralık", msgs: [
        ["Aysel", "hocam günaydın, size sait faik kitabını yolladım, yarın kargoda 💐", "09:40"],
        ["me", "canım kızım. hâlâ beni hatırlıyorsunuz", "10:02"],
        ["Gül", "unutur muyuz hiç. 'hikâye bir kapıdır, açmazsanız içeride kalırsınız' 😊", "11:12"],
      ]},
    ],
  },
];

export const CALLS = [
  { name: "Nur 👩‍👧", type: "missed", time: "18:31", day: "Bugün" },
  { name: "Emir 💙", type: "missed", time: "18:11", day: "Bugün" },
  { name: "Nur 👩‍👧", type: "missed", time: "17:06", day: "Bugün" },
  { name: "155 Polis", type: "out", time: "15:36", day: "Bugün", dur: "1 dk" },
  { name: "Emir 💙", type: "out", time: "15:34", day: "Bugün", dur: "cevap yok" },
  { name: "Emniyet Bilgi Hattı", type: "in", time: "13:40", day: "Bugün", dur: "41 dk" },
  { name: "Emniyet Bilgi Hattı", type: "in", time: "13:15", day: "Bugün", dur: "22 dk" },
  { name: "Nur 👩‍👧", type: "in", time: "19:02", day: "Dün", dur: "6 dk" },
];

export const MAILS = [
  {
    id: "m1", from: "Kadıköy Belediyesi", addr: "bilgi@kadikoy.bel.tr", subject: "65 yaş üstü vatandaşlarımıza: dolandırıcılık uyarısı", time: "10:00", date: "1 Ara", unread: false,
    body: [
      "Değerli büyüğümüz,",
      "Polis, savcı ya da asker hiçbir zaman sizden telefonda para, altın ya da banka bilgisi istemez.",
      "Sizi arayan kişi kendini nasıl tanıtırsa tanıtsın, kapatın ve 155'i kendiniz arayın.",
    ],
  },
  {
    id: "m2", from: "Emekli Sandığı", addr: "bildirim@emeklisandigi.gov.tr", subject: "Aralık maaş bilgilendirmesi", time: "09:12", date: "5 Ara", unread: false,
    body: ["Aralık ayı emekli aylığınız hesabınıza yatırılmıştır."],
  },
];

export const SMS = [
  { from: "Banka", text: "Vadeli hesabınız kapatıldı. 640.000,00 TL nakit çekildi. Moda Şubesi 14:05", time: "15 Ara" },
  { from: "Banka", text: "Sayın müşterimiz, banka çalışanları sizden asla şifre istemez.", time: "15 Ara" },
  { from: "Eczane", text: "Saadet Hanım, kalp ilacınız hazır. Şifa Eczanesi", time: "11 Ara" },
];

export const NOTES = [
  { id: "n1", title: "2 aralık", date: "2 Ara 17:10", body: "mert evladım telefonu kurdu. çok saygılı çocuk.\nbankayı da gösterdi, ekranda vadeli 640 bin göründü. utandım, çocuğun önünde.\nkimseye söylemedim, emir'e bile. nur'a da söylemeyeyim, 'neden evde altın tutuyorsun' diye kızar.", ev: "note_640" },
  { id: "n2", title: "ilaçlar", date: "28 Kas", body: "sabah: tansiyon + kalp (yarım)\nakşam: kalp\nnur çarşamba geliyor" },
  { id: "n3", title: "yapılacaklar", date: "14 Ara", body: "emir'e kazak ör. lacivert\nnecla'ya börek tarifi\nrahmi'nin mezarı: pazar\naysel'in kitabı gelecek" },
];

export const PHOTOS = [
  { id: "p_setup", art: "portrait|Mert evladım telefonumu kurdu 🙏|day|#3C6E8F", date: "2 Ara 2026", time: "16:20", file: "IMG_20261202_162003.jpg", cam: "Arka kamera", size: "2,7 MB", loc: "Moda, Kadıköy", ev: "setup_photo" },
  { id: "p_bank", art: "receipt|MODA ŞUBESİ · 15.12.2026 14:05 · VADELİ HESAP KAPAMA · NAKİT 640.000,00 TL", date: "15 Ara 2026", time: "14:07", file: "IMG_20261215_140712.jpg", cam: "Arka kamera", size: "1,6 MB", loc: "Moda Cad., Kadıköy", ev: "bank_withdraw" },
  { id: "p_emir", art: "portrait|Emir, üniversitenin ilk günü|day|#5B7CC9", date: "21 Eyl 2026", time: "12:40", file: "IMG-20260921-WA0004.jpg", cam: "Sohbet'ten kaydedildi", size: "0,9 MB", loc: "Ankara" },
  { id: "p_rahmi", art: "doc|Rahmi ile nikâh · 1971", date: "30 Kas 2026", time: "20:15", file: "IMG_20261130_201544.jpg", cam: "Arka kamera", size: "2,2 MB", loc: "Moda, Kadıköy" },
  { id: "p_tea", art: "cafe|salı çayı|day", date: "8 Ara 2026", time: "16:02", file: "IMG_20261208_160210.jpg", cam: "Arka kamera", size: "2,5 MB", loc: "Moda, Kadıköy" },
  { id: "p_sea", art: "sea|Moda iskelesi|dusk", date: "29 Kas 2026", time: "16:44", file: "IMG_20261129_164421.jpg", cam: "Arka kamera", size: "3,0 MB", loc: "Moda İskelesi" },
];

export const VOICE = {
  name: "Arama kaydı · Emniyet Bilgi Hattı",
  date: "15 Ara 2026, 13:15",
  dur: 112,
  ev: "voice_call",
  lines: [
    [1, "[arama bağlanıyor]", "sfx"],
    [4, "Adam: Saadet Ercan Hanımefendi mi? Ben Emniyet'ten Komiser Necati Bulut. Sicil numaram 4417.", "v2"],
    [12, "Saadet: Buyurun evladım, hayırdır?", "v1"],
    [16, "Adam: Panik yapmayın. Adınız bir dolandırıcılık soruşturmasında geçiyor. Hesabınızdaki altı yüz kırk bin lira risk altında.", "v2"],
    [26, "Saadet: Altı yüz... Siz bunu nereden biliyorsunuz?", "v1"],
    [31, "Adam: Devletin her şeyden haberi var Hanımefendi. Yatak odanızdaki sandıkta duran altınlardan da.", "v2"],
    [39, "Saadet: Allah Allah. Ben bir torunuma sorayım...", "v1"],
    [44, "Adam: Kimseye söylemeyeceksiniz. Torununuz Emir de şüpheliler arasında. Hattı kapatmayın.", "v2"],
    [53, "Saadet: Emir mi? Olamaz, o çocuk...", "v1"],
    [58, "Adam: Ekranınıza bakın. Sizi arayan numara ne yazıyor?", "v2"],
    [63, "Saadet: 'Emniyet Bilgi Hattı' yazıyor.", "v1"],
    [67, "Adam: İşte. Şimdi bankaya gideceksiniz, kimseyle konuşmadan. Hat açık kalacak.", "v2"],
    [76, "[arka planda başka bir ses, anlaşılmıyor]", "sfx"],
    [80, "İkinci ses, uzaktan: ...çocuk doğru söylemiş, salı yalnızmış...", "v3"],
    [86, "Adam: Sessiz! ...Pardon Hanımefendi, telsiz.", "v2"],
    [92, "Saadet: Çok korktum evladım.", "v1"],
    [97, "Adam: Korkmayın. Devlet yanınızda.", "v2"],
    [104, "[kayıt 22 dakika sürüyor; ayak sesleri, kapı, sokak]", "sfx"],
  ],
};

export const VOICE_OTHERS = [["Arama kaydı · Nur 👩‍👧", "14 Ara 2026 · 19:02", 380], ["Arama kaydı · Emir 💙", "12 Ara 2026 · 21:15", 620]];

export const FIND = [
  { name: "Emir 💙", color: "#5B7CC9", place: "Kızılay, Ankara", time: "Konum geçmişi: 15 Ara 08:30 – 21:00 Ankara", status: "Paylaşıyor", x: 0.9, y: 0.12, ev: "emir_find" },
  { name: "Nur 👩‍👧", color: "#B85B5B", place: "Moda Cad., Kadıköy", time: "Şimdi", status: "Paylaşıyor", x: 0.52, y: 0.5 },
];

export const NOTIF_HISTORY = [
  { app: "Sohbet", who: "Mert", text: "teyze emir aradı, iyi misin? 🙏", time: "18:40" },
  { app: "Sohbet", who: "Emir 💙", text: "neden açmıyorsun, annemi arıyorum", time: "18:10" },
  { app: "Sohbet", who: "Nur 👩‍👧", text: "anne?? ne oldu", time: "16:40" },
  { app: "Sohbet", who: "Kalamış Apt. 12", text: "Süleyman Efendi: Saadet hanım ekmeğinizi kapıya astım…", time: "16:30" },
  { app: "Sohbet", who: "Emir 💙", text: "anneanne derstim, aradın mı?", time: "16:10" },
  { app: "Sohbet", who: "Mert", text: "abi kadın verdi. kuyumcu kapanmadan bozdurun. benim payı nakit istiyorum", time: "15:31", key: true, ev: "slip_msg" },
  { app: "Sohbet", who: "Kalamış Apt. 12", text: "Süleyman Efendi: Saadet hanıma kargo geldi…", time: "14:58" },
  { app: "Mesajlar", who: "Banka", text: "Vadeli hesabınız kapatıldı. 640.000,00 TL nakit çekildi.", time: "14:05" },
  { app: "Telefon", who: "Emniyet Bilgi Hattı", text: "Gelen arama", time: "13:40" },
  { app: "Telefon", who: "Emniyet Bilgi Hattı", text: "Gelen arama", time: "13:15" },
  { app: "Sohbet", who: "Mert", text: "yok teyze bugün olmadı, yarın getiririm", time: "13:11" },
];

export const CONTACTS = [["Nur 👩‍👧", "#B85B5B"], ["Emir 💙", "#5B7CC9"], ["Emniyet Bilgi Hattı", "#2E4A7A"], ["Mert (Emir'in arkadaşı)", "#3C6E8F"], ["Süleyman Efendi", "#7E8A74"], ["Necla Hanım", "#C9961B"], ["Şifa Eczanesi", "#4F8A6E"]];

export const PAIRS = [
  [["voice_call", "note_640"], "Arayan '640 bin' diyor. Bu rakamı Saadet Hanım'dan başka sadece telefonu kuran kişi görmüştü."],
  [["voice_call", "mert_call"], "Arkadaki ses 'çocuk doğru söylemiş, salı yalnızmış' diyor. On bir dakika önce Mert sormuş, Saadet Hanım 'salı hep yalnızım' demiş."],
  [["saved_contact", "setup_photo"], "'Emniyet Bilgi Hattı'nı rehbere Mert kaydetmiş. Dolandırıcılar o numaradan aradı."],
  [["emir_find", "emir_debt"], "Emir'in borcu vardı ama o gün sabahtan akşama Ankara'daydı."],
];

export const TIMELINE = [["15 Ara 15:55", "Adli tıp: ölüm saati 15:55 – 16:45", true], ["15 Ara 19:20", "Nur annesini koltukta buluyor", false]];

export const TIPS = {
  p_setup: "2 Aralık, 16:20. Telefonu kuran kişi bu.",
  p_bank: "Dolandırıcı, dekontun fotoğrafını çekmesini istemiş.",
  voice: "Telefon aramaları otomatik kaydediyordu. Arayanın bildiklerine dikkat et. Bir de arkadaki sese.",
  notif: "15:31: Mert'in sohbetinde silinen mesaj bu.",
};

export const LIVE = [
  { id: "news1", kind: "news", after: 40, text: "'Sahte polis' dolandırıcılığı: Moda'da 78 yaşındaki emekli öğretmen birikimini kaybettikten saatler sonra hayatını kaybetti." },
  { id: "r_how", kind: "radio", after: 85, text: "Bu çeteler rastgele aramaz. Kimin parası var, kim yalnız, kim kapıyı açar, biri onlara söyler. Rehberine bak." },
  { id: "emir1", kind: "msg", chat: "emir", read: "emir", after: 110, texts: ["annem söyledi", "ilk otobüsle geliyorum", "anneanne o parayı istediğim için özür dilerim"] },
  { id: "mert1", kind: "msg", chat: "mert", ev: "saved_contact", after: 130, texts: ["iyi akşamlar, telefonun polisteymiş", "ben mert, emir'in arkadaşı. teyzenin telefonunu ben kurmuştum", "şifreler falan, bir şey lazım olursa yardım ederim"] },
  { id: "r_voice", kind: "radio", ev: "voice_call", text: "O ikinci ses... 'Çocuk doğru söylemiş.' Hangi çocuk? Saadet Hanım'ın salıları yalnız olduğunu kim biliyordu?" },
];

export const ACCUSE = {
  who: [
    { id: "emir", label: "Emir Tunalı" },
    { id: "suleyman", label: "Süleyman Kaplan" },
    { id: "mert", label: "Mert Yazıcı" },
    { id: "accident", label: "Kimse: dolandırıcılar bulunamaz, bu bir kalp krizi" },
  ],
  why: [
    { id: "debt", label: "Borç: aileden para koparmak" },
    { id: "cut", label: "Çeteden pay: bilgilerini sattı" },
    { id: "inheritance", label: "Miras" },
    { id: "grudge", label: "Eski bir kırgınlık" },
  ],
  answer: { who: "mert", why: "cut" },
  claims: [
    { text: "O gün Saadet teyzeyle hiç konuşmadım. Bütün gün dükkândaydım, telefona bakmadım bile.", ok: ["mert_call"], reply: "Kitap için yazdım. Emir'in kitapları bendeydi. Bu suç mu?" },
    { text: "Teyzenin bankasına bakmadım. Parası var mı yok mu, ne bileyim.", ok: ["note_640"], reply: "Ekranda... bir saniye gördüm belki. Görmemek elimde değildi." },
    { text: "O 'Emniyet' numarasını ben kaydetmedim. Telefonu Emir kurdu, ben sadece yanındaydım.", ok: ["saved_contact", "setup_photo"], reply: "Bana bir kartvizit verdiler. 'Bilgi hattı' dediler. Ben de... kaydettim." },
    { text: "Dolandırıcılarla hiçbir ilgim yok. Ben de en az sizin kadar üzgünüm.", ok: ["slip_msg"], reply: "...Kahvede bir adam. 'Sadece bilgi' dedi, 'kimseye bir şey olmayacak' dedi. Payım seksen bindi. Teyze bana her bayram harçlık verirdi. Yanlış sohbete yazdım. Sildim ama... okumuş, değil mi? Okumuş." },
  ],
};

export const ENDING = {
  title: "Mert Yazıcı gece 01:20'de gözaltına alındı.",
  paras: [
    "Mert kahvede tanıştığı bir adama 'sadece bilgi' sattı: yalnız yaşayan, birikimi olan, telefonunu kendi elleriyle kurduğu bir kadın. Seksen bin lira istedi. 'Kimseye bir şey olmayacak' dediler.",
    "Telefonu kurduğu gün çetenin numarasını rehbere 'Emniyet Bilgi Hattı' diye kaydetti. Salı öğlen Saadet Hanım'ın evde yalnız olduğunu teyit etti. On bir dakika sonra telefon çaldı ve ekranda 'Emniyet' yazıyordu.",
    "Saat 15:31'de Mert yanlış sohbete yazdı, bir dakika sonra sildi. Saadet Hanım o bildirimi okudu. Emir'i aradı, ulaşamadı. Gerçek polisi aradı. Kızına iki satır yazabildi.",
    "Çetenin üç üyesi iki hafta sonra Bursa'da yakalandı; altınların yarısı bulundu. Emir anneannesinin telefonundaki son notu sakladı: 'Emir'e kazak ör. Lacivert.'",
  ],
  art: "sea|Moda iskelesi|dusk", credit: "Saadet Ercan, 1948 – 2026 · 34 yıl edebiyat öğretmeni",
  motive: "Mert'i buldun ama sebebi yanlış kurdun. Avukatı 'çocuk sadece telefon kurdu' dedi ve hâkim inandı.",
  weak: "Mert'in yalanlarını çürütemedin. Sabah serbest kaldı. Payını hiç geri vermedi.",
  wrong: {
    emir: "Emir o gün sabahtan akşama Ankara'daydı; borcu bir bahis sitesineydi. Dolandırıcılar onun adını kullanmıştı. Anneannesinin son sesini kayıtta dinledi ve bir daha bahis oynamadı.",
    suleyman: "Süleyman Efendi kuryeyi gerçekten kargocu sandı. Çeteyle tek bağı kapıyı açmış olmasıydı. O günden sonra hiçbir paketi yukarı çıkarmadı.",
    accident: "Dosya 'doğal ölüm' olarak kapandı. Aynı numara üç hafta sonra Kadıköy'de başka bir emekliyi aradı. Ekranında yine 'Emniyet' yazıyordu.",
  },
};
