// "Sahte Profil" (Fake Profile): case data. All in-game text lives here.

export const META = { title: "Fake Profile", place: "Kadıköy, Istanbul", season: 1 };

export const CASE = {
  id: 6,
  fileNo: "2026/1204",
  owner: "Zeynep Kılıç",
  tagline: "Zeynep Kılıç's last post was a goodbye. But her phone was locked when it went up.",
  briefing: [
    "4 December, 06:10. 28 Karakolhane Street, Yeldeğirmeni. A hard north wind blew all night.",
    "Zeynep Kılıç, 22, psychology student. The caretaker found her in the building's inner courtyard. The roof terrace is six floors up.",
    "A goodbye note was posted on her Kare account around midnight. The prosecutor is calling it suicide.",
  ],
  radio: "You got the phone open, good. The prosecutor wants this closed as suicide by noon. I don't believe that post. Neither should you.",
  phone: "Found on the roof terrace, under the drying rack, face down. Locked with a four-digit PIN.",
  pinHints: ["Not a birthday. There's a number Zeynep scanned at the campus gate every day.", "The last four digits of the number on her student card: 7316."],
  date: "Friday, 4 December", dateShort: "Fri 4 Dec", clock: "07:24", battery: 22,
  rain: false, wifi: "Karakolhane28", device: "Lumo 5",
  weather: { temp: "7°", place: "Kadıköy, clear", city: "Kadıköy", now: "Clear, windy · Feels like 2°", desc: "North wind easing in the afternoon", note: "Yesterday 22:00 – 02:00: strong north wind, gusts up to 50 km/h. Even the washing lines on the roof snapped." },
  lock: [["İrem 🌻 (4)", "zeynep please answer", "07:12"], ["Burak (TA)", "morning zeynep, for the 10 o'clock meeting…", "07:05"], ["Ozan (1)", "im sorry. are you ok", "00:41"], ["Kare", "Your post got 48 likes", "00:50"]],
  question: "Who is responsible for Zeynep's death?",
  room: "Interview room · Kadıköy Police · 11:30",
  victim: {
    name: "Zeynep Kılıç", age: 22, job: "Third-year psychology student",
    facts: [
      ["Address", "Karakolhane Cad. No:28 D:9, Yeldeğirmeni"],
      ["Found", "4 December 06:10, the building's inner courtyard"],
      ["Date of birth", "02.02.2004"],
      ["From her coat pocket", "Student card · Psychology · No: 2303 1504 7316. Keyring: 'Pamuk's mum 🐾'"],
    ],
    coroner: "Time of death between 23:30 and 00:15. Injuries consistent with a fall from height. A fresh scrape on her left wrist that the fall doesn't explain. Her shoes were left on the terrace at the foot of the railing, side by side, neatly.",
    lockType: "pin",
    pin: "7316",
  },
  suspects: [
    { id: "ozan", name: "Ozan Yetkin", role: "Ex-boyfriend", note: "They split up two months ago. He sent Zeynep angry messages that evening.", color: "#5B7CC9" },
    { id: "irem", name: "İrem Aksu", role: "Best friend, classmate", note: "Last person to see Zeynep. Neighbours heard shouting in the flat at 22:30.", color: "#C9961B" },
    { id: "burak", name: "Burak Öztürk", role: "Department teaching assistant, 31", note: "TA on Zeynep's final-year project. In his statement he said Zeynep had been 'all over the place' lately.", color: "#4F8A6E" },
    { id: "gulay", name: "Prof. Gülay Sezgin", role: "Her academic advisor", note: "Zeynep went to her with a complaint. The professor told her 'not to blow it up'.", color: "#9B5D8C" },
  ],
};

