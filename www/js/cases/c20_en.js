// "Liman" (The Port): case data (Chapter 20, İzmir, Season 2 finale).

export const META = { title: 'The Port', place: 'Alsancak, İzmir', season: 2 };

export const CASE = {
  id: 20,
  fileNo: '2027/1022',
  owner: 'Hülya Tan',
  tagline: 'Customs officer Hülya Tan was found in the water at the port. A phone in her car, a table on the phone, two letters in the table.',
  briefing: [
    'Report: 22 October 2027, 06:10. Alsancak Port, Quay 3. A pilot boat crew reported a woman\'s body in the water.',
    'Hülya Tan, 46, customs inspector. Twenty-two years at this port. Her car is in the quay car park, key in the ignition, phone on the charger.',
    'The port operator says she "slipped while doing a night check". Three days ago Hülya had stopped a container on the red line.',
  ],
  radio: 'Last file of the season, and it\'s not like the others. Everyone at this port owes somebody. Whatever you find, tell me first. Nobody else.',
  phone: 'Found in her car in the quay car park, plugged into the charger. 31% battery. Locked with a six-digit PIN.',
  pinHints: ['Six digits. The note in the case says "last file".', 'The digits of the container number, without the check digit after the dash: 774120.'],
  date: 'Friday, 22 October', dateShort: 'Fri 22 Oct', clock: '07:15', battery: 31,
  rain: false, wifi: 'Hulya_Corolla', device: 'Nova 8',
  weather: { temp: '14°', place: 'İzmir, windy', city: 'İzmir', now: 'Partly cloudy · Feels like 11°', desc: 'Northerly wind until noon', note: 'Last night: northerly at 45 km/h, 1.5 m waves in the bay. Half the lighting on Quay 3 is off after 22:00.' },
  map: { street: 'Atatürk Cd.', water: 'Gulf of İzmir' },
  lock: [
    ['Tülin (4)', 'abla please', '06:45'],
    ['Ozan 💙 (2)', 'mum pick up dad says something', '07:10'],
    ['0532 400 77 07', 'Don\'t talk.', '22:03', 'sms'],
    ['Av. Sedat Kaya', 'Re: my client Karaca Lojistik A.Ş.', '16:40', 'mail'],
  ],
  question: 'Who is responsible for Hülya Tan\'s death?',
  room: 'Interview room · İzmir Police HQ · 13:00',
  victim: {
    name: 'Hülya Tan', age: 46, job: 'Customs inspector, Alsancak',
    facts: [
      ['Post', 'Alsancak Customs Directorate, inspector, 22 years'],
      ['Found', '22 October 06:10, Alsancak Port, Quay 3, in the water'],
      ['Last file', 'The container she held on the red line: MSKU 774120-3'],
      ['Inside the case', 'A folded slip of paper, addressed to Tülin: "changed my passcode. the last file. no check digit."'],
    ],
    coroner: 'Time of death between 22:50 and 23:40. Drowning. Finger-shaped bruises on both upper arms: someone held her hard, from the front. Her wristwatch stopped in the water at 23:07.',
    lockType: 'pin',
    pin: '774120',
  },
  suspects: [
    { id: 'cem', name: 'Cem Tan', role: 'Ex-husband', note: 'There\'s an alimony case going on. Last night he wrote "you\'ll regret it".', color: '#5B7CC9' },
    { id: 'tulin', name: 'Tülin Akgün', role: 'Accountant at Karaca Lojistik', note: 'She\'s the one who told Hülya "don\'t go to the port tonight". How she knew is unclear.', color: '#C9961B' },
    { id: 'selim', name: 'Selim Ok', role: 'Shift colleague, customs officer', note: 'On duty at the port that night. Told Hülya "don\'t blow this up, we\'ll all burn".', color: '#6F7A66' },
    { id: 'orhan', name: 'Orhan Karaca', role: 'Owner of Karaca Lojistik', note: 'The stopped container belongs to his company. Says he was at his summer house in Çeşme that night.', color: '#8A5A80' },
  ],
};

