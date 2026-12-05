// "Ransom" (Fidye): chapter 22 case data (season 3).

export const META = { title: 'Ransom', place: 'Çankaya, Ankara', season: 3 };

export const CASE = {
  id: 22,
  fileNo: '2027/0209',
  owner: 'Tolga Ateş',
  tagline: "The hospital has been held by ransomware for three days. Its sysadmin died in his own server room, behind a door locked from the outside.",
  briefing: [
    "9 February, 01:50. Çankaya Kent Hospital, Block B basement. Snow outside; inside, an alarm is still going.",
    "Tolga Ateş, 38, head of IT at the hospital. Found in Server Room B-1 after the fire suppression system dumped CO2.",
    "The hospital has been locked by ransomware since Saturday night. Management says 'technical fault'. The door was locked from outside, and the button was pressed from outside.",
  ],
  radio: "Management has already written the press release: 'technical fault'. I'm more interested in who locked that door from the outside. Once the phone's open, find out who's lying to me.",
  phone: "Found on the floor by the server room door. There's a folded yellow sticky note tucked behind the case. Locked with a six-digit PIN.",
  pinHints: [
    "The number on the note is hexadecimal. Convert it to decimal: from right to left each digit is multiplied by 1, 16, 256, 4096, 65536. A=10, F=15.",
    "0x2F9A3 = 2·65536 + 15·4096 + 9·256 + 10·16 + 3 = 194979.",
  ],
  date: "Tuesday, 9 February", dateShort: "Tue 9 Feb", clock: '02:20', battery: 22,
  rain: false, wifi: 'KentHst_Personel', device: 'Nova 8',
  weather: { temp: '-4°', place: "Çankaya, snow", city: "Çankaya", now: "Snow · Feels like -9°", desc: "Snow overnight, easing by morning", note: "Snowing since 21:00 yesterday. The Eskişehir road is open but slow: around midnight, Ümitköy to Çankaya takes 15–20 minutes." },
  lock: [['Hakan Er (2)', "bro you asleep? let's talk in the morning", '00:44'], ['Pınar (3)', "there's an alarm going off by the server room", '00:08'], ['BMS Alert', "ALARM: Server Room B-1 · CO2", '00:07', 'mail']],
  question: "Who is responsible for Tolga Ateş's death?",
  room: 'Interview room · Çankaya Police · 09:10',
  victim: {
    name: 'Tolga Ateş',
    age: 38,
    job: 'Head of IT, Çankaya Kent Hospital',
    facts: [
      ["Address", "Hoşdere Cad. 112/7, Ayrancı, Çankaya"],
      ["Found", "9 February 00:31, Block B basement, Server Room B-1"],
      ["Note on the case", "In his handwriting: \"0x2F9A3 · PIN = this in decimal\". Emre Yalçın: \"He always wrote passwords in hex. Said nobody who reads it will get it.\""],
    ],
    reportTitle: 'Preliminary forensic report',
    coroner: "Time of death 00:07 – 00:30. Findings consistent with asphyxiation from high carbon dioxide. Fresh bruising on the edge of the right hand and the knuckles: he hit the door from the inside, many times. The suppression system was triggered by hand from the panel outside the door.",
    pin: '194979',
    lockType: 'pin',
  },
  suspects: [
    { id: 'hakan', name: 'Hakan Er', role: 'Owner of ErTek IT, the hospital\'s IT vendor', note: "At the hospital since the attack, doing 'recovery'. In his statement he says he left at 22:00 and spent the night working at his office in Ümitköy.", color: '#4F7FB8' },
    { id: 'selim', name: 'Selim Varol', role: 'Deputy chief physician', note: "Wanted to pin the attack on Tolga. Last night he texted 'bring your resignation tomorrow'.", color: '#9B5D5D' },
    { id: 'emre', name: 'Emre Yalçın', role: "IT technician, Tolga's assistant", note: "According to the access log, his card opened the server room at 23:49. The email that supposedly started the attack was opened on his computer.", color: '#C98A2B' },
    { id: 'pinar', name: 'Pınar Ateş', role: 'His estranged wife, a nurse at the same hospital', note: "The custody hearing is on Thursday. She was on the night shift in paediatrics; first to hear the alarm and first at the door.", color: '#7A6FB0' },
  ],
};

