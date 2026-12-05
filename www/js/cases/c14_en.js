// "Balloon": case data (Chapter 14, season 2).

export const META = { title: 'Balloon', place: 'Göreme, Nevşehir', season: 2 };

export const CASE = {
  id: 14,
  fileNo: '2027/0116',
  owner: 'Emre Kurt',
  tagline: "Emre Kurt's balloon came down on a clear morning. All sixteen passengers survived. The pilot didn't.",
  briefing: [
    "16 January, 07:11. Göreme, Güvercinlik Valley. Clear sky, barely a breath of wind.",
    "Kurt Balloons pilot Emre Kurt, 39. His balloon hit the valley slope hard. The passengers are hurt but alive; Emre died on impact.",
    "Everyone is calling it a technical failure. But the seal on the main valve is cracked, and there's a tender in four days.",
  ],
  radio: "I hope we didn't drive all the way to Nevşehir for nothing. Civil Aviation files its report by noon; if they say equipment failure, the case closes. Open the phone. Whatever you find goes in the file.",
  phone: "Found inside the basket, in the pocket of the pilot's jacket. Scratched screen, 41% battery. Locked with a four-digit PIN.",
  pinHints: ["Not the licence number. Emre tied his phone to the thing he loved most: the thing that carries his daughter's name.", "The digits of the balloon's registration: TC-BKD 1907."],
  date: 'Saturday, 16 January', dateShort: 'Sat 16 Jan', clock: '09:35', battery: 41,
  rain: false, wifi: 'KurtBalon_Hangar', device: 'Nova 8',
  weather: { temp: '-3°', place: 'Göreme, clear', city: 'Göreme', now: 'Clear · Feels like -7°', desc: 'Clear all day, light wind', note: "This morning 06:00 – 08:00: surface wind 3–5 knots, clear sky. Regional flight flag GREEN. A perfect morning for ballooning." },
  map: { street: 'Uzundere Yolu', water: 'Kızılırmak' },
  lock: [
    ['Kurt Balloons Crew (14)', 'Yusuf: abi answer me', '07:14'],
    ['Gül', 'emre are you ok? the news is saying balloon', '08:02'],
    ['Gül', 'Missed call (3)', '08:11', 'phone'],
    ['KaleSecurity', 'Hangar alarm disarmed.', '04:41', 'sms'],
  ],
  question: "Who is responsible for Emre Kurt's death?",
  room: 'Interview room · Nevşehir Police · 14:20',
  victim: {
    name: 'Emre Kurt', age: 39, job: 'Hot-air balloon pilot, co-owner of Kurt Balloons',
    facts: [
      ['Address', 'Aydınlı Mah. Uzundere Sk. No:9, Göreme'],
      ['Found', '16 January 07:11, Güvercinlik Valley, inside the basket'],
      ['Pilot licence', 'SHGM BL-0417 · since 2014, 3,100 hours'],
      ['Family', 'Wife Gül, daughter Defne (7).'],
      ['His balloon', '"Defne". Registration painted on all four sides of the basket: TC-BKD 1907.'],
    ],
    reportTitle: 'Preliminary scene report',
    coroner: "Death around 07:11, when the basket struck the slope. Rope burn on his right palm from the burner line: he kept pulling the main valve until the very end. The red seal paint on both main burner valves is cracked.",
    lockType: 'pin',
    pin: '1907',
  },
  suspects: [
    { id: 'volkan', name: 'Volkan Ateş', role: 'Technician, Kurt Balloons', note: 'Says he checked the balloon one last time last night and sealed the valves. Was one of the first to carry the injured after the crash.', color: '#C96A3B' },
    { id: 'cem', name: 'Cem Arslan', role: 'Owner of Peri Balloons', note: "Emre's biggest rival in Wednesday's launch-site tender. Last week he texted Emre \"you'll regret it\".", color: '#7A4FB5' },
    { id: 'harun', name: 'Harun Yıldırım', role: "Emre's business partner", note: 'Owns 40% of the company. Was against entering the tender and wanted to sell to a hotel group. His first call after the crash was to the insurer.', color: '#5E7F6A' },
  ],
};

