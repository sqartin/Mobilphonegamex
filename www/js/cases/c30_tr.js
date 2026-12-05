// "Son Dosya": 30. bölüm, sezon finali. Komiser Aylin Sarp'ın telefonu.

export const META = { title: 'Son Dosya', place: 'Vatan Caddesi, İstanbul', season: 3 };

export const CASE = {
  id: 30,
  fileNo: '2027/1231',
  owner: 'Aylin Sarp',
  tagline: 'Bu sefer telefon Komiser Aylin\'in. Kendi binasının otoparkında saldırıya uğradı. Yaşıyor.',
  briefing: [
    '31 Aralık, 00:20. İstanbul Emniyet Müdürlüğü, Vatan Caddesi. B2 otoparkı.',
    'Komiser Aylin Sarp 23:34\'te arabasının yanında baygın bulundu. Başından ağır yaralı, Cerrahpaşa\'da ameliyatta. Hayatta.',
    'Otopark kameraları o saatte "bakımdaydı". Telefonu arabanın altına kaymıştı. Başkomiser Ekinci onu teknik birime değil, sana verdi.',
  ],
  radio: 'Ben Başkomiser Nazlı Ekinci. Aylin\'in telsizi artık bende. Bu telefonu senden başkası açmayacak. Kimseye bir şey söyleme. Bu binada kime güvenebileceğimizi bilmiyorum.',
  radioFrom: 'Telsiz · Başkomiser Nazlı Ekinci',
  phone: 'Arabanın altında, ekranı yere dönük bulundu. Çatlak yok, şarjı %9. Şifre ekranı rakam değil, kelime istiyor.',
  pinHints: [
    'Masasındaki not: birlikte çözdüğünüz ilk dosya. Oyunun ilk bölümünün adı neydi?',
    'İlk dosyanın adı "Son Kare"ydi. Boşluksuz yaz.',
  ],
  date: 'Cuma, 31 Aralık', dateShort: 'Cum 31 Ara', clock: '01:20', battery: 9,
  rain: false, wifi: 'IEM_PERSONEL', device: 'Nova 8',
  weather: { temp: '3°', place: 'Fatih, açık', city: 'Fatih', now: 'Açık · Hissedilen 0°', desc: 'Sabaha kadar açık ve rüzgârsız', note: 'Dün gece kuru bir geceydi. Harbiye\'den Vatan Caddesi\'ne gece trafiğinde 15–20 dakika.' },
  map: { street: 'Vatan Cd.', water: 'Haliç' },
  lock: [
    ['Rıza Demir · Md. Yrd.', 'Aylin? Haberi şimdi aldım…', '23:58'],
    ['İpek', 'abla neredesin savcı kapıda bekliyor', '23:12'],
    ['Nazlı Ekinci', 'aradın mı? gösterideyim, çıkınca ararım', '22:58'],
    ['0532 400 77 07', 'Gelen arama · 0:41', '22:51', 'phone'],
  ],
  question: 'Komiser Aylin Sarp\'a kim saldırdı?',
  room: 'Sorgu odası · Vatan Caddesi, 4. kat · 05:50',
  victim: {
    name: 'Aylin Sarp', age: 44, job: 'Komiser, Cinayet Büro',
    reportTitle: 'Olay yeri ve hastane raporu',
    facts: [
      ['Bulunduğu', '30 Aralık 23:34, Emniyet B2 otoparkı, arabasının yanında. Yaşıyor.'],
      ['Durumu', 'Cerrahpaşa, yoğun bakım. Ameliyattan çıktı, bilinci kapalı.'],
      ['Masasındaki yapışkan not', '"şifre: birlikte çözdüğümüz ilk dosyanın adı"'],
      ['Kedisi', 'Savcı. Bu gece kız kardeşi İpek\'te kalıyor.'],
    ],
    coroner: 'Başın arka tarafına tek darbe: düşmeyle değil, sert bir cisimle. Saldırı 23:10 ile 23:30 arası. Arabanın kapısında eldivenli, yarım bir el izi. Çanta, cüzdan, silah yerinde; hiçbir şey alınmamış. Telefonun ses kaydı 25 dakika açık kalmış.',
    pin: 'sonkare', lockType: 'word',
  },
  suspects: [
    { id: 'riza', name: 'Rıza Demir', role: 'Emniyet Müdür Yardımcısı, Aylin\'in amiri', note: 'Saldırı saatinde Harbiye\'deki Polis Vakfı gecesinde konuşma yaptığını söylüyor; vakfın paylaşımı da öyle diyor. Soruşturmayı bizzat yürütmek istiyor.', color: '#3E4A61' },
    { id: 'orhan', name: 'Orhan Karaca', role: 'İzmir liman dosyasının sanığı', note: 'Aylin onu ekimde İzmir\'de tutuklatmıştı. Geçen hafta tutuksuz yargılanmak üzere tahliye edildi ve Aylin\'e "sizi unutmadım" diye mesaj attı.', color: '#B8752E' },
    { id: 'selim', name: 'Selim Okur', role: 'Komiser yardımcısı, Aylin\'in ekibi', note: 'Aylin geçen hafta onu dosya bilgisi sızdırdığı için Teftiş\'e şikâyet etti. Selim dokuz yıllık ortaklığı bitirdiğini söylemiş.', color: '#5B7CC9' },
    { id: 'huseyin', name: 'Hüseyin Kaplan', role: 'B2 otoparkının nöbetçi teknisyeni', note: 'Kameraları 23:00\'te kapatan da, Aylin\'i 23:34\'te bulan da o.', color: '#6F7A66' },
  ],
};

