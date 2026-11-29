// Nachgebaut – selbst gezeichnete Illustrationen (SVG, keine Fotos, keine Logos, neutrale Verpackung).
// bild(motiv, {gross, anim, label}) liefert einen SVG-Text. Burger werden als Querschnitt in Schichten gezeichnet.
// Animation (nur in der Rezept-Ansicht): Schichten fallen nacheinander herab – rein über CSS (transform/opacity, Klasse .lay).

const F = {
  brot: '#d48a43', brotHell: '#f0c98a', brotDunkel: '#b96f2e', sesam: '#fff1d2',
  patty: '#6b3a24', pattyDunkel: '#4a2617', kaese: '#f2b33d', salat: '#7db548', salatDunkel: '#5a9332',
  tomate: '#d9483b', tomateHell: '#f08a78', gurke: '#7f9c3f', gurkeHell: '#c8d98c', zwiebel: '#f6f1e2',
  ketchup: '#c7372f', senf: '#e2b12c', panade: '#d99a4a', panadeDunkel: '#b4732c', speck: '#b4503a', speckHell: '#eaa58c',
  eiweiss: '#fffdf4', eigelb: '#f6b833', becher: 'rgba(255,255,255,.38)', rand: '#cdbfae', eis: '#fbf6ea', eisRand: '#e6dac4',
};

