// "Kar Fırtınası" (Whiteout): case data (Chapter 18, Palandöken).

export const META = { title: 'Whiteout', place: 'Palandöken, Erzurum', season: 2 };

export const CASE = {
  id: 18,
  fileNo: '2027/0116',
  owner: 'Doruk Ay',
  tagline: 'Ski instructor Doruk Ay was found in the snow after a blizzard. The hotel says he went night skiing. His skis never touched his feet.',
  briefing: [
    '16 January, 07:10. Palandöken, 400 metres below the Ejder top station. The blizzard blew all night.',
    'Doruk Ay, 31, head ski instructor at the Kristal Dağ Otel. The piste crew found him this morning in the snow, next to a snowmobile.',
    'The hotel says he went out night skiing in the storm and got lost. But his skis were still strapped into the snowmobile rack.',
  ],
  radio: 'Minus fourteen and I can\'t feel my fingers. You have the phone. Everyone up here wants to call it an accident and go back to the hotel. Give me a reason not to.',
  phone: 'Found in the inside pocket of his jacket, under the snow. 9% battery from the cold. Pattern lock; there\'s a finger smudge on the frosted glass.',
  pinHints: ['Pattern lock. The smudge on the glass draws a shape: the same thing Doruk named his dream school after.', 'A peak: start bottom-left, go up one, over to the top middle, then down the right side. 7-4-2-6-9.'],
  date: 'Saturday, 16 January', dateShort: 'Sat 16 Jan', clock: '08:05', battery: 9,
  rain: false, wifi: 'KristalDag_Staff', device: 'Nova 8',
  weather: { temp: '-14°', place: 'Palandöken, snow', city: 'Erzurum', now: 'Snow · Feels like -22°', desc: 'Blizzard easing towards morning', note: 'Last night 22:00 – 02:00: blizzard, wind 70 km/h, visibility under 20 metres. Cable cars closed at 17:00.' },
  map: { street: 'Ski Resort Road', water: 'Ejder Peak' },
  lock: [
    ['Seda ❤️ (6)', 'please just write something', '00:42'],
    ['Efe (2)', 'bro where are you', '23:20'],
    ['Kristal Ski School (9)', 'Hamit: snowmobile 1 isn\'t in the garage', '06:31'],
    ['Mum', 'Missed call', '07:50', 'phone'],
  ],
  question: 'Who is responsible for Doruk Ay\'s death?',
  room: 'Interview room · Palandöken Gendarmerie Station · 10:30',
  victim: {
    name: 'Doruk Ay', age: 31, job: 'Ski instructor, Kristal Dağ Otel',
    facts: [
      ['Address', 'Kristal Dağ Otel staff quarters, Palandöken'],
      ['Found', '16 January 07:10, 400 m below the Ejder top station'],
      ['His dream', 'His own school: "Zirve 3176 Ski School" (zirve means summit). Named after the height of Ejder Peak.'],
      ['Phone', 'Pattern lock. On the frosted glass, the trace of a bare finger: a broken line climbing from the bottom left to the top, then dropping to the bottom right.'],
    ],
    coroner: 'Time of death between 22:30 and 01:00. Cause: hypothermia. But there is a blow to the back of the head that a fall doesn\'t easily explain; he would have lost consciousness within a minute. He\'s wearing snow boots, not ski boots. His smartwatch is still on his wrist.',
    lockType: 'pattern',
    pin: '74269',
  },
  suspects: [
    { id: 'kaan', name: 'Kaan Bayraktar', role: 'Instructor at a rival ski school', note: 'Doruk reported him to the federation and his licence was suspended. Yesterday at noon they had a fight on the piste in front of everyone.', color: '#5B7CC9' },
    { id: 'necdet', name: 'Necdet Sarı', role: 'Owner of the Kristal Dağ Otel', note: 'Doruk was leaving at the end of the season to open his own school. Last night one of the hotel snowmobiles went out on Necdet\'s card.', color: '#7E6B4F' },
    { id: 'seda', name: 'Seda Koç', role: 'Receptionist, Doruk\'s girlfriend', note: 'She fought with Doruk in the evening. She was on the night shift and was the last to see him.', color: '#9B5D8C' },
    { id: 'efe', name: 'Efe Sarı', role: 'Owner\'s son, childhood friend', note: 'First to join the search party this morning. Says he never left the hotel last night.', color: '#C9961B' },
  ],
};

