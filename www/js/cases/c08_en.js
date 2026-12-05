// "Telefon Dolandırıcıları" (The Phone Scammers): case data. All in-game text lives here.

export const META = { title: "The Phone Scammers", place: "Moda, Istanbul", season: 1 };

export const CASE = {
  id: 8,
  fileNo: "2026/1215",
  owner: "Saadet Ercan",
  tagline: "The screen said 'Police'. So Saadet Hanım picked up.",
  briefing: [
    "15 December, 19:20. Moda, Kalamış Apartments, flat 7. Dinner time.",
    "Saadet Ercan, 78, retired literature teacher. Her daughter Nur found her in the living-room armchair. A heart attack.",
    "In the afternoon someone calling himself a police officer rang her. Her 640,000 lira and her gold are gone. It isn't murder. But someone is responsible.",
  ],
  radio: "Someone used my job to rob a seventy-eight-year-old woman. The gang will be hard to find, I know. But how did they know about her? Find that.",
  phone: "Found in Saadet Hanım's hand. Font at the largest size, volume all the way up. Locked with a four-digit PIN.",
  pinHints: ["The note in her wallet says it's a year. Her grandson's age is in the file; you'll have to do the maths.", "Emir is 19 in 2026: 2026 − 19 = 2007."],
  date: "Tuesday, 15 December", dateShort: "Tue 15 Dec", clock: "21:40", battery: 9,
  rain: false, wifi: "Kalamis_Apt_7", device: "Nova 3 Easy",
  weather: { temp: "10°", place: "Kadıköy, cloudy", city: "Kadıköy", now: "Cloudy · Feels like 8°", desc: "Overcast through the night", note: "Yesterday afternoon was grey but dry. Around 14:00 it was busy outside the bank on Moda Street." },
  map: { street: "Moda Cd.", water: "Moda Bay" },
  lock: [["Nur 👩‍👧", "Missed calls (3)", "18:31", "phone"], ["Mert", "auntie emir called, are you ok? 🙏", "18:40"], ["Emir 💙 (3)", "why arent you answering, im calling mum", "18:10"], ["Bank", "Your term deposit was closed. 640,000.00 TL cash…", "14:05", "sms"]],
  question: "Who is responsible for Saadet Hanım's death?",
  room: "Interview room · Kadıköy Police · 23:50",
  victim: {
    name: "Saadet Ercan", age: 78, job: "Retired literature teacher",
    facts: [
      ["Address", "Kalamış Apt. No:12 D:7, Moda"],
      ["Found", "15 December 19:20, in the living-room armchair"],
      ["In her wallet", "A folded slip of paper, handwritten: 'phone password: the year my grandson was born'"],
      ["Grandson", "Emir Tunalı, 19, first-year university student in Ankara"],
    ],
    coroner: "Acute heart attack. Time of death between 15:55 and 16:45. No sign of a blow or a struggle. She was holding her phone tightly. On the coffee table: an open wallet and an empty pouch that had held gold.",
    lockType: "pin",
    pin: "2007",
  },
  suspects: [
    { id: "emir", name: "Emir Tunalı", role: "Grandson, 19", note: "Studies in Ankara. Last week he secretly asked his grandmother for 50,000. The scammers knew his name.", color: "#5B7CC9" },
    { id: "suleyman", name: "Süleyman Kaplan", role: "Building caretaker, 61", note: "He let the 'courier' into the building and sent him upstairs. He knows Saadet Hanım is alone on Tuesdays.", color: "#7E8A74" },
    { id: "mert", name: "Mert Yazıcı", role: "Emir's childhood friend, 19", note: "Works at a phone repair shop in Moda. Set up Saadet Hanım's new phone this month. Was very upset by the news.", color: "#3C6E8F" },
  ],
};

