// "Kayıp Gelin" (The Missing Bride): case data. All in-game text lives here.

export const META = { title: 'The Missing Bride', place: 'Rumelifeneri, Sarıyer', season: 1 };

export const CASE = {
  id: 2,
  fileNo: '2026/0927',
  owner: 'Selin Akay',
  tagline: 'The night before her wedding, Selin Akay was found on the rocks below the lighthouse. You have her phone.',
  briefing: [
    '27 September, 06:10. Rumelifeneri, the rocks below the lighthouse. A fisherman sees a woman on the shore.',
    'Selin Akay, 29, interior architect. She was getting married today at 16:00. Nobody has heard from her since 23:00 last night.',
    'Everyone says she slipped on a night walk. But her phone was found thirty metres away, wedged between two rocks.',
  ],
  radio: 'The venue is full of flowers and the groom is crying in the corridor. The prosecutor wants to write "accident" by noon. Find whatever is on that phone.',
  phone: 'Found wedged between two rocks. Salt marks on the screen, 22% battery. Locked with a four-digit PIN.',
  pinHints: ['Kaan\'s message on the lock screen: the code is the wedding day, so day and month. Decode the date on the invitation; don\'t let the year distract you.', 'IX is the ninth month. Twenty-seven September: 2709.'],
  date: 'Sunday, 27 September', dateShort: 'Sun 27 Sep', clock: '07:15', battery: 22,
  rain: false, wifi: 'FenerButik_Guest', device: 'Nova 8',
  weather: { temp: '16°', place: 'Rumelifeneri, windy', city: 'Sarıyer', now: 'Partly cloudy · NE wind 35 km/h', desc: 'Strong northeasterly all day, clearing in the afternoon', note: 'Strong northeasterly after 22:00 last night. Waves of 1.5 metres on the rocks; fishermen pulled their boats into the harbour. No rain.' },
  map: { street: 'Fener Yolu', water: 'Black Sea' },
  lock: [
    ['Kaan 🤍 (14)', 'selin please', '05:52'],
    ['Kaan 🤍', 'Missed call (9)', '05:50', 'phone'],
    ['Wedding Crew 💍 (23)', 'Defne: nobody sleep, the gendarmes are searching the shore', '04:10'],
    ['Mum', 'morning my bride 💐 are you up', '06:58'],
    ['Kaan 🤍', 'is your code still our day? call me when you open this', '02:40'],
  ],
  question: 'Who is responsible for Selin\'s death?',
  room: 'Interview room · Sarıyer Police · 11:30',
  victim: {
    name: 'Selin Akay',
    age: 29,
    job: 'Interior architect, partner at Ersoy Mimarlık',
    facts: [
      ['Staying at', 'Fener Butik Otel, room 3 (for the wedding)'],
      ['Found', '27 September 06:10, the rocks below the lighthouse'],
      ['Wedding', 'To Kaan Ersoy, today at 16:00, Kavak Koru Davet'],
      ['Invitation in her bag', 'In Selin\'s own handwriting: "S & K · twenty-seven · IX · 6202 · read it in a mirror 🙂"'],
    ],
    coroner: 'Time of death between 23:00 and 00:30. Injuries consistent with a fall of about eight metres. On the path above the spot where she fell there are two sets of shoe prints: Selin\'s, and a man\'s size 43.',
    lockType: 'pin',
    pin: '2709',
  },
  suspects: [
    { id: 'onur', name: 'Onur Tekin', role: 'Groom\'s best man, the company\'s finance manager', note: 'Kaan\'s childhood friend. Says he was at the hotel with Kaan all night.', color: '#4F7CAC' },
    { id: 'emir', name: 'Emir Karataş', role: 'Selin\'s ex-boyfriend', note: 'They were together two years. He was seen outside the hotel last night; reception confirms it.', color: '#B5523B' },
    { id: 'nevin', name: 'Nevin Ersoy', role: 'Groom\'s mother', note: 'Opposed the marriage from the start. Seen arguing with Selin at the rehearsal dinner.', color: '#8E6FA8' },
  ],
};

