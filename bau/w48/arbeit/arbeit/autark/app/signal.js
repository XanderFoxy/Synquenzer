// Autark musizieren – Signalweg als SVG: Ton (Mikrofon → Gesangs-Effekt → Mischpult → Box, Instrumente, Handy) und Strom getrennt.
import { Z, esc, IC, L, lade, setupGeraete, pol, merken } from './app.js';
import { geraetSymInner } from './symbole.js';

const FARBE = { xlr: 'var(--xlr)', k63: 'var(--klinke)', k35: 'var(--klinke35)', usbc: 'var(--usb)', bt: 'var(--bt)', strom: 'var(--strom)', step: 'var(--klinke35)', ac: '#8b939c', gut: 'var(--led)' };
const KABEL = { xlr: ['XLR', 'XLR'], k63: ['Klinke 6,3 mm', '6,3'], k35: ['Klinke 3,5 mm', '3,5'], usbc: ['USB-C', 'USB-C'], bt: ['Bluetooth', 'BT'] };
const ARTFARBE = { mischpult: 'var(--xlr)', audio_interface: 'var(--xlr)', gesangseffekt: 'var(--bt)', effektgeraet: 'var(--klinke35)', synthesizer: 'var(--klinke)', keyboard: 'var(--klinke)', groovebox: 'var(--midi)', recorder: 'var(--usb)', lautsprecher: 'var(--usb)', mikrofon: 'var(--xlr)', handy: 'var(--bt)', gitarre: 'var(--klinke35)' };
const W = 400; const SX = 8; const SW = 104; const MX = 150; const MW = 96; const PX = 290; const PW = 102; const ZH = 62; const NH = 46; const OBEN = 34;

function zeilen(name, max = 17) {
  const n = String(name).replace(/\s*\([^)]*\)\s*/g, ' ').trim();
  if (n.length <= max) return [n];
  const w = n.split(' '); let a = '';
  while (w.length && (a + ' ' + w[0]).trim().length <= max) a = (a + ' ' + w.shift()).trim();
  if (!a) { a = n.slice(0, max - 1) + '…'; return [a]; }
  let b = w.join(' ');
  if (b.length > max) b = b.slice(0, max - 1) + '…';
  return b ? [a, b] : [a];
}

function knoten(x, y, w, art, name, sub, opt = {}) {
  const z = zeilen(name, Math.floor((w - 14) / 6.4));
  const f = ARTFARBE[art] || 'var(--alu)';
  const dash = opt.geist ? ' stroke-dasharray="4 4"' : '';
  let t = `<g class="knoten"><rect x="${x}" y="${y}" width="${w}" height="${NH}" rx="8" fill="#16181c" stroke="${opt.geist ? '#4a515a' : '#3a4048'}"${dash}/>
    <rect x="${x}" y="${y + 6}" width="4" height="${NH - 12}" rx="2" fill="${f}"/>`;
  const y1 = z.length === 2 ? y + 16 : y + 20;
  z.forEach((zz, i) => { t += `<text x="${x + 11}" y="${y1 + i * 12}" class="kt">${esc(zz)}</text>`; });
  if (sub) t += `<text x="${x + 11}" y="${y + NH - 7}" class="kl">${esc(sub)}</text>`;
  return t + '</g>';
}

function linie(x1, x2, y, art, beschr, opt = {}) {
  const f = opt.farbe || FARBE[art] || FARBE.k63;
  const dash = opt.dash ? ` stroke-dasharray="${opt.dash}"` : '';
  const lang = (KABEL[art] || [beschr, beschr]);
  const text = beschr || ((x2 - x1) > lang[0].length * 5.6 + 8 ? lang[0] : lang[1]);
  const mitte = (x1 + x2) / 2;
  const pfeilRechts = !opt.links;
  const spitze = pfeilRechts ? `M${x2 - 7} ${y - 5}L${x2} ${y}L${x2 - 7} ${y + 5}` : `M${x1 + 7} ${y - 5}L${x1} ${y}L${x1 + 7} ${y + 5}`;
  return `<g><path d="M${x1} ${y}H${x2}" stroke="${f}" stroke-width="3.5" stroke-linecap="round"${dash}/>
    <path d="${spitze}" fill="none" stroke="${f}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="${pfeilRechts ? x1 : x2}" cy="${y}" r="3.5" fill="${f}"/>
    <text x="${mitte}" y="${y - 7}" text-anchor="middle" class="kl" style="fill:${f}">${esc(text)}</text></g>`;
}