export const EVIDENCE = {
  voice_call:    { title: "Call recording: 'Inspector Necati', 13:15", time: "15 Dec 13:15", note: "The caller knows about the 640,000, the gold in the chest and Emir's name. A voice in the background: 'the kid was right, she's alone tuesdays'.", app: "Voice Recorder", key: true },
  note_640:      { title: "Note: '640 thousand showed on the screen, told no one'", time: "2 Dec 17:10", note: "Apart from Saadet Hanım, the only person who saw the deposit balance was whoever set up the phone.", app: "Notes", key: true },
  mert_call:     { title: "Mert: 'auntie are you home?'", time: "15 Dec 13:04", note: "Eleven minutes before the scammers called. Saadet Hanım answered 'no one's here, i'm always alone on tuesdays'.", app: "Chat", key: true },
  slip_msg:      { title: "Deleted message, Mert: 'she paid up, my cut in cash'", time: "15 Dec 15:31", note: "Mert wrote in the wrong chat and deleted it a minute later. The notification had already landed on the phone.", app: "Settings", key: true },
  saved_contact: { title: "Mert: 'saved the police info line for you'", time: "2 Dec 16:48", note: "The number the scammers called from is saved in her contacts as 'Police Info Line'. Mert saved it.", app: "Chat", key: true },
  setup_photo:   { title: "Photo: 'Mert dear set up my phone'", time: "2 Dec 16:20", note: "Mert set up the phone. Emir was in Ankara that day.", app: "Gallery", key: true },
  bank_withdraw: { title: "Bank: term deposit closed, 640,000 ₺ cash", time: "15 Dec 14:05", note: "On the 'police' instructions Saadet Hanım withdrew the money, and photographed the slip too.", app: "Gallery" },
  emir_debt:     { title: "Emir: 'nana i need 50k, dont tell mum'", time: "8 Dec 23:40", note: "Emir is in debt. But that doesn't show he tipped off the scammers.", app: "Chat" },
  emir_find:     { title: "Emir's location: Ankara all day", time: "15 Dec 15:00", note: "In Ankara from 08:30 until the evening. He wasn't the courier.", app: "Find", alibi: "emir" },
  courier_msg:   { title: "Caretaker: 'parcel came, sent him up'", time: "15 Dec 14:58", note: "Süleyman Efendi let the 'courier' in. He thought it was a delivery.", app: "Chat" },
  last_msg:      { title: "Saadet Hanım to her daughter: 'i'm so ashamed'", time: "15 Dec 15:53", note: "The last thing she wrote. She'd realised she'd been conned.", app: "Chat" },
  mert_after:    { title: "Mert: 'auntie are you ok? 🙏'", time: "15 Dec 18:40", note: "Three hours after deleting what he wrote at 15:31.", app: "Chat" },
};

export const HINTS = [
  "The PIN is a four-digit year. Put the note in her wallet together with her grandson's age.",
  "There's a call recording in Voice Recorder. What does the caller know?",
  "What did the scammers' number look like on her screen? Who saved that number in her contacts?",
  "In Notes there's something Saadet Hanım wrote to herself. Who had seen the 640,000?",
  "Eleven minutes before the scammers called, someone asked whether Saadet Hanım was home.",
  "Where was Emir that day? Check Find.",
  "In Mert's chat a message was deleted at 15:31. Settings > Notifications > Notification history.",
];

