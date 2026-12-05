// "Kırmızı Dosya" (The Red File): Season 1 finale. Case data.

export const META = { title: 'The Red File', place: 'Ataşehir, Istanbul', season: 1 };

export const CASE = {
  id: 10,
  fileNo: '2026/1218',
  owner: 'Selda Yurt',
  tagline: "Journalist Selda Yurt lost her brakes on a hill. Her story was going live two hours later.",
  briefing: [
    "18 December, 08:19. Ataşehir, the bottom of the Kayışdağı Caddesi hill. Dry road, clear sky.",
    "Selda Yurt, 41, investigative journalist. Her white Egea ran into the trailer of a truck at the junction. Not a single skid mark on the asphalt.",
    "She was due to hand a file to the prosecutor at 09:00. The file wasn't in the car. Her phone was found under the glovebox.",
  ],
  radio: "The insurance company is already saying \"poorly maintained car\". I don't buy it. Open the phone and tell me about Selda's last night.",
  phone: "Wedged under the glovebox. Cracked screen, 23% battery. Locked with a six-digit PIN.",
  pinHints: ["Six digits. Her daughter's birthday only makes four; you need another number. Check the back of the card in her wallet.", "Press card no: BK-2201-591207. The back says \"last 6\": 591207."],
  date: 'Friday, 18 December', dateShort: 'Fri 18 Dec', clock: '09:52', battery: 23,
  rain: false, wifi: 'Mimoza_B14', device: 'Nova 7',
  weather: { temp: '5°', place: 'Ataşehir, clear', city: 'Ataşehir', now: 'Clear · Feels like 2°', desc: 'Clear all day, light wind', note: 'No rain last night or this morning. Roads were dry at 08:00, no ice reported.' },
  map: { street: 'Kayışdağı Cd.', water: 'Ataşehir Pond' },
  lock: [
    ['Ada 🌻 (2)', 'mum whos picking me up today', '09:31'],
    ['Bülent Arca (3)', 'selda where are you 10:00 publish', '09:12'],
    ['Mimoza Block B (7)', 'Gökhan: anyone recognise the guy in the car park last night', '08:47'],
    ['0532 400 77 07', 'Missed call', '08:24', 'phone'],
  ],
  question: "Who is responsible for Selda Yurt's death?",
  room: 'Interview room · Ataşehir Police · 12:40',
  victim: {
    name: 'Selda Yurt', age: 41, job: 'Investigative journalist, Kent Gündem',
    facts: [
      ['Address', 'Mimoza Sitesi B Blok D:14, Ataşehir'],
      ['Crash', '18 December 08:19, Kayışdağı Cd. hill, İçerenköy junction'],
      ['Car', 'White Fiat Egea, 34 SYR 418. Parked in the open car park of her complex'],
      ['Daughter', 'Ada Yurt, born 27.04.2015'],
      ['In her wallet', 'Press card, no: BK-2201-591207. Written on the back in biro: "last 6"'],
    ],
    reportTitle: 'Coroner and traffic expert, preliminary report',
    coroner: "Died on impact at 08:19. No skid marks. The front-left brake hose has a clean-edged cut going halfway through: not wear. Fluid leaked out drop by drop for hours. According to the expert, the hose was cut at least six hours before the crash.",
    pin: '591207', lockType: 'pin',
  },
  suspects: [
    { id: 'haldun', name: 'Haldun Ercan', role: 'Developer, owner of Ercan Yapı', note: 'The main target of Selda\'s story. The day before, he wrote "I\'ll take everyone down with me". His lawyer sent her a formal warning.', color: '#B5743A' },
    { id: 'bulent', name: 'Bülent Arca', role: 'Editor-in-chief, Kent Gündem', note: "Didn't want to run the story. The whole newsroom heard them shouting last night.", color: '#5B7CC9' },
    { id: 'sadik', name: 'Sadık Önal', role: 'Car mechanic', note: 'Replaced the brakes on Selda\'s car three days ago. The insurer says "faulty workmanship".', color: '#7E8A74' },
    { id: 'kenan', name: 'Kenan Uslu', role: 'Head of zoning, Ataşehir Municipality', note: "The official Selda interviewed the day before she died. Says the permits were issued before his time, and that he was at home in Göztepe that night.", color: '#8A5A80' },
  ],
};

