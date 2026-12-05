// "Son Kare" (The Last Frame): case data. All in-game text lives here.

export const META = { title: 'The Last Frame', place: 'Moda, Istanbul', season: 1 };

export const CASE = {
  id: 1,
  fileNo: '2026/1123',
  owner: 'Deniz Aras',
  tagline: "Deniz Aras fell down the stairs and died. Everyone says it was an accident. You have the phone.",
  phone: "Found behind the radiator. Cracked screen, 14% battery. Locked with a four-digit PIN.",
  pinHints: ["It could be a four-digit date. Check the victim's details in the file.", "Her mother's birthday is 14 March. Day and month: 1403."],
  date: "Monday, 23 November", dateShort: "Mon 23 Nov", clock: '02:14', battery: 14,
  rain: true, wifi: 'Moda41_5G', device: 'Nova 8',
  weather: { temp: '9°', place: "Kadıköy, rain", city: "Kadıköy", now: "Rain · Feels like 6°", desc: "Heavy rain overnight, easing by morning", note: "Yesterday 23:00 — 23:59: heavy rain. From 22:30 on, going out without an umbrella wasn't an option." },
  map: { street: 'Moda Cd.', water: "Kalamış Bay" },
  lock: [['Kerem (3)', "i still love you", '23:56'], ['Ece 💛 (2)', "talk tomorrow? ❤️", '23:52'], ["Moda 41 Residents (4)", "Haluk Bey: Ms. Deniz is lying on the stairs…", '00:10']],
  briefing: ["23 November, 02:04. 41 Moda Street. It has been raining since midnight.", "Deniz Aras, 28, photographer. Found dead on the third-floor landing. The downstairs neighbour heard a fall.", "Everyone says it was an accident. But her phone was found behind the radiator, locked."],
  radio: "You got the phone open, good. The prosecutor closes this as an accident at eight. Whatever you find, put it in the file.",
  question: "Who is responsible for Deniz's death?",
  title: 'The Last Frame',
  victim: {
    name: 'Deniz Aras',
    age: 28,
    job: 'Freelance photographer',
    address: 'Moda Cad. No:41 D:6, Kadıköy',
    found: '23 November 00:10, third-floor landing',
    coroner: 'Time of death between 23:30 and 00:15. Head trauma, consistent with a fall. Fresh bruises on both wrists, as if someone gripped them hard.',
    facts: [["Address", 'Moda Cad. No:41 D:6, Kadıköy'], ["Found", "23 November 00:10, third-floor landing"], ["Mother", "Nesrin Aras, born 14.03.1971"]],
    mother: 'Nesrin Aras, born 14.03.1971',
    pin: '1403',
  },
  suspects: [
    { id: 'kerem', name: 'Kerem Yalın', role: 'Ex-boyfriend', note: 'They broke up three weeks ago. Neighbours say he was pounding on the door that evening.', color: '#5B7CC9' },
    { id: 'ece', name: 'Ece Tunç', role: 'Best friend, photographer', note: 'In her statement she said she was home all night and went to bed early.', color: '#C9961B' },
    { id: 'haluk', name: 'Haluk Sezer', role: 'Downstairs neighbour, 71', note: 'He found the body. Had filed a noise complaint about Deniz before.', color: '#7E8A74' },
    { id: 'murat', name: 'Murat Erkmen', role: 'Gallery owner, contest judge', note: 'Deniz emailed him that evening.', color: '#9B5D8C' },
  ],
};