export const EVIDENCE = {
  receipt:       { title: "Receipt: 2,500 ₺ to 'Alp', recipient B**** Ö*****", time: "26 Nov 14:12", note: "The account calling itself 'Alp Demirtaş' took the money under a different name. Initials B.Ö.", app: "Gallery", key: true },
  alp_threat:    { title: "Alp: 'if you go everyone has them by morning'", time: "3 Dec 21:52", note: "Zeynep was going to the Ethics Board the next morning. Alp knew about the appointment before she told him.", app: "Chat", key: true },
  ethics_mail:   { title: "Ethics Board meeting, tomorrow 10:00 · cc: Burak Öztürk", time: "3 Dec 16:40", note: "Who knew about the appointment: Zeynep, İrem, Prof. Sezgin and the TA on cc, Burak Öztürk.", app: "Mail", key: true },
  notif_deleted: { title: "Deleted messages: 'im downstairs. grey car', 'come up to the roof'", time: "3 Dec 23:18", note: "Alp came to Zeynep's building that night and called her up to the terrace. Then deleted the messages.", app: "Settings", key: true },
  car_photo:     { title: "Photo: grey car outside the door, 34 BRK 417", time: "3 Dec 23:21", note: "Zeynep photographed the 'grey car' from her window. The plate is readable.", app: "Gallery", key: true },
  burak_car:     { title: "Burak's post: 34 BRK 417", time: "12 Nov 18:30", note: "Same grey car, same plate. Burak says he was 'in the lab all night'.", app: "Kare", key: true },
  kare_login:    { title: "Kare: new login, Windows · Göztepe, 00:19", time: "4 Dec 00:19", note: "Someone logged into Zeynep's account from another computer that night. Zeynep's phone was on the roof.", app: "Mail", key: true },
  zeynep_last:   { title: "Zeynep to İrem: 'alp is here. going up to the roof'", time: "3 Dec 23:33", note: "That's not how someone about to take their life writes. Zeynep went up to meet someone.", app: "Chat", key: true },
  farewell_post: { title: "Goodbye post: 'im sorry everyone'", time: "4 Dec 00:21", note: "Posted at 00:21. According to the coroner, Zeynep was already dead by then.", app: "Kare" },
  burak_logout:  { title: "Burak: 'your account was left open on the lab computer, i logged you out'", time: "20 Nov 16:02", note: "Zeynep's Kare account was left logged in on the lab computer. Burak said he'd logged her out.", app: "Chat" },
  ozan_angry:    { title: "Ozan: 'youll regret this zeynep'", time: "3 Dec 20:41", note: "He'd heard the gossip and blames Zeynep. Angry, but it doesn't show he did anything.", app: "Chat" },
  ozan_story:    { title: "Ozan's story, Sabiha Gökçen, 00:05", time: "4 Dec 00:05", note: "At the time of death he was at the airport on a night shift. 30 km from Yeldeğirmeni.", app: "Kare", alibi: "ozan" },
  gulay_away:    { title: "Prof. Sezgin: 'I'm in Ankara, back on the first flight'", time: "3 Dec 22:40", note: "The advisor was at a conference in Ankara that night.", app: "Mail", alibi: "gulay" },
  irem_fight:    { title: "İrem: 'sorry i slammed the door'", time: "3 Dec 22:31", note: "That was the shouting: İrem wanted her to go to the police.", app: "Chat" },
};

export const HINTS = [
  "The PIN is four digits, but it isn't a date. Look at the card from her coat pocket.",
  "Read the chat with Alp from the beginning. Zeynep sent him money.",
  "There's a photo of the receipt in the Gallery. The recipient's name is starred out, but the initials show.",
  "Alp deleted two messages at 23:18 and 23:29. Settings > Notifications > Notification history.",
  "At 23:21 Zeynep photographed a car from her window. Look for the same plate on Kare.",
  "How did Alp know about Zeynep's appointment the next morning? Who's on Prof. Sezgin's email?",
  "When was the goodbye post published? Compare it with the coroner's time of death and Kare's security email.",
];

