// "Marathon" (Maraton): chapter 23 case data (season 3).

export const META = { title: 'Marathon', place: 'Ahırkapı, Istanbul', season: 3 };

export const CASE = {
  id: 23,
  fileNo: '2027/0425',
  owner: 'Gül Yıldız',
  tagline: "Gül Yıldız went down at kilometre 17, on live TV. Forty thousand people watched. Nobody saw a thing.",
  briefing: [
    "09:29. Istanbul Half Marathon, Sarayburnu, kilometre 17. Leading the elite women, Gül Yıldız suddenly slows, then falls.",
    "She dies at 10:25 in the Cerrahpaşa emergency room. 27, a national team runner. There's a high dose of a banned stimulant in her blood.",
    "The sports press is already writing 'doping, heart'. Her phone was in the armband on her arm, still in race mode.",
  ],
  radio: "The federation wants to close this as 'doped athlete, unlucky heart'. A dead athlete can't defend herself. Open her phone and tell me who was where, and when.",
  phone: "Pulled out of the running armband on Gül's arm. There's still a race-tracking notification on the screen. Locked with a four-digit PIN.",
  pinHints: [
    "Nur says she changed her passcode every race morning. What was written on her today?",
    "Her bib number was F1907. Drop the letter: 1907.",
  ],
  date: "Sunday, 25 April", dateShort: "Sun 25 Apr", clock: '11:40', battery: 61,
  rain: false, wifi: 'HotelYenikapi_Guest', device: 'Nova 8',
  weather: { temp: '21°', place: "Fatih, sunny", city: "Fatih", now: "Sunny · Feels like 23°", desc: "24° in the afternoon, light wind", note: "17° at 08:30, 21° by 10:00. Humidity 78%. A heavy morning for distance running." },
  map: { street: 'Kennedy Cd.', water: 'Marmara' },
  lock: [['Nur (3)', "GÜL WHERE ARE YOU ARE YOU AT THE HOSPITAL", '10:02'], ['Team Gül 🏃‍♀️ (9)', "Coach Yılmaz: nobody says anything to the press", '09:55'], ['Race Tracker', "F1907 · 17 km: no reading", '09:31', 'sms']],
  question: "Who is responsible for Gül Yıldız's death?",
  room: 'Interview room · Fatih Police · 14:40',
  victim: {
    name: 'Gül Yıldız',
    age: 27,
    job: 'National team distance runner',
    facts: [
      ["Race entry", "Istanbul Half Marathon 2027 · Elite women · Bib F1907"],
      ["Found", "25 April 09:29, Sarayburnu, km 17 · died 10:25 at Cerrahpaşa"],
      ["Her sister Nur", "\"Every race morning she made her phone passcode her bib number. Said it was lucky. She hated letters.\""],
    ],
    reportTitle: 'Preliminary forensic report',
    coroner: "Died 10:25. Fatal cardiac arrhythmia. High dose of a banned stimulant and a diuretic in the blood. About 200 ml of sports drink in the stomach; consistent with the substance being taken 10–15 minutes before the collapse, i.e. around km 15.",
    pin: '1907',
    lockType: 'pin',
  },
  suspects: [
    { id: 'yilmaz', name: 'Yılmaz Koç', role: 'Her coach, for 12 years', note: "In his statement he says he dropped off the bottles at 07:15 and waited at km 10 for the whole race. He told the press 'she was like a daughter to me'.", color: '#3E7D5A' },
    { id: 'kaan', name: 'Kaan Demirel', role: 'Her physio and boyfriend', note: "He handed Gül the bottle at km 15. They had a fight last night.", color: '#C0563B' },
    { id: 'ebru', name: 'Ebru Kalkan', role: 'Rival runner', note: "Lost her national team spot to Gül. Last week she posted 'some records are broken in a lab'. She was at the bottle drop-off tent this morning.", color: '#8E5BB0' },
    { id: 'ozan', name: 'Ozan Akgül', role: 'Her agent', note: "Gül was signing with a new sponsor and leaving his agency. Exit fee: 2 million.", color: '#B08A2E' },
  ],
};

