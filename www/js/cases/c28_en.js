// Chapter 28: "The Witness". Case data.

export const META = { title: 'The Witness', place: 'Tophane, Bursa', season: 3 };

export const CASE = {
  id: 28,
  fileNo: '2027/1211',
  owner: 'Recep Aydın',
  tagline: "The key witness in the Kenan Uslu trial was poisoned by his stove two days before he was due to testify. That's the story.",
  briefing: [
    "Monday 10:00, Anadolu 14th High Criminal Court. In the trial of former zoning director Kenan Uslu, accused of killing journalist Selda Yurt, the key witness, Recep Aydın, was due to give evidence.",
    "27 November, 09:40. Tophane, Bursa. The landlord knocks for the rent, smells coal smoke and breaks the door down. Recep Aydın, 61, is dead on the divan.",
    "The Bursa fire brigade says \"stove poisoning, the sixth this winter\". Recep had moved here from Istanbul because of threats. Very few people knew his address.",
  ],
  radio: "I arrested Kenan Uslu. Recep was my witness. I drove to Bursa myself, I'm outside. You take the phone; if this wasn't an accident, I need to know before Monday.",
  phone: "Found on the divan, under a cushion. 22% battery. Locked with a pattern.",
  pinHints: [
    "The smudge on the glass looks like a digit. Draw the number his daughter mentioned, starting from the clearest point of the smudge.",
    "Draw a 7: along the top row left to right (1-2-3), then from the middle down to the bottom left (5-7).",
  ],
  date: 'Saturday, 27 November', dateShort: 'Sat 27 Nov', clock: '11:20', battery: 22,
  rain: false, wifi: 'Sonmez_Ev', device: 'Nova 5',
  weather: { temp: '-1°', place: 'Bursa, snow', city: 'Bursa', now: 'Light snow · Feels like -5°', desc: 'Snow continuing until evening', note: "No wind on Friday night, the air was still. The fire brigade says chimneys don't draw on nights like that; but this house's chimney drew fine." },
  lock: [
    ['Esra (6)', 'dad please pick up', '10:15'],
    ['Esra', 'Missed call (5)', '10:12', 'phone'],
    ['Hayri Bey', 'i can smell coal smoke recep bey!!', '09:25'],
    ['GazAlarm', 'Detector offline', '00:07', 'sms'],
  ],
  question: 'Who killed Recep Aydın?',
  room: 'Interview room · Bursa Police · 18:10',
  victim: {
    name: 'Recep Aydın',
    age: 61,
    job: 'Retired car mechanic, witness in the Kenan Uslu trial',
    facts: [
      ['Address', 'Tophane Sk. No:14, ground floor, Osmangazi, Bursa (tenant, 8 months)'],
      ['Found', '27 November 09:40, on the divan in the living room'],
      ['Smudge on the screen', "He was left-handed; he held the phone in his left hand and unlocked it with his left thumb. A greasy trace on the glass: a horizontal line along the top row, and a diagonal from the top right corner down to the bottom left. The top left dot is the clearest."],
      ["Daughter's statement", "\"Dad always made his pattern the door number of his old shop. Aydın Oto, Ataşehir industrial estate, number 7.\""],
    ],
    reportTitle: 'Preliminary autopsy report',
    coroner: "Time of death between 01:00 and 04:00 on 27 November. Carbon monoxide poisoning. Diazepam found in the blood; no such drug was ever prescribed to Recep Aydın. The stove's damper was in the closed position. The top shelf of the cupboard is empty, with a rectangular mark in the dust.",
    pin: '12357',
    lockType: 'pattern',
  },
  suspects: [
    { id: 'yavuz', name: 'Yavuz Kır', role: 'Friend from the coffee house, "builder from Erzurum"', note: "Turned up in the neighbourhood two weeks ago. Played okey with Recep and introduced himself as \"Yavuz Kara\". Says they parted at the coffee house on Friday evening and he never went to Recep's house.", color: '#8A6A4A' },
    { id: 'bulent', name: 'Bülent Uslu', role: "Kenan Uslu's brother", note: "For weeks he's been offering Recep money to change his testimony. He has the most obvious motive.", color: '#3F5F8A' },
    { id: 'fikret', name: 'Fikret Yücel', role: "Recep's former apprentice", note: "In his own statement he said \"there was nobody in the shop that night\"; Recep's testimony would make him a liar. He came to Bursa on Friday evening and had a row with Recep at the coffee house.", color: '#9A4A4A' },
    { id: 'hayri', name: 'Hayri Sönmez', role: 'Landlord', note: "He found the body. He and Recep were at odds over three months' rent; the stove and the chimney are his responsibility. He was the first to say \"accident\".", color: '#6F7A66' },
  ],
};