export const CHATS = [
  {
    id: "alp", name: "Alp", initials: "A", color: "#6C6F7D", last: "23:31", unread: 0,
    status: "this account was closed on 4 Dec at 00:24",
    days: [
      { day: "8 October", msgs: [
        ["them", "hey 🙂 you came up in my suggestions on kare, you study psychology?", "22:14"],
        ["me", "yeah you?", "22:31"],
        ["them", "computer science, final year at itü. i think we have a friend in common", "22:32"],
        ["me", "who", "22:35"],
        ["them", "not telling 😄 surprise", "22:35"],
      ]},
      { day: "22 November", msgs: [
        ["them", "you remember those photos right", "23:02"],
        ["me", "what are you talking about", "23:10"],
        ["me", "i trusted you", "23:10"],
        ["them", "if you dont want anyone to see them youre going to help me out a bit", "23:12"],
        ["them", "calm down, we'll sort it out", "23:13"],
      ]},
      { day: "26 November", msgs: [
        ["them", "2500 is enough for now. put rent as the reference", "12:40"],
        ["me", "sent. now delete all of it", "14:13"],
        ["them", "good girl 🙂", "14:20"],
      ]},
      { day: "3 December", msgs: [
        ["them", "looks like youre going somewhere at 10 tomorrow", "21:40"],
        ["them", "dont", "21:41"],
        ["me", "how do you know that", "21:44"],
        ["me", "who are you", "21:44"],
        ["them", "calm down, we'll sort it out", "21:47"],
        ["me", "im going to the ethics board tomorrow. screenshots are ready. the receipt too", "21:50"],
        ["them", "if you go everyone has those photos by morning. even your mum", "21:52", { ev: "alp_threat" }],
        ["me", "im not scared anymore", "21:53"],
        ["them", "im asking one last time", "22:58"],
        ["them", "This message was deleted", "23:18", { deleted: true }],
        ["me", "is that grey car you", "23:22"],
        ["them", "This message was deleted", "23:29", { deleted: true }],
        ["me", "5 minutes. then you leave me alone", "23:31"],
      ]},
    ],
  },
  {
    id: "irem", name: "İrem 🌻", initials: "İ", color: "#C9961B", last: "07:12", unread: 4,
    status: "online",
    days: [
      { day: "28 November", msgs: [
        ["me", "finally emailed prof sezgin", "11:20"],
        ["them", "what did she say", "11:22"],
        ["me", "she says wait. says lets not accuse someone from the department", "11:40"],
        ["them", "wait for what this guy wants money every week", "11:41"],
      ]},
      { day: "3 December", msgs: [
        ["me", "prof sezgin called!! ethics board tomorrow at 10. this time its serious", "16:44"],
        ["them", "OMG finally 🥹 im coming over tonight, we'll prep together", "16:45"],
        ["them", "sorry i slammed the door", "22:31", { ev: "irem_fight" }],
        ["them", "i said go to the police, what is the ethics board going to do", "22:32"],
        ["them", "but you dont listen to me either", "22:32"],
        ["me", "i know. school first. then police i promise", "22:40"],
        ["me", "text me when youre home", "22:40"],
        ["them", "home 🌻 going to sleep, at yours by 9 tomorrow", "22:51"],
        ["me", "irem alp is here. he's been waiting downstairs in a car", "23:33", { ev: "zeynep_last" }],
        ["me", "going up to the roof to talk for 5 min. if i dont text in 15 minutes call me", "23:33"],
      ]},
      { day: "4 December", msgs: [
        ["them", "zeynep", "07:10"],
        ["them", "just saw this i fell asleep", "07:10"],
        ["them", "i called youre not picking up", "07:11"],
        ["them", "zeynep please answer", "07:12"],
      ]},
    ],
  },
  {
    id: "ozan", name: "Ozan", initials: "O", color: "#5B7CC9", last: "00:41", unread: 1,
    status: "last seen 00:42",
    days: [
      { day: "2 October", msgs: [
        ["them", "fine. whatever you want", "01:14"],
        ["me", "take care of yourself ozan", "01:20"],
      ]},
      { day: "3 December", msgs: [
        ["them", "everyones talking about you", "20:33"],
        ["them", "they're saying photos. who did you send them to", "20:34"],
        ["them", "while you were with me too?", "20:35"],
        ["me", "ozan please. i didnt send anything to anyone", "20:38"],
        ["them", "youll regret this zeynep", "20:41", { ev: "ozan_angry" }],
        ["me", "Missed voice call", "20:50", { sys: true }],
        ["them", "starting my shift. we'll talk in the morning", "21:58"],
        ["them", "im sorry", "00:41"],
        ["them", "are you ok", "00:41"],
      ]},
    ],
  },
  {
    id: "burak", name: "Burak (TA)", initials: "B", color: "#4F8A6E", last: "07:05", unread: 1,
    status: "last seen 07:06",
    days: [
      { day: "20 November", msgs: [
        ["them", "zeynep your kare account was left open on the lab computer, i logged you out dont worry 🙂", "16:02", { ev: "burak_logout" }],
        ["me", "omg thank you so much 🙏 didnt even notice", "16:10"],
      ]},
      { day: "28 November", msgs: [
        ["me", "the system crashed while i was uploading the assignment and now the deadline's passed 😭", "23:48"],
        ["them", "calm down, we'll sort it out. i'll reopen the system till tomorrow morning", "23:55"],
      ]},
      { day: "3 December", msgs: [
        ["them", "prof sezgin filled me in. if you need anything for tomorrow message me, i'm in the lab tonight", "17:05"],
        ["me", "thank you", "17:20"],
      ]},
      { day: "4 December", msgs: [
        ["them", "morning zeynep, is your file ready for the 10 o'clock meeting? i'll be entering the application form", "07:05"],
      ]},
    ],
  },
  {
    id: "sinif", name: "Psych Y3 📚", initials: "P3", color: "#6F7A66", last: "22:10", unread: 0, group: true,
    status: "Burak (TA), İrem, Can, Elif, +38",
    days: [
      { day: "3 December", msgs: [
        ["Elif", "which chapters are in tomorrows quiz", "19:12"],
        ["Burak (TA)", "chapters 4 and 5. everyone, i'm in the lab tonight, B-214 is open for data entry", "19:30"],
        ["Can", "can we come till 11", "21:40"],
        ["Burak (TA)", "sure, i'm here all night", "22:10"],
      ]},
    ],
  },
  {
    id: "anne", name: "Mum", initials: "M", color: "#B85B5B", last: "20:22", unread: 0,
    status: "last seen 22:15",
    days: [
      { day: "3 December", msgs: [
        ["them", "are you coming saturday sweetheart, your dad's birthday is sunday", "20:05"],
        ["me", "im coming mum ❤️ bringing pamuk too", "20:12"],
        ["them", "you sounded odd on the phone. are you alright", "20:20"],
        ["me", "im fine mum. i have something tomorrow, i'll tell you after", "20:22"],
      ]},
    ],
  },
];