export const EVIDENCE = {
  rd_note:       { title: 'Aylin\'in notu: "0532 400 77 07 · R.D. kim?"', time: '29 Ara 21:20', note: 'Beş dosya, tek numara, tek avukat. Aylin aylardır aynı adamı arıyormuş.', app: 'Notlar', key: true },
  baz_note:      { title: 'Baz kayıtları: hafta içi bu bina, geceleri Anadoluhisarı', time: '29 Ara 21:40', note: 'Numara mesai saatlerinde Vatan Caddesi\'nde. 22 Ağustos\'ta Ankara\'da. Cengiz\'in Passat\'ı Anadoluhisarı\'nda bir kapının önünde.', app: 'Notlar', key: true },
  ankara_duty:   { title: 'Personel: 22 Ağustos Ankara görevi tek kişi', time: '30 Ara 11:05', note: 'Emniyet Müdür Yardımcısı Rıza Demir. Refakat: sivil sürücü Cengiz Aksoy.', app: 'E-posta', key: true },
  call_0532:     { title: '22:51: 0532 400 77 07 Aylin\'i arıyor', time: '30 Ara 22:51', note: '"B2, yirmi üç on. Defteri getir." Aylin sesi tanımış; adını yazmamış.', app: 'Telefon', key: true },
  gala_program:  { title: 'Vakıf gecesi programı: konuşma 22:15', time: '15 Ara 10:00', note: 'Rıza Demir\'in konuşması 22:15\'te. Kıyafet: smokin. Aylin davetliymiş, gitmemiş.', app: 'E-posta', key: true },
  gala_post:     { title: 'Vakfın hikâyesi: "23:05\'te kürsüde"', time: '30 Ara 22:16', note: 'Paylaşım 23:05\'te ama fotoğraf 22:16\'da çekilmiş. Mazeret bir saat erken bitiyor.', app: 'Kare', key: true },
  dashcam:       { title: 'Yol kamerası, 23:11: papyonlu bir adam', time: '30 Ara 23:11', note: 'Park modundaki kamera hareket algılamış. Siyah ceket, beyaz gömlek, boyunda papyon. Üniforma değil.', app: 'Galeri', key: true },
  selim_told:    { title: 'Selim: "müdür bey aradı, binada mısın diye sordu"', time: '30 Ara 22:47', note: 'Vakıf gecesinin ortasında Rıza Demir, Aylin\'in binada olup olmadığını öğrenmek istemiş. Bulut bağlantısını da sormuş.', app: 'Sohbet', key: true },
  camera_off:    { title: 'Kameralar "bakımda": talimat Özel Kalem\'den', time: '30 Ara 22:48', note: 'B2 kameraları 23:00–23:40 kapalı. Talimat Müdür Yardımcılığı\'ndan, sözlü. Bakım takviminde yok.', app: 'E-posta', key: true },
  voice:         { title: 'Ses kaydı, 23:10 (25 dk)', time: '30 Ara 23:10', note: 'Aylin aşağı inerken kaydı açmış. Adam defteri istiyor; "seni cinayete ben aldım" diyor. Aylin: "Defter bende değil. Ortağımda."', app: 'Ses Kaydedici', key: true },
  defter_pages:  { title: 'Sedat Kaya\'nın defteri: "R.D. payı"', time: '11 Ara 09:30', note: 'Uzmanın Kasa\'dan gönderdiği 14 sayfa. Son satır: 15 Eylül, R.D. payı, 1.200.000 ₺.', app: 'E-posta', key: true },
  case_removed:  { title: 'Rıza Demir: "Sedat Kaya dosyasıyla ilginiz kesilmiştir"', time: '28 Ara 17:10', note: 'Resmî, kibar, prosedüre uygun. Aylin cevap olarak tek kelime yazmış.', app: 'E-posta' },
  riza_early:    { title: 'Rıza, 23:31: "gece nasıl geçiyor?"', time: '30 Ara 23:31', note: 'Saldırıdan yirmi dakika sonra, Aylin bulunmadan üç dakika önce. Aylin\'e hiç böyle bir şey sormamış.', app: 'Sohbet' },
  orhan_threat:  { title: 'Orhan Karaca: "sizi unutmadım"', time: '27 Ara 20:14', note: 'Tahliyesinden bir gün sonra. Tehdit açık.', app: 'Ayarlar' },
  orhan_izmir:   { title: 'İzmir: Karaca 22:32\'de karakolda imzada', time: '30 Ara 22:41', note: 'Adli kontrol imzası, Karşıyaka. 23:10\'da İstanbul\'da olması imkânsız.', app: 'Sohbet', alibi: 'orhan' },
  selim_teftis:  { title: 'Teftiş: Selim Okur hakkında şikâyet', time: '27 Ara 16:30', note: 'Aylin, Sedat dosyasının bilgilerini sızdırdığı için Selim\'i şikâyet etmiş. Selim\'in kızgın olmak için sebebi var.', app: 'E-posta' },
  selim_find:    { title: 'Selim bütün gece Esenyurt\'ta olay yerinde', time: '30 Ara 23:15', note: 'Konumu 22:35\'ten beri Esenyurt\'ta; ekip grubuna olay yerinden yazıyor.', app: 'Bul', alibi: 'selim' },
  huseyin_found: { title: 'Yol kamerası, 23:34: üniformalı biri koşuyor', time: '30 Ara 23:34', note: 'Hüseyin 23:34\'te koşarak geliyor. 23:21\'den beri kapıdan "çıkmadınız mı" diye yazıyor. 23:11\'deki siluet o değil.', app: 'Galeri', alibi: 'huseyin' },
};

export const HINTS = [
  'Şifre bir kelime. Masasındaki not birlikte çözdüğünüz ilk dosyayı soruyor.',
  'Aylin R.D.\'yi nasıl aradığını notlarına yazmış. Notlar\'dan başla.',
  'Saldırı saatinde kim neredeydi? Bul\'daki ekip konumuna ve İzmir\'den gelen mesaja bak.',
  'Rıza Demir\'in mazereti vakfın paylaşımı. Kare\'deki hikâyenin altındaki küçük yazıyı, sonra davetiyedeki programı oku.',
  'Arabanın yol kamerası park modunda fotoğraf çekmiş. Galeride 23:11\'deki kareyi yakınlaştır.',
  'Selim 22:47\'de yazmış: o saatte Aylin\'in binada olup olmadığını kim merak etti?',
  'Aylin\'i 22:51\'de arayan numara bildirim geçmişinde. Bu numarayı daha önce gördün.',
  'Ses kaydındaki adam "seni cinayete ben aldım" diyor. Bunu yapan kimdi? İpek\'le eski yazışmalarına bak.',
];