export const EVIDENCE = {
  haldun_threat:   { title: 'Haldun: "if this runs i\'ll take everyone down"', time: '17 Dec 09:41', note: 'An open threat. But who is "everyone"?', app: 'Chat' },
  sedat_mail:      { title: 'Formal warning from lawyer Sedat Kaya', time: '16 Dec 18:30', note: 'On behalf of Ercan Yapı. If the story runs, they sue.', app: 'Mail' },
  haldun_story:    { title: "Haldun's story: Lara, Antalya", time: '18 Dec 00:52', note: 'In Antalya after midnight. He can\'t have been in Ataşehir at 01:34.', app: 'Kare', alibi: 'haldun' },
  bulent_fight:    { title: 'Bülent: "walk out that door and don\'t come back"', time: '17 Dec 23:08', note: 'He wanted to kill the story. His boss was leaning on him.', app: 'Chat' },
  red_file:        { title: 'The red file: payment schedule', time: '16 Dec 14:22', note: 'Ercan Yapı\'s payments split by initials: K.U. 30%, "R.D. share" 20%. A number for confirmation: 0532 400 77 07.', app: 'Gallery', key: true },
  lock_screenshot: { title: 'The director\'s lock screen: 0532 400 77 07 "Taken care of."', time: '10 Dec 11:02', note: "Nurcan photographed Kenan Uslu's phone on his desk. The wallpaper is an old Murat 124.", app: 'Gallery', key: true },
  interview_voice: { title: 'Interview recording, Kenan Uslu', time: '17 Dec 16:04', note: "Kenan hears about the red file from Selda herself. Selda says she's going to the prosecutor at 09:00 tomorrow.", app: 'Voice Recorder', key: true },
  archive_msg:     { title: 'Nurcan: "the director came down to the archive, asked about the red folder"', time: '17 Dec 17:38', note: 'An hour after the interview. Kenan knows the file exists.', app: 'Chat', key: true },
  block_msg:       { title: 'Kenan asks for her address, Selda replies: Block B', time: '17 Dec 16:50', note: 'Kenan knew which complex and which block Selda lived in.', app: 'Chat', key: true },
  deleted_threat:  { title: "Kenan's deleted message, 23:15", time: '17 Dec 23:15', note: '"Let\'s talk once more before you go to the courthouse tomorrow." Deleted a minute later, then he called.', app: 'Settings', key: true },
  kenan_car:       { title: "Kenan Uslu's car: grey Passat, 34 KU 1965", time: '17 Dec 15:52', note: 'In the municipal car park, in the bay marked "Head of Zoning".', app: 'Gallery', key: true },
  gate_photo:      { title: '01:34, grey Passat at the complex gate', time: '18 Dec 01:34', note: 'Only the start of the plate is readable: 34 KU 19..', app: 'Gallery', key: true },
  gate_msg:        { title: 'Neighbour: "someone with a torch in the car park"', time: '18 Dec 01:36', note: 'Someone was looking under cars in the Block B car park. The entrance camera has been broken for two days.', app: 'Chat' },
  mechanic_mail:   { title: 'Önal Oto: brake system replaced and tested', time: '15 Dec 17:20', note: 'Hoses and pads brand new three days ago. Not a neglected car.', app: 'Mail', key: true },
  restorer_post:   { title: 'Kenan\'s post: "redid the brake lines myself"', time: '24 Nov 19:10', note: 'The head of zoning restores old cars at weekends. He knows brakes.', app: 'Kare', key: true },
  morning_plan:    { title: 'Prosecutor appointment: 18 December 09:00', time: '17 Dec 11:05', note: 'Selda was driving to Kartal, to the Anadolu Courthouse, in the morning.', app: 'Mail' },
};

export const HINTS = [
  "The PIN is six digits. The victim's details include a number longer than six; what does the note on the back of the card say?",
  "The expert says the hose was cut at least six hours earlier. Where was the car overnight, and who went near it?",
  "Haldun's threat is real. But his Kare story tells you where he was that night.",
  "Read what was posted in the Mimoza Block B group around 01:30. The Gallery has a photo from that time.",
  "Listen to the interview in Voice Recorder. When does Kenan Bey first hear about the red file?",
  "A message was deleted. Settings > Notifications > Notification history.",
  "Only the start of the plate is readable in the night photo. The Gallery has a daytime photo of the same car.",
  "Look closely at the lock screen photo Nurcan sent: you've seen the car on the wallpaper on Kare too.",
];