export const EVIDENCE = {
  cem_threat:    { title: 'Cem: "stay out of the tender emre, youll regret it"', time: '12 Jan 19:40', note: 'Sounds like an open threat. But Cem has been in Istanbul all week.', app: 'Chat' },
  cem_alibi:     { title: "Cem's story: TÜYAP, 05:20", time: '16 Jan 05:20', note: 'When the hangar alarm went off, Cem was 700 km away, setting up a stand at the tourism fair in Istanbul.', app: 'Kare', alibi: 'cem' },
  harun_fight:   { title: 'Harun: "im not signing this tender"', time: '14 Jan 18:12', note: 'The partners were fighting over the tender. Harun wants to sell the company.', app: 'Chat' },
  harun_alibi:   { title: "Harun's story: Kayseri Airport, 04:47", time: '16 Jan 04:47', note: 'When the alarm was disarmed, Harun was 80 km away at Erkilet, meeting a German group.', app: 'Kare', alibi: 'harun' },
  tender_mail:   { title: 'Tender terms: "companies with an accident record are excluded"', time: '11 Jan 11:20', note: 'The launch-site tender on 20 January. Any company with an accident in the last 12 months is excluded. One accident knocks Kurt Balloons out.', app: 'Mail', key: true },
  preflight_doc: { title: 'Pre-flight checklist, signed by Volkan', time: '15 Jan 22:05', note: 'At 22:05 last night both main valves were intact and sealed with red paint.', app: 'Gallery', key: true },
  alarm_sms:     { title: 'Alarm log: 04:41, user 3 · Volkan A.', time: '16 Jan 04:41', note: "Someone was in the hangar between 04:41 and 05:06. The alarm was disarmed and re-armed with Volkan's code.", app: 'Mail', key: true },
  volkan_find:   { title: "Volkan's location: the hangar, 04:58", time: '16 Jan 04:58', note: 'He says he slept until morning. His location shows the hangar at 04:58; he stopped sharing at 05:03.', app: 'Find', key: true },
  deleted_warn:  { title: 'Deleted message: "abi dont fly defne today"', time: '16 Jan 06:21', note: 'Volkan warned Emre half an hour before take-off, then deleted the message three minutes later. He knew something was wrong.', app: 'Settings', key: true },
  pickup_photo:  { title: 'Volkan getting into a white pickup', time: '13 Jan 21:38', note: 'Avanos, ten at night. Plate 50 PB 112. A Kurt Balloons jacket on his back.', app: 'Gallery', key: true },
  peri_post:     { title: "Peri Balloons' chase truck: 50 PB 112", time: '28 Dec 14:10', note: "Same white pickup, same plate. And a comment from Volkan underneath.", app: 'Kare' },
  advance_chat:  { title: 'Volkan: "forget the advance abi, sorted it"', time: '14 Jan 10:15', note: "On 11 January he asks for a 30,000 lira advance, landlord at the door. The morning after he gets into Peri's pickup, it's suddenly \"sorted\".", app: 'Chat', key: true },
  voice:         { title: "Emre's last recording, 07:09", time: '16 Jan 07:09', note: 'The main valve won\'t open. In the air, Emre sees the seal is broken: "it was fine last night".', app: 'Voice Recorder', key: true },
  flight_ok:     { title: 'Flight bulletin: green flag, wind 3–5 knots', time: '16 Jan 05:30', note: "Calm weather. Wind doesn't explain this crash.", app: 'Mail' },
  volkan_slip:   { title: 'Volkan: "checked it this morn… i mean last night"', time: '16 Jan 07:40', note: 'Half an hour after the crash it slips out: he starts to say he checked the balloon that morning, then corrects himself.', app: 'Chat' },
};

export const HINTS = [
  "The PIN is four digits. There are two numbers in the file: one is Emre's, the other belongs to the thing that carries his daughter's name.",
  'Start with the Kurt Balloons Crew group and the chat with Volkan. What was said about last night\'s check?',
  'Open the checklist in the Gallery and tap Info. When were the valves sealed?',
  'The security company sends an alarm log every morning. Check Mail; Notes tells you which user number belongs to whom.',
  'Find shows where the crew are. Watch the times.',
  'There\'s a deleted message in the chat with Volkan. Its notification had already reached the phone: Settings > Notifications.',
  'Do you see the plate from the night photo in the Gallery anywhere on Kare?',
  'Emre\'s last recording is in the Voice Recorder. What does he say about the valve at 52 seconds?',
];