export const EVIDENCE = {
  ransom_screen: { title: 'Ransom screen: 72 hours, 1.8 million dollars', time: '6 Feb 03:48', note: 'Encryption began on Saturday at 03:12. The hospital has run on paper ever since.', app: 'Gallery' },
  offer_pdf:     { title: 'ErTek\'s offer was written 11 hours before the attack', time: '5 Feb 16:20', note: 'The PDF\'s properties say "Created: 05.02.2027 16:20". The attack started on 6 February at 03:12.', app: 'Gallery', key: true },
  selim_threat:  { title: 'Selim Varol: "bring your resignation tomorrow"', time: '8 Feb 20:47', note: 'Angry and threatening. But what Selim wants is someone to blame.', app: 'Chat' },
  hakan_report:  { title: 'Hakan\'s report: "point of entry was a phishing email"', time: '7 Feb 11:30', note: 'He blames an email Emre opened. There isn\'t a single timestamp in the report.', app: 'Mail' },
  vpn_log:       { title: 'Tolga\'s note: ertek_destek 02:58, email 08:40', time: '6 Feb 02:58', note: 'The attacker came in on ErTek\'s support account, from ErTek\'s office IP. Emre\'s email was opened five and a half hours AFTER the attack.', app: 'Notes', key: true },
  work_order:    { title: 'Service form: 15 January update, signed H. Er', time: '15 Jan 14:22', note: 'The malicious file was created on 15 January at 14:22, while ErTek was "updating" the server.', app: 'Gallery', key: true },
  card_lost:     { title: 'Emre: "i put my card next to hakan\'s bag"', time: '8 Feb 19:52', note: 'Emre\'s access card has been with Hakan since the evening meeting.', app: 'Chat', key: true },
  badge_alert:   { title: 'After-hours entry: Emre Yalçın\'s card, 23:49', time: '8 Feb 23:49', note: 'The server room was opened at 23:49 with Emre\'s card.', app: 'Mail' },
  emre_alibi:    { title: 'Emre\'s photo: Eryaman five-a-side pitch, 23:46', time: '8 Feb 23:46', note: 'Three minutes before the card was used, Emre was 25 km from the hospital, in Eryaman.', app: 'Gallery', alibi: 'emre' },
  hakan_office:  { title: 'Hakan: "im at the office in ümitköy"', time: '8 Feb 22:51', note: 'He says he wasn\'t at the hospital that night.', app: 'Chat' },
  deleted_msg:   { title: 'Deleted message: "there in 20, don\'t tell anyone"', time: '8 Feb 23:24', note: 'Hakan deleted it for everyone, but it\'s still in the notification history.', app: 'Settings', key: true },
  wifi_notif:    { title: 'New device on the guest network: HAKAN-ERTEK-LT', time: '8 Feb 23:41', note: 'Hakan\'s laptop joined the hospital guest Wi-Fi at 23:41, through the Block B access point. The guest network doesn\'t reach outside the building.', app: 'Settings', key: true },
  cloud_delete:  { title: 'Hakan tried to delete the log at 00:21, from the hospital network', time: '9 Feb 00:21', note: 'KasaBulut: "vpn_erisim_0206.csv could not be deleted, folder is read-only." The device was on KentMisafir. After Tolga died, he was still in the building.', app: 'KasaBulut', key: true },
  co2_mail:      { title: 'BMS: door locked from outside panel, CO2 released by hand', time: '9 Feb 00:07', note: '00:06 emergency lock from the outside panel, using Emre Yalçın\'s card. 00:07 manual trigger. 14 attempts to open from inside. Not an accident.', app: 'Mail', key: true },
  voice:         { title: 'Voice recording, 00:01', time: '9 Feb 00:01', note: 'A man offers "twenty percent" and wants files deleted. Tolga refuses. The man leaves; five minutes later the door locks.', app: 'Voice Recorder', key: true },
  pinar_custody: { title: 'Pınar: "my lawyer will say you sleep at the hospital four nights a week"', time: '8 Feb 21:34', note: 'The custody hearing is Thursday. There\'s anger between them.', app: 'Chat' },
  pinar_alarm:   { title: 'Pınar outside the server room at 00:08', time: '9 Feb 00:08', note: 'She heard the alarm, texted, and called security at 00:12. She was the closest person to the scene.', app: 'Chat' },
};

export const HINTS = [
  'The six-digit PIN is on the note in the case. A number starting with 0x is hexadecimal; convert it to decimal.',
  'In Chat, read what Tolga sent Hakan, Emre and Pınar that night. Write down every time.',
  'The access-control email points to Emre. Where was Emre at 23:46? Check the photo\'s Info in the Gallery.',
  'In Notes, Tolga worked out an order of events: did the attack come first, or the email?',
  'A screenshot in the Gallery shows when a PDF was created. When did the attack start?',
  'A deleted message and a network notification: Settings > Notifications > Notification history.',
  'KasaBulut asks for a verification code. It came by text. Look at which network each login came from.',
  'The recording in Voice Recorder starts at 00:01. When does the man leave, and when does the door lock?',
];

