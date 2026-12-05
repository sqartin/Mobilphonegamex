// "Sahte Profil": vaka verisi. Oyundaki bütün metinler burada.

export const META = { title: "Sahte Profil", place: "Kadıköy, İstanbul", season: 1 };

export const CASE = {
  id: 6,
  fileNo: "2026/1204",
  owner: "Zeynep Kılıç",
  tagline: "Zeynep Kılıç'ın son gönderisi bir veda yazısıydı. Ama telefonu o sırada kilitliydi.",
  briefing: [
    "4 Aralık, 06:10. Yeldeğirmeni, Karakolhane Caddesi 28. Gece poyraz esmiş.",
    "Zeynep Kılıç, 22 yaşında, psikoloji öğrencisi. Kapıcı onu binanın iç avlusunda buldu. Çatı terası altı kat yukarıda.",
    "Kare hesabında gece yarısı paylaşılmış bir veda yazısı var. Savcılık intihar diyor.",
  ],
  radio: "Telefonu açtın, iyi. Savcı öğlene kadar dosyayı intihar diye kapatmak istiyor. Ben o yazıya inanmadım. Sen de inanma.",
  phone: "Çatı terasında, çamaşır askısının altında, ekranı yere dönük bulundu. Dört haneli PIN ile kilitli.",
  pinHints: ["Doğum tarihi değil. Zeynep'in her gün kampüs kapısında okuttuğu bir numara var.", "Öğrenci kartındaki numaranın son dört hanesi: 7316."],
  date: "Cuma, 4 Aralık", dateShort: "Cum 4 Ara", clock: "07:24", battery: 22,
  rain: false, wifi: "Karakolhane28", device: "Lumo 5",
  weather: { temp: "7°", place: "Kadıköy, açık", city: "Kadıköy", now: "Açık, rüzgârlı · Hissedilen 2°", desc: "Poyraz öğleden sonra hafifliyor", note: "Dün 22:00 – 02:00: kuvvetli poyraz, 50 km/s'ye varan rüzgâr. Çatıdaki çamaşır ipleri bile kopmuş." },
  lock: [["İrem 🌻 (4)", "zeynep cevap ver lütfen", "07:12"], ["Burak Hoca", "günaydın zeynep, 10'daki görüşme için…", "07:05"], ["Ozan (1)", "özür dilerim. iyi misin", "00:41"], ["Kare", "Gönderin 48 beğeni aldı", "00:50"]],
  question: "Zeynep'in ölümünden kim sorumlu?",
  room: "Sorgu odası · Kadıköy Emniyet · 11:30",
  victim: {
    name: "Zeynep Kılıç", age: 22, job: "Psikoloji 3. sınıf öğrencisi",
    facts: [
      ["Adres", "Karakolhane Cad. No:28 D:9, Yeldeğirmeni"],
      ["Bulunduğu", "4 Aralık 06:10, binanın iç avlusu"],
      ["Doğum tarihi", "02.02.2004"],
      ["Montunun cebinden", "Öğrenci kartı · Psikoloji · No: 2303 1504 7316. Anahtarlık: 'Pamuk'un annesi 🐾'"],
    ],
    coroner: "Ölüm saati 23:30 ile 00:15 arası. Yaralar yüksekten düşmeyle uyumlu. Sol bileğinde düşmeyle açıklanamayan taze bir sıyrık var. Ayakkabıları terasta, korkuluğun dibinde yan yana, düzgünce bırakılmış.",
    lockType: "pin",
    pin: "7316",
  },
  suspects: [
    { id: "ozan", name: "Ozan Yetkin", role: "Eski sevgilisi", note: "İki ay önce ayrılmışlar. O akşam Zeynep'e öfkeli mesajlar atmış.", color: "#5B7CC9" },
    { id: "irem", name: "İrem Aksu", role: "En yakın arkadaşı, sınıf arkadaşı", note: "Zeynep'i son gören kişi. Komşular 22:30'da dairede bağırış duymuş.", color: "#C9961B" },
    { id: "burak", name: "Burak Öztürk", role: "Bölüm asistanı, 31", note: "Zeynep'in bitirme projesinde asistan. İfadesinde Zeynep'in son haftalarda 'çok dağınık' olduğunu söyledi.", color: "#4F8A6E" },
    { id: "gulay", name: "Prof. Dr. Gülay Sezgin", role: "Danışman hocası", note: "Zeynep bir şikâyetle ona gitmiş. Hoca 'konuyu büyütme' demiş.", color: "#9B5D8C" },
  ],
};

