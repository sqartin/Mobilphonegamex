// Chapter 27: "The Will". Case data.

export const META = { title: 'The Will', place: 'Kaleiçi, Edirne', season: 3 };

export const CASE = {
  id: 27,
  fileNo: '2027/1020',
  owner: 'Nermin Tunalı',
  tagline: "They said Nermin Hanım died in her sleep. She had an appointment with the notary at half past nine.",
  briefing: [
    "Her granddaughter Ege has been calling since 07:40: \"My grandmother's insulin app shows a dose at 02:14 last night. Nobody injects at that hour.\"",
    "20 October, 07:05. Kaleiçi, Edirne. The live-in carer, Songül Ay, finds 81-year-old Nermin Tunalı dead in bed. The family doctor says \"heart failure, diabetes-related\".",
    "Under a will changed two weeks ago, the historic Tunalı house goes to the carer. Nermin Hanım was due at the notary this morning at 09:30.",
  ],
  radio: "The Edirne prosecutor is about to sign this off as natural causes. The granddaughter won't let it go, and something's bothering me too. This is an 81-year-old woman's phone: don't rush it, read slowly.",
  phone: "Found on the bedside table, on charge. Text size at maximum. Locked with a four-digit PIN.",
  pinHints: [
    "According to Ege, her grandmother made every password her wedding year written backwards. Work out the wedding year from the anniversary in the file.",
    "Their 50th anniversary was in 2018, so they married in 1968. Backwards: 8691.",
  ],
  date: 'Wednesday, 20 October', dateShort: 'Wed 20 Oct', clock: '08:40', battery: 64,
  rain: true, wifi: 'TunaliKonak', device: 'Nova 6',
  weather: { temp: '9°', place: 'Edirne, rain', city: 'Edirne', now: 'Rain · Feels like 6°', desc: 'Easing in the afternoon', note: "Tuesday night, 01:00 to 04:00: steady rain. The Meriç river is running high." },
  lock: [
    ['Ege 💙 (11)', 'babaanne please pick up', '08:12'],
    ['İnsülinim', 'Daily report ready: 2 doses logged', '07:00', 'mail'],
    ['Vildan (upstairs)', 'abla are you ok your light is on', '02:20'],
    ['Edirne 2nd Notary', 'Reminder of your appointment on 20.10.2027 at 09:30.', 'Yesterday 18:00', 'sms'],
  ],
  question: "Who is responsible for Nermin Hanım's death?",
  room: 'Interview room · Edirne Police · 14:30',
  victim: {
    name: 'Nermin Tunalı',
    age: 81,
    job: 'Retired history teacher',
    facts: [
      ['Address', 'Kaleiçi, Maarif Cad. No:19, Edirne (a two-storey historic house)'],
      ['Found', '20 October 07:05, in her bedroom, by her carer'],
      ['Husband', "Kemal Tunalı (died 2019). They celebrated their 50th wedding anniversary in the summer of 2018, opposite the Selimiye."],
      ["Granddaughter's statement", "\"Babaanne made every password the year they got married, backwards. 'Nobody will ever think of it,' she used to say.\""],
      ['Health', 'Type 2 diabetes, insulin in the evenings. Rheumatism: she can barely use her left hand.'],
    ],
    reportTitle: 'Preliminary autopsy report',
    coroner: "Time of death between 02:00 and 04:00. Signs of severe hypoglycaemia. Two injection marks on the abdomen: the evening dose on the right side, in the usual place; the second on the lower left, fresh. Nermin Hanım always injected with her right hand, on the right side.",
    pin: '8691',
    lockType: 'pin',
  },
  suspects: [
    { id: 'songul', name: 'Songül Ay', role: 'Live-in carer, with her for two years', note: "She found the body. Says she went to bed at 23:00 and slept until morning. Under the new will the house goes to her.", color: '#7A5BA8' },
    { id: 'levent', name: 'Levent Tunalı', role: 'Her son, lives in Istanbul', note: "His business went under and he's in debt. He turned up unannounced on Tuesday evening and had a shouting match with his mother: \"Sell this house before you die.\" The neighbours heard.", color: '#3F6FA8' },
    { id: 'cemil', name: 'Cemil Özbay', role: 'Neighbour, boutique hotel owner', note: "He's been making offers on the house for months to turn it into a hotel. His car was outside the door at 22:34 on Tuesday night.", color: '#A8763F' },
    { id: 'dilek', name: 'Dilek Saran', role: 'Home care nurse', note: "She changed the insulin dose on Monday. Songül says \"the nurse may have set the dose wrong\".", color: '#4F9A8A' },
  ],
};

