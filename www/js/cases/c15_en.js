// "The Villa": case data (Chapter 15, season 2).

export const META = { title: 'The Villa', place: 'Gündoğan, Bodrum', season: 2 };

export const CASE = {
  id: 15,
  fileNo: '2027/0207',
  owner: 'Lara Demirel',
  tagline: '2.4 million followers celebrated her birthday. By morning Lara was in the pool.',
  briefing: [
    '"live tomorrow 12:00. everyone will find out everything. #thetruth" Lara Demirel posted that at 00:40. An hour later the story was gone.',
    "7 February, 07:20. Bodrum, Gündoğan, Villa Mavi. Her assistant Ceren found Lara at the bottom of the heated pool. The night before, the villa had hosted Lara's 27th birthday party.",
    'There was alcohol in her blood and everyone says "she was drunk, she fell". But there are bruises on her shoulders, and nobody knows who deleted that story from her account.',
  ],
  radio: 'Social media is faster than us. The news sites have been running "tragic accident" for an hour. If you\'ve got the phone open, look at Kare. That girl lived her life there.',
  phone: 'Found on the sun lounger by the pool, under a wet towel. 22% battery. Locked with a six-digit PIN.',
  pinHints: ['Six digits. Lara died on the night of her birthday. You know how old she turned.', 'Her date of birth as day, month, last two digits of the year: 06.02.2000.'],
  date: 'Sunday, 7 February', dateShort: 'Sun 7 Feb', clock: '08:50', battery: 22,
  rain: false, wifi: 'VillaMavi_Guest', device: 'Nova 8 Pro',
  weather: { temp: '12°', place: 'Bodrum, clear', city: 'Bodrum', now: 'Clear · Feels like 10°', desc: 'Sunny, light wind', note: 'Last rain on the peninsula: Tuesday 2 February. Clear skies since then; last night was starry and still.' },
  map: { street: 'Gündoğan Cd.', water: 'Gündoğan Bay' },
  lock: [
    ['Mum', 'you said youd call sweetheart 🙂', '08:30'],
    ['Kaan Ural (4)', 'lara?', '07:48'],
    ['Ceren 🌸 (3)', 'lara?? just saw your messages', '07:12'],
    ['Kare', '12,408 new notifications', '08:44'],
  ],
  question: "Who is responsible for Lara Demirel's death?",
  room: 'Interview room · Bodrum Police · 12:10',
  victim: {
    name: 'Lara Demirel', age: 27, job: 'Social media influencer (@laradmrl, 2.4 million followers)',
    facts: [
      ['Address', 'Villa Mavi, Gündoğan Cd. No:31, Bodrum'],
      ['Found', '7 February 07:20, at the bottom of the heated pool'],
      ['That night', 'Her own birthday party at the villa. Candles on the cake: a 2 and a 7. The party was held on 6 February, the day itself.'],
      ['Manager', 'Kaan Ural, Ural Dijital (since 2022)'],
    ],
    coroner: 'Death between 01:00 and 02:00. Drowning. Blood alcohol 1.1 per mille. Fresh finger-shaped bruises on her left wrist and on the front of both shoulders: someone held her hard. A navy fabric fibre under her nails.',
    lockType: 'pin',
    pin: '060200',
  },
  suspects: [
    { id: 'kaan', name: 'Kaan Ural', role: 'Her manager, Ural Dijital', note: 'Says he left the party at 23:30 and went back to his hotel in Yalıkavak. He was the first to arrive at the villa when he heard, eyes red raw.', color: '#2F3A5F' },
    { id: 'batu', name: 'Batu Karaca', role: 'Ex-boyfriend, DJ', note: 'Had a fight with Lara in the garden in front of everyone at the party. On his way out he texted "this isnt over".', color: '#C9455B' },
    { id: 'ceren', name: 'Ceren Toprak', role: 'Her assistant', note: "The only person who says she knew Lara's passwords. Hadn't been paid in three months. She found the body.", color: '#D4A23C' },
  ],
};

