// "Sınav Gecesi" (Exam Night): case data. All in-game text lives here.

export const META = { title: "Exam Night", place: "Fatih, Istanbul", season: 1 };

export const CASE = {
  id: 9,
  fileNo: "2026/1218",
  owner: "Hakan Özer",
  tagline: "The exam starts at nine. The teacher who wrote the questions was found dead in the basement.",
  briefing: [
    "18 December, 07:05. Fatih, Fevzipaşa Anatolian High School. The exam papers room in the basement.",
    "Hakan Özer, 44, maths teacher. Davut Usta, the caretaker, found him under a toppled metal shelf.",
    "The shelf held the sealed envelopes for the district-wide common exam. The exam starts at 09:00. The head doesn't want to cancel it.",
  ],
  radio: "It's nearly eight. At nine, six hundred kids open those envelopes. If something's wrong, we need to find it before then.",
  phone: "Found in the exam papers room among scattered envelopes. Cracked screen. Locked with a four-digit PIN.",
  pinHints: ["Solve the equation on the board. Two different sums give the same number.", "1³ + 12³ = 1 + 1728. Ramanujan's number: 1729."],
  date: "Friday, 18 December", dateShort: "Fri 18 Dec", clock: "07:52", battery: 18,
  rain: false, wifi: "MEB_Fevzipasa", device: "Nova 7",
  weather: { temp: "3°", place: "Fatih, frost", city: "Fatih", now: "Clear, frosty · Feels like -1°", desc: "Cold and clear all day", note: "After 22:00 last night the temperature dropped to zero. The school's back yard iced over." },
  map: { street: "Fevzipaşa Cd.", water: "Golden Horn" },
  lock: [["District Education Office", "Common Exam: envelopes will be handed to room supervisors at 08:30.", "07:30", "mail"], ["Esra ❤️ (3)", "hakan the exam's at 9, where are you", "07:20"], ["Maths Department (5)", "Tülay Erdem: Everyone in the staff room at 08:15…", "07:41"]],
  question: "Who is responsible for Hakan Özer's death?",
  room: "Interview room · Fatih Police · 08:20",
  victim: {
    name: "Hakan Özer", age: 44, job: "Maths teacher, member of the common exam committee",
    facts: [
      ["School", "Fevzipaşa Anatolian High School, Fatih. Here since 2006."],
      ["Found", "18 December 07:05, the exam papers room in the basement"],
      ["On the 11-A whiteboard", "Left from his last lesson, in his handwriting: '1³ + 12³ = 9³ + 10³ = ?' Underneath: 'My favourite number. +10 to whoever finds it 😄'"],
    ],
    coroner: "Time of death between 22:30 and 23:30. Blows to the head and shoulder. The shelf looks as if it fell on him, but its feet were dragged a metre through the dust on the floor: someone pulled the shelf over.",
    lockType: "pin",
    pin: "1729",
  },
  suspects: [
    { id: "tulay", name: "Tülay Erdem", role: "Deputy head, 52", note: "Responsible for exam security. Wrote that she'd open a disciplinary inquiry if Hakan took his leak claims to the district.", color: "#9B5D8C" },
    { id: "okan", name: "Okan Demirci", role: "Maths teacher, committee member, 31", note: "One of the three people who saw the draft. Teaches weekends at the cram school across the street.", color: "#5B7CC9" },
    { id: "ferhat", name: "Ferhat Güneş", role: "Owner of Güneş Akademi, 50", note: "The school's former maths teacher (2007–2019). In his statement he said he ran an evening study session at his cram school until 23:00.", color: "#C9961B" },
  ],
};

