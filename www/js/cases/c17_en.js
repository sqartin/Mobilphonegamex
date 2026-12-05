// "Mushroom Season": case data (Chapter 17, season 2).

export const META = { title: 'Mushroom Season', place: 'Kastamonu', season: 2 };

export const CASE = {
  id: 17,
  fileNo: '2027/0411',
  owner: 'Ilgaz Er',
  tagline: 'Opening night, a signature dish, a plate sent back. The chef never saw the morning.',
  briefing: [
    'At the bottom of the opening menu, in gold letters: "★ the chef\'s signature". Kastamonu, 10 April, the first night of Kökler restaurant.',
    'Chef Ilgaz Er, 41, collapsed in the kitchen in the middle of service at 21:50. He died in hospital at 03:20. Mushroom poisoning.',
    'In the dining room that night sat the famous critic who had called his cooking "rootless", and she had sent her plate back. The whole town is looking at her.',
  ],
  radio: "All of Kastamonu is talking about the critic. I'd like to talk about the mushrooms. The phone has a word password; the menu card is in the file, look at that.",
  phone: 'In the breast pocket of his chef\'s jacket. His wife Melek handed it over at the hospital. 9% battery. Locked with a word.',
  pinHints: ['The password is a word. Which dish did Ilgaz introduce himself with? Look for the starred dish on the menu card.', 'The starred dish: banduma.'],
  date: 'Sunday, 11 April', dateShort: 'Sun 11 Apr', clock: '07:30', battery: 9,
  rain: true, wifi: 'Kokler_Mutfak', device: 'Nova 7',
  weather: { temp: '8°', place: 'Kastamonu, rain', city: 'Kastamonu', now: 'Light rain · Feels like 5°', desc: 'Drizzle in the morning, clearing in the afternoon', note: "The week's rain set off the mushrooms in the forest. Morel season is open; the provincial health directorate has issued a \"beware of false morels\" warning." },
  map: { street: 'Nasrullah Cd.', water: 'Karaçomak Creek' },
  lock: [
    ['Kökler Kitchen (9)', 'Melek: we lost ilgaz', '03:30'],
    ['Oya Berk', 'ilgaz… i heard. i…', '07:05'],
    ['Cafer Usta', 'Missed call (2)', '07:12', 'phone'],
  ],
  question: "Who is responsible for Ilgaz Er's death?",
  room: 'Interview room · Kastamonu Police · 11:30',
  victim: {
    name: 'Ilgaz Er', age: 41, job: 'Chef, Kökler restaurant',
    facts: [
      ['Address', 'Kökler restaurant (upstairs), Nasrullah Cd. No:12, Kastamonu'],
      ['Found', 'Collapsed in the kitchen 10 April 21:50 · died 11 April 03:20, Kastamonu Training and Research Hospital'],
      ['Menu card', 'Morel tarhana · Siyez pilaf · Banduma ★ · Goat cheese with pulled halva. At the bottom: "★ the chef\'s signature"'],
      ['Partners', 'Wife Melek Er (50%), sous-chef Bora Kılıç (15%)'],
    ],
    reportTitle: 'Preliminary hospital and coroner report',
    coroner: 'False morel poisoning (Gyromitra, known locally as "brain mushroom"). Symptoms begin 6 to 12 hours after eating. Almost nothing from dinner in the stomach; the chef did not eat during service.',
    lockType: 'word',
    pin: 'banduma',
  },
  suspects: [
    { id: 'oya', name: 'Oya Berk', role: 'Food critic', note: "Ilgaz's old classmate, now his harshest critic. She was in the dining room at the opening and sent the banduma back. Ilgaz had threatened to sue her.", color: '#9B3D4E' },
    { id: 'cafer', name: 'Cafer Usta', role: 'Mushroom forager, 64', note: "He forages Kökler's morels. That morning he delivered them by hand. One wrong mushroom is enough.", color: '#6E7F3C' },
    { id: 'bora', name: 'Bora Kılıç', role: 'Sous-chef, 15% partner', note: 'Twelve years in the same kitchen as Ilgaz. Spent the night at the hospital, at Melek\'s side.', color: '#3F5E8C' },
  ],
};

