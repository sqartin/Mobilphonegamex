// "The Lawyer": chapter 29. The phone of attorney Sedat Kaya.

export const META = { title: 'The Lawyer', place: 'Kavaklıdere, Ankara', season: 3 };

export const CASE = {
  id: 29,
  fileNo: '2027/1210',
  owner: 'Sedat Kaya',
  tagline: 'The lawyer who spent years defending killers was found dead in his office. Ankara says burglary. You have his phone.',
  briefing: [
    '10 December, 00:40. Ankara, Kavaklıdere. 88 Tunalı Hilmi Street, sixth floor.',
    'Attorney Sedat Kaya, 61, found dead in his office. The safe is open, his laptop is gone. Ankara police are calling it a burglary.',
    'But one of the last conversations on his phone is with an Istanbul inspector: Aylin Sarp. The phone reached us just before dawn.',
  ],
  radio: 'Sedat Kaya. The man who sat across from me in interview rooms for years. Open the phone and you\'ll see why it came to us. I don\'t buy the burglary.',
  phone: 'Found under the leather sofa. Screen intact, 22% battery. Locked with a six-digit PIN. There was a half-scratched business card in his wallet.',
  pinHints: [
    'His daughter says the code is his bar registration number. The first two digits on the card are scratched off; check the bar details.',
    'Registration numbers start with the last two digits of the licence year: 91. What\'s left on the card: 0347. The code is 910347.',
  ],
  date: 'Friday, 10 December', dateShort: 'Fri 10 Dec', clock: '05:40', battery: 22,
  rain: true, wifi: 'KAYA_HUKUK', device: 'Nova 8',
  weather: { temp: '0°', place: 'Çankaya, sleet', city: 'Çankaya', now: 'Sleet · Feels like -4°', desc: 'Sleet until morning, icy patches on the roads', note: 'Yesterday after 22:15: heavy sleet in Kavaklıdere. Fog and snow on the Bolu pass around midnight; the Ankara–Istanbul road took at least an hour longer than usual.' },
  map: { street: 'Tunalı Hilmi Cd.', water: 'Kuğulu Park' },
  lock: [
    ['Kasa', 'Sign-in attempt from a new device. Verification code: ••••••', '01:14', 'sms'],
    ['Defne', 'dad?', '00:55'],
    ['Cengiz Aksoy', 'abi im in istanbul just saw you called…', '23:52'],
    ['Tarık (4)', 'dad pick up', '23:05'],
  ],
  question: 'Who killed Sedat Kaya?',
  room: 'Interview room · Ankara Police HQ · 11:30',
  victim: {
    name: 'Sedat Kaya', age: 61, job: 'Criminal defence lawyer',
    facts: [
      ['Office', 'Tunalı Hilmi Cad. No:88 Floor 6, Kavaklıdere (closed his Istanbul office in Nişantaşı in November)'],
      ['Found', '10 December 00:40, in his office. Found by the night watchman.'],
      ['Business card in wallet', 'Att. Sedat Kaya · Ankara Bar · Reg. No: ••0347 (first two digits scratched off, as if with a key)'],
      ['Bar', 'Ankara Bar registration numbers start with the last two digits of the licence year. Sedat Kaya was licensed in 1991.'],
      ['Daughter', 'Defne Kaya: "Dad used his registration number for his phone too. Same number for thirty-five years, he was proud of it."'],
    ],
    coroner: 'Time of death between 22:40 and 23:30. A single hard blow to the back of the head. The safe wasn\'t forced; it was opened with the code. One tea glass on the desk: nothing was offered to a guest.',
    pin: '910347', lockType: 'pin',
  },
  suspects: [
    { id: 'tarik', name: 'Tarık Kaya', role: 'Son, 34', note: 'Had a shouting match with his father on the phone that evening. Has a key to the office. In debt; half the estate is his.', color: '#5B7CC9' },
    { id: 'nurten', name: 'Nurten Akgül', role: 'His secretary of 15 years', note: 'Fired by text three days ago. The night watchman saw her entering the building at 21:40.', color: '#C9961B' },
    { id: 'kenan', name: 'Kenan Uslu', role: 'Former client, zoning director', note: 'Sedat dropped his case last week. Kenan threatened him by text: "sell me out and we both go down."', color: '#9B5D8C' },
    { id: 'cengiz', name: 'Cengiz Aksoy', role: 'Former client, private driver', note: 'Has known Sedat since the 90s. Says he was in Istanbul that night and hadn\'t seen Sedat in months.', color: '#7E8A74' },
  ],
};

