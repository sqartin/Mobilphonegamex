// "Zehirli Çay" (Poisoned Tea): Season 2, chapter 11. Case data.

export const META = { title: 'Poisoned Tea', place: 'Güneysu, Rize', season: 2 };

export const CASE = {
  id: 11,
  fileNo: '2027/0116',
  owner: 'Fadime Bal',
  tagline: "Grandma Fadime took her tea with honey every night. Who brought the last jar?",
  briefing: [
    "Half a glass of tea on the divan. Next to it, a jar of honey with the lid off. The phone at the foot of the glass, still recording.",
    "Ormanlı village, Güneysu. 16 January, 07:40. Fadime Bal, 84, owner of the oldest tea garden in the village. When she didn't come out to feed the hens, her neighbour Sabri opened the door.",
    "The doctor said heart. Her heart was already weak. But she was going to the notary on Monday, and the whole village is talking about a hotel man who wants her land.",
  ],
  radio: "Welcome to Rize. It never stops raining here, get used to it. Yes, the woman had a bad heart. But I'm after a jar. Open the phone.",
  phone: "Found on the divan, next to the honey jar. Worn case, 41% battery. Locked with a pattern.",
  pinHints: ["The note says F. Dots are numbered 1 to 9, left to right, top to bottom. The top of the F runs along the top row, the stem down the left column.", "Start top right: 3-2-1, down to 4, into the middle 5, then down to the bottom left 7. Pattern: 3-2-1-4-5-7."],
  date: 'Saturday, 16 January', dateShort: 'Sat 16 Jan', clock: '10:15', battery: 41,
  rain: true, wifi: 'TurkTelekom_F3A1', device: 'Nova 5',
  weather: { temp: '7°', place: 'Güneysu, rain', city: 'Güneysu', now: 'Rain · Feels like 4°', desc: 'Showers all day, sleet on higher ground', note: 'Heavy rain from 17:00 yesterday. Hardly anything but the minibus went up the village road.' },
  lock: [
    ['Hatice (3)', "don't drink it!! that honey isn't mine", '22:40'],
    ['Derya 🌸', 'morning nine, brewed your tea yet', '07:55'],
    ['Elif my lamb 💚 (2)', 'ninee why arent you answering', '09:48'],
    ['Kadir', 'Missed call', '09:02', 'phone'],
  ],
  question: "Who is responsible for Grandma Fadime's death?",
  room: 'Interview room · Güneysu Gendarmerie · 14:00',
  victim: {
    name: 'Fadime Bal', age: 84, job: 'Tea grower, tea garden owner',
    facts: [
      ['Address', 'Ormanlı Köyü No:7, Güneysu, Rize'],
      ['Found', '16 January 07:40, in the sitting room, on the divan'],
      ['Medication', 'Beloc 50 mg (heart), every evening. Her grandson\'s wife filled her weekly pill box.'],
      ['Phone case', "Inside the case, a folded slip in Elif's handwriting: \"For Nine: the letter F. Start top right.\""],
    ],
    reportTitle: 'Coroner\'s preliminary report',
    coroner: "Time of death between 22:00 and 00:00. The heart slowed right down and fell out of rhythm. Stomach contents: tea and honey. Grayanotoxin in the blood: rhododendron honey, locally called \"mad honey\". It makes a healthy adult sick; in an 84-year-old heart on heart medication it can be fatal. On the counter, a half-empty jar labelled \"Hatice's Honey\".",
    pin: '321457', lockType: 'pattern',
  },
  suspects: [
    { id: 'kadir', name: 'Kadir Bal', role: 'Her son, minibus driver', note: 'Wants to sell the land to the hotel. Had a screaming row with his mother on the phone yesterday morning.', color: '#5B7CC9' },
    { id: 'hatice', name: 'Hatice Gür', role: 'Neighbour, beekeeper', note: 'The label on the jar is hers. The only person in the village who sells honey.', color: '#C9961B' },
    { id: 'burak', name: 'Burak Tezcan', role: 'Representative, Kaçkar Doğa Hotels', note: 'Has been trying to buy the land for months. Came by yesterday at noon and left Turkish delight at the door.', color: '#7E8A74' },
    { id: 'derya', name: 'Derya Bal', role: "Grandson's wife, pharmacy technician", note: "Prepared the old woman's medication. Says she was at the pharmacy and then at home in Rize last night.", color: '#B85B8C' },
  ],
};