export const CHATS = [
  {
    id: 'hakan', name: 'Hakan Er', initials: 'HE', color: '#4F7FB8', last: '00:44', unread: 2,
    status: 'last seen 00:46',
    days: [
      { day: '15 January', msgs: [
        ['them', 'update done bro, servers are back up', '16:05'],
        ['me', 'thanks. form signed?', '16:07'],
        ['them', 'signed it, left it on your desk 👍', '16:08'],
      ]},
      { day: '6 February', msgs: [
        ['them', 'just heard. on my way', '04:02'],
        ['them', 'our emergency recovery team is ready, ill send the offer to management in the morning', '04:05'],
        ['me', 'in the morning? its 4am hakan, we dont even know what this is yet', '04:09'],
        ['them', 'its business bro, patients are waiting', '04:10'],
      ]},
      { day: '8 February', msgs: [
        ['me', 'emre left his card at the meeting, put it next to your bag. can you check', '20:02'],
        ['them', 'will do', '20:31'],
        ['them', 'headed out btw, its started snowing', '22:03'],
        ['them', 'im at the office in ümitköy, working on tomorrows presentation', '22:51', { ev: 'hakan_office' }],
        ['me', 'i found the vpn logs', '23:19'],
        ['me', 'ertek_destek. 6 feb 02:58. your office ip', '23:19'],
        ['me', 'encryption started at 03:12. emres email was opened at 08:40. your report has it backwards hakan', '23:20'],
        ['me', 'im giving it to the board and the prosecutor at 9 tomorrow. wanted to hear it from you first', '23:20'],
        ['me', 'Missed voice call', '23:21', { sys: true }],
        ['them', 'not over the phone bro', '23:22'],
        ['them', 'where are you', '23:22'],
        ['me', 'server room. restoring the backups', '23:23'],
        ['them', 'This message was deleted', '23:24', { deleted: true }],
        ['me', 'come. ill wait', '23:25'],
        ['them', 'bro you asleep? let\'s talk in the morning', '00:44'],
        ['them', 'coffee before 9?', '00:44'],
      ]},
    ],
  },
  {
    id: 'emre', name: 'Emre', initials: 'E', color: '#C98A2B', last: '23:48', unread: 2,
    status: 'last seen 23:58',
    days: [
      { day: '6 February', msgs: [
        ['them', 'i think i opened that email', '09:15'],
        ['them', 'thats what hakan says. it looked like a delivery email, tracking number and stuff', '09:15'],
        ['me', 'ill look into it emre dont panic', '09:30'],
      ]},
      { day: '7 February', msgs: [
        ['them', 'are they going to fire me', '23:02'],
        ['them', 'my mum keeps asking what happened, i cant tell her', '23:03'],
        ['me', 'nobodys firing anyone. i dont think you did anything', '23:10'],
        ['them', 'what do you mean', '23:10'],
        ['me', 'ill explain tomorrow. go to sleep', '23:11'],
      ]},
      { day: '8 February', msgs: [
        ['them', 'i cant find my card', '19:50'],
        ['them', 'at the meeting i put it next to hakans bag with my laptop. he might have picked it up when he packed', '19:52', { ev: 'card_lost' }],
        ['me', 'texted him. youll get it tomorrow', '20:03'],
        ['them', 'ok im going to five-a-side, need to clear my head', '20:40'],
        ['them', 'we won 7-5 😎', '23:47'],
        ['them', 'still no card btw. hakan didnt answer', '23:48'],
      ]},
    ],
  },
  {
    id: 'pinar', name: 'Pınar', initials: 'P', color: '#7A6FB0', last: '00:12', unread: 3,
    status: 'last seen 00:15',
    days: [
      { day: '3 February', msgs: [
        ['them', 'ada is with you saturday. be at the door at 2, not like last time', '18:22'],
        ['me', 'i will', '18:40'],
      ]},
      { day: '8 February', msgs: [
        ['them', 'hearing is thursday. my lawyer will say you sleep at the hospital four nights a week, just so you know', '21:34', { ev: 'pinar_custody' }],
        ['me', 'the hospital collapsed pınar. patients are being tracked on paper', '21:41'],
        ['me', 'ada and i are going ice skating saturday. i promised. im not breaking that', '21:42'],
        ['them', 'you always promise', '21:50'],
        ['them', 'im on shift, paediatrics. half of them didnt make it in because of the snow', '21:51'],
      ]},
      { day: '9 February', msgs: [
        ['them', 'some alarm going off in block b', '00:08'],
        ['them', 'there\'s an alarm going off by the server room tolga where are you', '00:08', { ev: 'pinar_alarm' }],
        ['me', 'Missed voice call', '00:09', { sys: true }],
        ['me', 'Missed voice call', '00:10', { sys: true }],
        ['them', 'the door wont open. i called security', '00:12'],
      ]},
    ],
  },
  {
    id: 'selim', name: 'Selim Varol', initials: 'SV', color: '#9B5D5D', last: '20:47', unread: 0,
    status: 'last seen 23:30',
    days: [
      { day: '6 February', msgs: [
        ['them', 'Tolga, the ministry is calling. When are the systems back?', '07:40'],
        ['me', 'the backups are encrypted too. three days at best', '07:52'],
        ['them', 'Three days? We\'re moving the dialysis patients to Etlik as we speak.', '07:53'],
      ]},
      { day: '8 February', msgs: [
        ['them', 'Board meeting tomorrow 09:00. We are signing ErTek\'s emergency recovery contract.', '20:40'],
        ['me', 'dont sign it. i found something, ill explain in the morning', '20:44'],
        ['them', 'We are here because of the things you didn\'t find.', '20:46'],
        ['them', 'You will be paying for this attack. Bring your resignation tomorrow as well.', '20:47', { ev: 'selim_threat' }],
      ]},
    ],
  },
  {
    id: 'kriz', name: 'Crisis Desk 🖥️', initials: 'CD', color: '#5E6B78', last: '20:15', unread: 0, group: true,
    status: 'Selim Varol, Hakan Er, Emre, You',
    days: [
      { day: '6 February', msgs: [
        ['Selim Varol', 'Everyone in the Block A meeting room at 08:00.', '05:10'],
        ['Hakan Er', 'ErTek team is on the way. Nobody pay the ransom, we\'ll recover it.', '05:12'],
      ]},
      { day: '7 February', msgs: [
        ['Hakan Er', 'Preliminary report is in your inbox. Point of entry: phishing email.', '11:31'],
        ['Selim Varol', 'Close Emre\'s account.', '11:42'],
        ['Emre', 'im sorry everyone', '11:50'],
      ]},
      { day: '8 February', msgs: [
        ['Selim Varol', 'Meeting at 18:00. Bring your cards, Block B is locked.', '16:00'],
        ['Hakan Er', 'Final version of the offer is in your inbox. Ready to sign tomorrow.', '20:15'],
      ]},
    ],
  },
];