export const EVIDENCE = {
  cem_threat:     { title: 'Cem: "drop the case or you\'ll regret it"', time: '21 Oct 19:12', note: 'An alimony fight. Ugly, but proves nothing on its own.', app: 'Chat' },
  cem_alibi:      { title: 'Ozan: "dad fell asleep on the sofa, hes snoring"', time: '21 Oct 23:15', note: 'Cem was in Bornova that night, watching the match with his son.', app: 'Chat', alibi: 'cem' },
  tulin_warning:  { title: 'Tülin: "don\'t go to the port tonight abla"', time: '21 Oct 18:02', note: 'Tülin knew something. Either she was trying to protect Hülya, or...', app: 'Chat' },
  tulin_find:     { title: 'Tülin\'s location: Bostanlı, Karşıyaka', time: '21 Oct 22:00', note: 'Tülin was sharing her location with Hülya. All night on the other side of the bay.', app: 'Find', alibi: 'tulin' },
  selim_plea:     { title: 'Selim: "don\'t blow this up, we\'ll all burn"', time: '21 Oct 17:21', note: 'Selim appears in the table as "Shift A". Hülya\'s report would have burned him too.', app: 'Chat' },
  selim_scan:     { title: 'Scan report: S. Ok at the X-ray 22:41 – 23:22', time: '21 Oct 23:45', note: 'At the time of death Selim was in the X-ray booth at Gate 1. And MSKU 774120-3 was never scanned.', app: 'Mail', alibi: 'selim' },
  ledger:         { title: 'Payment table: "R.D. 250"', time: '19 Oct 23:10', note: 'Karaca Lojistik\'s October payments: the shift, security, "S.K. legal" and the biggest share of all, "R.D.".', app: 'Gallery', key: true },
  manifest_mail:  { title: 'Declaration: "ceramic tiles, 18,000 kg"', time: '20 Oct 09:40', note: 'The cargo Karaca Lojistik declared.', app: 'Mail' },
  kantar:         { title: 'Weighbridge ticket: gross 24,620 kg', time: '20 Oct 14:12', note: 'The container is 6.6 tonnes heavier than declared. There\'s something besides ceramics inside.', app: 'Gallery', key: true },
  sedat_mail:     { title: 'Av. Sedat Kaya: "don\'t think this file is bigger than it is"', time: '20 Oct 16:40', note: 'A threat in formal language, from Orhan\'s lawyer.', app: 'Mail', key: true },
  bribe_deleted:  { title: 'Deleted messages: "is 200 enough hülya hanım"', time: '20 Oct 21:12', note: 'Orhan Karaca offered a bribe, mentioned her son, then deleted it.', app: 'Settings', key: true },
  gate_log:       { title: 'Gate screen: 35 KRC 35 entered at 22:31', time: '21 Oct 22:35', note: 'A photo Hülya took. The car of Orhan, who says "I\'m in Çeşme", enters the port at 22:31.', app: 'Gallery', key: true },
  last_msg:       { title: 'Hülya: "orhan is at quay 3, going to talk to him"', time: '21 Oct 22:58', note: 'Hülya\'s last message. She left her phone in the car.', app: 'Chat', key: true },
  report_draft:   { title: 'Note: to the Inspection Board, Monday 09:00', time: '21 Oct 20:30', note: 'Hülya was taking everything to the inspectors on Monday: weighbridge, declaration, table.', app: 'Notes', key: true },
  dashcam:        { title: 'Dashcam: two figures on Quay 3', time: '21 Oct 23:04', note: 'Saved on motion. White car 35 KRC 35; two people at the edge. Her watch stops three minutes later.', app: 'Gallery', key: true },
  unknown_number: { title: '0532 400 77 07: "Don\'t talk."', time: '21 Oct 22:03', note: 'An unregistered number. Calls first, then writes three words.', app: 'Messages' },
  cloud_leak:     { title: 'Cloud: the table was opened from the Karaca Lojistik network', time: '21 Oct 21:47', note: 'The share link was opened from the company network. Orhan knew what Hülya had.', app: 'Bulut Belge' },
};

