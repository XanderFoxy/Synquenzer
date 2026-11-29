// Elektronik-Werkstatt – Multimeter-Simulator: Drehschalter, Buchsen, Messspitzen; realistische Anzeigen, OL und Warnungen.
import { icon, ledG, batterieG, widerstandG, GLOW_DEF, lampeG } from './grafik.js';
import { de, si } from './uebungen.js';

const POS = [
  { k: 'aus', l: 'AUS' }, { k: 'V=', l: 'V⎓' }, { k: 'V~', l: 'V∿' }, { k: 'Ω', l: 'Ω' }, { k: 'diode', l: '▷| ·))' }, { k: 'mA', l: 'mA' }, { k: 'A', l: '10A' }
];
const BU = [{ k: 'A', l: '10A', x: 40 }, { k: 'mA', l: 'mA', x: 85 }, { k: 'COM', l: 'COM', x: 135 }, { k: 'VΩ', l: 'VΩ', x: 180 }];
const CX = 110, CY = 172, RL = 70;
const winkel = (i) => -135 + i * 45;

function geraetSvg() {
  const lab = POS.map((p, i) => {
    const a = (winkel(i) - 90) * Math.PI / 180, x = CX + RL * Math.cos(a), y = CY + RL * Math.sin(a);
    return `<g class="tap" data-pos="${p.k}" tabindex="0" role="button" aria-label="Drehschalter ${p.l}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="21" fill="#0000"/><text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="middle" class="t-xs" fill="#1d1d1d" font-weight="800">${p.l}</text></g>`;
  }).join('');
  const bu = BU.map((b) => `<g class="buchse ${b.k === 'COM' ? '' : 'tap'}" data-bu="${b.k}" ${b.k === 'COM' ? '' : 'tabindex="0" role="button"'} aria-label="Buchse ${b.l}"><circle cx="${b.x}" cy="292" r="22" fill="#0000"/><circle cx="${b.x}" cy="292" r="13" fill="#1b1b1b" stroke="#555" stroke-width="2"/><circle class="stecker" cx="${b.x}" cy="292" r="8" fill="${b.k === 'COM' ? '#111' : 'transparent'}" stroke="${b.k === 'COM' ? '#666' : 'none'}"/><text x="${b.x}" y="320" text-anchor="middle" class="t-xs" fill="#1d1d1d" font-weight="700">${b.l}</text></g>`).join('');
  return `<svg viewBox="0 0 220 330" class="mm"><rect x="4" y="4" width="212" height="322" rx="24" fill="#f2b632" stroke="#b07a10" stroke-width="3"/><rect x="14" y="14" width="192" height="302" rx="18" fill="#2b2f33"/>
    <rect x="28" y="24" width="164" height="66" rx="6" fill="#b9cfa8"/><text class="anz" x="176" y="70" text-anchor="end" font-family="ui-monospace,Menlo,monospace" font-size="34" font-weight="700" fill="#1d2a1c"></text><text class="einh" x="178" y="84" text-anchor="end" class="t-xs" font-size="11" fill="#1d2a1c"></text><text class="modus" x="36" y="40" font-size="10" fill="#1d2a1c"></text>
    <circle cx="${CX}" cy="${CY}" r="92" fill="#f2b632"/>${lab}<circle cx="${CX}" cy="${CY}" r="38" fill="#1b1b1b" stroke="#555" stroke-width="3"/>
    <g class="zeiger" style="transform-origin:${CX}px ${CY}px"><rect x="${CX - 5}" y="${CY - 36}" width="10" height="40" rx="4" fill="#d9d9d9"/></g>
    <rect x="14" y="262" width="192" height="60" fill="#f2b632"/>${bu}
    <g class="sich" opacity="0"><rect x="60" y="100" width="100" height="22" rx="6" fill="#ff5a52"/><text x="110" y="116" text-anchor="middle" font-size="11" fill="#fff" font-weight="700">Sicherung defekt</text></g></svg>`;
}