export const CALLS = [
  { name: "İrem 🌻", type: "missed", time: "07:13", day: "Today" },
  { name: "İrem 🌻", type: "missed", time: "07:11", day: "Today" },
  { name: "No caller ID", type: "missed", time: "23:24", day: "Yesterday" },
  { name: "No caller ID", type: "missed", time: "23:10", day: "Yesterday" },
  { name: "Ozan", type: "in", time: "20:50", day: "Yesterday", dur: "declined" },
  { name: "Mum", type: "out", time: "20:15", day: "Yesterday", dur: "9 min" },
  { name: "Prof. Sezgin", type: "in", time: "16:35", day: "Yesterday", dur: "6 min" },
  { name: "Pamuk's Vet", type: "out", time: "11:02", day: "1 Dec", dur: "2 min" },
];

export const MAILS = [
  {
    id: "m1", from: "Kare Security", addr: "guvenlik@kare.app", subject: "New login to your account", time: "00:19", date: "4 Dec", unread: true, ev: "kare_login",
    body: [
      "Hi zeynep.klc,",
      "Someone just logged into your account from a new device.",
      "Device: Windows · Chrome\nLocation (approx.): Göztepe, Kadıköy\nTime: 4 December 00:19",
      "If this wasn't you, change your password right away.",
    ],
  },
  {
    id: "m2", from: "Gülay Sezgin", addr: "gulay.sezgin@psk.edu.tr", subject: "Re: Ethics Board meeting", time: "22:40", date: "3 Dec", unread: true, ev: "gulay_away",
    body: [
      "Zeynep,",
      "I'm in Ankara, just out of the conference dinner. I'm flying back on the 07:00; I'll be with you at 10:00.",
      "When you first wrote to me I said 'let's wait'. That was unfair of me. This time you're not alone.",
      "G.S.",
    ],
  },
  {
    id: "m3", from: "Gülay Sezgin", addr: "gulay.sezgin@psk.edu.tr", subject: "Ethics Board meeting", time: "16:40", date: "3 Dec", unread: false, ev: "ethics_mail",
    body: [
      "To: Zeynep Kılıç · Cc: Burak Öztürk (Research Assistant)",
      "Zeynep, I've spoken to the chair of the Ethics Board, Prof. Erdal Tan. We'll meet tomorrow (4 December) at 10:00 in my office.",
      "Bring the screenshots and the receipt. Burak will be entering the application form into the system, so I've copied him in.",
      "Don't worry. You're doing the right thing.",
    ],
  },
  {
    id: "m4", from: "Gülay Sezgin", addr: "gulay.sezgin@psk.edu.tr", subject: "Re: About something", time: "11:15", date: "28 Nov", unread: false,
    body: [
      "Zeynep,",
      "What you've written is very serious. But pointing at someone 'from the department' without a name is serious too.",
      "Let's wait a little. For now I'd ask that this doesn't go outside the department.",
    ],
    quote: "On 28 Nov 10:52 Zeynep Kılıç wrote:\nProfessor, I think the person blackmailing me is someone from our department. He knows my class times and my lab days.",
  },
  {
    id: "m5", from: "Student Affairs", addr: "ogrenci@psk.edu.tr", subject: "Autumn term final exam schedule", time: "09:00", date: "1 Dec", unread: false,
    body: ["The final exam schedule has been uploaded to the student system.", "Good luck with your studies."],
  },
];