export const CALLS = [
  { name: 'Pınar', type: 'missed', time: '00:10', day: 'Today' },
  { name: 'Pınar', type: 'missed', time: '00:09', day: 'Today' },
  { name: 'Hakan Er', type: 'out', time: '23:21', day: 'Yesterday', dur: 'no answer' },
  { name: 'Selim Varol', type: 'in', time: '20:45', day: 'Yesterday', dur: '3 min' },
  { name: 'Ada 🐧', type: 'out', time: '20:15', day: 'Yesterday', dur: '6 min' },
  { name: 'Emre', type: 'in', time: '19:49', day: 'Yesterday', dur: '1 min' },
  { name: 'Hakan Er', type: 'in', time: '04:01', day: '6 Feb', dur: '2 min' },
  { name: 'Selim Varol', type: 'in', time: '03:31', day: '6 Feb', dur: '5 min' },
];

export const MAILS = [
  {
    id: 'm1', from: 'BMS Building Management', addr: 'kbys@kenthastanesi.org', subject: 'ALARM: Server Room B-1', time: '00:07', date: '9 Feb', unread: true, ev: 'co2_mail',
    body: [
      'Automatic notification. Sent to the head of IT.',
      '00:06:12 · Server Room B-1 door: OUTSIDE PANEL EMERGENCY LOCK. Card: EMRE YALÇIN (#20417).',
      '00:06:40 · Suppression pre-alarm. Trigger: MANUAL, outside panel.',
      '00:07:10 · CO2 RELEASE COMPLETED.',
      'Door-open requests from inside: 14 (00:06–00:09). Denied due to outside panel lock.',
    ],
  },
  {
    id: 'm2', from: 'Access Control System', addr: 'pacs@kenthastanesi.org', subject: 'After-hours entry notification', time: '23:49', date: '8 Feb', unread: true, ev: 'badge_alert',
    body: [
      'Server Room B-1 · ENTRY · 23:49:05 · Card: EMRE YALÇIN (#20417)',
      'Previous entry: 22:40:31 · TOLGA ATEŞ (#10022) · ENTRY',
      'This notification is sent automatically for after-hours entries.',
    ],
  },
  {
    id: 'm3', from: 'Hakan Er', addr: 'hakan@ertekbilisim.com.tr', subject: 'Preliminary report: 6 February cyber incident', time: '11:30', date: '7 Feb', unread: false, ev: 'hakan_report',
    body: [
      'Dear Board,',
      'According to our initial findings, the attack began with a phishing email opened on the computer of IT staff member E. Yalçın on the morning of 6 February.',
      'Staff security awareness training appears to have been neglected for a long time.',
      'Our emergency recovery team is ready. Our offer is attached (ErTek_AcilKurtarma_Teklif.pdf).',
      'Hakan Er\nErTek IT',
    ],
  },
  {
    id: 'm4', from: 'Selim Varol', addr: 'selim.varol@kenthastanesi.org', subject: 'Board meeting: 9 February 09:00', time: '18:30', date: '8 Feb', unread: false,
    body: [
      'Agenda:',
      '1) Emergency recovery contract with ErTek IT, 14,200,000 TL (signing).',
      '2) Restructuring of the IT department.',
      'Attendance is mandatory.',
    ],
  },
  {
    id: 'm5', from: 'Gençlik Parkı Ice Rink', addr: 'rezervasyon@buzpisti.ank', subject: 'Your booking is confirmed', time: '10:12', date: '3 Feb', unread: false,
    body: ['Saturday 13 February 14:00 · 1 adult, 1 child (age 7).', 'Please give skate sizes at the entrance.'],
  },
];