// Evidence catalogue
export const EVIDENCE = {
  bank_sms:        { title: 'Bank: 240,000 ₺ to Boreal Danışmanlık', time: '25 Sep 14:12', note: 'The fourth transfer from the company account. Selin was second signatory, so the bank texted her too; she took a screenshot.', app: 'Gallery', key: true },
  accountant_mail: { title: 'Accounts: "Onur Bey approves the Boreal payments"', time: '26 Sep 11:40', note: 'Four payments, 860,000 ₺ in total. No contract. The accountant asked Onur about it that same morning.', app: 'Mail', key: true },
  villa_receipt:   { title: 'Boreal Danışmanlık paid the villa deposit', time: '12 Sep 13:01', note: 'The Kilyos villa Onur booked. The receipt says paid by BOREAL DANISMANLIK LTD, corporate card.', app: 'Gallery', key: true },
  selin_note:      { title: 'Selin\'s note: "how do i tell kaan"', time: '26 Sep 01:20', note: 'Selin had added up where the money went. She wanted to be sure before telling Kaan.', app: 'Notes', key: true },
  deleted_msg:     { title: 'Deleted messages: "the steps below the lighthouse. 23:00"', time: '26 Sep 22:48', note: 'Onur deleted two messages, but they are still in the notification history. Selin\'s "5 minutes." was the reply.', app: 'Settings', key: true },
  kaan_cig:        { title: 'Kaan: "onur went for cigarettes, not back"', time: '26 Sep 23:24', note: 'Onur left the hotel around 22:55. The village shop closes at 22:00.', app: 'Chat', key: true },
  plate_photo:     { title: 'Selin\'s last photo: a car on the lighthouse road', time: '26 Sep 23:16', note: 'Plate 34 OT 2710. Selin took it at the foot of the lighthouse, minutes before she died.', app: 'Gallery', key: true },
  onur_car:        { title: 'Kilyos: Onur\'s new car', time: '12 Sep 13:40', note: 'Onur\'s "early wedding present". Plate 34 OT 2710.', app: 'Gallery', key: true },
  emir_threat:     { title: 'Emir: "you\'ll regret marrying that guy"', time: '26 Sep 21:40', note: 'Sounds like a threat. Proves nothing on its own.', app: 'Chat' },
  emir_here:       { title: 'Emir: "i\'m in rumelifeneri, outside the hotel"', time: '26 Sep 22:15', note: 'Emir was here that night. At 22:41 he writes that he is leaving.', app: 'Chat' },
  emir_location:   { title: 'Emir\'s location: Asmalımescit at 23:31', time: '26 Sep 23:31', note: '45 minutes\' drive from Rumelifeneri. Selin was still taking photos at 23:16.', app: 'Find', alibi: 'emir' },
  nevin_msg:       { title: 'Mrs Nevin: "everyone would be better off without this wedding"', time: '26 Sep 21:52', note: 'The mother-in-law-to-be never wanted Selin. She left the dinner early.', app: 'Chat' },
  nevin_landline:  { title: 'Mrs Nevin called at 23:14 from her home landline in Nişantaşı', time: '26 Sep 23:14', note: 'A landline. At that time she was at home, across the city.', app: 'Settings', alibi: 'nevin' },
};

export const HINTS = [
  'The code is four digits: the wedding day. Decode the date on the invitation; the year is written backwards, but the code has no year in it.',
  'Read Selin\'s last chat with Kaan. When did she leave, and where did she go?',
  'Emir was in Rumelifeneri that night. The Find app shows where he went afterwards.',
  'Two messages were deleted in Onur\'s chat. The notifications had already arrived: Settings > Notifications.',
  'Selin\'s notes mention a company name. The same name appears on a receipt in the gallery.',
  'Look for the plate in the 23:16 photo somewhere else in the gallery.',
  'Onur says "I drove to Garipçe for cigarettes." Check Kaan\'s 23:24 message and where the 23:16 photo was taken.',
];