export const SMS = [
  { from: "Bank", text: "26.11.2026 14:12 2,500.00 TL sent via FAST. Recipient: B**** Ö***** · Reference: rent", time: "26 Nov" },
  { from: "Pamuk's Vet", text: "Pamuk's combination vaccine is due 12 January. Call us to book.", time: "1 Dec" },
  { from: "KargoNet", text: "Parcel KN51907 was left with the caretaker.", time: "2 Dec" },
];

export const NOTES = [
  { id: "n1", title: "who knows?", date: "3 Dec 21:57", body: "alp knows about 10 tomorrow. HOW\nwho did i tell: only irem\nwhos on the email: prof sezgin, burak (cc), ethics board office\nirem wouldnt tell\nsomeone from the department. i knew it" },
  { id: "n2", title: "for the ethics board", date: "2 Dec 23:10", body: "- screenshots (22 nov – today)\n- receipt 26 nov, 2500\n- alp's profile pic is someone else's (image search: some model's account)\n- no one by that name at itü, got irem's cousin to ask\n- i'm not going to be ashamed. i'm not the one who should be" },
  { id: "n3", title: "pamuk", date: "1 Dec", body: "out of food\nlitter\nvaccine in january\nscratches the door every morning, get up early 🙃" },
];

export const PHOTOS = [
  { id: "p_car", art: "car|34 BRK 417|night|#8A9099", date: "3 Dec 2026", time: "23:21", file: "IMG_20261203_232104.jpg", cam: "Rear camera · 3x · Night mode", size: "2.4 MB", loc: "Karakolhane Cd., Yeldeğirmeni", ev: "car_photo" },
  { id: "p_shot", art: "screenshot|alp: if you go everyone has them · me: im not scared anymore · alp: one last time", date: "3 Dec 2026", time: "23:00", file: "Screenshot_20261203_230011.png", cam: "Screenshot", size: "0.4 MB", loc: "—" },
  { id: "p_receipt", art: "receipt|FAST TRANSFER · 26.11.2026 14:12 · AMOUNT 2,500.00 TL · RECIPIENT: B**** Ö***** · REFERENCE: rent", date: "26 Nov 2026", time: "14:13", file: "Screenshot_20261126_141302.png", cam: "Screenshot", size: "0.3 MB", loc: "—", ev: "receipt" },
  { id: "p_lab", art: "office|B-214 · DON'T FORGET TO LOG OUT!|day", date: "20 Nov 2026", time: "13:40", file: "IMG_20261120_134012.jpg", cam: "Rear camera", size: "2.8 MB", loc: "Göztepe Campus, Block B" },
  { id: "p_form", art: "doc|ETHICS BOARD APPLICATION FORM", date: "28 Nov 2026", time: "10:30", file: "IMG_20261128_103044.jpg", cam: "Rear camera · Document scan", size: "1.9 MB", loc: "Göztepe Campus" },
  { id: "p_pamuk", art: "room|Pamuk's favourite armchair|day", date: "29 Nov 2026", time: "10:05", file: "IMG_20261129_100533.jpg", cam: "Rear camera", size: "3.2 MB", loc: "Yeldeğirmeni" },
  { id: "p_moda", art: "sea|Moda with İrem|dusk", date: "1 Dec 2026", time: "16:48", file: "IMG_20261201_164810.jpg", cam: "Rear camera", size: "3.5 MB", loc: "Moda seafront" },
];