export const SMS = [
  { from: 'KasaBulut', text: 'Your verification code: 604218. Do not share this code with anyone.', time: '8 Feb 22:12' },
  { from: 'BMS', text: 'WARNING: Server Room B-1 CO2 release. 00:07', time: '9 Feb 00:07' },
  { from: 'e-Nabız', text: 'The appointment for ADA ATEŞ on 10.02.2027 09:30, Paediatric Dentistry, has been cancelled due to a hospital system failure.', time: '7 Feb' },
  { from: 'Bank', text: 'Your credit card statement: 14,380.20 TL. Due 15.02.', time: '5 Feb' },
];

export const NOTES = [
  { id: 'n1', title: 'incident — order', date: '8 Feb 22:58', body: '6 feb\n02:58 ertek_destek vpn login (ip: ertek office, ümitköy)\n03:01 session on the backup server\n03:12 encryption starts\n08:40 delivery email opened on emre\'s pc\n\n→ the email came AFTER. not emre.\n→ why are there no times in hakan\'s report?\n→ only hakan has the ertek_destek password', ev: 'vpn_log' },
  { id: 'n2', title: 'malicious file', date: '8 Feb 17:10', body: 'kent_upd.dll\ncreated: 15.01.2027 14:22\n15 jan = ertek update day (13:30–16:00)\ntook a photo of the form. signed by hakan\nslept for 3 weeks, then woke up', ev: 'work_order' },
  { id: 'n3', title: 'kasabulut', date: '8 Feb 22:17', body: 'uploaded the logs to "incident records"\nertek is a member too (contract, can\'t remove them)\nat least made it read-only. they can\'t delete' },
  { id: 'n4', title: 'questions — 9am', date: '8 Feb 23:05', body: '1. offer pdf created 5 feb 16:20. BEFORE the attack???\n2. who used the ertek_destek account\n3. where is emre\'s card\n4. tell selim first? no. prosecutor first' },
  { id: 'n5', title: 'ada saturday', date: '3 Feb', body: 'ice rink 14:00\nred gloves (left one missing, maybe in the server room)\nNOT the sucuk toastie. cheese\nskates size 31' },
];

