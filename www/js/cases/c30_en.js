// "The Last File": chapter 30, season finale. The phone of Inspector Aylin Sarp.

export const META = { title: 'The Last File', place: 'Vatan Street, Istanbul', season: 3 };

export const CASE = {
  id: 30,
  fileNo: '2027/1231',
  owner: 'Aylin Sarp',
  tagline: 'This time the phone belongs to Inspector Aylin. She was attacked in her own building\'s car park. She\'s alive.',
  briefing: [
    '31 December, 00:20. Istanbul Police Headquarters, Vatan Street. Car park level B2.',
    'Inspector Aylin Sarp was found unconscious next to her car at 23:34. Severe head injury; she\'s in surgery at Cerrahpaşa. Alive.',
    'The car park cameras were "under maintenance" at the time. Her phone had slid under the car. Chief Inspector Ekinci didn\'t give it to the tech unit. She gave it to you.',
  ],
  radio: 'This is Chief Inspector Nazlı Ekinci. Aylin\'s radio is with me now. Nobody but you opens that phone. Don\'t tell anyone anything. I don\'t know who we can trust in this building.',
  radioFrom: 'Radio · Chief Inspector Nazlı Ekinci',
  phone: 'Found under the car, screen down. No cracks, 9% battery. The lock screen doesn\'t want digits; it wants a word.',
  pinHints: [
    'The note on her desk: the first case you solved together. What was the game\'s first chapter called?',
    'The first case was called \'Son Kare\'. Type it without a space.',
  ],
  date: 'Friday, 31 December', dateShort: 'Fri 31 Dec', clock: '01:20', battery: 9,
  rain: false, wifi: 'IEM_PERSONEL', device: 'Nova 8',
  weather: { temp: '3°', place: 'Fatih, clear', city: 'Fatih', now: 'Clear · Feels like 0°', desc: 'Clear and still until morning', note: 'Last night was dry. Harbiye to Vatan Street is 15–20 minutes in night traffic.' },
  map: { street: 'Vatan Cd.', water: 'Golden Horn' },
  lock: [
    ['Rıza Demir · Deputy Chief', 'Aylin? Just heard the news…', '23:58'],
    ['İpek', 'abla where are you savcı is waiting at the door', '23:12'],
    ['Nazlı Ekinci', 'did you call? at the school show, will call after', '22:58'],
    ['0532 400 77 07', 'Incoming call · 0:41', '22:51', 'phone'],
  ],
  question: 'Who attacked Inspector Aylin Sarp?',
  room: 'Interview room · Vatan Street, 4th floor · 05:50',
  victim: {
    name: 'Aylin Sarp', age: 44, job: 'Inspector, Homicide',
    reportTitle: 'Scene and hospital report',
    facts: [
      ['Found', '30 December 23:34, police HQ car park B2, next to her car. Alive.'],
      ['Condition', 'Cerrahpaşa, intensive care. Out of surgery, unconscious.'],
      ['Sticky note on her desk', '"password: the name of the first case we solved together" (she always used the Turkish file names)'],
      ['Cat', 'Savcı ("Prosecutor"). Staying with her sister İpek tonight.'],
    ],
    coroner: 'A single blow to the back of the head: not from a fall, from a hard object. Attack between 23:10 and 23:30. Half a gloved handprint on the car door. Bag, wallet, gun all there; nothing taken. The phone\'s voice recorder stayed on for 25 minutes.',
    pin: 'sonkare', lockType: 'word',
  },
  suspects: [
    { id: 'riza', name: 'Rıza Demir', role: 'Deputy Police Chief, Aylin\'s boss', note: 'Says he was giving a speech at the Police Foundation gala in Harbiye at the time of the attack; the foundation\'s post says so too. Wants to run the investigation personally.', color: '#3E4A61' },
    { id: 'orhan', name: 'Orhan Karaca', role: 'Defendant in the İzmir port case', note: 'Aylin had him arrested in İzmir in October. Released last week pending trial, and texted Aylin: "I haven\'t forgotten you."', color: '#B8752E' },
    { id: 'selim', name: 'Selim Okur', role: 'Deputy inspector, Aylin\'s team', note: 'Last week Aylin reported him to Internal Affairs for leaking case information. Selim said she\'d thrown away nine years of partnership.', color: '#5B7CC9' },
    { id: 'huseyin', name: 'Hüseyin Kaplan', role: 'B2 car park duty technician', note: 'He switched the cameras off at 23:00, and he found Aylin at 23:34.', color: '#6F7A66' },
  ],
};

