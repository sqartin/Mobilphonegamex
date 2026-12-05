// "Boğaz Partisi" (The Bosphorus Party): case data. All in-game text lives here.

export const META = { title: 'The Bosphorus Party', place: 'Bebek, Istanbul', season: 1 };

export const CASE = {
  id: 5,
  fileNo: '2026/0913',
  owner: 'Can Erdem',
  tagline: 'At the company\'s tenth-anniversary party, the boss went overboard while the fireworks were going off. Everyone was looking up.',
  briefing: [
    '13 September, 00:40. Off Bebek. A man in the water at the stern of an anchored yacht.',
    'Can Erdem, 38, co-founder of Kuzgun Teknoloji. He was celebrating the company\'s tenth year on his own boat with thirty-three guests.',
    'The fireworks started at 23:30. Everyone was looking at the sky. Nobody saw Can fall.',
  ],
  radio: 'Thirty-three witnesses and none of them saw a thing. They were all taking pictures. So let\'s look at the pictures.',
  phone: 'Found under a cushion on the aft deck. 63% battery. Locked with a password.',
  pinHints: ['His wife says all of Can\'s passwords were the name of his boat. Complete the half-word on the life ring: the Turkish word for moonlight glittering on the sea at night.', 'YAKA… + the glitter on the sea: YAKAMOZ.'],
  date: 'Sunday, 13 September', dateShort: 'Sun 13 Sep', clock: '01:40', battery: 63,
  rain: false, wifi: 'Yakamoz_Guest', device: 'Nova 8 Pro',
  weather: { temp: '22°', place: 'Bebek, clear', city: 'Bebek', now: 'Clear · Light wind', desc: 'A mild, clear night', note: 'Calm sea last night; current running north to south at 2 knots.' },
  map: { street: 'Cevdetpaşa Cd.', water: 'Bosphorus' },
  lock: [
    ['Kare', 'levent.sayar shared a post: "with the team as the fireworks start 🎆"', '23:52'],
    ['Kuzgun 10 Years 🎉 (52)', 'İlknur: has anyone seen Can Bey?', '23:50'],
    ['NovaWatch', 'Hard fall detected. No response.', '23:37', 'mail'],
    ['Selma', 'home now. kids are asleep', '23:20'],
  ],
  question: 'Who is responsible for Can Erdem\'s death?',
  room: 'Interview room · Bebek Police Station · 09:00',
  victim: {
    name: 'Can Erdem',
    age: 38,
    job: 'Co-founder and CEO of Kuzgun Teknoloji',
    facts: [
      ['Address', 'Cevdetpaşa Cd., Bebek'],
      ['Found', '13 September 00:40, in the water at the stern of his own boat'],
      ['Life ring at the stern', 'Orange; half the letters bleached by the sun: "YAKA… · İSTANBUL"'],
      ['Wife\'s statement', '"All his passwords were the boat\'s name. Our daughter named it: that thing when moonlight glitters on the sea at night."'],
    ],
    coroner: 'Drowning. Blood alcohol 0.9 per mille. A single impact wound behind the right ear, consistent with a gunwale or another hard object. Time of death between 23:20 and 00:20.',
    lockType: 'word',
    pin: 'yakamoz',
  },
  suspects: [
    { id: 'levent', name: 'Levent Sayar', role: 'Co-founder', note: 'Partner of ten years and host of the party. Says he was on the upper deck with guests throughout the fireworks; he even has a photo.', color: '#2F4A7A' },
    { id: 'selma', name: 'Selma Erdem', role: 'Wife (separated)', note: 'On the verge of divorce. She shouted at Can in front of everyone at the party, then left early.', color: '#B0705A' },
    { id: 'oguz', name: 'Oğuz Kalender', role: 'Developer fired from the company', note: 'Fired three weeks ago. Turned up at the party uninvited; had texted "I\'ll tell everyone".', color: '#6A8D3A' },
  ],
};

