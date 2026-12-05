// "The Eastern Express": case data (Chapter 16, season 2).

export const META = { title: 'The Eastern Express', place: 'Ankara – Kars line', season: 2 };

export const CASE = {
  id: 16,
  fileNo: '2027/0309',
  owner: 'Ahmet Karahan',
  tagline: 'Ahmet Bey was making one last trip home. He never reached Kars.',
  briefing: [
    '"Dear passengers, our train will wait briefly at İliç station." The announcement was made at 08:05. The train hasn\'t moved since.',
    'Eastern Express, sleeper carriage 3. Ahmet Karahan, 63, retired textile man. When the attendant came to wake him for breakfast at 07:40, he was dead in his bunk.',
    'He had a heart condition and took digoxin; at first glance, an old man who took too many pills. But in the same carriage, two doors down, travelled the partner he drove into bankruptcy eighteen years ago.',
  ],
  radio: "They've stopped a train at İliç and two hundred passengers are staring at us. The railway gave us until noon. Open the phone and find out what happened in that carriage last night.",
  phone: 'Found on the little table in the compartment, plugged into a charger. 88% battery. Locked with a four-digit PIN.',
  pinHints: ['Ahmet Bey wrote everything down and never forgot a number. The number for this journey is on the ticket in the file.', 'Carriage and compartment, two digits each, side by side.'],
  date: 'Tuesday, 9 March', dateShort: 'Tue 9 Mar', clock: '09:20', battery: 88,
  rain: false, wifi: 'TCDD_Wifi', device: 'Nova 6',
  weather: { temp: '-6°', place: 'İliç, snow', city: 'İliç', now: 'Snow · Feels like -11°', desc: 'Light snow all day, fog in the Euphrates valley', note: 'Heavy snow between Kayseri and Sivas last night. The train ran about 40 minutes late all night; nobody got off at any stop.' },
  lock: [
    ['Leyla 🌹 (4)', 'ahmet pick up the phone', '08:05'],
    ['Efe 🦁', 'grandpa are you in kars yet 🚂', '08:40'],
    ['Taner', 'uncle you coming to breakfast', '07:35'],
  ],
  question: "Who is responsible for Ahmet Karahan's death?",
  room: 'Interview room · İliç Gendarmerie Station · 11:10',
  victim: {
    name: 'Ahmet Karahan', age: 63, job: 'Retired textile manufacturer, founder of Karahan Tekstil',
    facts: [
      ['Address', 'Çekirge Cad. No:118, Osmangazi, Bursa'],
      ['Found', '9 March 07:40, Eastern Express, in his bunk'],
      ['Ticket', 'Eastern Express, Ankara – Kars, 8 March 17:55. Sleeper; carriage 3, compartment 7.'],
      ['Health', 'Heart failure. 0.25 mg digoxin once a day, in the evening.'],
    ],
    coroner: 'Death between 02:00 and 04:00. Digoxin poisoning: blood level five times the therapeutic dose. Nausea and arrhythmia begin 30 minutes to 2 hours after ingestion. Stomach contains a sour, herbal-tea-like liquid. ID in his wallet, but no cash.',
    lockType: 'pin',
    pin: '0307',
  },
  suspects: [
    { id: 'nevzat', name: 'Nevzat Tok', role: 'Former business partner, 68', note: "Same carriage, compartment 9. Their joint factory went under in 2009; the debts landed on him and his wife left him. He won't give a statement: his lawyer, Sedat Kaya, is on his way from Istanbul.", color: '#6B5B4E' },
    { id: 'taner', name: 'Taner Karahan', role: 'Nephew, general manager of the company', note: 'On the same train, in carriage 2. Had dinner with his uncle. His uncle was preparing to remove him from management on 15 March.', color: '#3F6E8C' },
    { id: 'ismail', name: 'İsmail Doğan', role: 'Sleeper carriage attendant', note: "The last to see Ahmet Bey alive and the one who found him. Took him a linden tea at 23:20. The cash in the wallet is missing.", color: '#8C7B3F' },
  ],
};

