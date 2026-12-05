// "Son Sipariş" (The Last Order): case data. All in-game text lives here.

export const META = { title: 'The Last Order', place: 'Beşiktaş, Istanbul', season: 1 };

export const CASE = {
  id: 3,
  fileNo: '2026/1017',
  owner: 'Baran Çelik',
  tagline: 'A motorbike courier was hit from behind on a hill at midnight. The driver didn\'t stop. The plate might be on his phone.',
  briefing: [
    '17 October, 00:31. Beşiktaş, Serencebey Yokuşu. A building caretaker finds a motorbike lying on its side at the edge of the road.',
    'Baran Çelik, 24, motorbike courier. Helmet still on, a still-warm order in the box on his back. He was dead when the ambulance arrived.',
    'Hit from behind. The vehicle didn\'t stop. No cameras on the street, nobody saw a plate.',
  ],
  radio: 'No cameras, no witnesses, no skid marks. All we have is this phone. Get me a plate by morning.',
  phone: 'Found jammed inside the helmet, against his cheek. Cracked screen with a smear of engine grease on the glass, 9% battery. Locked with a pattern.',
  pinHints: ['The grease shows the path his finger took every day. Dots run left to right, top to bottom, 1 to 9.', 'Down the left column (1-4-7), right along the bottom (8-9), then one dot up (6).'],
  date: 'Saturday, 17 October', dateShort: 'Sat 17 Oct', clock: '02:50', battery: 9,
  rain: false, wifi: 'Kurye_Hotspot', device: 'Nova 5',
  weather: { temp: '12°', place: 'Beşiktaş, clear', city: 'Beşiktaş', now: 'Clear · Feels like 10°', desc: 'Clear and dry overnight', note: 'No rain for the last three days. Roads dry.' },
  lock: [
    ['Paketçi', 'Order #48213 could not be delivered. 1 penalty point added to your account.', '00:45', 'mail'],
    ['Beşiktaş Couriers 🛵 (11)', 'Kemal: ambulance on serencebey they\'re saying it\'s a courier', '00:52'],
    ['Mum', 'Missed call (3)', '01:05', 'phone'],
    ['Dilek (6)', 'BARAN', '01:12'],
  ],
  question: 'Who killed Baran?',
  room: 'Interview room · Beşiktaş Police · 08:30',
  victim: {
    name: 'Baran Çelik',
    age: 24,
    job: 'Motorbike courier (Paketçi), open-university student',
    facts: [
      ['Address', 'Dolapdere, Bilezikçi Sk. No:14'],
      ['Found', '17 October 00:31, Serencebey Yokuşu'],
      ['Sister', 'Dilek Çelik, 17, final year of high school'],
      ['Phone screen', 'A finger-drawn smear of engine grease on the cracked glass: straight down from the top-left corner, all the way right along the bottom, then hooking halfway up the right edge.'],
    ],
    coroner: 'Time of death between 00:10 and 00:30. Struck from behind: fracture to the left calf at bumper height, helmet strap snapped. Black metallic paint on the bike\'s rear mudguard. No alcohol in his blood.',
    lockType: 'pattern',
    pin: '147896',
  },
  suspects: [
    { id: 'arda', name: 'Arda Bilgin', role: 'Son of the owner of Bilgin Ocakbaşı', note: 'His father was in İzmir that night; Arda closed up the restaurant. He handed Baran his last order.', color: '#D98E3B' },
    { id: 'sertac', name: 'Sertaç Yavuz', role: 'Restaurant regular, owns a black BMW', note: 'Baran scratched his car with the bike. He demanded 18,000 lira and threatened him. He was at the same restaurant that night.', color: '#3C4A5C' },
    { id: 'tayfun', name: 'Tayfun Kara', role: 'Sold Baran the bike on instalments', note: 'Payments were behind. He wrote "I\'ll take the bike off you."', color: '#6F8F4E' },
  ],
};