// ---------- Ton ----------
function tonPlan(gs, boxD) {
  const mischer = gs.filter((g) => g.art === 'mischpult' || g.art === 'audio_interface');
  let haupt = mischer.find((g) => g.id === Z.haupt) || mischer[0] || null;
  const reihen = [];
  const gesang = gs.filter((g) => g.art === 'gesangseffekt');
  if (gesang.length) gesang.forEach((g) => reihen.push({ q: { art: 'mikrofon', name: 'Mikrofon', sub: 'dynamisch' }, m: g, k1: 'xlr', k2: 'xlr' }));
  else reihen.push({ q: { art: 'mikrofon', name: 'Mikrofon', sub: 'dynamisch' }, k: 'xlr' });
  gs.filter((g) => g.art === 'effektgeraet').forEach((g) => reihen.push({ q: { art: 'gitarre', name: 'Gitarre / Instrument', sub: 'Instrument' }, m: g, k1: 'k63', k2: 'k63' }));
  gs.filter((g) => ['synthesizer', 'keyboard', 'groovebox'].includes(g.art)).forEach((g) => reihen.push({ q: g, k: 'k63', note: g.art === 'groovebox' ? 'oft 6,3 oder 3,5' : null }));
  mischer.filter((g) => g !== haupt).forEach((g) => reihen.push({ q: g, k: 'k63', sub: 'Untermischer, Line-Ausgang' }));
  reihen.push({ q: { art: 'handy', name: 'Handy', sub: 'Zuspieler' }, k: 'bt', dash: '2 5' });
  gs.filter((g) => g.art === 'recorder').forEach((g) => reihen.push({ q: g, k: 'k35', aus: true, beschr: 'Rec-Out → Recorder' }));
  // Box
  const boxGeraet = gs.find((g) => g.art === 'lautsprecher');
  let box = null; let boxKabel = 'XLR oder 6,3 (Main Out)';
  if (boxGeraet) box = { name: boxGeraet.modell, sub: 'Lautsprecher' };
  else if (boxD) {
    box = { name: boxD.name, sub: 'meine Box' };
    const e = (boxD.eingaenge || []).join(' ');
    if (/XLR|Kombi/i.test(e)) boxKabel = 'XLR (Main Out → Line In)';
    else if (/6,3/.test(e)) boxKabel = 'Klinke 6,3 mm (Main Out)';
    else if (/3,5/.test(e)) boxKabel = 'Kabel 6,3 → 3,5 mm';
  }
  if (!box) box = { name: 'Box mit Line-Eingang', sub: 'im Boxen-Bereich wählen', geist: true };
  return { haupt, mischer, reihen, box, boxKabel };
}