export const EVIDENCE = {
  kare_comment:  { title: 'n.tok58: "safe travels ahmet. its been 18 years."', time: '1 Mar 21:14', note: 'Ahmet Bey posted the train, the carriage and the compartment publicly. Someone unnamed commented underneath. 18 years: 2009.', app: 'Kare', key: true },
  old_sin:       { title: 'Note: "legal, but it wasn\'t right"', time: '2 Mar 23:40', note: "In 2009 Ahmet Bey left the debts under his partner's signature. Nevzat lost his house; his wife Gülsüm left him.", app: 'Notes', key: true },
  depot_msg:     { title: 'Taner: "nevzat tok works at a pharma warehouse"', time: '14 Feb 19:22', note: 'Nevzat Tok works at a drug warehouse in Ankara. Someone who could get hold of digoxin.', app: 'Chat', key: true },
  taner_fight:   { title: 'Taner: "20 years i gave, and youre throwing me out"', time: '3 Mar 18:05', note: 'The nephew found out he was being removed, and he was angry.', app: 'Chat' },
  notary_mail:   { title: 'Board meeting notice: change of general manager', time: '3 Mar 11:00', note: "Taner's dismissal is on the agenda for 15 March. Taner had a motive.", app: 'Mail' },
  pillbox:       { title: 'Photo of the pill box, 20:45', time: '8 Mar 20:45', note: 'Only the Monday-evening slot of the weekly box is empty. Ahmet Bey took his single dose, nothing more.', app: 'Gallery', key: true },
  visitor_msg:   { title: 'Ahmet: "guess who just knocked on my door"', time: '8 Mar 22:26', note: 'Someone came to the compartment at 22:26. Ahmet Bey didn\'t write the name.', app: 'Chat', key: true },
  voice:         { title: 'Recording 22:31: "eighteen years, partner"', time: '8 Mar 22:31', note: 'A recording started for his grandson; a visitor comes in. He has brought rosehip tea; he doesn\'t drink it himself and has Ahmet drink two glasses. They talk about 2009.', app: 'Voice Recorder', key: true },
  tray_photo:    { title: 'Two glasses on the table, one full, a green flask', time: '8 Mar 22:48', note: 'The visitor\'s glass was never touched. "We both drank from the same flask" doesn\'t hold.', app: 'Gallery', key: true },
  nausea_msg:    { title: 'Ahmet: "feeling sick, the rosehip didn\'t agree with me"', time: '8 Mar 23:15', note: 'The nausea started at 23:15. The poison was taken no more than two hours earlier: at rosehip time.', app: 'Chat', key: true },
  ismail_tea:    { title: 'Ahmet: "the attendant brought linden tea, couldn\'t drink it"', time: '8 Mar 23:22', note: "İsmail's tea arrived after the nausea had started, and it wasn't drunk.", app: 'Chat', alibi: 'ismail' },
  taner_alibi:   { title: "Taner's story: backgammon in the dining car, 22:50", time: '8 Mar 22:50', note: 'While the rosehip was being drunk, Taner was in another carriage, playing backgammon at a crowded table.', app: 'Kare', alibi: 'taner' },
  wallet_msg:    { title: 'Leyla: "put 5k in your wallet"', time: '8 Mar 16:02', note: 'By morning the wallet was empty. Who took it?', app: 'Chat' },
};

export const HINTS = [
  'The PIN has four digits. Look at the ticket in the file: carriage and compartment.',
  'Read the chat with Leyla from start to finish. Who did Ahmet Bey open his door to, and when did he start feeling sick?',
  'Re-read the coroner\'s report: nausea starts no more than two hours after the poison. Compare the times.',
  'Look at the pill box photo in the Gallery. Which slot is empty?',
  'The recording in the Voice Recorder starts out for his grandson but turns into something else. Does the visitor drink?',
  'Read the comments on Ahmet Bey\'s last Kare post. What happened 18 years ago? Check Notes.',
  'A month ago Taner told his uncle who he\'d run into. Where does that person work?',
];

