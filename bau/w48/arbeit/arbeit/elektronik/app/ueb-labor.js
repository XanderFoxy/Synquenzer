// Elektronik-Werkstatt – Labor: Schaltungen mit Reglern, live gerechnet und gezeichnet. Animationen nur transform/opacity.
import { icon, GLOW_DEF, lampeG, batterieG, ledG, punkteG, widerstandG } from './grafik.js';
import { de, si, missionen, zahlLesen } from './uebungen.js';

const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const E12 = [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82];
const normwert = (r) => { for (let d = 1; d <= 1e6; d *= 10) for (const e of E12) if (e * d / 10 >= r * 0.999) return e * d / 10; return r; };
const fx = (x, d = 2) => Number(x).toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });

// Gerüst: Bühne + Schalter + Regler + Werte + Meldung + Missionen
function lab(el, o, ctx) {
  const reg = (r) => `<label for="r-${r.id}">${r.l}<output id="o-${r.id}"></output><input type="range" id="r-${r.id}" min="${r.min}" max="${r.max}" step="${r.step}" value="${r.v}"></label>`;
  el.innerHTML = `<div class="buehne-wrap"><svg viewBox="${o.vb || '0 0 360 210'}" class="buehne" id="lab-svg">${GLOW_DEF}${o.svg}</svg></div>
    ${o.oben ? `<div class="knopfreihe">${o.oben}</div>` : ''}<div class="regler">${(o.regler || []).map(reg).join('')}</div>
    <div class="werte">${(o.werte || []).map((w) => `<div class="wert" id="w-${w[0]}"><small>${w[1]}</small><b>–</b></div>`).join('')}</div>${o.unten || ''}<div class="melde" aria-live="polite"></div>`;
  const q = (s) => el.querySelector(s);
  const R = {}; (o.regler || []).forEach((r) => (R[r.id] = q('#r-' + r.id)));
  const api = {
    q, R, val: (id) => +R[id].value,
    w: (id, t, art = '') => { const x = q('#w-' + id); if (!x) return; x.className = 'wert ' + art; x.querySelector('b').textContent = t; },
    o: (id, t) => { const x = q('#o-' + id); if (x) x.textContent = t; },
    melde: (t, art = '') => { const m = q('.melde'); m.className = 'melde ' + art; m.textContent = t; },
    mis: o.missionen ? missionen(el, o.missionen, ctx, o.schluss) : () => {},
    an: (sel, op) => { const g = q(sel); if (g) g.setAttribute('opacity', clamp(op, 0, 1).toFixed(3)); },
    punkte: (an, tSek) => el.querySelectorAll('.pk').forEach((p) => { p.classList.toggle('aus', !an); if (tSek) p.style.setProperty('--t', tSek.toFixed(2) + 's'); })
  };
  return api;
}
const geschwind = (rel) => clamp(1.4 / Math.max(rel, 0.05), 0.25, 6);
const schleife = (x1 = 60, y1 = 40, x2 = 300, y2 = 170) => `<path d="M${x1} ${y1} H${x2} V${y2} H${x1} Z" fill="none" stroke="var(--cu)" stroke-width="5" stroke-linejoin="round"/>` +
  punkteG(x1 + 20, y1, x2, y1) + punkteG(x2, y1, x2, y2) + punkteG(x2, y2, x1 + 20, y2);

const P = {};

// ---------- Kreis schließen ----------
P.kreis = (el, ctx) => {
  const s = { a: false, b: false, sch: false, warAn: false };
  const L = lab(el, {
    svg: `<g class="statisch"><path d="M60 40 H110 M150 40 H190 M230 40 H300 V170 H200 M160 170 H60" fill="none" stroke="var(--cu)" stroke-width="5" stroke-linecap="round"/>${batterieG(60, 105, '4,5 V', 36, 70)}<path d="M60 70 V40 M60 140 V170" stroke="var(--cu)" stroke-width="5"/>${lampeG(300, 100, 'k-gl')}
      ${punkteG(70, 40, 300, 40)}${punkteG(300, 40, 300, 170)}${punkteG(300, 170, 70, 170)}</g><g id="dyn"></g>`,
    missionen: ['Schließe beide Lücken (antippen) und schalte ein.', 'Löse einen Draht wieder: Alles stoppt.', 'Schalter aus: Auch so ist der Kreis offen.'],
    schluss: 'Strom fließt nur im geschlossenen Kreis.'
  }, ctx);
  const draw = () => {
    const luecke = (x1, x2, y, k, zu) => zu ? `<g class="tap" data-g="${k}"><line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="var(--cu)" stroke-width="5"/><rect x="${x1 - 4}" y="${y - 22}" width="${x2 - x1 + 8}" height="44" fill="transparent"/></g>`
      : `<g class="tap" data-g="${k}"><path d="M${x1} ${y} q14 0 18 ${y < 100 ? 18 : -18}" fill="none" stroke="var(--cu)" stroke-width="5" stroke-linecap="round"/><rect x="${x1 - 6}" y="${y - 24}" width="${x2 - x1 + 12}" height="48" rx="10" fill="#f0a86a22" stroke="var(--cu2)" stroke-dasharray="5 4"/><text x="${(x1 + x2) / 2}" y="${y + (y < 100 ? 38 : -30)}" text-anchor="middle" class="t-xs" fill="var(--cu2)">antippen</text></g>`;
    L.q('#dyn').innerHTML = luecke(110, 150, 40, 'a', s.a) + luecke(160, 200, 170, 'b', s.b) +
      `<g class="tap" data-g="s"><rect x="186" y="14" width="48" height="44" fill="transparent"/><circle cx="190" cy="40" r="5" fill="var(--sn)"/><circle cx="230" cy="40" r="5" fill="var(--sn)"/><line x1="190" y1="40" x2="230" y2="40" stroke="var(--sn)" stroke-width="5" stroke-linecap="round" style="transform-origin:190px 40px;transform:rotate(${s.sch ? 0 : -32}deg);transition:transform .2s"/><text x="210" y="74" text-anchor="middle" class="t-xs" fill="var(--silk)">Schalter ${s.sch ? 'an' : 'aus'}</text></g>`;
    const an = s.a && s.b && s.sch;
    L.an('#k-gl', an ? 0.95 : 0); L.punkte(an, 1.2);
    L.melde(an ? 'Die Lampe leuchtet: Der Kreis ist geschlossen.' : !s.a || !s.b ? 'Der Kreis hat noch eine Lücke.' : 'Der Schalter unterbricht den Kreis.', an ? 'ok' : '');
    if (an) { s.warAn = true; L.mis(0); }
    else if (s.warAn) { if (!s.a || !s.b) L.mis(1); if (s.a && s.b && !s.sch) L.mis(2); }
    L.q('#dyn').querySelectorAll('[data-g]').forEach((g) => g.onclick = () => { const k = g.dataset.g; if (k === 's') s.sch = !s.sch; else s[k] = !s[k]; ctx.piep(1000, 0.03); draw(); });
  };
  draw();
};

// ---------- Strom sichtbar machen ----------
P.strom = (el, ctx) => {
  const gemessen = new Set();
  let stelle = null;
  const L = lab(el, {
    svg: schleife() + batterieG(60, 105, 'U', 36, 70) + lampeG(300, 100, 's-gl') + ['A', 'B', 'C'].map((k, i) => { const [x, y] = [[180, 40], [300, 150], [180, 170]][i]; return `<g class="tap" data-st="${k}"><circle cx="${x}" cy="${y}" r="20" fill="#0008" stroke="var(--sn)" stroke-width="2"/><text x="${x}" y="${y + 5}" text-anchor="middle" class="t-s" fill="var(--silk)">${k}</text></g>`; }).join(''),
    regler: [{ id: 'u', l: 'Spannung', min: 0, max: 12, step: 0.5, v: 3 }],
    werte: [['i', 'Strom'], ['m', 'Messgerät']],
    missionen: ['Dreh die Spannung auf 9 V oder mehr.', 'Setze das Messgerät an A, B und C.'],
    schluss: 'Überall im Kreis fließt derselbe Strom.'
  }, ctx);
  const rech = () => {
    const u = L.val('u'), i = u / 24;
    L.o('u', de(u, 1) + ' V'); L.w('i', si(i, 'A'));
    L.an('#s-gl', Math.sqrt(u * i / 6)); L.punkte(i > 0.001, geschwind(i / 0.5));
    L.w('m', stelle ? `Stelle ${stelle}: ${si(i, 'A')}` : 'A, B oder C antippen');
    if (u >= 9) L.mis(0);
  };
  L.R.u.oninput = rech;
  el.querySelectorAll('[data-st]').forEach((g) => g.onclick = () => { stelle = g.dataset.st; gemessen.add(stelle); rech(); L.melde(gemessen.size < 3 ? 'Miss auch an den anderen Stellen.' : 'Überall derselbe Wert!', gemessen.size < 3 ? '' : 'ok'); if (gemessen.size === 3) L.mis(1); });
  rech();
};