export const EVIDENCE = {
  draft_photo:   { title: "Common exam draft, question 7: x² − 14x + 45 = 0", time: "30 Nov 17:40", note: "The committee's confidential draft. A question Hakan wrote himself.", app: "Gallery", key: true },
  deneme_photo:  { title: "Güneş Akademi mock exam, question 7: x² − 14x + 45 = 0", time: "14 Dec 12:10", note: "Same question, same numbers. The mock was held on 12 December: after the draft, before the exam.", app: "Gallery", key: true },
  panel_photo:   { title: "Door panel: 21:12, 'general code (pre-2019)'", time: "17 Dec 21:36", note: "The papers room was opened that night with the old general code. Hakan was upstairs at the time.", app: "Gallery", key: true },
  code_note:     { title: "Note: who knows the old code?", time: "17 Dec 21:40", note: "The code hasn't changed since 2019. Staff who joined after 2019 don't know it. Among those who do is someone who left the school: Ferhat.", app: "Notes", key: true },
  etut_story:    { title: "Güneş Akademi: 'no skiving just because Ferhat hoca's out'", time: "17 Dec 22:15", note: "At 22:15 the cram school itself posted that Ferhat wasn't there.", app: "Kare", key: true },
  ferhat_find:   { title: "Ferhat's location: the school, 22:38, phone off", time: "17 Dec 22:38", note: "Location sharing left on since 2018. Ferhat's phone went off at the school.", app: "Find", key: true },
  esra_last:     { title: "Hakan to Esra: 'ferhat's here. wants the envelope, shouting'", time: "17 Dec 22:33", note: "Hakan's last message. Ferhat was at the school and there was a fight.", app: "Chat", key: true },
  ferhat_reply:  { title: "Ferhat: 'i'm at the cram school, can't come'", time: "17 Dec 21:58", note: "Hakan asked him to come; Ferhat wrote that he wouldn't.", app: "Chat" },
  tulay_threat:  { title: "Tülay Erdem: 'I won't let the school's name be dragged through the mud'", time: "15 Dec 16:30", note: "She tried to silence Hakan. Harsh, but no more than that.", app: "Mail" },
  tulay_story:   { title: "Tülay's story: her daughter's henna night, Bakırköy", time: "17 Dec 22:40", note: "At the time of death she was in Bakırköy, at a crowded henna night.", app: "Kare", alibi: "tulay" },
  okan_dershane: { title: "Okan: 'i teach at the cram school but i never showed the draft'", time: "10 Dec 20:15", note: "Okan is both on the committee and at the cram school. A suspicious link.", app: "Chat" },
  okan_post:     { title: "Okan's post: 'welcome Elif', 22:47", time: "17 Dec 22:47", note: "That night he was in Üsküdar, in the maternity ward.", app: "Kare", alibi: "okan" },
  sibel_msg:     { title: "Parent: 'Ferhat Bey said these questions will come up word for word'", time: "14 Dec 11:50", note: "Ela's mother had the mock exam brought to Hakan.", app: "Chat" },
};

export const HINTS = [
  "Solve the equation on the board: two different sums of cubes give the same number.",
  "There are two document photos in the Gallery: the common exam draft and a cram school's mock exam. Compare question 7.",
  "Read Hakan's note from 21:40. Who knew the old general code?",
  "Ferhat says he was at his cram school. Read Güneş Akademi's Kare story.",
  "In Find, someone is still sharing their location with Hakan. Look at their last location.",
  "Where were Tülay Hanım and Okan Bey that night? Check Kare.",
  "Hakan's last message to his wife at 22:33 ends Ferhat's 'I never went' lie.",
];

