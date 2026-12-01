// Flat SVG illustrations for the Family tile storyboard. Everything is drawn here, so no
// stock photos or real people appear in any frame. All randomness is seeded, so every
// render is identical.

function rng(seed) {
  return function () {
    seed |= 0; seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
const f1 = n => n.toFixed(1);

// ---------- people ----------
// Avatars are simple drawn faces. Names are how Lea's phone would label them.
const PEOPLE = {
  mama:   { name: 'Mamá',       bg: '#ff8a65', skin: '#c68b63', hair: '#2b1a12', style: 'long',  shirt: '#7b2d5b' },
  papa:   { name: 'Papá',       bg: '#3fb8a8', skin: '#b47a52', hair: '#5b5048', style: 'men',   shirt: '#24486e', mustache: true, glasses: true },
  abuela: { name: 'Abuela',     bg: '#ef7fb0', skin: '#d4a07e', hair: '#d9d4cf', style: 'bun',   shirt: '#5a3b8c', glasses: true },
  vale:   { name: 'Valentina',  bg: '#a98bff', skin: '#c98d66', hair: '#3a2216', style: 'long',  shirt: '#1f7a6d' },
  lea:    { name: 'Lea',        bg: '#f6b73c', skin: '#b97a56', hair: '#20140f', style: 'pony',  shirt: '#2f3b52' },
  jo:     { name: 'Jo',         bg: '#5cc48a', skin: '#f0c3a4', hair: '#8a5a33', style: 'short', shirt: '#b5523b' },
  andres: { name: 'Tío Andrés', bg: '#5b8def', skin: '#a96f4c', hair: '#1e1612', style: 'men',   shirt: '#c99a2e' },
  camila: { name: 'Camila',     bg: '#ffb057', skin: '#c48660', hair: '#4a2a18', style: 'pony',  shirt: '#3c5aa8' },
};

let faceSeq = 0;
function face(key, size) {
  const p = PEOPLE[key];
  const id = 'fc' + (faceSeq++);
  const shade = '#00000022';
  let back = '', front = '', extra = '';
  if (p.style === 'long') {
    back = `<path d="M27 47 C26 25 74 25 73 47 L77 82 C66 89 34 89 23 82Z" fill="${p.hair}"/>`;
    front = `<path d="M30 46 C28 27 42 22 51 22 C62 22 73 29 70 47 C66 37 58 33 50 33 C42 33 35 38 30 46Z" fill="${p.hair}"/>`;
  } else if (p.style === 'pony') {
    back = `<path d="M30 40 C30 26 70 26 70 40 L70 50 L30 50Z" fill="${p.hair}"/><ellipse cx="74" cy="44" rx="7" ry="13" fill="${p.hair}" transform="rotate(18 74 44)"/>`;
    front = `<path d="M30 46 C28 27 42 22 51 22 C62 22 73 29 70 46 C64 36 56 33 48 34 C41 35 35 39 30 46Z" fill="${p.hair}"/>`;
  } else if (p.style === 'bun') {
    back = `<circle cx="50" cy="21" r="9" fill="${p.hair}"/>`;
    front = `<path d="M30 46 C28 28 41 25 50 25 C60 25 72 28 70 46 C66 37 58 34 50 34 C42 34 35 38 30 46Z" fill="${p.hair}"/>`;
  } else if (p.style === 'short') {
    front = `<path d="M30 45 C27 26 42 21 51 21 C63 21 74 28 70 45 C68 37 62 31 54 31 C46 31 38 35 30 45Z" fill="${p.hair}"/>`;
  } else { // men
    front = `<path d="M31 43 C30 28 41 24 50 24 C60 24 71 28 69 43 C66 35 59 31 50 31 C42 31 35 35 31 43Z" fill="${p.hair}"/>`;
  }
  if (p.glasses) extra += `<g fill="none" stroke="#2b2b2b" stroke-width="1.6"><circle cx="43" cy="49" r="5"/><circle cx="57" cy="49" r="5"/><path d="M48 49 L52 49"/></g>`;
  if (p.mustache) extra += `<path d="M42 57 C46 54 54 54 58 57 C54 58 46 58 42 57Z" fill="${p.hair}"/>`;
  return `<svg class="face" width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true">
    <defs><clipPath id="${id}"><circle cx="50" cy="50" r="50"/></clipPath></defs>
    <g clip-path="url(#${id})">
      <rect width="100" height="100" fill="${p.bg}"/>
      ${back}
      <path d="M12 106 C14 82 31 75 50 75 C69 75 86 82 88 106Z" fill="${p.shirt}"/>
      <rect x="43" y="62" width="14" height="15" rx="6" fill="${p.skin}"/>
      <rect x="43" y="66" width="14" height="5" fill="${shade}"/>
      <ellipse cx="50" cy="48" rx="19" ry="21" fill="${p.skin}"/>
      ${front}
      <circle cx="43" cy="49" r="2" fill="#2a1d17"/><circle cx="57" cy="49" r="2" fill="#2a1d17"/>
      <circle cx="39" cy="56" r="3.2" fill="#ff7b7b" opacity=".22"/><circle cx="61" cy="56" r="3.2" fill="#ff7b7b" opacity=".22"/>
      <path d="M44 59 Q50 64 56 59" stroke="#6e3326" stroke-width="2" fill="none" stroke-linecap="round"/>
      ${extra}
    </g></svg>`;
}
function stack(keys, size) {
  return `<span class="stack">${keys.map(k => `<span class="stack-item" style="width:${size}px;height:${size}px">${face(k, size)}</span>`).join('')}</span>`;
}

// ---------- flags (Windows has no flag emoji) ----------
function flagCO(w) {
  const h = Math.round(w * 2 / 3);
  return `<svg class="flag" width="${w}" height="${h}" viewBox="0 0 3 2"><rect width="3" height="1" fill="#FCD116"/><rect y="1" width="3" height=".5" fill="#003893"/><rect y="1.5" width="3" height=".5" fill="#CE1126"/></svg>`;
}
function flagUS(w) {
  const h = Math.round(w * 10 / 19);
  let s = '';
  for (let i = 0; i < 13; i++) s += `<rect y="${i * 10}" width="190" height="10" fill="${i % 2 ? '#fff' : '#B22234'}"/>`;
  let stars = '';
  for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) stars += `<circle cx="${8 + c * 12.5}" cy="${7 + r * 12.5}" r="2.4" fill="#fff"/>`;
  return `<svg class="flag" width="${w}" height="${h}" viewBox="0 0 190 130">${s}<rect width="76" height="70" fill="#3C3B6E"/>${stars}</svg>`;
}

// ---------- icons ----------
const ICON = {
  search: `<svg viewBox="0 0 24 24" width="30" height="30"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M15.5 15.5 L21 21" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  family: `<svg viewBox="0 0 24 24" width="34" height="34"><path d="M3 11 L12 3.5 L21 11 V20.5 H3Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 18 C9 15.8 7.6 14.4 7.6 12.8 C7.6 11.5 8.6 10.6 9.8 10.6 C10.7 10.6 11.5 11.1 12 11.9 C12.5 11.1 13.3 10.6 14.2 10.6 C15.4 10.6 16.4 11.5 16.4 12.8 C16.4 14.4 15 15.8 12 18Z" fill="currentColor"/></svg>`,
  mic: `<svg viewBox="0 0 24 24" width="100%" height="100%"><rect x="8.5" y="2.5" width="7" height="12" rx="3.5" fill="currentColor"/><path d="M5.5 11 C5.5 15 8.5 17.5 12 17.5 C15.5 17.5 18.5 15 18.5 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M12 17.5 V21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  play: `<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M7 4.5 L19.5 12 L7 19.5Z" fill="currentColor"/></svg>`,
  video: `<svg viewBox="0 0 24 24" width="100%" height="100%"><rect x="2.5" y="6.5" width="13" height="11" rx="2.5" fill="currentColor"/><path d="M16.5 10.5 L21.5 7.5 V16.5 L16.5 13.5Z" fill="currentColor"/></svg>`,
  eyeOff: `<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M2.5 12 C5 7.5 8.3 5.5 12 5.5 C15.7 5.5 19 7.5 21.5 12 C19 16.5 15.7 18.5 12 18.5 C8.3 18.5 5 16.5 2.5 12Z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/><path d="M4 20 L20 4" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  link: `<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M10 14 L14 10" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M8.5 11.5 L6.5 13.5 C5 15 5 17.5 6.5 19 C8 20.5 10.5 20.5 12 19 L14 17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M15.5 12.5 L17.5 10.5 C19 9 19 6.5 17.5 5 C16 3.5 13.5 3.5 12 5 L10 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  check: `<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M5 12.5 L10 17.5 L19 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M12 5 V19 M5 12 H19" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  rec: `<svg viewBox="0 0 24 24" width="100%" height="100%"><circle cx="12" cy="12" r="7" fill="currentColor"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" width="100%" height="100%"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7.5 V12 L15 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  home: `<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M3 11.2 L12 3.6 L21 11.2 V20 C21 20.6 20.6 21 20 21 H15 V15 H9 V21 H4 C3.4 21 3 20.6 3 20Z" fill="currentColor"/></svg>`,
  tvapp: `<svg viewBox="0 0 24 24" width="100%" height="100%"><rect x="2.5" y="4" width="19" height="13" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 20.5 H16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M10 8.2 L15 10.5 L10 12.8Z" fill="currentColor"/></svg>`,
  sports: `<svg viewBox="0 0 24 24" width="100%" height="100%"><rect x="2.5" y="5" width="19" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 5 V19" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="2.8" fill="none" stroke="currentColor" stroke-width="2"/></svg>`,
  library: `<svg viewBox="0 0 24 24" width="100%" height="100%"><rect x="3" y="4" width="4" height="16" rx="1" fill="currentColor"/><rect x="9" y="4" width="4" height="16" rx="1" fill="currentColor"/><rect x="14.4" y="5" width="4" height="15.5" rx="1" fill="currentColor" transform="rotate(-14 16.4 12.7)"/></svg>`,
  people: `<svg viewBox="0 0 24 24" width="100%" height="100%"><circle cx="9" cy="8" r="3.6" fill="currentColor"/><path d="M2.5 19.5 C2.5 15.6 5.4 13.4 9 13.4 C12.6 13.4 15.5 15.6 15.5 19.5Z" fill="currentColor"/><circle cx="16.5" cy="8.6" r="3" fill="currentColor" opacity=".7"/><path d="M15.2 13.6 C18.8 13.4 21.5 15.4 21.5 19.5 H17.2 C17.2 17 16.5 15 15.2 13.6Z" fill="currentColor" opacity=".7"/></svg>`,
  lock: `<svg viewBox="0 0 24 24" width="100%" height="100%"><rect x="5" y="10.5" width="14" height="10" rx="2.4" fill="currentColor"/><path d="M8 10.5 V8 C8 5.6 9.8 4 12 4 C14.2 4 16 5.6 16 8 V10.5" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>`,
  chevron: `<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M9 5 L16 12 L9 19" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  waveform: `<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M4 10 V14 M8 7 V17 M12 4 V20 M16 8 V16 M20 10.5 V13.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`,
};
// A flag inside a round crest, like the team badges on sports cards.
function crest(which, size) {
  const f = which === 'us' ? flagUS(size * 1.6) : flagCO(size * 1.5);
  return `<span class="crest" style="width:${size}px;height:${size}px">${f}</span>`;
}
function icon(name, size) { return `<span class="ic" style="width:${size}px;height:${size}px">${ICON[name]}</span>`; }

// ---------- waveform ----------
function wave(n, seed, h, color, played) {
  const r = rng(seed); let bars = '';
  const w = 100 / n;
  for (let i = 0; i < n; i++) {
    const env = Math.sin(Math.PI * (i + 0.5) / n) * 0.55 + 0.45;
    const v = Math.max(0.12, env * (0.35 + r() * 0.65));
    const bh = v * h;
    const fill = played != null && i / n < played ? color : (played != null ? 'rgba(255,255,255,.35)' : color);
    bars += `<rect x="${f1(i * w + w * 0.18)}" y="${f1((h - bh) / 2)}" width="${f1(w * 0.64)}" height="${f1(bh)}" rx="${f1(w * 0.3)}" fill="${fill}"/>`;
  }
  return `<svg class="wave" viewBox="0 0 100 ${h}" preserveAspectRatio="none" width="100%" height="${h}">${bars}</svg>`;
}

// ---------- scenes ----------
// Night stadium in Bogotá, with the Andes and the Monserrate church behind it.
function stadiumArt() {
  const r = rng(11);
  let stars = '';
  for (let i = 0; i < 70; i++) stars += `<circle cx="${f1(r() * 1920)}" cy="${f1(r() * 330)}" r="${f1(0.8 + r() * 1.4)}" fill="#fff" opacity="${(0.2 + r() * 0.5).toFixed(2)}"/>`;
  const topY = x => 600 - 40 * (1 - Math.pow((x - 960) / 960, 2));
  let crowd = '';
  const cols = ['#FCD116', '#FCD116', '#FCD116', '#FCD116', '#003893', '#CE1126', '#ffffff', '#39456b', '#39456b'];
  for (let i = 0; i < 2600; i++) {
    const x = r() * 1920; const t = topY(x) + 10; const y = t + r() * (758 - t);
    crowd += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(1.6 + r() * 1.8)}" fill="${cols[Math.floor(r() * cols.length)]}" opacity="${(0.45 + r() * 0.5).toFixed(2)}"/>`;
  }
  let city = '';
  for (let i = 0; i < 140; i++) city += `<circle cx="${f1(r() * 1920)}" cy="${f1(470 + r() * 70)}" r="${f1(0.8 + r() * 1.2)}" fill="#ffd27a" opacity="${(0.3 + r() * 0.6).toFixed(2)}"/>`;
  const towers = [230, 720, 1200, 1690].map((x, i) => {
    const top = i % 3 === 0 ? 210 : 250;
    return `<path d="M${x} ${topY(x) - 4} L${x + 6} ${top + 26}" stroke="#2a3150" stroke-width="5"/>
      <circle cx="${x + 6}" cy="${top + 12}" r="190" fill="url(#glow)"/>
      <rect x="${x - 34}" y="${top}" width="80" height="28" rx="4" fill="#fffbe8"/>
      <path d="M${x - 34} ${top + 28} L${x - 420} 1080 L${x + 470} 1080 L${x + 46} ${top + 28}Z" fill="url(#beam)" opacity=".35"/>`;
  }).join('');
  let stripes = ''; let y = 770; let hgt = 26; let k = 0;
  while (y < 1080) { stripes += `<rect x="0" y="${f1(y)}" width="1920" height="${f1(hgt)}" fill="${k % 2 ? '#1d7638' : '#228442'}"/>`; y += hgt; hgt *= 1.22; k++; }
  return `<svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#030612"/><stop offset=".55" stop-color="#0d1a3f"/><stop offset="1" stop-color="#1b2b5c"/></linearGradient>
      <radialGradient id="glow"><stop offset="0" stop-color="#fff6d6" stop-opacity=".55"/><stop offset="1" stop-color="#fff6d6" stop-opacity="0"/></radialGradient>
      <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbe8" stop-opacity=".5"/><stop offset="1" stop-color="#fffbe8" stop-opacity="0"/></linearGradient>
    </defs>
    <rect width="1920" height="1080" fill="url(#sky)"/>
    ${stars}
    <path d="M0 470 L180 410 L360 440 L560 360 L760 420 L980 350 L1200 410 L1420 330 L1640 400 L1920 360 L1920 560 L0 560Z" fill="#16295a"/>
    <path d="M0 520 L220 450 L420 480 L640 420 L860 470 L1060 440 L1280 360 L1380 300 L1470 290 L1560 340 L1740 420 L1920 430 L1920 560 L0 560Z" fill="#1d3368"/>
    <g transform="translate(1440 268)"><rect x="-14" y="10" width="40" height="18" fill="#e9e4d8"/><rect x="-14" y="-6" width="8" height="18" fill="#e9e4d8"/><rect x="18" y="-6" width="8" height="18" fill="#e9e4d8"/><path d="M-16 10 L6 0 L28 10Z" fill="#c4553f"/><circle cx="6" cy="18" r="40" fill="url(#glow)"/></g>
    ${city}
    <path d="M0 560 Q960 470 1920 560 L1920 605 Q960 518 0 605Z" fill="#0a0f22"/>
    <path d="M0 600 Q960 520 1920 600 L1920 770 L0 770Z" fill="#11172d"/>
    ${crowd}
    ${towers}
    <rect x="0" y="758" width="1920" height="14" fill="#0b0f1d"/>
    ${stripes}
    <path d="M0 790 L1920 790" stroke="#fff" stroke-opacity=".55" stroke-width="3"/>
    <path d="M960 790 L960 1080" stroke="#fff" stroke-opacity=".5" stroke-width="3"/>
    <ellipse cx="960" cy="905" rx="300" ry="62" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3"/>
  </svg>`;
}

