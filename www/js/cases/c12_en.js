// "Derin Mavi" (Deep Blue): Season 2, chapter 12. Case data.

export const META = { title: 'Deep Blue', place: 'Kaş, Antalya', season: 2 };

export const CASE = {
  id: 12,
  fileNo: '2027/0213',
  owner: 'Ozan Yalçın',
  tagline: "Dive instructor Ozan Yalçın went down to forty metres breathing what he thought was air. It wasn't.",
  briefing: [
    "Last line on the dive computer: 10:27 · 38.4 m · ALARM: PO₂ HIGH.",
    "Kaş, the Canyon dive site. 13 February. Ozan Yalçın, 36, owner and instructor at Derin Mavi Diving. He took the deep group down to 38 metres and had a seizure there. His clients brought him up. He died on the boat.",
    "The label on the tank on his back reads \"AIR 21%\". The tank was collected this morning from a rival dive centre.",
  ],
  radio: "Sun, sea, palm trees, and a dead diver. The harbour master says accident. First I want to know where that tank came from. The phone was in the dry bag on the boat.",
  phone: "Found in the dry bag on the boat. Salt marks on the screen, 58% battery. Locked with a four-digit PIN.",
  pinHints: ["Read Defne's statement: four digits, depth and time. Today's dive was never logged.", "Last logged dive: 38 m · 42 min. PIN: 3842."],
  date: 'Saturday, 13 February', dateShort: 'Sat 13 Feb', clock: '13:30', battery: 58,
  rain: false, wifi: 'DerinMavi_Tekne', device: 'Nova 8',
  weather: { temp: '16°', place: 'Kaş, sunny', city: 'Kaş', now: 'Sunny · Sea 17°', desc: 'Clear all day, light wind', note: 'Calm sea this morning, no current reported at the Canyon. Underwater visibility 25–30 metres.' },
  map: { street: 'Hükümet Cd.', water: 'Mediterranean' },
  lock: [
    ['Mert (2)', 'abi im in fethiye i swear', '12:58'],
    ['Harbour Master', 'For the accident report, your boat\'s captain must attend the office at 15:00.', '12:10', 'sms'],
    ['Mum', 'Missed call', '11:52', 'phone'],
    ['Av. Zerrin Atay', 'Bailiff at Ak Dalış 09:30 Monday for the seizure', '09:15', 'mail'],
  ],
  question: "Who is responsible for Ozan Yalçın's death?",
  room: 'Interview room · Kaş Police · 16:10',
  victim: {
    name: 'Ozan Yalçın', age: 36, job: 'Dive instructor, owner of Derin Mavi Diving',
    facts: [
      ['Found', '13 February 10:40, on the boat Derin Mavi, Canyon dive site'],
      ['Dive computer', 'Last logged dive (12 February, Büyük Çakıl): 38 m · 42 min. Today\'s dive was cut short before it was logged.'],
      ["Partner Defne's statement", '"He changed his phone code after every dive: depth and time of the last dive, four digits. A sort of lucky charm."'],
      ['Tank on his back', 'Serial no AK-117, label: "AIR 21%"'],
    ],
    reportTitle: 'Coroner and diving expert, preliminary report',
    coroner: "Cause of death: drowning. Bite marks on the tongue: he had a seizure underwater. Tank serial AK-117 was tested: 50% oxygen inside. The label says air. At 38 metres that mix causes oxygen toxicity and seizures within minutes. Derin Mavi has no nitrox filling station; the only one in Kaş is at Ak Dalış.",
    pin: '3842', lockType: 'pin',
  },
  suspects: [
    { id: 'defne', name: 'Defne Ilgın', role: 'Business partner and ex, instructor', note: 'They fought about the partnership yesterday. Under the contract, if Ozan dies his share goes to her.', color: '#2E8FA8' },
    { id: 'rifat', name: 'Rıfat Çelebi', role: 'The boat\'s captain', note: 'Ozan fired him last month for drinking. He said "see you at sea". This morning he loaded the tanks onto the boat.', color: '#7E6A4A' },
    { id: 'mert', name: 'Mert Yılmaz', role: 'Apprentice at Ak Dalış, Ozan\'s former student', note: 'Ak Dalış\'s fill log has his signature as the one who filled the tank.', color: '#C9961B' },
    { id: 'tuncay', name: 'Tuncay Ak', role: 'Owner of rival centre Ak Dalış', note: "His centre filled Ozan's tanks. He says that after eight on Friday evening he was at home in Çukurbağ.", color: '#B5463A' },
  ],
};