export const CHATS = [
  {
    id: "esra", name: "Esra ❤️", initials: "E", color: "#B85B5B", last: "07:20", unread: 3,
    status: "online",
    days: [
      { day: "17 December", msgs: [
        ["them", "dinner's gone cold", "21:00"],
        ["me", "envelopes arrived, i'm on watch. home by 11", "21:05"],
        ["me", "something's happened though. i'll tell you when i'm home", "21:46"],
        ["them", "what happened? don't scare me", "21:50"],
        ["me", "ferhat's here. wants the envelope, he's shouting. don't worry, i'll handle it", "22:33", { ev: "esra_last" }],
        ["them", "hakan?", "23:10"],
        ["them", "watch must've run late. going to sleep, tell me in the morning 😴", "23:40"],
      ]},
      { day: "18 December", msgs: [
        ["them", "woke up and you're not home", "06:50"],
        ["them", "i'm dropping defne at school", "07:02"],
        ["them", "hakan the exam's at 9, where are you", "07:20"],
      ]},
    ],
  },
  {
    id: "ferhat", name: "Ferhat Güneş", initials: "F", color: "#C9961B", last: "21:58", unread: 0,
    status: "last seen yesterday 22:37",
    days: [
      { day: "7 July 2018", msgs: [
        ["them", "shared my location, if you get lost in the fog come find me 😄", "06:12"],
        ["me", "let's get back before kaçkar swallows us hocam", "06:15"],
      ]},
      { day: "14 December", msgs: [
        ["me", "ferhat, question 7 on your mock. who wrote it", "13:02"],
        ["them", "the team writes them hakan. that kind of question is everywhere", "15:40"],
        ["me", "even the numbers are the same", "15:41"],
      ]},
      { day: "17 December", msgs: [
        ["me", "someone entered the old general code on the door panel at 21:12. how many people still know that code ferhat", "21:44"],
        ["me", "the tape on the 11-A envelope has been resealed. i'm here. come and talk, or at 8 tomorrow i'm at the district office", "21:44"],
        ["them", "don't be ridiculous hakan. i'm at the cram school, study session, can't come. we'll talk tomorrow", "21:58", { ev: "ferhat_reply" }],
      ]},
    ],
  },
  {
    id: "okan", name: "Okan Demirci", initials: "O", color: "#5B7CC9", last: "22:48", unread: 0,
    status: "last seen 05:12",
    days: [
      { day: "10 December", msgs: [
        ["me", "okan, are you still teaching weekends at güneş akademi", "19:50"],
        ["them", "i am hocam you know that, need the extra money with the baby coming", "20:12"],
        ["them", "but i swear i never showed the draft to anyone. my copy is still in the cabinet in the papers room", "20:15", { ev: "okan_dershane" }],
        ["me", "i know. i had to ask", "20:30"],
      ]},
      { day: "17 December", msgs: [
        ["them", "hocam we're at the maternity ward! can i hand off tomorrow morning's duty 🙏", "19:20"],
        ["me", "go go, i'm here. all the best", "19:22"],
        ["them", "she's here hocam 🥹 elif", "22:48"],
      ]},
    ],
  },
  {
    id: "sibel", name: "Sibel Akın (Ela's mum)", initials: "SA", color: "#4F8A6E", last: "11:55", unread: 0,
    status: "last seen yesterday",
    days: [
      { day: "14 December", msgs: [
        ["them", "Hello Hakan Bey, did Ela give you the mock exam booklet from the cram school", "11:48"],
        ["them", "Ferhat Bey told the kids 'these questions will come up word for word in the common exam'. Ela was really uncomfortable, I told her to show you", "11:50", { ev: "sibel_msg" }],
        ["me", "she did Sibel Hanım. thank you so much. please don't tell anyone for now", "11:55"],
      ]},
    ],
  },
  {
    id: "zumre", name: "Maths Department", initials: "MD", color: "#6F7A66", last: "07:41", unread: 5, group: true,
    status: "Tülay Erdem, Okan, Gökçe, Davut Usta, You",
    days: [
      { day: "17 December", msgs: [
        ["Tülay Erdem", "Everyone, the envelopes arrived at 17:00 and are in the papers room. Hakan Bey is on watch.", "17:10"],
        ["Okan", "i'm out tonight everyone, baby's coming 🙏", "19:25"],
        ["Gökçe", "congratulations okan hocam 💙", "19:30"],
      ]},
      { day: "18 December", msgs: [
        ["Davut Usta", "Tülay hanım call me urgent", "07:08"],
        ["Davut Usta", "Hakan hoca is in the basement", "07:09"],
        ["Gökçe", "what does that mean", "07:15"],
        ["Tülay Erdem", "Everyone be in the staff room at 08:15. Nobody goes down to the basement. The police are here.", "07:41"],
      ]},
    ],
  },
];

