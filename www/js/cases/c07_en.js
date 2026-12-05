// "Antikacı" (The Antique Dealer): case data. All in-game text lives here.

export const META = { title: "The Antique Dealer", place: "Çukurcuma, Istanbul", season: 1 };

export const CASE = {
  id: 7,
  fileNo: "2026/1210",
  owner: "Nuri Baysal",
  tagline: "For forty years Nuri Baysal told the fake from the real. On his last night he died in his own shop.",
  briefing: [
    "10 December, 09:20. Çukurcuma, Baysal Antika. A fine rain has been falling since dawn.",
    "Nuri Baysal, 67, antique dealer. His apprentice Kadir opened the shop and found him behind the counter.",
    "The safe is shut, the cash drawer is full. But the alarm was set overnight and the light was left on. Something Nuri Bey never did.",
  ],
  radio: "Got the phone open? Good. There are a hundred things in that shop and nobody knows what's missing. The phone will.",
  phone: "Found slipped between the cushions of the shop's divan. On silent. Locked with a password word.",
  pinHints: ["The password is a word. Someone waited at the shop door for Nuri Bey every morning.", "The name on the food bowl under the counter: sultan."],
  date: "Thursday, 10 December", dateShort: "Thu 10 Dec", clock: "10:35", battery: 41,
  rain: true, wifi: "BaysalAntika", device: "Nova 6",
  weather: { temp: "8°", place: "Beyoğlu, rain", city: "Beyoğlu", now: "Light rain · Feels like 5°", desc: "Showers on and off all day", note: "Rain started after 20:00 yesterday. Çukurcuma's slopes stayed wet all night." },
  map: { street: "Çukurcuma Cd.", water: "Golden Horn" },
  lock: [["Selma 🇩🇪", "Missed call", "10:02", "phone"], ["GüvenAlarm", "Baysal Antika: system disarmed (User 3)", "09:17", "sms"], ["Sinan", "morning abi, you opening today?", "08:52"], ["Kadir", "usta want me to grab simit?", "08:40"]],
  question: "Who killed Nuri Baysal?",
  room: "Interview room · Beyoğlu Police · 13:20",
  victim: {
    name: "Nuri Baysal", age: 67, job: "Antique dealer, owner of Baysal Antika",
    facts: [
      ["Shop", "Baysal Antika, Çukurcuma Cad. No:27. Since 1986."],
      ["Found", "10 December 09:20, behind the counter"],
      ["Wife", "Saniye Baysal (died 2019)"],
      ["Under the counter", "A brass food bowl. Letters scratched into the rim: S-U-L-T-A-N. Kadir says the shop cat was mewing at the door this morning."],
    ],
    coroner: "Time of death between 21:00 and 22:30. A single heavy blow to the back of the head. Fine gold-leaf dust on his shirt collar and right hand; no gilding work was found in the shop. The safe was not opened, the cash drawer is full.",
    lockType: "word",
    pin: "sultan",
  },
  suspects: [
    { id: "cem", name: "Cem Baysal", role: "Nephew, sole heir", note: "Has gambling debts. Neighbouring shopkeepers saw him at the shop door around eight that evening.", color: "#5B7CC9" },
    { id: "feridun", name: "Feridun Akalın", role: "Collector, 58", note: "The manuscript he bought here for 1.2 million turned out to be fake. The whole street heard him shouting in the shop yesterday evening.", color: "#9B5D8C" },
    { id: "sinan", name: "Sinan Er", role: "Restorer, Balat", note: "The shop's restorer for thirty years. Came to his statement with a lawyer; says he never left his workshop that evening.", color: "#4F8A6E" },
  ],
};