export const EVIDENCE = {
  kadir_fight:    { title: 'Kadir: "once you\'re gone that land gets sold anyway"', time: '15 Jan 08:14', note: 'Harsh words. But where was Kadir last night?', app: 'Chat' },
  kadir_hopa:     { title: 'Family group: Kadir in Hopa, at an engagement visit', time: '15 Jan 18:52', note: 'Kadir was in Hopa from 18:00 until midnight. An hour and a half from the village.', app: 'Chat', alibi: 'kadir' },
  burak_lokum:    { title: 'Burak: "left some Turkish delight at the door"', time: '15 Jan 12:40', note: "She didn't eat it. The coroner found the poison in the honey.", app: 'Chat' },
  protocol_mail:  { title: 'Kaçkar Doğa: "the deposit was paid to Derya Hanım"', time: '14 Jan 10:22', note: "Derya took a 750,000 TL deposit for the old woman's land. If the sale falls through, she owes double.", app: 'Mail', key: true },
  murat_msg:      { title: 'Murat: "derya signed that paper without asking me"', time: '15 Jan 13:10', note: 'Even her husband has only just found out about the agreement.', app: 'Chat', key: true },
  notary_msg:     { title: 'Nine: "going to the notary monday, the land goes to Elif"', time: '15 Jan 14:02', note: 'She was giving the land to her granddaughter Elif. She told Murat; Murat told Derya.', app: 'Chat', key: true },
  derya_early:    { title: 'Derya: "leaving the pharmacy early today"', time: '15 Jan 15:40', note: "She wasn't at the pharmacy until evening.", app: 'Chat', key: true },
  derya_deleted:  { title: 'Derya\'s deleted message: "on my way, bringing honey 🍯"', time: '15 Jan 16:50', note: 'Derya deleted it a minute later. It is still in the notification history.', app: 'Settings', key: true },
  voice_memo:     { title: 'Recording "To Osman", 21:12', time: '15 Jan 21:12', note: 'Nine: "Derya came by this evening, brought honey, said it was from the co-op." Then: "This honey is bitter."', app: 'Voice Recorder', key: true },
  jar_msg:        { title: 'Nine asks Hatice about the jar', time: '15 Jan 20:14', note: '"Derya said co-op but its your label." The honey is dark.', app: 'Gallery', key: true },
  hatice_alibi:   { title: 'Hatice: in Trabzon since Wednesday, at the hospital', time: '13 Jan 11:30', note: "Her husband is having heart surgery. Hatice hasn't been in the village for three days.", app: 'Chat', alibi: 'hatice' },
  deli_bal_post:  { title: 'Derya: "got some mad honey in çamlıhemşin 😂"', time: '28 Dec 16:05', note: 'In the family group. She bought the rhododendron honey herself.', app: 'Chat', key: true },
  pill_msg:       { title: 'Derya: "don\'t skip the beloc nine, i put it in the box"', time: '9 Jan 19:20', note: 'Nobody knew better which heart pill the old woman took every night.', app: 'Chat', key: true },
  derya_check:    { title: 'Derya, 23:30: "you asleep nine? 😊"', time: '15 Jan 23:30', note: 'She never texted at that hour. No reply came.', app: 'Chat' },
};

export const HINTS = [
  "It's a pattern lock. The slip in the case gives a letter. Nine always drew it starting from the top right.",
  "Nine didn't like typing, she talked. Voice Recorder has a recording she left for her late husband every evening.",
  "She sent a photo of the jar to Hatice. What did Hatice reply, and where was she at the time?",
  "There's a deleted message in Derya's chat. Settings > Notifications > Notification history.",
  "Look at the end of December in the family group. Who bought what in Çamlıhemşin?",
  "Read the hotel company's email: whose account was the deposit paid into?",
  "What was Nine going to do on Monday, and who did she tell? Check her chat with Murat, then Derya's timings.",
];

