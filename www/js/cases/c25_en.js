// "Last Broadcast" (Son Yayın): chapter 25 case data (season 3).

export const META = { title: 'Last Broadcast', place: 'Asmalımescit, Beyoğlu', season: 3 };

export const CASE = {
  id: 25,
  fileNo: '2027/1113',
  owner: 'Arda Sezgin',
  tagline: "At two o'clock, thousands heard him say 'good night, Istanbul'. An hour later he was found dead in the record archive.",
  briefing: [
    "\"...and that's us for tonight. Good night, Istanbul.\" Radyo Pera, FM 98.7, 13 November, 01:59.",
    "Arda Sezgin, 34, the voice of 'Midnight Post' for eleven years. At 02:58 the building's night guard found him in the fifth-floor record archive, under a toppled shelf.",
    "The show ended at 02:00, the producer left at 02:05, a fan was waiting at the door. Everyone has a time. His phone was in the studio, charging on the mixing desk.",
  ],
  radio: "Time of death is wide, and everyone's alibi is 'the broadcast'. I don't listen to the radio, but I know this much: not everything you hear is live. Open the phone.",
  phone: "Found in Studio 1, on the mixing desk, plugged into a charger. Locked with a four-digit PIN.",
  pinHints: [
    "According to Barış, his passcodes were always the frequency. The show's frequency is in the victim details.",
    "FM 98.7: the digits 9, 8, 7, then a zero. 9870.",
  ],
  date: "Saturday, 13 November", dateShort: "Sat 13 Nov", clock: '03:50', battery: 88,
  rain: true, wifi: 'RadyoPera_Studio', device: 'Nova 8',
  weather: { temp: '11°', place: "Beyoğlu, rain", city: "Beyoğlu", now: "Rain · Feels like 8°", desc: "Showers until morning", note: "Non-stop rain since 22:00 yesterday. Overcast all night; the moon never showed. On Thursday afternoon, though, the sky was clear." },
  lock: [['Mum (3)', "loved the bit about the moon but it's pouring here 😊", '01:58'], ['Sevim', "heading out, don't stay too late. lovely show 🖤", '02:06'], ['0532 400 77 07', "Missed call", '01:43', 'phone']],
  question: "Who is responsible for Arda Sezgin's death?",
  room: 'Interview room · Beyoğlu Police · 10:40',
  victim: {
    name: 'Arda Sezgin',
    age: 34,
    job: 'Radio host, Radyo Pera',
    facts: [
      ["Show", "Midnight Post · Radyo Pera, FM 98.7 · every night 00:00–02:00"],
      ["Found", "13 November 02:58, Radyo Pera building, 5th-floor record archive"],
      ["Statement of Barış Gündoğdu", "\"His passcodes were always the frequency. He'd write the digits and put a zero on the end. 'Like signing off,' he used to say.\""],
    ],
    reportTitle: 'Preliminary forensic report',
    coroner: "Time of death 01:30 – 02:30. A single blow to the right temple, consistent with a heavy object with a round base; it doesn't match the corner of the shelf. The metal shelf was toppled after death.",
    pin: '9870',
    lockType: 'pin',
  },
  suspects: [
    { id: 'sevim', name: 'Sevim Kara', role: 'The show\'s producer, for 11 years', note: "In her statement she says she was at the control desk until the end, Arda said 'good night' at 02:00, and she left at 02:05. The guard saw her leave.", color: '#B03A48' },
    { id: 'cem', name: 'Cem Ural', role: 'Owner of Radyo Pera', note: "When he heard Arda was moving to Nova FM he texted 'I'll drag you through the courts'. He has keys to the building.", color: '#2F4F6F' },
    { id: 'baris', name: 'Barış Gündoğdu', role: 'Sound engineer, Arda\'s closest friend', note: "Arda refused to take him to Nova; they argued in the evening. He left the building at 01:30, in the middle of the show.", color: '#4F9A8A' },
    { id: 'tuna', name: 'Tuna Aksoy', role: 'Listener, "gecekusu_34"', note: "Has been messaging Arda for months and calls the show every night. Waited at the door after 02:00 and rang the bell.", color: '#7B6FA0' },
  ],
};