export const EVIDENCE = {
  feridun_mail:   { title: "Feridun Akalın: 'refund me or this doesn't end here'", time: "7 Dec 10:12", note: "A London lab says the Divan is fake. Feridun is furious.", app: "Mail" },
  feridun_flight: { title: "Feridun: 'I'm at the airport', boarding pass 21:40", time: "9 Dec 20:58", note: "At the time of death he was at Istanbul Airport, on the London flight.", app: "Mail", alibi: "feridun" },
  lab_report:     { title: "Lab report: all three samples from the same hand", time: "9 Dec 16:20", note: "Not just the Divan: all three pieces Nuri Bey sent are modern paper, same batch, same ink.", app: "Mail", key: true },
  konya_check:    { title: "Note: 'there's no such family in Konya'", time: "8 Dec 19:05", note: "Sinan's 'old family in Konya' story is made up.", app: "Notes", key: true },
  voice:          { title: "Voice recording, 21:02", time: "9 Dec 21:02", note: "Nuri Bey is examining a piece when someone arrives. He says 'the family in Konya'. Then the sound of something falling.", app: "Voice Recorder", key: true },
  alarm_log:      { title: "Alarm report: 'User 2' set it at 21:44", time: "9 Dec 21:44", note: "Nuri Bey disarmed with his own code at 20:52. Someone else locked up.", app: "Mail", key: true },
  alarm_note:     { title: "Note: alarm codes, 2 = Sinan", time: "—", note: "User 1 Nuri Bey, 2 Sinan, 3 Kadir. Cem has no code.", app: "Notes", key: true },
  sinan_msg:      { title: "Sinan: 'did you call abi? couldn't get to my phone'", time: "9 Dec 22:16", note: "But at 20:44 he spoke to Nuri Bey for two minutes. It's in the call log.", app: "Chat", key: true },
  varak_photo:    { title: "Sinan's workshop: gold leaf", time: "14 Nov 15:20", note: "23-carat leaf on the table. The coroner found gold-leaf dust on Nuri Bey's collar.", app: "Gallery", key: true },
  sedat_mail:     { title: "Sedat Kaya, attorney: 'my client only did restoration'", time: "8 Dec 17:30", note: "Sinan hired a lawyer before anyone accused him. An expensive lawyer.", app: "Mail" },
  cem_debt:       { title: "Cem: 'leave me hanging and you'll see'", time: "9 Dec 20:14", note: "He asked for money and didn't get it. Sounds like a threat.", app: "Chat" },
  cem_find:       { title: "Cem's location: Bostancı, 21:05 – 23:10", time: "9 Dec 21:05", note: "Across the water for the whole time-of-death window.", app: "Find", alibi: "cem" },
  sinan_find:     { title: "Sinan stopped sharing his location at 20:42", time: "9 Dec 20:42", note: "Last location Balat. Two minutes later Nuri Bey called him.", app: "Find" },
  esnaf_light:    { title: "Hamdi: 'light's on but the alarm's set'", time: "9 Dec 21:52", note: "Nuri Bey wouldn't set the alarm and leave the light on. Someone else closed the shop.", app: "Chat" },
};

export const HINTS = [
  "The password is a word. Someone waited for Nuri Bey at the shop every morning. Check the file.",
  "Read Leyla Ertem's email. Is the Divan the only fake?",
  "Read the chat with Sinan from top to bottom. Look at the call at 20:44 and the message at 22:16.",
  "In the alarm company's report: what time was the shop locked up, and with which user code?",
  "Which user number belongs to whom is written in Notes.",
  "Who was sharing their location in Find? Look at Cem's location history that evening.",
  "There's a recording from 21:02 in Voice Recorder. The man who comes in says where the paper came from.",
];

