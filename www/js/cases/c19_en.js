// "Düğün Fotoğrafçısı" (The Wedding Photographer): case data (Chapter 19, Mardin).

export const META = { title: 'The Wedding Photographer', place: 'Old Mardin', season: 2 };

export const CASE = {
  id: 19,
  fileNo: '2027/0613',
  owner: 'Dilan Aslan',
  tagline: 'Wedding photographer Dilan Aslan fell from a terrace on the wedding night. She shot three hundred and twelve frames. One of them was one too many.',
  briefing: [
    '"She fell off the terrace on the wedding night." The cook at the Bozkurt Mansion found Dilan Aslan in the lower courtyard at 06:20.',
    'Dilan, 27, the most sought-after wedding photographer in Mardin. Last night she shot Berfin and Rojhat Bozkurt\'s wedding and stayed over in the mansion\'s guest room.',
    'Her tripod was knocked over on the terrace, her phone had slid under a cushion. Memory cards untouched. The raw files were uploaded to the cloud around midnight.',
  ],
  radio: 'I\'m in Mardin, it\'s seven in the morning and already thirty degrees. Everyone at the mansion says "the poor girl fell" and shuts the door in my face. This is a photographer\'s phone. These people shoot everything. See what she shot.',
  phone: 'Found under a cushion on the terrace. 22% battery. Locked with a four-digit PIN.',
  pinHints: ['A four-digit year. The tattoo is written in Roman numerals.', 'M = 1000, CM = 900, L = 50, VIII = 8.'],
  date: 'Sunday, 13 June', dateShort: 'Sun 13 Jun', clock: '07:40', battery: 22,
  rain: false, wifi: 'BozkurtKonak', device: 'Nova 8',
  weather: { temp: '24°', place: 'Mardin, clear', city: 'Mardin', now: 'Clear · Feels like 26°', desc: '36° expected in the afternoon', note: 'Last night: no wind, clear sky but no moon (new moon). Only the lanterns lit the mansion\'s courtyard.' },
  lock: [
    ['Zelal 🌸 (5)', 'sis mum keeps calling u pick up', '07:05'],
    ['Uncle Şahin', 'let\'s look at the photos together at breakfast…', '01:20'],
    ['Bulut Foto', 'Deletion attempt in your album', '01:14', 'mail'],
  ],
  question: 'Who is responsible for Dilan Aslan\'s death?',
  room: 'Interview room · Mardin Police HQ · 11:15',
  victim: {
    name: 'Dilan Aslan', age: 27, job: 'Wedding photographer, Aslan Fotoğraf',
    facts: [
      ['Address', 'Aslan Fotoğraf, off Cumhuriyet Square, Old Mardin'],
      ['Found', '13 June 06:20, lower courtyard of the Bozkurt Mansion, 7 metres below the terrace'],
      ['Tattoo', 'On the inside of her left wrist: MCMLVIII. The year her father Kemal Aslan, who founded the studio, was born.'],
    ],
    coroner: 'Time of death between 00:45 and 01:30. Fall from the low terrace wall into the lower courtyard; head trauma. Green wool fibres under the nails of her right hand. Everything Dilan was wearing is black.',
    lockType: 'pin',
    pin: '1958',
  },
  suspects: [
    { id: 'rojhat', name: 'Rojhat Bozkurt', role: 'The groom', note: 'The account that tried to delete photos from the cloud last night is his. Says he left for Midyat with the bride before midnight.', color: '#5B7CC9' },
    { id: 'serhat', name: 'Serhat Demir', role: 'Dilan\'s assistant', note: 'Walked out in the middle of the wedding after a fight about money. Said "I\'ll tell everyone".', color: '#C9961B' },
    { id: 'zeki', name: 'Zeki Kaya', role: 'Haulier', note: 'His pickup was waiting outside the lower courtyard last night. He yelled "don\'t shoot!" at Dilan.', color: '#9B5D8C' },
    { id: 'sahin', name: 'Şahin Bozkurt', role: 'The groom\'s uncle, paid for the wedding', note: 'Knew Dilan through her father; he\'s the one who hired her. Says he went to bed at midnight.', color: '#7A5C3E' },
  ],
};