export const KARE = {
  me: { user: "zeynep.klc", name: "Zeynep Kılıç", bio: "psych · kadıköy\npamuk's mum 🐾", posts: 64, followers: "1,102", following: 388 },
  stories: [
    { user: "ozan.ytkn", color: "#5B7CC9", art: "sign|SABİHA GÖKÇEN · APRON 3|night", time: "7h", caption: "night shift. head's a mess", meta: "Sabiha Gökçen Airport · 00:05", ev: "ozan_story" },
    { user: "burak.ozturk.psk", color: "#4F8A6E", art: "office|data entry · 02:10|night", time: "5h", caption: "lab till morning ☕", meta: "Göztepe Campus · 02:10" },
    { user: "iremaksu", color: "#C9961B", art: "cafe", time: "15h", caption: "big day tomorrow 🌻 @zeynep.klc", meta: "Yeldeğirmeni · 17:20" },
  ],
  feed: [
    { user: "zeynep.klc", color: "#B85B8C", art: "sea||night", loc: "", likes: "48", caption: "im sorry everyone. im tired. take care of pamuk.", time: "7 hours ago", ev: "farewell_post", comments: [["iremaksu", "ZEYNEP CALL ME"], ["ozan.ytkn", "what does this mean"], ["elif.cnr", "zeynep??"]] },
    { user: "burak.ozturk.psk", color: "#4F8A6E", art: "car|34 BRK 417|day|#8A9099", loc: "Göztepe", likes: "86", caption: "last instalment paid, she's all mine now 🚗", time: "12 November", ev: "burak_car", comments: [["zeynep.klc", "congrats 🙌"], ["can.ylmz", "driving to the lab now 😄"]] },
    { user: "iremaksu", color: "#C9961B", art: "sea|Moda|dusk", loc: "Moda", likes: "212", caption: "sunday ritual, with the best one", time: "1 December", comments: [["zeynep.klc", "🌻🌻"]] },
  ],
  myGrid: ["room|Pamuk|day", "sea|Moda|dusk", "cafe", "street|Yeldeğirmeni|day", "group|psych y3|day", "doc|final project|day"],
};

