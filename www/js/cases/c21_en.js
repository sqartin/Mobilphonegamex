// "Podcast": case data (Chapter 21, Cihangir, Season 3 opener).

export const META = { title: 'Podcast', place: 'Cihangir, Istanbul', season: 3 };

export const CASE = {
  id: 21,
  fileNo: '2027/0311',
  owner: 'Nil Ersoy',
  tagline: 'Podcaster Nil Ersoy was digging into the 2009 murder of a schoolgirl. She was missing for two days. Her phone holds hundreds of hours of tape; someone said one word too many.',
  briefing: [
    '"I\'m Nil Ersoy. Some files never close; someone keeps them closed." That\'s how episode 7 of her podcast opened. Episode 8 was never recorded.',
    '11 March, 08:30. The old Firuzağa School in Cihangir, under restoration. Workers found Nil Ersoy, 34, in the coal cellar. She had been missing since Tuesday evening.',
    'Nil was investigating Gizem Akın, found dead in this school\'s back garden in 2009. That file has been open for eighteen years.',
  ],
  radio: 'The phone\'s on the charger, waking up. Hundreds of hours of recordings on it. You don\'t need to listen to all of them. Find the one sentence you need to hear.',
  phone: 'Found in the inside pocket of her coat, battery dead. Charged at the station: 18%. Locked with a password.',
  pinHints: ['Fill in the missing letters on the sticker on the case. Nil talked about the notes she kept at night. (gece = night, defter = notebook)', 'The podcast is called Gece Defteri. You can type it without the space.'],
  date: 'Thursday, 11 March', dateShort: 'Thu 11 Mar', clock: '11:20', battery: 18,
  rain: false, wifi: 'Cihangir_Ev', device: 'Nova 8',
  weather: { temp: '8°', place: 'Beyoğlu, overcast', city: 'Istanbul', now: 'Overcast · Feels like 5°', desc: 'Drizzle towards evening', note: 'Tuesday 21:00: 7°, light northerly. The old school has no electricity; there\'s a single floodlight on the restoration scaffolding.' },
  map: { street: 'Sıraselviler Cd.', water: 'Bosphorus' },
  lock: [
    ['Ilgın (7)', 'did your phone come on? did someone open it? nil?', '09:40'],
    ['Muzaffer Hoca', 'Your sister called, she\'s asking about you…', '19:30'],
    ['Sevim Akın', 'Nil dear where are you', '18:02'],
    ['Podcast Stüdyo', 'B08 draft untouched for 2 days', '09:00', 'mail'],
  ],
  question: 'Who is responsible for Nil Ersoy\'s death?',
  room: 'Interview room · Beyoğlu District Police · 14:10',
  victim: {
    name: 'Nil Ersoy', age: 34, job: 'True-crime podcaster',
    facts: [
      ['Address', 'Akarsu Yokuşu, Cihangir'],
      ['Found', '11 March 08:30, old Firuzağa School, cellar coal store'],
      ['On her case', 'A half-scratched sticker: "_ECE DEF_ER_ · new episode every Tuesday". Her own podcast\'s logo: a moon and an open notebook.'],
      ['Investigating', 'Gizem Akın, 17. Found dead in the back garden of the same school on 15 November 2009. Nobody was ever charged.'],
    ],
    coroner: 'Time of death Tuesday between 21:00 and 23:00. Injuries consistent with a fall down the cellar stairs; but there is a second blow to the back of the neck that the fall doesn\'t explain. In her coat pocket: her phone and the empty case of an audio recorder. No recorder.',
    lockType: 'word',
    pin: 'gecedefteri',
  },
  suspects: [
    { id: 'ufuk', name: 'Ufuk Sever', role: 'The 2009 suspect', note: 'Gizem\'s boyfriend at the time. Detained in 2009 and released. Furious ever since Nil named him on the podcast.', color: '#5B7CC9' },
    { id: 'emir', name: 'Emir Doğan', role: 'Former producer and partner', note: 'They split in January. He was threatening to sue over the podcast\'s name and money.', color: '#C9961B' },
    { id: 'kader', name: 'Kader Yıldız', role: 'Restoration contractor', note: 'The body was found on his site. He wrote to Nil: "come in again and I call the police".', color: '#6F7A66' },
    { id: 'muzaffer', name: 'Muzaffer Tan', role: 'Gizem\'s literature teacher, retired', note: 'A witness who gave the podcast an interview. Says he was at home on Tuesday evening.', color: '#8A6E4B' },
  ],
};