export const EVIDENCE = {
  menu_bora:       { title: 'Bora: "that banduma is my grandmothers recipe"', time: '2 Apr 23:12', note: "The starred dish, the book cover, the signature: all in Ilgaz's name. Bora doesn't accept it.", app: 'Chat' },
  book_mail:       { title: 'Publisher: "Kökler · author: Ilgaz Er · 42 recipes"', time: '1 Apr 15:30', note: "Half the recipes come from Bora's family. His name isn't in the book.", app: 'Mail' },
  partner_mail:    { title: "Lawyer: buying back Bora's stake, notary 12 April", time: '5 Apr 10:20', note: 'Ilgaz was going to push Bora out of the partnership two days after the opening. Bora found out on 6 April.', app: 'Mail', key: true },
  cafer_warn:      { title: 'Cafer: "bora asked about false morels"', time: '3 Apr 18:40', note: 'A week before the opening, Bora asked Cafer Usta where false morels grow: the Gölköy pine wood.', app: 'Chat', key: true },
  crate_photo:     { title: "07:20: Cafer Usta's crate, all genuine", time: '10 Apr 07:20', note: 'Ilgaz checked the crate one by one and photographed it. All honeycombed, true morels. The poison did not come from this crate.', app: 'Gallery', key: true, alibi: 'cafer' },
  tasting_photo:   { title: "12:41: the chef's tasting plate", time: '10 Apr 12:41', note: "The caps on this plate are folded like a brain. They don't look like the ones in the morning crate.", app: 'Gallery', key: true },
  tasting_chat:    { title: 'Bora: "this mornings chef" · "had some at staff meal"', time: '10 Apr 12:52', note: 'Ilgaz notices the taste is different and asks. Bora says the mushrooms are from the morning crate and that he ate them too.', app: 'Chat', key: true },
  staff_meal:      { title: 'Selim: "staff meal lentils + rice"', time: '10 Apr 11:30', note: "There were no mushrooms at staff meal that day. Bora didn't eat them.", app: 'Chat' },
  deleted_special: { title: 'Deleted message: "nobody touch it. special batch 🍄"', time: '10 Apr 12:36', note: 'Bora wrote that he had made the tasting plate himself and that the mushrooms were a "special batch", then deleted it.', app: 'Settings', key: true },
  bora_find:       { title: "Bora's location: Gölköy pine wood, 05:48", time: '11 Apr 05:48', note: 'Ilgaz died at 03:20. Bora left at 03:40 saying "going home". At 05:48 he was in the forest; he stopped sharing at 05:52.', app: 'Find', key: true },
  melek_msg:       { title: 'Melek: "bora left too, said hes going home"', time: '11 Apr 03:41', note: 'Bora left the hospital around 03:40.', app: 'Chat' },
  oya_review:      { title: 'Oya Berk\'s column: "A rootless chef"', time: '28 Mar 09:00', note: 'Oya tore Ilgaz apart. Ilgaz threatened to sue.', app: 'Mail' },
  oya_alibi:       { title: "Oya's story: Ankara, Ulus, 12:40", time: '10 Apr 12:40', note: 'While Ilgaz was tasting at noon, Oya was at lunch in Ankara, 240 km away.', app: 'Kare', alibi: 'oya' },
  dinner_plate:    { title: 'Kitchen: "oya berk sent the banduma back"', time: '10 Apr 20:42', note: "The scene everyone thinks of first. But the chef hadn't eaten anything that evening.", app: 'Chat' },
};

export const HINTS = [
  'The password is a word. Find the starred dish on the menu card in the file.',
  'Read the Kökler Kitchen group from the start. When did Ilgaz eat that day, and what?',
  'Remember the coroner\'s window: symptoms begin 6–12 hours after eating. The chef collapsed at 21:50. Count back.',
  'Compare the two mushroom photos in the Gallery: the morning crate and the noon plate. Read the notes that appear when you open them.',
  'A message was deleted in the group. Its notification reached the phone: Settings > Notifications.',
  'Read the older chat with Cafer Usta. Who asked about false morels, and when?',
  'Did Bora really go home after the hospital? Check Find.',
];