export const HINTS = [
  'The passcode is six digits. Put the note in the case together with the "Last file" line.',
  'Compare the declaration in Mail with the weighbridge ticket in the Gallery.',
  'That night Hülya photographed a screen at the port. Look at the gate log.',
  'Read the chat with Tülin to the end. What time is the last message?',
  'Bulut Belge asks for a code; check the texts. Read the log line by line.',
  'There are two deleted messages in the chat with Orhan Karaca. Settings > Notifications.',
  'Hülya had a dashcam in her car. Its frames land in the Gallery; check the times.',
];

export const CHATS = [
  {
    id: 'tulin', name: 'Tülin', initials: 'T', color: '#C9961B', last: '06:45', unread: 4,
    status: 'last seen 06:46',
    days: [
      { day: '19 October', msgs: [
        ['them', 'uploaded it. nobody can see this abla', '23:11'],
        ['me', 'who is r.d. tülin', '23:15'],
        ['them', 'i dont know. orhan bey never says the name. he always fills in that line himself', '23:17'],
        ['them', 'its always the biggest envelope', '23:17'],
      ]},
      { day: '21 October', msgs: [
        ['them', 'dont go to the port tonight abla', '18:02', { ev: 'tulin_warning' }],
        ['them', 'orhan bey suspects something. he called me into his office at lunch and looked at my computer', '18:03'],
        ['me', 'did you tell him anything', '18:05'],
        ['them', 'no i swear', '18:05'],
        ['them', 'i turned on location sharing with you. so you know if something happens', '18:10'],
        ['me', 'orhan just came into the port. he said he was "in çeşme"', '22:36'],
        ['them', 'abla please get out of there', '22:37'],
        ['me', 'orhan is at quay 3. going to talk to him. phone stays in the car charging, if im not back in an hour call', '22:58', { ev: 'last_msg' }],
        ['me', 'Missed voice call', '23:14', { sys: true }],
        ['them', 'abla??', '23:59'],
      ]},
      { day: '22 October', msgs: [
        ['them', 'i left the folder im sorry im so scared', '00:12'],
        ['me', 'Missed voice call', '00:30', { sys: true }],
        ['them', 'abla please', '06:45'],
      ]},
    ],
  },
  {
    id: 'orhan', name: 'Orhan Karaca', initials: 'OK', color: '#8A5A80', last: '23:34', unread: 1,
    status: 'last seen 23:35',
    days: [
      { day: '20 October', msgs: [
        ['them', 'Good evening Hülya Hanım. Orhan Karaca. I got your number from a friend.', '21:10'],
        ['them', 'This message was deleted', '21:12', { deleted: true }],
        ['them', 'This message was deleted', '21:13', { deleted: true }],
        ['me', 'Do not write to me on this number again. A report is a report.', '21:30'],
      ]},
      { day: '21 October', msgs: [
        ['me', 'I hear your container is being loaded onto a ship tonight. A container on the red line. Are you aware of that?', '22:12'],
        ['them', 'I\'m in Çeşme, Hülya Hanım. Let\'s discuss port matters on Monday.', '22:20'],
        ['them', 'Let\'s meet at the office on Monday. Good night.', '23:34'],
      ]},
    ],
  },
  {
    id: 'ozan', name: 'Ozan 💙', initials: 'O', color: '#3F7FBF', last: '07:10', unread: 2,
    status: 'last seen 07:11',
    days: [
      { day: '21 October', msgs: [
        ['me', 'go to your dad\'s tonight, i\'ll be late. eat your dinner', '18:20'],
        ['them', 'k', '18:41'],
        ['them', 'mum im at dads watching the match', '22:40'],
        ['them', 'dad fell asleep on the sofa again 😂 hes snoring', '23:15', { ev: 'cem_alibi' }],
        ['them', 'when are u coming tmrw', '23:16'],
      ]},
      { day: '22 October', msgs: [
        ['them', 'mum?', '07:02'],
        ['them', 'mum pick up dad says something, the police called', '07:10'],
      ]},
    ],
  },
  {
    id: 'cem', name: 'Cem', initials: 'C', color: '#5B7CC9', last: '19:20', unread: 0,
    status: 'last seen 07:05',
    days: [
      { day: '21 October', msgs: [
        ['them', 'got your lawyers letter. so youre raising the alimony', '19:05'],
        ['me', 'ozan has his prep school cem. its his exam year', '19:08'],
        ['them', 'drop the case or this wont go well hülya. youll regret it', '19:12', { ev: 'cem_threat' }],
        ['me', 'ozan is with you tonight, dont forget', '19:15'],
        ['them', 'i know. theres a match anyway', '19:20'],
      ]},
    ],
  },
  {
    id: 'selim', name: 'Selim Ok', initials: 'SO', color: '#6F7A66', last: '06:50', unread: 2,
    status: 'last seen 06:51',
    days: [
      { day: '21 October', msgs: [
        ['them', 'abla dont blow this up', '17:20'],
        ['them', 'we\'ll all burn. i have two kids too', '17:21', { ev: 'selim_plea' }],
        ['me', 'selim you know youre in that table right', '17:30'],
        ['them', 'i know. thats why im saying it', '17:31'],
        ['them', 'abla scanning\'s done. your container never came up in the queue. they pulled it off the quay', '23:52'],
      ]},
      { day: '22 October', msgs: [
        ['them', 'abla theres police on quay 3. where are you', '06:50'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Ozan 💙', type: 'missed', time: '07:03', day: 'Today' },
  { name: 'Tülin', type: 'missed', time: '00:30', day: 'Today' },
  { name: 'Tülin', type: 'missed', time: '23:14', day: 'Yesterday' },
  { name: '0532 400 77 07', type: 'missed', time: '21:58', day: 'Yesterday' },
  { name: 'Cem', type: 'in', time: '19:22', day: 'Yesterday', dur: 'declined' },
  { name: 'Ozan 💙', type: 'out', time: '18:18', day: 'Yesterday', dur: '2 min' },
  { name: 'Orhan Karaca', type: 'missed', time: '21:05', day: '20 Oct' },
];

export const MAILS = [
  {
    id: 'm1', from: 'Port Scanning System', addr: 'tarama@alsancak-gumruk.gov.tr', subject: 'Scan report · shift summary 21.10', time: '23:45', date: '21 Oct', unread: true, ev: 'selim_scan',
    body: [
      'Gate 1 X-ray · operator S. OK',
      '22:41 TGHU 551209-8 · 22:55 CMAU 310476-1 · 23:09 MSCU 882305-0 · 23:22 TCKU 190554-2',
      'MSKU 774120-3 · status: RED LINE · NOT SCANNED. Location: Quay 3. The loading order entered at 22:05 was withdrawn from the system at 23:30.',
    ],
  },
  {
    id: 'm2', from: 'Av. Sedat Kaya', addr: 'sedat.kaya@kayahukuk.av.tr', subject: 'Re: my client Karaca Lojistik A.Ş.', time: '16:40', date: '20 Oct', unread: false, ev: 'sedat_mail',
    body: [
      'Dear Ms Hülya Tan,',
      'I hereby inform you that the report you filed on container MSKU 774120-3 is procedurally improper and damages my client\'s commercial reputation.',
      'Should you fail to withdraw it, we will file a criminal complaint against you for abuse of office.',
      'Allow me to add a personal piece of advice: don\'t think this file is bigger than one civil servant can carry.',
      'Av. Sedat Kaya\nKaya Law · Istanbul',
    ],
  },
  {
    id: 'm3', from: 'Customs System', addr: 'bildirim@alsancak-gumruk.gov.tr', subject: 'Declaration summary · MSKU 774120-3', time: '09:40', date: '20 Oct', unread: false, ev: 'manifest_mail',
    body: [
      'Declarant: Karaca Lojistik A.Ş.',
      'Goods: ceramic floor tiles, 22 pallets',
      'Declared gross weight: 18,000 kg',
      'Arrived on: MV Ayla Star · Inspection: RED LINE (officer H. Tan)',
    ],
  },
  {
    id: 'm4', from: 'Port Operator', addr: 'operasyon@alsancakliman.com.tr', subject: 'Loading order · MSKU 774120-3', time: '22:05', date: '21 Oct', unread: false,
    body: [
      'A loading order has been entered for MSKU 774120-3. Vessel: MV Ayla Star, departs 22.10.2027 05:00.',
      'Warning: the container has not received inspection clearance.',
    ],
  },
  {
    id: 'm5', from: 'Ministry of Trade Inspection Board', addr: 'randevu@ticaret.gov.tr', subject: 'Your meeting request', time: '11:20', date: '21 Oct', unread: false,
    body: ['Dear Ms Hülya Tan, your meeting request has been approved for Monday 25.10.2027 at 09:00. Please bring the originals of your documents.'],
  },
];

export const SMS = [
  { from: '0532 400 77 07', text: 'Don\'t talk.', time: '21 Oct 22:03' },
  { from: 'BulutBelge', text: 'Your verification code: 519026', time: '21 Oct 20:28' },
  { from: 'Bank', text: 'Card payment of 1,850.00 TL: KÜLTÜR DERSHANESİ BORNOVA', time: '18 Oct' },
];

export const NOTES = [
  { id: 'n1', title: 'for the inspectors', date: '21 Oct 20:30', ev: 'report_draft', body: 'monday 09:00 inspection board\n- MSKU 774120-3: declared 18,000, weighbridge 24,620. where do 6.6 tonnes come from?\n- sedat kaya\'s email (print it)\n- october table: shift A, security, S.K., R.D.\n- i won\'t give selim\'s name. let him come himself\n- don\'t tell ozan. not yet' },
  { id: 'n2', title: 'table', date: '19 Oct 23:20', ev: 'ledger', body: 'october (from tülin\'s photo)\nshift A ......... 40\nport security ... 25\nS.K. legal ..... 120\nR.D. ........... 250 ✓\n\nwho is R.D.? who gets more money than orhan himself?' },
  { id: 'n3', title: 'ozan', date: '2 Oct', body: 'prep school instalment on the 18th\nparents\' evening 7 november\nmaths good, literature a disaster 😅' },
];

export const PHOTOS = [
  { id: 'p_dash2', art: 'blur|quay 3 · two figures at the edge · white car|night|#E8E8E8', date: '21 Oct 2027', time: '23:04', file: 'DASH_20271021_230412.jpg', cam: 'Dashcam (Wi-Fi) · front · motion detected', size: '0.8 MB', loc: 'Alsancak Port, Quay 3 car park', ev: 'dashcam' },
  { id: 'p_dash1', art: 'car|35 KRC 35|night|#F2F2F2', date: '21 Oct 2027', time: '22:59', file: 'DASH_20271021_225931.jpg', cam: 'Dashcam (Wi-Fi) · front · motion detected', size: '0.8 MB', loc: 'Alsancak Port, Quay 3 car park', ev: 'dashcam' },
  { id: 'p_gate', art: 'screenshot|GATE 2 · ENTRY · 35 KRC 35 · KARACA LOJ. · 22:31', date: '21 Oct 2027', time: '22:35', file: 'IMG_20271021_223502.jpg', cam: 'Rear camera', size: '2.4 MB', loc: 'Alsancak Port, Gate 2 security booth', ev: 'gate_log' },
  { id: 'p_ledger', art: 'doc|OCTOBER PAYMENTS · Shift A 40 · Security 25 · S.K. 120 · R.D. 250', date: '19 Oct 2027', time: '23:10', file: 'ekim_odemeler.jpg', cam: 'Saved from Bulut Belge · sent by Tülin Akgün', size: '1.1 MB', loc: '—', ev: 'ledger' },
  { id: 'p_kantar', art: 'receipt|ALSANCAK PORT WEIGHBRIDGE · MSKU 774120-3 · GROSS 24,620 KG · 20.10.2027 14:12', date: '20 Oct 2027', time: '14:14', file: 'IMG_20271020_141402.jpg', cam: 'Rear camera', size: '1.9 MB', loc: 'Alsancak Port, weighbridge', ev: 'kantar' },
  { id: 'p_ship', art: 'boat|MV AYLA STAR|dusk', date: '20 Oct 2027', time: '18:02', file: 'IMG_20271020_180244.jpg', cam: 'Rear camera', size: '3.0 MB', loc: 'Alsancak Port' },
  { id: 'p_port', art: 'sea|Alsancak · Quay 3|dusk', date: '14 Oct 2027', time: '18:31', file: 'IMG_20271014_183100.jpg', cam: 'Rear camera', size: '3.2 MB', loc: 'Alsancak Port' },
  { id: 'p_ozan', art: 'portrait|ozan · 17th birthday|day|#3F7FBF', date: '6 May 2027', time: '19:40', file: 'IMG_20270506_194012.jpg', cam: 'Rear camera · Portrait', size: '2.7 MB', loc: 'Bornova' },
];

export const CONTACTS = [['Ozan 💙', '#3F7FBF'], ['Tülin', '#C9961B'], ['Selim Ok', '#6F7A66'], ['Cem', '#5B7CC9'], ['Orhan Karaca', '#8A5A80'], ['The Director', '#7E6B4F']];

export const FIND = [
  { name: 'Tülin Akgün', color: '#C9961B', place: 'Bostanlı, Karşıyaka', time: 'Now · here since 22:00 yesterday', status: 'Sharing', x: 0.3, y: 0.22, ev: 'tulin_find' },
  { name: 'Ozan', color: '#3F7FBF', place: 'Bornova', time: 'Now', status: 'Sharing', x: 0.86, y: 0.7 },
];

export const CLOUD = {
  name: 'Bulut Belge',
  code: '519026',
  album: 'File K',
  members: 'You, Tülin Akgün',
  files: ['ekim_odemeler.jpg', 'kantar_MSKU774120.pdf', 'beyanname_MSKU774120.pdf', 'teftis_taslak.docx'],
  log: [
    { who: 'Tülin Akgün', text: 'Left the folder.', time: '22 Oct 00:12', dev: 'iPhone · Karşıyaka' },
    { who: 'Unknown device', text: 'Opened and downloaded ekim_odemeler.jpg via the share link.', time: '21 Oct 21:47', dev: 'Windows · Karaca Lojistik A.Ş. network', ev: 'cloud_leak', alert: true },
    { who: 'You', text: 'Uploaded teftis_taslak.docx.', time: '21 Oct 20:31', dev: 'Nova 8' },
    { who: 'You', text: 'Logged in from a new device (with verification code).', time: '21 Oct 20:28', dev: 'Nova 8' },
    { who: 'Tülin Akgün', text: 'Created a public share link for ekim_odemeler.jpg.', time: '21 Oct 12:40', dev: 'Windows · Karaca Lojistik A.Ş. network' },
    { who: 'You', text: 'Uploaded kantar_MSKU774120.pdf and beyanname_MSKU774120.pdf.', time: '20 Oct 15:02', dev: 'Nova 8' },
    { who: 'Tülin Akgün', text: 'Uploaded ekim_odemeler.jpg.', time: '19 Oct 23:10', dev: 'iPhone · Karşıyaka' },
  ],
};

export const NOTIF_HISTORY = [
  { app: 'Chat', who: 'Ozan 💙', text: 'mum pick up dad says something, the police called', time: '07:10' },
  { app: 'Chat', who: 'Selim Ok', text: 'abla theres police on quay 3…', time: '06:50' },
  { app: 'Bulut Belge', who: 'File K', text: 'Tülin Akgün left the folder', time: '00:12' },
  { app: 'Chat', who: 'Selim Ok', text: 'abla scanning\'s done…', time: '23:52' },
  { app: 'Chat', who: 'Orhan Karaca', text: 'Let\'s meet at the office on Monday. Good night.', time: '23:34' },
  { app: 'Chat', who: 'Ozan 💙', text: 'dad fell asleep on the sofa again 😂', time: '23:15' },
  { app: 'Chat', who: 'Tülin', text: 'abla please get out of there', time: '22:37' },
  { app: 'Chat', who: 'Orhan Karaca', text: 'I\'m in Çeşme, Hülya Hanım…', time: '22:20' },
  { app: 'Messages', who: '0532 400 77 07', text: 'Don\'t talk.', time: '22:03', key: true, ev: 'unknown_number' },
  { app: 'Phone', who: '0532 400 77 07', text: 'Missed call', time: '21:58' },
  { app: 'Bulut Belge', who: 'File K', text: 'Your link was opened from an unknown device', time: '21:47' },
  { app: 'Chat', who: 'Orhan Karaca', text: 'think it over until tomorrow evening. i hear your son is getting ready for university, good luck to him', time: 'Wed 21:13', key: true, ev: 'bribe_deleted' },
  { app: 'Chat', who: 'Orhan Karaca', text: 'is 200 enough hülya hanım. cash. nobody will know', time: 'Wed 21:12', key: true, ev: 'bribe_deleted' },
];

export const PAIRS = [
  [['gate_log', 'last_msg'], 'Orhan, who says "I\'m in Çeşme", is at the port at 22:31. At 22:58 Hülya sees him on Quay 3.'],
  [['kantar', 'manifest_mail'], 'Declared 18,000 kg, weighbridge 24,620 kg. A 6.6-tonne gap.'],
  [['ledger', 'cloud_leak'], 'The table was opened from the Karaca Lojistik network at 21:47. Orhan knew what Hülya had.'],
  [['dashcam', 'gate_log'], 'The white car on the quay is the one that came through Gate 2 at 22:31: 35 KRC 35.'],
  [['selim_scan', 'selim_plea'], 'Selim is in the table, but he was in the X-ray booth from 22:41 to 23:22.'],
];

export const TIMELINE = [
  ['21 Oct 22:50', 'Coroner: time of death 22:50 – 23:40', true],
  ['21 Oct 23:07', 'Hülya\'s wristwatch stops in the water', true],
  ['22 Oct 06:10', 'The pilot boat crew finds the body', false],
];

export const TIPS = {
  p_dash2: 'The dashcam saves a frame when it detects motion. Check the time, then remember the wristwatch in the coroner\'s report.',
  p_ledger: 'Look at the initials. You might know one of them.',
  p_gate: 'Hülya photographed a security screen. A plate and a time.',
  cloud: '21:47: an unknown device. On which network?',
  notif: 'Orhan Karaca\'s messages, deleted two days ago. And a two-word text.',
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 40, title: 'News', text: 'Customs officer found dead in the water at Alsancak Port. Port operator: "A tragic accident."' },
  { id: 'tulin1', kind: 'msg', chat: 'tulin', after: 100, texts: ['who opened her phone', 'this is tülin. abla wrote the passcode on a slip in case something happened to her', 'please dont delete the folder. there\'s no other copy of that table'] },
  { id: 'r_unknown', kind: 'radio', ev: 'unknown_number', text: '0532 400 77 07. I\'ve seen that number before: in the Selda Yurt file. Unregistered, no owner. Write it down. Don\'t tell anyone.' },
  { id: 'r_sedat', kind: 'radio', ev: 'sedat_mail', text: 'Sedat Kaya. Him again. The most expensive defence lawyer in Istanbul, writing letters to a customs officer in İzmir. Paid with whose money?' },
  { id: 'orhan1', kind: 'msg', chat: 'orhan', ev: 'gate_log', texts: ['I don\'t know who is using this phone.', 'These messages are private commercial correspondence. My lawyer Sedat Kaya will be in touch with you.'] },
  { id: 'r_alibi', kind: 'radio', ev: 'selim_scan', text: 'Selim Ok\'s scan logs check out: he was in the X-ray booth from 22:41 to 23:22. He may have taken envelopes, but he wasn\'t on the quay that night.' },
];

export const ACCUSE = {
  who: [
    { id: 'cem', label: 'Cem Tan' },
    { id: 'tulin', label: 'Tülin Akgün' },
    { id: 'selim', label: 'Selim Ok' },
    { id: 'orhan', label: 'Orhan Karaca' },
    { id: 'accident', label: 'Nobody, an accident on the quay' },
  ],
  why: [
    { id: 'alimony', label: 'A fight over alimony and custody' },
    { id: 'exposure', label: 'Their own name in the table coming out' },
    { id: 'smuggling', label: 'The smuggling and the bribery network coming out' },
  ],
  answer: { who: 'orhan', why: 'smuggling' },
  claims: [
    { text: 'I was in Çeşme that night, at the summer house. I never came to the port.', ok: ['gate_log', 'last_msg'], reply: 'The company has business at the port, at night too. I may have come through the gate. I didn\'t see Hülya Hanım.' },
    { text: 'I had nothing personal against Hülya Hanım. My lawyer\'s letter is procedure, that\'s all.', ok: ['bribe_deleted'], reply: 'It was an offer. In business we call it an incentive. I deleted it because it could be misunderstood.' },
    { text: 'There are ceramics in that container. The declaration is right there: eighteen tonnes.', ok: ['kantar', 'selim_scan'], reply: 'Weighbridges are off sometimes. If the container wasn\'t scanned, is that my fault?' },
    { text: 'This so-called payment table is made up. There\'s no such ledger at my company.', ok: ['ledger', 'cloud_leak'], reply: 'I won\'t say a single word about that table until my lawyer Sedat Bey is here. And don\'t ask me whose initials those are. If you knew, you wouldn\'t ask either.' },
    { text: 'If she went down to the quay, she went on her own. She slipped in the dark. I wasn\'t with her.', ok: ['dashcam'], reply: '...I wanted her bag, the papers. She wouldn\'t give them to me. I grabbed her arms, shook her. The concrete ended behind her. She fell. She didn\'t even scream. I got in the car and left.' },
  ],
};

export const ENDING = {
  title: 'Orhan Karaca was arrested at 16:30.',
  paras: [
    'His lawyer Sedat Kaya came on the first flight from Istanbul and waited outside the interview room. After the last question, Orhan didn\'t even look at him.',
    'Under the ceramic tiles in the container were six tonnes of undeclared cargo. On the quay, Hülya told Orhan she was going to the inspectors on Monday. Orhan wanted the papers in her bag; Hülya wouldn\'t hand them over. At 23:07 her watch stopped.',
    'There was only one record from that night on Orhan\'s phone: a message sent at 23:24 to 0532 400 77 07. One word: "Done."',
    'On Monday at 09:00, Tülin was at the door of the Inspection Board with Hülya\'s file. That evening, before closing the case, Komiser Aylin looked at the photo of the table for a long time. "S.K. we know," she said. "So who is this R.D.?"',
  ],
  art: 'sea|ALSANCAK · QUAY 3|dusk', credit: 'Hülya Tan · 1981 – 2027',
  motive: 'You were right to suspect Orhan, but you got the motive wrong. Sedat Kaya tore it apart in an hour.',
  weak: 'You couldn\'t break the lies in Orhan\'s statement. Sedat Kaya had him out before dinner. The table was struck from the file as "of no evidentiary value".',
  wrong: {
    cem: 'Cem was taken into custody. But he was at home in Bornova watching the match with his son; Ozan had written that his dad fell asleep on the sofa. That night Ozan lost his mother and found out his father was in a cell.',
    tulin: 'Tülin was taken into custody. But she was in Karşıyaka all night, sharing her location with Hülya. Opening the link from her work computer was a mistake, and that mistake tipped Orhan off. Tülin will never forgive herself.',
    selim: 'Selim\'s name was in the table and he\'ll be tried for that separately. But at the time of death he was in the X-ray booth at Gate 1; the logs held up minute by minute.',
    accident: 'The file was closed as a workplace accident. A week later MV Ayla Star sailed with the same container.',
  },
};
