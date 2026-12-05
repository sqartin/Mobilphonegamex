// "The Headman" (Muhtar): chapter 24 case data (season 3).

export const META = { title: 'The Headman', place: 'Kocapınar, Şuhut, Afyonkarahisar', season: 3 };

export const CASE = {
  id: 24,
  fileNo: '2027/0812',
  owner: 'Hasan Çetin',
  tagline: "Kocapınar's spring ran dry this summer. The headman who fought for it was found drowned in the village water tank.",
  briefing: [
    "Statement of Rüstem the shepherd: \"I took the sheep out after the morning call to prayer. The tank lid was open. I looked in, and the headman was in the water.\"",
    "Hasan Çetin, 63, headman (muhtar) of Kocapınar for four terms. At 10:00 this morning he was due at the district governor's office to argue against the drilling well that drained the village spring.",
    "The gendarmerie says 'old man slipped on the ladder in the dark'. His phone was found at the foot of the tank, in the grass.",
  ],
  radio: "The gendarmerie sent the file over, and the district governor called to say 'family matter, don't drag it out'. When a governor says don't drag it out, I drag it out. Open the phone. Who did the headman meet last night?",
  phone: "Found in the dry grass at the foot of the tank ladder. There's a greasy finger smudge on the screen. Locked with a pattern.",
  pinHints: [
    "The smudge and Ayşe's word 'well' describe the same shape. Think of a well, or a cup, seen from the side.",
    "Top left straight down, along the bottom row, up the right side: a U. 1-4-7-8-9-6-3.",
  ],
  date: "Thursday, 12 August", dateShort: "Thu 12 Aug", clock: '07:15', battery: 9,
  rain: false, wifi: 'Muhtarlik_Wifi', device: 'Nova 8',
  weather: { temp: '19°', place: "Şuhut, clear", city: "Şuhut", now: "Clear · Feels like 18°", desc: "33° in the afternoon, dry", note: "Clear and windless last night. The moon set at 22:40; pitch dark towards midnight. Last rain was 41 days ago." },
  map: { street: 'Tank road', water: 'Kocapınar' },
  lock: [['Kocapınar Village 🌾 (14)', "Rüstem: HEADMAN IS IN THE TANK. call the gendarmes", '05:44'], ['Mehmet my son (3)', "dad", '01:15'], ["My Zeliha", "Missed call (2)", '01:10', 'phone']],
  question: "Who is responsible for the death of headman Hasan Çetin?",
  room: 'Interview room · Şuhut District Gendarmerie · 13:30',
  victim: {
    name: 'Hasan Çetin',
    age: 63,
    job: 'Headman of Kocapınar village',
    facts: [
      ["Address", "Kocapınar village, Cami Sk. No:3, Şuhut / Afyonkarahisar"],
      ["Found", "12 August 05:40, in the village water tank; found by Rüstem the shepherd"],
      ["Phone lock", "Pattern. The smudge on the screen runs straight down from the top-left corner, turns along the bottom and goes up the right side. His granddaughter Ayşe: \"I taught Grandpa to draw a well as his pattern. He never forgets water.\""],
    ],
    reportTitle: 'Preliminary forensic report',
    coroner: "Time of death 23:30 – 00:15. Drowning. A blow to the back of the head consistent with a metal rung. Shirt collar torn, two buttons missing; a fresh bruise on the right cheekbone that a fall doesn't explain.",
    pin: '1478963',
    lockType: 'pattern',
  },
  suspects: [
    { id: 'gokhan', name: 'Gökhan Uçar', role: 'Site representative, Parlak Energy solar project', note: "The man from the company that drilled the well. In his statement he says he was at a hotel in Afyon last night and only spoke to the headman by phone.", color: '#C9861B' },
    { id: 'alirza', name: 'Ali Rıza Doğan', role: 'The headman\'s rival; leased his land to the company', note: "Last week he wrote in the village group 'we\'ll throw you in that tank if we have to'. Everyone read it.", color: '#6B4E3D' },
    { id: 'mehmet', name: 'Mehmet Çetin', role: 'The headman\'s son, lives in Afyon', note: "Deep in debt. Wanted his father to lease the family field to the company. Came to the village during the night.", color: '#4A7A9B' },
    { id: 'bekir', name: 'Bekir Aslan', role: 'Village water keeper; runs the pump and the tank', note: "He has the key to the tank. Last week the headman accused him of selling village water to tankers at night.", color: '#6E8B3D' },
  ],
};