export const EVIDENCE = {
  kaan_threat:   { title: 'Kaan: "you\'ll pay for this"', time: '15 Jan 13:20', note: 'Written after the fight on the piste. Sounds like a threat, but proves nothing on its own.', app: 'Chat' },
  kaan_story:    { title: 'Kaan\'s story: Erzurum Airport', time: '15 Jan 22:44', note: 'Doruk\'s watch detected a fall at 22:47. Kaan was 25 km away in the arrivals hall.', app: 'Kare', alibi: 'kaan' },
  necdet_mail:   { title: 'Necdet: "we\'ll settle the penalty in court"', time: '13 Jan 18:12', note: 'Necdet was afraid Doruk would leave and take his clients.', app: 'Mail' },
  necdet_card:   { title: 'Necdet: "I left my card with Efe"', time: '15 Jan 21:40', note: 'Necdet spent the night at the hospital. His garage card was with his son Efe.', app: 'Chat', key: true, alibi: 'necdet' },
  seda_fight:    { title: 'Seda: "it\'s the mountain or me"', time: '15 Jan 20:03', note: 'They fought that evening. But Seda was on shift all night.', app: 'Chat' },
  seda_story:    { title: 'Seda\'s story: empty lobby', time: '15 Jan 22:46', note: 'Seda is at reception at 22:46. The armchairs by the fireplace are empty: Efe isn\'t there.', app: 'Kare', key: true, alibi: 'seda' },
  snow_log:      { title: 'Garage: no. 2 went out on N. SARI\'s card', time: '15 Jan 23:04', note: 'Snowmobile 1 (Doruk) left at 22:12 and never came back. Snowmobile 2 left at 22:21 on Necdet\'s card and returned at 23:04.', app: 'Mail', key: true },
  find_efe:      { title: 'Efe\'s location: Ejder top station', time: '15 Jan 22:41', note: 'Efe, who says he never left the hotel, is at the top of the mountain at 22:41. He stopped sharing at 22:51.', app: 'Find', key: true },
  deleted_meet:  { title: 'Deleted message: "ejder top station 22:30"', time: '15 Jan 22:03', note: 'Efe set up the meeting, then deleted the messages. They\'re still in the notification history.', app: 'Settings', key: true },
  fall_cancel:   { title: 'Watch: "I\'m OK" pressed, emergency call cancelled', time: '15 Jan 22:48', note: 'A fall was detected at 22:47. A minute later someone pressed "I\'m OK". Doruk was unconscious by then.', app: 'Settings', key: true },
  efe_alibi_msg: { title: 'Efe: "bro where are you"', time: '15 Jan 23:20', note: 'Snowmobile 2 was back in the garage at 23:04. Sixteen minutes later Efe writes as if he\'s worried.', app: 'Chat', key: true },
  loan_receipt:  { title: 'Receipt: 380,000 ₺ to Efe Sarı', time: '12 Oct 14:05', note: 'Doruk gave Efe almost everything he had saved for the school.', app: 'Mail', key: true },
  senet_photo:   { title: 'IOU: 380,000 ₺, due 15.01.2027', time: '12 Oct 14:20', note: 'Signed by Efe. Due date: the day Doruk died.', app: 'Gallery', key: true },
  efe_bet:       { title: 'Efe: "a couple of matches come in and i\'ll cover it all"', time: '28 Dec 23:12', note: 'The money went on betting.', app: 'Chat' },
  blur_sled:     { title: 'Night photo: snowmobile arriving at the top station', time: '15 Jan 22:39', note: 'There\'s a big "2" on the hood. Doruk\'s snowmobile was number 1.', app: 'Gallery', key: true },
  deadline_note: { title: 'Note: "efe 15 jan last day"', time: '14 Jan 23:30', note: '"If not, I tell Necdet." Efe\'s father was going to find out everything.', app: 'Notes' },
};