// ---------- Draht-Labor ----------
P.draht = (el, ctx) => {
  const MAT = { Kupfer: 0.0175, Eisen: 0.1, Konstantan: 0.49 }, QS = [0.05, 0.1, 0.25, 0.5, 1, 1.5, 2.5];
  let mat = 'Kupfer'; const probiert = new Set([mat]);
  const zick = 'M90 40 l10 -12 l10 24 l10 -24 l10 24 l10 -24 l10 24 l10 -24 l10 24 l10 -24 l10 24 l10 -24 l10 24 l10 -12';
  const L = lab(el, {
    svg: `<path d="M60 40 H90 M230 40 H300 V170 H60 Z" fill="none" stroke="var(--cu)" stroke-width="5"/><path d="${zick}" fill="none" stroke="var(--sn)" stroke-width="4" id="d-draht"/><path d="${zick}" fill="none" stroke="#ff6a2a" stroke-width="6" id="d-warm" opacity="0"/>` + batterieG(60, 105, '12 V', 40, 70) + lampeG(300, 100, 'd-gl') + punkteG(300, 40, 300, 170) + punkteG(300, 170, 80, 170),
    oben: `<div class="umschalter" role="group" aria-label="Material">${Object.keys(MAT).map((m) => `<button data-m="${m}" class="${m === mat ? 'an' : ''}">${m}</button>`).join('')}</div>`,
    regler: [{ id: 'l', l: 'Länge', min: 1, max: 100, step: 1, v: 10 }, { id: 'a', l: 'Querschnitt (dicker = mehr)', min: 0, max: 6, step: 1, v: 3 }],
    werte: [['r', 'Drahtwiderstand'], ['i', 'Strom'], ['p', 'Wärme im Draht']],
    missionen: ['Mach den Draht so lang und dünn, dass die Lampe deutlich dunkler wird.', 'Probiere alle drei Materialien.', 'Finde eine Einstellung mit weniger als 0,1 Ω.'],
    schluss: 'Länger und dünner heißt: mehr Widerstand. Das Material zählt auch.'
  }, ctx);
  const rech = () => {
    const l = L.val('l'), A = QS[L.val('a')], r = MAT[mat] * l / A, i = 12 / (24 + r), pd = i * i * r;
    L.o('l', l + ' m'); L.o('a', de(A, 2) + ' mm²');
    L.w('r', si(r, 'Ω')); L.w('i', si(i, 'A')); L.w('p', si(pd, 'W'), pd > 1 ? 'warn' : '');
    L.an('#d-gl', Math.sqrt(i * i * 24 / 6)); L.an('#d-warm', pd / 2); L.punkte(true, geschwind(i / 0.5));
    if (r >= 24) L.mis(0);
    if (r < 0.1) L.mis(2);
  };
  el.querySelectorAll('[data-m]').forEach((b) => b.onclick = () => { mat = b.dataset.m; probiert.add(mat); el.querySelectorAll('[data-m]').forEach((x) => x.classList.toggle('an', x === b)); if (probiert.size === 3) L.mis(1); rech(); });
  L.R.l.oninput = rech; L.R.a.oninput = rech; rech();
};

// ---------- Ohm-Regler mit Glühlampe ----------
P.ohm = (el, ctx) => {
  const B = { U: [0, 24, 0.1, 'V'], R: [1, 100, 1, 'Ω'], I: [0, 5, 0.01, 'A'] };
  let fest = 'R', zuletzt = 'I', start = null;
  const reg = (k) => `<div style="display:grid;grid-template-columns:1fr auto;gap:8px;align-items:end"><label for="r-${k}">${k === 'U' ? 'Spannung U' : k === 'R' ? 'Widerstand R' : 'Strom I'}<output id="o-${k}"></output><input type="range" id="r-${k}" min="${B[k][0]}" max="${B[k][1]}" step="${B[k][2]}"></label><button class="schloss" data-f="${k}" aria-label="${k} festhalten">${icon('schloss')}</button></div>`;
  const L = lab(el, {
    svg: schleife() + batterieG(60, 105, 'U', 36, 70) + lampeG(300, 100, 'o-gl') +
      `<g transform="translate(150 70)"><path d="M0 70 L50 0 L100 70 Z" fill="#0006" stroke="var(--sn)" stroke-width="2"/><line x1="18" y1="44" x2="82" y2="44" stroke="var(--sn)" stroke-width="2"/><line x1="50" y1="44" x2="50" y2="70" stroke="var(--sn)" stroke-width="2"/>
       <text id="dU" x="50" y="34" text-anchor="middle" class="t-l" fill="var(--silk)">U</text><text id="dR" x="32" y="64" text-anchor="middle" class="t-l" fill="var(--silk)">R</text><text id="dI" x="68" y="64" text-anchor="middle" class="t-l" fill="var(--silk)">I</text></g>`,
    unten: '',
    werte: [['p', 'Leistung P = U × I'], ['f', 'Rechnung']],
    missionen: ['Halte R fest und stelle I = 1 A ein. Was passiert mit U?', 'Halte U fest und verdopple R: Der Strom halbiert sich.', 'Stelle 6 V und 0,25 A ein. Welcher Widerstand ergibt sich?'],
    schluss: 'U = R × I – zwei Werte bestimmen den dritten.'
  }, ctx);
  L.q('.regler').innerHTML = ['U', 'R', 'I'].map(reg).join('');
  const r = (k) => L.q('#r-' + k);
  r('U').value = 12; r('R').value = 24; r('I').value = 0.5;
  let gut = { U: 12, R: 24, I: 0.5 };
  const zeige = () => {
    const U = +r('U').value, R = +r('R').value, I = +r('I').value;
    L.o('U', fx(U, 1) + ' V'); L.o('R', fx(R, 0) + ' Ω'); L.o('I', fx(I, 2) + ' A');
    ['U', 'R', 'I'].forEach((k) => { r(k).disabled = k === fest; L.q(`[data-f="${k}"]`).classList.toggle('an', k === fest); L.q('#d' + k).setAttribute('fill', k === zuletzt ? 'var(--cu2)' : 'var(--silk)'); });
    const P = U * I;
    L.w('p', fx(P, 1) + ' W', P > 30 ? 'warn' : '');
    L.w('f', zuletzt === 'U' ? `U = ${fx(R, 0)} Ω × ${fx(I, 2)} A` : zuletzt === 'I' ? `I = ${fx(U, 1)} V ÷ ${fx(R, 0)} Ω` : `R = ${fx(U, 1)} V ÷ ${fx(I, 2)} A`);
    L.an('#o-gl', Math.sqrt(P / 24)); L.punkte(I > 0.005, geschwind(I / 1));
    if (fest === 'R' && Math.abs(I - 1) < 0.021) L.mis(0);
    if (fest === 'U' && start && R >= start.R * 2 - 0.5 && I <= start.I / 2 + 0.011 && start.I > 0.02) L.mis(1);
    if (Math.abs(U - 6) < 0.15 && Math.abs(I - 0.25) < 0.011) L.mis(2);
  };
  ['U', 'R', 'I'].forEach((k) => r(k).oninput = () => {
    const ziel = ['U', 'R', 'I'].find((x) => x !== k && x !== fest);
    const U = +r('U').value, R = +r('R').value, I = +r('I').value;
    let v = ziel === 'U' ? R * I : ziel === 'I' ? U / R : I > 0 ? U / I : Infinity;
    const [mn, mx] = B[ziel];
    // Außerhalb des Bereichs: Regler zurück auf den letzten gültigen Wert, damit U = R × I immer stimmt
    if (v > mx || v < mn) { L.melde(`${ziel} müsste ${fx(v, 2)} sein – außerhalb des Reglers. Ändere einen anderen Wert.`, 'warn'); r(k).value = gut[k]; zeige(); return; }
    L.melde(''); r(ziel).value = v; zuletzt = ziel; gut = { U: +r('U').value, R: +r('R').value, I: +r('I').value }; zeige();
  });
  el.querySelectorAll('[data-f]').forEach((b) => b.onclick = () => { fest = b.dataset.f; if (fest === 'U') start = { R: +r('R').value, I: +r('I').value }; zuletzt = ['U', 'R', 'I'].find((x) => x !== fest && x !== 'R') || 'I'; zeige(); });
  zeige();
};

// ---------- Hitze-Ampel ----------
P.leistung = (el, ctx) => {
  const RW = [10, 22, 47, 100, 220, 330, 470, 1000], BEL = [0.25, 0.5, 1];
  const AUF = [{ u: 5, r: 220 }, { u: 12, r: 220 }, { u: 9, r: 470 }];
  let bel = 0.25, a = 0;
  const L = lab(el, {
    svg: `<g transform="translate(0 30)">${widerstandG(110, 70, 140, ['rot', 'rot', 'braun', 'gold'], 40)}<rect id="h-warm" x="110" y="50" width="140" height="40" rx="20" fill="#ff8a2a" opacity="0"/><rect id="h-heiss" x="110" y="50" width="140" height="40" rx="20" fill="#ff2a1a" opacity="0"/></g>
      <g id="h-ampel" transform="translate(320 40)"><rect x="-16" y="-4" width="32" height="100" rx="8" fill="#1b1b1b"/><circle id="a-r" cx="0" cy="16" r="11" fill="#ff5a52" opacity=".2"/><circle id="a-g" cx="0" cy="46" r="11" fill="#f0b429" opacity=".2"/><circle id="a-n" cx="0" cy="76" r="11" fill="#4cc38a" opacity=".2"/></g>`,
    oben: `<div class="umschalter" aria-label="Belastbarkeit">${BEL.map((b) => `<button data-b="${b}" class="${b === bel ? 'an' : ''}">${de(b, 2)} W</button>`).join('')}</div>`,
    regler: [{ id: 'u', l: 'Spannung', min: 0, max: 24, step: 0.5, v: 5 }, { id: 'r', l: 'Widerstand', min: 0, max: 7, step: 1, v: 4 }],
    werte: [['p', 'Leistung P = U² ÷ R'], ['z', 'Zustand']],
    unten: '<div class="karte zinn auf" style="margin:12px 0 0"></div>',
    missionen: ['Aufgabe 1 lösen', 'Aufgabe 2 lösen', 'Aufgabe 3 lösen'],
    schluss: 'Belastbarkeit immer größer als die Leistung wählen.'
  }, ctx);
  const rech = () => {
    const u = L.val('u'), r = RW[L.val('r')], p = u * u / r, x = p / bel;
    L.o('u', de(u, 1) + ' V'); L.o('r', r + ' Ω');
    L.w('p', si(p, 'W'), x > 1 ? 'gefahr' : x > 0.6 ? 'warn' : '');
    L.w('z', x > 1 ? 'überlastet!' : x > 0.6 ? 'wird warm' : 'normal', x > 1 ? 'gefahr' : x > 0.6 ? 'warn' : '');
    L.an('#h-warm', clamp((x - 0.3) / 0.7, 0, 1) * 0.6); L.an('#h-heiss', clamp((x - 1) * 2, 0, 1) * 0.8);
    L.an('#a-n', x <= 0.6 ? 1 : 0.2); L.an('#a-g', x > 0.6 && x <= 1 ? 1 : 0.2); L.an('#a-r', x > 1 ? 1 : 0.2);
  };
  const aufgabe = () => {
    const box = L.q('.auf');
    if (a >= AUF.length) { box.innerHTML = '<b>Alle Aufgaben gelöst.</b> Spiel frei weiter mit den Reglern.'; return; }
    const A = AUF[a], p = A.u * A.u / A.r, richtig = BEL.find((b) => b >= p);
    L.R.u.value = A.u; L.R.r.value = RW.indexOf(A.r); rech();
    box.innerHTML = `<b>Aufgabe ${a + 1}:</b> ${A.u} V an ${A.r} Ω. Welche Belastbarkeit reicht mindestens? Tippe oben auf den Wert.`;
    box.dataset.richtig = richtig;
  };
  el.querySelectorAll('[data-b]').forEach((b) => b.onclick = () => {
    bel = +b.dataset.b; el.querySelectorAll('[data-b]').forEach((x) => x.classList.toggle('an', x === b)); rech();
    const box = L.q('.auf');
    if (a < AUF.length) {
      const A = AUF[a], p = A.u * A.u / A.r;
      if (Math.abs(bel - +box.dataset.richtig) < 1e-9) { L.melde(`Richtig: ${si(p, 'W')} braucht mindestens ${de(bel, 2)} W.`, 'ok'); L.mis(a); a++; setTimeout(aufgabe, 900); }
      else L.melde(bel < p ? `Zu klein: ${si(p, 'W')} sind mehr als ${de(bel, 2)} W.` : 'Geht, ist aber größer als nötig. Gesucht ist der kleinste passende Wert.', 'warn');
    }
  });
  L.R.u.oninput = rech; L.R.r.oninput = rech; aufgabe();
};