// kleiner Zufall mit festem Startwert: gleiches Motiv = gleiches Bild
function zufall(saat) {
  let s = 0;
  for (const c of String(saat)) s = (s * 31 + c.charCodeAt(0)) >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
const r1 = (x) => Math.round(x * 10) / 10;

// ---------- Burger-Schichten ----------
// jede Schicht: [Höhe, Zeichner(x0, y, w, z)] – y = Oberkante der Schicht
const SCHICHT = {
  bu: [22, (x, y, w) => `<path d="M${x} ${y + 3}h${w}v${8}c0 9-6 ${11}-16 ${11}H${x + 16}c-10 0-16-2-16-11z" fill="${F.brot}"/><rect x="${x}" y="${y}" width="${w}" height="6" rx="3" fill="${F.brotHell}"/>`],
  mu: [16, (x, y, w, z) => `<rect x="${x + 4}" y="${y}" width="${w - 8}" height="16" rx="7" fill="#ead0a0"/><rect x="${x + 4}" y="${y}" width="${w - 8}" height="5" rx="2.5" fill="#f6e4c2"/>${punkte(z, x + 10, y + 9, w - 20, 5, 9, '#fff6e2', 1.2)}`],
  mut: [20, (x, y, w, z) => `<path d="M${x + 4} ${y + 20}c0-14 10-20 ${w / 2 - 4}-20s${w / 2 - 4} 6 ${w / 2 - 4} 20z" fill="#e3c28c"/><rect x="${x + 4}" y="${y + 15}" width="${w - 8}" height="5" rx="2.5" fill="#f6e4c2"/>${punkte(z, x + 18, y + 4, w - 36, 9, 10, '#fff6e2', 1.2)}`],
  bt: [44, (x, y, w) => kuppel(x, y, w, 44, false)],
  bts: [46, (x, y, w, z) => kuppel(x, y, w, 46, true, z)],
  bm: [16, (x, y, w) => `<rect x="${x}" y="${y}" width="${w}" height="16" rx="6" fill="${F.brot}"/><rect x="${x}" y="${y}" width="${w}" height="5" rx="2.5" fill="${F.brotHell}"/><rect x="${x}" y="${y + 11}" width="${w}" height="5" rx="2.5" fill="${F.brotHell}"/>`],
  pa: [13, (x, y, w, z) => patty(x - 4, y, w + 8, 13, z)],
  pad: [20, (x, y, w, z) => patty(x - 5, y, w + 10, 20, z)],
  ch: [5, (x, y, w) => `<path d="M${x - 6} ${y}h${w + 12}v5h-${w * 0.22}l-6 9-6-9H${x + w * 0.3}l-5 7-5-7H${x - 6}z" fill="${F.kaese}"/>`],
  chh: [5, (x, y, w) => `<path d="M${x + 6} ${y}h${w * 0.55}v5l-6 8-6-8H${x + 6}z" fill="${F.kaese}"/>`],
  ke: [4, (x, y, w, z) => tupfen(z, x + 14, y + 2, w - 28, [F.ketchup, F.senf], 7, 3.2, 2)],
  sp: [5, (x, y, w, z) => welle(x + 4, y, w - 8, 5, '#ee9a6a') + punkte(z, x + 12, y + 2, w - 24, 1, 8, F.gurke, 1.4)],
  sc: [4, (x, y, w) => welle(x + 8, y, w - 16, 4, '#d8432f', 0.85)],
  my: [5, (x, y, w) => welle(x + 4, y, w - 8, 5, '#fbf3dc', 1, '#e6d7b2')],
  tar: [6, (x, y, w, z) => welle(x + 6, y, w - 12, 6, '#f4efdc', 1, '#e1d7b8') + punkte(z, x + 14, y + 2, w - 28, 2, 9, '#6c9a3c', 1.3)],
  rs: [4, (x, y, w, z) => tupfen(z, x + 20, y + 2, w - 40, ['#7a3220'], 5, 3, 1.8)],
  gu: [5, (x, y, w) => [0.2, 0.45, 0.7].map((f) => `<ellipse cx="${r1(x + w * f + 6)}" cy="${y + 2.5}" rx="13" ry="3" fill="${F.gurke}"/><ellipse cx="${r1(x + w * f + 6)}" cy="${y + 2.3}" rx="9" ry="1.8" fill="${F.gurkeHell}"/>`).join('')],
  zw: [4, (x, y, w, z) => punkte(z, x + 12, y + 1, w - 24, 2.5, 14, F.zwiebel, 2.2, '#ddd2b4')],
  zr: [5, (x, y, w) => [0.25, 0.5, 0.75].map((f) => `<ellipse cx="${r1(x + w * f)}" cy="${y + 2.5}" rx="15" ry="2.6" fill="none" stroke="${F.zwiebel}" stroke-width="2.2"/>`).join('')],
  sa: [8, (x, y, w) => zacken(x - 2, y, w + 4, 8, F.salat, F.salatDunkel)],
  sal: [9, (x, y, w) => zacken(x - 8, y, w + 16, 9, F.salat, F.salatDunkel, true)],
  to: [7, (x, y, w) => `<rect x="${x + 6}" y="${y}" width="${w / 2 - 8}" height="7" rx="3.5" fill="${F.tomate}"/><rect x="${x + w / 2 + 2}" y="${y}" width="${w / 2 - 8}" height="7" rx="3.5" fill="${F.tomate}"/><rect x="${x + 12}" y="${y + 2}" width="${w / 2 - 20}" height="3" rx="1.5" fill="${F.tomateHell}"/><rect x="${x + w / 2 + 8}" y="${y + 2}" width="${w / 2 - 20}" height="3" rx="1.5" fill="${F.tomateHell}"/>`],
  ba: [7, (x, y, w) => [0, 1].map((i) => `<path d="M${x + 2 + i * (w / 2)} ${y + 4}q${w / 8} -6 ${w / 4} 0t${w / 4 - 4} 0" fill="none" stroke="${F.speck}" stroke-width="6" stroke-linecap="round"/><path d="M${x + 2 + i * (w / 2)} ${y + 4}q${w / 8} -6 ${w / 4} 0t${w / 4 - 4} 0" fill="none" stroke="${F.speckHell}" stroke-width="1.6" stroke-linecap="round"/>`).join('')],
  hh: [18, (x, y, w, z) => panade(x - 6, y, w + 12, 18, z)],
  hhl: [16, (x, y, w, z) => panade(x - 16, y, w + 32, 16, z)],
  fi: [16, (x, y, w, z) => `<rect x="${x + 14}" y="${y}" width="${w - 28}" height="16" rx="3" fill="#e6b465"/>${punkte(z, x + 18, y + 3, w - 36, 10, 18, '#c48a3c', 1.2)}`],
  veg: [16, (x, y, w, z) => `<rect x="${x - 4}" y="${y}" width="${w + 8}" height="16" rx="8" fill="#c98b3c"/>${punkte(z, x + 4, y + 4, w - 8, 8, 10, '#76ad48', 2.2)}${punkte(z, x + 4, y + 4, w - 8, 8, 7, '#f2cf4a', 2)}`],
  ei: [10, (x, y, w) => `<ellipse cx="${x + w / 2}" cy="${y + 5}" rx="${w / 2 - 12}" ry="6" fill="${F.eiweiss}" stroke="#eee3c8"/><ellipse cx="${x + w / 2}" cy="${y + 4.5}" rx="${w / 5}" ry="3.6" fill="${F.eigelb}"/>`],
  wu: [12, (x, y, w, z) => `<rect x="${x + 4}" y="${y}" width="${w - 8}" height="12" rx="6" fill="#8a4b2d"/>${punkte(z, x + 12, y + 3, w - 24, 6, 10, '#5f301b', 1.4)}`],
};
const SCHICHT_NAME = {
  bu: 'Brötchen unten', mu: 'Muffin-Brötchen unten', mut: 'Muffin-Brötchen oben', bt: 'Brötchen oben', bts: 'Sesam-Brötchen oben', bm: 'Mittelbrot',
  pa: 'Patty', pad: 'dickes Patty', ch: 'Käse', chh: 'halbe Käsescheibe', ke: 'Ketchup und Senf', sp: 'Spezialsauce', sc: 'Chilisauce', my: 'Mayonnaise',
  tar: 'Sauce Tartare', rs: 'Rauchsauce', gu: 'Gurke', zw: 'Zwiebelwürfel', zr: 'Zwiebelringe', sa: 'Salatstreifen', sal: 'Salatblatt', to: 'Tomate',
  ba: 'Bacon', hh: 'paniertes Hähnchen', hhl: 'langes paniertes Hähnchen', fi: 'Fischfilet in Panade', veg: 'paniertes Gemüse-Patty', ei: 'rundes Ei', wu: 'Wurst-Patty',
};
export const schichtenText = (m) => (m && m.t === 'burger' ? m.l.slice().reverse().map((k) => SCHICHT_NAME[k] || k) : []);

function kuppel(x, y, w, h, sesam, z) {
  let s = `<path d="M${x} ${y + h}c0-${h * 0.75} ${w * 0.18}-${h} ${w / 2}-${h}s${w / 2} ${h * 0.25} ${w / 2} ${h}z" fill="${F.brot}"/>`;
  s += `<rect x="${x}" y="${y + h - 6}" width="${w}" height="6" rx="3" fill="${F.brotHell}"/>`;
  s += `<path d="M${x + w * 0.2} ${y + h * 0.42}c${w * 0.08}-${h * 0.25} ${w * 0.22}-${h * 0.3} ${w * 0.3}-${h * 0.3}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/>`;
  if (sesam) {
    const r = zufall(z + 's');
    for (let i = 0; i < 14; i++) {
      const fx = 0.14 + r() * 0.72, t = Math.abs(fx - 0.5) * 2;
      const yy = y + 8 + t * t * h * 0.55 + r() * 8;
      s += `<ellipse cx="${r1(x + fx * w)}" cy="${r1(yy)}" rx="2.6" ry="1.4" transform="rotate(${Math.round(r() * 60 - 30)} ${r1(x + fx * w)} ${r1(yy)})" fill="${F.sesam}"/>`;
    }
  }
  return s;
}
function patty(x, y, w, h, z) {
  const r = zufall(z + 'p');
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2.2}" fill="${F.patty}"/>`;
  for (let i = 0; i < 12; i++) s += `<circle cx="${r1(x + 8 + r() * (w - 16))}" cy="${r1(y + 3 + r() * (h - 6))}" r="${r1(1 + r() * 1.4)}" fill="${F.pattyDunkel}"/>`;
  return s + `<rect x="${x + 6}" y="${y + 1.5}" width="${w - 12}" height="2" rx="1" fill="#8a5134" opacity=".7"/>`;
}
function panade(x, y, w, h, z) {
  const r = zufall(z + 'h');
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${F.panade}"/>`;
  for (let i = 0; i < 22; i++) s += `<circle cx="${r1(x + 6 + r() * (w - 12))}" cy="${r1(y + 3 + r() * (h - 6))}" r="${r1(0.8 + r() * 1.2)}" fill="${F.panadeDunkel}"/>`;
  return s;
}
function punkte(z, x, y, w, h, n, farbe, rad, rand) {
  const r = zufall(z + farbe + n);
  let s = '';
  for (let i = 0; i < n; i++) s += `<${rand ? 'rect' : 'circle'} ${rand ? `x="${r1(x + r() * w)}" y="${r1(y + r() * h)}" width="${rad * 1.6}" height="${rad * 1.6}" rx=".6"` : `cx="${r1(x + r() * w)}" cy="${r1(y + r() * h)}" r="${rad}"`} fill="${farbe}"${rand ? ` stroke="${rand}" stroke-width=".6"` : ''}/>`;
  return s;
}
function tupfen(z, x, y, w, farben, n, rx, ry) {
  const r = zufall(z + 't' + n);
  let s = '';
  for (let i = 0; i < n; i++) s += `<ellipse cx="${r1(x + (i + 0.5) * (w / n) + (r() - 0.5) * 6)}" cy="${y}" rx="${rx + r() * 2}" ry="${ry}" fill="${farben[i % farben.length]}"/>`;
  return s;
}
function welle(x, y, w, h, farbe, op = 1, rand) {
  const n = 8, d = w / n;
  let p = `M${x} ${y + h}V${y + h / 2}`;
  for (let i = 0; i < n; i++) p += `q${d / 2} ${i % 2 ? h : -h / 2} ${d} 0`;
  p += `V${y + h}z`;
  return `<path d="${p}" fill="${farbe}" opacity="${op}"${rand ? ` stroke="${rand}" stroke-width=".8"` : ''}/>`;
}
function zacken(x, y, w, h, farbe, dunkel, blatt) {
  const n = blatt ? 9 : 14, d = w / n;
  let p = `M${x} ${y + h}`;
  for (let i = 0; i < n; i++) p += blatt ? `q${d / 2} -${h * 1.4} ${d} 0` : `l${d / 2} -${h}l${d / 2} ${h}`;
  p += 'z';
  return `<path d="${p}" fill="${farbe}"/><path d="M${x + 4} ${y + h - 1.5}h${w - 8}" stroke="${dunkel}" stroke-width="2" stroke-linecap="round"/>`;
}