export const EVIDENCE = {
  will_photo:     { title: 'New will: the house to Songül Ay', time: '5 Oct 11:20', note: "The will changed two weeks ago. Beneficiary: Songül Ay.", app: 'Gallery', key: true },
  notary_appt:    { title: 'Notary: 5 October appointment, contact 0543 612 21 08', time: '1 Oct 16:02', note: "The phone number that booked the will appointment isn't Nermin Hanım's.", app: 'Mail', key: true },
  phone_list:     { title: 'Note: "Songül kızım 0543 612 21 08"', time: '—', note: "The number that booked the notary is Songül's.", app: 'Notes' },
  hidden_calls:   { title: "Levent's missed calls: not in the call log", time: '17 Oct 20:05', note: "Levent never appears in the call history, but five missed calls are still in the notification history. Someone deleted the log entries.", app: 'Settings', key: true },
  levent_plea:    { title: 'Levent: "mum ive been calling for three weeks, why dont you answer"', time: '14 Oct 21:30', note: "Levent was calling. Meanwhile Nermin Hanım told Ege \"my son doesn't call any more\".", app: 'Chat' },
  revert_appt:    { title: 'Notary: 20 October 09:30, "revocation of will"', time: '19 Oct 11:40', note: "Nermin Hanım was going to revoke the will the next morning.", app: 'Mail', key: true },
  songul_knew:    { title: 'Songül\'s deleted message: "whats this notary appointment on wednesday??"', time: '19 Oct 18:12', note: "Songül knew about the appointment. She deleted the message that night; it's still in the notification history.", app: 'Settings', key: true },
  voice_night:    { title: 'Unsent voice message, 02:11', time: '20 Oct 02:11', note: "Nermin Hanım is awake at 02:11. Songül is in the room, saying \"one more dose\".", app: 'Voice Recorder', key: true },
  insulin_report: { title: 'İnsülinim: 40 units at 02:14', time: '20 Oct 02:14', note: "The evening dose was 14 units at 21:02. Then another 40 units at 02:14: almost three times as much.", app: 'Mail', key: true },
  nurse_rule:     { title: 'Nurse Dilek: "absolutely no extra dose at night"', time: '18 Oct 10:15', note: "Written instruction: even with a high reading, no extra dose at night; call the nurse first.", app: 'Chat', key: true },
  glucose_last:   { title: 'Songül: "sugar 148, injection done 14 units ✓"', time: '19 Oct 21:03', note: "Her evening blood sugar was normal. There is no record of any reading during the night.", app: 'Chat' },
  levent_fight:   { title: 'Nermin to Ege: "levent came, shouted at me to sell the house"', time: '19 Oct 21:40', note: "The row was real. But Levent slammed the door and left at 21:30.", app: 'Chat' },
  levent_story:   { title: "Levent's story: night bus, Silivri", time: '20 Oct 01:58', note: "At the time of death Levent was on the road to Istanbul, 170 km from Edirne.", app: 'Kare', alibi: 'levent' },
  cemil_offer:    { title: 'Cemil: "my final offer is 18 million"', time: '16 Oct 12:00', note: "He's applying pressure. But he has neither a key to the house nor access to the insulin.", app: 'Mail' },
  cemil_car:      { title: "Photo: Cemil's car at the door, 22:34", time: '19 Oct 22:34', note: "A car at the door at night. Three and a half hours before the time of death.", app: 'Gallery' },
  dilek_dose:     { title: 'Nurse Dilek: "i raised the dose from 12 to 14"', time: '18 Oct 10:12', note: "A small change, in writing. Nothing to do with 40 units.", app: 'Chat' },
  pen_setup:      { title: 'Ege: "i linked the pen to your phone, every dose gets logged"', time: '13 Oct 20:20', note: "For a week the pen had been logging every dose, with the time, to the phone. Songül didn't know.", app: 'Chat' },
};