export const EVIDENCE = {
  nova_contract:   { title: 'Nova FM draft: the show goes with its name, producer "Nova staff"', time: '12 Nov 14:10', note: 'Midnight Post moves to Nova with its name and jingle. Sevim\'s name isn\'t in the contract.', app: 'Mail', key: true },
  sevim_knew:      { title: 'Sevim, 23:10: "heard about nova from cem"', time: '12 Nov 23:10', note: 'An hour before the show she knew about Nova, and that her name wasn\'t in the contract.', app: 'Chat', key: true },
  backup_request:  { title: 'Sevim: "lets record a 20 min backup block"', time: '11 Nov 14:30', note: 'The backup block was Sevim\'s idea: "keep it general, no dates or times".', app: 'Chat', key: true },
  voice_rehearsal: { title: 'Rehearsal recording: "the moon right over Galata"', time: '11 Nov 15:58', note: 'Recorded on Thursday afternoon. Arda opens with "it\'s twenty to two" and closes with "good night, Istanbul".', app: 'Voice Recorder', key: true },
  moon_post:       { title: 'Listener, 01:52: "he says clear skies, it\'s pouring"', time: '13 Nov 01:52', note: 'The voice on air at 01:52 describes a clear sky on a rainy night. It isn\'t live.', app: 'Kare', key: true },
  playout_log:     { title: 'Pera Archive: sevim.k put the backup block on air at 01:41', time: '13 Nov 01:41', note: 'The Studio 1 mic closed at 01:40. From 01:41 to 02:00, Thursday\'s recording was on air.', app: 'Pera Archive', key: true },
  archive_delete:  { title: 'At 02:33 Sevim tried to delete the backup block from home', time: '13 Nov 02:33', note: '"Denied: broadcast files are kept for 1 year." Device: MacBook, Kurtuluş.', app: 'Pera Archive', key: true },
  baris_msg:       { title: 'Barış, 01:33: "sevim sent me home early"', time: '13 Nov 01:33', note: 'Sevim sent the engineer away before the show ended. She was alone in the building with Arda.', app: 'Chat', key: true },
  cem_threat:      { title: 'Cem Ural: "I\'ll drag you through the courts"', time: '12 Nov 21:30', note: 'The boss is furious. And he has keys.', app: 'Chat' },
  baris_fight:     { title: 'Barış: "ten years i made your sound"', time: '12 Nov 19:11', note: 'Arda wasn\'t taking him to Nova. He\'s hurt.', app: 'Chat' },
  baris_alibi:     { title: 'Barış\'s story: Moda, 01:52', time: '13 Nov 01:52', note: 'Left Beyoğlu at 01:30; in Kadıköy with friends at 01:52.', app: 'Kare', alibi: 'baris' },
  tuna_dm:         { title: 'Tuna: "youre not there are you"', time: '13 Nov 01:54', note: 'Even the obsessive listener noticed the weather on air was wrong.', app: 'Settings' },
  tuna_story:      { title: 'Tuna\'s story: "at your door 🌙"', time: '13 Nov 02:12', note: 'Waiting outside the building. Creepy.', app: 'Kare' },
  sevim_exit:      { title: 'Sevim, 02:06: "lovely show 🖤"', time: '13 Nov 02:06', note: 'On her way out she writes as if everything is normal.', app: 'Chat' },
  rain_photo:      { title: 'Studio window, 23:48: rain', time: '12 Nov 23:48', note: 'Before the show starts, it\'s pouring in Asmalımescit.', app: 'Gallery' },
};

