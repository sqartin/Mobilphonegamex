// "Gece Nöbeti" (Night Shift): case data. All in-game text lives here.

export const META = { title: 'Night Shift', place: 'Şişli, Istanbul', season: 1 };

export const CASE = {
  id: 4,
  fileNo: '2026/1201',
  owner: 'Elif Duran',
  tagline: 'A nurse on the night shift was found in the drug storeroom with an empty syringe in her arm. The hospital wants to forget it fast.',
  briefing: [
    '1 December, 04:40. Şişli Kent Hospital, internal medicine floor, drug storeroom. The nurse on duty is on the floor, an empty syringe in her arm.',
    'Elif Duran, 31, charge nurse. She has a six-year-old son. A custody case with her ex-husband is ongoing.',
    'Management says "overdose, sadly an addiction" and wants the file closed today. But Elif had something she hadn\'t told anyone.',
  ],
  radio: 'The chief physician has called three times saying "we don\'t want a scandal". That\'s reason enough for me to dig in. Find whatever is on that phone.',
  phone: 'Found on the storeroom floor, slid under a shelf. Screen intact, 41% battery. Locked with a six-digit PIN.',
  pinHints: ['Her colleagues say Elif\'s code was always the last six digits of her staff number. One digit is missing from the badge; check the lock screen notification.', 'Badge: 34-11820… Notification: ••••207. Last six digits: 118207.'],
  date: 'Tuesday, 1 December', dateShort: 'Tue 1 Dec', clock: '06:20', battery: 41,
  rain: true, wifi: 'SKH_Staff', device: 'Nova 8',
  weather: { temp: '7°', place: 'Şişli, drizzle', city: 'Şişli', now: 'Light rain · Feels like 4°', desc: 'Drizzle until morning', note: 'Drizzle since 01:00 last night.' },
  lock: [
    ['Staff System', 'Staff no. ••••207 · Your December rota has been published', '05:30', 'mail'],
    ['School Bus', 'Kuzey\'s bus will be at your door at 07:15 🚌', '06:00', 'sms'],
    ['Serdar', 'kuzey asked for you', '06:02'],
    ['Hande (3)', 'elif where are you', '04:24'],
  ],
  question: 'Who is responsible for Elif\'s death?',
  room: 'Interview room · Şişli Police · 13:00',
  victim: {
    name: 'Elif Duran',
    age: 31,
    job: 'Charge nurse, internal medicine ward',
    facts: [
      ['Address', 'Kuştepe Mah., Şişli'],
      ['Found', '1 December 04:40, 4th-floor drug storeroom'],
      ['Son', 'Kuzey, 6. Custody hearing on 14 December.'],
      ['ID badge', 'Corner snapped off: "Nurse Elif DURAN · Staff no. 34-11820…" The last digit is missing. Her colleagues say her phone code was always the last six digits of her staff number.'],
    ],
    coroner: 'Time of death between 03:15 and 04:00. High dose of morphine in the blood. Injection site on the inner left forearm; the angle of the needle is consistent with an injection given with the right hand. No other needle marks on either arm. Fresh grazes on the knuckles of the right hand.',
    lockType: 'pin',
    pin: '118207',
  },
  suspects: [
    { id: 'cenk', name: 'Dr. Cenk Aydemir', role: 'Internal medicine specialist', note: 'One of the doctors who signs narcotic orders on the ward. Says he wasn\'t on duty that night and was asleep at home.', color: '#3E7C8C' },
    { id: 'serdar', name: 'Serdar Polat', role: 'Ex-husband', note: 'Was using her night shifts against her in the custody case. His messages are angry.', color: '#9A5B3C' },
    { id: 'hande', name: 'Hande Yücel', role: 'Nurse on the same ward', note: 'On the same shift as Elif that night; she found the body. The two were seen shouting at each other in the corridor a week ago.', color: '#B04F7A' },
  ],
};