export const CALLS = [
  { name: "Esra ❤️", type: "missed", time: "06:51", day: "Today" },
  { name: "Esra ❤️", type: "missed", time: "23:11", day: "Yesterday" },
  { name: "Esra ❤️", type: "out", time: "21:47", day: "Yesterday", dur: "3 min" },
  { name: "Head, Kemal Bey", type: "out", time: "21:41", day: "Yesterday", dur: "no answer" },
  { name: "Okan Demirci", type: "in", time: "19:18", day: "Yesterday", dur: "1 min" },
  { name: "Sibel Akın", type: "in", time: "12:01", day: "14 Dec", dur: "7 min" },
];

export const MAILS = [
  {
    id: "m1", from: "Tülay Erdem", addr: "tulay.erdem@fevzipasa.meb.k12.tr", subject: "Re: About the common exam", time: "16:30", date: "15 Dec", unread: false, ev: "tulay_threat",
    body: [
      "Hakan Bey,",
      "If you take a resemblance in some cram school's mock exam to the district as a 'leak', I will be obliged to open a disciplinary inquiry against you.",
      "I will not let a twenty-year-old school's name be dragged through the mud over a cram school booklet. The exam will go ahead.",
      "Tülay Erdem\nDeputy Head",
    ],
    quote: "On 15 Dec 14:10 Hakan Özer wrote:\nTülay Hanım, question 7 from our draft appears word for word in Güneş Akademi's 12 December mock. I'm asking for the papers room code to be changed and for the district to be informed.",
  },
  {
    id: "m2", from: "District Education Office", addr: "olcme@fatihmem.meb.gov.tr", subject: "Common Exam: delivery and administration", time: "07:30", date: "18 Dec", unread: true,
    body: [
      "Exam materials were delivered to your school on 17 December at 17:00.",
      "Envelopes will be handed to room supervisors at 08:30 on 18 December; the exam begins at 09:00.",
      "If any damage to an envelope's seal is noticed, the district must be informed before the exam begins.",
    ],
  },
  {
    id: "m3", from: "KapıSis Panel", addr: "bildirim@kapisis.com", subject: "Admin alert: old code used", time: "22:47", date: "3 Dec", unread: false,
    body: ["The Exam Papers Room door was opened on 3 December at 22:47 with the 'GENERAL (pre-2019)' code.", "We recommend disabling this code. This email was sent to school administrators and committee members."],
  },
];

export const SMS = [
  { from: "Turkcell", text: "Your December bill is 389.90 TL.", time: "12 Dec" },
  { from: "School Bus", text: "Defne's bus is at 07:15 tomorrow.", time: "17 Dec" },
];

export const NOTES = [
  { id: "n1", title: "incident report draft", date: "17 Dec 21:40", body: "21:12 papers room door opened with the OLD GENERAL CODE. i was upstairs.\nsame code on 3 december 22:47 too (panel email).\nthis code was supposed to be cancelled in 2019. it wasn't.\npeople who came after 2019 don't know it: okan, gökçe don't.\nwho does: me, tülay hanım, davut usta, the retirees... and people who left.\nferhat.\nthe tape on the 11-A envelope has been resealed. photographed it.", ev: "code_note" },
  { id: "n2", title: "question 7", date: "14 Dec 13:00", body: "x² − 14x + 45 = 0\nroots 5 and 9\ni wrote this. 30 november. nobody outside the committee saw it\nhow?" },
  { id: "n3", title: "defne", date: "10 Dec", body: "maths homework: triangles\nnew year present: telescope?\nshe asked 'dad who was ramanujan' 🥹 i'll tell her" },
];