export const EVIDENCE = {
  receipt:       { title: "Dekont: 'Alp'e 2.500 ₺, alıcı B**** Ö*****", time: "26 Kas 14:12", note: "'Alp Demirtaş' adını kullanan hesap parayı başka bir isimle almış. Baş harfler B.Ö.", app: "Galeri", key: true },
  alp_threat:    { title: "Alp: 'gidersen sabah herkeste olur'", time: "3 Ara 21:52", note: "Zeynep ertesi sabah Etik Kurul'a gidecekti. Alp randevuyu ondan önce biliyordu.", app: "Sohbet", key: true },
  ethics_mail:   { title: "Etik Kurul görüşmesi, yarın 10:00 · bilgi: Burak Öztürk", time: "3 Ara 16:40", note: "Randevuyu bilenler: Zeynep, İrem, Gülay Hoca ve bilgiye eklenen asistan Burak Öztürk.", app: "E-posta", key: true },
  notif_deleted: { title: "Silinen mesajlar: 'aşağıdayım. gri araba', 'terasa çık'", time: "3 Ara 23:18", note: "Alp gece Zeynep'in binasına gelmiş, onu terasa çağırmış. Sonra mesajları silmiş.", app: "Ayarlar", key: true },
  car_photo:     { title: "Fotoğraf: kapının önünde gri araba, 34 BRK 417", time: "3 Ara 23:21", note: "Zeynep 'gri araba'yı pencereden çekmiş. Plaka okunuyor.", app: "Galeri", key: true },
  burak_car:     { title: "Burak'ın gönderisi: 34 BRK 417", time: "12 Kas 18:30", note: "Aynı gri araba, aynı plaka. Burak 'bütün gece lab'daydım' diyor.", app: "Kare", key: true },
  kare_login:    { title: "Kare: yeni giriş, Windows · Göztepe, 00:19", time: "4 Ara 00:19", note: "Zeynep'in hesabına o gece başka bir bilgisayardan girilmiş. Zeynep'in telefonu terastaydı.", app: "E-posta", key: true },
  zeynep_last:   { title: "Zeynep, İrem'e: 'alp burada. terasa çıkıyorum'", time: "3 Ara 23:33", note: "İntihar eden biri böyle yazmaz. Zeynep biriyle buluşmaya çıkmış.", app: "Sohbet", key: true },
  farewell_post: { title: "Veda yazısı: 'herkesten özür dilerim'", time: "4 Ara 00:21", note: "00:21'de paylaşılmış. Adli tıbba göre Zeynep o saatte çoktan ölmüştü.", app: "Kare" },
  burak_logout:  { title: "Burak: 'lab bilgisayarında hesabın açık kalmış, kapattım'", time: "20 Kas 16:02", note: "Zeynep'in Kare hesabı lab bilgisayarında açık kalmış. Burak kapattığını söylemiş.", app: "Sohbet" },
  ozan_angry:    { title: "Ozan: 'pişman olacaksın zeynep'", time: "3 Ara 20:41", note: "Dedikoduyu duymuş, Zeynep'i suçluyor. Öfkeli ama ne yaptığını göstermiyor.", app: "Sohbet" },
  ozan_story:    { title: "Ozan'ın hikâyesi, Sabiha Gökçen, 00:05", time: "4 Ara 00:05", note: "Ölüm saatinde havalimanında, gece vardiyasında. Yeldeğirmeni'ne 30 km.", app: "Kare", alibi: "ozan" },
  gulay_away:    { title: "Gülay Hoca: 'Ankara'dayım, ilk uçakla dönüyorum'", time: "3 Ara 22:40", note: "Danışman o gece Ankara'da bir kongredeydi.", app: "E-posta", alibi: "gulay" },
  irem_fight:    { title: "İrem: 'kapıyı çarptım, özür dilerim'", time: "3 Ara 22:31", note: "Akşamki bağırış buymuş: İrem polise gitmesini istiyormuş.", app: "Sohbet" },
};

export const HINTS = [
  "Şifre dört haneli ama bir tarih değil. Montunun cebinden çıkan karta bak.",
  "Sohbet'te Alp'le konuşmayı baştan oku. Zeynep ona para göndermiş.",
  "Galeride dekontun fotoğrafı var. Alıcının adı yıldızlı ama baş harfler okunuyor.",
  "Alp 23:18 ve 23:29'da iki mesaj silmiş. Ayarlar > Bildirimler > Bildirim geçmişi.",
  "Zeynep 23:21'de pencereden bir araba çekmiş. Aynı plakayı Kare'de ara.",
  "Alp, Zeynep'in ertesi sabahki randevusunu nereden biliyordu? Gülay Hoca'nın e-postasında kimler var?",
  "Veda yazısı kaçta paylaşıldı? Adli tıbbın ölüm saatiyle ve Kare'nin güvenlik e-postasıyla karşılaştır.",
];