export const EVIDENCE = {
  tuncay_warn:    { title: 'Tuncay: "drop that complaint. kaş is a small place"', time: '10 Feb 18:20', note: "Ozan reported Ak Dalış to the federation. Tuncay isn't happy.", app: 'Chat' },
  fill_order:     { title: 'Ozan: "canyon tomorrow, 40 metres. 4 tanks of air"', time: '12 Feb 15:30', note: 'Tuncay knew which tanks would be used and how deep.', app: 'Chat', key: true },
  tuncay_story:   { title: 'Tuncay\'s story: "night shift", 23:10', time: '12 Feb 23:10', note: 'At the time he says he was home, he was at Ak Dalış, in front of the nitrox panel.', app: 'Kare', key: true },
  tank_photo:     { title: 'AK-117: "AIR 21%", filled by M.Y. 22:40', time: '13 Feb 07:05', note: "Ozan photographed the tanks outside Ak Dalış. The tank on his back is the same: AK-117. It wasn't swapped on the boat.", app: 'Gallery', key: true },
  mert_find:      { title: "Mert's location: Fethiye, since Friday", time: '12 Feb 21:30', note: "Mert has been in Fethiye since 21:30 yesterday. He can't have filled a tank in Kaş at 22:40.", app: 'Find', alibi: 'mert' },
  tuncay_deleted: { title: 'Tuncay\'s deleted message: "don\'t go deep today"', time: '13 Feb 07:10', note: 'Written four minutes after the tanks were handed over, then deleted. The sea was calm that morning.', app: 'Settings', key: true },
  icra_mail:      { title: "Lawyer: Tuncay's boat to be seized on Monday", time: '11 Feb 16:45', note: 'Tuncay owes Ozan 600,000 TL. The seizure is on 15 February.', app: 'Mail', key: true },
  tssf_mail:      { title: 'Federation: Ak Dalış disciplinary hearing, 16 February', time: '9 Feb 11:00', note: 'Tuncay\'s instructor and "nitrox gas blender" certificates are to be reviewed. Witness: Ozan.', app: 'Mail', key: true },
  no_nitrox:      { title: 'Note: "no nitrox at derin mavi" and the fill list', time: '13 Feb 07:06', note: 'Ozan logged every Ak Dalış fill with its serial number. His own centre couldn\'t make nitrox.', app: 'Notes', key: true },
  analyzer_msg:   { title: 'Ozan: "analyser battery\'s dead, it\'s air anyway"', time: '13 Feb 07:20', note: "He didn't test the tanks that morning.", app: 'Chat' },
  defne_fight:    { title: 'Defne: "buy my share or i\'m going to a lawyer"', time: '12 Feb 21:05', note: 'The partnership was about to end.', app: 'Chat' },
  defne_contract: { title: "Partnership contract: on death, the share goes to the partner", time: '12 Feb 21:40', note: 'Looks like Defne had a reason. But she was diving at 18 metres with another group.', app: 'Mail' },
  rifat_threat:   { title: 'Rıfat: "see you at sea ozan bey"', time: '20 Jan 23:48', note: 'Written the night he was fired. Called back to work this morning.', app: 'Chat' },
  tanks_loaded:   { title: 'Rıfat: "loaded the tanks, 4 ak dalış 2 ours"', time: '13 Feb 07:32', note: 'This is how the tanks got onto the boat this morning.', app: 'Chat' },
};

export const HINTS = [
  "The PIN is four digits. The victim's details include the dive computer's last log and Defne's statement.",
  "Coroner: 50% oxygen in the tank. Where is the only place in Kaş that fills nitrox?",
  "Open the tank photo in the Gallery and check Info. It shows the serial number and fill time. Compare the serial with the victim's details.",
  "The fill log is signed M.Y. Where was Mert at that time? Check Find.",
  "Read the small print under the Kare stories. Friday night, 23:10.",
  "There's a deleted message in Tuncay's chat. Settings > Notifications > Notification history.",
  "The emails: what was waiting for Tuncay on Monday and Tuesday?",
];

