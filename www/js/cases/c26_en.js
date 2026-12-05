// Chapter 26: "Crypto". Case data.

export const META = { title: 'Crypto', place: 'Ataşehir, Istanbul', season: 3 };

export const CASE = {
  id: 26,
  fileNo: '2027/0314',
  owner: 'Barış Önal',
  tagline: "Young trader Barış Önal was missing for two days. He turned up in his own car on the Kayışdağı road. His wallet is empty.",
  briefing: [
    "14 March, 07:20. Kayışdağı forest road, Ataşehir. A jogger spots a man sitting motionless in a white Egea parked in a lay-by.",
    "Barış Önal, 26, crypto trader. His flatmate Taylan Er reported him missing on Saturday evening: \"He went out around 22:00 on Friday for a cash trade and never came back.\"",
    "No cash in the car. Barış's exchange account was emptied in the early hours of Saturday. Everyone thinks the trade turned into a robbery.",
  ],
  radio: "Calling it a robbery and closing the file is easy. We're looking for the broker, Okan, but his phone's off. You take the phone. Follow the money and you'll find the killer.",
  phone: "Found under the passenger seat. 9% battery. Locked with a word, not a number.",
  pinHints: [
    "Taylan says the password was the first of his recovery words. Look at the first line of the steel plate from the glovebox and fill in the rusted letters.",
    "The first line reads H _ R B _ R. English for a port: harbor.",
  ],
  date: 'Sunday, 14 March', dateShort: 'Sun 14 Mar', clock: '08:55', battery: 9,
  rain: false, wifi: 'OnalEr_5G', device: 'Nova 8',
  weather: { temp: '7°', place: 'Ataşehir, partly cloudy', city: 'Ataşehir', now: 'Partly cloudy · Feels like 4°', desc: 'Morning fog clearing by noon', note: "Friday night was clear and frosty. Low of 2° around 04:00. No rain at all on Kayışdağı overnight." },
  map: { street: 'Kayışdağı Cd.', water: 'Kayışdağı Pond' },
  lock: [
    ['Defne (9)', 'barış please just say something', '08:31'],
    ['Defne', 'Missed call (14)', '08:29', 'phone'],
    ['Taylan (4)', 'bro where are you answer me', 'Sat 22:40'],
    ['KriptoKasa', 'Your withdrawal is complete: 4.10 BTC', 'Sat 01:14', 'sms'],
  ],
  question: 'Who killed Barış Önal?',
  room: 'Interview room · Ataşehir Police · 13:10',
  victim: {
    name: 'Barış Önal',
    age: 26,
    job: 'Crypto trader, runs a paid signals group',
    facts: [
      ['Address', 'Mavi Konaklar Sitesi B Blok D:14, Ataşehir (with flatmate Taylan Er)'],
      ['Found', '14 March 07:20, Kayışdağı forest road, in the driver\'s seat of his own car'],
      ['In the glovebox', "A steel recovery plate stamped with 24 English words. The first line has rusted; the legible letters are H _ R B _ R. Second line: OYSTER."],
      ['Flatmate\'s statement', "\"His phone password was the first of his recovery words. He used to say 'if I forget, I'll check the plate'.\""],
    ],
    reportTitle: 'Preliminary autopsy report',
    coroner: "Time of death between 23:00 on 12 March and 02:00 on 13 March. Blunt trauma to the back of the head, consistent with striking a hard corner. Lividity fixed on the back: he lay face up for hours after death, then was placed sitting up in the car. The driver's seat was pushed all the way back; Barış was 1.71 m tall.",
    pin: 'harbor',
    lockType: 'word',
  },
  suspects: [
    { id: 'taylan', name: 'Taylan Er', role: 'Flatmate, from university', note: "He filed the missing-person report. Says Barış left at 22:00 on Friday for a cash trade, and that he himself went to bed at 00:30 and slept until morning.", color: '#5B7CC9' },
    { id: 'okan', name: 'Okan Demirkol', role: 'OTC broker, trades crypto for cash', note: "He was meeting Barış on Kayışdağı on Friday night. The body was found at exactly that spot. His phone has been off since Saturday.", color: '#C9561B' },
    { id: 'melis', name: 'Melis Karan', role: 'Girlfriend', note: "She gave Barış 120,000 ₺ to invest and lost it. They fought at the flat on Friday evening; she turned off location sharing at 21:40.", color: '#B04A7A' },
    { id: 'selim', name: 'Selim Yaz', role: 'Member of the paid signals group', note: "Lost 60,000 ₺ on a coin Barış swore would pump. Wrote \"i know where you live\" in the group.", color: '#6F8A3C' },
  ],
};