export const CHATS = [
  {
    id: "sinan", name: "Sinan", initials: "S", color: "#4F8A6E", last: "08:52", unread: 1,
    status: "last seen 08:53",
    days: [
      { day: "8 September", msgs: [
        ["them", "abi cleaned up the divan, refreshed the gilding", "17:20"],
        ["them", "best piece of the konya lot", "17:20"],
        ["me", "good work son. feridun bey is coming to look at it", "18:02"],
      ]},
      { day: "20 October", msgs: [
        ["them", "abi new lot came in, eight pieces", "12:14"],
        ["them", "the konya family again. from their grandfather", "12:14"],
        ["me", "who is this family, let us see their faces once", "12:30"],
        ["them", "abi they wont give names, theres an inheritance fight. trust me", "12:31"],
      ]},
      { day: "8 December", msgs: [
        ["me", "sinan, feridun bey's divan came back fake from london", "11:02"],
        ["them", "abi impossible. i only cleaned it, the paper is old", "11:40"],
        ["me", "give me the konya family's address", "11:45"],
        ["them", "cant abi i gave my word", "12:30"],
        ["them", "abi i talked to my lawyer about this. sedat bey will write to you. sorry, i have to protect myself too", "16:10"],
        ["me", "thirty years and now we talk through lawyers sinan", "17:50"],
      ]},
      { day: "9 December", msgs: [
        ["me", "come to the shop tonight. we're going to talk", "20:30"],
        ["them", "abi not tonight, im in balat. glue hasnt set. first thing tomorrow", "20:38"],
        ["me", "Outgoing voice call · 2 min", "20:44", { sys: true }],
        ["them", "Missed voice call", "21:21", { sys: true }],
        ["them", "abi did you call? couldnt get to my phone, been in the workshop all evening", "22:16", { ev: "sinan_msg" }],
        ["them", "i'll stop by in the morning", "22:17"],
      ]},
      { day: "10 December", msgs: [
        ["them", "morning abi, you opening today?", "08:52"],
      ]},
    ],
  },
  {
    id: "cem", name: "Cem (nephew)", initials: "C", color: "#5B7CC9", last: "20:40", unread: 0,
    status: "last seen 23:58",
    days: [
      { day: "1 December", msgs: [
        ["them", "uncle need 300. last time", "02:14"],
        ["me", "cem go to sleep", "08:30"],
      ]},
      { day: "9 December", msgs: [
        ["them", "uncle shops closed where are you", "19:58"],
        ["me", "at the meyhane. dont come. there's no money cem", "20:05"],
        ["them", "that shop's going to be mine one day anyway", "20:12"],
        ["them", "leave me hanging and you'll see", "20:14", { ev: "cem_debt" }],
        ["them", "on the ferry. not coming again", "20:40"],
      ]},
    ],
  },
  {
    id: "esnaf", name: "Çukurcuma Shopkeepers", initials: "ÇS", color: "#8A5A2B", last: "09:30", unread: 3, group: true,
    status: "Hamdi, Rıfat Usta, Gönül Hanım, You",
    days: [
      { day: "9 December", msgs: [
        ["Rıfat Usta", "shouting in nuri abi's shop, some guy in a suit. everything ok", "18:05"],
        ["Gönül Hanım", "thats feridun akalın. bought the divan last month", "18:07"],
        ["me", "its nothing rıfat, business", "18:20"],
        ["Hamdi", "nuri abi your nephew's hanging round the door again, just so you know", "20:02"],
        ["Hamdi", "nuri abi you left the shop light on but the alarm's set. must've forgotten, switch it off in the morning", "21:52", { ev: "esnaf_light" }],
      ]},
      { day: "10 December", msgs: [
        ["Gönül Hanım", "may god rest his soul. i cant believe it", "09:26"],
        ["Rıfat Usta", "police are asking everyone. if anyone saw anything last night, tell them", "09:30"],
      ]},
    ],
  },
  {
    id: "kadir", name: "Kadir", initials: "K", color: "#C9961B", last: "08:41", unread: 2,
    status: "last seen 09:12",
    days: [
      { day: "9 December", msgs: [
        ["me", "kadir come at 9 tomorrow. take everything from lot 9 to 16 out of the window, dont sell anything", "19:30"],
        ["them", "ok usta. something wrong?", "19:34"],
        ["me", "i'll tell you later son", "19:40"],
      ]},
      { day: "10 December", msgs: [
        ["them", "usta on my way want me to grab simit", "08:40"],
        ["them", "sesame 😊", "08:41"],
      ]},
    ],
  },
  {
    id: "selma", name: "Selma 🇩🇪", initials: "S", color: "#B85B5B", last: "21:30", unread: 1,
    status: "last seen 10:03",
    days: [
      { day: "6 December", msgs: [
        ["me", "sultan got into the window again and chased off a customer", "15:10"],
        ["them", "dad 😂 that cat is the real owner of the shop", "15:30"],
      ]},
      { day: "9 December", msgs: [
        ["them", "dad we're coming for christmas! ada's coming too, she misses her grandpa so much 🎄", "21:30"],
      ]},
    ],
  },
];