function tonSvg(plan) {
  const n = plan.reihen.length;
  const hoeheRack = n * ZH;
  const boxY = OBEN + hoeheRack + 46;
  const H = boxY + NH + 30;
  let s = `<svg class="signal-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Signalweg Ton: ${esc(plan.reihen.map((r) => (r.q.modell || r.q.name) + (r.m ? ' über ' + r.m.modell : '')).join(', '))} zum ${esc(plan.haupt ? plan.haupt.modell : 'Mischpult')}, dann zur Box">`;
  s += `<text x="${SX}" y="20" class="kt" style="fill:var(--leise)">QUELLEN</text><text x="${MX}" y="20" class="kt" style="fill:var(--leise)">EFFEKT</text><text x="${PX}" y="20" class="kt" style="fill:var(--leise)">MISCHPULT</text>`;
  // Mischpult als Schiene über alle Reihen
  const pY = OBEN; const pH = hoeheRack - (ZH - NH);
  s += `<rect x="${PX}" y="${pY}" width="${PW}" height="${pH}" rx="10" fill="#14171b" stroke="${plan.haupt ? 'var(--xlr)' : '#4a515a'}" ${plan.haupt ? '' : 'stroke-dasharray="4 4"'} stroke-width="2"/>`;
  s += `<svg x="${PX + 10}" y="${pY + 8}" width="48" height="30" viewBox="0 0 64 40" style="color:var(--xlr)">${geraetSymInner('mischpult')}</svg>`;
  const pn = zeilen(plan.haupt ? plan.haupt.modell : 'Mischpult', 12);
  pn.forEach((z, i) => { s += `<text x="${PX + 10}" y="${pY + 54 + i * 12}" class="kt">${esc(z)}</text>`; });
  if (!plan.haupt) s += `<text x="${PX + 10}" y="${pY + 80}" class="kl">nicht im Setup</text>`;
  s += `<circle cx="${PX + PW - 12}" cy="${pY + 12}" r="4" fill="var(--led)" class="puls"/>`;
  plan.reihen.forEach((r, i) => {
    const y = OBEN + i * ZH; const ym = y + NH / 2;
    const q = r.q;
    s += knoten(SX, y, SW, q.art, q.modell || q.name, r.sub || q.sub || L.ART[q.art] || '');
    if (r.m) {
      s += knoten(MX, y, MW, r.m.art, r.m.modell, L.ART[r.m.art]);
      s += linie(SX + SW, MX, ym, r.k1);
      s += linie(MX + MW, PX, ym, r.k2);
    } else {
      s += linie(SX + SW, PX, ym, r.k, r.beschr || (r.k === 'k63' ? (r.note ? 'Klinke 6,3 (' + r.note + ')' : 'Klinke 6,3 mm') : r.k === 'bt' ? 'Bluetooth oder 3,5 mm' : null), { dash: r.dash, links: r.aus });
    }
  });
  // Ausgang zur Box
  const bx = PX; const lx = PX + PW / 2;
  s += `<path d="M${lx} ${pY + pH}V${boxY}" stroke="var(--xlr)" stroke-width="3.5" stroke-linecap="round"/>`;
  s += `<path d="M${lx - 5} ${boxY - 7}L${lx} ${boxY}L${lx + 5} ${boxY - 7}" fill="none" stroke="var(--xlr)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += `<text x="${lx - 10}" y="${pY + pH + 26}" text-anchor="end" class="kl" style="fill:var(--xlr)">${esc(plan.boxKabel)}</text>`;
  s += knoten(bx, boxY, PW, 'lautsprecher', plan.box.name, plan.box.sub, { geist: plan.box.geist });
  s += `<circle cx="${bx + PW - 10}" cy="${boxY + 10}" r="4" fill="var(--led)" class="puls"/>`;
  s += `<text x="${SX}" y="${H - 8}" class="kl">Pfeil = Signalrichtung · Linienfarbe = Kabelart</text>`;
  return s + '</svg>';
}

// ---------- Strom ----------
function stromPlan(gs, boxD) {
  const reihen = gs.map((g) => {
    const p = pol(g); const w = L.weg(g); const k = L.kabel(g, p, []);
    // PRUEF-RUNDE: bis zur eigenen Messung gestrichelt und „messen“
    const pz = !L.polBekannt(p) ? '?' : p.wert === 'mitte_plus' ? '+' : '−';
    const mess = k.messen || k.pruefen;
    if (w.weg === 'usb5') return { g, ziel: 'pb', farbe: FARBE.usbc, text: 'USB 5 V' };
    if (w.weg === 'pd' && w.direkt) return { g, ziel: 'pb', farbe: FARBE.usbc, text: `USB-C ${L.fmt(w.v)} V` };
    if (w.weg === 'pd') return { g, ziel: 'pb', farbe: FARBE.strom, text: k.messen ? `PD ${L.fmt(w.v)} V · erst messen` : `PD ${L.fmt(w.v)} V Mitte ${pz}${k.pruefen ? ' · messen' : ''}`, dash: mess ? '6 4' : null };
    if (w.weg === 'stepup') return { g, ziel: 'pb', farbe: FARBE.step, text: k.messen ? `Step-up ${L.fmt(w.v)} V · messen` : `Step-up ${L.fmt(w.v)} V Mitte ${pz}${k.pruefen ? ' · messen' : ''}`, dash: mess ? '6 4' : null };
    if (w.weg === 'ac' && g.batterie) return { g, ziel: 'bat', farbe: FARBE.gut, text: 'Batterien: ' + g.batterie };
    if (w.weg === 'unklar') return { g, ziel: 'pb', farbe: FARBE.strom, text: 'erst Typenschild lesen', dash: '6 4' };
    return { g, ziel: 'ac', farbe: FARBE.ac, text: 'Netzteil an 230 V', dash: '6 4' };
  });
  if (boxD) {
    const ak = boxD.akku || {};
    if (ak.vorhanden === true) reihen.push({ g: { modell: boxD.name, art: 'lautsprecher' }, ziel: 'eigen', farbe: FARBE.gut, text: 'eigener Akku' + (boxD.laden && boxD.laden.usb_c ? ', lädt per USB-C' : '') });
    else if (ak.vorhanden === 'Batteriefach') reihen.push({ g: { modell: boxD.name, art: 'lautsprecher' }, ziel: 'bat', farbe: FARBE.gut, text: 'AA-Batterien' });
    else reihen.push({ g: { modell: boxD.name, art: 'lautsprecher' }, ziel: 'ac', farbe: FARBE.ac, text: 'kein Akku: 230 V', dash: '6 4' });
  }
  return reihen;
}

function stromSvg(reihen) {
  const n = reihen.length;
  const ac = reihen.some((r) => r.ziel === 'ac');
  const pbReihen = reihen.map((r, i) => (r.ziel === 'pb' ? i : -1)).filter((i) => i >= 0);
  const H = OBEN + n * ZH + (ac ? 70 : 10) + 18;
  let s = `<svg class="signal-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Strompfad: ${esc(reihen.map((r) => r.g.modell + ' ' + r.text).join('; '))}">`;
  s += `<text x="${SX}" y="20" class="kt" style="fill:var(--leise)">GERÄT</text><text x="${PX}" y="20" class="kt" style="fill:var(--leise)">STROMQUELLE</text>`;
  if (pbReihen.length) {
    const y0 = OBEN + pbReihen[0] * ZH; const y1 = OBEN + pbReihen[pbReihen.length - 1] * ZH + NH;
    s += `<rect x="${PX}" y="${y0}" width="${PW}" height="${Math.max(y1 - y0, NH)}" rx="10" fill="#14171b" stroke="var(--strom)" stroke-width="2"/>`;
    s += `<svg x="${PX + 10}" y="${y0 + 6}" width="44" height="28" viewBox="0 0 64 40" style="color:var(--strom)">${geraetSymInner('powerbank')}</svg>`;
    s += `<text x="${PX + 10}" y="${y0 + 48}" class="kt">Powerbank /</text><text x="${PX + 10}" y="${y0 + 61}" class="kt">Ladegerät</text><text x="${PX + 10}" y="${y0 + 74}" class="kl">USB-C PD</text>`;
    if (y1 - y0 > 110) s += `<text x="${PX + 10}" y="${y0 + 92}" class="kl">ein Ausgang</text><text x="${PX + 10}" y="${y0 + 105}" class="kl">je Gerät</text>`;
  }
  const acY = OBEN + n * ZH + 12;
  reihen.forEach((r, i) => {
    const y = OBEN + i * ZH; const ym = y + NH / 2;
    s += knoten(SX, y, SW, r.g.art, r.g.modell, L.ART[r.g.art] || '');
    if (r.ziel === 'pb') s += linie(SX + SW, PX, ym, null, r.text, { farbe: r.farbe, dash: r.dash, links: true });
    else if (r.ziel === 'ac') {
      s += `<path d="M${SX + SW} ${ym}H${PX - 20}V${acY + NH / 2}H${PX}" fill="none" stroke="${r.farbe}" stroke-width="3" stroke-dasharray="6 4"/>`;
      s += `<text x="${(SX + SW + PX - 20) / 2}" y="${ym - 7}" text-anchor="middle" class="kl" style="fill:${r.farbe}">${esc(r.text)}</text>`;
    } else {
      s += `<circle cx="${SX + SW + 14}" cy="${ym}" r="5" fill="${r.farbe}" class="puls"/><text x="${SX + SW + 26}" y="${ym + 4}" class="kl" style="fill:${r.farbe}">${esc(r.text)}</text>`;
    }
  });
  if (ac) {
    s += `<rect x="${PX}" y="${acY}" width="${PW}" height="${NH}" rx="10" fill="#14171b" stroke="#8b939c" stroke-width="2"/>`;
    s += `<svg x="${PX + 6}" y="${acY + 9}" width="30" height="28" viewBox="0 0 64 40" style="color:#8b939c">${geraetSymInner('steckdose')}</svg>`;
    s += `<text x="${PX + 40}" y="${acY + 20}" class="kt">Powerstation</text><text x="${PX + 40}" y="${acY + 33}" class="kl">230 V</text>`;
  }
  s += `<text x="${SX}" y="${H - 6}" class="kl">gestrichelt = erst messen oder 230 V nötig</text>`;
  return s + '</svg>';
}

function listeText(plan, strom) {
  const t = [];
  plan.reihen.forEach((r) => {
    const q = r.q.modell || r.q.name;
    if (r.m) t.push(`${q} → ${KABEL[r.k1][0]} → ${r.m.modell} → ${KABEL[r.k2][0]} → ${plan.haupt ? plan.haupt.modell : 'Mischpult'}`);
    else if (r.aus) t.push(`${plan.haupt ? plan.haupt.modell : 'Mischpult'} → ${KABEL[r.k][0]} → ${q}`);
    else t.push(`${q} → ${KABEL[r.k][0]} → ${plan.haupt ? plan.haupt.modell : 'Mischpult'}`);
  });
  t.push(`${plan.haupt ? plan.haupt.modell : 'Mischpult'} → ${plan.boxKabel} → ${plan.box.name}`);
  const s = strom.map((r) => `${r.g.modell}: ${r.text}`);
  return `<details class="karte mehr"><summary>${IC.pfeil}Als Liste</summary><h4>Ton</h4><ul class="punkte klein">${t.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><h4>Strom</h4><ul class="punkte klein">${s.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></details>`;
}

export async function zeige(el) {
  const echt = setupGeraete();
  const beispiel = !echt.length;
  // Ohne Setup: neutrales Beispiel nur für den Ton-Weg (keine erfundenen Stromdaten)
  const gs = beispiel ? [
    { id: 'bsp-pult', art: 'mischpult', modell: 'Mischpult' },
    { id: 'bsp-gesang', art: 'gesangseffekt', modell: 'Gesangs-Effekt' },
    { id: 'bsp-synth', art: 'synthesizer', modell: 'Synthesizer' },
  ] : echt;
  let boxD = null;
  if (Z.box) { try { const b = await lade('boxen'); boxD = b.geraete.find((x) => x.id === Z.box) || null; } catch { /* ohne Box */ } }
  const plan = tonPlan(gs, boxD);
  const strom = beispiel ? [] : stromPlan(gs, boxD);
  el.innerHTML = `<h2>Signalweg</h2>
    <p class="unter">${beispiel ? 'Beispiel – mit Geräten im Setup zeichnet die App deinen Aufbau.' : 'Dein Aufbau: Ton und Strom getrennt, Kabelarten an den Linien.'}</p>
    ${plan.mischer.length > 1 ? `<div class="karte"><h4 style="margin-top:0">Hauptmischpult</h4><div class="chips">${plan.mischer.map((g) => `<button type="button" class="chip" data-haupt="${esc(g.id)}" aria-pressed="${plan.haupt === g}">${esc(g.modell)}</button>`).join('')}</div>
      <p class="klein leise">Das andere Pult wird als Untermischer davor gezeichnet (Line-Ausgang in einen Eingang des Hauptpults).</p></div>` : ''}
    <div class="signal-paar">
      <div class="karte case"><h3>Ton</h3>${tonSvg(plan)}
        <div class="legende"><span><i style="background:var(--xlr)"></i>XLR</span><span><i style="background:var(--klinke)"></i>Klinke 6,3 mm</span><span><i style="background:var(--klinke35)"></i>Klinke 3,5 mm</span><span><i style="background:var(--bt)"></i>Bluetooth</span><span><i style="background:var(--usb)"></i>USB-C</span></div>
        <p class="klein leise">Aufnahme aufs Handy oder in den Rechner: meist USB-C vom Mischpult. Welche Buchsen dein Gerät genau hat (6,3 oder 3,5 mm, Mono oder Stereo), steht hinten am Gerät.</p></div>
      <div class="karte case"><h3>Strom</h3>${strom.length ? stromSvg(strom) : '<p class="leise">Mit Geräten im Setup erscheint hier, was woran hängt.</p>'}
        <div class="legende"><span><i style="background:var(--usb)"></i>USB / USB-C direkt</span><span><i style="background:var(--strom)"></i>PD-Trigger</span><span><i style="background:var(--klinke35)"></i>Step-up</span><span><i style="background:var(--led)"></i>eigener Akku/Batterie</span><span><i style="background:#8b939c"></i>230 V</span></div>
        <p class="klein leise">Strom und Ton getrennt verlegen. Brummt es, Geräte auf zwei Powerbanks verteilen.</p></div>
    </div>
    ${listeText(plan, strom)}`;
  el.onclick = (e) => {
    const h = e.target.closest('[data-haupt]'); if (!h) return;
    Z.haupt = h.dataset.haupt; merken(); zeige(el);
  };
}