export const EVIDENCE = {
  boost_mail:     { title: 'BoostPanel invoice: 250,000 followers for @laradmrl', time: '31 Jan 16:02', note: "Paid with the Ural Dijital company card. Lara's followers were being bought without her knowing.", app: 'Mail', key: true },
  script_note:    { title: 'Note: "live · 7 february 12:00"', time: '6 Feb 18:40', note: "Lara was going to name the fake followers, the fake reports and her manager on a live stream.", app: 'Notes', key: true },
  brand_mail:     { title: 'Lumi Cosmetics: reports under audit', time: '5 Feb 10:12', note: 'The brands were getting suspicious. If the reports turned out fake, Ural Dijital would be sued.', app: 'Mail' },
  kaan_panic:     { title: 'Kaan: "delete it. youll sink me and yourself"', time: '7 Feb 00:46', note: 'Six minutes after the story. Then he says "we\'ll talk in the morning".', app: 'Chat', key: true },
  ceren_repost:   { title: "Ceren reposted Lara's deleted story", time: '7 Feb 00:42', note: '"live tomorrow 12:00. everyone will find out everything." The original was deleted from Lara\'s account; Ceren\'s copy survived.', app: 'Kare' },
  car_photo:      { title: '01:04, a black car outside the villa', time: '7 Feb 01:04', note: 'Lara took it from upstairs. Plate 48 KU 707.', app: 'Gallery', key: true },
  kaan_car_post:  { title: "Kaan's post: 48 KU 707", time: '12 Jan 13:20', note: '"the office\'s new baby." The car outside the villa is Kaan\'s.', app: 'Kare' },
  kaan_back:      { title: 'Lara: "kaans back 🙄"', time: '7 Feb 01:05', note: 'Kaan left at 23:30 and said "we\'ll talk in the morning". At 01:05 he\'s at the door.', app: 'Chat', key: true },
  lara_last:      { title: 'Lara: "he wants my phone. im not giving it"', time: '7 Feb 01:21', note: 'Her last message. She hadn\'t given up on the live stream; she and Kaan had not made up.', app: 'Chat', key: true },
  rain_story:     { title: "Kaan's story: hotel room, 01:33", time: '7 Feb 01:33', note: "There's rain on the window. Not a drop has fallen on Bodrum since 2 February. The photo isn't from that night.", app: 'Kare', key: true },
  kaan_old_post:  { title: "Kaan's 2 February post: same room, same rain", time: '2 Feb 16:05', note: 'The "hotel" story he posted that night is a five-day-old photo.', app: 'Kare' },
  login_notif:    { title: 'Kare: login from "Kaan\'s iPhone", story removed', time: '7 Feb 01:29', note: "At 01:29 someone logged into Lara's account from Kaan's phone; at 01:31 the live-stream announcement was deleted. Right in the middle of the time of death.", app: 'Settings', key: true },
  batu_fight:     { title: 'Batu: "this isnt over lara"', time: '6 Feb 23:02', note: 'Sent after the fight. Angry, but proves nothing on its own.', app: 'Chat' },
  batu_alibi:     { title: "Batu's story: on stage in Gümbet, 01:20", time: '7 Feb 01:20', note: 'At the time of death Batu was playing a club 20 km from the villa.', app: 'Kare', alibi: 'batu' },
  ceren_debt:     { title: 'Ceren: "i have your dms, dont forget"', time: '3 Feb 14:40', note: "Ceren hadn't been paid in three months and was angry. But she never leaked anything.", app: 'Chat' },
};

export const HINTS = [
  'The PIN has six digits. Lara died on the night of her birthday; the file says how old she turned. Day, month, year.',
  'Read the chat with Kaan: what was written after 00:40?',
  "Lara's own story isn't on her account any more. But someone shared it: check the stories on Kare.",
  'Look at the night photo in the Gallery. Have you seen that plate somewhere on Kare?',
  'Who did Lara send her last messages to? Scroll to the end of the chat with Ceren.',
  "Look closely at Kaan's 01:33 story, then read the note in the weather app.",
  "Who deleted the story? Kare's login notifications are still on the phone: Settings > Notifications.",
];