export const EVIDENCE = {
  aylin_meeting:   { title: 'Sedat was going to meet Inspector Aylin', time: '7 Dec 18:10', note: 'Monday 10:00, Moda pier. "I have a ledger." He refused to meet inside police HQ.', app: 'Chat', key: true },
  defter_pages:    { title: 'Kasa: 14 ledger pages uploaded', time: '9 Dec 19:31', note: 'Payments since 2015. K.U., O.K., N.T., and on the 15th of every month the same line: "R.D. share".', app: 'Kasa', key: true },
  cengiz_plate:    { title: 'Cengiz: "black passat 34 KCA 418"', time: '22 Aug 14:10', note: 'In August Cengiz picked Sedat up at the airport. Haven\'t seen each other in months?', app: 'Chat', key: true },
  cengiz_warning:  { title: 'Cengiz: "no need to come to istanbul monday"', time: '9 Dec 20:10', note: '"The director sends his regards." Advice or a threat? Signed off with "selametle" again.', app: 'Chat' },
  car_photo:       { title: 'From the window: black Passat, 34 KCA 418', time: '9 Dec 22:39', note: 'Sedat zoomed in from the sixth floor. The car is outside the building, in the sleet.', app: 'Gallery', key: true },
  cengiz_deleted:  { title: 'Deleted message: "im downstairs abi"', time: '9 Dec 22:40', note: 'Cengiz deleted it later, but it\'s in the notification history: "nobody has to get hurt. selametle."', app: 'Settings', key: true },
  building_log:    { title: 'Building log: door buzzed open at 22:41', time: '9 Dec 23:59', note: 'Nurten swiped out at 22:07 and never came back. At 22:41 Sedat buzzed a visitor in from upstairs; 23:09, the fire stairs.', app: 'Mail', key: true, alibi: 'nurten' },
  voice:           { title: 'Voice recording, 22:40', time: '9 Dec 22:40', note: 'Sedat started it himself. The visitor wants the ledger. Sedat reminds him of a case he won for him thirty-five years ago.', app: 'Voice Recorder', key: true },
  first_case:      { title: '1992: first acquittal, client C. Aksoy (19)', time: '03 Sep 11:05', note: 'Sedat\'s first case. Matches "thirty-five years ago, you were nineteen" in the recording.', app: 'Gallery', key: true },
  cengiz_istanbul: { title: 'Cengiz: "abi im in istanbul"', time: '9 Dec 23:52', note: 'Ankara to Istanbul is four and a half hours. At 22:40 he was in Kavaklıdere.', app: 'Chat', key: true },
  cloud_gerede:    { title: 'Sedat\'s laptop was in Gerede at 01:14', time: '10 Dec 01:14', note: 'Someone tried to sign in to Kasa from the stolen MacBook. Gerede, on the Ankara–Istanbul road. An hour and a half after "I\'m in Istanbul".', app: 'Kasa', key: true },
  passat_note:     { title: 'Note: "the director\'s man was outside the building"', time: '6 Dec 21:02', note: 'Which director? Kenan Uslu is a director too. A black Passat.', app: 'Notes' },
  tarik_fight:     { title: 'Tarık: "not even when you\'re dead?"', time: '9 Dec 19:48', note: 'A fight about money. Looks bad, but twenty minutes later they made up.', app: 'Chat' },
  tarik_er:        { title: 'Tarık spent the night in the children\'s ER', time: '9 Dec 22:58', note: 'His location stays at Hacettepe Children\'s Hospital from 22:21 until morning. His daughter Elif had a 39.4 fever.', app: 'Find', alibi: 'tarik' },
  nurten_fired:    { title: 'Nurten: "fifteen years and you fire me by text"', time: '6 Dec 09:20', note: 'Hurt and angry. But Sedat let her go to "keep her out of this".', app: 'Chat' },
  kenan_threat:    { title: 'Kenan: "sell me out and we both go down"', time: '5 Dec 23:14', note: 'An open threat. But he adds "the director heard too": he means some other director.', app: 'Chat' },
  kenan_tag:       { title: 'Kenan Uslu under house arrest with an ankle tag', time: '3 Dec 16:40', note: 'Since 3 December he can\'t leave his home in Göztepe; he\'s electronically monitored. He couldn\'t have been in Ankara.', app: 'Mail', alibi: 'kenan' },
};

export const HINTS = [
  'The code is six digits: his bar registration number. Complete the two missing digits on the card from the bar details.',
  'Who was Sedat texting that evening? Compare the times of the last messages in Chat.',
  'The building\'s access summary arrived by email at midnight. When did Nurten leave, and who opened the door at 22:41?',
  'There\'s a car photographed from the window in the Gallery. Have you seen that plate anywhere else?',
  'Deleted messages stay in the notification history. Settings > Notifications.',
  'Listen to the 22:40 recording in Voice Recorder. Who else uses the visitor\'s last word?',
  'Kasa asks for a verification code. It arrived by SMS at 01:14. Where was that sign-in attempt made from?',
];