function objSvg(o, s) {
  const rot = '#e5484d', sw = '#1b1b1b';
  const spitzen = (rx, ry, sx, sy) => `<path d="M${rx} ${ry} q-10 40 -30 70" stroke="${rot}" stroke-width="4" fill="none"/><circle cx="${rx}" cy="${ry}" r="5" fill="${rot}"/><path d="M${sx} ${sy} q10 40 30 70" stroke="${sw}" stroke-width="4" fill="none"/><circle cx="${sx}" cy="${sy}" r="5" fill="#444"/>`;
  switch (o.typ) {
    case 'batterie': {
      const lampe = o.lastschalter ? `<path d="M110 40 H200 V60 M110 140 H200 V120" stroke="var(--sn)" stroke-width="3" fill="none"/>${lampeG(200, 90, 'mmgl', 0.7)}<text x="200" y="164" text-anchor="middle" class="t-xs" fill="var(--silk)">Last ${s.last ? 'an' : 'aus'}</text>` : '';
      return `<svg viewBox="0 0 260 190" class="buehne">${GLOW_DEF}${lampe}${batterieG(90, 90, o.name.replace('Batterie ', ''), 40, 100)}${s.angelegt ? spitzen(90, 36, 90, 142) : ''}</svg>`;
    }
    case 'widerstand': return `<svg viewBox="0 0 260 150" class="buehne">${widerstandG(70, 60, 120, ['gelb', 'violett', 'rot', 'gold'], 26)}${s.angelegt ? spitzen(48, 60, 212, 60) : ''}</svg>`;
    case 'durchgang': return `<svg viewBox="0 0 260 150" class="buehne"><path d="M40 60 C100 10 160 110 220 60" stroke="#2f6bd0" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="40" cy="60" r="7" fill="var(--cu)"/><circle cx="220" cy="60" r="7" fill="var(--cu)"/>${s.angelegt ? spitzen(40, 60, 220, 60) : ''}</svg>`;
    case 'diode': {
      const [rx, sx] = s.gedreht ? [200, 60] : [60, 200];
      return `<svg viewBox="0 0 260 150" class="buehne"><line x1="40" y1="60" x2="220" y2="60" stroke="var(--sn)" stroke-width="4"/><rect x="96" y="44" width="68" height="32" rx="5" fill="#1b1b1b"/><rect x="146" y="44" width="10" height="32" fill="#d6dbe0"/><text x="60" y="36" text-anchor="middle" class="t-xs" fill="var(--silk)">Anode</text><text x="200" y="36" text-anchor="middle" class="t-xs" fill="var(--silk)">Kathode</text>${s.angelegt ? spitzen(rx, 60, sx, 60) : ''}${s.angelegt && !s.gedreht && o.zustand === 'gut' && s.pos === 'diode' ? '<path d="M110 100 h40 l-8 -6 M150 100 l-8 6" stroke="var(--ok)" stroke-width="3" fill="none"/>' : ''}</svg>`;
    }
    case 'strom': {
      const ledAn = stromLed(o, s);
      const luecke = s.offen ? `<rect x="150" y="26" width="40" height="28" fill="#0c3125"/><circle cx="150" cy="40" r="5" fill="var(--cu)"/><circle cx="190" cy="40" r="5" fill="var(--cu)"/>` : '';
      const mm = s.anschluss === 'luecke' && s.offen ? `<rect x="156" y="2" width="28" height="24" rx="4" fill="#f2b632"/><text x="170" y="19" text-anchor="middle" class="t-xs" fill="#111">MM</text><path d="M150 40 V26 H156 M190 40 V26 H184" stroke="#e5484d" stroke-width="3" fill="none"/>` : s.anschluss === 'parallel' ? `<rect x="2" y="78" width="28" height="24" rx="4" fill="#f2b632"/><text x="16" y="95" text-anchor="middle" class="t-xs" fill="#111">MM</text><path d="M30 84 H50 V60 M30 96 H50 V120" stroke="#e5484d" stroke-width="3" fill="none"/>` : '';
      return `<svg viewBox="0 0 260 170" class="buehne">${GLOW_DEF}<path d="M60 40 H230 V130 H60" stroke="var(--cu)" stroke-width="5" fill="none"/>${luecke}${batterieG(60, 90, '9 V', 34, 70)}${widerstandG(90, 130, 60, ['braun', 'schwarz', 'rot', 'gold'], 16)}<g transform="translate(230 80) rotate(90)">${ledG(0, 0, '#ff4a3a', 'mmled')}</g>${mm}</svg>`.replace('id="mmled" class="glow" r="30" fill="#ff4a3a" opacity="0"', `id="mmled" class="glow" r="30" fill="#ff4a3a" opacity="${ledAn ? 0.85 : 0}"`);
    }
    default: return '';
  }
}
const stromLed = (o, s) => (!s.offen && s.anschluss !== 'parallel') || (s.offen && s.anschluss === 'luecke' && ((s.pos === 'mA' && s.rot === 'mA') || (s.pos === 'A' && s.rot === 'A')) && s.sicherung);