export const CHATS = [
  {
    id: "alp", name: "Alp", initials: "A", color: "#6C6F7D", last: "23:31", unread: 0,
    status: "bu hesap 4 Ara 00:24'te kapatıldı",
    days: [
      { day: "8 Ekim", msgs: [
        ["them", "selam 🙂 kare'de önerilerde çıktın, psikoloji mi okuyorsun", "22:14"],
        ["me", "evet sen", "22:31"],
        ["them", "bilgisayar, itü 4. sınıf. ortak arkadaşımız var galiba", "22:32"],
        ["me", "kim ki", "22:35"],
        ["them", "söylemem 😄 sürpriz olsun", "22:35"],
      ]},
      { day: "22 Kasım", msgs: [
        ["them", "o fotoğrafları hatırlıyorsun di mi", "23:02"],
        ["me", "ne diyorsun", "23:10"],
        ["me", "sana güvenmiştim", "23:10"],
        ["them", "kimse görmesin istiyorsan biraz yardımcı olacaksın", "23:12"],
        ["them", "sakin ol, hallederiz", "23:13"],
      ]},
      { day: "26 Kasım", msgs: [
        ["them", "2500 şimdilik yeter. açıklamaya kira yaz", "12:40"],
        ["me", "gönderdim. sil artık hepsini", "14:13"],
        ["them", "aferin 🙂", "14:20"],
      ]},
      { day: "3 Aralık", msgs: [
        ["them", "yarın saat 10'da bir yere gideceksin galiba", "21:40"],
        ["them", "gitme", "21:41"],
        ["me", "bunu nereden biliyorsun", "21:44"],
        ["me", "kimsin sen", "21:44"],
        ["them", "sakin ol, hallederiz", "21:47"],
        ["me", "yarın etik kurula gidiyorum. ekran görüntüleri hazır. dekont da", "21:50"],
        ["them", "gidersen o fotoğraflar sabah herkeste olur. annende bile", "21:52", { ev: "alp_threat" }],
        ["me", "artık korkmuyorum", "21:53"],
        ["them", "son kez soruyorum", "22:58"],
        ["them", "Bu mesaj silindi", "23:18", { deleted: true }],
        ["me", "o gri araba sen misin", "23:22"],
        ["them", "Bu mesaj silindi", "23:29", { deleted: true }],
        ["me", "5 dakika. sonra beni rahat bırakacaksın", "23:31"],
      ]},
    ],
  },
  {
    id: "irem", name: "İrem 🌻", initials: "İ", color: "#C9961B", last: "07:12", unread: 4,
    status: "çevrimiçi",
    days: [
      { day: "28 Kasım", msgs: [
        ["me", "gülay hocaya mail attım sonunda", "11:20"],
        ["them", "ne dedi", "11:22"],
        ["me", "bekleyelim diyor. bölümden birini suçlamayalım diyor", "11:40"],
        ["them", "ya ne bekleyeceksin bu adam her hafta para istiyor", "11:41"],
      ]},
      { day: "3 Aralık", msgs: [
        ["me", "gülay hoca aradı!! yarın 10'da etik kurul. bu sefer ciddi", "16:44"],
        ["them", "OHHH sonunda 🥹 akşam geliyorum, beraber hazırlarız", "16:45"],
        ["them", "kapıyı çarptım özür dilerim", "22:31", { ev: "irem_fight" }],
        ["them", "polise git dedim, etik kurul ne yapacak ki", "22:32"],
        ["them", "ama sen de beni dinlemiyorsun", "22:32"],
        ["me", "biliyorum. önce okul. sonra polis söz", "22:40"],
        ["me", "eve varınca yaz", "22:40"],
        ["them", "vardım 🌻 uyuyorum, yarın 9'da sendeyim", "22:51"],
        ["me", "irem alp burada. aşağıda arabada bekliyormuş", "23:33", { ev: "zeynep_last" }],
        ["me", "terasa çıkıyorum 5 dk konuşacağız. 15 dakikaya yazmazsam ara beni", "23:33"],
      ]},
      { day: "4 Aralık", msgs: [
        ["them", "zeynep", "07:10"],
        ["them", "şimdi gördüm uyuyakalmışım", "07:10"],
        ["them", "aradım açmıyorsun", "07:11"],
        ["them", "zeynep cevap ver lütfen", "07:12"],
      ]},
    ],
  },
  {
    id: "ozan", name: "Ozan", initials: "O", color: "#5B7CC9", last: "00:41", unread: 1,
    status: "son görülme 00:42",
    days: [
      { day: "2 Ekim", msgs: [
        ["them", "tamam. sen bilirsin", "01:14"],
        ["me", "kendine iyi bak ozan", "01:20"],
      ]},
      { day: "3 Aralık", msgs: [
        ["them", "herkes senin hakkında bir şey konuşuyor", "20:33"],
        ["them", "fotoğraflar diyorlar. kime attın onları", "20:34"],
        ["them", "benimleyken de mi", "20:35"],
        ["me", "ozan lütfen. ben kimseye bir şey atmadım", "20:38"],
        ["them", "pişman olacaksın zeynep", "20:41", { ev: "ozan_angry" }],
        ["me", "Cevapsız sesli arama", "20:50", { sys: true }],
        ["them", "vardiyaya giriyorum. sabah konuşacağız", "21:58"],
        ["them", "özür dilerim", "00:41"],
        ["them", "iyi misin", "00:41"],
      ]},
    ],
  },
  {
    id: "burak", name: "Burak Hoca", initials: "B", color: "#4F8A6E", last: "07:05", unread: 1,
    status: "son görülme 07:06",
    days: [
      { day: "20 Kasım", msgs: [
        ["them", "zeynep lab bilgisayarında kare hesabın açık kalmış, çıkış yaptım merak etme 🙂", "16:02", { ev: "burak_logout" }],
        ["me", "ay çok sağolun hocam 🙏 hiç fark etmemişim", "16:10"],
      ]},
      { day: "28 Kasım", msgs: [
        ["me", "hocam ödevi yüklerken sistem hata verdi, süre de doldu 😭", "23:48"],
        ["them", "sakin ol, hallederiz. yarın sabaha kadar açıyorum sistemi", "23:55"],
      ]},
      { day: "3 Aralık", msgs: [
        ["them", "gülay hoca bilgilendirdi. yarın için bir şey lazım olursa yaz, akşam lab'dayım", "17:05"],
        ["me", "teşekkürler hocam", "17:20"],
      ]},
      { day: "4 Aralık", msgs: [
        ["them", "günaydın zeynep, 10'daki görüşme için dosyan hazır mı? başvuru formunu ben gireceğim", "07:05"],
      ]},
    ],
  },
  {
    id: "sinif", name: "Psk 3 📚", initials: "P3", color: "#6F7A66", last: "22:10", unread: 0, group: true,
    status: "Burak Hoca, İrem, Can, Elif, +38",
    days: [
      { day: "3 Aralık", msgs: [
        ["Elif", "yarınki quiz hangi bölümlerden", "19:12"],
        ["Burak Hoca", "4. ve 5. bölüm. arkadaşlar bu akşam lab'dayım, veri girişi için B-214 açık", "19:30"],
        ["Can", "hocam gelebilir miyiz 11'e kadar", "21:40"],
        ["Burak Hoca", "gelebilirsiniz, ben gece boyu buradayım", "22:10"],
      ]},
    ],
  },
  {
    id: "anne", name: "Annem", initials: "A", color: "#B85B5B", last: "20:22", unread: 0,
    status: "son görülme 22:15",
    days: [
      { day: "3 Aralık", msgs: [
        ["them", "kızım cumartesi geliyor musun, babanın doğum günü pazar", "20:05"],
        ["me", "geliyorum anne ❤️ pamuk'u da getiriyorum", "20:12"],
        ["them", "sesin bir tuhaftı telefonda. iyi misin sen", "20:20"],
        ["me", "iyiyim anne. yarın bir işim var, bitince anlatırım", "20:22"],
      ]},
    ],
  },
];