export const EVIDENCE = {
  emir_threat:  { title: 'Emir: "put it out without me and i\'ll finish you"', time: '9 Mar 16:02', note: 'Over the podcast\'s name and sponsor money. Angry, but proves nothing on its own.', app: 'Chat' },
  emir_story:   { title: 'Emir\'s story: Moda Sahnesi, live', time: '9 Mar 21:20', note: 'On Tuesday night Emir was on stage in Kadıköy. His location was in Moda from 21:05 to 23:40.', app: 'Kare', alibi: 'emir' },
  ufuk_mail:    { title: 'Ufuk: "say my name one more time"', time: '9 Mar 21:40', note: 'The anger of a man who lived eighteen years as "the killer".', app: 'Mail' },
  kader_mail:   { title: 'Contractor: "only I and Muzaffer Hoca have keys"', time: '8 Mar 10:15', note: 'Two people could open the school. One of them was in Bursa that evening.', app: 'Mail', key: true },
  kader_story:  { title: 'Kader\'s story: Bursa', time: '9 Mar 21:15', note: 'The contractor was at a business dinner in Bursa on Tuesday evening.', app: 'Kare', alibi: 'kader' },
  voice_slip:   { title: 'B07 tape: "those silver moon earrings"', time: '6 Mar 15:10', note: 'Muzaffer mentions the shape of the earring. When Nil asks how he knows, he changes the subject.', app: 'Voice Recorder', key: true },
  mother_msg:   { title: 'Sevim Akın: "i never told anyone it was a moon"', time: '8 Mar 11:41', note: 'Her mother bought the earrings. She never even told the police their shape.', app: 'Chat', key: true },
  report_2009:  { title: '2009 scene report: "one earring (silver)"', time: '2 Mar 16:30', note: 'No shape in the official record. The other earring was never found.', app: 'Gallery', key: true },
  press_mail:   { title: 'Newspaper archive: no article mentions a shape', time: '7 Mar 12:05', note: '41 articles searched. "Earring" appears three times, "moon" never.', app: 'Mail' },
  roster_2009:  { title: 'Duty roster: 14.11.2009 study-hall teacher M. TAN', time: '9 Mar 14:22', note: 'On the Saturday Gizem died, the teacher on duty at the school was Muzaffer Tan. He told police he was at home.', app: 'Gallery', key: true },
  note_meet:    { title: 'Note: "21:00 old school gate. he has the key"', time: '9 Mar 17:50', note: 'Muzaffer called at 17:42; the meeting was his idea.', app: 'Notes', key: true },
  gate_photo:   { title: 'School gate, 21:02: a man with a cane and a beret', time: '9 Mar 21:02', note: 'The last photo Nil took. A man in a beige coat and a beret, leaning on a cane, waiting at the gate.', app: 'Gallery', key: true },
  sister_last:  { title: 'Nil: "hoca\'s here. we\'re going in"', time: '9 Mar 21:06', note: 'Nil\'s last message to her sister.', app: 'Chat', key: true },
  coat_post:    { title: 'Alumni: "Muzaffer Hoca is there every day"', time: '17 Feb 13:00', note: 'Beige coat, beret, cane. And a volunteer on the restoration.', app: 'Kare', key: true },
  muz_wait:     { title: 'Muzaffer: "you didn\'t come last night, i waited"', time: '10 Mar 09:15', note: 'Written the next morning, as if the meeting never happened.', app: 'Chat' },
};