export const CALLS = [
  { name: "Selma 🇩🇪", type: "missed", time: "10:02", day: "Today" },
  { name: "Kadir", type: "missed", time: "09:12", day: "Today" },
  { name: "Sinan", type: "missed", time: "21:21", day: "Yesterday" },
  { name: "Sinan", type: "out", time: "20:44", day: "Yesterday", dur: "2 min" },
  { name: "Cem (nephew)", type: "in", time: "19:59", day: "Yesterday", dur: "declined" },
  { name: "Feridun Akalın", type: "in", time: "17:40", day: "Yesterday", dur: "1 min" },
  { name: "Dr. Leyla Ertem", type: "in", time: "16:25", day: "Yesterday", dur: "5 min" },
  { name: "Selma 🇩🇪", type: "out", time: "11:00", day: "6 Dec", dur: "24 min" },
];

export const MAILS = [
  {
    id: "m1", from: "GüvenAlarm", addr: "rapor@guvenalarm.com.tr", subject: "Daily activity report · 9 December", time: "06:00", date: "10 Dec", unread: true, ev: "alarm_log",
    body: [
      "Subscriber: Baysal Antika · Çukurcuma Cad. No:27",
      "Activity on 9 December:\n19:31 System armed (User 1)\n20:52 System disarmed (User 1)\n21:44 System armed (User 2)",
      "You can manage user codes in the app.",
    ],
  },
  {
    id: "m2", from: "Dr. Leyla Ertem", addr: "l.ertem@kagitkoruma.org", subject: "Sample analysis: results", time: "16:20", date: "9 Dec", unread: false, ev: "lab_report",
    body: [
      "Dear Nuri Bey,",
      "All three samples you sent (Lots 9, 11, 14) contain optical brightener in the paper. That substance wasn't used before the 1950s. The pigment in the ink is synthetic as well.",
      "The three pieces come from the same paper batch, very likely from the same hand. The ageing was done with tea and heat; the gilding is new.",
      "As I said on the phone: this isn't restoration, it's manufacture. The signed original of the report goes out by courier tomorrow.",
      "Kind regards,\nLeyla Ertem",
    ],
  },
  {
    id: "m3", from: "Feridun Akalın", addr: "f.akalin@akalinholding.com", subject: "The Divan", time: "10:12", date: "7 Dec", unread: false, ev: "feridun_mail",
    body: [
      "Nuri Bey,",
      "The London lab's report is attached. The Divan you sold me as 'AH 1094, from a family in Konya' is on paper younger than I am.",
      "If the 1,200,000 lira isn't refunded by Monday, this doesn't end here. Nobody in this city will speak your forty-year-old name again.",
      "F. Akalın",
    ],
  },
  {
    id: "m4", from: "Feridun Akalın", addr: "f.akalin@akalinholding.com", subject: "Re: The Divan", time: "20:58", date: "9 Dec", unread: true, ev: "feridun_flight", img: "doc|BOARDING PASS · IST → LHR · 21:40 · GATE D4",
    body: [
      "I'm at the airport. I'm going to London to collect the original report myself.",
      "When I'm back on Monday I'll either have my money or I'll come with my lawyers.",
      "I won't apologise for shouting this evening. But I'm starting to believe you were fooled too.",
    ],
  },
  {
    id: "m5", from: "Sedat Kaya, Attorney", addr: "sedat.kaya@kayahukuk.com.tr", subject: "Regarding my client Sinan Er", time: "17:30", date: "8 Dec", unread: false, ev: "sedat_mail",
    body: [
      "Dear Mr Nuri Baysal,",
      "I remind you that my client Sinan Er provided your business with restoration services only, and bears no responsibility whatsoever for the provenance or sale of the works.",
      "Any statement made about my client to third parties will be subject to legal action.",
      "Sedat Kaya, Attorney at Law\nKaya Law Office · Nişantaşı",
    ],
  },
];