export const EVIDENCE = {
  rd_note:       { title: 'Aylin\'s note: "0532 400 77 07 · who is R.D.?"', time: '29 Dec 21:20', note: 'Five cases, one number, one lawyer. Aylin had been hunting the same man for months.', app: 'Notes', key: true },
  baz_note:      { title: 'Cell records: this building by day, Anadoluhisarı by night', time: '29 Dec 21:40', note: 'The number sits on Vatan Street during office hours. In Ankara on 22 August. Cengiz\'s Passat parked outside a house in Anadoluhisarı.', app: 'Notes', key: true },
  ankara_duty:   { title: 'Personnel: only one person on the 22 August Ankara trip', time: '30 Dec 11:05', note: 'Deputy Police Chief Rıza Demir. Accompanied by: civilian driver Cengiz Aksoy.', app: 'Mail', key: true },
  call_0532:     { title: '22:51: 0532 400 77 07 calls Aylin', time: '30 Dec 22:51', note: '"B2, eleven ten. Bring the ledger." Aylin recognised the voice; she didn\'t write the name.', app: 'Phone', key: true },
  gala_program:  { title: 'Gala programme: speech at 22:15', time: '15 Dec 10:00', note: 'Rıza Demir\'s speech is at 22:15. Dress code: black tie. Aylin was invited and didn\'t go.', app: 'Mail', key: true },
  gala_post:     { title: 'Foundation story: "at the podium at 23:05"', time: '30 Dec 22:16', note: 'Posted at 23:05, but the photo was taken at 22:16. The alibi runs out an hour early.', app: 'Kare', key: true },
  dashcam:       { title: 'Dashcam, 23:11: a man in a bow tie', time: '30 Dec 23:11', note: 'The parked camera detected motion. Black jacket, white shirt, bow tie. Not a uniform.', app: 'Gallery', key: true },
  selim_told:    { title: 'Selim: "the chief called, asked if you\'re in the building"', time: '30 Dec 22:47', note: 'In the middle of the gala, Rıza Demir wanted to know whether Aylin was in the building. He\'d asked about the cloud link too.', app: 'Chat', key: true },
  camera_off:    { title: 'Cameras "under maintenance": order from the Deputy Chief\'s office', time: '30 Dec 22:48', note: 'B2 cameras off 23:00–23:40. Verbal order from the Deputy Chief\'s private office. Not on the maintenance schedule.', app: 'Mail', key: true },
  voice:         { title: 'Voice recording, 23:10 (25 min)', time: '30 Dec 23:10', note: 'Aylin started it on her way down. The man wants the ledger and says "I brought you into Homicide." Aylin: "I don\'t have it. My partner does."', app: 'Voice Recorder', key: true },
  defter_pages:  { title: 'Sedat Kaya\'s ledger: "R.D. share"', time: '11 Dec 09:30', note: 'The 14 pages the specialist sent from Kasa. Last line: 15 September, R.D. share, 1,200,000 ₺.', app: 'Mail', key: true },
  case_removed:  { title: 'Rıza Demir: "you are removed from the Sedat Kaya case"', time: '28 Dec 17:10', note: 'Formal, polite, by the book. Aylin replied with one word.', app: 'Mail' },
  riza_early:    { title: 'Rıza, 23:31: "how\'s your night going?"', time: '30 Dec 23:31', note: 'Twenty minutes after the attack, three minutes before she was found. He\'d never asked her anything like that.', app: 'Chat' },
  orhan_threat:  { title: 'Orhan Karaca: "I haven\'t forgotten you"', time: '27 Dec 20:14', note: 'The day after his release. An open threat.', app: 'Settings' },
  orhan_izmir:   { title: 'İzmir: Karaca signed in at the station at 22:32', time: '30 Dec 22:41', note: 'Judicial control sign-in, Karşıyaka. No way he was in Istanbul at 23:10.', app: 'Chat', alibi: 'orhan' },
  selim_teftis:  { title: 'Internal Affairs: complaint against Selim Okur', time: '27 Dec 16:30', note: 'Aylin reported Selim for leaking information from the Sedat case. Selim had reason to be angry.', app: 'Mail' },
  selim_find:    { title: 'Selim was at a crime scene in Esenyurt all night', time: '30 Dec 23:15', note: 'His location has been in Esenyurt since 22:35; he\'s posting to the team group from the scene.', app: 'Find', alibi: 'selim' },
  huseyin_found: { title: 'Dashcam, 23:34: someone in uniform running', time: '30 Dec 23:34', note: 'Hüseyin arrives running at 23:34. From 23:21 he\'s texting from the gate, "didn\'t you leave?" The 23:11 silhouette isn\'t him.', app: 'Gallery', alibi: 'huseyin' },
};

export const HINTS = [
  'The password is a word. The note on her desk asks for the first case you solved together.',
  'Aylin wrote down how she was hunting R.D. Start with Notes.',
  'Where was everyone at the time of the attack? Check the team location in Find and the message from İzmir.',
  'Rıza Demir\'s alibi is the foundation\'s post. Read the small print under the story in Kare, then the programme in the invitation.',
  'Her car\'s dashcam took photos in parking mode. Zoom into the 23:11 shot in the Gallery.',
  'Selim wrote at 22:47: who wanted to know whether Aylin was in the building at that hour?',
  'The number that called Aylin at 22:51 is in the notification history. You\'ve seen it before.',
  'The man in the recording says "I brought you into Homicide." Who did that? Look at her old messages with İpek.',
];