export const CHATS = [
  {
    id: 'elif', name: 'Elif my lamb 💚', initials: 'E', color: '#3F8F7A', last: '09:48', unread: 2,
    status: 'last seen 09:49',
    days: [
      { day: '15 January', msgs: [
        ['me', 'my lamb the rain dont stop here hows it there', '11:02'],
        ['them', 'ninee istanbuls rainy too 😅 its exam week', '11:20'],
        ['me', 'study study but eat too dont get thin', '11:21'],
        ['me', 'lamb i tell you something dont say nobody. monday i go to notary', '14:05'],
        ['them', 'what notary nine', '14:09'],
        ['me', 'the land stays for you. the tea stays. no hotel there your grandad grave looks on that garden', '14:11'],
        ['them', 'ninee youre making me cry 😭 ok i wont tell anyone', '14:13'],
        ['them', 'ill call you saturday after my exam', '14:14'],
      ]},
      { day: '16 January', msgs: [
        ['them', 'morning ninee going into my exam pray for me', '08:30'],
        ['them', 'ninee why arent you answering', '09:48'],
      ]},
    ],
  },
  {
    id: 'aile', name: 'Bal Family 🍃', initials: 'BA', color: '#4E8A3E', last: '18:52', unread: 0, group: true,
    status: 'Kadir, Derya, Murat, Elif, You',
    days: [
      { day: '28 December', msgs: [
        ['Derya', '📷 Photo', '16:04'],
        ['Derya', "got some mad honey in çamlıhemşin 😂 they said it's good for murat", '16:05', { ev: 'deli_bal_post' }],
        ['Murat', 'good for what exactly 😂', '16:30'],
        ['Kadir', 'careful with that stuff. a man in our village passed out from it last year', '16:41'],
        ['Derya', 'one spoon wont hurt anyone uncle kadir', '16:42'],
      ]},
      { day: '15 January', msgs: [
        ['Derya', 'leaving the pharmacy early today, nobody call 🙃', '15:40', { ev: 'derya_early' }],
        ['Kadir', '📷 Photo', '18:52', { ev: 'kadir_hopa' }],
        ['Kadir', "we're in hopa. here to ask for the girl's hand, pray for us", '18:52'],
        ['Elif', 'aaa congratulations 💐', '19:10'],
        ['Murat', "congrats uncle. i'm on the ship no signal, will call later", '21:44'],
      ]},
    ],
  },
  {
    id: 'derya', name: 'Derya 🌸', initials: 'D', color: '#B85B8C', last: '07:55', unread: 2,
    status: 'last seen 09:41',
    days: [
      { day: '9 January', msgs: [
        ['them', '📷 Photo', '19:19'],
        ['them', "don't skip the beloc nine, one every evening. i put them in the weekly box", '19:20', { ev: 'pill_msg' }],
        ['me', 'ok my girl god bless you', '19:40'],
      ]},
      { day: '15 January', msgs: [
        ['them', 'This message was deleted', '16:50', { deleted: true }],
        ['them', 'you asleep nine? 😊', '23:30', { ev: 'derya_check' }],
      ]},
      { day: '16 January', msgs: [
        ['them', 'morning nine, brewed your tea yet', '07:55'],
      ]},
    ],
  },
  {
    id: 'murat', name: 'Murat grandson', initials: 'M', color: '#2E6F73', last: '14:30', unread: 0,
    status: 'last seen yesterday 21:44',
    days: [
      { day: '15 January', msgs: [
        ['them', 'nine derya signed that paper without asking me. i only found out yesterday', '13:10', { ev: 'murat_msg' }],
        ['them', "the deposit went into her account too. please don't be angry, we'll talk when i'm off the ship", '13:11'],
        ['me', 'murat monday i go to notary. i give the land to elif', '14:02', { ev: 'notary_msg' }],
        ['me', 'derya dont come to this door no more. you tell her', '14:02'],
        ['them', "nine don't be like this. ok i'll tell her", '14:30'],
      ]},
    ],
  },
  {
    id: 'hatice', name: 'Hatice', initials: 'H', color: '#C9961B', last: '22:40', unread: 3,
    status: 'last seen 09:20',
    days: [
      { day: '13 January', msgs: [
        ['them', "fadime abla we brought my husband to trabzon, he's having heart surgery", '11:29'],
        ['them', '📷 Photo', '11:30', { ev: 'hatice_alibi' }],
        ['me', 'god give him health hatice. i look after your hens', '12:10'],
      ]},
      { day: '15 January', msgs: [
        ['me', '📷 Photo', '20:14', { ev: 'jar_msg' }],
        ['me', 'hatice this your honey? derya said co-op but its your label. its dark this one', '20:15', { ev: 'jar_msg' }],
        ['them', "abla i've been in trabzon since wednesday i didn't give anyone honey", '22:39'],
        ['them', "that label's an old jar. the co-op is shut in winter", '22:40'],
        ['them', "don't drink it!! that honey isn't mine", '22:40'],
      ]},
    ],
  },
  {
    id: 'kadir', name: 'Kadir', initials: 'K', color: '#5B7CC9', last: '08:20', unread: 0,
    status: 'last seen 09:02',
    days: [
      { day: '15 January', msgs: [
        ['them', 'mum the hotel guy called me again. says 4 million', '08:10'],
        ['me', 'i said i not sell kadir', '08:12'],
        ['them', "stop being stubborn. once you're gone that land gets sold anyway, know that", '08:14', { ev: 'kadir_fight' }],
        ['me', 'when im gone we see what happens. dont you worry', '08:20'],
      ]},
    ],
  },
  {
    id: 'burak', name: 'Burak (hotel)', initials: 'B', color: '#7E8A74', last: '12:40', unread: 0,
    status: 'last seen yesterday',
    days: [
      { day: '15 January', msgs: [
        ['them', "Auntie Fadime, you didn't open the door so I left some Turkish delight. Let's have tea on Monday and talk about our final offer 🙏", '12:40', { ev: 'burak_lokum' }],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Elif my lamb 💚', type: 'missed', time: '09:48', day: 'Today' },
  { name: 'Kadir', type: 'missed', time: '09:02', day: 'Today' },
  { name: 'Derya 🌸', type: 'missed', time: '23:31', day: 'Yesterday' },
  { name: 'Hatice', type: 'missed', time: '22:41', day: 'Yesterday' },
  { name: 'Derya 🌸', type: 'in', time: '16:52', day: 'Yesterday', dur: '1 min' },
  { name: 'Kadir', type: 'in', time: '08:05', day: 'Yesterday', dur: '6 min' },
  { name: 'Şifa Pharmacy', type: 'in', time: '10:30', day: '9 Jan', dur: '2 min' },
];

export const MAILS = [
  {
    id: 'm1', from: 'Kaçkar Doğa Hotels', addr: 'satinalma@kackardoga.com.tr', subject: 'Ormanlı block 112 plot 4 · preliminary agreement', time: '10:22', date: '14 Jan', unread: false, ev: 'protocol_mail',
    body: [
      'Dear Ms Fadime Bal,',
      'Under the preliminary agreement signed on 2 December 2026 with your grandson\'s wife, Ms Derya Bal, a deposit of 750,000 TL was paid into Ms Bal\'s account on 3 December.',
      'As the registered owner, your signature for the title transfer is required by 20 January. Should the sale not go ahead, the penalty clause entitles us to claim double the deposit from Ms Derya Bal.',
      'For your information.\nBurak Tezcan\nKaçkar Doğa Otelcilik A.Ş.',
    ],
  },
  {
    id: 'm2', from: 'Elif Bal', addr: 'elif.bal@ogr.edu.tr', subject: 'phone notes for nine', time: '21:10', date: '2 Sep', unread: false,
    body: [
      'ninee i emailed you this so it stays here 💚',
      'lock: the letter F, start top right. if you forget theres a slip inside the case.',
      'blue button: recording for grandad. press red to talk, press again when youre done.',
      'green: call me. thats it 😘',
    ],
  },
  {
    id: 'm3', from: 'Ziraat Bank', addr: 'bilgi@ziraatbank.com.tr', subject: 'Tea leaf payment', time: '09:00', date: '5 Jan', unread: false,
    body: ['Your 2026 fresh tea leaf payment has been deposited into your account.'],
  },
];

export const SMS = [
  { from: 'GUNEYSU NOTARY', text: 'Dear FADIME BAL, your appointment for Mon 18.01.2027 10:00 has been booked. Please bring ID for the donation/transfer.', time: '15 Jan 14:20' },
  { from: 'SIFA PHARMACY', text: 'Your prescription is ready. Şifa Pharmacy, Rize.', time: '9 Jan' },
  { from: 'Turk Telekom', text: 'Your bill is 89.90 TL.', time: '3 Jan' },
];

export const NOTES = [
  { id: 'n1', title: 'recipe for my girl', date: '20 Nov', body: 'corn bread\nflour 2 glasses\nyoghurt\none spoon honey (hatices)\noven 200' },
  { id: 'n2', title: 'pills', date: '9 Jan', body: 'beloc one in evening\nderya put in box\naspirin morning' },
  { id: 'n3', title: 'for notary', date: '15 Jan 14:25', body: 'monday at 10\nid card\ndeed paper in the chest\nkadir wont take me sabri takes me' },
];

export const PHOTOS = [
  { id: 'p_jar', art: "bottle|Hatice's Honey·450 g|night", date: '15 Jan 2027', time: '20:14', file: 'IMG_20270115_201402.jpg', cam: 'Rear camera · Flash', size: '2.0 MB', loc: 'Ormanlı village, Güneysu', ev: 'jar_msg' },
  { id: 'p_delibal', art: 'shop|RHODODENDRON HONEY · ÇAMLIHEMŞİN|day|#7A4A1E', date: '28 Dec 2026', time: '16:04', file: 'IMG-20261228-WA0011.jpg', cam: 'Chat · saved from Bal Family group', size: '0.9 MB', loc: 'Çamlıhemşin', ev: 'deli_bal_post' },
  { id: 'p_hopa', art: 'group|ENGAGEMENT VISIT · HOPA|night', date: '15 Jan 2027', time: '18:52', file: 'IMG-20270115-WA0007.jpg', cam: 'Chat · saved from Bal Family group', size: '1.1 MB', loc: 'Hopa, Artvin', ev: 'kadir_hopa' },
  { id: 'p_hosp', art: 'corridor|KTÜ FARABİ · CARDIOLOGY|night', date: '13 Jan 2027', time: '11:30', file: 'IMG-20270113-WA0003.jpg', cam: 'Chat · sent by Hatice', size: '0.7 MB', loc: 'Ortahisar, Trabzon', ev: 'hatice_alibi' },
  { id: 'p_pills', art: 'bottle|Beloc·50 mg', date: '9 Jan 2027', time: '19:19', file: 'IMG-20270109-WA0002.jpg', cam: 'Chat · sent by Derya', size: '0.6 MB', loc: 'Rize', ev: 'pill_msg' },
  { id: 'p_garden', art: 'mountain|TEA GARDEN|rain', date: '2 Sep 2026', time: '17:20', file: 'IMG_20260902_172000.jpg', cam: 'Rear camera', size: '3.4 MB', loc: 'Ormanlı village, Güneysu' },
  { id: 'p_osman', art: 'portrait|osman · 1974|dusk|#5A5A5A', date: '2 Sep 2026', time: '17:31', file: 'IMG_20260902_173100.jpg', cam: 'Rear camera · photo of an old print', size: '2.2 MB', loc: 'Ormanlı village, Güneysu' },
];

export const CONTACTS = [['Elif my lamb 💚', '#3F8F7A'], ['Kadir', '#5B7CC9'], ['Murat grandson', '#2E6F73'], ['Derya 🌸', '#B85B8C'], ['Hatice', '#C9961B'], ['Sabri next door', '#7E6A4A'], ['Burak (hotel)', '#7E8A74']];

export const VOICE = {
  name: 'To Osman · 15 January', date: '15 Jan 2027, 21:12', dur: 110, ev: 'voice_memo',
  lines: [
    [1, '[kettle bubbling, rain on the window]', 'sfx'],
    [5, 'Fadime: Osman... another day gone. The rain never stopped.', 'v1'],
    [12, 'Fadime: The hotel boy came at noon, brought lokum. I sent him off at the door.', 'v1'],
    [20, 'Fadime: Kadir shouted on the phone this morning. Your son, your stubbornness.', 'v1'],
    [28, 'Fadime: This evening Derya came. Brought honey, said from the co-op. All sweet suddenly, nine this, nine that...', 'v1'],
    [39, 'Fadime: Monday I go to the notary, Osman. The land stays for Elif. The tea stays. No hotel.', 'v1'],
    [48, '[glass, spoon clinking]', 'sfx'],
    [53, "Fadime: This honey is bitter... Hatice's was never like this.", 'v1'],
    [61, '[long silence, wall clock ticking]', 'sfx'],
    [69, 'Fadime: My head spins... my hand is tingling.', 'v1'],
    [77, "Fadime: Let me lie down. We talk again in the morning, eh.", 'v1'],
    [85, '[phone put down on the divan]', 'sfx'],
    [100, '[still recording, only rain]', 'sfx'],
  ],
};
export const VOICE_OTHERS = [['To Osman · 14 January', '14 Jan 2027 · 21:05', 64], ['To Osman · 13 January', '13 Jan 2027 · 20:58', 51], ['To Osman · 12 January', '12 Jan 2027 · 21:20', 88]];

export const NOTIF_HISTORY = [
  { app: 'Chat', who: 'Elif my lamb 💚', text: 'ninee why arent you answering', time: '09:48' },
  { app: 'Chat', who: 'Derya 🌸', text: 'morning nine, brewed your tea yet', time: '07:55' },
  { app: 'Phone', who: 'Derya 🌸', text: 'Missed call', time: '23:31' },
  { app: 'Chat', who: 'Derya 🌸', text: 'you asleep nine? 😊', time: '23:30' },
  { app: 'Chat', who: 'Hatice', text: "don't drink it!! that honey isn't mine", time: '22:40' },
  { app: 'Chat', who: 'Bal Family 🍃', text: "Kadir: we're in hopa. here to ask for the girl's hand, pray for us", time: '18:52' },
  { app: 'Phone', who: 'Derya 🌸', text: 'Incoming call', time: '16:52' },
  { app: 'Chat', who: 'Derya 🌸', text: "nine i'm on my way, i'll drop by this evening so we can talk. bringing the honey you like 🍯", time: '16:50', key: true, ev: 'derya_deleted' },
  { app: 'Messages', who: 'GUNEYSU NOTARY', text: 'Your appointment for Mon 18.01.2027 10:00 has been booked.', time: '14:20' },
];

export const PAIRS = [
  [['jar_msg', 'hatice_alibi'], "Hatice has been in Trabzon since Wednesday. She couldn't have brought the jar. Nine wrote \"Derya said co-op\"."],
  [['deli_bal_post', 'pill_msg'], 'Derya had bought mad honey, and nobody knew better which heart pill the old woman took every night.'],
  [['notary_msg', 'derya_deleted'], 'At 14:02 Nine wrote that she was going to the notary. At 16:50 Derya wrote "on my way, bringing honey" and deleted it.'],
  [['protocol_mail', 'murat_msg'], "The deposit went into Derya's account; even her husband didn't know. If the sale fell through, she'd owe 1.5 million."],
];

export const TIMELINE = [
  ['15 Jan 21:12', "Fadime's last recording: \"this honey is bitter\"", true],
  ['15 Jan 22:00', 'Coroner: time of death 22:00 – 00:00', true],
  ['16 Jan 07:40', 'Neighbour Sabri finds the body', false],
];

export const TIPS = {
  p_jar: "The label is Hatice's. But why did Nine photograph it?",
  voice: 'Every evening she told her late husband about her day. This is the last one.',
  notif: "16:50: this is the message deleted in Derya's chat.",
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 35, title: 'Rize Haber', text: '84-year-old tea grower Fadime Bal was found dead at her home in Güneysu. The gendarmerie has opened an inquiry.' },
  { id: 'hatice1', kind: 'msg', chat: 'hatice', read: 'hatice', after: 50, texts: ['fadime abla', "who's looking at your phone", "sabri just called, i only just heard, i'm still in trabzon", "that jar isn't mine i swear to god"] },
  { id: 'derya1', kind: 'msg', chat: 'derya', after: 100, texts: ["who has my nine's phone", 'our photos are on it, please give it to us'] },
  { id: 'r_tox', kind: 'radio', ev: 'jar_msg', text: 'First result from the coroner: grayanotoxin. Mad honey. Combined with heart medication it stops an old heart. Find whoever brought that jar.' },
  { id: 'r_money', kind: 'radio', ev: 'protocol_mail', text: "I called the hotel company. The deposit went into Derya Bal's account on 3 December. As of today there's forty thousand lira left in it." },
  { id: 'derya2', kind: 'msg', chat: 'derya', ev: 'deli_bal_post', texts: ['please delete the old photos in the family group', "they're private", "don't let murat know anything"] },
];

export const ACCUSE = {
  who: [
    { id: 'kadir', label: 'Kadir Bal' },
    { id: 'hatice', label: 'Hatice Gür' },
    { id: 'burak', label: 'Burak Tezcan' },
    { id: 'derya', label: 'Derya Bal' },
    { id: 'accident', label: 'Nobody, heart failure' },
  ],
  why: [
    { id: 'land', label: 'The land, the inheritance and the hotel deposit' },
    { id: 'feud', label: 'An old family grudge' },
    { id: 'honey', label: 'Rivalry in the honey trade' },
    { id: 'mercy', label: 'A "release" for a frail old woman' },
  ],
  answer: { who: 'derya', why: 'land' },
  claims: [
    { text: "I didn't go to the village at all on Friday. I was at the pharmacy until evening, then I went home in Rize.", ok: ['derya_deleted', 'voice_memo', 'derya_early'], reply: "Fine, I dropped by. Ten minutes. I was worried about her, alone in that rain... what's wrong with that?" },
    { text: "I didn't take that jar. Look at the label: Hatice's Honey. Hatice abla is the one who sells honey in the village.", ok: ['jar_msg', 'hatice_alibi'], reply: 'There are loads of empty jars in that kitchen. She kept the old ones... How would I know which is which.' },
    { text: "I don't know what mad honey is. And honey doesn't kill anyone, her heart was bad already.", ok: ['deli_bal_post', 'pill_msg'], reply: "...I bought it for Murat. One spoon does nothing. Yes, I put the Beloc in her box. Everyone knew that." },
    { text: "The land was hers, she could do what she liked with it. I never had anything to do with the hotel people.", ok: ['protocol_mail', 'murat_msg', 'notary_msg'], reply: "Seven hundred and fifty thousand... I paid off Murat's debts with it. If she went to the notary on Monday I'd owe double, where would I find that? I just wanted her to be ill. In bed for a week, unable to sign. I knew about her heart. I wish I hadn't." },
  ],
};

export const ENDING = {
  title: 'Derya Bal was arrested at 15:20.',
  paras: [
    "She had filled the jar with the honey from Çamlıhemşin and stuck on one of Hatice's old labels. On Friday afternoon she left the pharmacy early and took the last minibus up to the village. \"From the co-op,\" she said. Her grandmother didn't believe her, but you don't refuse a gift, so she took the jar.",
    "Derya knew the old woman drank her tea with honey every night at nine, then took her Beloc. She had filled the weekly box with her own hands. At 23:30 she wrote \"you asleep? 😊\". When no reply came, she didn't write again.",
    "On Monday at ten, a chair at the Güneysu notary's office stayed empty. With no will, the land passed to the heirs. After her exams Elif came back to the village; the first thing she did was hammer a board into the edge of the garden: \"NOT FOR SALE\".",
    'Commissioner Aylin said nothing on the drive back. She only bought a kilo of tea in Güneysu. "No honey," she told the seller.',
  ],
  art: 'mountain|TEA GARDEN|rain', credit: "Ormanlı village · Fadime Bal's garden",
  motive: "You had the right person but the wrong motive. Her lawyer called it \"a family tragedy\", and nobody ever mentioned the deposit.",
  weak: "You couldn't break the lies in Derya's statement. \"I was worried, I dropped by,\" she said, and went home that evening.",
  wrong: {
    kadir: "Kadir Bal was taken into custody. But from 18:00 until midnight he was in Hopa at his son's engagement visit. Forty people vouched for him.",
    hatice: "Hatice Gür had been at her husband's bedside in Trabzon since Wednesday. The label was hers, the jar wasn't. She was the one who wrote \"don't drink it!!\".",
    burak: "Burak Tezcan was a pushy salesman, but his Turkish delight never got past the doorstep. The poison was in the honey. A week later his company took Derya to court over the agreement.",
    accident: 'The case was closed as heart failure. The land passed to the heirs and was sold to the hotel company three months later.',
  },
};