// ---------- Reihenschaltung: Perlenkette ----------
P.reihe = (el, ctx) => {
  const W = [100, 220, 470, 1000];
  const s = { n: 3, r: [1, 1, 1], weg: [false, false, false] };
  const X = [100, 170, 240];
  const L = lab(el, {
    svg: `<path d="M60 40 H300 V170 H60 Z" fill="none" stroke="var(--cu)" stroke-width="5"/>` + batterieG(60, 105, '9 V', 36, 70) + punkteG(300, 40, 300, 170) + punkteG(300, 170, 80, 170) + `<g id="rk"></g>`,
    oben: `<div class="umschalter"><button data-n="2">2 Widerstände</button><button data-n="3" class="an">3 Widerstände</button></div>`,
    werte: [['i', 'Strom (überall gleich)'], ['g', 'Gesamtwiderstand']],
    missionen: ['Nimm drei Widerstände.', 'Tippe einen Widerstand an, um ihn herauszunehmen: Der ganze Kreis geht aus.', 'Sorge dafür, dass am ersten Widerstand die größte Spannung liegt (Wert antippen).'],
    schluss: 'In der Reihe teilt sich die Spannung, der Strom ist überall gleich.'
  }, ctx);
  const draw = () => {
    const akt = [0, 1, 2].filter((k) => k < s.n);
    const offen = akt.some((k) => s.weg[k]);
    const rg = akt.reduce((a, k) => a + W[s.r[k]], 0), i = offen ? 0 : 9 / rg;
    let g = '';
    [0, 1, 2].forEach((k) => {
      const x = X[k];
      if (k >= s.n) { g += `<rect x="${x - 30}" y="30" width="60" height="20" fill="var(--pcb2)"/><line x1="${x - 30}" y1="40" x2="${x + 30}" y2="40" stroke="var(--cu)" stroke-width="5"/>`; return; }
      const u = offen ? 0 : W[s.r[k]] * i;
      g += `<rect x="${x - 30}" y="28" width="60" height="24" fill="var(--pcb2)"/>`;
      g += s.weg[k] ? `<g class="tap" data-w="${k}"><rect x="${x - 30}" y="18" width="60" height="44" fill="transparent"/><path d="M${x - 30} 40 h8 M${x + 30} 40 h-8" stroke="var(--cu)" stroke-width="5"/><text x="${x}" y="45" text-anchor="middle" class="t-xs" fill="var(--gefahr)">fehlt</text></g>`
        : `<g class="tap" data-w="${k}"><rect x="${x - 30}" y="18" width="60" height="44" fill="transparent"/>${widerstandG(x - 20, 40, 40, ['braun', 'schwarz', 'braun', 'gold'], 14)}</g>`;
      g += `<rect x="${x - 10}" y="70" width="20" height="70" rx="3" fill="#0006"/><rect x="${x - 10}" y="70" width="20" height="70" rx="3" fill="var(--cu2)" style="transform-box:fill-box;transform-origin:bottom;transform:scaleY(${(u / 9).toFixed(3)});transition:transform .3s"/>
        <text x="${x}" y="156" text-anchor="middle" class="t-xs" fill="var(--silk)">${fx(u, 2)} V</text>
        <g class="tap" data-v="${k}"><rect x="${x - 28}" y="164" width="56" height="34" rx="8" fill="#0007" stroke="var(--sn)"/><text x="${x}" y="186" text-anchor="middle" class="t-xs" fill="var(--silk)">${si(W[s.r[k]], 'Ω')}</text></g>`;
    });
    L.q('#rk').innerHTML = g;
    L.w('i', si(i, 'A')); L.w('g', offen ? 'unterbrochen' : si(rg, 'Ω'), offen ? 'gefahr' : '');
    L.punkte(!offen, geschwind(i / 0.03));
    L.melde(offen ? 'Ein Widerstand fehlt: Der Kreis ist offen, alles steht.' : 'Die Teilspannungen ergeben zusammen 9 V.', offen ? 'warn' : '');
    if (s.n === 3) L.mis(0);
    if (offen) L.mis(1);
    if (!offen && s.n >= 2 && akt.every((k) => k === 0 || W[s.r[0]] > W[s.r[k]])) L.mis(2);
    L.q('#rk').querySelectorAll('[data-w]').forEach((x) => x.onclick = () => { s.weg[+x.dataset.w] = !s.weg[+x.dataset.w]; draw(); });
    L.q('#rk').querySelectorAll('[data-v]').forEach((x) => x.onclick = () => { const k = +x.dataset.v; s.r[k] = (s.r[k] + 1) % W.length; draw(); });
  };
  el.querySelectorAll('[data-n]').forEach((b) => b.onclick = () => { s.n = +b.dataset.n; el.querySelectorAll('[data-n]').forEach((x) => x.classList.toggle('an', x === b)); draw(); });
  draw();
};

// ---------- Parallelschaltung: Autobahn-Spuren ----------
P.parallel = (el, ctx) => {
  const RW = [10, 22, 47, 100, 220, 470, 1000];
  let n = 2, gemessen = false;
  const X = [130, 190, 250, 310];
  const L = lab(el, {
    svg: `<path d="M60 30 H310 M60 190 H310" stroke="var(--cu)" stroke-width="5"/>` + batterieG(60, 110, '9 V', 36, 70) + `<path d="M60 75 V30 M60 145 V190" stroke="var(--cu)" stroke-width="5"/><g id="sp"></g>`,
    oben: `<div class="umschalter" aria-label="Spuren">${[1, 2, 3, 4].map((k) => `<button data-n="${k}" class="${k === n ? 'an' : ''}">${k}</button>`).join('')}</div><button class="btn zweit klein" data-mess>${icon('lupe')} R1 eingelötet messen</button>`,
    regler: [0, 1, 2, 3].map((k) => ({ id: 'r' + k, l: `R${k + 1}`, min: 0, max: 6, step: 1, v: [3, 4, 2, 5][k] })),
    werte: [['i', 'Gesamtstrom'], ['g', 'Gesamtwiderstand'], ['k', 'Kleinster Einzelwert']],
    missionen: ['Öffne alle vier Spuren.', 'Prüfe: Der Gesamtwiderstand ist kleiner als der kleinste Einzelwiderstand.', 'Miss R1 eingelötet: Das Messgerät zeigt zu wenig.'],
    schluss: 'Parallel teilt sich der Strom; zusammen wird der Widerstand kleiner.'
  }, ctx);
  const draw = () => {
    let g = '', iges = 0, kl = Infinity;
    for (let k = 0; k < 4; k++) {
      const lab = L.R['r' + k].closest('label'); lab.style.display = k < n ? '' : 'none';
      if (k >= n) continue;
      const r = RW[L.val('r' + k)], i = 9 / r; iges += i; kl = Math.min(kl, r);
      L.o('r' + k, si(r, 'Ω'));
      const x = X[k];
      g += `<line x1="${x}" y1="30" x2="${x}" y2="190" stroke="var(--cu)" stroke-width="4"/><g transform="rotate(90 ${x} 110)">${widerstandG(x - 22, 110, 44, ['braun', 'schwarz', 'braun', 'gold'], 14)}</g>${punkteG(x, 36, x, 86)}${punkteG(x, 134, x, 186)}<text x="${x + 12}" y="${k % 2 ? 160 : 70}" class="t-xs" fill="var(--silk)">${si(i, 'A')}</text>`;
    }
    L.q('#sp').innerHTML = g;
    for (let k = 0; k < n; k++) { const t = geschwind((9 / RW[L.val('r' + k)]) / 0.2); L.q('#sp').querySelectorAll('.pk').forEach((p, j) => { if (Math.floor(j / 2) === k) p.style.setProperty('--t', t.toFixed(2) + 's'); }); }
    const rg = 9 / iges;
    L.w('i', si(iges, 'A')); L.w('g', si(rg, 'Ω')); L.w('k', si(kl, 'Ω'));
    if (n === 4) L.mis(0);
    if (n >= 2 && rg < kl) L.mis(1);
    L.melde(gemessen && n >= 2 ? `Eingelötet zeigt das Messgerät ${si(rg, 'Ω')} statt ${si(RW[L.val('r0')], 'Ω')}: Die anderen Spuren liegen parallel.` : '', gemessen ? 'warn' : '');
  };
  el.querySelectorAll('[data-n]').forEach((b) => b.onclick = () => { n = +b.dataset.n; gemessen = false; el.querySelectorAll('[data-n]').forEach((x) => x.classList.toggle('an', x === b)); draw(); });
  L.q('[data-mess]').onclick = () => { gemessen = true; if (n >= 2) L.mis(2); else L.melde('Mit nur einer Spur misst du R1 richtig. Öffne weitere Spuren.', ''); draw(); };
  [0, 1, 2, 3].forEach((k) => L.R['r' + k].oninput = draw);
  draw();
};