export const EVIDENCE = {
  protection_denied: { title: 'Police: witness protection request refused', time: '29 Nov 15:40', note: "Recep asked for protection and was refused. That correspondence put his Bursa address on the official record.", app: 'Mail' },
  bulent_offer:   { title: 'Bülent: "name your price usta"', time: '22 Nov 22:10', note: "A bribe, then a threat about his daughter. Bülent's motive is plain.", app: 'Chat' },
  fikret_fight:   { title: 'Fikret: "keep me out of this recep"', time: '26 Nov 21:15', note: "Fikret has something to fear too: his own false statement. After the row he heads back to Istanbul.", app: 'Chat' },
  fikret_story:   { title: "Fikret's story: Osmangazi Bridge, 22:58", time: '26 Nov 22:58', note: "At 22:58 Fikret is 90 km from Bursa. Recep is still texting at 23:20 and 23:40.", app: 'Kare', alibi: 'fikret' },
  landlord_angry: { title: 'Hayri: "on the 15th, either the rent or the key"', time: '17 Nov 11:05', note: "The landlord wants Recep out. But a dead tenant doesn't pay rent.", app: 'Chat' },
  chimney_receipt: { title: 'Chimney sweep receipt: 20 November, stove and chimney cleaned', time: '20 Nov 14:12', note: "The chimney was cleaned three weeks ago. The \"blocked chimney accident\" story doesn't hold.", app: 'Gallery', key: true },
  watch_note:     { title: 'Note: "grey doblo 34 RK 0712 across the road for 3 days"', time: '19 Nov 23:12', note: "Someone had been watching Recep's house for days. Recep even told the police.", app: 'Notes', key: true },
  plate_photo:    { title: 'Photo: grey Doblo across the road, 34 RK 0712', time: '19 Nov 23:10', note: "The car watching the house. Istanbul plates.", app: 'Gallery', key: true },
  ride_msg:       { title: 'Recep: "yavuz abi drove me to the hospital, he has a grey doblo"', time: '24 Nov 13:40', note: "Yavuz, the \"man from Erzurum\" he met at the coffee house, drives the grey Doblo that was watching the house. It was there before they ever met.", app: 'Chat', key: true },
  table_photo:    { title: "Photo: two glasses on Recep's table, 22:05", time: '26 Nov 22:05', note: "\"Yavuz abi's Erzurum tea.\" Yavuz is in Recep's house at 22:05.", app: 'Gallery', key: true },
  kahve_left:     { title: 'Nuri the café owner: "they left together with yavuz at 21:40"', time: '27 Nov 10:34', note: "They didn't part at the coffee house; they walked off together towards Recep's place.", app: 'Chat' },
  borrow_msg:     { title: 'Recep: "yavuz abis battery died, he called from mine"', time: '26 Nov 23:20', note: "That night Yavuz called someone on Recep's phone. There's no such call in the call history: it was deleted.", app: 'Chat', key: true },
  order_sms:      { title: '0532 400 77 07: "It will be done before Monday."', time: '26 Nov 22:21', note: "A deleted SMS, still in the notification history. The number Yavuz called answered back: this is the order.", app: 'Settings', key: true },
  detector_off:   { title: 'GazAlarm: detector battery compartment opened, 00:07', time: '27 Nov 00:07', note: "CO was normal at 23:58. At 00:07 someone took the detector's battery out. Recep was drugged asleep by then.", app: 'Settings', key: true },
  detector_setup: { title: 'Esra: "the detector is linked to your phone, never take the battery out"', time: '21 Nov 18:30', note: "The detector reported every event to Recep's phone.", app: 'Chat' },
  rehearsal:      { title: 'Voice memo: rehearsing for court', time: '25 Nov 21:30', note: "Recep's real evidence: a photo of the man at the brake line, in an envelope on the top shelf of the cupboard. There was no envelope at the scene.", app: 'Voice Recorder' },
};

