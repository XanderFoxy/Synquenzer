// Elektronik-Werkstatt – gezeichnete Bauteile, Symbole und Bedien-Icons (eigene SVG-Zeichnungen, keine Fotos, keine Emoji).
export const RING = {
  schwarz: '#1b1b1b', braun: '#7a4a21', rot: '#d0312d', orange: '#f07c12', gelb: '#f6c428', 'grün': '#2f8f46',
  blau: '#1f63c9', violett: '#7d43a6', grau: '#8b8f94', 'weiß': '#f4f4f0', gold: '#c9a227', silber: '#b9c0c7'
};
const sv = (vb, inner, cls = '', extra = '') => `<svg viewBox="${vb}" class="${cls}" ${extra} aria-hidden="true" focusable="false">${inner}</svg>`;
export const svg = sv;

// ---------- Bedien-Icons (24×24, Strich) ----------
const I = {
  zurueck: '<path d="M15 5l-7 7 7 7"/>',
  weiter: '<path d="M9 5l7 7-7 7"/>',
  lernen: '<path d="M4 6l8-3 8 3-8 3z"/><path d="M7 8v5c0 1.5 2.3 3 5 3s5-1.5 5-3V8"/><path d="M20 6v6"/>',
  reparieren: '<path d="M14.5 5.5a4 4 0 0 0-5 5L4 16l4 4 5.5-5.5a4 4 0 0 0 5-5l-2.5 2.5-2.5-.5-.5-2.5z"/>',
  faelle: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2"/><path d="M3 12h18"/>',
  teile: '<rect x="6" y="6" width="12" height="12" rx="1.5"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/>',
  sicher: '<path d="M12 3l8 3v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z"/><path d="M12 8v5M12 16v.5"/>',
  schloss: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  haken: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  kreuz: '<path d="M6 6l12 12M18 6L6 18"/>',
  zahnrad: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  blitz: '<path d="M13 2L5 13h6l-1 9 8-11h-6z"/>',
  warn: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/>',
  link: '<path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  nochmal: '<path d="M4 12a8 8 0 1 0 2.5-5.8"/><path d="M4 4v5h5"/>',
  lupe: '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5.5 5.5"/>',
  stern: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  uhr: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  ton: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/>',
  hand: '<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11M11 10.5V4a1.5 1.5 0 0 1 3 0v6.5M14 10.5V5.5a1.5 1.5 0 0 1 3 0V14c0 4-2.5 7-6 7-2.5 0-4-1.2-5.5-3.5L3.8 15a1.5 1.5 0 0 1 2.5-1.7L8 15.5"/>',
  foto: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7l1.5-3h5L16 7"/><circle cx="12" cy="13.5" r="3.5"/>'
};
export const icon = (n, cls = 'ic') => sv('0 0 24 24', I[n] || I.info, cls, 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"');

// ---------- Grundbausteine ----------
export function widerstandG(x, y, w, ringe, h = 22) {
  const r = h / 2, bw = w * 0.11, abst = w * 0.16;
  let s = `<line x1="${x - 26}" y1="${y}" x2="${x + w + 26}" y2="${y}" stroke="var(--sn)" stroke-width="4" stroke-linecap="round"/>`;
  s += `<rect x="${x}" y="${y - r}" width="${w}" height="${h}" rx="${r}" fill="#d9bf8f" stroke="#a88c5c" stroke-width="1.5"/>`;
  ringe.forEach((f, i) => {
    const bx = i < ringe.length - 1 || ringe.length < 4 ? x + w * 0.16 + i * abst : x + w - w * 0.2;
    s += `<rect class="ring" data-i="${i}" x="${bx}" y="${y - r + 0.8}" width="${bw}" height="${h - 1.6}" fill="${RING[f] || f}" ${f === 'weiß' ? 'stroke="#bbb" stroke-width=".8"' : ''}/>`;
  });
  return s;
}
export const widerstandSvg = (ringe, cls = 'bt-w') => sv('0 0 220 50', widerstandG(50, 25, 120, ringe, 24), cls);

export function lampeG(cx, cy, id = '', s = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <circle class="glow" ${id ? `id="${id}"` : ''} r="34" fill="url(#gl)" opacity="0"/>
    <path d="M-14 6 A18 18 0 1 1 14 6 L9 16 H-9 Z" fill="rgba(255,255,255,.16)" stroke="var(--silk)" stroke-width="2"/>
    <path d="M-6 12 L-4 -2 L-1 3 L1 -3 L4 2 L6 12" fill="none" stroke="#f3c26b" stroke-width="1.6"/>
    <rect x="-9" y="16" width="18" height="9" rx="2" fill="var(--sn)"/><path d="M-9 19h18M-9 22h18" stroke="#8d949b" stroke-width="1"/>
  </g>`;
}
export const GLOW_DEF = `<defs><radialGradient id="gl"><stop offset="0" stop-color="#fff3b0" stop-opacity="1"/><stop offset=".45" stop-color="#ffd25e" stop-opacity=".75"/><stop offset="1" stop-color="#ffb02e" stop-opacity="0"/></radialGradient>
  <radialGradient id="gl-r"><stop offset="0" stop-color="#ffd0d0"/><stop offset=".5" stop-color="#ff4a3a" stop-opacity=".7"/><stop offset="1" stop-color="#ff2a1a" stop-opacity="0"/></radialGradient></defs>`;

export function batterieG(x, y, txt = '', w = 34, h = 60) {
  return `<g transform="translate(${x} ${y})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="5" fill="#2b2f33" stroke="var(--sn)" stroke-width="1.5"/>
   <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h * 0.32}" rx="5" fill="var(--cu)"/><rect x="-6" y="${-h / 2 - 6}" width="12" height="6" rx="1.5" fill="var(--sn)"/>
   <text x="0" y="${-h / 2 + h * 0.22}" class="t-s" text-anchor="middle" fill="#2b1a0c">+</text>
   ${txt ? `<text x="0" y="${h * 0.22}" class="t-s" text-anchor="middle" fill="var(--silk)">${txt}</text>` : ''}</g>`;
}
export function ledG(cx, cy, farbe = '#ff4a3a', id = '') {
  return `<g transform="translate(${cx} ${cy})"><circle ${id ? `id="${id}"` : ''} class="glow" r="30" fill="${farbe}" opacity="0"/>
   <path d="M-11 8 V-6 A11 11 0 0 1 11 -6 V8 Z" fill="${farbe}" fill-opacity=".55" stroke="${farbe}" stroke-width="2"/>
   <rect x="-14" y="8" width="28" height="4" rx="1" fill="${farbe}" fill-opacity=".8"/>
   <line x1="-5" y1="12" x2="-5" y2="30" stroke="var(--sn)" stroke-width="3"/><line x1="5" y1="12" x2="5" y2="26" stroke="var(--sn)" stroke-width="3"/></g>`;
}
// Strompunkte entlang einer geraden Strecke (nur transform-Animation): Punkte im Abstand d, Gruppe läuft um d weiter.
export function punkteG(x1, y1, x2, y2, d = 22, cls = 'pk') {
  const L = Math.hypot(x2 - x1, y2 - y1), n = Math.max(1, Math.floor(L / d)), a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
  let c = '';
  for (let i = 0; i < n; i++) c += `<circle cx="${(i * d).toFixed(1)}" cy="0" r="3"/>`;
  return `<g transform="translate(${x1} ${y1}) rotate(${a.toFixed(1)})"><svg x="0" y="-5" width="${L.toFixed(1)}" height="10" overflow="hidden"><g transform="translate(0 5)"><g class="${cls}" style="--d:${d}px">${c}<circle cx="${-d}" cy="0" r="3"/></g></g></svg></g>`;
}

// ---------- Schaltzeichen (100×60) ----------
const L2 = (a, b) => `<line x1="${a}" y1="30" x2="${b}" y2="30"/>`;
const SYM = {
  widerstand: L2(5, 30) + '<rect x="30" y="20" width="40" height="20" fill="none"/>' + L2(70, 95),
  'widerstand-us': L2(5, 25) + '<path d="M25 30l4-10 8 20 8-20 8 20 8-20 8 20 4-10" fill="none"/>' + L2(75, 95),
  elko: L2(5, 44) + '<line x1="44" y1="15" x2="44" y2="45"/><rect x="52" y="15" width="5" height="30" fill="currentColor"/>' + L2(57, 95) + '<path d="M34 14h6M37 11v6"/>',
  diode: L2(5, 38) + '<path d="M38 16l24 14-24 14z" fill="none"/><line x1="62" y1="16" x2="62" y2="44"/>' + L2(62, 95),
  led: L2(5, 38) + '<path d="M38 16l24 14-24 14z" fill="none"/><line x1="62" y1="16" x2="62" y2="44"/>' + L2(62, 95) + '<path d="M56 10l8-8M64 2h-5M64 2v5M64 14l8-8M72 6h-5M72 6v5"/>',
  transistor: '<circle cx="55" cy="30" r="22" fill="none"/><line x1="45" y1="17" x2="45" y2="43"/>' + L2(5, 45) + '<path d="M45 24l18-12V3M45 36l18 12v9"/><path d="M57 44l6 4-7 1" fill="currentColor"/>',
  masse: '<line x1="50" y1="4" x2="50" y2="30"/><line x1="30" y1="30" x2="70" y2="30"/><line x1="37" y1="38" x2="63" y2="38"/><line x1="44" y1="46" x2="56" y2="46"/>',
  sicherung: L2(5, 30) + '<rect x="30" y="22" width="40" height="16" fill="none"/>' + L2(30, 70) + L2(70, 95),
  relais: '<rect x="10" y="16" width="26" height="28" fill="none"/><line x1="10" y1="44" x2="36" y2="16"/><path d="M23 44v12M23 16V4"/><path d="M50 30h12l20-12" fill="none"/><path d="M82 30h12M50 30H44" /><path d="M36 30h4" stroke-dasharray="3 3"/>',
  lampe: L2(5, 34) + '<circle cx="50" cy="30" r="16" fill="none"/><path d="M39 19l22 22M61 19L39 41"/>' + L2(66, 95),
  batterie: L2(5, 44) + '<line x1="44" y1="12" x2="44" y2="48"/><line x1="54" y1="20" x2="54" y2="40" stroke-width="5"/>' + L2(54, 95),
  schalter: L2(5, 30) + '<circle cx="32" cy="30" r="2.5"/><line x1="32" y1="30" x2="64" y2="16"/><circle cx="68" cy="30" r="2.5"/>' + L2(68, 95)
};
export const symbol = (n, cls = 'sym') => sv('0 0 100 60', `<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${SYM[n] || ''}</g>`, cls);

// ---------- Echte Bauteile (100×60) ----------
const BT = {
  widerstand: widerstandG(30, 30, 40, ['gelb', 'violett', 'rot', 'gold'], 16),
  elko: '<rect x="34" y="6" width="32" height="40" rx="5" fill="#1d4f8f" stroke="#0f3463" stroke-width="1.5"/><rect x="56" y="6" width="7" height="40" fill="#cfd8e3" opacity=".85"/><path d="M58 14h3M58 22h3M58 30h3" stroke="#1d4f8f" stroke-width="2"/><ellipse cx="50" cy="8" rx="16" ry="3" fill="#9fb2c8"/><line x1="42" y1="46" x2="42" y2="58" stroke="var(--sn)" stroke-width="3"/><line x1="58" y1="46" x2="58" y2="56" stroke="var(--sn)" stroke-width="3"/>',
  diode: '<line x1="4" y1="30" x2="96" y2="30" stroke="var(--sn)" stroke-width="3"/><rect x="34" y="22" width="32" height="16" rx="3" fill="#1b1b1b"/><rect x="58" y="22" width="5" height="16" fill="#d6dbe0"/>',
  led: ledG(50, 22, '#ff4a3a').replace('opacity="0"', 'opacity="0"'),
  transistor: '<path d="M34 10 A16 16 0 0 1 66 10 V34 H34 Z" fill="#1b1b1b"/><text x="50" y="26" class="t-s" fill="#ccc" text-anchor="middle">NPN</text><path d="M40 34v24M50 34v24M60 34v24" stroke="var(--sn)" stroke-width="3"/>',
  relais: '<rect x="22" y="8" width="56" height="38" rx="3" fill="#204f9a" stroke="#123266" stroke-width="1.5"/><text x="50" y="31" class="t-s" fill="#e8eef8" text-anchor="middle">12V</text><path d="M30 46v10M42 46v10M58 46v10M70 46v10" stroke="var(--sn)" stroke-width="3"/>'
};
export const bauteil = (n, cls = 'sym') => sv('0 0 100 60', BT[n] || '', cls);

// ---------- Werkzeug (100×60) ----------
const WZ = {
  hebel: '<path d="M10 40 L70 20 L88 22 L72 28 Z" fill="#3a7bd5"/><path d="M10 40 L50 28" stroke="#9cc0f0" stroke-width="2"/>',
  pinzette: '<path d="M8 26 L90 28 M8 34 L90 32" stroke="var(--sn)" stroke-width="5" stroke-linecap="round"/><path d="M8 26 Q2 30 8 34" fill="none" stroke="var(--sn)" stroke-width="5"/>',
  litze: '<circle cx="34" cy="30" r="20" fill="#3c3f44" stroke="var(--sn)" stroke-width="2"/><circle cx="34" cy="30" r="7" fill="#1b1d20"/><path d="M50 22 L92 18 L92 26 L52 30" fill="var(--cu)"/><path d="M58 21l4 7M66 20l4 7M74 19l4 7M82 19l4 7" stroke="#8a4d22" stroke-width="1.2"/>',
  multimeter: '<rect x="30" y="4" width="40" height="52" rx="6" fill="#f2b632" stroke="#b07a10" stroke-width="2"/><rect x="36" y="10" width="28" height="12" rx="2" fill="#bfd6b0"/><circle cx="50" cy="38" r="9" fill="#2b2f33"/><path d="M50 38l5-6" stroke="#fff" stroke-width="2"/>',
  zange: '<path d="M12 22 L46 30 L12 38 Z" fill="var(--sn)"/><path d="M46 30 L90 14 M46 30 L90 46" stroke="#d0312d" stroke-width="8" stroke-linecap="round"/><circle cx="46" cy="30" r="4" fill="#666"/>'
};
export const werkzeug = (n, cls = 'sym') => sv('0 0 100 60', WZ[n] || '', cls);

// ---------- Steckverbinder (100×60) ----------
const ST = {
  stiftleiste: '<rect x="14" y="30" width="72" height="12" fill="#1b1b1b"/>' + [0, 1, 2, 3, 4, 5].map((i) => `<rect x="${20 + i * 11}" y="12" width="4" height="40" fill="#e1c35a"/>`).join(''),
  zif: '<rect x="10" y="26" width="80" height="20" rx="2" fill="#efe9dc"/><rect x="10" y="20" width="80" height="8" rx="2" fill="#5b4632"/><rect x="26" y="4" width="48" height="24" fill="#c98a3c" opacity=".85"/>' + [0, 1, 2, 3, 4, 5, 6].map((i) => `<line x1="${30 + i * 6.5}" y1="4" x2="${30 + i * 6.5}" y2="26" stroke="#f3d18a" stroke-width="2"/>`).join(''),
  hohl: '<rect x="8" y="22" width="44" height="16" rx="5" fill="#1b1b1b"/><rect x="52" y="25" width="34" height="10" fill="var(--sn)"/><circle cx="86" cy="30" r="2" fill="#555"/>',
  klinke: '<rect x="6" y="22" width="38" height="16" rx="4" fill="#1b1b1b"/><path d="M44 26h36l6 4-6 4H44z" fill="var(--sn)"/><path d="M62 26v8M72 26v8" stroke="#1b1b1b" stroke-width="2"/>',
  flachband: '<rect x="20" y="18" width="60" height="22" rx="2" fill="#2b2b2b"/>' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => `<line x1="${24 + i * 5.8}" y1="40" x2="${24 + i * 5.8}" y2="58" stroke="${i ? '#9aa1a8' : '#d0312d'}" stroke-width="3.6"/>`).join('')
};
export const stecker = (n, cls = 'sym') => sv('0 0 100 60', ST[n] || '', cls);

// ---------- Zonen-Motive (100×64) für Platinen und Szenen ----------
const chipM = (x, y, w, h, n = 4) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="#1b1b1b"/>` +
  Array.from({ length: n }, (_, i) => `<rect x="${x + 4 + i * ((w - 8) / (n - 1)) - 1.5}" y="${y - 5}" width="3" height="5" fill="var(--sn)"/><rect x="${x + 4 + i * ((w - 8) / (n - 1)) - 1.5}" y="${y + h}" width="3" height="5" fill="var(--sn)"/>`).join('');
const elkoM = (x, y, r, farbe = '#1d4f8f') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${farbe}" stroke="#0f3463" stroke-width="1.5"/><path d="M${x - r * 0.55} ${y}h${r * 1.1}M${x} ${y - r * 0.55}v${r * 1.1}" stroke="#9fb2c8" stroke-width="1.4"/><path d="M${x + r * 0.5} ${y - r * 0.86} A${r} ${r} 0 0 1 ${x + r * 0.5} ${y + r * 0.86}" fill="#cfd8e3" opacity=".7"/>`;
const MO = {
  netzbuchse: '<rect x="18" y="14" width="40" height="34" rx="4" fill="#2b2b2b"/><rect x="26" y="22" width="5" height="12" fill="#888"/><rect x="45" y="22" width="5" height="12" fill="#888"/><path d="M58 31h30" stroke="#1b1b1b" stroke-width="6"/><path d="M76 20l-6 12h6l-5 12" stroke="#ffd25e" stroke-width="2.5" fill="none"/>',
  netzteil: elkoM(30, 32, 20) + '<rect x="58" y="16" width="30" height="30" rx="3" fill="#5a5f66"/><path d="M62 24h22M62 31h22M62 38h22" stroke="#b9c0c7" stroke-width="2"/>',
  inverter: '<rect x="12" y="18" width="76" height="30" rx="3" fill="#2f6b4f"/><circle cx="34" cy="33" r="10" fill="#b87333"/><circle cx="34" cy="33" r="4" fill="#5b3a1c"/><rect x="56" y="24" width="22" height="18" rx="2" fill="#e8e3d3"/><path d="M60 28h14M60 33h14M60 38h14" stroke="#b87333" stroke-width="1.5"/>',
  logik: chipM(14, 18, 34, 22, 6) + chipM(56, 24, 28, 16, 4) + '<circle cx="76" cy="52" r="4" fill="#cfd5db"/>',
  tasten: [0, 1, 2, 3].map((i) => `<rect x="${12 + i * 20}" y="20" width="16" height="22" rx="3" fill="#e9e6dc" stroke="#9aa1a8"/>`).join('') + '<path d="M10 50h80" stroke="var(--cu)" stroke-width="3"/>',
  batteriefach: '<rect x="12" y="16" width="76" height="34" rx="4" fill="#2b2f33" stroke="var(--sn)"/><rect x="18" y="22" width="30" height="22" rx="3" fill="var(--cu)"/><rect x="52" y="22" width="30" height="22" rx="3" fill="var(--cu)"/><text x="33" y="38" class="t-s" text-anchor="middle" fill="#2b1a0c">+</text><text x="67" y="38" class="t-s" text-anchor="middle" fill="#2b1a0c">+</text>',
  trafo: '<rect x="22" y="12" width="56" height="40" rx="2" fill="#5a5f66"/><rect x="32" y="18" width="14" height="28" fill="#b87333"/><rect x="54" y="18" width="14" height="28" fill="#b87333"/><path d="M32 22h14M32 28h14M32 34h14M32 40h14M54 22h14M54 28h14M54 34h14M54 40h14" stroke="#7a4a21" stroke-width="1"/>',
  ausgang: '<path d="M16 32h20" stroke="var(--cu)" stroke-width="4"/>' + '<path d="M36 22l18 10-18 10z" fill="#1b1b1b"/><line x1="54" y1="22" x2="54" y2="42" stroke="#1b1b1b" stroke-width="3"/>' + elkoM(72, 32, 12),
  stecker: '<rect x="10" y="24" width="44" height="16" rx="5" fill="#1b1b1b"/><rect x="54" y="27" width="32" height="10" fill="var(--sn)"/><text x="32" y="56" class="t-s" text-anchor="middle" fill="var(--silk)">12 V</text>',
  chip: chipM(24, 20, 52, 24, 7),
  widerstaende: widerstandG(28, 22, 44, ['braun', 'schwarz', 'rot', 'gold'], 12) + widerstandG(28, 44, 44, ['gelb', 'violett', 'orange', 'gold'], 12),
  'elko-gewoelbt': '<rect x="30" y="12" width="40" height="40" rx="6" fill="#1d4f8f"/><path d="M30 14 Q50 0 70 14" fill="#9fb2c8" stroke="#6a7f98"/><path d="M40 10l20 2M44 6l12 6" stroke="#4a5d74" stroke-width="1.5"/>',
  kruste: elkoM(50, 32, 18) + '<path d="M26 44 q6 -4 10 2 q6 6 12 0 q8 -6 14 2 q4 6 12 0" fill="none" stroke="#c9b27a" stroke-width="5" opacity=".9"/>',
  ringriss: '<circle cx="50" cy="32" r="18" fill="#c8cfd6"/><circle cx="50" cy="32" r="5" fill="#7d858d"/><circle cx="50" cy="32" r="10" fill="none" stroke="#1b1b1b" stroke-width="1.6" stroke-dasharray="20 4"/>',
  korrosion: '<rect x="20" y="16" width="34" height="34" rx="17" fill="#3a6fb0"/><path d="M54 20 q12 4 18 14 q6 10 14 12" fill="none" stroke="var(--cu)" stroke-width="4"/><circle cx="58" cy="40" r="10" fill="#4fae6b" opacity=".85"/><circle cx="66" cy="30" r="6" fill="#6fd08b" opacity=".8"/><circle cx="48" cy="48" r="6" fill="#4fae6b" opacity=".8"/>',
  schaum: '<rect x="14" y="18" width="72" height="30" rx="4" fill="#7a6a4a"/>' + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<circle cx="${20 + i * 9}" cy="${26 + (i % 3) * 7}" r="${2 + (i % 2)}" fill="#4f4430"/>`).join('') + '<circle cx="30" cy="54" r="3" fill="#7a6a4a"/><circle cx="62" cy="56" r="2" fill="#7a6a4a"/>',
  'kontakte-matt': [0, 1, 2, 3, 4].map((i) => `<rect x="${16 + i * 14}" y="20" width="9" height="28" rx="1" fill="#8f8a7a"/>`).join('') + '<path d="M14 52h72" stroke="#5b5b4f" stroke-width="3"/>',
  teppich: '<rect x="8" y="26" width="84" height="26" rx="3" fill="#8b3a4a"/>' + [0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M${14 + i * 11} 30v18" stroke="#b55a6c" stroke-width="2"/>`).join('') + '<path d="M60 10l-6 10h6l-5 10" stroke="#ffd25e" stroke-width="2" fill="none"/>',
  'esd-matte': '<rect x="8" y="26" width="84" height="26" rx="3" fill="#3d7aa8"/><circle cx="84" cy="34" r="3.5" fill="var(--sn)"/><path d="M84 34 q6 10 0 18" stroke="#1b1b1b" stroke-width="2" fill="none"/>',
  pullover: '<path d="M30 14 l20 -4 20 4 14 18 -10 6 -6 -8 v26 H32 V30 l-6 8 -10 -6z" fill="#b06a2a"/><path d="M34 26h32M34 34h32M34 42h32" stroke="#8a4f1c" stroke-width="2" stroke-dasharray="3 3"/>',
  baumwolle: '<path d="M30 14 l20 -4 20 4 14 18 -10 6 -6 -8 v26 H32 V30 l-6 8 -10 -6z" fill="#e8e3d3"/>',
  tuete: '<path d="M26 14h48l6 40H20z" fill="#e6e1f0" opacity=".9"/><rect x="34" y="28" width="32" height="18" fill="var(--pcb2)"/><path d="M40 10l-4 8M60 10l4 8" stroke="#bbb" stroke-width="3"/><path d="M80 10l-6 10h6l-5 10" stroke="#ffd25e" stroke-width="2" fill="none"/>',
  'esd-beutel': '<path d="M26 12h48v42H26z" fill="#9aa3ad" opacity=".95"/><rect x="34" y="26" width="32" height="18" fill="var(--pcb2)" opacity=".6"/><path d="M26 18h48" stroke="#6a737d" stroke-width="2"/>',
  'finger-pins': chipM(30, 30, 40, 16, 5) + '<path d="M44 8 q6 0 6 8 v18 q0 4 -6 4 q-6 0 -6 -4 V16 q0 -8 6 -8z" fill="#e8b48a"/>',
  'griff-kante': '<rect x="20" y="18" width="60" height="32" fill="var(--pcb2)" stroke="var(--cu)"/>' + chipM(36, 28, 28, 12, 4) + '<path d="M10 22 q-4 10 10 12 h4 v-14z" fill="#e8b48a"/>',
  'ohne-band': '<path d="M30 20 h40 v26 h-40z" fill="#e8b48a" rx="8"/><path d="M34 46 v10 M66 46 v10" stroke="#e8b48a" stroke-width="8"/><text x="50" y="38" class="t-s" text-anchor="middle" fill="#7a3b1c">?</text>',
  armband: '<path d="M30 20 h40 v26 h-40z" fill="#e8b48a"/><rect x="28" y="40" width="44" height="8" rx="3" fill="#2f6bd0"/><path d="M72 44 q14 0 16 14" stroke="#2f6bd0" stroke-width="2.5" fill="none"/>',
  lampe: '<path d="M30 56h40M50 56V30l14-14" stroke="#9aa1a8" stroke-width="4" fill="none"/><path d="M56 8l20 0 4 14-28 0z" fill="#e8e3d3"/><circle cx="66" cy="26" r="6" fill="#fff3b0" opacity=".8"/>',
  schale: '<ellipse cx="50" cy="40" rx="34" ry="12" fill="#5a5f66"/><ellipse cx="50" cy="36" rx="30" ry="9" fill="#8d949b"/><circle cx="40" cy="36" r="3" fill="var(--sn)"/><circle cx="54" cy="34" r="3" fill="var(--sn)"/><circle cx="62" cy="38" r="3" fill="var(--sn)"/>'
};
export const motiv = (n, cls = 'mo') => sv('0 0 100 64', MO[n] || MO.chip, cls);