export const CALLS = [
  { name: "İrem 🌻", type: "missed", time: "07:13", day: "Bugün" },
  { name: "İrem 🌻", type: "missed", time: "07:11", day: "Bugün" },
  { name: "Gizli numara", type: "missed", time: "23:24", day: "Dün" },
  { name: "Gizli numara", type: "missed", time: "23:10", day: "Dün" },
  { name: "Ozan", type: "in", time: "20:50", day: "Dün", dur: "reddedildi" },
  { name: "Annem", type: "out", time: "20:15", day: "Dün", dur: "9 dk" },
  { name: "Gülay Hoca", type: "in", time: "16:35", day: "Dün", dur: "6 dk" },
  { name: "Pamuk Veteriner", type: "out", time: "11:02", day: "1 Ara", dur: "2 dk" },
];

export const MAILS = [
  {
    id: "m1", from: "Kare Güvenlik", addr: "guvenlik@kare.app", subject: "Hesabınıza yeni bir cihazdan giriş yapıldı", time: "00:19", date: "4 Ara", unread: true, ev: "kare_login",
    body: [
      "Merhaba zeynep.klc,",
      "Hesabınıza yeni bir cihazdan giriş yapıldı.",
      "Cihaz: Windows · Chrome\nKonum (yaklaşık): Göztepe, Kadıköy\nSaat: 4 Aralık 00:19",
      "Bu siz değilseniz şifrenizi hemen değiştirin.",
    ],
  },
  {
    id: "m2", from: "Gülay Sezgin", addr: "gulay.sezgin@psk.edu.tr", subject: "Re: Etik Kurul görüşmesi", time: "22:40", date: "3 Ara", unread: true, ev: "gulay_away",
    body: [
      "Zeynep,",
      "Ankara'dayım, kongre yemeğinden yeni çıktım. Sabah 07:00 uçağıyla dönüyorum; 10:00'da yanında olacağım.",
      "Sana ilk yazdığında 'bekleyelim' dedim. Haksızlık ettim. Bu sefer yalnız değilsin.",
      "G.S.",
    ],
  },
  {
    id: "m3", from: "Gülay Sezgin", addr: "gulay.sezgin@psk.edu.tr", subject: "Etik Kurul görüşmesi", time: "16:40", date: "3 Ara", unread: false, ev: "ethics_mail",
    body: [
      "Kime: Zeynep Kılıç · Bilgi: Arş. Gör. Burak Öztürk",
      "Zeynep, Etik Kurul başkanı Prof. Dr. Erdal Tan'la konuştum. Yarın (4 Aralık) saat 10:00'da odamda görüşeceğiz.",
      "Ekran görüntülerini ve dekontu getir. Başvuru formunu sisteme Burak Bey girecek, o yüzden onu da bilgiye ekledim.",
      "Endişelenme. Doğru olanı yapıyorsun.",
    ],
  },
  {
    id: "m4", from: "Gülay Sezgin", addr: "gulay.sezgin@psk.edu.tr", subject: "Re: Bir konu hakkında", time: "11:15", date: "28 Kas", unread: false,
    body: [
      "Zeynep,",
      "Yazdıkların çok ağır. Ama adını bilmediğimiz birini 'bölümden' diye işaret etmek de ağır bir şey.",
      "Biraz bekleyelim. Konunun şimdilik bölüm dışına çıkmamasını rica ederim.",
    ],
    quote: "28 Kas 10:52 tarihinde Zeynep Kılıç yazdı:\nHocam, bana şantaj yapan kişinin bölümümüzden biri olduğunu düşünüyorum. Ders saatlerimi, lab günlerimi biliyor.",
  },
  {
    id: "m5", from: "Öğrenci İşleri", addr: "ogrenci@psk.edu.tr", subject: "Güz dönemi final takvimi", time: "09:00", date: "1 Ara", unread: false,
    body: ["Final sınav takvimi öğrenci sistemine yüklenmiştir.", "İyi çalışmalar dileriz."],
  },
];