export const EVIDENCE = {
  hydro_report:   { title: 'University report: the well is draining the spring', time: '28 Jul 14:10', note: 'The spring\'s flow has dropped 81% since March; it\'s fed by the same groundwater as the 190 m well 320 m away.', app: 'Mail', key: true },
  kaymakam_mail:  { title: 'Governor\'s office: if the objection stands, the permit is suspended', time: '9 Aug 16:05', note: 'The whole project hung on the 10:00 meeting on 12 August.', app: 'Mail', key: true },
  bribe_msg:      { title: 'Gökhan: "the figure we discussed is on the table. two hundred"', time: '6 Aug 14:22', note: 'He offered the headman money, plus "something nice for the village".', app: 'Chat', key: true },
  vehicle_permit: { title: 'Pasture access permit: 03 PE 417, sole driver Gökhan Uçar', time: '2 Aug 10:00', note: 'Only Gökhan drives the company\'s white pickup.', app: 'Mail', key: true },
  gokhan_hotel:   { title: 'Gökhan, 22:40: "im in afyon at the hotel"', time: '11 Aug 22:40', note: 'Two minutes earlier he\'d been on the phone with the headman for four minutes.', app: 'Chat', key: true },
  depot_photo:    { title: 'The headman\'s last photo: 03 PE 417 at the tank', time: '11 Aug 23:31', note: 'Taken with flash. A white pickup with its headlights on at the tank. The plate is readable.', app: 'Gallery', key: true },
  bekir_deleted:  { title: 'Bekir\'s deleted message: "gökhan bey\'s truck turned up the tank road"', time: '11 Aug 23:29', note: 'He posted it in the village group and deleted it right away. It\'s still in the notification history.', app: 'Settings', key: true },
  hatice_msg:     { title: 'Auntie Hatice: "white truck came down the tank road in a hurry"', time: '11 Aug 23:52', note: 'Just after the time of death, a white vehicle coming down from the tank.', app: 'Chat', key: true },
  voice:          { title: 'Voice recording, 23:34', time: '11 Aug 23:34', note: 'A man says "we need water to wash the panels" and raises the figure to three hundred. When the headman says he\'s recording: a struggle, a fall, water.', app: 'Voice Recorder', key: true },
  petition:       { title: 'Petition: 147 signatures, to the governor', time: '10 Aug 19:20', note: 'More than half the village is behind the headman.', app: 'Gallery' },
  alirza_threat:  { title: 'Ali Rıza: "we\'ll throw you in that tank if we have to"', time: '4 Aug 21:07', note: 'An open threat in front of the whole village. He leased his land to the company.', app: 'Chat' },
  alirza_wedding: { title: 'Dereköy wedding, 23:36: Ali Rıza leading the halay', time: '11 Aug 23:36', note: 'While the recording was running, Ali Rıza was at a wedding 8 km away.', app: 'Gallery', alibi: 'alirza' },
  mehmet_debt:    { title: 'Mehmet: "just sign the lease dad"', time: '11 Aug 20:58', note: 'He owes the bank. He spoke harshly to his father.', app: 'Chat' },
  mehmet_find:    { title: 'Mehmet\'s location: 23:47 Afyon, 00:41 village', time: '12 Aug 00:41', note: 'At the time of death he was 40 km away in Afyon. He reached the village after the headman was dead.', app: 'Find', alibi: 'mehmet' },
  water_theft:    { title: 'Night tanker: 03 AK 552 at the village tank', time: '2 Aug 01:20', note: 'Someone is selling the village water to tankers at night. Bekir knows about it.', app: 'Notes' },
};