export const EVIDENCE = {
  lab_result:     { title: 'Sporlab: no iron in the "FERRO-K" vial, but EPO', time: '22 Apr 16:40', note: 'The "iron supplement" Yılmaz had been giving her for three years turned out to be banned EPO.', app: 'Mail', key: true },
  lab_cc:         { title: 'Sporlab: report forwarded to second recipient, Y. KOÇ', time: '22 Apr 16:41', note: 'The second address on the account is Yılmaz\'s. He found out what Gül knew in the same minute.', app: 'Settings', key: true },
  ampul_photo:    { title: 'Photo: FERRO-K vials', time: '19 Apr 08:40', note: 'Not a word of Turkish on the box. Yılmaz\'s handwriting on top: "every monday".', app: 'Gallery', key: true },
  bottles_hotel:  { title: 'Hotel, 06:52: four bottles, all with blue caps', time: '25 Apr 06:52', note: 'Gül photographed her bottles every race morning. The km 15 bottle has a blue cap.', app: 'Gallery', key: true },
  kaan_story:     { title: 'Kaan\'s story, 09:20: a red-capped bottle in his hand', time: '25 Apr 09:20', note: 'The bottle handed to Gül at km 15 is not one of the ones filled at the hotel.', app: 'Kare', key: true },
  yilmaz_find:    { title: 'Yılmaz\'s location: Ahırkapı, km 15 table, 08:58', time: '25 Apr 08:58', note: 'He switched off location sharing at 09:02. The km 10 point is in Yedikule, five kilometres away.', app: 'Find', key: true },
  kaan_group:     { title: 'Kaan: "coach came by 15, put gül\'s bottle in the cooler"', time: '25 Apr 09:01', note: 'Yılmaz handled the bottle on the km 15 table himself.', app: 'Chat', key: true },
  red_cap_msg:    { title: 'Deleted message: "the red cap one is yours"', time: '23 Apr 21:14', note: 'Two days earlier Yılmaz wrote that he\'d prepare the km 15 bottle separately, with a "new mix". He deleted it after Gül died.', app: 'Settings', key: true },
  health_report:  { title: 'Federation screening: heart healthy', time: '10 Apr 11:00', note: 'ECG, echo and stress test all normal. Fifteen days ago.', app: 'Mail', key: true },
  yilmaz_10k:     { title: 'Yılmaz: "im at 10, gül just passed, flying"', time: '25 Apr 09:06', note: 'He says he was at km 10 the whole race. He could have taken the split from the tracking text.', app: 'Chat' },
  gul_plan:       { title: 'Note: "monday federation. don\'t tell coach"', time: '24 Apr 23:40', note: 'Gül was taking the vials to the federation on Monday.', app: 'Notes' },
  kaan_fight:     { title: 'Kaan: "that message isn\'t what you think"', time: '24 Apr 23:12', note: 'They fought over a message that arrived at 2 a.m.', app: 'Chat' },
  ebru_post:      { title: 'Ebru: "some are broken in a lab"', time: '19 Apr 20:30', note: 'Everyone assumed it was a dig at Gül.', app: 'Kare' },
  ebru_droppoint: { title: 'Drop-off tent, 07:18: Ebru in the background', time: '25 Apr 07:18', note: 'Ebru is at the tent where the bottles were dropped off. But the bottles went out to the stations at 08:00, when Ebru was at the start.', app: 'Gallery' },
  ozan_threat:    { title: 'Ozan: "exit fee is 2 million"', time: '20 Apr 11:03', note: 'If Gül left the agency, Ozan stood to lose a lot of money.', app: 'Chat' },
  ozan_tv:        { title: 'Ozan live on air, Ataköy studio', time: '25 Apr 09:12', note: 'Live TV commentator for the race, 08:55–10:10. 15 km from Ahırkapı.', app: 'Kare', alibi: 'ozan' },
};

export const HINTS = [
  'The passcode has to do with today\'s race. Read what Nur said in the victim details.',
  'The race-tracking texts in Messages give you the times: 10 km, 15 km, 17 km.',
  'Look at the bottle photo from this morning in the Gallery, then the stories in Kare. A colour has changed.',
  'In the team group, who says they were where? Does the Find app say the same?',
  'Who did the lab report go to? The notification history spells it out.',
  'There\'s a deleted message in a chat. Settings > Notifications > Notification history.',
  'Yılmaz will say "her heart was weak". Read the emails from the federation.',
];

