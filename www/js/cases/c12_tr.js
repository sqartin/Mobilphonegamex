// "Derin Mavi": 2. Sezon, 12. bölüm. Vaka verisi.

export const META = { title: 'Derin Mavi', place: 'Kaş, Antalya', season: 2 };

export const CASE = {
  id: 12,
  fileNo: '2027/0213',
  owner: 'Ozan Yalçın',
  tagline: "Dalış hocası Ozan Yalçın kırk metreye hava diye indi. Tüpte hava yoktu.",
  briefing: [
    "Dalış bilgisayarının son satırı: 10:27 · 38,4 m · ALARM: PO₂ YÜKSEK.",
    "Kaş, Kanyon dalış noktası. 13 Şubat. Ozan Yalçın, 36 yaşında, Derin Mavi Dalış'ın sahibi ve eğitmeni. Derin grubu 38 metreye indirdi, orada nöbet geçirdi. Müşterileri onu yüzeye çıkardı. Teknede öldü.",
    "Sırtındaki tüpün etiketinde \"HAVA %21\" yazıyor. Tüp bu sabah rakip merkezden alınmış.",
  ],
  radio: "Güneş, deniz, palmiyeler, ve bir ölü dalgıç. Liman başkanı kaza diyor. Ben önce tüpün kimden çıktığını öğrenmek istiyorum. Telefon teknedeki su geçirmez çantadaydı.",
  phone: "Teknedeki kuru çantada bulundu. Ekranında tuz izi, şarjı %58. Dört haneli PIN ile kilitli.",
  pinHints: ["Defne'nin ifadesini oku: dört rakam, derinlik ve süre. Bugünkü dalış kayda geçmedi.", "Son kayıtlı dalış: 38 m · 42 dk. PIN: 3842."],
  date: 'Cumartesi, 13 Şubat', dateShort: 'Cmt 13 Şub', clock: '13:30', battery: 58,
  rain: false, wifi: 'DerinMavi_Tekne', device: 'Nova 8',
  weather: { temp: '16°', place: 'Kaş, güneşli', city: 'Kaş', now: 'Güneşli · Deniz 17°', desc: 'Gün boyu açık, rüzgâr hafif', note: 'Bu sabah deniz sakin, Kanyon\'da akıntı bildirilmedi. Su altında görüş 25–30 metre.' },
  map: { street: 'Hükümet Cd.', water: 'Akdeniz' },
  lock: [
    ['Mert (2)', 'abi ben fethiyedeyim yemin ederim', '12:58'],
    ['Liman Başkanlığı', 'Kaza tutanağı için teknenizin kaptanı 15:00\'te başkanlıkta bulunmalıdır.', '12:10', 'sms'],
    ['Annem', 'Cevapsız arama', '11:52', 'phone'],
    ['Av. Zerrin Atay', 'Pazartesi haciz için memur 09:30\'da Ak Dalış\'ta', '09:15', 'mail'],
  ],
  question: "Ozan Yalçın'ın ölümünden kim sorumlu?",
  room: 'Sorgu odası · Kaş Emniyet · 16:10',
  victim: {
    name: 'Ozan Yalçın', age: 36, job: 'Dalış eğitmeni, Derin Mavi Dalış\'ın sahibi',
    facts: [
      ['Bulunduğu', '13 Şubat 10:40, Derin Mavi teknesi, Kanyon dalış noktası'],
      ['Dalış bilgisayarı', 'Son kayıtlı dalış (12 Şubat, Büyük Çakıl): 38 m · 42 dk. Bugünkü dalış kayda geçmeden yarıda kesildi.'],
      ['Ortağı Defne\'nin ifadesi', '"Telefon şifresini her dalıştan sonra değiştirirdi: son dalışın derinliği ve süresi, dört rakam. Bir çeşit uğur."'],
      ['Sırtındaki tüp', 'Seri no AK-117, etiket: "HAVA %21"'],
    ],
    reportTitle: 'Adli tıp ve dalış bilirkişisi ön raporu',
    coroner: "Ölüm nedeni boğulma. Dilde ısırık izi var: su altında nöbet geçirmiş. AK-117 seri numaralı tüp incelendi: içinde %50 oksijen. Etiket hava diyor. 38 metrede bu karışım birkaç dakikada oksijen zehirlenmesi ve nöbet yapar. Derin Mavi'de nitrox dolum ünitesi yok; Kaş'ta tek nitrox istasyonu Ak Dalış'ta.",
    pin: '3842', lockType: 'pin',
  },
  suspects: [
    { id: 'defne', name: 'Defne Ilgın', role: 'Ortağı ve eski sevgilisi, eğitmen', note: 'Dün ortaklık yüzünden kavga etmişler. Sözleşmeye göre Ozan ölürse payı ona geçiyor.', color: '#2E8FA8' },
    { id: 'rifat', name: 'Rıfat Çelebi', role: 'Teknenin kaptanı', note: 'Ozan onu geçen ay içkiden kovmuştu. "Denizde görüşürüz" demiş. Bu sabah tüpleri tekneye o yükledi.', color: '#7E6A4A' },
    { id: 'mert', name: 'Mert Yılmaz', role: 'Ak Dalış\'ta çırak, Ozan\'ın eski öğrencisi', note: 'Ak Dalış\'ın dolum defterinde tüpü dolduran olarak onun imzası var.', color: '#C9961B' },
    { id: 'tuncay', name: 'Tuncay Ak', role: 'Rakip merkez Ak Dalış\'ın sahibi', note: 'Ozan\'ın tüplerini onun merkezi doldurdu. Cuma akşamı saat sekizden sonra Çukurbağ\'daki evinde olduğunu söylüyor.', color: '#B5463A' },
  ],
};