// Evidence catalogue
export const EVIDENCE = {
  elif_saw:       { title: 'Elif: "aydemir\'s here. he\'s not on duty"', time: '1 Dec 02:44', note: 'Elif saw Aydemir in the corridor in the middle of the night, in street clothes, and wrote that he went to the cabinet.', app: 'Chat', key: true },
  cabinet_log:    { title: 'NarkoKabin: 3 ampoules of morphine on Aydemir\'s card', time: '1 Dec 02:51', note: 'Cabinet 4B, card C. AYDEMİR. Elif was charge nurse, so the notification went to her too.', app: 'Settings', key: true },
  register_photo: { title: 'Narcotics register: last entry 22:15', time: '1 Dec 03:02', note: 'Elif photographed the register. The morphine taken at 02:51 was never written down.', app: 'Gallery', key: true },
  depot_door:     { title: 'Storeroom door: 03:14 Elif, 03:16 Aydemir', time: '1 Dec 03:16', note: 'Two minutes after Elif, someone entered the storeroom with Aydemir\'s card.', app: 'Settings', key: true },
  voice:          { title: 'Elif\'s voice note, 03:04', time: '1 Dec 03:04', note: 'Discharged patients, missing ampoules, she\'s going to the head nurse in the morning. At the end a man\'s voice calls her to the storeroom.', app: 'Voice Recorder', key: true },
  lefty:          { title: 'Elif was left-handed: "can\'t even draw blood with my right"', time: '29 Oct 08:12', note: 'The coroner says the injection was given with the right hand. Elif couldn\'t have injected herself right-handed.', app: 'Chat', key: true },
  elif_note:      { title: 'Elif\'s note: nine missing ampoules', time: '28 Nov 07:50', note: 'The count shortfall date by date. Every post-discharge order is signed "dr. c.a.". There were shortfalls while Hande was on leave too.', app: 'Notes', key: true },
  cenk_warn:      { title: 'Aydemir: "let\'s not discuss this by phone. tell no one"', time: '30 Nov 22:20', note: 'Elif told him about the shortfall; Aydemir tried to shut it down.', app: 'Chat' },
  shift_chart:    { title: 'November on-call rota', time: '2 Nov 08:15', note: 'On the night of 30 November the doctor on call was Dr. Pınar Kalkan. Aydemir was not on duty.', app: 'Gallery' },
  serdar_threat:  { title: 'Serdar: "i\'ll finish you in court"', time: '29 Nov 21:10', note: 'The custody fight had turned ugly.', app: 'Chat' },
  serdar_photo:   { title: 'Serdar, 03:03: Kuzey\'s fever, Esenyurt', time: '1 Dec 03:03', note: 'At that time Serdar was in Esenyurt with his son. Thirty-five kilometres from the hospital.', app: 'Gallery', alibi: 'serdar' },
  hande_fight:    { title: 'Hande: "you\'ll pay for this elif"', time: '23 Nov 09:40', note: 'The shortfalls were being put down to Hande\'s shifts. She thinks Elif reported her.', app: 'Chat' },
  code_blue:      { title: 'Code blue: Hande goes down to A&E at 03:08', time: '1 Dec 03:08', note: 'Hospital paging system. Hande was on the team in A&E from 03:08 to 04:15.', app: 'Settings', alibi: 'hande' },
};

export const HINTS = [
  'The code is six digits: the last six of her staff number. One digit is missing from the badge; check the notification on the lock screen.',
  'Read her last messages with Hande. Who did Elif see that night?',
  'Elif was charge nurse; every time the drug cabinet opened, her phone got a notification. Settings > Notifications.',
  'Look at the photo taken at 03:02 in the gallery. What time is the last entry in the register?',
  'The Voice Recorder has a note Elif left for herself. Listen to the end.',
  'Where were Hande and Serdar between 03:00 and 04:00? Check the notifications and the gallery.',
  'The coroner\'s report says which hand gave the injection. Which hand did Elif use? Look at her old messages with Hande.',
];