export const CHATS = [
  {
    id: 'kaan', name: 'Kaan 🤍', initials: 'K', color: '#C08A5B', last: '05:52', unread: 14,
    status: 'last seen 06:30',
    days: [
      { day: '25 September', msgs: [
        ['them', 'rehearsal dinner tomorrow at 8, mum\'s coming too 🙈', '18:20'],
        ['me', 'i know 🙃 i promise to be super nice to her', '18:24'],
        ['them', 'you\'re always nice, she\'s the problem', '18:25'],
        ['me', 'two days kaan', '18:31'],
        ['them', 'two days 🤍', '18:31'],
      ]},
      { day: '26 September', msgs: [
        ['them', 'sorry about mum. really', '22:41'],
        ['me', 'it\'s fine', '22:44'],
        ['me', 'going for a little walk. head\'s full', '22:51'],
        ['them', 'emir again? saw his car outside the hotel', '22:52'],
        ['me', 'no. he\'s gone. i\'ll tell you tomorrow, after the wedding. promise', '22:54'],
        ['them', 'ok 🤍 me and onur are in the garden', '22:55'],
        ['me', 'walked all the way to the lighthouse. wind is insane. back in 15 🤍', '23:08'],
        ['them', 'onur went for cigarettes half an hour ago still not back 😂 the village shop shuts at 10 anyway', '23:24', { ev: 'kaan_cig' }],
        ['them', 'selin?', '23:41'],
        ['them', 'where are you', '23:58'],
        ['me', 'Missed voice call', '00:05', { sys: true }],
        ['them', 'onur\'s back, didn\'t see you on the road. me and defne are going down to the shore', '00:22'],
        ['them', 'i called the gendarmes', '01:04'],
        ['them', 'is your code still our day? call me when you open this', '02:40'],
        ['me', 'Missed voice call', '03:12', { sys: true }],
        ['them', 'selin please', '05:52'],
      ]},
    ],
  },
  {
    id: 'onur', name: 'Onur', initials: 'O', color: '#4F7CAC', last: '00:14', unread: 2,
    status: 'last seen 06:44',
    days: [
      { day: '12 September', msgs: [
        ['them', 'deposit done, villa\'s ours 🙌 put it on the company card we\'ll sort it later', '13:02'],
        ['me', 'you\'re a star onur', '13:05'],
      ]},
      { day: '25 September', msgs: [
        ['them', 'i\'ve got the rings don\'t worry 💍', '19:30'],
        ['me', 'that\'s why we gave them to you, kaan would lose them 😅', '19:31'],
      ]},
      { day: '26 September', msgs: [
        ['them', 'This message was deleted', '22:48', { deleted: true }],
        ['them', 'This message was deleted', '22:49', { deleted: true }],
        ['me', '5 minutes.', '22:52'],
        ['them', 'selin kaan is looking for you where are you', '23:52'],
        ['me', 'Missed voice call', '00:14', { sys: true }],
        ['them', 'pick up', '00:14'],
      ]},
    ],
  },
  {
    id: 'ekip', name: 'Wedding Crew 💍', initials: '💍', color: '#C9961B', last: '04:10', unread: 23, group: true,
    status: 'Kaan, Onur, Defne, İpek (planner), You',
    days: [
      { day: '12 September', msgs: [
        ['Onur', 'villa deposit paid ladies and gents 🙌 sending the receipt', '13:01'],
        ['Onur', '📷 Photo', '13:01'],
        ['Defne', 'onur bey so generous 😍', '13:06'],
      ]},
      { day: '26 September', msgs: [
        ['İpek', 'Tomorrow 12:00 florist, 13:00 sound check. Bride at the hairdresser 09:00 💐', '20:02'],
        ['Defne', 'rehearsal dinner was legendary, the fish 🐟', '21:10'],
        ['Kaan', '@Onur where are you, growing the tobacco yourself? 😂', '23:48'],
        ['Onur', 'shop was shut so i drove to garipçe, that was shut too. outside the hotel now coming up', '23:50'],
        ['Kaan', 'did you see selin on the road', '23:50'],
        ['Onur', 'no didn\'t see her', '23:51'],
        ['Defne', 'selin still not back?', '00:30'],
        ['Kaan', 'no. not answering her phone either', '00:31'],
        ['İpek', 'i\'m heading out too, let\'s check the lighthouse side', '00:40'],
        ['Defne', 'nobody sleep, the gendarmes are searching the shore', '04:10'],
      ]},
    ],
  },
  {
    id: 'emir', name: 'Emir', initials: 'E', color: '#B5523B', last: '23:30', unread: 1,
    status: 'last seen yesterday 23:38',
    days: [
      { day: '2 August', msgs: [
        ['them', 'heard about the invitation from your mum. congrats', '23:10'],
        ['me', 'thank you emir. hope you\'re doing ok too', '23:40'],
      ]},
      { day: '26 September', msgs: [
        ['them', 'so you\'re really getting married tomorrow', '21:38'],
        ['them', 'you\'ll regret marrying that guy selin. i know you', '21:40', { ev: 'emir_threat' }],
        ['me', 'emir please', '21:47'],
        ['them', 'i\'m in rumelifeneri. outside the hotel. let\'s talk once, last time', '22:15', { ev: 'emir_here' }],
        ['me', 'emir go. if kaan sees you there\'ll be a scene', '22:20'],
        ['me', 'seriously. i\'m not coming', '22:31'],
        ['them', 'fine. i\'m going', '22:41'],
        ['them', 'be happy. i mean it', '22:41'],
        ['them', 'made it to beyoğlu, clearing my head. won\'t text again', '23:30'],
      ]},
    ],
  },
  {
    id: 'nevin', name: 'Mrs Nevin', initials: 'N', color: '#8E6FA8', last: '23:15', unread: 1,
    status: 'last seen yesterday 23:16',
    days: [
      { day: '20 September', msgs: [
        ['them', 'Selin, in the seating plan please keep me away from Kaan\'s father\'s family.', '11:02'],
        ['me', 'ok mrs nevin, done', '11:30'],
      ]},
      { day: '26 September', msgs: [
        ['them', 'I left early with a headache, Hüseyin drove me home.', '21:50'],
        ['them', 'I didn\'t say it at the table, so I\'ll say it now: you pushed Kaan into this rushed marriage. Everyone would be better off without this wedding.', '21:52', { ev: 'nevin_msg' }],
        ['me', 'mrs nevin it\'s our wedding tomorrow. please', '22:03'],
        ['them', 'I called from home, you didn\'t answer. I was harsh, forgive me. Be at the hairdresser at 9 tomorrow, I\'ll come too.', '23:15', { ev: 'nevin_landline' }],
      ]},
    ],
  },
  {
    id: 'anne', name: 'Mum', initials: 'M', color: '#C25B5B', last: '06:58', unread: 1,
    status: 'last seen 06:58',
    days: [
      { day: '26 September', msgs: [
        ['them', 'hairdresser at 9 tomorrow sweetheart don\'t forget 💐', '20:15'],
        ['me', 'i won\'t mum 😊', '20:20'],
        ['them', 'i ironed your dad\'s tie too, twice 😄', '20:21'],
        ['me', 'you know i love you so much right', '22:58'],
        ['them', 'me too my lamb. go to bed early, don\'t want puffy eyes', '23:02'],
      ]},
      { day: '27 September', msgs: [
        ['them', 'morning my bride 💐 are you up', '06:58'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Kaan 🤍', type: 'missed', time: '05:50', day: 'Today' },
  { name: 'Kaan 🤍', type: 'missed', time: '03:12', day: 'Today' },
  { name: 'Defne', type: 'missed', time: '00:35', day: 'Today' },
  { name: 'Onur', type: 'missed', time: '00:14', day: 'Today' },
  { name: 'Kaan 🤍', type: 'missed', time: '00:05', day: 'Today' },
  { name: 'Mrs Nevin (Home)', type: 'missed', time: '23:14', day: 'Yesterday' },
  { name: 'Mum', type: 'out', time: '20:24', day: 'Yesterday', dur: '6 min' },
  { name: 'Mrs Nurten (accounts)', type: 'out', time: '11:52', day: 'Yesterday', dur: '4 min' },
  { name: 'İpek (planner)', type: 'in', time: '10:15', day: 'Yesterday', dur: '9 min' },
];

export const MAILS = [
  {
    id: 'm1', from: 'Nurten Aydoğan', addr: 'nurten@ersoymimarlik.com', subject: 'Re: Boreal Danışmanlık payments', time: '11:40', date: '26 Sep', unread: false, ev: 'accountant_mail',
    body: [
      'Dear Selin Hanım,',
      'The four payments you asked about (12 June, 30 July, 28 August, 25 September) come to 860,000 TL in total. All were booked against "project consultancy" invoices, and all were approved by Onur Bey.',
      'I couldn\'t find a contract in the folder. I don\'t know which project Boreal Danışmanlık is working on either.',
      'I asked Onur Bey this morning as well; he said he would explain it to you himself.',
      'Wishing you every happiness for the wedding.\nNurten Aydoğan\nErsoy Mimarlık · Accounts',
    ],
    quote: 'On 26 Sep 09:12 Selin Akay wrote:\nNurten Hanım, what are the payments to Boreal Danışmanlık for? I\'d like to hear it from you before I ask Kaan.',
  },
  {
    id: 'm2', from: 'Kavak Koru Davet', addr: 'rezervasyon@kavakkoru.com', subject: 'Your wedding schedule · 27 September', time: '16:30', date: '24 Sep', unread: false,
    body: [
      'Dear Selin Hanım and Kaan Bey,',
      'Sunday 27 September: 16:00 ceremony, 17:00 cocktails, 19:00 dinner. Your seating plan for 180 guests is confirmed.',
      'A garden marquee will be put up in case of wind.',
    ],
  },
  {
    id: 'm3', from: 'Ersoy Mimarlık', addr: 'ofis@ersoymimarlik.com', subject: 'Ataşehir office project · handover', time: '17:05', date: '23 Sep', unread: false,
    body: [
      'Selin Hanım, the interior drawings for the Ataşehir office floor have been handed over to the client. Well done.',
      'We\'ve moved the new project meeting to 12 October, after your honeymoon.',
    ],
  },
];

export const SMS = [
  { from: 'Bank', text: '240,000.00 TL outgoing transfer from ERSOY MIMARLIK LTD. Payee: BOREAL DANISMANLIK LTD. Second signatory notification.', time: '25 Sep 14:12' },
  { from: 'Bank', text: '210,000.00 TL outgoing transfer from ERSOY MIMARLIK LTD. Payee: BOREAL DANISMANLIK LTD. Second signatory notification.', time: '28 Aug' },
  { from: 'Kavak Koru', text: 'Our team is ready for your ceremony tomorrow at 16:00. Congratulations!', time: '26 Sep' },
  { from: 'Kuafor Lal', text: 'Selin Hanim, your bridal package appointment on 27.09 at 09:00 is confirmed.', time: '25 Sep' },
];

export const NOTES = [
  { id: 'n1', title: 'boreal?', date: '26 Sep 01:20', ev: 'selin_note',
    body: 'boreal danışmanlık\n12 jun 180,000\n30 jul 230,000\n28 aug 210,000\n25 sep 240,000\n= 860,000 ?!\n\nwhich project? i don\'t think kaan knows\nask nurten hanım (before asking kaan)\nhow do i tell kaan. before the wedding or after' },
  { id: 'n2', title: 'wedding day', date: '24 Sep',
    body: '09:00 hairdresser (mum + mrs nevin 🙃)\n12:00 florist\n14:00 photographer, hotel garden\n16:00 ceremony\nrings → onur has them' },
  { id: 'n3', title: 'vows', date: '20 Sep',
    body: 'kaan,\nthe first time i saw you, you were looking at a floor plan and said "this place is too dark".\nyou\'re the one who opened windows in my life.\n(finish tomorrow morning)' },
];

export const PHOTOS = [
  { id: 'p_plate', art: 'car|34 OT 2710|night|#22262E', date: '26 Sep 2026', time: '23:16', file: 'IMG_20260926_231604.jpg', cam: 'Rear camera · Night mode', size: '2.4 MB', loc: 'Fener Yolu, Rumelifeneri', ev: 'plate_photo' },
  { id: 'p_dinner', art: 'group|rehearsal dinner · Fener Balık|night', date: '26 Sep 2026', time: '21:05', file: 'IMG_20260926_210512.jpg', cam: 'Rear camera', size: '3.1 MB', loc: 'Fener Balık, Rumelifeneri' },
  { id: 'p_sunset', art: 'sea|Rumelifeneri|dusk', date: '26 Sep 2026', time: '19:12', file: 'IMG_20260926_191230.jpg', cam: 'Rear camera', size: '3.6 MB', loc: 'Rumelifeneri Harbour' },
  { id: 'p_bank', art: 'screenshot|Bank · ERSOY MIMARLIK LTD · 240,000.00 TL outgoing transfer · Payee: BOREAL DANISMANLIK LTD', date: '25 Sep 2026', time: '14:13', file: 'Screenshot_20260925_141322.png', cam: 'Screenshot', size: '0.4 MB', loc: 'Ataşehir', ev: 'bank_sms' },
  { id: 'p_dress', art: 'portrait|final fitting|day|#EDE6DA', date: '19 Sep 2026', time: '15:30', file: 'IMG_20260919_153002.jpg', cam: 'Rear camera', size: '2.8 MB', loc: 'Nişantaşı' },
  { id: 'p_car', art: 'car|34 OT 2710|day|#22262E', date: '12 Sep 2026', time: '13:40', file: 'IMG_20260912_134011.jpg', cam: 'Rear camera', size: '3.0 MB', loc: 'Kilyos', ev: 'onur_car' },
  { id: 'p_receipt', art: 'receipt|KİLYOS SAHİL VİLLA · 12.09.2026 13:01 · Deposit 45,000.00 TL · Corporate card · BOREAL DANISMANLIK LTD', date: '12 Sep 2026', time: '13:01', file: 'IMG-20260912-WA0014.jpg', cam: 'Saved from Chat · Wedding Crew', size: '0.6 MB', loc: 'Kilyos', ev: 'villa_receipt' },
];

export const CONTACTS = [['Mum', '#C25B5B'], ['Kaan 🤍', '#C08A5B'], ['Onur', '#4F7CAC'], ['Defne', '#5BA88E'], ['Mrs Nevin', '#8E6FA8'], ['Mrs Nevin (Home)', '#8E6FA8'], ['Emir', '#B5523B'], ['İpek (planner)', '#C9961B'], ['Mrs Nurten (accounts)', '#7A7A7A']];

// Find: people sharing their location with Selin
export const FIND = [
  { name: 'Emir Karataş', color: '#B5523B', place: 'Asmalımescit, Beyoğlu', time: 'Yesterday 22:40 Rumelifeneri → 23:31 Asmalımescit', status: 'Phone off since 23:40', x: 0.14, y: 0.86, ev: 'emir_location' },
  { name: 'Onur Tekin', color: '#4F7CAC', place: 'Fener Butik Otel, Rumelifeneri', time: 'Last seen yesterday 22:54', status: 'Stopped sharing at 22:54', x: 0.52, y: 0.42 },
  { name: 'Kaan 🤍', color: '#C08A5B', place: 'Rumelifeneri Gendarmerie Station', time: 'Now', status: 'Sharing', x: 0.46, y: 0.55 },
  { name: 'Mum', color: '#C25B5B', place: 'Ataşehir', time: 'Now', status: 'Sharing', x: 0.88, y: 0.9 },
];

export const NOTIF_HISTORY = [
  { app: 'Chat', who: 'Kaan 🤍', text: 'selin please', time: '05:52' },
  { app: 'Chat', who: 'Wedding Crew 💍', text: 'Defne: nobody sleep, the gendarmes are searching the shore', time: '04:10' },
  { app: 'Chat', who: 'Onur', text: 'selin kaan is looking for you where are you', time: '23:52' },
  { app: 'Chat', who: 'Kaan 🤍', text: 'onur went for cigarettes half an hour ago still not back 😂', time: '23:24' },
  { app: 'Phone', who: 'Mrs Nevin (Home)', text: 'Missed call · 0212 ••• 31 48 · landline, Nişantaşı', time: '23:14', key: true, ev: 'nevin_landline' },
  { app: 'Chat', who: 'Onur', text: 'please selin. 5 minutes. then do whatever you want', time: '22:49', key: true, ev: 'deleted_msg' },
  { app: 'Chat', who: 'Onur', text: 'the steps below the lighthouse. 23:00. hear me out before you say anything to kaan', time: '22:48', key: true, ev: 'deleted_msg' },
  { app: 'Chat', who: 'Emir', text: 'i\'m in rumelifeneri. outside the hotel…', time: '22:15' },
  { app: 'Mail', who: 'Nurten Aydoğan', text: 'Re: Boreal Danışmanlık payments', time: '11:40' },
];

export const PAIRS = [
  [['plate_photo', 'onur_car'], 'The car Selin photographed below the lighthouse at 23:16 is Onur\'s. Onur says he "drove to Garipçe for cigarettes".'],
  [['bank_sms', 'villa_receipt'], 'Boreal Danışmanlık, where the company money went, also paid the deposit on the villa Onur booked.'],
  [['emir_here', 'emir_location'], 'Emir left Rumelifeneri at 22:41 and was in Beyoğlu at 23:31. Selin was alive at 23:16.'],
  [['deleted_msg', 'kaan_cig'], 'Onur asked Selin to meet below the lighthouse at 23:00; at 22:55 he went out "for cigarettes".'],
];

export const TIMELINE = [
  ['26 Sep 23:00', 'Coroner: time of death 23:00 – 00:30', true],
  ['27 Sep 06:10', 'A fisherman finds Selin on the rocks', false],
];

export const TIPS = {
  p_plate: '23:16. The last photo on the phone. Have you seen this plate somewhere else?',
  p_receipt: 'Read the last line of the receipt. Who paid the deposit?',
  notif: '22:48 and 22:49: these are the two messages deleted from Onur\'s chat.',
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 40, title: 'News', text: 'Tragedy in Rumelifeneri the night before a wedding: bride-to-be found on the rocks.' },
  { id: 'onur1', kind: 'msg', chat: 'onur', after: 110, texts: ['whoever has this phone please call me', 'i\'m kaan\'s best man. kaan\'s in no state to talk', 'if anything comes up about the family tell me first, i\'ll handle it'] },
  { id: 'r_plate', kind: 'radio', ev: 'plate_photo', text: 'I ran the plate: 34 OT 2710 is a company car. Registered to Boreal Danışmanlık Ltd. Does that name mean anything to you?' },
  { id: 'r_emir', kind: 'radio', ev: 'emir_location', text: 'Emir was in Beyoğlu at 23:31. Selin was taking photos on the lighthouse road at 23:16. He couldn\'t have made it. Look elsewhere.' },
  { id: 'onur2', kind: 'msg', chat: 'onur', ev: 'deleted_msg', texts: ['if you\'re reading the messages don\'t get the wrong idea', 'me and selin were just going to talk about a wedding surprise', 'please don\'t tell kaan. it was a surprise'] },
];

export const ACCUSE = {
  who: [
    { id: 'onur', label: 'Onur Tekin' },
    { id: 'emir', label: 'Emir Karataş' },
    { id: 'nevin', label: 'Nevin Ersoy' },
    { id: 'accident', label: 'Nobody, she slipped' },
  ],
  why: [
    { id: 'money', label: 'The money taken from the company coming out' },
    { id: 'jealousy', label: 'Jealousy, an old relationship' },
    { id: 'family', label: 'The family not wanting this marriage' },
    { id: 'love', label: 'Unrequited love for Selin' },
  ],
  answer: { who: 'onur', why: 'money' },
  claims: [
    { text: 'Boreal Danışmanlık is an outside firm the company uses. I just approve the invoices. I don\'t even know who owns it.', ok: ['villa_receipt'], reply: 'The card... I booked the villa, I mixed up the cards. I was going to pay the company back.' },
    { text: 'Selin knew nothing about any money. If she had, she\'d have told Kaan, not me.', ok: ['bank_sms', 'accountant_mail', 'selin_note'], reply: 'Nurten Hanım told me that morning, yes. Selin had asked. I was going to explain. After the wedding.' },
    { text: 'I didn\'t speak to Selin that night. I didn\'t ask her to meet me anywhere.', ok: ['deleted_msg'], reply: 'I wanted to talk, yes. I asked her to come down below the lighthouse. But she never came. I waited, she never came.' },
    { text: 'I drove to Garipçe for cigarettes. I never went near the lighthouse.', ok: ['plate_photo', 'kaan_cig'], reply: '...She came. She didn\'t even shout. She said "I\'m telling Kaan tonight" and took out her phone. I reached for her arm to get the phone. The rock was wet. Then I pushed the phone between the stones and drove back to the hotel. I sat next to Kaan all night. The rings were in my pocket.' },
  ],
};

export const ENDING = {
  title: 'Onur Tekin was arrested at 14:20 that afternoon.',
  paras: [
    'The ceremony was at 16:00. The chairs at Kavak Koru stayed in their rows until evening.',
    'Onur had been taking money from Ersoy Mimarlık for a year. He set up Boreal Danışmanlık himself and moved 860,000 lira into it with fake consultancy invoices. Selin was the company\'s second signatory; the bank texted her on every transfer.',
    'When the accountant asked him about it that morning, Onur realised Selin knew. He asked her to meet below the lighthouse "to talk". When she said she would tell Kaan that night, he tried to take her phone. On the windy rocks, Selin fell. Her last photo was of Onur\'s car.',
    'Kaan was handed the rings in an envelope taken from Onur\'s jacket pocket. He didn\'t say a word.',
  ],
  art: 'sea|Rumelifeneri|dusk', credit: 'Rumelifeneri · 26 September, 19:12 · Selin\'s last sunset',
  motive: 'You were right about Onur, but you got the motive wrong. His lawyer called it "a love story with no evidence", and the case went soft.',
  weak: 'You couldn\'t break Onur\'s lies. At the funeral he carried the coffin with Kaan.',
  wrong: {
    emir: 'Emir was taken into custody. But his phone\'s location and a bar camera in Asmalımescit put him in Beyoğlu at 23:31. He was released the next day.',
    nevin: 'Nevin Ersoy was taken into custody. The call from her landline put her at home in Nişantaşı at 23:14. Kaan didn\'t speak to his mother for a long time.',
    accident: 'The case was closed as an accident. Onur paid the cancelled wedding\'s deposit out of company funds too.',
  },
};