// Evidence catalogue
export const EVIDENCE = {
  last_photo:    { title: 'Baran\'s last photo: the car behind him', time: '17 Oct 00:11', note: 'Night, blurry. A black car; half the plate is readable: 34 SY 40··', app: 'Gallery', key: true },
  scratch_photo: { title: 'The scratched door: Sertaç\'s car', time: '2 Oct 14:20', note: 'Black BMW, plate 34 SY 4061. Baran photographed what the debt was about.', app: 'Gallery', key: true },
  voice:         { title: 'Recording, 23:47: Arda takes the keys', time: '16 Oct 23:47', note: 'A drunk Arda forces the valet to give him Sertaç Bey\'s car keys. "If I catch you on the hill, I\'ll overtake you."', app: 'Voice Recorder', key: true },
  arda_story:    { title: 'Arda\'s story: behind the wheel', time: '16 Oct 23:58', note: 'Plate 34 SY 4061. Arda, who has no licence, inside Sertaç\'s car.', app: 'Kare', key: true },
  rest_story:    { title: 'Restaurant\'s story: "boss ran off, table\'s ours"', time: '17 Oct 00:13', note: 'Sertaç is still at the table at 00:13. Arda is not in the restaurant.', app: 'Kare', key: true, alibi: 'sertac' },
  group_msg:     { title: 'Baran: "black bmw right on my tail"', time: '17 Oct 00:09', note: 'Five minutes before his death. Whoever was in the car was chasing him.', app: 'Chat', key: true },
  arda_msg:      { title: 'Arda, 00:26: "hill\'s slippery tonight"', time: '17 Oct 00:26', note: 'Baran was found at 00:31. Five minutes earlier, Arda mentions the hill. It hasn\'t rained in three days.', app: 'Chat', key: true },
  order_fail:    { title: 'Paketçi: last order not delivered', time: '17 Oct 00:45', note: 'Route log: 23:50 Bilgin Ocakbaşı, 00:02 Akaretler, 00:14 Serencebey Yokuşu, then no movement.', app: 'Mail' },
  no_license:    { title: 'Arda: "failed my driving test again"', time: '19 Sep 16:40', note: 'Third time. Arda has no licence.', app: 'Chat' },
  sertac_threat: { title: 'Sertaç: "pay by friday or i\'ll find you"', time: '12 Oct 19:05', note: 'An open threat. Today is Friday.', app: 'Chat' },
  tayfun_threat: { title: 'Tayfun: "i\'ll take the bike off you"', time: '15 Oct 18:30', note: 'Three instalments overdue.', app: 'Chat' },
  tayfun_ok:     { title: 'Tayfun: "i\'ll wait till the end of the month, i\'m in antep"', time: '16 Oct 23:05', note: 'Tayfun put off the payment. That night he was at a wedding in Gaziantep.', app: 'Chat' },
};

export const HINTS = [
  'The grease smear is a pattern. It is described in the victim\'s details; dots 1–9.',
  'Read the couriers\' group. What did Baran write before he died?',
  'Look at the 00:11 photo in the gallery. Half the plate is readable.',
  'The full plate is in another photo. Where did the debt come from?',
  'Read the times under the Kare stories. Who was where at 00:13?',
  'The Voice Recorder has a recording from the restaurant. Whose hands do the keys end up in?',
  'What did Arda write at 00:26? When was Baran found, and what was the weather like?',
];