export const CHATS = [
  {
    id: 'ekip', name: 'Kurt Balloons Crew', initials: 'KB', color: '#C96A3B', last: '08:21', unread: 14, group: true,
    status: 'Harun, Volkan, Yusuf, You',
    days: [
      { day: '15 January', msgs: [
        ['Yusuf', 'tanks filled, 8 tanks, in the truck. trailer hitched in the hangar', '17:35'],
        ['Harun', 'germans land 04:30 at erkilet tomorrow. im picking them up, at the field around 6:15', '21:30'],
        ['me', 'great. 6:00 field 3. flying defne with 16', '21:34'],
        ['Volkan', '👍', '21:40'],
      ]},
      { day: '16 January', msgs: [
        ['Yusuf', 'got the trailer, at the field. zero wind mashallah', '05:52'],
        ['Harun', 'on our way 20 min', '05:55'],
        ['Volkan', 'here', '06:05'],
        ['me', 'inflating', '06:30'],
        ['Yusuf', 'youre up, right behind you', '06:53'],
        ['me', 'heading çavuşin, 1200 ft', '07:01'],
        ['Yusuf', 'abi the radio is crackling, are you coming down?', '07:10'],
        ['Yusuf', 'ITS DOWN. güvercinlik. called 112', '07:13'],
        ['Harun', 'what???', '07:14'],
        ['Yusuf', 'abi answer me', '07:14'],
        ['Volkan', 'how is this possible. i checked it this morn… i mean last night, everything was fine', '07:40', { ev: 'volkan_slip' }],
        ['Harun', 'all the passengers are alive. emre abi…', '08:20'],
        ['Harun', 'nobody post anything in here for now. police are coming', '08:21'],
      ]},
    ],
  },
  {
    id: 'volkan', name: 'Volkan Usta', initials: 'V', color: '#C96A3B', last: '07:17', unread: 3,
    status: 'last seen 09:12',
    days: [
      { day: '11 January', msgs: [
        ['them', 'abi you free', '19:02'],
        ['them', 'abi could i get a 30k advance on my salary. landlords at the door, says im out by the end of the month', '19:03'],
        ['me', 'volkan you know the tender is coming, theres no cash right now', '19:20'],
        ['me', 'after the tender i promise', '19:20'],
        ['them', 'ok abi', '19:41'],
      ]},
      { day: '14 January', msgs: [
        ['them', 'abi forget the advance, sorted it 👍', '10:15', { ev: 'advance_chat' }],
        ['me', 'sorted it how', '10:31'],
        ['them', 'borrowed from my brother in law no problem', '10:33'],
        ['me', 'good. tell me if anything comes up', '10:34'],
      ]},
      { day: '15 January', msgs: [
        ['them', 'defne is done abi. both main valves sealed, red. forms on the desk', '22:06'],
        ['me', 'thanks man. took a pic of the form', '22:08'],
        ['them', 'off to bed abi, at the field at 6', '22:10'],
        ['me', 'night usta', '22:11'],
      ]},
      { day: '16 January', msgs: [
        ['them', 'This message was deleted', '06:21', { deleted: true }],
        ['them', 'abi', '07:16'],
        ['them', 'abi say something', '07:16'],
        ['them', 'Missed voice call', '07:17', { sys: true }],
      ]},
    ],
  },
  {
    id: 'harun', name: 'Harun', initials: 'H', color: '#5E7F6A', last: '08:42', unread: 2,
    status: 'last seen 08:43',
    days: [
      { day: '13 January', msgs: [
        ['me', "saw volkan in avanos. outside peri's depot, got into a white pickup", '21:52'],
        ['them', 'dont overthink it, avanos is tiny. everyone knows everyone', '22:04'],
        ['me', 'what was he doing there at 10pm', '22:05'],
        ['them', 'ask him', '22:10'],
      ]},
      { day: '14 January', msgs: [
        ['them', 'talked to the hotel group. offer is still on the table', '18:05'],
        ['me', 'im not selling harun', '18:08'],
        ['them', 'this tender will sink us emre. 3 new balloons, 2 million in loans. im not signing it', '18:12', { ev: 'harun_fight' }],
        ['me', 'then ill go in with one signature', '18:15'],
        ['them', 'your call', '18:30'],
      ]},
      { day: '16 January', msgs: [
        ['them', 'im at the hospital. all the passengers are here', '08:40'],
        ['them', 'called the insurer. assessor coming at noon', '08:42'],
      ]},
    ],
  },
  {
    id: 'cem', name: 'Cem Arslan (Peri)', initials: 'C', color: '#7A4FB5', last: '08:15', unread: 2,
    status: 'last seen 08:15',
    days: [
      { day: '12 January', msgs: [
        ['them', 'emre hi. let me be straight with you', '19:38'],
        ['them', 'stay out of the tender emre, youll regret it. this season will be hard on everyone', '19:40', { ev: 'cem_threat' }],
        ['me', 'is that a threat cem', '19:52'],
        ['them', 'advice. field 3 has been ours for years', '19:55'],
        ['me', 'see you at the table on wednesday', '19:58'],
      ]},
      { day: '15 January', msgs: [
        ['them', 'im in istanbul, emitt fair. lets grab a coffee when im back, maybe we find a way to work together', '16:20'],
        ['me', 'well see', '18:02'],
      ]},
      { day: '16 January', msgs: [
        ['them', 'emre… i heard. please tell me its not true', '08:14'],
        ['them', 'im in istanbul, tell me if you need anything', '08:15'],
      ]},
    ],
  },
  {
    id: 'gul', name: 'Gül', initials: 'G', color: '#C25B7A', last: '08:06', unread: 3,
    status: 'last seen 08:12',
    days: [
      { day: '15 January', msgs: [
        ['them', 'defne was asking about you, will you come by after the flight tomorrow', '20:10'],
        ['me', 'i will. sunday breakfast at ours', '20:16'],
        ['them', 'whats happening with the tender', '20:17'],
        ['me', 'wednesday. if we win, defne gets a bike 🚲', '20:19'],
        ['them', '❤️', '20:19'],
      ]},
      { day: '16 January', msgs: [
        ['them', 'emre are you ok? the news is saying balloon', '08:02'],
        ['them', 'emre', '08:05'],
        ['them', 'please pick up', '08:06'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Gül', type: 'missed', time: '08:11', day: 'Today' },
  { name: 'Gül', type: 'missed', time: '08:06', day: 'Today' },
  { name: 'Gül', type: 'missed', time: '08:03', day: 'Today' },
  { name: 'Volkan Usta', type: 'missed', time: '07:17', day: 'Today' },
  { name: 'Harun', type: 'missed', time: '07:15', day: 'Today' },
  { name: 'Yusuf Chase', type: 'missed', time: '07:12', day: 'Today' },
  { name: 'Yusuf Chase', type: 'out', time: '05:48', day: 'Today', dur: '1 min' },
  { name: 'Cem Arslan (Peri)', type: 'in', time: '19:36', day: '12 Jan', dur: 'declined' },
];

export const MAILS = [
  {
    id: 'm1', from: 'KaleSecurity', addr: 'olay@kaleguvenlik.com.tr', subject: 'Alarm event log · Kurt Balloons Hangar', time: '06:00', date: '16 Jan', unread: true, ev: 'alarm_sms',
    body: [
      'Subscriber: Kurt Balon Turizm Ltd. · Hangar, Göreme',
      'Events from the last 24 hours:',
      '15.01 22:14 · Alarm armed · User 3 (Volkan A.)\n16.01 04:41 · Alarm disarmed · User 3 (Volkan A.)\n16.01 05:06 · Alarm armed · User 3 (Volkan A.)\n16.01 05:31 · Alarm disarmed · User 4 (Yusuf D.)',
      'If you notice anything unusual, our line is open 24/7.',
    ],
  },
  {
    id: 'm2', from: 'Cappadocia Balloon Coordination', addr: 'bulten@kapadokyaucus.org', subject: 'Flight status 16.01.2027: GREEN', time: '05:30', date: '16 Jan', unread: false, ev: 'flight_ok',
    body: [
      'Regional flight flag: GREEN',
      'Surface wind 3–5 knots, north-east. Max 8 knots up to 3,000 ft.',
      'Visibility clear. Temperature -4°C. Launch window 06:45 – 07:30.',
    ],
  },
  {
    id: 'm3', from: 'Nevşehir Culture and Tourism Directorate', addr: 'ihale@nevsehirkulturturizm.gov.tr', subject: 'Tender for Göreme Launch Site No. 3', time: '11:20', date: '11 Jan', unread: false, ev: 'tender_mail',
    body: [
      'Dear Kurt Balon Turizm Ltd.,',
      'The tender for the 2027–2030 rights to Göreme launch site no. 3 will be held on Wednesday 20 January 2027 at 10:00.',
      'Terms, article 7: Operators with an accident or serious incident reported to Civil Aviation (SHGM) in the last 12 months will not be considered.',
      'Bidding operators: Kurt Balon, Peri Balon, Göreme Gökyüzü.',
    ],
  },
  {
    id: 'm4', from: 'Anadolu Air Insurance', addr: 'police@anadoluhavasigorta.com', subject: 'Your policy has been renewed', time: '09:40', date: '2 Jan', unread: false,
    body: [
      'Hull and passenger liability cover for your balloons TC-BKD and TC-BKE has been renewed.',
      'Cover: 12,000,000 TL. Insured: Kurt Balon Turizm Ltd. (Emre Kurt 60%, Harun Yıldırım 40%).',
    ],
  },
  {
    id: 'm5', from: 'Ürgüp College', addr: 'veli@urgupkoleji.k12.tr', subject: 'Class 1-B report card day', time: '14:00', date: '8 Jan', unread: false,
    body: ['Dear parent, report cards will be handed out in class on Friday 22 January at 10:00. Defne\'s "balloons" piece from art class is on display on the school board.'],
  },
];

export const SMS = [
  { from: 'KaleSecurity', text: 'Hangar alarm armed. User 3.', time: '16 Jan 05:06' },
  { from: 'KaleSecurity', text: 'Hangar alarm disarmed. User 3.', time: '16 Jan 04:41' },
  { from: 'Bank', text: 'A payment of 6,400.00 TL was made with your card. AVANOS LPG', time: '15 Jan' },
  { from: 'SHGM e-Licence', text: 'The medical certificate for pilot licence BL-0417 must be renewed within 30 days.', time: '9 Jan' },
];

export const NOTES = [
  { id: 'n1', title: 'tender', date: '14 Jan 23:10', body: "- bid file: 3 balloons, 2 more pilots\n- if harun won't sign is one signature enough? ask the lawyer\n- what was volkan doing in peri's pickup? ask him. but how do you ask that. 12 years he's been with us\n- defne's bike 🚲" },
  { id: 'n2', title: 'before flight', date: '3 Oct', body: "before every flight:\n- valve seals intact? (volkan seals them with red paint. if cracked, don't fly)\n- pilot light + test both main valves\n- fuel: 8 tanks\n- landing position briefing for passengers. say it twice." },
  { id: 'n3', title: 'codes', date: '20 Aug', body: 'hangar alarm: 1 me, 2 harun, 3 volkan, 4 yusuf\nwifi: gorempilot26\nhangar door: 0904' },
];

export const PHOTOS = [
  { id: 'p_balloon', art: 'balloon|TC-BKD 1907 · DEFNE|dusk', date: '16 Jan 2027', time: '06:44', file: 'IMG_20270116_064402.jpg', cam: 'Rear camera', size: '3.8 MB', loc: 'Göreme launch site 3' },
  { id: 'p_form', art: 'doc|PRE-FLIGHT CHECK · TC-BKD', date: '15 Jan 2027', time: '22:05', file: 'IMG_20270115_220511.jpg', cam: 'Rear camera', size: '2.4 MB', loc: 'Kurt Balloons hangar, Göreme', ev: 'preflight_doc' },
  { id: 'p_pickup', art: 'car|50 PB 112|night|#E8E8E8', date: '13 Jan 2027', time: '21:38', file: 'IMG_20270113_213840.jpg', cam: 'Rear camera · 4x zoom', size: '1.9 MB', loc: 'Avanos, outside the Peri Balloons depot', ev: 'pickup_photo' },
  { id: 'p_receipt', art: 'receipt|AVANOS LPG · 15.01.2027 17:20 · 8 propane tanks · 6,400.00 TL · collected: Y. Demirci', date: '15 Jan 2027', time: '17:24', file: 'IMG_20270115_172401.jpg', cam: 'Rear camera', size: '1.1 MB', loc: 'Avanos' },
  { id: 'p_hangar', art: 'building|KURT BALON|snow', date: '10 Jan 2027', time: '15:02', file: 'IMG_20270110_150230.jpg', cam: 'Rear camera', size: '3.0 MB', loc: 'Göreme' },
  { id: 'p_map', art: 'map|16.01 · FIELD 3 → ÇAVUŞİN', date: '15 Jan 2027', time: '21:50', file: 'IMG_20270115_215012.jpg', cam: 'Screenshot', size: '0.8 MB', loc: 'Göreme' },
  { id: 'p_defne', art: 'portrait|Defne turns 7|day|#E07A9B', date: '3 Jan 2027', time: '15:12', file: 'IMG_20270103_151204.jpg', cam: 'Rear camera', size: '2.6 MB', loc: 'Ürgüp' },
];

export const KARE = {
  me: { user: 'kurtbalon.emre', name: 'Emre Kurt', bio: 'Pilot · Kurt Balloons\n3,100 hours up there and it still feels like the first day', posts: 312, followers: '8,940', following: 280 },
  stories: [
    { user: 'volkan.ates', color: '#C96A3B', art: 'balloon|FIELD 3|dusk', time: '3 h', caption: 'good morning cappadocia', meta: 'Göreme · 06:31' },
    { user: 'cemarslan.peri', color: '#7A4FB5', art: 'shop|PERİ BALON · B-14|night|#7A4FB5', time: '4 h', caption: 'stand build, no sleep', meta: 'TÜYAP Fair Centre, Beylikdüzü · 05:20', ev: 'cem_alibi' },
    { user: 'harun.yildirim', color: '#5E7F6A', art: 'sign|KAYSERİ ERKİLET · INTERNATIONAL ARRIVALS|night', time: '5 h', caption: 'only man awake ✈️ welcome germans', meta: 'Kayseri Erkilet Airport · 04:47', ev: 'harun_alibi' },
  ],
  feed: [
    { user: 'harun.yildirim', color: '#5E7F6A', art: 'pool|Kapadokya Cave Resort|day', loc: 'Uçhisar', likes: '96', caption: 'new partnerships, new horizons 🤝', time: '2 days ago', comments: [['kurtbalon.emre', 'what is this harun']] },
    { user: 'gul.kurt', color: '#C25B7A', art: 'portrait|Defne turns 7|day|#E07A9B', loc: 'Ürgüp', likes: '211', caption: 'our little pilot is 7 🎈', time: '3 January', comments: [['kurtbalon.emre', "daddy's balloon ❤️"]] },
    { user: 'peribalon', color: '#7A4FB5', art: 'car|50 PB 112|day|#E8E8E8', loc: 'Avanos', likes: '412', caption: 'Our chase crew, with you every morning 🚐🎈 #peribalon', time: '28 December', ev: 'peri_post', comments: [['volkan.ates', '🔥🔥'], ['cemarslan.peri', 'best crew']] },
  ],
  myGrid: ['balloon||dusk', 'balloon|TC-BKD|day', 'mountain||snow', 'balloon||snow', 'portrait||day|#E07A9B', 'building|KURT BALON|snow'],
};

export const VOICE = {
  name: 'Recording 07:09',
  date: '16 Jan 2027, 07:09',
  dur: 104,
  ev: 'voice',
  lines: [
    [1, '[burner roar, wind]', 'sfx'],
    [5, 'Emre: Recording. Time is seven-oh-nine. TC-BKD, sixteen passengers. Main valve not responding.', 'v1'],
    [13, '[valve clicking, no flame]', 'sfx'],
    [17, 'Emre: Second burner\'s out too. Pilot light is on, no main flame.', 'v1'],
    [24, 'Emre: Yusuf, Yusuf, do you read me? No main valve. I\'m putting her down in Güvercinlik, hard landing.', 'v1'],
    [32, 'Yusuf, on the radio: Copy, abi! I\'m on the road, right behind you!', 'v3'],
    [38, 'Emre: Ladies and gentlemen, landing position! Knees bent, hold the ropes, keep your heads down!', 'v1'],
    [47, 'Passenger: Oh my God…', 'v2'],
    [52, 'Emre: This seal… the seal\'s broken. It was fine last night, I took a picture of it. Who opened this?', 'v1'],
    [61, '[liquid-fire valve, a short burst of flame]', 'sfx'],
    [66, 'Emre: Down! Everybody down!', 'v1'],
    [72, '[hard impact, basket dragging]', 'sfx'],
    [81, '[crying, shouting]', 'sfx'],
    [88, 'Passenger: The pilot! Help, the pilot is not moving!', 'v2'],
    [96, '[siren in the distance]', 'sfx'],
    [102, '[recording continues]', 'sfx'],
  ],
};

export const VOICE_OTHERS = [['Flight log 14.01', '14 Jan 2027 · 07:05', 412], ['Defne singing', '3 Jan 2027 · 15:20', 48]];

export const FIND = [
  { name: 'Volkan Ateş', color: '#C96A3B', place: 'Kurt Balloons hangar, Göreme', time: 'Last seen 04:58', status: 'Stopped sharing at 05:03', x: 0.42, y: 0.4, ev: 'volkan_find' },
  { name: 'Yusuf Demirci', color: '#4F7CA8', place: 'Güvercinlik Valley, Göreme', time: 'Now', status: 'Sharing', x: 0.6, y: 0.56 },
  { name: 'Harun Yıldırım', color: '#5E7F6A', place: 'Nevşehir State Hospital', time: 'Now', status: 'Sharing', x: 0.82, y: 0.2 },
  { name: 'Gül', color: '#C25B7A', place: 'Ürgüp', time: 'Now', status: 'Sharing', x: 0.88, y: 0.78 },
];

export const NOTIF_HISTORY = [
  { app: 'Chat', who: 'Gül', text: 'emre are you ok? the news is saying balloon', time: '08:02' },
  { app: 'Chat', who: 'Kurt Balloons Crew', text: 'Volkan: how is this possible. i checked it this morn…', time: '07:40' },
  { app: 'Chat', who: 'Kurt Balloons Crew', text: 'Yusuf: ITS DOWN. güvercinlik. called 112', time: '07:13' },
  { app: 'Kare', who: 'volkan.ates', text: 'shared a story', time: '06:31' },
  { app: 'Chat', who: 'Volkan Usta', text: "abi dont fly defne today. take number 2. dont ask please", time: '06:21', key: true, ev: 'deleted_warn' },
  { app: 'Mail', who: 'KaleSecurity', text: 'Alarm event log · Kurt Balloons Hangar', time: '06:00' },
  { app: 'Mail', who: 'Cappadocia Balloon Coordination', text: 'Flight status 16.01.2027: GREEN', time: '05:30' },
  { app: 'Kare', who: 'cemarslan.peri', text: 'shared a story', time: '05:20' },
  { app: 'Messages', who: 'KaleSecurity', text: 'Hangar alarm armed. User 3.', time: '05:06' },
  { app: 'Kare', who: 'harun.yildirim', text: 'shared a story', time: '04:47' },
  { app: 'Messages', who: 'KaleSecurity', text: 'Hangar alarm disarmed. User 3.', time: '04:41' },
];

export const CONTACTS = [['Gül', '#C25B7A'], ['Harun', '#5E7F6A'], ['Volkan Usta', '#C96A3B'], ['Yusuf Chase', '#4F7CA8'], ['Cem Arslan (Peri)', '#7A4FB5'], ['KaleSecurity', '#6F7A66']];

export const PAIRS = [
  [['pickup_photo', 'peri_post'], 'The white pickup Volkan got into that night is the Peri Balloons chase truck.'],
  [['alarm_sms', 'preflight_doc'], "The valves were sealed at 22:05. At 04:41 someone entered the hangar, using Volkan's code."],
  [['advance_chat', 'pickup_photo'], 'He asked for an advance and didn\'t get it. The morning after he got into Peri\'s pickup, the money was "sorted".'],
  [['harun_alibi', 'cem_alibi'], 'When the alarm was disarmed, Harun was in Kayseri and Cem in Istanbul. Neither of them went into the hangar.'],
  [['deleted_warn', 'voice'], 'Volkan knew what would fail before take-off. Emre found out in the air.'],
];

export const TIMELINE = [
  ['15 Jan 22:05', 'Volkan signs the pre-flight checklist', false],
  ['16 Jan 06:52', 'TC-BKD "Defne" takes off with 16 passengers', false],
  ['16 Jan 07:11', 'The balloon hits the slope of Güvercinlik Valley', true],
  ['16 Jan 08:30', 'The phone is found inside the basket', false],
];

export const TIPS = {
  p_form: 'Both main valves are ticked "red seal ✓". Signed underneath: V. Ateş. Time: 22:05.',
  p_pickup: 'The man getting into the truck is wearing an orange Kurt Balloons jacket. Remember the plate.',
  voice: 'Emre started recording when he noticed the problem. Tap the line at 52 seconds.',
  notif: '06:21: the message Volkan deleted. 31 minutes before take-off.',
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 35, title: 'Breaking', text: 'A hot-air balloon made a hard landing in Göreme\'s Güvercinlik Valley. The pilot was killed; 16 passengers were taken to hospital.' },
  { id: 'volkan1', kind: 'msg', chat: 'volkan', after: 110, texts: ["who has emre abi's phone", 'did the police take it', 'i checked everything i swear. the forms right there'] },
  { id: 'volkan2', kind: 'msg', chat: 'volkan', ev: 'alarm_sms', afterEvent: 'volkan1', delay: 30, texts: ['nobody has asked me anything yet', 'harun abi called the insurance first thing this morning', 'maybe ask him about that'] },
  { id: 'r_alibi', kind: 'radio', ev: 'harun_alibi', text: "Harun Yıldırım's airport record checks out. He was at Erkilet from 04:30. He didn't open that hangar." },
  { id: 'r_valve', kind: 'radio', ev: 'voice', text: "Civil Aviation's investigator called. Both main valves are missing their gaskets. Not worn. Gone. Somebody took them out." },
  { id: 'cem1', kind: 'msg', chat: 'cem', count: 6, texts: ['the police called me', 'ive been in istanbul for three days, at the fair. everyone saw me', 'emre and i fought but something like this… never'] },
];

export const ACCUSE = {
  who: [
    { id: 'volkan', label: 'Volkan Ateş' },
    { id: 'cem', label: 'Cem Arslan' },
    { id: 'harun', label: 'Harun Yıldırım' },
    { id: 'accident', label: 'Nobody, equipment failure' },
  ],
  why: [
    { id: 'tender', label: 'Money from a rival company, the tender' },
    { id: 'insurance', label: 'The insurance payout' },
    { id: 'partner', label: 'Selling the company, a partners\' feud' },
    { id: 'grudge', label: 'A personal grudge' },
  ],
  answer: { who: 'volkan', why: 'tender' },
  claims: [
    { text: 'I did the check at ten last night, sealed the valves and went home. Nobody touched that balloon after that. I went straight to the field in the morning.', ok: ['alarm_sms', 'volkan_find'], reply: "The alarm… Well. I'd left my bag in the hangar, my phone charger was in it. I was in there five minutes. I didn't touch the balloon." },
    { text: "If I'd known something was wrong with the balloon I would have warned Emre abi. He was like a brother to me. I knew nothing.", ok: ['deleted_warn'], reply: "…I wrote to him. Then I deleted it. He'd have asked why. What was I going to say?" },
    { text: "What would I have to do with Peri Balloons? Twelve years I've been at Kurt. I've barely ever seen Cem Arslan's face.", ok: ['pickup_photo', 'advance_chat', 'peri_post'], reply: 'Not Cem. Their operations manager, Okan. My landlord was at the door. He said "just a small incident before the tender, nobody gets hurt". Two hundred and fifty thousand.' },
    { text: "The valve was old, it failed. Or the wind turned. Accidents happen in ballooning, everybody knows that.", ok: ['voice', 'preflight_doc', 'flight_ok'], reply: "I took the gaskets out. The pilot light was on… Abi would bring it down. He always brought it down. A hard landing, an incident report, you'd be out of the tender, that's all. He got the passengers down. Why didn't he get down himself…" },
  ],
};

export const ENDING = {
  title: 'Volkan Ateş was arrested at 15:10.',
  paras: [
    "He admitted going into the hangar at 04:41 and removing the gaskets from both main valves. The pilot light would stay lit; Emre would bring the balloon down hard. An incident report to Civil Aviation, a company knocked out of the tender. Peri Balloons' operations manager had paid him 250,000 lira for it.",
    'Half an hour before take-off he lost his nerve and texted Emre. Three minutes later he deleted the message and posted a story: "good morning cappadocia".',
    'In his last two minutes Emre got sixteen passengers down onto the floor of the basket. All of them are alive. He stayed on his feet, at the valve.',
    "The tender was postponed. Peri's operations manager was taken into custody two days later. Gül Kurt bought Defne the bike herself.",
  ],
  art: 'balloon|DEFNE|dusk', credit: 'TC-BKD "Defne" · 2019 – 2027',
  motive: 'You found Volkan, but you got the motive wrong. His lawyer pointed out that nobody had shown the money came from Peri Balloons; the charge was reduced to negligent homicide.',
  weak: 'You couldn\'t break Volkan\'s lies. He held up his signature on the checklist and said "I did my job". He was released pending trial.',
  wrong: {
    cem: 'Cem Arslan was detained. But when the hangar alarm was disarmed he was in Istanbul, at the fair, with dozens of witnesses. The hand on that valve belonged to someone else.',
    harun: 'Harun Yıldırım was the first to call the insurer, but at 04:47 he was at the airport in Kayseri. It wasn\'t his code that opened the hangar.',
    accident: 'The case was closed as equipment failure. Kurt Balloons was excluded from the tender; these days it\'s Peri\'s balloons that take off from field 3.',
  },
};
