// "Sisli Yayla" (Mist on the Plateau): Season 2, chapter 13. Case data.

export const META = { title: 'Mist on the Plateau', place: 'Ayder, Rize', season: 2 };

export const CASE = {
  id: 13,
  fileNo: '2027/0320',
  owner: 'Melis Aksoy',
  tagline: "Melis Aksoy walked into the fog with her guide. Only her dog came back.",
  briefing: [
    "The dog came back to the plateau alone at 18:10. Its front paw was bleeding. It barked at the guesthouse door until morning.",
    "Ayder, 20 March, 07:30. The search team found Melis Aksoy (31) on the Huser trail, at the foot of the rocks on the north slope. Her phone was in her jacket pocket.",
    "According to her guide, Serkan Doğru, they lost each other in the fog and Melis left the trail after her dog. The gendarmerie says \"mountain accident\". The dog growls whenever it sees Serkan.",
  ],
  radio: "The fog still hasn't lifted, I can't see my own hand up here. The guide's story is neat. Too neat. Look at the phone and tell me what happened on that slope.",
  phone: "Found in the inside pocket of her jacket. The cold has drained it to 9%. Locked with a password word.",
  pinHints: ["Ceren says \"the thing she loved most in the world\". Who was with Melis? Look at the tag on the collar.", "Her dog's name: Poyraz. Password: poyraz."],
  date: 'Saturday, 20 March', dateShort: 'Sat 20 Mar', clock: '10:40', battery: 9,
  rain: false, wifi: 'UzunPansiyon', device: 'Nova 8',
  weather: { temp: '3°', place: 'Ayder, fog', city: 'Ayder', now: 'Dense fog · Feels like -1°', desc: 'Fog may lift in the afternoon', note: 'Dense fog from 15:00 yesterday, visibility 5–10 metres. Patches of snow higher up.' },
  map: { street: 'Huser trail', water: 'Fırtına Stream' },
  lock: [
    ['Ceren 🐻 (9)', 'melis where are you please write something', '08:02'],
    ['Vet Can', "Poyraz's vaccination reminder: 25 March", '09:00', 'sms'],
    ['Serkan · Guide (2)', 'Melis Hanım where are you?? can you hear me', '16:05'],
    ['AFAD', 'Dense fog in and around Ayder. Do not go up to the plateaus.', '14:48', 'sms'],
  ],
  question: "Who is responsible for Melis Aksoy's death?",
  room: 'Interview room · Çamlıhemşin Gendarmerie · 15:30',
  victim: {
    name: 'Melis Aksoy', age: 31, job: 'Graphic designer, host of the "Trail Sounds" podcast',
    facts: [
      ['Found', '20 March 07:30, Huser trail, at the foot of the north slope rocks'],
      ['With her', 'Her dog. It came back to the plateau alone at night. Its brass collar tag is engraved with a name and a phone number.'],
      ['Tag', '"POYRAZ · if you find me call my owner: 0544 318 22 61"'],
      ["Her sister Ceren's statement", '"Her phone password wasn\'t numbers, it was a word. The name of the thing she loved most in the world."'],
    ],
    reportTitle: "Coroner's preliminary report",
    coroner: "Time of death between 15:30 and 17:00. Fall from height. Clenched in her right palm: a red zip pull with the letters \"KR\". Red fleece fibres under her fingernails. Melis's jacket is blue.",
    pin: 'poyraz', lockType: 'word',
  },
  suspects: [
    { id: 'ufuk', name: 'Ufuk Demirtaş', role: 'Ex-boyfriend', note: 'Turned up in Ayder uninvited. That morning he wrote "i don\'t care if something happens to you".', color: '#5B7CC9' },
    { id: 'gulsum', name: 'Gülsüm Doğru', role: "Guesthouse owner's daughter, Serkan's wife", note: 'Texted Melis "stay away from my husband". Saw her as a woman going up the mountain with her husband.', color: '#9B5D8C' },
    { id: 'esra', name: 'Esra Uzun', role: "Gülsüm's sister-in-law, hairdresser", note: "May be in a photo Melis took. Says she didn't go up to the plateaus at all that week.", color: '#C9961B' },
    { id: 'serkan', name: 'Serkan Doğru', role: 'Mountain guide, Kaçkar Rehberlik', note: 'The last person to walk into the fog with Melis. Says they lost each other at 15:20 and he stayed on the trail looking for her. Called the gendarmerie at 16:40.', color: '#C0392B' },
  ],
};