export const EVIDENCE = {
  serhat_fight:    { title: 'Serhat: "or i tell everyone"', time: '12 Jun 22:20', note: 'A fight about money. Serhat left the wedding around 22:30.', app: 'Chat' },
  serhat_story:    { title: 'Serhat\'s story: Sur, Diyarbakır', time: '13 Jun 00:52', note: 'At the time of death Serhat was 95 km away, in Diyarbakır.', app: 'Kare', alibi: 'serhat' },
  rojhat_story:    { title: 'Rojhat\'s story: Midyat', time: '13 Jun 01:10', note: 'The deletion attempt was 01:12 – 01:14. The groom was at a hotel in Midyat with the bride.', app: 'Kare', key: true, alibi: 'rojhat' },
  rojhat_seen:     { title: 'Dilan\'s question to Rojhat: "seen 00:31"', time: '13 Jun 00:28', note: 'Dilan asked the groom about the pickup. Rojhat was on the road; someone read it on the iPad left at the mansion.', app: 'Chat', key: true },
  family_photo:    { title: 'Family portrait: Uncle Şahin in a green wool jacket', time: '12 Jun 20:30', note: 'Şahin Bozkurt is the only one at the wedding wearing a green jacket.', app: 'Gallery', key: true },
  table_empty:     { title: 'DSC_2209: the head-of-table chair is empty', time: '12 Jun 21:46', note: 'Şahin\'s chair is empty, his prayer beads on the table. He says he never left the table all night.', app: 'Gallery', key: true },
  dance_bg:        { title: 'DSC_2210: the lower courtyard behind the first dance', time: '12 Jun 21:47', note: 'In the background, under a lantern: a man in a green jacket having a crate loaded onto a pickup.', app: 'Gallery', key: true },
  crate_crop:      { title: 'Close crop: "M.M. ENV. 2019/114" on the crate', time: '13 Jun 00:22', note: 'A Mardin Museum inventory label. The crate came out of a museum store.', app: 'Gallery', key: true },
  plate_crop:      { title: 'Close crop: pickup plate 47 AŞ 812', time: '13 Jun 00:20', note: 'Zeki Kaya\'s pickup.', app: 'Gallery' },
  rental_mail:     { title: 'Tables and chairs truck: 47 ER 330', time: '11 Jun 15:02', note: 'A different vehicle brought the wedding furniture. The pickup had nothing to do with the wedding.', app: 'Mail', key: true },
  zeki_warn:       { title: 'Note: "the man by the pickup yelled don\'t shoot"', time: '12 Jun 21:52', note: 'Zeki saw the flash. Menacing, but Dilan\'s worry was the photo.', app: 'Notes' },
  zelal_last:      { title: 'Dilan: "someone called me up to the terrace, 10 min"', time: '13 Jun 00:43', note: 'Dilan\'s last message to her sister. She didn\'t say who.', app: 'Chat', key: true },
  deleted_terrace: { title: 'Deleted messages: "come up to the terrace for two minutes"', time: '13 Jun 00:40', note: 'Written by Şahin Bozkurt, deleted for everyone at 01:08. Still in the notification history.', app: 'Settings', key: true },
  cloud_delete:    { title: 'Cloud: R. Bozkurt account, deletion attempt from the mansion iPad', time: '13 Jun 01:14', note: 'DSC_2208 – 2212 targeted. In the same minutes, Rojhat\'s own phone was in Midyat.', app: 'Bulut Foto', key: true },
  sahin_late:      { title: 'Şahin: "let\'s look at breakfast, good night"', time: '13 Jun 01:20', note: 'Written inside the time-of-death window, as if nothing had happened.', app: 'Chat' },
};