export const SMS = [
  { from: "GüvenAlarm", text: "Baysal Antika: system armed (User 1) 19:31", time: "9 Dec" },
  { from: "GüvenAlarm", text: "Baysal Antika: system disarmed (User 1) 20:52", time: "9 Dec" },
  { from: "GüvenAlarm", text: "Baysal Antika: system armed (User 2) 21:44", time: "9 Dec" },
  { from: "GüvenAlarm", text: "Baysal Antika: system disarmed (User 3) 09:17", time: "10 Dec" },
  { from: "Bank", text: "Incoming transfer of 1,200,000.00 TL. Sender: F. AKALIN", time: "12 Oct" },
];

export const NOTES = [
  { id: "n1", title: "alarm", date: "2 Nov", body: "codes:\n1 — me\n2 — sinan (for night deliveries)\n3 — kadir\nDO NOT give cem a code. whatever happens", ev: "alarm_note" },
  { id: "n2", title: "konya", date: "8 Dec 19:05", body: "asked hacı selim. in meram, the neighbourhood sinan named, there's no such family. no mansion, no trunk.\nknown this boy thirty years.\nif saniye were here she'd say 'i told you so'.", ev: "konya_check" },
  { id: "n3", title: "tomorrow", date: "9 Dec 19:40", body: "- refund feridun bey 1,200,000 (bank 10:00)\n- leyla hoca's report + samples → prosecutor\n- lots 9–16 out of the window\n- food for sultan" },
];

export const PHOTOS = [
  { id: "p_lot14", art: "doc|LOT 14 · GLOWS BLUE UNDER UV|night", date: "9 Dec 2026", time: "20:58", file: "IMG_20261209_205833.jpg", cam: "Rear camera · Night mode", size: "2.6 MB", loc: "Çukurcuma Cad. No:27" },
  { id: "p_varak", art: "office|gold leaf · 23 carat · glue|day", date: "14 Nov 2026", time: "15:20", file: "IMG_20261114_152012.jpg", cam: "Rear camera", size: "3.1 MB", loc: "Atölye Er, Balat", ev: "varak_photo" },
  { id: "p_divan", art: "doc|DIVAN · AH 1094|day", date: "8 Sep 2026", time: "18:10", file: "IMG_20260908_181044.jpg", cam: "Rear camera", size: "3.4 MB", loc: "Çukurcuma Cad. No:27" },
  { id: "p_receipt", art: "receipt|BAYSAL ANTİKA · 12.10.2026 · Divan (manuscript) · 1,200,000 ₺ · Buyer: F. Akalın", date: "12 Oct 2026", time: "14:30", file: "IMG_20261012_143002.jpg", cam: "Rear camera", size: "1.8 MB", loc: "Çukurcuma Cad. No:27" },
  { id: "p_shop", art: "shop|BAYSAL ANTİKA · 1986|dusk|#8A5A2B", date: "1 Nov 2026", time: "17:02", file: "IMG_20261101_170211.jpg", cam: "Rear camera", size: "3.0 MB", loc: "Çukurcuma" },
  { id: "p_kadir", art: "portrait|Kadir and Sultan, in the window|day|#6B4F3A", date: "6 Dec 2026", time: "15:08", file: "IMG_20261206_150822.jpg", cam: "Rear camera", size: "2.9 MB", loc: "Çukurcuma" },
];