export const CHATS = [
  {
    id: "mert", name: "Mert (Emir's friend)", initials: "M", color: "#3C6E8F", last: "18:40", unread: 1,
    status: "last seen 18:41",
    days: [
      { day: "2 December", msgs: [
        ["them", "auntie emir sent me, coming over to set up your phone. there in 20", "15:50"],
        ["me", "come dear, the tea is brewing", "15:52"],
        ["them", "auntie i saved the police info line in your phone. if anyone calls saying theyre police, check with this number first 👍", "16:48", { ev: "saved_contact" }],
        ["me", "God bless you dear. thank you for showing me the bank too", "17:02"],
        ["them", "no problem auntie 🙏", "17:05"],
      ]},
      { day: "15 December", msgs: [
        ["them", "auntie are you home? i've got emir's books, was going to drop them off", "13:04", { ev: "mert_call" }],
        ["me", "I'm home dear. no one's here, I'm always alone on tuesdays. come, I'll put the kettle on", "13:06"],
        ["them", "nah auntie cant make it today, i'll bring them tomorrow", "13:11"],
        ["them", "This message was deleted", "15:31", { deleted: true }],
        ["them", "auntie emir called, are you ok? 🙏", "18:40", { ev: "mert_after" }],
      ]},
    ],
  },
  {
    id: "emir", name: "Emir 💙", initials: "E", color: "#5B7CC9", last: "18:10", unread: 3,
    status: "last seen 18:12",
    days: [
      { day: "2 December", msgs: [
        ["them", "nana mert's coming today, im in ankara. let him set up your phone, he's really good with them", "14:00"],
        ["me", "alright my lamb. you mind your studies", "14:10"],
      ]},
      { day: "8 December", msgs: [
        ["them", "nana i need 50k. please dont tell mum", "23:40", { ev: "emir_debt" }],
        ["me", "I don't have that kind of money dear, on a teacher's pension?", "23:52"],
        ["them", "ok nana. forget it", "23:58"],
        ["them", "sorry. dont ask about it again ok, i sorted it", "00:10"],
      ]},
      { day: "15 December", msgs: [
        ["me", "Outgoing call, no answer", "15:34", { sys: true }],
        ["them", "nana i was in class, did you call?", "16:10"],
        ["them", "nana?", "17:20"],
        ["them", "why arent you answering, im calling mum", "18:10"],
      ]},
    ],
  },
  {
    id: "nur", name: "Nur 👩‍👧", initials: "N", color: "#B85B5B", last: "18:30", unread: 3,
    status: "last seen 19:18",
    days: [
      { day: "14 December", msgs: [
        ["them", "mum i can't come tomorrow, coming wednesday. have you taken your pills", "19:00"],
        ["me", "I have dear. tuesday is my tea-on-my-own day 😊", "19:05"],
      ]},
      { day: "15 December", msgs: [
        ["me", "nur dear something has happened", "15:52"],
        ["me", "I'm so ashamed", "15:53", { ev: "last_msg" }],
        ["them", "mum?? what happened", "16:40"],
        ["them", "mum i'm calling pick up", "17:05"],
        ["them", "i'm coming", "18:30"],
      ]},
    ],
  },
  {
    id: "apt", name: "Kalamış Apt. 12", initials: "12", color: "#6F7A66", last: "19:35", unread: 2, group: true,
    status: "Süleyman Efendi, Necla Hanım, The Doctor, You",
    days: [
      { day: "15 December", msgs: [
        ["Süleyman Efendi", "parcel for Saadet hanım, sent the lad upstairs", "14:58", { ev: "courier_msg" }],
        ["Necla Hanım", "why did the delivery boy come down with a bag 🤔 anyway", "15:04"],
        ["Süleyman Efendi", "a return probably", "15:06"],
        ["Süleyman Efendi", "Saadet hanım hung your bread on the door, rang the bell but you didnt answer", "16:30"],
        ["Necla Hanım", "the ambulance is here... Saadet hocam...", "19:35"],
      ]},
    ],
  },
  {
    id: "ogrenci", name: "Saadet Hocam 💐", initials: "SH", color: "#9B5D8C", last: "11:12", unread: 0, group: true,
    status: "Kadıköy Girls' High '89, 31 people",
    days: [
      { day: "15 December", msgs: [
        ["Aysel", "good morning hocam, i sent you the sait faik book, it ships tomorrow 💐", "09:40"],
        ["me", "my dear girl. you all still remember me", "10:02"],
        ["Gül", "how could we forget. 'a story is a door; if you don't open it, you stay inside' 😊", "11:12"],
      ]},
    ],
  },
];

export const CALLS = [
  { name: "Nur 👩‍👧", type: "missed", time: "18:31", day: "Today" },
  { name: "Emir 💙", type: "missed", time: "18:11", day: "Today" },
  { name: "Nur 👩‍👧", type: "missed", time: "17:06", day: "Today" },
  { name: "155 Police", type: "out", time: "15:36", day: "Today", dur: "1 min" },
  { name: "Emir 💙", type: "out", time: "15:34", day: "Today", dur: "no answer" },
  { name: "Police Info Line", type: "in", time: "13:40", day: "Today", dur: "41 min" },
  { name: "Police Info Line", type: "in", time: "13:15", day: "Today", dur: "22 min" },
  { name: "Nur 👩‍👧", type: "in", time: "19:02", day: "Yesterday", dur: "6 min" },
];

export const MAILS = [
  {
    id: "m1", from: "Kadıköy Municipality", addr: "bilgi@kadikoy.bel.tr", subject: "To our residents over 65: fraud warning", time: "10:00", date: "1 Dec", unread: false,
    body: [
      "Dear resident,",
      "The police, prosecutors or the military will never ask you for money, gold or bank details over the phone.",
      "However the caller introduces themselves, hang up and call 155 yourself.",
    ],
  },
  {
    id: "m2", from: "Pension Fund", addr: "bildirim@emeklisandigi.gov.tr", subject: "December pension notice", time: "09:12", date: "5 Dec", unread: false,
    body: ["Your December pension has been paid into your account."],
  },
];