export const PHOTOS = [
  { id: "p_draft", art: "doc|COMMON EXAM DRAFT · 30.11 · Q7: x² − 14x + 45 = 0", date: "30 Nov 2026", time: "17:40", file: "IMG_20261130_174012.jpg", cam: "Rear camera · Document scan", size: "1.8 MB", loc: "Fevzipaşa Anatolian High School", ev: "draft_photo" },
  { id: "p_deneme", art: "doc|GÜNEŞ AKADEMİ MOCK · 12.12 · Q7: x² − 14x + 45 = 0", date: "14 Dec 2026", time: "12:10", file: "IMG_20261214_121004.jpg", cam: "Rear camera · Document scan", size: "1.7 MB", loc: "Fevzipaşa Anatolian High School", ev: "deneme_photo" },
  { id: "p_panel", art: "doc|DOOR PANEL · 17.12 21:12 · GENERAL CODE (PRE-2019) · OPENED", date: "17 Dec 2026", time: "21:36", file: "IMG_20261217_213602.jpg", cam: "Rear camera · Night mode", size: "2.0 MB", loc: "Fevzipaşa Anatolian High School, basement", ev: "panel_photo" },
  { id: "p_env", art: "office|11-A · TAPE RESEALED|night", date: "17 Dec 2026", time: "21:34", file: "IMG_20261217_213415.jpg", cam: "Rear camera · Night mode", size: "2.3 MB", loc: "Fevzipaşa Anatolian High School, basement" },
  { id: "p_board", art: "doc|1³ + 12³ = 9³ + 10³ = ?|day", date: "17 Dec 2026", time: "15:20", file: "IMG_20261217_152044.jpg", cam: "Rear camera", size: "2.6 MB", loc: "Fevzipaşa Anatolian High School, 11-A" },
  { id: "p_kackar", art: "mountain|KAÇKAR 2018|day", date: "7 Jul 2018", time: "08:40", file: "IMG_20180707_084011.jpg", cam: "Rear camera", size: "3.9 MB", loc: "Kaçkar Mountains, Rize" },
  { id: "p_defne", art: "portrait|Defne, at the telescope shop window|dusk|#5B7CC9", date: "12 Dec 2026", time: "17:30", file: "IMG_20261212_173055.jpg", cam: "Rear camera", size: "3.1 MB", loc: "Beyoğlu" },
];

export const KARE = {
  me: { user: "hakan.ozer.mat", name: "Hakan Özer", bio: "maths · fatih\n1729 ∞", posts: 37, followers: "612", following: 140 },
  stories: [
    { user: "gunesakademi", color: "#C9961B", art: "office|STUDY SESSION · 22:15|night", time: "10h", caption: "no skiving just because Ferhat hoca's out 😄 session till 23:00, last night before the common exam!", meta: "Güneş Akademi, Fatih · 22:15", ev: "etut_story" },
    { user: "tulay.erdem", color: "#9B5D8C", art: "party|HENNA NIGHT|night", time: "9h", caption: "my daughter's henna night 🥹 tears allowed", meta: "Bakırköy · 22:40", ev: "tulay_story" },
    { user: "defne.ozr", color: "#5B7CC9", art: "street|Fatih|dusk", time: "14h", caption: "dad's at school again 🙄", meta: "Aksaray · 18:02" },
  ],
  feed: [
    { user: "okan.demirci", color: "#5B7CC9", art: "portrait|welcome Elif|night|#F2C6D0", loc: "Üsküdar", likes: "214", caption: "17.12.2026 · 22:47 · 3,150 g. our lives just changed 🥹", time: "9 hours ago", ev: "okan_post", comments: [["gokce.mat", "congratulations hocam 💙"], ["hakan.ozer.mat", "welcome Elif. first maths lesson's on me 😄"]] },
    { user: "gunesakademi", color: "#C9961B", art: "doc|GÜNEŞ AKADEMİ · MOCK 12.12|day", loc: "Fatih", likes: "388", caption: "Mock 12.12 results are out. We're 100% ready for the common exam 💪 Enrolment still open.", time: "5 days ago", comments: [["veli_34", "thanks to ferhat hoca 🙏"], ["hakan.ozer.mat", "100%? 🤔"]] },
    { user: "hakan.ozer.mat", color: "#4F8A6E", art: "doc|1729|day", loc: "Fevzipaşa Anatolian High School", likes: "96", caption: "Number of the day. 1³ + 12³ = 9³ + 10³. Hardy thought his taxi number was dull. Ramanujan didn't.", time: "3 October", comments: [["defne.ozr", "dad not again 😂"]] },
  ],
  myGrid: ["doc|1729|day", "mountain|Kaçkar|day", "group|11-A graduation|day", "street|Fatih|dusk", "cafe", "sea|Golden Horn|dusk"],
};