export const CHATS = [
  {
    id: 'cengiz', name: 'Cengiz Aksoy', initials: 'C', color: '#7E8A74', last: '23:52', unread: 1,
    status: 'last seen 23:53',
    days: [
      { day: '22 August', msgs: [
        ['them', 'abi im at esenboga. domestic arrivals', '14:08'],
        ['them', 'black passat 34 KCA 418. selametle', '14:10', { ev: 'cengiz_plate' }],
        ['me', 'Coming. Is the Director there too?', '14:14'],
        ['them', 'no abi ill drop you at the hotel. youll see him at dinner. selametle', '14:15'],
      ]},
      { day: '9 December', msgs: [
        ['them', 'abi the director sends his regards', '20:09'],
        ['them', 'says no need to come to istanbul monday. weathers going to turn. selametle', '20:10', { ev: 'cengiz_warning' }],
        ['me', 'The weather is my problem, Cengiz.', '20:31'],
        ['me', 'Missed voice call', '21:15', { sys: true }],
        ['them', 'This message was deleted', '22:40', { deleted: true }],
        ['them', 'abi im in istanbul just saw you called. everything ok? selametle', '23:52', { ev: 'cengiz_istanbul' }],
      ]},
    ],
  },
  {
    id: 'aylin', name: 'Inspector Aylin Sarp', initials: 'AS', color: '#2E6F73', last: '21:50', unread: 0,
    status: 'last seen 01:20',
    days: [
      { day: '7 December', msgs: [
        ['me', 'Inspector Aylin Sarp? This is Sedat Kaya, attorney. The prosecutor\'s office gave me your number.', '17:52'],
        ['them', 'go ahead counsel. one of your clients done something again', '17:58'],
        ['me', 'You put my clients away one by one. Sinan Er, Kenan Uslu, Nevzat Tok, Orhan Karaca.', '18:01'],
        ['me', 'Now I want to tell you who they were working for.', '18:01'],
        ['them', 'i\'m listening', '18:02'],
        ['me', 'Not on the phone. Monday. I have a ledger.', '18:06'],
        ['them', 'come to vatan, i\'ll meet you at the door', '18:07'],
        ['me', 'Not in your building, Inspector. Name another place.', '18:09'],
        ['them', '…understood. moda pier, monday 10:00. come alone', '18:10', { ev: 'aylin_meeting' }],
        ['them', 'you\'re not going to say you won\'t talk without your lawyer, i hope 🙂', '18:10'],
        ['me', 'I am my lawyer. 🙂', '18:12'],
      ]},
      { day: '8 December', msgs: [
        ['them', 'R.D.?', '09:31'],
        ['me', 'Monday.', '09:40'],
      ]},
      { day: '9 December', msgs: [
        ['me', 'If anything happens to me, the copy isn\'t with me. I\'ll send you a link.', '21:50'],
      ]},
    ],
  },
  {
    id: 'tarik', name: 'Tarık', initials: 'T', color: '#5B7CC9', last: '00:48', unread: 4,
    status: 'last seen 00:49',
    days: [
      { day: '9 December', msgs: [
        ['them', 'dad elif\'s school fee is late again', '19:12'],
        ['me', 'I paid it, Tarık. But this is the last time.', '19:20'],
        ['them', 'the last time? you said that last month', '19:44'],
        ['them', 'you always have time for your ledger, your files, those men', '19:45'],
        ['me', 'Let\'s not do this on the phone.', '19:46'],
        ['them', 'are you going to hold on to the money even when you\'re dead dad', '19:48', { ev: 'tarik_fight' }],
        ['me', 'Voice call · 8 min', '19:50', { sys: true }],
        ['them', 'i yelled. sorry', '20:05'],
        ['me', 'Me too. Breakfast on Sunday?', '20:09'],
        ['them', 'ok. elif keeps asking about grandpa\'s börek breakfast anyway', '20:10'],
        ['them', 'elif has a 39.4 fever dad we\'re in the ER at hacettepe', '22:58', { ev: 'tarik_er' }],
        ['them', 'sent you a photo', '22:59'],
        ['me', 'Missed voice call', '23:02', { sys: true }],
        ['them', 'dad pick up', '23:05'],
        ['them', 'fever\'s down. she\'s asleep. i\'ll call in the morning', '00:48'],
      ]},
    ],
  },
  {
    id: 'defne', name: 'Defne', initials: 'D', color: '#B85B5B', last: '00:55', unread: 3,
    status: 'last seen 00:57',
    days: [
      { day: '8 December', msgs: [
        ['them', 'dad you\'re coming monday right, i got your room ready 🌿', '21:14'],
        ['me', 'I\'m coming, sweetheart. Morning flight.', '21:20'],
        ['them', 'is something wrong? you sounded weird yesterday', '21:21'],
        ['me', 'I\'m going to finish something. I should have finished it years ago.', '21:25'],
      ]},
      { day: '9 December', msgs: [
        ['me', 'Defne, if anything happens to me: Inspector Aylin Sarp. Nobody else.', '22:20'],
        ['me', 'I left a note behind your mother\'s photo.', '22:20'],
        ['them', 'dad?', '00:55'],
        ['them', 'just saw this. what do you mean if anything happens', '00:55'],
        ['them', 'please pick up', '00:56'],
      ]},
    ],
  },
  {
    id: 'nurten', name: 'Nurten Hanım (office)', initials: 'N', color: '#C9961B', last: '22:12', unread: 0,
    status: 'last seen 22:30',
    days: [
      { day: '6 December', msgs: [
        ['me', 'Nurten Hanım, from Friday there\'s no need for you to come to the office. Your severance will be paid in full.', '09:02'],
        ['them', 'fifteen years and you do this by text sedat bey', '09:20', { ev: 'nurten_fired' }],
        ['them', 'what did i do', '09:21'],
        ['me', 'Nothing. That\'s why.', '09:40'],
      ]},
      { day: '9 December', msgs: [
        ['them', 'i\'m coming to get my things. honestly i don\'t want to see you', '21:31'],
        ['me', 'I\'m here. I\'ve made tea, come up.', '21:33'],
        ['them', 'left the key on your desk. took the cactus too', '22:06'],
        ['them', 'thank you for fifteen years. really', '22:07'],
        ['me', 'I did it to keep you out of this. One day you\'ll understand. Look after the cactus.', '22:12'],
      ]},
    ],
  },
  {
    id: 'kenan', name: 'Kenan Uslu', initials: 'KU', color: '#9B5D8C', last: '23:20', unread: 0,
    status: 'last seen 5 Dec',
    days: [
      { day: '3 December', msgs: [
        ['them', 'they put the tag on me sedat. can\'t take one step out of the house in göztepe', '17:02'],
        ['them', 'where are you', '17:02'],
        ['me', 'I\'ve withdrawn as your counsel, Kenan Bey. I sent you an email.', '17:30'],
        ['them', 'what do you mean withdrawn', '17:31'],
        ['them', 'we go back ten years', '17:31'],
      ]},
      { day: '5 December', msgs: [
        ['them', 'i heard about monday', '23:12'],
        ['them', 'sell me out and we both go down sedat', '23:14', { ev: 'kenan_threat' }],
        ['them', 'the director heard too. just so you know', '23:15'],
        ['me', 'Which director, Kenan Bey? You\'re a director yourself.', '23:18'],
        ['them', 'you know who', '23:20'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Defne', type: 'missed', time: '00:55', day: 'Today', dur: '' },
  { name: 'Tarık', type: 'missed', time: '23:02', day: 'Yesterday', dur: '' },
  { name: '0532 400 77 07', type: 'missed', time: '21:58', day: 'Yesterday', dur: '' },
  { name: 'Nurten Hanım (office)', type: 'in', time: '21:30', day: 'Yesterday', dur: '1 min' },
  { name: 'Cengiz Aksoy', type: 'out', time: '21:15', day: 'Yesterday', dur: 'no answer' },
  { name: 'Cengiz Aksoy', type: 'in', time: '20:08', day: 'Yesterday', dur: '1 min' },
  { name: 'Tarık', type: 'out', time: '19:50', day: 'Yesterday', dur: '8 min' },
  { name: 'Inspector Aylin Sarp', type: 'out', time: '18:15', day: '7 Dec', dur: '4 min' },
];

export const MAILS = [
  {
    id: 'm1', from: 'Tunalı Plaza Management', addr: 'guvenlik@tunaliplaza.com.tr', subject: 'Floor 6 · Daily access summary (14.10.2027)', time: '23:59', date: '9 Dec', unread: true, ev: 'building_log',
    body: [
      'Dear tenant, below is the daily access summary for Floor 6.',
      '08:52 Card entry · Sedat Kaya\n21:38 Card entry · Nurten Akgül\n22:07 Card exit · Nurten Akgül\n22:41 Visitor · main door opened from the Floor 6 intercom (no visitor registered)\n23:09 Fire stairs door · ground floor · opened (alarm disabled)',
      'Note: the front entrance camera has been out of order since 1 December. A repair ticket is open.',
      'Tunalı Plaza Security',
    ],
  },
  {
    id: 'm2', from: 'UYAP Court System', addr: 'bildirim@uyap.gov.tr', subject: 'Istanbul 14th High Criminal Court · Kenan Uslu · Judicial control order', time: '16:40', date: '3 Dec', unread: false, ev: 'kenan_tag',
    body: [
      'Case: 2027/311. Defendant: Kenan Uslu.',
      'The court has ordered judicial control in the form of "not leaving his residence" and "electronic ankle-tag monitoring" (08.10.2027).',
      'Residence: Göztepe, Kadıköy / Istanbul. Any breach is reported immediately by the monitoring centre to the Chief Public Prosecutor.',
      'This notice was sent to you as counsel of record.',
    ],
  },
  {
    id: 'm3', from: 'Sedat Kaya', addr: 'sedat@kayahukuk.av.tr', subject: 'Withdrawal as counsel', time: '17:28', date: '3 Dec', unread: false,
    body: [
      'Dear Kenan Uslu,',
      'As of today I withdraw as your counsel in case no. 2027/311. The necessary petition has been filed with the court.',
      'I wish you a better defence with your next lawyer. I have nothing left to defend.',
      'Att. Sedat Kaya',
    ],
  },
  {
    id: 'm4', from: 'AJet', addr: 'noreply@ajet.com', subject: 'Your ticket: Ankara (ESB) – Istanbul (SAW), 13 December', time: '11:02', date: '8 Dec', unread: false,
    body: ['Dear SEDAT KAYA,', 'VF3011 · Monday 13 December 2027 · 07:10 ESB → 08:20 SAW', 'Seat: 3A. Online check-in opens 24 hours before departure.'],
  },
  {
    id: 'm5', from: 'Ankara Bar Association', addr: 'duyuru@ankarabarosu.org.tr', subject: '35 years in practice', time: '10:00', date: '20 Sep', unread: false,
    body: ['Dear colleague,', 'Congratulations on your 35th year in practice. Your plaque will be presented at the ceremony on 17 December.'],
  },
];

export const SMS = [
  { from: 'Kasa', text: 'Kasa: sign-in attempt from a new device (MacBook Pro). Your verification code: 730914. If this wasn\'t you, change your password now.', time: '10 Dec 01:14' },
  { from: '0532 400 77 07', text: 'Don\'t talk.', time: '9 Dec 20:02' },
  { from: 'Bank', text: '25,000.00 TL has been transferred from your account to Tarık Kaya.', time: '9 Dec 19:19' },
  { from: 'AJet', text: '13 Dec VF3011 ESB-SAW 07:10. Have a good flight.', time: '8 Dec' },
];

export const NOTES = [
  { id: 'n1', title: 'monday', date: '8 Dec 23:10', body: '- 07:10 esenboğa → sabiha\n- 10:00 moda pier, inspector sarp. alone.\n- ledger + kasa link\n- stay at defne\'s. don\'t tell tarık, he\'ll worry.\n- nurten is out. angry but safe.', ev: 'aylin_meeting' },
  { id: 'n2', title: 'black passat', date: '6 Dec 21:02', body: 'the director\'s man was outside the building twice this week. black passat.\ndidn\'t say hello. he used to.\ndon\'t change the safe code. your daughter knows it.', ev: 'passat_note' },
  { id: 'n3', title: 'first case', date: '03 Sep 11:10', body: 'thirty-five years.\nmy first acquittal: c.a., nineteen, the fight in ulus.\nafter the hearing his father kissed my hand.\ni don\'t know if i saved the wrong man. now he drives someone else\'s car, does someone else\'s work.\nsometimes he\'s the one who picks me up at the airport. we both act like nothing ever happened.', ev: 'first_case' },
  { id: 'n4', title: 'statement draft', date: '7 Dec 23:35', body: '1. clients: s.e., k.u., n.t., o.k.\n2. payments: the 15th of every month, cash, through my office.\n3. R.D.\n\ndon\'t write part 3. say it face to face.' },
  { id: 'n5', title: 'defne birthday', date: '26 Nov', body: 'january 9\nnot a book (she gets annoyed)\nher mother\'s ring? ask.' },
];

export const PHOTOS = [
  { id: 'p_car', art: 'car|34 KCA 418|snow|#1C1C20', date: '9 Dec 2027', time: '22:39', file: 'IMG_20271209_223904.jpg', cam: 'Rear camera · 4x zoom · from the 6th-floor window', size: '1.8 MB', loc: 'Tunalı Hilmi Cad. No:88, Kavaklıdere', ev: 'car_photo' },
  { id: 'p_defter', art: 'doc|BLACK LEDGER · 2015–2027|night', date: '9 Dec 2027', time: '19:28', file: 'IMG_20271209_192811.jpg', cam: 'Rear camera', size: '2.6 MB', loc: 'Office, Kavaklıdere', ev: 'defter_pages' },
  { id: 'p_er', art: 'corridor|PAEDIATRIC ER|night', date: '9 Dec 2027', time: '22:58', file: 'IMG-20271209-WA0012.jpg', cam: 'Received via Chat · From: Tarık', size: '0.4 MB', loc: 'Hacettepe Children\'s Hospital, Sıhhiye', ev: 'tarik_er' },
  { id: 'p_airport', art: 'car|34 KCA 418|day|#1C1C20', date: '22 Aug 2027', time: '14:21', file: 'IMG_20270822_142133.jpg', cam: 'Rear camera', size: '2.9 MB', loc: 'Esenboğa Airport, domestic', ev: 'cengiz_plate' },
  { id: 'p_clip', art: 'doc|ULUS · 1992 · YOUNG LAWYER\'S FIRST ACQUITTAL|day', date: '3 Sep 2027', time: '11:05', file: 'IMG_20270903_110512.jpg', cam: 'Rear camera · Framed clipping: "Client C. Aksoy (19) acquitted in the Ulus street-fight case."', size: '2.2 MB', loc: 'Office, Kavaklıdere', ev: 'first_case' },
  { id: 'p_desk', art: 'office|MON 10:00 MODA PIER|day', date: '8 Dec 2027', time: '17:40', file: 'IMG_20271208_174002.jpg', cam: 'Rear camera', size: '2.4 MB', loc: 'Office, Kavaklıdere' },
  { id: 'p_family', art: 'group|DEFNE GRADUATION · 2024|day', date: '28 Jun 2024', time: '15:12', file: 'IMG_20240628_151244.jpg', cam: 'Rear camera', size: '3.8 MB', loc: 'METU, Ankara' },
  { id: 'p_park', art: 'street|KUĞULU PARK|snow', date: '9 Dec 2027', time: '18:10', file: 'IMG_20271209_181020.jpg', cam: 'Rear camera', size: '3.1 MB', loc: 'Kuğulu Park, Kavaklıdere' },
];

export const CONTACTS = [['Defne', '#B85B5B'], ['Tarık', '#5B7CC9'], ['Nurten Hanım (office)', '#C9961B'], ['Cengiz Aksoy', '#7E8A74'], ['Kenan Uslu', '#9B5D8C'], ['Inspector Aylin Sarp', '#2E6F73']];

export const VOICE = {
  name: 'Recording 22:40', date: '9 Dec 2027, 22:40', dur: 140, ev: 'voice',
  lines: [
    [1, '[sleet against the window]', 'sfx'],
    [4, 'Sedat: Twenty-two forty. That car is downstairs again. I\'m leaving this recording on.', 'v1'],
    [12, '[phone vibrates, a notification]', 'sfx'],
    [16, 'Sedat: He\'s here.', 'v1'],
    [21, '[intercom buzz, door opens]', 'sfx'],
    [34, '[lift, footsteps in the corridor]', 'sfx'],
    [42, 'Man: Evening, abi. Got soaked.', 'v2'],
    [47, 'Sedat: I don\'t pour tea for guests who show up at this hour. What do you want?', 'v1'],
    [54, 'Man: The ledger. The Director doesn\'t want you going on Monday.', 'v2'],
    [62, 'Sedat: Thirty-five years ago I got you out of that case. Remember? You were nineteen.', 'v1'],
    [71, 'Man: I remember, abi. That\'s why I came myself. Anyone else, they wouldn\'t have talked.', 'v2'],
    [79, 'Sedat: The ledger isn\'t here.', 'v1'],
    [84, 'Man: Open the safe, then.', 'v2'],
    [90, '[keypad beeps, a metal door opens]', 'sfx'],
    [97, 'Sedat: Is he making you do this, or do you want to?', 'v1'],
    [104, '[inaudible]', 'sfx'],
    [110, '[sudden crash, a chair goes over]', 'sfx'],
    [116, '[silence]', 'sfx'],
    [124, 'Man, quietly: Sorry, abi. Selametle.', 'v2'],
    [132, '[footsteps fading, a door]', 'sfx'],
  ],
};
export const VOICE_OTHERS = [['Hearing note · Uslu', '1 Dec 2027 · 15:20', 182], ['Recording 0112', '29 Sep 2027 · 09:02', 41]];

export const FIND = [
  { name: 'Tarık', color: '#5B7CC9', place: 'Hacettepe Children\'s Hospital, Sıhhiye', time: 'Last location 00:48', status: 'Sharing · same place since 22:21', x: 0.38, y: 0.22, ev: 'tarik_er' },
  { name: 'Defne', color: '#B85B5B', place: 'Moda, Kadıköy / Istanbul', time: 'Last location 00:56', status: 'Sharing · off the map', x: 0.92, y: 0.08 },
];

export const NOTIF_HISTORY = [
  { app: 'Messages', who: 'Kasa', text: 'Sign-in attempt from a new device. Verification code: 730914', time: '01:14' },
  { app: 'Chat', who: 'Defne', text: 'dad?', time: '00:55' },
  { app: 'Chat', who: 'Cengiz Aksoy', text: 'abi im in istanbul just saw you called. everything ok? selametle', time: '23:52' },
  { app: 'Chat', who: 'Tarık', text: 'dad pick up', time: '23:05' },
  { app: 'Chat', who: 'Tarık', text: 'elif has a 39.4 fever dad we\'re in the ER at hacettepe', time: '22:58' },
  { app: 'Chat', who: 'Cengiz Aksoy', text: 'im downstairs abi. open up and lets talk, nobody has to get hurt. selametle', time: '22:40', key: true, ev: 'cengiz_deleted' },
  { app: 'Chat', who: 'Nurten Hanım (office)', text: 'thank you for fifteen years. really', time: '22:07' },
  { app: 'Phone', who: '0532 400 77 07', text: 'Missed call', time: '21:58' },
  { app: 'Chat', who: 'Cengiz Aksoy', text: 'abi the director sends his regards', time: '20:09' },
  { app: 'Messages', who: '0532 400 77 07', text: 'Don\'t talk.', time: '20:02' },
];

export const CLOUD = {
  name: 'Kasa', code: '730914', album: 'Ledger', members: 'You',
  files: ['defter_01.jpg', 'defter_02.jpg', 'defter_07.jpg', 'defter_13.jpg', 'defter_14.jpg', 'ifade_taslak_v3.pdf'],
  log: [
    { who: 'MacBook Pro (Sedat)', text: 'Sign-in attempted with saved password. Verification code not entered, access denied.', time: '10 Dec 01:14', dev: 'MacBook Pro · Gerede, Bolu', ev: 'cloud_gerede', alert: true },
    { who: 'MacBook Pro (Sedat)', text: 'Sign-in attempted with saved password. Access denied.', time: '10 Dec 01:12', dev: 'MacBook Pro · Gerede, Bolu', alert: true },
    { who: 'You', text: 'You created a share link for the "Ledger" folder. The link hasn\'t been sent to anyone yet.', time: '9 Dec 19:35', dev: 'Nova 8 · Kavaklıdere' },
    { who: 'You', text: 'You uploaded 14 photos: defter_01 – defter_14.', time: '9 Dec 19:31', dev: 'Nova 8 · Kavaklıdere', ev: 'defter_pages' },
    { who: 'You', text: 'You uploaded ifade_taslak_v3.pdf.', time: '7 Dec 23:40', dev: 'MacBook Pro · Kavaklıdere' },
  ],
};

export const PAIRS = [
  [['car_photo', 'cengiz_plate'], 'The Passat photographed from the window is the car that picked Sedat up at the airport in August: Cengiz\'s car.'],
  [['cengiz_istanbul', 'cloud_gerede'], 'At 23:52 Cengiz writes "I\'m in Istanbul". At 01:14 Sedat\'s laptop is still in Gerede, on the road to Istanbul.'],
  [['voice', 'first_case'], 'Sedat got the man in the recording acquitted thirty-five years ago: C. Aksoy, aged 19.'],
  [['voice', 'cengiz_warning'], 'The man in the recording and Cengiz sign off with the same word: "Selametle."'],
];

export const TIMELINE = [
  ['9 Dec 22:40', 'Coroner: time of death 22:40 – 23:30', true],
  ['10 Dec 00:40', 'The night watchman finds Sedat Kaya in his office', false],
];

export const TIPS = {
  p_car: '22:39. Sedat looked out of the window and zoomed in. Read the plate.',
  p_airport: 'You\'ve seen this plate somewhere else.',
  p_clip: 'Double-tap to zoom. Read the line under the clipping in Info.',
  voice: 'Sedat started this recording himself at 22:40. He was expecting someone.',
  notif: '22:40: this is Cengiz\'s deleted message.',
  cloud: '01:12 and 01:14. Gerede, on the Ankara–Istanbul road.',
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 30, text: 'Well-known criminal lawyer Sedat Kaya found dead in his Kavaklıdere office in Ankara. Police are looking into a possible burglary.' },
  { id: 'aylin_r', kind: 'radio', read: 'aylin', text: 'Yes. He wrote to me. We were meeting in Moda on Monday. I was going to be annoyed if he didn\'t show. …This is my case now too. Hurry.' },
  { id: 'tarik1', kind: 'msg', chat: 'tarik', after: 120, texts: ['do you have my dad\'s phone', 'police called. we were in the ER with elif all night', 'last time we talked i yelled at him. he mentioned some ledger. said "if anything happens to me take it to inspector sarp", and i said what ledger'] },
  { id: 'cengiz1', kind: 'msg', chat: 'cengiz', ev: 'car_photo', texts: ['abi just heard the news', 'may god rest his soul', 'didn\'t know who to send condolences to. selametle'] },
  { id: 'r_gerede', kind: 'radio', ev: 'cloud_gerede', text: 'Gerede. The Ankara–Istanbul road, half past one in the morning. Whoever took the laptop was heading to Istanbul. Who wrote "I\'m in Istanbul" tonight?' },
  { id: 'news2', kind: 'news', count: 8, text: 'Deputy Police Chief Rıza Demir: "The Sedat Kaya murder will be solved shortly. Nobody needs to worry."' },
];

export const ACCUSE = {
  who: [
    { id: 'tarik', label: 'Tarık Kaya' },
    { id: 'nurten', label: 'Nurten Akgül' },
    { id: 'kenan', label: 'Kenan Uslu' },
    { id: 'cengiz', label: 'Cengiz Aksoy' },
    { id: 'burglar', label: 'A burglar, it was a robbery' },
  ],
  why: [
    { id: 'defter', label: 'To stop Sedat testifying and take the ledger' },
    { id: 'debt', label: 'An old debt, a personal score' },
    { id: 'inherit', label: 'Inheritance and money' },
    { id: 'fired', label: 'Revenge for being fired' },
    { id: 'betrayal', label: 'Dropping the case, betrayal' },
  ],
  answer: { who: 'cengiz', why: 'defter' },
  claims: [
    { text: 'I know Sedat Bey, that\'s all. He handled a case of mine once. We haven\'t seen each other in years.', ok: ['cengiz_plate', 'first_case'], reply: 'I picked him up at the airport once or twice. Work. You call that seeing each other?' },
    { text: 'I was in Istanbul that night. I even texted him, look: 23:52, "I\'m in Istanbul".', ok: ['car_photo', 'cengiz_deleted'], reply: 'Fine. I was in Ankara. I texted from downstairs. But he didn\'t open, I didn\'t go up, I turned around and left.' },
    { text: 'I didn\'t go up. He didn\'t open the door. I waited in the car a bit, then hit the road.', ok: ['building_log', 'voice'], reply: '…He opened. I went up. We talked, that\'s all. He was fine when I left.' },
    { text: 'He was alive when I left. Somebody got in after me; they took the laptop, emptied the safe. I drove straight back to Istanbul.', ok: ['cloud_gerede', 'cengiz_istanbul'], reply: 'I stopped in Gerede, yes. The laptop… I don\'t know what the laptop was doing in the car.' },
    { text: 'I don\'t know about any ledger. Nobody sent me. We had an old score to settle, I went to talk about it.', ok: ['voice', 'aylin_meeting', 'defter_pages'], reply: '"Sorry, abi," I said. You heard it. Don\'t ask me the rest. I won\'t say who I went for. I don\'t want a lawyer either. My lawyer\'s dead.' },
  ],
};

export const ENDING = {
  title: 'Cengiz Aksoy was detained at 08:20 in a car park in Ataşehir.',
  paras: [
    'After the last question he didn\'t look up. In short sentences he talked about the man who had kept him out of prison thirty-five years ago. He asked for the ledger; Sedat refused. He made him open the safe. He didn\'t describe what came next; the recording did.',
    'Sedat\'s laptop turned up in a bin at a petrol station in Gerede. No ledger. When they asked who he\'d given it to, Cengiz only said "selametle" and never spoke again.',
    'There was exactly one number saved in his phone: 0532 400 77 07. The line had been bought with a fake ID. Its last signal came in at 07:50 that morning: Istanbul, Fatih, Vatan Street.',
    'Behind her mother\'s photo, Defne Kaya found her father\'s note: "The Kasa code goes to Inspector Sarp." Inspector Aylin said nothing on the radio for a long time. Then: "Send me the pages. Nobody else. Nobody."',
  ],
  art: 'doc|R.D. · PAGE 14|night', credit: 'Sedat Kaya\'s ledger, page 14',
  motive: 'You were right about Cengiz, but you built the wrong motive. It went into the file as "an old score"; nobody ever mentioned the ledger.',
  weak: 'You couldn\'t break Cengiz\'s lies. He never opened his mouth; he was released that evening and drove back to Istanbul the same night.',
  wrong: {
    tarik: 'Tarık was detained. But Hacettepe\'s records put him at his daughter\'s bedside all night. His last conversation with his father was a fight; he\'ll carry that for life.',
    nurten: 'Nurten Akgül left the building at 22:07 and her card was never swiped again. The cactus is still on her desk. She only understood why Sedat fired her at the funeral.',
    kenan: 'Kenan Uslu was at home in Göztepe that night; the tag records didn\'t show a single second\'s gap. His threat was real, but he wasn\'t the one who\'d get his hands dirty.',
    burglar: 'The case was closed as a burglary. Nobody looked for the burglar who opened the safe with its code and left a single tea glass. Or for the ledger.',
  },
};