export const NOTIF_HISTORY = [
  { app: "Chat", who: "İrem 🌻", text: "zeynep please answer", time: "07:12" },
  { app: "Chat", who: "Burak (TA)", text: "morning zeynep, is your file ready for the 10 o'clock meeting?", time: "07:05" },
  { app: "Kare", who: "Kare", text: "Your post got 48 likes", time: "00:50" },
  { app: "Chat", who: "Ozan", text: "im sorry", time: "00:41" },
  { app: "Kare", who: "Kare", text: "Your post was shared (web)", time: "00:21", ev: "farewell_post" },
  { app: "Mail", who: "Kare Security", text: "New login to your account: Windows", time: "00:19", key: true, ev: "kare_login" },
  { app: "Chat", who: "Alp", text: "come up to the roof. 5 min, then i delete all of it. promise", time: "23:29", key: true, ev: "notif_deleted" },
  { app: "Phone", who: "No caller ID", text: "Missed call", time: "23:24" },
  { app: "Chat", who: "Alp", text: "im downstairs. grey car. come down", time: "23:18", key: true, ev: "notif_deleted" },
  { app: "Chat", who: "Alp", text: "im asking one last time", time: "22:58" },
  { app: "Mail", who: "Gülay Sezgin", text: "Re: Ethics Board meeting", time: "22:40" },
  { app: "Chat", who: "Alp", text: "if you go everyone has those photos by morning…", time: "21:52" },
];

export const CONTACTS = [["Mum", "#C25B5B"], ["İrem 🌻", "#C9961B"], ["Ozan", "#5B7CC9"], ["Burak (TA)", "#4F8A6E"], ["Prof. Sezgin", "#9B5D8C"], ["Pamuk's Vet", "#6F7A66"]];

export const PAIRS = [
  [["receipt", "alp_threat"], "'Alp' didn't take the money under his own name: the recipient's initials are B.Ö."],
  [["car_photo", "burak_car"], "The grey car outside Zeynep's door at 23:21 is Burak Öztürk's. He wasn't in the lab."],
  [["kare_login", "farewell_post"], "The goodbye post wasn't sent from Zeynep's phone but from a Windows computer in Göztepe, after the time of death."],
  [["ozan_story", "ozan_angry"], "Ozan was angry, but at midnight he was on shift at Sabiha Gökçen."],
];

export const TIMELINE = [["3 Dec 23:30", "Coroner: time of death 23:30 – 00:15", true], ["4 Dec 06:10", "Caretaker finds the body in the courtyard", false]];

export const TIPS = {
  p_car: "23:21. Zeynep photographed the car below from her window. Read the plate; have you seen this car anywhere else?",
  p_receipt: "The recipient's name is starred out, but the initials are there.",
  p_lab: "The department lab, Block B. A shared computer.",
  notif: "23:18 and 23:29: the two messages Alp deleted from the chat.",
};

export const LIVE = [
  { id: "news1", kind: "news", after: 40, text: "22-year-old university student found dead in the inner courtyard of a Kadıköy apartment block. Police are considering suicide." },
  { id: "r_shoes", kind: "radio", after: 80, text: "The prosecutor says suicide. Her shoes were found side by side on the terrace, 'she took them off herself', they say. Feels too tidy to me." },
  { id: "ozan1", kind: "msg", chat: "ozan", read: "ozan", after: 110, texts: ["irem called", "tell me its not true", "zeynep i didnt mean it like that yesterday"] },
  { id: "burak1", kind: "msg", chat: "burak", ev: "receipt", after: 140, texts: ["hello, is this phone with the police now?", "this is burak öztürk from the department. i have zeynep's ethics board file, i can help", "if you find anything i'd appreciate hearing about it first"] },
  { id: "r_login", kind: "radio", ev: "kare_login", text: "I asked Kare for the login record. The 00:19 login came from the university network, Block B. That's where the psychology lab is." },
];