export const CHATS = [
  {
    id: 'ipek', name: 'İpek', initials: 'İ', color: '#C25B8A', last: '00:41', unread: 4,
    status: 'last seen 00:42',
    days: [
      { day: '12 September', msgs: [
        ['them', 'is rıza bey, the guy who got you into homicide, still sending you cake 😄', '18:20'],
        ['me', 'he is. i don\'t eat it. savcı sniffs it and doesn\'t eat it either. smart cat', '18:31'],
        ['them', 'says the woman who named her cat Prosecutor', '18:32'],
        ['me', 'he knocks the files over and raises objections. a proper prosecutor', '18:33'],
      ]},
      { day: '30 December', msgs: [
        ['them', 'abla mum\'s grave on saturday don\'t forget', '19:02'],
        ['me', 'i won\'t. i\'m buying the flowers, you always get the wrong ones', '19:10'],
        ['them', '😒 carnations aren\'t wrong', '19:10'],
        ['me', 'mum hated carnations ipek', '19:11'],
        ['me', 'keep savcı tonight, i\'ll be late. salmon food. he does NOT eat chicken', '22:30'],
        ['them', 'he takes it as an insult i know 🙄', '22:31'],
        ['them', 'abla where are you savcı is waiting at the door', '23:12'],
        ['them', 'abla?', '23:48'],
        ['them', 'the hospital called', '00:40'],
        ['them', 'on my way', '00:41'],
      ]},
    ],
  },
  {
    id: 'riza', name: 'Rıza Demir · Deputy Chief', initials: 'RD', color: '#3E4A61', last: '23:58', unread: 2,
    status: 'last seen 00:15',
    days: [
      { day: '15 December', msgs: [
        ['them', 'Aylin, my dear, don\'t handle the Ankara coordination on the Sedat Kaya case. Don\'t wear yourself out. It\'s for your own good.', '09:12'],
        ['me', 'yes sir', '09:40'],
      ]},
      { day: '28 December', msgs: [
        ['them', 'The case has officially gone to Ankara, I\'ve sent the paperwork. Don\'t take it personally.', '17:12'],
        ['me', 'i don\'t sir. i\'m used to it', '17:30'],
      ]},
      { day: '30 December', msgs: [
        ['them', 'You\'re coming to the foundation tonight, aren\'t you? If you don\'t have a tux I\'ll sort one out 😄', '18:30'],
        ['me', 'i have a cat sir. can\'t make it', '18:41'],
        ['them', 'Say hi to the cat. I\'ll send cake again.', '18:42'],
        ['them', 'How\'s your night going? Say hi to the cat.', '23:31', { ev: 'riza_early' }],
        ['them', 'Aylin? Just heard the news. On my way to the hospital. Hold on, my dear.', '23:58'],
      ]},
    ],
  },
  {
    id: 'selim', name: 'Selim', initials: 'S', color: '#5B7CC9', last: '22:50', unread: 0,
    status: 'last seen 23:53',
    days: [
      { day: '27 December', msgs: [
        ['me', 'selim. info from the sedat case is getting out. who did you tell', '11:02'],
        ['them', 'nobody abla', '11:05'],
        ['me', 'i wrote to internal affairs. i\'m sorry', '16:35'],
        ['them', 'are you serious', '16:40'],
        ['them', 'nine years abla. nine years', '16:40'],
      ]},
      { day: '30 December', msgs: [
        ['them', 'abla the chief just called. asked if you\'re in the building, i said your office light was on when i left. you ok?', '22:47', { ev: 'selim_told' }],
        ['them', 'also last week he asked about the cloud link. he\'s the only one i told abla. that\'s what you reported me for isn\'t it. i\'m sorry', '22:49', { ev: 'selim_told' }],
        ['me', 'we\'ll talk later selim. where are you', '22:50'],
        ['them', 'esenyurt, at the scene, here till 1', '22:50'],
      ]},
    ],
  },
  {
    id: 'huseyin', name: 'Hüseyin (B2 duty)', initials: 'H', color: '#6F7A66', last: '23:33', unread: 3,
    status: 'last seen 23:33',
    days: [
      { day: '29 December', msgs: [
        ['me', 'hüseyin left you a simit in the booth 🥯', '08:10'],
        ['them', 'bless you inspector', '08:12'],
      ]},
      { day: '30 December', msgs: [
        ['them', 'inspector we switched the cameras off, orders. your car\'s in b2, just so you know 🙏', '23:04'],
        ['me', 'whose orders', '23:05'],
        ['them', 'came from the private office. deputy chief\'s. they say maintenance', '23:06', { ev: 'camera_off' }],
        ['me', 'thanks', '23:06'],
        ['them', 'inspector didn\'t you leave? you didn\'t come through the gate', '23:21'],
        ['them', 'inspector?', '23:31'],
        ['them', 'going down', '23:33', { ev: 'huseyin_found' }],
      ]},
    ],
  },
  {
    id: 'ufuk', name: 'Ufuk Demirtaş (İzmir)', initials: 'U', color: '#B8752E', last: '22:41', unread: 1,
    status: 'last seen 22:44',
    days: [
      { day: '28 December', msgs: [
        ['me', 'karaca\'s been released. he texted me', '10:15'],
        ['them', 'saw that. judicial control: signs in at karşıyaka station every night at 22:30. he can\'t run', '10:22'],
        ['me', 'he can. but he\'ll show up to sign', '10:23'],
      ]},
      { day: '30 December', msgs: [
        ['them', 'karaca signed in again tonight, 22:32. no lawyer with him anymore 😏 couldn\'t find anyone to replace sedat', '22:41', { ev: 'orhan_izmir' }],
      ]},
    ],
  },
  {
    id: 'nazli', name: 'Nazlı Ekinci', initials: 'NE', color: '#7A5C99', last: '23:46', unread: 3,
    status: 'last seen 00:20',
    days: [
      { day: '30 December', msgs: [
        ['me', 'abla i need to see you tomorrow at 08:00. not in the building. çengelköy, the tea garden by the pier', '20:40'],
        ['them', 'enough with the mystery aylin. what\'s going on', '20:44'],
        ['me', 'tomorrow. i\'ll bring the file. don\'t tell anyone. anyone', '20:45'],
        ['them', 'ok. simit\'s on me', '20:46'],
        ['me', 'Missed voice call', '22:54', { sys: true }],
        ['them', 'did you call? at my boy\'s school show, will call after', '22:58'],
        ['them', 'aylin', '23:46'],
        ['them', 'aylin please', '23:46'],
      ]},
    ],
  },
  {
    id: 'ekip', name: 'Homicide · Team', initials: 'HT', color: '#4A6670', last: '23:55', unread: 6, group: true,
    status: 'Kader, Selim, Nazlı Ekinci, You',
    days: [
      { day: '30 December', msgs: [
        ['Kader', 'call-out in esenyurt, who\'s going', '21:58'],
        ['Selim', 'i\'ll go', '22:00'],
        ['Selim', 'on scene. prosecutor on the way', '22:36'],
        ['Selim', 'male, 40s, gunshot. forensics here', '23:15', { ev: 'selim_find' }],
        ['Kader', 'guys… inspector aylin\'s been found in b2. they\'re taking her to cerrahpaşa', '23:52'],
        ['Selim', 'WHAT', '23:53'],
        ['Nazlı Ekinci', 'everyone stay where you are. nobody talks to anybody. i\'m taking the phone.', '23:55'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'İpek', type: 'missed', time: '23:48', day: 'Yesterday', dur: '' },
  { name: 'Nazlı Ekinci', type: 'out', time: '22:54', day: 'Yesterday', dur: 'no answer' },
  { name: '0532 400 77 07', type: 'in', time: '22:51', day: 'Yesterday', dur: '0:41' },
  { name: 'İpek', type: 'in', time: '21:10', day: 'Yesterday', dur: '6 min' },
  { name: 'Ufuk Demirtaş (İzmir)', type: 'out', time: '10:20', day: '28 Dec', dur: '3 min' },
  { name: 'Rıza Demir · Deputy Chief', type: 'in', time: '17:15', day: '28 Dec', dur: '2 min' },
];

export const MAILS = [
  {
    id: 'm1', from: 'IT Department', addr: 'bilgiislem@iem.pol.tr', subject: 'Notice: B2 car park camera maintenance', time: '22:48', date: '30 Dec', unread: true, ev: 'camera_off',
    body: [
      'The B2 car park security cameras will be offline tonight between 23:00 and 23:40 for maintenance.',
      'Ordered by: Deputy Chief\'s Private Office (verbal). Carried out by: Technician Hüseyin Kaplan.',
      'Note: this work is not on the monthly maintenance schedule. For your information.',
    ],
  },
  {
    id: 'm2', from: 'Personnel Department', addr: 'personel@iem.pol.tr', subject: 'Re: 22 August assignment details', time: '11:05', date: '30 Dec', unread: false, ev: 'ankara_duty',
    body: [
      'Inspector Sarp,',
      'The Ankara assignment of 22–23 August 2027 (national coordination meeting) covers only one person from our directorate: Deputy Police Chief Rıza Demir.',
      'Accompanied by: civilian driver Cengiz Aksoy (non-staff, contracted).',
      'The residence details you requested are personal data and cannot be shared.',
    ],
    quote: 'On 29 Dec 21:50 Aylin Sarp wrote:\nWho from our staff was assigned to Ankara on 22 August? I\'d also like a list of staff living in Anadoluhisarı.',
  },
  {
    id: 'm3', from: 'Police Foundation', addr: 'davet@polisvakfi.org.tr', subject: 'Invitation: Year-End Charity Gala · 30 December', time: '10:00', date: '15 Dec', unread: false, ev: 'gala_program',
    body: [
      'Dear Inspector Aylin Sarp,',
      'You are invited to our year-end charity gala in support of the children of fallen and wounded officers.',
      'Harbiye Military Museum\n20:30 Reception\n21:30 Dinner\n22:15 Opening speech: Deputy Police Chief Rıza Demir\n22:40 Music\n00:00 Close',
      'Dress code: black tie / evening gown.',
    ],
    quote: 'On 16 Dec 09:12 Aylin Sarp wrote:\nI won\'t be able to attend. I don\'t own a tux. I own a cat.',
  },
  {
    id: 'm4', from: 'Rıza Demir', addr: 'riza.demir@iem.pol.tr', subject: 'Assignment: Sedat Kaya case', time: '17:10', date: '28 Dec', unread: false, ev: 'case_removed',
    body: [
      'Inspector Sarp,',
      'At the request of the Ankara Chief Prosecutor\'s Office, the Sedat Kaya case has been transferred in full to Ankara Police. As of today you have no further involvement in the case.',
      'Thank you for your diligence.',
      'Rıza Demir\nDeputy Police Chief',
    ],
    quote: 'On 28 Dec 17:25 Aylin Sarp wrote:\nUnderstood.',
  },
  {
    id: 'm5', from: 'Internal Affairs', addr: 'teftis@iem.pol.tr', subject: 'Your complaint has been registered', time: '16:30', date: '27 Dec', unread: false, ev: 'selim_teftis',
    body: [
      'Inspector Aylin Sarp,',
      'Your complaint concerning Deputy Inspector Selim Okur, regarding "sharing investigation information with unauthorised persons", has been registered under no. 2027/88.',
      'The officer concerned will not be reassigned during the inquiry.',
    ],
  },
  {
    id: 'm6', from: 'CSI · Specialist', addr: 'oyi.uzman@iem.pol.tr', subject: 'Kasa: Sedat Kaya, 14 pages', time: '09:30', date: '11 Dec', unread: false, ev: 'defter_pages', img: 'doc|R.D. SHARE · 15 SEPT · 1,200,000 ₺|night',
    body: [
      'Inspector,',
      'As you asked, I haven\'t told anyone. All 14 pages from Sedat Kaya\'s Kasa are attached; I\'ve kept the originals too.',
      'The last line of page 14: "15 September · R.D. share · 1,200,000 ₺."',
    ],
  },
];

export const SMS = [
  { from: '+90 532 118 20 20', text: 'Inspector, I\'ve been released. I haven\'t forgotten you. See you soon. O.K.', time: '27 Dec 20:14' },
  { from: 'Patiler Vet', text: 'Savcı\'s booster jab is on 6 January at 10:30. See you then 🐾', time: '29 Dec' },
  { from: 'Bank', text: '312.00 TL spent on your card: PETSHOP KADIKOY', time: '28 Dec' },
];

export const NOTES = [
  { id: 'n1', title: '0532 400 77 07', date: '29 Dec 21:20', ev: 'rd_note',
    body: '· red file, ataşehir: selda yurt. on kenan uslu\'s phone: "done."\n· the port, izmir: hülya tan. to orhan karaca: "don\'t talk." R.D. in the payment table.\n· last broadcast, beyoğlu: arda sezgin. missed call. what did arda know?\n· the witness, bursa: recep aydın. yavuz kır got his orders from this number.\n· the lawyer, ankara: sedat kaya. the only number saved in cengiz\'s phone.\n\nalways the same lawyer: sinan er, kenan uslu, nevzat tok, orhan karaca. sedat defended them all.\nin the ledger, the 15th of every month: R.D. share.\n\nwho is R.D.?' },
  { id: 'n2', title: 'cell towers', date: '29 Dec 21:40', ev: 'baz_note',
    body: '0532 · cell records (i owe ferda hanım a coffee)\nweekdays 08:30–19:00 → vatan st.\nso our building. OUR BUILDING.\nnights → anadoluhisarı\n22 august → ankara, esenboğa. cengiz picked sedat up at the airport. same day.\n14 october → in istanbul. didn\'t go himself, sent cengiz.\ncengiz is inside but his passat is still parked outside a door in anadoluhisarı (26 dec, photo)\n\nquestion: who works in this building and went to ankara on 22 august? → wrote to personnel.' },
  { id: 'n3', title: '22:53', date: '30 Dec 22:53', ev: 'call_0532',
    body: 'he called. that number.\n"b2. eleven ten. bring the ledger, nobody gets hurt."\ni recognised the voice. wish i hadn\'t.\ncalled nazlı, no answer.\ni\'ll record it. the copy isn\'t with me, it\'s with the specialist. thank god.' },
  { id: 'n4', title: 'not sent', date: '30 Dec 22:20',
    body: 'to the specialist,\nthis is weird to write. twenty-nine cases of me barking orders over the radio and i never once said thank you.\nyou opened sedat\'s kasa. i couldn\'t have, i have no patience, you know that.\ntomorrow morning i\'m going to nazlı. after that i owe you a coffee. no sugar, i know. not from your file, from watching.\nand one more thing i wanted to say: you\'re my part' },
  { id: 'n5', title: 'savcı', date: '28 Dec', body: 'food: salmon. does NOT eat chicken, takes it as an insult.\nvet 6 january, jab\nspare key to ipek ✓\nrıza bey\'s cake → to the doorman' },
];

export const PHOTOS = [
  { id: 'p_dash1', art: 'blur|B2 · 23:11 · MOTION|night|#111111', date: '30 Dec 2027', time: '23:11', file: 'PARK_20271230_231108.jpg', cam: 'Dashcam · parking mode · motion detected · auto-uploaded', size: '0.9 MB', loc: 'Vatan Cad., police HQ car park B2', ev: 'dashcam' },
  { id: 'p_dash2', art: 'blur|B2 · 23:34 · MOTION|night|#2B3A55', date: '30 Dec 2027', time: '23:34', file: 'PARK_20271230_233412.jpg', cam: 'Dashcam · parking mode · motion detected · auto-uploaded', size: '0.9 MB', loc: 'Vatan Cad., police HQ car park B2', ev: 'huseyin_found' },
  { id: 'p_wall', art: 'office|0532 400 77 07|night', date: '29 Dec 2027', time: '21:15', file: 'IMG_20271229_211502.jpg', cam: 'Rear camera · Board: five names and a number in the middle, tied with red string', size: '2.7 MB', loc: 'Kadıköy (home)', ev: 'rd_note' },
  { id: 'p_beykoz', art: 'car|34 KCA 418|dusk|#1C1C20', date: '26 Dec 2027', time: '19:40', file: 'IMG_20271226_194011.jpg', cam: 'Rear camera · outside Yalı Sk. No:12', size: '2.1 MB', loc: 'Anadoluhisarı, Beykoz', ev: 'baz_note' },
  { id: 'p_page', art: 'doc|R.D. SHARE · 15 SEPT · 1,200,000 ₺|night', date: '11 Dec 2027', time: '09:31', file: 'defter_14.jpg', cam: 'Saved from mail · From: CSI Specialist', size: '1.4 MB', loc: '—', ev: 'defter_pages' },
  { id: 'p_pier', art: 'sea|MODA PIER · 10:00|day', date: '13 Dec 2027', time: '10:40', file: 'IMG_20271213_104022.jpg', cam: 'Rear camera', size: '3.2 MB', loc: 'Moda Pier, Kadıköy' },
  { id: 'p_cat', art: 'room|SAVCI ON THE FILES AGAIN|day', date: '25 Dec 2027', time: '08:05', file: 'IMG_20271225_080511.jpg', cam: 'Rear camera', size: '2.8 MB', loc: 'Kadıköy (home)' },
  { id: 'p_sister', art: 'group|İPEK 38 · MUM\'S HOUSE|dusk', date: '9 Sep 2027', time: '20:30', file: 'IMG_20270909_203004.jpg', cam: 'Front camera', size: '3.0 MB', loc: 'Bostancı' },
];

export const CONTACTS = [['İpek', '#C25B8A'], ['Nazlı Ekinci', '#7A5C99'], ['Rıza Demir · Deputy Chief', '#3E4A61'], ['Selim', '#5B7CC9'], ['Hüseyin (B2 duty)', '#6F7A66'], ['Ufuk Demirtaş (İzmir)', '#B8752E'], ['Patiler Vet', '#8AA05B']];

export const KARE = {
  me: { user: 'a.sarp', name: 'Aylin', bio: 'no comment.', posts: 9, followers: '61', following: 12 },
  stories: [
    { user: 'polisvakfi', color: '#1F3A5F', art: 'portrait|AT THE PODIUM|night|#111111', time: '2 h', caption: 'Our Deputy Chief Rıza Demir giving his speech at our charity gala 👏', meta: 'Harbiye Military Museum · posted 23:05 · From gallery: taken 22:16', ev: 'gala_post' },
    { user: 'ipek.sarp', color: '#C25B8A', art: 'room|WAITING AT THE DOOR|night', time: '1 h', caption: 'savcı is waiting for my sister. my sister is late again', meta: 'Kadıköy · 23:40' },
  ],
  feed: [
    { user: 'polisvakfi', color: '#1F3A5F', art: 'party|CHARITY GALA 2027|night', loc: 'Harbiye', likes: '842', caption: 'Thank you to everyone who joined us tonight. Every donation goes to the education of the children of fallen and wounded officers.', time: '1 hour ago', comments: [['riza.demir', 'Thank you to everyone who made it happen.']] },
    { user: 'ipek.sarp', color: '#C25B8A', art: 'room|SAVCI|day', loc: 'Kadıköy', likes: '74', caption: 'my sister\'s cat doesn\'t like me', time: '5 days ago', comments: [['a.sarp', 'he\'s right'], ['ipek.sarp', '@a.sarp 😒']] },
  ],
  myGrid: ['sea|MODA|day', 'room||day', 'street|VATAN CD.|night', 'sea||dusk', 'cafe', 'group||dusk', 'room|SAVCI|day', 'street||rain', 'sea|ÇENGELKÖY|day'],
};

export const VOICE = {
  name: 'Recording 23:10', date: '30 Dec 2027, 23:10', dur: 1500, ev: 'voice',
  lines: [
    [1, '[lift doors open, concrete echo]', 'sfx'],
    [5, 'Aylin (quietly): Eleven ten. B2. Recording.', 'v1'],
    [12, '[footsteps, an engine ticking as it cools]', 'sfx'],
    [19, 'Man: The cameras are off. We can talk freely.', 'v2'],
    [25, 'Aylin: You look sharp. How was the evening?', 'v1'],
    [31, 'Man: Dull. I left early. Where\'s the ledger, Aylin?', 'v2'],
    [39, 'Aylin: That\'s the last thing Sedat Kaya heard too, isn\'t it?', 'v1'],
    [46, 'Man: I brought you into Homicide. Nineteen years ago. Pulled you out of Narcotics, gave you your desk.', 'v2'],
    [56, 'Aylin: I know. That\'s why it took me so long.', 'v1'],
    [63, 'Man: Give me the ledger. Everyone goes home.', 'v2'],
    [70, 'Aylin: I don\'t have it. My partner does.', 'v1'],
    [76, 'Man: You don\'t have a partner. You don\'t work with anyone.', 'v2'],
    [83, 'Aylin: This time I did.', 'v1'],
    [89, '[phone vibrates, a message]', 'sfx'],
    [94, '[sudden movement, something hits the car]', 'sfx'],
    [101, '[phone hits the ground, slides under the car]', 'sfx'],
    [110, 'Man, breathing hard: …Aylin. Aylin.', 'v2'],
    [118, '[gloves rustling, footsteps fading, a fire door]', 'sfx'],
    [130, '[silence. ventilation in the distance]', 'sfx'],
    [1260, '[phone vibrates]', 'sfx'],
    [1440, 'Man, from a distance: Inspector! Inspector, can you hear me? Ambulance! Ambulance to B2!', 'v3'],
    [1475, '[running footsteps, radio static]', 'sfx'],
  ],
};
export const VOICE_OTHERS = [['sedat kaya · statement notes', '15 Dec 2027 · 22:10', 96], ['Recording 044', '27 Dec 2027 · 11:00', 23]];

export const FIND = [
  { name: 'Selim (team)', color: '#5B7CC9', place: 'Crime scene, Esenyurt', time: 'Last location 23:15', status: 'Sharing · same place since 22:35', x: 0.12, y: 0.38, ev: 'selim_find' },
  { name: 'İpek', color: '#C25B8A', place: 'Cerrahpaşa University Hospital', time: 'Now', status: 'Sharing', x: 0.48, y: 0.62 },
];

export const NOTIF_HISTORY = [
  { app: 'Chat', who: 'Rıza Demir · Deputy Chief', text: 'Aylin? Just heard the news. On my way to the hospital. Hold on, my dear.', time: '23:58' },
  { app: 'Chat', who: 'Hüseyin (B2 duty)', text: 'going down', time: '23:33' },
  { app: 'Chat', who: 'Rıza Demir · Deputy Chief', text: 'How\'s your night going? Say hi to the cat.', time: '23:31', ev: 'riza_early' },
  { app: 'Chat', who: 'İpek', text: 'abla where are you savcı is waiting at the door', time: '23:12' },
  { app: 'Chat', who: 'Hüseyin (B2 duty)', text: 'inspector we switched the cameras off, orders…', time: '23:04' },
  { app: 'Chat', who: 'Nazlı Ekinci', text: 'did you call? at my boy\'s school show, will call after', time: '22:58' },
  { app: 'Phone', who: '0532 400 77 07', text: 'Incoming call · 0:41', time: '22:51', key: true, ev: 'call_0532' },
  { app: 'Mail', who: 'IT Department', text: 'Notice: B2 car park camera maintenance', time: '22:48' },
  { app: 'Chat', who: 'Selim', text: 'abla the chief just called. asked if you\'re in the building…', time: '22:47' },
  { app: 'Chat', who: 'Ufuk Demirtaş (İzmir)', text: 'karaca signed in again tonight, 22:32…', time: '22:41' },
  { app: 'Messages', who: '+90 532 118 20 20', text: 'Inspector, I\'ve been released. I haven\'t forgotten you. See you soon. O.K.', time: '27 Dec', ev: 'orhan_threat' },
];

export const PAIRS = [
  [['gala_post', 'gala_program'], 'The photo was taken at 22:16, and the programme has the speech at 22:15. 23:05 is only when it was posted.'],
  [['dashcam', 'gala_program'], 'A man in a bow tie in B2 at 23:11. The only black-tie event that night was in Harbiye.'],
  [['baz_note', 'ankara_duty'], 'In this building on weekdays, in Ankara on 22 August, driven by Cengiz Aksoy: only one person fits. Rıza Demir.'],
  [['selim_told', 'call_0532'], 'At 22:47 Rıza Demir asks whether Aylin is in the building. At 22:51 that number calls her.'],
];

export const TIMELINE = [
  ['30 Dec 23:10', 'Scene: attack between 23:10 and 23:30', true],
  ['30 Dec 23:34', 'Hüseyin Kaplan finds Aylin in B2', false],
];

export const TIPS = {
  p_dash1: 'The dashcam detected motion at 23:11. Double-tap to zoom: black jacket, white shirt, bow tie.',
  p_dash2: '23:34. Someone in uniform, running.',
  p_beykoz: 'You remember this plate from the last case.',
  voice: 'The recording runs 25 minutes. What matters is in the first two. Tap a line to jump there.',
  notif: '22:51: the number that called Aylin. You\'ve seen it before.',
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 25, text: 'An inspector was attacked in the Istanbul Police HQ car park. Deputy Chief Rıza Demir: "I will lead the investigation personally."' },
  { id: 'r_tech', kind: 'radio', after: 70, text: 'Rıza Bey wants the phone. Sent to the tech unit, "procedure", he says. I can buy you half an hour. Not more.' },
  { id: 'ipek1', kind: 'msg', chat: 'ipek', after: 110, texts: ['i don\'t know who has this phone but', 'my sister is out of surgery. she\'s alive', 'savcı waited at the door all night. the cat, i mean. her cat', 'please find whoever did this'] },
  { id: 'r_call', kind: 'radio', ev: 'call_0532', text: 'She called me at 22:54. I didn\'t pick up. I was at my son\'s school show, phone on silent. …Keep going. Please.' },
  { id: 'riza1', kind: 'msg', chat: 'riza', count: 6, texts: ['Whoever has this phone.', 'This is Deputy Police Chief Rıza Demir. Hand the device over to the tech unit immediately.', 'The inspector\'s files contain sensitive information. I don\'t want anyone looking at them. That is an order.'] },
  { id: 'r_bow', kind: 'radio', ev: 'dashcam', text: 'A bow tie. There was one place in this city last night where people wore tuxedos. Check Aylin\'s email; she was invited.' },
];

export const ACCUSE = {
  who: [
    { id: 'riza', label: 'Rıza Demir' },
    { id: 'orhan', label: 'Orhan Karaca' },
    { id: 'selim', label: 'Selim Okur' },
    { id: 'huseyin', label: 'Hüseyin Kaplan' },
  ],
  why: [
    { id: 'rd', label: 'Aylin was about to prove he was R.D.' },
    { id: 'revenge', label: 'Revenge for an arrest' },
    { id: 'teftis', label: 'The Internal Affairs complaint, fear of dismissal' },
    { id: 'rank', label: 'A fight over rank and promotion' },
  ],
  answer: { who: 'riza', why: 'rd' },
  claims: [
    { text: 'I\'m Aylin\'s superior. I raised her in this force. What could I possibly have to do with this?', ok: ['camera_off', 'rd_note', 'baz_note'], reply: 'My private office had the cameras switched off, yes; maintenance had been discussed for weeks. As for Aylin\'s notes: two thousand people work in this building.' },
    { text: 'I don\'t know anyone called Cengiz Aksoy. I followed the Sedat Kaya case in the papers.', ok: ['ankara_duty', 'baz_note'], reply: 'Cengiz… drove my car for a while. Off the books. Everyone has a driver. I\'m not responsible for what he does.' },
    { text: 'At the time of the attack I was in Harbiye. At 23:05 I was at the podium; the foundation\'s post is right there.', ok: ['gala_post', 'gala_program'], reply: 'The speech was early, fine. Then I went back to my table. A hundred people saw me.' },
    { text: 'I never left my table. That night I neither called Aylin nor saw her.', ok: ['dashcam', 'call_0532', 'selim_told'], reply: 'I asked Selim if she was in the building, yes. Can\'t a superior ask where his inspector is? A bow tie… there were a hundred bow ties in this city that night.' },
    { text: 'There is no ledger, no R.D. Sedat was a liar, and Aylin fell for a lawyer\'s fairy tale. That voice in the recording isn\'t mine.', ok: ['voice', 'defter_pages'], reply: '…For thirty years I held this city together. I only asked her for the ledger. She wouldn\'t give it to me. "My partner has it," she said. I thought she never worked with anyone. I was wrong.' },
  ],
};

export const ENDING = {
  title: 'Rıza Demir was detained in his own office at 06:10.',
  paras: [
    'Chief Inspector Nazlı Ekinci put the cuffs on him. In the corridor Rıza Demir didn\'t look anyone in the eye; he took the stairs, not the lift. His tuxedo jacket was still hanging behind the door.',
    'The number was his, and so was the share in the ledger. For years Sedat Kaya had defended his men and Cengiz Aksoy had driven his car. When Cengiz saw the photo of his boss in handcuffs, he talked for the first time, and didn\'t stop for an hour.',
    'Aylin Sarp opened her eyes at 15:40 that afternoon. The first thing she asked about was her cat. The second was the radio.',
    'The radio crackled. "It\'s Aylin. I sound terrible, I know. …Did you read the note? I hadn\'t finished it." A short silence. "You\'re my partner. You found him, ortak. Coffee\'s on me tomorrow. No sugar."',
  ],
  art: 'corridor|INTENSIVE CARE|day', credit: 'The Last File · closed',
  motive: 'You were right about Rıza Demir, but you built the wrong motive. His lawyers turned it into "tension between a boss and a subordinate" within two hours; the ledger never came up.',
  weak: 'Rıza Demir defended every lie, one by one. He\'d been a deputy chief for thirty years; by nine he was back in his office, running the investigation again.',
  wrong: {
    orhan: 'Orhan Karaca was brought in from İzmir. At the time of the attack he was signing the register in Karşıyaka. The attacker slept soundly that night; Aylin\'s phone went to the tech unit and was never seen again.',
    selim: 'Selim Okur was detained. Twelve officers saw him at the scene in Esenyurt. It took him three days to say who he\'d leaked to; by then the copy of the ledger had been deleted.',
    huseyin: 'Hüseyin Kaplan followed an order and found Aylin, that\'s all. The dashcam showed him running in at 23:34. Nobody looked at the office the order came from.',
  },
};