export const PHOTOS = [
  { id: 'p_server', art: 'office|backup restore 38% · 03:40 left|night', date: '8 Feb 2027', time: '23:17', file: 'IMG_20270208_231702.jpg', cam: 'Rear camera', size: '2.6 MB', loc: 'Server Room B-1' },
  { id: 'p_door', art: 'corridor|SERVER ROOM B-1|night', date: '8 Feb 2027', time: '22:41', file: 'IMG_20270208_224107.jpg', cam: 'Rear camera', size: '2.2 MB', loc: 'Block B basement' },
  { id: 'p_hali', art: 'sign|ERYAMAN FIVE-A-SIDE · SCORE 7-5|night', date: '8 Feb 2027', time: '23:46', file: 'IMG-20270208-WA0031.jpg', cam: 'Saved from Chat · Emre · taken 23:46', size: '1.1 MB', loc: 'Eryaman, Etimesgut', ev: 'emre_alibi' },
  { id: 'p_pdf', art: 'screenshot|ErTek_AcilKurtarma_Teklif.pdf · Author: hakan.er · Created: 05.02.2027 16:20 · Modified: 06.02.2027 05:02', date: '8 Feb 2027', time: '21:05', file: 'Screenshot_20270208_210512.png', cam: 'Screenshot', size: '0.4 MB', loc: 'Çankaya Kent Hospital', ev: 'offer_pdf' },
  { id: 'p_form', art: 'doc|SERVICE FORM · ErTek · 15.01.2027 · Signed: H. Er', date: '8 Feb 2027', time: '17:02', file: 'IMG_20270208_170244.jpg', cam: 'Rear camera', size: '2.8 MB', loc: 'IT office', ev: 'work_order' },
  { id: 'p_ransom', art: 'screenshot|YOUR FILES ARE ENCRYPTED · 72 hours · $1,800,000 · BTC only', date: '6 Feb 2027', time: '03:48', file: 'IMG_20270206_034811.jpg', cam: 'Rear camera', size: '2.4 MB', loc: 'Çankaya Kent Hospital', ev: 'ransom_screen' },
  { id: 'p_snow', art: 'street|MEVLANA BLV.|snow', date: '8 Feb 2027', time: '21:12', file: 'IMG_20270208_211230.jpg', cam: 'Rear camera', size: '3.1 MB', loc: 'Çankaya Kent Hospital, car park' },
  { id: 'p_ada', art: 'portrait|Ada · first fall, first get-up|day|#C0392B', date: '23 Jan 2027', time: '14:36', file: 'IMG_20270123_143610.jpg', cam: 'Rear camera', size: '3.4 MB', loc: 'Gençlik Parkı Ice Rink' },
];

export const VOICE = {
  name: 'Recording 00:01',
  date: '9 Feb 2027, 00:01',
  dur: 420,
  ev: 'voice',
  lines: [
    [2, '[server fans, constant hum]', 'sfx'],
    [9, 'Man: If you don\'t hand those logs over tomorrow, nothing happens, Tolga. Think about it.', 'v1'],
    [18, 'Tolga: Think about what? The dialysis patients went to Etlik in ambulances.', 'v2'],
    [28, 'Man: Once the contract\'s signed, twenty percent is yours. Nobody asks.', 'v1'],
    [37, 'Tolga: Nobody asks? The operating theatre ran on paper for three days.', 'v2'],
    [47, 'Man: Open the folder. Delete the files and it\'s over.', 'v1'],
    [56, 'Tolga: I\'m not opening it. I\'m at the prosecutor\'s at nine.', 'v2'],
    [66, '[long silence]', 'sfx'],
    [74, 'Man: Fine. Your call.', 'v1'],
    [82, '[footsteps, door opens and closes]', 'sfx'],
    [110, 'Tolga, to himself: My hands are shaking...', 'v2'],
    [140, '[typing]', 'sfx'],
    [312, '[beep at the door, the lock engages]', 'sfx'],
    [320, 'Announcement: Warning. The suppression system will activate in thirty seconds. Evacuate the area immediately.', 'v3'],
    [326, 'Tolga: Hey! The door! Open the door!', 'v2'],
    [333, '[pounding on the door]', 'sfx'],
    [341, 'Tolga: What are you doing?! Open the door!', 'v2'],
    [370, '[hissing]', 'sfx'],
    [395, '[alarm continues]', 'sfx'],
    [415, '[alarm, no other sound]', 'sfx'],
  ],
};

export const VOICE_OTHERS = [["Recording 012 · board notes", "6 Feb 2027 · 08:14", 96], ["Ada singing", "23 Jan 2027 · 15:40", 41]];

export const NOTIF_HISTORY = [
  { app: 'Chat', who: 'Hakan Er', text: 'bro you asleep? let\'s talk in the morning', time: '00:44' },
  { app: 'KasaBulut', who: 'Security', text: 'A delete attempt in your folder was denied', time: '00:21' },
  { app: 'Chat', who: 'Pınar', text: 'the door wont open. i called security', time: '00:12' },
  { app: 'Chat', who: 'Pınar', text: 'there\'s an alarm going off by the server room tolga where are you', time: '00:08' },
  { app: 'Mail', who: 'BMS', text: 'ALARM: Server Room B-1', time: '00:07' },
  { app: 'Mail', who: 'Access Control', text: 'After-hours entry: EMRE YALÇIN · B-1', time: '23:49' },
  { app: 'Chat', who: 'Emre', text: 'we won 7-5 😎', time: '23:47' },
  { app: 'KentNet Admin', who: 'KentMisafir', text: 'New device connected: HAKAN-ERTEK-LT · Block B basement access point', time: '23:41', key: true, ev: 'wifi_notif' },
  { app: 'Chat', who: 'Hakan Er', text: 'there in 20. don\'t tell anyone anything, let\'s talk first', time: '23:24', key: true, ev: 'deleted_msg' },
  { app: 'KentNet Admin', who: 'KentMisafir', text: 'New device connected: SM-A54 · Block A emergency access point', time: '22:58' },
  { app: 'Chat', who: 'Selim Varol', text: 'You will be paying for this attack…', time: '20:47' },
];