export function multimeter(el, t, ctx) {
  let ti = 0;
  const s = { pos: 'aus', rot: 'VΩ', sicherung: true };
  el.innerHTML = `<div class="mm-wrap"><div>${geraetSvg()}<p class="leise" style="text-align:center;margin:4px 0 0">Tippe auf die Schalterstellungen und Buchsen. Schwarz steckt fest in COM.</p></div><div class="mm-obj"></div></div>`;
  const G = el.querySelector('.mm'), O = el.querySelector('.mm-obj');
  const aufgabe = () => {
    const A = t.aufgaben[ti];
    Object.assign(s, { angelegt: false, last: false, gedreht: false, offen: false, anschluss: 'keiner', punkt: -1, gemessen: new Set(), erledigt: false, frageOffen: false });
    O.innerHTML = `<p class="leise" style="margin:0">Aufgabe ${ti + 1} von ${t.aufgaben.length}</p><p style="font-weight:650;margin:4px 0 8px">${ctx.esc(A.text)}</p><div class="obj"></div><div class="knopfreihe ak"></div><div class="melde"></div><div class="kf"></div>`;
    zeichne();
  };
  const knoepfe = () => {
    const A = t.aufgaben[ti], o = A.obj, b = [];
    if (o.typ === 'punkte') return o.punkte.map((p, i) => `<button class="btn ${s.punkt === i ? '' : 'zweit'} klein" data-pk="${i}">${s.gemessen.has('p' + i) ? icon('haken') : icon('lupe')} ${ctx.esc(p.name)}</button>`).join('');
    if (o.typ === 'strom') {
      b.push(`<button class="btn zweit klein" data-a="offen">${icon('reparieren')} ${s.offen ? 'Kreis wieder schließen' : 'Kreis auftrennen'}</button>`);
      b.push(`<button class="btn ${s.anschluss === 'luecke' ? '' : 'zweit'} klein" data-a="luecke">In die Lücke setzen</button>`);
      if (A.fehlerdemo) b.push(`<button class="btn ${s.anschluss === 'parallel' ? '' : 'zweit'} klein" data-a="parallel">Parallel an die Batterie</button>`);
      return b.join('');
    }
    b.push(`<button class="btn ${s.angelegt ? '' : 'zweit'} klein" data-a="anlegen">${s.angelegt ? 'Spitzen abnehmen' : 'Messspitzen anlegen'}</button>`);
    if (o.typ === 'diode') b.push(`<button class="btn zweit klein" data-a="drehen">${icon('nochmal')} Spitzen tauschen</button>`);
    if (o.lastschalter) b.push(`<button class="btn zweit klein" data-a="last">${icon('blitz')} Last ${s.last ? 'aus' : 'an'}</button>`);
    return b.join('');
  };
  function lesen() {
    const A = t.aufgaben[ti], o = A.obj, p = s.pos, rotStrom = s.rot === 'mA' || s.rot === 'A';
    const r = { anz: '', einh: '', melde: '', art: '' };
    if (p === 'aus') { r.melde = 'Gerät ist aus. Drehschalter auf den passenden Bereich stellen.'; return r; }
    const stromPos = p === 'mA' || p === 'A';
    if (!s.sicherung && stromPos) return { anz: '0,00', einh: p, melde: 'Die Sicherung im Messgerät ist durchgebrannt. Erst tauschen.', art: 'gefahr' };
    const quelle = o.typ === 'batterie' || o.typ === 'punkte' || (o.typ === 'strom' && s.anschluss === 'parallel');
    const dran = o.typ === 'punkte' ? s.punkt >= 0 : o.typ === 'strom' ? s.anschluss !== 'keiner' : s.angelegt;
    const leerAnz = { 'V=': ['0,00', 'V'], 'V~': ['0,00', 'V∿'], 'Ω': ['OL', 'Ω'], diode: ['OL', 'V'], mA: ['0,00', 'mA'], A: ['0,000', 'A'] }[p];
    if (!dran) return { anz: leerAnz[0], einh: leerAnz[1], melde: o.typ === 'strom' ? 'Das Messgerät ist noch nicht angeschlossen.' : 'Messspitzen anlegen.', art: '' };
    if (quelle && rotStrom) {
      if (s.sicherung) { s.sicherung = false; G.querySelector('.sich').setAttribute('opacity', 1); ctx.piep(220, 0.4); }
      return { anz: '0,00', einh: p, melde: 'Kurzschluss durchs Messgerät! Die rote Leitung steckte in der Strombuchse: Dort hat das Messgerät fast keinen Widerstand. Die Sicherung im Gerät ist durchgebrannt – ohne sie gäbe es Hitze und Funken. Für Spannung: rote Leitung in VΩ, Schalter auf V.', art: 'gefahr' };
    }
    if (o.typ === 'batterie' || o.typ === 'punkte' || (o.typ === 'strom' && s.anschluss === 'parallel')) {
      const v = o.typ === 'batterie' ? (s.last ? o.last ?? o.leer : o.leer) : o.typ === 'punkte' ? o.punkte[s.punkt].v : 9.0;
      if (p === 'V=') {
        if (o.typ === 'batterie') s.gemessen.add(s.last ? 'last' : 'leer'); else if (o.typ === 'punkte') s.gemessen.add('p' + s.punkt);
        return { anz: de(v, 2).replace(/^(\d)$/, '$1,00'), einh: 'V⎓', melde: o.typ === 'strom' ? 'Das ist die Batteriespannung, kein Strom. Strom misst man in der Lücke.' : 'Gemessen.', art: 'ok' };
      }
      if (p === 'V~') return { anz: '0,02', einh: 'V∿', melde: 'Wechselspannungsbereich: Batterien liefern Gleichspannung. Stelle auf V mit gerader Linie.', art: 'warn' };
      if (p === 'Ω' || p === 'diode') return { anz: '- - - -', einh: p === 'Ω' ? 'Ω' : 'V', melde: 'Widerstand und Durchgang nie an einer Spannung messen: Die Anzeige stimmt nicht und das Messgerät wird belastet. Für Spannung: V.', art: 'warn' };
      return { anz: '0,00', einh: p, melde: 'Im Strombereich, aber die rote Leitung steckt in VΩ: kein Messweg. Und Achtung: Strom misst man nie direkt an einer Spannungsquelle.', art: 'warn' };
    }
    if (o.typ === 'widerstand') {
      if (p === 'Ω') { if (s.rot !== 'VΩ') return { anz: 'OL', einh: 'Ω', melde: 'Für Widerstand gehört die rote Leitung in VΩ.', art: 'warn' }; s.gemessen.add('ok'); return { anz: si(o.ohm, '').trim(), einh: si(o.ohm, 'Ω').replace(/^[\d,]+\s/, ''), melde: 'Gemessen: Ringe gelb, violett, rot = 4,7 kΩ. Passt.', art: 'ok' }; }
      if (p === 'diode') return { anz: '2,1', einh: 'V', melde: 'Der Diodentest zeigt hier eine Spannung, aber keinen Widerstandswert. Stelle auf Ω.', art: 'warn' };
      return { anz: leerAnz[0], einh: leerAnz[1], melde: 'Ein ausgebauter Widerstand hat keine Spannung und keinen Strom. Für den Wert: Ω.', art: 'warn' };
    }
    if (o.typ === 'durchgang') {
      if ((p === 'diode' || p === 'Ω') && s.rot === 'VΩ') { s.gemessen.add('ok'); if (p === 'diode') ctx.piep(2200, 0.25); return { anz: p === 'diode' ? '000' : '0,2', einh: 'Ω', melde: p === 'diode' ? 'Piep! Das Kabel hat Durchgang.' : 'Fast 0 Ω: Durchgang. Mit dem Piepser (▷| ·))) geht es schneller.', art: 'ok' }; }
      return { anz: leerAnz[0], einh: leerAnz[1], melde: 'Für Durchgang: Schalter auf ▷| ·)) oder Ω, rote Leitung in VΩ.', art: 'warn' };
    }
    if (o.typ === 'diode') {
      if (p === 'diode' && s.rot === 'VΩ') {
        s.gemessen.add(s.gedreht ? 'rueck' : 'vor');
        if (o.zustand === 'kurz') { ctx.piep(2200, 0.2); return { anz: '0,00', einh: 'V', melde: 'Fast 0 V und Piepton – in dieser Richtung.', art: 'ok' }; }
        if (o.zustand === 'offen') return { anz: 'OL', einh: 'V', melde: 'OL: kein Durchfluss in dieser Richtung.', art: 'ok' };
        return s.gedreht ? { anz: 'OL', einh: 'V', melde: 'Sperrrichtung: OL. So soll es sein.', art: 'ok' } : { anz: '0,62', einh: 'V', melde: 'Durchlassrichtung: etwa 0,6 V. Der Pfeil zeigt den Durchfluss.', art: 'ok' };
      }
      if (p === 'Ω') return { anz: 'OL', einh: 'Ω', melde: 'Im Ω-Bereich ist der Messstrom oft zu klein für eine Diode. Nimm den Diodentest ▷|.', art: 'warn' };
      return { anz: leerAnz[0], einh: leerAnz[1], melde: 'Für Dioden: Schalter auf ▷| ·)), rote Leitung in VΩ.', art: 'warn' };
    }
    if (o.typ === 'strom') {
      if (!s.offen) return { anz: leerAnz[0], einh: leerAnz[1], melde: 'Erst den Kreis auftrennen, dann das Messgerät in die Lücke setzen.', art: 'warn' };
      if (stromPos && s.rot === (p === 'mA' ? 'mA' : 'A')) { s.gemessen.add('ok'); return p === 'mA' ? { anz: de(o.ma, 2), einh: 'mA', melde: 'Richtig: Der ganze Strom fließt durchs Messgerät. Die LED leuchtet.', art: 'ok' } : { anz: de(o.ma / 1000, 3), einh: 'A', melde: 'Stimmt, aber im 10-A-Bereich siehst du nur wenige Stellen. Für kleine Ströme: mA.', art: 'ok' }; }
      if (stromPos) return { anz: '0,00', einh: p, melde: `Rote Leitung in die ${p === 'mA' ? 'mA' : '10A'}-Buchse stecken.`, art: 'warn' };
      if (p === 'V=') return { anz: '8,9', einh: 'V⎓', melde: 'Im Spannungsbereich ist das Messgerät fast ein Isolator: Die LED geht aus. Für Strom: mA-Bereich und mA-Buchse.', art: 'warn' };
      return { anz: leerAnz[0], einh: leerAnz[1], melde: 'Falscher Bereich für Strom.', art: 'warn' };
    }
    return r;
  }
  function fertigPruefen() {
    const A = t.aufgaben[ti], o = A.obj, g = s.gemessen;
    if (s.erledigt) return;
    let ok = false;
    if (o.typ === 'batterie') ok = g.has('leer') && (!A.mitlast || g.has('last'));
    else if (o.typ === 'punkte') ok = o.punkte.every((_, i) => g.has('p' + i));
    else if (o.typ === 'diode') ok = A.beide ? g.has('vor') && g.has('rueck') : g.has('vor');
    else ok = g.has('ok');
    if (!ok) return;
    s.erledigt = true; ctx.piep(1500, 0.08);
    const kf = O.querySelector('.kf');
    const weiter = () => {
      kf.innerHTML = `<div class="geschafft">${icon('haken')}<div style="flex:1">Aufgabe ${ti + 1} erledigt.</div></div><button class="btn breit" style="margin-top:10px">${ti + 1 < t.aufgaben.length ? 'Nächste Aufgabe' : 'Abschluss'} ${icon('weiter')}</button>`;
      kf.querySelector('.btn').onclick = () => { ti++; if (ti < t.aufgaben.length) aufgabe(); else { O.innerHTML = `<div class="karte ergebnis"><h3>Alle Messungen geschafft</h3><p>Merke: Erst Bereich und Buchse wählen, dann messen. Strom nur in Reihe.</p><button class="btn zweit" data-n>${icon('nochmal')} Nochmal</button></div>`; O.querySelector('[data-n]').onclick = () => { ti = 0; aufgabe(); }; ctx.fertig('Multimeter sicher bedient.'); } };
    };
    if (A.frage) {
      const F = A.frage;
      kf.innerHTML = `<div class="karte zinn" style="margin:10px 0 0"><b>${ctx.esc(F.text)}</b><div class="wahl">${F.optionen.map((x, i) => `<button data-f="${i}">${ctx.esc(x)}</button>`).join('')}</div><div class="fe"></div></div>`;
      kf.querySelectorAll('[data-f]').forEach((b) => b.onclick = () => {
        const r = +b.dataset.f === F.richtig;
        kf.querySelectorAll('[data-f]').forEach((x) => { x.disabled = true; if (+x.dataset.f === F.richtig) x.classList.add('richtig'); });
        if (!r) b.classList.add('falsch');
        kf.querySelector('.fe').innerHTML = `<div class="erklaer ${r ? 'ok' : 'nein'}">${ctx.esc(F.warum)}</div><button class="btn breit" style="margin-top:10px">Weiter ${icon('weiter')}</button>`;
        kf.querySelector('.fe .btn').onclick = weiter;
      });
    } else weiter();
  }
  function zeichne() {
    const A = t.aufgaben[ti], o = A.obj;
    // Gerät
    const i = POS.findIndex((p) => p.k === s.pos);
    G.querySelector('.zeiger').style.transform = `rotate(${winkel(i)}deg)`;
    G.querySelectorAll('[data-bu]').forEach((b) => { const k = b.dataset.bu; if (k !== 'COM') b.querySelector('.stecker').setAttribute('fill', s.rot === k ? '#e5484d' : 'transparent'); });
    G.querySelector('.sich').setAttribute('opacity', s.sicherung ? 0 : 1);
    const r = lesen();
    G.querySelector('.anz').textContent = r.anz;
    G.querySelector('.einh').textContent = r.einh;
    G.querySelector('.modus').textContent = s.pos === 'aus' ? '' : POS[i].l;
    // Objekt
    O.querySelector('.obj').innerHTML = o.typ === 'punkte' ? `<svg viewBox="0 0 260 110" class="buehne"><rect x="10" y="10" width="240" height="90" rx="6" fill="var(--pcb3)" stroke="var(--cu)"/><rect x="18" y="40" width="30" height="20" rx="4" fill="#1b1b1b"/><rect x="100" y="36" width="34" height="28" rx="2" fill="#1b1b1b"/><text x="117" y="54" text-anchor="middle" class="t-xs" fill="#ccc">REG</text><rect x="180" y="26" width="56" height="48" rx="3" fill="#1b1b1b"/><text x="208" y="54" text-anchor="middle" class="t-xs" fill="#ccc">CPU</text><path d="M48 50 H100 M134 50 H180" stroke="var(--cu2)" stroke-width="4"/></svg>` : objSvg(o, s);
    if (o.lastschalter) { const gl = O.querySelector('#mmgl'); if (gl) gl.setAttribute('opacity', s.last ? Math.min(1, (o.last ?? o.leer) / 1.6) ** 2 : 0); }
    O.querySelector('.ak').innerHTML = knoepfe();
    const m = O.querySelector('.melde'); m.className = 'melde ' + r.art; m.textContent = r.melde;
    O.querySelectorAll('[data-a]').forEach((b) => b.onclick = () => {
      const a = b.dataset.a;
      if (a === 'anlegen') s.angelegt = !s.angelegt;
      if (a === 'drehen') s.gedreht = !s.gedreht;
      if (a === 'last') s.last = !s.last;
      if (a === 'offen') { s.offen = !s.offen; if (!s.offen && s.anschluss === 'luecke') s.anschluss = 'keiner'; }
      if (a === 'luecke') s.anschluss = s.anschluss === 'luecke' ? 'keiner' : 'luecke';
      if (a === 'parallel') s.anschluss = s.anschluss === 'parallel' ? 'keiner' : 'parallel';
      zeichne();
    });
    O.querySelectorAll('[data-pk]').forEach((b) => b.onclick = () => { s.punkt = +b.dataset.pk; zeichne(); });
    if (o.typ === 'strom' && s.sicherung === false && !O.querySelector('[data-sich]')) {
      O.querySelector('.ak').insertAdjacentHTML('beforeend', `<button class="btn klein" data-sich>${icon('reparieren')} Sicherung tauschen</button>`);
    }
    if (!s.sicherung && !O.querySelector('[data-sich]')) O.querySelector('.ak').insertAdjacentHTML('beforeend', `<button class="btn klein" data-sich>${icon('reparieren')} Sicherung tauschen</button>`);
    O.querySelector('[data-sich]')?.addEventListener('click', () => { s.sicherung = true; ctx.toast('Neue Sicherung eingesetzt (gleicher Wert!)'); zeichne(); });
    fertigPruefen();
  }
  const bedien = (sel, f) => G.querySelectorAll(sel).forEach((g) => { g.addEventListener('click', () => f(g)); g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(g); } }); });
  bedien('[data-pos]', (g) => { s.pos = g.dataset.pos; ctx.piep(900, 0.02); zeichne(); });
  bedien('[data-bu].tap', (g) => { s.rot = g.dataset.bu; zeichne(); });
  aufgabe();
}