// ---------- Bilder für Karten ----------
function displayBild(sym) {
  const zeilen = (op = 1, fehl = []) => [0, 1, 2, 3, 4].map((i) => fehl.includes(i) ? '' : `<rect x="${30 + (i % 2) * 6}" y="${26 + i * 12}" width="${110 - (i % 3) * 20}" height="6" rx="1" fill="#1d2a1c" opacity="${op}"/>`).join('');
  const rahmen = '<rect x="10" y="10" width="180" height="90" rx="6" fill="#2b2f33"/>';
  const glas = (f) => `<rect x="20" y="18" width="160" height="74" rx="2" fill="${f}"/>`;
  const S = {
    bruch: rahmen + glas('#9fbf8c') + zeilen(0.8) + '<path d="M60 18 L80 50 L70 92 M80 50 L130 40 L176 60 M80 50 L110 92" stroke="#f4f1e8" stroke-width="2" fill="none"/><ellipse cx="96" cy="58" rx="22" ry="12" fill="#2a3a28" opacity=".8"/>',
    zeilen: rahmen + glas('#9fbf8c') + zeilen(0.9, [1, 3]) + '<rect x="120" y="18" width="4" height="74" fill="#1d2a1c"/>',
    dunkel: rahmen + glas('#1f2a1e') + `<g class="tl-bild" opacity="0">${zeilen(0.6)}</g>`,
    blass: rahmen + glas('#b6cfa6') + zeilen(0.18),
    flackern: rahmen + `<g class="flacker">${glas('#9fbf8c')}${zeilen(0.9)}</g>`,
    rueckseite: '<rect x="10" y="10" width="180" height="90" rx="4" fill="var(--pcb2)" stroke="var(--cu)"/>' + chipM(30, 30, 40, 20, 5) + '<rect x="100" y="28" width="76" height="26" rx="2" fill="#f4f1e8"/><text x="138" y="40" class="t-s" text-anchor="middle" fill="#222">LM-XX320</text><text x="138" y="50" class="t-xs" text-anchor="middle" fill="#444">320 × 240</text><rect x="70" y="84" width="60" height="12" fill="#c98a3c"/>'
  };
  return sv('0 0 200 110', S[sym] || S.dunkel, 'bild');
}
export function bild(b) {
  if (!b) return '';
  switch (b.typ) {
    case 'smd': {
      const sot = b.form === 'sot';
      const teil = sot ? '<rect x="70" y="42" width="60" height="34" rx="3" fill="#1b1b1b"/><rect x="78" y="76" width="10" height="12" fill="var(--sn)"/><rect x="112" y="76" width="10" height="12" fill="var(--sn)"/><rect x="95" y="30" width="10" height="12" fill="var(--sn)"/>'
        : b.code === '' ? '<rect x="58" y="44" width="84" height="30" rx="2" fill="#c9b48a"/><rect x="50" y="44" width="12" height="30" fill="var(--sn)"/><rect x="138" y="44" width="12" height="30" fill="var(--sn)"/>'
          : '<rect x="58" y="44" width="84" height="30" rx="2" fill="#1b1b1b"/><rect x="50" y="44" width="12" height="30" fill="var(--sn)"/><rect x="138" y="44" width="12" height="30" fill="var(--sn)"/>';
      return sv('0 0 200 120', `<circle cx="100" cy="60" r="56" fill="var(--pcb2)" stroke="#c9ced3" stroke-width="6"/>${teil}<text x="100" y="${sot ? 64 : 65}" class="t-code" text-anchor="middle" fill="#f4f1e8">${b.code}</text><path d="M140 100 l30 18" stroke="#c9ced3" stroke-width="10" stroke-linecap="round"/>`, 'bild');
    }
    case 'kerko':
      return sv('0 0 200 110', `<path d="M70 60 a30 26 0 1 1 60 0 a30 26 0 1 1 -60 0z" fill="#d9a53a"/><text x="100" y="66" class="t-code" text-anchor="middle" fill="#3a2a0c">${b.code}</text><path d="M88 84v24M112 84v24" stroke="var(--sn)" stroke-width="4"/>`, 'bild');
    case 'elko':
      return sv('0 0 200 110', `<rect x="70" y="8" width="60" height="80" rx="8" fill="#1d4f8f"/><rect x="112" y="8" width="12" height="80" fill="#cfd8e3" opacity=".85"/><text x="92" y="40" class="t-s" text-anchor="middle" fill="#e8eef8">${b.uf} µF</text><text x="92" y="58" class="t-s" text-anchor="middle" fill="#e8eef8">${b.v} V</text><text x="92" y="76" class="t-xs" text-anchor="middle" fill="#bcd">${b.t} °C</text><path d="M86 88v18M114 88v14" stroke="var(--sn)" stroke-width="4"/>`, 'bild');
    case 'quelle': {
      const Q = {
        mignon: batterieG(100, 55, '1,5 V', 34, 76),
        block: '<rect x="70" y="20" width="60" height="78" rx="6" fill="#2b2f33" stroke="var(--sn)"/><rect x="78" y="10" width="14" height="10" fill="var(--sn)"/><rect x="108" y="10" width="14" height="10" rx="7" fill="var(--sn)"/><text x="100" y="66" class="t-s" text-anchor="middle" fill="var(--silk)">9 V</text>',
        auto: '<rect x="40" y="30" width="120" height="70" rx="6" fill="#2b2f33" stroke="var(--sn)"/><rect x="56" y="18" width="20" height="12" fill="#d0312d"/><rect x="124" y="18" width="20" height="12" fill="#555"/><text x="100" y="72" class="t-s" text-anchor="middle" fill="var(--silk)">12 V</text>',
        steckdose: '<rect x="50" y="10" width="100" height="94" rx="14" fill="#efe9dc" stroke="#bbb"/><circle cx="100" cy="57" r="34" fill="#d8d2c4"/><circle cx="84" cy="57" r="6" fill="#333"/><circle cx="116" cy="57" r="6" fill="#333"/><path d="M162 24l-10 18h10l-8 18" stroke="#d0312d" stroke-width="4" fill="none"/>',
        usb: '<rect x="60" y="40" width="80" height="34" rx="4" fill="var(--sn)"/><rect x="72" y="48" width="56" height="12" fill="#1b1b1b"/><text x="100" y="98" class="t-s" text-anchor="middle" fill="var(--silk)">5 V</text>',
        trafo: MO.trafo.replace(/x="(\d+)"/g, (m, x) => `x="${+x + 50}"`).replace(/y="(\d+)"/g, (m, y) => `y="${+y + 24}"`)
      };
      return sv('0 0 200 110', Q[b.art] || '', 'bild');
    }
    case 'transistor-test':
      return sv('0 0 200 110', `<path d="M70 14 A30 30 0 0 1 130 14 V54 H70 Z" fill="#1b1b1b"/><path d="M80 54v30M100 54v30M120 54v30" stroke="var(--sn)" stroke-width="4"/><text x="80" y="100" class="t-xs" text-anchor="middle" fill="var(--silk)">E</text><text x="100" y="100" class="t-xs" text-anchor="middle" fill="var(--silk)">B</text><text x="120" y="100" class="t-xs" text-anchor="middle" fill="var(--silk)">C</text>
        <g class="t-xs" fill="var(--silk)"><text x="146" y="30">B→E ${b.be}</text><text x="146" y="50">B→C ${b.bc}</text><text x="146" y="70">C↔E ${b.ce}</text></g>`, 'bild');
    case 'chip-aufdruck':
      return sv('0 0 200 110', chipM(40, 24, 120, 58, 8) + `<circle cx="52" cy="36" r="4" fill="#444"/><text x="100" y="52" class="t-code" text-anchor="middle" fill="#cfd5db">${b.z1}</text><text x="100" y="72" class="t-s" text-anchor="middle" fill="#9aa1a8">${b.z2}</text>`, 'bild');
    case 'sicherung': {
      const z = b.zustand;
      const draht = z === 'gut' ? '<path d="M50 55 H150" stroke="#cfd5db" stroke-width="2.5"/>' : z === 'geschmolzen' ? '<path d="M50 55 H92 M108 55 H150" stroke="#cfd5db" stroke-width="2.5"/><circle cx="93" cy="55" r="2.5" fill="#cfd5db"/><circle cx="107" cy="55" r="2.5" fill="#cfd5db"/>' : '<path d="M50 55 H150" stroke="#cfd5db" stroke-width="2.5"/>';
      const glas = z === 'russ' ? 'rgba(30,30,30,.85)' : 'rgba(220,235,245,.25)';
      return sv('0 0 200 110', `<rect x="30" y="38" width="22" height="34" rx="3" fill="var(--sn)"/><rect x="148" y="38" width="22" height="34" rx="3" fill="var(--sn)"/>${draht}<rect x="50" y="40" width="100" height="30" rx="4" fill="${glas}" stroke="#d6e2ea" stroke-width="1.5"/>${b.aufdruck ? `<text x="41" y="96" class="t-xs" fill="var(--silk)">${b.aufdruck.replace('T500mAL250V', 'T 500 mA L 250 V')}</text>` : ''}`, 'bild');
    }
    case 'datenblatt':
      return sv('0 0 200 150', `<rect x="6" y="4" width="188" height="142" rx="4" fill="#f4f1e8"/><text x="14" y="20" class="t-s" fill="#222">XR-5 · Festspannungsregler 5 V</text>
        <text x="14" y="38" class="t-xs" fill="#7a3b1c">Grenzwerte</text><text x="14" y="50" class="t-xs" fill="#333">Eingangsspannung max. 35 V</text><text x="14" y="61" class="t-xs" fill="#333">Ausgangsstrom bis 1 A</text>
        <text x="14" y="79" class="t-xs" fill="#7a3b1c">Pinbelegung</text><text x="14" y="91" class="t-xs" fill="#333">1 Eingang · 2 Masse · 3 Ausgang</text>
        <text x="14" y="109" class="t-xs" fill="#7a3b1c">Beispielschaltung</text>
        <g stroke="#333" stroke-width="1.5" fill="none"><path d="M16 128h40M96 128h40"/><rect x="56" y="118" width="40" height="20"/><path d="M36 128v8M116 128v8"/></g>
        <text x="76" y="132" class="t-xs" text-anchor="middle" fill="#333">XR-5</text><text x="24" y="146" class="t-xs" fill="#333">330 nF</text><text x="106" y="146" class="t-xs" fill="#333">100 nF</text>`, 'bild hoch');
    case 'display':
      return displayBild(b.symptom);
    case 'netzteil': {
      const pol = b.pol === 'plus' ? '<circle cx="150" cy="80" r="9" fill="none" stroke="#333" stroke-width="2"/><circle cx="150" cy="80" r="3" fill="#333"/><text x="134" y="84" class="t-xs" fill="#333">−</text><text x="162" y="84" class="t-xs" fill="#333">+</text>'
        : '<circle cx="150" cy="80" r="9" fill="none" stroke="#333" stroke-width="2"/><circle cx="150" cy="80" r="3" fill="#333"/><text x="134" y="84" class="t-xs" fill="#333">+</text><text x="162" y="84" class="t-xs" fill="#333">−</text>';
      return sv('0 0 200 110', `<rect x="20" y="12" width="164" height="90" rx="8" fill="#2b2f33"/><rect x="30" y="22" width="144" height="70" rx="3" fill="#e8e3d3"/><text x="40" y="44" class="t-s" fill="#222">AUSGANG</text><text x="40" y="64" class="t-s" fill="#222">${b.v} ${b.art === 'AC' ? '∿' : '⎓'} ${b.art}</text><text x="40" y="84" class="t-s" fill="#222">${b.a}</text>${pol}`, 'bild');
    }
    case 'folie':
      return sv('0 0 200 110', `<rect x="30" y="20" width="140" height="70" rx="3" fill="#c98a3c" opacity=".9"/>` + Array.from({ length: b.pole }, (_, i) => `<rect x="${40 + i * 10.4}" y="20" width="5" height="22" fill="#f3d18a"/>`).join('') + '<path d="M40 60 H160" stroke="#8a5a26" stroke-width="1" stroke-dasharray="4 4"/>', 'bild');
    case 'check': {
      const C = {
        schraube: '<rect x="10" y="10" width="180" height="90" rx="4" fill="var(--pcb2)"/>' + chipM(30, 30, 40, 20, 5) + '<g transform="translate(130 64) rotate(30)"><rect x="-14" y="-3" width="24" height="6" fill="var(--sn)"/><rect x="10" y="-6" width="6" height="12" rx="1" fill="#d6dbe0"/></g>',
        kabel: '<rect x="10" y="10" width="180" height="90" rx="4" fill="#5a5f66"/><circle cx="150" cy="40" r="8" fill="#2b2f33"/><path d="M20 80 C80 70 110 40 170 40" stroke="#d0312d" stroke-width="5" fill="none"/>',
        folie: '<rect x="10" y="10" width="180" height="90" rx="4" fill="#5a5f66"/><rect x="40" y="30" width="80" height="50" fill="var(--pcb2)"/><rect x="128" y="22" width="56" height="64" rx="2" fill="#f4f1e8" opacity=".85" transform="rotate(8 156 54)"/>',
        stecker: '<rect x="10" y="10" width="180" height="90" rx="4" fill="var(--pcb2)"/><rect x="60" y="56" width="80" height="18" fill="#efe9dc"/><rect x="60" y="40" width="80" height="16" fill="#5b4632" transform="rotate(-30 60 56)"/><rect x="76" y="12" width="48" height="50" fill="#c98a3c" opacity=".85" transform="rotate(10 100 40)"/>'
      };
      return sv('0 0 200 110', C[b.art] || '', 'bild');
    }
    default: return '';
  }
}