export const CHATS = [
  {
    id: 'ipek', name: 'İpek', initials: 'İ', color: '#C25B8A', last: '00:41', unread: 4,
    status: 'son görülme 00:42',
    days: [
      { day: '12 Eylül', msgs: [
        ['them', 'o seni cinayete aldıran rıza bey hâlâ kek gönderiyor mu 😄', '18:20'],
        ['me', 'gönderiyor. yemiyorum. savcı kokluyor o da yemiyor. akıllı kedi', '18:31'],
        ['them', 'kediye savcı adı koyan kadın', '18:32'],
        ['me', 'dosyaları devirip itiraz ediyor. tam savcı', '18:33'],
      ]},
      { day: '30 Aralık', msgs: [
        ['them', 'abla cumartesi annemin mezarı unutma', '19:02'],
        ['me', 'unutmam. çiçeği ben alıyorum, sen yine yanlış alırsın', '19:10'],
        ['them', '😒 karanfil yanlış değil', '19:10'],
        ['me', 'annem karanfil sevmezdi ipek', '19:11'],
        ['me', 'bu gece savcı sende kalsın, geç kalacağım. somonlu mama. tavuklu YEMİYOR', '22:30'],
        ['them', 'hakaret sayıyor biliyorum 🙄', '22:31'],
        ['them', 'abla neredesin savcı kapıda bekliyor', '23:12'],
        ['them', 'abla?', '23:48'],
        ['them', 'hastaneden aradılar', '00:40'],
        ['them', 'geliyorum', '00:41'],
      ]},
    ],
  },
  {
    id: 'riza', name: 'Rıza Demir · Md. Yrd.', initials: 'RD', color: '#3E4A61', last: '23:58', unread: 2,
    status: 'son görülme 00:15',
    days: [
      { day: '15 Aralık', msgs: [
        ['them', 'Aylin kızım, Sedat Kaya dosyasında Ankara\'yla koordinasyonu sen yapma. Yorma kendini. Senin iyiliğin için.', '09:12'],
        ['me', 'peki müdürüm', '09:40'],
      ]},
      { day: '28 Aralık', msgs: [
        ['them', 'Dosya resmen Ankara\'ya geçti, yazısını gönderdim. Kırılma.', '17:12'],
        ['me', 'kırılmadım müdürüm. alıştım', '17:30'],
      ]},
      { day: '30 Aralık', msgs: [
        ['them', 'Akşam vakıftasın değil mi? Smokinin yoksa ayarlatırım 😄', '18:30'],
        ['me', 'kedim var müdürüm. gelemem', '18:41'],
        ['them', 'Kedine selam. Yine kek gönderirim.', '18:42'],
        ['them', 'Gece nasıl geçiyor? Kedine selam.', '23:31', { ev: 'riza_early' }],
        ['them', 'Aylin? Haberi şimdi aldım. Hastaneye geçiyorum. Dayan kızım.', '23:58'],
      ]},
    ],
  },
  {
    id: 'selim', name: 'Selim', initials: 'S', color: '#5B7CC9', last: '22:50', unread: 0,
    status: 'son görülme 23:53',
    days: [
      { day: '27 Aralık', msgs: [
        ['me', 'selim. sedat dosyasındaki bilgiler dışarı çıkıyor. kime anlattın', '11:02'],
        ['them', 'abla kimseye', '11:05'],
        ['me', 'teftişe yazdım. kusura bakma', '16:35'],
        ['them', 'ciddi misin', '16:40'],
        ['them', 'dokuz yıl abla. dokuz yıl', '16:40'],
      ]},
      { day: '30 Aralık', msgs: [
        ['them', 'abla müdür bey aradı az önce. binada mısın diye sordu, dedim odanın ışığı yanıyordu çıkarken. iyi misin?', '22:47', { ev: 'selim_told' }],
        ['them', 'bir de geçen hafta bulut linkini sormuştu. bir tek ona söyledim abla. teftişe yazdığın şey buydu di mi. özür dilerim', '22:49', { ev: 'selim_told' }],
        ['me', 'sonra konuşuruz selim. neredesin', '22:50'],
        ['them', 'esenyurt\'tayım olay yerinde, 1\'e kadar buradayım', '22:50'],
      ]},
    ],
  },
  {
    id: 'huseyin', name: 'Hüseyin (B2 nöbet)', initials: 'H', color: '#6F7A66', last: '23:33', unread: 3,
    status: 'son görülme 23:33',
    days: [
      { day: '29 Aralık', msgs: [
        ['me', 'hüseyin kulübeye simit bıraktım 🥯', '08:10'],
        ['them', 'allah razı olsun komiserim', '08:12'],
      ]},
      { day: '30 Aralık', msgs: [
        ['them', 'komiserim kameraları kapattık talimatla. b2\'de arabanız var haberiniz olsun 🙏', '23:04'],
        ['me', 'kimden talimat', '23:05'],
        ['them', 'özel kalemden geldi. müdür yardımcılığı. bakım diyorlar', '23:06', { ev: 'camera_off' }],
        ['me', 'sağ ol', '23:06'],
        ['them', 'komiserim çıkmadınız mı, kapıdan geçmediniz', '23:21'],
        ['them', 'komiserim?', '23:31'],
        ['them', 'iniyorum', '23:33', { ev: 'huseyin_found' }],
      ]},
    ],
  },
  {
    id: 'ufuk', name: 'Ufuk Demirtaş (İzmir)', initials: 'U', color: '#B8752E', last: '22:41', unread: 1,
    status: 'son görülme 22:44',
    days: [
      { day: '28 Aralık', msgs: [
        ['me', 'karaca tahliye olmuş. bana mesaj atmış', '10:15'],
        ['them', 'gördüm. adli kontrol: her akşam 22:30\'da karşıyaka karakoluna imza. kaçamaz', '10:22'],
        ['me', 'kaçar. ama imzaya gelir', '10:23'],
      ]},
      { day: '30 Aralık', msgs: [
        ['them', 'karaca bu akşam da imzaya geldi, 22:32. yanında avukat yok artık 😏 sedat\'ın yerine kimseyi bulamamış', '22:41', { ev: 'orhan_izmir' }],
      ]},
    ],
  },
  {
    id: 'nazli', name: 'Nazlı Ekinci', initials: 'NE', color: '#7A5C99', last: '23:46', unread: 3,
    status: 'son görülme 00:20',
    days: [
      { day: '30 Aralık', msgs: [
        ['me', 'abla yarın 08:00 seni görmem lazım. binada değil. çengelköy, iskeledeki çay bahçesi', '20:40'],
        ['them', 'bu kadar gizem yeter aylin. ne oluyor', '20:44'],
        ['me', 'yarın. dosyayı getireceğim. kimseye söyleme. kimseye', '20:45'],
        ['them', 'tamam. simit benden', '20:46'],
        ['me', 'Cevapsız sesli arama', '22:54', { sys: true }],
        ['them', 'aradın mı? oğlanın gösterisindeyim, çıkınca ararım', '22:58'],
        ['them', 'aylin', '23:46'],
        ['them', 'aylin lütfen', '23:46'],
      ]},
    ],
  },
  {
    id: 'ekip', name: 'Cinayet Büro · Ekip', initials: 'CB', color: '#4A6670', last: '23:55', unread: 6, group: true,
    status: 'Kader, Selim, Nazlı Ekinci, Sen',
    days: [
      { day: '30 Aralık', msgs: [
        ['Kader', 'esenyurt\'ta ihbar var, kim çıkıyor', '21:58'],
        ['Selim', 'ben çıkıyorum', '22:00'],
        ['Selim', 'olay yerindeyim. savcı yolda', '22:36'],
        ['Selim', 'erkek, 40lı yaşlar, ateşli silah. teknik ekip geldi', '23:15', { ev: 'selim_find' }],
        ['Kader', 'arkadaşlar… aylin komiserim b2\'de bulunmuş. cerrahpaşa\'ya götürüyorlar', '23:52'],
        ['Selim', 'NE', '23:53'],
        ['Nazlı Ekinci', 'herkes yerinde kalsın. kimse kimseyle konuşmasın. telefonu ben alıyorum.', '23:55'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'İpek', type: 'missed', time: '23:48', day: 'Dün', dur: '' },
  { name: 'Nazlı Ekinci', type: 'out', time: '22:54', day: 'Dün', dur: 'cevapsız' },
  { name: '0532 400 77 07', type: 'in', time: '22:51', day: 'Dün', dur: '0:41' },
  { name: 'İpek', type: 'in', time: '21:10', day: 'Dün', dur: '6 dk' },
  { name: 'Ufuk Demirtaş (İzmir)', type: 'out', time: '10:20', day: '28 Ara', dur: '3 dk' },
  { name: 'Rıza Demir · Md. Yrd.', type: 'in', time: '17:15', day: '28 Ara', dur: '2 dk' },
];

export const MAILS = [
  {
    id: 'm1', from: 'Bilgi İşlem Şube', addr: 'bilgiislem@iem.pol.tr', subject: 'Duyuru: B2 otopark kameraları bakım', time: '22:48', date: '30 Ara', unread: true, ev: 'camera_off',
    body: [
      'B2 otopark güvenlik kameraları bakım nedeniyle bu gece 23:00–23:40 arasında kapalı olacaktır.',
      'Talimat: Müdür Yardımcılığı Özel Kalem (sözlü). Uygulayan: Teknisyen Hüseyin Kaplan.',
      'Not: Bu çalışma aylık bakım takviminde yer almamaktadır. Bilginize.',
    ],
  },
  {
    id: 'm2', from: 'Personel Şube', addr: 'personel@iem.pol.tr', subject: 'Re: 22 Ağustos görevlendirme bilgisi', time: '11:05', date: '30 Ara', unread: false, ev: 'ankara_duty',
    body: [
      'Komiser Sarp,',
      '22–23 Ağustos 2027 tarihli Ankara görevlendirmesi (EGM koordinasyon toplantısı) Müdürlüğümüzden tek kişiyi kapsamaktadır: Emniyet Müdür Yardımcısı Rıza Demir.',
      'Refakat: sivil sürücü Cengiz Aksoy (kadro dışı, sözleşmeli).',
      'Talep ettiğiniz ikamet bilgileri kişisel veri kapsamında olduğundan paylaşılamamaktadır.',
    ],
    quote: '29 Ara 21:50 tarihinde Aylin Sarp yazdı:\n22 Ağustos\'ta Ankara\'ya görevlendirilen personel kimdir? Bir de Anadoluhisarı\'nda ikamet eden personelin listesini rica ederim.',
  },
  {
    id: 'm3', from: 'Polis Vakfı', addr: 'davet@polisvakfi.org.tr', subject: 'Davet: Yılsonu Yardım Gecesi · 30 Aralık', time: '10:00', date: '15 Ara', unread: false, ev: 'gala_program',
    body: [
      'Sayın Komiser Aylin Sarp,',
      'Şehit ve gazi çocukları yararına düzenlenen yılsonu yardım gecemize davetlisiniz.',
      'Harbiye Askeri Müze\n20:30 Karşılama\n21:30 Yemek\n22:15 Açılış konuşması: Emniyet Müdür Yardımcısı Rıza Demir\n22:40 Müzik\n00:00 Kapanış',
      'Kıyafet: smokin / gece elbisesi.',
    ],
    quote: '16 Ara 09:12 tarihinde Aylin Sarp yazdı:\nKatılamayacağım. Smokinim yok, kedim var.',
  },
  {
    id: 'm4', from: 'Rıza Demir', addr: 'riza.demir@iem.pol.tr', subject: 'Görevlendirme: Sedat Kaya dosyası', time: '17:10', date: '28 Ara', unread: false, ev: 'case_removed',
    body: [
      'Komiser Sarp,',
      'Ankara Cumhuriyet Başsavcılığı\'nın talebi üzerine Sedat Kaya dosyası bütünüyle Ankara Emniyeti\'ne devredilmiştir. Bu tarihten itibaren dosyayla ilginiz kesilmiştir.',
      'Gösterdiğiniz özen için teşekkür ederim.',
      'Rıza Demir\nEmniyet Müdür Yardımcısı',
    ],
    quote: '28 Ara 17:25 tarihinde Aylin Sarp yazdı:\nAnlaşıldı.',
  },
  {
    id: 'm5', from: 'Teftiş Kurulu', addr: 'teftis@iem.pol.tr', subject: 'Şikâyetiniz kayda alındı', time: '16:30', date: '27 Ara', unread: false, ev: 'selim_teftis',
    body: [
      'Komiser Aylin Sarp,',
      'Komiser Yardımcısı Selim Okur hakkında "soruşturma bilgilerinin yetkisiz kişilerle paylaşılması" konulu şikâyetiniz 2027/88 numarayla kayda alınmıştır.',
      'İnceleme süresince ilgili personelin görev yeri değiştirilmeyecektir.',
    ],
  },
  {
    id: 'm6', from: 'OYİ · Uzman', addr: 'oyi.uzman@iem.pol.tr', subject: 'Kasa: Sedat Kaya, 14 sayfa', time: '09:30', date: '11 Ara', unread: false, ev: 'defter_pages', img: 'doc|R.D. PAYI · 15 EYLÜL · 1.200.000 ₺|night',
    body: [
      'Komiserim,',
      'İstediğiniz gibi kimseye söylemedim. Sedat Kaya\'nın Kasa\'sındaki 14 sayfanın hepsi ekte, aslı bende de duruyor.',
      '14. sayfanın en alt satırı: "15 Eylül · R.D. payı · 1.200.000 ₺."',
    ],
  },
];

export const SMS = [
  { from: '+90 532 118 20 20', text: 'Komiser Hanım, tahliye oldum. Sizi unutmadım. Yakında görüşürüz. O.K.', time: '27 Ara 20:14' },
  { from: 'Patiler Veteriner', text: 'Savcı\'nın karma aşı randevusu 6 Ocak 10:30. Görüşmek üzere 🐾', time: '29 Ara' },
  { from: 'Banka', text: 'Kartınızdan 312,00 TL harcama: PETSHOP KADIKOY', time: '28 Ara' },
];

export const NOTES = [
  { id: 'n1', title: '0532 400 77 07', date: '29 Ara 21:20', ev: 'rd_note',
    body: '· kırmızı dosya, ataşehir: selda yurt. kenan uslu\'nun telefonunda "halledildi."\n· liman, izmir: hülya tan. orhan karaca\'ya "konuşma." ödeme tablosunda R.D.\n· son yayın, beyoğlu: arda sezgin. cevapsız arama. arda ne biliyordu?\n· tanık, bursa: recep aydın. yavuz kır\'a emir bu numaradan.\n· avukat, ankara: sedat kaya. cengiz\'in telefonunda kayıtlı tek numara.\n\navukat hep aynı: sinan er, kenan uslu, nevzat tok, orhan karaca. hepsini sedat savundu.\ndefterde her ayın 15\'i: R.D. payı.\n\nR.D. kim?' },
  { id: 'n2', title: 'baz', date: '29 Ara 21:40', ev: 'baz_note',
    body: '0532 · baz kayıtları (ferda hanım\'a bir kahve borcum var)\nhafta içi 08:30–19:00 → vatan cad.\nyani bizim bina. BİZİM BİNA.\ngeceleri → anadoluhisarı\n22 ağustos → ankara, esenboğa. sedat\'ı havalimanından cengiz almış. aynı gün.\n14 ekim → istanbul\'da. kendisi gitmemiş, cengiz\'i yollamış.\ncengiz içeride ama passat\'ı hâlâ anadoluhisarı\'nda bir kapının önünde yatıyor (26 ara, foto)\n\nsoru: bu binada çalışan, 22 ağustosta ankara\'ya giden kim? → personele yazdım.' },
  { id: 'n3', title: '22:53', date: '30 Ara 22:53', ev: 'call_0532',
    body: 'aradı. o numara.\n"b2. yirmi üç on. defteri getir, kimse yaralanmasın."\nsesi tanıdım. keşke tanımasaydım.\nnazlı\'yı aradım, açmadı.\nkayıt alacağım. kopya bende değil, uzmanda. iyi ki.' },
  { id: 'n4', title: 'gönderilmedi', date: '30 Ara 22:20',
    body: 'uzman\'a,\nbunu yazmak tuhaf. yirmi dokuz dosyadır telsizden emir veriyorum, bir kere teşekkür etmedim.\nsedat\'ın kasasını sen açtın. ben açamazdım, sabrım yok, biliyorsun.\nyarın sabah nazlı\'ya gidiyorum. sonra sana bir kahve borçluyum. şekersiz içtiğini biliyorum. dosyadan değil, gözlemden.\nbir de şunu diyecektim: sen benim ort' },
  { id: 'n5', title: 'savcı', date: '28 Ara', body: 'mama: somonlu. tavuklu YEMİYOR, hakaret sayıyor.\nveteriner 6 ocak, aşı\nipek\'e yedek anahtar ✓\nrıza bey\'in keki → kapıcıya' },
];

export const PHOTOS = [
  { id: 'p_dash1', art: 'blur|B2 · 23:11 · HAREKET|night|#111111', date: '30 Ara 2027', time: '23:11', file: 'PARK_20271230_231108.jpg', cam: 'Yol kamerası · park modu · hareket algılandı · otomatik yüklendi', size: '0,9 MB', loc: 'Vatan Cad., Emniyet B2 otoparkı', ev: 'dashcam' },
  { id: 'p_dash2', art: 'blur|B2 · 23:34 · HAREKET|night|#2B3A55', date: '30 Ara 2027', time: '23:34', file: 'PARK_20271230_233412.jpg', cam: 'Yol kamerası · park modu · hareket algılandı · otomatik yüklendi', size: '0,9 MB', loc: 'Vatan Cad., Emniyet B2 otoparkı', ev: 'huseyin_found' },
  { id: 'p_wall', art: 'office|0532 400 77 07|night', date: '29 Ara 2027', time: '21:15', file: 'IMG_20271229_211502.jpg', cam: 'Arka kamera · Pano: beş isim ve ortada kırmızı iple bir numara', size: '2,7 MB', loc: 'Kadıköy (ev)', ev: 'rd_note' },
  { id: 'p_beykoz', art: 'car|34 KCA 418|dusk|#1C1C20', date: '26 Ara 2027', time: '19:40', file: 'IMG_20271226_194011.jpg', cam: 'Arka kamera · Yalı Sk. No:12 önü', size: '2,1 MB', loc: 'Anadoluhisarı, Beykoz', ev: 'baz_note' },
  { id: 'p_page', art: 'doc|R.D. PAYI · 15 EYLÜL · 1.200.000 ₺|night', date: '11 Ara 2027', time: '09:31', file: 'defter_14.jpg', cam: 'E-postadan kaydedildi · Gönderen: OYİ Uzman', size: '1,4 MB', loc: '—', ev: 'defter_pages' },
  { id: 'p_pier', art: 'sea|MODA İSKELESİ · 10:00|day', date: '13 Ara 2027', time: '10:40', file: 'IMG_20271213_104022.jpg', cam: 'Arka kamera', size: '3,2 MB', loc: 'Moda İskelesi, Kadıköy' },
  { id: 'p_cat', art: 'room|SAVCI YİNE DOSYALARIN ÜSTÜNDE|day', date: '25 Ara 2027', time: '08:05', file: 'IMG_20271225_080511.jpg', cam: 'Arka kamera', size: '2,8 MB', loc: 'Kadıköy (ev)' },
  { id: 'p_sister', art: 'group|İPEK 38 · ANNEMİN EVİ|dusk', date: '9 Eyl 2027', time: '20:30', file: 'IMG_20270909_203004.jpg', cam: 'Ön kamera', size: '3,0 MB', loc: 'Bostancı' },
];

export const CONTACTS = [['İpek', '#C25B8A'], ['Nazlı Ekinci', '#7A5C99'], ['Rıza Demir · Md. Yrd.', '#3E4A61'], ['Selim', '#5B7CC9'], ['Hüseyin (B2 nöbet)', '#6F7A66'], ['Ufuk Demirtaş (İzmir)', '#B8752E'], ['Patiler Veteriner', '#8AA05B']];

export const KARE = {
  me: { user: 'a.sarp', name: 'Aylin', bio: 'yorum yok.', posts: 9, followers: '61', following: 12 },
  stories: [
    { user: 'polisvakfi', color: '#1F3A5F', art: 'portrait|KÜRSÜDE|night|#111111', time: '2 sa', caption: 'Müdür Yardımcımız Sn. Rıza Demir yardım gecemizde konuşmasını yaparken 👏', meta: 'Harbiye Askeri Müze · 23:05\'te paylaşıldı · Galeriden: 22:16\'da çekildi', ev: 'gala_post' },
    { user: 'ipek.sarp', color: '#C25B8A', art: 'room|KAPIDA BEKLİYOR|night', time: '1 sa', caption: 'savcı ablamı bekliyor. ablam yine geç', meta: 'Kadıköy · 23:40' },
  ],
  feed: [
    { user: 'polisvakfi', color: '#1F3A5F', art: 'party|YARDIM GECESİ 2027|night', loc: 'Harbiye', likes: '842', caption: 'Geceye katılan herkese teşekkürler. Toplanan bağış şehit ve gazi çocuklarının eğitimine gidecek.', time: '1 sa önce', comments: [['riza.demir', 'Emeği geçen herkese teşekkürler.']] },
    { user: 'ipek.sarp', color: '#C25B8A', art: 'room|SAVCI|day', loc: 'Kadıköy', likes: '74', caption: 'ablamın kedisi beni sevmiyor', time: '5 gün önce', comments: [['a.sarp', 'haklı'], ['ipek.sarp', '@a.sarp 😒']] },
  ],
  myGrid: ['sea|MODA|day', 'room||day', 'street|VATAN CD.|night', 'sea||dusk', 'cafe', 'group||dusk', 'room|SAVCI|day', 'street||rain', 'sea|ÇENGELKÖY|day'],
};

export const VOICE = {
  name: 'Kayıt 23:10', date: '30 Ara 2027, 23:10', dur: 1500, ev: 'voice',
  lines: [
    [1, '[asansör kapısı açılıyor, beton yankısı]', 'sfx'],
    [5, 'Aylin (alçak sesle): Yirmi üç on. B2. Kayıt açık.', 'v1'],
    [12, '[adımlar, uzakta soğuyan bir motor]', 'sfx'],
    [19, 'Erkek: Kameralar kapalı. Rahat konuşabiliriz.', 'v2'],
    [25, 'Aylin: Şık olmuşsunuz. Gece nasıldı?', 'v1'],
    [31, 'Erkek: Sıkıcı. Erken çıktım. Defter nerede, Aylin?', 'v2'],
    [39, 'Aylin: Sedat Kaya da son olarak bunu duydu, değil mi?', 'v1'],
    [46, 'Erkek: Seni cinayete ben aldım. On dokuz yıl önce. Narkotikten çektim, masanı ben verdim.', 'v2'],
    [56, 'Aylin: Biliyorum. O yüzden bu kadar uzun sürdü.', 'v1'],
    [63, 'Erkek: Ver şu defteri. Herkes evine gitsin.', 'v2'],
    [70, 'Aylin: Bende değil. Ortağımda.', 'v1'],
    [76, 'Erkek: Senin ortağın yok. Sen kimseyle çalışmazsın.', 'v2'],
    [83, 'Aylin: Bu sefer çalıştım.', 'v1'],
    [89, '[telefon titriyor, bir mesaj]', 'sfx'],
    [94, '[ani hareket, bir şey arabaya çarpıyor]', 'sfx'],
    [101, '[telefon yere düşüyor, arabanın altına kayıyor]', 'sfx'],
    [110, 'Erkek, nefes nefese: …Aylin. Aylin.', 'v2'],
    [118, '[eldiven sesi, uzaklaşan adımlar, yangın kapısı]', 'sfx'],
    [130, '[sessizlik. uzakta havalandırma]', 'sfx'],
    [1260, '[telefon titriyor]', 'sfx'],
    [1440, 'Erkek, uzaktan: Komiserim! Komiserim, beni duyuyor musunuz? Ambulans! B2\'ye ambulans!', 'v3'],
    [1475, '[koşan adımlar, telsiz cızırtısı]', 'sfx'],
  ],
};
export const VOICE_OTHERS = [['sedat kaya · ifade notu', '15 Ara 2027 · 22:10', 96], ['Kayıt 044', '27 Ara 2027 · 11:00', 23]];

export const FIND = [
  { name: 'Selim (ekip)', color: '#5B7CC9', place: 'Olay yeri, Esenyurt', time: 'Son konum 23:15', status: 'Paylaşıyor · 22:35\'ten beri aynı yerde', x: 0.12, y: 0.38, ev: 'selim_find' },
  { name: 'İpek', color: '#C25B8A', place: 'Cerrahpaşa Tıp Fakültesi Hastanesi', time: 'Şimdi', status: 'Paylaşıyor', x: 0.48, y: 0.62 },
];

export const NOTIF_HISTORY = [
  { app: 'Sohbet', who: 'Rıza Demir · Md. Yrd.', text: 'Aylin? Haberi şimdi aldım. Hastaneye geçiyorum. Dayan kızım.', time: '23:58' },
  { app: 'Sohbet', who: 'Hüseyin (B2 nöbet)', text: 'iniyorum', time: '23:33' },
  { app: 'Sohbet', who: 'Rıza Demir · Md. Yrd.', text: 'Gece nasıl geçiyor? Kedine selam.', time: '23:31', ev: 'riza_early' },
  { app: 'Sohbet', who: 'İpek', text: 'abla neredesin savcı kapıda bekliyor', time: '23:12' },
  { app: 'Sohbet', who: 'Hüseyin (B2 nöbet)', text: 'komiserim kameraları kapattık talimatla…', time: '23:04' },
  { app: 'Sohbet', who: 'Nazlı Ekinci', text: 'aradın mı? oğlanın gösterisindeyim, çıkınca ararım', time: '22:58' },
  { app: 'Telefon', who: '0532 400 77 07', text: 'Gelen arama · 0:41', time: '22:51', key: true, ev: 'call_0532' },
  { app: 'E-posta', who: 'Bilgi İşlem Şube', text: 'Duyuru: B2 otopark kameraları bakım', time: '22:48' },
  { app: 'Sohbet', who: 'Selim', text: 'abla müdür bey aradı az önce. binada mısın diye sordu…', time: '22:47' },
  { app: 'Sohbet', who: 'Ufuk Demirtaş (İzmir)', text: 'karaca bu akşam da imzaya geldi, 22:32…', time: '22:41' },
  { app: 'Mesajlar', who: '+90 532 118 20 20', text: 'Komiser Hanım, tahliye oldum. Sizi unutmadım. Yakında görüşürüz. O.K.', time: '27 Ara', ev: 'orhan_threat' },
];

export const PAIRS = [
  [['gala_post', 'gala_program'], 'Fotoğraf 22:16\'da çekilmiş, programda konuşma 22:15\'te. 23:05 yalnızca paylaşım saati.'],
  [['dashcam', 'gala_program'], '23:11\'de B2\'de papyonlu bir adam. O gece smokinle gidilen tek davet Harbiye\'deydi.'],
  [['baz_note', 'ankara_duty'], 'Hafta içi bu binada, 22 Ağustos\'ta Ankara\'da, şoförü Cengiz Aksoy: tek bir kişi tutuyor. Rıza Demir.'],
  [['selim_told', 'call_0532'], '22:47\'de Rıza Demir, Aylin binada mı diye soruyor. 22:51\'de Aylin\'i o numara arıyor.'],
];

export const TIMELINE = [
  ['30 Ara 23:10', 'Olay yeri: saldırı 23:10 – 23:30 arası', true],
  ['30 Ara 23:34', 'Hüseyin Kaplan Aylin\'i B2\'de buluyor', false],
];

export const TIPS = {
  p_dash1: 'Yol kamerası 23:11\'de hareket algılamış. Çift dokunup yakınlaştır: siyah ceket, beyaz gömlek, boyunda papyon.',
  p_dash2: '23:34. Üniformalı biri koşarak geliyor.',
  p_beykoz: 'Bu plakayı geçen dosyadan hatırlıyorsun.',
  voice: 'Kayıt 25 dakika sürüyor. Önemli kısım ilk iki dakikada. Bir satıra dokunarak oraya atla.',
  notif: '22:51: Aylin\'i arayan numara. Daha önce gördün.',
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 25, text: 'İstanbul Emniyet Müdürlüğü otoparkında bir komiser saldırıya uğradı. Müdür Yardımcısı Rıza Demir: "Soruşturmayı bizzat yürüteceğim."' },
  { id: 'r_tech', kind: 'radio', after: 70, text: 'Rıza Bey telefonu istiyor. Teknik birime gitsin, "prosedür" diyor. Sana yarım saat kazandırabilirim. Fazlasını değil.' },
  { id: 'ipek1', kind: 'msg', chat: 'ipek', after: 110, texts: ['telefon kimde bilmiyorum ama', 'ablam ameliyattan çıktı. yaşıyor', 'savcı bütün gece kapıda bekledi. kedi diyorum. ablamın kedisi', 'lütfen bunu kim yaptıysa bulun'] },
  { id: 'r_call', kind: 'radio', ev: 'call_0532', text: '22:54\'te beni aramış. Açmamışım. Oğlumun okul gösterisindeydim, telefon sessizdeydi. …Devam et. Lütfen.' },
  { id: 'riza1', kind: 'msg', chat: 'riza', count: 6, texts: ['Telefon kimdeyse.', 'Ben Emniyet Müdür Yardımcısı Rıza Demir. Cihazı derhal teknik birime teslim edin.', 'Komiserin dosyalarında hassas bilgiler var. Kimsenin bakmasını istemem. Bu bir talimattır.'] },
  { id: 'r_bow', kind: 'radio', ev: 'dashcam', text: 'Papyon. Dün gece bu şehirde smokinle gidilen bir yer vardı. Aylin\'in e-postalarına bak; o da davetliydi.' },
];

export const ACCUSE = {
  who: [
    { id: 'riza', label: 'Rıza Demir' },
    { id: 'orhan', label: 'Orhan Karaca' },
    { id: 'selim', label: 'Selim Okur' },
    { id: 'huseyin', label: 'Hüseyin Kaplan' },
  ],
  why: [
    { id: 'rd', label: 'Aylin onun R.D. olduğunu kanıtlamak üzereydi' },
    { id: 'revenge', label: 'Tutuklanmanın intikamı' },
    { id: 'teftis', label: 'Teftiş şikâyeti, meslekten atılma korkusu' },
    { id: 'rank', label: 'Makam ve terfi kavgası' },
  ],
  answer: { who: 'riza', why: 'rd' },
  claims: [
    { text: 'Ben Aylin\'in amiriyim. Onu bu teşkilatta ben büyüttüm. Bu işle benim ne ilgim olabilir?', ok: ['camera_off', 'rd_note', 'baz_note'], reply: 'Kameraları Özel Kalem kapattırdı, evet; bakım haftalardır konuşuluyordu. Aylin\'in notlarına gelince: bu binada iki bin kişi çalışıyor.' },
    { text: 'Cengiz Aksoy diye birini tanımam. Sedat Kaya\'nın davasını gazeteden takip ettim.', ok: ['ankara_duty', 'baz_note'], reply: 'Cengiz… bir dönem arabamı kullandı. Kadro dışı. Herkesin bir şoförü olur. Ne yaptığından ben sorumlu değilim.' },
    { text: 'Saldırı saatinde Harbiye\'deydim. 23:05\'te kürsüdeydim; vakfın paylaşımı ortada.', ok: ['gala_post', 'gala_program'], reply: 'Konuşma erken yapıldı, doğru. Sonra masama döndüm. Yüz kişi gördü beni.' },
    { text: 'Masamdan kalkmadım. O gece Aylin\'i ne aradım ne gördüm.', ok: ['dashcam', 'call_0532', 'selim_told'], reply: 'Selim\'e binada mı diye sordum, evet. Bir amir komiserinin nerede olduğunu soramaz mı? Papyon… o gece şehirde yüz tane papyon vardı.' },
    { text: 'Defter yok, R.D. yok. Sedat bir yalancıydı; Aylin de bir avukatın masalına inandı. O kayıttaki ses benim sesim değil.', ok: ['voice', 'defter_pages'], reply: '…Otuz yıl bu şehri ben tuttum. Ona sadece defteri sordum. Vermedi. "Ortağımda" dedi. Ben de onun kimseyle çalışmadığını sanıyordum. Yanılmışım.' },
  ],
};

export const ENDING = {
  title: 'Rıza Demir sabah 06:10\'da kendi odasında gözaltına alındı.',
  paras: [
    'Kelepçeyi Başkomiser Nazlı Ekinci taktı. Rıza Demir koridorda kimsenin yüzüne bakmadı; asansörü değil, merdiveni seçti. Smokin ceketi hâlâ kapının arkasında asılıydı.',
    'Numara onundu, defterdeki pay onundu. Sedat Kaya yıllarca onun adamlarını savunmuş, Cengiz Aksoy onun arabasını sürmüştü. Patronunun kelepçeli fotoğrafını gördüğünde Cengiz ilk kez konuştu ve bir saat susmadı.',
    'Aylin Sarp öğleden sonra 15:40\'ta gözlerini açtı. İlk sorduğu şey kedisiydi. İkincisi telsiz.',
    'Telsiz cızırdadı. "Ben Aylin. Sesim berbat, biliyorum. …Notu okudun mu? Bitirmemiştim." Kısa bir sessizlik. "Sen benim ortağımsın. Bulmuşsun, ortak. Yarın kahveler benden. Şekersiz."',
  ],
  art: 'corridor|YOĞUN BAKIM|day', credit: 'Son Dosya · kapandı',
  motive: 'Rıza Demir\'den şüphelenmekte haklıydın ama sebebi yanlış kurdun. Avukatları bunu iki saatte bir "amir-memur gerginliğine" çevirdi; defter dosyada hiç konuşulmadı.',
  weak: 'Rıza Demir yalanlarını tek tek savundu. Otuz yıllık bir müdür yardımcısıydı; saat dokuzda odasına döndü ve soruşturmayı yeniden üstlendi.',
  wrong: {
    orhan: 'Orhan Karaca İzmir\'den getirildi. Saldırı saatinde Karşıyaka\'da imza defterindeydi. Saldırgan o gece rahat uyudu; Aylin\'in telefonu teknik birime gitti ve bir daha görülmedi.',
    selim: 'Selim Okur gözaltına alındı. Esenyurt\'taki olay yerinde on iki polis onu gördü. Sızdırdığı bilgiyi kime verdiğini ancak üç gün sonra söyledi; o zamana kadar defterin kopyası silinmişti.',
    huseyin: 'Hüseyin Kaplan bir talimatı uyguladı ve Aylin\'i buldu, hepsi bu. Yol kamerası onu 23:34\'te koşarken gösteriyordu. Talimatı veren odaya kimse bakmadı.',
  },
};
