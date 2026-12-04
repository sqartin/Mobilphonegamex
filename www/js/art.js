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

export function art(name) {
  return (ART[name] || ART.rainWindow)();
}