// ---------- Abzeichen (Chip-Form, ohne Emoji) ----------
const AZ = {
  A: '<path d="M-10 8 L0 -12 L10 8 M-6 0 H6"/>', B: '<path d="M-7 -11 V11 H3 a5.5 5.5 0 0 0 0 -11 H-7 M-7 0 H2 a5.5 5.5 0 0 0 0 -11 H-7"/>',
  C: '<path d="M9 -8 A12 12 0 1 0 9 8"/>', D: '<path d="M-8 -11 V11 H0 a11 11 0 0 0 0 -22 Z"/>', E: '<path d="M8 -11 H-7 V11 H8 M-7 0 H5"/>',
  sicher: I.sicher.replace(/M12 3l8 3/, 'M12 3l8 3'), ring: '<rect x="-12" y="-5" width="24" height="10" rx="5"/><path d="M-6 -5v10M-1 -5v10M5 -5v10"/>',
  mess: '<rect x="-8" y="-11" width="16" height="22" rx="3"/><rect x="-5" y="-8" width="10" height="5"/><circle cx="0" cy="4" r="3"/>',
  loet: '<path d="M-11 10 L5 -6 M3 -8 l5 -5 l3 3 l-5 5z"/><circle cx="-8" cy="11" r="2"/>', jagd: '<circle cx="-2" cy="-2" r="7"/><path d="M3 3l8 8"/>',
  stern: '<path d="M0 -11l3.2 6.6 7.2 1-5.2 5.1 1.2 7.2L0 5.5l-6.4 3.4 1.2-7.2-5.2-5.1 7.2-1z"/>', alle: '<path d="M-10 0l6 6 14-14"/>'
};
export function abzeichen(sym, farbe, an = true) {
  const pins = [-14, -5, 4, 13].map((p) => `<rect x="${p - 2}" y="-30" width="4" height="6"/><rect x="${p - 2}" y="24" width="4" height="6"/><rect x="-30" y="${p - 2}" width="6" height="4"/><rect x="24" y="${p - 2}" width="6" height="4"/>`).join('');
  const inner = AZ[sym] || AZ.stern;
  const isIcon = sym === 'sicher';
  return sv('-32 -32 64 64', `<g class="az ${an ? 'an' : 'aus'}"><g fill="var(--sn)">${pins}</g><rect x="-24" y="-24" width="48" height="48" rx="7" fill="${an ? farbe : '#2a3a33'}" stroke="${an ? 'var(--cu2)' : '#45574e'}" stroke-width="2"/>
    <circle cx="-16" cy="-16" r="2.5" fill="${an ? '#0008' : '#0004'}"/>
    <g fill="none" stroke="${an ? '#fff' : '#6c7e75'}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" ${isIcon ? 'transform="translate(-12 -12)"' : ''}>${inner}</g></g>`, 'abz');
}