export const VOICE = {
  name: "Recording 21:02",
  date: "9 Dec 2026, 21:02",
  dur: 150,
  ev: "voice",
  lines: [
    [1, "[a magnifying glass is set down on the table]", "sfx"],
    [4, "Nuri: Lot fourteen. Illuminated Quran section, supposedly seventeenth century.", "v1"],
    [12, "Nuri: Under ultraviolet the paper glows blue. Old paper doesn't glow.", "v1"],
    [20, "Nuri: Same as the others. God damn it.", "v1"],
    [28, "[shop bell]", "sfx"],
    [31, "Nuri: Come in. Lock the door behind you.", "v1"],
    [36, "Man: Abi, you scared me, the way you sounded on the phone. What happened?", "v2"],
    [44, "Nuri: Feridun Bey's Divan came back from London. Leyla Hoca's report came too. All three, the same paper.", "v1"],
    [55, "Man: Abi, that paper came from the family in Konya. I only cleaned it.", "v2"],
    [63, "Nuri: There's no family in Konya. I asked. No such house.", "v1"],
    [71, "[long silence]", "sfx"],
    [80, "Nuri: Tomorrow morning I'm paying Feridun Bey back. Then I'm going to the prosecutor.", "v1"],
    [90, "Man: Abi, you'll burn me. You'll burn your own name too. Forty years of it.", "v2"],
    [99, "Nuri: My name's already burned, son.", "v1"],
    [107, "Man: Give me the report. I said give it!", "v2"],
    [113, "[unclear]", "sfx"],
    [119, "[something heavy topples over]", "sfx"],
    [128, "[silence]", "sfx"],
    [137, "[drawers opening, rustling paper]", "sfx"],
    [146, "[recording continues, no sound]", "sfx"],
  ],
};

export const VOICE_OTHERS = [["Recording — lots 9–13", "8 Dec 2026 · 19:20", 212], ["Bedtime story for Ada", "14 Nov 2026 · 21:10", 186]];

export const FIND = [
  { name: "Cem Baysal", color: "#5B7CC9", place: "Bostancı seafront, Kadıköy", time: "Location history: 21:05 – 23:10 same place", status: "Sharing", x: 0.82, y: 0.74, ev: "cem_find" },
  { name: "Sinan Er", color: "#4F8A6E", place: "Balat, Fatih", time: "Last location 20:41", status: "Stopped sharing at 20:42", x: 0.22, y: 0.3, ev: "sinan_find" },
  { name: "Kadir", color: "#C9961B", place: "Çukurcuma Cad., Beyoğlu", time: "Now", status: "Sharing", x: 0.5, y: 0.46 },
];

export const CONTACTS = [["Selma 🇩🇪", "#B85B5B"], ["Kadir", "#C9961B"], ["Sinan", "#4F8A6E"], ["Cem (nephew)", "#5B7CC9"], ["Feridun Akalın", "#9B5D8C"], ["Dr. Leyla Ertem", "#2E6F73"], ["Hacı Selim (Konya)", "#7E8A74"]];

export const PAIRS = [
  [["alarm_log", "alarm_note"], "The shop was locked up at 21:44 with code number 2. Number 2 is Sinan."],
  [["voice", "konya_check"], "The man on the recording says 'the family in Konya'. Nuri Bey had found out there was no such family."],
  [["sinan_msg", "sinan_find"], "Sinan switched off his location at 20:42 and spoke to Nuri Bey for two minutes at 20:44. Then he wrote 'couldn't get to my phone'."],
  [["cem_find", "cem_debt"], "Cem made threats, but he was in Bostancı from 21:05 until midnight."],
];

export const TIMELINE = [["9 Dec 21:00", "Coroner: time of death 21:00 – 22:30", true], ["10 Dec 09:20", "Kadir opens the shop and finds Nuri Bey", false]];

export const TIPS = {
  p_lot14: "20:58. Nuri Bey was in the shop at this time, working.",
  p_varak: "Gold leaf on the table. Remember the coroner's report.",
  voice: "21:02. The man who comes in after the bell never says his name. Listen to what he does say.",
};

export const LIVE = [
  { id: "news1", kind: "news", after: 40, text: "67-year-old antique dealer found dead in his shop in Çukurcuma. The safe was untouched." },
  { id: "r_sedat", kind: "radio", after: 95, text: "Sinan Er's lawyer called. Sedat Kaya. His client won't say a word without him. Don't ask what he charges an hour. What I'd like to know is how a restorer pays it." },
  { id: "r_alarm", kind: "radio", ev: "alarm_log", text: "I called the alarm company. Nuri Bey handed out the codes himself, they don't know which number is whose. It'll be written down somewhere on the phone." },
  { id: "sinan1", kind: "msg", chat: "sinan", ev: "alarm_note", after: 120, texts: ["abi?", "they're saying theres police outside the shop", "kadir isnt picking up. someone tell me something"] },
  { id: "r_flight", kind: "radio", ev: "feridun_flight", text: "Feridun Akalın's flight left at 21:40 and his name's on the passenger list. You can let him go." },
];

