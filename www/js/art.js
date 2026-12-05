// Oyundaki tüm "fotoğraflar" ve sahneler: elle çizilmiş SVG'ler.
let uid = 0;
const id = (p) => `${p}${++uid}`;

const wrap = (inner, vb = '0 0 300 300') =>
  `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;

function grain(op = 0.18) {
  const f = id('g');
  return `<filter id="${f}"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 ${op} 0"/></filter><rect width="100%" height="100%" filter="url(#${f})"/>`;
}

export const ART = {
  wallpaper() {
    const s = id('s'), w = id('w'), l = id('l');
    let lights = '';
    for (let i = 0; i < 26; i++) {
      const x = (i * 37) % 300, y = 318 + ((i * 13) % 22), h = 30 + (i * 7) % 40;
      lights += `<rect x="${x}" y="${y}" width="2" height="${h}" fill="#F7B267" opacity="${0.25 + (i % 4) * 0.12}"/>`;
    }
    return wrap(`
      <defs>
        <linearGradient id="${s}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1F2E"/><stop offset=".55" stop-color="#1C3F55"/><stop offset=".78" stop-color="#C46A3A"/><stop offset="1" stop-color="#E9A25B"/></linearGradient>
        <linearGradient id="${w}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#20384A"/><stop offset="1" stop-color="#081520"/></linearGradient>
        <radialGradient id="${l}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF3D6" stop-opacity=".9"/><stop offset="1" stop-color="#FFF3D6" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="300" height="320" fill="url(#${s})"/>
      <circle cx="236" cy="236" r="60" fill="url(#${l})"/><circle cx="236" cy="236" r="8" fill="#FFF6E2"/>
      <path d="M0 300 L20 290 L28 270 L34 290 L60 285 L70 260 L74 286 L110 292 L130 282 L150 293 L190 285 L200 250 L203 240 L206 250 L212 286 L250 292 L270 280 L300 290 L300 320 L0 320Z" fill="#0A1824"/>
      <rect y="318" width="300" height="332" fill="url(#${w})"/>
      ${lights}
      <path d="M60 470 L240 470 L230 476 L70 476Z" fill="#05101A"/><rect x="78" y="476" width="4" height="174" fill="#05101A"/><rect x="218" y="476" width="4" height="174" fill="#05101A"/>
      <circle cx="140" cy="455" r="4" fill="#05101A"/><path d="M136 470 L144 470 L142 459 L138 459Z" fill="#05101A"/>
      ${grain(0.12)}`, '0 0 300 650');
  },

  gull() {
    const s = id('s'), sun = id('u');
    return wrap(`
      <defs>
        <linearGradient id="${s}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B2A4F"/><stop offset=".5" stop-color="#E0784A"/><stop offset=".75" stop-color="#F6C26B"/><stop offset="1" stop-color="#5E4A55"/></linearGradient>
        <radialGradient id="${sun}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF1C9"/><stop offset=".4" stop-color="#FFD27A" stop-opacity=".8"/><stop offset="1" stop-color="#FFD27A" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="300" height="300" fill="url(#${s})"/>
      <circle cx="110" cy="190" r="70" fill="url(#${sun})"/>
      <g fill="#2A1C2C">
        <rect x="160" y="110" width="26" height="120"/><path d="M156 110 L173 62 L190 110Z"/><rect x="171" y="48" width="4" height="16"/>
        <rect x="164" y="126" width="5" height="9" fill="#F6C26B"/><rect x="177" y="126" width="5" height="9" fill="#F6C26B"/>
        <path d="M0 230 L40 222 L70 228 L100 214 L130 226 L160 220 L190 230 L230 218 L260 226 L300 220 L300 300 L0 300Z"/>
      </g>
      <path d="M0 252 L300 252 L300 300 L0 300Z" fill="#3A2A3A" opacity=".85"/>
      <g stroke="#FFE2A8" stroke-width="1.4" opacity=".55"><line x1="70" y1="262" x2="150" y2="262"/><line x1="90" y1="272" x2="130" y2="272"/></g>
      <g fill="#F4EFE6">
        <path d="M60 120 Q95 86 128 112 Q140 104 150 106 Q156 96 162 106 Q190 80 232 96 Q192 102 170 120 Q160 128 150 124 Q140 132 128 122 Q100 108 60 120Z"/>
        <path d="M157 104 L166 101 L160 108Z" fill="#E6A23C"/>
      </g>
      <circle cx="158" cy="106" r="1.2" fill="#111"/>
      ${grain(0.16)}`);
  },

  selfie() {
    const s = id('s');
    return wrap(`
      <defs><linearGradient id="${s}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5B3C5E"/><stop offset=".6" stop-color="#E58D58"/><stop offset="1" stop-color="#F3BF75"/></linearGradient></defs>
      <rect width="300" height="300" fill="url(#${s})"/>
      <g fill="#2A1C2C" opacity=".6"><rect x="230" y="80" width="20" height="120"/><path d="M226 80 L240 40 L254 80Z"/></g>
      <!-- Ece -->
      <circle cx="105" cy="150" r="42" fill="#E8B48F"/>
      <path d="M60 150 Q60 92 108 96 Q152 98 148 150 Q140 118 108 116 Q76 118 66 168Z" fill="#7A4A2B"/>
      <circle cx="92" cy="152" r="3.5" fill="#2A1C1C"/><circle cx="118" cy="152" r="3.5" fill="#2A1C1C"/>
      <path d="M94 172 Q106 182 118 172" stroke="#2A1C1C" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M50 300 Q56 210 106 200 Q154 210 160 300Z" fill="#D9A21B"/>
      <rect x="18" y="160" width="30" height="54" rx="6" fill="#1B1B1F" transform="rotate(-14 33 187)"/>
      <!-- Deniz -->
      <circle cx="200" cy="160" r="40" fill="#D79F7C"/>
      <path d="M158 170 Q150 104 202 108 Q250 112 242 176 Q236 132 202 130 Q172 132 164 182Z" fill="#1E1614"/>
      <circle cx="188" cy="162" r="3.5" fill="#1E1614"/><circle cx="212" cy="162" r="3.5" fill="#1E1614"/>
      <path d="M190 182 Q200 188 210 182" stroke="#1E1614" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M150 300 Q156 214 200 208 Q246 214 252 300Z" fill="#2F4A5C"/>
      <path d="M176 214 Q200 250 224 214" stroke="#111" stroke-width="3" fill="none"/>
      <rect x="182" y="244" width="40" height="28" rx="5" fill="#141414"/><circle cx="202" cy="258" r="9" fill="#333" stroke="#777" stroke-width="2"/>
      ${grain(0.14)}`);
  },

  blurUmbrella() {
    const b = id('b');
    return wrap(`
      <defs><filter id="${b}"><feGaussianBlur stdDeviation="5 2.5"/></filter></defs>
      <rect width="300" height="300" fill="#191510"/>
      <g filter="url(#${b})" transform="rotate(-8 150 150)">
        <rect x="30" y="-20" width="140" height="330" fill="#4A3A2A"/>
        <rect x="44" y="0" width="112" height="300" fill="#5C4836"/>
        <circle cx="146" cy="160" r="7" fill="#C9A35A"/>
        <rect x="180" y="-20" width="160" height="340" fill="#2B2620"/>
        <path d="M206 40 Q250 0 296 40 L251 48Z" fill="#E8C21C"/>
        <rect x="249" y="44" width="5" height="200" fill="#E8C21C"/>
        <path d="M249 240 Q249 262 232 262" stroke="#E8C21C" stroke-width="5" fill="none"/>
        <path d="M218 52 Q250 160 251 240 Q262 150 290 52Z" fill="#D8AE12"/>
        <circle cx="232" cy="268" r="9" fill="#C8281E"/>
        <text x="227" y="273" font-size="13" font-weight="700" fill="#fff" font-family="sans-serif">E</text>
        <rect x="0" y="270" width="300" height="40" fill="#3A2F25"/>
      </g>
      <rect width="300" height="300" fill="#FFB84A" opacity=".08"/>
      ${grain(0.32)}`);
  },

  umbrellaPost() {
    const s = id('s');
    return wrap(`
      <defs><linearGradient id="${s}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A9C6CE"/><stop offset="1" stop-color="#E7E3D9"/></linearGradient></defs>
      <rect width="300" height="300" fill="url(#${s})"/>
      <rect y="220" width="300" height="80" fill="#9A8F80"/>
      <path d="M60 110 Q150 20 240 110 L150 118Z" fill="#F2CB1E"/>
      <path d="M60 110 Q90 96 105 112 Q120 96 150 112 Q180 96 195 112 Q210 96 240 110" fill="#DDB314"/>
      <rect x="147" y="112" width="6" height="128" fill="#3A332A"/>
      <path d="M147 238 Q147 262 126 262" stroke="#3A332A" stroke-width="6" fill="none" stroke-linecap="round"/>
      <line x1="126" y1="262" x2="122" y2="272" stroke="#888" stroke-width="2"/>
      <circle cx="121" cy="283" r="12" fill="#C8281E"/>
      <text x="115" y="289" font-size="16" font-weight="700" fill="#fff" font-family="sans-serif">E</text>
      ${grain(0.1)}`);
  },

  tvStory() {
    const g = id('g');
    return wrap(`
      <defs><radialGradient id="${g}" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#3D5A8A"/><stop offset="1" stop-color="#0D1220"/></radialGradient></defs>
      <rect width="300" height="533" fill="#0D1220"/>
      <rect x="30" y="120" width="240" height="140" rx="6" fill="#05070C"/>
      <rect x="38" y="128" width="224" height="124" fill="url(#${g})"/>
      <circle cx="150" cy="190" r="22" fill="#fff" opacity=".2"/><path d="M143 178 L162 190 L143 202Z" fill="#fff" opacity=".7"/>
      <rect x="140" y="262" width="20" height="16" fill="#05070C"/>
      <path d="M90 470 L210 470 L196 380 L104 380Z" fill="#C8281E"/>
      <g fill="#C8281E" opacity=".5"><rect x="118" y="380" width="10" height="90"/><rect x="146" y="380" width="10" height="90"/><rect x="174" y="380" width="10" height="90"/></g>
      <g fill="#FFF4D6"><circle cx="118" cy="376" r="14"/><circle cx="140" cy="366" r="15"/><circle cx="164" cy="370" r="14"/><circle cx="184" cy="378" r="12"/><circle cx="150" cy="352" r="12"/></g>
      ${grain(0.14)}`, '0 0 300 533');
  },

  barStory() {
    let bokeh = '';
    const cols = ['#F2A541', '#E3506B', '#6AB0DE', '#F4D35E'];
    for (let i = 0; i < 22; i++) bokeh += `<circle cx="${(i * 53) % 300}" cy="${60 + (i * 71) % 300}" r="${10 + (i * 7) % 22}" fill="${cols[i % 4]}" opacity=".35"/>`;
    return wrap(`
      <rect width="300" height="533" fill="#160E14"/>${bokeh}
      <g fill="#C98A2B" opacity=".9"><path d="M80 300 L130 300 L124 440 L86 440Z"/><path d="M170 290 L220 290 L214 440 L176 440Z"/></g>
      <g fill="#FFF1D0"><rect x="82" y="296" width="46" height="18" rx="6"/><rect x="172" y="286" width="46" height="18" rx="6"/></g>
      <rect y="440" width="300" height="93" fill="#2A1B12"/>
      <text x="150" y="110" text-anchor="middle" fill="#fff" font-size="26" font-family="sans-serif" font-weight="700" opacity=".85">ÇARŞI</text>
      ${grain(0.2)}`, '0 0 300 533');
  },

  rainWindow() {
    let drops = '';
    for (let i = 0; i < 60; i++) drops += `<ellipse cx="${(i * 47) % 300}" cy="${(i * 89) % 300}" rx="${1.5 + (i % 3)}" ry="${3 + (i % 4)}" fill="#BFD7E6" opacity=".55"/>`;
    return wrap(`<rect width="300" height="300" fill="#1D2B36"/>
      <g opacity=".6"><circle cx="60" cy="200" r="30" fill="#E0A04F"/><circle cx="220" cy="120" r="22" fill="#C9455B"/><circle cx="160" cy="240" r="40" fill="#E5B558"/></g>
      <rect width="300" height="300" fill="#1D2B36" opacity=".45"/>${drops}
      <rect x="0" y="146" width="300" height="8" fill="#0D141A"/><rect x="146" y="0" width="8" height="300" fill="#0D141A"/>${grain(0.15)}`);
  },

  lens() {
    return wrap(`<rect width="300" height="300" fill="#D9CBB4"/>
      <circle cx="150" cy="150" r="90" fill="#1A1A1A"/><circle cx="150" cy="150" r="72" fill="#2A2A2E" stroke="#555" stroke-width="3"/>
      <circle cx="150" cy="150" r="50" fill="#1B2440"/><circle cx="134" cy="134" r="16" fill="#7D9BD1" opacity=".55"/><circle cx="168" cy="168" r="6" fill="#C97DD1" opacity=".5"/>
      <text x="150" y="256" text-anchor="middle" font-size="13" fill="#3A332A" font-family="sans-serif">50mm 1:1.8</text>${grain(0.12)}`);
  },

  cat() {
    return wrap(`<rect width="300" height="300" fill="#8DB3C1"/><rect y="210" width="300" height="90" fill="#B9A58A"/>
      <ellipse cx="150" cy="210" rx="70" ry="42" fill="#E3893B"/>
      <circle cx="150" cy="150" r="44" fill="#E3893B"/><path d="M112 130 L116 88 L140 116Z M188 130 L184 88 L160 116Z" fill="#E3893B"/>
      <g fill="#B4601F"><rect x="138" y="108" width="6" height="18"/><rect x="156" y="108" width="6" height="18"/></g>
      <ellipse cx="134" cy="150" rx="6" ry="8" fill="#2A3A1E"/><ellipse cx="166" cy="150" rx="6" ry="8" fill="#2A3A1E"/>
      <path d="M145 166 L155 166 L150 172Z" fill="#C9455B"/>${grain(0.12)}`);
  },

  ferry() {
    const s = id('s');
    return wrap(`<defs><linearGradient id="${s}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8B87A"/><stop offset="1" stop-color="#B85B4A"/></linearGradient></defs>
      <rect width="300" height="190" fill="url(#${s})"/><rect y="190" width="300" height="110" fill="#2E4756"/>
      <g fill="#F2EEE4"><path d="M60 190 L240 190 L226 210 L74 210Z"/><rect x="90" y="166" width="120" height="24"/><rect x="120" y="148" width="60" height="18"/></g>
      <rect x="146" y="128" width="10" height="20" fill="#C8281E"/>
      <g fill="#2E4756"><rect x="98" y="172" width="10" height="8"/><rect x="116" y="172" width="10" height="8"/><rect x="134" y="172" width="10" height="8"/><rect x="152" y="172" width="10" height="8"/><rect x="170" y="172" width="10" height="8"/><rect x="188" y="172" width="10" height="8"/></g>
      <g stroke="#F6D7A7" opacity=".4"><line x1="40" y1="230" x2="120" y2="230"/><line x1="170" y1="246" x2="260" y2="246"/></g>${grain(0.14)}`);
  },

  cake() {
    return wrap(`<rect width="300" height="300" fill="#2B1A22"/>
      <ellipse cx="150" cy="250" rx="110" ry="18" fill="#3E2A33"/>
      <rect x="70" y="160" width="160" height="80" rx="8" fill="#F4E1D2"/><path d="M70 172 Q90 190 110 172 Q130 190 150 172 Q170 190 190 172 Q210 190 230 172 L230 160 L70 160Z" fill="#C9455B"/>
      <g fill="#F6D27A"><rect x="110" y="120" width="5" height="40"/><rect x="148" y="116" width="5" height="44"/><rect x="186" y="120" width="5" height="40"/></g>
      <g fill="#FFC35A"><ellipse cx="112" cy="112" rx="5" ry="9"/><ellipse cx="150" cy="108" rx="5" ry="9"/><ellipse cx="188" cy="112" rx="5" ry="9"/></g>
      <text x="150" y="215" text-anchor="middle" font-size="22" fill="#9B3043" font-family="serif" font-style="italic">55</text>${grain(0.15)}`);
  },

  stairs() {
    let st = '';
    for (let i = 0; i < 9; i++) st += `<path d="M${20 + i * 26} ${280 - i * 26} L300 ${280 - i * 26} L300 ${306 - i * 26} L${20 + i * 26} ${306 - i * 26}Z" fill="${i % 2 ? '#8F8576' : '#A79C8B'}"/>`;
    return wrap(`<rect width="300" height="300" fill="#C9BEAA"/>${st}
      <path d="M10 300 L240 60" stroke="#3A332A" stroke-width="5"/><g stroke="#3A332A" stroke-width="2">${Array.from({ length: 9 }, (_, i) => `<line x1="${26 + i * 26}" y1="${282 - i * 27}" x2="${26 + i * 26}" y2="${312 - i * 27}"/>`).join('')}</g>${grain(0.16)}`);
  },

  // --- giriş sahneleri ---
  sceneStreet() {
    let rain = '';
    for (let i = 0; i < 80; i++) rain += `<line x1="${(i * 41) % 400}" y1="${(i * 67) % 700}" x2="${(i * 41) % 400 - 6}" y2="${(i * 67) % 700 + 22}" stroke="#8FA9C0" stroke-width="1" opacity=".35"/>`;
    return wrap(`<rect width="400" height="700" fill="#0A1018"/>
      <rect x="40" y="120" width="320" height="520" fill="#141C26"/>
      ${Array.from({ length: 12 }, (_, i) => `<rect x="${70 + (i % 4) * 72}" y="${160 + Math.floor(i / 4) * 120}" width="40" height="60" fill="${i === 6 ? '#E9B35A' : '#1E2833'}" opacity="${i === 6 ? 0.9 : 1}"/>`).join('')}
      <rect x="170" y="520" width="60" height="120" fill="#2A3442"/><text x="200" y="508" fill="#9AA6B5" font-size="18" text-anchor="middle" font-family="sans-serif">41</text>
      <rect y="640" width="400" height="60" fill="#05080C"/>
      <g class="siren"><circle cx="40" cy="660" r="160" fill="#2C5BFF" opacity=".25"/><circle cx="380" cy="660" r="160" fill="#FF2C3C" opacity=".22"/></g>
      ${rain}`, '0 0 400 700');
  },
  sceneStairs() {
    return wrap(`<rect width="400" height="700" fill="#0E0D0C"/>
      ${Array.from({ length: 10 }, (_, i) => `<path d="M0 ${700 - i * 50} L${400 - i * 30} ${700 - i * 50} L${400 - i * 30} ${740 - i * 50} L0 ${740 - i * 50}Z" fill="${i % 2 ? '#2A2622' : '#332E29'}"/>`).join('')}
      <path d="M60 520 Q120 470 210 500 Q260 520 300 500" stroke="#E9E4D6" stroke-width="3" stroke-dasharray="10 8" fill="none" opacity=".75"/>
      <path d="M210 500 L240 540 M120 485 L90 450" stroke="#E9E4D6" stroke-width="3" stroke-dasharray="10 8" fill="none" opacity=".75"/>
      <rect x="250" y="560" width="70" height="26" fill="#F0C419"/><text x="285" y="579" font-size="16" text-anchor="middle" font-family="monospace" font-weight="700">A</text>
      <path d="M100 590 L118 560 L122 590Z" fill="#B8322A"/>
      <circle cx="200" cy="200" r="240" fill="#FFF3D6" opacity=".05"/>`, '0 0 400 700');
  },
  scenePhone() {
    return wrap(`<rect width="400" height="700" fill="#0B0A0A"/>
      ${Array.from({ length: 9 }, (_, i) => `<rect x="${40 + i * 38}" y="160" width="26" height="360" rx="10" fill="#3A3532"/>`).join('')}
      <rect x="20" y="520" width="360" height="12" fill="#2A2624"/>
      <g transform="rotate(-12 200 600)"><rect x="140" y="540" width="120" height="230" rx="16" fill="#111" stroke="#333" stroke-width="3"/>
      <rect x="148" y="550" width="104" height="210" rx="10" fill="#1F3448"/>
      <path d="M160 580 L200 640 L190 700 M200 640 L246 620" stroke="#BFD7E6" stroke-width="1.5" fill="none" opacity=".8"/>
      <text x="200" y="608" text-anchor="middle" fill="#fff" font-size="26" font-family="sans-serif" font-weight="300">02:14</text></g>
      <circle cx="200" cy="620" r="150" fill="#E9F0FF" opacity=".08"/>`, '0 0 400 700');
  },
};