export const CLOUD = {
  name: 'KasaBulut',
  code: '604218',
  album: 'KentHst · Incident records',
  members: 'You, Hakan Er (ErTek)',
  files: ['vpn_erisim_0206.csv', 'fw_log_0206.txt', 'servis_formu_1501.pdf', 'hash_listesi.txt'],
  log: [
    { who: 'Hakan Er (ErTek)', text: 'tried to delete vpn_erisim_0206.csv. Denied: folder is read-only.', time: '9 Feb 00:21', dev: 'Windows · HAKAN-ERTEK-LT · KentMisafir network', ev: 'cloud_delete', alert: true },
    { who: 'Hakan Er (ErTek)', text: 'tried to change the folder\'s sharing settings. Denied.', time: '9 Feb 00:19', dev: 'Windows · HAKAN-ERTEK-LT · KentMisafir network', alert: true },
    { who: 'Hakan Er (ErTek)', text: 'viewed the "Incident records" folder.', time: '8 Feb 23:12', dev: 'Windows · HAKAN-ERTEK-LT · ErTek Office, Ümitköy' },
    { who: 'You', text: 'made the folder read-only. Only the owner can delete.', time: '8 Feb 22:16', dev: 'Nova 8' },
    { who: 'You', text: 'uploaded 4 files: vpn_erisim_0206.csv, fw_log_0206.txt, servis_formu_1501.pdf, hash_listesi.txt', time: '8 Feb 22:14', dev: 'Nova 8' },
    { who: 'You', text: 'signed in from a new device (verification code).', time: '8 Feb 22:12', dev: 'Nova 8' },
  ],
};

export const CONTACTS = [['Ada 🐧', '#E07A5F'], ['Mum', '#B85B5B'], ['Emre', '#C98A2B'], ['Hakan Er', '#4F7FB8'], ['Pınar', '#7A6FB0'], ['Selim Varol', '#9B5D5D']];

export const PAIRS = [
  [['card_lost', 'badge_alert'], "The card used at 23:49 is Emre's, but it had been next to Hakan's bag since the evening."],
  [['emre_alibi', 'badge_alert'], "Emre was in Eryaman at 23:46. Three minutes later his card is used 25 km away. He didn't swipe it."],
  [['offer_pdf', 'ransom_screen'], "The recovery offer was written 11 hours before the attack. Hakan knew it was coming."],
  [['wifi_notif', 'hakan_office'], "At 22:51 Hakan says 'I'm in Ümitköy'. At 23:41 his laptop is on the guest network in the hospital basement."],
];

export const TIMELINE = [
  ['6 Feb 03:12', 'Ransomware encrypts the hospital systems', false],
  ['9 Feb 00:07', 'CO2 release in Server Room B-1', true],
  ['9 Feb 00:31', 'Security pulls Tolga Ateş out of the server room', false],
];

export const TIPS = {
  p_door: "The red box to the right of the door is the suppression system's outside panel. It can't be reached from inside.",
  p_pdf: "A file's 'Created' date can say more than what's inside it.",
  voice: "The recording starts at 00:01. Turn the seconds into clock times.",
  notif: "Not every notification here comes from the chat app.",
  cloud: "Look at the device and network next to each entry.",
};

export const LIVE = [
  { id: 'news1', kind: 'news', after: 35, text: "Head of IT found dead at Ankara hospital hit by ransomware. Management calls it a 'technical fault'." },
  { id: 'hakan1', kind: 'msg', chat: 'hakan', after: 110, texts: ['pınar is that you', 'im so sorry. i cant believe it', 'that phone is a work device, there\'s patient data on it. please dont give it to anyone, ill collect it in the morning'] },
  { id: 'r_emre', kind: 'radio', ev: 'badge_alert', text: "They've picked up Emre Yalçın, it's his card. He says 'I haven't been able to find my card since the evening.' They all say that. Have a look anyway." },
  { id: 'emre1', kind: 'msg', chat: 'emre', read: 'emre', after: 160, texts: ['im texting tolgas phone, i know its stupid', 'the police asked me about the card', 'i was in eryaman. you would have believed me'] },
  { id: 'r_hakan', kind: 'radio', ev: 'deleted_msg', text: "Hakan Er's company lawyer is here: 'My client was in Ümitköy all night.' No office camera in Ümitköy. What have you got?" },
  { id: 'hakan2', kind: 'msg', chat: 'hakan', ev: 'cloud_delete', afterEvent: 'hakan1', delay: 60, texts: ['who has this phone', 'kasabulut sent me a notification, someone opened the folder', 'theres raw logs in there, a non-expert will misread them. please dont touch it'] },
];

