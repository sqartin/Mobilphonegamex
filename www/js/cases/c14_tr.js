// "Balon": vaka verisi (Bölüm 14, 2. sezon).

export const META = { title: 'Balon', place: 'Göreme, Nevşehir', season: 2 };

export const CASE = {
  id: 14,
  fileNo: '2027/0116',
  owner: 'Emre Kurt',
  tagline: "Emre Kurt'un balonu açık bir sabahta düştü. On altı yolcunun hepsi hayatta. Pilot değil.",
  briefing: [
    "16 Ocak, 07:11. Göreme, Güvercinlik Vadisi. Gökyüzü açık, rüzgâr yok denecek kadar az.",
    "Kurt Balon'un pilotu Emre Kurt, 39 yaşında. Balonu vadinin yamacına sert indi. Yolcular yaralı ama hayatta; Emre çarpmada öldü.",
    "Herkes teknik arıza diyor. Ama ana valfin üstündeki mühür çatlak ve dört gün sonra bir ihale var.",
  ],
  radio: "Nevşehir'e kadar boşuna gelmedik umarım. SHGM öğlene raporunu yazacak, arıza derse dosya kapanır. Telefonu aç, ne bulursan dosyaya.",
  phone: "Sepetin içinde, pilot montunun cebinde bulundu. Ekranı çizik, şarjı %41. Dört haneli PIN ile kilitli.",
  pinHints: ["Lisans numarası değil. Emre telefonunu en sevdiği şeye bağlamış: kızının adını taşıyan şeye.", "Balonun tescil numarasındaki rakamlar: TC-BKD 1907."],
  date: 'Cumartesi, 16 Ocak', dateShort: 'Cmt 16 Ocak', clock: '09:35', battery: 41,
  rain: false, wifi: 'KurtBalon_Hangar', device: 'Nova 8',
  weather: { temp: '-3°', place: 'Göreme, açık', city: 'Göreme', now: 'Açık · Hissedilen -7°', desc: 'Gün boyu açık, rüzgâr zayıf', note: "Bu sabah 06:00 – 08:00 arası yüzey rüzgârı 3–5 knot, gökyüzü açık. Bölge uçuş bayrağı YEŞİL. Balon için kusursuz bir sabah." },
  map: { street: 'Uzundere Yolu', water: 'Kızılırmak' },
  lock: [
    ['Kurt Balon Ekip (14)', 'Yusuf: abi cevap ver', '07:14'],
    ['Gül', 'emre iyi misin? haberlerde balon diyorlar', '08:02'],
    ['Gül', 'Cevapsız arama (3)', '08:11', 'phone'],
    ['KaleGüvenlik', 'Hangar alarmı devre dışı bırakıldı.', '04:41', 'sms'],
  ],
  question: "Emre Kurt'un ölümünden kim sorumlu?",
  room: 'Sorgu odası · Nevşehir Emniyet · 14:20',
  victim: {
    name: 'Emre Kurt', age: 39, job: 'Sıcak hava balonu pilotu, Kurt Balon ortağı',
    facts: [
      ['Adres', 'Aydınlı Mah. Uzundere Sk. No:9, Göreme'],
      ['Bulunduğu', '16 Ocak 07:11, Güvercinlik Vadisi, sepetin içinde'],
      ['Pilot lisansı', "SHGM BL-0417 · 2014'ten beri, 3.100 saat"],
      ['Ailesi', 'Eşi Gül, kızı Defne (7).'],
      ['Balonu', '"Defne". Sepetin dört yanında tescil numarası boyalı: TC-BKD 1907.'],
    ],
    reportTitle: 'Olay yeri ön raporu',
    coroner: "Ölüm 07:11 civarı, sepet yamaca çarptığında. Sağ avucunda brülör ipinin yanığı var: son ana kadar ana valfi çekmeye çalışmış. Brülördeki iki ana valfin kırmızı mühür boyası çatlak.",
    lockType: 'pin',
    pin: '1907',
  },
  suspects: [
    { id: 'volkan', name: 'Volkan Ateş', role: 'Teknisyen, Kurt Balon', note: "Balonu dün akşam son kez kontrol edip valfleri mühürlediğini söylüyor. Kazadan sonra yaralıları ilk taşıyanlardan biri.", color: '#C96A3B' },
    { id: 'cem', name: 'Cem Arslan', role: "Peri Balon'un sahibi", note: "Çarşamba günkü kalkış alanı ihalesinde Emre'nin en büyük rakibi. Geçen hafta Emre'ye \"pişman olursun\" diye yazmış.", color: '#7A4FB5' },
    { id: 'harun', name: 'Harun Yıldırım', role: "Emre'nin ortağı", note: "Şirketin %40'ı onun. İhaleye girilmesine karşıydı, şirketi bir otel grubuna satmak istiyordu. Kazadan sonra ilk iş sigortayı aramış.", color: '#5E7F6A' },
  ],
};