// ---- Genel sahneler: bölüm verisinde 'tür|yazı|ton' biçiminde kullanılır ----
// ör. 'car|34 KLM 21|night', 'receipt|ECZANE · 23:14', 'portrait||#C9961B'
const TONES = {
  day: ['#9EC3DA', '#DCE8EE', '#7F8F6A'], dusk: ['#3B2A4F', '#E0784A', '#3A2A3A'], night: ['#0A1220', '#1C2B40', '#101418'],
  rain: ['#1C2733', '#3A4A58', '#141A20'], snow: ['#B8C4CE', '#EEF2F5', '#DDE4EA'],
};
const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
const hash = (s) => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
const skyG = (tone) => { const g = id('k'), [a, b] = TONES[tone] || TONES.day; return [g, `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>`]; };
const person = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><circle cx="0" cy="-58" r="14"/><path d="M-22 0 Q-24 -40 0 -42 Q24 -40 22 0Z"/></g>`;
const lines = (x, y, w, n, c = '#9A9286', gap = 14) => Array.from({ length: n }, (_, i) => `<rect x="${x}" y="${y + i * gap}" width="${w * (0.55 + ((i * 37) % 45) / 100)}" height="4" rx="2" fill="${c}"/>`).join('');
const rainFx = (tone) => tone === 'rain' ? Array.from({ length: 40 }, (_, i) => `<line x1="${(i * 41) % 300}" y1="${(i * 67) % 300}" x2="${(i * 41) % 300 - 5}" y2="${(i * 67) % 300 + 16}" stroke="#9FB4C8" opacity=".35"/>`).join('') : tone === 'snow' ? Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 47) % 300}" cy="${(i * 71) % 300}" r="${1 + i % 2}" fill="#fff" opacity=".8"/>`).join('') : '';