export const FIND = [
  { name: "Ferhat Güneş", color: "#C9961B", place: "Fevzipaşa Anatolian High School, Fatih", time: "Last location 17 Dec 22:38 · Phone off", status: "Sharing on (since 7 Jul 2018)", x: 0.46, y: 0.42, ev: "ferhat_find" },
  { name: "Esra ❤️", color: "#B85B5B", place: "Aksaray, Fatih", time: "Now", status: "Sharing", x: 0.58, y: 0.62 },
  { name: "Defne", color: "#5B7CC9", place: "Aksaray, Fatih", time: "Now", status: "Sharing", x: 0.6, y: 0.64 },
];

export const CONTACTS = [["Esra ❤️", "#B85B5B"], ["Defne", "#5B7CC9"], ["Ferhat Güneş", "#C9961B"], ["Okan Demirci", "#5B7CC9"], ["Tülay Erdem", "#9B5D8C"], ["Head, Kemal Bey", "#6F7A66"], ["Davut Usta", "#7E8A74"], ["Sibel Akın", "#4F8A6E"]];

export const PAIRS = [
  [["draft_photo", "deneme_photo"], "Question 7 from the confidential draft is in Güneş Akademi's mock exam, down to the numbers."],
  [["panel_photo", "code_note"], "The door was opened with the pre-2019 general code. Okan and Gökçe don't know it; Ferhat, who left the school, does."],
  [["etut_story", "ferhat_find"], "Ferhat says he was at his cram school. At 22:15 the cram school posted 'Ferhat hoca's out'; at 22:38 his phone went off at the school."],
  [["tulay_story", "okan_post"], "Tülay Hanım was at a henna night, Okan Bey in a maternity ward. Neither was at the school at the time of death."],
];

export const TIMELINE = [["17 Dec 22:30", "Coroner: time of death 22:30 – 23:30", true], ["18 Dec 07:05", "Davut Usta finds Hakan in the papers room", false], ["18 Dec 09:00", "The district common exam begins", false]];

export const TIPS = {
  p_draft: "The committee's confidential draft. Keep question 7's numbers in mind.",
  p_deneme: "A cram school's mock exam booklet. Check Info and question 7.",
  p_panel: "21:36. Hakan photographed the door panel's screen.",
  p_board: "The equation on the board. Hakan's favourite number.",
};

export const LIVE = [
  { id: "news1", kind: "news", after: 35, text: "Maths teacher found dead in a school basement in Fatih. The district common exam is expected to go ahead at 09:00." },
  { id: "r_exam", kind: "radio", after: 70, text: "The head doesn't want to postpone the exam, says 'nobody touched the envelopes'. I'm not so sure. You've got until nine." },
  { id: "okan1", kind: "msg", chat: "okan", read: "okan", after: 100, texts: ["hocam i can't believe it", "the police asked about me too, i was at the hospital last night", "i never got to show you elif 😔"] },
  { id: "r_code", kind: "radio", ev: "panel_photo", text: "The panel company sent the log. Everyone who worked at the school before 2019 had the old general code. That's a long list. Narrow it down." },
  { id: "ferhat1", kind: "msg", chat: "ferhat", ev: "ferhat_find", texts: ["hakan just saw what you wrote yesterday", "sorry i couldn't come, the session ran late", "let's talk after the exam"] },
];