function burger(m, o) {
  const z = o.saat || 'b';
  const w = m.gross ? 188 : m.flach ? 150 : 172;
  const x = 120 - w / 2;
  const lagen = m.l.map((k) => SCHICHT[k]).filter(Boolean);
  const abstand = o.gross ? 2.5 : 0;
  const hoehe = lagen.reduce((s, [h]) => s + h, 0) + abstand * (lagen.length - 1);
  const skala = Math.min(1.3, 148 / hoehe, 224 / (w + 16));
  let y = 166;
  let s = '';
  m.l.forEach((k, i) => {
    const def = SCHICHT[k];
    if (!def) return;
    const [h, zeichne] = def;
    y -= h;
    s += `<g class="lay" style="--i:${i}">${zeichne(x, y, w, z + i)}</g>`;
    y -= abstand;
  });
  // Stapel unten bei y=166; nach dem Skalieren so verschieben, dass er mittig steht (Unterkante bei ~ 92 + halbe Höhe)
  const unten = Math.min(168, 92 + (hoehe * skala) / 2);
  const ty = r1(unten - 166 * skala);
  return `<ellipse cx="120" cy="${r1(unten + 4)}" rx="${r1((w / 2 + 6) * skala)}" ry="6" fill="#000" opacity=".1"/><g transform="translate(${r1(120 - 120 * skala)} ${ty}) scale(${r1(skala * 1000) / 1000})">${s}</g>`;
}