export const CHATS = [
  {
    id: 'yilmaz', name: 'Coach Yılmaz', initials: 'YK', color: '#3E7D5A', last: '06:15', unread: 0,
    status: 'last seen 09:52',
    days: [
      { day: '19 April', msgs: [
        ['them', 'dont forget the vial this week. ferro-k. your iron is low', '08:10'],
        ['me', 'coach these vials are weird, theres not a word of turkish on the box', '08:31'],
        ['them', 'have i poisoned you once in 12 years. take your shot', '08:33'],
      ]},
      { day: '22 April', msgs: [
        ['them', 'where are you', '17:20'],
        ['them', 'you missed training', '17:21'],
        ['me', 'headache coach. ill come tomorrow', '17:45'],
        ['them', 'its not your head. youre hiding something from me', '18:02'],
      ]},
      { day: '23 April', msgs: [
        ['them', 'This message was deleted', '21:14', { deleted: true }],
        ['me', 'ok coach', '21:20'],
        ['them', 'sunday 6:40 hotel lobby. we fill the bottles together', '21:22'],
        ['me', 'we need to talk after the race', '22:05'],
        ['them', 'we\'ll talk about everything after the race. you just run', '22:07'],
      ]},
      { day: '25 April', msgs: [
        ['them', 'today is your day. clear your head 🙏', '06:15'],
      ]},
    ],
  },
  {
    id: 'kaan', name: 'Kaan 🤍', initials: 'K', color: '#C0563B', last: '09:34', unread: 4,
    status: 'last seen 10:40',
    days: [
      { day: '24 April', msgs: [
        ['me', 'who is she kaan', '22:48'],
        ['me', 'the girl texting "you up?" at 2am', '22:48'],
        ['them', 'a patient. bad knee. that message isn\'t what you think', '23:12', { ev: 'kaan_fight' }],
        ['me', 'youre handing me the bottle at 15 tomorrow, we talk after', '23:20'],
        ['me', 'theres something else. i havent told you yet either', '23:20'],
        ['them', 'what', '23:21'],
        ['me', 'tomorrow', '23:25'],
      ]},
      { day: '25 April', msgs: [
        ['them', 'at 15. bottles are here, on the table 👍', '08:34'],
        ['them', 'waiting for you. shout at me when you go by 😅', '09:12'],
        ['them', 'GÜL', '09:31'],
        ['them', 'theyve put you on a stretcher', '09:33'],
        ['them', 'im following the ambulance', '09:34'],
      ]},
    ],
  },
  {
    id: 'takim', name: 'Team Gül 🏃‍♀️', initials: 'TG', color: '#2E7D8C', last: '09:55', unread: 9, group: true,
    status: 'Coach Yılmaz, Kaan, Nur, You',
    days: [
      { day: '24 April', msgs: [
        ['Coach Yılmaz', 'plan for tomorrow: 6:40 lobby, 7:15 bottle drop, 8:00 warm-up. everyone knows their spot', '20:00'],
        ['Kaan', 'im at 15', '20:02'],
        ['Coach Yılmaz', 'ill be at 10, after the hill', '20:03'],
        ['Nur', 'ill be the one crying at the finish 🥲', '20:05'],
      ]},
      { day: '25 April', msgs: [
        ['Coach Yılmaz', 'bottles dropped off 07:15 ✅', '07:16'],
        ['Kaan', 'at 15', '08:34'],
        ['Kaan', 'coach came by 15, brought the cooler. put gül\'s 15 bottle in the cooler to keep it cold 👍', '09:01', { ev: 'kaan_group' }],
        ['Coach Yılmaz', 'im at 10, gül just passed, flying 🔥 33:21', '09:06', { ev: 'yilmaz_10k' }],
        ['Nur', 'yesss 😍', '09:08'],
        ['Kaan', 'she went down', '09:30'],
        ['Kaan', 'ambulance is here', '09:32'],
        ['Nur', 'WHAT', '09:32'],
        ['Coach Yılmaz', 'everyone, nobody says anything to the press. i\'ll do all the talking', '09:55'],
      ]},
    ],
  },
  {
    id: 'nur', name: 'Nur', initials: 'N', color: '#D6456B', last: '10:03', unread: 3,
    status: 'last seen 10:58',
    days: [
      { day: '22 April', msgs: [
        ['me', 'the lab results came back', '16:50'],
        ['me', 'its not iron. its epo', '16:50'],
        ['them', 'what does epo mean', '16:52'],
        ['me', 'doping. hes been injecting me for three years. i thought it was vitamins', '16:53'],
        ['them', 'gül', '16:53'],
        ['them', 'we go to the federation together on monday. im taking the day off', '16:58'],
        ['me', 'lets not tell coach before the race. let me finish this one, then', '17:02'],
        ['them', 'that man has known you since you were 14 gül', '17:03'],
        ['me', 'i know. thats why', '17:05'],
      ]},
      { day: '25 April', msgs: [
        ['them', 'at the finish sweetie 🏁 im the one in the yellow jacket', '08:20'],
        ['them', 'GÜL WHERE ARE YOU ARE YOU AT THE HOSPITAL', '10:02'],
        ['them', 'pick up your phone', '10:03'],
      ]},
    ],
  },
  {
    id: 'ozan', name: 'Ozan Akgül', initials: 'OA', color: '#B08A2E', last: '08:58', unread: 1,
    status: 'last seen 10:12',
    days: [
      { day: '20 April', msgs: [
        ['them', 'heard about the nova spor offer. congrats 🙂', '11:02'],
        ['them', 'not sure if you read your contract. leaving the agency comes with a 2 million exit fee', '11:03', { ev: 'ozan_threat' }],
        ['them', 'lets not talk about it till after the race though, dont want you distracted', '11:04'],
        ['me', 'my lawyer will get back to you', '13:40'],
      ]},
      { day: '25 April', msgs: [
        ['them', 'in the studio, we\'re live. go gül 🇹🇷', '08:58'],
      ]},
    ],
  },
  {
    id: 'ebru', name: 'Ebru Kalkan', initials: 'EK', color: '#8E5BB0', last: '21:42', unread: 0,
    status: 'last seen yesterday',
    days: [
      { day: '19 April', msgs: [
        ['me', 'what do you mean lab ebru', '21:10'],
        ['them', 'those who get it get it', '21:40'],
        ['me', 'go count the bottles in your own camp', '21:42'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Nur', type: 'missed', time: '10:01', day: 'Today' },
  { name: 'Nur', type: 'missed', time: '09:58', day: 'Today' },
  { name: 'Kaan 🤍', type: 'missed', time: '09:31', day: 'Today' },
  { name: 'Coach Yılmaz', type: 'in', time: '06:30', day: 'Today', dur: '1 min' },
  { name: 'Nur', type: 'out', time: '23:30', day: 'Yesterday', dur: '22 min' },
  { name: 'Sporlab', type: 'in', time: '16:44', day: '22 Apr', dur: '4 min' },
  { name: 'Ozan Akgül', type: 'in', time: '11:10', day: '20 Apr', dur: 'declined' },
];

export const MAILS = [
  {
    id: 'm1', from: 'Sporlab Analysis Centre', addr: 'rapor@sporlab.com.tr', subject: 'Analysis result · Sample SL-4471', time: '16:40', date: '22 Apr', unread: false, ev: 'lab_result',
    body: [
      'Dear Gül Yıldız,',
      'No iron (Fe) was detected in the contents of the vial labelled "FERRO-K 2 ml".',
      'Substance detected: recombinant erythropoietin (rEPO). This substance is on the World Anti-Doping Agency prohibited list.',
      'The report has been sent to all recipients registered on your account.',
      'Sporlab Analysis Centre, Maslak',
    ],
  },
  {
    id: 'm2', from: 'Athletics Federation Medical Board', addr: 'saglik@atletizm.org.tr', subject: 'Your periodic screening results', time: '11:00', date: '10 Apr', unread: false, ev: 'health_report',
    body: [
      'Gül Yıldız · National team periodic screening',
      'ECG: normal sinus rhythm. Echocardiography: no structural abnormality. Stress test: no arrhythmia detected.',
      'No condition preventing competition.',
      'Dr. Leyla Sarı\nFederation Medical Board',
    ],
  },
  {
    id: 'm3', from: 'Istanbul Half Marathon', addr: 'elit@istanbulyarimaraton.org', subject: 'Elite athletes: personal drinks drop-off', time: '10:00', date: '21 Apr', unread: false,
    body: [
      'Personal bottles are dropped off at the tent in the Yenikapı start area on 25 April, 07:00–07:30. They are taken to the stations at 08:00.',
      'Km 15 station: Ahırkapı. Only the athlete\'s registered handler and coach may touch bottles at the table.',
      'Registered handler for Gül Yıldız: Kaan Demirel. Coach: Yılmaz Koç.',
    ],
  },
  {
    id: 'm4', from: 'Nova Spor', addr: 'sponsorluk@novaspor.com', subject: 'Our offer for the new season', time: '15:12', date: '19 Apr', unread: false,
    body: [
      'Dear Gül Yıldız,',
      'Our sponsorship and management offer for the new season is attached. The choice of coach is entirely yours; we have spoken to Selma Uğur as you suggested, and she is ready.',
      'We look forward to signing on Monday.',
    ],
  },
];

export const SMS = [
  { from: 'Race Tracker', text: 'Gül Yıldız (F1907) · 17 km: no reading.', time: '25 Apr 09:31' },
  { from: 'Race Tracker', text: 'Gül Yıldız (F1907) · 15 km: 50:04 (09:20:04)', time: '25 Apr 09:20' },
  { from: 'Race Tracker', text: 'Gül Yıldız (F1907) · 10 km: 33:21 (09:03:21)', time: '25 Apr 09:03' },
  { from: 'Race Tracker', text: 'F1907 · Start 08:30:00. Have a good race!', time: '25 Apr 08:30' },
  { from: 'Sporlab', text: 'The report for your sample SL-4471 is ready. Details in your email.', time: '22 Apr 16:40' },
];

export const NOTES = [
  { id: 'n1', title: 'monday', date: '24 Apr 23:40', body: 'federation 10:00 · nur is coming\nvials (3 left) + lab report\nDON\'T tell coach before the race\nsign with nova. coach: selma\n\n12 years. he found me in kastamonu', ev: 'gul_plan' },
  { id: 'n2', title: 'race plan', date: '24 Apr 21:00', body: '5: water\n10: gel + water\n15: coach is making it himself. "new mix" ??\n20: water\ntarget 1:09:30. tailwind after 15' },
  { id: 'n3', title: 'vial', date: '19 Apr 09:02', body: 'FERRO-K. only foreign writing on the box\nasked at the pharmacy, they said there\'s no such drug\ntake one to sporlab. don\'t tell coach' },
  { id: 'n4', title: 'to buy', date: '18 Apr', body: 'gels (watermelon)\nnew laces\nnur\'s birthday: a book\nmum\'s meds' },
];

export const PHOTOS = [
  { id: 'p_bottles', art: 'bottle|GÜL 5 · 10 · 15 · 20·all four blue caps', date: '25 Apr 2027', time: '06:52', file: 'IMG_20270425_065214.jpg', cam: 'Rear camera', size: '2.9 MB', loc: 'Hotel lobby, Yenikapı', ev: 'bottles_hotel' },
  { id: 'p_drop', art: 'group|PERSONAL DRINKS TENT · YENİKAPI|day', date: '25 Apr 2027', time: '07:18', file: 'IMG_20270425_071803.jpg', cam: 'Rear camera', size: '3.2 MB', loc: 'Yenikapı start area', ev: 'ebru_droppoint' },
  { id: 'p_start', art: 'portrait|F1907 · start line|day|#D6456B', date: '25 Apr 2027', time: '08:21', file: 'IMG_20270425_082140.jpg', cam: 'Front camera', size: '2.1 MB', loc: 'Yenikapı start area' },
  { id: 'p_ampul', art: 'bottle|FERRO-K·2 ml · "every monday"', date: '19 Apr 2027', time: '08:40', file: 'IMG_20270419_084011.jpg', cam: 'Rear camera', size: '2.4 MB', loc: 'Ataşehir', ev: 'ampul_photo' },
  { id: 'p_track', art: 'map|tempo 21.1 km · 1:11:02', date: '17 Apr 2027', time: '07:50', file: 'Screenshot_20270417_075012.png', cam: 'Screenshot', size: '0.3 MB', loc: 'Belgrad Forest' },
  { id: 'p_kamp', art: 'mountain|KASTAMONU 2015|day', date: '14 Aug 2015', time: '06:10', file: 'IMG_20150814_061002.jpg', cam: 'Old phone backup', size: '1.2 MB', loc: 'Ilgaz' },
  { id: 'p_nur', art: 'cafe|sunday breakfast with nur|day', date: '11 Apr 2027', time: '10:32', file: 'IMG_20270411_103201.jpg', cam: 'Rear camera', size: '3.0 MB', loc: 'Kuzguncuk' },
];

export const KARE = {
  me: { user: 'gulyildiz.run', name: 'Gül Yıldız', bio: '🇹🇷 national team · 10K / half marathon\nrun first, think later', posts: 212, followers: '48.2K', following: 301 },
  stories: [
    { user: 'kaan.fizyo', color: '#C0563B', art: 'bottle|GÜL 15·red cap', time: '2h', caption: 'here she comes 🔥🔥 ready', meta: 'Ahırkapı, km 15 · 09:20', ev: 'kaan_story' },
    { user: 'ozanakgul.mgmt', color: '#B08A2E', art: 'office|LIVE · HALF MARATHON SPECIAL|day', time: '2h', caption: 'we\'re live, watching gül 🇹🇷', meta: 'Spor Arena studio, Ataköy · 09:12', ev: 'ozan_tv' },
    { user: 'istanbulyarimaraton', color: '#2E7D8C', art: 'street|START · YENİKAPI|day', time: '3h', caption: 'The elites are off!', meta: 'Yenikapı · 08:30' },
  ],
  feed: [
    { user: 'ebru.kalkan', color: '#8E5BB0', art: 'mountain|PALANDÖKEN CAMP|day', loc: 'Palandöken', likes: '3,104', caption: 'some records are broken on the track, some in a lab. i like the track ones.', time: '6 days ago', ev: 'ebru_post', comments: [['gulyildiz.run', 'who are you talking about ebru'], ['ebru.kalkan', '@gulyildiz.run if the shoe fits'], ['kaan.fizyo', 'shameful']] },
    { user: 'yilmazkoc.coach', color: '#3E7D5A', art: 'group|TEAM GÜL · 12 YEARS|day', loc: 'Yenikapı', likes: '1,877', caption: 'twelve years ago in Ilgaz, a fourteen-year-old girl. tomorrow she flies again. 🙏', time: '1 day ago', comments: [['gulyildiz.run', '❤️'], ['nur.yildiz', 'so glad you found her coach']] },
    { user: 'novaspor', color: '#1F5FA8', art: 'street|NOVA · NEW SEASON|dusk', loc: 'Istanbul', likes: '940', caption: 'a big name is joining us next season. monday 👀', time: '3 days ago', comments: [['ozanakgul.mgmt', '🙂']] },
  ],
  myGrid: ['sea||day', 'mountain|ILGAZ|day', 'street|BERLIN 1:09:48|day', 'cafe', 'portrait||day|#D6456B', 'map|tempo', 'group|NATIONAL TEAM|day', 'sea||dusk', 'forest|BELGRAD|day'],
};

export const FIND = [
  { name: 'Coach Yılmaz', color: '#3E7D5A', place: 'Ahırkapı, Kennedy Cd. · km 15 drinks table', time: 'Last seen 08:58', status: 'Stopped sharing at 09:02', x: 0.62, y: 0.44, ev: 'yilmaz_find' },
  { name: 'Nur', color: '#D6456B', place: 'Cerrahpaşa Medical Faculty Hospital', time: 'Now', status: 'Sharing', x: 0.38, y: 0.3 },
  { name: 'Kaan 🤍', color: '#C0563B', place: 'Fatih Police Headquarters', time: 'Now', status: 'Sharing', x: 0.48, y: 0.22 },
];

export const NOTIF_HISTORY = [
  { app: 'Chat', who: 'Nur', text: 'GÜL WHERE ARE YOU ARE YOU AT THE HOSPITAL', time: '10:02' },
  { app: 'Chat', who: 'Team Gül', text: 'Coach Yılmaz: everyone, nobody says anything to the press…', time: '09:55' },
  { app: 'Messages', who: 'Race Tracker', text: 'F1907 · 17 km: no reading', time: '09:31' },
  { app: 'Kare', who: 'kaan.fizyo', text: 'shared a story', time: '09:20' },
  { app: 'Chat', who: 'Team Gül', text: 'Coach Yılmaz: im at 10, gül just passed, flying 🔥', time: '09:06' },
  { app: 'Chat', who: 'Team Gül', text: 'Kaan: coach came by 15, brought the cooler…', time: '09:01' },
  { app: 'Chat', who: 'Coach Yılmaz', text: 'ill do the 15 bottle separately this time, new mix. the red cap one is yours, dont give it to anyone', time: 'Fri 21:14', key: true, ev: 'red_cap_msg' },
  { app: 'Sporlab', who: 'Account', text: 'Your SL-4471 report was forwarded to the second registered recipient: Y. KOÇ (yilmazkoc.atletizm@posta.com)', time: 'Thu 16:41', key: true, ev: 'lab_cc' },
  { app: 'Sporlab', who: 'Account', text: 'Your SL-4471 report is ready', time: 'Thu 16:40' },
];

export const CONTACTS = [['Mum', '#B85B5B'], ['Ebru Kalkan', '#8E5BB0'], ['Kaan 🤍', '#C0563B'], ['Nur', '#D6456B'], ['Ozan Akgül', '#B08A2E'], ['Sporlab', '#5E6B78'], ['Coach Yılmaz', '#3E7D5A']];

export const PAIRS = [
  [['bottles_hotel', 'kaan_story'], "At the hotel all four bottles have blue caps. The bottle handed over at km 15 has a red cap. It was swapped on the way."],
  [['yilmaz_find', 'yilmaz_10k'], "At Ahırkapı at 08:58, location off at 09:02, 'I'm at 10' at 09:06. Five kilometres of closed road in four minutes."],
  [['lab_cc', 'gul_plan'], "Gül had decided not to tell her coach. But the lab report reached Yılmaz in the same minute."],
  [['ozan_tv', 'ozan_threat'], "Ozan stood to lose money, but he was live on air in Ataköy for the whole race."],
];

export const TIMELINE = [
  ['25 Apr 07:15', 'Bottles dropped off at the tent in Yenikapı', false],
  ['25 Apr 09:20', 'Gül passes km 15 and takes her bottle', true],
  ['25 Apr 09:29', 'Gül collapses at km 17', false],
];

export const TIPS = {
  p_bottles: "Gül photographed her bottles every race morning. Look at the caps.",
  p_drop: "Ebru is in the background. The bottles left here for the stations at 08:00.",
  notif: "Two of these are from different days: Thursday and Friday.",
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 30, text: "National runner Gül Yıldız collapsed at km 17 of the Istanbul Half Marathon and could not be saved." },
  { id: 'yilmaz1', kind: 'msg', chat: 'yilmaz', after: 95, texts: ['nur is the phone with you', 'there\'s private stuff on gül\'s phone, federation stuff. dont give it to anyone', 'bring it to me tonight, ill take care of it'] },
  { id: 'r_kaan', kind: 'radio', ev: 'kaan_story', text: "We've picked up Kaan Demirel. He handed her the bottle, and they fought last night. The prosecutor is delighted. I'm not, yet." },
  { id: 'ebru1', kind: 'msg', chat: 'ebru', after: 170, texts: ['i heard', 'that post wasnt about you gül. i swear', 'i trained with him for three years too. he gave me ferro-k as well'] },
  { id: 'r_find', kind: 'radio', ev: 'yilmaz_find', text: "Yılmaz Koç's statement: 'I was at km 10 for the whole race.' The volunteer at the Ahırkapı table remembers a coach turning up with a cooler this morning. Doesn't know his name." },
  { id: 'yilmaz2', kind: 'msg', chat: 'yilmaz', ev: 'lab_cc', afterEvent: 'yilmaz1', delay: 60, texts: ['the federation called', 'who told them about the vials', 'gül my girl i was trying to protect you'] },
];

export const ACCUSE = {
  who: [
    { id: 'yilmaz', label: 'Yılmaz Koç' },
    { id: 'kaan', label: 'Kaan Demirel' },
    { id: 'ebru', label: 'Ebru Kalkan' },
    { id: 'ozan', label: 'Ozan Akgül' },
    { id: 'accident', label: 'Nobody, her heart gave out' },
  ],
  why: [
    { id: 'expose', label: 'Gül was going to expose the doping and leave him' },
    { id: 'jealousy', label: 'Cheating and jealousy' },
    { id: 'rivalry', label: 'National team rivalry' },
    { id: 'contract', label: 'Exit fee and sponsorship' },
  ],
  answer: { who: 'yilmaz', why: 'expose' },
  claims: [
    { text: "Gül and I were very close. I didn't know she was going to the federation, or leaving me. If I had, we'd have talked.", ok: ['lab_cc'], reply: "The lab... sent it to me too. Yes, I read it. We were going to talk after the race." },
    { text: "Those vials were iron supplements. In twelve years I have never given an athlete of mine a single banned substance.", ok: ['lab_result', 'ampul_photo'], reply: "Everyone uses something. The Kenyans, the Ethiopians... I was just giving my girl a level playing field." },
    { text: "I was at km 10 for the whole race, at the top of the hill. I never went near the table at 15.", ok: ['yilmaz_find', 'kaan_group'], reply: "I stopped by to drop off the cooler. Two minutes. It was hot. Is that a crime?" },
    { text: "I've never seen that red-capped bottle before. All our bottles have blue caps. Look at the photo Gül took this morning.", ok: ['red_cap_msg'], reply: "I deleted it because... It was a new mix. Electrolytes. Just electrolytes." },
    { text: "Gül had a weak heart. I was worried about the heat anyway. She couldn't take it.", ok: ['health_report'], reply: "...I didn't want her to die. I wanted it to show up in the test. They'd take blood at the finish; she'd be 'Gül the doper', and on Monday nobody would believe her. The dose was too much. The humidity, the heat... I've known her since she was fourteen." },
  ],
};

export const ENDING = {
  title: "Yılmaz Koç was arrested at 15:30.",
  paras: [
    "First he said 'her heart was weak'. When they put the medical report in front of him, he went quiet.",
    "For three years he had been giving Gül EPO and calling it 'iron'. The lab report reached him too; he understood she was going to the federation on Monday and leaving him for a new sponsor. If Gül talked, twelve years, every medal, his own name would be finished.",
    "His plan was to silence her, not to kill her. A stimulant in the post-race test, Gül disgraced as a doper, everything she said written off as revenge. He went to km 15 with a cooler, took the blue-capped bottle, left the red one. He switched off his location. The dose, the humidity and fifteen kilometres were more than Gül's heart could take.",
    "On Monday morning Nur went to the federation alone, with two vials and her sister's phone. Ebru Kalkan went too, and gave a statement.",
  ],
  art: 'sea||day', credit: 'Ahırkapı, kilometre 15',
  motive: "You had the right man, but the wrong motive. The doping file was never opened; the case went ahead as 'coach negligence'.",
  weak: "You couldn't break Yılmaz's lies. His lawyer said 'the athlete was doping herself'. Gül's name stayed stained.",
  wrong: {
    kaan: "Kaan handed over the bottle, but it reached the table from Yılmaz's cooler. Their fight was real; it had nothing to do with her death. He was released two days later.",
    ebru: "Ebru was running the same race as Gül that morning; while the bottles were being moved she was at the start. Later she gave a statement: she had used Yılmaz's vials too.",
    ozan: "Ozan was ruthless about money, but he was live on air in Ataköy for the whole race. And he was the one who lost the most money when Gül died.",
    accident: "The case was closed as 'heart failure, suspected doping'. Gül was remembered as a doper. Yılmaz Koç started training a new athlete.",
  },
};