// Evidence catalogue
export const EVIDENCE = {
  program:       { title: 'Evening schedule: 22:45 under the bridge, 23:30 fireworks', time: '12 Sep 19:48', note: 'The boat passes under the bridge at Ortaköy at 22:45 and is anchored off Bebek from 23:15. The fireworks are at Bebek.', app: 'Gallery', key: true },
  levent_upload: { title: 'Cloud: Levent\'s "fireworks" photo was taken at 22:52', time: '12 Sep 23:51', note: 'Levent uploaded the photo at 23:51, but the file was taken at 22:52, off Ortaköy.', app: 'Bulut Foto', key: true },
  levent_post:   { title: 'Levent\'s post: "as the fireworks start"', time: '12 Sep 23:52', note: 'There\'s a bridge in the background. The fireworks were two kilometres north of the bridge, off Bebek.', app: 'Kare' },
  watch_alert:   { title: 'Watch: hard fall detected, 23:36', time: '12 Sep 23:36', note: 'Can\'s watch detected the fall at 23:36. No response; no pulse reading after 23:38.', app: 'Mail', key: true },
  stern_photo:   { title: 'Can\'s last shot: someone on the aft deck', time: '12 Sep 23:31', note: 'Can is alive and on the aft deck at 23:31. There\'s a silhouette in a navy jacket in the frame.', app: 'Gallery', key: true },
  levent_jacket: { title: 'Levent early in the evening: navy linen jacket', time: '12 Sep 20:12', note: 'Levent was wearing a navy jacket that evening.', app: 'Gallery' },
  levent_msg:    { title: 'Levent: "come down to the aft deck, 2 min"', time: '12 Sep 23:24', note: 'Six minutes before the fireworks. "While everyone\'s upstairs."', app: 'Chat', key: true },
  policy_change: { title: 'Insurer: key person cover raised to 25 million', time: '12 Sep 17:10', note: 'The beneficiary is the company. The change was made with Can\'s e-signature from the "L.S." account. Can disputed it: "I didn\'t sign this."', app: 'Mail', key: true },
  debt_note:     { title: 'Can\'s note: "levent mortgaged his house, 18 million"', time: '10 Sep 23:30', note: 'If the company goes under, Levent loses his house. Can had only just found out.', app: 'Notes', key: true },
  selma_fight:   { title: 'Selma: "if we divorce the insurance and the house are mine"', time: '12 Sep 22:11', note: 'Selma looks like she\'d gain from Can\'s death too.', app: 'Chat' },
  selma_find:    { title: 'Selma\'s location: Etiler at 23:38', time: '12 Sep 23:38', note: 'Selma took the tender to Kuruçeşme at 22:20. At the time of the fall she was at home.', app: 'Find', alibi: 'selma' },
  oguz_threat:   { title: 'Oğuz: "i\'ll tell everyone"', time: '11 Sep 01:14', note: 'The fired developer was angry and came to the party uninvited.', app: 'Chat' },
  dj_story:      { title: 'DJ\'s story: Oğuz on the mic, 23:35', time: '12 Sep 23:35', note: 'At the time of the fall Oğuz is on the upper deck, singing at the DJ booth.', app: 'Kare', alibi: 'oguz' },
};

export const HINTS = [
  'The password is a word: the boat\'s name. Combine the half-word on the life ring with his wife\'s statement.',
  'There\'s a photo of the evening schedule in the gallery. Where was the boat, and when?',
  'There\'s an alert from Can\'s watch in his mail. When exactly did Can fall?',
  'Where were Selma and Oğuz at the time of the fall? Check the Find app and the Kare stories.',
  'Bulut Foto asks for a code at login. It came by SMS.',
  'In Levent\'s "fireworks" photo, look at when it was taken, not when it was uploaded.',
  'There is money in Can\'s notes and in the insurer\'s email. Who would be saved by Can\'s death?',
];