export const EVIDENCE = {
  cem_threat:    { title: 'Cem: "ihaleye girme emre, pişman olursun"', time: '12 Oca 19:40', note: "Açık bir tehdit gibi. Ama Cem bütün hafta İstanbul'da.", app: 'Sohbet' },
  cem_alibi:     { title: "Cem'in hikâyesi: TÜYAP, 05:20", time: '16 Oca 05:20', note: "Hangar alarmı kapatıldığında Cem 700 km ötede, İstanbul'daki turizm fuarında stand kuruyordu.", app: 'Kare', alibi: 'cem' },
  harun_fight:   { title: 'Harun: "ben bu ihaleye imza atmam"', time: '14 Oca 18:12', note: 'Ortaklar ihale yüzünden kavgalı. Harun şirketi satmak istiyor.', app: 'Sohbet' },
  harun_alibi:   { title: "Harun'un hikâyesi: Kayseri Havalimanı, 04:47", time: '16 Oca 04:47', note: "Alarm kapatıldığında Harun 80 km ötede, Erkilet'te Alman grubu karşılıyordu.", app: 'Kare', alibi: 'harun' },
  tender_mail:   { title: 'Şartname: "kaza kaydı olan elenir"', time: '11 Oca 11:20', note: "20 Ocak'taki kalkış alanı ihalesi. Son 12 ayda kaza kaydı olan şirket değerlendirmeye alınmıyor. Tek bir kaza Kurt Balon'u ihaleden düşürür.", app: 'E-posta', key: true },
  preflight_doc: { title: 'Ön uçuş kontrol formu, Volkan imzalı', time: '15 Oca 22:05', note: "Dün akşam 22:05'te iki ana valf sağlam ve kırmızı boyayla mühürlü.", app: 'Galeri', key: true },
  alarm_sms:     { title: 'Alarm günlüğü: 04:41, kullanıcı 3 · Volkan A.', time: '16 Oca 04:41', note: "Gece 04:41 ile 05:06 arasında hangarda biri vardı. Alarm Volkan'ın koduyla kapatılıp yine onun koduyla kurulmuş.", app: 'E-posta', key: true },
  volkan_find:   { title: "Volkan'ın konumu: hangar, 04:58", time: '16 Oca 04:58', note: "Sabaha kadar uyuduğunu söylüyor. Konumu 04:58'de hangarda; 05:03'te paylaşımı kapatmış.", app: 'Bul', key: true },
  deleted_warn:  { title: "Silinen mesaj: \"abi bugün defne'yle uçma\"", time: '16 Oca 06:21', note: "Volkan kalkıştan yarım saat önce Emre'yi uyarmış, üç dakika sonra mesajı silmiş. Bir sorun olduğunu biliyordu.", app: 'Ayarlar', key: true },
  pickup_photo:  { title: "Volkan, beyaz bir pikaba biniyor", time: '13 Oca 21:38', note: 'Avanos, gece on. Plaka 50 PB 112. Sırtında Kurt Balon montu.', app: 'Galeri', key: true },
  peri_post:     { title: "Peri Balon'un takip aracı: 50 PB 112", time: '28 Ara 14:10', note: "Aynı beyaz pikap, aynı plaka. Altında Volkan'ın bir yorumu var.", app: 'Kare' },
  advance_chat:  { title: 'Volkan: "avansı boşver abi, hallettim"', time: '14 Oca 10:15', note: "11 Ocak'ta 30 bin lira avans istiyor, ev sahibi kapıda. Peri'nin pikabına bindiği gecenin sabahı birden \"hallettim\" diyor.", app: 'Sohbet', key: true },
  voice:         { title: "Emre'nin son kaydı, 07:09", time: '16 Oca 07:09', note: 'Ana valf açmıyor. Emre havada mührün kırık olduğunu görüyor: "dün gece sağlamdı".', app: 'Ses Kaydedici', key: true },
  flight_ok:     { title: 'Uçuş bülteni: bayrak yeşil, rüzgâr 3–5 knot', time: '16 Oca 05:30', note: 'Hava sakin. Bu kaza rüzgârla açıklanamaz.', app: 'E-posta' },
  volkan_slip:   { title: 'Volkan: "sabah kontrol… yani dün akşam"', time: '16 Oca 07:40', note: 'Kazadan yarım saat sonra ağzından kaçıyor: sabah balona baktığını söylemeye başlayıp düzeltiyor.', app: 'Sohbet' },
};

export const HINTS = [
  'Şifre dört haneli. Dosyada iki numara var; biri Emre\'nin, biri kızının adını taşıyan şeyin.',
  'Önce Kurt Balon Ekip grubunu ve Volkan\'la yazışmayı oku. Dün akşamki kontrolde ne dendi?',
  'Galerideki kontrol formunu aç ve Bilgi\'ye bak. Valfler kaçta mühürlenmiş?',
  'Güvenlik şirketi her sabah alarm günlüğü gönderiyor. E-postalara bak; Notlar\'da hangi kullanıcı numarası kimin, yazıyor.',
  'Bul uygulaması ekibin nerede olduğunu gösteriyor. Saatlere dikkat.',
  'Volkan\'la sohbette silinmiş bir mesaj var. Bildirimi telefona çoktan gelmişti: Ayarlar > Bildirimler.',
  'Galerideki gece fotoğrafındaki plakayı Kare\'de de görüyor musun?',
  'Ses Kaydedici\'de Emre\'nin son kaydı var. 52. saniyede valf hakkında ne diyor?',
];