export const EVIDENCE = {
  tuncay_warn:    { title: 'Tuncay: "o şikayeti geri çek. kaş küçük yer"', time: '10 Şub 18:20', note: 'Ozan federasyona Ak Dalış\'ı şikâyet etmiş. Tuncay hoşnut değil.', app: 'Sohbet' },
  fill_order:     { title: 'Ozan: "yarın kanyon, 40 metre. 4 tane hava"', time: '12 Şub 15:30', note: 'Tuncay hangi tüplerle ne kadar derine inileceğini biliyordu.', app: 'Sohbet', key: true },
  tuncay_story:   { title: 'Tuncay\'ın hikâyesi: "gece mesaisi", 23:10', time: '12 Şub 23:10', note: 'Evde olduğunu söylediği saatte Ak Dalış\'ta, nitrox panelinin önünde.', app: 'Kare', key: true },
  tank_photo:     { title: 'AK-117: "HAVA %21", dolum M.Y. 22:40', time: '13 Şub 07:05', note: 'Ozan tüpleri Ak Dalış\'ın önünde fotoğraflamış. Sırtındaki tüp aynı: AK-117. Tüp teknede değiştirilmemiş.', app: 'Galeri', key: true },
  mert_find:      { title: 'Mert\'in konumu: Fethiye, cumadan beri', time: '12 Şub 21:30', note: 'Mert dün 21:30\'dan bu yana Fethiye\'de. 22:40\'ta Kaş\'ta tüp dolduramaz.', app: 'Bul', alibi: 'mert' },
  tuncay_deleted: { title: 'Tuncay\'ın silinen mesajı: "bugün derine inme bence"', time: '13 Şub 07:10', note: 'Tüpler teslim edildikten dört dakika sonra yazılmış, hemen silinmiş. Deniz o sabah sakindi.', app: 'Ayarlar', key: true },
  icra_mail:      { title: 'Avukat: Tuncay\'ın teknesine pazartesi haciz', time: '11 Şub 16:45', note: 'Tuncay Ozan\'a 600.000 TL borçlu. Haciz 15 Şubat\'ta.', app: 'E-posta', key: true },
  tssf_mail:      { title: 'Federasyon: Ak Dalış disiplin kurulu 16 Şubat', time: '9 Şub 11:00', note: 'Tuncay\'ın eğitmen ve "nitrox gaz karıştırıcı" belgeleri incelenecek. Tanık: Ozan.', app: 'E-posta', key: true },
  no_nitrox:      { title: 'Not: "derin mavi\'de nitrox yok" ve dolum listesi', time: '13 Şub 07:06', note: 'Ozan her Ak Dalış dolumunu seri numarasıyla not ediyordu. Kendi merkezinde nitrox yapılamıyordu.', app: 'Notlar', key: true },
  analyzer_msg:   { title: 'Ozan: "analizörün pili bitmiş, hava zaten"', time: '13 Şub 07:20', note: 'O sabah tüpleri ölçmedi.', app: 'Sohbet' },
  defne_fight:    { title: 'Defne: "ya payımı al ya avukata gidiyorum"', time: '12 Şub 21:05', note: 'Ortaklık bitmek üzereydi.', app: 'Sohbet' },
  defne_contract: { title: 'Ortaklık sözleşmesi: ölüm halinde pay ortağa geçer', time: '12 Şub 21:40', note: 'Defne\'nin bir sebebi var gibi. Ama o 18 metrede, başka grupla dalıyordu.', app: 'E-posta' },
  rifat_threat:   { title: 'Rıfat: "denizde görüşürüz ozan bey"', time: '20 Oca 23:48', note: 'Kovulduğu gece yazmış. Bu sabah tekrar işe çağrılmış.', app: 'Sohbet' },
  tanks_loaded:   { title: 'Rıfat: "tüpleri yükledim, 4 ak dalış 2 bizim"', time: '13 Şub 07:32', note: 'Tüpler sabah tekneye bu şekilde girdi.', app: 'Sohbet' },
};