export const CHATS = [
  {
    id: 'levent', name: 'Levent', initials: 'L', color: '#2F4A7A', last: '00:15', unread: 3,
    status: 'last seen 01:22',
    days: [
      { day: '10 September', msgs: [
        ['me', 'what\'s this guarantee thing at the bank levent', '23:40'],
        ['them', 'abi it\'s personal, doesn\'t affect the company', '23:52'],
        ['them', 'i\'ll explain after the party. saturday is our night 🙏', '23:52'],
      ]},
      { day: '12 September', msgs: [
        ['them', 'boat looks amazing abi. 10 years 🥂', '19:10'],
        ['them', 'come down to the aft deck, let\'s talk 2 min. while everyone\'s upstairs', '23:24', { ev: 'levent_msg' }],
        ['me', 'coming', '23:25'],
        ['them', 'abi where are you everyone\'s looking for you', '23:58'],
        ['them', 'can', '00:15'],
      ]},
    ],
  },
  {
    id: 'grup', name: 'Kuzgun 10 Years 🎉', initials: '10', color: '#9B5DE5', last: '00:41', unread: 52, group: true,
    status: 'İlknur (HR), Levent, Oğuz, +30',
    days: [
      { day: '12 September', msgs: [
        ['İlknur (HR)', 'Boat leaves Kuruçeşme at 20:00, don\'t be late ⚓', '17:00'],
        ['Levent', 'schedule cards are on the tables 🙌 fireworks at 23:30, off bebek', '19:50'],
        ['Oğuz', 'didn\'t get an invite but here i am 😎', '20:20'],
        ['İlknur (HR)', 'going under the bridge, everyone to the bow 📸', '22:44'],
        ['Oğuz', 'WHERE\'S CAN BEY 🎤', '23:44'],
        ['İlknur (HR)', 'Has anyone seen Can Bey?', '23:50'],
        ['Levent', 'i was upstairs the whole fireworks, didn\'t see him. maybe at the stern?', '23:53'],
        ['Captain Sabri', 'Everyone into the saloon please. Nobody on deck.', '00:41'],
      ]},
    ],
  },
  {
    id: 'selma', name: 'Selma', initials: 'S', color: '#B0705A', last: '00:52', unread: 1,
    status: 'last seen 00:53',
    days: [
      { day: '12 September', msgs: [
        ['them', 'you humiliated me in front of everyone', '22:10'],
        ['them', 'my lawyer will call on monday. if we divorce the life insurance and the house are mine, don\'t forget', '22:11', { ev: 'selma_fight' }],
        ['me', 'selma go to the kids. please', '22:14'],
        ['them', 'on the tender, going ashore at kuruçeşme. kids have a temperature', '22:24'],
        ['them', 'and you stop drinking so much', '22:25'],
        ['them', 'home now. kids are asleep', '23:20'],
        ['them', 'can pick up. levent called. what\'s going on', '00:52'],
      ]},
    ],
  },
  {
    id: 'oguz', name: 'Oğuz Kalender', initials: 'O', color: '#6A8D3A', last: '23:41', unread: 1,
    status: 'last seen 00:30',
    days: [
      { day: '21 August', msgs: [
        ['them', '10 years. 10 years i gave you and it ends with an email', '18:02'],
        ['me', 'oğuz it wasn\'t my decision. i\'m sorry', '18:40'],
      ]},
      { day: '11 September', msgs: [
        ['them', 'i\'m coming to the party on saturday. i\'ll tell everyone what you did', '01:14', { ev: 'oguz_threat' }],
      ]},
      { day: '12 September', msgs: [
        ['them', 'can bey where are you i sang you a song 🎤😂', '23:41'],
      ]},
    ],
  },
  {
    id: 'anne', name: 'Mum', initials: 'M', color: '#C25B5B', last: '18:05', unread: 0,
    status: 'last seen 22:00',
    days: [
      { day: '12 September', msgs: [
        ['them', 'my son, 10 years. your father would have been so proud', '18:00'],
        ['me', 'thanks mum ❤️ i\'ll come for breakfast tomorrow', '18:05'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Selma', type: 'missed', time: '00:50', day: 'Today' },
  { name: 'Levent', type: 'missed', time: '00:12', day: 'Today' },
  { name: 'Levent', type: 'missed', time: '23:59', day: 'Yesterday' },
  { name: 'Kalkan Sigorta', type: 'in', time: '17:02', day: 'Yesterday', dur: '6 min' },
  { name: 'Mum', type: 'out', time: '18:06', day: 'Yesterday', dur: '3 min' },
  { name: 'Bank · Corporate', type: 'in', time: '16:40', day: '10 Sep', dur: '14 min' },
];

export const MAILS = [
  {
    id: 'm1', from: 'NovaWatch', addr: 'alert@novawatch.app', subject: 'Hard fall detected', time: '23:37', date: '12 Sep', unread: true, ev: 'watch_alert',
    body: [
      'Your watch detected a hard fall on 12 September at 23:36. No response was received within 60 seconds.',
      'Location: off Bebek (41.078° N, 29.047° E).',
      'An SMS has been sent to your emergency contact, Selma Erdem.',
      'No pulse data after 23:38 (watch removed or no skin contact).',
    ],
  },
  {
    id: 'm2', from: 'Kalkan Sigorta', addr: 'kurumsal@kalkansigorta.com', subject: 'Re: Key person policy · dispute of change', time: '17:10', date: '12 Sep', unread: false, ev: 'policy_change',
    body: [
      'Dear Can Bey,',
      'The key person policy issued to Kuzgun Teknoloji A.Ş. was amended on 2 September: cover raised from 5,000,000 TL to 25,000,000 TL. Beneficiary: Kuzgun Teknoloji A.Ş.',
      'The amendment form was uploaded to our system with your e-signature, from the company officer user account "L.S.".',
      'We have received your dispute. We will review the signature records on Monday; until then the policy remains valid.',
    ],
    quote: 'On 11 Sep 14:30 Can Erdem wrote:\nI did not sign this change. Who made it, from which device? I\'d like to meet on Monday. Please don\'t tell anyone for now.',
  },
  {
    id: 'm3', from: 'İlknur Taş · Kuzgun HR', addr: 'ilknur@kuzgun.tech', subject: '10th anniversary night · final details', time: '11:00', date: '12 Sep', unread: false,
    body: ['Dear team, the boat leaves Kuruçeşme at 20:00. We pass under the bridge around 22:45, and the fireworks are at 23:30 off Bebek.', 'Return to Kuruçeşme at 01:00. Please bring your ID.'],
  },
];

export const SMS = [
  { from: 'BulutFoto', text: 'Your verification code: 730514. Do not share this code.', time: '12 Sep 19:30' },
  { from: 'Marina', text: 'Kurucesme Marina: refuelling of your yacht Yakamoz complete. 412 L.', time: '12 Sep' },
  { from: 'NovaWatch', text: 'EMERGENCY: Can Erdem\'s watch detected a hard fall. Location: off Bebek. 23:37', time: '12 Sep 23:37' },
];

export const NOTES = [
  { id: 'n1', title: 'levent?', date: '10 Sep 23:30', ev: 'debt_note',
    body: 'the bank manager let it slip:\nlevent put his house up as security on the company loan. 18 million.\nif we go under he loses the house.\nwhy didn\'t he tell me?\n\nthe insurer said something too, the policy? call mon' },
  { id: 'n2', title: '10th anniversary speech', date: '12 Sep',
    body: 'ten years ago levent and i started at one table in a café in moda.\ni wrote code, he sold it.\ntoday there are 140 of us.\n(mention oğuz? no)' },
  { id: 'n3', title: 'selma', date: '5 Sep',
    body: 'lawyer: make it amicable. for the kids.\nselma keeps the house.\nme at weekends, holidays split half and half.' },
];

export const PHOTOS = [
  { id: 'p_stern', art: 'blur|aft deck|night|#2F4A7A', date: '12 Sep 2026', time: '23:31', file: 'IMG_20260912_233107.jpg', cam: 'Rear camera · Night mode', size: '1.6 MB', loc: 'Off Bebek', ev: 'stern_photo' },
  { id: 'p_bridge', art: 'sea|Bosphorus Bridge|night', date: '12 Sep 2026', time: '22:47', file: 'IMG_20260912_224702.jpg', cam: 'Rear camera', size: '3.1 MB', loc: 'Off Ortaköy' },
  { id: 'p_party', art: 'party|10 YEARS|night|#C9455B', date: '12 Sep 2026', time: '21:30', file: 'IMG_20260912_213015.jpg', cam: 'Rear camera', size: '2.9 MB', loc: 'Off Arnavutköy' },
  { id: 'p_levent', art: 'portrait|Levent · wheelhouse|dusk|#2F4A7A', date: '12 Sep 2026', time: '20:12', file: 'IMG_20260912_201244.jpg', cam: 'Rear camera', size: '2.7 MB', loc: 'Off Kuruçeşme', ev: 'levent_jacket' },
  { id: 'p_program', art: 'doc|SCHEDULE · 22:45 under bridge · 23:15 Bebek · 23:30 fireworks', date: '12 Sep 2026', time: '19:48', file: 'IMG_20260912_194810.jpg', cam: 'Rear camera', size: '1.9 MB', loc: 'Kuruçeşme Marina', ev: 'program' },
  { id: 'p_boat', art: 'boat|YAKAMOZ|dusk', date: '12 Sep 2026', time: '19:40', file: 'IMG_20260912_194022.jpg', cam: 'Rear camera', size: '3.4 MB', loc: 'Kuruçeşme Marina' },
];

export const CONTACTS = [['Mum', '#C25B5B'], ['Selma', '#B0705A'], ['Levent', '#2F4A7A'], ['İlknur (HR)', '#9B5DE5'], ['Captain Sabri', '#3B6E8F'], ['Oğuz Kalender', '#6A8D3A'], ['Kalkan Sigorta', '#7A7A7A']];

export const KARE = {
  me: { user: 'can.erdem', name: 'Can Erdem', bio: 'kuzgun teknoloji · founder\n⚓ weekends at sea', posts: 211, followers: '8,402', following: 301 },
  stories: [
    { user: 'dj.arman', color: '#9B5DE5', art: 'party|10 YEARS 🎆|night|#9B5DE5', time: '2 h', caption: '@oguz.kalender grabbed the mic and won\'t let go 😂', meta: 'Off Bebek · upper deck · 23:35', ev: 'dj_story' },
    { user: 'selma.erdem', color: '#B0705A', art: 'room||night', time: '3 h', caption: 'home. good night', meta: 'Etiler · 23:05' },
    { user: 'kuzgun.tech', color: '#2F4A7A', art: 'boat|YAKAMOZ|dusk', time: '6 h', caption: '10 years ⚓', meta: 'Kuruçeşme · 20:05' },
  ],
  feed: [
    { user: 'levent.sayar', color: '#2F4A7A', art: 'sea|the team · bridge behind|night', loc: 'Bebek', likes: '214', caption: 'with the team as the fireworks start 🎆 @can.erdem where are you 😄', time: '1 hour ago', ev: 'levent_post', comments: [['ilknur.tas', 'what a shot 😍'], ['oguz.kalender', 'where are the fireworks abi 😂']] },
    { user: 'oguz.kalender', color: '#6A8D3A', art: 'office|10 years i gave|day', loc: 'Maslak', likes: '93', caption: 'fired. 10 years. thanks kuzgun 🙃', time: '3 weeks ago', comments: [['ilknur.tas', 'oğuz 😔']] },
    { user: 'kuzgun.tech', color: '#2F4A7A', art: 'group|Kuzgun · 2016|day', loc: 'Moda', likes: '1,204', caption: 'One table, two people. Ten years ago today.', time: '1 day ago', comments: [['can.erdem', 'is that table still there levent?'], ['levent.sayar', '@can.erdem our table 🤝']] },
  ],
  myGrid: ['boat|YAKAMOZ|dusk', 'sea||day', 'group|team|day', 'office||day', 'sea|Bebek|dusk', 'portrait||day|#B0705A'],
};

export const CLOUD = {
  name: 'Bulut Foto',
  code: '730514',
  album: 'Kuzgun 10 Years 🎆',
  members: 'You, Levent Sayar, Selma Erdem, +30 people',
  files: ['IMG_7781.HEIC', 'DSC_0412.JPG', 'IMG_7790.HEIC', 'VID_2331.MOV'],
  log: [
    { who: 'Levent Sayar', text: 'deleted IMG_7790.HEIC from the album.', time: '13 Sep 00:22', dev: 'iPhone · Off Bebek', alert: true },
    { who: 'Levent Sayar', text: 'uploaded IMG_7781.HEIC · caption: "as the fireworks start" · taken: 12 Sep 22:52, off Ortaköy', time: '12 Sep 23:51', dev: 'iPhone · Off Bebek', ev: 'levent_upload', alert: true },
    { who: 'dj.arman', text: 'uploaded VID_2331.MOV · taken: 12 Sep 23:35, upper deck', time: '12 Sep 23:40', dev: 'Android' },
    { who: 'Selma Erdem', text: 'uploaded DSC_0412.JPG · taken: 12 Sep 21:40, off Arnavutköy', time: '12 Sep 22:05', dev: 'iPhone' },
    { who: 'You', text: 'created the album "Kuzgun 10 Years 🎆" and shared it with 33 people.', time: '12 Sep 19:31', dev: 'Nova 8 Pro' },
    { who: 'You', text: 'signed in on a new device (with verification code).', time: '12 Sep 19:30', dev: 'Nova 8 Pro' },
  ],
};

export const FIND = [
  { name: 'Selma', color: '#B0705A', place: 'Etiler, Nispetiye Cd.', time: 'Yesterday 22:31 Kuruçeşme pier → 23:38 Etiler', status: 'Sharing', x: 0.3, y: 0.18, ev: 'selma_find' },
  { name: 'Levent', color: '#2F4A7A', place: 'Bebek Police Station', time: 'Now', status: 'Sharing', x: 0.62, y: 0.4 },
  { name: 'Mum', color: '#C25B5B', place: 'Moda, Kadıköy', time: 'Now', status: 'Sharing', x: 0.86, y: 0.9 },
];

export const PAIRS = [
  [['levent_upload', 'program'], 'Levent\'s "fireworks moment" photo was taken at 22:52 under the bridge. The fireworks were at 23:30, off Bebek.'],
  [['watch_alert', 'stern_photo'], 'Can is alive on the aft deck at 23:31. At 23:36 his watch detects the fall.'],
  [['stern_photo', 'levent_jacket'], 'The navy jacket in Can\'s last shot looks like the one Levent wore that evening.'],
  [['policy_change', 'debt_note'], 'Levent was under an 18-million debt. He raised the policy to 25 million with Can\'s signature.'],
  [['selma_fight', 'selma_find'], 'Selma was angry, but she left the boat at 22:24 and was in Etiler at 23:38.'],
];

export const TIMELINE = [
  ['12 Sep 23:20', 'Coroner: time of death 23:20 – 00:20, drowning', true],
  ['12 Sep 23:30', 'Fireworks display begins (off Bebek)', false],
  ['13 Sep 00:40', 'The crew finds Can in the water at the stern', false],
];

export const TIPS = {
  p_stern: '23:31. The last shot Can took. Note the colour of the silhouette.',
  p_program: 'The boat\'s route for the night. Keep the times in mind.',
  cloud: 'The upload time and the time a photo was taken are not the same thing.',
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 40, title: 'News', text: 'Tragedy at a yacht party off Bebek: tech company founder found dead in the sea.' },
  { id: 'levent1', kind: 'msg', chat: 'levent', after: 120, texts: ['whoever has this phone please get in touch', 'i\'m can\'s partner. i\'ve already told the police everything', 'any company documents are confidential, please don\'t share them'] },
  { id: 'r_photo', kind: 'radio', ev: 'levent_post', text: 'I spoke to the captain: they\'d been anchored off Bebek since 23:15. The bridge was two kilometres behind them. So what\'s the bridge doing in Levent\'s fireworks photo?' },
  { id: 'r_selma', kind: 'radio', ev: 'selma_find', text: 'Selma Erdem was in Etiler at 23:38. The tender driver at Kuruçeşme says he dropped her at the pier at 22:30. Leave Selma.' },
  { id: 'levent2', kind: 'msg', chat: 'levent', ev: 'policy_change', texts: ['i heard about the insurance thing', 'don\'t get the wrong idea, it\'s a corporate requirement', 'can knew about it. my lawyer will call you'] },
];

export const ACCUSE = {
  who: [
    { id: 'levent', label: 'Levent Sayar' },
    { id: 'selma', label: 'Selma Erdem' },
    { id: 'oguz', label: 'Oğuz Kalender' },
    { id: 'accident', label: 'Nobody, he was drunk and fell' },
  ],
  why: [
    { id: 'insurance', label: 'The company\'s key person insurance' },
    { id: 'divorce', label: 'Divorce and life insurance' },
    { id: 'fired', label: 'Revenge for being fired' },
    { id: 'shares', label: 'Control of company shares' },
  ],
  answer: { who: 'levent', why: 'insurance' },
  claims: [
    { text: 'When the fireworks started I was on the upper deck with the guests. I even have a photo, look.', ok: ['levent_upload', 'program'], reply: 'The photo... I must have uploaded the wrong one. I took so many.' },
    { text: 'Can must have fallen much earlier. Last time I saw him was around half ten, then he disappeared.', ok: ['watch_alert', 'stern_photo'], reply: 'Watches get it wrong. Phones get it wrong. I\'m telling you what I saw.' },
    { text: 'I never went down to the aft deck. Can and I were never alone together.', ok: ['levent_msg', 'stern_photo'], reply: 'I wanted to talk, yes. I sent a message. I thought he hadn\'t come, so I went back up.' },
    { text: 'The insurance is a routine company policy. Can knew about it. He signed it himself.', ok: ['policy_change', 'debt_note'], reply: '...I signed it for him. The bank was going to take my house. On Monday Can was going to sit down with the insurers. At the stern, with the fireworks going off, we were just going to talk. He said "I\'m reporting you, Levent." I pushed him. His head hit the gunwale. Then I went upstairs and clapped for ten minutes.' },
  ],
};

export const ENDING = {
  title: 'Levent Sayar was arrested at 09:15 while waiting for his lawyer.',
  paras: [
    'Ten years ago they had started at one table in a café in Moda: Can wrote the code, Levent sold it. The company grew, and Levent\'s debts grew faster. He had mortgaged his house to personally guarantee an 18-million loan.',
    'In early September he raised the key person policy to 25 million with Can\'s e-signature. The company was the beneficiary, and the company\'s debt was Levent\'s debt. Can noticed, and on Monday he was going to sit down with the insurers.',
    'Before the fireworks started, Levent called Can down to the aft deck. The conversation was short. Can hit the gunwale and went into the water. Levent went back upstairs, applauded the fireworks, then posted a shot he had taken under the bridge at 22:52 as "as the fireworks start". He deleted the other shot, the one taken at the stern, from the cloud.',
    'Can\'s speech was left half-written in his notes: "Ten years ago Levent and I started at one table."',
  ],
  art: 'boat|YAKAMOZ|night', credit: 'Off Bebek · 12 September',
  motive: 'You found Levent, but you got the motive wrong. His lawyer called it "an argument between two partners, an accident"; the insurance never came up.',
  weak: 'You couldn\'t break Levent\'s lies. The insurer paid out on the policy six months later.',
  wrong: {
    selma: 'Selma Erdem was taken into custody. But her location and the tender driver at Kuruçeşme put her on land after 22:30. That night the children woke twice and asked for their mother.',
    oguz: 'Oğuz Kalender was taken into custody. The DJ\'s video put him on the upper deck at 23:35, on the mic. The next morning he applied for unemployment benefit.',
    accident: 'The case was closed as "drunk, accidental drowning". Kuzgun Teknoloji collected 25 million lira; the first thing Levent did was pay off his mortgage.',
  },
};