export const SMS = [
  { from: "Bank", text: "Your term deposit was closed. 640,000.00 TL withdrawn in cash. Moda Branch 14:05", time: "15 Dec" },
  { from: "Bank", text: "Dear customer, bank staff will never ask for your password.", time: "15 Dec" },
  { from: "Pharmacy", text: "Saadet Hanım, your heart medication is ready. Şifa Pharmacy", time: "11 Dec" },
];

export const NOTES = [
  { id: "n1", title: "2 december", date: "2 Dec 17:10", body: "mert dear set up the phone. such a respectful boy.\nhe showed me the bank too, the term deposit came up on the screen, 640 thousand. I was embarrassed, in front of the boy.\nI haven't told anyone, not even emir. better not tell nur either, she'll be cross that I keep gold at home.", ev: "note_640" },
  { id: "n2", title: "pills", date: "28 Nov", body: "morning: blood pressure + heart (half)\nevening: heart\nnur comes wednesday" },
  { id: "n3", title: "to do", date: "14 Dec", body: "knit emir a jumper. navy\nbörek recipe for necla\nrahmi's grave: sunday\naysel's book is coming" },
];

export const PHOTOS = [
  { id: "p_setup", art: "portrait|Mert dear set up my phone 🙏|day|#3C6E8F", date: "2 Dec 2026", time: "16:20", file: "IMG_20261202_162003.jpg", cam: "Rear camera", size: "2.7 MB", loc: "Moda, Kadıköy", ev: "setup_photo" },
  { id: "p_bank", art: "receipt|MODA BRANCH · 15.12.2026 14:05 · TERM DEPOSIT CLOSED · CASH 640,000.00 TL", date: "15 Dec 2026", time: "14:07", file: "IMG_20261215_140712.jpg", cam: "Rear camera", size: "1.6 MB", loc: "Moda Cad., Kadıköy", ev: "bank_withdraw" },
  { id: "p_emir", art: "portrait|Emir, first day at university|day|#5B7CC9", date: "21 Sep 2026", time: "12:40", file: "IMG-20260921-WA0004.jpg", cam: "Saved from Chat", size: "0.9 MB", loc: "Ankara" },
  { id: "p_rahmi", art: "doc|Wedding with Rahmi · 1971", date: "30 Nov 2026", time: "20:15", file: "IMG_20261130_201544.jpg", cam: "Rear camera", size: "2.2 MB", loc: "Moda, Kadıköy" },
  { id: "p_tea", art: "cafe|tuesday tea|day", date: "8 Dec 2026", time: "16:02", file: "IMG_20261208_160210.jpg", cam: "Rear camera", size: "2.5 MB", loc: "Moda, Kadıköy" },
  { id: "p_sea", art: "sea|Moda pier|dusk", date: "29 Nov 2026", time: "16:44", file: "IMG_20261129_164421.jpg", cam: "Rear camera", size: "3.0 MB", loc: "Moda Pier" },
];

export const VOICE = {
  name: "Call recording · Police Info Line",
  date: "15 Dec 2026, 13:15",
  dur: 112,
  ev: "voice_call",
  lines: [
    [1, "[call connecting]", "sfx"],
    [4, "Man: Mrs Saadet Ercan? This is Inspector Necati Bulut from the police. My badge number is 4417.", "v2"],
    [12, "Saadet: Yes dear, is something wrong?", "v1"],
    [16, "Man: Please don't panic. Your name has come up in a fraud investigation. The six hundred and forty thousand lira in your account is at risk.", "v2"],
    [26, "Saadet: Six hundred... How do you know that?", "v1"],
    [31, "Man: The state knows everything, madam. Including the gold in the chest in your bedroom.", "v2"],
    [39, "Saadet: Goodness me. Let me just ask my grandson...", "v1"],
    [44, "Man: You won't tell anyone. Your grandson Emir is among the suspects. Don't hang up.", "v2"],
    [53, "Saadet: Emir? It can't be, that boy...", "v1"],
    [58, "Man: Look at your screen. What does it say for the number calling you?", "v2"],
    [63, "Saadet: It says 'Police Info Line'.", "v1"],
    [67, "Man: There you are. Now you'll go to the bank without speaking to anyone. The line stays open.", "v2"],
    [76, "[another voice in the background, unclear]", "sfx"],
    [80, "Second voice, distant: ...the kid was right, she's alone tuesdays...", "v3"],
    [86, "Man: Quiet! ...Sorry, madam, the radio.", "v2"],
    [92, "Saadet: I'm so frightened, dear.", "v1"],
    [97, "Man: Don't be. The state is with you.", "v2"],
    [104, "[the recording runs 22 minutes; footsteps, a door, the street]", "sfx"],
  ],
};