export const ACCUSE = {
  who: [
    { id: "cem", label: "Cem Baysal" },
    { id: "feridun", label: "Feridun Akalın" },
    { id: "sinan", label: "Sinan Er" },
    { id: "accident", label: "No one he knew: an ordinary robbery" },
  ],
  why: [
    { id: "inheritance", label: "Inheritance: the shop and the debts" },
    { id: "refund", label: "Rage at being cheated, 1.2 million" },
    { id: "forgery", label: "The forgeries coming to light" },
    { id: "robbery", label: "The money in the till" },
  ],
  answer: { who: "sinan", why: "forgery" },
  claims: [
    { text: "On the advice of my lawyer, Sedat Bey: that evening I was at my workshop in Balat. I never left.", ok: ["alarm_log", "alarm_note"], reply: "The code... Nuri abi might have given it to someone else. How would I know." },
    { text: "I didn't even speak to Nuri abi that evening. He called, I couldn't pick up. I texted him after, look.", ok: ["sinan_msg"], reply: "Two minutes... Yes, I picked up. He said 'come'. But I didn't go." },
    { text: "I'm a restorer. The paper came from a family in Konya, provenance isn't my business. Sedat Bey wrote as much.", ok: ["lab_report", "konya_check"], reply: "Labs make mistakes. And Hacı Selim doesn't know everything." },
    { text: "I never went into the shop. I never laid a finger on Nuri abi. He's an old man, he must have fallen.", ok: ["voice", "varak_photo"], reply: "...He said 'my name's already burned'. I didn't want mine to burn. Thirty years in that man's shadow... I only wanted the report. The brass lamp from the table was in my hand. Call Sedat Bey." },
  ],
};

export const ENDING = {
  title: "Sinan Er was arrested at 14:10.",
  paras: [
    "Sedat Kaya arrived forty minutes late for the interview. By then his client had already talked. He straightened his tie, said 'my client was under enormous pressure', and didn't open his mouth again. Nobody asked who was paying his fee.",
    "Sinan had been making forged manuscripts for eleven years. He knew how to age paper with tea, how to lay gold leaf, how to darken ink with rust. The 'family in Konya' had never existed. Nuri Baysal's forty-year-old name was his best certificate.",
    "That evening Nuri Bey told him he was going to the prosecutor in the morning. Sinan stayed in the shop for forty minutes: he searched for the report, the samples, the ledger. He couldn't find the phone; it had slipped between the divan cushions and was still recording. On his way out he set the alarm with his own code.",
    "Feridun Akalın got his money back from the estate. Selma came at Christmas and closed the shop. Sultan waited outside the door for a week. Then Kadir took her home.",
  ],
  art: "shop|BAYSAL ANTİKA · 1986|dusk|#8A5A2B", credit: "Baysal Antika · 1986 – 2026",
  motive: "You found Sinan, but you got the motive wrong. Sedat Kaya pounced in the first minute: 'Robbery? The safe was never touched.'",
  weak: "You couldn't break Sinan's lies. Sedat Kaya had him out within the hour. By the next day the workshop had been cleared out.",
  wrong: {
    cem: "Cem was taken into custody. But his phone's location history and the camera at a Bostancı café put him across the water from 21:05 until midnight. At his uncle's funeral, no one cried harder.",
    feridun: "Feridun Akalın was on the London flight that night. When he came back, it wasn't with lawyers but with a wreath.",
    accident: "The case stayed an unsolved robbery. No one had touched the safe, but no one asked about that. A month later everything from lot 9 to 16 was in another shop's window.",
  },
};