export const CHATS = [
  {
    id: 'tuncay', name: 'Tuncay Ak · Ak Dalış', initials: 'TA', color: '#B5463A', last: '07:10', unread: 0,
    status: 'last seen 12:41',
    days: [
      { day: '10 February', msgs: [
        ['them', "ozan abi drop that complaint. kaş is a small place, we're all in the same sea", '18:20', { ev: 'tuncay_warn' }],
        ['me', "no tuncay. someones going to die breathing the air out of that compressor", '18:31'],
        ['them', 'your call', '18:33'],
      ]},
      { day: '12 February', msgs: [
        ['me', 'compressors dead, part takes 2 weeks. canyon tomorrow, 40 metres. need 4 tanks of air, 200 bar', '15:30', { ev: 'fill_order' }],
        ['me', "i'll pay cash up front. not taking it off your debt dont worry 😏", '15:31'],
        ['them', 'ok abi. mert fills them tonight, at the door 7am', '15:41'],
        ['them', 'tanks ready 👍', '23:14'],
      ]},
      { day: '13 February', msgs: [
        ['me', "got them 👍 money's in the till", '07:06'],
        ['them', 'This message was deleted', '07:10', { deleted: true }],
      ]},
    ],
  },
  {
    id: 'defne', name: 'Defne', initials: 'D', color: '#2E8FA8', last: '07:24', unread: 0,
    status: 'last seen 12:20',
    days: [
      { day: '12 February', msgs: [
        ['them', "ozan i can't run this with you", '20:58'],
        ['them', "buy my share or i'm going to a lawyer. i've sent you the contract look", '21:05', { ev: 'defne_fight' }],
        ['me', "ok. let's sit down monday. no shouting", '21:20'],
        ['them', "i'm still coming to the canyon tomorrow. i've got the shallow group", '21:22'],
      ]},
      { day: '13 February', msgs: [
        ['me', "analyser battery's dead", '07:20', { ev: 'analyzer_msg' }],
        ['me', "it's air anyway, no need to test", '07:20'],
        ['them', 'spare battery in the drawer', '07:22'],
        ['me', "we're late forget it. 8:30 at the pier", '07:24'],
      ]},
    ],
  },
  {
    id: 'ekip', name: 'Derin Mavi Crew 🌊', initials: 'DM', color: '#1E6FA8', last: '09:41', unread: 0, group: true,
    status: 'Defne, Captain Rıfat, You',
    days: [
      { day: '13 February', msgs: [
        ['Captain Rıfat', 'loaded the tanks. 4 ak dalış 2 ours', '07:32', { ev: 'tanks_loaded' }],
        ['Captain Rıfat', "ak dalış ones have yellow tape, don't mix them up", '07:33'],
        ['Defne', "i've got the shallow group, 18 metres, two people", '08:10'],
        ['me', 'deep group is me, cem and lale. forty metres, 20 min bottom', '08:12'],
        ['Captain Rıfat', "we're at the canyon. sea's like glass", '09:41'],
      ]},
    ],
  },
  {
    id: 'mert', name: 'Mert', initials: 'M', color: '#C9961B', last: '12:58', unread: 2,
    status: 'last seen 12:59',
    days: [
      { day: '12 February', msgs: [
        ['them', "abi i'm in fethiye this weekend, my brother's got a gig", '19:02'],
        ['them', 'tuncay abi was mad but i got the time off 😅', '19:02'],
        ['me', "have fun. come to the federation monday if you want, won't push you", '19:30'],
        ['them', "i'll come abi. i'm going to tell the truth", '19:31'],
      ]},
      { day: '13 February', msgs: [
        ['them', 'abi', '12:57'],
        ['them', 'abi im in fethiye i swear', '12:58'],
      ]},
    ],
  },
  {
    id: 'rifat', name: 'Captain Rıfat', initials: 'R', color: '#7E6A4A', last: '18:05', unread: 0,
    status: 'last seen 10:52',
    days: [
      { day: '20 January', msgs: [
        ['me', "sorry rıfat abi. you can't come on the boat drunk, it's over", '22:10'],
        ['them', "twenty years i've been at sea", '23:40'],
        ['them', 'see you at sea ozan bey', '23:48', { ev: 'rifat_threat' }],
      ]},
      { day: '12 February', msgs: [
        ['me', 'need a captain tomorrow. last chance abi, no drink', '17:50'],
        ['them', "thanks boss. haven't touched a drop in two weeks", '18:05'],
      ]},
    ],
  },
  {
    id: 'anne', name: 'Mum', initials: 'M', color: '#B85B5B', last: '22:02', unread: 0,
    status: 'last seen 11:52',
    days: [
      { day: '12 February', msgs: [
        ['them', 'are you diving tomorrow son? be careful', '21:58'],
        ['me', "canyon mum. done it a thousand times. love you", '22:02'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Mert', type: 'missed', time: '12:55', day: 'Today' },
  { name: 'Mum', type: 'missed', time: '11:52', day: 'Today' },
  { name: 'Tuncay Ak · Ak Dalış', type: 'out', time: '07:01', day: 'Today', dur: '1 min' },
  { name: 'Mum', type: 'out', time: '22:03', day: 'Yesterday', dur: '4 min' },
  { name: 'Av. Zerrin Atay', type: 'in', time: '16:40', day: '11 Feb', dur: '8 min' },
];

export const MAILS = [
  {
    id: 'm0', from: 'Av. Zerrin Atay', addr: 'zerrin@atayhukuk.com', subject: 'Monday', time: '09:15', date: '13 Feb', unread: true,
    body: ['Ozan Bey, the bailiff will be at Ak Dalış at 09:30 on Monday for the seizure. Tuncay Bey called me last night and said "I\'ll talk to Ozan, he\'ll drop it." You\'re not dropping it, are you? Let me know.', 'Av. Zerrin Atay'],
  },
  {
    id: 'm1', from: 'Av. Zerrin Atay', addr: 'zerrin@atayhukuk.com', subject: 'Tuncay Ak enforcement file · seizure date', time: '16:45', date: '11 Feb', unread: false, ev: 'icra_mail',
    body: [
      'Hello Ozan Bey,',
      'The 600,000 TL enforcement proceedings against Tuncay Ak are now final. The bailiff will be at Ak Dalış on Monday 15 February at 09:30.',
      'The boat "Ak Yıldız", registered to the debtor, and the filling station will be seized. If you wish to withdraw, just write to me by Sunday evening.',
      'Av. Zerrin Atay',
    ],
  },
  {
    id: 'm2', from: 'TSSF Disciplinary Board', addr: 'disiplin@tssf.gov.tr', subject: 'Your complaint · Ak Dalış Centre', time: '11:00', date: '9 Feb', unread: false, ev: 'tssf_mail',
    body: [
      'Dear Mr Ozan Yalçın,',
      'Your complaint concerning Ak Dalış Centre (compressor air quality, employing uncertified instructors) will be heard by the disciplinary board on Tuesday 16 February 2027 at 10:00.',
      "The certificates of the centre's manager, Tuncay Ak, as 3 Star Instructor and Nitrox Gas Blender will be reviewed, and the centre's operating permit may be suspended.",
      'We kindly ask you to attend as a witness.',
    ],
  },
  {
    id: 'm3', from: 'Defne Ilgın', addr: 'defne@derinmavi.com', subject: 'contract', time: '21:40', date: '12 Feb', unread: false, ev: 'defne_contract',
    body: [
      'read clause 9 please.',
      '"On the death of either partner, their share passes not to their heirs but to the other partner; the partner shall pay the heirs the value of the share within five years."',
      "you're the one who had that put in. i don't want to be in this contract any more ozan. monday.",
    ],
  },
  {
    id: 'm4', from: 'Akdeniz Kompresör', addr: 'servis@akdenizkompresor.com', subject: 'Fault report #4471', time: '10:12', date: '11 Feb', unread: false,
    body: ['The piston assembly for your compressor has been ordered. Estimated delivery: 2 weeks.'],
  },
];

export const SMS = [
  { from: 'HARBOUR MASTER', text: "For the accident report, your boat's captain must attend the office at 15:00.", time: '13 Feb 12:10' },
  { from: 'Bank', text: '2,400.00 TL cash withdrawn from your account. KAŞ MERKEZ ATM', time: '13 Feb 06:52' },
  { from: 'Turkcell', text: 'Your weekly 10 GB package is now active.', time: '8 Feb' },
];

export const NOTES = [
  { id: 'n1', title: 'ak dalış fills (for the complaint)', date: '13 Feb 07:06', ev: 'no_nitrox',
    body: "no nitrox at derin mavi. never has been. air only.\ncompressor down, have to use ak dalış.\nphotograph every fill, write down the serial.\n\n13.02 · AK-114 / AK-115 / AK-116 / AK-117\nlabel: AIR 21% · filled M.Y. 12.02 22:40\nyellow tape" },
  { id: 'n2', title: 'canyon 13.02', date: '12 Feb 22:30', body: 'deep: me + cem + lale · 40 m · 20 min bottom\nshallow: defne + 2 · 18 m\ncaptain rıfat (last chance)\nback 11:30' },
  { id: 'n3', title: 'monday', date: '12 Feb 21:25', body: '09:30 seizure (zerrin hanım)\nsit down with defne\ntuesday 10:00 federation\nis mert coming?' },
];

export const PHOTOS = [
  { id: 'p_tank', art: 'bottle|AK-117 · AIR 21%·filled M.Y. 12.02 22:40', date: '13 Feb 2027', time: '07:05', file: 'IMG_20270213_070512.jpg', cam: 'Rear camera', size: '2.8 MB', loc: 'Outside Ak Dalış, Kaş harbour', ev: 'tank_photo' },
  { id: 'p_boat', art: 'boat|DERİN MAVİ|day', date: '13 Feb 2027', time: '08:31', file: 'IMG_20270213_083110.jpg', cam: 'Rear camera', size: '3.6 MB', loc: 'Kaş harbour' },
  { id: 'p_canyon', art: 'sea|CANYON · 13.02|day', date: '13 Feb 2027', time: '09:44', file: 'IMG_20270213_094402.jpg', cam: 'Rear camera', size: '3.2 MB', loc: 'Canyon dive site, Kaş' },
  { id: 'p_log', art: 'doc|DIVE LOG · 12.02 · 38 m · 42 min|day', date: '12 Feb 2027', time: '14:20', file: 'IMG_20270212_142001.jpg', cam: 'Rear camera', size: '2.1 MB', loc: 'Büyük Çakıl, Kaş' },
  { id: 'p_shop', art: 'shop|AK DALIŞ|day|#B5463A', date: '10 Feb 2027', time: '12:15', file: 'IMG_20270210_121500.jpg', cam: 'Rear camera', size: '2.9 MB', loc: 'Kaş harbour' },
  { id: 'p_mum', art: 'portrait|with mum|dusk|#B85B5B', date: '1 Jan 2027', time: '17:40', file: 'IMG_20270101_174011.jpg', cam: 'Front camera', size: '2.3 MB', loc: 'Kaş' },
];

export const CONTACTS = [['Mum', '#B85B5B'], ['Defne', '#2E8FA8'], ['Mert', '#C9961B'], ['Captain Rıfat', '#7E6A4A'], ['Tuncay Ak · Ak Dalış', '#B5463A'], ['Av. Zerrin Atay', '#5B5B9B']];

export const KARE = {
  me: { user: 'ozan.derinmavi', name: 'Ozan Yalçın', bio: 'TSSF 3★ instructor · Derin Mavi Diving · Kaş\ngo down slow, come up slow', posts: 421, followers: '6,120', following: 380 },
  stories: [
    { user: 'tuncay.akdalis', color: '#B5463A', art: 'shop|AK DALIŞ · NITROX|night|#1E6FA8', time: '14 h', caption: 'night shift 🌙 busy day tomorrow', meta: 'Ak Dalış, Kaş · 23:10', ev: 'tuncay_story' },
    { user: 'defne.ilgin', color: '#2E8FA8', art: 'sea||day', time: '5 h', caption: 'canyon today 💙', meta: 'Kaş harbour · 08:40' },
    { user: 'mert.ylmz', color: '#C9961B', art: 'party|FETHİYE|night', time: '15 h', caption: "my brother's gig 🎸", meta: 'Paspatur, Fethiye · 22:38' },
  ],
  feed: [
    { user: 'ozan.derinmavi', color: '#1E6FA8', art: 'sea|CANYON · 40 m|day', loc: 'Canyon, Kaş', likes: '602', caption: 'the light at the bottom of the canyon is something else. deep dives continue next week.', time: '1 week ago', comments: [['tuncay.akdalis', 'easy abi 😄'], ['defne.ilgin', '💙']] },
    { user: 'tuncay.akdalis', color: '#B5463A', art: 'shop|AK DALIŞ|day|#B5463A', loc: 'Kaş', likes: '214', caption: "Kaş's only nitrox station. 20 years in the same sea 🤿", time: '3 weeks ago', comments: [['ozan.derinmavi', 'same sea, different compressor']] },
  ],
  myGrid: ['sea|CANYON|day', 'boat|DERİN MAVİ|day', 'sea||dusk', 'group|OPEN WATER COURSE|day', 'sea||day', 'portrait|defne|day|#2E8FA8', 'boat||dusk', 'sea|BÜYÜK ÇAKIL|day', 'street|KAŞ|night'],
};

export const FIND = [
  { name: 'Mert Yılmaz', color: '#C9961B', place: 'Paspatur, Fethiye', time: 'Last location 13:12', status: 'In this area since 21:30 yesterday', x: 0.18, y: 0.30, ev: 'mert_find' },
  { name: 'Defne', color: '#2E8FA8', place: 'Kaş Police Station', time: 'Now', status: 'Sharing', x: 0.62, y: 0.55 },
  { name: 'Captain Rıfat', color: '#7E6A4A', place: 'Kaş harbour, boat Derin Mavi', time: 'Now', status: 'Sharing', x: 0.70, y: 0.70 },
];

export const NOTIF_HISTORY = [
  { app: 'Chat', who: 'Mert', text: 'abi im in fethiye i swear', time: '12:58' },
  { app: 'Messages', who: 'HARBOUR MASTER', text: "For the accident report, your boat's captain must attend the office at 15:00.", time: '12:10' },
  { app: 'Chat', who: 'Derin Mavi Crew 🌊', text: "Captain Rıfat: we're at the canyon. sea's like glass", time: '09:41' },
  { app: 'Chat', who: 'Derin Mavi Crew 🌊', text: 'Captain Rıfat: loaded the tanks. 4 ak dalış 2 ours', time: '07:32' },
  { app: 'Chat', who: 'Tuncay Ak · Ak Dalış', text: "abi don't go deep today i reckon. they say there's a current", time: '07:10', key: true, ev: 'tuncay_deleted' },
  { app: 'Chat', who: 'Tuncay Ak · Ak Dalış', text: 'tanks ready 👍', time: '23:14' },
  { app: 'Kare', who: 'tuncay.akdalis', text: 'posted a story', time: '23:10' },
];

export const PAIRS = [
  [['tank_photo', 'mert_find'], 'The fill log is signed "M.Y." at 22:40. Mert was in Fethiye at that time.'],
  [['tuncay_story', 'tank_photo'], 'At 23:10 Tuncay is at Ak Dalış, in front of the nitrox panel. Half an hour after AK-117 was "filled".'],
  [['fill_order', 'tuncay_deleted'], 'Tuncay knew the depth. After handing over the tanks he wrote "don\'t go deep" and deleted it.'],
  [['icra_mail', 'tssf_mail'], 'On Monday his boat was to be seized, on Tuesday his certificate reviewed. Both times, Ozan was on the other side.'],
];

export const TIMELINE = [
  ['12 Feb 22:40', 'Fill log: AK-117 filled, signed "M.Y."', false],
  ['13 Feb 07:05', 'Ozan collects the tanks outside Ak Dalış', false],
  ['13 Feb 10:27', 'Ozan has a seizure at 38 metres', true],
];

export const TIPS = {
  p_tank: "Why did Ozan photograph these tanks? The answer is in Notes. Watch the serial number.",
  p_log: "Yesterday's dive log. Remember Defne's statement.",
  notif: "07:10: this is the message deleted in Tuncay's chat. Check the weather: was there a current that morning?",
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 30, title: 'Kaş Gündem', text: 'Diving accident in Kaş: instructor Ozan Yalçın, owner of Derin Mavi Diving, died at the Canyon site.' },
  { id: 'defne1', kind: 'msg', chat: 'defne', after: 80, texts: ["i know your phone isn't with me", "but i can't stop writing", 'you should have changed the battery ozan. it was in the drawer.'] },
  { id: 'r_gas', kind: 'radio', ev: 'tank_photo', text: "Tank analysis is back: fifty percent oxygen in AK-117. The label says air. At forty metres that puts a diver into a seizure. Who filled this thing?" },
  { id: 'mert1', kind: 'msg', chat: 'mert', read: 'mert', after: 60, texts: ['abi tuncay abi called', "says my signature's in the log, says he'll tell the police that", "i didn't fill any tanks last night abi. i was in fethiye. everyone saw me"] },
  { id: 'r_mert', kind: 'radio', ev: 'mert_find', text: "Fethiye sent footage from the gig. Mert's right in front of the stage at 22:40. Someone else signed that log." },
];

export const ACCUSE = {
  who: [
    { id: 'defne', label: 'Defne Ilgın' },
    { id: 'rifat', label: 'Rıfat Çelebi' },
    { id: 'mert', label: 'Mert Yılmaz' },
    { id: 'tuncay', label: 'Tuncay Ak' },
    { id: 'accident', label: 'Nobody, diving accident' },
  ],
  why: [
    { id: 'debt', label: 'Debt and a dive licence about to be lost' },
    { id: 'partner', label: 'The partnership share' },
    { id: 'revenge', label: 'Revenge for being fired' },
    { id: 'clients', label: 'Competition for clients' },
  ],
  answer: { who: 'tuncay', why: 'debt' },
  claims: [
    { text: "After eight on Friday evening I was at home in Çukurbağ, I never went near the centre. Mert filled the tanks, his signature's in the log.", ok: ['tuncay_story', 'mert_find'], reply: "The story... could be an old video. Fine, I signed it. When Mert's not there I do the fills, the log stays in his name, that's how it's done." },
    { text: "Ozan never told me how deep he was going that day. He asked for air, I gave him air.", ok: ['fill_order', 'tuncay_deleted'], reply: "He wrote forty metres, yes. Everyone goes to forty at the Canyon. I said \"don't go deep\" because... I'd heard there was a current." },
    { text: "Maybe they swapped the tank on the boat. Ask his captain, ask his partner. The tank that left my centre was fine.", ok: ['tank_photo', 'no_nitrox'], reply: "...AK-117. Same serial. Ozan photographed everything, I forgot." },
    { text: "I don't know anything about blending nitrox, the apprentice does that. And Ozan and I got on fine, the debt was just between friends.", ok: ['tssf_mail', 'icra_mail'], reply: "On Monday they were taking my boat. On Tuesday my certificate. Twenty years... I didn't want to kill him. I thought he'd test it. Ozan tested every tank, always. That morning he didn't." },
  ],
};

export const ENDING = {
  title: 'Tuncay Ak was arrested at 18:05.',
  paras: [
    'On Friday night, with Mert in Fethiye, he opened Ak Dalış himself. He filled one of the four tanks, AK-117, with fifty percent nitrox. He wrote "AIR 21%" on the label and put Mert\'s initials in the log. Then he posted a story. Out of habit.',
    "He believed he'd left a chance: Ozan was a careful diver, he tested every tank. That morning the analyser battery was dead. Four minutes after handing over the tanks, Tuncay wrote \"don't go deep\", then deleted it.",
    "On Monday Mert went to the federation and told them everything. Ak Dalış lost its permit that week. Defne didn't close Derin Mavi; she had a line added in small letters on the boat's transom: \"go down slow, come up slow\".",
  ],
  art: 'boat|DERİN MAVİ|dusk', credit: 'Kaş harbour · 13 February 2027',
  motive: "You had the right man but the wrong motive. His lawyer dismantled the rivalry angle in an hour; the seizure and the federation file never came up.",
  weak: "You couldn't break the lies in Tuncay's statement. \"The apprentice filled it,\" he said, and the signature in the log backed him up.",
  wrong: {
    defne: "Defne Ilgın was diving at 18 metres with another group. She helped bring Ozan to the surface. The contract looked like a motive, but she never touched the tank.",
    rifat: "Captain Rıfat loaded the tanks onto the boat, nothing more. The tank on Ozan's back was the very one he had photographed outside Ak Dalış at 07:05.",
    mert: "Mert Yılmaz was in Fethiye that night, at his brother's gig. The signature in the log wasn't his. A night in custody didn't change what he told the federation the next day.",
    accident: "The case was closed as a diving accident. Nobody from Ak Dalış met the bailiff on Monday morning: Ozan's claim passed to his heirs and the proceedings lapsed.",
  },
};
