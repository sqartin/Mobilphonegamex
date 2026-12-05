// "Kırmızı Dosya": 1. Sezon finali. Vaka verisi.

export const META = { title: 'Kırmızı Dosya', place: 'Ataşehir, İstanbul', season: 1 };

export const CASE = {
  id: 10,
  fileNo: '2026/1218',
  owner: 'Selda Yurt',
  tagline: "Gazeteci Selda Yurt yokuşta frensiz kaldı. Haberi iki saat sonra yayınlanacaktı.",
  briefing: [
    "18 Aralık, 08:19. Ataşehir, Kayışdağı Caddesi yokuşunun dibi. Yol kuru, hava açık.",
    "Selda Yurt, 41 yaşında, araştırmacı gazeteci. Beyaz Egea'sı kavşakta bir kamyonun dorsesine girdi. Asfaltta tek bir fren izi yok.",
    "Saat 09:00'da savcılığa bir dosya teslim edecekti. Dosya arabada yoktu. Telefonu torpidonun altında bulundu.",
  ],
  radio: "Sigorta şirketi şimdiden \"bakımsız araç\" diyor. Ben öyle düşünmüyorum. Telefonu aç, Selda'nın son gecesini bana anlat.",
  phone: "Torpidonun altına sıkışmış. Ekranı çatlak, şarjı %23. Altı haneli PIN ile kilitli.",
  pinHints: ["Altı hane. Kızının doğum günü dört hane eder; başka bir numara lazım. Cüzdandaki kartın arkasına bak.", "Basın kartı no: BK-2201-591207. Kartın arkasında \"son 6\" yazıyor: 591207."],
  date: 'Cuma, 18 Aralık', dateShort: 'Cum 18 Ara', clock: '09:52', battery: 23,
  rain: false, wifi: 'Mimoza_B14', device: 'Nova 7',
  weather: { temp: '5°', place: 'Ataşehir, açık', city: 'Ataşehir', now: 'Açık · Hissedilen 2°', desc: 'Gün boyu açık, rüzgâr hafif', note: "Dün gece ve bu sabah yağış yok. 08:00'de yollar kuruydu, buzlanma bildirilmedi." },
  map: { street: 'Kayışdağı Cd.', water: 'Ataşehir Göleti' },
  lock: [
    ['Ada 🌻 (2)', 'annee bugün beni kim alcak', '09:31'],
    ['Bülent Arca (3)', 'selda neredesin 10:00 yayın', '09:12'],
    ['Mimoza B Blok (7)', 'Gökhan: dün gece otoparktaki adamı tanıyan oldu mu', '08:47'],
    ['0532 400 77 07', 'Cevapsız arama', '08:24', 'phone'],
  ],
  question: "Selda Yurt'un ölümünden kim sorumlu?",
  room: 'Sorgu odası · Ataşehir Emniyet · 12:40',
  victim: {
    name: 'Selda Yurt', age: 41, job: 'Araştırmacı gazeteci, Kent Gündem',
    facts: [
      ['Adres', 'Mimoza Sitesi B Blok D:14, Ataşehir'],
      ['Kaza', '18 Aralık 08:19, Kayışdağı Cd. yokuşu, İçerenköy kavşağı'],
      ['Aracı', 'Beyaz Fiat Egea, 34 SYR 418. Site otoparkında, açıkta duruyordu'],
      ['Kızı', 'Ada Yurt, doğum tarihi 27.04.2015'],
      ['Cüzdanında', 'Basın kartı, no: BK-2201-591207. Kartın arkasında tükenmez kalemle: "son 6"'],
    ],
    reportTitle: 'Adli tıp ve trafik bilirkişisi ön raporu',
    coroner: "Ölüm 08:19'daki çarpışmada, anında. Fren izi yok. Sol ön fren hortumunda düzgün kenarlı, yarıya kadar inen bir kesik var: aşınma değil. Sıvı saatlerce damla damla kaçmış. Bilirkişiye göre hortum kazadan en az altı saat önce kesilmiş.",
    pin: '591207', lockType: 'pin',
  },
  suspects: [
    { id: 'haldun', name: 'Haldun Ercan', role: "Müteahhit, Ercan Yapı'nın sahibi", note: 'Selda\'nın haberinin baş hedefi. Bir gün önce "herkesi yakarım" diye yazmış, avukatı ihtarname çekmiş.', color: '#B5743A' },
    { id: 'bulent', name: 'Bülent Arca', role: 'Kent Gündem genel yayın yönetmeni', note: 'Haberi yayınlamak istemiyordu. Dün gece ofiste bağırıştıklarını bütün servis duymuş.', color: '#5B7CC9' },
    { id: 'sadik', name: 'Sadık Önal', role: 'Oto tamircisi', note: 'Üç gün önce Selda\'nın arabasının frenlerini yeniledi. Sigorta şirketi "işçilik hatası" diyor.', color: '#7E8A74' },
    { id: 'kenan', name: 'Kenan Uslu', role: 'Ataşehir Belediyesi imar müdürü', note: "Selda'nın ölmeden önceki gün röportaj yaptığı yetkili. Ruhsatların kendinden önceki dönemde verildiğini, o gece Göztepe'deki evinde olduğunu söylüyor.", color: '#8A5A80' },
  ],
};