export const ACCUSE = {
  who: [
    { id: "tulay", label: "Tülay Erdem" },
    { id: "okan", label: "Okan Demirci" },
    { id: "ferhat", label: "Ferhat Güneş" },
    { id: "accident", label: "No one: the shelf fell, an accident" },
  ],
  why: [
    { id: "discipline", label: "The school's reputation, a disciplinary inquiry" },
    { id: "leak", label: "The leak coming out: he was selling exam questions" },
    { id: "rivalry", label: "Jealousy between old colleagues" },
    { id: "money", label: "Debt" },
  ],
  answer: { who: "ferhat", why: "leak" },
  claims: [
    { text: "Last night I was at my cram school until 23:00. There was a study session, thirty students can vouch for me.", ok: ["etut_story"], reply: "During the session... I stepped out for a bit. For some air. Kids exaggerate." },
    { text: "Hakan asked me to come but I didn't go. I wrote 'can't come', look. I haven't set foot in that school since 2019.", ok: ["ferhat_find", "esra_last"], reply: "Location... it's been on since Kaçkar? ...Fine. I went. I went to talk." },
    { text: "My team writes our mock exams. The resemblance to the common exam is a coincidence. A quadratic equation, they're everywhere.", ok: ["deneme_photo", "draft_photo"], reply: "The numbers... Someone on the team must have found it somewhere. I don't check every question." },
    { text: "How would I know the papers room code? I never touched the envelopes. As for Hakan, the shelf fell. It was an accident.", ok: ["code_note", "panel_photo"], reply: "...Twelve years I walked that corridor. The code never changed. Hakan wanted my phone, the photos of the questions. 'I'm at the district office in the morning', he said. I pushed him. He didn't get up. I pulled the shelf over. So it would look like an accident." },
  ],
};

export const ENDING = {
  title: "Ferhat Güneş was arrested at 08:40. The exam was cancelled.",
  paras: [
    "Ferhat left the school in 2019, but the papers room code never left him. For three terms he had been building his mock exams from the common exam drafts. He told parents 'we're 100% ready', and he was right.",
    "Last night at 21:12 he opened the 11-A envelope, photographed the questions and resealed the tape. When Hakan called him, he wrote 'can't come', and came. He wanted the photos of the questions, the note, the phone. Hakan wouldn't give them up.",
    "He pulled the shelf over onto Hakan so it would look like an accident. He switched off his phone. The one thing he forgot was the location sharing he'd turned on in the fog on Kaçkar in 2018.",
    "The exam was held in January with new questions. Nobody wiped the equation off the 11-A board. One morning a student's handwriting had appeared underneath: '1729. We found it, hocam.'",
  ],
  art: "doc|1³ + 12³ = 9³ + 10³ = 1729|day", credit: "Hakan Özer, 1982 – 2026",
  motive: "You found Ferhat, but you got the motive wrong. His lawyer called it 'a fight between two old friends'; the leak will drag on for years as a separate case.",
  weak: "You couldn't break Ferhat's lies. He was released at noon. The next week Güneş Akademi announced a new mock exam.",
  wrong: {
    tulay: "Tülay Erdem was at her daughter's henna night; a hundred people saw her. She had tried to silence Hakan, that much was true. In the end, the disciplinary inquiry was opened against her.",
    okan: "Okan Demirci was in the maternity ward that night. It was true he taught at the cram school; it was also true he never showed anyone the draft. His daughter Elif was born in the hours Hakan died.",
    accident: "The case was closed as an accident. The exam went ahead at nine. All forty of Güneş Akademi's students got question 7 right.",
  },
};