export const SMS = [
  { from: "Banka", text: "26.11.2026 14:12 FAST ile 2.500,00 TL gönderildi. Alıcı: B**** Ö***** · Açıklama: kira", time: "26 Kas" },
  { from: "Pamuk Veteriner", text: "Pamuk'un karma aşısı 12 Ocak'ta. Randevu için arayınız.", time: "1 Ara" },
  { from: "KargoNet", text: "KN51907 numaralı gönderiniz kapıcıya teslim edildi.", time: "2 Ara" },
];

export const NOTES = [
  { id: "n1", title: "kim biliyor?", date: "3 Ara 21:57", body: "alp yarın 10'u biliyor. NASIL\nkime söyledim: sadece irem'e\nmail kimlerde: gülay hoca, burak hoca (bilgi), etik kurul sekreterliği\nirem söylemez\nbölümden biri. biliyordum" },
  { id: "n2", title: "etik kurul için", date: "2 Ara 23:10", body: "- ekran görüntüleri (22 kas – bugün)\n- dekont 26 kas, 2500\n- alp'in profil fotoğrafı başka birinin (görsel arama: bir modelin hesabı)\n- itü'de öyle biri yok, irem'in kuzenine sordurdum\n- utanmayacağım. utanması gereken ben değilim" },
  { id: "n3", title: "pamuk", date: "1 Ara", body: "mama bitti\nkum\naşı ocakta\nsabahları kapıyı tırmalıyor, erken kalk 🙃" },
];