export const EVIDENCE = {
  haldun_threat:   { title: 'Haldun: "bu haber çıkarsa herkesi yakarım"', time: '17 Ara 09:41', note: 'Açık bir tehdit. Ama "herkes" kim?', app: 'Sohbet' },
  sedat_mail:      { title: "Av. Sedat Kaya'dan ihtarname", time: '16 Ara 18:30', note: 'Ercan Yapı adına. Haber yayınlanırsa dava açılacak.', app: 'E-posta' },
  haldun_story:    { title: "Haldun'un hikâyesi: Lara, Antalya", time: '18 Ara 00:52', note: "Gece yarısından sonra Antalya'da. 01:34'te Ataşehir'de olamaz.", app: 'Kare', alibi: 'haldun' },
  bulent_fight:    { title: 'Bülent: "bu kapıdan çıkarsan dönme"', time: '17 Ara 23:08', note: 'Haberi durdurmak istiyordu. Patronu baskı yapıyormuş.', app: 'Sohbet' },
  red_file:        { title: 'Kırmızı dosya: ödeme çizelgesi', time: '16 Ara 14:22', note: 'Ercan Yapı\'nın ödemeleri baş harflerle bölüştürülmüş: K.U. %30, "R.D. payı" %20. Teyit için bir numara: 0532 400 77 07.', app: 'Galeri', key: true },
  lock_screenshot: { title: 'Müdürün kilit ekranı: 0532 400 77 07 "Halledildi."', time: '10 Ara 11:02', note: "Nurcan, Kenan Uslu'nun masadaki telefonunu çekmiş. Duvar kâğıdında eski bir Murat 124.", app: 'Galeri', key: true },
  interview_voice: { title: 'Röportaj kaydı, Kenan Uslu', time: '17 Ara 16:04', note: "Kenan kırmızı dosyayı Selda'nın ağzından duyuyor. Selda sabah 09:00'da savcılığa gideceğini söylüyor.", app: 'Ses Kaydedici', key: true },
  archive_msg:     { title: 'Nurcan: "müdür arşive indi, kırmızı klasörü sordu"', time: '17 Ara 17:38', note: 'Röportajdan bir saat sonra. Kenan dosyanın varlığını biliyor.', app: 'Sohbet', key: true },
  block_msg:       { title: 'Kenan adresi soruyor, Selda yazıyor: B Blok', time: '17 Ara 16:50', note: 'Kenan, Selda\'nın hangi sitede ve hangi blokta oturduğunu biliyordu.', app: 'Sohbet', key: true },
  deleted_threat:  { title: 'Kenan\'ın silinen mesajı, 23:15', time: '17 Ara 23:15', note: '"Yarın adliyeye gitmeden bir kez daha konuşalım." Bir dakika sonra silmiş, ardından aramış.', app: 'Ayarlar', key: true },
  kenan_car:       { title: "Kenan Uslu'nun arabası: gri Passat, 34 KU 1965", time: '17 Ara 15:52', note: 'Belediye otoparkında, "İmar Müdürü" yazan park yerinde.', app: 'Galeri', key: true },
  gate_photo:      { title: 'Gece 01:34, site kapısında gri Passat', time: '18 Ara 01:34', note: 'Plakanın başı okunuyor: 34 KU 19..', app: 'Galeri', key: true },
  gate_msg:        { title: 'Komşu: "otoparkta biri fenerle dolaşıyordu"', time: '18 Ara 01:36', note: 'Biri B Blok otoparkında arabaların altına bakıyormuş. Giriş kamerası iki gündür bozuk.', app: 'Sohbet' },
  mechanic_mail:   { title: 'Önal Oto: fren sistemi yenilendi, test edildi', time: '15 Ara 17:20', note: 'Hortumlar ve balatalar üç gün önce yeni. Bakımsız araç değil.', app: 'E-posta', key: true },
  restorer_post:   { title: 'Kenan\'ın gönderisi: "fren hattını kendim yeniledim"', time: '24 Kas 19:10', note: 'İmar müdürü hafta sonları eski araba topluyor. Frenden iyi anlıyor.', app: 'Kare', key: true },
  morning_plan:    { title: 'Savcılık randevusu: 18 Aralık 09:00', time: '17 Ara 11:05', note: 'Selda sabah arabayla Kartal\'a, Anadolu Adliyesi\'ne gidecekti.', app: 'E-posta' },
};

export const HINTS = [
  "Şifre altı haneli. Kurban bilgilerinde altı haneden uzun bir numara var; kartın arkasındaki not ne diyor?",
  "Bilirkişi hortumun en az altı saat önce kesildiğini söylüyor. Araba gece nerede duruyordu, kim yanına gitti?",
  "Haldun Bey'in tehdidi gerçek. Ama o gece nerede olduğunu Kare'deki hikâyesi söylüyor.",
  "Mimoza B Blok grubunda gece 01:30 civarı yazılanları oku. Galeride o saatten bir fotoğraf var.",
  "Ses Kaydedici'deki röportajı dinle. Kenan Bey kırmızı dosyayı ne zaman duyuyor?",
  "Silinen bir mesaj var. Ayarlar > Bildirimler > Bildirim geçmişi.",
  "Gece fotoğrafındaki plakanın sadece başı okunuyor. Galeride aynı arabanın gündüz çekilmiş bir fotoğrafı var.",
  "Nurcan'ın gönderdiği kilit ekranı fotoğrafına iyi bak: duvar kâğıdındaki arabayı Kare'de de gördün.",
];