export const CHATS = [
  {
    id: 'leyla', name: 'Leyla 🌹', initials: 'L', color: '#B8506E', last: '08:05', unread: 4,
    status: 'last seen 08:06',
    days: [
      { day: '8 March', msgs: [
        ['them', 'put 5k in your wallet, youll need it on the way. dont bother with the card', '16:02', { ev: 'wallet_msg' }],
        ['me', "Thank you dear. The train's moving, Ankara is behind us. 🌹", '18:01'],
        ['them', 'did you take your pill? send a photo', '20:40'],
        ['me', 'Sent it, look. Monday evening is empty, the rest are full. Don\'t worry.', '20:46'],
        ['me', 'Leyla, guess who just knocked on my door. I\'ll tell you later. I think he wants to make peace 🌹', '22:26', { ev: 'visitor_msg' }],
        ['them', 'who?? ahmet who', '22:40'],
        ['them', 'ahmet', '22:58'],
        ['me', "I'll tell you later. Feeling a bit sick, the rosehip didn't agree with me I think.", '23:15', { ev: 'nausea_msg' }],
        ['me', "The attendant lad brought a linden tea, bless him. Couldn't drink it.", '23:22', { ev: 'ismail_tea' }],
        ['them', 'should we call a doctor? is there a doctor on the train', '23:25'],
        ['me', "No no. I'm lying down. I'll call in the morning.", '23:31'],
      ]},
      { day: '9 March', msgs: [
        ['them', 'morning, when do you get to kars', '07:30'],
        ['them', 'ahmet?', '07:52'],
        ['them', 'taner called. whats going on', '08:03'],
        ['them', 'ahmet pick up the phone', '08:05'],
      ]},
    ],
  },
  {
    id: 'taner', name: 'Taner', initials: 'T', color: '#3F6E8C', last: '07:35', unread: 1,
    status: 'last seen 08:44',
    days: [
      { day: '14 February', msgs: [
        ['them', 'uncle something to tell you', '19:20'],
        ['them', 'last month in ostim i saw nevzat tok. he works at a pharma warehouse, drives a forklift or something. he asked about you, still', '19:22', { ev: 'depot_msg' }],
        ['me', 'What did he ask?', '19:40'],
        ['them', '"is ahmet still in bursa, hows his health". weird look on his face', '19:41'],
        ['me', 'May God grant him health too.', '19:55'],
      ]},
      { day: '3 March', msgs: [
        ['them', 'saw the board meeting notice', '18:01'],
        ['them', '20 years i gave this company. and youre throwing me out uncle', '18:05', { ev: 'taner_fight' }],
        ['me', "Not throwing you out, Taner. Fix yourself, not the factory. We'll talk in Kars, we're going together.", '18:30'],
        ['them', 'fine. well talk on the train', '18:42'],
      ]},
      { day: '8 March', msgs: [
        ['them', 'uncle im in the dining car. booked a table for 19:30', '19:10'],
        ['me', 'Coming.', '19:12'],
        ['them', 'uncle backgammon, come on, the old guys from sivas are destroying me 😄', '22:52'],
      ]},
      { day: '9 March', msgs: [
        ['them', 'uncle you coming to breakfast', '07:35'],
      ]},
    ],
  },
  {
    id: 'efe', name: 'Efe 🦁', initials: 'E', color: '#E0A23C', last: '08:40', unread: 1,
    status: 'last seen 08:40',
    days: [
      { day: '8 March', msgs: [
        ['them', 'grandpa send pics from the train!!!', '18:20'],
        ['me', "I will, my lion. I'll make you a voice recording too, grandpa's travel diary.", '18:33'],
        ['them', 'make it snowy 😁', '18:34'],
      ]},
      { day: '9 March', msgs: [
        ['them', 'grandpa are you in kars yet 🚂', '08:40'],
      ]},
    ],
  },
  {
    id: 'nurhan', name: 'Sister Nurhan', initials: 'N', color: '#7E8A74', last: '07:58', unread: 1,
    status: 'last seen 07:58',
    days: [
      { day: '7 March', msgs: [
        ['them', "Ahmet, Cemil will pick you up at the station. We'll go to mother's grave in the morning", '20:10'],
        ['me', "All right sister. This time I'll leave a letter there too.", '20:30'],
        ['them', 'A letter to whom?', '20:31'],
        ['me', 'An old debt.', '20:44'],
      ]},
      { day: '9 March', msgs: [
        ['them', "Train's late they say, Cemil is waiting. Breakfast is ready 🌸", '07:58'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Leyla 🌹', type: 'missed', time: '08:04', day: 'Today' },
  { name: 'Leyla 🌹', type: 'missed', time: '07:53', day: 'Today' },
  { name: 'Taner', type: 'missed', time: '07:36', day: 'Today' },
  { name: 'Leyla 🌹', type: 'out', time: '18:05', day: 'Yesterday', dur: '6 min' },
  { name: 'Sister Nurhan', type: 'in', time: '20:12', day: '7 Mar', dur: '9 min' },
  { name: 'Ferda Yılmaz (lawyer)', type: 'out', time: '11:20', day: '3 Mar', dur: '18 min' },
];

export const MAILS = [
  {
    id: 'm1', from: 'TCDD Transport', addr: 'eticket@tcddtasimacilik.gov.tr', subject: 'Your e-ticket: Eastern Express', time: '10:05', date: '2 Mar', unread: false,
    body: [
      'Dear Ahmet Karahan,',
      'Service: Eastern Express · Ankara 8 March 17:55 → Kars 9 March 17:20 (estimated)\nCarriage 3 (Sleeper) · Compartment 7 · Single',
      'Have a pleasant journey.',
    ],
  },
  {
    id: 'm2', from: 'Karahan Tekstil Inc.', addr: 'yk@karahantekstil.com.tr', subject: 'Extraordinary board meeting · 15 March', time: '11:00', date: '3 Mar', unread: false, ev: 'notary_mail',
    body: [
      'To the members of the board,',
      "Agenda: 1) 2026 financial statements 2) Removal of general manager Taner Karahan and appointment of an external replacement 3) Any other business",
      'Called by: Ahmet Karahan, chairman of the board (80% share).',
    ],
  },
  {
    id: 'm3', from: 'Ferda Yılmaz, Attorney', addr: 'ferda@yilmazhukuk.av.tr', subject: 'Re: About the 2009 bankruptcy', time: '16:40', date: '4 Mar', unread: false,
    body: [
      'Ahmet Bey,',
      'The answer to your question: yes, the transfers at the time were legal and are now time-barred. There is no case Nevzat Bey can bring against you.',
      'A letter of apology, however, has no legal consequence. Its consequence for your conscience is for you to judge.',
    ],
  },
];

export const SMS = [
  { from: 'TCDD', text: 'Your Eastern Express service is temporarily held at İliç station. Thank you for your patience.', time: '9 Mar 08:06' },
  { from: 'Pharmacy', text: 'Your digoxin 0.25 mg prescription is ready. Şifa Pharmacy, Çekirge.', time: '1 Mar' },
  { from: 'Bank', text: '5,000.00 TL withdrawn from your account. ATM Çekirge', time: '8 Mar' },
];

export const NOTES = [
  { id: 'n1', title: '2009', date: '2 Mar 23:40', ev: 'old_sin', body: "When I closed the factory I left the debts under Nevzat's signature. The lawyer said it was legal.\nLegal, but it wasn't right.\nNevzat lost his house. Gülsüm left him. They say his son won't speak to him.\nWhen I get to mother's grave in Kars I'll write him a letter. Even if I never send it." },
  { id: 'n2', title: 'travel diary', date: '8 Mar 18:30', body: "A voice recording for Efe every evening.\nEvening 1: Kırıkkale, snow, dining car, talk to Taner.\nEvening 2: Erzurum.\nDay 3: Kars. Mother." },
  { id: 'n3', title: 'medicine', date: '15 Jan', body: 'digoxin 0.25 one every evening. NEVER 2.\nLeyla wants a photo every evening 🙂' },
];

export const PHOTOS = [
  { id: 'p_tray', art: 'cafe|two glasses · one full · green flask|night', date: '8 Mar 2027', time: '22:48', file: 'IMG_20270308_224812.jpg', cam: 'Rear camera', size: '1.8 MB', loc: 'Eastern Express · Carriage 3', ev: 'tray_photo' },
  { id: 'p_pills', art: 'bottle|Digoxin·0.25 mg', date: '8 Mar 2027', time: '20:45', file: 'IMG_20270308_204530.jpg', cam: 'Rear camera', size: '1.5 MB', loc: 'Eastern Express · Carriage 3', ev: 'pillbox' },
  { id: 'p_receipt', art: 'receipt|DINING CAR · 08.03.2027 20:22 · 2 lamb tandır · 1 ayran · 2 tea · 1,480.00 TL', date: '8 Mar 2027', time: '20:24', file: 'IMG_20270308_202402.jpg', cam: 'Rear camera', size: '0.9 MB', loc: 'Eastern Express · Dining car' },
  { id: 'p_platform', art: 'train|ANKARA GARI · EASTERN EXPRESS|dusk', date: '8 Mar 2027', time: '17:48', file: 'IMG_20270308_174811.jpg', cam: 'Rear camera', size: '3.2 MB', loc: 'Ankara Station' },
  { id: 'p_snow', art: 'train|KIRIKKALE|snow', date: '8 Mar 2027', time: '19:02', file: 'IMG_20270308_190244.jpg', cam: 'Rear camera', size: '2.9 MB', loc: 'Kırıkkale' },
  { id: 'p_old', art: 'group|KARAHAN & TOK İPLİK · OPENING 2006|day', date: '12 Jun 2006', time: '11:00', file: 'SCAN_2006_0612.jpg', cam: 'Scanner', size: '4.1 MB', loc: 'Bursa' },
  { id: 'p_efe', art: 'portrait|Efe, 12|day|#E0A23C', date: '14 Feb 2027', time: '13:30', file: 'IMG_20270214_133012.jpg', cam: 'Rear camera', size: '2.4 MB', loc: 'Bursa' },
];

export const KARE = {
  me: { user: 'ahmet.karahan', name: 'Ahmet Karahan', bio: "Retired. From Kars. Efe's grandpa.", posts: 41, followers: '212', following: 38 },
  stories: [
    { user: 'taner.karahan', color: '#3F6E8C', art: 'train|DINING CAR · BACKGAMMON|night', time: '10 h', caption: 'the sivas uncles show no mercy 🎲', meta: 'Eastern Express, dining car · 22:50', ev: 'taner_alibi' },
    { user: 'efe.krhn', color: '#E0A23C', art: 'sign|BURSA · SCHOOL RUN|snow', time: '1 h', caption: 'grandpas on a train and im at school 😒', meta: 'Bursa · 08:10' },
  ],
  feed: [
    { user: 'ahmet.karahan', color: '#6B5B4E', art: 'train|EASTERN EXPRESS · CARRIAGE 3|snow', loc: 'Ankara Station', likes: '64', caption: "Going home on the Eastern Express on 8 March. Got a place in the sleeper carriage I rode with my father in 1972. Kars, here I come.", time: '1 March', ev: 'kare_comment', comments: [['efe.krhn', 'grandpa take me tooo 😭'], ['n.tok58', 'safe travels ahmet. its been 18 years.'], ['ahmet.karahan', "@n.tok58 I don't recognise you, who is this?"]] },
    { user: 'taner.karahan', color: '#3F6E8C', art: 'office|KARAHAN TEKSTİL · 20 YEARS|day', loc: 'Bursa', likes: '138', caption: '20 years at this company. gave it everything 🙏', time: '5 March', comments: [['leyla.karahan', 'well done']] },
    { user: 'leyla.karahan', color: '#B8506E', art: 'cafe|Çekirge|day', loc: 'Bursa', likes: '41', caption: "ahmet's on the road, i'm on the tea ☕", time: '1 day ago', comments: [] },
  ],
  myGrid: ['train|EASTERN EXPRESS|snow', 'portrait||day|#E0A23C', 'mountain||snow', 'cafe', 'group||day', 'sign|KARS|snow'],
};

export const VOICE = {
  name: 'Recording 22:31',
  date: '8 Mar 2027, 22:31',
  dur: 150,
  ev: 'voice',
  lines: [
    [1, '[rhythm of the train wheels]', 'sfx'],
    [4, "Ahmet: Efe, my boy, it's grandpa. We're nearly at Kayseri. It's white outside, snow up to your knees…", 'v1'],
    [13, '[knock at the door]', 'sfx'],
    [16, "Ahmet: Yes? …Is that you? Come in, come in. How many years has it been.", 'v1'],
    [23, 'Visitor: Eighteen. Eighteen years, partner.', 'v2'],
    [29, "Ahmet: Sit. It's cramped but… sit.", 'v1'],
    [34, 'Visitor: I brought rosehip tea. Brewed it at home. Your mother used to make it in Kars, remember?', 'v2'],
    [43, 'Ahmet: How could I forget. Have some too.', 'v1'],
    [48, "Visitor: I'm diabetic, I can't any more. You drink.", 'v2'],
    [54, '[liquid poured into a glass]', 'sfx'],
    [58, "Ahmet: It's sour… Mother's was sweeter.", 'v1'],
    [64, "Visitor: Drink it all. It'll warm you.", 'v2'],
    [70, 'Visitor: Remember what you said to me the day you closed the factory? "It\'s legal, partner. It\'s all legal."', 'v2'],
    [80, 'Ahmet: I know. I know it every day. Your house… Gülsüm…', 'v1'],
    [88, "Visitor: Gülsüm left. The house went. My son won't speak to me. You bought a summer place in Bodrum.", 'v2'],
    [98, "Ahmet: I'm going to my mother's grave in Kars. I was going to write you a letter there.", 'v1'],
    [106, 'Visitor: No need. Let me fill your glass.', 'v2'],
    [112, '[glass being refilled]', 'sfx'],
    [118, "Ahmet: You haven't drunk a drop.", 'v1'],
    [123, "Visitor: I have, Ahmet. I've been drinking it for eighteen years.", 'v2'],
    [131, '[door opens, corridor noise]', 'sfx'],
    [138, '[phone slides into a pocket, rustling]', 'sfx'],
    [146, '[recording continues]', 'sfx'],
  ],
};

export const VOICE_OTHERS = [['Bedtime story for Efe', '20 Feb 2027 · 21:10', 312], ['Recording 002', '2 Mar 2027 · 23:45', 41]];

export const CONTACTS = [['Leyla 🌹', '#B8506E'], ['Taner', '#3F6E8C'], ['Efe 🦁', '#E0A23C'], ['Sister Nurhan', '#7E8A74'], ['Ferda Yılmaz (lawyer)', '#5B6C8C']];

export const PAIRS = [
  [['nausea_msg', 'ismail_tea'], "The nausea started at 23:15; the linden tea arrived at 23:20 and wasn't drunk. The poison wasn't in İsmail's glass."],
  [['nausea_msg', 'voice'], 'Nausea starts no more than two hours after the poison. The rosehip at 22:31 falls right in that window.'],
  [['pillbox', 'depot_msg'], "Ahmet Bey didn't take extra pills. The digoxin came from somewhere else: a drug warehouse."],
  [['kare_comment', 'old_sin'], '"Its been 18 years." The 2009 bankruptcy. The commenter is the partner who was left with the debts.'],
  [['taner_alibi', 'visitor_msg'], "The visitor at the door wasn't Taner: at that hour he was playing backgammon in the dining car."],
];

export const TIMELINE = [
  ['8 Mar 17:55', 'The Eastern Express leaves Ankara', false],
  ['8 Mar 20:30', 'Ahmet and Taner finish dinner', false],
  ['9 Mar 02:00', 'Coroner: time of death 02:00 – 04:00', true],
  ['9 Mar 07:40', 'İsmail Doğan finds the body', false],
];

export const TIPS = {
  p_pills: 'Weekly pill box: the Monday-evening slot is empty, everything from Tuesday morning on is full. Ahmet Bey sent Leyla this photo every evening.',
  p_tray: "The glass on the right is full to the brim and untouched. The flask isn't Ahmet Bey's.",
  voice: 'The recording starts for his grandson Efe. Pay attention at 48 seconds and at 118 seconds.',
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 40, title: 'Breaking', text: 'Eastern Express halted at İliç: passenger found dead in sleeper carriage.' },
  { id: 'taner1', kind: 'msg', chat: 'taner', after: 100, texts: ['did you take the phone', "my uncles pills were in his bag, aunt leyla wanted a photo every evening, look", 'i only had dinner with him. i swear'] },
  { id: 'r_ticket', kind: 'radio', ev: 'kare_comment', text: "Railway records are in. Nevzat Tok bought his ticket on the morning of 2 March, the day after Ahmet Bey's post. Same carriage, compartment 9." },
  { id: 'r_ismail', kind: 'radio', ev: 'ismail_tea', text: "The attendant, İsmail Doğan, admits he took the cash from the wallet. When he found the body, in a panic. A thief, but the linden tea was still sitting there untouched." },
  { id: 'r_lawyer', kind: 'radio', ev: 'voice', text: "Nevzat Tok's lawyer just landed in Erzincan: Sedat Kaya. How a bankrupt warehouse clerk affords the most expensive defence lawyer in Istanbul, we'll talk about later." },
  { id: 'leyla1', kind: 'msg', chat: 'leyla', count: 5, texts: ["i don't know who you are but", 'ahmet wrote last night that someone came to his door', "he didn't say who. please find him"] },
];

export const ACCUSE = {
  who: [
    { id: 'nevzat', label: 'Nevzat Tok' },
    { id: 'taner', label: 'Taner Karahan' },
    { id: 'ismail', label: 'İsmail Doğan' },
    { id: 'accident', label: 'Nobody, he took too many pills' },
  ],
  why: [
    { id: 'revenge', label: 'Revenge for a bankruptcy years ago' },
    { id: 'company', label: 'Control of the company, inheritance' },
    { id: 'robbery', label: 'Money, robbery' },
    { id: 'mercy', label: 'Ending his illness' },
  ],
  answer: { who: 'nevzat', why: 'revenge' },
  claims: [
    { text: "On the advice of my lawyer, Sedat Bey, I'll keep this short: I didn't know Ahmet was on that train. I was going to Kars to see my sister. Coincidence.", ok: ['kare_comment'], reply: "He posted it for everyone to see. The compartment he rode in with his father… I wanted to see it too. Is that a crime?" },
    { text: "I haven't said a word to Ahmet in eighteen years. I saw him in the corridor last night and looked away. I never went into his compartment.", ok: ['voice', 'visitor_msg'], reply: 'I went in. We had a tea. Two old men. What of it?' },
    { text: 'We both drank the rosehip, from the same flask. If it had been poisoned, I\'d be dead too.', ok: ['tray_photo', 'voice'], reply: "I'm diabetic. The doctor won't allow it. …My glass stayed full, yes." },
    { text: 'Ahmet had a bad heart. He took too many pills, an old man getting muddled. How is that my fault?', ok: ['pillbox', 'depot_msg', 'nausea_msg'], reply: "His mother made her rosehip sweet. I made mine sour, to cover the taste of the pills. I took them from the warehouse a little at a time, over three months. He drank, I watched. Then I went back to my compartment and slept. First time in eighteen years I slept." },
  ],
};

export const ENDING = {
  title: 'Nevzat Tok was taken off the train at İliç at 11:40.',
  paras: [
    'He had brewed the rosehip at home in Ankara, in his own kitchen. The digoxin came from the drug warehouse where he worked, a little at a time, over three months.',
    'He bought the ticket the night he saw Ahmet\'s post on Kare. "The compartment I rode in with my father," it said. "I wanted to ride with him one last time too," he told us.',
    'His lawyer, Sedat Kaya, arrived at the end of the interview and called the statement "extracted under pressure from an old man". Nobody asked how a warehouse clerk was paying his fees. Not yet.',
    'In Ahmet Bey\'s bag they found a letter to Nevzat, written but never sent. Its first line read: "Partner, I owe you."',
  ],
  art: 'train|KARS|snow', credit: 'Eastern Express · 8 March 2027',
  motive: 'You found Nevzat, but you got the motive wrong. Sedat Kaya spotted it in the first minute; the statement was struck from the file.',
  weak: "You couldn't break Nevzat's lies. Sedat Kaya had his client back on the train within the hour. He got off in Kars and was never seen again.",
  wrong: {
    taner: 'Taner Karahan was detained. But when the poison was drunk he was playing backgammon in the dining car in front of half the carriage. The feud with his uncle was real; the rosehip wasn\'t his.',
    ismail: "İsmail Doğan had taken the cash from the wallet. But Ahmet Bey never touched the linden tea he brought; the nausea had started before it.",
    accident: 'The case was closed as "an elderly heart patient who mixed up his dose". Nevzat Tok got off the train in Kars and dropped his green flask in a bin.',
  },
};