export const PHOTOS = [
  { id: "p_car", art: "car|34 BRK 417|night|#8A9099", date: "3 Ara 2026", time: "23:21", file: "IMG_20261203_232104.jpg", cam: "Arka kamera · 3x · Gece modu", size: "2,4 MB", loc: "Karakolhane Cd., Yeldeğirmeni", ev: "car_photo" },
  { id: "p_shot", art: "screenshot|alp: gidersen herkeste olur · ben: artık korkmuyorum · alp: son kez soruyorum", date: "3 Ara 2026", time: "23:00", file: "Screenshot_20261203_230011.png", cam: "Ekran görüntüsü", size: "0,4 MB", loc: "—" },
  { id: "p_receipt", art: "receipt|FAST GÖNDERİM · 26.11.2026 14:12 · TUTAR 2.500,00 TL · ALICI: B**** Ö***** · AÇIKLAMA: kira", date: "26 Kas 2026", time: "14:13", file: "Screenshot_20261126_141302.png", cam: "Ekran görüntüsü", size: "0,3 MB", loc: "—", ev: "receipt" },
  { id: "p_lab", art: "office|B-214 · ÇIKIŞ YAPMAYI UNUTMA!|day", date: "20 Kas 2026", time: "13:40", file: "IMG_20261120_134012.jpg", cam: "Arka kamera", size: "2,8 MB", loc: "Göztepe Kampüsü, B Blok" },
  { id: "p_form", art: "doc|ETİK KURUL BAŞVURU FORMU", date: "28 Kas 2026", time: "10:30", file: "IMG_20261128_103044.jpg", cam: "Arka kamera · Belge tarama", size: "1,9 MB", loc: "Göztepe Kampüsü" },
  { id: "p_pamuk", art: "room|Pamuk'un en sevdiği koltuk|day", date: "29 Kas 2026", time: "10:05", file: "IMG_20261129_100533.jpg", cam: "Arka kamera", size: "3,2 MB", loc: "Yeldeğirmeni" },
  { id: "p_moda", art: "sea|İrem'le Moda|dusk", date: "1 Ara 2026", time: "16:48", file: "IMG_20261201_164810.jpg", cam: "Arka kamera", size: "3,5 MB", loc: "Moda Sahili" },
];

export const KARE = {
  me: { user: "zeynep.klc", name: "Zeynep Kılıç", bio: "psk · kadıköy\npamuk'un annesi 🐾", posts: 64, followers: "1.102", following: 388 },
  stories: [
    { user: "ozan.ytkn", color: "#5B7CC9", art: "sign|SABİHA GÖKÇEN · APRON 3|night", time: "7 sa", caption: "gece vardiyası. kafam çok dolu", meta: "Sabiha Gökçen Havalimanı · 00:05", ev: "ozan_story" },
    { user: "burak.ozturk.psk", color: "#4F8A6E", art: "office|veri girişi · 02:10|night", time: "5 sa", caption: "sabaha kadar lab ☕", meta: "Göztepe Kampüsü · 02:10" },
    { user: "iremaksu", color: "#C9961B", art: "cafe", time: "15 sa", caption: "yarın büyük gün 🌻 @zeynep.klc", meta: "Yeldeğirmeni · 17:20" },
  ],
  feed: [
    { user: "zeynep.klc", color: "#B85B8C", art: "sea||night", loc: "", likes: "48", caption: "herkesten özür dilerim. yoruldum. pamuk'a iyi bakın.", time: "7 saat önce", ev: "farewell_post", comments: [["iremaksu", "ZEYNEP ARA BENİ"], ["ozan.ytkn", "ne demek bu"], ["elif.cnr", "zeynep??"]] },
    { user: "burak.ozturk.psk", color: "#4F8A6E", art: "car|34 BRK 417|day|#8A9099", loc: "Göztepe", likes: "86", caption: "taksitler bitti, artık tamamen benim 🚗", time: "12 Kasım", ev: "burak_car", comments: [["zeynep.klc", "hayırlı olsun hocam 🙌"], ["can.ylmz", "lab'a artık arabayla 😄"]] },
    { user: "iremaksu", color: "#C9961B", art: "sea|Moda|dusk", loc: "Moda", likes: "212", caption: "pazar ritüeli, yanımda en iyisi", time: "1 Aralık", comments: [["zeynep.klc", "🌻🌻"]] },
  ],
  myGrid: ["room|Pamuk|day", "sea|Moda|dusk", "cafe", "street|Yeldeğirmeni|day", "group|psk 3|day", "doc|bitirme projesi|day"],
};