export const ACCUSE = {
  who: [
    { id: "ozan", label: "Ozan Yetkin" },
    { id: "irem", label: "İrem Aksu" },
    { id: "burak", label: "Burak Öztürk" },
    { id: "gulay", label: "Prof. Gülay Sezgin" },
    { id: "accident", label: "No one, Zeynep took her own life" },
  ],
  why: [
    { id: "jealousy", label: "Jealousy, the break-up" },
    { id: "report", label: "The blackmail coming out: Zeynep was going to report him" },
    { id: "reputation", label: "Protecting the department's reputation" },
    { id: "fight", label: "That evening's argument" },
  ],
  answer: { who: "burak", why: "report" },
  claims: [
    { text: "I don't know anyone called Alp. I only message my students about coursework, it's all there.", ok: ["receipt"], reply: "B, Ö... Do you know how many B.Ö.s there are in Istanbul? That proves nothing." },
    { text: "That night I was in the lab from nine till morning. Entering data. I even posted a story.", ok: ["car_photo", "burak_car"], reply: "My car... I lend it to friends sometimes. Who had it that night... I don't remember." },
    { text: "I had no idea Zeynep was going to the Ethics Board. I didn't know she was reporting anyone.", ok: ["ethics_mail"], reply: "I was on cc, yes. I don't read every email that comes in." },
    { text: "Zeynep posted that herself. She'd been in a bad way for weeks, everyone knew. I never touched her account.", ok: ["kare_login", "burak_logout"], reply: "...I just wanted her phone. The screenshots. She wouldn't give it to me, she stepped back, the wind was... I went back to the lab. The account was still open. I thought if there was a note, nobody would ask questions." },
  ],
};

export const ENDING = {
  title: "Burak Öztürk was arrested at 12:15.",
  paras: [
    "It started with an account left open on a lab computer. Burak didn't log her out. He saw Zeynep's photos, her friends, her timetable. Then he became 'Alp'.",
    "When Zeynep wrote that she'd stop paying and go to the Ethics Board, Burak already knew the time of the appointment: he was on the email. That night he drove to Yeldeğirmeni and said 'five minutes, then I delete everything'. On the terrace he asked for her phone and the screenshots.",
    "Then he went back to Göztepe, posted the goodbye from the account that was still open, and shut 'Alp' down. At two in the morning he posted 'lab till morning'. At seven he texted Zeynep 'good morning'.",
    "Six more students turned up behind the 'Alp' account. None of them had been able to tell anyone until then. On the first page of the Ethics Board file, İrem wrote a single sentence: 'She wasn't scared.'",
  ],
  art: "sea|Moda|dusk", credit: "Zeynep Kılıç, 2004 – 2026",
  motive: "You found Burak, but you got the motive wrong. His defence used it straight away: 'What jealousy, what argument? Where's the evidence?'",
  weak: "You couldn't break the lies in Burak's statement. He walked out that evening. A week later 'Alp' was back with a new account.",
  wrong: {
    ozan: "Ozan was taken into custody. But the airport's staff entry log had him on the apron from 21:58 until six in the morning. The last thing he wrote to Zeynep was 'im sorry'.",
    irem: "İrem was home by 22:51 that night; the building camera and her mother confirmed it. She saw Zeynep's last message at seven in the morning. She never forgave herself.",
    gulay: "Gülay Sezgin was in Ankara that night; her name was on the first flight in the morning. Yes, she'd told Zeynep to wait at first. But she was also the one who finally chose to stand with her.",
    accident: "The case was closed as suicide. Two weeks later the 'Alp' account started messaging another student.",
  },
};