export const EVIDENCE = {
  melis_saw:      { title: 'Melis: "saw our guide with a woman, isn\'t he married"', time: '18 Mar 19:10', note: 'Melis saw something at Kavrun and told her sister.', app: 'Chat', key: true },
  hut_photo:      { title: 'The hut across at Kavrun: red jacket, yellow beret', time: '18 Mar 16:20', note: 'The winter plateau is empty. Two people outside the hut: one in a guide\'s jacket, the other in a yellow beret.', app: 'Gallery', key: true },
  serkan_knew:    { title: 'Serkan: "Did you go up to Kavrun today?"', time: '18 Mar 21:30', note: 'He knew Melis had been to Kavrun. Melis replied "didn\'t see anyone 😉".', app: 'Chat', key: true },
  esra_beret:     { title: "Esra's post: yellow beret", time: '6 Mar 13:40', note: "The same yellow beret. Serkan left a heart under it.", app: 'Kare', key: true },
  jacket_post:    { title: 'Kaçkar Rehberlik: new season jackets, "KR"', time: '1 Mar 10:00', note: 'Red jackets with a KR logo on the zip. Only issued to guides.', app: 'Kare', key: true },
  voice_fog:      { title: 'Recording 15:33: "isn\'t the trail back to the right?"', time: '19 Mar 15:33', note: 'Thirteen minutes after he says they split up, Serkan is still with Melis, leading her north, off the trail.', app: 'Voice Recorder', key: true },
  serkan_find:    { title: "Serkan's location: Huser north slope, 15:41", time: '19 Mar 15:41', note: '400 metres off the trail. He stopped sharing at 15:44.', app: 'Find', key: true },
  last_photo:     { title: 'Last photo 15:38: "NORTH SLOPE · KEEP OUT"', time: '19 Mar 15:38', note: 'Melis took it passing the warning sign. Not on her own, but following her guide.', app: 'Gallery' },
  serkan_staged:  { title: 'Serkan, 16:05: "where are you?? can you hear me"', time: '19 Mar 16:05', note: 'Written 20 minutes after he switched off location sharing. He calls the gendarmerie at 16:40.', app: 'Chat' },
  ufuk_fight:     { title: 'Ufuk: "i don\'t care if something happens to you anymore"', time: '19 Mar 12:07', note: 'Hurt and angry. But where was he that afternoon?', app: 'Chat' },
  ufuk_story:     { title: "Ufuk's story: Ayder Hot Springs, 15:32", time: '19 Mar 15:32', note: 'While Melis was on the slope, Ufuk was down at the hot springs. Two hours from Huser.', app: 'Kare', alibi: 'ufuk' },
  gulsum_msg:     { title: 'Gülsüm: "women who go up the mountain with my husband always start like this"', time: '17 Mar 22:15', note: 'Gülsüm suspected the wrong woman.', app: 'Chat' },
  route_plan:     { title: 'Note: "main trail, turn back if there\'s fog"', time: '19 Mar 12:30', note: "Melis never planned to go onto the north slope.", app: 'Notes' },
};

export const HINTS = [
  "The password is a word. Ceren says \"the thing she loved most\". What does the tag say?",
  "Serkan says they split up at 15:20. Check the time of the recording in Voice Recorder.",
  "As a guide, Serkan shared his location with clients. Check Find.",
  "Melis went up to Kavrun the day before. What did she tell her sister, and what did she photograph?",
  "You'll see the yellow beret from the Kavrun photo on Kare too. Read the comments underneath.",
  "Coroner's report: a zip pull in her palm. What does KR stand for? Look at the posts on Kare.",
  "How did Serkan know about Kavrun? What did he write to Melis on the evening of 18 March?",
];