export const NOTIF_HISTORY = [
  { app: "Sohbet", who: "İrem 🌻", text: "zeynep cevap ver lütfen", time: "07:12" },
  { app: "Sohbet", who: "Burak Hoca", text: "günaydın zeynep, 10'daki görüşme için dosyan hazır mı?", time: "07:05" },
  { app: "Kare", who: "Kare", text: "Gönderin 48 beğeni aldı", time: "00:50" },
  { app: "Sohbet", who: "Ozan", text: "özür dilerim", time: "00:41" },
  { app: "Kare", who: "Kare", text: "Gönderin paylaşıldı (web)", time: "00:21", ev: "farewell_post" },
  { app: "E-posta", who: "Kare Güvenlik", text: "Hesabınıza yeni bir cihazdan giriş yapıldı: Windows", time: "00:19", key: true, ev: "kare_login" },
  { app: "Sohbet", who: "Alp", text: "terasa çık. 5 dk konuşalım, sonra hepsini silerim. söz", time: "23:29", key: true, ev: "notif_deleted" },
  { app: "Telefon", who: "Gizli numara", text: "Cevapsız arama", time: "23:24" },
  { app: "Sohbet", who: "Alp", text: "aşağıdayım. gri araba. in", time: "23:18", key: true, ev: "notif_deleted" },
  { app: "Sohbet", who: "Alp", text: "son kez soruyorum", time: "22:58" },
  { app: "E-posta", who: "Gülay Sezgin", text: "Re: Etik Kurul görüşmesi", time: "22:40" },
  { app: "Sohbet", who: "Alp", text: "gidersen o fotoğraflar sabah herkeste olur…", time: "21:52" },
];

export const CONTACTS = [["Annem", "#C25B5B"], ["İrem 🌻", "#C9961B"], ["Ozan", "#5B7CC9"], ["Burak Hoca", "#4F8A6E"], ["Gülay Hoca", "#9B5D8C"], ["Pamuk Veteriner", "#6F7A66"]];

export const PAIRS = [
  [["receipt", "alp_threat"], "'Alp' parayı kendi adıyla almamış: alıcının baş harfleri B.Ö."],
  [["car_photo", "burak_car"], "23:21'de Zeynep'in kapısındaki gri araba Burak Öztürk'ün. Lab'da değilmiş."],
  [["kare_login", "farewell_post"], "Veda yazısı Zeynep'in telefonundan değil, Göztepe'deki bir Windows bilgisayardan, ölüm saatinden sonra paylaşılmış."],
  [["ozan_story", "ozan_angry"], "Ozan öfkeliydi ama gece yarısı Sabiha Gökçen'de vardiyadaydı."],
];

export const TIMELINE = [["3 Ara 23:30", "Adli tıp: ölüm saati 23:30 – 00:15", true], ["4 Ara 06:10", "Kapıcı cesedi iç avluda buluyor", false]];

export const TIPS = {
  p_car: "23:21. Zeynep pencereden aşağıdaki arabayı çekmiş. Plakayı oku; bu arabayı başka bir yerde gördün mü?",
  p_receipt: "Alıcının adı yıldızlı ama baş harfler duruyor.",
  p_lab: "Bölüm laboratuvarı, B Blok. Ortak bilgisayar.",
  notif: "23:18 ve 23:29: Alp'in sohbette sildiği iki mesaj.",
};

export const LIVE = [
  { id: "news1", kind: "news", after: 40, text: "Kadıköy'de 22 yaşındaki üniversite öğrencisi apartmanın iç avlusunda ölü bulundu. Polis intihar ihtimali üzerinde duruyor." },
  { id: "r_shoes", kind: "radio", after: 80, text: "Savcılık intihar diyor. Ayakkabıları terasta yan yana bulunmuş, 'kendi çıkarmış' diyorlar. Bana fazla düzenli geldi." },
  { id: "ozan1", kind: "msg", chat: "ozan", read: "ozan", after: 110, texts: ["irem aradı", "bu doğru değil di mi", "zeynep dün öyle demek istemedim"] },
  { id: "burak1", kind: "msg", chat: "burak", ev: "receipt", after: 140, texts: ["merhaba, telefon şu an emniyette mi acaba?", "ben bölümden burak öztürk. zeynep'in etik kurul dosyası bende, yardımcı olabilirim", "bir şey bulursanız önce bana da haber verirseniz sevinirim"] },
  { id: "r_login", kind: "radio", ev: "kare_login", text: "Kare'den giriş kaydını istedim. 00:19'daki giriş üniversite ağından, B Blok'tan. Psikoloji laboratuvarı orada." },
];