export const EVIDENCE = {
  okan_meet:      { title: 'Okan: "friday 22:30, kayışdağı forest road, second lay-by"', time: '10 Mar 19:12', note: "The meeting point is where the body was found. Okan is the obvious first suspect.", app: 'Chat' },
  okan_cancel:    { title: 'Okan: "stuck at bolu mountain, trade on monday"', time: '12 Mar 21:50', note: "The trade was called off at 21:50 and Barış said \"ok\". There was no reason left to go out at 22:00.", app: 'Chat', key: true },
  okan_story:     { title: "Okan's story: Bolu Mountain Tunnel", time: '12 Mar 22:48', note: "At the time of death Okan was 250 km away, stuck in a queue at a closed tunnel.", app: 'Kare', alibi: 'okan' },
  melis_fight:    { title: 'Melis: "i want my 120k back"', time: '12 Mar 21:34', note: "The fight was real, and so was the money. But Melis left at 21:20 and left her key behind; Barış was still home at 23:04.", app: 'Chat' },
  selim_threat:   { title: 'Selim: "i know where you live, mavi konaklar b blok"', time: '11 Mar 00:12', note: "An open threat. But Selim had no contact with Barış that night.", app: 'Chat' },
  told_taylan:    { title: 'Barış to Taylan: "okan cancelled, cash is in the safe"', time: '12 Mar 21:55', note: "At 21:55 Taylan knew the trade was off and the money was in the flat.", app: 'Chat', key: true },
  voice_log:      { title: 'Voice memo: "trading log", 23:04', time: '12 Mar 23:04', note: "Barış is at home at 23:04, saying his cold wallet is missing. At the end of the recording Taylan knocks on the door.", app: 'Voice Recorder', key: true },
  wallet_note:    { title: 'Note: "change kasa mini pin, T. saw it over my shoulder"', time: '11 Mar 10:05', note: "Apart from Barış, the only person who knew the cold wallet's PIN was Taylan.", app: 'Notes' },
  deleted_taylan: { title: 'Taylan\'s deleted messages: "i didn\'t take the safe"', time: '12 Mar 22:49', note: "Taylan deleted two messages for everyone, but they're still in the notification history. He knew about the wallet.", app: 'Settings', key: true },
  cloud_login:    { title: 'KriptoKasa: new device login from the flat\'s Wi‑Fi', time: '13 Mar 01:11', note: "Logged in on a Redmi Note 12 over the OnalEr_5G network. The SMS code must have been read off Barış's lock screen: the phone was at the flat at that time.", app: 'KriptoKasa', key: true },
  cloud_withdraw: { title: '4.10 BTC withdrawn to bc1q8xrv…e4k2', time: '13 Mar 01:14', note: "The whole balance went to a single address in three minutes. Money had been sent to the same address back in February.", app: 'KriptoKasa', key: true },
  taylan_address: { title: 'Taylan: "send it here bro bc1q8xrv…e4k2"', time: '18 Feb 14:31', note: "The address the bitcoin went to is the one Taylan gave when he asked for a loan in February.", app: 'Chat', key: true },
  guard_car:      { title: 'Security: "the egea left at 01:38, someone in a hoodie"', time: '13 Mar 19:24', note: "Barış's car left at 01:38, not 22:00. The person going down to the car park wore a grey hoodie with a yellow 42 on the back.", app: 'Chat', key: true },
  hoodie_photo:   { title: 'Five-a-side: Taylan in a grey hoodie, yellow 42 on the back', time: '6 Mar 22:10', note: "The hoodie the security guard saw on camera.", app: 'Gallery', key: true },
  taylan_find:    { title: "Taylan's location: Kayışdağı forest road, 01:57", time: '13 Mar 01:57', note: "Taylan says he was asleep at home, but his phone was on the road where the body was found at 01:57. He stopped sharing at 02:03.", app: 'Find', key: true },
  seat_tease:     { title: 'Barış: "you pushed the seat all the way back again"', time: '24 Jan 11:02', note: "Taylan drove the Egea too, and at 1.92 m he always shoved the seat all the way back. The seat was all the way back when the car was found.", app: 'Chat' },
};

export const HINTS = [
  "The password is a word: the first word on the steel plate. Fill in the missing letters; it's an English word.",
  "Read the chat with Okan to the end. Did the trade actually happen?",
  "Compare Taylan's times with what's on the phone: the Voice Recorder and the residents' group.",
  "Two messages were deleted in Taylan's chat. Their notifications had already arrived: Settings > Notifications.",
  "KriptoKasa wants a verification code. There are two codes in Messages; try the one from that night.",
  "Have you seen the address the money went to in a chat before? Scroll back in the chat with Taylan.",
  "In Find, check Taylan's last location, the time, and his phone model.",
  "Look for the hoodie the guard described in the Gallery.",
];