export const CHATS = [
  {
    id: 'ceren', name: 'Ceren 🐻', initials: 'C', color: '#E07A5F', last: '08:02', unread: 9,
    status: 'last seen 08:03',
    days: [
      { day: '18 March', msgs: [
        ['me', 'went up to kavrun today on my own, totally empty snow everywhere 😍', '19:08'],
        ['me', "gotta tell you something 🙈 saw our guide up there, outside one of the old huts with a woman", '19:10', { ev: 'melis_saw' }],
        ['me', "isn't he married? his wife cooks at the guesthouse", '19:10'],
        ['them', "melis stay out of it 😂 you're on holiday", '19:22'],
        ['me', "obviously. but i'm going up the mountain with him tomorrow, gonna be weird", '19:23'],
        ['them', "isn't there another guide", '19:24'],
        ['me', "nope only him in winter", '19:25'],
      ]},
      { day: '19 March', msgs: [
        ['me', "heading out. huser trail. if the fog comes in i'll turn back promise 🤞", '12:40'],
        ['them', "don't let poyraz eat snow 😂", '12:44'],
        ['them', 'melis', '18:30'],
        ['them', 'the guesthouse called. poyraz came back on his own', '18:31'],
        ['them', 'melis pick up', '18:32'],
        ['them', 'the gendarmerie are searching', '19:40'],
      ]},
      { day: '20 March', msgs: [
        ['them', "haven't slept", '05:10'],
        ['them', "getting the first flight to trabzon", '06:15'],
        ['them', 'melis where are you please write something', '08:02'],
      ]},
    ],
  },
  {
    id: 'serkan', name: 'Serkan · Guide', initials: 'S', color: '#C0392B', last: '16:30', unread: 2,
    status: 'last seen 10:12',
    days: [
      { day: '17 March', msgs: [
        ['me', "hi, this is melis. got your number from the guesthouse. looking for a guide for the huser trail on friday, with my dog", '18:02'],
        ['them', 'Hello Melis Hanım. Friday 13:00 works. The dog is fine, lead required.', '18:20'],
      ]},
      { day: '18 March', msgs: [
        ['them', "Melis Hanım, did you go up to Kavrun today? The winter plateau is dangerous, don't go alone 🙂", '21:30', { ev: 'serkan_knew' }],
        ['me', "i did :) don't worry, didn't see anyone 😉", '21:41'],
        ['them', 'Good. Tomorrow 13:00.', '21:43'],
      ]},
      { day: '19 March', msgs: [
        ['them', "Outside the guesthouse. I've shared my location, if there's fog you can find me here 🙂", '12:50'],
        ['them', 'Melis Hanım where are you?? can you hear me', '16:05', { ev: 'serkan_staged' }],
        ['them', 'please give me a sign', '16:30'],
      ]},
    ],
  },
  {
    id: 'ufuk', name: 'Ufuk', initials: 'U', color: '#5B7CC9', last: '12:07', unread: 0,
    status: 'last seen 09:10',
    days: [
      { day: '19 March', msgs: [
        ['them', "i'm in ayder", '11:50'],
        ['them', 'we need to talk melis', '11:50'],
        ['me', "i didn't invite you ufuk. please just go home", '11:58'],
        ['them', "fine. i'm at the hot springs till evening, come if you want", '12:05'],
        ['them', "i don't care if something happens to you anymore anyway", '12:07', { ev: 'ufuk_fight' }],
      ]},
    ],
  },
  {
    id: 'pansiyon', name: 'Uzun Guesthouse 🏔', initials: 'UP', color: '#4E8A3E', last: '18:40', unread: 0, group: true,
    status: 'Temel Uzun, Gülsüm, guests, You',
    days: [
      { day: '19 March', msgs: [
        ['Temel Uzun', 'The fog is in. Guests on the mountain please come back.', '15:02'],
        ['Gülsüm', 'dinner at 19:30, we have anchovies', '15:40'],
        ['Gülsüm', "the dog came back on its own. its paw is bleeding. it's melis hanım's dog", '18:10'],
        ['Temel Uzun', 'The gendarmerie have started a search. Serkan is with them.', '18:40'],
      ]},
    ],
  },
  {
    id: 'gulsum', name: 'Gülsüm (guesthouse)', initials: 'G', color: '#9B5D8C', last: '22:20', unread: 0,
    status: 'last seen 07:50',
    days: [
      { day: '17 March', msgs: [
        ['them', "melis hanım i hear you're going up the mountain with my husband", '22:12'],
        ['them', 'women who go up the mountain with my husband always start like this. stay away.', '22:15', { ev: 'gulsum_msg' }],
        ['me', "you've got it wrong gülsüm hanım, i'm just a client. i'm going hiking with my dog", '22:20'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Ceren 🐻', type: 'missed', time: '08:04', day: 'Today' },
  { name: 'Ceren 🐻', type: 'missed', time: '06:16', day: 'Today' },
  { name: 'Ceren 🐻', type: 'missed', time: '18:33', day: 'Yesterday' },
  { name: 'Serkan · Guide', type: 'missed', time: '16:07', day: 'Yesterday' },
  { name: 'Ufuk', type: 'missed', time: '11:52', day: 'Yesterday' },
  { name: 'Uzun Guesthouse', type: 'out', time: '17:10', day: '17 Mar', dur: '3 min' },
];

export const MAILS = [
  {
    id: 'm1', from: 'Trail Sounds', addr: 'yayin@patikasesleri.com', subject: 'Episode 24 · Kaçkar draft', time: '22:10', date: '18 Mar', unread: false,
    body: [
      'Melis,',
      "If you send the recordings for the Kaçkar episode by Friday evening, we'll put it out on Monday. Did you get any sound at Kavrun? A windy intro would be good.",
      'Mehmet · editing',
    ],
  },
  {
    id: 'm2', from: 'Uzun Guesthouse', addr: 'rezervasyon@uzunpansiyon.com', subject: 'Booking confirmation', time: '17:20', date: '15 Mar', unread: false,
    body: ['Dear Melis Aksoy, your booking for 1 person + 1 dog from 17 to 21 March is confirmed. For guiding, you can call our son-in-law, Serkan Doğru.', 'Temel Uzun'],
  },
  {
    id: 'm3', from: 'Pegasus', addr: 'bilet@flypgs.com', subject: 'Your flight: Trabzon → Istanbul', time: '09:00', date: '14 Mar', unread: false,
    body: ['21 March 2027 · 18:45 · TZX → SAW. Pet: 1 (hold).'],
  },
];

export const SMS = [
  { from: 'AFAD', text: 'Dense fog in and around Ayder. Do not go up to the plateaus.', time: '19 Mar 14:48' },
  { from: 'Vet Can', text: "Poyraz's vaccination reminder: 25 March.", time: '20 Mar 09:00' },
  { from: 'Bank', text: 'A payment of 1,800.00 TL was made with your card. KACKAR REHBERLIK', time: '19 Mar 12:52' },
];

export const NOTES = [
  { id: 'n1', title: 'huser route', date: '19 Mar 12:30', ev: 'route_plan',
    body: "ayder → gito → huser\nMAIN TRAIL. guide: serkan\n13:00 – 18:00\nturn back if fog (promised ceren)\nNO north slope, there's a sign\npoyraz on lead" },
  { id: 'n2', title: 'podcast · kaçkar', date: '18 Mar 20:15', body: 'intro: kavrun wind\nepisode: fog and the dog\nquestion: why are people more honest on a mountain?' },
  { id: 'n3', title: 'poyraz', date: '2 Jan', body: 'food: 300 g morning and evening\nvaccine 25 march\nnew tag ✓' },
];

export const PHOTOS = [
  { id: 'p_sign', art: 'sign|NORTH SLOPE · KEEP OUT|snow', date: '19 Mar 2027', time: '15:38', file: 'IMG_20270319_153811.jpg', cam: 'Rear camera', size: '1.9 MB', loc: 'Huser trail, north slope', ev: 'last_photo' },
  { id: 'p_gito', art: 'forest|GİTO ↑ · HUSER ↑|snow', date: '19 Mar 2027', time: '14:10', file: 'IMG_20270319_141002.jpg', cam: 'Rear camera', size: '2.6 MB', loc: 'Gito plateau trail' },
  { id: 'p_hut', art: 'blur|kavrun · hut across|snow|#C0392B', date: '18 Mar 2027', time: '16:20', file: 'IMG_20270318_162004.jpg', cam: 'Rear camera · 5x zoom', size: '2.2 MB', loc: 'Kavrun plateau', ev: 'hut_photo' },
  { id: 'p_hut2', art: 'portrait|red jacket · yellow beret|snow|#E0B020', date: '18 Mar 2027', time: '16:21', file: 'IMG_20270318_162109.jpg', cam: 'Rear camera · 10x zoom', size: '1.7 MB', loc: 'Kavrun plateau', ev: 'hut_photo' },
  { id: 'p_kavrun', art: 'mountain|KAVRUN|snow', date: '18 Mar 2027', time: '16:02', file: 'IMG_20270318_160200.jpg', cam: 'Rear camera', size: '3.4 MB', loc: 'Kavrun plateau' },
  { id: 'p_poyraz', art: 'portrait|with poyraz|day|#8A6A3A', date: '17 Mar 2027', time: '17:45', file: 'IMG_20270317_174500.jpg', cam: 'Front camera', size: '2.8 MB', loc: 'Ayder' },
  { id: 'p_ayder', art: 'mountain|AYDER|dusk', date: '17 Mar 2027', time: '18:30', file: 'IMG_20270317_183002.jpg', cam: 'Rear camera', size: '3.1 MB', loc: 'Ayder' },
];

export const CONTACTS = [['Ceren 🐻', '#E07A5F'], ['Serkan · Guide', '#C0392B'], ['Ufuk', '#5B7CC9'], ['Gülsüm (guesthouse)', '#9B5D8C'], ['Uzun Guesthouse', '#4E8A3E'], ['Vet Can', '#3F8F7A']];

export const KARE = {
  me: { user: 'melis.patika', name: 'Melis Aksoy', bio: "trail sounds 🎙 · poyraz's human\nwalk slow, listen hard", posts: 233, followers: '9,870', following: 512 },
  stories: [
    { user: 'ufuk.dmrts', color: '#5B7CC9', art: 'pool|AYDER HOT SPRINGS|dusk', time: '19 h', caption: 'hot springs alone. it\'ll do', meta: 'Ayder Hot Springs · 15:32', ev: 'ufuk_story' },
    { user: 'uzunpansiyon', color: '#4E8A3E', art: 'building|UZUN PANSİYON|snow', time: '16 h', caption: 'a foggy evening, a hot soup', meta: 'Ayder · 18:20' },
    { user: 'melis.patika', color: '#2E6F73', art: 'mountain|KAVRUN|snow', time: '1 d', caption: 'in winter, kavrun belongs to no one', meta: 'Kavrun plateau · 16:05' },
  ],
  feed: [
    { user: 'kackarrehberlik', color: '#C0392B', art: 'group|KAÇKAR REHBERLİK · KR|snow|#C0392B', loc: 'Ayder', likes: '341', caption: 'new season jackets are in 🔴 KR on the zip, our four guides inside them. spot us from a distance on the mountain.', time: '1 March', ev: 'jacket_post', comments: [['serkan.kackar', 'red suits us 💪'], ['melis.patika', 'good idea for foggy days']] },
    { user: 'esra.uzun', color: '#C9961B', art: 'portrait|yellow beret|day|#E0B020', loc: 'Pazar, Rize', likes: '96', caption: 'love my new beret 💛 guess who knitted it', time: '6 March', ev: 'esra_beret', comments: [['serkan.kackar', '💛'], ['gulsum.dogru', 'suits you yenge']] },
    { user: 'melis.patika', color: '#2E6F73', art: 'portrait|with poyraz|day|#8A6A3A', loc: 'Ayder', likes: '1,204', caption: "poyraz saw snow for the first time. i'd never seen him this happy.", time: '3 days ago', comments: [['ceren.aksoy', '🐻❤️'], ['ufuk.dmrts', '❤️']] },
  ],
  myGrid: ['mountain|KAVRUN|snow', 'portrait|poyraz|day|#8A6A3A', 'forest||snow', 'mountain|AYDER|dusk', 'sea||dusk', 'cafe', 'forest|TRAIL|day', 'street||night', 'mountain||day'],
};

export const VOICE = {
  name: 'Trail Sounds · Huser', date: '19 Mar 2027, 15:33', dur: 104, ev: 'voice_fog',
  lines: [
    [1, '[wind, dog panting, snow underfoot]', 'sfx'],
    [5, "Melis: Trail Sounds, the Huser trail. Fog... can't see five metres ahead.", 'v1'],
    [13, "Melis: Serkan Bey, isn't the trail back to the right? There was a sign just now.", 'v1'],
    [21, 'Serkan: Shortcut. I know this mountain by heart. Stay behind me.', 'v2'],
    [29, '[dog uneasy, short barks]', 'sfx'],
    [34, 'Melis: Poyraz, come here. Come on, boy.', 'v1'],
    [41, 'Serkan: You took photos at Kavrun yesterday.', 'v2'],
    [48, 'Melis: I took photos of the view.', 'v1'],
    [53, "Serkan: Let me have a look. Can you give me the phone?", 'v2'],
    [60, "Melis: I'm recording right now. Later.", 'v1'],
    [66, '[long silence, wind]', 'sfx'],
    [74, 'Serkan: Turn it off. The battery dies in the cold.', 'v2'],
    [81, 'Melis: Fine... Poyraz, stay by me.', 'v1'],
    [88, '[recording stopped]', 'sfx'],
  ],
};
export const VOICE_OTHERS = [['Trail Sounds · Kavrun wind', '18 Mar 2027 · 16:12', 142], ['Trail Sounds · Fırtına Stream', '17 Mar 2027 · 15:40', 96]];

export const FIND = [
  { name: 'Serkan · Guide', color: '#C0392B', place: 'Huser trail, north slope (400 m off the trail)', time: 'Last location yesterday 15:41', status: 'Stopped sharing yesterday at 15:44', x: 0.38, y: 0.26, ev: 'serkan_find' },
  { name: 'Ceren 🐻', color: '#E07A5F', place: 'Trabzon Airport', time: 'Now', status: 'Sharing', x: 0.86, y: 0.82 },
];

export const PAIRS = [
  [['hut_photo', 'esra_beret'], "The yellow beret at the hut is Esra Uzun's. Serkan left a heart under her post."],
  [['serkan_find', 'last_photo'], 'At 15:38 Melis is at the warning sign on the north slope. At 15:41 Serkan is there too. He switched off sharing at 15:44.'],
  [['serkan_knew', 'melis_saw'], "Melis told her sister she'd seen the guide with a woman. That same evening Serkan asked: \"Did you go up to Kavrun today?\""],
  [['voice_fog', 'serkan_staged'], 'At 15:33 he is with Melis, asking for her phone. At 16:05 he writes "where are you??".'],
];

export const TIMELINE = [
  ['19 Mar 15:00', 'Fog comes down over Ayder', false],
  ['19 Mar 15:20', 'Serkan\'s statement: "we lost each other in the fog"', false],
  ['19 Mar 18:10', 'Poyraz returns to the guesthouse alone', true],
  ['20 Mar 07:30', 'Search team finds Melis at the foot of the north slope', false],
];

export const TIPS = {
  p_hut: 'Taken from very far away. Swipe to the next photo, it\'s closer.',
  p_sign: "Melis's last photo. Check the time, then her planned route.",
  voice: 'The recording starts at 15:33. Serkan says "we lost each other at 15:20".',
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 30, title: 'Karadeniz Haber', text: 'Hiker Melis Aksoy, who went missing in the fog in Ayder, was found dead on the Huser trail. Her dog had returned to the plateau alone overnight.' },
  { id: 'ceren1', kind: 'msg', chat: 'ceren', read: 'ceren', after: 40, texts: ['melis', 'the gendarmerie called', "they're lying right", "where's poyraz. don't give poyraz to anyone"] },
  { id: 'serkan1', kind: 'msg', chat: 'serkan', after: 120, texts: ["To Melis Hanım's family:", 'I did everything I could. The fog was very heavy. I am so sorry for your loss.'] },
  { id: 'r_zip', kind: 'radio', ev: 'jacket_post', text: "I took the zip pull to Kaçkar Rehberlik. It's from this season's jackets, issued only to guides: four people. Three of them were in Rize yesterday." },
  { id: 'serkan2', kind: 'msg', chat: 'serkan', ev: 'serkan_find', texts: ['location apps show the wrong place on the mountain', 'everyone knows that', "whoever is reading this phone, don't get the wrong idea"] },
  { id: 'r_hut', kind: 'radio', ev: 'hut_photo', text: "The hut at Kavrun belongs to Temel Uzun; his son-in-law Serkan has the key. We found the woman in the yellow beret too: Esra Uzun. Gülsüm's sister-in-law. She told us everything, in tears." },
];

export const ACCUSE = {
  who: [
    { id: 'ufuk', label: 'Ufuk Demirtaş' },
    { id: 'gulsum', label: 'Gülsüm Doğru' },
    { id: 'esra', label: 'Esra Uzun' },
    { id: 'serkan', label: 'Serkan Doğru' },
    { id: 'accident', label: 'Nobody, she got lost in the fog and fell' },
  ],
  why: [
    { id: 'witness', label: 'An affair she had seen coming to light' },
    { id: 'jealousy', label: 'Jealousy over a husband' },
    { id: 'breakup', label: 'Unable to accept the break-up' },
    { id: 'money', label: 'A row over the guiding fee' },
  ],
  answer: { who: 'serkan', why: 'witness' },
  claims: [
    { text: "Nobody goes up to Kavrun in winter, and I didn't either. I had no idea Melis Hanım had seen anything up there.", ok: ['serkan_knew', 'hut_photo'], reply: "The hut belongs to my father-in-law. I went up to check on something, that's all. The person with me... a relative. Leave everyone out of this." },
    { text: "At 15:20 we lost each other in the fog. I stayed on the trail and shouted for hours. She never answered.", ok: ['voice_fog', 'serkan_find'], reply: "We were taking a shortcut, then we got separated. I got the time wrong. And the location... I switched it off to save the battery in the cold." },
    { text: "I never went to the rocks, I didn't even get near her. She went after the dog and slipped.", ok: ['jacket_post', 'last_photo'], reply: "A zip pull? There are four of our jackets... It could have been torn off on a branch, a rock." },
    { text: "Why would I kill her? A tourist I'd known for two days? My marriage, my job, everything was fine.", ok: ['melis_saw', 'esra_beret', 'gulsum_msg'], reply: "If Gülsüm had found out... Temel Bey would have thrown me off the mountain and out of the house. Esra's husband... I only wanted the phone. I was going to delete the photo. She pulled, I pulled, there was fog, the rock slid. I didn't hold on to her. I could have. I didn't." },
  ],
};

export const ENDING = {
  title: 'Serkan Doğru was arrested at 16:20.',
  paras: [
    "For two years the hut at Kavrun had been where Serkan and Esra met. Nobody went up to the plateau in winter. Melis did. She photographed it from far away, as scenery; that evening she wrote to her guide \"didn't see anyone 😉\", as a joke.",
    "The next day Serkan led her into the fog, off the trail. He asked for the phone. Melis wouldn't give it to him. She fell holding on to his jacket zip; the pull stayed in her palm. Serkan switched off location sharing, waited twenty minutes, then wrote \"where are you??\".",
    "That evening Poyraz came down to the plateau alone. In the morning he led the search team to the foot of the slope. Ceren took him to Istanbul. She didn't change his tag; she only had one line added on the back: \"Trail Sounds\".",
    'The fog was lifting as Commissioner Aylin came down the mountain. "They say people are more honest on a mountain," she said. "Not all of them."',
  ],
  art: 'forest|HUSER|snow', credit: 'Huser trail · 19 March 2027',
  motive: "You had the right man but the wrong motive. His lawyer showed there was never any \"row over the fee\"; Kavrun never came up.",
  weak: "You couldn't break the lies in Serkan's statement. \"There was fog, we got separated,\" he said. Fog has no witnesses.",
  wrong: {
    ufuk: "Ufuk Demirtaş spent the afternoon at the Ayder Hot Springs, as the records and his own story showed. He was hurt, but the last time he thought of Melis he was waiting for her at the springs.",
    gulsum: "Gülsüm Doğru had suspected the wrong woman. She was in the guesthouse kitchen that day and was the first to see the dog at the door. When she learned the truth, she handed her husband's jacket to the gendarmerie herself.",
    esra: "Esra Uzun was working at the hairdresser's in Pazar that day. She was the woman at the hut, but she wasn't on the slope. She told them everything, in tears.",
    accident: "The case was closed as a mountain accident. The following week Serkan took a new group up to Huser. Poyraz growled every time he saw him.",
  },
};