export const ACCUSE = {
  who: [
    { id: "ozan", label: "Ozan Yetkin" },
    { id: "irem", label: "İrem Aksu" },
    { id: "burak", label: "Burak Öztürk" },
    { id: "gulay", label: "Prof. Dr. Gülay Sezgin" },
    { id: "accident", label: "Kimse, Zeynep kendi canına kıydı" },
  ],
  why: [
    { id: "jealousy", label: "Kıskançlık, ayrılık" },
    { id: "report", label: "Şantajın ortaya çıkması: Zeynep onu ihbar edecekti" },
    { id: "reputation", label: "Bölümün itibarını korumak" },
    { id: "fight", label: "O akşamki kavga" },
  ],
  answer: { who: "burak", why: "report" },
  claims: [
    { text: "Alp diye birini tanımıyorum. Öğrencilerimle sadece ders için yazışırım, mesajlarım ortada.", ok: ["receipt"], reply: "B, Ö... İstanbul'da kaç tane B.Ö. var biliyor musunuz? Bu hiçbir şey kanıtlamaz." },
    { text: "O gece dokuzdan sabaha kadar laboratuvardaydım. Veri giriyordum. Hikâyem bile var.", ok: ["car_photo", "burak_car"], reply: "Arabam... Arabayı bazen arkadaşlara veriyorum. O gece kimde olduğunu... hatırlamıyorum." },
    { text: "Zeynep'in Etik Kurul'a gideceğinden haberim yoktu. Kimseyi şikâyet edeceğini bilmiyordum.", ok: ["ethics_mail"], reply: "Bilgiye eklenmiştim, evet. Her gelen e-postayı okuyacak halim yok." },
    { text: "O yazıyı Zeynep kendisi paylaştı. Son haftalarda çok kötüydü, herkes biliyordu. Ben onun hesabına hiç girmedim.", ok: ["kare_login", "burak_logout"], reply: "...Sadece telefonunu istedim. Ekran görüntülerini. Vermedi, geri çekildi, rüzgâr vardı. Ben lab'a döndüm. Hesap hâlâ açıktı. Bir yazı olursa kimse soru sormaz sandım." },
  ],
};

export const ENDING = {
  title: "Burak Öztürk öğlen 12:15'te tutuklandı.",
  paras: [
    "Her şey lab bilgisayarında açık kalan bir hesapla başlamıştı. Burak çıkış yapmadı. Zeynep'in fotoğraflarını, arkadaşlarını, ders saatlerini gördü. Sonra 'Alp' oldu.",
    "Zeynep ödemeyi kesip Etik Kurul'a gideceğini yazdığında Burak randevunun saatini zaten biliyordu: kendisi bilgiye eklenmişti. Gece Yeldeğirmeni'ne gitti, 'beş dakika konuşalım, sonra silerim' dedi. Terasta telefonu ve ekran görüntülerini istedi.",
    "Sonra Göztepe'ye döndü, açık kalan hesaptan veda yazısını paylaştı, 'Alp'i kapattı. Gece ikide 'sabaha kadar lab' diye hikâye attı. Sabah yedide Zeynep'e 'günaydın' yazdı.",
    "'Alp' hesabının arkasından altı öğrenci daha çıktı. Hiçbiri o güne kadar kimseye anlatamamıştı. Etik Kurul dosyasının ilk sayfasına İrem tek bir cümle yazdı: 'Korkmuyordu.'",
  ],
  art: "sea|Moda|dusk", credit: "Zeynep Kılıç, 2004 – 2026",
  motive: "Burak'ı buldun ama sebebi yanlış kurdun. Savunması bunu hemen kullandı: 'Hangi kıskançlık, hangi kavga? Delil nerede?'",
  weak: "Burak'ın ifadesindeki yalanları çürütemedin. Akşam serbest kaldı. 'Alp' bir hafta sonra yeni bir hesapla geri döndü.",
  wrong: {
    ozan: "Ozan gözaltına alındı. Ama havalimanının personel girişi onu 21:58'den sabah altıya kadar apronda gösteriyordu. Zeynep'e son yazdığı şey 'özür dilerim'di.",
    irem: "İrem o gece 22:51'de evdeydi; apartman kamerası ve annesi doğruladı. Zeynep'in son mesajını sabah yedide gördü. Bunu kendine hiç affetmedi.",
    gulay: "Gülay Sezgin o gece Ankara'daydı; sabahki ilk uçakta adı vardı. Zeynep'e önce 'bekle' demişti, evet. Ama sonunda yanında durmaya karar veren de oydu.",
    accident: "Dosya intihar olarak kapandı. 'Alp' hesabı iki hafta sonra başka bir öğrenciye yazmaya başladı.",
  },
};