export const CHATS = [
  {
    id: 'kaan', name: 'Kaan Ural', initials: 'K', color: '#2F3A5F', last: '07:48', unread: 4,
    status: 'last seen 08:31',
    days: [
      { day: '31 January', msgs: [
        ['me', 'got an invoice from something called boostpanel. for my account. card says ural dijital', '16:30', { ev: 'boost_mail' }],
        ['them', 'lara relax, standard growth service. everyone in the industry does it', '16:41'],
        ['me', '1.1 million kaan. i ran the analysis. almost half my followers are bots', '16:44'],
        ['me', 'so what were the reports we sent lumi and mavi bank', '16:44'],
        ['them', 'not over the phone. well talk face to face', '16:52'],
      ]},
      { day: '6 February', msgs: [
        ['them', 'happy birthday my star 🎂⭐ this is your year', '00:03'],
        ['me', 'see you tonight', '11:20'],
        ['them', 'im off. lets talk tomorrow at 11. please dont do anything', '23:34'],
      ]},
      { day: '7 February', msgs: [
        ['them', 'lara what are you doing', '00:44'],
        ['them', 'delete it. now. youll sink me and yourself', '00:46', { ev: 'kaan_panic' }],
        ['me', 'not deleting it. tomorrow at 12 im telling them everything. with your name', '00:47'],
        ['them', 'fine. well talk in the morning. good night', '00:52'],
        ['them', 'good night lara, lets talk in the morning 🙏', '01:40'],
        ['them', 'lara?', '07:48'],
        ['them', 'ceren called', '07:49'],
        ['them', 'on my way', '07:49'],
      ]},
    ],
  },
  {
    id: 'ceren', name: 'Ceren 🌸', initials: 'C', color: '#D4A23C', last: '07:12', unread: 3,
    status: 'last seen 07:30',
    days: [
      { day: '3 February', msgs: [
        ['them', 'lara no salary for 3 months', '14:38'],
        ['them', 'i pay rent too you know', '14:39'],
        ['them', 'i have your dms, dont forget', '14:40', { ev: 'ceren_debt' }],
        ['me', 'are you threatening me', '14:52'],
        ['them', 'no god i was joking. sorry. i just want my money', '14:53'],
        ['me', 'kaan isnt paying ceren. thats another thing. were talking about all of it on sunday', '15:10'],
      ]},
      { day: '6 February', msgs: [
        ['them', 'im heading off, the cleaners come at 9. night birthday girl 🎂', '23:52'],
        ['me', '❤️ thank you for everything', '23:53'],
      ]},
      { day: '7 February', msgs: [
        ['them', '😳 whats going on lara', '00:43'],
        ['me', 'kaans back 🙄 at the door. he said "well talk in the morning"', '01:05', { ev: 'kaan_back' }],
        ['me', 'dont sleep. ill call when hes gone', '01:06'],
        ['me', 'he wants my phone. im not giving it. im going live at 12 no matter what', '01:21', { ev: 'lara_last' }],
        ['them', 'lara?? just saw your messages', '07:12'],
        ['them', 'kaan came back? why didnt you call', '07:12'],
        ['them', 'coming over', '07:13'],
      ]},
    ],
  },
  {
    id: 'batu', name: 'Batu', initials: 'B', color: '#C9455B', last: '23:02', unread: 0,
    status: 'last seen 03:41',
    days: [
      { day: '6 February', msgs: [
        ['them', 'happy birthday', '00:00'],
        ['them', 'can i come by tonight. 5 min. just to give you your present', '19:40'],
        ['me', 'come but no scenes batu', '19:52'],
        ['them', 'you humiliated me in front of everyone', '22:58'],
        ['them', 'this isnt over lara', '23:02', { ev: 'batu_fight' }],
      ]},
    ],
  },
  {
    id: 'parti', name: 'Lara 27 🎂', initials: '27', color: '#9B5D8C', last: '23:31', unread: 0, group: true,
    status: 'Kaan, Ceren, Selin, Mert, Ece K., +18',
    days: [
      { day: '6 February', msgs: [
        ['Ceren', 'villa mavi, 21:00. bring swimsuits the pool is heated 🔥', '12:00'],
        ['Mert', 'batu and lara are fighting in the garden 😬', '22:41'],
        ['Selin', 'batu left, relax', '22:55'],
        ['Kaan', 'guys im off, early meeting tomorrow. happy birthday lara ⭐', '23:29'],
        ['Mert', 'kaan left so is the party over 😂', '23:31'],
      ]},
    ],
  },
  {
    id: 'anne', name: 'Mum', initials: 'M', color: '#7FA7C9', last: '08:30', unread: 1,
    status: 'last seen 08:30',
    days: [
      { day: '6 February', msgs: [
        ['them', 'happy birthday my girl 🎂 27! it was this cold the night you were born too', '00:01'],
        ['me', 'mum ❤️ party tonight, ill call tomorrow', '10:14'],
        ['them', 'dont catch cold. no pool in this weather', '10:15'],
      ]},
      { day: '7 February', msgs: [
        ['them', 'you said youd call sweetheart 🙂', '08:30'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Ceren 🌸', type: 'missed', time: '07:14', day: 'Today' },
  { name: 'Ceren 🌸', type: 'missed', time: '07:13', day: 'Today' },
  { name: 'Kaan Ural', type: 'missed', time: '00:45', day: 'Today' },
  { name: 'Kaan Ural', type: 'missed', time: '00:44', day: 'Today' },
  { name: 'Mum', type: 'in', time: '10:16', day: 'Yesterday', dur: '14 min' },
  { name: 'Lumi Cosmetics', type: 'in', time: '10:30', day: '5 Feb', dur: '6 min' },
];

export const MAILS = [
  {
    id: 'm1', from: 'BoostPanel', addr: 'billing@boostpanel.io', subject: 'Your invoice: Order #88412', time: '16:02', date: '31 Jan', unread: false, ev: 'boost_mail',
    body: [
      'Thank you for your order.',
      'Service: Premium Followers · 250,000 · "natural-looking" delivery (30 days)\nAccount: @laradmrl\nAmount: 38,500 TL',
      'Payment method: Corporate card •••• 4410 (URAL DIJITAL AJANS LTD)',
      'Previous orders for this account: 4 (850,000 in total).',
    ],
  },
  {
    id: 'm2', from: 'Lumi Cosmetics', addr: 'pazarlama@lumikozmetik.com', subject: 'About the January campaign reports', time: '10:12', date: '5 Feb', unread: false, ev: 'brand_mail',
    body: [
      'Hi Lara,',
      "We've found serious gaps between the engagement reports your agency sent and our own measurements. The reports have been sent to an independent auditor.",
      "We're pausing the March campaign until it's resolved. We would like to talk to you directly about this.",
    ],
  },
  {
    id: 'm3', from: 'Kare', addr: 'guvenlik@kare.app', subject: 'New login to your account', time: '01:29', date: '7 Feb', unread: true, ev: 'login_notif',
    body: [
      'Someone logged into @laradmrl from a new device.',
      "Device: Kaan's iPhone\nLocation: Bodrum, Muğla (approximate)\nTime: 7 February 01:29",
      "If this wasn't you, change your password now.",
    ],
  },
  {
    id: 'm4', from: 'Villa Mavi Rentals', addr: 'rezervasyon@villamavi.com', subject: 'Booking confirmation', time: '09:00', date: '20 Jan', unread: false,
    body: ['Your booking of Villa Mavi for 5–9 February is confirmed. Pool heating will be set to 26°C.', 'Invoice: Ural Dijital Ajans Ltd.'],
  },
];

export const SMS = [
  { from: 'Kare', text: 'Your Kare verification code: 551203. Do not share this code.', time: '7 Feb 01:28' },
  { from: 'Mavi Bank', text: 'Incoming transfer of 12,000.00 TL: URAL DIJITAL AJANS. Ref: january advance', time: '2 Feb' },
  { from: 'Courier', text: 'Your Lumi Cosmetics parcel has been delivered.', time: '29 Jan' },
];

export const NOTES = [
  { id: 'n1', title: 'live · 7 february 12:00', date: '6 Feb 18:40', ev: 'script_note', body: "first line: i lied to you. i didn't know, but i lied.\n- 1.1 million of the 2.4 million are bots. i didn't buy them, my manager did (kaan ural, ural dijital). i have the invoices\n- inflated reports went to lumi, mavi bank and 12 other brands\n- ural dijital's other 14 accounts use the same panel\n- apologise. refund the brands\n- don't cry lara. don't cry." },
  { id: 'n2', title: 'birthday', date: '1 Feb', body: "cake: pistachio, candles 2 and 7\ndon't invite batu??\ncall mum\nceren's salary!!!" },
  { id: 'n3', title: 'content calendar', date: '25 Jan', body: 'mon lumi serum\nwed mavi bank reels\nfri bodrum vlog\nkaan: "leave the numbers to me"' },
];

export const PHOTOS = [
  { id: 'p_car', art: 'car|48 KU 707|night|#1E1E1E', date: '7 Feb 2027', time: '01:04', file: 'IMG_20270207_010422.jpg', cam: 'Rear camera · Night mode', size: '2.0 MB', loc: 'Villa Mavi, Gündoğan', ev: 'car_photo' },
  { id: 'p_cake', art: 'party|27 🎂|night', date: '6 Feb 2027', time: '22:15', file: 'IMG_20270206_221530.jpg', cam: 'Rear camera', size: '3.3 MB', loc: 'Villa Mavi, Gündoğan' },
  { id: 'p_pool', art: 'pool|Villa Mavi|night', date: '6 Feb 2027', time: '21:08', file: 'IMG_20270206_210801.jpg', cam: 'Rear camera', size: '3.9 MB', loc: 'Villa Mavi, Gündoğan' },
  { id: 'p_stats', art: 'screenshot|follower audit · real: 1.3 M · bots: 1.1 M · suspicious 46%', date: '30 Jan 2027', time: '23:10', file: 'Screenshot_20270130_231004.png', cam: 'Screenshot', size: '0.6 MB', loc: 'Bodrum', ev: 'boost_mail' },
  { id: 'p_rain', art: 'street|BODRUM KALESİ|rain', date: '2 Feb 2027', time: '15:30', file: 'IMG_20270202_153012.jpg', cam: 'Rear camera', size: '2.8 MB', loc: 'Bodrum centre' },
  { id: 'p_mom', art: 'portrait|with mum|day|#7FA7C9', date: '24 Dec 2026', time: '13:02', file: 'IMG_20261224_130244.jpg', cam: 'Front camera', size: '2.2 MB', loc: 'Eskişehir' },
];

export const KARE = {
  me: { user: 'laradmrl', name: 'Lara Demirel', bio: 'bodrum ☀️ beauty · travel\ncollabs: kaan@uraldijital.com', posts: 1204, followers: '2.4 M', following: 318 },
  stories: [
    { user: 'kaan.ural', color: '#2F3A5F', art: 'room|files never end|rain', time: '7 h', caption: 'late shift at the hotel. agency life 💻', meta: 'Yalıkavak Marina Hotel · 01:33', ev: 'rain_story' },
    { user: 'batu.karaca', color: '#C9455B', art: 'party|DJ BATU|night', time: '7 h', caption: 'only way to clear my head', meta: 'Club Halikarnas, Gümbet · 01:20', ev: 'batu_alibi' },
    { user: 'ceren.toprak', color: '#D4A23C', art: 'screenshot|laradmrl · live tomorrow 12:00 · everyone will find out everything · #thetruth', time: '8 h', caption: '😳 @laradmrl', meta: "Shared @laradmrl's story · 00:42", ev: 'ceren_repost' },
    { user: 'lumikozmetik', color: '#E3A1B5', art: 'bottle|Lumi Serum·30 ml', time: '1 d', caption: 'our new serum is in stores ✨', meta: 'Sponsored' },
  ],
  feed: [
    { user: 'laradmrl', color: '#9B5D8C', art: 'party|27|night', loc: 'Villa Mavi', likes: '182,403', caption: '27 🎂 so glad you all exist', time: '10 hours ago', comments: [['user83920147', 'Nice pic 🔥🔥'], ['user83920148', 'Nice pic 🔥🔥'], ['user83920151', 'Amazing 😍😍'], ['ceren.toprak', 'birthday girl ❤️']] },
    { user: 'kaan.ural', color: '#2F3A5F', art: 'room|Yalıkavak Marina|rain', loc: 'Yalıkavak Marina Hotel', likes: '1,204', caption: 'paperwork marathon in the rain ☔ #uraldijital', time: '2 February', ev: 'kaan_old_post', comments: [['laradmrl', 'work work 😂']] },
    { user: 'kaan.ural', color: '#2F3A5F', art: 'car|48 KU 707|day|#1E1E1E', loc: 'Bodrum', likes: '2,381', caption: "the office's new baby 🖤 #uraldijital", time: '12 January', ev: 'kaan_car_post', comments: [['batu.karaca', 'guess bot followers pay well 😉'], ['kaan.ural', '@batu.karaca 🙂']] },
    { user: 'batu.karaca', color: '#C9455B', art: 'party|CLUB HALİKARNAS · SAT 01:00|night', loc: 'Gümbet', likes: '3,880', caption: "this saturday 01:00 – 03:30 i'm on 🎧", time: '4 days ago', comments: [] },
  ],
  myGrid: ['party|27|night', 'pool||day', 'sea||dusk', 'bottle|Lumi Serum·30 ml', 'cafe', 'portrait||day|#E3A1B5', 'sea||day', 'street|BODRUM|dusk', 'pool||night'],
};

export const NOTIF_HISTORY = [
  { app: 'Chat', who: 'Mum', text: 'you said youd call sweetheart 🙂', time: '08:30' },
  { app: 'Chat', who: 'Kaan Ural', text: 'lara?', time: '07:48' },
  { app: 'Chat', who: 'Ceren 🌸', text: 'lara?? just saw your messages', time: '07:12' },
  { app: 'Chat', who: 'Kaan Ural', text: 'good night lara, lets talk in the morning 🙏', time: '01:40' },
  { app: 'Kare', who: 'kaan.ural', text: 'shared a story', time: '01:33' },
  { app: 'Kare', who: 'Kare', text: 'Your story was removed: "live tomorrow 12:00. everyone will find out everything…"', time: '01:31', ev: 'login_notif' },
  { app: 'Kare', who: 'Kare', text: "New login to your account: Kaan's iPhone · Bodrum", time: '01:29', key: true, ev: 'login_notif' },
  { app: 'Messages', who: 'Kare', text: 'Your Kare verification code: 551203', time: '01:28' },
  { app: 'Kare', who: 'batu.karaca', text: 'shared a story', time: '01:20' },
  { app: 'Chat', who: 'Kaan Ural', text: 'fine. well talk in the morning. good night', time: '00:52' },
  { app: 'Chat', who: 'Kaan Ural', text: 'delete it. now. youll sink me and yourself', time: '00:46' },
  { app: 'Kare', who: 'ceren.toprak', text: 'shared your story', time: '00:42' },
];

export const CONTACTS = [['Mum', '#7FA7C9'], ['Ceren 🌸', '#D4A23C'], ['Kaan Ural', '#2F3A5F'], ['Batu', '#C9455B'], ['Lumi Cosmetics', '#E3A1B5']];

export const PAIRS = [
  [['car_photo', 'kaan_car_post'], "The black car outside the villa at 01:04 is Kaan's."],
  [['rain_story', 'kaan_old_post'], 'Kaan\'s "late shift at the hotel" story is the same rainy photo he posted on 2 February.'],
  [['login_notif', 'kaan_panic'], 'Kaan told her to delete the story; Lara refused. At 01:31 Kaan logged in from his own phone and deleted it.'],
  [['boost_mail', 'script_note'], 'Kaan was buying the followers, and Lara was going to say so live.'],
  [['batu_fight', 'batu_alibi'], 'Batu was angry, but at the time of death he was on stage 20 km away.'],
];

export const TIMELINE = [
  ['6 Feb 23:30', 'Kaan leaves the party', false],
  ['7 Feb 00:40', 'Lara posts the live-stream announcement', false],
  ['7 Feb 01:00', 'Coroner: time of death 01:00 – 02:00', true],
  ['7 Feb 07:20', 'Ceren finds the body', false],
];

export const TIPS = {
  p_car: '01:04. Lara took this from her upstairs room. Zoom in on the plate.',
  p_stats: 'Lara saved this on the night of 30 January, a day before the invoice.',
  p_rain: 'The only day it rained in Bodrum that week.',
  notif: '01:29 and 01:31. Right in the middle of the time of death. Which device logged in?',
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 30, title: 'Breaking', text: 'Influencer Lara Demirel found dead in the pool of her villa in Bodrum. The morning after her birthday…' },
  { id: 'kaan1', kind: 'msg', chat: 'kaan', after: 95, texts: ['is the phone with you', 'her account has had thousands of comments since this morning, the agency needs to post a statement', 'could you give me her password? just for a condolence post'] },
  { id: 'ceren1', kind: 'msg', chat: 'ceren', ev: 'login_notif', texts: ["kaans iphone??", 'he asked me for the password last month "for the agency dashboard"', 'i gave it to him. is this my fault'] },
  { id: 'r_batu', kind: 'radio', ev: 'batu_alibi', text: "Batu Karaca's set checks out. On stage from 01:00 to 03:30, hundreds of phone videos. The angry ex isn't our man." },
  { id: 'r_hotel', kind: 'radio', ev: 'rain_story', text: 'We called the hotel in Yalıkavak. Kaan Ural keyed into his room at 02:10. He told us 23:45.' },
  { id: 'news2', kind: 'news', count: 8, title: 'Showbiz', text: 'Lumi Cosmetics has suspended all work with the Ural Dijital agency, citing "inconsistencies in the reports".' },
];

export const ACCUSE = {
  who: [
    { id: 'kaan', label: 'Kaan Ural' },
    { id: 'batu', label: 'Batu Karaca' },
    { id: 'ceren', label: 'Ceren Toprak' },
    { id: 'accident', label: 'Nobody, she was drunk and fell' },
  ],
  why: [
    { id: 'followers', label: 'Exposure of the fake-follower scheme' },
    { id: 'jealousy', label: 'Jealousy, the break-up' },
    { id: 'salary', label: 'Unpaid wages, blackmail' },
    { id: 'contract', label: 'A sponsorship contract, commission' },
  ],
  answer: { who: 'kaan', why: 'followers' },
  claims: [
    { text: 'I left the party at 23:30. Went back to my hotel in Yalıkavak and worked in my room till morning. It\'s in my story, look.', ok: ['car_photo', 'kaan_back', 'rain_story'], reply: 'I… I stopped by for a minute. To talk. Then I went back to the hotel, really.' },
    { text: "I didn't buy those followers. Lara knew everything, she asked for it. Now she's dead, suddenly it's all the manager's fault.", ok: ['boost_mail', 'script_note'], reply: "That's the industry. Everyone buys them. I built her up. We got deals with those numbers, we both made money. Nobody got hurt." },
    { text: "I don't have access to Lara's Kare account. Ceren kept the passwords. Whoever deleted that story, ask Ceren.", ok: ['login_notif'], reply: 'I deleted the story, yes. To protect her. She would have thanked me in the morning, once she sobered up.' },
    { text: 'We deleted the story together, we made up. When I left she was fine, drinking her wine by the pool.', ok: ['lara_last', 'kaan_panic'], reply: "I asked for the phone. She wouldn't give it to me. We were at the edge of the pool… I grabbed her wrist, she pulled, she slipped. The water was warm but she'd had a lot to drink. I… didn't reach down. One minute. I just waited one minute. Then I took out my phone and deleted the story." },
  ],
};

export const ENDING = {
  title: 'Kaan Ural was arrested at 13:05.',
  paras: [
    'At 12:00 there was no live stream on @laradmrl. 2.4 million followers, 1.1 million of them bots, were waiting for a condolence post.',
    'Kaan had gone back to the villa around 01:00. He wanted Lara\'s phone, wanted the story gone. At the edge of the pool he grabbed her wrist and she went into the water. Kaan waited one minute. Then he logged into her account from his own phone, deleted the announcement, and on the drive back to the hotel posted an old photo as a "late shift" story.',
    "The same panel turned up on fourteen other Ural Dijital clients' accounts. The brands sued.",
    'A week later Ceren read Lara\'s note on her own account. The first line was: "I lied to you. I didn\'t know, but I lied."',
  ],
  art: 'pool|Villa Mavi|dusk', credit: '@laradmrl · 06.02.2000 – 07.02.2027',
  motive: 'You found Kaan, but you got the motive wrong. His lawyer took apart the "jealous manager" story in an hour; the fake followers never made it into the file.',
  weak: 'You couldn\'t break Kaan\'s lies. "She was drunk, she was alive when I left," he said. The case was closed as an accident.',
  wrong: {
    batu: 'Batu Karaca was detained. But when Lara died he was on stage in Gümbet, filmed by hundreds of people. The fight was real; he wasn\'t the killer.',
    ceren: "Ceren Toprak was detained. But Lara's last messages were sent to her, and she was asleep. The device that deleted the story wasn't hers.",
    accident: 'The case was closed as "drowned while intoxicated". Ural Dijital posted a condolence message. Thousands of "Nice pic 🔥🔥" comments appeared under it.',
  },
};