export const HINTS = [
  'The PIN is four digits, a year. Convert the tattoo in the victim\'s details from Roman numerals.',
  'Check the Info page of the wedding shots in the Gallery. The capture times go minute by minute.',
  'Who\'s wearing what in the family portrait? Then zoom into the background of the first-dance shot.',
  'Which vehicle brought the wedding\'s tables and chairs? Check the mail.',
  'Look under the message Dilan sent the groom: who read it, and when?',
  'Bulut Foto asks for a verification code. It came by text.',
  'Messages deleted last night are still in Settings > Notifications.',
  'Compare the device behind the deletion attempt in Bulut Foto with the Midyat story in Kare.',
];

export const CHATS = [
  {
    id: 'zelal', name: 'Zelal 🌸', initials: 'Z', color: '#D16B8E', last: '07:05', unread: 5,
    status: 'last seen 07:06',
    days: [
      { day: '12 June', msgs: [
        ['them', 'hows the bride 😍 send me one', '19:02'],
        ['me', 'laterr 😂 working', '19:10'],
        ['them', 'is serhat sulking again', '19:11'],
        ['me', 'dont ask', '19:11'],
        ['me', 'u asleep', '23:55'],
      ]},
      { day: '13 June', msgs: [
        ['them', 'nope watching my show', '00:02'],
        ['me', 'theres something behind the first dance shot', '00:14'],
        ['me', 'down in the lower courtyard theyre loading crates onto a pickup. theres a label on the crate, says M.M. ENV. like a mardin museum inventory number', '00:22'],
        ['them', 'sis are u serious', '00:23'],
        ['them', 'stay out of it please. come home in the morning and we\'ll talk', '00:23'],
        ['me', 'someone in a green jacket standing over it, cant see his face', '00:26'],
        ['me', 'i asked the groom. so it doesnt end up in the album', '00:29'],
        ['me', 'someone called me up to the terrace, going to talk. 10 min', '00:43', { ev: 'zelal_last' }],
        ['them', 'who??', '00:44'],
        ['them', 'sis', '01:02'],
        ['them', 'did u go to bed', '01:30'],
        ['them', 'sis mum keeps calling u pick up', '07:05'],
      ]},
    ],
  },
  {
    id: 'sahin', name: 'Uncle Şahin', initials: 'ŞB', color: '#7A5C3E', last: '01:20', unread: 1,
    status: 'last seen 06:58',
    days: [
      { day: '2 June', msgs: [
        ['them', 'Dilan my girl, the whole wedding is on me. You shoot the best you can. You\'re Kemal\'s daughter after all', '10:14'],
        ['me', 'thank you uncle şahin. dad always talked about you 🙏', '10:30'],
      ]},
      { day: '12 June', msgs: [
        ['them', 'dont shoot the lower courtyard my girl. its a mess down there, guests shouldnt see', '21:55'],
        ['me', 'ok uncle 👍 we\'re up on the terrace anyway', '21:57'],
      ]},
      { day: '13 June', msgs: [
        ['them', 'This message was deleted', '00:40', { deleted: true }],
        ['them', 'This message was deleted', '00:41', { deleted: true }],
        ['them', 'my girl let\'s look at the photos together at breakfast. good night', '01:20', { ev: 'sahin_late' }],
      ]},
    ],
  },
  {
    id: 'rojhat', name: 'Rojhat (groom)', initials: 'R', color: '#5B7CC9', last: '00:28', unread: 0,
    status: 'last seen 01:16',
    days: [
      { day: '10 June', msgs: [
        ['me', 'rojhat bey i sent you the album link, the raw files will land there on the wedding night. you can only view them', '16:20'],
        ['them', 'great 🙏 we\'ll look on the ipad too so my parents can see', '16:31'],
      ]},
      { day: '12 June', msgs: [
        ['them', 'dilan hanım thank you so much for everything. we\'re heading to midyat 🙏', '23:18'],
        ['me', 'congratulations ❤️', '23:19'],
      ]},
      { day: '13 June', msgs: [
        ['me', 'rojhat bey sorry for the late hour. in the first dance shot, in the background down in the lower courtyard, there\'s a pickup, they\'re loading crates. do you know whose it is? should i keep it out of the album?', '00:28', { ev: 'rojhat_seen' }],
        ['them', 'Seen · 00:31', '00:31', { sys: true }],
      ]},
    ],
  },
  {
    id: 'serhat', name: 'Serhat (assistant)', initials: 'S', color: '#C9961B', last: '00:55', unread: 1,
    status: 'last seen 01:04',
    days: [
      { day: '12 June', msgs: [
        ['them', 'sis thats three weddings youve paid me half', '22:15'],
        ['me', 'serhat is this really the time, the bridesmaids are waiting', '22:16'],
        ['them', 'im leaving. got a job in diyarbakır in the morning', '22:19'],
        ['them', 'and i want my money. or i tell everyone how you work people', '22:20', { ev: 'serhat_fight' }],
        ['me', 'go serhat', '22:31'],
      ]},
      { day: '13 June', msgs: [
        ['them', 'got here. sorry sis, i was angry', '00:55'],
        ['them', 'forget the money. for your dads sake', '00:56'],
      ]},
    ],
  },
  {
    id: 'anne', name: 'Mum', initials: 'M', color: '#B85B5B', last: '22:40', unread: 0,
    status: 'last seen 07:12',
    days: [
      { day: '12 June', msgs: [
        ['them', 'Don\'t drive back tonight, stay at the mansion. The roads are dark', '22:38'],
        ['me', 'staying mum. uncle şahin gave me a room', '22:40'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Mum', type: 'missed', time: '07:12', day: 'Today' },
  { name: 'Mum', type: 'missed', time: '07:01', day: 'Today' },
  { name: 'Zelal 🌸', type: 'missed', time: '01:03', day: 'Today' },
  { name: 'Serhat (assistant)', type: 'in', time: '22:12', day: 'Yesterday', dur: '1 min' },
  { name: 'Uncle Şahin', type: 'in', time: '17:40', day: 'Yesterday', dur: '2 min' },
  { name: 'Ercan Organizasyon', type: 'out', time: '15:10', day: '11 Jun', dur: '3 min' },
];

export const MAILS = [
  {
    id: 'm1', from: 'Bulut Foto', addr: 'bildirim@bulutfoto.app', subject: 'Deletion attempt in your album', time: '01:14', date: '13 Jun', unread: true, ev: 'cloud_delete',
    body: [
      'In your album "Berfin & Rojhat · 12 June", a member with view-only access tried to delete 5 files. The request was denied.',
      'Log in to the app for details.',
    ],
  },
  {
    id: 'm2', from: 'Ercan Organizasyon', addr: 'ercan@ercanorganizasyon.com', subject: 'Delivery details · Bozkurt wedding', time: '15:02', date: '11 Jun', unread: false, ev: 'rental_mail',
    body: [
      'Hello Dilan Hanım,',
      '120 chairs, 15 tables, stage and lights: vehicle 47 ER 330 (white truck). Delivery 12 June 16:00, collection 13 June 14:00.',
      'Vehicles can\'t get into the mansion\'s lower courtyard, so we\'ll load everything through the front gate. We\'re not sending any other vehicle.',
      'Ercan',
    ],
  },
  {
    id: 'm3', from: 'Berfin Bozkurt', addr: 'berfin.yilmaz@posta.com', subject: 'Our shot list', time: '21:10', date: '5 Jun', unread: false,
    body: [
      'Dilan Hanım, our list is attached. We want the first dance on the terrace with the city lights behind us. And one shot of me with my grandmother, please, she\'s lived in this mansion for seventy years.',
      'Uncle Şahin said "the costs are on me", so you can talk to him about payment.',
    ],
  },
  {
    id: 'm4', from: 'Wedding Photographers Association', addr: 'bulten@dfd.org.tr', subject: 'Frame of the Year entries', time: '09:00', date: '1 Jun', unread: false,
    body: ['Entries for Frame of the Year 2027 close on 30 June.'],
  },
];

export const SMS = [
  { from: 'BulutFoto', text: 'Your verification code: 730412', time: '13 Jun 00:04' },
  { from: 'Bank', text: '40,000.00 TL received from ŞAHİN BOZKURT. Reference: wedding shoot deposit', time: '3 Jun' },
  { from: 'Courier', text: 'Your Canon LP-E6NH battery is on its way.', time: '8 Jun' },
];

export const NOTES = [
  { id: 'n1', title: 'bozkurt wedding', date: '12 Jun 21:52', ev: 'zeki_warn', body: '- 20:30 family portrait (grandma separately)\n- 21:45 first dance on the terrace, 35mm, flash from behind\n- strange pickup down in the lower courtyard. the man next to it yelled "don\'t shoot!" when he saw the flash. what\'s he doing at a wedding?\n- 23:00 cake\n- pay serhat on monday. PAY him dilan' },
  { id: 'n2', title: 'dad', date: '19 Aug 2026', body: 'went to the grave again today.\nhe used to say "a photographer shoots what she sees, and she doesn\'t deny what she shot."\ni\'m not changing the studio sign. aslan fotoğraf, 1984.' },
  { id: 'n3', title: 'gear', date: '1 Jun', body: 'R6 + 35mm 1.4 + 85mm\n2 flashes, 3 batteries (one is swollen, replace)\nspare cards 128gb x4' },
];

export const PHOTOS = [
  { id: 'p_dance', art: 'party|FIRST DANCE · lower courtyard behind|night', date: '12 Jun 2027', time: '21:47', file: 'DSC_2210.CR3', cam: 'Canon R6 · 35 mm · f/1.4 · 1/160 s · flash', size: '31.4 MB', loc: 'Bozkurt Mansion terrace, Mardin', ev: 'dance_bg' },
  { id: 'p_zoom', art: 'blur|lower courtyard · lantern · man in green jacket, pickup|night|#4F6B3A', date: '13 Jun 2027', time: '00:19', file: 'DSC_2210_crop1.jpg', cam: 'Edit · 800% crop of DSC_2210', size: '0.6 MB', loc: 'Bozkurt Mansion terrace, Mardin', ev: 'dance_bg' },
  { id: 'p_plate', art: 'plate|47 AŞ 812|night', date: '13 Jun 2027', time: '00:20', file: 'DSC_2210_crop2.jpg', cam: 'Edit · crop of DSC_2210', size: '0.3 MB', loc: 'Bozkurt Mansion terrace, Mardin', ev: 'plate_crop' },
  { id: 'p_crate', art: 'doc|CRATE LABEL · M.M. ENV. 2019/114', date: '13 Jun 2027', time: '00:22', file: 'DSC_2211_crop.jpg', cam: 'Edit · crop of DSC_2211', size: '0.4 MB', loc: 'Bozkurt Mansion terrace, Mardin', ev: 'crate_crop' },
  { id: 'p_table', art: 'group|Bozkurt table · head chair empty, beads left on table|night', date: '12 Jun 2027', time: '21:46', file: 'DSC_2209.CR3', cam: 'Canon R6 · 35 mm · f/1.4 · 1/160 s', size: '30.9 MB', loc: 'Bozkurt Mansion terrace, Mardin', ev: 'table_empty' },
  { id: 'p_family', art: 'group|Bozkurt family · Uncle Şahin far left, green wool jacket|dusk', date: '12 Jun 2027', time: '20:30', file: 'DSC_2031.CR3', cam: 'Canon R6 · 85 mm · f/2.0 · 1/250 s', size: '29.7 MB', loc: 'Bozkurt Mansion, front courtyard', ev: 'family_photo' },
  { id: 'p_bride', art: 'portrait|Berfin · the bride|dusk|#F2EDE4', date: '12 Jun 2027', time: '19:58', file: 'DSC_1984.CR3', cam: 'Canon R6 · 85 mm · f/1.8', size: '28.2 MB', loc: 'Bozkurt Mansion' },
  { id: 'p_konak', art: 'building|BOZKURT KONAĞI|dusk', date: '12 Jun 2027', time: '18:40', file: 'IMG_20270612_184011.jpg', cam: 'Rear camera', size: '3.3 MB', loc: 'Old Mardin' },
  { id: 'p_studio', art: 'shop|ASLAN FOTOĞRAF · 1984|day|#8B5E3C', date: '19 Aug 2026', time: '10:02', file: 'IMG_20260819_100215.jpg', cam: 'Rear camera', size: '2.9 MB', loc: 'Cumhuriyet Square, Mardin' },
];

export const CONTACTS = [['Mum', '#B85B5B'], ['Zelal 🌸', '#D16B8E'], ['Uncle Şahin', '#7A5C3E'], ['Rojhat (groom)', '#5B7CC9'], ['Serhat (assistant)', '#C9961B'], ['Ercan Organizasyon', '#6F7A66']];

export const KARE = {
  me: { user: 'aslanfotograf', name: 'Dilan Aslan', bio: 'Aslan Fotoğraf · since 1984\nMardin · weddings, engagements, stories', posts: 812, followers: '24.6K', following: 388 },
  stories: [
    { user: 'rojhatbozkurt', color: '#5B7CC9', art: 'building|KASR OTEL · MİDYAT|night', time: '6 h', caption: 'my wife 💍 finally', meta: 'Midyat · 01:10', ev: 'rojhat_story' },
    { user: 'serhat.dmr', color: '#C9961B', art: 'street|SUR · DİYARBAKIR|night', time: '7 h', caption: 'another wedding tomorrow. no sleep', meta: 'Sur, Diyarbakır · 00:52', ev: 'serhat_story' },
    { user: 'berfinbozkurt', color: '#D16B8E', art: 'party|BERFİN & ROJHAT|night', time: '9 h', caption: 'the most beautiful night 🤍', meta: 'Bozkurt Mansion · 22:30' },
  ],
  feed: [
    { user: 'aslanfotograf', color: '#8B5E3C', art: 'portrait|bride · Kasımiye Madrasa|dusk|#F2EDE4', loc: 'Kasımiye Madrasa, Mardin', likes: '3,102', caption: 'That half minute when the light bounces off the stone onto the bride\'s face.', time: '1 week ago', comments: [['zelal.aslan', 'my sisss 😍'], ['serhat.dmr', 'i held the reflector tho 😅']] },
    { user: 'sahinbozkurt47', color: '#7A5C3E', art: 'building|BOZKURT KONAĞI|day', loc: 'Old Mardin', likes: '214', caption: 'Our nephew\'s wedding, in the mansion of our ancestors. Everyone is invited.', time: '2 weeks ago', comments: [['aslanfotograf', 'we\'ll be there 🙏']] },
  ],
  myGrid: ['portrait||dusk|#F2EDE4', 'party||night', 'building||dusk', 'group||day', 'shop|ASLAN FOTOĞRAF|day|#8B5E3C', 'portrait||day|#D16B8E'],
};

export const CLOUD = {
  name: 'Bulut Foto',
  code: '730412',
  album: 'Berfin & Rojhat · 12 June',
  members: 'You, Rojhat Bozkurt (view only)',
  files: ['DSC_2208.CR3', 'DSC_2209.CR3', 'DSC_2210.CR3', 'DSC_2211.CR3', 'DSC_2212.CR3'],
  log: [
    { who: 'R. Bozkurt', text: 'Viewed the album.', time: '13 Jun 01:16', dev: 'iPhone · Midyat' },
    { who: 'R. Bozkurt', text: 'Tried to delete DSC_2208 – DSC_2212. Denied: view-only access.', time: '13 Jun 01:14', dev: 'iPad · Bozkurt Mansion, Mardin', ev: 'cloud_delete', alert: true },
    { who: 'R. Bozkurt', text: 'Tried to delete DSC_2210. Denied.', time: '13 Jun 01:12', dev: 'iPad · Bozkurt Mansion, Mardin', alert: true },
    { who: 'R. Bozkurt', text: 'Opened DSC_2210 and viewed it for 4 minutes.', time: '13 Jun 00:33', dev: 'iPad · Bozkurt Mansion, Mardin' },
    { who: 'You', text: 'Uploaded 312 files (raw).', time: '13 Jun 00:05', dev: 'Nova 8' },
    { who: 'You', text: 'Logged in from a new device (with verification code).', time: '13 Jun 00:04', dev: 'Nova 8' },
    { who: 'You', text: 'Shared the album with Rojhat Bozkurt (view only).', time: '10 Jun 16:18', dev: 'Nova 8' },
  ],
};

export const NOTIF_HISTORY = [
  { app: 'Chat', who: 'Zelal 🌸', text: 'sis mum keeps calling u pick up', time: '07:05' },
  { app: 'Chat', who: 'Uncle Şahin', text: 'my girl let\'s look at the photos together at breakfast. good night', time: '01:20' },
  { app: 'Bulut Foto', who: 'Berfin & Rojhat', text: 'A member tried to delete files', time: '01:14' },
  { app: 'Chat', who: 'Zelal 🌸', text: 'sis', time: '01:02' },
  { app: 'Chat', who: 'Serhat (assistant)', text: 'got here. sorry sis…', time: '00:55' },
  { app: 'Chat', who: 'Zelal 🌸', text: 'who??', time: '00:44' },
  { app: 'Chat', who: 'Uncle Şahin', text: 'dont show that photo to anyone. and dont write to rojhat again', time: '00:41', key: true, ev: 'deleted_terrace' },
  { app: 'Chat', who: 'Uncle Şahin', text: 'my girl i\'m the one reading rojhat\'s messages. come up to the terrace for two minutes, i\'ll explain about the pickup', time: '00:40', key: true, ev: 'deleted_terrace' },
  { app: 'Chat', who: 'Zelal 🌸', text: 'stay out of it please…', time: '00:23' },
  { app: 'Chat', who: 'Rojhat (groom)', text: 'dilan hanım thank you so much…', time: '23:18' },
  { app: 'Chat', who: 'Uncle Şahin', text: 'dont shoot the lower courtyard…', time: '21:55' },
];

export const PAIRS = [
  [['family_photo', 'dance_bg'], 'The man in the green jacket in the background is Şahin Bozkurt. He\'s the only one wearing that jacket.'],
  [['table_empty', 'dance_bg'], 'At 21:46 Şahin\'s chair is empty; at 21:47 he\'s down in the lower courtyard by the pickup.'],
  [['crate_crop', 'rental_mail'], 'The wedding furniture came by truck. The crate going onto the pickup came from the museum.'],
  [['cloud_delete', 'rojhat_story'], 'The deletion attempt came from the iPad at the mansion. Rojhat was in Midyat.'],
  [['rojhat_seen', 'deleted_terrace'], 'Whoever read Dilan\'s message to the groom on the iPad called her up to the terrace nine minutes later.'],
];

export const TIMELINE = [
  ['13 Jun 00:45', 'Coroner: time of death 00:45 – 01:30', true],
  ['13 Jun 06:20', 'The mansion\'s cook finds Dilan in the lower courtyard', false],
];

export const TIPS = {
  p_dance: 'Look behind the bride and groom. Down below, at the foot of the lantern, there\'s someone. Double-tap to zoom.',
  p_family: 'Who\'s wearing what? Keep this shot in mind.',
  p_table: 'Check Info: one minute before the first dance.',
  cloud: 'Same account, two devices. Where is each one?',
  notif: '00:40 and 00:41: Uncle Şahin\'s two deleted messages.',
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 45, title: 'News', text: 'Investigation widens into Artuqid-era coins missing from the Mardin Museum store.' },
  { id: 'rojhat1', kind: 'msg', chat: 'rojhat', after: 120, texts: ['the police called. i can\'t believe it', 'whoever is reading this phone: i only just saw dilan hanım\'s message from last night. but it says "seen", and i never opened it', 'the ipad stayed at the mansion. our account is logged in on it'] },
  { id: 'r_crate', kind: 'radio', ev: 'crate_crop', text: 'I called the museum. Inventory number 2019/114 is a crate of coins that vanished from the store last month. That wasn\'t a wedding in the courtyard. It was a delivery.' },
  { id: 'r_alibi', kind: 'radio', ev: 'serhat_story', text: 'Serhat Demir is in Diyarbakır, at a guesthouse in Sur. The owner says he checked in at 00:40. An angry apprentice, not a killer.' },
  { id: 'sahin1', kind: 'msg', chat: 'sahin', ev: 'cloud_delete', texts: ['who has your phone my girl', 'those photos belong to the family. no one is to see them', 'it\'s rojhat\'s wedding. don\'t disgrace us'] },
];

export const ACCUSE = {
  who: [
    { id: 'rojhat', label: 'Rojhat Bozkurt' },
    { id: 'serhat', label: 'Serhat Demir' },
    { id: 'zeki', label: 'Zeki Kaya' },
    { id: 'sahin', label: 'Şahin Bozkurt' },
    { id: 'accident', label: 'Nobody, she fell' },
  ],
  why: [
    { id: 'pay', label: 'Unpaid wages, a fight over work' },
    { id: 'shame', label: 'Wedding photos that would embarrass the family' },
    { id: 'smuggle', label: 'Covering up smuggling' },
  ],
  answer: { who: 'sahin', why: 'smuggle' },
  claims: [
    { text: 'I was at my table all night, with my guests. I never went down to the lower courtyard.', ok: ['dance_bg', 'table_empty'], reply: 'So I got up for a minute... There was a man down there, I went to see what he wanted.' },
    { text: 'That pickup belongs to the haulier. He brought the tables and chairs for the wedding, that\'s all.', ok: ['rental_mail', 'crate_crop'], reply: 'Old things. Things from the mansion. I\'m selling them. Whose business is that?' },
    { text: 'I didn\'t talk to Dilan that night. I never sent her any messages.', ok: ['deleted_terrace', 'rojhat_seen'], reply: 'I wanted to talk to her, for her father\'s sake. I offered her money, yes. For her own good.' },
    { text: 'The one who tried to delete the photos is Rojhat. It\'s his account. I don\'t even know how to use that iPad.', ok: ['cloud_delete', 'rojhat_story'], reply: '...She said "my father did this job honestly." I grabbed for her phone, she grabbed my jacket. The wall was low. Did I push her, did she slip, I don\'t know. I don\'t know.' },
  ],
};

export const ENDING = {
  title: 'Şahin Bozkurt was arrested at 12:10.',
  paras: [
    'He didn\'t say a word until his nephew Rojhat came into the room. Rojhat said, "Uncle, you had the iPad last night." Şahin lowered his head.',
    'For months he had been loading crates out of the museum onto Zeki\'s pickup from the mansion\'s lower courtyard. The wedding night was the perfect cover: crowds, music, lights. The only thing he hadn\'t counted on was the flash.',
    'He called Dilan up to the terrace and offered her money. She refused and reached for her phone. In the struggle she went over the low wall; the green wool of his jacket stayed under her nails. Şahin didn\'t go down. He went inside, tried to delete the photos from the iPad, then wrote "good night".',
    'Zeki Kaya was caught two days later on the Nusaybin road with forty-three coins. Berfin and Rojhat\'s album was delivered a month later, by Zelal. On the last page went a single frame Dilan had taken herself: the sign of her father\'s studio.',
  ],
  art: 'shop|ASLAN FOTOĞRAF · 1984|dusk|#8B5E3C', credit: 'Aslan Fotoğraf · Kemal and Dilan Aslan',
  motive: 'You were right to suspect Şahin, but you got the motive wrong. His lawyer shrank it down to "a family matter"; the crates never came up.',
  weak: 'You couldn\'t break the lies in Şahin\'s statement. The head of one of Mardin\'s oldest families was home by evening.',
  wrong: {
    rojhat: 'Rojhat was taken into custody. But the hotel camera in Midyat showed him with the bride from 00:55 until morning. The deletion attempt came from his account, not his hand.',
    serhat: 'Serhat was at a guesthouse in Sur, Diyarbakır, at the time. The next morning he shot another wedding with a lens he\'d bought with Dilan\'s money; that\'s where he heard the news.',
    zeki: 'Zeki Kaya was caught for smuggling. But his pickup left the courtyard at 22:30 and passed the gendarmerie checkpoint on the Nusaybin road at 23:40. He wasn\'t the one who called Dilan to the terrace.',
    accident: 'The file was closed as a fall. The coins kept leaving Mardin.',
  },
};