export const HINTS = [
  'The passcode has to do with the frequency. What did Barış say in the victim details?',
  'In Chat, the messages with Sevim start on Thursday. Whose idea was the backup block?',
  'What does the weather say about last night? What did someone listening at 01:52 post on Kare?',
  'When was the rehearsal in Voice Recorder made, and what time does Arda say in his first line?',
  'Pera Archive asks for a verification code. It came by text. Look at 01:40 and 01:41.',
  'Why did Barış leave before the show ended? Who told him to go?',
  'Would someone who went home after the show start deleting files? Look at the top of the archive log.',
];

export const CHATS = [
  {
    id: 'sevim', name: 'Sevim', initials: 'SK', color: '#B03A48', last: '02:06', unread: 1,
    status: 'last seen 02:34',
    days: [
      { day: '11 November', msgs: [
        ['them', 'lets record a 20 min backup block at 4 today. in case youre late friday', '14:30', { ev: 'backup_request' }],
        ['them', 'keep it general. night, weather, the city. no dates or times', '14:31'],
        ['me', 'late?? in eleven years have i been late once', '14:40'],
        ['them', 'sure sure. just record it 🙂', '14:41'],
      ]},
      { day: '12 November', msgs: [
        ['them', 'heard about nova from cem', '23:10', { ev: 'sevim_knew' }],
        ['them', 'eleven years arda. i named midnight post. i found the jingle', '23:11'],
        ['them', 'is my name in that contract', '23:11'],
        ['me', 'lets talk after the show. please', '23:25'],
        ['them', 'we will', '23:26'],
      ]},
      { day: '13 November', msgs: [
        ['them', 'heading out, don\'t stay too late. lovely show 🖤', '02:06', { ev: 'sevim_exit' }],
      ]},
    ],
  },
  {
    id: 'baris', name: 'Barış 🎚️', initials: 'B', color: '#4F9A8A', last: '01:34', unread: 2,
    status: 'last seen 03:12',
    days: [
      { day: '12 November', msgs: [
        ['them', 'take me to nova with you man', '19:02'],
        ['me', 'nova has its own engineer barış. its out of my hands', '19:10'],
        ['them', 'ten years arda. ten years i made your sound', '19:11', { ev: 'baris_fight' }],
        ['them', 'whatever. see you on air', '19:30'],
      ]},
      { day: '13 November', msgs: [
        ['them', 'sevim sent me home early, said "ill close up". talk tomorrow man', '01:33', { ev: 'baris_msg' }],
        ['them', 'im not angry btw. just a bit hurt', '01:34'],
      ]},
    ],
  },
  {
    id: 'annem', name: 'Mum', initials: 'M', color: '#C27C5B', last: '02:01', unread: 3,
    status: 'last seen 02:01',
    days: [
      { day: '12 November', msgs: [
        ['them', 'come for lunch sunday, i made dolma', '18:00'],
        ['me', 'ill be there mum 🖤', '18:20'],
      ]},
      { day: '13 November', msgs: [
        ['them', 'listening to the show, couldnt sleep', '01:20'],
        ['them', 'loved the bit about the moon but it\'s pouring here 😊 what are you looking at out that window', '01:58'],
        ['them', 'good night son', '02:01'],
      ]},
    ],
  },
  {
    id: 'cem', name: 'Cem Ural', initials: 'CU', color: '#2F4F6F', last: '21:50', unread: 0,
    status: 'last seen 02:40',
    days: [
      { day: '12 November', msgs: [
        ['them', 'I hear you\'ve been talking to Nova.', '21:28'],
        ['them', 'Your contract has a non-compete, Arda. I\'ll drag you through the courts. You won\'t find work in this industry either.', '21:30', { ev: 'cem_threat' }],
        ['me', 'my lawyer is looking at it', '21:45'],
        ['them', 'I told Sevim too. She was as surprised as I was.', '21:50'],
      ]},
    ],
  },
  {
    id: 'leyla', name: 'Leyla Aksoy · Nova', initials: 'LA', color: '#3A6EA5', last: '14:50', unread: 0,
    status: 'last seen yesterday',
    days: [
      { day: '12 November', msgs: [
        ['them', 'Arda, the draft contract is in your inbox. Signing Monday 11:00.', '14:12'],
        ['me', 'the producer field is empty', '14:30'],
        ['them', 'Nova works with its own producers, you know that. The show name and jingle are safe with us.', '14:35'],
        ['me', 'ok. ill tell sevim myself. after the show', '14:50'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: '0532 400 77 07', type: 'missed', time: '01:43', day: 'Today' },
  { name: 'Mum', type: 'in', time: '23:30', day: 'Yesterday', dur: '4 min' },
  { name: 'Cem Ural', type: 'in', time: '21:31', day: 'Yesterday', dur: 'declined' },
  { name: 'Leyla Aksoy · Nova', type: 'in', time: '14:05', day: 'Yesterday', dur: '9 min' },
  { name: 'Barış 🎚️', type: 'out', time: '19:12', day: 'Yesterday', dur: '1 min' },
  { name: 'Sevim', type: 'out', time: '14:32', day: '11 Nov', dur: '2 min' },
];

export const MAILS = [
  {
    id: 'm1', from: 'Leyla Aksoy · Nova FM', addr: 'leyla.aksoy@novafm.com.tr', subject: 'Draft contract · Midnight Post', time: '14:10', date: '12 Nov', unread: false, ev: 'nova_contract',
    body: [
      'Dear Arda Sezgin,',
      'Please find our draft contract attached. "Midnight Post" will air on Nova FM from 1 January 2028, with its name, jingle and format.',
      'Host: Arda Sezgin. Production: Nova FM staff.',
      'Signing: Monday 15 November 11:00, Nova FM, Maslak.',
      'Leyla Aksoy\nProgramme Director',
    ],
  },
  {
    id: 'm2', from: 'Pera Archive', addr: 'sistem@radyopera.com.tr', subject: 'Retention policy updated', time: '10:00', date: '1 Nov', unread: false,
    body: ['By law, every audio file that goes to air cannot be deleted for 1 year. Delete attempts are logged.', 'Radyo Pera Engineering'],
  },
  {
    id: 'm3', from: 'Radyo Pera Management', addr: 'yonetim@radyopera.com.tr', subject: 'November schedule', time: '09:30', date: '29 Oct', unread: false,
    body: ['Midnight Post · 00:00–02:00 · Host: Arda Sezgin · Producer: Sevim Kara · Engineer: Barış Gündoğdu', 'The control room is Studio 2 throughout the night. Automation can only be started from the control room.'],
  },
  {
    id: 'm4', from: 'Golden Microphone Awards', addr: 'odul@altinmikrofon.org', subject: 'Congratulations: Best Night Show', time: '11:00', date: '4 Mar', unread: false,
    body: ['"Midnight Post" has won Best Night Show 2025. The award will be presented to host Arda Sezgin and producer Sevim Kara.'],
  },
];

export const SMS = [
  { from: 'Pera Archive', text: 'Your login code: 271104. Do not share this code.', time: '12 Nov 23:40' },
  { from: 'Bank', text: 'Card payment of 486.00 TL. PLAKCI MEHMET BEYOGLU', time: '11 Nov' },
  { from: 'Courier', text: 'Your order (2 records) is out for delivery tomorrow.', time: '10 Nov' },
];

export const NOTES = [
  { id: 'n1', title: 'monday', date: '12 Nov 22:10', body: 'nova 11:00 · leyla\ntell sevim after the show. tell her yourself before cem does\n(probably too late)\nask leyla about barış again' },
  { id: 'n2', title: 'last week playlist', date: '10 Nov', body: '— sezen aksu, git\n— cem karaca, resimdeki gözyaşları\n— and that song sevim loves. for the close' },
  { id: 'n3', title: 'download from archive', date: '12 Nov 23:41', body: 'copies of my own shows. since 2016\nfirst show 4 october 2016\nlogin code comes by text' },
];

export const PHOTOS = [
  { id: 'p_rain', art: 'street|ASMALIMESCİT|rain', date: '12 Nov 2027', time: '23:48', file: 'IMG_20271112_234810.jpg', cam: 'Rear camera', size: '2.7 MB', loc: 'Radyo Pera, 4th-floor window', ev: 'rain_photo' },
  { id: 'p_studio', art: 'office|ON AIR · 98.7 · 00:00|night', date: '12 Nov 2027', time: '23:57', file: 'IMG_20271112_235702.jpg', cam: 'Rear camera', size: '2.2 MB', loc: 'Radyo Pera, Studio 1' },
  { id: 'p_galata', art: 'street|GALATA · clear sky|day', date: '11 Nov 2027', time: '16:40', file: 'IMG_20271111_164021.jpg', cam: 'Rear camera', size: '3.4 MB', loc: 'Şahkulu, Beyoğlu' },
  { id: 'p_archive', art: 'room|record archive · 5th floor|night', date: '8 Nov 2027', time: '00:50', file: 'IMG_20271108_005033.jpg', cam: 'Rear camera', size: '2.9 MB', loc: 'Radyo Pera, 5th floor' },
  { id: 'p_award', art: 'portrait|Golden Microphone 2025 · Sevim and Arda|night|#B03A48', date: '6 Mar 2025', time: '22:15', file: 'IMG_20250306_221507.jpg', cam: 'Rear camera', size: '3.1 MB', loc: 'Harbiye' },
  { id: 'p_team', art: 'group|MIDNIGHT POST 10 YEARS · Sevim, Arda, Barış|night', date: '4 Oct 2026', time: '02:10', file: 'IMG_20261004_021002.jpg', cam: 'Front camera', size: '2.6 MB', loc: 'Radyo Pera' },
  { id: 'p_mom', art: 'cafe|sunday with mum|day', date: '31 Oct 2027', time: '13:05', file: 'IMG_20271031_130512.jpg', cam: 'Rear camera', size: '3.0 MB', loc: 'Feriköy' },
];

export const KARE = {
  me: { user: 'ardasezgin.gece', name: 'Arda Sezgin', bio: '🎙️ Midnight Post · Radyo Pera 98.7\nevery night 00:00–02:00\nfor the ones who can\'t sleep', posts: 388, followers: '61.4K', following: 220 },
  stories: [
    { user: 'gecekusu_34', color: '#7B6FA0', art: 'street|RADYO PERA|rain', time: '1h', caption: 'at your door 🌙 youre coming out tonight', meta: 'Asmalımescit, Beyoğlu · 02:12', ev: 'tuna_story' },
    { user: 'baris.ses', color: '#4F9A8A', art: 'party|MODA|night', time: '2h', caption: 'early finish 🍻', meta: 'Moda, Kadıköy · 01:52', ev: 'baris_alibi' },
    { user: 'radyopera', color: '#B03A48', art: 'office|ON AIR · 98.7|night', time: '4h', caption: 'Midnight Post is on 🎙️', meta: 'Radyo Pera · 00:00' },
  ],
  feed: [
    { user: 'nehir.dinliyor', color: '#5B8FB0', art: 'street|CİHANGİR|rain', loc: 'Cihangir', likes: '214', caption: '01:52. arda is saying "clear skies tonight, the moon right over galata" 😂 mate its pouring in cihangir, rain hammering the window. is this a recording or what', time: '2h ago', ev: 'moon_post', comments: [['gecekusu_34', 'i heard it too. tonight is different'], ['lale.k', 'raining in beyoğlu too 🌧️'], ['nehir.dinliyor', 'still a lovely voice 🖤']] },
    { user: 'novafm', color: '#3A6EA5', art: 'party|NOVA FM · COMING SOON|night', loc: 'Maslak', likes: '3,880', caption: 'a new voice is coming at midnight. monday.', time: '1 day ago', comments: [['sevimkara', '👀'], ['baris.ses', '...']] },
    { user: 'cemural', color: '#2F4F6F', art: 'cafe|BEBEK · ad dinner|night', loc: 'Bebek', likes: '96', caption: 'new season, new partnerships 🥂', time: '5h ago', comments: [] },
  ],
  myGrid: ['office|ON AIR|night', 'street|İSTİKLAL|rain', 'room|records|night', 'group|GYP|night', 'portrait||night|#B03A48', 'cafe', 'street|GALATA|dusk', 'sea||night', 'party|10 YEARS|night'],
};

export const VOICE = {
  name: 'Backup block · rehearsal',
  date: '11 Nov 2027, 15:58',
  dur: 110,
  ev: 'voice_rehearsal',
  lines: [
    [2, '[studio silence, headphone hiss]', 'sfx'],
    [6, 'Sevim (control room): We\'re recording. Keep it general, no dates.', 'v1'],
    [12, 'Arda: It\'s twenty to two, Istanbul. If you can\'t sleep, I\'m here too.', 'v2'],
    [22, 'Arda: Clear skies tonight. The moon is right over Galata, I can see it from the window.', 'v2'],
    [33, 'Arda: Beyoğlu is quiet, the streets are bone dry, a cat is walking down Asmalımescit...', 'v2'],
    [45, '[song intro]', 'sfx'],
    [70, 'Arda: ...and that\'s us for tonight. Good night, Istanbul.', 'v2'],
    [80, 'Sevim (control room): Great, perfect. That works for any night.', 'v1'],
    [88, 'Arda: Why\'d you have me say "twenty to two"?', 'v2'],
    [95, 'Sevim (control room): If you\'re late on Friday, that\'s where we\'ll come in. Don\'t worry about it.', 'v1'],
    [105, '[recording stops]', 'sfx'],
  ],
};

export const VOICE_OTHERS = [["Jingle idea · whistling", "2 Nov 2027 · 03:10", 22], ["Mum's dolma recipe 😄", "24 Oct 2027 · 14:02", 140]];

export const NOTIF_HISTORY = [
  { app: 'Kare', who: 'gecekusu_34', text: 'shared a story', time: '02:12' },
  { app: 'Chat', who: 'Sevim', text: 'heading out, don\'t stay too late. lovely show 🖤', time: '02:06' },
  { app: 'Chat', who: 'Mum', text: 'good night son', time: '02:01' },
  { app: 'Kare', who: 'gecekusu_34 (message)', text: 'why are you talking about the moon on air. its raining. youre not there are you', time: '01:54', ev: 'tuna_dm' },
  { app: 'Kare', who: 'nehir.dinliyor', text: 'tagged you in a post', time: '01:52' },
  { app: 'Kare', who: 'gecekusu_34 (message)', text: 'waiting for you outside 🌙', time: '01:47' },
  { app: 'Phone', who: '0532 400 77 07', text: 'Missed call', time: '01:43' },
  { app: 'Chat', who: 'Barış 🎚️', text: 'sevim sent me home early…', time: '01:33' },
  { app: 'Pera Archive', who: 'Security', text: 'New device signed in', time: '23:40' },
];

export const CLOUD = {
  name: 'Pera Archive',
  code: '271104',
  album: 'Midnight Post · November',
  members: 'You, Sevim Kara, Barış Gündoğdu',
  files: ['GYP_1113_0000.mp3', 'GYP_1113_0100.mp3', 'GYP_yedek_1111.wav', 'jenerik_v3.wav'],
  log: [
    { who: 'sevim.k', text: 'tried to permanently delete GYP_yedek_1111.wav. Denied: broadcast files are kept for 1 year.', time: '13 Nov 02:33', dev: 'MacBook · Kurtuluş', ev: 'archive_delete', alert: true },
    { who: 'Automation', text: 'closed the broadcast. Closing jingle: jenerik_v3.wav', time: '13 Nov 02:00', dev: 'Control room · Studio 2' },
    { who: 'sevim.k', text: 'put GYP_yedek_1111.wav on air (01:41:10 – 01:59:40).', time: '13 Nov 01:41', dev: 'Control room · Studio 2', ev: 'playout_log', alert: true },
    { who: 'System', text: 'Studio 1 microphone closed.', time: '13 Nov 01:40', dev: 'Studio 1' },
    { who: 'You', text: 'signed in from a new device (verification code).', time: '12 Nov 23:40', dev: 'Nova 8' },
    { who: 'You', text: 'uploaded GYP_yedek_1111.wav (19 min 30 s).', time: '11 Nov 16:22', dev: 'Studio 1' },
  ],
};

export const CONTACTS = [['Mum', '#C27C5B'], ['Barış 🎚️', '#4F9A8A'], ['Cem Ural', '#2F4F6F'], ['Leyla Aksoy · Nova', '#3A6EA5'], ['Mehmet (records)', '#8A6E4B'], ['Sevim', '#B03A48']];

export const PAIRS = [
  [['moon_post', 'voice_rehearsal'], "The words on air at 01:52 come from Thursday afternoon's rehearsal. 'Clear skies' on a rainy night."],
  [['playout_log', 'backup_request'], "Sevim asked for the backup block to be recorded, and Sevim put it on air at 01:41."],
  [['baris_msg', 'playout_log'], "Sevim sent Barış home at 01:30 and started the block at 01:41. She was alone in the building with Arda."],
  [['baris_alibi', 'baris_fight'], "Barış was hurt, but at 01:52 he was in Moda."],
];

export const TIMELINE = [
  ['13 Nov 01:40', 'Studio 1 microphone closes', false],
  ['13 Nov 02:00', 'The show closes with "good night, Istanbul"', true],
  ['13 Nov 02:58', 'The guard finds Arda in the record archive', false],
];

export const TIPS = {
  p_galata: "Thursday afternoon. Clear sky.",
  p_archive: "The Golden Microphone sits on the top shelf. Heavy, with a round base.",
  voice: "This was recorded on Thursday. What time does Arda say?",
  cloud: "Look at the gap between 01:40 and 01:41.",
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 35, text: "Radyo Pera night host Arda Sezgin found dead in the building after his show." },
  { id: 'sevim1', kind: 'msg', chat: 'sevim', after: 100, texts: ['arda', 'the police called. whats going on, nobody will tell me anything', 'who has your phone? whoever opened it please call me'] },
  { id: 'r_tuna', kind: 'radio', ev: 'tuna_story', text: "We picked up the man at the door: Tuna Aksoy. He's been following Arda for months. He's also the one who sent the guard upstairs. The prosecutor says 'that's our man'. What do you say?" },
  { id: 'annem1', kind: 'msg', chat: 'annem', read: 'annem', after: 170, texts: ['son', 'the police are at the door', 'son write something to me'] },
  { id: 'r_playout', kind: 'radio', ev: 'moon_post', text: "Sevim Kara's statement: 'I was at the control desk until the end, Arda was on the mic.' Thousands of people heard him. Don't bring me what they heard. Bring me what happened." },
  { id: 'sevim2', kind: 'msg', chat: 'sevim', ev: 'playout_log', afterEvent: 'sevim1', delay: 60, texts: ['someone opened the archive, i got a notification', 'those logs are technical, a non-broadcaster will misread them', 'please dont touch them'] },
];

export const ACCUSE = {
  who: [
    { id: 'sevim', label: 'Sevim Kara' },
    { id: 'cem', label: 'Cem Ural' },
    { id: 'baris', label: 'Barış Gündoğdu' },
    { id: 'tuna', label: 'Tuna Aksoy' },
    { id: 'accident', label: 'Nobody, the shelf fell' },
  ],
  why: [
    { id: 'show', label: 'He was taking the show to Nova and leaving her behind' },
    { id: 'contract', label: 'Non-compete and ad revenue' },
    { id: 'obsession', label: 'Obsession and rejection' },
    { id: 'betrayal', label: 'Leaving his friend without a job' },
  ],
  answer: { who: 'sevim', why: 'show' },
  claims: [
    { text: "I had no idea Arda was moving to Nova. If I'd known, we'd have sat down and talked. We worked together for eleven years.", ok: ['sevim_knew'], reply: "Cem told me, yes. An hour before the show. I didn't believe him. I wanted to hear it from Arda." },
    { text: "Arda was at the mic until two. Thousands of people heard him say 'good night, Istanbul'.", ok: ['moon_post', 'voice_rehearsal'], reply: "Listeners... they pick at everything. Maybe he got the weather wrong. ...A rehearsal? I'd forgotten there was a recording like that." },
    { text: "I didn't start that last segment. The automation rolls over on its own; I was just sitting at the control desk.", ok: ['playout_log'], reply: "Arda closed the mic, said he was tired. So I put the block on. It happens. Listeners don't notice." },
    { text: "Recording a backup block was Arda's idea. I never asked for a file like that.", ok: ['backup_request'], reply: "Just in case... A producer thinks of every case." },
    { text: "After the show I left, went home and went to sleep. I didn't touch the archive or any files.", ok: ['archive_delete'], reply: "Eleven years. I named it, I whistled the jingle, I built his sound. I wasn't a single line in that contract. I said come to the archive, let's talk. He said 'Sevim, Nova works with its own producers.' The award from the shelf was in my hand. Our award. ...Then I went back to the desk and closed the show. Good night, Istanbul." },
  ],
};

export const ENDING = {
  title: "Sevim Kara was taken into custody at her home in Kurtuluş at 08:15.",
  paras: [
    "They asked her why the backup block began with 'it's twenty to two'. 'Arda wanted it that way,' she said. When they played her the rehearsal, she went quiet.",
    "They had built Midnight Post together eleven years ago. She named it; she found the jingle. Her name wasn't in Nova's contract. On Monday Arda would sign, take the show and leave her behind.",
    "On Thursday she had him record the backup block. On Friday night she sent Barış home early; at 01:40, when Arda closed his mic, she put the block on air and called him up to the record archive. She hit him with the Golden Microphone, pulled the shelf down on top of him, went back to the desk and closed the show at two. Thousands heard Arda say 'good night, Istanbul'. By then he had been dead for twenty minutes.",
    "The next night at 00:00, FM 98.7 played nothing for twenty seconds. Then Barış put on an old recording: Arda's first show, 4 October 2016. \"If you can't sleep, I'm here too.\"",
  ],
  art: 'street|ASMALIMESCİT|rain', credit: 'Radyo Pera · FM 98.7',
  motive: "You had the right woman, but the wrong motive. Her lawyer called it 'a moment of rage, an old friendship'; the plan never made it into the file.",
  weak: "You couldn't break Sevim's lies. Thousands of witnesses heard Arda at two o'clock; her lawyer only had to keep saying so.",
  wrong: {
    cem: "Cem Ural was a menacing boss. But that night he was at dinner with advertisers in Bebek; the restaurant closed his bill at 02:24.",
    baris: "Barış was hurt, but he left the building at 01:30 and was in Moda by 01:52. He was also the first to understand why Sevim had sent him home early.",
    tuna: "Tuna Aksoy was a frightening fan and he waited at the door. But the door camera never showed him going in. He was the one who sent the guard upstairs.",
    accident: "The case was closed as 'the shelf fell'. Nova decided to relaunch the show with a new host. They called Sevim Kara to produce it.",
  },
};