export const CHATS = [
  {
    id: 'mutfak', name: 'Kökler Kitchen', initials: 'KK', color: '#8A5A2B', last: '03:41', unread: 9, group: true,
    status: 'Bora, Selim, Melek, You',
    days: [
      { day: '10 April', msgs: [
        ['Selim', 'staff meal: lentils + rice 🙃 chef says nobody touches the mushrooms today', '11:30', { ev: 'staff_meal' }],
        ['Bora', 'This message was deleted', '12:36', { deleted: true }],
        ['me', "bora today's morels are different. earthier, more bitter. are these from cafer's crate this morning?", '12:50'],
        ['Bora', "yes chef this morning's. maybe too much butter", '12:52', { ev: 'tasting_chat' }],
        ['me', 'did you try them', '12:53'],
        ['Bora', 'had some at staff meal chef 👍 great', '12:54', { ev: 'tasting_chat' }],
        ['me', "ok make me another plate. tonight's tarhana comes from these, i want to be sure", '12:55'],
        ['Melek', 'dining room ready. 46 covers, oya berk on table 7 😬', '19:30'],
        ['Selim', 'oya berk sent the banduma back 😡 says "salty"', '20:42', { ev: 'dinner_plate' }],
        ['Bora', 'forget it chef, service is flowing', '20:44'],
        ['Selim', 'CHEF COLLAPSED!! ambulance', '21:52'],
        ['Melek', 'going to the hospital. bora you come too', '22:05'],
      ]},
      { day: '11 April', msgs: [
        ['Melek', 'we lost ilgaz', '03:30'],
        ['Melek', 'bora left too, said hes going home. everyone get some rest', '03:41', { ev: 'melek_msg' }],
      ]},
    ],
  },
  {
    id: 'bora', name: 'Bora', initials: 'B', color: '#3F5E8C', last: '23:20', unread: 0,
    status: 'last seen 05:51',
    days: [
      { day: '2 April', msgs: [
        ['them', 'saw the book cover', '23:05'],
        ['them', 'kökler · ilgaz er. where is my name', '23:06'],
        ['them', "that banduma is my grandmothers recipe ilgaz. the tarhana too. 12 years ive been in your kitchen", '23:12', { ev: 'menu_bora' }],
        ['me', "whose grandmother it was doesn't matter in a kitchen bora. the signature is mine, the menu is mine", '23:20'],
      ]},
      { day: '6 April', msgs: [
        ['them', 'your lawyer called me. dunno if by mistake', '17:02'],
        ['them', 'whats the notary on 12 april ilgaz. are you taking my stake', '17:03'],
        ['me', "let's talk after the opening. not now", '17:30'],
        ['them', 'ok chef. after the opening', '17:31'],
      ]},
    ],
  },
  {
    id: 'cafer', name: 'Cafer Usta 🍄', initials: 'C', color: '#6E7F3C', last: '07:22', unread: 0,
    status: 'last seen 07:10',
    days: [
      { day: '3 April', msgs: [
        ['them', 'chef something to tell you', '18:38'],
        ['them', "your bora asked me about false morels last week. where they grow, how you tell them apart. i said gölköy pine wood, folded like a brain, no honeycomb", '18:40', { ev: 'cafer_warn' }],
        ['me', "he's just curious usta 🙂 he's reading up on everything for the opening menu", '19:02'],
        ['them', 'good. thats what i figured', '19:05'],
      ]},
      { day: '10 April', msgs: [
        ['them', 'crates at the door chef. 2.4 kilos. smell them after that rain', '07:15'],
        ['me', 'bless your hands usta. checked them one by one, all genuine, all honeycombed 👌', '07:22', { ev: 'crate_photo' }],
      ]},
    ],
  },
  {
    id: 'oya', name: 'Oya Berk', initials: 'O', color: '#9B3D4E', last: '07:05', unread: 2,
    status: 'last seen 07:06',
    days: [
      { day: '28 March', msgs: [
        ['me', 'read your column. "a rootless chef". is that what 20 years of friendship is worth oya', '10:14'],
        ['them', "friendship is one thing, a plate is another ilgaz", '10:40'],
        ['me', 'my lawyer will be in touch', '10:42'],
        ['them', "i'm coming to the opening. save me a table 😘", '11:00'],
      ]},
      { day: '11 April', msgs: [
        ['them', 'ilgaz… i heard. i…', '07:05'],
        ['them', 'i sent the banduma back for being salty. his last plate', '07:06'],
      ]},
    ],
  },
  {
    id: 'melek', name: 'Melek ❤️', initials: 'M', color: '#C27A5B', last: '19:12', unread: 0,
    status: 'last seen 07:20',
    days: [
      { day: '10 April', msgs: [
        ['them', "today's your day. 15 years we waited for this", '07:01'],
        ['me', 'our day ❤️ look at the crate, the mushrooms are wonderful', '07:25'],
        ['them', 'you look tired, are you ok', '19:10'],
        ['me', "nerves. i'll lie down after service", '19:12'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Cafer Usta 🍄', type: 'missed', time: '07:12', day: 'Today' },
  { name: 'Cafer Usta 🍄', type: 'missed', time: '07:08', day: 'Today' },
  { name: 'Oya Berk', type: 'missed', time: '07:04', day: 'Today' },
  { name: 'Kenan Sarı (lawyer)', type: 'out', time: '10:25', day: '5 Apr', dur: '7 min' },
  { name: 'Bora', type: 'in', time: '17:05', day: '6 Apr', dur: 'declined' },
];

export const MAILS = [
  {
    id: 'm1', from: 'Kenan Sarı, Attorney', addr: 'kenan@sarihukuk.av.tr', subject: "Buy-back of Bora Kılıç's stake", time: '10:20', date: '5 Apr', unread: false, ev: 'partner_mail',
    body: [
      'Hello Ilgaz Bey,',
      "Under article 9 of the partnership agreement you have the right to buy back Bora Kılıç's 15% stake at nominal value. Notary appointment: Monday 12 April, 10:00.",
      'All rights to the recipes and the "Kökler" brand will remain with the company, that is, with you.',
      'The other party has not been informed yet. I suggest you tell him after the opening.',
    ],
  },
  {
    id: 'm2', from: 'Red Cat Publishing', addr: 'editor@kirmizikedi.com.tr', subject: 'Cover approval', time: '15:30', date: '1 Apr', unread: false, ev: 'book_mail',
    body: [
      'Ilgaz Bey,',
      'Attached is the cover of "Kökler: The Kastamonu Kitchen". Author: Ilgaz Er. 42 recipes, 180 pages.',
      'We are waiting for your list of names for the acknowledgements page.',
    ],
    img: 'doc|KÖKLER · ILGAZ ER',
  },
  {
    id: 'm3', from: 'Lezzet Gazetesi', addr: 'bulten@lezzetgazetesi.com', subject: 'Column of the week: A rootless chef', time: '09:00', date: '28 Mar', unread: false, ev: 'oya_review',
    body: [
      'Oya Berk writes:',
      '"Ilgaz Er was rootless in Istanbul; now he\'s looking for roots in Kastamonu. I ate his banduma: a grandmother\'s recipe, he says, without saying whose grandmother."',
      '"I\'ll be there for the opening. This time let the plate do the talking."',
    ],
  },
  {
    id: 'm4', from: 'Provincial Health Directorate', addr: 'duyuru@kastamonusaglik.gov.tr', subject: 'Mushroom season warning', time: '09:00', date: '8 Apr', unread: false,
    body: ['The false morel ("brain mushroom"), often mistaken for the true morel, can be fatal. Symptoms begin 6–12 hours later. Its cap has no honeycomb and is folded like a brain.'],
  },
];

export const SMS = [
  { from: 'Turkcell', text: 'Your bill is 412.00 TL. Due 18 April.', time: '9 Apr' },
  { from: 'Notary', text: 'Kastamonu 2nd Notary: your appointment on 12.04.2027 at 10:00 is confirmed.', time: '5 Apr' },
  { from: 'Wholesaler', text: 'Your 25 kg siyez bulgur order has been dispatched.', time: '8 Apr' },
];

export const NOTES = [
  { id: 'n1', title: 'opening menu', date: '7 Apr', body: "morel tarhana (cafer's mushrooms, delivered in the morning)\nsiyez pilaf\nBANDUMA ★ signature\ngoat cheese with pulled halva\n\n12:30 chef's tasting. i taste everything myself, every plate." },
  { id: 'n2', title: 'bora', date: '6 Apr 22:10', body: "the lawyer called him by mistake. bora knows.\ni'll talk to him after the opening. i'll give him the money he deserves, not the name.\nor… put him on the acknowledgements page?" },
  { id: 'n3', title: 'morels', date: '1 Apr', body: 'true: honeycomb, hollow inside\nfalse: folded like a brain, cottony inside. POISONOUS\ncafer usta never mixes them up' },
];

export const PHOTOS = [
  { id: 'p_crate', art: 'cafe|Cafer Usta · 2.4 kg · all honeycombed|day', date: '10 Apr 2027', time: '07:20', file: 'IMG_20270410_072011.jpg', cam: 'Rear camera · Macro', size: '3.1 MB', loc: 'Kökler restaurant, back door', ev: 'crate_photo' },
  { id: 'p_tasting', art: "cafe|chef's tasting · morels in butter|day", date: '10 Apr 2027', time: '12:41', file: 'IMG_20270410_124102.jpg', cam: 'Rear camera · Macro', size: '2.7 MB', loc: 'Kökler restaurant, the pass', ev: 'tasting_photo' },
  { id: 'p_menu', art: 'doc|KÖKLER · OPENING MENU', date: '9 Apr 2027', time: '21:10', file: 'IMG_20270409_211002.jpg', cam: 'Rear camera', size: '1.9 MB', loc: 'Kastamonu' },
  { id: 'p_shop', art: 'shop|KÖKLER|night|#8A5A2B', date: '10 Apr 2027', time: '19:40', file: 'IMG_20270410_194015.jpg', cam: 'Rear camera', size: '3.5 MB', loc: 'Nasrullah Cd., Kastamonu' },
  { id: 'p_forest', art: 'forest|ILGAZ DAĞI · YILDIZTEPE|rain', date: '27 Mar 2027', time: '08:12', file: 'IMG_20270327_081240.jpg', cam: 'Rear camera', size: '3.8 MB', loc: 'Ilgaz Mountain' },
  { id: 'p_team', art: 'group|Kökler team · Ilgaz, Melek, Bora, Selim|day', date: '1 Apr 2027', time: '16:00', file: 'IMG_20270401_160033.jpg', cam: 'Rear camera · timer', size: '3.0 MB', loc: 'Kökler restaurant' },
];

export const KARE = {
  me: { user: 'sefilgazer', name: 'Ilgaz Er', bio: 'Chef · Kökler, Kastamonu\nthe taste of the soil', posts: 389, followers: '41.2K', following: 602 },
  stories: [
    { user: 'oya.berk', color: '#9B3D4E', art: 'cafe|ULUS · İSKENDER|day', time: '19 h', caption: 'last stop before kastamonu. big opening tonight 🍄', meta: 'Ulus, Ankara · 12:40', ev: 'oya_alibi' },
    { user: 'bora.kilic', color: '#3F5E8C', art: 'shop|KÖKLER|night|#8A5A2B', time: '12 h', caption: 'our day today', meta: 'Kastamonu · 19:30' },
  ],
  feed: [
    { user: 'bora.kilic', color: '#3F5E8C', art: 'portrait|my grandmother · banduma|day|#C27A5B', loc: 'Taşköprü', likes: '214', caption: "made my grandmother's banduma again after 20 years. her recipe, my hands", time: '2025', comments: [['sefilgazer', "legendary. let's put it on the menu"], ['bora.kilic', "@sefilgazer under my grandmother's name 🙏"]] },
    { user: 'kokler.lokanta', color: '#8A5A2B', art: 'doc|KÖKLER · ILGAZ ER', loc: 'Kastamonu', likes: '1,120', caption: 'Our chef\'s book is on its way: "Kökler: The Kastamonu Kitchen" 📖', time: '1 April', comments: [['bora.kilic', '👏']] },
  ],
  myGrid: ['shop|KÖKLER|night|#8A5A2B', 'forest||rain', 'cafe', 'group||day', 'doc|KÖKLER', 'mountain||day'],
};

export const FIND = [
  { name: 'Bora Kılıç', color: '#3F5E8C', place: 'Gölköy pine wood, forest road', time: 'Last seen 05:48', status: 'Stopped sharing at 05:52', x: 0.3, y: 0.28, ev: 'bora_find' },
  { name: 'Melek ❤️', color: '#C27A5B', place: 'Kastamonu Training and Research Hospital', time: 'Now', status: 'Sharing', x: 0.62, y: 0.55 },
  { name: 'Cafer Usta 🍄', color: '#6E7F3C', place: 'Şenpazar road, village house', time: 'Now', status: 'Sharing', x: 0.85, y: 0.18 },
];

export const NOTIF_HISTORY = [
  { app: 'Chat', who: 'Oya Berk', text: 'ilgaz… i heard. i…', time: '07:05' },
  { app: 'Chat', who: 'Kökler Kitchen', text: 'Melek: bora left too, said hes going home…', time: '03:41' },
  { app: 'Chat', who: 'Kökler Kitchen', text: 'Melek: we lost ilgaz', time: '03:30' },
  { app: 'Chat', who: 'Kökler Kitchen', text: 'Selim: CHEF COLLAPSED!! ambulance', time: '21:52' },
  { app: 'Chat', who: 'Kökler Kitchen', text: 'Selim: oya berk sent the banduma back 😡', time: '20:42' },
  { app: 'Chat', who: 'Kökler Kitchen', text: 'Bora: had some at staff meal chef 👍 great', time: '12:54' },
  { app: 'Kare', who: 'oya.berk', text: 'shared a story', time: '12:40' },
  { app: 'Chat', who: 'Kökler Kitchen', text: "Bora: i made chef's tasting plate myself, nobody touch it. special batch 🍄", time: '12:36', key: true, ev: 'deleted_special' },
  { app: 'Chat', who: 'Kökler Kitchen', text: 'Selim: staff meal: lentils + rice 🙃', time: '11:30' },
  { app: 'Chat', who: 'Cafer Usta 🍄', text: 'crates at the door chef. 2.4 kilos', time: '07:15' },
];

export const CONTACTS = [['Melek ❤️', '#C27A5B'], ['Bora', '#3F5E8C'], ['Cafer Usta 🍄', '#6E7F3C'], ['Oya Berk', '#9B3D4E'], ['Selim (commis)', '#7A8A9C'], ['Kenan Sarı (lawyer)', '#5B6C8C']];

export const PAIRS = [
  [['crate_photo', 'tasting_photo'], 'Everything in the morning crate was honeycombed. The mushrooms on the noon plate are folded like a brain: a different mushroom.'],
  [['tasting_chat', 'staff_meal'], 'Bora said "had some at staff meal". Staff meal was lentils and rice.'],
  [['cafer_warn', 'bora_find'], 'Cafer told Bora false morels grow in the Gölköy pine wood. Two hours after Ilgaz died, Bora was there.'],
  [['partner_mail', 'menu_bora'], 'The recipes, the name, the stake: Bora was losing all of them in the same week.'],
  [['oya_alibi', 'dinner_plate'], 'Oya sent a plate back in the evening; but the poison was eaten at noon, and at noon Oya was in Ankara.'],
];

export const TIMELINE = [
  ['10 Apr 07:20', "Ilgaz checks Cafer Usta's crate", false],
  ['10 Apr 12:41', "Chef's tasting", false],
  ['10 Apr 21:50', 'Ilgaz collapses in the kitchen (symptoms 6–12 hours after eating)', true],
  ['11 Apr 03:20', 'Ilgaz dies in hospital', false],
];

export const TIPS = {
  p_crate: 'Ilgaz took this and texted Cafer Usta "all genuine, all honeycombed". The caps are pitted like a honeycomb.',
  p_tasting: 'The caps on this plate are folded and wrinkled like a brain; no honeycomb. Compare it with the morning crate.',
  notif: '12:36: the message Bora deleted from the Kökler Kitchen group.',
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 40, title: 'Breaking', text: 'Ilgaz Er, chef of Kastamonu\'s newly opened Kökler restaurant, has died after its opening night. Mushroom poisoning is suspected.' },
  { id: 'oya1', kind: 'msg', chat: 'oya', after: 100, texts: ["i know everyone's looking at me", "i sent the plate back for being salty. ilgaz has always over-salted, for 20 years", 'i was in ankara at noon. saying it before you ask'] },
  { id: 'bora1', kind: 'msg', chat: 'bora', after: 170, texts: ["do you have chef's phone", "did you check cafer usta's crate", "i've worked with mushrooms for 15 years. if there was something on that plate i'd have known"] },
  { id: 'r_tox', kind: 'radio', ev: 'tasting_photo', text: "Toxicology is confirmed: false morel. Symptoms start 6 to 12 hours later. Forget dinner. Look at noon." },
  { id: 'r_forest', kind: 'radio', ev: 'bora_find', text: 'I sent a team to the Gölköy pine wood. Freshly dug soil. A jar came out of it: mushrooms folded like a brain, half a kilo.' },
  { id: 'cafer1', kind: 'msg', chat: 'cafer', count: 6, texts: ['i gave them to chef by hand in the morning, he checked every one', "40 years i've been foraging, no false one gets into my crate", 'ask bora. i told him where they grow. god forgive me'] },
];

export const ACCUSE = {
  who: [
    { id: 'oya', label: 'Oya Berk' },
    { id: 'cafer', label: 'Cafer Usta' },
    { id: 'bora', label: 'Bora Kılıç' },
    { id: 'accident', label: 'Nobody, a mushroom got mixed in by accident' },
  ],
  why: [
    { id: 'recipes', label: 'Ownership of the recipes, being pushed out of the partnership' },
    { id: 'review', label: 'A feud over a review, professional spite' },
    { id: 'money', label: 'Mushroom money, a debt' },
    { id: 'love', label: 'A secret affair' },
  ],
  answer: { who: 'bora', why: 'recipes' },
  claims: [
    { text: 'Chef was poisoned at the opening dinner. Oya Berk was in the dining room, and she\'s the one who sent the banduma back. Look in the dining room, not the kitchen.', ok: ['tasting_chat', 'tasting_photo'], reply: "The noon tasting… Every kitchen does tastings. That doesn't prove anything." },
    { text: "The mushrooms on that plate came from Cafer Usta's morning crate. If a false one got in, that's on him.", ok: ['crate_photo', 'deleted_special'], reply: 'Maybe… maybe chef missed one. There were a lot of mushrooms in that crate.' },
    { text: "I ate the same mushrooms and nothing happened to me. If they'd been poisonous I'd be in hospital too.", ok: ['staff_meal', 'tasting_chat'], reply: "I didn't eat them. I didn't taste them. Chef always tasted everything himself, you know that." },
    { text: "I've never held a false morel in my life. When I left the hospital I went home and went to bed.", ok: ['bora_find', 'cafer_warn'], reply: "The jar is where I buried it, you'll have found it. My grandmother made banduma, in Taşköprü, over the wood stove. Twelve years I made her dishes under his name. On Monday he was going to erase me at the notary. From the book, the menu, the kitchen. I just… wanted chef to taste one of my plates, just once." },
  ],
};

export const ENDING = {
  title: 'Bora Kılıç was arrested at 12:15.',
  paras: [
    'He had picked the false morels himself in the Gölköy pine wood four days before the opening. He had told Cafer Usta he was "just curious".',
    "At noon he made the chef's tasting plate himself; not from the morning crate, but from his own jar. Ilgaz noticed the taste was off and asked. Bora said \"this morning's, chef\". To be sure, Ilgaz asked for another plate.",
    'All night at the hospital he held Melek\'s hand. Twenty minutes after Ilgaz died he left and went to bury the rest of the mushrooms.',
    'Kökler reopened a month later. Banduma is not on the menu. At Melek\'s request the book went to print with one extra page: "Banduma recipe: Hatice Kılıç, Taşköprü, 1931 – 2009."',
  ],
  art: 'shop|KÖKLER|night|#8A5A2B', credit: 'Kökler restaurant · Kastamonu',
  motive: 'You found Bora, but you got the motive wrong. His lawyer took the "jealousy" story apart; the notary appointment never made it into the file.',
  weak: "You couldn't break Bora's lies. \"A mushroom got mixed in, these things happen,\" he said. The negligent-homicide charge landed on Cafer Usta.",
  wrong: {
    oya: 'Oya Berk was detained. But the poison was eaten at noon, and at noon Oya was in Ankara. She had sent a plate back for being salty; that was all.',
    cafer: "Cafer Usta was detained. But Ilgaz had checked his crate one by one that morning and photographed it: all genuine. The forager of forty years wept in court.",
    accident: 'The case was closed as "a poisonous mushroom mixed in by accident". Cafer Usta lost his licence. Kökler reopened with banduma on the menu; head chef, Bora Kılıç.',
  },
};