const GEN = {
  street(L, tone = 'night', c) {
    const [g, d] = skyG(tone); const h = hash(L + tone);
    const win = (x, y) => `<rect x="${x}" y="${y}" width="10" height="14" fill="${tone === 'night' || tone === 'rain' ? ((x + y + h) % 3 ? '#1E2833' : '#E9B35A') : '#5F7387'}"/>`;
    let b = ''; for (let i = 0; i < 5; i++) { const x = i * 62, hh = 120 + ((h >> i) % 70); b += `<rect x="${x}" y="${230 - hh}" width="56" height="${hh}" fill="${tone === 'day' ? '#B9A58A' : '#141C26'}"/>`; for (let r = 0; r < hh / 26 - 1; r++) b += win(x + 8, 240 - hh + r * 26) + win(x + 30, 240 - hh + r * 26); }
    return wrap(`${d}<rect width="300" height="300" fill="url(#${g})"/>${b}<rect y="230" width="300" height="70" fill="${tone === 'day' ? '#77756E' : '#0A0D12'}"/><g stroke="#E9E4D6" stroke-width="3" stroke-dasharray="18 14" opacity=".5"><line x1="0" y1="266" x2="300" y2="266"/></g>
      <rect x="236" y="150" width="4" height="80" fill="#2A2F36"/><circle cx="238" cy="148" r="7" fill="#FFE2A8" opacity="${tone === 'day' ? 0.3 : 0.9}"/>${L ? `<rect x="20" y="176" width="${L.length * 7 + 16}" height="22" fill="#1C4E8A"/><text x="28" y="192" fill="#fff" font-size="12" font-family="sans-serif">${esc(L)}</text>` : ''}${c ? person(150, 250, 0.8, c) : ''}${rainFx(tone)}${grain(0.14)}`);
  },
  building(L, tone = 'day') {
    const [g, d] = skyG(tone);
    let w = ''; for (let r = 0; r < 6; r++) for (let k = 0; k < 4; k++) w += `<rect x="${78 + k * 38}" y="${70 + r * 34}" width="20" height="22" fill="${tone === 'night' && (r + k) % 3 === 0 ? '#E9B35A' : '#3C4A58'}"/>`;
    return wrap(`${d}<rect width="300" height="300" fill="url(#${g})"/><rect x="64" y="50" width="172" height="250" fill="${tone === 'night' ? '#18212C' : '#C9BEAA'}"/>${w}<rect x="128" y="250" width="44" height="50" fill="#2A3442"/>${L ? `<text x="150" y="244" text-anchor="middle" font-size="13" fill="${tone === 'night' ? '#9AA6B5' : '#3A332A'}" font-family="sans-serif">${esc(L)}</text>` : ''}${rainFx(tone)}${grain(0.14)}`);
  },
  car(L, tone = 'night', c = '#3F5F8A') {
    const [g, d] = skyG(tone);
    return wrap(`${d}<rect width="300" height="300" fill="url(#${g})"/><rect y="200" width="300" height="100" fill="${tone === 'day' ? '#6E6C66' : '#0B0E12'}"/>
      <path d="M40 210 L60 160 Q70 140 100 138 L200 138 Q230 140 240 160 L262 210 Q266 232 250 236 L50 236 Q34 232 40 210Z" fill="${c}"/>
      <path d="M78 164 L92 146 L208 146 L222 164Z" fill="#1A2430" opacity=".85"/><circle cx="80" cy="238" r="18" fill="#111"/><circle cx="220" cy="238" r="18" fill="#111"/>
      <rect x="52" y="190" width="26" height="12" rx="4" fill="#FFF1C9" opacity="${tone === 'day' ? 0.5 : 1}"/><rect x="222" y="190" width="26" height="12" rx="4" fill="#FFF1C9" opacity="${tone === 'day' ? 0.5 : 1}"/>
      ${L ? `<rect x="112" y="206" width="76" height="18" fill="#F4F4F0" stroke="#223" /><rect x="112" y="206" width="9" height="18" fill="#2A4FB0"/><text x="154" y="220" text-anchor="middle" font-size="11" font-weight="700" font-family="monospace">${esc(L)}</text>` : ''}${rainFx(tone)}${grain(0.16)}`);
  },
  plate(L) {
    return wrap(`<rect width="300" height="300" fill="#2B2F35"/><rect x="0" y="80" width="300" height="140" fill="#3F5F8A" opacity=".7"/><rect x="34" y="118" width="232" height="64" rx="6" fill="#F4F4F0" stroke="#111" stroke-width="3"/><rect x="34" y="118" width="26" height="64" rx="4" fill="#2A4FB0"/><text x="47" y="172" text-anchor="middle" fill="#fff" font-size="12" font-family="sans-serif">TR</text>
      <text x="164" y="164" text-anchor="middle" font-size="30" font-weight="700" font-family="monospace" fill="#111">${esc(L || '34 ABC 12')}</text>${grain(0.2)}`);
  },
  room(L, tone = 'night', c) {
    return wrap(`<rect width="300" height="300" fill="${tone === 'day' ? '#D8CBB6' : '#2A231E'}"/><rect y="220" width="300" height="80" fill="${tone === 'day' ? '#A88C6A' : '#1A1511'}"/>
      <rect x="190" y="50" width="80" height="100" fill="${tone === 'day' ? '#BFD8E6' : '#0F1A28'}" stroke="#5A4A3A" stroke-width="6"/><line x1="230" y1="50" x2="230" y2="150" stroke="#5A4A3A" stroke-width="4"/>
      <rect x="20" y="160" width="130" height="70" rx="10" fill="${c || '#6B4E3D'}"/><rect x="28" y="140" width="114" height="34" rx="12" fill="${c || '#7D5C48'}" opacity=".85"/>
      <rect x="170" y="190" width="60" height="40" fill="#4A3A2C"/><circle cx="60" cy="70" r="16" fill="#FFE2A8" opacity="${tone === 'day' ? 0.2 : 0.7}"/><line x1="60" y1="0" x2="60" y2="54" stroke="#222"/>
      ${L ? `<text x="150" y="290" text-anchor="middle" font-size="12" fill="#E6D9C3" font-family="sans-serif">${esc(L)}</text>` : ''}${grain(0.16)}`);
  },
  office(L, tone = 'day') {
    return wrap(`<rect width="300" height="300" fill="${tone === 'night' ? '#151B22' : '#C9D2D8'}"/><rect y="190" width="300" height="110" fill="#5B4636"/><rect x="60" y="80" width="150" height="100" rx="6" fill="#111"/><rect x="66" y="86" width="138" height="84" fill="${tone === 'night' ? '#2B5F8A' : '#3D78A8'}"/>
      ${lines(76, 96, 110, 5, '#CFE3F2', 14)}<rect x="126" y="180" width="18" height="12" fill="#222"/><rect x="230" y="150" width="30" height="40" rx="4" fill="#E8E2D6"/><rect x="236" y="140" width="6" height="12" fill="#3A332A"/>
      ${L ? `<rect x="70" y="210" width="${Math.max(80, L.length * 7 + 14)}" height="40" fill="#F2EFE6" transform="rotate(-4 120 230)"/><text x="78" y="235" font-size="12" font-family="sans-serif" fill="#333" transform="rotate(-4 120 230)">${esc(L)}</text>` : ''}${grain(0.12)}`);
  },
  cafe(L, tone = 'day') {
    return wrap(`<rect width="300" height="300" fill="${tone === 'night' ? '#2B1A22' : '#E8D9C2'}"/><ellipse cx="150" cy="190" rx="130" ry="70" fill="#7A5236"/>
      <circle cx="105" cy="175" r="34" fill="#F4F0EA"/><circle cx="105" cy="175" r="24" fill="#6B3E22"/><path d="M139 170 Q152 170 150 182 Q146 190 138 186" stroke="#F4F0EA" stroke-width="6" fill="none"/>
      <rect x="170" y="150" width="70" height="56" rx="6" fill="#F4F0EA"/><rect x="178" y="158" width="54" height="40" fill="#D88A4A"/><circle cx="196" cy="230" r="14" fill="#F2C230" opacity=".9"/>
      ${L ? `<text x="150" y="282" text-anchor="middle" font-size="13" fill="${tone === 'night' ? '#E6D9C3' : '#4A3A2C'}" font-family="serif" font-style="italic">${esc(L)}</text>` : ''}${grain(0.14)}`);
  },
  sea(L, tone = 'day') {
    const [g, d] = skyG(tone);
    return wrap(`${d}<rect width="300" height="300" fill="url(#${g})"/><rect y="170" width="300" height="130" fill="${tone === 'night' ? '#0B1830' : tone === 'dusk' ? '#5E4A6A' : '#2E7FA8'}"/><circle cx="220" cy="120" r="26" fill="${tone === 'night' ? '#EDE6CF' : '#FFE9A8'}" opacity=".9"/>
      <g stroke="#fff" opacity=".35"><line x1="30" y1="200" x2="110" y2="200"/><line x1="160" y1="230" x2="260" y2="230"/><line x1="60" y1="260" x2="140" y2="260"/></g><path d="M0 170 L60 150 L110 165 L150 145 L200 168 L300 160 L300 172 L0 172Z" fill="${tone === 'night' ? '#081018' : '#4E6A54'}"/>
      ${L ? `<text x="150" y="290" text-anchor="middle" font-size="12" fill="#fff" font-family="sans-serif">${esc(L)}</text>` : ''}${grain(0.12)}`);
  },
  boat(L, tone = 'day', c = '#F2EEE4') {
    return GEN.sea(L, tone).replace('</svg>', '') .replace(/<filter[\s\S]*$/, '') + `<path d="M70 200 L230 200 L210 228 L90 228Z" fill="${c}"/><rect x="110" y="176" width="70" height="24" fill="${c}"/><rect x="146" y="110" width="4" height="66" fill="#3A332A"/><path d="M150 112 L200 170 L150 170Z" fill="#F4EFE6" opacity=".9"/>${L ? `<text x="150" y="220" text-anchor="middle" font-size="10" fill="#223" font-family="sans-serif">${esc(L)}</text>` : ''}${grain(0.12)}</svg>`;
  },
  mountain(L, tone = 'day') {
    const [g, d] = skyG(tone);
    return wrap(`${d}<rect width="300" height="300" fill="url(#${g})"/><path d="M0 220 L70 110 L110 160 L170 70 L250 180 L300 140 L300 300 L0 300Z" fill="${tone === 'snow' ? '#F4F7F9' : tone === 'night' ? '#0E1620' : '#4E6A54'}"/>
      <path d="M150 100 L170 70 L190 98 L176 92 L168 104Z" fill="#fff" opacity=".9"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${20 + i * 32} 290 L${32 + i * 32} 250 L${44 + i * 32} 290Z" fill="${tone === 'night' ? '#08100C' : '#2E4A36'}"/>`).join('')}
      ${tone === 'rain' || tone === 'night' ? '<rect width="300" height="300" fill="#B8C4CE" opacity=".25"/>' : ''}${L ? `<text x="150" y="40" text-anchor="middle" font-size="12" fill="#fff" font-family="sans-serif">${esc(L)}</text>` : ''}${rainFx(tone)}${grain(0.14)}`);
  },
  forest(L, tone = 'rain') {
    return wrap(`<rect width="300" height="300" fill="${tone === 'night' ? '#0A120E' : '#5E7266'}"/>${Array.from({ length: 14 }, (_, i) => `<rect x="${(i * 53) % 300}" y="0" width="${8 + (i % 4) * 4}" height="300" fill="${i % 2 ? '#1F2A22' : '#2B3A2E'}" opacity="${0.5 + (i % 3) * 0.2}"/>`).join('')}
      <rect width="300" height="300" fill="#D8E0DA" opacity=".25"/><path d="M110 300 Q150 220 140 160 Q135 120 160 80" stroke="#8A7A5E" stroke-width="14" fill="none" opacity=".6"/>${L ? `<rect x="90" y="200" width="120" height="26" fill="#6B4E2A"/><text x="150" y="218" text-anchor="middle" font-size="11" fill="#F4E7CF" font-family="sans-serif">${esc(L)}</text>` : ''}${rainFx(tone)}${grain(0.18)}`);
  },
  pool(L, tone = 'night') {
    return wrap(`<rect width="300" height="300" fill="${tone === 'night' ? '#0E1726' : '#E8E1D2'}"/><rect x="30" y="110" width="240" height="160" rx="8" fill="${tone === 'night' ? '#1F6E8F' : '#4BB4D6'}"/>
      <g stroke="#BFF0FF" opacity=".5" fill="none"><path d="M40 150 Q80 140 120 150 T200 150 T260 150"/><path d="M40 200 Q80 190 120 200 T200 200 T260 200"/></g><circle cx="150" cy="190" r="60" fill="#BFF0FF" opacity="${tone === 'night' ? 0.15 : 0.05}"/>
      <rect x="230" y="60" width="40" height="50" fill="#F4F0EA" opacity=".8"/>${L ? `<text x="150" y="292" text-anchor="middle" font-size="12" fill="#ddd" font-family="sans-serif">${esc(L)}</text>` : ''}${grain(0.12)}`);
  },
  party(L, tone = 'night', c = '#C9455B') {
    let lights = ''; for (let i = 0; i < 14; i++) lights += `<circle cx="${10 + i * 22}" cy="${40 + Math.sin(i) * 10}" r="5" fill="${['#F6D27A', '#E0784A', '#7DD3C0', '#C97DD1'][i % 4]}"/>`;
    return wrap(`<rect width="300" height="300" fill="#140E1C"/><path d="M0 34 Q150 70 300 34" stroke="#555" fill="none"/>${lights}<circle cx="150" cy="140" r="120" fill="${c}" opacity=".18"/>
      ${person(70, 290, 1.4, '#05040A')}${person(150, 300, 1.6, '#0A0812')}${person(230, 292, 1.3, '#05040A')}${L ? `<text x="150" y="130" text-anchor="middle" font-size="18" fill="#F6D27A" font-family="serif" font-style="italic">${esc(L)}</text>` : ''}${grain(0.18)}`);
  },
  portrait(L, tone = 'day', c = '#C9961B') {
    return wrap(`<rect width="300" height="300" fill="${tone === 'night' ? '#1A1F27' : '#D9CBB4'}"/><circle cx="150" cy="300" r="130" fill="${c}"/><circle cx="150" cy="130" r="58" fill="#E5B58E"/><path d="M92 118 Q96 60 150 62 Q206 60 208 120 Q196 92 150 90 Q108 92 92 118Z" fill="#3A2A20"/>
      <circle cx="130" cy="132" r="5" fill="#2A1C14"/><circle cx="170" cy="132" r="5" fill="#2A1C14"/><path d="M134 162 Q150 172 166 162" stroke="#8A4A3A" stroke-width="3" fill="none"/>${L ? `<text x="150" y="288" text-anchor="middle" font-size="12" fill="#fff" font-family="sans-serif">${esc(L)}</text>` : ''}${grain(0.14)}`);
  },
  group(L, tone = 'day') {
    const cs = ['#C9961B', '#5B7CC9', '#9B5D8C', '#2BAA72'];
    return wrap(`<rect width="300" height="300" fill="${tone === 'night' ? '#1A1F27' : '#BFD8E6'}"/><rect y="220" width="300" height="80" fill="${tone === 'night' ? '#0E1116' : '#8FA07A'}"/>
      ${cs.map((c, i) => `<circle cx="${60 + i * 60}" cy="${132 + (i % 2) * 8}" r="24" fill="#E5B58E"/><path d="M${32 + i * 60} 230 Q${34 + i * 60} 168 ${60 + i * 60} ${166 + (i % 2) * 8} Q${86 + i * 60} 168 ${88 + i * 60} 230Z" fill="${c}"/>`).join('')}
      ${L ? `<text x="150" y="282" text-anchor="middle" font-size="12" fill="#fff" font-family="sans-serif">${esc(L)}</text>` : ''}${grain(0.14)}`);
  },
  doc(L) {
    return wrap(`<rect width="300" height="300" fill="#5A4E42"/><rect x="50" y="24" width="200" height="262" fill="#F4F0E6" transform="rotate(-3 150 150)"/>
      <g transform="rotate(-3 150 150)"><text x="70" y="62" font-size="12" font-weight="700" font-family="serif" fill="#222">${esc(L || 'BELGE')}</text>${lines(70, 82, 160, 10, '#A9A296', 16)}<path d="M160 250 Q180 230 200 250 T236 246" stroke="#1C3F8A" stroke-width="2" fill="none"/></g>${grain(0.12)}`);
  },
  receipt(L) {
    const parts = String(L || 'FİŞ').split('·').map((x) => x.trim());
    return wrap(`<rect width="300" height="300" fill="#3A3430"/><path d="M90 14 L210 14 L210 286 L200 280 L190 286 L180 280 L170 286 L160 280 L150 286 L140 280 L130 286 L120 280 L110 286 L100 280 L90 286Z" fill="#F7F5EF"/>
      ${parts.map((p, i) => `<text x="150" y="${44 + i * 18}" text-anchor="middle" font-size="${i ? 10 : 12}" font-weight="${i ? 400 : 700}" font-family="monospace" fill="#222">${esc(p)}</text>`).join('')}${lines(104, 60 + parts.length * 18, 90, 6, '#B8B2A6', 14)}<text x="150" y="258" text-anchor="middle" font-size="10" font-family="monospace" fill="#222">*** TEŞEKKÜRLER ***</text>${grain(0.1)}`);
  },
  screenshot(L, tone = 'night') {
    const parts = String(L || '').split('·').map((x) => x.trim()).filter(Boolean);
    return wrap(`<rect width="300" height="300" fill="#0F161D"/><rect width="300" height="34" fill="#16202A"/><circle cx="24" cy="17" r="10" fill="#5B7CC9"/><rect x="42" y="12" width="70" height="8" rx="4" fill="#8C9AA8"/>
      ${parts.map((p, i) => `<g><rect x="${i % 2 ? 110 : 14}" y="${50 + i * 46}" width="176" height="36" rx="10" fill="${i % 2 ? '#1F5F46' : '#1E2A35'}"/><text x="${i % 2 ? 120 : 24}" y="${73 + i * 46}" font-size="11" fill="#E6EDF3" font-family="sans-serif">${esc(p.slice(0, 30))}</text></g>`).join('')}${grain(0.06)}`);
  },
  sign(L, tone = 'day') {
    const [g, d] = skyG(tone);
    return wrap(`${d}<rect width="300" height="300" fill="url(#${g})"/><rect x="146" y="120" width="8" height="180" fill="#555"/><rect x="40" y="70" width="220" height="64" rx="6" fill="#1C4E8A" stroke="#fff" stroke-width="3"/>
      <text x="150" y="110" text-anchor="middle" font-size="18" font-weight="700" fill="#fff" font-family="sans-serif">${esc(L || '')}</text>${rainFx(tone)}${grain(0.14)}`);
  },
  shop(L, tone = 'night', c = '#C8281E') {
    return wrap(`<rect width="300" height="300" fill="${tone === 'night' ? '#0E1116' : '#C9BEAA'}"/><rect x="20" y="60" width="260" height="46" fill="${c}"/><text x="150" y="91" text-anchor="middle" font-size="20" font-weight="700" fill="#fff" font-family="sans-serif">${esc(L || 'DÜKKAN')}</text>
      <rect x="30" y="116" width="150" height="130" fill="${tone === 'night' ? '#F6D27A' : '#5F7387'}" opacity=".8"/><rect x="196" y="116" width="74" height="184" fill="#2A3442"/><rect y="246" width="196" height="54" fill="#22262C"/>${grain(0.14)}`);
  },
  corridor(L, tone = 'night') {
    return wrap(`<rect width="300" height="300" fill="${tone === 'night' ? '#1B2226' : '#DDE4E6'}"/><path d="M0 0 L120 110 L180 110 L300 0Z" fill="${tone === 'night' ? '#252E33' : '#EEF2F3'}"/><path d="M0 300 L120 180 L180 180 L300 300Z" fill="${tone === 'night' ? '#2C3438' : '#B9C6C9'}"/>
      <rect x="120" y="110" width="60" height="70" fill="${tone === 'night' ? '#0E1316' : '#9FB4B8'}"/><g fill="#BFF0E0" opacity=".7"><rect x="134" y="40" width="32" height="6"/><rect x="128" y="76" width="44" height="5"/></g><path d="M40 100 L100 130 L100 190 L40 230Z" fill="#6E8A90"/>
      ${L ? `<rect x="196" y="120" width="${L.length * 6.5 + 14}" height="20" fill="#2BAA72"/><text x="203" y="134" font-size="10" fill="#fff" font-family="sans-serif">${esc(L)}</text>` : ''}${grain(0.14)}`);
  },
  train(L, tone = 'night') {
    return wrap(`<rect width="300" height="300" fill="#2A2420"/><rect x="30" y="50" width="240" height="140" rx="16" fill="${tone === 'night' ? '#0A1220' : tone === 'snow' ? '#E6ECF0' : '#9EC3DA'}"/>
      ${tone === 'night' ? Array.from({ length: 6 }, (_, i) => `<circle cx="${60 + i * 40}" cy="${150 - (i % 3) * 20}" r="2" fill="#F6D27A"/>`).join('') : '<path d="M30 160 L100 110 L160 150 L230 100 L270 130 L270 190 L30 190Z" fill="#fff" opacity=".7"/>'}
      <rect x="20" y="200" width="260" height="20" fill="#5A3A2A"/><rect x="40" y="220" width="100" height="70" fill="#7A2E2E"/>${L ? `<text x="150" y="40" text-anchor="middle" font-size="12" fill="#E6D9C3" font-family="sans-serif">${esc(L)}</text>` : ''}${grain(0.16)}`);
  },
  balloon(L, tone = 'dusk') {
    const [g, d] = skyG(tone);
    const b = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -40 Q34 -40 34 -6 Q34 20 8 34 L-8 34 Q-34 20 -34 -6 Q-34 -40 0 -40Z" fill="${c}"/><rect x="-7" y="40" width="14" height="10" fill="#6B4E2A"/><line x1="-7" y1="34" x2="-7" y2="40" stroke="#333"/><line x1="7" y1="34" x2="7" y2="40" stroke="#333"/></g>`;
    return wrap(`${d}<rect width="300" height="300" fill="url(#${g})"/><path d="M0 240 L40 200 L60 230 L90 190 L120 240 L160 210 L200 250 L240 205 L300 240 L300 300 L0 300Z" fill="#8A6A4E"/>
      ${b(80, 110, 1, '#C9455B')}${b(190, 80, 0.7, '#F6D27A')}${b(240, 150, 0.5, '#5B7CC9')}${L ? `<text x="150" y="290" text-anchor="middle" font-size="12" fill="#fff" font-family="sans-serif">${esc(L)}</text>` : ''}${grain(0.12)}`);
  },
  bottle(L) {
    return wrap(`<rect width="300" height="300" fill="#E4E1DA"/><rect x="104" y="70" width="92" height="190" rx="14" fill="#C07A2A" opacity=".85"/><rect x="118" y="40" width="64" height="36" rx="6" fill="#F4F4F0"/>
      <rect x="112" y="130" width="76" height="80" fill="#F7F5EF"/><text x="150" y="160" text-anchor="middle" font-size="10" font-weight="700" font-family="sans-serif">${esc((L || '').split('·')[0] || '')}</text><text x="150" y="178" text-anchor="middle" font-size="8" font-family="sans-serif">${esc((L || '').split('·')[1] || '')}</text>
      ${Array.from({ length: 5 }, (_, i) => `<ellipse cx="${60 + i * 12}" cy="${270 - (i % 2) * 6}" rx="6" ry="4" fill="#fff" stroke="#bbb"/>`).join('')}${grain(0.1)}`);
  },
  keys(L) {
    return wrap(`<rect width="300" height="300" fill="#4A3F36"/><circle cx="130" cy="120" r="30" fill="none" stroke="#C9C2B4" stroke-width="6"/>
      <g fill="#C9A85B"><rect x="150" y="140" width="90" height="16" rx="4" transform="rotate(30 150 140)"/><rect x="100" y="150" width="80" height="14" rx="4" transform="rotate(80 100 150)"/></g><circle cx="200" cy="230" r="20" fill="#C8281E"/>
      ${L ? `<text x="200" y="236" text-anchor="middle" font-size="14" font-weight="700" fill="#fff" font-family="sans-serif">${esc(L)}</text>` : ''}${grain(0.16)}`);
  },
  map(L) {
    return wrap(`<rect width="300" height="300" fill="#E4E7DE"/><path d="M0 200 Q100 170 300 220 L300 300 L0 300Z" fill="#AFCFE0"/><g stroke="#fff" stroke-width="8"><path d="M0 80 L300 120 M120 0 L150 300 M220 0 L260 220"/></g>
      <path d="M40 60 Q120 90 150 140 T250 170" stroke="#E5484D" stroke-width="4" stroke-dasharray="8 6" fill="none"/><circle cx="250" cy="170" r="8" fill="#E5484D"/>${L ? `<text x="150" y="30" text-anchor="middle" font-size="12" fill="#333" font-family="sans-serif">${esc(L)}</text>` : ''}${grain(0.08)}`);
  },
  blur(L, tone = 'night', c = '#C9961B') {
    const bb = id('bb');
    return wrap(`<defs><filter id="${bb}"><feGaussianBlur stdDeviation="9"/></filter></defs><rect width="300" height="300" fill="${tone === 'night' ? '#16130F' : '#7F8A8C'}"/><g filter="url(#${bb})"><rect x="40" y="40" width="80" height="220" fill="#3A332A"/>${person(170, 280, 2.4, c)}<circle cx="240" cy="70" r="30" fill="#FFE2A8" opacity=".6"/></g>${L ? `<text x="150" y="290" text-anchor="middle" font-size="11" fill="#ddd" font-family="sans-serif">${esc(L)}</text>` : ''}${grain(0.3)}`);
  },
  snowlodge(L) { return GEN.building(L, 'snow'); },
};
export const GEN_KINDS = Object.keys(GEN);

export function art(name) {
  if (ART[name]) return ART[name]();
  const [k, L = '', tone, c] = String(name || '').split('|');
  if (GEN[k]) return GEN[k](L, tone || undefined, c || undefined);
  return ART.rainWindow();
}