export const CHATS = [
  {
    id: 'ada', name: 'Ada 🌻', initials: 'A', color: '#E0A030', last: '09:31', unread: 2,
    status: 'son görülme 09:33',
    days: [
      { day: '17 Aralık', msgs: [
        ['them', 'anne gelmiyo musun', '21:12'],
        ['me', 'geç kalcam bitanem. anneannede kal bu gece tamam mı', '21:14'],
        ['them', 'tamam ama yarın beni okuldan sen al', '21:14'],
        ['me', 'ben alırım söz 🤞', '21:15'],
        ['them', 'söz söz mü', '21:15'],
        ['me', 'söz söz ❤️', '21:16'],
      ]},
      { day: '18 Aralık', msgs: [
        ['them', 'anne iyi şanslar bugün büyük gün dimi', '07:52'],
        ['me', 'çok büyük gün. akşam pizza 🍕', '07:55'],
        ['them', '❤️❤️', '07:56'],
        ['them', 'anne', '09:30'],
        ['them', 'annee bugün beni kim alcak', '09:31'],
      ]},
    ],
  },
  {
    id: 'kenan', name: 'Kenan Uslu · İmar', initials: 'KU', color: '#8A5A80', last: '23:16', unread: 0,
    status: 'son görülme bugün 08:31',
    days: [
      { day: '12 Aralık', msgs: [
        ['me', 'Kenan Bey merhaba, Selda Yurt, Kent Gündem. Kayışdağı 3. etap hakkında görüşünüzü almak isterim.', '11:20'],
        ['them', 'Selda Hanım merhaba. Perşembe 16:00 müsaitim. Otoparka plakanızı bildirin, yer ayırtırım.', '14:10'],
        ['me', '34 SYR 418. teşekkür ederim', '14:12'],
      ]},
      { day: '17 Aralık', msgs: [
        ['them', 'Selda Hanım, bugün için teşekkürler. Ercan Yapı\'nın eski ruhsat suretlerini size kuryeyle göndereyim, adresiniz nedir?', '16:42'],
        ['me', 'Mimoza Sitesi B Blok, Ataşehir. güvenliğe bırakabilirler', '16:50', { ev: 'block_msg' }],
        ['them', 'Tamamdır. İyi akşamlar.', '16:51'],
        ['them', 'Bu mesaj silindi', '23:15', { deleted: true }],
        ['me', 'Cevapsız sesli arama', '23:16', { sys: true }],
      ]},
    ],
  },
  {
    id: 'nurcan', name: 'N.', initials: 'N', color: '#3F8F7A', last: '17:52', unread: 0,
    status: 'son görülme dün 23:58',
    days: [
      { day: '10 Aralık', msgs: [
        ['them', 'abla müdürün telefonu masada kaldı, bildirim geldi, çektim', '11:04'],
        ['them', '📷 Fotoğraf', '11:04', { ev: 'lock_screenshot' }],
        ['them', 'bu numara senin dediğin tabloda da var di mi', '11:05'],
        ['me', 'var. nurcan çok dikkat et lütfen', '11:30'],
      ]},
      { day: '16 Aralık', msgs: [
        ['them', 'kırmızı klasörü çıkardım. 14:00 kafeterya. fotoğrafını çek, yarım saatte geri koymam lazım', '09:12'],
        ['me', 'tamam. kimse görmesin', '09:15'],
        ['them', 'geri koydum. elim ayağım titriyo', '14:51'],
      ]},
      { day: '17 Aralık', msgs: [
        ['them', 'abla müdür arşive indi', '17:38', { ev: 'archive_msg' }],
        ['them', 'kırmızı klasörü sordu. dün kimin çıkardığını soruyo. defteri istedi', '17:38'],
        ['them', 'senden başka kimse bilmiyodu nasıl öğrendi', '17:39'],
        ['me', 'nurcan özür dilerim. röportajda ağzımdan kaçtı', '17:44'],
        ['me', 'yarın sabah savcıya veriyorum, ondan sonra kimse sana dokunamaz', '17:45'],
        ['them', 'inşallah', '17:52'],
      ]},
    ],
  },
  {
    id: 'haldun', name: 'Haldun Ercan', initials: 'HE', color: '#B5743A', last: '09:48', unread: 0,
    status: 'son görülme bugün 07:41',
    days: [
      { day: '17 Aralık', msgs: [
        ['them', 'selda hanım avukatım size yazdı.', '09:40'],
        ['them', 'bu haber çıkarsa ben de susmam. herkesi yakarım, bunu da yazın', '09:41', { ev: 'haldun_threat' }],
        ['me', 'o zaman konuşun haldun bey. isminizi vermem', '09:44'],
        ['them', 'o ruhsatı ben imzalamadım ki. imzalayana sorun', '09:46'],
        ['them', 'akşam antalyaya uçuyorum. dönünce', '09:48'],
      ]},
    ],
  },
  {
    id: 'bulent', name: 'Bülent Arca', initials: 'BA', color: '#5B7CC9', last: '09:12', unread: 3,
    status: 'çevrimiçi',
    days: [
      { day: '17 Aralık', msgs: [
        ['them', 'patron aradı. ataşehir dosyası yok dedi. kesin', '21:31'],
        ['me', 'bülent abi üç ay uğraştım', '21:33'],
        ['them', 'sedat kaya diye bir avukat patronu aramış. tanıyor musun adamı? ağır top', '21:35'],
        ['me', 'tanımıyorum. bana da ihtar çekti', '21:36'],
        ['them', 'selda inat etme', '22:50'],
        ['me', 'o zaman istifa ederim. haberi başka yerde çıkarırım', '23:04'],
        ['them', 'sen bilirsin. bu kapıdan çıkarsan dönme', '23:08', { ev: 'bulent_fight' }],
      ]},
      { day: '18 Aralık', msgs: [
        ['them', 'tamam', '00:12'],
        ['them', 'yarın 10:00da giriyoruz. manşet. imzan duracak. patronla ben konuşurum', '00:12'],
        ['me', 'teşekkür ederim bülent abi 🙏', '00:20'],
        ['them', 'eve vardın mı', '00:21'],
        ['me', '23:40ta geldim. yatıyorum, 7:55te otoparktayım', '00:22'],
        ['them', 'savcılıktan çıkınca ara', '08:58'],
        ['them', 'selda?', '09:05'],
        ['them', 'selda neredesin 10:00 yayın', '09:12'],
      ]},
    ],
  },
  {
    id: 'site', name: 'Mimoza B Blok', initials: 'MB', color: '#6F7A66', last: '09:20', unread: 7, group: true,
    status: 'Gökhan, Filiz H., Güvenlik Mimoza, Sen ve 18 kişi',
    days: [
      { day: '16 Aralık', msgs: [
        ['Güvenlik Mimoza', 'Sayın sakinler, giriş kamerası arızalıdır. Servis pazartesi gelecek.', '10:15'],
        ['Filiz H.', 'yine mi', '10:22'],
      ]},
      { day: '18 Aralık', msgs: [
        ['Gökhan (B-3)', '📷 Fotoğraf', '01:34', { ev: 'gate_photo' }],
        ['Gökhan (B-3)', 'gece 1 buçukta otoparkta biri arabaların arasında fenerle dolaşıyor, altlarına bakıyor', '01:36', { ev: 'gate_msg' }],
        ['Gökhan (B-3)', 'kapıda da bu gri passat bekliyor. güvenlik nerde', '01:36'],
        ['Filiz H.', 'gökhan bey uyuyalım lütfen', '01:41'],
        ['Güvenlik Mimoza', 'Turladım efendim, kimse yok. Araç da çıkmış.', '01:52'],
        ['Filiz H.', '14\'ün beyaz arabası sabah çıkarken yere bir şey damlatıyordu, söyleyecektim', '08:01'],
        ['Gökhan (B-3)', 'dün gece otoparktaki adamı tanıyan oldu mu', '08:47'],
        ['Filiz H.', 'duydunuz mu selda hanım kaza yapmış 😢', '09:20'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Annem', type: 'missed', time: '09:40', day: 'Bugün' },
  { name: 'Ada 🌻', type: 'missed', time: '09:33', day: 'Bugün' },
  { name: 'Bülent Arca', type: 'missed', time: '09:06', day: 'Bugün' },
  { name: '0532 400 77 07', type: 'missed', time: '08:24', day: 'Bugün' },
  { name: 'Kenan Uslu · İmar', type: 'in', time: '23:16', day: 'Dün', dur: 'reddedildi' },
  { name: '0532 400 77 07', type: 'out', time: '18:40', day: 'Dün', dur: 'cevap yok' },
  { name: 'N.', type: 'out', time: '17:46', day: 'Dün', dur: '4 dk' },
  { name: 'Anadolu Adliyesi', type: 'in', time: '11:02', day: 'Dün', dur: '3 dk' },
  { name: 'Önal Oto', type: 'in', time: '17:15', day: '15 Ara', dur: '2 dk' },
];

export const MAILS = [
  {
    id: 'm1', from: 'Av. Sedat Kaya', addr: 'sedat@kayahukuk.av.tr', subject: 'İhtarname · Müvekkilim Ercan Yapı İnş. A.Ş.', time: '18:30', date: '16 Ara', unread: false, ev: 'sedat_mail',
    body: [
      'Sayın Selda Yurt,',
      'Müvekkilim Ercan Yapı İnş. A.Ş. ve yönetim kurulu başkanı Haldun Ercan hakkında hazırlamakta olduğunuz habere ilişkin bilgi sahibiyiz.',
      'Haberin yayınlanması halinde müvekkilimin ve haberde adı geçebilecek kamu görevlilerinin kişilik haklarına yönelik saldırı nedeniyle tarafınıza ve yayın kuruluşunuza karşı her türlü hukuki yola başvurulacağını ihtaren bildiririm.',
      'Konunun dostane biçimde çözümü için ofisimiz her zaman açıktır.',
      'Av. Sedat Kaya\nKaya Hukuk Bürosu · Nişantaşı',
    ],
  },
  {
    id: 'm2', from: 'Önal Oto Servis', addr: 'servis@onaloto.com', subject: '34 SYR 418 · servis raporu', time: '17:20', date: '15 Ara', unread: false, ev: 'mechanic_mail',
    body: [
      'Selda Hanım merhaba,',
      'Aracınızın ön balataları ve iki ön fren hortumu yenilendi, fren hidroliği komple değiştirildi. Test sürüşünde Kayışdağı yokuşunu iki kez indik, sorun yok.',
      'Eski hortumlar çatlamaya başlamıştı, iyi ki getirdiniz. Yeni parçalar iki yıl garantili.',
      'Sadık Önal\nÖnal Oto · İçerenköy',
    ],
  },
  {
    id: 'm3', from: 'Anadolu C. Başsavcılığı', addr: 'randevu@anadolu.adalet.gov.tr', subject: 'Randevu teyidi', time: '11:05', date: '17 Ara', unread: false, ev: 'morning_plan',
    body: [
      'Sayın Selda Yurt,',
      '18.12.2026 Cuma günü saat 09:00\'da Cumhuriyet Savcısı Ayşe Gündoğdu ile belge teslimi için randevunuz oluşturulmuştur.',
      'Anadolu Adliyesi, Kartal. Giriş: B kapısı. Kimliğinizi yanınızda bulundurunuz.',
    ],
  },
  {
    id: 'm4', from: 'Bülent Arca', addr: 'bulent.arca@kentgundem.com', subject: 'Cuma 10:00 · Kırmızı Dosya', time: '00:14', date: '18 Ara', unread: true,
    body: [
      'Ekip,',
      'Yarın 10:00\'da manşet: "Kırmızı Dosya". Selda Yurt imzasıyla. Hukuk okudu.',
      'Selda savcılıktan çıkınca canlı bağlanacak. Kimse telefonla haber hakkında konuşmasın.',
      'B.',
    ],
  },
  {
    id: 'm5', from: 'İSPARK', addr: 'bilgi@ispark.istanbul', subject: 'Abonelik yenileme', time: '09:00', date: '14 Ara', unread: false,
    body: ['Aylık abonelik ücretiniz kartınızdan tahsil edilmiştir.'],
  },
];

export const SMS = [
  { from: 'Banka', text: 'Kartınızdan 6.480,00 TL harcama yapıldı. ONAL OTO SERVIS ICERENKOY', time: '15 Ara' },
  { from: 'Turkcell', text: 'Aradığınız 0532 400 77 07 numaralı abone şu an ulaşılamıyor. Sizi aradı bildirimi gönderildi.', time: '17 Ara 18:46' },
  { from: 'ADALET', text: 'e-Randevu: 18.12.2026 09:00 Anadolu Adliyesi. Randevu kodu: 7741.', time: '17 Ara 11:05' },
];

export const NOTES = [
  { id: 'n1', title: 'kırmızı dosya', date: '16 Ara 22:10', ev: 'red_file',
    body: 'arşiv, imar müd. · kırmızı klasör, sırt etiketi yok\n\nErcan Yapı · Kayışdağı 3. etap · +6 kat · 4.200.000\ndağılım:\n  K.U. %30\n  R.D. payı %20\n  meclis (2 kişi) %10\n  kalan: firma\nteyit: 0532 400 77 07\n\n7 proje daha. hepsinde R.D. payı %20. hepsinde aynı numara.' },
  { id: 'n2', title: 'R.D.?', date: '17 Ara 18:45',
    body: 'R.D. kim?\nmeclis? bakanlık? emniyet?\nnumarayı aradım 18:40. çaldı, açmadı. 6 dk sonra kapattı telefonu.\nnurcan da bilmiyor. haldun biliyor ama söylemez.' },
  { id: 'n3', title: 'yarın', date: '17 Ara 23:52', ev: 'morning_plan',
    body: '- ada anneannede\n- 07:55 otopark\n- 09:00 anadolu adliyesi, savcı gündoğdu, B kapısı\n- 10:00 yayın\n- ada\'yı okuldan AL. söz verdin\n- nurcan\'ı ara, özür dile' },
  { id: 'n4', title: 'alınacaklar', date: '13 Ara', body: 'süt\nada\'ya kışlık bot 34 numara\nses kayıt cihazı pili\nkırtasiye: kırmızı klasör (ironik)' },
];

export const PHOTOS = [
  { id: 'p_gate', art: 'car|34 KU 19..|night|#8A8F96', date: '18 Ara 2026', time: '01:34', file: 'IMG-20261218-WA0004.jpg', cam: 'Sohbet · Mimoza B Blok grubundan kaydedildi', size: '0,8 MB', loc: 'Mimoza Sitesi, giriş', ev: 'gate_photo' },
  { id: 'p_desk', art: 'office|10:00 YAYIN|night', date: '17 Ara 2026', time: '22:31', file: 'IMG_20261217_223102.jpg', cam: 'Arka kamera', size: '2,6 MB', loc: 'Kent Gündem, Kozyatağı' },
  { id: 'p_kcar', art: 'car|34 KU 1965|day|#8A8F96', date: '17 Ara 2026', time: '15:52', file: 'IMG_20261217_155240.jpg', cam: 'Arka kamera', size: '3,1 MB', loc: 'Ataşehir Belediyesi · personel otoparkı', ev: 'kenan_car' },
  { id: 'p_sign', art: 'sign|İMAR MÜDÜRÜ · REZERVE|day', date: '17 Ara 2026', time: '15:53', file: 'IMG_20261217_155318.jpg', cam: 'Arka kamera', size: '2,4 MB', loc: 'Ataşehir Belediyesi · personel otoparkı' },
  { id: 'p_red', art: 'doc|ÖDEME ÇİZELGESİ · R.D. PAYI %20|day|#B33A3A', date: '16 Ara 2026', time: '14:22', file: 'IMG_20261216_142207.jpg', cam: 'Arka kamera · Belge modu', size: '4,0 MB', loc: 'Ataşehir Belediyesi · kafeterya', ev: 'red_file' },
  { id: 'p_lock', art: 'screenshot|MURAT 124 · 0532 400 77 07 · Halledildi.', date: '10 Ara 2026', time: '11:02', file: 'IMG-20261210-WA0002.jpg', cam: 'Sohbet · N. tarafından gönderildi', size: '0,6 MB', loc: 'Ataşehir Belediyesi · 4. kat', ev: 'lock_screenshot' },
  { id: 'p_ada', art: 'portrait|ada 11 yaşında|day|#E0A030', date: '27 Nis 2026', time: '18:40', file: 'IMG_20260427_184011.jpg', cam: 'Arka kamera', size: '3,3 MB', loc: 'Ataşehir' },
  { id: 'p_site', art: 'building|MİMOZA B|dusk', date: '2 Eyl 2026', time: '19:12', file: 'IMG_20260902_191200.jpg', cam: 'Arka kamera', size: '2,9 MB', loc: 'Mimoza Sitesi' },
];

export const CONTACTS = [['Annem', '#C25B5B'], ['Ada 🌻', '#E0A030'], ['Bülent Arca', '#5B7CC9'], ['Haldun Ercan', '#B5743A'], ['Kenan Uslu · İmar', '#8A5A80'], ['N.', '#3F8F7A'], ['Önal Oto', '#7E8A74']];

export const KARE = {
  me: { user: 'seldayurt.haber', name: 'Selda Yurt', bio: 'muhabir · Kent Gündem\nihbar için DM. kaynak gizliliği esastır', posts: 312, followers: '18,4 B', following: 640 },
  stories: [
    { user: 'haldunercan', color: '#B5743A', art: 'building|LARA OTEL|night', time: '9 sa', caption: 'antalya gece güzel', meta: 'Lara, Antalya · 00:52', ev: 'haldun_story' },
    { user: 'haldunercan', color: '#B5743A', art: 'sea||day', time: '2 sa', caption: 'sabah toplantısı öncesi', meta: 'Lara, Antalya · 07:41' },
    { user: 'kentgundem', color: '#2E6F73', art: 'doc|BUGÜN 10:00|day', time: '1 sa', caption: 'bugün saat 10:00\'da çok konuşulacak bir dosya', meta: 'Kozyatağı · 08:30' },
  ],
  feed: [
    { user: 'kenan.124', color: '#8A5A80', art: 'car|1974 MURAT 124|day|#B5463A', loc: 'Göztepe', likes: '212', caption: 'kırk yıllık hobi. fren hattını baştan kendim yeniledim, hortumundan pompasına. usta bile şaşırdı 🔧', time: '24 Kasım', ev: 'restorer_post', comments: [['haldunercan', 'müdürüm ellerine sağlık 👏'], ['kenan.124', '@haldunercan sen de bir gün garaja gel']] },
    { user: 'kentgundem', color: '#2E6F73', art: 'group|KENT GÜNDEM 10. YIL|day', loc: 'Kozyatağı', likes: '1.024', caption: 'on yıl, bir sürü dosya. iyi ki varsınız', time: '2 hafta önce', comments: [['seldayurt.haber', 'nice on yıllara']] },
    { user: 'seldayurt.haber', color: '#2E6F73', art: 'building|KAYIŞDAĞI 3. ETAP|dusk', loc: 'Ataşehir', likes: '388', caption: 'ruhsatta 12 kat yazıyor. saydım: 18.', time: '3 hafta önce', comments: [['haldunercan', 'yanlış saymışsınız'], ['seldayurt.haber', '@haldunercan bir daha sayalım mı beraber']] },
  ],
  myGrid: ['building|KAYIŞDAĞI 3. ETAP|dusk', 'portrait|ada|day|#E0A030', 'office|DOSYA|night', 'doc|İHBAR|day', 'street||night', 'cafe', 'sea||dusk', 'building|MİMOZA B|dusk', 'group|EKİP|day'],
};

export const VOICE = {
  name: 'Röportaj · Kenan Uslu', date: '17 Ara 2026, 16:04', dur: 118, ev: 'interview_voice',
  lines: [
    [1, '[kapı kapanıyor, çay bardağı sesi]', 'sfx'],
    [5, 'Kenan: Buyurun Selda Hanım. Kırk dakikam var, çayınızı için.', 'v1'],
    [12, 'Selda: Teşekkürler. Kayıt alıyorum, sakıncası yok değil mi?', 'v2'],
    [17, 'Kenan: Yok yok. Saklayacak bir şeyimiz yok.', 'v1'],
    [24, 'Selda: Kayışdağı üçüncü etap. Altı kat fazla çıkılmış. Ruhsat sizin müdürlükten.', 'v2'],
    [33, 'Kenan: Ercan Yapı eski dönemin işi. Ben geldiğimde ruhsat verilmişti.', 'v1'],
    [41, 'Selda: Tadilat ruhsatı geçen mart. İmza sizin.', 'v2'],
    [48, '[kâğıt hışırtısı]', 'sfx'],
    [53, 'Kenan: Bunları nereden buldunuz?', 'v1'],
    [58, 'Selda: Arşivde kırmızı bir klasör var, Kenan Bey. Ödeme çizelgesiyle birlikte.', 'v2'],
    [67, '[uzun sessizlik]', 'sfx'],
    [74, 'Kenan: Selda Hanım, bu belgeler sahte olabilir. Yayınlamadan önce bir düşünün.', 'v1'],
    [82, 'Selda: Yarın sabah dokuzda savcılığa veriyorum. Haber onda çıkıyor.', 'v2'],
    [90, 'Kenan: Kartal yolu sabah kilitlenir. Erken çıkın.', 'v1'],
    [97, 'Selda: Ben yolu bilirim.', 'v2'],
    [103, 'Kenan: (güler) Gazeteciler her yolu bilir zaten.', 'v1'],
    [112, '[kayıt durduruluyor]', 'sfx'],
  ],
};
export const VOICE_OTHERS = [['Haldun Ercan · telefon', '9 Ara 2026 · 13:20', 212], ['Not · Kayışdağı şantiye', '28 Kas 2026 · 10:02', 46]];

export const NOTIF_HISTORY = [
  { app: 'Sohbet', who: 'Ada 🌻', text: 'annee bugün beni kim alcak', time: '09:31' },
  { app: 'Telefon', who: '0532 400 77 07', text: 'Cevapsız arama', time: '08:24' },
  { app: 'Sohbet', who: 'Mimoza B Blok', text: 'Filiz H.: 14\'ün beyaz arabası sabah çıkarken yere bir şey damlatıyordu', time: '08:01' },
  { app: 'Sohbet', who: 'Mimoza B Blok', text: 'Gökhan (B-3): gece 1 buçukta otoparkta biri arabaların arasında fenerle dolaşıyor', time: '01:36' },
  { app: 'Sohbet', who: 'Bülent Arca', text: 'yarın 10:00da giriyoruz. manşet.', time: '00:12' },
  { app: 'Telefon', who: 'Kenan Uslu · İmar', text: 'Gelen arama', time: '23:16' },
  { app: 'Sohbet', who: 'Kenan Uslu · İmar', text: 'Selda Hanım, yarın adliyeye gitmeden bir kez daha konuşalım. İkimiz için de iyi olur. Sabah yola çıkmadan beni arayın.', time: '23:15', key: true, ev: 'deleted_threat' },
  { app: 'Sohbet', who: 'Bülent Arca', text: 'sen bilirsin. bu kapıdan çıkarsan dönme', time: '23:08' },
];

export const PAIRS = [
  [['kenan_car', 'gate_photo'], "Gece 01:34'te site kapısındaki gri Passat'ın plakası 34 KU 19.. ile başlıyor. Kenan Uslu'nun arabası: 34 KU 1965."],
  [['interview_voice', 'archive_msg'], 'Kenan kırmızı dosyayı röportajda duydu, bir saat sonra arşive inip kimin çıkardığını sordu.'],
  [['restorer_post', 'mechanic_mail'], 'Frenler üç gün önce yenilenmişti. Kenan ise bir fren hattını baştan kurabilecek kadar biliyor.'],
  [['haldun_story', 'haldun_threat'], "Haldun tehdit etti ama gece yarısından sonra Antalya'daydı."],
  [['lock_screenshot', 'red_file'], 'Çizelgedeki teyit numarası, Kenan\'ın telefonuna "Halledildi." yazmış.'],
];

export const TIMELINE = [
  ['17 Ara 23:40', 'Selda eve dönüyor, arabayı açık otoparka bırakıyor', false],
  ['18 Ara 02:19', 'Bilirkişi: hortum en geç bu saatte kesilmiş', true],
  ['18 Ara 08:19', 'Kayışdağı yokuşunda çarpışma, fren izi yok', true],
];

export const TIPS = {
  p_gate: 'Plakanın sadece başı okunuyor. Bu arabayı başka bir yerde gördün mü?',
  p_lock: 'Nurcan bunu müdürün masasından çekmiş. Duvar kâğıdına dikkat et.',
  voice: 'Röportaj, ölümden yaklaşık 16 saat önce. Kenan Bey hangi saniyede susuyor?',
  notif: '23:15: Sohbet\'te silinen mesaj bu. Bir dakika sonra da aramış.',
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 30, title: 'Kent Gündem', text: 'Muhabirimiz Selda Yurt bu sabah Ataşehir\'de geçirdiği trafik kazasında hayatını kaybetti. "Kırmızı Dosya" haberi yayın planında.' },
  { id: 'kenan1', kind: 'msg', chat: 'kenan', after: 110, texts: ['Selda Hanım, kaza haberini şimdi aldım.', 'Allah rahmet eylesin. Ailenize başsağlığı dilerim.'] },
  { id: 'nurcan1', kind: 'msg', chat: 'nurcan', read: 'nurcan', after: 70, texts: ['abla', 'haberi gördüm', 'müdür beni odasına çağırdı. çantamı karıştırdılar', 'ben ne yapcam şimdi'] },
  { id: 'r_brake', kind: 'radio', ev: 'mechanic_mail', text: 'Bilirkişi yine aradı. Kesik maket bıçağıyla yapılmış. Fren sıvısı gece boyunca otoparka damlamış. Bu iş sitede, gece yapıldı.' },
  { id: 'kenan2', kind: 'msg', chat: 'kenan', ev: 'gate_photo', texts: ['Telefonu kim inceliyorsa:', 'O belgeler belediyenin resmi evrakıdır, izinsiz çıkarılmıştır.', 'Avukatım Sedat Kaya savcılığa bilgi verdi.'] },
  { id: 'r_num', kind: 'radio', ev: 'lock_screenshot', text: '0532 400 77 07\'yi sorgulattım. Hat 2019\'da ölmüş bir adamın adına kayıtlı. Bu sabah 08:24\'te Selda\'yı aramış. Kazadan beş dakika sonra.' },
];

export const ACCUSE = {
  who: [
    { id: 'haldun', label: 'Haldun Ercan' },
    { id: 'bulent', label: 'Bülent Arca' },
    { id: 'sadik', label: 'Sadık Önal' },
    { id: 'kenan', label: 'Kenan Uslu' },
    { id: 'accident', label: 'Kimse, fren arızası' },
  ],
  why: [
    { id: 'news', label: 'Kırmızı Dosya haberinin yayınlanmasını engellemek' },
    { id: 'bribe', label: 'Rüşvet payı yüzünden çıkan anlaşmazlık' },
    { id: 'job', label: 'Gazetenin ve kendi işinin geleceği' },
    { id: 'repair', label: 'Hatalı tamiri örtbas etmek' },
  ],
  answer: { who: 'kenan', why: 'news' },
  claims: [
    { text: 'Selda Hanım\'la bir kez görüştüm, Ercan Yapı\'yı konuştuk, o kadar. Kırmızı dosya diye bir şeyi ilk defa sizden duyuyorum. Röportajdan sonra da kendisiyle hiç yazışmadım.', ok: ['interview_voice', 'archive_msg', 'deleted_threat'], reply: 'Bir klasörden bahsetti, evet. Arşive inmek görevimin gereği, kim evrak çıkarıyor bilmem lazım. Mesajı da... yanlış anlaşılır diye sildim.' },
    { text: 'O gece Göztepe\'de, evimdeydim. On bir buçukta yattım. Selda Hanım\'ın nerede oturduğunu bile bilmiyordum.', ok: ['gate_photo', 'block_msg'], reply: 'Adresi kurye için sordum. Gri Passat... İstanbul\'da kaç gri Passat var biliyor musunuz? Plakanın yarısı bir şey kanıtlamaz.' },
    { text: 'Ben arabadan anlamam, bir lastiği bile usta değiştirir. Araba eskiymiş, tamirci üç gün önce frenlerle oynamış. Sorun o tamircide.', ok: ['restorer_post', 'mechanic_mail'], reply: 'Hobi o. Hafta sonu eski bir arabayla uğraşmak... Bu başka bir şey.' },
    { text: 'O tablodaki harfler herkes olabilir. Bu numarayı hayatımda görmedim. Ben bir müdürüm, kimse bana "halledildi" diye mesaj atmaz.', ok: ['lock_screenshot'], reply: '[uzun sessizlik] ...Sabah adliyeye varmasın istedik, o kadar. Yokuşu yavaş inse hiçbir şey olmazdı. Kimse ölsün istemedi. Avukatım Sedat Kaya gelmeden tek kelime daha etmeyeceğim.' },
  ],
};

export const ENDING = {
  title: "Kenan Uslu öğleden sonra 13:10'da tutuklandı.",
  paras: [
    'Son sorudan sonra yirmi dakika bekledi. Av. Sedat Kaya 13:30\'da kapıdaydı. Kenan kimseyi aramamıştı; avukatı kimin çağırdığını kimse söyleyemedi.',
    'Gece 01:20\'de siteye kendi arabasıyla gelmişti. Kameranın bozuk olduğunu biliyordu; Mimoza Sitesi\'nin ruhsatını da yıllar önce o imzalamıştı. Egea\'nın altına uzanıp sol ön hortumu yarıya kadar kesti. Sabah yokuşa kadar yetecek kadar sıvı kalacaktı.',
    'Kırmızı Dosya saat 10:00\'da Selda Yurt imzasıyla yayınlandı. Bülent Arca manşetin altına tek satır ekledi: "Bu haberi yazan arkadaşımız bu sabah öldürüldü." Ada\'yı o akşam okuldan anneannesi aldı.',
    'Çizelgedeki "R.D. payı" kimseye bir şey söylemedi. 0532 400 77 07 o akşam kapandı. Komiser Aylin dosyayı kapatmadan önce o iki harfin etrafına kırmızı kalemle bir daire çizdi ve klasörü çekmecesinin en dibine koydu. "Bu iş burada bitmedi," dedi. "Daha yeni başladı."',
  ],
  art: 'doc|KIRMIZI DOSYA|night|#B33A3A', credit: 'Kent Gündem · 18 Aralık 2026 · Selda Yurt',
  motive: "Kenan'ı doğru buldun ama sebebi yanlış kurdun. Sedat Kaya bunu ilk duruşmada kullandı: \"Müvekkilimin bir payı yoktu.\"",
  weak: "Kenan Uslu'nun ifadesindeki yalanları çürütemedin. Sedat Kaya onu akşam olmadan çıkardı.",
  wrong: {
    haldun: "Haldun Ercan gözaltına alındı. Ama gece 00:30'da Antalya'ya inmişti, otel kayıtları sabaha kadar oradaydı dedi. Avukatı Sedat Kaya onu üç saatte çıkardı.",
    bulent: 'Bülent Arca haberi durdurmak istemişti, doğru. Ama gece yarısı fikrini değiştirip haberi Selda\'nın imzasıyla yayına aldı. Asıl fail bu sırada rahat bir nefes aldı.',
    sadik: "Sadık Önal'ın işçiliğinde kusur yoktu. Bilirkişi kesiğin bıçakla yapıldığını yazınca dosya geri döndü, ama iki hafta kaybedildi. Kırmızı klasör o iki haftada arşivden kayboldu.",
    accident: 'Dosya fren arızası diye kapandı. Kırmızı klasör o hafta belediye arşivinden kayboldu. 0532 400 77 07 bir daha hiç çalmadı.',
  },
};