export const HINTS = [
  'The lock is a pattern. The victim details describe the smudge and what his granddaughter said.',
  'Read the village group. Who wrote what after 23:00 last night?',
  'Look at the headman\'s last photo in the Gallery. Whose plate is it? There\'s a permit letter in Mail.',
  'What time did Gökhan write "I\'m at the hotel"? What\'s just before that in the call log?',
  'A message was deleted from the group. Settings > Notifications > Notification history.',
  'There\'s a photo and a location that show where Ali Rıza and Mehmet were at that hour.',
  'Ayşe taught her grandfather to use the record button. Check Voice Recorder.',
];

export const CHATS = [
  {
    id: 'koy', name: 'Kocapınar Village 🌾', initials: 'KV', color: '#7A8B4E', last: '05:46', unread: 14, group: true,
    status: 'Ali Rıza, Hatice, Bekir, Rüstem, Murat and 79 others',
    days: [
      { day: '4 August', msgs: [
        ['me', 'after friday prayers we collect signatures for the petition. the spring is dry, theres nobody who hasnt seen it', '13:10'],
        ['Ali Rıza', 'this village will stay poor because of your stubbornness headman', '21:02'],
        ['Ali Rıza', 'the company will build us a road, give us jobs. and you go on about water', '21:03'],
        ['Ali Rıza', 'we\'ll throw you in that tank if we have to, and the village will be saved', '21:07', { ev: 'alirza_threat' }],
        ['Hatice', 'shame on you ali rıza. at your age', '21:10'],
        ['me', 'i dont sell my water ali rıza. you sell your field if you want', '21:15'],
      ]},
      { day: '11 August', msgs: [
        ['me', 'waters cut off again. going up to look at the tank. bekir you check the pump', '23:08'],
        ['Bekir', 'This message was deleted', '23:29', { deleted: true }],
        ['Murat', 'greetings from the dereköy wedding 🎉 uncle ali rıza is leading the halay, wont let go of the hanky', '23:36'],
        ['Hatice', 'white truck with its lights on came down the tank road in a hurry. tanker again?', '23:52', { ev: 'hatice_msg' }],
        ['Bekir', 'not mine im at home', '23:55'],
      ]},
      { day: '12 August', msgs: [
        ['Rüstem', 'HEADMAN IS IN THE TANK. call the gendarmes', '05:44'],
        ['Hatice', 'dear god', '05:46'],
      ]},
    ],
  },
  {
    id: 'gokhan', name: 'Gökhan Bey (Parlak)', initials: 'GU', color: '#C9861B', last: '22:40', unread: 1,
    status: 'last seen 06:58',
    days: [
      { day: '2 August', msgs: [
        ['them', 'headman our pasture access permit is with the governor. vehicle plate and all is on it. if you could sign a letter of consent it\'d make things easier', '10:12'],
        ['me', 'i wont', '10:40'],
      ]},
      { day: '6 August', msgs: [
        ['them', 'headman the figure we discussed is on the table. two hundred. and we\'ll do something nice for the village, mosque courtyard, whatever you like 🙂', '14:22', { ev: 'bribe_msg' }],
        ['me', 'gökhan bey i dont sell this village\'s water. go knock on another door', '14:50'],
        ['them', 'the water belongs to the state headman. we have the permit. im saying this for your own good', '14:52'],
      ]},
      { day: '11 August', msgs: [
        ['them', 'headman im in afyon at the hotel. see you at the governor\'s at 10 tomorrow god willing', '22:40', { ev: 'gokhan_hotel' }],
      ]},
    ],
  },
  {
    id: 'mehmet', name: 'Mehmet my son', initials: 'M', color: '#4A7A9B', last: '01:15', unread: 3,
    status: 'last seen 07:02',
    days: [
      { day: '11 August', msgs: [
        ['them', 'dad just sign the lease. they\'re giving 450 thousand just for the lower field', '20:58', { ev: 'mehmet_debt' }],
        ['them', 'the bank called again', '20:59'],
        ['me', 'that field was your grandfathers. and the water is the villages. i wont sign son', '21:30'],
        ['them', 'youll be buried with that well dad', '21:31'],
        ['me', 'suit yourself', '21:40'],
        ['them', 'dad im on the road, coming. we talk face to face', '23:50'],
        ['them', 'dad where are you mum is crying', '00:52'],
        ['them', 'dad', '01:15'],
      ]},
    ],
  },
  {
    id: 'bekir', name: 'Bekir water', initials: 'B', color: '#6E8B3D', last: '23:01', unread: 0,
    status: 'last seen 06:40',
    days: [
      { day: '3 August', msgs: [
        ['me', 'bekir whos giving water from the tank to tankers at night', '08:15'],
        ['them', 'i swear to god i know nothing headman', '08:40'],
        ['me', 'dont lie to me. i knew your father', '08:42'],
        ['them', 'headman... lets talk later', '08:50'],
      ]},
      { day: '11 August', msgs: [
        ['them', 'headman the pump tripped again, tank is emptying', '22:55'],
        ['me', 'ill go up and look', '23:01'],
      ]},
    ],
  },
  {
    id: 'ayse', name: 'Ayşe my girl 🌸', initials: 'A', color: '#B5527A', last: '06:31', unread: 2,
    status: 'last seen 06:45',
    days: [
      { day: '1 August', msgs: [
        ['them', 'grandpa your phone is ready 📱 your pattern is: a well 😄 down the left, across the bottom, up the right', '15:20'],
        ['them', 'and the red round button is voice recording. if anything important happens press it grandpa', '15:21'],
        ['me', 'alright my girl. you mind your studies', '15:40'],
      ]},
      { day: '11 August', msgs: [
        ['me', 'ayşe my girl im going to the governor tomorrow. pray for me', '22:15'],
        ['them', 'grandpa youre right. the spring is dry, everyone can see it 💧', '22:30'],
        ['them', 'im coming saturday, we\'ll go look at the fountain together', '22:31'],
      ]},
      { day: '12 August', msgs: [
        ['them', 'grandpa?', '06:20'],
        ['them', 'grandma called. grandpa please pick up', '06:31'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: "My Zeliha", type: 'missed', time: '01:10', day: 'Today' },
  { name: "My Zeliha", type: 'missed', time: '00:30', day: 'Today' },
  { name: 'Gökhan Bey (Parlak)', type: 'in', time: '22:38', day: 'Yesterday', dur: '4 min' },
  { name: 'Ayşe my girl 🌸', type: 'out', time: '22:20', day: 'Yesterday', dur: '2 min' },
  { name: 'Mehmet my son', type: 'in', time: '21:15', day: 'Yesterday', dur: '6 min' },
  { name: 'Şuhut District Governor', type: 'in', time: '15:20', day: 'Yesterday', dur: '3 min' },
  { name: 'Bekir water', type: 'out', time: '08:12', day: '3 Aug', dur: '1 min' },
];

export const MAILS = [
  {
    id: 'm1', from: 'Şuhut District Governor\'s Office', addr: 'yaziisleri@suhut.gov.tr', subject: 'Meeting: Parlak Energy solar project, 12.08.2027 10:00', time: '16:05', date: '9 Aug', unread: false, ev: 'kaymakam_mail',
    body: [
      'To the Office of the Headman, Kocapınar Village,',
      'Your objection to the Parlak Energy Inc. drilling well will be heard on Thursday 12.08.2027 at 10:00 in the meeting room of the district governor\'s office.',
      'If the objection is not withdrawn and the scientific report is accepted by the board, the change of pasture allocation and the drilling permit will be suspended.',
      'The company representative, Gökhan Uçar, will also attend.',
    ],
  },
  {
    id: 'm2', from: 'Afyon Kocatepe Univ. Geological Eng.', addr: 'hidrojeoloji@aku.edu.tr', subject: 'Kocapınar spring: preliminary report', time: '14:10', date: '28 Jul', unread: false, ev: 'hydro_report',
    body: [
      'Dear Headman,',
      'The flow of the Kocapınar spring was measured at 4.1 l/s in March and 0.8 l/s at the end of July (an 81% drop).',
      'The spring is fed by the same aquifer as the 190 m drilling well 320 m away. The drop cannot be explained by drought; springs in neighbouring villages fell by 12% over the same period.',
      'Assoc. Prof. Serap Yüce',
    ],
  },
  {
    id: 'm3', from: 'Parlak Energy Inc.', addr: 'saha@parlakenerji.com.tr', subject: 'Pasture access permit request (for information)', time: '10:00', date: '2 Aug', unread: false, ev: 'vehicle_permit',
    body: [
      'For the information of the Office of the Headman, Kocapınar Village:',
      'Vehicle entering the drilling site: 03 PE 417 (white pickup, company logo).',
      'The sole authorised driver of this vehicle is our site representative Gökhan Uçar. No other staff use the vehicle.',
      'Parlak Energy Inc. · Afyon Site',
    ],
  },
  {
    id: 'm4', from: 'e-Devlet', addr: 'bildirim@turkiye.gov.tr', subject: 'Headman information system: password reset', time: '09:12', date: '1 Aug', unread: false,
    body: ['Your Headman Information System password has been reset. If you did not do this, please contact the district office.'],
  },
];

export const SMS = [
  { from: 'e-Devlet', text: 'Dear Hasan ÇETİN, reminder: Şuhut District Governor\'s Office meeting 12.08.2027 10:00.', time: '11 Aug 20:00' },
  { from: 'Bank', text: 'Your agricultural loan instalment is 8,450.00 TL. Due 15.08.2027.', time: '10 Aug' },
  { from: 'Pharmacy', text: 'Prescription ready: Zeliha ÇETİN eye drops. Şuhut Central Pharmacy.', time: '9 Aug' },
];

export const NOTES = [
  { id: 'n1', title: 'governor thursday', date: '11 Aug 21:50', body: 'petition 147 signatures\nuniversity report (ayşe printed it)\nspring was 4 litres in march, now a handful\ntell him about gökhan bey\'s 200 offer too\ntie. zeliha ironed it' },
  { id: 'n2', title: 'bekir', date: '3 Aug 08:30', body: 'whose tanker at night?\n2 august 01:20 saw a tanker at the tank, took a photo. 03 AK 552\nin the morning tank half empty\nbekir near tears. someone is paying him', ev: 'water_theft' },
  { id: 'n3', title: 'medicines', date: '1 Aug', body: 'blood pressure morning\nsugar evening\nzeliha\'s eye drops (pharmacy)' },
  { id: 'n4', title: 'spring', date: '20 Jul', body: 'my father used to say if the spring dries up the village scatters\nit ran even in the 1987 drought\nnow stone' },
];

export const PHOTOS = [
  { id: 'p_depot', art: 'car|03 PE 417|night|#EDEDED', date: '11 Aug 2027', time: '23:31', file: 'IMG_20270811_233108.jpg', cam: 'Rear camera · flash', size: '1.9 MB', loc: 'Kocapınar water tank', ev: 'depot_photo' },
  { id: 'p_wedding', art: 'party|DEREKÖY WEDDING|night', date: '11 Aug 2027', time: '23:36', file: 'IMG-20270811-WA0112.jpg', cam: 'Saved from Chat · village group · Murat · taken 23:36', size: '1.4 MB', loc: 'Dereköy, Şuhut', ev: 'alirza_wedding' },
  { id: 'p_truck', art: 'car|03 PE 417|day|#EDEDED', date: '3 Aug 2027', time: '11:05', file: 'IMG_20270803_110512.jpg', cam: 'Rear camera', size: '3.0 MB', loc: 'Kocapınar, outside the teahouse' },
  { id: 'p_tanker', art: 'car|03 AK 552 · TANKER|night|#8C8C8C', date: '2 Aug 2027', time: '01:20', file: 'IMG_20270802_012040.jpg', cam: 'Rear camera', size: '1.7 MB', loc: 'Kocapınar water tank', ev: 'water_theft' },
  { id: 'p_petition', art: 'doc|TO THE ŞUHUT GOVERNOR · 147 SIGNATURES', date: '10 Aug 2027', time: '19:20', file: 'IMG_20270810_192033.jpg', cam: 'Rear camera', size: '2.6 MB', loc: 'Kocapınar, headman\'s office', ev: 'petition' },
  { id: 'p_spring', art: 'mountain|KOCAPINAR FOUNTAIN · 1952|day', date: '9 Aug 2027', time: '07:40', file: 'IMG_20270809_074002.jpg', cam: 'Rear camera', size: '3.3 MB', loc: 'Kocapınar, village square' },
  { id: 'p_drill', art: 'sign|PARLAK ENERGY · DRILLING SITE · NO ENTRY|day', date: '9 Aug 2027', time: '08:05', file: 'IMG_20270809_080511.jpg', cam: 'Rear camera', size: '2.8 MB', loc: 'Kocapınar pasture' },
  { id: 'p_ayse', art: 'portrait|Ayşe · high school graduation|day|#5B7CC9', date: '21 Jun 2026', time: '17:12', file: 'IMG_20260621_171244.jpg', cam: 'Rear camera', size: '3.1 MB', loc: 'Afyonkarahisar' },
];

export const VOICE = {
  name: 'Recording 23:34',
  date: '11 Aug 2027, 23:34',
  dur: 200,
  ev: 'voice',
  lines: [
    [3, '[no wind, a dog barking in the distance]', 'sfx'],
    [10, 'Man: Headman, this well isn\'t yours. It belongs to the state. We have the permit.', 'v1'],
    [19, 'Hasan: Keep your permit. The water is the village\'s. Forty years we drank from this spring, and it\'s dry now, son.', 'v2'],
    [31, 'Man: We need water to wash the panels. I didn\'t want it to come to this either.', 'v1'],
    [40, 'Man: I\'m raising the figure on the table to three. Withdraw the objection in the morning, that\'s all.', 'v1'],
    [52, 'Hasan: You\'ll buy the village fountain for three hundred thousand? No.', 'v2'],
    [60, 'Hasan: Look, this phone is recording. I\'ll play it to the governor tomorrow.', 'v2'],
    [68, 'Man: What? Give me that. Headman, give me that!', 'v1'],
    [74, '[struggle, footsteps on the metal lid]', 'sfx'],
    [81, 'Hasan: Let go! Let go of my collar!', 'v2'],
    [86, '[clanging on the ladder]', 'sfx'],
    [90, '[splash]', 'sfx'],
    [104, 'Man, out of breath: Headman? ...Headman!', 'v1'],
    [118, '[long silence, water dripping]', 'sfx'],
    [140, '[footsteps in the grass; someone searching for something]', 'sfx'],
    [165, '[car door, engine starts]', 'sfx'],
    [180, '[engine fading away]', 'sfx'],
    [195, '[crickets]', 'sfx'],
  ],
};

export const VOICE_OTHERS = [["Recording 001 · test grandpa 😄", "1 Aug 2027 · 15:25", 6], ["Recording 002 · village meeting", "4 Aug 2027 · 13:30", 412]];

export const FIND = [
  { name: 'Mehmet my son', color: '#4A7A9B', place: 'Kocapınar village, Cami Sk. No:3', time: 'Last seen 07:10', status: 'Sharing · location history: 23:47 Afyon, Erenler → 00:41 Kocapınar', x: 0.46, y: 0.52, ev: 'mehmet_find' },
  { name: 'Ayşe my girl 🌸', color: '#B5527A', place: 'Afyonkarahisar, girls\' student dormitory', time: 'Now', status: 'Sharing', x: 0.12, y: 0.18 },
];

export const NOTIF_HISTORY = [
  { app: 'Chat', who: 'Ayşe my girl 🌸', text: 'grandma called. grandpa please pick up', time: '06:31' },
  { app: 'Chat', who: 'Kocapınar Village 🌾', text: 'Rüstem: HEADMAN IS IN THE TANK. call the gendarmes', time: '05:44' },
  { app: 'Chat', who: 'Mehmet my son', text: 'dad', time: '01:15' },
  { app: 'Phone', who: "My Zeliha", text: 'Missed call', time: '00:30' },
  { app: 'Chat', who: 'Kocapınar Village 🌾', text: 'Hatice: white truck with its lights on came down the tank road…', time: '23:52' },
  { app: 'Chat', who: 'Mehmet my son', text: 'dad im on the road, coming', time: '23:50' },
  { app: 'Chat', who: 'Kocapınar Village 🌾', text: 'Murat: greetings from the dereköy wedding 🎉', time: '23:36' },
  { app: 'Chat', who: 'Kocapınar Village 🌾', text: 'Bekir: gökhan bey\'s white truck just turned up the tank road. headman youre at the tank right', time: '23:29', key: true, ev: 'bekir_deleted' },
  { app: 'Chat', who: 'Gökhan Bey (Parlak)', text: 'headman im in afyon at the hotel…', time: '22:40' },
  { app: 'Messages', who: 'e-Devlet', text: 'Governor\'s office meeting reminder', time: '20:00' },
];

export const CONTACTS = [['Ayşe my girl 🌸', '#B5527A'], ['Bekir water', '#6E8B3D'], ['Gökhan Bey (Parlak)', '#C9861B'], ['Sister Hatice', '#A0705A'], ['Mehmet my son', '#4A7A9B'], ['Rüstem shepherd', '#8A7F5A'], ['Şuhut District Governor', '#5E6B78'], ["My Zeliha", '#B85B5B']];

export const PAIRS = [
  [['depot_photo', 'vehicle_permit'], "The pickup at the tank is 03 PE 417. According to the company's own letter, only Gökhan Uçar drives it."],
  [['gokhan_hotel', 'depot_photo'], "22:40: 'In Afyon, at the hotel'. 23:31: his pickup at the Kocapınar tank. Afyon is forty minutes away."],
  [['bekir_deleted', 'hatice_msg'], "Bekir wrote at 23:29 that the pickup went up to the tank, then deleted it. At 23:52 Hatice saw the same vehicle come down fast."],
  [['mehmet_find', 'mehmet_debt'], "Mehmet said cruel things to his father, but at the time of death he was in Afyon. He reached the village at 00:41."],
];

export const TIMELINE = [
  ['11 Aug 23:08', 'The headman writes in the village group: "going up to look at the tank"', false],
  ['11 Aug 23:30', 'Forensics: time of death 23:30 – 00:15', true],
  ['12 Aug 05:40', 'Rüstem the shepherd finds the headman in the tank', false],
];

export const TIPS = {
  p_depot: "The headman photographed the car as it arrived. The moon had set; without the flash the plate wouldn't show.",
  p_truck: "There's a sun logo on the door.",
  voice: "The recording starts at 23:34. What figure is the man talking about? Where did 'two hundred' come up before?",
  notif: "The deleted message is from the village group.",
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 40, text: "Village headman found dead in water tank in Şuhut, Afyon. Gendarmerie investigating possibility of accident." },
  { id: 'r_mehmet', kind: 'radio', after: 90, text: "The gendarmes picked up the son, Mehmet. He was in the village during the night and fought with his father that evening. The governor says 'family matter', the prosecutor's keen. Don't rush, but don't dawdle." },
  { id: 'gokhan1', kind: 'msg', chat: 'gokhan', after: 130, texts: ['mrs zeliha if youre looking at this phone, my condolences', 'the company will cover the funeral costs', 'if the headman had any papers, petitions or such, dont give them to anyone. ill come by and collect them'] },
  { id: 'ayse1', kind: 'msg', chat: 'ayse', read: 'ayse', after: 180, texts: ['whoever has my grandpas phone', 'grandpa had learned the record button. i told him press it if anything important happens', 'please look'] },
  { id: 'bekir1', kind: 'msg', chat: 'bekir', ev: 'bekir_deleted', texts: ['headman', 'i know youre gone. but im writing anyway', 'i saw that truck. i was scared, i deleted it. that man was paying me. forgive me'] },
  { id: 'r_plate', kind: 'radio', ev: 'depot_photo', text: "03 PE 417 belongs to Parlak Energy. Gökhan Uçar says 'I was at the hotel'; reception gives a statement tomorrow. I need something before that." },
];

export const ACCUSE = {
  who: [
    { id: 'gokhan', label: 'Gökhan Uçar' },
    { id: 'alirza', label: 'Ali Rıza Doğan' },
    { id: 'mehmet', label: 'Mehmet Çetin' },
    { id: 'bekir', label: 'Bekir Aslan' },
    { id: 'accident', label: 'Nobody, he slipped in the dark' },
  ],
  why: [
    { id: 'water', label: 'Water rights and land: stopping the solar project' },
    { id: 'debt', label: 'Debt and the field lease' },
    { id: 'election', label: 'Village politics' },
    { id: 'theft', label: 'Exposure of the water theft' },
  ],
  answer: { who: 'gokhan', why: 'water' },
  claims: [
    { text: "Last night I was in Afyon, at the hotel. I spoke to the headman on the phone in the evening, that's all. I never set foot in the village.", ok: ['depot_photo', 'bekir_deleted', 'hatice_msg'], reply: "The pickup... Fine. I went. The headman said 'not on the phone, come to the tank'. I went to talk." },
    { text: "Everyone on the site uses that pickup; the key hangs in the container. Whoever took it last night, ask them.", ok: ['vehicle_permit'], reply: "That's my own company's letter. ...Yes. I'm the only one who drives it." },
    { text: "The headman's objection didn't matter to us. The project was approved, and the spring dried up from drought; it has nothing to do with the well.", ok: ['kaymakam_mail', 'hydro_report'], reply: "If the board accepted the report, the permit was gone, the investment was gone. My job was gone. All right, it mattered." },
    { text: "I never offered the headman money. We're a proper company.", ok: ['bribe_msg'], reply: "It was a donation to the village. For the mosque courtyard... Everyone does it." },
    { text: "Say I did go to the tank. We talked, I left. The headman must have fallen off the ladder in the dark by himself.", ok: ['voice'], reply: "He said 'I'm recording'. I reached for the phone, grabbed his collar... We were on the lid. He fell. I called out, nothing. I looked for the phone, couldn't find it. Then... I left. I didn't call an ambulance. If I had, it would all have come out." },
  ],
};

export const ENDING = {
  title: "Gökhan Uçar was taken into custody in Şuhut at 14:10.",
  paras: [
    "When they played him the recording he looked out of the window for a while. Then he said, 'I called out to him. Nothing came back.'",
    "The company's whole project hung on that morning's meeting. If the headman didn't withdraw, the permit would be suspended and the investment would stop. He was the one who suggested meeting at the tank, on the phone, and then texted 'I'm at the hotel'. He raised the figure to three hundred. When the headman said he was recording, he reached for the phone.",
    "The headman fell into the tank. Gökhan searched for the phone in the dark, couldn't find it, got into his pickup and drove off. Auntie Hatice saw the headlights. Bekir saw them too, got scared, and deleted his message.",
    "The governor's office suspended the drilling permit. In October water ran from the Kocapınar fountain again; thin, but running. Ayşe filled the first glass and took it to her grandmother.",
  ],
  art: 'mountain|KOCAPINAR|dusk', credit: 'Kocapınar fountain, October',
  motive: "You had the right man, but the wrong motive. The company called it 'a personal quarrel', and the project file was never opened.",
  weak: "You couldn't break Gökhan's lies. The company lawyers said 'accident', the objection was withdrawn, and the drilling went on.",
  wrong: {
    alirza: "Ali Rıza had feuded with the headman for years and even threatened him in front of the village. But that night he was leading the halay in Dereköy; the wedding video went round all night.",
    mehmet: "Mehmet said harsh things in his last conversation with his father, and he'll carry that for life. But he reached the village at 00:41; his father had been dead for an hour.",
    bekir: "Bekir was selling village water to tankers at night, and the money came from Gökhan. That night he saw the pickup and kept quiet out of fear. But he wasn't at the tank.",
    accident: "The case was closed as 'elderly headman slipped on the ladder in the dark'. The objection was withdrawn and the drilling went on. Kocapınar never ran again that year.",
  },
};