export const HINTS = [
  'The pattern draws a digit. Draw the number his daughter mentioned, starting from the clearest point of the smudge.',
  "Read the last conversation with Esra. Who was in the house that night?",
  "Look at the times and contents of the photos in the Gallery. How many glasses are on the table at 22:05?",
  "There's a number plate in Notes. Is the same car mentioned in another chat?",
  "Someone called out on Recep's phone, but it isn't in the call history. Did they get a reply? Settings > Notifications.",
  "The carbon monoxide detector was linked to the phone. Check the notification history after midnight.",
  "There's a receipt about the chimney in the landlord's chat; it's in the Gallery too.",
];

export const CHATS = [
  {
    id: 'esra', name: 'Esra (my girl)', initials: 'E', color: '#B04A4A', last: '10:15', unread: 6,
    status: 'online',
    days: [
      { day: '21 November', msgs: [
        ['them', 'dad i put the detector in, its linked to your phone. never take the battery out, if it beeps open the window', '18:30', { ev: 'detector_setup' }],
        ['me', 'ok my girl dont you worry', '18:41'],
      ]},
      { day: '19 November', msgs: [
        ['me', 'esra theres a car across the road for 3 days now. someone sits in it', '23:14'],
        ['them', 'dad please call the police', '23:15'],
        ['me', 'i did. they said put it in writing', '23:20'],
      ]},
      { day: '24 November', msgs: [
        ['me', 'yavuz abi from the coffee house drove me to the hospital for my blood pressure. he has a grey doblo, good man', '13:40', { ev: 'ride_msg' }],
        ['them', 'oh good, at least youre not alone', '13:52'],
      ]},
      { day: '26 November', msgs: [
        ['me', 'yavuz abi came over, we brewed the tea he brought from erzurum 😊', '22:06'],
        ['them', 'dad no alcohol right, you have your blood pressure pills', '22:10'],
        ['me', 'no my girl just tea. yavuz abis battery died, he called his boss from mine. hes going in late tomorrow', '23:20', { ev: 'borrow_msg' }],
        ['me', 'wait for me at the bus station on monday, 07:00', '23:21'],
        ['them', 'ok daddy ❤️ im glad youre going but im scared', '23:25'],
        ['me', 'dont be scared. ill tell the truth thats all', '23:40'],
      ]},
      { day: '27 November', msgs: [
        ['them', 'morning dad ☀️', '08:00'],
        ['them', 'dad?', '09:00'],
        ['them', 'hayri bey called. dad please pick up', '10:15'],
      ]},
    ],
  },
  {
    id: 'yavuz', name: 'Yavuz Abi (coffee house)', initials: 'Y', color: '#8A6A4A', last: 'Yesterday 21:50', unread: 0,
    status: 'last seen yesterday 23:58',
    days: [
      { day: '26 November', msgs: [
        ['them', 'recep abi its yavuz from the coffee house. save my number', '20:10'],
        ['me', 'saved it friend', '20:15'],
      ]},
      { day: '24 November', msgs: [
        ['them', 'abi let me drive you to the hospital, my car is downstairs', '08:32'],
        ['me', 'god bless you', '08:35'],
      ]},
      { day: '26 November', msgs: [
        ['them', 'abi bringing the erzurum tea, there in 10 mins', '21:50'],
        ['me', 'come, door is open', '21:51'],
      ]},
    ],
  },
  {
    id: 'kahve', name: 'Tophane Coffee House ☕', initials: 'TK', color: '#7E6A3C', last: '10:40', unread: 7, group: true,
    status: 'Nuri (owner), Cemal, Yavuz Abi, You',
    days: [
      { day: '25 November', msgs: [
        ['Yavuz Abi', 'okey tomorrow night lads?', '18:00'],
        ['me', 'yes', '18:05'],
        ['Cemal', 'recep abis off to istanbul on monday, farewell game 😄', '18:10'],
      ]},
      { day: '26 November', msgs: [
        ['Nuri', 'that fikret guy was shouting in the café, hes not welcome back', '21:05'],
        ['Yavuz Abi', 'recep abi im heading off too, lets walk together', '21:35'],
      ]},
      { day: '27 November', msgs: [
        ['Nuri', 'we lost recep abi. the stove got him', '10:30'],
        ['Cemal', 'god rest his soul', '10:31'],
        ['Nuri', 'last night at 21:40 he left with yavuz, they walked off towards recep abis place', '10:34', { ev: 'kahve_left' }],
        ['Cemal', 'yavuz didnt come in today', '10:38'],
        ['Nuri', 'his phones off too', '10:40'],
      ]},
    ],
  },
  {
    id: 'bulent', name: 'Bülent Uslu', initials: 'BU', color: '#3F5F8A', last: '25 Nov', unread: 1,
    status: 'last seen yesterday 19:06',
    days: [
      { day: '29 November', msgs: [
        ['them', 'Recep Usta, this is Bülent Uslu. Let\'s have a coffee and talk.', '12:30'],
      ]},
      { day: '22 November', msgs: [
        ['them', 'name your price usta. if you dont walk into that courtroom on monday everyone wins', '22:10', { ev: 'bulent_offer' }],
        ['me', 'ill say what i saw that night. dont write to me again', '22:31'],
      ]},
      { day: '25 November', msgs: [
        ['them', "im asking one last time. your daughter lives in kadıköy doesnt she, lovely area", '21:44'],
      ]},
    ],
  },
  {
    id: 'fikret', name: 'Fikret', initials: 'F', color: '#9A4A4A', last: 'Yesterday 21:22', unread: 0,
    status: 'last seen yesterday 22:59',
    days: [
      { day: '26 November', msgs: [
        ['them', "im in bursa, coming to the coffee house", '17:10'],
        ['them', 'keep me out of this recep. i said there was nobody in the shop that night, leave it that way', '21:15', { ev: 'fikret_fight' }],
        ['me', 'look to your own conscience fikret. im going to say what i saw', '21:20'],
        ['them', 'im going back. damn you', '21:22'],
      ]},
    ],
  },
  {
    id: 'hayri', name: 'Hayri Bey (landlord)', initials: 'H', color: '#6F7A66', last: '09:25', unread: 2,
    status: 'last seen 10:02',
    days: [
      { day: '20 November', msgs: [
        ['them', 'the sweep came, stove and chimney both cleaned. sending you the receipt', '14:12'],
        ['me', 'thank you hayri bey', '14:30'],
      ]},
      { day: '17 November', msgs: [
        ['them', "Recep Bey, no rent for three months. On the 15th, either the rent or the key", '11:05', { ev: 'landlord_angry' }],
        ['me', 'hayri bey i have court on monday, ill sort it after that i promise', '11:20'],
      ]},
      { day: '27 November', msgs: [
        ['them', 'Recep Bey open the door, I\'ve come for the rent', '09:20'],
        ['them', 'i can smell coal smoke recep bey!!', '09:25'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Esra (my girl)', type: 'missed', time: '10:12', day: 'Today' },
  { name: 'Hayri Bey (landlord)', type: 'missed', time: '09:18', day: 'Today' },
  { name: 'Esra (my girl)', type: 'missed', time: '09:00', day: 'Today' },
  { name: 'Esra (my girl)', type: 'out', time: '20:30', day: 'Yesterday', dur: '9 min' },
  { name: 'Bülent Uslu', type: 'missed', time: '19:05', day: 'Yesterday' },
  { name: 'Fikret', type: 'in', time: '17:10', day: 'Yesterday', dur: '1 min' },
  { name: 'Bülent Uslu', type: 'missed', time: '21:40', day: '25 Nov' },
  { name: 'Anadolu Prosecutor\'s Office', type: 'in', time: '11:00', day: '24 Nov', dur: '4 min' },
  { name: 'Yavuz Abi (coffee house)', type: 'in', time: '08:30', day: '24 Nov', dur: '1 min' },
];

export const MAILS = [
  {
    id: 'm1', from: 'Istanbul Police Department', addr: 'tanikkoruma@iem.pol.tr', subject: 'Re: your witness protection request', time: '15:40', date: '29 Nov', unread: false, ev: 'protection_denied',
    body: [
      'Dear Recep Aydın,',
      'Your request for protection as a witness in case no. 2027/88 has been reviewed by the Office of the Deputy Chief.',
      'As no concrete threat could be established, your request has not been granted.',
      'The new address you provided (Tophane Sk. No:14, Osmangazi/Bursa) has been entered in our records.',
    ],
  },
  {
    id: 'm2', from: 'Anadolu 14th High Criminal Court', addr: 'uyap-bildirim@adalet.gov.tr', subject: 'Witness summons · case 2027/88', time: '09:00', date: '18 Nov', unread: false,
    body: [
      'Defendant: Kenan Uslu. Charge: Intentional homicide.',
      'You are required to appear before the court on Monday 29.11.2027 at 10:00 to be heard as a witness.',
      'Failure to appear may result in an order for you to be brought by force.',
    ],
  },
  {
    id: 'm3', from: 'Anadolu Chief Prosecutor\'s Office', addr: 'savcilik@adalet.gov.tr', subject: 'Pre-hearing information', time: '11:20', date: '24 Nov', unread: false,
    body: [
      'Recep Bey,',
      'We will meet you at the courthouse entrance at 09:30 on Monday. Don\'t forget to bring the original photo; a copy may not be enough.',
    ],
  },
  {
    id: 'm4', from: 'GazAlarm', addr: 'destek@gazalarm.com', subject: 'Your device has been paired', time: '18:26', date: '21 Nov', unread: false,
    body: [
      'Your CO detector is now linked to your phone.',
      'Carbon monoxide levels, alarms and device status (battery, connection) will be sent to you as notifications in real time.',
    ],
  },
];

export const SMS = [
  { from: 'Bursa Metropolitan', text: 'Heavy snow expected from Friday night. Residents using stoves, please keep rooms ventilated.', time: '26 Nov' },
  { from: 'GazAlarm', text: 'Setup complete. Device name: Living room.', time: '21 Nov' },
  { from: 'Uludağ Pharmacy', text: 'Your blood pressure medication is ready.', time: '23 Nov' },
];

export const NOTES = [
  { id: 'n1', title: 'car', date: '19 Nov 23:12', body: "grey doblo 34 RK 0712\nacross the road for three days\nsomeone sits in it in the evenings, smoking\ntold the police. they said put it in writing", ev: 'watch_note' },
  { id: 'n2', title: 'monday', date: '25 Nov', body: "07:00 bus station, esra will meet me\nID, summons\ndon't forget the envelope (cupboard top shelf)\ntie?" },
  { id: 'n3', title: 'medicines', date: '23 Nov', body: "blood pressure 1 in the morning\nno other medicine. i don't take sleeping pills (dr. aksu)" },
];

export const PHOTOS = [
  { id: 'p_table', art: "cafe|yavuz abi's erzurum tea · two glasses|night", date: '26 Nov 2027', time: '22:05', file: 'IMG_20271126_220511.jpg', cam: 'Rear camera', size: '2.2 MB', loc: 'Tophane, Osmangazi', ev: 'table_photo' },
  { id: 'p_plate', art: 'car|34 RK 0712|night|#8A8D91', date: '19 Nov 2027', time: '23:10', file: 'IMG_20271119_231004.jpg', cam: 'Rear camera · Night mode', size: '1.7 MB', loc: 'Tophane Sk., opposite pavement', ev: 'plate_photo' },
  { id: 'p_chimney', art: 'receipt|ULUDAĞ CHIMNEY SWEEP · 20.11.2027 · Tophane Sk. No:14 · Stove + chimney cleaned · PAID', date: '20 Nov 2027', time: '14:12', file: 'IMG-20271120-WA0003.jpg', cam: 'Saved from chat', size: '0.4 MB', loc: '—', ev: 'chimney_receipt' },
  { id: 'p_detector', art: 'doc|GAZALARM CO DETECTOR · linked to phone ✓', date: '21 Nov 2027', time: '18:27', file: 'IMG_20271121_182740.jpg', cam: 'Rear camera', size: '1.9 MB', loc: 'Tophane, Osmangazi' },
  { id: 'p_summons', art: 'doc|WITNESS SUMMONS · 29.11.2027 10:00', date: '18 Nov 2027', time: '09:14', file: 'IMG_20271118_091422.jpg', cam: 'Rear camera', size: '2.0 MB', loc: 'Tophane, Osmangazi' },
  { id: 'p_shop', art: 'shop|AYDIN OTO · 7|day|#C25B2B', date: '30 Jun 2025', time: '18:00', file: 'IMG_20250630_180002.jpg', cam: 'Rear camera', size: '3.2 MB', loc: 'Ataşehir industrial estate' },
  { id: 'p_esra', art: 'portrait|esra · kadıköy|day|#B04A4A', date: '14 Sep 2027', time: '16:20', file: 'IMG_20270914_162033.jpg', cam: 'Rear camera', size: '2.8 MB', loc: 'Kadıköy, Istanbul' },
  { id: 'p_snow', art: 'street|TOPHANE|snow', date: '25 Nov 2027', time: '08:10', file: 'IMG_20271125_081019.jpg', cam: 'Rear camera', size: '2.5 MB', loc: 'Tophane, Osmangazi' },
];

export const KARE = {
  me: { user: 'recepusta61', name: 'Recep Aydın', bio: 'Aydın Oto · 1994–2025\nretired now', posts: 4, followers: '37', following: 9 },
  stories: [
    { user: 'fikret.yucel', color: '#9A4A4A', art: 'street|OSMANGAZİ KÖPRÜSÜ|night', time: '12 h', caption: 'heading home. head all over the place', meta: 'Osmangazi Bridge · Fri 22:58', ev: 'fikret_story' },
    { user: 'esraaydin', color: '#B04A4A', art: 'portrait|with dad · big day on monday|day|#B04A4A', time: '1 d', caption: 'the most honest man in the world', meta: 'From gallery · 14 September' },
  ],
  feed: [
    { user: 'esraaydin', color: '#B04A4A', art: 'shop|AYDIN OTO · 7|day|#C25B2B', loc: 'Ataşehir', likes: '88', caption: "31 years. last day at the shop. my dad 🧡", time: 'June 2025', comments: [['recepusta61', 'my girl']] },
    { user: 'hayri.sonmez', color: '#6F7A66', art: 'building|14|snow', loc: 'Tophane, Bursa', likes: '6', caption: "Available from January. Ground floor with stove, to let. Serious enquiries only.", time: '9 days ago', comments: [] },
  ],
  myGrid: ['shop|AYDIN OTO · 7|day|#C25B2B', 'street|TOPHANE|snow', 'portrait|esra|day|#B04A4A', 'cafe||night'],
};

export const VOICE = {
  name: 'Recording: for Monday',
  date: '25 Nov 2027, 21:30',
  dur: 76,
  ev: 'rehearsal',
  lines: [
    [1, '[stove crackling]', 'sfx'],
    [4, "Recep: Your honour... March 2026, half past eleven at night. Selda Hanım's car was in the shop, it needed new front brake pads.", 'v1'],
    [15, "Recep: There was a knock at the door. A man. He said \"Kenan Bey sends his regards, I'm going to take a look at the car.\" Nobody touches anything in my shop without me knowing.", 'v1'],
    [28, '[cough]', 'sfx'],
    [31, 'Recep: I took his photo. Secretly. He was at the brake line.', 'v1'],
    [40, "Recep: The original photo's in the envelope. Top shelf of the cupboard. And a copy for Esra...", 'v1'],
    [50, "Recep: No. I won't drag Esra into this.", 'v1'],
    [56, '[long silence]', 'sfx'],
    [62, 'Recep: Selda Hanım always brought tea when she came to the shop. She was like a daughter to me.', 'v1'],
    [72, '[recording stopped]', 'sfx'],
  ],
};

export const VOICE_OTHERS = [['Recording: for Monday (1)', '23 Nov 2027 · 22:05', 48], ['Recording 003', '19 Nov 2027 · 10:40', 12]];

export const NOTIF_HISTORY = [
  { app: 'Chat', who: 'Esra (my girl)', text: 'hayri bey called. dad please pick up', time: 'Sat 10:15' },
  { app: 'Chat', who: 'Hayri Bey (landlord)', text: 'i can smell coal smoke recep bey!!', time: 'Sat 09:25' },
  { app: 'GazAlarm', who: 'Living room', text: 'Detector offline: battery compartment opened. CO monitoring stopped.', time: 'Sat 00:07', key: true, ev: 'detector_off' },
  { app: 'GazAlarm', who: 'Living room', text: 'CO level 9 ppm · normal', time: 'Fri 23:58' },
  { app: 'Chat', who: 'Esra (my girl)', text: 'ok daddy ❤️ im glad youre going but im scared', time: 'Fri 23:25' },
  { app: 'Messages', who: '0532 400 77 07', text: "Don't call this number again. It will be done before Monday.", time: 'Fri 22:21', key: true, ev: 'order_sms' },
  { app: 'Chat', who: 'Yavuz Abi (coffee house)', text: 'abi bringing the erzurum tea, there in 10 mins', time: 'Fri 21:50' },
  { app: 'Chat', who: 'Fikret', text: 'im going back. damn you', time: 'Fri 21:22' },
  { app: 'GazAlarm', who: 'Living room', text: 'CO level 7 ppm · normal', time: 'Fri 20:00' },
  { app: 'Chat', who: 'Bülent Uslu', text: "im asking one last time. your daughter lives in kadıköy doesnt she…", time: 'Thu 21:44' },
];

export const CONTACTS = [['Esra (my girl)', '#B04A4A'], ['Yavuz Abi (coffee house)', '#8A6A4A'], ['Hayri Bey (landlord)', '#6F7A66'], ['Fikret', '#9A4A4A'], ['Bülent Uslu', '#3F5F8A'], ['Nuri (café)', '#7E6A3C'], ["Anadolu Prosecutor's Office", '#2E4A6F']];

export const PAIRS = [
  [['plate_photo', 'ride_msg'], "The grey Doblo that had been watching the house for three days belongs to \"Yavuz abi from the coffee house\" who drove Recep to hospital. Their meeting was no accident."],
  [['borrow_msg', 'order_sms'], "Yavuz called a number from Recep's phone; shortly afterwards that number replied: \"it will be done before Monday\"."],
  [['detector_off', 'chimney_receipt'], "The chimney was cleaned three weeks ago, and the detector battery was removed at 00:07. This was no accident."],
  [['table_photo', 'kahve_left'], "Yavuz left the coffee house with Recep at 21:40; at 22:05 there are two glasses on Recep's table."],
  [['fikret_story', 'borrow_msg'], "Fikret was on the bridge at 22:58; Recep was still texting at 23:20."],
];

export const TIMELINE = [
  ['26 Nov 23:40', "Recep's last message", false],
  ['27 Nov 01:00', 'Autopsy: time of death 01:00 – 04:00', true],
  ['27 Nov 09:40', 'Landlord breaks the door down, body found', false],
  ['29 Nov 10:00', 'Kenan Uslu trial, hearing', false],
];

export const TIPS = {
  p_table: "22:05. How many glasses are on the table? Whose?",
  p_plate: 'Recep wrote this plate down somewhere else too.',
  voice: "The envelope was on the top shelf of the cupboard. What does the autopsy report say about that shelf?",
  notif: 'Friday 22:21 and Saturday 00:07. Neither appears anywhere else on the phone.',
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 35, title: 'Bursa', text: "The 61-year-old man poisoned by his stove in Osmangazi turns out to have been the key witness in the Kenan Uslu trial in Istanbul." },
  { id: 'esra1', kind: 'msg', chat: 'esra', after: 80, texts: ['they said you have dads phone', 'there was a guy called yavuz. dad mentioned him every time we talked these last two weeks', 'dad never trusted anyone that fast'] },
  { id: 'r_fikret', kind: 'radio', ev: 'fikret_story', text: "Commissioner Aylin: Fikret's car went over the bridge at 22:58, there's a toll record. Recep was still texting at 23:20. Fikret's a liar, but he's not a killer." },
  { id: 'bulent1', kind: 'msg', chat: 'bulent', after: 150, texts: ['To whoever is reading this number:', "I had nothing whatsoever to do with Recep Usta's death.", 'My lawyer will be in touch.'] },
  { id: 'r_plate', kind: 'radio', ev: 'plate_photo', text: "Commissioner Aylin: 34 RK 0712 is a rental. Rented by Yavuz Kır. Not Kara, Kır. They always pick a fake surname close to the real one, so they don't forget it." },
  { id: 'r_order', kind: 'radio', ev: 'order_sms', text: "Commissioner Aylin: 0532 400 77 07... Wait. I know this number. Put it in the file. And don't tell anyone. Anyone." },
];

export const ACCUSE = {
  who: [
    { id: 'yavuz', label: 'Yavuz Kır' },
    { id: 'bulent', label: 'Bülent Uslu' },
    { id: 'fikret', label: 'Fikret Yücel' },
    { id: 'hayri', label: 'Hayri Sönmez' },
    { id: 'accident', label: 'Nobody, stove poisoning' },
  ],
  why: [
    { id: 'silence', label: 'Silencing the witness: he was testifying on Monday' },
    { id: 'rent', label: 'Rent arrears, getting him out' },
    { id: 'lie', label: 'His own false statement coming out' },
    { id: 'robbery', label: 'Theft' },
  ],
  answer: { who: 'yavuz', why: 'silence' },
  claims: [
    { text: "Recep abi and I played okey at the coffee house and said goodbye at the door at 21:40. I went home. I never went to his house.", ok: ['table_photo', 'kahve_left'], reply: "Fine, I had a glass of tea. Half an hour. Then I left. I didn't mention it because I was scared I'd get into trouble." },
    { text: "I met Recep abi at the coffee house two weeks ago. Pure chance. I'm a builder from Erzurum, I wasn't following anyone.", ok: ['plate_photo', 'watch_note', 'ride_msg'], reply: "The car's a rental... I was looking for work in Bursa, I was sleeping in the car. That street was quiet." },
    { text: "I never even touched his phone. I've got my own phone, I didn't call anyone.", ok: ['borrow_msg'], reply: "My battery was dead. I called my boss. Said I'd be late for work tomorrow. Is that a crime?" },
    { text: "The stove was old, the chimney was blocked. The landlord hadn't had it cleaned in years. It was an accident.", ok: ['chimney_receipt', 'detector_off'], reply: "I took the battery out. If it went off, Recep abi would have woken up. I wanted him to sleep... I closed the damper too." },
    { text: "I don't take orders from anyone. I've never seen that number in my life.", ok: ['order_sms'], reply: "I don't call that number. It calls me. Money comes, an address comes, a date comes. I don't know who it is. And if I did, I wouldn't tell you. You don't want to know either, Commissioner." },
  ],
};

export const ENDING = {
  title: 'Yavuz Kır was arrested at 19:40.',
  paras: [
    "For six hours he stared at the table. When an envelope was found in the boot of the rented Doblo, he said one sentence: \"I don't call that number. It calls me.\"",
    "He had rented the Doblo two days after Recep's Bursa address went into police records. He played okey at the coffee house, drove Recep to hospital, brought him tea. On Friday night he said \"my battery's dead\" and called a number from Recep's phone; the answer came back as an SMS. Then he put the drug in the tea, took the detector's battery out, closed the stove's damper, took the envelope, and deleted the message and the call.",
    "At Monday's hearing, Recep Aydın's statement to the prosecutor was read out. The photo from the envelope went into the file as evidence: midnight, under a car, a man bent over the brake line. Esra sat in the front row, holding the tie her father never got to wear.",
    "That evening Commissioner Aylin opened the radio: \"Three places knew Recep's Bursa address. His daughter, his landlord, and the desk that turned down his protection request. 0532 400 77 07. It was in Selda Yurt's file. It was at the port in İzmir. It was on the Beyoğlu radio DJ's phone. Now it's here. Whose number is this?\"",
  ],
  art: 'street|TOPHANE|snow',
  credit: 'Tophane Sk. No:14, Osmangazi',
  motive: "You had the right man but the wrong motive. His lawyer called it \"a theft between two friends\". The link to the trial dropped out of the file, and the number went with it.",
  weak: "You couldn't break the lies in Yavuz's statement. He barely spoke anyway. Forty-eight hours later he walked out the door, and someone was waiting for him.",
  wrong: {
    bulent: "Bülent Uslu's offers and his threat about Esra went into a separate file. But that night he was at a wedding in Istanbul; a hundred people saw him. The real killer was long gone from Bursa.",
    fikret: "Fikret was on the Osmangazi Bridge at 22:58, and Recep was still texting at 23:20. He'll be tried separately for his false statement. But he didn't kill Recep.",
    hayri: "Hayri Bey had the chimney cleaned three weeks earlier, and the receipt was still there. He was the one who broke the door down and found Recep; for days he couldn't stop talking about the smell.",
    accident: "The case was closed as stove poisoning. On Monday the witness seat stayed empty. Kenan Uslu's lawyer called it \"the collapse of the indictment\".",
  },
};