export const HINTS = [
  'The password is a word. Fill in the missing letters on the sticker on the case.',
  'Read Nil\'s chat with her sister. Where was she going on Tuesday evening, and with whom?',
  'Play the B07 tape in Voice Recorder. One line holds a detail only the killer could know.',
  'What was Gizem\'s mother asked? Compare it with the 2009 report in the Gallery.',
  'The stories in Kare show a place and a time. Look at the alumni post in the feed too.',
  'Check Info on the last photo in the Gallery. Who\'s waiting at the gate?',
  'Who had the key to the school? Check the mail.',
  'Who was on duty at the school that Saturday in 2009? There\'s a roster in the Gallery.',
];

export const CHATS = [
  {
    id: 'ilgin', name: 'Ilgın', initials: 'I', color: '#D16B8E', last: '09:40', unread: 7,
    status: 'last seen 09:41',
    days: [
      { day: '9 March', msgs: [
        ['me', 'meeting muzaffer hoca at the school tonight. at 9', '18:10'],
        ['them', 'at night?? nil are you insane', '18:11'],
        ['me', 'he has the key. he\'s going to show me gizem\'s classroom', '18:12'],
        ['me', 'and i need to ask him something', '18:12'],
        ['them', 'what', '18:13'],
        ['me', 'the earring. i need to ask him to his face', '18:15'],
        ['them', 'at least take emir with you', '18:16'],
        ['me', 'you know emir and i aren\'t talking. my location\'s on for you', '18:17'],
        ['me', 'hoca\'s here. we\'re going in', '21:06', { ev: 'sister_last' }],
        ['them', 'ok text me when you\'re out', '21:07'],
        ['them', 'nil?', '22:30'],
        ['me', 'Missed voice call', '23:10', { sys: true }],
        ['them', 'nil answer me', '23:45'],
      ]},
      { day: '10 March', msgs: [
        ['them', 'your location\'s stuck at the school, phone\'s off', '07:02'],
        ['them', 'i\'m going to the police', '07:05'],
      ]},
      { day: '11 March', msgs: [
        ['them', 'did your phone come on? did someone open it? nil?', '09:40'],
      ]},
    ],
  },
  {
    id: 'muzaffer', name: 'Muzaffer Hoca', initials: 'MT', color: '#8A6E4B', last: '19:30', unread: 2,
    status: 'last seen yesterday',
    days: [
      { day: '4 March', msgs: [
        ['me', 'Hello Muzaffer Hocam, this is Nil Ersoy. I\'d like to talk to you about Gizem Akın.', '10:20'],
        ['them', 'My dear, I\'m old-fashioned, I don\'t like talking on the phone. Come for tea on Saturday. Opposite the Firuzağa Mosque, third floor.', '12:48'],
      ]},
      { day: '6 March', msgs: [
        ['me', 'thank you for the tea hocam 🙏', '17:30'],
        ['them', 'Let me hear it before it goes out, my dear. I\'m old, I must have rambled.', '17:52'],
      ]},
      { day: '10 March', msgs: [
        ['them', 'You didn\'t come last night, my dear. I waited outside the school for half an hour and got cold. I hope all is well.', '09:15', { ev: 'muz_wait' }],
        ['them', 'Your sister called, she\'s asking about you. I\'m worried.', '19:30'],
      ]},
    ],
  },
  {
    id: 'sevim', name: 'Sevim Akın', initials: 'SA', color: '#7E6B8F', last: '18:02', unread: 1,
    status: 'last seen 18:10',
    days: [
      { day: '8 March', msgs: [
        ['me', 'sevim abla sorry to bother you. one question. did you ever tell anyone what shape the earring was? the papers, the police?', '11:02'],
        ['them', 'No one, my dear. Even to the police I said "earring", I said "silver". They never asked the shape.', '11:40'],
        ['them', 'I bought her those moon earrings myself. From the Grand Bazaar, for her sixteenth birthday. We buried one with her. Nobody ever saw the other.', '11:41', { ev: 'mother_msg' }],
        ['them', 'Why do you ask, my dear', '11:45'],
        ['me', 'i\'ll explain later. i promise', '11:58'],
      ]},
      { day: '10 March', msgs: [
        ['them', 'Nil dear where are you', '18:02'],
      ]},
    ],
  },
  {
    id: 'emir', name: 'Emir', initials: 'E', color: '#C9961B', last: '16:05', unread: 0,
    status: 'last seen 10:31',
    days: [
      { day: '14 January', msgs: [
        ['them', 'you signed the sponsor deal without me', '23:40'],
        ['me', 'the channel is in my name emir. everything is in my name', '23:52'],
        ['them', 'three years. three years i set up that mic', '23:53'],
      ]},
      { day: '9 March', msgs: [
        ['them', 'gece defteri is my work too nil. half or we go to court', '16:01'],
        ['them', 'put this episode out without me and i\'ll finish you', '16:02', { ev: 'emir_threat' }],
        ['me', 'tell your lawyer to write to me', '16:05'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Ilgın', type: 'missed', time: '09:38', day: 'Today' },
  { name: 'Ilgın', type: 'missed', time: '07:00', day: '10 Mar' },
  { name: 'Ilgın', type: 'missed', time: '23:10', day: '9 Mar' },
  { name: 'Muzaffer Hoca', type: 'in', time: '17:42', day: '9 Mar', dur: '3 min' },
  { name: 'Gülten Hanım (school secretary)', type: 'out', time: '13:10', day: '9 Mar', dur: '6 min' },
  { name: 'Sevim Akın', type: 'out', time: '11:00', day: '8 Mar', dur: 'no answer' },
  { name: 'Emir', type: 'missed', time: '00:12', day: '15 Jan' },
];

export const MAILS = [
  {
    id: 'm1', from: 'Ufuk Sever', addr: 'ufuksever.firin@posta.com', subject: '(no subject)', time: '21:40', date: '9 Mar', unread: true, ev: 'ufuk_mail',
    body: [
      'Say my name on your podcast one more time and I\'ll come with a lawyer. If I can\'t find a lawyer, I\'ll come myself.',
      'For eighteen years I\'ve lived in this neighbourhood as "the killer". My mother couldn\'t go to the corner shop. And you\'re digging it up for three episodes\' worth of money?',
      'I loved Gizem. Nobody ever asked me that.',
    ],
  },
  {
    id: 'm2', from: 'Kader Yıldız', addr: 'kader@yildizrestorasyon.com.tr', subject: 'Re: the site', time: '10:15', date: '8 Mar', unread: false, ev: 'kader_mail',
    body: [
      'Ms Nil,',
      'My team saw you in the site garden on Saturday afternoon. The building is listed and dangerous; the cellar stairs have no railing.',
      'If you come in again without permission I\'ll call the police. Only I and our volunteer Muzaffer Hoca have keys. Even Hoca doesn\'t go in after dark.',
      'Kader Yıldız\nYıldız Restorasyon',
    ],
  },
  {
    id: 'm3', from: 'Newspaper Archive Service', addr: 'arsiv@gazetearsivi.com.tr', subject: 'Your search results: "Gizem Akın" 2009–2010', time: '12:05', date: '7 Mar', unread: false, ev: 'press_mail',
    body: [
      '41 articles found.',
      'The word "earring" appears in 3 articles: "one earring missing" (2), "her jewellery intact" (1).',
      'The words "moon", "crescent", "star" never appear alongside "earring" in any article.',
    ],
  },
  {
    id: 'm4', from: 'Podcast Stüdyo', addr: 'bildirim@podcaststudyo.app', subject: 'B08 draft untouched for 2 days', time: '09:00', date: '11 Mar', unread: true,
    body: ['Your draft "Gece Defteri · B08" hasn\'t been edited since Tuesday. Release date: Tuesday 16 March.'],
  },
  {
    id: 'm5', from: 'Podcast Stüdyo', addr: 'bildirim@podcaststudyo.app', subject: 'B06 hit 120K plays this week', time: '10:00', date: '5 Mar', unread: false,
    body: ['Congratulations! "B06 · A Mother\'s Eighteen Years" was played 120,412 times this week.'],
  },
];

export const SMS = [
  { from: 'Courier', text: 'Your spare battery for the Zoom H1 recorder has been delivered.', time: '5 Mar' },
  { from: 'Bank', text: 'Card payment of 2,400.00 TL: ARŞİV TARAMA HİZMETLERİ', time: '7 Mar' },
];

export const NOTES = [
  { id: 'n1', title: 'tuesday', date: '9 Mar 17:50', ev: 'note_meet', body: 'M.T. called 17:42. his voice was strange.\n"let\'s talk before the episode goes out. i\'ll show you gizem\'s classroom"\n21:00 old school gate. he has the key.\ntell ılgın.\ncharge the H1. record.' },
  { id: 'n2', title: 'earring', date: '7 Mar 01:14', body: 'he said MOON earring.\nnot in a single article. even the report just says "one earring (silver)".\nhow does M.T. know?\nask sevim abla. don\'t ask ufuk.' },
  { id: 'n3', title: 'ufuk', date: '1 Mar', body: 'that saturday evening ufuk was kneading dough at the bakery in tophane. in 2009 nobody asked the bakery.\napologise to him in b08. properly.' },
  { id: 'n4', title: 'B08 intro', date: '8 Mar 23:30', body: '"some files never close.\nsomeone just keeps them closed."\n\n(don\'t let your voice shake when you record this)' },
];

export const PHOTOS = [
  { id: 'p_gate', art: 'street|OLD FİRUZAĞA SCHOOL · someone waiting at the gate|night|#C8B58A', date: '9 Mar 2027', time: '21:02', file: 'IMG_20270309_210244.jpg', cam: 'Rear camera · Night mode', size: '1.9 MB', loc: 'Firuzağa, Beyoğlu', ev: 'gate_photo' },
  { id: 'p_roster', art: 'doc|WEEKEND STUDY HALL DUTY · Sat 14.11.2009 · On duty: M. TAN', date: '9 Mar 2027', time: '14:22', file: 'IMG_20270309_142210.jpg', cam: 'Rear camera · Document', size: '1.4 MB', loc: 'Gülten Hanım\'s flat, Cihangir', ev: 'roster_2009' },
  { id: 'p_report', art: 'doc|SCENE REPORT · 15.11.2009 · on the body: watch, necklace, one earring (silver)', date: '2 Mar 2027', time: '16:30', file: 'tutanak_2009_s3.jpg', cam: 'Document scanner', size: '0.9 MB', loc: 'Çağlayan Courthouse archive', ev: 'report_2009' },
  { id: 'p_board', art: 'office|GİZEM · 14.11.2009 · ufuk? · M.T.?', date: '8 Mar 2027', time: '23:40', file: 'IMG_20270308_234011.jpg', cam: 'Rear camera', size: '2.6 MB', loc: 'Akarsu Yokuşu, Cihangir' },
  { id: 'p_gizem', art: 'portrait|Gizem Akın · 2009|day|#2F4F7F', date: '27 Feb 2027', time: '14:40', file: 'IMG_20270227_144002.jpg', cam: 'Rear camera (photo of an old print)', size: '1.7 MB', loc: 'Sevim Akın\'s home' },
  { id: 'p_tea', art: 'cafe|saturday · two teas, one gone cold', date: '6 Mar 2027', time: '16:48', file: 'IMG_20270306_164801.jpg', cam: 'Rear camera', size: '2.3 MB', loc: 'Firuzağa, Beyoğlu' },
  { id: 'p_school', art: 'building|OLD FİRUZAĞA SCHOOL · 1911|day', date: '6 Mar 2027', time: '13:05', file: 'IMG_20270306_130512.jpg', cam: 'Rear camera', size: '3.4 MB', loc: 'Firuzağa, Beyoğlu' },
  { id: 'p_cihangir', art: 'street|CİHANGİR|dusk', date: '1 Mar 2027', time: '18:12', file: 'IMG_20270301_181200.jpg', cam: 'Rear camera', size: '2.8 MB', loc: 'Cihangir' },
];

export const CONTACTS = [['Ilgın', '#D16B8E'], ['Sevim Akın', '#7E6B8F'], ['Muzaffer Hoca', '#8A6E4B'], ['Emir', '#C9961B'], ['Gülten Hanım (school secretary)', '#6F7A66'], ['Mum', '#B85B5B']];

export const KARE = {
  me: { user: 'gecedefteri.pod', name: 'Nil Ersoy', bio: 'true crime · Istanbul\nnew episode every Tuesday 🌙📓', posts: 96, followers: '48.3K', following: 214 },
  stories: [
    { user: 'emirdogan.ses', color: '#C9961B', art: 'party|LIVE · MODA SAHNESİ|night', time: '2 d', caption: 'on stage tonight. sold out 🎙️', meta: 'Moda Sahnesi, Kadıköy · 21:20', ev: 'emir_story' },
    { user: 'yildizrestorasyon', color: '#6F7A66', art: 'cafe|Bursa · business dinner', time: '2 d', caption: 'New project signed in Bursa 🤝', meta: 'Bursa · 21:15', ev: 'kader_story' },
    { user: 'ilgin.ersoy', color: '#D16B8E', art: 'street||night', time: '1 d', caption: 'if anyone sees my sister please tell me', meta: 'Ankara · yesterday 08:10' },
  ],
  feed: [
    { user: 'firuzagaokulu.mezunlari', color: '#8A6E4B', art: 'portrait|Muzaffer Hoca · beige coat, beret, cane|day|#C8B58A', loc: 'Old Firuzağa School', likes: '412', caption: 'Our retired literature teacher Muzaffer Tan is volunteering on the restoration of our old building. This winter he\'s there almost every day! 🙏', time: '17 February', ev: 'coat_post', comments: [['gecedefteri.pod', 'how lovely 🙏'], ['eski.mezun_86', 'hocam still the same beret 😄']] },
    { user: 'gecedefteri.pod', color: '#2F4F7F', art: 'portrait|Gizem Akın · 2009|day|#2F4F7F', loc: 'Cihangir', likes: '6,880', caption: 'B06 is out: "A Mother\'s Eighteen Years." Sevim Akın speaks for the first time.', time: '5 March', comments: [['ufuk.sever', 'enough already'], ['sevim.akin', 'thank you my dear']] },
  ],
  myGrid: ['portrait||day|#2F4F7F', 'street|CİHANGİR|dusk', 'office|B06', 'cafe||day', 'building||day', 'doc|2009'],
};

export const VOICE = {
  name: 'B07 · Muzaffer Tan (raw)',
  date: '6 Mar 2027, 15:10',
  dur: 150,
  ev: 'voice_slip',
  lines: [
    [1, '[teaspoon, clink of a glass]', 'sfx'],
    [5, 'Nil: We\'re recording. Hocam, could you introduce yourself?', 'v1'],
    [11, 'Muzaffer: Muzaffer Tan. Thirty-one years teaching literature. Gizem was my student.', 'v2'],
    [20, 'Nil: What kind of student was she?', 'v1'],
    [25, 'Muzaffer: She read Cemal Süreya. Does a seventeen-year-old girl read Cemal Süreya? She did.', 'v2'],
    [36, '[long silence]', 'sfx'],
    [42, 'Nil: Do you remember 14 November?', 'v1'],
    [47, 'Muzaffer: It was a Saturday. I was at home, with my late wife Nevin. I told the police that too.', 'v2'],
    [58, 'Muzaffer: Gizem was wearing those silver moon earrings that day as well. One was never found, was it? Such a shame.', 'v2'],
    [70, '[spoon set down on a saucer]', 'sfx'],
    [74, 'Nil: How do you know the earrings were moons, hocam?', 'v1'],
    [80, 'Muzaffer: ...She wore them every day. A teacher knows his student.', 'v2'],
    [88, 'Nil: But that day was a Saturday. You were at home.', 'v1'],
    [94, 'Muzaffer: Your tea\'s gone cold, my dear.', 'v2'],
    [102, '[chair creaks]', 'sfx'],
    [108, 'Muzaffer: I still have the key to the school, you know. I volunteer on the restoration. If you like, I\'ll show you Gizem\'s classroom.', 'v2'],
    [122, 'Nil: Maybe another day.', 'v1'],
    [128, 'Muzaffer: Another day, then.', 'v2'],
    [136, 'Nil: I\'m stopping the tape, hocam. Thank you.', 'v1'],
    [143, '[recording stops]', 'sfx'],
  ],
};

export const VOICE_OTHERS = [['B06 · Sevim Akın', '27 Feb 2027 · 14:02', 1840], ['B05 · Ufuk Sever (phone, hung up after 4 min)', '20 Feb 2027 · 22:10', 241], ['B08 intro, take 1', '8 Mar 2027 · 23:35', 22]];

export const FIND = [
  { name: 'Emir Doğan', color: '#C9961B', place: 'Moda Sahnesi, Kadıköy', time: 'Here Tuesday 21:05 – 23:40', status: 'Sharing since January (forgot to turn it off)', x: 0.78, y: 0.72, ev: 'emir_story' },
  { name: 'Ilgın', color: '#D16B8E', place: 'Çankaya, Ankara', time: 'Now', status: 'Sharing', x: 0.9, y: 0.12 },
];

export const PAIRS = [
  [['gate_photo', 'coat_post'], 'The man waiting at the gate in a beige coat and beret, with a cane: Muzaffer Tan.'],
  [['voice_slip', 'mother_msg'], 'Apart from her mother, the only person who knew the earring was a moon is Muzaffer.'],
  [['report_2009', 'press_mail'], 'Not in the report, not in the papers: the earring\'s shape is written nowhere.'],
  [['muz_wait', 'sister_last'], 'He says "you didn\'t come, I waited". At 21:06 Nil wrote "hoca\'s here, we\'re going in".'],
  [['kader_mail', 'kader_story'], 'Two people had keys. Kader was in Bursa that evening.'],
];

export const TIMELINE = [
  ['9 Mar 21:00', 'Coroner: time of death 21:00 – 23:00', true],
  ['11 Mar 08:30', 'Restoration workers find Nil in the cellar', false],
];

export const TIPS = {
  voice: 'The raw interview tape. Pay attention from second 58 on.',
  p_gate: 'Nil\'s last photo. The figure at the gate: the clothes, the hand. Have you seen this man somewhere else?',
  p_roster: '14 November 2009 was a Saturday.',
  p_report: 'Look at how the report describes the earring.',
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 35, title: 'News', text: 'Podcaster Nil Ersoy, missing for two days, found dead in an old school building under restoration in Cihangir.' },
  { id: 'muz1', kind: 'msg', chat: 'muzaffer', after: 110, texts: ['Whoever has opened this phone', 'Give me Nil\'s recordings, I\'ll pass them on to her family.', 'Please don\'t broadcast an old man\'s voice as an episode. I\'m asking you kindly.'] },
  { id: 'r_voice', kind: 'radio', ev: 'voice_slip', text: 'A moon earring. No shape in the report, none in the papers. A mother knows that. So does someone who saw the earring in her ear that day.' },
  { id: 'emir1', kind: 'msg', chat: 'emir', read: 'emir', after: 150, texts: ['they\'re saying they found nil', 'whoever opened her phone: tuesday night i was on stage in moda, two hundred people saw me', 'don\'t delete b07. that tape was her last work'] },
  { id: 'r_alibi', kind: 'radio', ev: 'emir_story', text: 'Emir Doğan was at Moda Sahnesi on Tuesday night. Ticketed audience, cameras, the sound desk recording. A bitter partner, but he was across the water.' },
  { id: 'r_roster', kind: 'radio', ev: 'roster_2009', text: '14 November 2009, study-hall duty: M. Tan. His wife said "he was home" and nobody checked the roster. Eighteen years.' },
];

export const ACCUSE = {
  who: [
    { id: 'ufuk', label: 'Ufuk Sever' },
    { id: 'emir', label: 'Emir Doğan' },
    { id: 'kader', label: 'Kader Yıldız' },
    { id: 'muzaffer', label: 'Muzaffer Tan' },
    { id: 'accident', label: 'Nobody, an accident in the cellar' },
  ],
  why: [
    { id: 'money', label: 'The podcast\'s name and money' },
    { id: 'stigma', label: 'Years of being branded "the killer"' },
    { id: 'site', label: 'Trespassing on the building site' },
    { id: 'past', label: 'Exposure as the real killer from 2009' },
  ],
  answer: { who: 'muzaffer', why: 'past' },
  claims: [
    { text: 'We were going to meet on Tuesday evening, yes. But Nil didn\'t come. I waited outside the gate for half an hour and went home. I even sent her a message the next morning.', ok: ['gate_photo', 'sister_last', 'coat_post'], reply: 'She came... We talked a little at the gate. Then I left. We didn\'t go in.' },
    { text: 'We couldn\'t have gone in anyway. The contractor has the key to the school, not me.', ok: ['kader_mail', 'voice_slip'], reply: 'They gave me a copy because I volunteer. I forgot. I\'m old.' },
    { text: 'I must have read in the papers that the earring was a moon. Everyone knew back then.', ok: ['mother_msg', 'report_2009', 'press_mail'], reply: 'Then her mother must have said it at some point... Or Gizem mentioned it in class. I don\'t remember.' },
    { text: 'In 2009, that Saturday, I was at home. My late wife gave a statement. I wasn\'t at the school.', ok: ['roster_2009'], reply: '...Nevin didn\'t know. I told her "I was home" and she told the police the same. At the top of the cellar stairs Nil asked me about the earring. In eighteen years nobody had asked.' },
  ],
};

export const ENDING = {
  title: 'Muzaffer Tan was arrested at 15:40.',
  paras: [
    'After the last question he took off his glasses, wiped them, put them back on. "She read Cemal Süreya," he said. Then he told them.',
    'On 14 November 2009 he was on study-hall duty at the school. Gizem stayed behind after the session; she wanted to talk to him about something. That conversation ended in the back garden. He kept one of the earrings in a tobacco tin for eighteen years. His wife lied because she believed him.',
    'The only word that slipped out in the interview was "moon". When he saw Nil\'s face, he knew. On Tuesday evening he took her to the school "to show her Gizem\'s classroom". At the top of the cellar stairs Nil asked about the earring. He took the recorder from her pocket but never noticed the phone.',
    'In Muzaffer\'s flat the police found two things: a single silver moon earring in a tobacco tin, and Nil\'s recorder. Episode 8 of Gece Defteri came out a month later in Ilgın\'s voice. It opened with an apology to Ufuk Sever and closed with one sentence from Sevim Akın: "I took the other one to my daughter too."',
  ],
  art: 'building|OLD FİRUZAĞA SCHOOL|dusk', credit: 'Gece Defteri · B08 · for Gizem and Nil',
  motive: 'You were right to suspect Muzaffer, but you got the motive wrong. His lawyer painted him as "a confused old witness"; the 2009 file stayed open.',
  weak: 'You couldn\'t break the lies in Muzaffer\'s statement. An old, respected teacher with a cane went home that evening. The tobacco tin was never opened.',
  wrong: {
    ufuk: 'Ufuk was detained for the second time in his life. That evening he was on the night shift at the bakery in Tophane; four people saw him at the dough. Eighteen years later he was back in the same interview room. On his way out he didn\'t look at anyone.',
    emir: 'On Tuesday night Emir was on stage at Moda Sahnesi in front of two hundred people. The following week he took Nil\'s raw tapes to her family himself.',
    kader: 'Kader Yıldız was in Bursa that evening. In his first statement he said who had the second key; nobody wrote it down.',
    accident: 'The file was closed as a fall in the cellar. Nil\'s recorder was never found. The 2009 file entered its nineteenth year.',
  },
};