export const HINTS = [
  "PIN dört haneli. Kurban bilgilerinde dalış bilgisayarının son kaydı ve Defne'nin ifadesi var.",
  "Adli tıp: tüpte %50 oksijen. Kaş'ta nitrox dolduran tek yer neresi?",
  "Galerideki tüp fotoğrafını aç, Bilgi'ye bak. Seri numarası ve dolum saati yazıyor. Kurban bilgilerindeki seri numarasıyla karşılaştır.",
  "Dolum defterinde M.Y. imzası var. Mert o saatte neredeydi? Bul uygulamasına bak.",
  "Kare'deki hikâyelerin altındaki küçük yazıları oku. Cuma gece 23:10.",
  "Tuncay'ın sohbetinde silinen bir mesaj var. Ayarlar > Bildirimler > Bildirim geçmişi.",
  "E-postalar: pazartesi ve salı Tuncay'ı ne bekliyordu?",
];

export const CHATS = [
  {
    id: 'tuncay', name: 'Tuncay Ak · Ak Dalış', initials: 'TA', color: '#B5463A', last: '07:10', unread: 0,
    status: 'son görülme 12:41',
    days: [
      { day: '10 Şubat', msgs: [
        ['them', 'ozan abi o şikayeti geri çek. kaş küçük yer, hepimiz aynı denizdeyiz', '18:20', { ev: 'tuncay_warn' }],
        ['me', 'çekmem tuncay. o kompresörden çıkan havayla biri ölecek', '18:31'],
        ['them', 'sen bilirsin', '18:33'],
      ]},
      { day: '12 Şubat', msgs: [
        ['me', 'kompresör yattı, parça 2 hafta. yarın kanyon, 40 metre. 4 tane hava lazım, 200 bar', '15:30', { ev: 'fill_order' }],
        ['me', 'parasını peşin veririm. borcundan düşmem merak etme 😏', '15:31'],
        ['them', 'tamam abi. akşam mert doldurur, sabah 7de kapıda', '15:41'],
        ['them', 'tüpler hazır 👍', '23:14'],
      ]},
      { day: '13 Şubat', msgs: [
        ['me', 'aldım 👍 parası kasada', '07:06'],
        ['them', 'Bu mesaj silindi', '07:10', { deleted: true }],
      ]},
    ],
  },
  {
    id: 'defne', name: 'Defne', initials: 'D', color: '#2E8FA8', last: '07:24', unread: 0,
    status: 'son görülme 12:20',
    days: [
      { day: '12 Şubat', msgs: [
        ['them', 'ozan seninle bu işi yürütemiyorum', '20:58'],
        ['them', 'ya payımı al ya avukata gidiyorum. sözleşmeyi de attım bak', '21:05', { ev: 'defne_fight' }],
        ['me', 'tamam. pazartesi oturalım. bağırmadan', '21:20'],
        ['them', 'yarın kanyona yine de geliyorum. sığ grup bende', '21:22'],
      ]},
      { day: '13 Şubat', msgs: [
        ['me', 'analizörün pili bitmiş', '07:20', { ev: 'analyzer_msg' }],
        ['me', 'hava zaten, ölçmeye gerek yok', '07:20'],
        ['them', 'yedek pil çekmecede', '07:22'],
        ['me', 'geç kaldık boşver. 8:30 iskele', '07:24'],
      ]},
    ],
  },
  {
    id: 'ekip', name: 'Derin Mavi Ekip 🌊', initials: 'DM', color: '#1E6FA8', last: '09:41', unread: 0, group: true,
    status: 'Defne, Rıfat Kaptan, Sen',
    days: [
      { day: '13 Şubat', msgs: [
        ['Rıfat Kaptan', 'tüpleri yükledim. 4 ak dalış 2 bizim', '07:32', { ev: 'tanks_loaded' }],
        ['Rıfat Kaptan', 'ak dalışınkiler sarı bantlı, karışmasın', '07:33'],
        ['Defne', 'ben sığ grupla 18 metre, iki kişi', '08:10'],
        ['me', 'derin grup ben, cem ve lale. kırk metre, 20 dk dip', '08:12'],
        ['Rıfat Kaptan', 'kanyondayız. deniz yağ gibi', '09:41'],
      ]},
    ],
  },
  {
    id: 'mert', name: 'Mert', initials: 'M', color: '#C9961B', last: '12:58', unread: 2,
    status: 'son görülme 12:59',
    days: [
      { day: '12 Şubat', msgs: [
        ['them', 'abi hafta sonu fethiyedeyim, kardeşimin konseri var', '19:02'],
        ['them', 'tuncay abi kızdı ama izin aldım 😅', '19:02'],
        ['me', 'iyi eğlen. pazartesi federasyona gelirsen gel, zorlamam', '19:30'],
        ['them', 'gelcem abi. doğruyu söyleyecem', '19:31'],
      ]},
      { day: '13 Şubat', msgs: [
        ['them', 'abi', '12:57'],
        ['them', 'abi ben fethiyedeyim yemin ederim', '12:58'],
      ]},
    ],
  },
  {
    id: 'rifat', name: 'Rıfat Kaptan', initials: 'R', color: '#7E6A4A', last: '18:05', unread: 0,
    status: 'son görülme 10:52',
    days: [
      { day: '20 Ocak', msgs: [
        ['me', 'rıfat abi kusura bakma. tekneye içkili gelemezsin, bitti', '22:10'],
        ['them', 'yirmi yıl denizdeyim ben', '23:40'],
        ['them', 'denizde görüşürüz ozan bey', '23:48', { ev: 'rifat_threat' }],
      ]},
      { day: '12 Şubat', msgs: [
        ['me', 'yarın kaptan lazım. son şans abi, içki yok', '17:50'],
        ['them', 'sağol reis. ağzıma sürmedim iki haftadır', '18:05'],
      ]},
    ],
  },
  {
    id: 'anne', name: 'Annem', initials: 'A', color: '#B85B5B', last: '22:02', unread: 0,
    status: 'son görülme 11:52',
    days: [
      { day: '12 Şubat', msgs: [
        ['them', 'oğlum yarın dalış var mı? dikkat et', '21:58'],
        ['me', 'kanyon anne. bin kere indim. öpüyorum', '22:02'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Mert', type: 'missed', time: '12:55', day: 'Bugün' },
  { name: 'Annem', type: 'missed', time: '11:52', day: 'Bugün' },
  { name: 'Tuncay Ak · Ak Dalış', type: 'out', time: '07:01', day: 'Bugün', dur: '1 dk' },
  { name: 'Annem', type: 'out', time: '22:03', day: 'Dün', dur: '4 dk' },
  { name: 'Av. Zerrin Atay', type: 'in', time: '16:40', day: '11 Şub', dur: '8 dk' },
];

export const MAILS = [
  {
    id: 'm0', from: 'Av. Zerrin Atay', addr: 'zerrin@atayhukuk.com', subject: 'Pazartesi', time: '09:15', date: '13 Şub', unread: true,
    body: ['Ozan Bey, pazartesi haciz için memur 09:30\'da Ak Dalış\'ta. Tuncay Bey dün akşam beni aradı, "Ozan\'la konuşacağım, vazgeçer" dedi. Vazgeçmiyorsunuz, değil mi? Haber bekliyorum.', 'Av. Zerrin Atay'],
  },
  {
    id: 'm1', from: 'Av. Zerrin Atay', addr: 'zerrin@atayhukuk.com', subject: 'Tuncay Ak icra dosyası · haciz tarihi', time: '16:45', date: '11 Şub', unread: false, ev: 'icra_mail',
    body: [
      'Ozan Bey merhaba,',
      'Tuncay Ak aleyhine başlattığımız 600.000 TL\'lik icra takibi kesinleşti. Haciz memuru 15 Şubat Pazartesi saat 09:30\'da Ak Dalış\'ta olacak.',
      'Borçlunun adına kayıtlı "Ak Yıldız" teknesi ve dolum istasyonu haczedilecek. Takipten vazgeçmek isterseniz pazar akşamına kadar bana yazmanız yeterli.',
      'Av. Zerrin Atay',
    ],
  },
  {
    id: 'm2', from: 'TSSF Disiplin Kurulu', addr: 'disiplin@tssf.gov.tr', subject: 'Şikâyetiniz · Ak Dalış Merkezi', time: '11:00', date: '9 Şub', unread: false, ev: 'tssf_mail',
    body: [
      'Sayın Ozan Yalçın,',
      'Ak Dalış Merkezi hakkındaki şikâyetiniz (kompresör hava kalitesi, belgesiz eğitmen çalıştırma) 16 Şubat 2027 Salı günü saat 10:00\'da disiplin kurulunda görüşülecektir.',
      'Merkez sorumlusu Tuncay Ak\'ın 3 Yıldız Eğitmen ve Nitrox Gaz Karıştırıcı (Gas Blender) belgeleri incelenecek, merkezin faaliyet izni askıya alınabilecektir.',
      'Tanık olarak dinlenmek üzere hazır bulunmanızı rica ederiz.',
    ],
  },
  {
    id: 'm3', from: 'Defne Ilgın', addr: 'defne@derinmavi.com', subject: 'sözleşme', time: '21:40', date: '12 Şub', unread: false, ev: 'defne_contract',
    body: [
      'madde 9\'u oku lütfen.',
      '"Ortaklardan birinin ölümü halinde payı mirasçılarına değil, diğer ortağa geçer; ortak mirasçılara payın değerini beş yıl içinde öder."',
      'bunu sen yazdırmıştın. ben artık bu sözleşmenin içinde olmak istemiyorum ozan. pazartesi.',
    ],
  },
  {
    id: 'm4', from: 'Akdeniz Kompresör', addr: 'servis@akdenizkompresor.com', subject: 'Arıza kaydı #4471', time: '10:12', date: '11 Şub', unread: false,
    body: ['Kompresörünüzün piston grubu sipariş edilmiştir. Tahmini teslim: 2 hafta.'],
  },
];

export const SMS = [
  { from: 'LIMAN BSK', text: 'Kaza tutanağı için teknenizin kaptanı 15:00\'te başkanlıkta bulunmalıdır.', time: '13 Şub 12:10' },
  { from: 'Banka', text: 'Hesabınızdan 2.400,00 TL nakit çekildi. KAŞ MERKEZ ATM', time: '13 Şub 06:52' },
  { from: 'Turkcell', text: 'Haftalık 10 GB paketiniz tanımlandı.', time: '8 Şub' },
];

export const NOTES = [
  { id: 'n1', title: 'ak dalış dolumları (şikayet için)', date: '13 Şub 07:06', ev: 'no_nitrox',
    body: 'derin mavi\'de nitrox yok. hiç olmadı. sadece hava.\nkompresör yatık, mecburen ak dalış.\nher dolumu fotoğrafla, seri no yaz.\n\n13.02 · AK-114 / AK-115 / AK-116 / AK-117\netiket: HAVA %21 · dolum M.Y. 12.02 22:40\nsarı bant' },
  { id: 'n2', title: 'kanyon 13.02', date: '12 Şub 22:30', body: 'derin: ben + cem + lale · 40 m · dip 20 dk\nsığ: defne + 2 · 18 m\nkaptan rıfat (son şans)\ndönüş 11:30' },
  { id: 'n3', title: 'pazartesi', date: '12 Şub 21:25', body: '09:30 haciz (zerrin hanım)\ndefne ile oturmak\nsalı 10:00 federasyon\nmert gelecek mi?' },
];

export const PHOTOS = [
  { id: 'p_tank', art: 'bottle|AK-117 · HAVA %21·dolum M.Y. 12.02 22:40', date: '13 Şub 2027', time: '07:05', file: 'IMG_20270213_070512.jpg', cam: 'Arka kamera', size: '2,8 MB', loc: 'Ak Dalış önü, Kaş Limanı', ev: 'tank_photo' },
  { id: 'p_boat', art: 'boat|DERİN MAVİ|day', date: '13 Şub 2027', time: '08:31', file: 'IMG_20270213_083110.jpg', cam: 'Arka kamera', size: '3,6 MB', loc: 'Kaş Limanı' },
  { id: 'p_canyon', art: 'sea|KANYON · 13.02|day', date: '13 Şub 2027', time: '09:44', file: 'IMG_20270213_094402.jpg', cam: 'Arka kamera', size: '3,2 MB', loc: 'Kanyon dalış noktası, Kaş' },
  { id: 'p_log', art: 'doc|DALIŞ KAYDI · 12.02 · 38 m · 42 dk|day', date: '12 Şub 2027', time: '14:20', file: 'IMG_20270212_142001.jpg', cam: 'Arka kamera', size: '2,1 MB', loc: 'Büyük Çakıl, Kaş' },
  { id: 'p_shop', art: 'shop|AK DALIŞ|day|#B5463A', date: '10 Şub 2027', time: '12:15', file: 'IMG_20270210_121500.jpg', cam: 'Arka kamera', size: '2,9 MB', loc: 'Kaş Limanı' },
  { id: 'p_mum', art: 'portrait|annemle|dusk|#B85B5B', date: '1 Oca 2027', time: '17:40', file: 'IMG_20270101_174011.jpg', cam: 'Ön kamera', size: '2,3 MB', loc: 'Kaş' },
];

export const CONTACTS = [['Annem', '#B85B5B'], ['Defne', '#2E8FA8'], ['Mert', '#C9961B'], ['Rıfat Kaptan', '#7E6A4A'], ['Tuncay Ak · Ak Dalış', '#B5463A'], ['Av. Zerrin Atay', '#5B5B9B']];

export const KARE = {
  me: { user: 'ozan.derinmavi', name: 'Ozan Yalçın', bio: 'TSSF 3★ eğitmen · Derin Mavi Dalış · Kaş\nyavaş in, yavaş çık', posts: 421, followers: '6.120', following: 380 },
  stories: [
    { user: 'tuncay.akdalis', color: '#B5463A', art: 'shop|AK DALIŞ · NITROX|night|#1E6FA8', time: '14 sa', caption: 'gece mesaisi 🌙 yarın yoğun gün', meta: 'Ak Dalış, Kaş · 23:10', ev: 'tuncay_story' },
    { user: 'defne.ilgin', color: '#2E8FA8', art: 'sea||day', time: '5 sa', caption: 'bugün kanyon 💙', meta: 'Kaş Limanı · 08:40' },
    { user: 'mert.ylmz', color: '#C9961B', art: 'party|FETHİYE|night', time: '15 sa', caption: 'kardeşimin konseri 🎸', meta: 'Paspatur, Fethiye · 22:38' },
  ],
  feed: [
    { user: 'ozan.derinmavi', color: '#1E6FA8', art: 'sea|KANYON · 40 m|day', loc: 'Kanyon, Kaş', likes: '602', caption: 'kanyonun dibinde ışık başka. derin dalışlar haftaya devam.', time: '1 hafta önce', comments: [['tuncay.akdalis', 'yavaş abi 😄'], ['defne.ilgin', '💙']] },
    { user: 'tuncay.akdalis', color: '#B5463A', art: 'shop|AK DALIŞ|day|#B5463A', loc: 'Kaş', likes: '214', caption: 'Kaş\'ın tek nitrox istasyonu. 20 yıldır aynı denizdeyiz 🤿', time: '3 hafta önce', comments: [['ozan.derinmavi', 'aynı deniz, farklı kompresör']] },
  ],
  myGrid: ['sea|KANYON|day', 'boat|DERİN MAVİ|day', 'sea||dusk', 'group|AÇIK SU KURSU|day', 'sea||day', 'portrait|defne|day|#2E8FA8', 'boat||dusk', 'sea|BÜYÜK ÇAKIL|day', 'street|KAŞ|night'],
};

export const FIND = [
  { name: 'Mert Yılmaz', color: '#C9961B', place: 'Paspatur, Fethiye', time: 'Son konum 13:12', status: 'Dün 21:30\'dan beri bu bölgede', x: 0.18, y: 0.30, ev: 'mert_find' },
  { name: 'Defne', color: '#2E8FA8', place: 'Kaş Emniyet Müdürlüğü', time: 'Şimdi', status: 'Paylaşıyor', x: 0.62, y: 0.55 },
  { name: 'Rıfat Kaptan', color: '#7E6A4A', place: 'Kaş Limanı, Derin Mavi teknesi', time: 'Şimdi', status: 'Paylaşıyor', x: 0.70, y: 0.70 },
];

export const NOTIF_HISTORY = [
  { app: 'Sohbet', who: 'Mert', text: 'abi ben fethiyedeyim yemin ederim', time: '12:58' },
  { app: 'Mesajlar', who: 'LIMAN BSK', text: 'Kaza tutanağı için teknenizin kaptanı 15:00\'te başkanlıkta bulunmalıdır.', time: '12:10' },
  { app: 'Sohbet', who: 'Derin Mavi Ekip 🌊', text: 'Rıfat Kaptan: kanyondayız. deniz yağ gibi', time: '09:41' },
  { app: 'Sohbet', who: 'Derin Mavi Ekip 🌊', text: 'Rıfat Kaptan: tüpleri yükledim. 4 ak dalış 2 bizim', time: '07:32' },
  { app: 'Sohbet', who: 'Tuncay Ak · Ak Dalış', text: 'abi bugün derine inme bence. akıntı var diyorlar', time: '07:10', key: true, ev: 'tuncay_deleted' },
  { app: 'Sohbet', who: 'Tuncay Ak · Ak Dalış', text: 'tüpler hazır 👍', time: '23:14' },
  { app: 'Kare', who: 'tuncay.akdalis', text: 'bir hikâye paylaştı', time: '23:10' },
];

export const PAIRS = [
  [['tank_photo', 'mert_find'], 'Dolum defterinde 22:40\'ta "M.Y." imzası var. Mert o saatte Fethiye\'deydi.'],
  [['tuncay_story', 'tank_photo'], 'Tuncay 23:10\'da Ak Dalış\'ta, nitrox panelinin önünde. AK-117 yarım saat önce "dolmuş".'],
  [['fill_order', 'tuncay_deleted'], 'Tuncay derinliği biliyordu. Tüpleri teslim edince "derine inme" yazıp silmiş.'],
  [['icra_mail', 'tssf_mail'], 'Pazartesi teknesi haczedilecek, salı belgesi incelenecekti. İkisinde de karşısında Ozan vardı.'],
];

export const TIMELINE = [
  ['12 Şub 22:40', 'Dolum defteri: AK-117 dolduruldu, imza "M.Y."', false],
  ['13 Şub 07:05', 'Ozan tüpleri Ak Dalış\'ın önünden alıyor', false],
  ['13 Şub 10:27', 'Ozan 38 metrede nöbet geçiriyor', true],
];

export const TIPS = {
  p_tank: 'Ozan bu tüpleri neden fotoğraflamış? Notlar\'da cevabı var. Seri numarasına dikkat.',
  p_log: 'Dünkü dalışın kaydı. Defne\'nin ifadesini hatırla.',
  notif: '07:10: Tuncay\'ın sohbetinde silinen mesaj bu. Hava durumuna bak: o sabah akıntı var mıydı?',
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 30, title: 'Kaş Gündem', text: 'Kaş\'ta dalış kazası: Derin Mavi Dalış\'ın sahibi eğitmen Ozan Yalçın Kanyon mevkiinde hayatını kaybetti.' },
  { id: 'defne1', kind: 'msg', chat: 'defne', after: 80, texts: ['telefonun bende değil biliyorum', 'ama yazmadan duramıyorum', 'pili değiştirseydin ozan. çekmecedeydi.'] },
  { id: 'r_gas', kind: 'radio', ev: 'tank_photo', text: 'Tüp analizi geldi: AK-117\'de yüzde elli oksijen. Etikette hava yazıyor. Kırk metrede bu bir dalgıcı nöbete sokar. Kim doldurdu bunu?' },
  { id: 'mert1', kind: 'msg', chat: 'mert', read: 'mert', after: 60, texts: ['abi tuncay abi aradı', 'defterde benim imzam var diyo, polise de öyle söyleyecekmiş', 'ben dün gece tüp doldurmadım abi. fethiyedeydim. herkes gördü'] },
  { id: 'r_mert', kind: 'radio', ev: 'mert_find', text: 'Mert\'in konser görüntülerini Fethiye\'den gönderdiler. 22:40\'ta sahnenin önünde. Defterdeki imzayı başkası atmış.' },
];

export const ACCUSE = {
  who: [
    { id: 'defne', label: 'Defne Ilgın' },
    { id: 'rifat', label: 'Rıfat Çelebi' },
    { id: 'mert', label: 'Mert Yılmaz' },
    { id: 'tuncay', label: 'Tuncay Ak' },
    { id: 'accident', label: 'Kimse, dalış kazası' },
  ],
  why: [
    { id: 'debt', label: 'Borç ve kaybedilecek dalış ruhsatı' },
    { id: 'partner', label: 'Ortaklık payı' },
    { id: 'revenge', label: 'İşten kovulmanın intikamı' },
    { id: 'clients', label: 'Müşteri rekabeti' },
  ],
  answer: { who: 'tuncay', why: 'debt' },
  claims: [
    { text: 'Cuma akşamı sekizden sonra Çukurbağ\'daki evimdeydim, merkeze hiç uğramadım. Tüpleri Mert doldurdu, defterde imzası var.', ok: ['tuncay_story', 'mert_find'], reply: 'Hikâye... eski bir video olabilir. Peki, imzayı ben attım. Mert yokken ben doldururum, defter onun adına tutulur, adet öyle.' },
    { text: 'Ozan o gün ne kadar derine ineceğini bana söylemedi. Hava istedi, hava verdim.', ok: ['fill_order', 'tuncay_deleted'], reply: 'Kırk metre yazmış, evet. Kanyon\'da herkes kırka iner. "Derine inme" dedim çünkü... akıntı var diye duymuştum.' },
    { text: 'Belki tüpü teknede değiştirdiler. Kaptanına sorun, ortağına sorun. Benim merkezimden çıkan tüp sağlamdı.', ok: ['tank_photo', 'no_nitrox'], reply: '...AK-117. Aynı seri. Ozan her şeyi fotoğraflardı, unutmuşum.' },
    { text: 'Nitrox karışımından anlamam, onu çırak yapar. Ozan\'la da aram iyiydi, borç dediğiniz şey arkadaş arasında.', ok: ['tssf_mail', 'icra_mail'], reply: 'Pazartesi teknemi alacaklardı. Salı belgemi. Yirmi yıl... Öldürmek istemedim. Analiz eder sandım. Ozan her tüpü ölçerdi, hep ölçerdi. O sabah ölçmedi.' },
  ],
};

export const ENDING = {
  title: "Tuncay Ak akşam 18:05'te tutuklandı.",
  paras: [
    'Cuma gecesi Mert Fethiye\'deyken Ak Dalış\'ın kapısını kendisi açtı. Dört tüpten birini, AK-117\'yi, yüzde elli nitroxla doldurdu. Etikete "HAVA %21" yazdı, deftere Mert\'in baş harflerini attı. Sonra bir hikâye paylaştı. Alışkanlıktan.',
    'Bir şans bıraktığına inandı: Ozan dikkatli bir dalgıçtı, her tüpü ölçerdi. O sabah analizörün pili bitmişti. Tuncay tüpleri teslim ettikten dört dakika sonra "derine inme" yazdı, sonra sildi.',
    'Mert pazartesi federasyona gitti ve her şeyi anlattı. Ak Dalış\'ın izni o hafta iptal edildi. Defne, Derin Mavi\'yi kapatmadı; teknenin kıç aynasına küçük harflerle bir yazı ekletti: "yavaş in, yavaş çık".',
  ],
  art: 'boat|DERİN MAVİ|dusk', credit: 'Kaş Limanı · 13 Şubat 2027',
  motive: "Tuncay'ı doğru buldun ama sebebi yanlış kurdun. Avukatı rekabet iddiasını bir saatte dağıttı; haciz ve federasyon dosyası hiç konuşulmadı.",
  weak: "Tuncay'ın ifadesindeki yalanları çürütemedin. \"Çırak doldurdu\" dedi, defterdeki imza da onu destekledi.",
  wrong: {
    defne: "Defne Ilgın 18 metrede, başka bir grupla dalıyordu. Ozan'ı yüzeye çıkarmaya yardım eden de oydu. Sözleşme bir sebep gibi görünüyordu, ama tüpe dokunmamıştı.",
    rifat: "Rıfat Kaptan tüpleri tekneye yükledi, o kadar. Sırttaki tüp, Ozan'ın sabah 07:05'te Ak Dalış'ın önünde fotoğrafladığı tüpün ta kendisiydi.",
    mert: "Mert Yılmaz o gece Fethiye'de, kardeşinin konserindeydi. Defterdeki imza onun değildi. Gözaltında geçirdiği gece, ertesi gün federasyonda anlatacaklarını değiştirmedi.",
    accident: "Dosya dalış kazası diye kapandı. Ak Dalış pazartesi sabahı haciz memurunu karşılamadı: Ozan'ın alacağı mirasçılarına kaldı ve takip düştü.",
  },
};