export const ACCUSE = {
  who: [
    { id: 'hakan', label: 'Hakan Er' },
    { id: 'selim', label: 'Selim Varol' },
    { id: 'emre', label: 'Emre Yalçın' },
    { id: 'pinar', label: 'Pınar Ateş' },
    { id: 'accident', label: 'Nobody, it was an accident' },
  ],
  why: [
    { id: 'money', label: 'Money from the attack and the recovery contract' },
    { id: 'shame', label: 'The shame of opening a phishing email' },
    { id: 'job', label: 'Being forced out of his job' },
    { id: 'custody', label: 'Divorce and custody fight' },
  ],
  answer: { who: 'hakan', why: 'money' },
  claims: [
    { text: "I wasn't at the hospital that night. I left at ten, went to my office in Ümitköy and worked on the presentation till morning.", ok: ['wifi_notif', 'deleted_msg', 'cloud_delete'], reply: "The laptop... it joins the guest network on its own, it's saved from the day before. ...Fine. I stopped by. Tolga asked me to come, we talked, I left." },
    { text: "I don't even have a card for the server room. Look at the log: it was Emre who went in. He's the one who opened that email, too.", ok: ['card_lost', 'emre_alibi'], reply: "There was a card next to my bag, I must have picked it up. I didn't notice. ...Tolga wouldn't open the door. How else was I going to get in?" },
    { text: "The attack started with a phishing email, it's in my report. If someone used our support account, they stole the password.", ok: ['vpn_log', 'work_order'], reply: "The log server's clock could be off. 15 January was a routine update, we do one every month. ...Yes, that's my signature." },
    { text: "I wrote the recovery offer the night of the attack, stayed up till morning. I did the hospital a favour; nobody else would have done it at that price.", ok: ['offer_pdf'], reply: "The computer's date was wrong... It was a draft. A draft, just in case." },
    { text: "We talked, I left. Tolga was perfectly fine when I walked out. I don't know who locked the door or who pressed that button.", ok: ['voice', 'co2_mail'], reply: "I said twenty percent. I said delete it. He wouldn't listen. At nine in the morning everything would be gone: the company, the house, the kids' school. ...I locked the door. I knew what would happen when I pressed it. I installed that system." },
  ],
};

export const ENDING = {
  title: "Hakan Er was arrested at 11:20 in the morning.",
  paras: [
    "They asked him why there wasn't a single timestamp in his report. He didn't answer for a long time.",
    "He had planted the malware himself, during the 15 January 'update'. Nobody was ever going to pay the ransom; the real money was the 14-million recovery contract a desperate hospital would sign. And the blame would land on a twenty-three-year-old technician who opened a delivery email.",
    "Tolga worked out in one night that the order was backwards. Hakan came to talk and offered money. When that failed he locked the door from outside with Emre's card and pressed the button. Then he sat in his car in the car park and tried to delete the folder.",
    "The board didn't sign the contract. Emre went back to work. On Saturday Pınar took Ada to the ice rink. The left red glove turned up in the drawer of the server room desk; Emre brought it over.",
  ],
  art: 'street|MEVLANA BLV.|snow', credit: 'Çankaya, the morning of 9 February',
  motive: "You had the right man, but the wrong motive. His lawyer called it 'a moment of rage'; the money trail never made it into the file.",
  weak: "You couldn't break the lies in Hakan's statement. The company lawyer had him out by noon. The ErTek contract was signed.",
  wrong: {
    selim: "Selim Varol was a rude, frightened administrator who wanted Tolga to take the blame. But from 23:00 to 01:00 he was at the crisis meeting at the Provincial Health Directorate; his signature is on the minutes.",
    emre: "Emre spent two days in custody. The camera at the Eryaman pitch showed him there until 23:52. He hadn't had his card since the evening.",
    pinar: "Pınar was the one who heard the alarm and called security. The paediatric ward log shows her in a code blue between 23:40 and 00:05.",
    accident: "The case was closed as a 'technical fault'. ErTek got the contract. Emre was fired.",
  },
};