export const CHATS = [
  {
    id: 'kurye', name: 'Beşiktaş Couriers 🛵', initials: '🛵', color: '#E0563B', last: '01:05', unread: 11, group: true,
    status: 'Yusuf, Kemal, Rıdvan, You',
    days: [
      { day: '16 October', msgs: [
        ['Kemal', 'police checkpoint at akaretler watch out', '22:12'],
        ['Rıdvan', 'bilgin late with the order again, waited 25 min', '23:20'],
        ['me', 'i\'m there now. arda bey is properly wasted 😑', '23:44'],
        ['me', 'black bmw right on my tail on serencebey. flashing his lights, honking', '00:09', { ev: 'group_msg' }],
        ['Yusuf', 'pull over let him pass bro he\'s nuts', '00:10'],
        ['me', 'got his plate. he\'s not sober', '00:11'],
        ['me', 'looked kinda familiar though', '00:12'],
        ['Yusuf', 'baran you there yet', '00:29'],
        ['Yusuf', 'baran??', '00:41'],
        ['Kemal', 'ambulance on serencebey they\'re saying it\'s a courier', '00:52'],
        ['Yusuf', 'someone call baran he\'s not picking up', '01:05'],
      ]},
    ],
  },
  {
    id: 'arda', name: 'Arda Bilgin', initials: 'A', color: '#D98E3B', last: '00:52', unread: 3,
    status: 'last seen 01:58',
    days: [
      { day: '19 September', msgs: [
        ['them', 'bro failed my driving test again 😂 third time', '16:40', { ev: 'no_license' }],
        ['me', 'mate sign up for raki lessons instead', '16:52'],
        ['them', '😂😂😂', '16:53'],
      ]},
      { day: '3 October', msgs: [
        ['them', 'sorry about the complaint last month, that was my dad not me', '12:10'],
        ['me', 'my account was blocked 3 days. i\'ve got rent', '12:31'],
        ['them', 'i\'ll make it up to you promise', '12:33'],
      ]},
      { day: '16 October', msgs: [
        ['them', 'dad\'s in izmir, the place is mine tonight 😎 come have a drink', '22:58'],
        ['me', '#48213 ready yet? it\'s been 20 min', '23:30'],
        ['them', 'cominggg it\'s ready it\'s ready 🍻', '23:31'],
        ['me', 'Missed voice call', '00:24', { sys: true }],
        ['them', 'bro you ok 🙏 say something', '00:26', { ev: 'arda_msg' }],
        ['them', 'hill\'s slippery tonight be careful', '00:27', { ev: 'arda_msg' }],
        ['them', 'bro', '00:52'],
      ]},
    ],
  },
  {
    id: 'sertac', name: 'Sertaç Bey (BMW)', initials: 'S', color: '#3C4A5C', last: '21:34', unread: 0,
    status: 'last seen 00:40',
    days: [
      { day: '3 October', msgs: [
        ['them', 'You scratched my rear door, kid. Paint job is 18,000 TL. I\'m not going through insurance, I want cash.', '10:15'],
        ['me', 'abi i don\'t have that kind of money. 2k a month?', '10:40'],
        ['them', '2k a month? Are you taking the piss.', '10:41'],
      ]},
      { day: '12 October', msgs: [
        ['them', 'Pay by Friday or I\'ll find you. I know where you couriers hang out.', '19:05', { ev: 'sertac_threat' }],
        ['me', 'i\'ll pay abi i promise', '19:30'],
      ]},
      { day: '16 October', msgs: [
        ['them', 'I\'m at Bilgin tonight. Come and talk.', '21:30'],
        ['me', 'i\'ll drop by when i pick up an order', '21:34'],
      ]},
    ],
  },
  {
    id: 'tayfun', name: 'Tayfun Abi (bike)', initials: 'T', color: '#6F8F4E', last: '23:05', unread: 0,
    status: 'last seen 23:40',
    days: [
      { day: '15 October', msgs: [
        ['them', 'instalment didn\'t come in again baran. that\'s three', '18:28'],
        ['them', 'i\'ll come monday and take the bike off you, sorry', '18:30', { ev: 'tayfun_threat' }],
        ['me', 'abi i\'ll pay this week i swear. my sister\'s school fees are due', '18:45'],
      ]},
      { day: '16 October', msgs: [
        ['them', 'your mum called. fine, i\'ll wait till the end of the month', '23:05', { ev: 'tayfun_ok' }],
        ['them', 'i\'m in antep, my brother\'s wedding, we\'ll talk when i\'m back. look after yourself', '23:05', { ev: 'tayfun_ok' }],
        ['me', 'thanks abi 🙏 congrats to him', '23:09'],
      ]},
    ],
  },
  {
    id: 'dilek', name: 'Dilek', initials: 'D', color: '#5B8DD9', last: '01:12', unread: 6,
    status: 'online',
    days: [
      { day: '16 October', msgs: [
        ['them', 'abi monday is the last day for the school fee 🙏 7,500', '22:10'],
        ['me', 'i\'ll sort it tonight. 3 more orders and it\'s done', '22:14'],
        ['them', 'best brother ever', '22:14'],
        ['me', 'go study 😤', '22:15'],
        ['them', 'i AM studying 😤😤', '22:15'],
        ['them', 'are you home yet', '00:40'],
        ['them', 'mum can\'t sleep', '00:58'],
        ['them', 'someone called mum', '01:09'],
        ['them', 'mum\'s crying', '01:10'],
        ['them', 'BARAN', '01:12'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Dilek', type: 'missed', time: '01:12', day: 'Today' },
  { name: 'Mum', type: 'missed', time: '01:05', day: 'Today' },
  { name: 'Mum', type: 'missed', time: '00:59', day: 'Today' },
  { name: 'Yusuf Courier', type: 'missed', time: '00:43', day: 'Today' },
  { name: 'Arda Bilgin', type: 'missed', time: '00:24', day: 'Today' },
  { name: 'Bilgin Ocakbaşı', type: 'out', time: '23:29', day: 'Yesterday', dur: '1 min' },
  { name: 'Mum', type: 'in', time: '20:02', day: 'Yesterday', dur: '3 min' },
  { name: 'Tayfun Abi (bike)', type: 'in', time: '18:20', day: '15 Oct', dur: '2 min' },
];

export const MAILS = [
  {
    id: 'm1', from: 'Paketçi Courier', addr: 'kurye@paketci.app', subject: 'Order #48213 could not be delivered', time: '00:45', date: '17 Oct', unread: true, ev: 'order_fail',
    body: [
      'Dear courier,',
      'Order #48213 (Bilgin Ocakbaşı → Serencebey Yokuşu No:31) has not been delivered for 45 minutes. The customer has cancelled.',
      'Route log: 23:50 picked up from restaurant · 00:02 #48207 delivered (Akaretler) · 00:09 Yıldız Posta Cd. · 00:11 stopped · 00:13 moving · 00:14 Serencebey Yokuşu, no movement.',
      '1 penalty point has been added to your account. Repeat offences may lead to suspension.',
    ],
  },
  {
    id: 'm2', from: 'Paketçi Courier', addr: 'kurye@paketci.app', subject: 'Your weekly earnings', time: '09:00', date: '12 Oct', unread: false,
    body: ['Last week you made 142 deliveries. Earnings: 9,860 TL. Rating: 4.9 ⭐', 'The night bonus continues: +15 TL per order between 23:00 and 02:00.'],
  },
  {
    id: 'm3', from: 'Open Education Faculty', addr: 'bilgi@aof.edu.tr', subject: 'Your midterm exam admission', time: '11:20', date: '9 Oct', unread: false,
    body: ['Business Administration year 2 midterm: Sunday 8 November, 09:30, Beşiktaş Anadolu Lisesi.'],
  },
];

export const SMS = [
  { from: 'Bank', text: '2,340.00 TL from PAKETCI KURYE A.S. has been paid into your account.', time: '16 Oct' },
  { from: 'School', text: 'Dear parent, final payment date for Dilek CELIK\'s enrolment fee is Monday 19.10.2026.', time: '14 Oct' },
  { from: 'Paketçi', text: 'Night bonus active: +15 TL per order 23:00-02:00. Ride safe!', time: '16 Oct' },
];

export const NOTES = [
  { id: 'n1', title: 'debts', date: '14 Oct',
    body: 'tayfun abi (bike): 6 instalments left x 4,000\nsertaç bey: 18,000 ?? the door. ask a lawyer, the guy has full insurance\ndilek school: 7,500 → monday\nrent: 9,000 (on the 5th)\n\nnight bonus is on. every night till 2.' },
  { id: 'n2', title: 'recording', date: '3 Oct',
    body: 'i record everything at bilgin now.\nlast month they complained "the courier ate the order", my account was blocked 3 days.\narda doesn\'t remember what he says when he\'s drunk, then his dad blames me.' },
  { id: 'n3', title: 'midterm', date: '9 Oct',
    body: 'accounting units 3-4-5\nbusiness maths revision\n8 nov 09:30 → no orders that night!!' },
];

export const PHOTOS = [
  { id: 'p_last', art: 'car|34 SY 40··|night|#1C1C1C', date: '17 Oct 2026', time: '00:11', file: 'IMG_20261017_001108.jpg', cam: 'Rear camera · Night mode · Motion blur', size: '1.8 MB', loc: 'Serencebey Yokuşu, Beşiktaş', ev: 'last_photo' },
  { id: 'p_receipt', art: 'receipt|BİLGİN OCAKBAŞI · 16.10.2026 23:50 · #48207 Adana wrap x2 · #48213 Mixed grill x1 · Courier: Baran Ç.', date: '16 Oct 2026', time: '23:50', file: 'IMG_20261016_235002.jpg', cam: 'Rear camera', size: '1.1 MB', loc: 'Beşiktaş Çarşı' },
  { id: 'p_scratch', art: 'car|34 SY 4061|day|#1C1C1C', date: '2 Oct 2026', time: '14:20', file: 'IMG_20261002_142031.jpg', cam: 'Rear camera', size: '3.2 MB', loc: 'Şair Nedim Cd., Beşiktaş', ev: 'scratch_photo' },
  { id: 'p_sea', art: 'sea|Ortaköy|dusk', date: '10 Oct 2026', time: '18:41', file: 'IMG_20261010_184102.jpg', cam: 'Rear camera', size: '3.5 MB', loc: 'Ortaköy' },
  { id: 'p_shop', art: 'shop|BİLGİN OCAKBAŞI|night|#C8281E', date: '9 Oct 2026', time: '23:12', file: 'IMG_20261009_231245.jpg', cam: 'Rear camera', size: '2.6 MB', loc: 'Beşiktaş Çarşı' },
  { id: 'p_dilek', art: 'portrait|Dilek · report card day|day|#5B8DD9', date: '19 Jun 2026', time: '13:05', file: 'IMG_20260619_130512.jpg', cam: 'Rear camera', size: '2.9 MB', loc: 'Dolapdere' },
];

export const CONTACTS = [['Mum', '#C25B5B'], ['Dilek', '#5B8DD9'], ['Arda Bilgin', '#D98E3B'], ['Bilgin Ocakbaşı', '#C8281E'], ['Sertaç Bey (BMW)', '#3C4A5C'], ['Tayfun Abi (bike)', '#6F8F4E'], ['Yusuf Courier', '#E0563B'], ['Kemal Courier', '#8A6D4E']];

export const KARE = {
  me: { user: 'baran.clk', name: 'Baran Çelik', bio: '🛵 beşiktaş\nopen uni, business year 2', posts: 23, followers: '412', following: 380 },
  stories: [
    { user: 'arda.bilgin', color: '#D98E3B', art: 'car|34 SY 4061|night|#1C1C1C', time: '3 h', caption: 'night\'s only just started 🏎️💨', meta: 'Beşiktaş · 23:58', ev: 'arda_story' },
    { user: 'bilginocakbasi', color: '#C8281E', art: 'party|LAST TABLE|night|#C9455B', time: '2 h', caption: 'boss ran off, table\'s ours 😂 @sertac.yvz abi king of the night', meta: 'Bilgin Ocakbaşı, Beşiktaş · 00:13', ev: 'rest_story' },
    { user: 'yusuf.krye', color: '#E0563B', art: 'street|BARBAROS BLV.|night', time: '4 h', caption: 'night shift 🛵', meta: 'Beşiktaş · 22:40' },
  ],
  feed: [
    { user: 'sertac.yvz', color: '#3C4A5C', art: 'car|34 SY 4061|day|#1C1C1C', loc: 'Beşiktaş', likes: '64', caption: 'new door 🖤 some people still haven\'t paid what they owe', time: '4 days ago', comments: [['bilginocakbasi', 'abi your table\'s ready tonight']] },
    { user: 'dilek.clk', color: '#5B8DD9', art: 'portrait|final year 📚|day|#5B8DD9', loc: 'Dolapdere', likes: '58', caption: 'last year. my brother > everyone', time: '2 weeks ago', comments: [['baran.clk', 'go study 😤'], ['dilek.clk', '@baran.clk 🙄❤️']] },
    { user: 'bilginocakbasi', color: '#C8281E', art: 'shop|BİLGİN OCAKBAŞI|night|#C8281E', loc: 'Beşiktaş Çarşı', likes: '311', caption: 'at the grill since 1987 🔥', time: '1 week ago', comments: [['arda.bilgin', 'i\'m the boss now 😎']] },
  ],
  myGrid: ['sea|Ortaköy|dusk', 'street||night', 'portrait||day|#5B8DD9', 'shop|BİLGİN|night|#C8281E', 'sea||day', 'street|DOLAPDERE|day'],
};

export const VOICE = {
  name: 'Recording 23:47 · Bilgin',
  date: '16 Oct 2026, 23:47',
  dur: 92,
  ev: 'voice',
  lines: [
    [1, '[engine idling, music in the background]', 'sfx'],
    [5, 'Baran: Abi, #48213. I\'ve been waiting half an hour. The customer\'s going to cancel.', 'v1'],
    [11, 'Arda: Baraaan! Sit down, have one, the order\'s not going anywhere.', 'v2'],
    [17, 'Baran: I\'m working, abi. And you\'ve had a lot tonight.', 'v1'],
    [23, '[laughter, glasses clinking]', 'sfx'],
    [28, 'Arda: Hakan! Give me Sertaç abi\'s keys, I\'ll move the car from the door.', 'v2'],
    [35, 'Valet, distant: Abi, Sertaç Bey said not to give them to anyone. He\'s asleep at the table.', 'v3'],
    [41, 'Arda: With my dad away, I\'m the boss. I said give them.', 'v2'],
    [48, 'Baran: Abi, you don\'t have a licence. Let Hakan move it.', 'v1'],
    [55, 'Arda: Licence, schmicence... Do I need your permission, Mr Courier?', 'v2'],
    [62, '[keys jangling]', 'sfx'],
    [68, 'Arda: Give the kid his order. Go on, fly. If I catch you on the hill, I\'ll overtake you.', 'v2'],
    [76, 'Baran: Not funny, abi.', 'v1'],
    [82, '[helmet goes on, engine revs]', 'sfx'],
    [90, '[recording ends]', 'sfx'],
  ],
};

export const VOICE_OTHERS = [['Recording 23:12 · Bilgin', '9 Oct 2026 · 23:12', 41], ['Lecture · accounting unit 3', '5 Oct 2026 · 14:02', 1260]];

export const PAIRS = [
  [['last_photo', 'scratch_photo'], '34 SY 40·· and 34 SY 4061: the car chasing Baran was Sertaç Yavuz\'s BMW.'],
  [['arda_story', 'rest_story'], 'Sertaç is at the table at 00:13. His car was in Arda\'s hands at 23:58.'],
  [['voice', 'no_license'], 'Arda, drunk and with no licence, forced the valet to hand over the car keys.'],
  [['arda_msg', 'order_fail'], 'Baran hasn\'t moved since 00:14. At 00:26 Arda says "the hill\'s slippery". At that point nobody knew what had happened on that hill.'],
];

export const TIMELINE = [
  ['17 Oct 00:10', 'Coroner: time of death 00:10 – 00:30', true],
  ['17 Oct 00:31', 'A building caretaker finds Baran', false],
];

export const TIPS = {
  p_last: '00:11. Three minutes before he died. How much of the plate can you read?',
  p_scratch: 'The car Sertaç Bey said was "scratched". Look at the plate.',
  voice: 'Baran recorded everything at the restaurant. Tap a line to jump to that moment.',
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 40, title: 'News', text: 'Hit-and-run kills motorbike courier in Beşiktaş. Couriers plan a horn protest on Barbaros Bulvarı at noon tomorrow.' },
  { id: 'r_plate', kind: 'radio', ev: 'last_photo', text: 'Half a plate: 34 SY 40.. There are four black cars in Beşiktaş starting like that. One is registered to Sertaç Yavuz. Is there another shot on that phone with the full plate?' },
  { id: 'arda1', kind: 'msg', chat: 'arda', ev: 'voice', texts: ['whoever has this phone please call me', 'i was really close to baran, like a big brother', 'btw the restaurant camera\'s been broken for weeks, don\'t bother checking'] },
  { id: 'r_story', kind: 'radio', ev: 'arda_story', text: 'That story on Arda Bilgin\'s account was just deleted. But you saw it first. It\'s in the file.' },
  { id: 'r_sertac', kind: 'radio', ev: 'rest_story', text: 'Sertaç Yavuz was at the table at 00:13; the waiters confirm it. His car was long gone by then. So who took it?' },
];

export const ACCUSE = {
  who: [
    { id: 'arda', label: 'Arda Bilgin' },
    { id: 'sertac', label: 'Sertaç Yavuz' },
    { id: 'tayfun', label: 'Tayfun Kara' },
    { id: 'accident', label: 'Nobody, Baran fell on his own' },
  ],
  why: [
    { id: 'cover', label: 'Hiding a crash caused drunk and without a licence' },
    { id: 'debt', label: 'An unpaid debt on the bike' },
    { id: 'revenge', label: 'Revenge for the scratched car' },
    { id: 'complaint', label: 'A feud between restaurant and courier' },
  ],
  answer: { who: 'arda', why: 'cover' },
  claims: [
    { text: 'I never left the restaurant that night. I closed up, I was there till morning.', ok: ['rest_story', 'arda_story'], reply: 'Hakan wrote that as a joke. I was... in the back, in the storeroom.' },
    { text: 'I never touched Sertaç abi\'s car. The keys were with the valet, with Hakan.', ok: ['voice', 'arda_story'], reply: 'Fine, I took the keys. I was going to move the car away from the door. I sat behind the wheel and took a photo, that\'s all.' },
    { text: 'There are hundreds of black BMWs in Beşiktaş. That\'s not the car that hit Baran.', ok: ['last_photo', 'scratch_photo', 'group_msg'], reply: '...That\'s half a plate. It doesn\'t prove anything. It\'s dark, it\'s blurry.' },
    { text: 'I found out what happened to Baran from the news in the morning.', ok: ['arda_msg'], reply: 'It was a joke. I swear it was a joke. I flashed my lights, honked, he pulled over and got his phone out. I got angry, I put my foot down, I was going to scare him going past. My foot... I saw him go down in the mirror. I didn\'t stop. I left the car outside the restaurant and gave Hakan the keys. Then I texted him. He didn\'t answer.' },
  ],
};

export const ENDING = {
  title: 'Arda Bilgin was brought to the station at 07:50.',
  paras: [
    'His father took the first flight back from İzmir and brought his son in himself. Arda cried the whole way.',
    'That night Arda had opened the restaurant to his friends and set up a raki table. He took regular customer Sertaç Yavuz\'s car keys from the valet. When he spotted Baran on Serencebey, he went after him "for a laugh". Baran pulled over and photographed the plate. Arda put his foot down.',
    'He didn\'t stop. He left the car outside the restaurant and handed the keys back to the valet. At 00:26 he texted "you ok". He forgot to delete the story.',
    'At noon the next day every courier in Beşiktaş leaned on their horn at the same moment on Barbaros Bulvarı. On Monday they paid Dilek\'s school fee with the money they\'d collected between them.',
  ],
  art: 'street|SERENCEBEY YOKUŞU|night', credit: 'Beşiktaş · 17 October',
  motive: 'You found Arda, but you gave him a motive he didn\'t have. His lawyer took it apart easily and the case fell apart.',
  weak: 'You couldn\'t break Arda\'s lies. His father\'s lawyer had him home by noon.',
  wrong: {
    sertac: 'Sertaç Yavuz was taken into custody. But the 00:13 story and the waiters put him at the table. He only worked out who had taken his car when he saw the bonnet in the morning.',
    tayfun: 'Tayfun Kara was at his brother\'s wedding in Gaziantep that night. A hundred people saw him leading the dance.',
    accident: 'The case was closed as "hit-and-run, driver unknown". Two days later the black BMW turned up at a body shop with a new bumper.',
  },
};