// Evidence catalogue
export const EVIDENCE = {
  kerem_threat:   { title: 'Kerem: "this isn\'t over deniz"', time: '22 Nov 21:14', note: 'Sounds like a threat, but on its own it proves nothing.', app: 'Chat' },
  kerem_door:     { title: 'Neighbours\' group: someone pounding on a door', time: '22 Nov 22:31', note: 'Kerem came over. Deniz didn\'t open the door.', app: 'Chat' },
  kerem_left:     { title: 'Kerem: "fine im leaving"', time: '22 Nov 22:52', note: 'Kerem leaves at 22:52. Death was after 23:30.', app: 'Chat' },
  kerem_story:    { title: 'Kerem\'s story, Beşiktaş', time: '22 Nov 23:34', note: 'At the time of death he was across the water, in Beşiktaş.', app: 'Kare', alibi: 'kerem' },
  contest_win:    { title: 'Ece Tunç won the contest', time: '20 Nov 10:00', note: '"Gull over Galata", 150,000 ₺ prize.', app: 'Mail' },
  raw_original:   { title: 'DSC_4471, raw file of the winning photo', time: '02 Oct 18:47', note: 'The original file is on Deniz\'s phone, shot with Deniz\'s camera.', app: 'Gallery', key: true },
  album_download: { title: 'Ece downloaded 14 files from the shared album', time: '03 Oct 09:12', note: 'That\'s how she got the photo.', app: 'Mail', key: true },
  confront:       { title: 'Deniz: "that gull photo is mine ece"', time: '22 Nov 20:15', note: 'Deniz was going to make it all public the next day.', app: 'Chat', key: true },
  murat_mail:     { title: 'Judge: "Come in Monday with the raw files"', time: '22 Nov 22:05', note: 'The prize was about to be pulled.', app: 'Mail' },
  deleted_msgs:   { title: 'Deleted messages: "on my way", "i have the spare key"', time: '22 Nov 23:24', note: 'Ece deleted the messages, but they\'re still in the notification history.', app: 'Settings', key: true },
  ece_story:      { title: 'Ece\'s "movie night" story', time: '22 Nov 23:10', note: 'The photo was taken on 19 November. It doesn\'t show she was home that night.', app: 'Kare', key: true },
  location:       { title: 'Ece\'s location: Moda Cad. No:41', time: '22 Nov 23:36', note: 'In the building at the time. Turned off location sharing at 23:49.', app: 'Find', key: true },
  umbrella_photo: { title: 'Blurry photo: yellow umbrella at the door', time: '22 Nov 23:38', note: 'The umbrella has a keyring with a red letter "E".', app: 'Gallery', key: true },
  umbrella_post:  { title: 'Ece\'s post: yellow umbrella', time: '09 Nov 14:20', note: 'Same umbrella, same keyring.', app: 'Kare', key: true },
  voice:          { title: 'Voice recording, 23:41', time: '22 Nov 23:41', note: 'A woman offers half the money. Then a struggle and the sound of a fall.', app: 'Voice Recorder', key: true },
  haluk_noise:    { title: 'Haluk: "something fell on the stairs"', time: '22 Nov 23:42', note: 'The fall was around 23:42. Someone ran down.', app: 'Chat' },
  ece_alibi_msg:  { title: 'Ece: "was asleep lol just saw this"', time: '22 Nov 23:52', note: 'Written ten minutes after it happened.', app: 'Chat', key: true },
  haluk_eviction: { title: 'Building management: Haluk Bey\'s complaint', time: '15 Nov 11:02', note: 'Haluk and Deniz didn\'t get along. But that\'s not enough of a motive for murder.', app: 'Mail' },
  cloud_delete:   { title: 'Ece tried to delete the raw file 17 min after the death', time: '22 Nov 23:58', note: 'Bulut Foto: "DSC_4471.NEF could not be deleted, you are not the album owner." At the time she says she was asleep.', app: 'Bulut Foto', key: true },
  spare_key:      { title: 'Note: Ece has the spare key', time: '—', note: 'Ece could get into the building and the flat whenever she wanted.', app: 'Notes', key: true },
};

export const HINTS = [
  'The passcode is four digits. There\'s a birth date in the victim\'s details.',
  'Read Deniz\'s conversations from that evening in the Chat app.',
  'Tap a photo in the Gallery, then check Info. The capture times matter.',
  'Read the small text under the stories in Kare.',
  'The notifications for the deleted messages had already reached the phone. Settings > Notifications.',
  'Who was Deniz sharing her location with? Check the Find app.',
  'There\'s a recording from that night in Voice Recorder.',
  'Bulut Foto asks for a verification code. It came by text: check the Messages app.',
];