export const CHATS = [
  {
    id: 'taylan', name: 'Taylan', initials: 'T', color: '#5B7CC9', last: 'Sat 22:40', unread: 4,
    status: 'last seen today 06:12',
    days: [
      { day: '24 January', msgs: [
        ['me', 'you took my car again', '11:00'],
        ['me', 'and you pushed the seat all the way back again, 1.92 man, my feet couldnt reach the pedals 😤', '11:02', { ev: 'seat_tease' }],
        ['them', 'my apologies your highness 👑', '11:05'],
      ]},
      { day: '18 February', msgs: [
        ['them', 'bro i need a favour asap', '14:28'],
        ['them', 'can u send 0.05 btc, ill pay u back on the 1st', '14:29'],
        ['me', 'leverage again taylan?', '14:30'],
        ['them', 'send it here bro bc1q8xrv…e4k2', '14:31', { ev: 'taylan_address' }],
        ['them', 'last time i swear', '14:31'],
        ['me', 'sent. last time', '14:47'],
      ]},
      { day: '11 March', msgs: [
        ['them', 'bro rent might be a bit late this month', '20:10'],
        ['me', 'no worries', '20:31'],
        ['them', 'dunno what id do without u', '20:32'],
      ]},
      { day: '12 March', msgs: [
        ['me', 'btw okan cancelled, hes stuck in bolu. cash is in the safe', '21:55', { ev: 'told_taylan' }],
        ['them', 'cool bro. im in my room headphones on', '21:57'],
        ['them', 'This message was deleted', '22:46', { deleted: true }],
        ['them', 'This message was deleted', '22:49', { deleted: true }],
      ]},
      { day: '13 March', msgs: [
        ['them', 'bro where r u? hows it going with okan, text me', '01:20'],
        ['me', 'Missed voice call', '01:22', { sys: true }],
        ['them', 'bro i woke up and ur not here', '09:40'],
        ['them', 'is ur phone off or what', '09:41'],
        ['them', 'bro where are you answer me', '22:40'],
      ]},
    ],
  },
  {
    id: 'okan', name: 'Okan OTC', initials: 'OK', color: '#C9561B', last: 'Sat 11:30', unread: 1,
    status: 'last seen yesterday 11:31',
    days: [
      { day: '10 March', msgs: [
        ['them', 'friday works brother', '19:10'],
        ['them', 'friday 22:30, kayışdağı forest road, second lay-by. you bring cash i bring usdt', '19:12', { ev: 'okan_meet' }],
        ['me', 'ok abi 380 will be ready', '19:20'],
        ['them', 'dont tell anyone the spot 👍', '19:21'],
      ]},
      { day: '12 March', msgs: [
        ['them', 'Missed voice call', '21:46', { sys: true }],
        ['them', 'brother im on bolu mountain, crash in the tunnel, not moving', '21:50', { ev: 'okan_cancel' }],
        ['them', 'lets do monday sorry', '21:50'],
        ['me', 'ok abi. cash stays in the safe, monday same time', '21:52'],
      ]},
      { day: '13 March', msgs: [
        ['them', 'brother monday same time? confirm', '11:30'],
      ]},
    ],
  },
  {
    id: 'melis', name: 'Melis 🤍', initials: 'M', color: '#B04A7A', last: '08:10', unread: 5,
    status: 'last seen 08:11',
    days: [
      { day: '14 February', msgs: [
        ['them', 'i booked the table in moda, dont be late', '17:02'],
        ['me', 'i wont 🤍', '17:03'],
      ]},
      { day: '12 March', msgs: [
        ['them', 'i want my 120k back barış. i sold my mums gold for that money', '21:34', { ev: 'melis_fight' }],
        ['them', 'dont call me again', '21:35'],
        ['them', 'i left your key on the table', '21:36'],
        ['me', 'youre right. ill pay it all back by april i promise', '22:20'],
        ['me', 'im sorry melis', '22:21'],
      ]},
      { day: '13 March', msgs: [
        ['them', 'taylan called. you didnt come home?', '10:12'],
        ['them', 'barış this is so childish', '10:13'],
        ['them', 'ok im starting to get scared', '20:40'],
      ]},
      { day: '14 March', msgs: [
        ['them', 'barış please', '08:10'],
      ]},
    ],
  },
  {
    id: 'vip', name: 'Önal Signals VIP 🚀', initials: 'VIP', color: '#6F8A3C', last: 'Sat 13:02', unread: 12, group: true,
    status: 'You, Selim Y., Kaan, Mert, +38',
    days: [
      { day: '2 March', msgs: [
        ['me', 'PEPEX does 3x. entry 0.0041 patience 🚀', '10:02'],
        ['Kaan', 'im in hocam', '10:05'],
        ['Selim Y.', 'put all my savings in 🙏 trusting you', '10:09'],
      ]},
      { day: '10 March', msgs: [
        ['Selim Y.', '-71% hocam???', '09:12'],
        ['me', 'whole market dipped, no panic', '09:40'],
        ['Selim Y.', 'no panic?? 60k is gone', '09:41'],
      ]},
      { day: '11 March', msgs: [
        ['Selim Y.', 'i know where you live. mavi konaklar b blok. give my money back', '00:12', { ev: 'selim_threat' }],
        ['Kaan', 'selim abi calm down', '00:15'],
        ['me', 'selim lets talk in private', '00:20'],
      ]},
      { day: '13 March', msgs: [
        ['Mert', 'hoca has been gone 2 days', '12:58'],
        ['Selim Y.', 'he ran off 😂 shut the group down', '13:02'],
      ]},
    ],
  },
  {
    id: 'site', name: 'Mavi Konaklar B Blok', initials: 'MK', color: '#6F7A66', last: 'Sat 19:31', unread: 6, group: true,
    status: 'Security Bekir, Nurten H., Taylan, You, +21',
    days: [
      { day: '8 March', msgs: [
        ['Management', 'The car park remotes have been replaced; the old ones will no longer work.', '10:00'],
      ]},
      { day: '13 March', msgs: [
        ['Taylan', 'has anyone seen Barış from B-14? we havent been able to reach him since last night 🙏', '19:10'],
        ['Nurten H.', 'no dear I haven\'t, I hope nothing\'s wrong', '19:15'],
        ['Security Bekir', 'Barış Bey\'s white Egea went out the gate at 01:38 last night. at 01:35 I saw someone going down to the car park on camera, grey hoodie, something like a yellow 42 on the back. I thought it was Barış Bey', '19:24', { ev: 'guard_car' }],
        ['Taylan', 'must have been barış', '19:27'],
        ['Security Bekir', 'I\'ve got the recording, I\'ll give it to the police if they want it', '19:30'],
        ['Taylan', 'no need abi, ill tell the police myself', '19:31'],
      ]},
    ],
  },
  {
    id: 'defne', name: 'Defne', initials: 'D', color: '#C9961B', last: '08:31', unread: 9,
    status: 'online',
    days: [
      { day: '12 March', msgs: [
        ['me', 'sis im coming for breakfast on sunday', '22:52'],
        ['me', 'got duru the lego with the spaceship 🚀', '22:52'],
        ['them', 'yay 😍 call me i want to hear your voice', '22:53'],
        ['them', 'you sounded weird. did something happen with taylan?', '23:02'],
        ['me', 'no sis ill tell you sunday. kiss duru for me', '23:03'],
      ]},
      { day: '13 March', msgs: [
        ['them', 'barış?', '12:10'],
        ['them', 'taylan called, he\'s going to the police. barış where are you', '18:30'],
      ]},
      { day: '14 March', msgs: [
        ['them', 'breakfast is ready. duru is waiting by the door', '08:20'],
        ['them', 'barış please just say something', '08:31'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Defne', type: 'missed', time: '08:29', day: 'Today' },
  { name: 'Defne', type: 'missed', time: '18:31', day: 'Yesterday' },
  { name: 'Taylan', type: 'missed', time: '01:22', day: 'Yesterday' },
  { name: 'Defne', type: 'out', time: '22:55', day: 'Friday', dur: '6 min' },
  { name: 'Okan OTC', type: 'missed', time: '21:46', day: 'Friday' },
  { name: 'Melis 🤍', type: 'in', time: '21:25', day: 'Friday', dur: 'declined' },
  { name: 'Anadolu Bank', type: 'in', time: '15:20', day: 'Friday', dur: '2 min' },
  { name: 'Selim (VIP)', type: 'missed', time: '00:18', day: '11 Mar' },
];

export const MAILS = [
  {
    id: 'm1', from: 'KriptoKasa Security', addr: 'guvenlik@kriptokasa.com', subject: 'New device sign-in', time: '01:11', date: '13 Mar', unread: true,
    body: [
      'Hi Barış,',
      'Your account was signed in from a new device: Redmi Note 12 · Ataşehir, Istanbul.',
      'The sign-in was confirmed with the SMS verification code sent to your phone.',
      'If this wasn\'t you, change your password immediately and contact our support team.',
    ],
  },
  {
    id: 'm2', from: 'KriptoKasa', addr: 'bildirim@kriptokasa.com', subject: 'Your withdrawal is complete', time: '01:14', date: '13 Mar', unread: true,
    body: [
      'Your withdrawal of 4.10000000 BTC has been broadcast to the blockchain.',
      'Sign in to the app to see the recipient address and transaction details.',
      'Withdrawals cannot be reversed.',
    ],
  },
  {
    id: 'm3', from: 'Anadolu Bank', addr: 'dekont@anadolubank.com.tr', subject: 'Cash withdrawal receipt', time: '15:42', date: '12 Mar', unread: false,
    body: [
      'Dear Barış Önal,',
      'Your cash withdrawal of 380,000.00 TL at our Ataşehir branch has been completed.',
      'Receipt attached.',
    ],
  },
  {
    id: 'm4', from: 'Kasa Mini', addr: 'siparis@kasamini.com', subject: 'Your cold wallet has shipped', time: '09:40', date: '2 Jan', unread: false,
    body: [
      'Your Kasa Mini hardware wallet is on its way.',
      'Remember: never share your 24-word recovery card or your PIN. Anyone who has the device and knows the PIN can access your funds.',
    ],
  },
  {
    id: 'm5', from: 'Mavi Konaklar Management', addr: 'yonetim@mavikonaklar.com', subject: 'March service charge', time: '10:00', date: '1 Mar', unread: false,
    body: ['The March service charge for B-14 is 2,850 TL. Due by 15 March.'],
  },
];

export const SMS = [
  { from: 'KriptoKasa', text: 'Your new device sign-in code: 731964. Do not share this code with anyone.', time: '13 Mar 01:11' },
  { from: 'Anadolu Bank', text: '380,000.00 TL cash was withdrawn from your account. ATAŞEHİR BRANCH.', time: '12 Mar 15:42' },
  { from: 'KriptoKasa', text: 'Your sign-in code: 508213. Do not share this code with anyone.', time: '11 Mar 16:38' },
  { from: 'Turkcell', text: 'Your bill is 412.50 TL. Due 18 March.', time: '9 Mar' },
];

export const NOTES = [
  { id: 'n1', title: 'to do', date: '11 Mar 10:05', body: "- change kasa mini pin (T. saw it over my shoulder once!!)\n- okan friday 22:30, cash 380\n- payment plan for melis\n- lego for duru 🚀", ev: 'wallet_note' },
  { id: 'n2', title: 'trading rules', date: '2 Jan', body: "1) no leverage\n2) don't touch the spot btc\n3) never give anyone an address\n4) don't lend taylan money (!!)" },
  { id: 'n3', title: 'duru', date: '1 Mar', body: "turns 6 on 23 march\nlego spaceship\nsis says she's baking the cake herself" },
];

export const PHOTOS = [
  { id: 'p_drawer', art: 'office|DRAWER 2 · EMPTY??|night', date: '12 Mar 2027', time: '22:38', file: 'IMG_20270312_223802.jpg', cam: 'Rear camera', size: '2.4 MB', loc: 'Mavi Konaklar B Blok D:14' },
  { id: 'p_cash', art: 'receipt|ANADOLU BANK ATAŞEHİR BR. · 12.03.2027 15:42 · CASH WITHDRAWAL · 380,000.00 TL', date: '12 Mar 2027', time: '15:44', file: 'IMG_20270312_154410.jpg', cam: 'Rear camera', size: '1.9 MB', loc: 'Ataşehir' },
  { id: 'p_hoodie', art: 'portrait|taylan · five-a-side · yellow 42 on the back|night|#7A7F87', date: '6 Mar 2027', time: '22:10', file: 'IMG_20270306_221002.jpg', cam: 'Rear camera', size: '2.8 MB', loc: 'Ataşehir Halı Saha', ev: 'hoodie_photo' },
  { id: 'p_chart', art: 'screenshot|BTC 3,412,000 ₺ · spot: 4.10 BTC · target 5 🚀', date: '11 Mar 2027', time: '16:41', file: 'Screenshot_20270311_164102.png', cam: 'Screenshot', size: '0.6 MB', loc: 'Ataşehir' },
  { id: 'p_car', art: 'car|34 BNR 126|day|#E9E9E6', date: '2 Mar 2027', time: '13:20', file: 'IMG_20270302_132011.jpg', cam: 'Rear camera', size: '3.1 MB', loc: 'Mavi Konaklar car park' },
  { id: 'p_wallet', art: 'doc|KASA MINI · RECOVERY CARD · 24 WORDS', date: '3 Jan 2027', time: '21:15', file: 'IMG_20270103_211544.jpg', cam: 'Rear camera', size: '2.2 MB', loc: 'Mavi Konaklar B Blok D:14' },
  { id: 'p_melis', art: 'cafe|14 february · melis 🤍|dusk', date: '14 Feb 2027', time: '18:30', file: 'IMG_20270214_183020.jpg', cam: 'Rear camera', size: '2.6 MB', loc: 'Moda, Kadıköy' },
];

export const KARE = {
  me: { user: 'barisonal.btc', name: 'Barış Önal', bio: 'trader · ataşehir\nnot financial advice 🙃', posts: 61, followers: '8,412', following: 189 },
  stories: [
    { user: 'okan.otc', color: '#C9561B', art: 'street|BOLU DAĞI TÜNELİ|night', time: '1 d', caption: 'crash in the tunnel, been here 2 hours 🙄', meta: 'Bolu Mountain Tunnel · Fri 22:48', ev: 'okan_story' },
    { user: 'taylaner', color: '#5B7CC9', art: 'portrait|MISSING · Barış Önal|day|#2E4A7A', time: '14 h', caption: 'if anyone has seen or heard from my brother please get in touch 🙏', meta: 'Ataşehir · Sat 18:20' },
    { user: 'selimyaz', color: '#6F8A3C', art: 'screenshot|PEPEX -71% · thanks hocam 👏', time: '2 d', caption: '', meta: 'From gallery · 10 March' },
  ],
  feed: [
    { user: 'barisonal.btc', color: '#C9961B', art: 'screenshot|BTC/TRY 3,412,000 · +4.2%', loc: 'Ataşehir', likes: '1,204', caption: 'patience. always patience.', time: '3 days ago', comments: [['taylaner', 'king 👑'], ['selimyaz', 'what happened to pepex hocam']] },
    { user: 'taylaner', color: '#5B7CC9', art: 'group|thursday five-a-side · 7-5|night', loc: 'Ataşehir Halı Saha', likes: '64', caption: 'stuck in goal again 🧤', time: '8 March', comments: [['barisonal.btc', 'yellow 42 king of the pitch']] },
    { user: 'melis.karan', color: '#B04A7A', art: 'cafe||dusk', loc: 'Moda', likes: '212', caption: '🤍', time: '14 February', comments: [['barisonal.btc', 'for everything']] },
  ],
  myGrid: ['screenshot|BTC · +12%', 'sea||dusk', 'car|34 BNR 126|day|#E9E9E6', 'cafe||day', 'group|five-a-side|night', 'mountain||snow'],
};

export const VOICE = {
  name: 'Trading log 12.03',
  date: '12 Mar 2027, 23:04',
  dur: 68,
  ev: 'voice_log',
  lines: [
    [1, '[keyboard tapping]', 'sfx'],
    [4, 'Barış: Trading log. Friday, twelfth of March. Okan pushed the trade to Monday. Cash is in the safe, three hundred and eighty.', 'v1'],
    [14, 'Barış: BTC closed above three point four million. Not touching the four point one in spot.', 'v1'],
    [24, '[a long breath]', 'sfx'],
    [27, 'Barış: And... the Kasa Mini isn\'t in the drawer. The recovery card\'s gone too. It was there on Thursday.', 'v1'],
    [37, 'Barış: Melis left her key and went, how would she know the PIN. The only one who knows the PIN is...', 'v1'],
    [45, '[knock at the door]', 'sfx'],
    [48, 'Taylan: Bro, you still up? Come out a sec, we need to talk.', 'v2'],
    [54, 'Barış: Coming. I wanted to talk to you anyway.', 'v1'],
    [60, '[door closes]', 'sfx'],
    [66, '[recording stopped]', 'sfx'],
  ],
};

export const VOICE_OTHERS = [['Trading log 11.03', '11 Mar 2027 · 23:40', 52], ['Trading log 10.03', '10 Mar 2027 · 23:58', 71], ['Recording 014', '27 Feb 2027 · 14:10', 9]];

export const FIND = [
  { name: 'Taylan Er', color: '#5B7CC9', place: 'Kayışdağı forest road, Ataşehir', time: 'Last seen Sat 01:57', status: 'Redmi Note 12 · Stopped sharing Sat 02:03', x: 0.72, y: 0.26, ev: 'taylan_find' },
  { name: 'Melis Karan', color: '#B04A7A', place: 'Mavi Konaklar Sitesi, Ataşehir', time: 'Last seen Fri 21:38', status: 'Stopped sharing Fri 21:40', x: 0.44, y: 0.58 },
  { name: 'Defne', color: '#C9961B', place: 'Kozyatağı, Kadıköy', time: 'Now', status: 'Sharing', x: 0.18, y: 0.82 },
];

export const NOTIF_HISTORY = [
  { app: 'Chat', who: 'Defne', text: 'barış please just say something', time: 'Sun 08:31' },
  { app: 'Chat', who: 'Taylan', text: 'bro where are you answer me', time: 'Sat 22:40' },
  { app: 'Chat', who: 'Mavi Konaklar B Blok', text: "Security Bekir: Barış Bey's white Egea went out the gate at 01:38…", time: 'Sat 19:24' },
  { app: 'Chat', who: 'Taylan', text: 'bro where r u? hows it going with okan, text me', time: 'Sat 01:20' },
  { app: 'Messages', who: 'KriptoKasa', text: 'Your withdrawal is complete: 4.10 BTC', time: 'Sat 01:14' },
  { app: 'Messages', who: 'KriptoKasa', text: 'Your new device sign-in code: 731964. Do not share this code with anyone.', time: 'Sat 01:11' },
  { app: 'Chat', who: 'Defne', text: 'you sounded weird. did something happen with taylan?', time: 'Fri 23:02' },
  { app: 'Chat', who: 'Taylan', text: 'i didnt take the card or the safe ok. ask melis', time: 'Fri 22:49', key: true, ev: 'deleted_taylan' },
  { app: 'Chat', who: 'Taylan', text: 'bro lets talk about the safe thing tomorrow, im pissed off rn', time: 'Fri 22:46', key: true, ev: 'deleted_taylan' },
  { app: 'Chat', who: 'Okan OTC', text: 'brother im on bolu mountain, crash in the tunnel…', time: 'Fri 21:50' },
  { app: 'Chat', who: 'Melis 🤍', text: 'dont call me again', time: 'Fri 21:35' },
];

export const CLOUD = {
  name: 'KriptoKasa',
  code: '731964',
  album: 'Account: barisonal · Spot wallet',
  members: 'Linked devices: Nova 8, Redmi Note 12',
  files: ['BTC 0.00000', 'ETH 0.0000', 'USDT 12.40', 'TRY 0.00'],
  log: [
    { who: 'Account', text: '4.10 BTC withdrawn. Recipient address: bc1q8xrv…e4k2. Network fee 0.00021 BTC.', time: '13 Mar 01:14', dev: 'Redmi Note 12 · OnalEr_5G · Ataşehir', ev: 'cloud_withdraw', alert: true },
    { who: 'Account', text: 'Saved address selected for withdrawal: bc1q8xrv…e4k2.', time: '13 Mar 01:13', dev: 'Redmi Note 12 · OnalEr_5G · Ataşehir', alert: true },
    { who: 'Account', text: 'New device sign-in: Redmi Note 12. Confirmed with SMS verification code.', time: '13 Mar 01:11', dev: 'Redmi Note 12 · OnalEr_5G · Ataşehir', ev: 'cloud_login', alert: true },
    { who: 'Account', text: 'Market sell: 0.2 BTC → TRY.', time: '11 Mar 16:40', dev: 'Nova 8 · OnalEr_5G' },
    { who: 'Account', text: 'Signed in.', time: '11 Mar 16:38', dev: 'Nova 8 · OnalEr_5G' },
    { who: 'Account', text: '0.05 BTC withdrawn. Recipient address: bc1q8xrv…e4k2. Address saved.', time: '18 Feb 14:46', dev: 'Nova 8 · Ataşehir' },
  ],
};

export const CONTACTS = [['Defne', '#C9961B'], ['Taylan', '#5B7CC9'], ['Melis 🤍', '#B04A7A'], ['Okan OTC', '#C9561B'], ['Site Security', '#6F7A66'], ['Selim (VIP)', '#6F8A3C'], ['Anadolu Bank', '#2E6F73']];

export const PAIRS = [
  [['guard_car', 'hoodie_photo'], "The hooded figure on the guard's camera is wearing Taylan's five-a-side hoodie: grey, yellow 42 on the back."],
  [['cloud_withdraw', 'taylan_address'], "The bitcoin went to the address Taylan used to borrow money in February."],
  [['told_taylan', 'okan_cancel'], "Taylan knew at 21:55 that the trade was off. The \"hows it going with okan\" message at 01:20 was theatre."],
  [['seat_tease', 'taylan_find'], "The seat was all the way back. Someone 1.92 m tall drove the Egea to Kayışdağı, and Taylan's phone was there at 01:57."],
  [['okan_meet', 'okan_story'], "The body was left at Okan's meeting spot, but Okan was in Bolu. Someone knew about the meeting and used it."],
];

export const TIMELINE = [
  ['12 Mar 23:00', 'Autopsy: time of death 23:00 – 02:00', true],
  ['13 Mar 18:05', 'Taylan Er reports him missing', false],
  ['14 Mar 07:20', 'Body found in the car on the Kayışdağı forest road', false],
];

export const TIPS = {
  p_drawer: '22:38. Barış photographed the empty drawer. Who did he ask about it straight after?',
  p_hoodie: 'Someone described this hoodie somewhere else too.',
  voice: "23:04. According to Taylan, Barış had left the flat long before this.",
  notif: "Fri 22:46 and 22:49: the two messages deleted from Taylan's chat.",
  cloud: 'The code reached the phone at Sat 01:11. The phone was at the flat then. Who read it off the lock screen?',
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 40, title: 'Ataşehir', text: "The crypto account of a 26-year-old trader found dead in his car on Kayışdağı had been emptied. Police are looking for the person he was due to meet for a cash trade." },
  { id: 'taylan1', kind: 'msg', chat: 'taylan', after: 95, texts: ['they said the police found ur phone', 'whoever is reading this find that okan guy please', 'he left that night with the cash bag, i saw it myself'] },
  { id: 'r_okan', kind: 'radio', ev: 'okan_story', text: "Commissioner Aylin: Okan's toll records put him in Bolu too, he got out of the tunnel at 01:30. There goes our easiest suspect. Congratulations, really." },
  { id: 'melis1', kind: 'msg', chat: 'melis', read: 'melis', after: 60, texts: ['they said the police are looking at this number', 'taylan called me yesterday and asked "did you take the safe"', 'barış never even told me about any safe'] },
  { id: 'taylan2', kind: 'msg', chat: 'taylan', ev: 'cloud_withdraw', texts: ['one more thing', 'melis had a key to the flat too', 'pretty sure she knew where the safe was'] },
  { id: 'r_find', kind: 'radio', ev: 'taylan_find', text: "Commissioner Aylin: I've asked Taylan to come in, \"to sign his statement\". Told him to bring his phone. You finish the file." },
];

export const ACCUSE = {
  who: [
    { id: 'taylan', label: 'Taylan Er' },
    { id: 'okan', label: 'Okan Demirkol' },
    { id: 'melis', label: 'Melis Karan' },
    { id: 'selim', label: 'Selim Yaz' },
  ],
  why: [
    { id: 'wallet', label: 'The bitcoin in the cold wallet and the exchange account' },
    { id: 'cash', label: 'The cash for the trade, a robbery' },
    { id: 'jealousy', label: 'Jealousy, a break-up' },
    { id: 'loss', label: 'Money lost in the signals group' },
  ],
  answer: { who: 'taylan', why: 'wallet' },
  claims: [
    { text: "Barış went out around 22:00 on Friday. He was doing a trade with Okan, he had the cash bag. Find that man.", ok: ['okan_cancel', 'voice_log', 'guard_car'], reply: "Maybe it wasn't 22:00, maybe I got the time wrong. But he went out. I heard the door." },
    { text: "I didn't even know the trade was cancelled. If I'd known, would I have texted \"hows it going with okan\" at 01:20?", ok: ['told_taylan'], reply: "...I must not have seen it. I told you, I had my headphones on." },
    { text: "I was home all night. I went to bed at 00:30 and got up at 09:40. I didn't set foot outside.", ok: ['taylan_find', 'hoodie_photo', 'guard_car'], reply: "I couldn't sleep, I went for a walk. I walk up to Kayışdağı all the time, ask the guys from football." },
    { text: "A cold wallet? I didn't even know Barış had one. I don't understand crypto.", ok: ['deleted_taylan', 'wallet_note'], reply: "Fine, we talked. He was asking about the safe. I said I didn't take it, that's all." },
    { text: "I never logged into his account. And that address isn't mine. Barış must have moved the money somewhere himself.", ok: ['cloud_login', 'taylan_address', 'cloud_withdraw'], reply: "...I took the wallet on Thursday. I owed people, they were going to turn up at the door, I was going to put it back. Friday night he came into my room and said \"was it you\". We shouted, I pushed him. He hit the corner of the desk. He didn't get up. Then the code popped up on his screen. I just... read it." },
  ],
};

export const ENDING = {
  title: 'Taylan Er was arrested at 15:20.',
  paras: [
    "First he cried, then he talked. He had blown everything on leveraged trades. The people he'd borrowed from had started showing up at the door.",
    "He took the Kasa Mini from the drawer on Thursday. He had seen the PIN over Barış's shoulder months before. On Friday night Barış noticed the empty drawer and it all came apart. They argued in the room and Barış fell against the corner of the desk.",
    "Taylan sat there for hours. Then he tried logging into the exchange from his own phone, and the verification code landed on Barış's lock screen. He sent the money to his own address, carried Barış to the car, left him at Okan's meeting spot and walked the four kilometres home. At 01:20 he texted \"bro where r u\".",
    "The 380,000 lira was found in his football bag. On Sunday morning Defne had laid the breakfast table. Duru's lego is still in its box.",
  ],
  art: 'forest|KAYIŞDAĞI|dusk',
  credit: 'Kayışdağı forest road, second lay-by',
  motive: "You had the right man but the wrong motive. His lawyer said \"the cash never left the flat, there was no robbery\", and your case fell apart.",
  weak: "You couldn't break the lies in Taylan's statement. He said \"I went for a walk\", and his lawyer handled the rest.",
  wrong: {
    okan: "Okan was taken in. But toll records and traffic cameras showed him in the queue at the Bolu Mountain Tunnel until 01:30. He was released the next day.",
    melis: "Melis's anger was real, and so was her money. But she left the flat at 21:20 and left her key on the table. Barış was still alive at 23:04.",
    selim: "Selim's threat went into a separate file. That night he was on the night shift in Pendik; the swipe-card logs had him at the factory until morning.",
  },
};
