// Son Kare logosu: vizör köşeleri + çatlak ekranlı telefon + kayıt noktası.
// Tüm varlıklar bu SVG parçalarından üretilir (tools/brand/render.cjs).

export const C = {
  ink0: '#07090D', ink1: '#121826', ink2: '#1B2333',
  bone: '#ECE6DA', amber: '#F2A33A', amberHot: '#FFD08A', red: '#E5484D',
};

// 0..100 koordinatlı amblem (kare). bg=false → saydam zemin (adaptive foreground).
export function mark({ bg = true, scale = 1, content = true } = {}) {
  const s = scale, o = 50 - 50 * s;
  return `
  <defs>
    <radialGradient id="bgG" cx="50%" cy="42%" r="75%">
      <stop offset="0" stop-color="${C.ink2}"/><stop offset=".6" stop-color="${C.ink1}"/><stop offset="1" stop-color="${C.ink0}"/>
    </radialGradient>
    <linearGradient id="scr" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${C.amberHot}"/><stop offset=".45" stop-color="${C.amber}"/><stop offset="1" stop-color="#B8621C"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="${C.amber}" stop-opacity=".55"/><stop offset="1" stop-color="${C.amber}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  ${bg ? `<rect width="100" height="100" fill="url(#bgG)"/>` : ''}
  ${content ? `<g transform="translate(${o} ${o}) scale(${s})">
    <circle cx="50" cy="52" r="30" fill="url(#glow)"/>
    <!-- vizör köşeleri -->
    <g fill="none" stroke="${C.bone}" stroke-width="3.2" stroke-linecap="square">
      <path d="M22 32 V22 H32"/><path d="M68 22 H78 V32"/><path d="M78 68 V78 H68"/><path d="M32 78 H22 V68"/>
    </g>
    <!-- telefon -->
    <g transform="rotate(-9 50 50)">
      <rect x="36.5" y="27" width="27" height="46" rx="5" fill="${C.ink0}" stroke="${C.bone}" stroke-width="1.7"/>
      <rect x="39.5" y="31.5" width="21" height="37" rx="2" fill="url(#scr)"/>
      <!-- çatlak -->
      <g fill="none" stroke="${C.ink0}" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round">
        <path d="M60.5 38 L53 44.5 L55.5 50 L47.5 55.5 L49 61 L42 68.5"/>
        <path d="M53 44.5 L47 42 L43.5 34"/><path d="M55.5 50 L60.5 53"/><path d="M47.5 55.5 L39.5 54"/>
      </g>
      <rect x="46" y="28.8" width="8" height="1.2" rx=".6" fill="${C.bone}" opacity=".55"/>
    </g>
    <!-- kayıt noktası -->
    <circle cx="30.5" cy="30.5" r="3" fill="${C.red}"/>
  </g>` : ''}`;
}

export const svg = (w, h, body, vb = `0 0 ${w} ${h}`) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${vb}">${body}</svg>`;