// ---------- Spannungsteiler: Kontrast-Drehknopf ----------
P.teiler = (el, ctx) => {
  const zeichen = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<rect x="${178 + i * 20}" y="${70 + (i % 3) * 4}" width="14" height="${20 - (i % 3) * 4}" rx="2"/>`).join('') + [0, 1, 2, 3, 4, 5].map((i) => `<rect x="${178 + i * 24}" y="110" width="18" height="16" rx="2"/>`).join('');
  const L = lab(el, {
    svg: `<rect x="160" y="50" width="180" height="100" rx="8" fill="#2b2f33"/><rect x="168" y="58" width="164" height="84" rx="3" fill="#9fbf8c"/><rect id="t-bg" x="168" y="58" width="164" height="84" rx="3" fill="#1d2a1c" opacity="0"/><g id="t-z" fill="#1d2a1c" opacity="0">${zeichen}</g>
      <g transform="translate(80 100)"><circle r="46" fill="#1b1b1b" stroke="var(--sn)" stroke-width="3"/><g id="t-knopf" style="transition:transform .1s"><rect x="-4" y="-42" width="8" height="26" rx="3" fill="var(--cu2)"/></g><text y="70" text-anchor="middle" class="t-xs" fill="var(--silk)">Kontrast-Poti</text></g>`,
    regler: [{ id: 'p', l: 'Drehknopf', min: 0, max: 100, step: 1, v: 20 }],
    werte: [['u', 'Ausgangsspannung (von 5 V)']],
    missionen: ['Stelle den Kontrast so ein, dass die Schrift gut lesbar ist.', 'Dreh ganz auf: Alles wird dunkel.', 'Dreh ganz zu: Nichts ist zu sehen.'],
    schluss: 'Ein Poti teilt die Spannung – so stellt man Kontrast ein.'
  }, ctx);
  const rech = () => {
    const p = L.val('p'), u = 5 * p / 100;
    L.o('p', p + ' %'); L.w('u', fx(u, 2) + ' V');
    L.q('#t-knopf').style.transform = `rotate(${-135 + p * 2.7}deg)`;
    L.an('#t-z', clamp((u - 1.5) / 2, 0, 1)); L.an('#t-bg', clamp((u - 4.2) / 0.7, 0, 1) * 0.92);
    const gut = u >= 3.3 && u <= 4.2;
    L.melde(gut ? 'Gut lesbar!' : u > 4.2 ? 'Zu viel Kontrast: alles wird dunkel.' : 'Zu wenig Kontrast: blass.', gut ? 'ok' : '');
    if (gut) L.mis(0); if (u >= 4.9) L.mis(1); if (u <= 0.3) L.mis(2);
  };
  L.R.p.oninput = rech; rech();
  L.q('.regler').insertAdjacentHTML('afterend', '<p class="leise">Vereinfacht: Echte Displays brauchen je nach Bauart eine eigene Kontrastspannung, manchmal sogar eine negative.</p>');
};

// ---------- Gleich- und Wechselstrom ----------
P.acdc = (el, ctx) => {
  let ac = false, war = false, f0 = 2;
  const raster = Array.from({ length: 9 }, (_, i) => `<line x1="${20 + i * 40}" y1="20" x2="${20 + i * 40}" y2="140" stroke="#ffffff14"/>`).join('') + Array.from({ length: 4 }, (_, i) => `<line x1="20" y1="${20 + i * 40}" x2="340" y2="${20 + i * 40}" stroke="#ffffff14"/>`).join('');
  const L = lab(el, {
    vb: '0 0 360 230',
    svg: `<rect x="14" y="14" width="332" height="132" rx="8" fill="#08160f" stroke="var(--sn)"/>${raster}<line x1="20" y1="80" x2="340" y2="80" stroke="#ffffff30"/><svg x="20" y="20" width="320" height="120" overflow="hidden"><g id="w-g"></g></svg>
      <path d="M40 190 H320" stroke="var(--cu)" stroke-width="4"/>${lampeG(330, 190, 'ac-gl', 0.6)}<g id="ac-pk">${punkteG(40, 190, 300, 190)}</g>`,
    oben: `<div class="umschalter"><button data-m="dc" class="an">DC</button><button data-m="ac">AC</button></div>`,
    regler: [{ id: 'f', l: 'Frequenz (stark verlangsamt)', min: 1, max: 5, step: 1, v: f0 }],
    werte: [['a', 'Art'], ['r', 'Richtung im Draht']],
    missionen: ['Schalte auf AC.', 'Ändere die Frequenz.', 'Schalte zurück auf DC.'],
    schluss: 'DC fließt in eine Richtung, AC wechselt ständig.'
  }, ctx);
  const draw = () => {
    const f = L.val('f'), lam = 320 / f;
    L.o('f', f + ' Hz');
    let d = '';
    if (ac) { d = 'M0 60'; for (let x = 0; x <= 320 + lam; x += 4) d += ` L${x} ${(60 - 44 * Math.sin(2 * Math.PI * x / lam)).toFixed(1)}`; }
    else d = 'M0 24 H320';
    L.q('#w-g').innerHTML = `<g class="${ac ? 'pk' : ''}" style="--d:${-lam}px;--t:1s"><path d="${d}" fill="none" stroke="#7dffa8" stroke-width="3"/></g>`;
    const pk = L.q('#ac-pk .pk'); pk.classList.toggle('rueck', ac); pk.style.setProperty('--t', ac ? (0.5 / f).toFixed(2) + 's' : '1s');
    L.an('#ac-gl', 0.85);
    L.w('a', ac ? 'Wechselspannung' : 'Gleichspannung'); L.w('r', ac ? 'pendelt hin und her' : 'immer gleich');
  };
  el.querySelectorAll('[data-m]').forEach((b) => b.onclick = () => { ac = b.dataset.m === 'ac'; el.querySelectorAll('[data-m]').forEach((x) => x.classList.toggle('an', x === b)); if (ac) { war = true; L.mis(0); } else if (war) L.mis(2); draw(); });
  L.R.f.oninput = () => { if (L.val('f') !== f0) L.mis(1); draw(); };
  draw();
  L.q('.regler').insertAdjacentHTML('afterend', '<p class="leise">Das Stromnetz wechselt 50-mal pro Sekunde – viel zu schnell zum Zuschauen.</p>');
};

// ---------- Kondensator: Ladungs-Tank ----------
P.rc = (el, ctx) => {
  const RW = [1e3, 2.2e3, 4.7e3, 10e3, 22e3, 47e3, 100e3], CW = [10e-6, 22e-6, 47e-6, 100e-6, 220e-6, 470e-6, 1000e-6];
  let tauAlt = null, geladen = false;
  const L = lab(el, {
    vb: '0 0 360 220',
    svg: `<rect x="40" y="30" width="90" height="150" rx="10" fill="#0007" stroke="var(--sn)" stroke-width="3"/><rect id="rc-w" x="44" y="34" width="82" height="142" rx="6" fill="#3a8fd8" style="transform-box:fill-box;transform-origin:bottom;transform:scaleY(0)"/><path d="M130 60 H160" stroke="var(--sn)" stroke-width="6"/><text x="85" y="200" text-anchor="middle" class="t-xs" fill="var(--silk)">Kondensator</text>
      <g transform="translate(180 30)"><rect width="160" height="150" fill="#08160f" stroke="var(--sn)"/><path id="rc-k" fill="none" stroke="#7dffa8" stroke-width="3"/><line id="rc-tau" y1="0" y2="150" stroke="var(--cu2)" stroke-dasharray="4 4"/><text id="rc-tt" y="14" class="t-xs" fill="var(--cu2)">τ</text><text x="4" y="146" class="t-xs" fill="var(--mute)">Zeit →</text></g>`,
    oben: `<button class="btn klein" data-a="laden">${icon('blitz')} Laden</button><button class="btn zweit klein" data-a="entladen">Entladen</button>`,
    regler: [{ id: 'r', l: 'Widerstand R (Rohr)', min: 0, max: 6, step: 1, v: 3 }, { id: 'c', l: 'Kapazität C (Tank)', min: 0, max: 6, step: 1, v: 3 }],
    werte: [['t', 'Zeitkonstante τ = R × C'], ['v', 'Voll nach etwa 5 τ']],
    missionen: ['Lade den Kondensator.', 'Entlade ihn wieder.', 'Verdopple R oder C und lade erneut: τ wird doppelt so groß.'],
    schluss: 'τ = R × C: Nach 1 τ ist er zu 63 % geladen, nach 5 τ fast voll.'
  }, ctx);
  const rech = () => {
    const r = RW[L.val('r')], c = CW[L.val('c')], tau = r * c;
    L.o('r', si(r, 'Ω')); L.o('c', si(c, 'F'));
    L.w('t', si(tau, 's')); L.w('v', si(5 * tau, 's'));
    let d = 'M0 150'; for (let x = 0; x <= 160; x += 4) d += ` L${x} ${(150 - 140 * (1 - Math.exp(-x / 32))).toFixed(1)}`;
    L.q('#rc-k').setAttribute('d', d); L.q('#rc-tau').setAttribute('x1', 32); L.q('#rc-tau').setAttribute('x2', 32); L.q('#rc-tt').setAttribute('x', 36);
    return tau;
  };
  const fuell = (ziel, tau) => {
    const T = clamp(5 * tau, 0.6, 5);
    const w = L.q('#rc-w');
    w.style.transition = ctx.ruhig() ? 'none' : `transform ${T}s cubic-bezier(.15,.65,.35,1)`;
    requestAnimationFrame(() => (w.style.transform = `scaleY(${ziel})`));
    L.melde(5 * tau > 5 ? `Zeitraffer: In echt dauert das etwa ${si(5 * tau, 's')}.` : '', '');
  };
  el.querySelector('[data-a="laden"]').onclick = () => { const tau = rech(); fuell(1, tau); geladen = true; L.mis(0); if (tauAlt && tau >= tauAlt * 2 * 0.95) L.mis(2); tauAlt = tau; };
  el.querySelector('[data-a="entladen"]').onclick = () => { const tau = rech(); fuell(0, tau); if (geladen) L.mis(1); geladen = false; };
  L.R.r.oninput = rech; L.R.c.oninput = rech; rech();
};

// ---------- Elko-Polung ----------
P.elko = (el, ctx) => {
  const TYP = [
    { n: 'Bedrahteter Elko', streifen: 'minus', farbe: '#1d4f8f', sf: '#cfd8e3', txt: 'Beim bedrahteten Elko zeigt der helle Streifen mit den Minuszeichen zum Minus-Pad.' },
    { n: 'SMD-Elko (Becher)', streifen: 'minus', farbe: '#b9c0c7', sf: '#1b1b1b', txt: 'Beim SMD-Becher ist die dunkle Markierung auf dem Deckel die Minus-Seite.' },
    { n: 'Tantal-Kondensator', streifen: 'plus', farbe: '#e0a020', sf: '#6b3a16', txt: 'Achtung Falle: Beim Tantal markiert der Strich das PLUS!' }
  ];
  let r = 0, dreh = 0, plusLinks = true, fertig = false;
  const L = lab(el, {
    vb: '0 0 360 220',
    svg: `<rect x="20" y="20" width="320" height="180" rx="10" fill="var(--mask)"/><g id="e-pads"></g><g id="e-teil" style="transition:transform .35s"><g id="e-dreh" style="transform-origin:180px 60px;transition:transform .3s"><g id="e-body"></g></g></g>`,
    oben: `<button class="btn zweit klein" data-a="drehen">${icon('nochmal')} Drehen</button><button class="btn klein" data-a="setzen">Einsetzen</button>`,
    werte: [['t', 'Bauteil'], ['n', 'Runde']],
    missionen: ['Bedrahteten Elko richtig einsetzen.', 'SMD-Elko richtig einsetzen.', 'Tantal richtig einsetzen.'],
    schluss: 'Polung immer zweimal prüfen: Ein falsch gepolter Elko kann sich aufblähen oder platzen.'
  }, ctx);
  const runde = () => {
    const T = TYP[r]; dreh = Math.random() < 0.5 ? 180 : 0; plusLinks = Math.random() < 0.5; fertig = false;
    L.q('#e-pads').innerHTML = `<rect x="100" y="140" width="40" height="30" rx="4" fill="var(--cu)"/><rect x="220" y="140" width="40" height="30" rx="4" fill="var(--cu)"/><text x="${plusLinks ? 120 : 240}" y="194" text-anchor="middle" class="t-l" fill="var(--silk)">+</text><text x="${plusLinks ? 240 : 120}" y="194" text-anchor="middle" class="t-l" fill="var(--silk)">−</text><rect x="96" y="132" width="168" height="46" rx="6" fill="none" stroke="var(--silk)" stroke-dasharray="5 4"/>`;
    L.q('#e-body').innerHTML = T.streifen === 'minus' && r === 1
      ? `<rect x="125" y="35" width="110" height="50" rx="8" fill="${T.farbe}"/><circle cx="180" cy="60" r="22" fill="#d6dbe0"/><path d="M158 60 a22 22 0 0 1 22 -22 v44 a22 22 0 0 1 -22 -22z" fill="${T.sf}"/>`
      : `<rect x="125" y="35" width="110" height="50" rx="${r === 2 ? 6 : 22}" fill="${T.farbe}"/><rect x="129" y="35" width="22" height="50" fill="${T.sf}"/><text x="140" y="66" text-anchor="middle" class="t-s" fill="${r === 2 ? '#fff' : '#1d4f8f'}">${T.streifen === 'plus' ? '+' : '−'}</text>`;
    L.q('#e-teil').style.transform = 'translate(0,0) scale(1)'; L.q('#e-teil').style.opacity = 1;
    L.q('#e-dreh').style.transform = `rotate(${dreh}deg)`;
    L.w('t', T.n); L.w('n', `${r + 1} von 3`); L.melde('Dreh das Bauteil passend und setze es auf die Pads.');
  };
  L.q('[data-a="drehen"]').onclick = () => { if (fertig) return; dreh = (dreh + 180) % 360; L.q('#e-dreh').style.transform = `rotate(${dreh}deg)`; };
  L.q('[data-a="setzen"]').onclick = () => {
    if (fertig) return;
    const T = TYP[r], streifenLinks = dreh === 0;
    const ziel = T.streifen === 'minus' ? !plusLinks : plusLinks;
    const ok = streifenLinks === ziel;
    const teil = L.q('#e-teil');
    if (ok) {
      fertig = true; teil.style.transform = 'translate(0px,95px) scale(.9)'; ctx.piep(1500, 0.08); L.melde('Richtig gepolt! ' + T.txt, 'ok'); L.mis(r);
      setTimeout(() => { r++; if (r < 3) runde(); }, 1600);
    } else {
      teil.style.transform = 'translate(0px,95px) scale(1.25)'; teil.style.opacity = 0.75; ctx.piep(200, 0.3);
      L.melde('Falsch gepolt! Der Elko bläht sich auf – im echten Gerät kann er platzen. ' + T.txt, 'gefahr');
      setTimeout(() => { teil.style.transform = 'translate(0,0) scale(1)'; teil.style.opacity = 1; }, 1500);
    }
  };
  runde();
};

// ---------- LED-Rechner ----------
P.led = (el, ctx) => {
  const US = [3, 5, 9, 12], FARBE = [['rot', 2.0, '#ff4a3a'], ['gelb', 2.1, '#ffd23a'], ['grün', 2.2, '#4cff6a'], ['blau', 3.0, '#4a8cff'], ['weiß', 3.1, '#ffffff']];
  let us = 5, fb = 0, tipp = null;
  const L = lab(el, {
    svg: schleife(60, 40, 300, 170).replace(/<g transform[^]*$/, '') + batterieG(60, 105, 'U', 36, 70) + `<rect x="150" y="28" width="60" height="24" fill="var(--pcb2)"/>${widerstandG(155, 40, 50, ['rot', 'rot', 'braun', 'gold'], 16)}<rect x="280" y="80" width="40" height="50" fill="var(--pcb2)"/><g id="led-g" transform="translate(300 100)"></g>`,
    oben: `<div class="umschalter" aria-label="Versorgung">${US.map((u) => `<button data-u="${u}" class="${u === us ? 'an' : ''}">${u} V</button>`).join('')}</div><div class="umschalter" aria-label="Farbe">${FARBE.map((f, i) => `<button data-f="${i}" class="${i === fb ? 'an' : ''}">${f[0]}</button>`).join('')}</div>`,
    regler: [{ id: 'i', l: 'Gewünschter Strom', min: 2, max: 25, step: 1, v: 20 }],
    werte: [['r', 'Vorwiderstand genau'], ['n', 'Nächster Normwert'], ['ii', 'Strom mit Normwert']],
    unten: `<div class="eingabe"><label for="led-t">Deine Schätzung:</label><input id="led-t" inputmode="decimal" placeholder="Ohm"><span>Ω</span><button class="btn klein" data-p>Prüfen</button></div>`,
    missionen: ['Rechne den Vorwiderstand selbst und tippe ihn ein (bis 10 % daneben zählt).', 'Probiere eine blaue LED an 3 V.', 'Gib absichtlich einen zu kleinen Widerstand ein (zum Beispiel 10 Ω).'],
    schluss: 'R = (U Versorgung − U LED) ÷ I. Dann den nächsthöheren Normwert nehmen.'
  }, ctx);
  const rech = () => {
    const [nm, uf, col] = FARBE[fb], i = L.val('i') / 1000;
    L.o('i', L.val('i') + ' mA');
    const ur = us - uf;
    let iLed = 0;
    if (ur <= 0.2) {
      L.w('r', '–'); L.w('n', '–'); L.w('ii', '0 A', 'warn');
      L.melde(`${us} V reichen für eine ${nm}e LED (etwa ${de(uf, 1)} V) nicht: Sie bleibt dunkel.`, 'warn'); if (fb === 3 && us === 3) L.mis(1);
    } else {
      const r = ur / i, n = normwert(r); iLed = ur / n;
      L.w('r', si(r, 'Ω')); L.w('n', si(n, 'Ω')); L.w('ii', si(iLed, 'A'));
      L.melde(`(${us} V − ${de(uf, 1)} V) ÷ ${si(i, 'A')} = ${si(r, 'Ω')}`);
      if (tipp !== null) {
        const it = ur / tipp; iLed = it;
        if (it > 0.03) { L.melde(`Mit ${si(tipp, 'Ω')} flössen ${si(it, 'A')} – zu viel! Die LED wird heiß und stirbt.`, 'gefahr'); L.mis(2); }
        else if (Math.abs(tipp - r) <= r * 0.1) { L.melde(`Richtig gerechnet: ${si(r, 'Ω')}. Im Laden: ${si(n, 'Ω')}.`, 'ok'); L.mis(0); }
        else L.melde(`Deine ${si(tipp, 'Ω')} ergeben ${si(it, 'A')}. Gerechnet wären es ${si(r, 'Ω')}.`, 'warn');
      }
    }
    const warn = iLed > 0.03;
    L.q('#led-g').innerHTML = ledG(0, 0, warn ? '#ff2a1a' : col, 'led-gl');
    L.an('#led-gl', warn ? 1 : clamp(iLed / 0.02, 0, 1) * 0.8);
    L.punkte(iLed > 0, geschwind(iLed / 0.02));
  };
  el.querySelectorAll('[data-u]').forEach((b) => b.onclick = () => { us = +b.dataset.u; tipp = null; el.querySelectorAll('[data-u]').forEach((x) => x.classList.toggle('an', x === b)); rech(); });
  el.querySelectorAll('[data-f]').forEach((b) => b.onclick = () => { fb = +b.dataset.f; tipp = null; el.querySelectorAll('[data-f]').forEach((x) => x.classList.toggle('an', x === b)); rech(); });
  const pruef = () => { const v = zahlLesen(L.q('#led-t').value); tipp = Number.isFinite(v) && v > 0 ? v : null; rech(); };
  L.q('[data-p]').onclick = pruef; L.q('#led-t').onkeydown = (e) => { if (e.key === 'Enter') pruef(); };
  L.R.i.oninput = () => { tipp = null; rech(); };
  rech();
  L.q('.eingabe').insertAdjacentHTML('afterend', '<p class="leise">LED-Spannungen sind typische Werte. Genau steht es im Datenblatt.</p>');
};

// ---------- Transistor als Wasserhahn ----------
P.transistor = (el, ctx) => {
  let schalter = false, gedrueckt = false;
  const L = lab(el, {
    vb: '0 0 360 220',
    svg: `<rect x="20" y="90" width="120" height="16" rx="8" fill="#0007" stroke="var(--sn)"/><rect id="t-b" x="22" y="92" width="116" height="12" rx="6" fill="#6cb6ff" style="transform-box:fill-box;transform-origin:left;transform:scaleX(0)"/><text x="80" y="82" text-anchor="middle" class="t-xs" fill="var(--silk)">Basis (klein)</text>
      <rect x="150" y="40" width="40" height="140" rx="6" fill="#1b1b1b"/><text x="170" y="114" text-anchor="middle" class="t-xs" fill="#ccc">NPN</text>
      <rect x="200" y="70" width="110" height="56" rx="10" fill="#0007" stroke="var(--sn)"/><rect id="t-c" x="203" y="73" width="104" height="50" rx="8" fill="#3a8fd8" style="transform-box:fill-box;transform-origin:left;transform:scaleX(0)"/><text x="255" y="146" text-anchor="middle" class="t-xs" fill="var(--silk)">Kollektor (groß)</text>
      ${lampeG(330, 60, 't-gl', 0.7)}`,
    oben: `<button class="btn zweit klein" data-m>${icon('hand')} Schaltermodus</button>`,
    regler: [{ id: 'b', l: 'Basisstrom', min: 0, max: 2, step: 0.05, v: 0 }],
    werte: [['ib', 'Basisstrom'], ['ic', 'Kollektorstrom'], ['v', 'Verstärkung']],
    unten: '<button class="btn breit" data-t hidden style="margin-top:10px;min-height:60px;touch-action:none">Taste gedrückt halten</button>',
    missionen: ['Lampe halb hell: Kollektorstrom um 100 mA.', 'Ganz auf: Der Transistor ist voll durchgeschaltet.', 'Im Schaltermodus die Taste drücken.'],
    schluss: 'Ein kleiner Basisstrom steuert einen großen Kollektorstrom.'
  }, ctx);
  const rech = () => {
    const ib = (schalter ? (gedrueckt ? 2 : 0) : L.val('b')) / 1000, ic = Math.min(100 * ib, 0.2);
    L.o('b', de(ib * 1000, 2) + ' mA');
    L.w('ib', si(ib, 'A')); L.w('ic', si(ic, 'A')); L.w('v', ic >= 0.2 ? 'gesättigt' : '× 100');
    L.q('#t-b').style.transform = `scaleX(${(ib / 0.002).toFixed(3)})`; L.q('#t-c').style.transform = `scaleX(${(ic / 0.2).toFixed(3)})`;
    L.an('#t-gl', (ic / 0.2) ** 1.5);
    if (!schalter && ic >= 0.09 && ic <= 0.11) L.mis(0);
    if (!schalter && ic >= 0.2) L.mis(1);
    if (schalter && gedrueckt) L.mis(2);
  };
  const t = L.q('[data-t]');
  L.q('[data-m]').onclick = (e) => { schalter = !schalter; e.currentTarget.classList.toggle('zweit', !schalter); t.hidden = !schalter; L.R.b.closest('label').style.display = schalter ? 'none' : ''; rech(); };
  const an = (e) => { e.preventDefault(); gedrueckt = true; rech(); }, aus = () => { gedrueckt = false; rech(); };
  t.addEventListener('pointerdown', an); ['pointerup', 'pointerleave', 'pointercancel'].forEach((k) => t.addEventListener(k, aus));
  t.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') an(e); }); t.addEventListener('keyup', aus);
  L.R.b.oninput = rech; rech();
};

// ---------- Spannungsregler: Hitze-Rechner ----------
P.linreg = (el, ctx) => {
  const L = lab(el, {
    vb: '0 0 360 210',
    svg: `<g transform="translate(110 30)"><rect x="0" y="0" width="80" height="20" fill="#9aa1a8"/>${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${4 + i * 13}" y="-36" width="8" height="36" fill="#8d949b"/>`).join('')}<rect x="10" y="20" width="60" height="60" rx="4" fill="#1b1b1b"/><text x="40" y="56" text-anchor="middle" class="t-xs" fill="#ccc">5 V</text><path d="M24 80 v40 M40 80 v40 M56 80 v40" stroke="var(--sn)" stroke-width="4"/><rect id="lr-hitze" x="-10" y="-40" width="100" height="125" rx="20" fill="#ff5a2a" opacity="0"/>
      <text x="24" y="136" text-anchor="middle" class="t-xs" fill="var(--silk)">Ein</text><text x="40" y="136" text-anchor="middle" class="t-xs" fill="var(--silk)">GND</text><text x="56" y="136" text-anchor="middle" class="t-xs" fill="var(--silk)">Aus</text></g>
      <g transform="translate(290 20)"><rect x="0" y="0" width="22" height="150" rx="11" fill="#0007" stroke="var(--sn)"/><rect id="lr-th" x="4" y="4" width="14" height="142" rx="7" fill="#ff5a52" style="transform-box:fill-box;transform-origin:bottom;transform:scaleY(0);transition:transform .25s"/><circle cx="11" cy="160" r="14" fill="#ff5a52"/></g>`,
    regler: [{ id: 'u', l: 'Eingangsspannung', min: 5, max: 24, step: 0.5, v: 12 }, { id: 'i', l: 'Laststrom', min: 0, max: 1, step: 0.05, v: 0.3 }],
    werte: [['a', 'Ausgang'], ['p', 'Wärme (Verlust)'], ['d', 'Differenz']],
    missionen: ['Senke die Eingangsspannung, bis der Ausgang absackt.', 'Erzeuge mehr als 5 W Wärme.', 'Stelle 9 V und 0,5 A ein: Wie viel Wärme entsteht?'],
    schluss: 'Wärme = (Ein − Aus) × Strom. Der Regler braucht etwa 2 V Abstand.'
  }, ctx);
  const rech = () => {
    const u = L.val('u'), i = L.val('i'), ua = u >= 7 ? 5 : Math.max(0, u - 2), p = (u - ua) * i;
    L.o('u', de(u, 1) + ' V'); L.o('i', de(i, 2) + ' A');
    L.w('a', fx(ua, 1) + ' V', ua < 5 ? 'warn' : ''); L.w('p', fx(p, 1) + ' W', p > 6 ? 'gefahr' : p > 2 ? 'warn' : ''); L.w('d', fx(u - ua, 1) + ' V');
    L.q('#lr-th').style.transform = `scaleY(${clamp(p / 8, 0, 1).toFixed(3)})`; L.an('#lr-hitze', clamp(p / 8, 0, 1) * 0.5);
    L.melde(ua < 5 ? 'Zu wenig Abstand: Der Ausgang sackt ab, die Elektronik dahinter spinnt.' : p > 6 ? 'Viel zu heiß: Der Regler schaltet sich ab oder geht kaputt.' : p > 2 ? 'Über 2 W: Ein Kühlkörper ist nötig.' : 'Alles im grünen Bereich.', ua < 5 || p > 6 ? 'gefahr' : p > 2 ? 'warn' : 'ok');
    if (u < 7) L.mis(0); if (p > 5) L.mis(1); if (u === 9 && Math.abs(i - 0.5) < 0.01) L.mis(2);
  };
  L.R.u.oninput = rech; L.R.i.oninput = rech; rech();
};

// ---------- Quarz: Herzschlag ----------
P.quarz = (el, ctx) => {
  let drin = true, warRaus = false;
  let wave = 'M0 70'; for (let x = 0; x < 400; x += 20) wave += ` V${(x / 20) % 2 ? 30 : 70} H${x + 20}`;
  const L = lab(el, {
    vb: '0 0 360 230',
    svg: `<rect x="14" y="14" width="200" height="90" rx="6" fill="#08160f" stroke="var(--sn)"/><svg x="18" y="18" width="192" height="82" overflow="hidden"><g id="q-w" class="pk" style="--d:-40px;--t:.5s"><path d="${wave}" fill="none" stroke="#7dffa8" stroke-width="3"/></g><path id="q-flach" d="M0 70 H200" stroke="#7dffa8" stroke-width="3" opacity="0"/></svg>
      <rect x="60" y="130" width="80" height="70" rx="4" fill="#1b1b1b"/><text x="100" y="170" text-anchor="middle" class="t-xs" fill="#ccc">CPU</text><g id="q-q" class="tap"><rect x="150" y="150" width="50" height="44" fill="transparent"/><rect x="156" y="156" width="40" height="22" rx="11" fill="#c8cfd6"/><text x="176" y="200" text-anchor="middle" class="t-xs" fill="var(--silk)">Quarz</text></g>
      <g transform="translate(240 30)"><rect width="104" height="170" rx="10" fill="#2b2f33"/>${[0, 1, 2].map((i) => `<rect class="q-led" x="16" y="${20 + i * 46}" width="72" height="30" rx="6" fill="#4cc38a" style="animation:${i % 2 ? 'flacker' : 'flacker'} ${0.8 + i * 0.3}s steps(2) infinite"/>`).join('')}</g>`,
    oben: `<button class="btn klein" data-q>Quarz entfernen</button>`,
    werte: [['u', 'Betriebsspannung'], ['t', 'Takt']],
    missionen: ['Entferne den Quarz: Alles erstarrt, obwohl die Spannung stimmt.', 'Setze ihn wieder ein.'],
    schluss: 'Tot trotz Strom? Dann den Takt prüfen.'
  }, ctx);
  const draw = () => {
    L.q('#q-w').classList.toggle('aus', !drin); L.an('#q-flach', drin ? 0 : 1);
    el.querySelectorAll('.q-led').forEach((x) => { x.style.animationPlayState = drin ? 'running' : 'paused'; });
    L.q('#q-q').setAttribute('opacity', drin ? 1 : 0.25);
    L.w('u', '5,0 V'); L.w('t', drin ? 'läuft' : 'steht', drin ? '' : 'gefahr');
    L.q('[data-q]').textContent = drin ? 'Quarz entfernen' : 'Quarz einsetzen';
    L.melde(drin ? 'Der Takt läuft: Der Prozessor arbeitet.' : 'Spannung da, aber kein Takt: Das Gerät wirkt tot.', drin ? 'ok' : 'warn');
  };
  const tog = () => { drin = !drin; if (!drin) { warRaus = true; L.mis(0); } else if (warRaus) L.mis(1); draw(); };
  L.q('[data-q]').onclick = tog; L.q('#q-q').onclick = tog; draw();
};

// ---------- Spule: Schwungrad ----------
P.spule = (el, ctx) => {
  let an = false, diode = false, warAn = false;
  const L = lab(el, {
    vb: '0 0 360 220',
    svg: `<path d="M60 40 H300 V170 H60 Z" fill="none" stroke="var(--cu)" stroke-width="5"/>${batterieG(60, 105, '12 V', 36, 70)}<rect x="150" y="26" width="90" height="28" fill="var(--pcb2)"/><path d="M150 40 ${[0, 1, 2, 3, 4].map(() => 'c4 -22 14 -22 18 0').join(' ')}" fill="none" stroke="var(--sn)" stroke-width="4"/><text x="195" y="72" text-anchor="middle" class="t-xs" fill="var(--silk)">Spule</text>
      ${lampeG(300, 100, 'sp-gl', 0.7)}<g id="sp-d" opacity="0"><path d="M150 40 V0 H240 V40" fill="none" stroke="var(--sn)" stroke-width="3"/><path d="M186 -10 l18 10 -18 10z" fill="var(--sn)" transform="translate(0 0)"/></g>
      <g id="sp-blitz" opacity="0"><path d="M120 100 l-20 30 h18 l-14 30 34 -40 h-18 l14 -20z" fill="#ffe27a"/><text x="160" y="140" class="t-s" fill="#ffe27a">Spannungsspitze!</text></g>
      <rect x="80" y="190" width="200" height="14" rx="7" fill="#0007"/><rect id="sp-i" x="80" y="190" width="200" height="14" rx="7" fill="var(--cu2)" style="transform-box:fill-box;transform-origin:left;transform:scaleX(0)"/><text x="80" y="184" class="t-xs" fill="var(--mute)">Strom</text>`,
    oben: `<button class="btn klein" data-s>Einschalten</button><button class="btn zweit klein" data-d>Schutzdiode einbauen</button>`,
    werte: [['z', 'Zustand']],
    missionen: ['Einschalten: Der Strom steigt langsam an.', 'Ohne Diode ausschalten: Eine Spannungsspitze entsteht.', 'Mit Schutzdiode ausschalten: Der Strom klingt sanft ab.'],
    schluss: 'Spulen wehren sich gegen Änderungen. Die Schutzdiode fängt die Spitze ab.'
  }, ctx);
  const bar = L.q('#sp-i'), blitz = L.q('#sp-blitz');
  const draw = (ereignis) => {
    bar.style.transition = an ? 'transform 1.6s cubic-bezier(.2,.6,.3,1)' : diode ? 'transform 1.2s ease-out' : 'transform .05s';
    requestAnimationFrame(() => (bar.style.transform = `scaleX(${an ? 1 : 0})`));
    L.an('#sp-gl', an ? 0.9 : 0); L.an('#sp-d', diode ? 1 : 0);
    L.q('[data-s]').textContent = an ? 'Ausschalten' : 'Einschalten';
    L.q('[data-d]').textContent = diode ? 'Schutzdiode entfernen' : 'Schutzdiode einbauen';
    if (ereignis === 'aus' && !diode) { blitz.style.transition = 'none'; blitz.setAttribute('opacity', 1); requestAnimationFrame(() => { blitz.style.transition = 'opacity 1.2s'; blitz.setAttribute('opacity', 0); }); }
    L.w('z', an ? 'Strom steigt …' : ereignis === 'aus' ? (diode ? 'klingt sanft ab' : 'Spitze!') : 'aus', ereignis === 'aus' && !diode ? 'gefahr' : '');
  };
  L.q('[data-s]').onclick = () => {
    an = !an;
    if (an) { warAn = true; L.mis(0); L.melde('Der Strom kommt nur langsam in Schwung.'); draw('an'); }
    else { if (warAn && !diode) { L.mis(1); L.melde('Ohne Diode entsteht beim Ausschalten eine hohe Spannungsspitze. Sie kann Transistoren zerstören.', 'warn'); } if (warAn && diode) { L.mis(2); L.melde('Die Diode lässt den Strom im Kreis auslaufen: keine Spitze.', 'ok'); } draw('aus'); }
  };
  L.q('[data-d]').onclick = () => { diode = !diode; draw(); };
  draw();
};

// ---------- Trafo: Windungs-Regler ----------
P.trafo = (el, ctx) => {
  let ac = true, warDC = false;
  const L = lab(el, {
    vb: '0 0 360 220',
    svg: `<rect x="20" y="30" width="110" height="150" rx="10" fill="#ff5a5214" stroke="#ff5a52" stroke-width="3"/><path d="M34 46 l10 -18 10 18z" fill="#ff5a52"/><text x="44" y="44" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">!</text><text x="75" y="196" text-anchor="middle" class="t-xs" fill="#ffaaa4">Primär: Netz – tabu</text>
      <rect x="140" y="40" width="80" height="130" rx="4" fill="#5a5f66"/><rect x="150" y="50" width="60" height="110" fill="#3a3f44"/><g id="tr-1"></g><g id="tr-2"></g><text x="290" y="196" text-anchor="middle" class="t-xs" fill="var(--silk)">Sekundär</text>`,
    oben: `<div class="umschalter"><button data-m="ac" class="an">Eingang AC</button><button data-m="dc">Eingang DC</button></div>`,
    regler: [{ id: 'n1', l: 'Windungen primär', min: 100, max: 2000, step: 50, v: 1000 }, { id: 'n2', l: 'Windungen sekundär', min: 10, max: 2000, step: 10, v: 100 }],
    werte: [['e', 'Eingang'], ['a', 'Ausgang']],
    missionen: ['Stelle etwa 12 V am Ausgang ein.', 'Schalte den Eingang auf DC.', 'Mehr Windungen sekundär als primär: Die Spannung steigt.'],
    schluss: 'U aus = U ein × N2 ÷ N1 – und nur mit Wechselspannung.'
  }, ctx);
  const spule = (x, n, f) => { const k = clamp(Math.round(n / 100), 1, 20), hh = 100 / k; return Array.from({ length: k }, (_, i) => `<rect x="${x}" y="${55 + i * hh}" width="34" height="${Math.max(2, hh - 1.5)}" rx="2" fill="${f}"/>`).join(''); };
  const rech = () => {
    const n1 = L.val('n1'), n2 = L.val('n2'), ua = ac ? 230 * n2 / n1 : 0;
    L.o('n1', n1); L.o('n2', n2);
    L.q('#tr-1').innerHTML = spule(120, n1, '#b87333'); L.q('#tr-2').innerHTML = spule(206, n2, '#d4844a');
    L.w('e', ac ? '230 V ∿' : '230 V ⎓'); L.w('a', ac ? fx(ua, 1) + ' V ∿' : '0 V', ac ? '' : 'warn');
    L.melde(ac ? (n2 > n1 ? 'Mehr Windungen sekundär: Die Spannung steigt (Aufwärts-Trafo).' : 'Weniger Windungen sekundär: Die Spannung sinkt.') : 'Gleichspannung erzeugt kein wechselndes Magnetfeld: Am Ausgang kommt nichts an.', ac ? '' : 'warn');
    if (ac && ua >= 11 && ua <= 13) L.mis(0); if (!ac) L.mis(1); if (ac && n2 > n1) L.mis(2);
  };
  el.querySelectorAll('[data-m]').forEach((b) => b.onclick = () => { ac = b.dataset.m === 'ac'; if (!ac) warDC = true; el.querySelectorAll('[data-m]').forEach((x) => x.classList.toggle('an', x === b)); rech(); });
  L.R.n1.oninput = rech; L.R.n2.oninput = rech; rech();
  L.q('.regler').insertAdjacentHTML('afterend', '<p class="leise">Simulation. An einem echten Netztrafo liegt die Primärseite an 230 V: nicht anfassen.</p>');
};

// ---------- Relais: Klick-Simulator ----------
P.relais = (el, ctx) => {
  let an = false, phase = 0, oxid = false;
  const L = lab(el, {
    vb: '0 0 360 220',
    svg: `<rect x="30" y="80" width="70" height="90" rx="6" fill="#1d4f8f"/>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<line x1="30" y1="${90 + i * 12}" x2="100" y2="${90 + i * 12}" stroke="#b87333" stroke-width="5"/>`).join('')}<text x="65" y="190" text-anchor="middle" class="t-xs" fill="var(--silk)">Spule</text>
      <g class="tap" id="re-sp"><rect x="24" y="74" width="82" height="102" fill="transparent"/></g>
      <circle cx="130" cy="125" r="6" fill="var(--sn)"/><g id="re-anker" style="transform-origin:130px 125px;transition:transform .15s"><rect x="128" y="119" width="120" height="10" rx="4" fill="var(--sn)"/></g>
      <rect x="250" y="88" width="14" height="14" fill="var(--cu)"/><text x="270" y="100" class="t-xs" fill="var(--silk)">NO</text><rect x="250" y="146" width="14" height="14" fill="var(--cu)"/><text x="270" y="158" class="t-xs" fill="var(--silk)">NC</text>
      <g id="re-l1">${lampeG(320, 60, 're-g1', 0.55)}</g><g id="re-l2">${lampeG(320, 180, 're-g2', 0.55)}</g><text x="300" y="30" class="t-xs" fill="var(--mute)">Lampe an NO</text><text x="296" y="214" class="t-xs" fill="var(--mute)">Lampe an NC</text>`,
    oben: `<button class="btn klein" data-s>Spule einschalten</button>`,
    werte: [['z', 'Spule']],
    unten: '<div class="phase"></div>',
    missionen: ['Schalte die Spule ein: Der Anker klappt um.', 'Puzzle: Lampe soll im Ruhezustand leuchten.', 'Fehler-Runde: Woran liegt das Flackern?'],
    schluss: 'Ein Relais ist ein Schalter, den ein kleiner Strom umlegt.'
  }, ctx);
  const draw = () => {
    L.q('#re-anker').style.transform = `rotate(${an ? -10 : 10}deg)`;
    L.an('#re-g1', an ? 0.95 : 0); L.an('#re-g2', an ? 0 : 0.95);
    L.q('#re-l1').classList.toggle('flacker', oxid && an);
    L.w('z', an ? 'an: NO geschlossen' : 'aus: NC geschlossen');
    L.q('[data-s]').textContent = an ? 'Spule ausschalten' : 'Spule einschalten';
  };
  const ph = () => {
    const box = L.q('.phase');
    if (phase === 1) {
      box.innerHTML = `<div class="karte zinn" style="margin:12px 0 0"><b>Puzzle:</b> Eine Warnlampe soll leuchten, solange die Spule <b>aus</b> ist. An welchen Kontakt kommt sie?<div class="wahl quer"><button data-p="NO">NO (Schließer)</button><button data-p="NC">NC (Öffner)</button></div></div>`;
      box.querySelectorAll('[data-p]').forEach((b) => b.onclick = () => { if (b.dataset.p === 'NC') { b.classList.add('richtig'); L.melde('Richtig: NC ist im Ruhezustand geschlossen.', 'ok'); L.mis(1); phase = 2; setTimeout(ph, 900); } else { b.classList.add('falsch'); L.melde('NO schließt erst, wenn die Spule anzieht.', 'warn'); } });
    } else if (phase === 2) {
      oxid = true; an = true; draw();
      box.innerHTML = `<div class="karte zinn" style="margin:12px 0 0"><b>Fehler-Runde:</b> Nach Jahren flackert die Lampe am NO-Kontakt. Was ist die wahrscheinliche Ursache?<div class="wahl"><button data-f="1">Kontakte oxidiert oder abgebrannt</button><button data-f="0">Die Lampe ist zu hell</button><button data-f="0">Die Spule hat zu viele Windungen</button></div></div>`;
      box.querySelectorAll('[data-f]').forEach((b) => b.onclick = () => { if (b.dataset.f === '1') { b.classList.add('richtig'); oxid = false; draw(); L.melde('Richtig. Abhilfe: Relais tauschen; Kontakte nur reinigen, wenn das Relais dafür gemacht ist.', 'ok'); L.mis(2); phase = 3; } else { b.classList.add('falsch'); } });
    } else box.innerHTML = '';
  };
  const tog = () => { an = !an; ctx.piep(an ? 600 : 400, 0.03); draw(); if (an && phase === 0) { L.mis(0); phase = 1; ph(); } };
  L.q('[data-s]').onclick = tog; L.q('#re-sp').onclick = tog; draw();
};