// One player, feet at (0,0). kit: shirt, shorts, socks. pose: run | cheer | stand | sit
function player(x, y, s, kit, pose, skin, hair, flip) {
  const arms = pose === 'cheer'
    ? `<path d="M-11 -73 L-25 -100" stroke="${kit.shirt}" stroke-width="8" stroke-linecap="round"/><path d="M11 -73 L25 -100" stroke="${kit.shirt}" stroke-width="8" stroke-linecap="round"/><circle cx="-26" cy="-103" r="4.5" fill="${skin}"/><circle cx="26" cy="-103" r="4.5" fill="${skin}"/>`
    : pose === 'run'
      ? `<path d="M-11 -72 L-24 -56" stroke="${kit.shirt}" stroke-width="8" stroke-linecap="round"/><path d="M11 -72 L20 -88" stroke="${kit.shirt}" stroke-width="8" stroke-linecap="round"/>`
      : `<path d="M-12 -72 L-15 -50" stroke="${kit.shirt}" stroke-width="8" stroke-linecap="round"/><path d="M12 -72 L15 -50" stroke="${kit.shirt}" stroke-width="8" stroke-linecap="round"/><circle cx="-15" cy="-47" r="4" fill="${skin}"/><circle cx="15" cy="-47" r="4" fill="${skin}"/>`;
  const legs = pose === 'run'
    ? `<path d="M-5 -40 L-16 -4" stroke="${kit.socks}" stroke-width="8" stroke-linecap="round"/><path d="M5 -40 L14 -16 L22 -4" stroke="${kit.socks}" stroke-width="8" stroke-linecap="round" fill="none"/>`
    : `<path d="M-6 -40 L-8 -2" stroke="${kit.socks}" stroke-width="8" stroke-linecap="round"/><path d="M6 -40 L8 -2" stroke="${kit.socks}" stroke-width="8" stroke-linecap="round"/>`;
  return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
    <ellipse cx="2" cy="1" rx="24" ry="6" fill="#000" opacity=".28"/>
    ${legs}
    <rect x="-12" y="-50" width="24" height="15" rx="4" fill="${kit.shorts}"/>
    <rect x="-13" y="-80" width="26" height="34" rx="8" fill="${kit.shirt}"/>
    ${arms}
    <rect x="-3.5" y="-86" width="7" height="8" fill="${skin}"/>
    <circle cx="0" cy="-92" r="10" fill="${skin}"/>
    <path d="M-10 -93 Q0 -108 10 -93 Q5 -99 0 -99 Q-5 -99 -10 -93Z" fill="${hair}"/>
    <ellipse cx="-11" cy="-94" rx="4" ry="6" fill="${hair}"/>
  </g>`;
}

// Broadcast camera angle, just after Colombia's goal.
function pitchArt() {
  const r = rng(23);
  let crowd = '';
  const cols = ['#FCD116', '#FCD116', '#FCD116', '#FCD116', '#FCD116', '#003893', '#CE1126', '#ffffff', '#4a5578'];
  for (let i = 0; i < 5200; i++) crowd += `<circle cx="${f1(r() * 1920)}" cy="${f1(r() * 292)}" r="${f1(2 + r() * 2.6)}" fill="${cols[Math.floor(r() * cols.length)]}" opacity="${(0.5 + r() * 0.5).toFixed(2)}"/>`;
  let rows = '';
  for (let yy = 24; yy < 292; yy += 26) rows += `<path d="M0 ${yy} L1920 ${yy}" stroke="#000" stroke-opacity=".22" stroke-width="2"/>`;
  let boards = '';
  for (let i = 0; i < 12; i++) { const c = ['#FCD116', '#003893', '#CE1126', '#1c2236'][i % 4]; boards += `<rect x="${i * 160}" y="300" width="156" height="36" fill="${c}" opacity="${c === '#1c2236' ? 1 : 0.85}"/>`; }
  let stripes = '';
  for (let k = -9; k <= 9; k++) {
    const t1 = 960 + k * 150, t2 = 960 + (k + 1) * 150, b1 = 960 + k * 240, b2 = 960 + (k + 1) * 240;
    stripes += `<path d="M${t1} 340 L${t2} 340 L${b2} 1080 L${b1} 1080Z" fill="${(k + 20) % 2 ? '#1f7d3c' : '#238a44'}"/>`;
  }
  const co = { shirt: '#FCD116', shorts: '#003893', socks: '#CE1126' };
  const us = { shirt: '#f2f3f6', shorts: '#1b2a5c', socks: '#f2f3f6' };
  const gk = { shirt: '#3ddc84', shorts: '#13261b', socks: '#3ddc84' };
  const players = [
    player(380, 600, 1.15, us, 'run', '#e8b996', '#5a3a22', true),
    player(700, 780, 1.4, us, 'stand', '#8d5a3b', '#1a120d'),
    player(1020, 690, 1.3, co, 'run', '#b5784f', '#1a120d'),
    player(1230, 650, 1.3, co, 'cheer', '#c08458', '#2a1a12'),
    player(1330, 700, 1.38, co, 'cheer', '#9a6440', '#140e0a'),
    player(1180, 760, 1.45, co, 'cheer', '#c99068', '#2b1a10'),
    player(1520, 820, 1.55, us, 'stand', '#f0c8a8', '#b07a3a'),
    player(1760, 560, 1.12, gk, 'stand', '#e2b08c', '#3a2416'),
  ].join('');
  return `<svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
    <rect width="1920" height="300" fill="#151a2d"/>
    ${crowd}${rows}
    <rect y="292" width="1920" height="48" fill="#0b0e18"/>
    ${boards}
    ${stripes}
    <path d="M0 352 L1920 352" stroke="#fff" stroke-width="5" opacity=".85"/>
    <path d="M1480 352 L1700 1080" stroke="#fff" stroke-width="5" opacity=".8"/>
    <path d="M1480 352 L1920 352" stroke="#fff" stroke-width="5" opacity=".85"/>
    <path d="M1560 600 Q1470 760 1590 960" fill="none" stroke="#fff" stroke-width="5" opacity=".7"/>
    <path d="M1840 352 L1920 640" stroke="#fff" stroke-width="5" opacity=".8"/>
    <circle cx="1880" cy="610" r="11" fill="#fff"/><path d="M1873 605 L1887 615 M1880 599 L1880 621" stroke="#333" stroke-width="1.5"/>
    ${players}
  </svg>`;
}

// Monserrate at sunrise above Bogotá rooftops (Mamá's photo).
function monserrateArt() {
  const r = rng(5); let houses = ''; let x = -10;
  const cols = ['#efdcc6', '#d9785a', '#f2c879', '#c66a50', '#e9e1d4', '#9fb6c9', '#e5a46b'];
  while (x < 660) {
    const w = 46 + r() * 50, h = 40 + r() * 46, c = cols[Math.floor(r() * cols.length)];
    let win = '';
    for (let wy = 360 - h + 12; wy < 350; wy += 16) for (let wx = x + 8; wx < x + w - 10; wx += 14) win += `<rect x="${f1(wx)}" y="${f1(wy)}" width="6" height="8" fill="#5b4636" opacity=".55"/>`;
    houses += `<rect x="${f1(x)}" y="${f1(360 - h)}" width="${f1(w)}" height="${f1(h)}" fill="${c}"/><rect x="${f1(x - 3)}" y="${f1(360 - h - 6)}" width="${f1(w + 6)}" height="7" fill="#a5452f"/>${win}`;
    x += w + 2;
  }
  return `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
    <defs><linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb0e6"/><stop offset=".55" stop-color="#ffd3a8"/><stop offset="1" stop-color="#ffb07f"/></linearGradient></defs>
    <rect width="640" height="360" fill="url(#dawn)"/>
    <circle cx="520" cy="110" r="34" fill="#fff4cf"/><circle cx="520" cy="110" r="60" fill="#fff4cf" opacity=".25"/>
    <path d="M60 70 a18 18 0 0 1 34 -6 a14 14 0 0 1 22 10 h-62Z" fill="#fff" opacity=".85"/>
    <path d="M430 50 a16 16 0 0 1 30 -4 a12 12 0 0 1 20 8 h-54Z" fill="#fff" opacity=".7"/>
    <path d="M0 250 L140 170 L240 200 L330 130 L420 190 L640 160 L640 360 L0 360Z" fill="#7aa58d" opacity=".7"/>
    <path d="M0 300 L110 230 L210 160 L290 90 L330 76 L372 96 L460 170 L560 220 L640 236 L640 360 L0 360Z" fill="#3f7a5c"/>
    <path d="M290 90 L330 76 L372 96 L340 140 L320 200 L300 150Z" fill="#336a4e"/>
    <g transform="translate(318 58)"><rect x="0" y="8" width="26" height="12" fill="#fbf7ef"/><rect x="0" y="-2" width="6" height="12" fill="#fbf7ef"/><rect x="20" y="-2" width="6" height="12" fill="#fbf7ef"/><path d="M-2 8 L13 1 L28 8Z" fill="#c4553f"/></g>
    ${houses}
  </svg>`;
}

// Abuela's Sunday ajiaco, top-down.
function ajiacoArt() {
  const r = rng(3); let grain = '';
  for (let i = 0; i < 22; i++) { const y = r() * 360; grain += `<path d="M0 ${f1(y)} C200 ${f1(y + 8)} 420 ${f1(y - 8)} 640 ${f1(y + 4)}" stroke="#5f3a22" stroke-width="${f1(1 + r() * 2)}" opacity=".35" fill="none"/>`; }
  let capers = '';
  for (let i = 0; i < 16; i++) { const a = r() * 6.28, d = r() * 70; capers += `<circle cx="${f1(290 + Math.cos(a) * d)}" cy="${f1(185 + Math.sin(a) * d)}" r="4" fill="#5d7a2a"/>`; }
  return `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
    <rect width="640" height="360" fill="#7b4b2e"/>${grain}
    <rect x="0" y="0" width="90" height="360" fill="#f3efe6"/><rect x="0" y="40" width="90" height="16" fill="#FCD116"/><rect x="0" y="56" width="90" height="8" fill="#003893"/><rect x="0" y="64" width="90" height="8" fill="#CE1126"/>
    <ellipse cx="292" cy="196" rx="138" ry="134" fill="#00000040"/>
    <circle cx="290" cy="185" r="134" fill="#f6efe2"/><circle cx="290" cy="185" r="108" fill="#e8c24a"/>
    <circle cx="250" cy="160" r="26" fill="#f4dc8a"/><circle cx="320" cy="225" r="22" fill="#f1d47a"/><circle cx="335" cy="150" r="18" fill="#f4dc8a"/>
    <g transform="rotate(-25 230 230)"><rect x="196" y="214" width="70" height="30" rx="14" fill="#f7c83a"/>${Array.from({ length: 12 }, (_, i) => `<circle cx="${204 + (i % 6) * 10}" cy="${222 + Math.floor(i / 6) * 12}" r="4" fill="#ffd95a" stroke="#e0a91f" stroke-width="1"/>`).join('')}</g>
    <path d="M300 182 C320 170 345 184 330 198 C318 208 296 200 300 182Z" fill="#fffaf0"/>
    ${capers}
    <ellipse cx="530" cy="110" rx="70" ry="52" fill="#5d8a2f"/><ellipse cx="530" cy="110" rx="56" ry="40" fill="#cfe08a"/><circle cx="540" cy="112" r="20" fill="#8a5a2f"/>
    <circle cx="540" cy="285" r="62" fill="#f6efe2"/><circle cx="540" cy="285" r="48" fill="#fbfaf4"/>${Array.from({ length: 40 }, () => `<ellipse cx="${f1(540 + (r() - .5) * 70)}" cy="${f1(285 + (r() - .5) * 60)}" rx="3" ry="1.6" fill="#e9e3d2"/>`).join('')}
  </svg>`;
}

// El Peñol rock at Guatapé (Tío Andrés's trip photo).
function penolArt() {
  return `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
    <defs><linearGradient id="lk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd3f2"/><stop offset="1" stop-color="#e7f4fb"/></linearGradient></defs>
    <rect width="640" height="360" fill="url(#lk)"/>
    <path d="M0 230 Q160 200 320 222 T640 214 L640 360 L0 360Z" fill="#2f7fb0"/>
    <path d="M40 236 Q120 214 200 238Z M380 230 Q470 206 560 232Z" fill="#4d8a3c"/>
    <path d="M250 232 C246 160 262 96 316 84 C372 92 392 160 386 232Z" fill="#8f8c86"/>
    <path d="M330 92 L340 120 L326 140 L344 170 L330 196 L346 226" fill="none" stroke="#f3efe6" stroke-width="4"/>
    <path d="M260 232 C258 170 270 110 300 92 C284 140 282 190 292 232Z" fill="#a3a09a"/>
    <path d="M0 300 Q160 288 320 300 T640 296" stroke="#fff" stroke-opacity=".4" stroke-width="3" fill="none"/>
  </svg>`;
}

// Poster art for made-up shows. None of these titles are real.
function posterBarrio() {
  const cols = ['#f2c14e', '#e76f51', '#2a9d8f', '#f4a261', '#8ab17d', '#e9c46a', '#5aa9e6'];
  let houses = '';
  for (let i = 0; i < 7; i++) {
    const x = i * 94 - 6, h = 150 + (i % 3) * 22, c = cols[i];
    houses += `<rect x="${x}" y="${360 - h}" width="92" height="${h}" fill="${c}"/><rect x="${x - 4}" y="${352 - h}" width="100" height="12" fill="#9c3f2a"/>
      <rect x="${x + 30}" y="${300}" width="32" height="60" rx="14" fill="#3b2a22"/>
      <rect x="${x + 14}" y="${372 - h}" width="22" height="30" fill="#fff" opacity=".9"/><rect x="${x + 56}" y="${372 - h}" width="22" height="30" fill="#fff" opacity=".9"/>
      <path d="M${x + 8} ${404 - h} H${x + 84}" stroke="#4a3426" stroke-width="4"/>`;
  }
  return `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
    <rect width="640" height="360" fill="#2b6f8f"/><circle cx="520" cy="70" r="40" fill="#ffe3a3"/>
    ${houses}
    <text x="36" y="100" font-family="Segoe UI Variable Display, Segoe UI, sans-serif" font-weight="800" font-size="74" fill="#fff" letter-spacing="2" style="paint-order:stroke" stroke="#00000055" stroke-width="6">MI BARRIO</text>
  </svg>`;
}
function posterAbuelos() {
  return `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
    <defs><linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2c5e"/><stop offset=".6" stop-color="#c9667a"/><stop offset="1" stop-color="#f3a35b"/></linearGradient></defs>
    <rect width="640" height="360" fill="url(#dusk)"/>
    <circle cx="140" cy="250" r="90" fill="#24402f"/><rect x="132" y="250" width="16" height="110" fill="#2a1f1a"/>
    <path d="M330 220 L450 150 L570 220 V360 H330Z" fill="#2c2233"/><path d="M318 226 L450 140 L582 226" stroke="#1d1622" stroke-width="12" fill="none"/>
    <rect x="368" y="250" width="44" height="40" fill="#ffcf6b"/><rect x="488" y="250" width="44" height="40" fill="#ffcf6b"/><rect x="430" y="290" width="40" height="70" fill="#ffb347"/>
    <rect y="330" width="640" height="30" fill="#1d1622"/>
    <text x="40" y="92" font-family="Georgia, serif" font-style="italic" font-size="52" fill="#fff4e3">La Casa de</text>
    <text x="40" y="150" font-family="Georgia, serif" font-style="italic" font-size="52" fill="#fff4e3">los Abuelos</text>
  </svg>`;
}
function posterCumbia() {
  let waves = '';
  for (let i = 0; i < 9; i++) waves += `<path d="M0 ${150 + i * 26} C120 ${110 + i * 26} 220 ${200 + i * 26} 340 ${150 + i * 26} S560 ${110 + i * 26} 640 ${150 + i * 26}" stroke="${['#FCD116', '#ff6f61', '#ffffff'][i % 3]}" stroke-width="5" fill="none" opacity=".75"/>`;
  return `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
    <rect width="640" height="360" fill="#16233f"/>${waves}
    <text x="40" y="96" font-family="Segoe UI Variable Display, Segoe UI, sans-serif" font-weight="800" font-size="60" fill="#fff">CUMBIA NIGHTS</text>
  </svg>`;
}

// Seattle and Colombia badges joined by a dotted arc (join screen).
function homesArt() {
  const r = rng(9); let rain = '';
  for (let i = 0; i < 40; i++) { const x = 120 + r() * 300, y = 260 + r() * 180; rain += `<path d="M${f1(x)} ${f1(y)} l-5 14" stroke="#9cc9ff" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>`; }
  let trees = '';
  for (let i = 0; i < 9; i++) { const x = 150 + i * 32, h = 60 + (i % 3) * 22; trees += `<path d="M${x} ${470 - h} L${x - 20} 470 L${x + 20} 470Z" fill="${i % 2 ? '#2f6b4b' : '#25583d'}"/>`; }
  return `<svg viewBox="0 0 900 1080" width="100%" height="100%">
    <defs>
      <clipPath id="c1"><circle cx="270" cy="370" r="170"/></clipPath>
      <clipPath id="c2"><circle cx="610" cy="700" r="200"/></clipPath>
      <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a7fa8"/><stop offset="1" stop-color="#a9c3dd"/></linearGradient>
      <linearGradient id="bog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb0e6"/><stop offset=".6" stop-color="#ffd3a8"/><stop offset="1" stop-color="#ffb07f"/></linearGradient>
    </defs>
    <path d="M392 330 C520 330 560 380 556 430" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="5" stroke-dasharray="2 16" stroke-linecap="round"/>
    <g transform="translate(0 -70)">
    <g clip-path="url(#c1)"><rect x="90" y="190" width="360" height="360" fill="url(#sea)"/>
      <path d="M90 360 Q200 330 300 350 T450 340 L450 470 L90 470Z" fill="#7d93ad"/>
      <path d="M330 470 L338 300 L330 286 L352 286 L344 300 L352 470Z" fill="#e8edf2"/><ellipse cx="341" cy="290" rx="34" ry="8" fill="#e8edf2"/><path d="M341 282 L341 250" stroke="#e8edf2" stroke-width="3"/>
      ${trees}<rect x="90" y="470" width="360" height="80" fill="#3b5d7a"/>${rain}</g>
    <circle cx="270" cy="370" r="170" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="3"/>
    </g>
    <g transform="translate(0 -100)">
    <g clip-path="url(#c2)"><rect x="410" y="500" width="400" height="400" fill="url(#bog)"/>
      <path d="M410 760 L520 660 L600 580 L630 568 L668 590 L760 680 L810 700 L810 900 L410 900Z" fill="#3f7a5c"/>
      <g transform="translate(616 548)"><rect x="0" y="8" width="26" height="12" fill="#fbf7ef"/><rect x="0" y="-2" width="6" height="12" fill="#fbf7ef"/><rect x="20" y="-2" width="6" height="12" fill="#fbf7ef"/><path d="M-2 8 L13 1 L28 8Z" fill="#c4553f"/></g>
      <rect x="410" y="820" width="400" height="80" fill="#d9785a"/><rect x="460" y="790" width="70" height="40" fill="#efdcc6"/><rect x="560" y="800" width="80" height="30" fill="#f2c879"/><rect x="670" y="785" width="60" height="45" fill="#e9e1d4"/></g>
    <circle cx="610" cy="700" r="200" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="3"/>
    </g>
  </svg>`;
}