export const HINTS = [
  'The PIN is a four-digit year written backwards. Which year was the 50th wedding anniversary?',
  "Read the chat with Ege from the start. What does she say about the insulin pen?",
  "Levent says \"I called every week\", but he isn't in the call history. Check Settings > Notifications.",
  "Whose number booked the will appointment? There's a list of numbers in Notes.",
  "A message was deleted in Songül's chat. When, and why, might it have been deleted?",
  "A voice recording started at 02:11. Check the Voice Recorder.",
  "Read the nurse's instruction and the evening reading in the care group. Was there any reason for an extra dose at night?",
];

export const CHATS = [
  {
    id: 'ege', name: 'Ege 💙', initials: 'E', color: '#3F6FA8', last: '08:12', unread: 11,
    status: 'online',
    days: [
      { day: '13 October', msgs: [
        ['them', 'babaanne i linked the pen to your phone 💙', '20:18'],
        ['them', 'now every dose gets logged with the time, i can see it from istanbul too', '20:20', { ev: 'pen_setup' }],
        ['me', "Well done, my clever girl. I don't understand these things, but you do.", '20:31'],
      ]},
      { day: '15 October', msgs: [
        ['me', "Ege dear, Levent doesn't call me at all any more. It's been three weeks.", '19:02'],
        ['them', 'babaanne he says hes been calling you?? he told me you never pick up', '19:10'],
        ['me', "The phone is always next to me, dear. It didn't ring.", '19:12'],
        ['them', 'thats so weird. is songül abla messing with your phone', '19:13'],
        ['me', "Of course not. What would I do without Songül.", '19:20'],
      ]},
      { day: '18 October', msgs: [
        ['me', "Ege dear, I've been thinking. I'm going to take the will back. Your grandfather's house is yours.", '21:05'],
        ['them', 'babaanne 😭', '21:06'],
        ['them', 'shall i book you a notary appointment', '21:06'],
        ['me', "Book it, dear. Don't tell Songül yet, I don't want to hurt her.", '21:10'],
      ]},
      { day: '19 October', msgs: [
        ['them', 'appointment done! tomorrow 09:30. its in your email', '11:42'],
        ['me', 'Levent came. He shouted. Says sell the house, he has debts. He slammed the door and left.', '21:40', { ev: 'levent_fight' }],
        ['them', 'babaanne please dont be upset', '21:44'],
        ['them', 'ill call you after the notary tomorrow', '21:44'],
        ['me', 'My heart feels a little tight. Songül did my injection, I\'m going to bed. I love you very much.', '22:02'],
      ]},
      { day: '20 October', msgs: [
        ['them', 'babaanne??', '07:40'],
        ['them', 'the app says theres a dose at 02:14, 40 units?? whats that', '07:41'],
        ['them', 'songül abla isnt answering', '08:05'],
        ['them', 'babaanne please pick up', '08:12'],
      ]},
    ],
  },
  {
    id: 'levent', name: 'Levent (my son)', initials: 'L', color: '#3F6FA8', last: '08:20', unread: 7,
    status: 'last seen 08:21',
    days: [
      { day: '28 September', msgs: [
        ['them', 'mum i called, you didnt pick up', '18:52'],
      ]},
      { day: '6 October', msgs: [
        ['them', 'mum what were you doing at the notary? the whole neighbourhood is talking', '13:15'],
      ]},
      { day: '14 October', msgs: [
        ['them', 'mum ive been calling for three weeks, why dont you answer', '21:30', { ev: 'levent_plea' }],
        ['them', 'did i do something', '21:31'],
      ]},
      { day: '19 October', msgs: [
        ['them', 'im on the bus. sorry i shouted mum', '23:05'],
        ['them', 'ege told me, ill come to the notary with you tomorrow. lets not sell the house, youre right', '23:06'],
      ]},
      { day: '20 October', msgs: [
        ['them', 'mum ege called. whats going on', '08:20'],
      ]},
    ],
  },
  {
    id: 'songul', name: 'Songül kızım', initials: 'S', color: '#7A5BA8', last: 'Yesterday 18:20', unread: 0,
    status: 'last seen 07:58',
    days: [
      { day: '5 October', msgs: [
        ['them', 'The taxi is at the door Nermin Hanım, I put your ID in your bag', '10:05'],
        ['me', 'Coming, dear.', '10:07'],
      ]},
      { day: '12 October', msgs: [
        ['them', 'im at the market, got quinces, ill make dessert tonight', '11:20'],
        ['me', 'What would I do without you.', '11:31'],
      ]},
      { day: '19 October', msgs: [
        ['them', 'This message was deleted', '18:12', { deleted: true }],
        ['them', 'got the pen needles from the pharmacy, on my way', '18:20'],
      ]},
    ],
  },
  {
    id: 'bakim', name: 'Nermin Hanım Care 🌿', initials: 'NC', color: '#4F9A8A', last: '08:31', unread: 3, group: true,
    status: 'Nurse Dilek, Songül, Ege, You',
    days: [
      { day: '18 October', msgs: [
        ['Nurse Dilek', 'Readings have been high all week. I\'ve raised the evening dose from 12 to 14 units.', '10:12', { ev: 'dilek_dose' }],
        ['Nurse Dilek', 'Important: absolutely no extra dose at night. Even if the reading is high, call me first. If it drops below 70, fruit juice.', '10:15', { ev: 'nurse_rule' }],
        ['Songül', 'Ok nurse 👍', '10:20'],
        ['Ege', 'thank you dilek hanım 💙', '10:24'],
      ]},
      { day: '19 October', msgs: [
        ['Songül', 'Sugar 148, injection done 14 units right side ✓', '21:03', { ev: 'glucose_last' }],
        ['Nurse Dilek', 'Good 👍 Fasting reading tomorrow at 08:00.', '21:20'],
      ]},
      { day: '20 October', msgs: [
        ['Nurse Dilek', 'Songül Hanım, fasting reading?', '08:02'],
        ['Songül', 'Dilek Hanım, Nermin Hanım has passed away', '08:30'],
        ['Ege', '?????', '08:31'],
      ]},
    ],
  },
  {
    id: 'vildan', name: 'Vildan (upstairs)', initials: 'V', color: '#B8695B', last: '02:21', unread: 2,
    status: 'last seen 07:30',
    days: [
      { day: '17 October', msgs: [
        ['them', 'abla i made quince jam, bringing you some', '16:40'],
        ['me', 'You shouldn\'t have, Vildan dear. Come and have a coffee.', '16:52'],
      ]},
      { day: '20 October', msgs: [
        ['them', 'abla are you ok your light is on', '02:20'],
        ['them', "songüls light is on too, did something happen", '02:21'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Ege 💙', type: 'missed', time: '08:10', day: 'Today' },
  { name: 'Ege 💙', type: 'missed', time: '07:44', day: 'Today' },
  { name: 'Ege 💙', type: 'out', time: '22:05', day: 'Yesterday', dur: '4 min' },
  { name: 'Edirne 2nd Notary', type: 'in', time: '11:30', day: 'Yesterday', dur: '3 min' },
  { name: 'Nurse Dilek', type: 'in', time: '10:05', day: '18 Oct', dur: '6 min' },
  { name: 'Vildan (upstairs)', type: 'in', time: '16:35', day: '17 Oct', dur: '2 min' },
  { name: 'Songül kızım', type: 'in', time: '11:18', day: '12 Oct', dur: '1 min' },
  { name: 'Ege 💙', type: 'in', time: '19:15', day: '15 Oct', dur: '18 min' },
];

export const MAILS = [
  {
    id: 'm1', from: 'İnsülinim', addr: 'rapor@insulinim.app', subject: 'Daily dose report · 20 October', time: '07:00', date: '20 Oct', unread: true, ev: 'insulin_report',
    body: [
      'Pen: NovoKalem · User: Nermin Tunalı',
      '19 Oct 21:02 · 14 units',
      '20 Oct 02:14 · 40 units ⚠ Unusually high dose',
      'No other pen activity in the last 24 hours.',
      'This report is also shared with ege.tunali@posta.com.',
    ],
  },
  {
    id: 'm2', from: 'Edirne 2nd Notary', addr: 'randevu@edirne2noter.org', subject: 'Appointment confirmed · 20.10.2027', time: '11:40', date: '19 Oct', unread: false, ev: 'revert_appt',
    body: [
      'Dear Nermin Tunalı,',
      'Your appointment has been booked: Wednesday 20.10.2027, 09:30.',
      'Service: Revocation of will and drafting of a new will.',
      'Contact: ege.tunali@posta.com',
      'Please bring your ID card.',
    ],
  },
  {
    id: 'm3', from: 'Edirne 2nd Notary', addr: 'randevu@edirne2noter.org', subject: 'Appointment confirmed · 05.10.2027', time: '16:02', date: '1 Oct', unread: false, ev: 'notary_appt',
    body: [
      'Dear Nermin Tunalı,',
      'Your appointment has been booked: Tuesday 05.10.2027, 10:30.',
      'Service: Drafting of a will (official form).',
      'Booked from contact number: 0543 612 21 08',
    ],
  },
  {
    id: 'm4', from: 'Cemil Özbay', addr: 'cemil@ozbaykonak.com', subject: 'My final offer', time: '12:00', date: '16 Oct', unread: false, ev: 'cemil_offer',
    body: [
      'Dear Nermin Hanım,',
      'My final offer for the house is 18 million lira. That is well above the market.',
      'There is talk at the council of new rules for listed buildings. If they pass, the value of this house will halve. I want you to know that.',
      'I await your answer. Kind regards.',
    ],
  },
  {
    id: 'm5', from: 'Trakya Univ. Hospital', addr: 'randevu@trakya.edu.tr', subject: 'Check-up reminder', time: '09:00', date: '11 Oct', unread: false,
    body: ['Your endocrinology check-up is on 2 November 2027 at 10:15.'],
  },
];

export const SMS = [
  { from: 'Edirne 2nd Notary', text: 'Reminder of your appointment on 20.10.2027 at 09:30. Please bring your ID card.', time: '19 Oct 18:00' },
  { from: 'Ziraat Bankası', text: 'Your pension has been paid into your account.', time: '17 Oct' },
  { from: 'Şifa Eczanesi', text: 'Your insulin pen needles are ready for collection.', time: '19 Oct 15:10' },
];

export const NOTES = [
  { id: 'n1', title: 'Phone numbers', date: '—', body: "(written by Ege)\nEge 0535 208 44 19\nLevent 0533 771 40 12\nSongül kızım 0543 612 21 08\nNurse Dilek 0542 390 17 65\nVildan upstairs 0544 118 63 02", ev: 'phone_list' },
  { id: 'n2', title: 'Medicines', date: '18 Oct', body: "Morning: 1 blood pressure tablet\nEvening 21:00: insulin, 14 units (Songül does it)\nNO EXTRA DOSE AT NIGHT (Dilek Hanım)\nSugar under 70: fruit juice" },
  { id: 'n3', title: 'To Kemal', date: '12 Oct', body: "The quinces turned yellow today. If you were here we'd make jam, you'd stir and I'd complain.\nLevent doesn't call. Ege has grown up.\nI always said I'd never leave our house to anyone. I don't know, Kemal. My head is muddled." },
];

export const PHOTOS = [
  { id: 'p_will', art: 'doc|WILL · Beneficiary: Songül Ay · 05.10.2027', date: '5 Oct 2027', time: '11:20', file: 'IMG_20271005_112012.jpg', cam: 'Rear camera', size: '2.3 MB', loc: 'Edirne 2nd Notary', ev: 'will_photo' },
  { id: 'p_cemil', art: 'car|22 AFC 418|night|#2B2B2B', date: '19 Oct 2027', time: '22:34', file: 'IMG_20271019_223401.jpg', cam: 'Rear camera', size: '1.8 MB', loc: 'Outside Maarif Cad. No:19', ev: 'cemil_car' },
  { id: 'p_pen', art: 'bottle|NovoKalem·14 units', date: '13 Oct 2027', time: '20:15', file: 'IMG_20271013_201530.jpg', cam: 'Rear camera', size: '2.0 MB', loc: 'Kaleiçi, Edirne' },
  { id: 'p_quince', art: 'cafe|quince dessert · made by songül|day', date: '12 Oct 2027', time: '20:40', file: 'IMG_20271012_204011.jpg', cam: 'Rear camera', size: '2.4 MB', loc: 'Kaleiçi, Edirne' },
  { id: 'p_family', art: 'group|Bayram 2026 · Levent, Ege, me|day', date: '9 Jun 2026', time: '13:05', file: 'IMG_20260609_130512.jpg', cam: 'Rear camera', size: '3.3 MB', loc: 'Kaleiçi, Edirne' },
  { id: 'p_kemal', art: 'portrait|Kemal · our 50th · 1968–2018|dusk|#4A5A6A', date: '14 Jul 2018', time: '19:50', file: 'IMG_20180714_195002.jpg', cam: 'Rear camera', size: '2.9 MB', loc: 'Selimiye Mosque, Edirne' },
  { id: 'p_house', art: 'building|MAARİF CD. 19|rain', date: '2 Oct 2027', time: '16:10', file: 'IMG_20271002_161044.jpg', cam: 'Rear camera', size: '3.0 MB', loc: 'Kaleiçi, Edirne' },
];

export const KARE = {
  me: { user: 'nermin.ogretmen', name: 'Nermin Tunalı', bio: 'Retired history teacher\nEdirne 🌷', posts: 3, followers: '41', following: 12 },
  stories: [
    { user: 'leventtunali', color: '#3F6FA8', art: 'street|SİLİVRİ DİNLENME TESİSİ|night', time: '7 h', caption: 'mum was right. we\'ll talk it all through again', meta: 'Silivri · Wed 01:58', ev: 'levent_story' },
    { user: 'ege.tunali', color: '#5B8FC9', art: 'portrait|for babaanne 💙|day|#3F6FA8', time: '2 d', caption: 'the most stubborn history teacher in the world', meta: 'From gallery · taken 1 week ago' },
  ],
  feed: [
    { user: 'ozbaykonakotel', color: '#A8763F', art: 'building|ÖZBAY KONAK OTEL|dusk', loc: 'Kaleiçi, Edirne', likes: '318', caption: "Countdown to our second historic house in Kaleiçi ✨", time: '4 days ago', comments: [['vildan.k', 'which house?']] },
    { user: 'ege.tunali', color: '#5B8FC9', art: 'group|bayram · babaanne, dad, me|day', loc: 'Edirne', likes: '92', caption: 'my favourite house', time: 'June', comments: [['nermin.ogretmen', 'My darling ❤️']] },
  ],
  myGrid: ['building|MAARİF CD. 19|rain', 'portrait|Kemal|dusk|#4A5A6A', 'cafe||day'],
};

export const VOICE = {
  name: 'Voice message to Ege (not sent)',
  date: '20 Oct 2027, 02:11',
  dur: 82,
  ev: 'voice_night',
  lines: [
    [1, '[rain on the window]', 'sfx'],
    [4, "Nermin: Ege dear... I couldn't sleep, sweetheart. My heart's racing a little.", 'v1'],
    [12, "Nermin: Tomorrow at half past nine we're going to the notary. Your grandfather's house is yours. I promise.", 'v1'],
    [21, '[door creaks]', 'sfx'],
    [24, 'Nermin: Songül? Dear, what time is it?', 'v1'],
    [29, 'Songül: Your sugar has gone up, Nermin Hanım. I\'m going to give you one more dose.', 'v2'],
    [37, 'Nermin: You didn\'t measure it... You did my injection this evening.', 'v1'],
    [44, 'Songül: I measured it. While you were asleep. Uncover the left side, the right side is bruised.', 'v2'],
    [53, 'Nermin: Dilek Hanım said not at night...', 'v1'],
    [59, 'Songül: Is Dilek Hanım here? I\'m here. I\'ve been here for two years.', 'v2'],
    [68, '[rustle of bedding]', 'sfx'],
    [74, '[phone drops onto the pillow]', 'sfx'],
    [80, '[recording cuts off]', 'sfx'],
  ],
};

export const VOICE_OTHERS = [['Voice message to Ege', '15 Oct 2027 · 19:30', 41], ['Recording 002', '3 Oct 2027 · 09:12', 6]];

export const NOTIF_HISTORY = [
  { app: 'Chat', who: 'Ege 💙', text: 'babaanne please pick up', time: 'Wed 08:12' },
  { app: 'Mail', who: 'İnsülinim', text: 'Daily dose report · 20 October', time: 'Wed 07:00' },
  { app: 'Chat', who: 'Vildan (upstairs)', text: 'abla are you ok your light is on', time: 'Wed 02:20' },
  { app: 'İnsülinim', who: 'NovoKalem', text: 'Dose logged: 40 units', time: 'Wed 02:14' },
  { app: 'Chat', who: 'Songül kızım', text: 'whats this notary appointment on wednesday?? the notary sent a message to your phone', time: 'Tue 18:12', key: true, ev: 'songul_knew' },
  { app: 'Messages', who: 'Edirne 2nd Notary', text: 'Reminder of your appointment on 20.10.2027 at 09:30.', time: 'Tue 18:00' },
  { app: 'Phone', who: 'Levent (my son)', text: 'Missed call', time: '17 Oct 20:05', key: true, ev: 'hidden_calls' },
  { app: 'Phone', who: 'Levent (my son)', text: 'Missed call', time: '14 Oct 21:28', key: true, ev: 'hidden_calls' },
  { app: 'İnsülinim', who: 'NovoKalem', text: 'Pen linked to phone. Doses will be logged automatically.', time: '13 Oct 20:16' },
  { app: 'Phone', who: 'Levent (my son)', text: 'Missed call', time: '9 Oct 19:40' },
  { app: 'Phone', who: 'Levent (my son)', text: 'Missed call', time: '2 Oct 20:15' },
  { app: 'Phone', who: 'Levent (my son)', text: 'Missed call', time: '28 Sep 18:50' },
];

export const CONTACTS = [['Ege 💙', '#3F6FA8'], ['Levent (my son)', '#2F5F98'], ['Songül kızım', '#7A5BA8'], ['Nurse Dilek', '#4F9A8A'], ['Vildan (upstairs)', '#B8695B'], ['Edirne 2nd Notary', '#6F7A66']];

export const PAIRS = [
  [['notary_appt', 'phone_list'], "The will appointment was booked from Songül's phone number."],
  [['hidden_calls', 'levent_plea'], "Levent had been calling for weeks. The calls were wiped from the log before Nermin Hanım saw them."],
  [['songul_knew', 'revert_appt'], "Songül knew about the next morning's notary appointment. The will was going to be revoked that morning."],
  [['voice_night', 'insulin_report'], "At 02:11 Songül is in the room saying \"one more dose\"; at 02:14 the pen logs 40 units."],
  [['nurse_rule', 'glucose_last'], "Her evening sugar was 148 and the nurse had banned night doses. There was no reason at all for 40 units."],
];

export const TIMELINE = [
  ['19 Oct 21:02', 'Evening insulin dose: 14 units', false],
  ['20 Oct 02:00', 'Autopsy: time of death 02:00 – 04:00', true],
  ['20 Oct 07:05', 'Songül Ay finds the body', false],
  ['20 Oct 09:30', 'Notary appointment (missed)', false],
];

export const TIPS = {
  p_will: "5 October. Who booked this appointment?",
  p_cemil: '22:34. A car at the door at night. The autopsy puts the death after 02:00.',
  voice: "02:11. According to Songül, everyone in the house was asleep by then.",
  notif: "Levent's calls are here, but not in the call history. And a message deleted on Tuesday at 18:12.",
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 30, title: 'Edirne', text: "Retired teacher Nermin Tunalı, owner of the historic Tunalı house in Kaleiçi, has died. The neighbourhood is talking about the house going to her carer." },
  { id: 'ege1', kind: 'msg', chat: 'ege', after: 70, texts: ['are the police looking at this phone?', 'this is ege, her granddaughter', 'please look at that 02:14 dose. babaanne couldnt inject herself at night, her left hand doesnt work'] },
  { id: 'r_levent', kind: 'radio', ev: 'levent_story', text: "Commissioner Aylin: The bus company confirms it, Levent was on the 23:00 bus, rest stop in Silivri at 01:50. The shouting son was the easy answer. I don't like easy answers." },
  { id: 'levent1', kind: 'msg', chat: 'levent', ev: 'hidden_calls', texts: ['if you have this phone, let me tell you', 'i called my mother every week. she never picked up once', 'you can check my records, whatever you need'] },
  { id: 'songul1', kind: 'msg', chat: 'songul', count: 7, texts: ['they said the phone was given to you', 'Nermin Hanım was very confused lately, she mixed everything up', 'dont trust her messages too much. may she rest in peace'] },
  { id: 'r_voice', kind: 'radio', ev: 'voice_night', text: "Commissioner Aylin: I listened to the recording. Twice. I'm bringing Songül in; she was already waiting by the door with her umbrella. As if she'd been expecting the call." },
];

export const ACCUSE = {
  who: [
    { id: 'songul', label: 'Songül Ay' },
    { id: 'levent', label: 'Levent Tunalı' },
    { id: 'cemil', label: 'Cemil Özbay' },
    { id: 'dilek', label: 'Dilek Saran' },
    { id: 'accident', label: 'Nobody, natural causes' },
  ],
  why: [
    { id: 'will', label: 'The will and the house: it was about to be revoked' },
    { id: 'debt', label: 'Debt, selling the house' },
    { id: 'hotel', label: 'Turning the house into a hotel' },
    { id: 'mistake', label: 'Negligence, a wrongly set dose' },
  ],
  answer: { who: 'songul', why: 'will' },
  claims: [
    { text: "Nermin Hanım wanted the will herself. She booked the appointment herself too. All I did was call the taxi.", ok: ['notary_appt', 'phone_list'], reply: "She didn't understand the phone, I helped her. Is helping a crime now?" },
    { text: "Her son hadn't called in months. The poor woman was all alone. I was all she had.", ok: ['hidden_calls', 'levent_plea'], reply: "When he called she cried... I muted him so she wouldn't get upset. Then I deleted them. It was for her own good." },
    { text: "I knew nothing about any notary appointment on Wednesday. And so what if she had one, it was her right.", ok: ['songul_knew', 'revert_appt'], reply: "A message came up on her phone, I asked, yes. She didn't tell me. Two years I looked after her, and she didn't tell me." },
    { text: "I went to bed at 23:00 that night. I didn't go into her room until 07:00.", ok: ['voice_night', 'insulin_report'], reply: "...I went in. I heard her, she was sweating. It looked like her sugar was up." },
    { text: "Her sugar was high, I measured it. I gave her one dose, like the nurse said. That's all.", ok: ['nurse_rule', 'glucose_last'], reply: "Forty units. I did it. Two years I got up in the night, tucked her in, held her hand. Her son didn't come once. One phone call and she was going to take it all back, at half past nine in the morning. I just... didn't want the morning to come." },
  ],
};

export const ENDING = {
  title: 'Songül Ay was arrested at 16:05.',
  paras: [
    "She looked out of the window for a long time. Then she told them, without once raising her voice.",
    "She had come two years earlier through an advert. She understood Nermin Hanım's loneliness better than anyone. First she muted Levent's calls, then she wiped them from the log. She booked the will appointment from her own phone, and called the taxi herself.",
    "At 18:00 on Tuesday the notary's reminder appeared on the lock screen. Songül asked, got no answer, and deleted her message. At 02:11 she went into the room. She didn't know that the pen Ege had linked to the phone a week before was logging every dose.",
    "The will was revoked. The house went to Levent and Ege. Ege listened to her grandmother's unsent voice message as far as \"Your grandfather's house is yours. I promise.\" She has never listened to the rest.",
  ],
  art: 'building|MAARİF CD. 19|rain',
  credit: 'The Tunalı house, Kaleiçi',
  motive: "You had the right person but the wrong motive. Her lawyer called it \"an exhausted carer mixing up a dose\", and the case became manslaughter.",
  weak: "You couldn't break the lies in Songül's statement. She cried and said \"I looked after her for two years\". The prosecutor believed her.",
  wrong: {
    levent: "Levent was taken in. But the bus company's records and the Silivri stop put him 170 kilometres away at the time of death. He was released the next morning, at his mother's funeral.",
    cemil: "That night Cemil dropped his offer envelope in the letterbox and went back to his hotel reception; the cameras had him there until morning. He had no key, and no access to the insulin.",
    dilek: "Dilek Hanım's dose change was written down and correct. She was also the one who wrote that there must be no extra dose at night. When she was released, the first person she called was Ege, and she couldn't put the phone down for a long time.",
    accident: "The case was closed as natural causes. The house went to Songül Ay. Ege explained the pen's report to three more offices; nobody listened.",
  },
};