export const CLOUD = {
  code: '448190',
  album: 'Karaköy 2 October',
  members: 'You, Ece Tunç',
  files: ['DSC_4466.NEF', 'DSC_4468.NEF', 'DSC_4471.NEF', 'DSC_4473.NEF'],
  log: [
    { who: 'Ece Tunç', text: 'tried to delete DSC_4471.NEF. Denied: not the album owner.', time: '22 Nov 23:58', dev: 'iPhone · Moda, Kadıköy', ev: 'cloud_delete', alert: true },
    { who: 'Ece Tunç', text: 'tried to delete DSC_4471.NEF. Denied.', time: '22 Nov 23:57', dev: 'iPhone · Moda, Kadıköy', alert: true },
    { who: 'You', text: 'shared DSC_4471.NEF with murat@erkmengaleri.art.', time: '22 Nov 21:29', dev: 'Nova 8' },
    { who: 'You', text: 'signed in from a new device (verification code).', time: '22 Nov 21:28', dev: 'Nova 8' },
    { who: 'Ece Tunç', text: 'downloaded 14 files: DSC_4462 – DSC_4475.', time: '03 Oct 09:12', dev: 'MacBook', ev: 'album_download' },
    { who: 'You', text: 'shared the album "Karaköy 2 October" with Ece Tunç.', time: '02 Oct 22:40', dev: 'Nova 8' },
  ],
};