// ---------- Gummitaste zerlegen ----------
P.taste = (el, ctx) => {
  let offen = false; const gesehen = new Set();
  const INFO = { k: 'Tastenkappe: Kunststoff, nur Mechanik.', m: 'Gummimatte: Unter jeder Taste sitzt eine leitende Pille aus Kohle.', p: 'Platine: zwei kammartige Kontaktflächen. Die Pille verbindet sie – das ist der Tastendruck.' };
  const L = lab(el, {
    vb: '0 0 360 240',
    svg: `<g id="ta-k" class="tap" style="transition:transform .4s"><rect x="110" y="60" width="140" height="40" rx="10" fill="#e9e6dc" stroke="#9aa1a8" stroke-width="2"/><rect x="100" y="50" width="160" height="60" fill="transparent"/></g>
      <g id="ta-m" class="tap" style="transition:transform .4s"><path d="M80 120 H140 Q150 100 180 100 Q210 100 220 120 H280 V134 H80 Z" fill="#6a6f75"/><rect x="164" y="122" width="32" height="10" rx="3" fill="#1b1b1b"/><rect x="70" y="96" width="220" height="44" fill="transparent"/></g>
      <g id="ta-p" class="tap" style="transition:transform .4s"><rect x="70" y="140" width="220" height="20" fill="var(--mask)"/><path d="M160 140 v-4 h8 v4 M172 140 v-4 h8 v4 M184 140 v-4 h8 v4" stroke="var(--cu2)" stroke-width="3" fill="none"/><rect x="66" y="132" width="228" height="36" fill="transparent"/></g>
      <text id="ta-kon" x="180" y="200" text-anchor="middle" class="t-s" fill="#7dffa8" opacity="0">Kontakt!</text>`,
    oben: `<button class="btn klein" data-z>Zerlegen</button><button class="btn zweit klein" data-d style="touch-action:none">Drücken</button>`,
    missionen: ['Zerlege die Taste.', 'Tippe alle drei Schichten an.', 'Zusammenbauen und drücken: Die Pille schließt den Kontakt.'],
    schluss: 'Schmutz auf Pille oder Kontakt ist die häufigste Ursache für schwergängige Tasten.'
  }, ctx);
  const lage = (druck = false) => {
    L.q('#ta-k').style.transform = offen ? 'translateY(-46px)' : druck ? 'translateY(8px)' : 'none';
    L.q('#ta-m').style.transform = offen ? 'translateY(-10px)' : druck ? 'translateY(6px)' : 'none';
    L.q('#ta-p').style.transform = offen ? 'translateY(36px)' : 'none';
    L.q('[data-z]').textContent = offen ? 'Zusammenbauen' : 'Zerlegen';
    L.an('#ta-kon', druck && !offen ? 1 : 0);
  };
  L.q('[data-z]').onclick = () => { offen = !offen; if (offen) L.mis(0); lage(); };
  ['k', 'm', 'p'].forEach((k) => L.q('#ta-' + k).onclick = () => { L.melde(INFO[k]); if (offen) { gesehen.add(k); if (gesehen.size === 3) L.mis(1); } });
  const d = L.q('[data-d]');
  d.addEventListener('pointerdown', (e) => { e.preventDefault(); lage(true); if (!offen) { L.mis(2); ctx.piep(1800, 0.05); } else L.melde('Erst zusammenbauen, sonst berührt die Pille nichts.', 'warn'); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach((k) => d.addEventListener(k, () => lage(false)));
  lage();
};

// ---------- Labornetzteil: Einschalt-Simulation ----------
P.labornetzteil = (el, ctx) => {
  let ein = false, geraet = 0, beantwortet = new Set();
  const G = [{ n: 'Gerät 1 (repariert)', kurz: false, i: 0.15 }, { n: 'Gerät 2 (repariert)', kurz: true }];
  const L = lab(el, {
    vb: '0 0 360 200',
    svg: `<rect x="20" y="20" width="200" height="160" rx="12" fill="#2b2f33" stroke="var(--sn)"/><rect x="36" y="36" width="76" height="44" rx="4" fill="#08160f"/><rect x="128" y="36" width="76" height="44" rx="4" fill="#08160f"/>
      <text id="ln-v" x="106" y="66" text-anchor="end" font-family="ui-monospace,Menlo,monospace" font-size="20" fill="#ff7a5a">0,00</text><text id="ln-a" x="198" y="66" text-anchor="end" font-family="ui-monospace,Menlo,monospace" font-size="20" fill="#7dffa8">0,000</text>
      <text x="74" y="96" text-anchor="middle" class="t-xs" fill="var(--mute)">Volt</text><text x="166" y="96" text-anchor="middle" class="t-xs" fill="var(--mute)">Ampere</text><circle id="ln-cc" cx="120" cy="140" r="8" fill="#ff5a52" opacity=".15"/><text x="134" y="144" class="t-xs" fill="var(--mute)">Strombegrenzung aktiv</text>
      <rect x="250" y="60" width="90" height="80" rx="8" fill="var(--pcb2)" stroke="var(--cu)"/><text id="ln-g" x="295" y="104" text-anchor="middle" class="t-xs" fill="var(--silk)">Gerät 1</text><path d="M220 80 H250 M220 120 H250" stroke="#e5484d" stroke-width="3"/>`,
    oben: `<button class="btn klein" data-e>Einschalten</button>`,
    regler: [{ id: 'g', l: 'Strombegrenzung', min: 0.05, max: 3, step: 0.05, v: 2 }],
    werte: [['z', 'Ausgang 12 V']],
    unten: '<div class="frage"></div>',
    missionen: ['Begrenzung auf höchstens 0,5 A stellen und einschalten.', 'Anzeige von Gerät 1 deuten.', 'Anzeige von Gerät 2 deuten.'],
    schluss: 'Erst mit kleiner Strombegrenzung einschalten: So schadet ein übersehener Kurzschluss nicht.'
  }, ctx);
  const rech = () => {
    const g = L.val('g'), D = G[geraet];
    L.o('g', fx(g, 2) + ' A');
    L.q('#ln-g').textContent = D.n.split(' (')[0];
    let v = 0, i = 0, cc = false;
    if (ein) { if (D.kurz) { i = g; v = 0.4; cc = true; } else { i = Math.min(D.i, g); v = i < D.i ? 12 * i / D.i : 12; cc = i < D.i; } }
    L.q('#ln-v').textContent = fx(v, 2); L.q('#ln-a').textContent = fx(i, 3); L.an('#ln-cc', cc ? 1 : 0.15);
    L.w('z', ein ? (cc ? 'begrenzt' : 'normal') : 'aus', cc ? 'warn' : '');
    L.q('[data-e]').textContent = ein ? 'Ausschalten' : 'Einschalten';
  };
  const frage = () => {
    const box = L.q('.frage');
    if (!ein || beantwortet.has(geraet)) { box.innerHTML = ''; return; }
    box.innerHTML = `<div class="karte zinn" style="margin:12px 0 0"><b>Was zeigt die Anzeige bei ${G[geraet].n.split(' (')[0]}?</b><div class="wahl quer"><button data-a="0">Normal</button><button data-a="1">Kurzschluss</button></div></div>`;
    box.querySelectorAll('[data-a]').forEach((b) => b.onclick = () => {
      const ok = (b.dataset.a === '1') === G[geraet].kurz;
      if (ok) {
        b.classList.add('richtig'); beantwortet.add(geraet); L.mis(geraet + 1);
        L.melde(G[geraet].kurz ? 'Richtig: Strom am Limit, Spannung bricht ein – Kurzschluss. Ausschalten und suchen.' : 'Richtig: 12 V und ein kleiner, ruhiger Strom. So soll es sein.', 'ok');
        if (geraet === 0) setTimeout(() => { geraet = 1; ein = false; rech(); frage(); L.melde('Jetzt Gerät 2: wieder mit kleiner Begrenzung einschalten.'); }, 1400);
      } else { b.classList.add('falsch'); L.melde(G[geraet].kurz ? 'Sieh genau hin: Die Spannung ist fast 0, der Strom hängt an der Grenze.' : 'Die Spannung steht bei 12 V, der Strom ist klein und unter der Grenze.', 'warn'); }
    });
  };
  L.q('[data-e]').onclick = () => {
    ein = !ein; const g = L.val('g');
    if (ein && g > 1) L.melde('Begrenzung sehr hoch: Bei einem Fehler würden bis zu ' + fx(g, 1) + ' A fließen. Lieber klein anfangen.', 'warn');
    else if (ein) { L.melde('Gut: Mit kleiner Begrenzung eingeschaltet.', 'ok'); if (g <= 0.5) L.mis(0); }
    rech(); frage();
  };
  L.R.g.oninput = rech; rech();
};

export function labor(el, t, ctx) {
  const f = P[t.preset];
  if (!f) { el.innerHTML = '<p>Dieses Labor gibt es noch nicht.</p>'; return; }
  f(el, ctx, t);
}