export const VOICE_OTHERS = [["Call recording · Nur 👩‍👧", "14 Dec 2026 · 19:02", 380], ["Call recording · Emir 💙", "12 Dec 2026 · 21:15", 620]];

export const FIND = [
  { name: "Emir 💙", color: "#5B7CC9", place: "Kızılay, Ankara", time: "Location history: 15 Dec 08:30 – 21:00 Ankara", status: "Sharing", x: 0.9, y: 0.12, ev: "emir_find" },
  { name: "Nur 👩‍👧", color: "#B85B5B", place: "Moda Cad., Kadıköy", time: "Now", status: "Sharing", x: 0.52, y: 0.5 },
];

export const NOTIF_HISTORY = [
  { app: "Chat", who: "Mert", text: "auntie emir called, are you ok? 🙏", time: "18:40" },
  { app: "Chat", who: "Emir 💙", text: "why arent you answering, im calling mum", time: "18:10" },
  { app: "Chat", who: "Nur 👩‍👧", text: "mum?? what happened", time: "16:40" },
  { app: "Chat", who: "Kalamış Apt. 12", text: "Süleyman Efendi: Saadet hanım hung your bread on the door…", time: "16:30" },
  { app: "Chat", who: "Emir 💙", text: "nana i was in class, did you call?", time: "16:10" },
  { app: "Chat", who: "Mert", text: "bro she paid up. cash the gold before the jeweller shuts. i want my cut in cash", time: "15:31", key: true, ev: "slip_msg" },
  { app: "Chat", who: "Kalamış Apt. 12", text: "Süleyman Efendi: parcel for Saadet hanım…", time: "14:58" },
  { app: "Messages", who: "Bank", text: "Your term deposit was closed. 640,000.00 TL withdrawn in cash.", time: "14:05" },
  { app: "Phone", who: "Police Info Line", text: "Incoming call", time: "13:40" },
  { app: "Phone", who: "Police Info Line", text: "Incoming call", time: "13:15" },
  { app: "Chat", who: "Mert", text: "nah auntie cant make it today, i'll bring them tomorrow", time: "13:11" },
];

export const CONTACTS = [["Nur 👩‍👧", "#B85B5B"], ["Emir 💙", "#5B7CC9"], ["Police Info Line", "#2E4A7A"], ["Mert (Emir's friend)", "#3C6E8F"], ["Süleyman Efendi", "#7E8A74"], ["Necla Hanım", "#C9961B"], ["Şifa Pharmacy", "#4F8A6E"]];

export const PAIRS = [
  [["voice_call", "note_640"], "The caller says '640 thousand'. Apart from Saadet Hanım, only the person who set up the phone had seen that figure."],
  [["voice_call", "mert_call"], "The voice in the background says 'the kid was right, she's alone tuesdays'. Eleven minutes earlier Mert asked, and Saadet Hanım said 'I'm always alone on tuesdays'."],
  [["saved_contact", "setup_photo"], "Mert saved the 'Police Info Line' in her contacts. The scammers called from that number."],
  [["emir_find", "emir_debt"], "Emir was in debt, but that day he was in Ankara from morning to night."],
];

export const TIMELINE = [["15 Dec 15:55", "Coroner: time of death 15:55 – 16:45", true], ["15 Dec 19:20", "Nur finds her mother in the armchair", false]];

export const TIPS = {
  p_setup: "2 December, 16:20. This is the person who set up the phone.",
  p_bank: "The scammer told her to photograph the slip.",
  voice: "The phone recorded calls automatically. Listen to what the caller knows. And to the voice in the background.",
  notif: "15:31: this is the message deleted from Mert's chat.",
};