export const HINTS = [
  'It\'s a pattern lock. The victim\'s details describe the smudge on the glass: like a mountain peak.',
  'Read the ski school group in Chat. Who was where last night?',
  'The garage\'s automatic email says which snowmobile went out on whose card.',
  'Zoom into the night photo in the Gallery. There\'s a number on the hood.',
  'The stories in Kare show a place and a time underneath.',
  'The instructors shared their locations with each other for safety. Check the Find app.',
  'Efe\'s deleted messages are in the notification history. The same list has two notifications from Doruk\'s watch: Settings > Notifications.',
];

export const CHATS = [
  {
    id: 'seda', name: 'Seda ❤️', initials: 'S', color: '#9B5D8C', last: '06:40', unread: 6,
    status: 'last seen 07:58',
    days: [
      { day: '15 January', msgs: [
        ['them', 'did u think about the ankara thing', '19:40'],
        ['me', 'seda not now', '19:44'],
        ['them', 'its always not now', '19:44'],
        ['them', 'i cant do another winter on this mountain doruk. we go down to the city once a month', '19:46'],
        ['me', 'once the school opens everything changes i promise', '19:49'],
        ['them', 'open it with what money', '19:52'],
        ['them', 'you still havent got that money back have you', '19:52'],
        ['me', 'please stay out of it', '19:58'],
        ['them', 'its the mountain or me', '20:03', { ev: 'seda_fight' }],
        ['me', 'got something to do, half an hour. we\'ll talk when im back. dont be mad', '22:10'],
        ['them', 'on shift. lobby\'s dead, the storm is hammering the windows', '22:46'],
        ['them', 'efe\'s gone too, his dad called reception from the hospital 3 times', '22:47'],
        ['them', 'doruk where are you', '23:30'],
        ['me', 'Missed voice call', '23:31', { sys: true }],
        ['me', 'Missed voice call', '23:45', { sys: true }],
        ['them', 'the storm is really bad please come back', '23:58'],
        ['them', 'im not angry. forget ankara', '00:20'],
        ['them', 'please just write something', '00:42'],
      ]},
      { day: '16 January', msgs: [
        ['them', 'the team is going out. they\'ll find you', '06:39'],
        ['them', 'they will right', '06:40'],
      ]},
    ],
  },
  {
    id: 'efe', name: 'Efe', initials: 'E', color: '#C9961B', last: '23:21', unread: 2,
    status: 'last seen 07:44',
    days: [
      { day: '12 October', msgs: [
        ['them', 'thanks bro. you saved my life', '14:31'],
        ['them', 'ill pay it back by end of march i swear', '14:31'],
        ['me', 'im not telling your dad but this is the last time', '14:40'],
        ['them', 'between us bro 🙏', '14:41'],
      ]},
      { day: '28 December', msgs: [
        ['me', 'efe. 15 january. dont forget', '22:50'],
        ['them', 'i havent bro', '23:05'],
        ['them', 'a couple of matches come in and ill cover it all anyway', '23:12', { ev: 'efe_bet' }],
        ['me', 'matches??', '23:13'],
        ['me', 'you put that money on betting efe?', '23:13'],
        ['them', 'bro relax everyone bets', '23:20'],
        ['them', 'its not all gone yet', '23:21'],
      ]},
      { day: '15 January', msgs: [
        ['me', 'its the 15th efe', '18:30'],
        ['them', 'i know bro lets talk tonight', '18:52'],
        ['me', 'its tonight', '21:55'],
        ['them', 'This message was deleted', '22:01', { deleted: true }],
        ['them', 'This message was deleted', '22:03', { deleted: true }],
        ['me', 'ok', '22:05'],
        ['them', 'bro where are you', '23:20', { ev: 'efe_alibi_msg' }],
        ['them', 'seda keeps calling you, the whole hotel is asking about you', '23:20'],
        ['me', 'Missed voice call', '23:21', { sys: true }],
      ]},
    ],
  },
  {
    id: 'okul', name: 'Kristal Ski School', initials: 'KK', color: '#2E6F8E', last: '07:22', unread: 9, group: true,
    status: 'Necdet Abi, Hamit, Seda, Efe, You',
    days: [
      { day: '9 January', msgs: [
        ['Necdet Abi', 'Everyone keeps location sharing on while on the mountain. That\'s the rule. Use the Find app to see each other.', '09:12'],
        ['Efe', 'ok dad', '09:14'],
      ]},
      { day: '15 January', msgs: [
        ['Hamit', 'cable car closes at 5, storm coming. nobody goes up tonight', '16:55'],
        ['Necdet Abi', 'You heard him. Snowmobiles stay in the garage.', '17:02'],
        ['Necdet Abi', 'My wife\'s blood pressure is up, taking her to Atatürk University A&E. Efe is in charge of the hotel. I left my card with Efe at reception, he\'ll open the garage.', '21:40', { ev: 'necdet_card' }],
        ['Efe', 'ok dad dont worry 👍', '21:42'],
        ['Seda', 'get well soon necdet abi', '21:43'],
        ['Necdet Abi', 'Doctor came out, she\'s fine. We\'re here till morning. Efe pick up your phone son.', '23:05'],
      ]},
      { day: '16 January', msgs: [
        ['Hamit', 'snowcat goes up at 7', '06:30'],
        ['Hamit', 'snowmobile 1 isnt in the garage. who took it', '06:31'],
        ['Seda', 'doruk went out last night and didnt come back', '06:33'],
        ['Efe', 'im coming with the team', '06:35'],
        ['Hamit', 'found him. below the top station. call an ambulance', '07:12'],
        ['Necdet Abi', 'Oh God', '07:22'],
      ]},
    ],
  },
  {
    id: 'kaan', name: 'Kaan Bayraktar', initials: 'KB', color: '#5B7CC9', last: '22:52', unread: 1,
    status: 'last seen 01:15',
    days: [
      { day: '15 January', msgs: [
        ['them', 'it was you who reported me to the federation wasnt it', '12:58'],
        ['me', 'you were taking an unlicensed kids group down the red run kaan. someone was going to die', '13:02'],
        ['them', 'you humiliated me in front of everyone', '13:19'],
        ['them', 'youll pay for this', '13:20', { ev: 'kaan_threat' }],
        ['them', 'my sister\'s flying in tonight, im at the airport. we\'ll talk tomorrow', '20:30'],
        ['them', 'plane finally landed. 3 hours late. be at the cafeteria at 9 tomorrow, we talk like men', '22:52'],
      ]},
    ],
  },
  {
    id: 'anne', name: 'Mum', initials: 'M', color: '#B85B5B', last: '07:50', unread: 1,
    status: 'last seen 07:50',
    days: [
      { day: '15 January', msgs: [
        ['them', 'Son the news says a blizzard is hitting Palandöken don\'t you dare go outside', '21:15'],
        ['me', 'i wont mum dont worry. im in my room', '21:20'],
        ['them', 'Did you make up with Seda', '21:21'],
        ['me', 'we will mum 😊 go to bed', '21:24'],
      ]},
      { day: '16 January', msgs: [
        ['them', 'Son answer your phone', '07:50'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Mum', type: 'missed', time: '07:50', day: 'Today' },
  { name: 'Seda ❤️', type: 'missed', time: '00:40', day: 'Today' },
  { name: 'Seda ❤️', type: 'missed', time: '23:45', day: 'Yesterday' },
  { name: 'Seda ❤️', type: 'missed', time: '23:31', day: 'Yesterday' },
  { name: 'Efe', type: 'missed', time: '23:21', day: 'Yesterday' },
  { name: 'Mum', type: 'in', time: '21:10', day: 'Yesterday', dur: '4 min' },
  { name: 'Necdet Abi', type: 'in', time: '17:05', day: 'Yesterday', dur: '2 min' },
  { name: 'Kaan Bayraktar', type: 'missed', time: '13:05', day: 'Yesterday' },
];

export const MAILS = [
  {
    id: 'm1', from: 'Kristal Dağ Garage', addr: 'garaj@kristaldag.com.tr', subject: 'Night departure notice', time: '23:04', date: '15 Jan', unread: true, ev: 'snow_log',
    body: [
      'This notice is sent automatically to instructors for any snowmobile movement between 21:00 and 07:00.',
      'Snowmobile 1 · card: D. AY · out 22:12 · back: —',
      'Snowmobile 2 · card: N. SARI · out 22:21 · back 23:04',
      'Snowmobile 3 · in garage',
    ],
  },
  {
    id: 'm2', from: 'Necdet Sarı', addr: 'necdet@kristaldag.com.tr', subject: 'Re: End of season', time: '18:12', date: '13 Jan', unread: false, ev: 'necdet_mail',
    body: [
      'Doruk,',
      'Your contract runs to the end of the season. If you want to open your own school, open it, nobody will stop you. But if you take my hotel\'s clients, we\'ll settle the penalty clause in court.',
      'This hotel has fed you for years. You and Efe grew up like brothers. Think about that too.',
      'Necdet Sarı',
    ],
    quote: 'On 13 Jan 11:02 Doruk Ay wrote:\nNecdet abi, I\'m leaving at the end of the season. I\'m opening my own school. I wanted to tell you face to face but never got the chance.',
  },
  {
    id: 'm3', from: 'Bankam', addr: 'dekont@bankam.com.tr', subject: 'Your transfer receipt', time: '14:05', date: '12 Oct', unread: false, ev: 'loan_receipt',
    body: [
      'Dear Doruk Ay,',
      'A transfer of 380,000.00 TL has been made from your account to EFE SARI.',
      'Reference: loan - end of march',
      'Remaining balance: 32,418.60 TL',
    ],
  },
  {
    id: 'm4', from: 'Turkish Ski Federation', addr: 'disiplin@tkf.org.tr', subject: 'Regarding your complaint', time: '10:30', date: '9 Jan', unread: false,
    body: [
      'Your complaint regarding Kaan Bayraktar has been reviewed. The instructor\'s licence has been suspended for the duration of the investigation.',
      'The identity of the complainant is kept confidential.',
    ],
  },
];

export const SMS = [
  { from: 'AFAD', text: 'ERZURUM: Severe blizzard expected at Palandöken from 15 Jan 20:00 to 16 Jan 04:00. Do not go outside unless necessary.', time: '15 Jan' },
  { from: 'Bankam', text: 'Card payment of 640.00 TL: PALANDOKEN SPOR MAGAZA', time: '11 Jan' },
  { from: 'Turkcell', text: 'You have 2 GB of data left in your plan.', time: '14 Jan' },
];

export const NOTES = [
  { id: 'n1', title: 'zirve 3176', date: '14 Jan 23:30', ev: 'deadline_note', body: '- licence application in february\n- savings: 412,000 (incl. the 380 with efe)\n- efe 15 jan last day. if not i tell necdet. no other way\n- rent 6 snowmobiles, 2 hours of snowcat\n- talk to seda about ankara. actually talk' },
  { id: 'n2', title: 'red run', date: '8 Jan', body: 'kaan took an unlicensed group out again. 5 kids, 7-8 years old, down the red run\nwrite to the federation. even if they say no names, write' },
  { id: 'n3', title: 'kids group', date: '3 Jan', body: 'ayaz: snowplough ok, not parallel yet\nelif: scared, slow\nberk: too fast. way too fast.' },
];

export const PHOTOS = [
  { id: 'p_sled', art: 'blur|light approaching · "2" on the hood|night|#C9961B', date: '15 Jan 2027', time: '22:39', file: 'IMG_20270115_223951.jpg', cam: 'Rear camera · Night mode', size: '1.8 MB', loc: 'Ejder Top Station, Palandöken', ev: 'blur_sled' },
  { id: 'p_station', art: 'mountain|EJDER TOP STATION · 3,100 m|snow', date: '15 Jan 2027', time: '22:33', file: 'IMG_20270115_223310.jpg', cam: 'Rear camera · Night mode', size: '2.0 MB', loc: 'Ejder Top Station, Palandöken' },
  { id: 'p_lodge', art: 'snowlodge|KRİSTAL DAĞ OTEL', date: '15 Jan 2027', time: '16:48', file: 'IMG_20270115_164802.jpg', cam: 'Rear camera', size: '3.1 MB', loc: 'Kristal Dağ Otel, Palandöken' },
  { id: 'p_kids', art: 'mountain|kids group · ayaz, elif, berk|day', date: '13 Jan 2027', time: '11:20', file: 'IMG_20270113_112044.jpg', cam: 'Rear camera', size: '3.4 MB', loc: 'Palandöken, blue run' },
  { id: 'p_plan', art: 'map|ZİRVE 3176 SKI SCHOOL · site plan', date: '10 Jan 2027', time: '22:15', file: 'IMG_20270110_221530.jpg', cam: 'Rear camera', size: '2.2 MB', loc: 'Palandöken' },
  { id: 'p_seda', art: 'portrait|seda · first snow|dusk|#9B5D8C', date: '2 Dec 2026', time: '17:05', file: 'IMG_20261202_170512.jpg', cam: 'Rear camera · Portrait', size: '2.8 MB', loc: 'Palandöken' },
  { id: 'p_senet', art: 'doc|IOU · 380,000 ₺ · due 15.01.2027 · Efe Sarı', date: '12 Oct 2026', time: '14:20', file: 'IMG_20261012_142003.jpg', cam: 'Rear camera · Document', size: '1.6 MB', loc: 'Kristal Dağ Otel', ev: 'senet_photo' },
  { id: 'p_univ', art: 'portrait|2011 Universiade · Erzurum|day|#C0392B', date: '29 Jan 2011', time: '12:02', file: 'universiade_2011.jpg', cam: 'Scanned print', size: '0.9 MB', loc: 'Palandöken' },
];

export const CONTACTS = [['Mum', '#B85B5B'], ['Seda ❤️', '#9B5D8C'], ['Efe', '#C9961B'], ['Necdet Abi', '#7E6B4F'], ['Hamit Snowcat', '#2E6F8E'], ['Kaan Bayraktar', '#5B7CC9']];

export const KARE = {
  me: { user: 'doruk.ay', name: 'Doruk Ay', bio: 'Palandöken · ski instructor 🎿\nzirve 3176 coming soon', posts: 64, followers: '1,208', following: 301 },
  stories: [
    { user: 'seda.koc', color: '#9B5D8C', art: 'room|lobby · nobody by the fire|night', time: '9 h', caption: 'night shift + blizzard 🥶 not a soul', meta: 'Kristal Dağ Otel · 22:46', ev: 'seda_story' },
    { user: 'kaan.bayraktar', color: '#5B7CC9', art: 'street|ERZURUM AIRPORT · ARRIVALS|night|#5B7CC9', time: '9 h', caption: 'flight 3 hours late. still waiting ❄️✈️', meta: 'Erzurum Airport · 22:44', ev: 'kaan_story' },
    { user: 'efesari', color: '#C9961B', art: 'party|MATCH NIGHT|night', time: '10 h', caption: 'match night in the lobby 🔥', meta: 'Kristal Dağ Otel · 21:50' },
  ],
  feed: [
    { user: 'doruk.ay', color: '#2E6F8E', art: 'map|ZİRVE 3176 · coming soon', loc: 'Palandöken', likes: '342', caption: 'three years of saving. one more winter. then it\'s our school ⛷️', time: '6 days ago', comments: [['seda.koc', '❤️'], ['efesari', 'my brotherrr 🔥🔥']] },
    { user: 'kristaldagotel', color: '#7E6B4F', art: 'snowlodge|KRİSTAL DAĞ OTEL', loc: 'Palandöken', likes: '1,022', caption: 'Best snow of the season. Our ski school and head instructor Doruk Ay are waiting for you.', time: '2 weeks ago', comments: [['doruk.ay', '🙏']] },
    { user: 'kaan.bayraktar', color: '#5B7CC9', art: 'mountain|RED RUN|day', loc: 'Palandöken', likes: '87', caption: 'the mountain belongs to everyone. a licence is just paper.', time: '1 week ago', comments: [] },
  ],
  myGrid: ['mountain||day', 'snowlodge|KRİSTAL DAĞ', 'map|ZİRVE 3176', 'portrait||dusk|#9B5D8C', 'mountain||snow', 'group|kids group|day'],
};

export const FIND = [
  { name: 'Efe Sarı', color: '#C9961B', place: 'Ejder Top Station, Palandöken', time: 'Last seen 22:41', status: 'Stopped sharing at 22:51', x: 0.28, y: 0.24, ev: 'find_efe' },
  { name: 'Seda Koç', color: '#9B5D8C', place: 'Kristal Dağ Otel', time: 'Now', status: 'Sharing', x: 0.66, y: 0.7 },
  { name: 'Hamit', color: '#2E6F8E', place: 'Below Ejder Top Station', time: 'Now', status: 'Sharing', x: 0.34, y: 0.34 },
];

export const NOTIF_HISTORY = [
  { app: 'Chat', who: 'Seda ❤️', text: 'they will right', time: '06:40' },
  { app: 'Chat', who: 'Seda ❤️', text: 'please just write something', time: '00:42' },
  { app: 'Chat', who: 'Efe', text: 'bro where are you', time: '23:20' },
  { app: 'Chat', who: 'Kristal Ski School', text: 'Necdet Abi: Doctor came out, she\'s fine…', time: '23:05' },
  { app: 'Chat', who: 'Kaan Bayraktar', text: 'plane finally landed. 3 hours late…', time: '22:52' },
  { app: 'Watch', who: 'Fall detection', text: '"I\'m OK" selected. Emergency call cancelled.', time: '22:48', key: true, ev: 'fall_cancel' },
  { app: 'Watch', who: 'Fall detection', text: 'A hard fall was detected. If you don\'t respond within 60 seconds, your emergency contact (Seda ❤️) will be called.', time: '22:47', key: true, ev: 'fall_cancel' },
  { app: 'Kare', who: 'seda.koc', text: 'shared a story', time: '22:46' },
  { app: 'Chat', who: 'Efe', text: 'ejder top station 22:30. nobody sees us, dont tell seda either', time: '22:03', key: true, ev: 'deleted_meet' },
  { app: 'Chat', who: 'Efe', text: 'bro please dont tell my dad. im bringing part of it tonight', time: '22:01', key: true, ev: 'deleted_meet' },
  { app: 'Chat', who: 'Kristal Ski School', text: 'Necdet Abi: My wife\'s blood pressure is up…', time: '21:40' },
  { app: 'Chat', who: 'Kaan Bayraktar', text: 'youll pay for this', time: '13:20' },
];

export const PAIRS = [
  [['blur_sled', 'snow_log'], 'The snowmobile arriving at the top station is number 2: the one that went out on Necdet Sarı\'s card.'],
  [['necdet_card', 'snow_log'], 'Necdet was at the hospital and his card was with Efe. Efe drove number 2.'],
  [['find_efe', 'efe_alibi_msg'], 'Efe is at the top station at 22:41. At 23:20 he writes "bro where are you".'],
  [['fall_cancel', 'deleted_meet'], 'A minute after Doruk fell, someone pressed "I\'m OK". Efe was the one who set up the meeting.'],
  [['kaan_story', 'kaan_threat'], 'Kaan threatened him, but at 22:44 he was at the airport.'],
];

export const TIMELINE = [
  ['15 Jan 22:30', 'Coroner: time of death 22:30 – 01:00', true],
  ['16 Jan 07:10', 'The piste crew finds Doruk', false],
];

export const TIPS = {
  p_sled: 'A shaky night-mode shot. Look at the number on the hood. Double-tap to zoom in.',
  p_senet: 'Look at the due date.',
  notif: '22:01 and 22:03: Efe\'s two deleted messages. Also look at the "Watch" notifications at 22:47 and 22:48.',
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 40, title: 'News', text: 'Overnight blizzard at Palandöken: flights into Erzurum Airport landed up to 3 hours late.' },
  { id: 'efe1', kind: 'msg', chat: 'efe', after: 100, texts: ['do you have the phone', 'this is efe, doruk\'s best friend', 'there\'s private hotel stuff on his phone. my dad\'s just worried 🙏'] },
  { id: 'seda1', kind: 'msg', chat: 'seda', read: 'seda', after: 160, texts: ['are you the ones who opened his phone', 'he told me half an hour', 'who was he meeting in that storm'] },
  { id: 'r_alibi', kind: 'radio', ev: 'kaan_story', text: 'Airport cameras have Kaan Bayraktar in the arrivals hall from 22:15 to 23:05. Foul mouth, but he wasn\'t on the mountain.' },
  { id: 'r_fall', kind: 'radio', ev: 'fall_cancel', text: 'The coroner confirms it: after that blow Doruk couldn\'t have stayed conscious for even a minute. He didn\'t press "I\'m OK". Someone was with him.' },
  { id: 'efe2', kind: 'msg', chat: 'efe', ev: 'find_efe', texts: ['location? thats an old reading', 'i never left the hotel last night', 'do i need a lawyer now or what'] },
];

export const ACCUSE = {
  who: [
    { id: 'kaan', label: 'Kaan Bayraktar' },
    { id: 'necdet', label: 'Necdet Sarı' },
    { id: 'seda', label: 'Seda Koç' },
    { id: 'efe', label: 'Efe Sarı' },
    { id: 'accident', label: 'Nobody, an accident in the storm' },
  ],
  why: [
    { id: 'grudge', label: 'The licence complaint and the fight on the piste' },
    { id: 'contract', label: 'Leaving for a rival school' },
    { id: 'jealousy', label: 'Hurt feelings, a fight about leaving' },
    { id: 'debt', label: 'A debt lost to gambling, now called in' },
  ],
  answer: { who: 'efe', why: 'debt' },
  claims: [
    { text: 'I was at the hotel all night. Watched the match by the fireplace in the lobby, I even posted a story. Seda must have seen me.', ok: ['seda_story', 'find_efe'], reply: 'Maybe I went up to my room for a bit... There\'s no signal on that mountain, locations go crazy.' },
    { text: 'The snowmobile went out on my father\'s card. I didn\'t ride it. Ask my father.', ok: ['necdet_card'], reply: 'He left the card with me, yes. I went out to check the garage. That\'s all.' },
    { text: 'There was no money between me and Doruk. We were like brothers. Brothers don\'t do debts.', ok: ['loan_receipt', 'senet_photo', 'efe_bet'], reply: 'Fine. I borrowed money. I was going to pay it back. A couple of matches and I\'d have paid it all.' },
    { text: 'I never saw Doruk that night. He went up alone in the storm and fell. It was an accident.', ok: ['fall_cancel', 'deleted_meet'], reply: '...His watch started buzzing. It had Seda\'s name on the screen, sixty seconds, counting down. I pressed it. If I hadn\'t pressed it... I left him there.' },
  ],
};

export const ENDING = {
  title: 'Efe Sarı was taken into custody at 11:20.',
  paras: [
    'At first he just stared at the wall. Then his father came in and sat across from him. Efe started crying and told them everything.',
    'He had lost the 380,000 on betting sites in three months. He called Doruk up to the top station saying he was bringing part of the money. He had nothing. When Doruk said again that he\'d tell his father in the morning, they argued; Efe shoved him, and Doruk\'s head hit the station\'s iron railing.',
    'The watch buzzed. Seda\'s name was on the screen, and a countdown. Efe pressed "I\'m OK", turned off his location, and rode back down on the snowmobile he\'d taken out on his father\'s card. At 23:20 he wrote "bro where are you".',
    'Zirve 3176 Ski School never opened. Seda left Erzurum in February. Before she went, she had Doruk\'s skis hung at the hotel entrance, where everyone would see them.',
  ],
  art: 'mountain|ZİRVE 3176|dusk', credit: 'Ejder Peak · 3,176 m',
  motive: 'You were right to suspect Efe, but you got the motive wrong. The lawyer his father hired used that at the first hearing.',
  weak: 'You couldn\'t break the lies in Efe\'s statement. His father\'s lawyer had him out before noon.',
  wrong: {
    kaan: 'Kaan was taken into custody. But airport cameras showed him in the arrivals hall from 22:15 to 23:05, waiting for his sister. His anger was real; he wasn\'t on the mountain.',
    necdet: 'Necdet Sarı spent the whole night at Atatürk University Hospital with his wife. In his first statement he said who he\'d left his card with. After that, he said nothing more.',
    seda: 'Seda was at reception all night; she was the one who photographed the empty lobby at 22:46. She was also the emergency contact on Doruk\'s watch. That call never came.',
    accident: 'The file was closed as a storm accident. The next winter, Efe took over the hotel\'s ski school.',
  },
};