// ---------- weitere Vorlagen ----------
function becher(m, o) {
  const z = o.saat || 'e';
  let s = `<ellipse cx="120" cy="170" rx="62" ry="6" fill="#000" opacity=".1"/>`;
  s += `<path d="M58 78h124l-14 88H72z" fill="${F.eis}"/>`;
  s += `<path d="M66 60c0-14 14-18 22-18 2-14 18-20 32-20s30 6 32 20c8 0 22 4 22 18 0 10-8 18-18 18H84c-10 0-18-8-18-18z" fill="${F.eis}" stroke="${F.eisRand}" stroke-width="1.5"/>`;
  s += `<path d="M84 52c10 6 26 8 36 2s22-4 32 2" fill="none" stroke="${F.eisRand}" stroke-width="2" stroke-linecap="round"/>`;
  if (m.sauce) {
    s += `<path d="M72 64c6 8 2 20 8 24s6-12 12-12 4 18 12 18 6-14 14-14 6 12 14 12 6-16 12-16 4 12 10 10 4-10 8-14c-8-10-24-6-34-10s-24-6-34 0-20 2-22 2z" fill="${m.sauce}"/>`;
    s += `<path d="M64 140c20 6 40 6 56 4s36-4 52-8l-2 14c-14 4-34 8-52 8s-38-2-52-6z" fill="${m.sauce}" opacity=".85"/>`;
  }
  if (m.stueck) {
    const r = zufall(z);
    for (let i = 0; i < 26; i++) {
      const cx = 74 + r() * 92, cy = 50 + r() * 108;
      s += `<rect x="${r1(cx)}" y="${r1(cy)}" width="${r1(4 + r() * 5)}" height="${r1(3 + r() * 4)}" rx="1.5" transform="rotate(${Math.round(r() * 90)} ${r1(cx)} ${r1(cy)})" fill="${m.stueck[i % m.stueck.length]}"/>`;
    }
  }
  s += `<path d="M58 78h124l-14 88H72z" fill="${F.becher}" stroke="${F.rand}" stroke-width="2"/>`;
  s += `<path d="M150 12l-22 120" stroke="#e9e2d2" stroke-width="7" stroke-linecap="round"/><path d="M150 12l-22 120" stroke="#cbbfa9" stroke-width="1.2" stroke-linecap="round"/>`;
  return s;
}
function tuete() {
  let s = `<ellipse cx="120" cy="172" rx="30" ry="5" fill="#000" opacity=".1"/>`;
  s += `<path d="M84 92h72l-36 78z" fill="#d9a15b"/>`;
  for (let i = 0; i < 6; i++) s += `<path d="M${88 + i * 12} 92l${16 - i * 3} ${32 + i * 7}" stroke="#b87d3a" stroke-width="1.6"/><path d="M${152 - i * 12} 92l-${16 - i * 3} ${32 + i * 7}" stroke="#b87d3a" stroke-width="1.6"/>`;
  s += `<path d="M80 92c0-10 8-16 16-16h48c8 0 16 6 16 16z" fill="${F.eis}" stroke="${F.eisRand}" stroke-width="1.5"/>`;
  s += `<path d="M88 78c0-10 8-16 16-16h32c8 0 16 6 16 16z" fill="${F.eis}" stroke="${F.eisRand}" stroke-width="1.5"/>`;
  s += `<path d="M96 64c0-10 8-14 14-14h20c6 0 14 4 14 14z" fill="${F.eis}" stroke="${F.eisRand}" stroke-width="1.5"/>`;
  s += `<path d="M106 50c0-12 10-16 16-30 4 12 12 18 12 30z" fill="${F.eis}" stroke="${F.eisRand}" stroke-width="1.5"/>`;
  return s;
}
function shake(m) {
  let s = `<ellipse cx="120" cy="172" rx="50" ry="6" fill="#000" opacity=".1"/>`;
  s += `<path d="M64 56h112l-12 112H76z" fill="${m.c}"/>`;
  s += `<path d="M64 56h112l-12 112H76z" fill="#fff" opacity=".18"/>`;
  s += `<rect x="116" y="6" width="12" height="80" rx="3" fill="#f4efe6"/><rect x="116" y="6" width="12" height="80" rx="3" fill="none" stroke="#cdbfae"/><path d="M116 22h12M116 40h12M116 58h12" stroke="#c4473b" stroke-width="5"/>`;
  s += `<path d="M58 46h124v12H58z" fill="#efe9dd" stroke="#cdbfae" stroke-width="1.5"/><path d="M60 46c4-10 30-14 60-14s56 4 60 14z" fill="#f7f3ec" stroke="#cdbfae" stroke-width="1.5"/>`;
  s += `<path d="M74 70l6 88" stroke="#fff" stroke-opacity=".45" stroke-width="6" stroke-linecap="round"/>`;
  if (m.x === 'erdbeere') s += `<path d="M178 140c10 0 16 8 12 20-3 9-10 14-12 14s-9-5-12-14c-4-12 2-20 12-20z" fill="#e0384a"/><path d="M170 140l8 4 8-4-4-5-4 3-4-3z" fill="#5a9332"/>` + [0, 1, 2, 3, 4].map((i) => `<circle cx="${172 + (i % 3) * 6}" cy="${150 + Math.floor(i / 3) * 8}" r=".9" fill="#ffe3a8"/>`).join('');
  return s;
}
function kalt(m, o) {
  const z = o.saat || 'k';
  const r = zufall(z);
  let s = `<ellipse cx="120" cy="172" rx="50" ry="6" fill="#000" opacity=".1"/>`;
  s += `<path d="M64 54h112l-12 114H76z" fill="${m.c}" opacity=".88"/>`;
  if (m.wolke) s += `<path d="M78 100c10-8 22 4 32-2s20-10 30-2 18 4 24 0l-4 40c-10 6-22 2-30 6s-24 6-34 0-14-4-16-4z" fill="#f4eadb" opacity=".9"/>`;
  for (let i = 0; i < 5; i++) {
    const cx = 80 + r() * 66, cy = 64 + r() * 70;
    s += `<rect x="${r1(cx)}" y="${r1(cy)}" width="20" height="20" rx="5" transform="rotate(${Math.round(r() * 40 - 20)} ${r1(cx + 10)} ${r1(cy + 10)})" fill="#fff" opacity=".45" stroke="#fff" stroke-opacity=".7"/>`;
  }
  if (m.blasen) for (let i = 0; i < 18; i++) s += `<circle cx="${r1(80 + r() * 80)}" cy="${r1(70 + r() * 92)}" r="${r1(1 + r() * 1.8)}" fill="none" stroke="#fff" stroke-opacity=".7"/>`;
  if (m.x === 'drachenfrucht') s += `<circle cx="96" cy="120" r="18" fill="#e2549b"/><circle cx="96" cy="120" r="14" fill="#fbf6f4"/>` + Array.from({ length: 12 }, () => `<circle cx="${r1(86 + r() * 20)}" cy="${r1(110 + r() * 20)}" r="1" fill="#222"/>`).join('') + `<circle cx="146" cy="92" r="13" fill="#f2d24a" opacity=".9"/><path d="M146 80v24M134 92h24" stroke="#fff4b8" stroke-width="1.5"/>`;
  if (m.x === 'kirsche') s += `<circle cx="104" cy="132" r="9" fill="#7d0f22"/><circle cx="120" cy="136" r="9" fill="#8f1428"/><path d="M104 123c4-12 10-18 18-22M120 127c0-10 2-18 2-26" stroke="#5a9332" stroke-width="2" fill="none"/>`;
  if (m.x === 'blatt') s += [0, 60, 120, 180, 240, 300].map((a) => `<ellipse cx="120" cy="104" rx="5" ry="15" transform="rotate(${a} 120 118)" fill="#2f7d2c" opacity=".85"/>`).join('');
  if (m.x === 'melone') s += `<path d="M84 140a26 26 0 0 0 44 0z" fill="#3f8f3a"/><path d="M88 140a22 22 0 0 0 36 0z" fill="#f05a5a"/><circle cx="100" cy="145" r="1.4" fill="#222"/><circle cx="110" cy="148" r="1.4" fill="#222"/><path d="M140 118c8 0 13 6 10 15-2 6-7 10-10 10s-8-4-10-10c-3-9 2-15 10-15z" fill="#e0384a"/>`;
  if (m.sahne) s += `<path d="M66 54c0-14 12-18 22-16 4-12 18-16 32-16s28 4 32 16c10-2 22 2 22 16z" fill="#fffaf0" stroke="#eadfca" stroke-width="1.5"/><path d="M84 44c10-6 22 4 36-2s24 2 34 2" stroke="#b86b2a" stroke-width="2.4" fill="none"/>`;
  s += `<path d="M64 54h112l-12 114H76z" fill="${F.becher}" stroke="${F.rand}" stroke-width="2"/>`;
  if (m.frost) for (let i = 0; i < 26; i++) s += `<circle cx="${r1(70 + r() * 100)}" cy="${r1(60 + r() * 104)}" r="${r1(0.8 + r() * 1.2)}" fill="#fff" opacity=".8"/>`;
  if (!m.sahne) s += `<rect x="60" y="46" width="120" height="10" rx="4" fill="#f4f1ea" opacity=".9" stroke="#cdbfae"/>`;
  s += `<path d="M${m.dick ? 128 : 132} 8l-10 120" stroke="#f4efe6" stroke-width="${m.dick ? 12 : 9}" stroke-linecap="round"/><path d="M${m.dick ? 128 : 132} 8l-10 120" stroke="#cdbfae" stroke-width="1"/>`;
  s += `<path d="M74 66l7 90" stroke="#fff" stroke-opacity=".4" stroke-width="5" stroke-linecap="round"/>`;
  return s;
}
function tasse(m) {
  const k = m.klein ? 0.85 : 1;
  const T = (v) => r1(v * k + 120 * (1 - k));
  let s = `<ellipse cx="120" cy="164" rx="${82 * k}" ry="${12 * k}" fill="#efe9dd" stroke="#d8cdb9" stroke-width="1.5"/><ellipse cx="120" cy="162" rx="${50 * k}" ry="${6 * k}" fill="#e3dccd"/>`;
  s += `<path d="M${T(176)} ${100}c22 0 26 30 2 36" fill="none" stroke="#f7f3ec" stroke-width="10"/><path d="M${T(176)} 100c22 0 26 30 2 36" fill="none" stroke="#d8cdb9" stroke-width="1.5"/>`;
  s += `<path d="M${T(62)} 88h${116 * k}c0 40-18 72-${58 * k} 72s-${58 * k}-32-${58 * k}-72z" fill="#f7f3ec" stroke="#d8cdb9" stroke-width="1.5"/>`;
  s += `<ellipse cx="120" cy="88" rx="${58 * k}" ry="${11 * k}" fill="#c99566"/><ellipse cx="120" cy="88" rx="${50 * k}" ry="${8 * k}" fill="#efe2cc"/>`;
  if (m.schaum === 'hoch') s += `<path d="M${T(68)} 88c0-22 22-30 52-30s52 8 52 30z" fill="#fbf5ea" stroke="#e8dcc6" stroke-width="1.5"/><path d="M94 70c10-4 20-4 30 0" stroke="#e2d3b8" stroke-width="2" fill="none"/>`;
  if (m.schaum === 'herz') s += `<path d="M120 94c-12-8-16-14-10-18 4-3 8-1 10 3 2-4 6-6 10-3 6 4 2 10-10 18z" fill="#c99566"/>`;
  if (m.schaum === 'stern') s += `<path d="M120 80l3 6 7 1-5 4 1 7-6-3-6 3 1-7-5-4 7-1z" fill="#9a5b2c" opacity=".85"/>`;
  if (m.zimt) s += `<rect x="168" y="146" width="44" height="7" rx="3.5" transform="rotate(-12 190 150)" fill="#9a5b2c"/><path d="M40 150l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#7a4a24"/>`;
  return s;
}
function glas() {
  let s = `<ellipse cx="120" cy="172" rx="40" ry="5" fill="#000" opacity=".1"/>`;
  s += `<path d="M86 30h68l-6 138H92z" fill="#f4efe4"/>`;
  s += `<path d="M88 86h64l-1 26H89z" fill="#8b5a3c"/><path d="M88 86h64l-.4 8H88.4z" fill="#a06a45"/><path d="M89 112h62l-.3 6H89.3z" fill="#c9a07c"/>`;
  s += `<path d="M86 30h68l-1 30H87z" fill="#fffaf0"/>`;
  s += `<path d="M86 30h68l-6 138H92z" fill="${F.becher}" stroke="${F.rand}" stroke-width="2"/><path d="M96 40l4 118" stroke="#fff" stroke-opacity=".5" stroke-width="4" stroke-linecap="round"/>`;
  s += `<path d="M170 20v148" stroke="#d8cdb9" stroke-width="4" stroke-linecap="round"/><ellipse cx="170" cy="168" rx="6" ry="3" fill="#d8cdb9"/>`;
  return s;
}
function pommes(m, o) {
  const r = zufall(o.saat || 'f');
  let s = `<ellipse cx="120" cy="172" rx="64" ry="6" fill="#000" opacity=".1"/>`;
  let st = '';
  for (let i = 0; i < 16; i++) {
    const x = 70 + i * 6.4 + r() * 3, h = 70 + r() * 40, a = (r() - 0.5) * 16;
    st += `<rect x="${r1(x)}" y="${r1(116 - h)}" width="9" height="${r1(h + 20)}" rx="2" transform="rotate(${r1(a)} ${r1(x + 4)} 130)" fill="${i % 3 ? '#f2c14e' : '#e6a93a'}" stroke="#cf8f2a" stroke-width=".6"/>`;
  }
  s += st;
  // neutrales Körbchen mit Backpapier (keine Ketten-Verpackung)
  s += `<path d="M58 110l12 60h100l12-60z" fill="#b9864a"/>`;
  for (let i = 0; i < 4; i++) s += `<path d="M${61 + i * 1.6} ${122 + i * 13}h${118 - i * 3.2}" stroke="#8f6232" stroke-width="2"/>`;
  for (let i = 0; i < 9; i++) s += `<path d="M${72 + i * 12} 112l${i < 4 ? 2 : i > 4 ? -2 : 0} 56" stroke="#a07038" stroke-width="1.5"/>`;
  s += `<path d="M56 110l10-14 12 10 10-12 12 12 10-14 10 12 10-12 12 12 10-14 12 12 10-10 10 18z" fill="#f7f1e3" stroke="#e3d8c2"/>`;
  for (let i = 0; i < 10; i++) s += `<circle cx="${r1(80 + r() * 80)}" cy="${r1(40 + r() * 50)}" r="1" fill="#fff"/>`;
  return s;
}
function roesti() {
  const pts = [];
  for (let a = 0; a < 360; a += 8) {
    const rad = (a * Math.PI) / 180;
    let x = 120 + 82 * Math.cos(rad), y = 104 + 50 * Math.sin(rad);
    const bx = 182, by = 72, d = Math.hypot(x - bx, y - by);
    if (d < 30) { const f = 30 / d; x = bx + (x - bx) * f; y = by + (y - by) * f; }
    pts.push(r1(x) + ' ' + r1(y));
  }
  let s = `<ellipse cx="120" cy="164" rx="80" ry="7" fill="#000" opacity=".1"/>`;
  s += `<path d="M${pts.join('L')}z" fill="#e0a33e"/><path d="M${pts.join('L')}z" fill="none" stroke="#c4822a" stroke-width="2"/>`;
  const r = zufall('roesti');
  for (let i = 0; i < 34; i++) { const x = 60 + r() * 110, y = 76 + r() * 56; s += `<path d="M${r1(x)} ${r1(y)}l${r1(8 + r() * 10)} ${r1(r() * 4 - 2)}" stroke="${i % 2 ? '#c4822a' : '#f2c46a'}" stroke-width="2" stroke-linecap="round"/>`; }
  s += `<path d="M162 66c6 6 14 8 22 6" stroke="#f7e3b0" stroke-width="5" stroke-linecap="round" fill="none"/>`;
  return s;
}
function nuggets(m) {
  const p = (d) => `<path d="${d}" fill="${m.c}" stroke="#b06a1d" stroke-width="1.5"/>`;
  let s = `<ellipse cx="120" cy="170" rx="96" ry="6" fill="#000" opacity=".1"/>`;
  s += p('M40 150c-4-20 6-34 14-36 4-10 22-10 26 0 10 2 16 16 12 36z');                // Glocke
  s += p('M112 120a22 20 0 1 0 .1 0z');                                                     // Ball
  s += p('M126 162c-4-8 0-16 8-18l4-18c2-8 14-8 16 0l2 16c10 0 16 8 14 20z');              // Stiefel
  s += p('M60 96c-8-6-2-16 6-12 6-6 14-2 12 6h28c-2-8 6-12 12-6 8-4 14 6 6 12 8 6 2 16-6 12-6 6-14 2-12-6H78c2 8-6 12-12 6-8 4-14-6-6-12z'); // Knochen
  const r = zufall('nug');
  for (let i = 0; i < 40; i++) s += `<circle cx="${r1(40 + r() * 140)}" cy="${r1(84 + r() * 76)}" r=".9" fill="#a86418" opacity=".7"/>`;
  s += `<ellipse cx="196" cy="140" rx="30" ry="12" fill="#f7f3ea" stroke="#d8cfbf" stroke-width="1.5"/><ellipse cx="196" cy="138" rx="24" ry="8" fill="#e8892b"/><path d="M168 140c0 16 12 24 28 24s28-8 28-24" fill="#f7f3ea" stroke="#d8cfbf" stroke-width="1.5"/>`;
  return s;
}
function pfannkuchen() {
  let s = `<ellipse cx="120" cy="168" rx="100" ry="8" fill="#000" opacity=".1"/>`;
  const stapel = (cx, n) => {
    let t = '';
    for (let i = 0; i < n; i++) {
      const y = 156 - i * 14;
      t += `<path d="M${cx - 44} ${y}v6c0 5 20 8 44 8s44-3 44-8v-6z" fill="#c9843c"/><ellipse cx="${cx}" cy="${y}" rx="44" ry="9" fill="#e9b265"/>`;
    }
    return t;
  };
  s += stapel(72, 3) + stapel(170, 3);
  s += `<rect x="58" y="112" width="20" height="14" rx="3" fill="#fbe7a0" stroke="#e4c46c"/>`;
  s += `<path d="M150 116c10 4 30 4 40-2 4 10-2 14-6 20-2 6 2 14-2 16s-6-8-8-14c-4 4-6 12-10 10s0-10-2-14c-6 2-12-6-12-16z" fill="#b8621e" opacity=".9"/>`;
  return s;
}
const BEIGABE = {
  gurke: '<circle cx="198" cy="132" r="13" fill="#7f9c3f"/><circle cx="198" cy="132" r="9" fill="#c8d98c"/>',
  senf: '<path d="M30 140c0-12 8-18 14-18s14 6 14 18z" fill="#e2b12c"/>',
  aprikose: '<circle cx="200" cy="130" r="15" fill="#f0a040"/><path d="M200 116c-4 8-4 20 0 28" stroke="#d07a20" stroke-width="2" fill="none"/>',
  tomate: '<circle cx="200" cy="132" r="15" fill="#d9483b"/><path d="M200 117l3 5 5-1-3 4 3 4-5-1-3 5-3-5-5 1 3-4-3-4 5 1z" fill="#5a9332"/>',
  rauch: '<path d="M36 118c-6-8 6-12 0-20s6-12 0-20" stroke="#b9b0a4" stroke-width="3" fill="none" stroke-linecap="round"/>',
  chili: '<path d="M188 118c10-2 18 10 14 22-3 10-12 16-20 16 8-6 12-14 10-22-1-6-4-10-4-16z" fill="#d23a2a"/><path d="M186 120c2-6 6-8 10-6" stroke="#5a9332" stroke-width="3" fill="none"/>',
  joghurt: '<path d="M24 120h30l-4 30H28z" fill="#fbf8f2" stroke="#d8cfbf"/><rect x="22" y="116" width="34" height="6" rx="2" fill="#e8e2d6"/>',
  curry: '<path d="M22 150c4-16 14-22 22-22s18 6 22 22z" fill="#d9921f"/>',
  mango: '<rect x="188" y="126" width="12" height="12" rx="2" fill="#f2a63a"/><rect x="202" y="134" width="12" height="12" rx="2" fill="#f5b54a"/><rect x="194" y="142" width="12" height="12" rx="2" fill="#ee9a2c"/>',
};
function dip(m, o) {
  const r = zufall(o.saat || 'd');
  let s = `<ellipse cx="120" cy="166" rx="74" ry="8" fill="#000" opacity=".1"/>`;
  s += `<path d="M52 110c0 34 30 54 68 54s68-20 68-54z" fill="#f7f3ea" stroke="#d8cfbf" stroke-width="1.5"/>`;
  s += `<ellipse cx="120" cy="110" rx="68" ry="22" fill="#f7f3ea" stroke="#d8cfbf" stroke-width="1.5"/><ellipse cx="120" cy="112" rx="58" ry="16" fill="${m.c}"/>`;
  s += `<path d="M86 106c10-6 30-8 44-4" stroke="#fff" stroke-opacity=".45" stroke-width="4" stroke-linecap="round" fill="none"/>`;
  if (m.flocken) for (let i = 0; i < 16; i++) s += `<circle cx="${r1(76 + r() * 88)}" cy="${r1(104 + r() * 16)}" r="1.3" fill="#8f1d12"/>`;
  for (const x of m.x || []) s += BEIGABE[x] || '';
  return s;
}
function tasche() {
  let s = `<ellipse cx="120" cy="164" rx="92" ry="7" fill="#000" opacity=".1"/>`;
  s += `<rect x="30" y="88" width="120" height="64" rx="12" fill="#dc9d4a"/>`;
  for (let i = 0; i < 11; i++) s += `<path d="M${38 + i * 10.5} 90v8M${38 + i * 10.5} 150v-8" stroke="#b97a2e" stroke-width="2"/>`;
  s += `<circle cx="62" cy="116" r="4" fill="#f0c47a"/><circle cx="92" cy="126" r="3" fill="#f0c47a"/><circle cx="118" cy="112" r="3.5" fill="#f0c47a"/>`;
  s += `<path d="M150 88h46c8 0 12 4 12 12v40c0 8-4 12-12 12h-46z" fill="#dc9d4a"/><path d="M152 98h40c4 0 6 2 6 6v32c0 4-2 6-6 6h-40z" fill="#a8612a"/>`;
  s += `<rect x="158" y="104" width="10" height="9" rx="2" fill="#f3d9a0"/><rect x="174" y="118" width="10" height="9" rx="2" fill="#f3d9a0"/><rect x="160" y="126" width="9" height="8" rx="2" fill="#f3d9a0"/>`;
  s += `<path d="M168 76c-6-8 6-12 0-20M184 76c-6-8 6-12 0-20" stroke="#c9beb0" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  return s;
}
function muffin(m, o) {
  const r = zufall(o.saat || 'm');
  let s = `<ellipse cx="120" cy="170" rx="60" ry="6" fill="#000" opacity=".1"/>`;
  s += `<path d="M64 98h112l-14 70H78z" fill="#efe4d1"/>`;
  for (let i = 0; i < 9; i++) s += `<path d="M${70 + i * 12.5} 100l${2 - i * 0.5} 66" stroke="#d6c7ad" stroke-width="2"/>`;
  s += `<path d="M56 104c-6-26 18-58 64-58s70 32 64 58c-2 6-6 8-12 8H68c-6 0-10-2-12-8z" fill="${m.c}"/>`;
  s += `<path d="M78 70c10-10 22-14 34-14" stroke="#fff" stroke-opacity=".3" stroke-width="5" stroke-linecap="round" fill="none"/>`;
  for (let i = 0; i < 14; i++) s += `<${m.p === '#2a160f' ? 'rect' : 'circle'} ${m.p === '#2a160f' ? `x="${r1(66 + r() * 104)}" y="${r1(58 + r() * 40)}" width="7" height="6" rx="1.5"` : `cx="${r1(70 + r() * 100)}" cy="${r1(62 + r() * 38)}" r="4"`} fill="${m.p}"/>`;
  if (m.kruste) for (let i = 0; i < 24; i++) s += `<circle cx="${r1(70 + r() * 100)}" cy="${r1(54 + r() * 44)}" r="1.2" fill="#fff"/>`;
  if (m.kern) s += `<path d="M106 58c6-10 22-10 28 0 4 8-6 14-14 14s-18-6-14-14z" fill="#c9822c"/><path d="M114 60c4-2 8-2 12 0" stroke="#f0c070" stroke-width="2" fill="none"/>`;
  return s;
}
function wrap() {
  let s = `<ellipse cx="120" cy="166" rx="96" ry="7" fill="#000" opacity=".1"/>`;
  const haelfte = (dx, dy, rot) => `<g transform="translate(${dx} ${dy}) rotate(${rot} 0 0)"><path d="M-70 -26h90a30 30 0 0 1 0 60h-90a30 30 0 0 1 0-60z" fill="#efd9a7"/><circle cx="-40" cy="-10" r="3" fill="#cf9a52"/><circle cx="-10" cy="16" r="2.5" fill="#cf9a52"/><ellipse cx="22" cy="4" rx="26" ry="28" fill="#f4e3bb"/><ellipse cx="22" cy="4" rx="22" ry="24" fill="#7db548"/><rect x="8" y="-12" width="26" height="9" rx="4" fill="#d99a4a"/><rect x="10" y="4" width="22" height="8" rx="4" fill="#d99a4a"/><circle cx="34" cy="14" r="5" fill="#d9483b"/><path d="M6 18c6-4 10 2 16-2" stroke="#f2c14e" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
  s += haelfte(92, 104, -8) + `<g transform="translate(240 0) scale(-1 1)">${haelfte(78, 122, -8)}</g>`;
  return s;
}

const VORLAGE = { burger, becher, tuete, shake, kalt, tasse, glas, pommes, roesti, nuggets, pfannkuchen, dip, tasche, muffin, wrap };

export function bild(m, o = {}) {
  const f = m && VORLAGE[m.t];
  const innen = f ? f(m, o) : '';
  const label = o.label ? ` role="img" aria-label="${o.label.replace(/"/g, '&quot;')}"` : ' aria-hidden="true"';
  return `<svg class="bild${o.anim ? ' anim' : ''}" viewBox="0 0 240 180"${label} focusable="false">${innen}</svg>`;
}