// Chat: [from ('me' | 'them' | name), text, time, extra]
export const CHATS = [
  {
    id: 'ece', name: 'Ece 💛', initials: 'E', color: '#C9961B', last: '23:52', unread: 2,
    status: 'last seen 23:51',
    days: [
      { day: '9 November', msgs: [
        ['them', 'finally got the umbrella', '14:22'],
        ['them', 'put an E on the keyring too so i dont lose it', '14:22'],
        ['me', 'yellow?? omg', '14:25'],
        ['me', 'so you', '14:25'],
      ]},
      { day: '20 November', msgs: [
        ['them', 'DENIZ', '10:04'],
        ['them', 'i won first place!!! istanbul lights', '10:04'],
        ['me', 'with which photo', '11:40'],
        ['them', 'the gull at galata. celebrate tonight?', '11:41'],
      ]},
      { day: '22 November', msgs: [
        ['me', 'i saw the results', '20:14'],
        ['me', 'that gull photo is mine ece', '20:15', { ev: 'confront' }],
        ['them', 'what are you talking about', '20:17'],
        ['them', 'we were both in the same spot', '20:17'],
        ['me', 'you were taking selfies at the time', '20:18'],
        ['me', 'i have the raw file. the exif is still on it', '20:18'],
        ['me', 'it was in the stuff you downloaded from the shared album right', '20:19'],
        ['them', 'please lets not talk about this over the phone', '20:26'],
        ['me', 'im posting it tomorrow. already emailed the judges', '20:31'],
        ['them', 'deniz dont', '20:31'],
        ['them', 'my life will be over', '20:32'],
        ['me', 'you stole my photo', '20:40'],
        ['me', 'murat is looking at it monday. sent him the raw files', '23:22'],
        ['them', 'This message was deleted', '23:24', { deleted: true }],
        ['them', 'This message was deleted', '23:26', { deleted: true }],
        ['me', 'dont come', '23:27'],
        ['them', 'was asleep lol just saw this', '23:52', { ev: 'ece_alibi_msg' }],
        ['them', 'talk tomorrow? ❤️', '23:52'],
      ]},
    ],
  },
  {
    id: 'kerem', name: 'Kerem', initials: 'K', color: '#5B7CC9', last: '23:55', unread: 3,
    status: 'last seen 00:03',
    days: [
      { day: '1 November', msgs: [
        ['me', 'kerem please stop texting me', '01:12'],
        ['them', 'ok', '01:30'],
      ]},
      { day: '22 November', msgs: [
        ['them', 'coming to get my stuff tonight', '21:02'],
        ['me', 'dont. i put it in a box, ece will bring it monday', '21:06'],
        ['them', 'ece ece ece', '21:11'],
        ['them', 'she\'s the one who told me youre seeing someone new anyway', '21:11'],
        ['them', 'this isn\'t over deniz', '21:14', { ev: 'kerem_threat' }],
        ['me', 'Missed voice call', '22:05', { sys: true }],
        ['me', 'Missed voice call', '22:12', { sys: true }],
        ['me', 'Missed voice call', '22:24', { sys: true }],
        ['them', 'im at the door open up', '22:29'],
        ['me', 'go home kerem. im not opening it. the neighbours are gonna call the police', '22:47'],
        ['them', 'fine im leaving', '22:52', { ev: 'kerem_left' }],
        ['them', 'im sorry', '23:55'],
        ['them', 'had a few drinks, im in beşiktaş we went out after the match', '23:55'],
        ['them', 'i still love you', '23:56'],
      ]},
    ],
  },
  {
    id: 'apt', name: 'Moda 41 Residents', initials: '41', color: '#6F7A66', last: '00:10', unread: 4, group: true,
    status: 'Haluk Bey, Sevgi, Tarık, You',
    days: [
      { day: '15 November', msgs: [
        ['Haluk Bey', 'The lady in number 6 comes down the stairs in high heels at two in the morning. I have filed a written complaint with the management.', '11:02'],
        ['Sevgi H.', 'Haluk Bey, come on', '11:10'],
      ]},
      { day: '22 November', msgs: [
        ['Haluk Bey', 'Who is pounding on that door? I am calling the police.', '22:31', { ev: 'kerem_door' }],
        ['Tarık', 'there was a guy at 6\'s door, he\'s gone now', '22:55'],
        ['Haluk Bey', 'Something fell on the stairs. Someone ran down. What is going on at this hour?', '23:42', { ev: 'haluk_noise' }],
        ['Sevgi H.', 'i heard it too, the front door slammed', '23:44'],
        ['Haluk Bey', 'Ms. Deniz is lying on the stairs. I have called an ambulance.', '00:10'],
        ['Tarık', 'coming', '00:11'],
      ]},
    ],
  },
  {
    id: 'anne', name: 'Mom', initials: 'M', color: '#B85B5B', last: '21:40', unread: 0,
    status: 'last seen 22:15',
    days: [
      { day: '22 November', msgs: [
        ['them', 'Sweetheart, will you come for breakfast on Saturday? I\'m making börek', '21:30'],
        ['me', 'yes mom ❤️ my head\'s a bit of a mess, i\'ll tell you when i\'m there', '21:38'],
        ['them', 'Did something happen with Ece again?', '21:39'],
        ['me', 'we\'ll talk saturday. love you', '21:40'],
      ]},
    ],
  },
  {
    id: 'murat', name: 'Murat Erkmen', initials: 'M', color: '#8A5A80', last: '22:09', unread: 0,
    status: 'last seen yesterday',
    days: [
      { day: '22 November', msgs: [
        ['them', 'Ms. Aras, I got your email. Let\'s talk on Monday. Until then, please don\'t say anything to anyone.', '22:06'],
        ['me', 'ok, thank you', '22:09'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Kerem', type: 'missed', time: '22:24', day: 'Yesterday' },
  { name: 'Kerem', type: 'missed', time: '22:12', day: 'Yesterday' },
  { name: 'Kerem', type: 'missed', time: '22:05', day: 'Yesterday' },
  { name: 'Mom', type: 'out', time: '21:41', day: 'Yesterday', dur: '12 min' },
  { name: 'Ece 💛', type: 'in', time: '20:28', day: 'Yesterday', dur: 'declined' },
  { name: 'Murat Erkmen', type: 'in', time: '19:02', day: 'Yesterday', dur: '1 min' },
  { name: 'Ece 💛', type: 'out', time: '11:42', day: '20 Nov', dur: '3 min' },
  { name: '0216 ••• 41 41', type: 'in', time: '16:10', day: '15 Nov', dur: '4 min' },
];

export const MAILS = [
  {
    id: 'm1', from: 'Murat Erkmen', addr: 'murat@erkmengaleri.art', subject: 'Re: Gull over Galata', time: '22:05', date: '22 Nov', unread: true, ev: 'murat_mail',
    body: [
      'Dear Ms. Aras,',
      'I have looked at the raw file you sent. The capture date, the camera serial number and the file name match the photo submitted to the contest exactly.',
      'This is a serious claim. If necessary, the jury can suspend the prize. Could you come to the office on Monday at 10:00 with the raw files?',
      'Until then, I would ask you not to discuss this with anyone, especially Ms. Tunç.',
      'Murat Erkmen\nErkmen Galeri',
    ],
    quote: 'On 22 Nov at 21:30, Deniz Aras wrote:\nAttached is DSC_4471.NEF. I took this photo on 2 October.',
  },
  {
    id: 'm2', from: 'Istanbul Lights', addr: 'bulten@istanbulisiklari.org', subject: '2026 winners announced', time: '10:00', date: '20 Nov', unread: false, ev: 'contest_win', img: 'gull',
    body: [
      'Out of 3,400 entries this year, first prize goes to Ece Tunç for her photo "Gull over Galata".',
      'The prize is 150,000 ₺ and a solo exhibition at Erkmen Galeri.',
    ],
  },
  {
    id: 'm3', from: 'Bulut Foto', addr: 'bildirim@bulutfoto.app', subject: 'Files downloaded from your shared album', time: '09:12', date: '03 Oct', unread: false, ev: 'album_download',
    body: [
      'Ece Tunç downloaded 14 files from your album "Karaköy 2 Ekim".',
      'DSC_4462.NEF – DSC_4475.NEF',
      'You can change your sharing settings in the app.',
    ],
  },
  {
    id: 'm4', from: 'Moda 41 Building Management', addr: 'yonetim.moda41@posta.com', subject: 'Regarding a complaint', time: '11:02', date: '15 Nov', unread: false, ev: 'haluk_eviction',
    body: [
      'Dear Ms. Aras,',
      'Haluk Sezer, resident of flat 4, has filed a written complaint about noise late at night. His letter states: "if this continues, I will deal with it my own way."',
      'For your information.',
    ],
  },
  {
    id: 'm5', from: 'KargoNet', addr: 'no-reply@kargonet.com', subject: 'Your package has been delivered', time: '13:40', date: '21 Nov', unread: false,
    body: ['Your shipment KN88213 has been delivered.'],
  },
];

export const SMS = [
  { from: 'Bank', text: 'A purchase of 1,240.00 TL was made with your card. FOTOMARKET KADIKOY', time: '21 Nov' },
  { from: 'KargoNet', text: 'Your shipment KN88213 is out for delivery today.', time: '21 Nov' },
  { from: 'BulutFoto', text: 'Your verification code: 448190', time: '22 Nov 21:28' },
];

export const NOTES = [
  { id: 'n1', title: 'tomorrow', date: '22 Nov 22:58', body: '- back up raw files to external drive\n- 10:00 murat\n- post comparison on kare, with exif screenshot\n- get the key back from ece', ev: 'spare_key' },
  { id: 'n2', title: 'keys', date: '04 Nov', body: 'got the key back from kerem ✓\nece has the spare key (gave it to her in august to water the plants)\nbuilding door 4141', ev: 'spare_key' },
  { id: 'n3', title: 'to buy', date: '18 Nov', body: '50mm 1.8 ✓\nnd filter\nnew strap' },
  { id: 'n4', title: 'galata 2 oct', date: '02 Oct', body: 'sunset 18:44. gulls at karaköy pier\nece came too, took selfies the whole time\nbest one is DSC_4471. maybe enter it in a contest' },
];

export const PHOTOS = [
  { id: 'p_blur', art: 'blurUmbrella', date: '22 Nov 2026', time: '23:38', file: 'IMG_20261122_233812.jpg', cam: 'Rear camera · Quick shot', size: '2.1 MB', loc: 'Moda Cad. No:41', ev: 'umbrella_photo' },
  { id: 'p_window', art: 'rainWindow', date: '22 Nov 2026', time: '19:05', file: 'IMG_20261122_190530.jpg', cam: 'Rear camera', size: '3.4 MB', loc: 'Moda Cad. No:41' },
  { id: 'p_lens', art: 'lens', date: '21 Nov 2026', time: '14:02', file: 'IMG_20261121_140211.jpg', cam: 'Rear camera', size: '2.9 MB', loc: 'Moda' },
  { id: 'p_cat', art: 'cat', date: '17 Nov 2026', time: '09:31', file: 'IMG_20261117_093102.jpg', cam: 'Rear camera', size: '3.0 MB', loc: 'Moda Seafront' },
  { id: 'p_ferry', art: 'ferry', date: '12 Nov 2026', time: '17:20', file: 'IMG_20261112_172044.jpg', cam: 'Rear camera', size: '3.6 MB', loc: 'Kadıköy Pier' },
  { id: 'p_cake', art: 'cake', date: '14 Mar 2026', time: '20:11', file: 'IMG_20260314_201100.jpg', cam: 'Rear camera', size: '2.7 MB', loc: 'Bostancı' },
  { id: 'p_gull', art: 'gull', date: '2 Oct 2026', time: '18:47', file: 'DSC_4471.NEF', cam: 'Nikon Z6 · Serial no. 3014472 · 85 mm · f/2.8 · 1/2000 s', size: '48.2 MB', loc: 'Karaköy Pier', ev: 'raw_original' },
  { id: 'p_selfie', art: 'selfie', date: '2 Oct 2026', time: '18:52', file: 'IMG_20261002_185210.jpg', cam: 'Front camera', size: '2.2 MB', loc: 'Karaköy Pier' },
  { id: 'p_stairs', art: 'stairs', date: '28 Sep 2026', time: '16:40', file: 'IMG_20260928_164002.jpg', cam: 'Rear camera', size: '3.1 MB', loc: 'Moda Cad. No:41' },
];

export const KARE = {
  me: { user: 'denizaras.foto', name: 'Deniz Aras', bio: 'Istanbul · photography\nDM for work', posts: 148, followers: '2,381', following: 412 },
  stories: [
    { user: 'kerem.yln', color: '#5B7CC9', art: 'barStory', time: '2h', caption: 'after the match', meta: 'Çarşı, Beşiktaş · 23:34', ev: 'kerem_story' },
    { user: 'ecetunc', color: '#C9961B', art: 'tvStory', time: '3h', caption: 'movie night, nobody call me', meta: 'From gallery · Taken 19 November', ev: 'ece_story' },
    { user: 'istanbulisiklari', color: '#2E6F73', art: 'gull', time: '1d', caption: 'Congratulations to our winner', meta: '' },
  ],
  feed: [
    { user: 'ecetunc', color: '#C9961B', art: 'gull', loc: 'Galata', likes: '4,812', caption: 'Won first place in Istanbul Lights with Gull over Galata. Still can\'t believe it.', time: '2 days ago', comments: [['denizaras.foto', 'congrats'], ['ecetunc', '@denizaras.foto ❤️']] },
    { user: 'ecetunc', color: '#C9961B', art: 'umbrellaPost', loc: 'Moda', likes: '231', caption: 'new umbrella 💛', time: '9 November', ev: 'umbrella_post', comments: [['denizaras.foto', 'now i\'ll spot you anywhere']] },
    { user: 'kerem.yln', color: '#5B7CC9', art: 'ferry', loc: 'Kadıköy', likes: '88', caption: '', time: '1 November', comments: [] },
  ],
  myGrid: ['rainWindow', 'cat', 'ferry', 'stairs', 'lens', 'cake', 'selfie', 'ferry', 'rainWindow'],
};

export const VOICE = {
  name: 'Recording 23:41',
  date: '22 Nov 2026, 23:41',
  dur: 112,
  lines: [
    [2, '[rustling]', 'sfx'],
    [7, 'Woman: No one will ever know, Deniz. Please.', 'v1'],
    [14, 'Deniz: I know.', 'v2'],
    [21, 'Woman: Take half the money. Seventy-five thousand. Take it and forget about it.', 'v1'],
    [30, 'Deniz: I don\'t want money. That photo is mine.', 'v2'],
    [38, 'Woman: Delete those files. Delete all of them.', 'v1'],
    [46, '[inaudible]', 'sfx'],
    [52, 'Deniz: Let go of my arm, you\'re hurting me!', 'v2'],
    [58, 'Woman: What\'s this? Are you recording? Give me that!', 'v1'],
    [64, '[struggle, phone hits the floor]', 'sfx'],
    [70, '[sound of a fall down the stairs]', 'sfx'],
    [78, '[silence]', 'sfx'],
    [86, '[footsteps running down]', 'sfx'],
    [93, 'Man, at a distance: Who\'s there? What\'s going on?', 'v3'],
    [100, '[front door slams]', 'sfx'],
    [107, '[recording continues, no sound]', 'sfx'],
  ],
  ev: 'voice',
};

export const FIND = [
  { name: 'Ece Tunç', color: '#C9961B', place: 'Moda Cad. No:41, Kadıköy', time: 'Last location 23:36', status: 'Stopped sharing at 23:49', x: 0.55, y: 0.48, ev: 'location' },
  { name: 'Mom', color: '#B85B5B', place: 'Bostancı, Kadıköy', time: 'Now', status: 'Sharing', x: 0.86, y: 0.82 },
];

export const NOTIF_HISTORY = [
  { app: 'Chat', who: 'Kerem', text: 'i still love you', time: '23:56' },
  { app: 'Chat', who: 'Ece 💛', text: 'was asleep lol just saw this', time: '23:52' },
  { app: 'Chat', who: 'Moda 41 Residents', text: 'Haluk Bey: Something fell on the stairs…', time: '23:42' },
  { app: 'Chat', who: 'Ece 💛', text: 'i still have the spare key. if you dont open up ill let myself in', time: '23:26', key: true, ev: 'deleted_msgs' },
  { app: 'Chat', who: 'Ece 💛', text: 'on my way, there in 10. dont you dare post anything', time: '23:24', key: true, ev: 'deleted_msgs' },
  { app: 'Kare', who: 'ecetunc', text: 'shared a story', time: '23:10' },
  { app: 'Mail', who: 'Murat Erkmen', text: 'Re: Gull over Galata', time: '22:05' },
  { app: 'Chat', who: 'Kerem', text: 'this isn\'t over deniz', time: '21:14' },
];

export const ACCUSE = {
  who: [
    { id: 'kerem', label: 'Kerem Yalın' },
    { id: 'ece', label: 'Ece Tunç' },
    { id: 'haluk', label: 'Haluk Sezer' },
    { id: 'murat', label: 'Murat Erkmen' },
    { id: 'accident', label: 'No one, it was an accident' },
  ],
  why: [
    { id: 'jealousy', label: 'Jealousy, the breakup' },
    { id: 'photo', label: 'The stolen photo and the prize coming to light' },
    { id: 'noise', label: 'A feud between neighbours' },
    { id: 'money', label: 'Debt' },
  ],
  answer: { who: 'ece', why: 'photo' },
  claims: [
    { text: 'I was home that night. I watched a film and went to bed early. I even posted a story, look.', ok: ['location', 'ece_story', 'umbrella_photo', 'cloud_delete'], reply: 'The location... My phone shows weird places sometimes. Maybe it\'s an old record.' },
    { text: 'Even if I went, I couldn\'t have got in. Deniz wouldn\'t open the door, she didn\'t want to talk to me.', ok: ['spare_key', 'deleted_msgs'], reply: 'The key... I forgot to give it back. That doesn\'t prove anything.' },
    { text: 'I took that gull photo. Deniz was jealous, she made the whole thing up.', ok: ['raw_original', 'album_download', 'cloud_delete'], reply: 'I... The album was shared. Everyone took things from it.' },
    { text: 'Whatever happened on those stairs, I wasn\'t there. Deniz fell. It was an accident.', ok: ['voice'], reply: '...She said let go. I only wanted the phone. I didn\'t push her. I swear I didn\'t push her.' },
  ],
};

export const CONTACTS = [["Mom", '#C25B5B'], ['Ece 💛', '#D9A21B'], ["Haluk Bey (downstairs)", '#7E8A74'], ['Kerem', '#5B7CC9'], ['Murat Erkmen', '#9B5D8C']];

export const VOICE_OTHERS = [["Class note — light metering", "14 Nov 2026 · 10:12", 245], ["Recording 003", "30 Oct 2026 · 18:40", 18]];

// İki delil birlikte dosyadayken çıkan kısa not
export const PAIRS = [
  [['umbrella_photo', 'umbrella_post'], "The umbrella in the blurry photo is Ece's."],
  [['raw_original', 'contest_win'], "Deniz has the raw file of the winning photo. Deniz took it."],
  [['ece_story', 'location'], "Ece says she was home, but at 23:36 her location is Deniz's building."],
  [['kerem_story', 'kerem_left'], "Kerem left at 22:52 and was in Beşiktaş by 23:34. He wasn't there at the time of death."],
  [['deleted_msgs', 'spare_key'], "Ece had a spare key, and she wrote that she was coming."],
];

// Zaman çizelgesinde her zaman görünen olaylar: [zaman, metin, kilit mi]
export const TIMELINE = [["22 Nov 23:30", "Coroner: time of death 23:30 – 00:15", true], ["23 Nov 00:10", "Haluk Sezer finds the body", false]];

// Uygulamalarda ilk kez görülünce çıkan notlar
export const TIPS = {
  p_blur: "23:38, minutes before the death. Double-tap to zoom.",
  p_gull: "You've seen this photo somewhere else. Check Info.",
  voice: "The recording started at 23:41, just before the death. Tap a line to jump to that moment.",
  notif: "23:24 and 23:26: these are the two messages deleted in Chat.",
  cloud: "23:57 and 23:58. Ece was \"asleep\" at that time.",
};

export const ENDING = {
  title: "Ece Tunç was arrested at 09:40.",
  paras: [
    "After the last question she said nothing for a long time. Then she talked.",
    "She had gone to talk Deniz round. When she realised Deniz was recording, she tried to grab the phone and held her by the wrists. In the struggle, Deniz fell down the stairs.",
    "When Haluk Bey opened his door, Ece was searching for the phone in the dark. She couldn't find it; it had slid behind the radiator. She ran downstairs. At home she wrote \"was asleep\", turned off location sharing, deleted her messages and tried to delete the raw file from the cloud.",
    "The jury withdrew the award. A month later \"Gull over Galata\" was shown at Erkmen Gallery under Deniz Aras's name.",
  ],
  art: 'gull', credit: "Gull over Galata · Photo: Deniz Aras",
  motive: "You were right to suspect Ece, but you got the motive wrong. Her lawyer used that straight away.",
  weak: "You couldn't break the lies in Ece's statement. Her lawyer had her out within the hour.",
  wrong: {
    kerem: "Kerem was arrested. But cameras in Beşiktaş showed him across the water after 23:00. He was released two days later.",
    haluk: "Haluk Bey was a grumpy neighbour, but he was also the one who heard the fall and opened his door. He said he saw someone running down the stairs.",
    murat: "Murat Erkmen was at an exhibition opening that night. And he was the only one trying to help Deniz.",
    accident: "The case was closed as an accident. Deniz's photo kept being shown under someone else's name.",
  },
};

// Bölüm 1'in canlı olayları live.js içinde özel olarak yazıldı.
export const LIVE = [];