export const CHATS = [
  {
    id: 'ekip', name: 'Kurt Balon Ekip', initials: 'KB', color: '#C96A3B', last: '08:21', unread: 14, group: true,
    status: 'Harun, Volkan, Yusuf, Sen',
    days: [
      { day: '15 Ocak', msgs: [
        ['Yusuf', 'tüpler doldu, 8 tüp, araçta. römork hangarda bağlı', '17:35'],
        ['Harun', 'yarın almanlar 04:30 erkilet. ben alıyorum, 6:15 gibi alandayız', '21:30'],
        ['me', 'süper. 6:00 alan 3. defne ile 16 kişi uçuyoruz', '21:34'],
        ['Volkan', '👍', '21:40'],
      ]},
      { day: '16 Ocak', msgs: [
        ['Yusuf', 'römorku aldım, alandayım. rüzgar sıfır maşallah', '05:52'],
        ['Harun', 'yoldayız 20 dk', '05:55'],
        ['Volkan', 'geldim', '06:05'],
        ['me', 'şişiriyoruz', '06:30'],
        ['Yusuf', 'kalktınız, arkanızdayım', '06:53'],
        ['me', 'çavuşin yönü, 1200 ft', '07:01'],
        ['Yusuf', 'abi telsiz cızırdıyor, alçalıyor musunuz?', '07:10'],
        ['Yusuf', 'DÜŞTÜ. güvercinlik. 112yi aradım', '07:13'],
        ['Harun', 'ne???', '07:14'],
        ['Yusuf', 'abi cevap ver', '07:14'],
        ['Volkan', 'nasıl olur ya. sabah kontrol… yani dün akşam kontrol ettim her şey tamamdı', '07:40', { ev: 'volkan_slip' }],
        ['Harun', 'yolcuların hepsi canlı. emre abi…', '08:20'],
        ['Harun', 'kimse gruba bir şey yazmasın şimdilik. polis geliyor', '08:21'],
      ]},
    ],
  },
  {
    id: 'volkan', name: 'Volkan Usta', initials: 'V', color: '#C96A3B', last: '07:17', unread: 3,
    status: 'son görülme 09:12',
    days: [
      { day: '11 Ocak', msgs: [
        ['them', 'abi müsait misin', '19:02'],
        ['them', 'abi maaştan 30 bin avans alabilir miyim. ev sahibi kapıya dayandı, ay sonuna kadar çık diyor', '19:03'],
        ['me', 'volkan biliyorsun ihale var, kasada para yok şu an', '19:20'],
        ['me', 'ihaleden sonra bakarız söz', '19:20'],
        ['them', 'tamam abi', '19:41'],
      ]},
      { day: '14 Ocak', msgs: [
        ['them', 'abi avansı boşver, hallettim 👍', '10:15', { ev: 'advance_chat' }],
        ['me', 'nerden hallettin', '10:31'],
        ['them', 'kayınçodan aldım abi sorun yok', '10:33'],
        ['me', 'iyi. bişey olursa söyle', '10:34'],
      ]},
      { day: '15 Ocak', msgs: [
        ['them', 'defne tamam abi. iki ana valf de mühürlü, kırmızı. form masada', '22:06'],
        ['me', 'eline sağlık. formun fotosunu çektim', '22:08'],
        ['them', 'yatıyorum abi, sabah 6da alandayım', '22:10'],
        ['me', 'iyi geceler usta', '22:11'],
      ]},
      { day: '16 Ocak', msgs: [
        ['them', 'Bu mesaj silindi', '06:21', { deleted: true }],
        ['them', 'abi', '07:16'],
        ['them', 'abi ses ver', '07:16'],
        ['them', 'Cevapsız sesli arama', '07:17', { sys: true }],
      ]},
    ],
  },
  {
    id: 'harun', name: 'Harun', initials: 'H', color: '#5E7F6A', last: '08:42', unread: 2,
    status: 'son görülme 08:43',
    days: [
      { day: '13 Ocak', msgs: [
        ['me', "volkan'ı avanos'ta gördüm. peri'nin deposunun önünde, beyaz pikaba bindi", '21:52'],
        ['them', 'abartma, avanos küçük yer. herkes herkesi tanır', '22:04'],
        ['me', 'gece 10da ne işi var orda', '22:05'],
        ['them', 'sor kendisine', '22:10'],
      ]},
      { day: '14 Ocak', msgs: [
        ['them', 'otel grubuyla konuştum. teklif hâlâ masada', '18:05'],
        ['me', 'satmıyorum harun', '18:08'],
        ['them', 'bu ihale bizi batırır emre. 3 yeni balon, 2 milyon kredi. ben bu ihaleye imza atmam', '18:12', { ev: 'harun_fight' }],
        ['me', 'o zaman tek imzayla girerim', '18:15'],
        ['them', 'sen bilirsin', '18:30'],
      ]},
      { day: '16 Ocak', msgs: [
        ['them', 'hastanedeyim. yolcuların hepsi burda', '08:40'],
        ['them', 'sigortayı aradım. eksper öğlen geliyor', '08:42'],
      ]},
    ],
  },
  {
    id: 'cem', name: 'Cem Arslan (Peri)', initials: 'C', color: '#7A4FB5', last: '08:15', unread: 2,
    status: 'son görülme 08:15',
    days: [
      { day: '12 Ocak', msgs: [
        ['them', 'emre selam. açık konuşayım', '19:38'],
        ['them', 'ihaleye girme emre, pişman olursun. bu sezon herkes için zor geçer', '19:40', { ev: 'cem_threat' }],
        ['me', 'tehdit mi bu cem', '19:52'],
        ['them', 'tavsiye. alan 3 yıllardır bizim', '19:55'],
        ['me', 'çarşamba masada görüşürüz', '19:58'],
      ]},
      { day: '15 Ocak', msgs: [
        ['them', 'istanbuldayım, emitt fuarı. dönünce bir kahve içelim, belki ortak bir yol buluruz', '16:20'],
        ['me', 'bakarız', '18:02'],
      ]},
      { day: '16 Ocak', msgs: [
        ['them', 'emre… duydum. inşallah doğru değildir', '08:14'],
        ['them', 'ben istanbuldayım, ne lazımsa söyleyin', '08:15'],
      ]},
    ],
  },
  {
    id: 'gul', name: 'Gül', initials: 'G', color: '#C25B7A', last: '08:06', unread: 3,
    status: 'son görülme 08:12',
    days: [
      { day: '15 Ocak', msgs: [
        ['them', 'defne seni sordu, yarın uçuştan sonra gelir misin', '20:10'],
        ['me', 'gelirim. pazar kahvaltı bizde', '20:16'],
        ['them', 'ihale ne oldu', '20:17'],
        ['me', "çarşamba. kazanırsak defne'ye bisiklet 🚲", '20:19'],
        ['them', '❤️', '20:19'],
      ]},
      { day: '16 Ocak', msgs: [
        ['them', 'emre iyi misin? haberlerde balon diyorlar', '08:02'],
        ['them', 'emre', '08:05'],
        ['them', 'ne olur aç', '08:06'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Gül', type: 'missed', time: '08:11', day: 'Bugün' },
  { name: 'Gül', type: 'missed', time: '08:06', day: 'Bugün' },
  { name: 'Gül', type: 'missed', time: '08:03', day: 'Bugün' },
  { name: 'Volkan Usta', type: 'missed', time: '07:17', day: 'Bugün' },
  { name: 'Harun', type: 'missed', time: '07:15', day: 'Bugün' },
  { name: 'Yusuf Takip', type: 'missed', time: '07:12', day: 'Bugün' },
  { name: 'Yusuf Takip', type: 'out', time: '05:48', day: 'Bugün', dur: '1 dk' },
  { name: 'Cem Arslan (Peri)', type: 'in', time: '19:36', day: '12 Oca', dur: 'reddedildi' },
];

export const MAILS = [
  {
    id: 'm1', from: 'KaleGüvenlik', addr: 'olay@kaleguvenlik.com.tr', subject: 'Alarm olay günlüğü · Kurt Balon Hangar', time: '06:00', date: '16 Oca', unread: true, ev: 'alarm_sms',
    body: [
      'Abone: Kurt Balon Turizm Ltd. · Hangar, Göreme',
      'Son 24 saatin olay kaydı:',
      '15.01 22:14 · Alarm kuruldu · Kullanıcı 3 (Volkan A.)\n16.01 04:41 · Alarm devre dışı · Kullanıcı 3 (Volkan A.)\n16.01 05:06 · Alarm kuruldu · Kullanıcı 3 (Volkan A.)\n16.01 05:31 · Alarm devre dışı · Kullanıcı 4 (Yusuf D.)',
      'Olağan dışı bir durum fark ederseniz 7/24 hattımızı arayabilirsiniz.',
    ],
  },
  {
    id: 'm2', from: 'Kapadokya Balon Koordinasyon', addr: 'bulten@kapadokyaucus.org', subject: '16.01.2027 uçuş durumu: YEŞİL', time: '05:30', date: '16 Oca', unread: false, ev: 'flight_ok',
    body: [
      'Bölge uçuş bayrağı: YEŞİL',
      "Yüzey rüzgârı 3–5 knot, kuzeydoğu. 3.000 ft'e kadar en fazla 8 knot.",
      'Görüş açık. Sıcaklık -4°C. Kalkış penceresi 06:45 – 07:30.',
    ],
  },
  {
    id: 'm3', from: 'Nevşehir İl Kültür ve Turizm', addr: 'ihale@nevsehirkulturturizm.gov.tr', subject: 'Göreme 3 No\'lu Kalkış Alanı tahsis ihalesi', time: '11:20', date: '11 Oca', unread: false, ev: 'tender_mail',
    body: [
      'Sayın Kurt Balon Turizm Ltd. Şti.,',
      "Göreme 3 numaralı kalkış alanının 2027–2030 dönemi kullanım hakkı için ihale 20 Ocak 2027 Çarşamba saat 10:00'da yapılacaktır.",
      "Şartname madde 7: Son 12 ay içinde SHGM'ye bildirilmiş kaza veya ciddi olay kaydı bulunan işletmeler değerlendirmeye alınmaz.",
      'Teklif veren işletmeler: Kurt Balon, Peri Balon, Göreme Gökyüzü.',
    ],
  },
  {
    id: 'm4', from: 'Anadolu Hava Sigorta', addr: 'police@anadoluhavasigorta.com', subject: 'Poliçeniz yenilendi', time: '09:40', date: '2 Oca', unread: false,
    body: [
      'TC-BKD ve TC-BKE tescilli balonlarınızın gövde ve yolcu sorumluluk sigortası yenilenmiştir.',
      'Teminat: 12.000.000 TL. Sigortalı: Kurt Balon Turizm Ltd. (Emre Kurt %60, Harun Yıldırım %40).',
    ],
  },
  {
    id: 'm5', from: 'Ürgüp Koleji', addr: 'veli@urgupkoleji.k12.tr', subject: '1-B sınıfı karne günü', time: '14:00', date: '8 Oca', unread: false,
    body: ['Sayın veli, karneler 22 Ocak Cuma 10:00\'da sınıfta verilecektir. Defne\'nin resim dersindeki "balonlar" çalışması okul panosunda sergilenmektedir.'],
  },
];

export const SMS = [
  { from: 'KaleGüvenlik', text: 'Hangar alarmı kuruldu. Kullanıcı 3.', time: '16 Oca 05:06' },
  { from: 'KaleGüvenlik', text: 'Hangar alarmı devre dışı bırakıldı. Kullanıcı 3.', time: '16 Oca 04:41' },
  { from: 'Banka', text: 'Kartınızdan 6.400,00 TL harcama yapıldı. AVANOS LPG', time: '15 Oca' },
  { from: 'SHGM e-Lisans', text: 'BL-0417 numaralı pilot lisansınızın sağlık sertifikası 30 gün içinde yenilenmelidir.', time: '9 Oca' },
];

export const NOTES = [
  { id: 'n1', title: 'ihale', date: '14 Oca 23:10', body: "- teklif dosyası: 3 balon, 2 pilot daha\n- harun imzalamazsa tek imza yeter mi? avukata sor\n- volkan peri'nin pikabında ne arıyordu? sor. ama nasıl sorulur. 12 yıllık adam\n- defne'nin bisikleti 🚲" },
  { id: 'n2', title: 'uçuş öncesi', date: '3 Eki', body: 'her uçuştan önce:\n- valf mühürleri sağlam mı (volkan kırmızı boyayla mühürler. çatlaksa uçma)\n- pilot alevi + 2 ana valf test\n- yakıt: 8 tüp\n- yolculara iniş pozisyonu. iki kez anlat.' },
  { id: 'n3', title: 'kodlar', date: '20 Ağu', body: 'hangar alarmı: 1 ben, 2 harun, 3 volkan, 4 yusuf\nwifi: gorempilot26\nhangar kapı: 0904' },
];

export const PHOTOS = [
  { id: 'p_balloon', art: 'balloon|TC-BKD 1907 · DEFNE|dusk', date: '16 Oca 2027', time: '06:44', file: 'IMG_20270116_064402.jpg', cam: 'Arka kamera', size: '3,8 MB', loc: 'Göreme kalkış alanı 3' },
  { id: 'p_form', art: 'doc|ÖN UÇUŞ KONTROL · TC-BKD', date: '15 Oca 2027', time: '22:05', file: 'IMG_20270115_220511.jpg', cam: 'Arka kamera', size: '2,4 MB', loc: 'Kurt Balon hangarı, Göreme', ev: 'preflight_doc' },
  { id: 'p_pickup', art: 'car|50 PB 112|night|#E8E8E8', date: '13 Oca 2027', time: '21:38', file: 'IMG_20270113_213840.jpg', cam: 'Arka kamera · 4x yakınlaştırma', size: '1,9 MB', loc: 'Avanos, Peri Balon deposu önü', ev: 'pickup_photo' },
  { id: 'p_receipt', art: 'receipt|AVANOS LPG · 15.01.2027 17:20 · 8 tüp propan · 6.400,00 TL · teslim: Y. Demirci', date: '15 Oca 2027', time: '17:24', file: 'IMG_20270115_172401.jpg', cam: 'Arka kamera', size: '1,1 MB', loc: 'Avanos' },
  { id: 'p_hangar', art: 'building|KURT BALON|snow', date: '10 Oca 2027', time: '15:02', file: 'IMG_20270110_150230.jpg', cam: 'Arka kamera', size: '3,0 MB', loc: 'Göreme' },
  { id: 'p_map', art: 'map|16.01 · ALAN 3 → ÇAVUŞİN', date: '15 Oca 2027', time: '21:50', file: 'IMG_20270115_215012.jpg', cam: 'Ekran görüntüsü', size: '0,8 MB', loc: 'Göreme' },
  { id: 'p_defne', art: 'portrait|Defne 7 yaşında|day|#E07A9B', date: '3 Oca 2027', time: '15:12', file: 'IMG_20270103_151204.jpg', cam: 'Arka kamera', size: '2,6 MB', loc: 'Ürgüp' },
];

export const KARE = {
  me: { user: 'kurtbalon.emre', name: 'Emre Kurt', bio: 'Pilot · Kurt Balon\n3.100 saat havada, hâlâ ilk günkü gibi', posts: 312, followers: '8.940', following: 280 },
  stories: [
    { user: 'volkan.ates', color: '#C96A3B', art: 'balloon|ALAN 3|dusk', time: '3 sa', caption: 'günaydın kapadokya', meta: 'Göreme · 06:31' },
    { user: 'cemarslan.peri', color: '#7A4FB5', art: 'shop|PERİ BALON · B-14|night|#7A4FB5', time: '4 sa', caption: 'stand kurulumu, uyku yok', meta: 'TÜYAP Fuar Merkezi, Beylikdüzü · 05:20', ev: 'cem_alibi' },
    { user: 'harun.yildirim', color: '#5E7F6A', art: 'sign|KAYSERİ ERKİLET · DIŞ HATLAR GELİŞ|night', time: '5 sa', caption: 'uyumayan tek adam ✈️ almanlar hoş geldi', meta: 'Kayseri Erkilet Havalimanı · 04:47', ev: 'harun_alibi' },
  ],
  feed: [
    { user: 'harun.yildirim', color: '#5E7F6A', art: 'pool|Kapadokya Cave Resort|day', loc: 'Uçhisar', likes: '96', caption: 'yeni ortaklıklar, yeni ufuklar 🤝', time: '2 gün önce', comments: [['kurtbalon.emre', 'hayırdır harun']] },
    { user: 'gul.kurt', color: '#C25B7A', art: 'portrait|Defne 7 yaşında|day|#E07A9B', loc: 'Ürgüp', likes: '211', caption: 'bizim pilot kız 7 oldu 🎈', time: '3 Ocak', comments: [['kurtbalon.emre', 'babasının balonu ❤️']] },
    { user: 'peribalon', color: '#7A4FB5', art: 'car|50 PB 112|day|#E8E8E8', loc: 'Avanos', likes: '412', caption: 'Takip ekibimiz her sabah sizinle 🚐🎈 #peribalon', time: '28 Aralık', ev: 'peri_post', comments: [['volkan.ates', '🔥🔥'], ['cemarslan.peri', 'en iyi ekip']] },
  ],
  myGrid: ['balloon||dusk', 'balloon|TC-BKD|day', 'mountain||snow', 'balloon||snow', 'portrait||day|#E07A9B', 'building|KURT BALON|snow'],
};

export const VOICE = {
  name: 'Kayıt 07:09',
  date: '16 Oca 2027, 07:09',
  dur: 104,
  ev: 'voice',
  lines: [
    [1, '[brülör sesi, rüzgâr]', 'sfx'],
    [5, 'Emre: Kayıt alıyorum. Saat yedi dokuz. TC-BKD, on altı yolcu. Ana valf cevap vermiyor.', 'v1'],
    [13, '[valf tıkırtısı, alev yok]', 'sfx'],
    [17, 'Emre: İkinci brülör de yok. Pilot alevi yanıyor, ana alev yok.', 'v1'],
    [24, "Emre: Yusuf, Yusuf beni duyuyor musun? Ana valf yok. Güvercinlik'e iniyorum, sert iniş.", 'v1'],
    [32, 'Yusuf, telsizden: Duydum abi! Yoldayım, arkandayım!', 'v3'],
    [38, 'Emre: Ladies and gentlemen, landing position! Dizler kırık, iplere tutunun, başınızı kaldırmayın!', 'v1'],
    [47, 'Yolcu: Oh my God…', 'v2'],
    [52, 'Emre: Bu mühür… mühür kırık. Dün gece sağlamdı, fotoğrafını çektim. Kim açtı bunu?', 'v1'],
    [61, '[sıvı ateş vanası, kısa bir alev]', 'sfx'],
    [66, 'Emre: Eğil! Herkes eğilsin!', 'v1'],
    [72, '[sert çarpma, sepet sürükleniyor]', 'sfx'],
    [81, '[ağlama, bağırışlar]', 'sfx'],
    [88, 'Yolcu: The pilot! Help, the pilot is not moving!', 'v2'],
    [96, '[uzaktan siren]', 'sfx'],
    [102, '[kayıt devam ediyor]', 'sfx'],
  ],
};

export const VOICE_OTHERS = [['Uçuş kaydı 14.01', '14 Oca 2027 · 07:05', 412], ['Defne şarkı söylüyor', '3 Oca 2027 · 15:20', 48]];

export const FIND = [
  { name: 'Volkan Ateş', color: '#C96A3B', place: 'Kurt Balon hangarı, Göreme', time: 'Son konum 04:58', status: "Paylaşımı 05:03'te durdurdu", x: 0.42, y: 0.4, ev: 'volkan_find' },
  { name: 'Yusuf Demirci', color: '#4F7CA8', place: 'Güvercinlik Vadisi, Göreme', time: 'Şimdi', status: 'Paylaşıyor', x: 0.6, y: 0.56 },
  { name: 'Harun Yıldırım', color: '#5E7F6A', place: 'Nevşehir Devlet Hastanesi', time: 'Şimdi', status: 'Paylaşıyor', x: 0.82, y: 0.2 },
  { name: 'Gül', color: '#C25B7A', place: 'Ürgüp', time: 'Şimdi', status: 'Paylaşıyor', x: 0.88, y: 0.78 },
];

export const NOTIF_HISTORY = [
  { app: 'Sohbet', who: 'Gül', text: 'emre iyi misin? haberlerde balon diyorlar', time: '08:02' },
  { app: 'Sohbet', who: 'Kurt Balon Ekip', text: 'Volkan: nasıl olur ya. sabah kontrol…', time: '07:40' },
  { app: 'Sohbet', who: 'Kurt Balon Ekip', text: 'Yusuf: DÜŞTÜ. güvercinlik. 112yi aradım', time: '07:13' },
  { app: 'Kare', who: 'volkan.ates', text: 'bir hikâye paylaştı', time: '06:31' },
  { app: 'Sohbet', who: 'Volkan Usta', text: "abi bugün defne'yle uçma. 2 numarayı al. sorma ne olur", time: '06:21', key: true, ev: 'deleted_warn' },
  { app: 'E-posta', who: 'KaleGüvenlik', text: 'Alarm olay günlüğü · Kurt Balon Hangar', time: '06:00' },
  { app: 'E-posta', who: 'Kapadokya Balon Koordinasyon', text: '16.01.2027 uçuş durumu: YEŞİL', time: '05:30' },
  { app: 'Kare', who: 'cemarslan.peri', text: 'bir hikâye paylaştı', time: '05:20' },
  { app: 'Mesajlar', who: 'KaleGüvenlik', text: 'Hangar alarmı kuruldu. Kullanıcı 3.', time: '05:06' },
  { app: 'Kare', who: 'harun.yildirim', text: 'bir hikâye paylaştı', time: '04:47' },
  { app: 'Mesajlar', who: 'KaleGüvenlik', text: 'Hangar alarmı devre dışı bırakıldı. Kullanıcı 3.', time: '04:41' },
];

export const CONTACTS = [['Gül', '#C25B7A'], ['Harun', '#5E7F6A'], ['Volkan Usta', '#C96A3B'], ['Yusuf Takip', '#4F7CA8'], ['Cem Arslan (Peri)', '#7A4FB5'], ['KaleGüvenlik', '#6F7A66']];

export const PAIRS = [
  [['pickup_photo', 'peri_post'], "Volkan'ın gece bindiği beyaz pikap, Peri Balon'un takip aracı."],
  [['alarm_sms', 'preflight_doc'], "Valfler 22:05'te mühürlüydü. Gece 04:41'de hangara biri girdi, Volkan'ın koduyla."],
  [['advance_chat', 'pickup_photo'], "Avans istedi, alamadı. Peri'nin pikabına bindiği gecenin sabahı parayı \"halletti\"."],
  [['harun_alibi', 'cem_alibi'], "Alarm kapatıldığında Harun Kayseri'de, Cem İstanbul'daydı. Hangara giren ikisi de değil."],
  [['deleted_warn', 'voice'], 'Volkan neyin bozulacağını kalkıştan önce biliyordu. Emre havada fark etti.'],
];

export const TIMELINE = [
  ['15 Oca 22:05', 'Volkan ön uçuş kontrol formunu imzalıyor', false],
  ['16 Oca 06:52', 'TC-BKD "Defne" 16 yolcuyla kalkıyor', false],
  ['16 Oca 07:11', 'Balon Güvercinlik Vadisi\'nin yamacına çarpıyor', true],
  ['16 Oca 08:30', 'Telefon sepetin içinde bulunuyor', false],
];

export const TIPS = {
  p_form: 'Formda iki ana valfin yanında "kırmızı mühür ✓" yazıyor. Altında imza: V. Ateş. Saat 22:05.',
  p_pickup: 'Arabaya binen adamın sırtında turuncu Kurt Balon montu var. Plakayı aklında tut.',
  voice: 'Emre sorunu fark edince kayda başlamış. 52. saniyeye dokun.',
  notif: '06:21: Volkan\'ın sildiği mesaj. Kalkıştan 31 dakika önce.',
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 35, title: 'Son dakika', text: "Göreme'de sıcak hava balonu Güvercinlik Vadisi'ne sert iniş yaptı. Pilot hayatını kaybetti, 16 yolcu hastaneye kaldırıldı." },
  { id: 'volkan1', kind: 'msg', chat: 'volkan', after: 110, texts: ['emre abinin telefonu kimde', 'polis mi aldı', 'ben her şeyi kontrol ettim yemin ederim. form ortada'] },
  { id: 'volkan2', kind: 'msg', chat: 'volkan', ev: 'alarm_sms', afterEvent: 'volkan1', delay: 30, texts: ['bana daha kimse bir şey sormadı', 'harun abi sabah ilk iş sigortayı aramış', 'onu da sorun bence'] },
  { id: 'r_alibi', kind: 'radio', ev: 'harun_alibi', text: "Harun Yıldırım'ın havalimanı kaydı doğrulandı. 04:30'dan beri Erkilet'teymiş. Hangarın kapısını o açmamış." },
  { id: 'r_valve', kind: 'radio', ev: 'voice', text: 'SHGM uzmanı aradı. İki ana valfte de conta yok. Yıpranmış değil, yok. Biri sökmüş.' },
  { id: 'cem1', kind: 'msg', chat: 'cem', count: 6, texts: ['polis beni aramış', 'ben üç gündür istanbuldayım, fuardayım. herkes gördü', "emre'yle kavgalıydık ama böyle bir şey… asla"] },
];

export const ACCUSE = {
  who: [
    { id: 'volkan', label: 'Volkan Ateş' },
    { id: 'cem', label: 'Cem Arslan' },
    { id: 'harun', label: 'Harun Yıldırım' },
    { id: 'accident', label: 'Kimse, teknik arıza' },
  ],
  why: [
    { id: 'tender', label: 'Rakip şirketten alınan para, ihale' },
    { id: 'insurance', label: 'Sigorta parası' },
    { id: 'partner', label: 'Şirket satışı, ortaklık kavgası' },
    { id: 'grudge', label: 'Kişisel kin' },
  ],
  answer: { who: 'volkan', why: 'tender' },
  claims: [
    { text: 'Dün akşam onda kontrolü yaptım, valfleri mühürledim, eve gittim. Ondan sonra o balona kimse dokunmadı. Ben sabah doğrudan alana geldim.', ok: ['alarm_sms', 'volkan_find'], reply: 'Alarm… Şey. Çantamı hangarda unutmuştum, telefonun şarjı içindeydi. Beş dakika uğradım. Balona dokunmadım.' },
    { text: 'Balonda bir sorun olduğunu bilsem Emre abiyi uyarırdım. Abim gibiydi. Hiçbir şey bilmiyordum.', ok: ['deleted_warn'], reply: '…Yazdım. Sonra sildim. Abi sorardı, neden diye. Ne diyecektim?' },
    { text: "Peri Balon'la ne işim olur? On iki yıldır Kurt Balon'dayım. Cem Arslan'ın yüzünü bile doğru dürüst görmedim.", ok: ['pickup_photo', 'advance_chat', 'peri_post'], reply: "Cem değil. Operasyon müdürleri Okan. Ev sahibi kapıya dayanmıştı. \"İhaleden önce küçük bir olay olsun, kimse yaralanmasın\" dedi. İki yüz elli bin." },
    { text: 'Valf eskiydi, arıza yaptı. Ya da rüzgâr döndü. Balonculukta kaza olur, herkes bilir.', ok: ['voice', 'preflight_doc', 'flight_ok'], reply: 'Contaları ben çıkardım. Pilot alevi yanıyordu… Abi indirirdi. Hep indirirdi. Sert bir iniş, bir tutanak, ihaleden düşecektiniz, o kadar. Yolcuları eğdi. Kendisi niye eğilmedi…' },
  ],
};

export const ENDING = {
  title: 'Volkan Ateş saat 15:10\'da tutuklandı.',
  paras: [
    "Gece 04:41'de hangara girip iki ana valfin contasını söktüğünü anlattı. Pilot alevi yanacak, Emre balonu sert bir inişle indirecekti. SHGM'ye bir olay raporu, ihaleden bir eleme. Peri Balon'un operasyon müdürü ona bunun için 250 bin lira vermişti.",
    'Kalkıştan yarım saat önce cesareti kırıldı, Emre\'ye yazdı. Üç dakika sonra mesajı sildi ve bir hikâye paylaştı: "günaydın kapadokya".',
    'Emre son iki dakikasında on altı yolcuyu sepetin dibine eğdi. Hepsi yaşıyor. Kendisi valfin başında, ayakta kaldı.',
    "İhale ertelendi. Peri Balon'un operasyon müdürü iki gün sonra gözaltına alındı. Gül Kurt, Defne'nin bisikletini kendisi aldı.",
  ],
  art: 'balloon|DEFNE|dusk', credit: 'TC-BKD "Defne" · 2019 – 2027',
  motive: "Volkan'ı buldun ama sebebi yanlış kurdun. Avukatı paranın Peri Balon'dan geldiğini kimsenin göstermediğini söyledi; dosya \"taksirle ölüm\"e döndü.",
  weak: 'Volkan\'ın yalanlarını çürütemedin. Formdaki imzasını gösterip "ben işimi yaptım" dedi. Tutuksuz yargılanmak üzere serbest kaldı.',
  wrong: {
    cem: "Cem Arslan gözaltına alındı. Ama hangarın alarmı kapatıldığında İstanbul'da, fuar alanındaydı; onlarca kişi gördü. Valfe dokunan el başka birinindi.",
    harun: "Harun Yıldırım sigortayı ilk arayan kişiydi, ama gece 04:47'de Kayseri'de, havalimanındaydı. Hangarın kapısını onun kodu açmadı.",
    accident: "Dosya teknik arıza olarak kapandı. Kurt Balon ihaleden elendi; alan 3'ten artık Peri Balon'un balonları kalkıyor.",
  },
};