export const CHATS = [
  {
    id: 'hande', name: 'Hande', initials: 'H', color: '#B04F7A', last: '04:24', unread: 3,
    status: 'last seen 05:10',
    days: [
      { day: '29 October', msgs: [
        ['them', 'miss lefty took my scissors again 😂', '08:10'],
        ['me', 'you know i can\'t even draw blood with my right hand 😩 same with scissors', '08:12', { ev: 'lefty' }],
        ['them', 'getting you lefty scissors for your birthday', '08:13'],
      ]},
      { day: '23 November', msgs: [
        ['them', 'it was you who reported me to nuran hanım wasn\'t it', '09:38'],
        ['them', 'the count shortfalls are going down on MY shifts! you\'ll pay for this elif', '09:40', { ev: 'hande_fight' }],
        ['me', 'it wasn\'t me hande. i swear', '10:02'],
        ['me', 'i\'m going to find out who it is. promise', '10:03'],
      ]},
      { day: '30 November', msgs: [
        ['them', 'sorry about the other day. i lost it', '20:15'],
        ['me', 'i know 🤍 coffee\'s on me tonight', '20:17'],
        ['me', 'aydemir\'s here', '02:44', { ev: 'elif_saw' }],
        ['me', 'he\'s not on duty. street clothes. went to the cabinet', '02:44', { ev: 'elif_saw' }],
        ['them', 'what\'s he doing here at 3am', '02:45'],
        ['me', 'no idea. going to check the count', '02:46'],
        ['them', 'be careful', '02:46'],
        ['them', 'code blue in a&e, i\'m going down. floor\'s yours', '03:09'],
        ['them', 'back. we lost the patient', '04:22'],
        ['them', 'elif where are you', '04:24'],
      ]},
    ],
  },
  {
    id: 'cenk', name: 'Dr. Cenk Aydemir', initials: 'CA', color: '#3E7C8C', last: '22:24', unread: 0,
    status: 'last seen 03:41',
    days: [
      { day: '12 November', msgs: [
        ['them', 'Elif Hanım, I wrote the painkiller order for 407, it\'s fine.', '18:05'],
        ['me', 'ok doctor', '18:06'],
      ]},
      { day: '30 November', msgs: [
        ['me', 'Good evening doctor. The post-discharge morphine order for the patient in 412 is still open, with your signature.', '21:30'],
        ['them', 'System error. I\'ll fix it in the morning.', '21:48'],
        ['me', 'Doctor, that\'s the third this month. The count is nine ampoules short. I have to report it to Nuran Hanım tomorrow morning.', '21:49'],
        ['them', 'Elif Hanım, let\'s not discuss this by phone. Come to my office at 8. Without saying anything to anyone.', '22:20', { ev: 'cenk_warn' }],
        ['me', 'See you then, doctor.', '22:24'],
      ]},
    ],
  },
  {
    id: 'serdar', name: 'Serdar', initials: 'S', color: '#9A5B3C', last: '06:02', unread: 1,
    status: 'last seen 06:02',
    days: [
      { day: '29 November', msgs: [
        ['them', 'if you don\'t give me kuzey i\'ll finish you in court', '21:09'],
        ['them', 'what kind of mother works night shifts. i\'ll tell the judge everything', '21:10', { ev: 'serdar_threat' }],
        ['me', 'serdar please don\'t talk like this in front of him', '21:30'],
      ]},
      { day: '30 November', msgs: [
        ['me', 'kuzey\'s syrup is in the bag. 5 ml if his temperature goes up', '19:40'],
        ['them', 'i know, i\'m his father too', '19:52'],
        ['them', 'night shift again, kid\'s with me again. i\'m writing this down too', '23:50'],
        ['them', 'kuzey woke up asking for you. temp 38.4. gave him the syrup', '03:03'],
        ['them', '📷 Photo', '03:03', { ev: 'serdar_photo' }],
        ['me', 'Missed video call', '03:06', { sys: true }],
        ['them', 'he\'s asleep now. i\'m angry with you but don\'t worry', '03:20'],
      ]},
      { day: '1 December', msgs: [
        ['them', 'kuzey asked for you', '06:02'],
      ]},
    ],
  },
  {
    id: 'anne', name: 'Mum', initials: 'M', color: '#C25B5B', last: '22:40', unread: 0,
    status: 'last seen 23:05',
    days: [
      { day: '30 November', msgs: [
        ['them', 'night shift again tonight sweetheart?', '22:31'],
        ['me', 'yes mum. i finish at 8, then i have something important to do', '22:36'],
        ['them', 'what is it', '22:37'],
        ['me', 'the right thing. i\'ll tell you after ❤️', '22:40'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Hande', type: 'missed', time: '04:24', day: 'Today' },
  { name: 'Serdar', type: 'missed', time: '03:06', day: 'Today', dur: 'video' },
  { name: 'Dr. Cenk Aydemir', type: 'in', time: '02:58', day: 'Today', dur: '0:41' },
  { name: 'Mum', type: 'out', time: '19:05', day: 'Yesterday', dur: '8 min' },
  { name: 'Gülşen Ateş (lawyer)', type: 'in', time: '15:20', day: 'Yesterday', dur: '12 min' },
  { name: 'Serdar', type: 'in', time: '21:12', day: '29 Nov', dur: '4 min' },
];

export const MAILS = [
  {
    id: 'm1', from: 'Draft · Elif Duran', addr: 'to: nuran.aksoy@sisli-kent.org', subject: 'Narcotics count shortfall (confidential)', time: '23:58', date: '30 Nov', unread: false,
    body: [
      'Nuran Hanım,',
      'In November, cabinet 4B was nine ampoules of morphine 10 mg short. The shortfalls were attributed to Hande Yücel\'s shifts, but Hande was on leave on 19 November.',
      'For three discharged patients (407, 412, 415), morphine orders were left open after discharge. All three were signed by the same doctor. I don\'t want to put the name in writing; I\'ll tell you in person.',
      'I\'ll come to you at 8 in the morning with the photos. Please don\'t tell anyone for now.',
      '(not sent)',
    ],
  },
  {
    id: 'm2', from: 'Staff System', addr: 'ik@sisli-kent.org', subject: 'Staff no. ••••207 · December rota', time: '05:30', date: '1 Dec', unread: true,
    body: ['Your December 2026 rota has been published. You have been assigned 12 night shifts.', 'Change requests require the approval of the responsible doctor.'],
  },
  {
    id: 'm3', from: 'Gülşen Ateş, Attorney', addr: 'gulsen@atesavukatlik.com', subject: 'Custody · 14 December hearing', time: '15:40', date: '30 Nov', unread: false,
    body: ['Elif Hanım, the other side wants to call witnesses about your night shifts.', 'Don\'t worry; being a working mother is no bar to custody. Let\'s meet once more before the hearing.'],
  },
];

export const SMS = [
  { from: 'School Bus', text: 'Kuzey\'s bus will be at your door at 07:15.', time: '1 Dec 06:00' },
  { from: 'Bank', text: 'Salary payment of 48,210.00 TL from SISLI KENT HASTANESI has been paid into your account.', time: '15 Nov' },
  { from: 'Pharmacy', text: 'Prescription ready for Kuzey DURAN: Paracetamol syrup 120 ml.', time: '29 Nov' },
];

export const NOTES = [
  { id: 'n1', title: 'count 4B', date: '28 Nov 07:50', ev: 'elif_note',
    body: 'cabinet 4B · morphine 10 mg\n14 nov: -2\n19 nov: -3 (hande ON LEAVE!)\n24 nov: -2\n28 nov: -2\n= 9 ampoules\n\npost-discharge orders: 407, 412, 415\nall dr. c.a.\n\nnuran hanım tuesday morning. with photos.' },
  { id: 'n2', title: 'kuzey', date: '27 Nov',
    body: 'parents\' meeting friday 17:00\nwinter boots size 31\nbirthday 19 april → dinosaur cake 🦖' },
  { id: 'n3', title: 'court', date: '30 Nov',
    body: '14 december 10:30\nprintout of shift rota\nnursery + school bus invoices\nmum as witness' },
];

export const PHOTOS = [
  { id: 'p_register', art: 'doc|NARCOTICS REGISTER · 30.11 · last line 22:15', date: '1 Dec 2026', time: '03:02', file: 'IMG_20261201_030214.jpg', cam: 'Rear camera', size: '2.2 MB', loc: 'Şişli Kent Hospital, 4th floor', ev: 'register_photo' },
  { id: 'p_kuzey', art: 'room|Kuzey · 38.4°|night', date: '1 Dec 2026', time: '03:03', file: 'IMG-20261201-WA0003.jpg', cam: 'Saved from Chat · Serdar', size: '0.8 MB', loc: 'Esenyurt', ev: 'serdar_photo' },
  { id: 'p_coffee', art: 'cafe|night shift coffee ☕|night', date: '30 Nov 2026', time: '23:40', file: 'IMG_20261130_234011.jpg', cam: 'Rear camera', size: '1.9 MB', loc: 'Şişli Kent Hospital' },
  { id: 'p_rain', art: 'street|ŞİŞLİ|rain', date: '30 Nov 2026', time: '19:22', file: 'IMG_20261130_192205.jpg', cam: 'Rear camera', size: '2.7 MB', loc: 'Halaskargazi Cd., Şişli' },
  { id: 'p_shift', art: 'doc|INTERNAL MED. ON-CALL · NOVEMBER · 30.11 Dr. P. Kalkan', date: '2 Nov 2026', time: '08:15', file: 'IMG_20261102_081530.jpg', cam: 'Rear camera', size: '2.4 MB', loc: 'Şişli Kent Hospital', ev: 'shift_chart' },
  { id: 'p_son', art: 'portrait|Kuzey · first lost tooth 🦷|day|#E0A33B', date: '8 Nov 2026', time: '11:30', file: 'IMG_20261108_113002.jpg', cam: 'Rear camera', size: '3.0 MB', loc: 'Kuştepe' },
];

export const CONTACTS = [['Mum', '#C25B5B'], ['Kuzey\'s School Bus', '#E0A33B'], ['Hande', '#B04F7A'], ['Dr. Cenk Aydemir', '#3E7C8C'], ['Nuran Hn. (head nurse)', '#6B7A8F'], ['Serdar', '#9A5B3C'], ['Gülşen Ateş (lawyer)', '#5E6B4E']];

export const VOICE = {
  name: 'Note 03:04',
  date: '1 Dec 2026, 03:04',
  dur: 72,
  ev: 'voice',
  lines: [
    [1, '[corridor hum, a monitor in the distance]', 'sfx'],
    [4, 'Elif: Note to self. It\'s three o\'clock. Aydemir opened 4B at two fifty-one and took three ampoules of morphine.', 'v1'],
    [12, 'Elif: He didn\'t write it in the register. I checked, the last entry is 22:15. And that one\'s mine.', 'v1'],
    [19, 'Elif: 407, 412, 415. All three discharged, all three with morphine orders after discharge. All his signature.', 'v1'],
    [29, 'Elif: Nine ampoules this month. It\'s not Hande. There were shortfalls while she was on leave.', 'v1'],
    [37, 'Elif: At eight I\'m going to Nuran Hanım. I\'m taking the photos.', 'v1'],
    [44, '[a deep breath]', 'sfx'],
    [48, 'Elif: I\'m putting Kuzey on the school bus myself tomorrow. I promised.', 'v1'],
    [55, '[a door opens]', 'sfx'],
    [58, 'Man: Elif Hanım. I\'m in the storeroom. Come in ten minutes, we\'ll go over the count together.', 'v2'],
    [65, 'Elif: ...All right, doctor.', 'v1'],
    [70, '[recording stopped]', 'sfx'],
  ],
};

export const VOICE_OTHERS = [['Note · 412 order', '24 Nov 2026 · 04:12', 28], ['Kuzey · song 🎵', '19 Apr 2026 · 20:05', 46]];

export const NOTIF_HISTORY = [
  { app: 'Chat', who: 'Hande', text: 'elif where are you', time: '04:24' },
  { app: 'Hospital Paging', who: 'System', text: 'Code blue ended · A&E', time: '04:15' },
  { app: 'NarkoKabin', who: 'Cabinet 4B', text: 'Cabinet opened · Card: E. DURAN · Morphine 10 mg × 2 ampoules', time: '03:38' },
  { app: 'NarkoKabin', who: '4th Floor Storeroom', text: 'Storeroom door opened · Card: C. AYDEMİR', time: '03:16', key: true, ev: 'depot_door' },
  { app: 'NarkoKabin', who: '4th Floor Storeroom', text: 'Storeroom door opened · Card: E. DURAN', time: '03:14', ev: 'depot_door' },
  { app: 'Hospital Paging', who: 'System', text: 'CODE BLUE · A&E · Team: Dr. S. Arık, Nurse H. Yücel', time: '03:08', ev: 'code_blue' },
  { app: 'Chat', who: 'Serdar', text: 'kuzey woke up asking for you. temp 38.4…', time: '03:03' },
  { app: 'NarkoKabin', who: 'Cabinet 4B', text: 'Cabinet opened · Card: C. AYDEMİR · Morphine 10 mg × 3 ampoules', time: '02:51', key: true, ev: 'cabinet_log' },
  { app: 'Chat', who: 'Dr. Cenk Aydemir', text: 'Elif Hanım, let\'s not discuss this by phone…', time: '22:20' },
  { app: 'NarkoKabin', who: 'Cabinet 4B', text: 'Cabinet opened · Card: E. DURAN · Paracetamol 1 g × 2', time: '22:15' },
];

export const PAIRS = [
  [['cabinet_log', 'register_photo'], 'The cabinet was opened with Aydemir\'s card at 02:51; not a single line went into the register.'],
  [['elif_saw', 'shift_chart'], 'Aydemir wasn\'t on duty that night. But Elif saw him in the corridor at 02:44.'],
  [['lefty', 'voice'], 'Elif was left-handed; the injection in her arm was given right-handed. And minutes before she died she was getting ready to report Aydemir.'],
  [['code_blue', 'hande_fight'], 'Hande was angry with Elif, but from 03:08 to 04:15 she was in A&E on a code blue.'],
];

export const TIMELINE = [
  ['1 Dec 03:15', 'Coroner: time of death 03:15 – 04:00', true],
  ['1 Dec 04:40', 'Hande Yücel finds Elif in the storeroom', false],
];

export const TIPS = {
  p_register: '03:02. The last line in the register is 22:15. When was the cabinet last opened?',
  p_kuzey: 'Saved from a chat. Check the time and place in Info.',
  voice: 'Elif left herself a note. Don\'t skip the end of the recording.',
  notif: 'Elif was charge nurse: every time the drug cabinet or the storeroom door opened, her phone was told.',
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 45, title: 'News', text: 'Nurse on duty found dead in a Şişli hospital. Hospital management: "An isolated incident."' },
  { id: 'r_cab', kind: 'radio', ev: 'cabinet_log', text: 'I asked the hospital for the card logs; for two hours they\'ve been saying "the system is slow". But the notifications on the charge nurse\'s phone are right there. Good.' },
  { id: 'cenk1', kind: 'msg', chat: 'cenk', after: 150, texts: ['If you are Elif Hanım\'s family, my condolences.', 'She had been very tired lately, I had noticed it too.', 'If you need anything, I am here.'] },
  { id: 'r_serdar', kind: 'radio', ev: 'serdar_photo', text: 'Serdar Polat was in Esenyurt with the boy at 03:03. Thirty-five kilometres from the hospital, and his name isn\'t on the door logs. Look elsewhere.' },
  { id: 'cenk2', kind: 'msg', chat: 'cenk', ev: 'voice', texts: ['If there are voice recordings on the phone, they contain confidential patient information.', 'They must be deleted. The hospital\'s lawyer will be in touch.'] },
];

export const ACCUSE = {
  who: [
    { id: 'cenk', label: 'Dr. Cenk Aydemir' },
    { id: 'serdar', label: 'Serdar Polat' },
    { id: 'hande', label: 'Hande Yücel' },
    { id: 'accident', label: 'Nobody, she took it herself (overdose)' },
  ],
  why: [
    { id: 'exposure', label: 'The morphine theft coming to light' },
    { id: 'custody', label: 'The custody fight' },
    { id: 'grudge', label: 'A grudge between colleagues, a complaint' },
    { id: 'affair', label: 'A secret affair' },
  ],
  answer: { who: 'cenk', why: 'exposure' },
  claims: [
    { text: 'I was at home that night. I wasn\'t even on call. Why would I come to the hospital?', ok: ['elif_saw', 'cabinet_log'], reply: 'I dropped in to check on a patient, yes. Half an hour. I didn\'t mention it because it didn\'t matter.' },
    { text: 'I opened the cabinet for a patient. It\'s all recorded, look at the register.', ok: ['register_photo'], reply: 'I was going to write it up later. It was busy. Every doctor does that.' },
    { text: 'I didn\'t run into Elif Hanım that night. I never went into the storeroom.', ok: ['depot_door'], reply: 'I opened the door and looked in. Nobody was there. I left straight away.' },
    { text: 'Elif was an addict. The cabinet had been short for months, and in the end she did it herself. Her card opened the cabinet at 03:38, look.', ok: ['lefty', 'voice', 'elif_note'], reply: '...My career, my family. Over a nurse\'s count book. I asked her to talk, she wouldn\'t listen. She kept saying "eight o\'clock". The syringe was in my pocket. Ready. Then I opened the cabinet with her card so... so it would look that way.' },
  ],
};

export const ENDING = {
  title: 'Dr. Cenk Aydemir was taken into custody in his hospital office at 12:10.',
  paras: [
    'For months he had been writing morphine orders in the names of discharged patients and taking the ampoules himself. First for himself, then to sell.',
    'When the count didn\'t add up, the blame went on the night nurses, on Hande. Elif didn\'t accept it; she compared the dates one by one. On Tuesday morning she was going to take it all to the head nurse.',
    'That night Aydemir came in street clothes and called Elif to the storeroom. Not to talk. Afterwards he opened the cabinet once more with Elif\'s card, drew two more ampoules and set the scene. He didn\'t know Elif was left-handed.',
    'That morning Kuzey got on the school bus with his father. Hande found a pair of left-handed scissors in Elif\'s locker, put them in an envelope and gave them to Kuzey.',
  ],
  art: 'corridor|INTERNAL MEDICINE · 4TH FLOOR|night', credit: 'Şişli Kent Hospital · 1 December',
  motive: 'You found Aydemir, but you got the motive wrong. The hospital\'s lawyers called it "an allegation of personal animosity" and muddied the case.',
  weak: 'You couldn\'t break Aydemir\'s lies. The file was closed as "addiction, overdose". That is how Elif\'s name stayed.',
  wrong: {
    serdar: 'Serdar Polat was taken into custody. But at 03:03 he was in Esenyurt with his feverish son; his name was nowhere in the hospital door logs. That day Kuzey had neither parent with him.',
    hande: 'Hande Yücel was taken into custody. But the code blue records put her in A&E from 03:08 to 04:15. The day she was released, she wrote her resignation letter.',
    accident: 'The file was closed as "overdose". "Substance use" went into Elif\'s staff record. Cabinet 4B kept coming up short.',
  },
};