export const LIVE = [
  { id: "news1", kind: "news", after: 40, text: "'Fake police' scam: a 78-year-old retired teacher in Moda died hours after losing her life savings." },
  { id: "r_how", kind: "radio", after: 85, text: "These gangs don't call at random. Who has money, who lives alone, who'll open the door: someone tells them. Look at her contacts." },
  { id: "emir1", kind: "msg", chat: "emir", read: "emir", after: 110, texts: ["mum told me", "coming on the first bus", "nana im sorry i asked for that money"] },
  { id: "mert1", kind: "msg", chat: "mert", ev: "saved_contact", after: 130, texts: ["evening, heard the phone's with the police", "this is mert, emir's friend. i set up auntie's phone", "passwords and stuff, if you need anything i can help"] },
  { id: "r_voice", kind: "radio", ev: "voice_call", text: "That second voice... 'The kid was right.' Which kid? Who knew Saadet Hanım was alone on Tuesdays?" },
];

export const ACCUSE = {
  who: [
    { id: "emir", label: "Emir Tunalı" },
    { id: "suleyman", label: "Süleyman Kaplan" },
    { id: "mert", label: "Mert Yazıcı" },
    { id: "accident", label: "No one: the scammers can't be found, it was a heart attack" },
  ],
  why: [
    { id: "debt", label: "Debt: squeezing money out of family" },
    { id: "cut", label: "A cut from the gang: he sold her details" },
    { id: "inheritance", label: "Inheritance" },
    { id: "grudge", label: "An old grudge" },
  ],
  answer: { who: "mert", why: "cut" },
  claims: [
    { text: "I didn't speak to auntie Saadet at all that day. I was at the shop all day, didn't even look at my phone.", ok: ["mert_call"], reply: "I messaged about the books. I had Emir's books. Is that a crime?" },
    { text: "I never looked at her bank. How would I know whether she had money or not?", ok: ["note_640"], reply: "On the screen... maybe for a second. I couldn't help seeing it." },
    { text: "I didn't save that 'Police' number. Emir set the phone up, I was just there.", ok: ["saved_contact", "setup_photo"], reply: "They gave me a card. 'Info line', they said. So I... saved it." },
    { text: "I've got nothing to do with the scammers. I'm as upset as you are.", ok: ["slip_msg"], reply: "...A man at the café. 'Just information', he said, 'nobody gets hurt', he said. My cut was eighty thousand. Auntie gave me pocket money every Bayram. I wrote in the wrong chat. I deleted it, but... she read it, didn't she? She read it." },
  ],
};

export const ENDING = {
  title: "Mert Yazıcı was taken into custody at 01:20.",
  paras: [
    "Mert sold 'just information' to a man he met in a café: a woman who lived alone, who had savings, whose phone he had set up with his own hands. He asked for eighty thousand lira. 'Nobody gets hurt', they said.",
    "The day he set up the phone he saved the gang's number in her contacts as 'Police Info Line'. On Tuesday at noon he confirmed Saadet Hanım was home alone. Eleven minutes later the phone rang and the screen said 'Police'.",
    "At 15:31 Mert wrote in the wrong chat and deleted it a minute later. Saadet Hanım read the notification. She called Emir and couldn't reach him. She called the real police. She managed two lines to her daughter.",
    "Three members of the gang were caught in Bursa two weeks later; half the gold was recovered. Emir kept the last note on his grandmother's phone: 'Knit Emir a jumper. Navy.'",
  ],
  art: "sea|Moda pier|dusk", credit: "Saadet Ercan, 1948 – 2026 · 34 years a literature teacher",
  motive: "You found Mert, but you got the motive wrong. His lawyer said 'the boy only set up a phone', and the judge believed him.",
  weak: "You couldn't break Mert's lies. He was released in the morning. He never gave back his cut.",
  wrong: {
    emir: "Emir was in Ankara from morning to night; his debt was to a betting site. The scammers had used his name. He listened to his grandmother's last call on the recording and never placed another bet.",
    suleyman: "Süleyman Efendi really did think the courier was a delivery man. His only link to the gang was that he opened the door. He never carried another parcel upstairs.",
    accident: "The case was closed as natural causes. Three weeks later the same number called another pensioner in Kadıköy. Again, the screen said 'Police'.",
  },
};