export const CHATS = [
  {
    id: 'ada', name: 'Ada 🌻', initials: 'A', color: '#E0A030', last: '09:31', unread: 2,
    status: 'last seen 09:33',
    days: [
      { day: '17 December', msgs: [
        ['them', 'mum arent you coming', '21:12'],
        ['me', 'gonna be late sweetie. stay at grandmas tonight ok', '21:14'],
        ['them', 'ok but you pick me up from school tomorrow', '21:14'],
        ['me', 'i will promise 🤞', '21:15'],
        ['them', 'promise promise?', '21:15'],
        ['me', 'promise promise ❤️', '21:16'],
      ]},
      { day: '18 December', msgs: [
        ['them', 'mum good luck its the big day right', '07:52'],
        ['me', 'the biggest. pizza tonight 🍕', '07:55'],
        ['them', '❤️❤️', '07:56'],
        ['them', 'mum', '09:30'],
        ['them', 'mum whos picking me up today', '09:31'],
      ]},
    ],
  },
  {
    id: 'kenan', name: 'Kenan Uslu · Zoning', initials: 'KU', color: '#8A5A80', last: '23:16', unread: 0,
    status: 'last seen today 08:31',
    days: [
      { day: '12 December', msgs: [
        ['me', 'Hello Kenan Bey, this is Selda Yurt from Kent Gündem. I\'d like your comment on Kayışdağı phase 3.', '11:20'],
        ['them', 'Hello Selda Hanım. I\'m free Thursday at 16:00. Send me your plate and I\'ll reserve you a space.', '14:10'],
        ['me', '34 SYR 418. thank you', '14:12'],
      ]},
      { day: '17 December', msgs: [
        ['them', 'Selda Hanım, thank you for today. Let me courier you copies of Ercan Yapı\'s old permits. What\'s your address?', '16:42'],
        ['me', 'Mimoza Sitesi Block B, Ataşehir. they can leave it with security', '16:50', { ev: 'block_msg' }],
        ['them', 'Very good. Have a nice evening.', '16:51'],
        ['them', 'This message was deleted', '23:15', { deleted: true }],
        ['me', 'Missed voice call', '23:16', { sys: true }],
      ]},
    ],
  },
  {
    id: 'nurcan', name: 'N.', initials: 'N', color: '#3F8F7A', last: '17:52', unread: 0,
    status: 'last seen yesterday 23:58',
    days: [
      { day: '10 December', msgs: [
        ['them', 'the director left his phone on the desk, a notification came in, i took a pic', '11:04'],
        ['them', '📷 Photo', '11:04', { ev: 'lock_screenshot' }],
        ['them', 'this numbers in that table you mentioned right', '11:05'],
        ['me', 'it is. nurcan please be really careful', '11:30'],
      ]},
      { day: '16 December', msgs: [
        ['them', 'got the red folder out. 14:00 cafeteria. take pics, i have to put it back in half an hour', '09:12'],
        ['me', 'ok. dont let anyone see', '09:15'],
        ['them', 'put it back. my hands are shaking', '14:51'],
      ]},
      { day: '17 December', msgs: [
        ['them', 'the director came down to the archive', '17:38', { ev: 'archive_msg' }],
        ['them', 'asked about the red folder. wants to know who took it out yesterday. asked for the logbook', '17:38'],
        ['them', 'nobody knew except you how did he find out', '17:39'],
        ['me', 'nurcan im so sorry. it slipped out in the interview', '17:44'],
        ['me', 'it goes to the prosecutor tomorrow morning, after that nobody can touch you', '17:45'],
        ['them', 'i hope so', '17:52'],
      ]},
    ],
  },
  {
    id: 'haldun', name: 'Haldun Ercan', initials: 'HE', color: '#B5743A', last: '09:48', unread: 0,
    status: 'last seen today 07:41',
    days: [
      { day: '17 December', msgs: [
        ['them', 'selda hanım my lawyer wrote to you.', '09:40'],
        ['them', 'if this runs i wont stay quiet either. ill take everyone down with me, write that too', '09:41', { ev: 'haldun_threat' }],
        ['me', 'then talk to me haldun bey. i wont use your name', '09:44'],
        ['them', 'i never signed that permit. ask the guy who did', '09:46'],
        ['them', 'flying to antalya tonight. when im back', '09:48'],
      ]},
    ],
  },
  {
    id: 'bulent', name: 'Bülent Arca', initials: 'BA', color: '#5B7CC9', last: '09:12', unread: 3,
    status: 'online',
    days: [
      { day: '17 December', msgs: [
        ['them', 'the boss called. no ataşehir file. final', '21:31'],
        ['me', 'bülent three months of my life', '21:33'],
        ['them', 'some lawyer called sedat kaya rang the boss. you know him? heavy hitter', '21:35'],
        ['me', 'never met him. he sent me a warning too', '21:36'],
        ['them', 'selda dont be stubborn', '22:50'],
        ['me', 'then i quit. ill run it somewhere else', '23:04'],
        ['them', 'your call. walk out that door and dont come back', '23:08', { ev: 'bulent_fight' }],
      ]},
      { day: '18 December', msgs: [
        ['them', 'fine', '00:12'],
        ['them', 'we go at 10:00 tomorrow. front page. your byline. ill deal with the boss', '00:12'],
        ['me', 'thank you bülent 🙏', '00:20'],
        ['them', 'you home?', '00:21'],
        ['me', 'got in at 23:40. going to bed, in the car park at 7:55', '00:22'],
        ['them', 'call me when youre out of the prosecutors', '08:58'],
        ['them', 'selda?', '09:05'],
        ['them', 'selda where are you 10:00 publish', '09:12'],
      ]},
    ],
  },
  {
    id: 'site', name: 'Mimoza Block B', initials: 'MB', color: '#6F7A66', last: '09:20', unread: 7, group: true,
    status: 'Gökhan, Filiz H., Mimoza Security, You and 18 others',
    days: [
      { day: '16 December', msgs: [
        ['Mimoza Security', 'Dear residents, the entrance camera is out of order. The technician comes Monday.', '10:15'],
        ['Filiz H.', 'again?', '10:22'],
      ]},
      { day: '18 December', msgs: [
        ['Gökhan (B-3)', '📷 Photo', '01:34', { ev: 'gate_photo' }],
        ['Gökhan (B-3)', 'someones walking between the cars in the car park with a torch at 1:30, looking underneath them', '01:36', { ev: 'gate_msg' }],
        ['Gökhan (B-3)', 'and this grey passat is waiting at the gate. where is security', '01:36'],
        ['Filiz H.', 'gökhan bey can we please sleep', '01:41'],
        ['Mimoza Security', 'Did a round sir, nobody there. The car has left too.', '01:52'],
        ['Filiz H.', 'no. 14s white car was dripping something on the ground when it left this morning, i meant to say', '08:01'],
        ['Gökhan (B-3)', 'anyone recognise the guy in the car park last night', '08:47'],
        ['Filiz H.', 'did you hear selda hanım had an accident 😢', '09:20'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Mum', type: 'missed', time: '09:40', day: 'Today' },
  { name: 'Ada 🌻', type: 'missed', time: '09:33', day: 'Today' },
  { name: 'Bülent Arca', type: 'missed', time: '09:06', day: 'Today' },
  { name: '0532 400 77 07', type: 'missed', time: '08:24', day: 'Today' },
  { name: 'Kenan Uslu · Zoning', type: 'in', time: '23:16', day: 'Yesterday', dur: 'declined' },
  { name: '0532 400 77 07', type: 'out', time: '18:40', day: 'Yesterday', dur: 'no answer' },
  { name: 'N.', type: 'out', time: '17:46', day: 'Yesterday', dur: '4 min' },
  { name: 'Anadolu Courthouse', type: 'in', time: '11:02', day: 'Yesterday', dur: '3 min' },
  { name: 'Önal Oto', type: 'in', time: '17:15', day: '15 Dec', dur: '2 min' },
];

export const MAILS = [
  {
    id: 'm1', from: 'Av. Sedat Kaya', addr: 'sedat@kayahukuk.av.tr', subject: 'Formal notice · My client Ercan Yapı İnş. A.Ş.', time: '18:30', date: '16 Dec', unread: false, ev: 'sedat_mail',
    body: [
      'Dear Ms Yurt,',
      'We are aware of the story you are preparing concerning my client Ercan Yapı İnş. A.Ş. and its chairman, Haldun Ercan.',
      'Should it be published, we hereby give notice that all legal remedies will be pursued against you and your outlet for the violation of the personal rights of my client and of any public officials who may be named.',
      'Our office remains open to resolving this matter amicably.',
      'Av. Sedat Kaya\nKaya Law Office · Nişantaşı',
    ],
  },
  {
    id: 'm2', from: 'Önal Oto Servis', addr: 'servis@onaloto.com', subject: '34 SYR 418 · service report', time: '17:20', date: '15 Dec', unread: false, ev: 'mechanic_mail',
    body: [
      'Hello Selda Hanım,',
      'Your front pads and both front brake hoses have been replaced, and the brake fluid fully changed. On the test drive we went down the Kayışdağı hill twice, no problems.',
      'The old hoses were starting to crack, good thing you brought it in. The new parts carry a two-year warranty.',
      'Sadık Önal\nÖnal Oto · İçerenköy',
    ],
  },
  {
    id: 'm3', from: 'Anadolu Chief Prosecutor', addr: 'randevu@anadolu.adalet.gov.tr', subject: 'Appointment confirmation', time: '11:05', date: '17 Dec', unread: false, ev: 'morning_plan',
    body: [
      'Dear Ms Selda Yurt,',
      'Your appointment with Public Prosecutor Ayşe Gündoğdu for the handover of documents has been set for Friday 18.12.2026 at 09:00.',
      'Anadolu Courthouse, Kartal. Entrance: Gate B. Please bring your ID.',
    ],
  },
  {
    id: 'm4', from: 'Bülent Arca', addr: 'bulent.arca@kentgundem.com', subject: 'Friday 10:00 · The Red File', time: '00:14', date: '18 Dec', unread: true,
    body: [
      'Team,',
      'Tomorrow at 10:00, front page: "The Red File". Selda Yurt\'s byline. Legal has read it.',
      'Selda goes live once she\'s out of the prosecutor\'s office. Nobody discusses the story on the phone.',
      'B.',
    ],
  },
  {
    id: 'm5', from: 'İSPARK', addr: 'bilgi@ispark.istanbul', subject: 'Subscription renewal', time: '09:00', date: '14 Dec', unread: false,
    body: ['Your monthly subscription fee has been charged to your card.'],
  },
];

export const SMS = [
  { from: 'Bank', text: 'A payment of 6,480.00 TL was made with your card. ONAL OTO SERVIS ICERENKOY', time: '15 Dec' },
  { from: 'Turkcell', text: 'The subscriber 0532 400 77 07 cannot be reached right now. A missed-call notice has been sent.', time: '17 Dec 18:46' },
  { from: 'ADALET', text: 'e-Appointment: 18.12.2026 09:00 Anadolu Courthouse. Appointment code: 7741.', time: '17 Dec 11:05' },
];

export const NOTES = [
  { id: 'n1', title: 'red file', date: '16 Dec 22:10', ev: 'red_file',
    body: 'archive, zoning dept. · red folder, no spine label\n\nErcan Yapı · Kayışdağı phase 3 · +6 floors · 4,200,000\nsplit:\n  K.U. 30%\n  R.D. share 20%\n  council (2 people) 10%\n  rest: company\nconfirm: 0532 400 77 07\n\n7 more projects. every one has R.D. share 20%. every one has the same number.' },
  { id: 'n2', title: 'R.D.?', date: '17 Dec 18:45',
    body: 'who is R.D.?\ncouncil? ministry? police?\ncalled the number 18:40. it rang, no answer. switched off 6 min later.\nnurcan doesnt know either. haldun knows but wont say.' },
  { id: 'n3', title: 'tomorrow', date: '17 Dec 23:52', ev: 'morning_plan',
    body: '- ada at grandmas\n- 07:55 car park\n- 09:00 anadolu courthouse, prosecutor gündoğdu, gate B\n- 10:00 publish\n- PICK ADA UP from school. you promised\n- call nurcan, apologise' },
  { id: 'n4', title: 'shopping', date: '13 Dec', body: 'milk\nwinter boots for ada size 34\nbatteries for the recorder\nstationery: red folder (ironic)' },
];

export const PHOTOS = [
  { id: 'p_gate', art: 'car|34 KU 19..|night|#8A8F96', date: '18 Dec 2026', time: '01:34', file: 'IMG-20261218-WA0004.jpg', cam: 'Chat · saved from Mimoza Block B group', size: '0.8 MB', loc: 'Mimoza Sitesi, entrance', ev: 'gate_photo' },
  { id: 'p_desk', art: 'office|10:00 PUBLISH|night', date: '17 Dec 2026', time: '22:31', file: 'IMG_20261217_223102.jpg', cam: 'Rear camera', size: '2.6 MB', loc: 'Kent Gündem, Kozyatağı' },
  { id: 'p_kcar', art: 'car|34 KU 1965|day|#8A8F96', date: '17 Dec 2026', time: '15:52', file: 'IMG_20261217_155240.jpg', cam: 'Rear camera', size: '3.1 MB', loc: 'Ataşehir Municipality · staff car park', ev: 'kenan_car' },
  { id: 'p_sign', art: 'sign|HEAD OF ZONING · RESERVED|day', date: '17 Dec 2026', time: '15:53', file: 'IMG_20261217_155318.jpg', cam: 'Rear camera', size: '2.4 MB', loc: 'Ataşehir Municipality · staff car park' },
  { id: 'p_red', art: 'doc|PAYMENT SCHEDULE · R.D. SHARE 20%|day|#B33A3A', date: '16 Dec 2026', time: '14:22', file: 'IMG_20261216_142207.jpg', cam: 'Rear camera · Document mode', size: '4.0 MB', loc: 'Ataşehir Municipality · cafeteria', ev: 'red_file' },
  { id: 'p_lock', art: 'screenshot|MURAT 124 · 0532 400 77 07 · Taken care of.', date: '10 Dec 2026', time: '11:02', file: 'IMG-20261210-WA0002.jpg', cam: 'Chat · sent by N.', size: '0.6 MB', loc: 'Ataşehir Municipality · 4th floor', ev: 'lock_screenshot' },
  { id: 'p_ada', art: 'portrait|ada turns 11|day|#E0A030', date: '27 Apr 2026', time: '18:40', file: 'IMG_20260427_184011.jpg', cam: 'Rear camera', size: '3.3 MB', loc: 'Ataşehir' },
  { id: 'p_site', art: 'building|MİMOZA B|dusk', date: '2 Sep 2026', time: '19:12', file: 'IMG_20260902_191200.jpg', cam: 'Rear camera', size: '2.9 MB', loc: 'Mimoza Sitesi' },
];

export const CONTACTS = [['Mum', '#C25B5B'], ['Ada 🌻', '#E0A030'], ['Bülent Arca', '#5B7CC9'], ['Haldun Ercan', '#B5743A'], ['Kenan Uslu · Zoning', '#8A5A80'], ['N.', '#3F8F7A'], ['Önal Oto', '#7E8A74']];

export const KARE = {
  me: { user: 'seldayurt.haber', name: 'Selda Yurt', bio: 'reporter · Kent Gündem\ntips via DM. sources stay anonymous', posts: 312, followers: '18.4K', following: 640 },
  stories: [
    { user: 'haldunercan', color: '#B5743A', art: 'building|LARA OTEL|night', time: '9 h', caption: 'antalya nights', meta: 'Lara, Antalya · 00:52', ev: 'haldun_story' },
    { user: 'haldunercan', color: '#B5743A', art: 'sea||day', time: '2 h', caption: 'before the morning meeting', meta: 'Lara, Antalya · 07:41' },
    { user: 'kentgundem', color: '#2E6F73', art: 'doc|TODAY 10:00|day', time: '1 h', caption: 'a file everyone will be talking about, today at 10:00', meta: 'Kozyatağı · 08:30' },
  ],
  feed: [
    { user: 'kenan.124', color: '#8A5A80', art: 'car|1974 MURAT 124|day|#B5463A', loc: 'Göztepe', likes: '212', caption: 'forty years of hobby. redid the brake lines from scratch myself, hoses to master cylinder. even the mechanic was impressed 🔧', time: '24 November', ev: 'restorer_post', comments: [['haldunercan', 'great work boss 👏'], ['kenan.124', '@haldunercan come by the garage one day']] },
    { user: 'kentgundem', color: '#2E6F73', art: 'group|KENT GÜNDEM 10 YEARS|day', loc: 'Kozyatağı', likes: '1,024', caption: 'ten years, a lot of files. thank you for being here', time: '2 weeks ago', comments: [['seldayurt.haber', 'to ten more']] },
    { user: 'seldayurt.haber', color: '#2E6F73', art: 'building|KAYIŞDAĞI PHASE 3|dusk', loc: 'Ataşehir', likes: '388', caption: 'the permit says 12 floors. i counted: 18.', time: '3 weeks ago', comments: [['haldunercan', 'you miscounted'], ['seldayurt.haber', '@haldunercan shall we count together?']] },
  ],
  myGrid: ['building|KAYIŞDAĞI PHASE 3|dusk', 'portrait|ada|day|#E0A030', 'office|FILE|night', 'doc|TIP-OFF|day', 'street||night', 'cafe', 'sea||dusk', 'building|MİMOZA B|dusk', 'group|THE TEAM|day'],
};

export const VOICE = {
  name: 'Interview · Kenan Uslu', date: '17 Dec 2026, 16:04', dur: 118, ev: 'interview_voice',
  lines: [
    [1, '[door closes, tea glass clinks]', 'sfx'],
    [5, 'Kenan: Please, Selda Hanım. I have forty minutes, drink your tea.', 'v1'],
    [12, "Selda: Thank you. I'm recording, that's all right, isn't it?", 'v2'],
    [17, 'Kenan: Of course. We have nothing to hide.', 'v1'],
    [24, 'Selda: Kayışdağı phase three. Six floors over the limit. The permit came from your department.', 'v2'],
    [33, 'Kenan: Ercan Yapı was the previous administration. The permit was already issued when I arrived.', 'v1'],
    [41, 'Selda: The amendment permit was last March. That\'s your signature.', 'v2'],
    [48, '[papers rustling]', 'sfx'],
    [53, 'Kenan: Where did you get these?', 'v1'],
    [58, 'Selda: There\'s a red folder in the archive, Kenan Bey. With a payment schedule in it.', 'v2'],
    [67, '[long silence]', 'sfx'],
    [74, 'Kenan: Selda Hanım, these documents could be forged. Think carefully before you publish.', 'v1'],
    [82, "Selda: I'm handing them to the prosecutor at nine tomorrow. The story runs at ten.", 'v2'],
    [90, 'Kenan: The Kartal road jams up in the morning. Leave early.', 'v1'],
    [97, 'Selda: I know the way.', 'v2'],
    [103, 'Kenan: (laughs) Journalists always know the way.', 'v1'],
    [112, '[recording stopped]', 'sfx'],
  ],
};
export const VOICE_OTHERS = [['Haldun Ercan · call', '9 Dec 2026 · 13:20', 212], ['Note · Kayışdağı site', '28 Nov 2026 · 10:02', 46]];

export const NOTIF_HISTORY = [
  { app: 'Chat', who: 'Ada 🌻', text: 'mum whos picking me up today', time: '09:31' },
  { app: 'Phone', who: '0532 400 77 07', text: 'Missed call', time: '08:24' },
  { app: 'Chat', who: 'Mimoza Block B', text: "Filiz H.: no. 14s white car was dripping something on the ground when it left this morning", time: '08:01' },
  { app: 'Chat', who: 'Mimoza Block B', text: 'Gökhan (B-3): someones walking between the cars in the car park with a torch at 1:30', time: '01:36' },
  { app: 'Chat', who: 'Bülent Arca', text: 'we go at 10:00 tomorrow. front page.', time: '00:12' },
  { app: 'Phone', who: 'Kenan Uslu · Zoning', text: 'Incoming call', time: '23:16' },
  { app: 'Chat', who: 'Kenan Uslu · Zoning', text: "Selda Hanım, let's talk once more before you go to the courthouse tomorrow. It would be good for both of us. Call me before you set off in the morning.", time: '23:15', key: true, ev: 'deleted_threat' },
  { app: 'Chat', who: 'Bülent Arca', text: 'your call. walk out that door and dont come back', time: '23:08' },
];

export const PAIRS = [
  [['kenan_car', 'gate_photo'], "The grey Passat at the gate at 01:34 has a plate starting 34 KU 19.. Kenan Uslu's car: 34 KU 1965."],
  [['interview_voice', 'archive_msg'], 'Kenan heard about the red file in the interview, and an hour later went down to the archive to ask who had taken it out.'],
  [['restorer_post', 'mechanic_mail'], 'The brakes were replaced three days earlier. And Kenan knows enough to rebuild a brake line from scratch.'],
  [['haldun_story', 'haldun_threat'], 'Haldun made threats, but he was in Antalya after midnight.'],
  [['lock_screenshot', 'red_file'], 'The confirmation number from the schedule texted Kenan\'s phone: "Taken care of."'],
];

export const TIMELINE = [
  ['17 Dec 23:40', 'Selda gets home and leaves the car in the open car park', false],
  ['18 Dec 02:19', 'Expert: the hose was cut by this time at the latest', true],
  ['18 Dec 08:19', 'Crash on the Kayışdağı hill, no skid marks', true],
];

export const TIPS = {
  p_gate: 'Only the start of the plate is readable. Have you seen this car anywhere else?',
  p_lock: "Nurcan took this from the director's desk. Look at the wallpaper.",
  voice: 'The interview is about 16 hours before her death. At which second does Kenan Bey go quiet?',
  notif: '23:15: this is the message deleted in Chat. A minute later he called.',
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 30, title: 'Kent Gündem', text: 'Our reporter Selda Yurt died this morning in a traffic accident in Ataşehir. "The Red File" remains on the schedule.' },
  { id: 'kenan1', kind: 'msg', chat: 'kenan', after: 110, texts: ['Selda Hanım, I have just heard about the accident.', 'May she rest in peace. My condolences to your family.'] },
  { id: 'nurcan1', kind: 'msg', chat: 'nurcan', read: 'nurcan', after: 70, texts: ['abla', 'i saw the news', 'the director called me into his office. they went through my bag', 'what do i do now'] },
  { id: 'r_brake', kind: 'radio', ev: 'mechanic_mail', text: 'The expert called back. The cut was made with a box cutter. Brake fluid dripped onto the car park all night. This was done at the complex, overnight.' },
  { id: 'kenan2', kind: 'msg', chat: 'kenan', ev: 'gate_photo', texts: ['Whoever is going through this phone:', 'Those documents are official municipal records and were removed without authorisation.', 'My lawyer Sedat Kaya has informed the prosecutor.'] },
  { id: 'r_num', kind: 'radio', ev: 'lock_screenshot', text: "I ran 0532 400 77 07. The line is registered to a man who died in 2019. It called Selda at 08:24 this morning. Five minutes after the crash." },
];

export const ACCUSE = {
  who: [
    { id: 'haldun', label: 'Haldun Ercan' },
    { id: 'bulent', label: 'Bülent Arca' },
    { id: 'sadik', label: 'Sadık Önal' },
    { id: 'kenan', label: 'Kenan Uslu' },
    { id: 'accident', label: 'Nobody, brake failure' },
  ],
  why: [
    { id: 'news', label: 'To stop the Red File story being published' },
    { id: 'bribe', label: 'A dispute over a share of the bribes' },
    { id: 'job', label: 'The future of the paper and his own job' },
    { id: 'repair', label: 'Covering up a botched repair' },
  ],
  answer: { who: 'kenan', why: 'news' },
  claims: [
    { text: "I met Selda Hanım once, we talked about Ercan Yapı, that's all. A red file? This is the first I've heard of it. And I never contacted her after the interview.", ok: ['interview_voice', 'archive_msg', 'deleted_threat'], reply: "She mentioned a folder, yes. Going down to the archive is part of my job, I need to know who removes documents. And the message... I deleted it because it could be misread." },
    { text: "That night I was at home in Göztepe. I went to bed at half eleven. I didn't even know where Selda Hanım lived.", ok: ['gate_photo', 'block_msg'], reply: "I asked for the address for the courier. A grey Passat... do you know how many grey Passats there are in Istanbul? Half a plate proves nothing." },
    { text: "I know nothing about cars, I get a mechanic to change a tyre. The car was old, the mechanic messed with the brakes three days earlier. Go after him.", ok: ['restorer_post', 'mechanic_mail'], reply: "That's a hobby. Tinkering with an old car at the weekend... that's something else." },
    { text: "Those initials could be anyone. I've never seen that number in my life. I'm a department head, nobody texts me \"taken care of\".", ok: ['lock_screenshot'], reply: "[long silence] ...We just didn't want her reaching the courthouse in the morning, that's all. If she'd taken the hill slowly nothing would have happened. Nobody wanted her dead. I'm not saying another word until my lawyer, Sedat Kaya, is here." },
  ],
};

export const ENDING = {
  title: 'Kenan Uslu was arrested at 13:10.',
  paras: [
    'After the last question he waited twenty minutes. Sedat Kaya was at the door at 13:30. Kenan hadn\'t called anyone; nobody could say who had sent for his lawyer.',
    'He had driven to the complex in his own car at 01:20. He knew the camera was broken; he had signed the permits for Mimoza Sitesi years earlier. He slid under the Egea and cut the front-left hose halfway through. There would be just enough fluid left to get her to the hill.',
    'The Red File went live at 10:00 under Selda Yurt\'s byline. Bülent Arca added a single line beneath the headline: "The reporter who wrote this story was killed this morning." That evening, Ada\'s grandmother picked her up from school.',
    'Nobody could make sense of the "R.D. share" in the schedule. 0532 400 77 07 was switched off that evening. Before closing the file, Commissioner Aylin drew a red circle around those two letters and put the folder at the very bottom of her drawer. "This isn\'t over," she said. "It\'s only just started."',
  ],
  art: 'doc|THE RED FILE|night|#B33A3A', credit: 'Kent Gündem · 18 December 2026 · Selda Yurt',
  motive: "You had the right man but the wrong motive. Sedat Kaya used it at the first hearing: \"My client never had a share.\"",
  weak: "You couldn't break the lies in Kenan Uslu's statement. Sedat Kaya had him out before evening.",
  wrong: {
    haldun: "Haldun Ercan was taken into custody. But he had landed in Antalya at 00:30, and the hotel records put him there until morning. His lawyer, Sedat Kaya, had him out in three hours.",
    bulent: "Bülent Arca did want to kill the story. But at midnight he changed his mind and ran it under Selda's byline. Meanwhile the real killer breathed a sigh of relief.",
    sadik: "Sadık Önal's work was flawless. When the expert wrote that the cut was made with a blade, the case came back to life, but two weeks had been lost. In those two weeks the red folder vanished from the archive.",
    accident: 'The case was closed as brake failure. That week the red folder disappeared from the municipal archive. 0532 400 77 07 never rang again.',
  },
};
