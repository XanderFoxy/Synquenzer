// Elektronik-Werkstatt – App-Kern: Zustand, Router, Lernpfad, Lektion mit Quiz, Reparatur-Assistent, Fälle, Teile, Sicherheit.
// Daten werden erst geladen, wenn ein Bereich geöffnet wird (je Modul eine Datei). Übungen liegen in uebungen.js (bei Bedarf geladen).
import * as Sp from './speicher.js';
import { icon, abzeichen } from './grafik.js';

export const VERSION = '1.0.1';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const haupt = $('#haupt');

// ---------- Daten (bei Bedarf) ----------
const cache = {};
const json = (p) => (cache[p] ??= fetch(p).then((r) => { if (!r.ok) throw new Error(p + ' ' + r.status); return r.json(); }).catch((e) => { delete cache[p]; throw e; }));
const INDEX = () => json('daten/index.json');
const MODUL = (m) => json(`daten/modul-${m.toLowerCase()}.json`);
const REP = () => json('daten/reparatur.json');
const FAELLE = () => json('daten/faelle.json');

// ---------- Zustand ----------
const leer = () => ({ v: 1, lek: {}, abz: {}, einst: { ruhig: false, alles: false, ton: true }, sicherOk: {}, letzte: null });
let Z = leer();
function normal(z) {
  const n = leer();
  if (!z || typeof z !== 'object') return n;
  if (z.lek && typeof z.lek === 'object') for (const [id, e] of Object.entries(z.lek)) {
    if (!/^[a-z0-9-]{2,60}$/.test(id) || !e || typeof e !== 'object') continue;
    n.lek[id] = { u: Array.isArray(e.u) ? e.u.slice(0, 6).map(Boolean) : [], q: Math.max(0, Math.min(3, e.q | 0)), t: Number.isFinite(e.t) ? e.t : 0 };
  }
  if (z.abz && typeof z.abz === 'object') for (const [k, t] of Object.entries(z.abz)) if (/^[a-zA-Z]{1,12}$/.test(k) && Number.isFinite(t)) n.abz[k] = t;
  const e = z.einst || {};
  n.einst = { ruhig: !!e.ruhig, alles: !!e.alles, ton: e.ton !== false };
  if (z.sicherOk) for (const m of ['D', 'E']) if (z.sicherOk[m]) n.sicherOk[m] = 1;
  n.letzte = typeof z.letzte === 'string' ? z.letzte.slice(0, 60) : null;
  return n;
}
let tSp;
function merken() { clearTimeout(tSp); tSp = setTimeout(() => { tSp = 0; Sp.speichern(Z); }, 120); }
// Beim Schließen oder Wechseln der App sofort sichern (sonst könnte der letzte Schritt fehlen)
function sofortSichern() { if (tSp) { clearTimeout(tSp); tSp = 0; Sp.speichern(Z); } }
addEventListener('pagehide', sofortSichern);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') sofortSichern(); });
const L = (id) => (Z.lek[id] ??= { u: [], q: 0, t: 0 });
const geschafft = (id) => (Z.lek[id]?.q ?? 0) >= 2;
const uFertig = (id, n) => { const u = Z.lek[id]?.u || []; return n > 0 && Array.from({ length: n }, (_, i) => !!u[i]).every(Boolean); };
function sterne(l) { const e = Z.lek[l.id]; if (!e) return 0; return (uFertig(l.id, l.teile) ? 1 : 0) + (e.q >= 2 ? 1 : 0) + (e.q === 3 ? 1 : 0); }
function offen(idx, l) {
  if (l.nr === 1) return true;
  if (!geschafft(idx.lektionen[0].id)) return false;
  if (Z.einst.alles) return true;
  const vor = idx.lektionen[l.nr - 2];
  return !vor || geschafft(vor.id);
}
const naechste = (idx) => idx.lektionen.find((l) => offen(idx, l) && !geschafft(l.id)) || null;

// ---------- Abzeichen ----------
const ABZ = [
  { id: 'sicher', sym: 'sicher', farbe: '#b8402f', name: 'Sicherheit zuerst', wie: 'Lektion 1 schaffen', ok: () => geschafft('sicherheit-zuerst') },
  { id: 'A', sym: 'A', farbe: '#2f7d5b', name: 'Grundlagen', wie: 'Alle Lektionen in Modul A', ok: (x) => modulFertig(x, 'A') },
  { id: 'B', sym: 'B', farbe: '#2f6b9a', name: 'Bauteile', wie: 'Alle Lektionen in Modul B', ok: (x) => modulFertig(x, 'B') },
  { id: 'C', sym: 'C', farbe: '#8a6a1f', name: 'Messen', wie: 'Alle Lektionen in Modul C', ok: (x) => modulFertig(x, 'C') },
  { id: 'D', sym: 'D', farbe: '#6a4a8a', name: 'Werkstatt', wie: 'Alle Lektionen in Modul D', ok: (x) => modulFertig(x, 'D') },
  { id: 'E', sym: 'E', farbe: '#9a4a2f', name: 'Reparieren', wie: 'Alle Lektionen in Modul E', ok: (x) => modulFertig(x, 'E') },
  { id: 'ring', sym: 'ring', farbe: '#7d43a6', name: 'Farbcode-Profi', wie: 'Farbring-Knacker beenden', ok: () => uFertig('widerstand-farbcode', 1) },
  { id: 'mess', sym: 'mess', farbe: '#b07a10', name: 'Messprofi', wie: 'Lektionen 30 bis 33 schaffen', ok: () => ['multimeter-kennenlernen', 'spannung-messen', 'widerstand-durchgang-diodentest', 'strom-messen'].every(geschafft) },
  { id: 'loet', sym: 'loet', farbe: '#5b636a', name: 'Lötmeister', wie: 'Lötstellen-Richter beenden', ok: () => uFertig('loeten', 1) },
  { id: 'jagd', sym: 'jagd', farbe: '#1f63c9', name: 'Fehlerjäger', wie: 'Reparatur-Abenteuer beenden', ok: () => uFertig('fehlersuche-systematisch', 1) },
  { id: 'stern', sym: 'stern', farbe: '#a88a1a', name: 'Zehnmal perfekt', wie: '10 Quiz mit 3 von 3', ok: () => Object.values(Z.lek).filter((e) => e.q === 3).length >= 10 },
  { id: 'alle', sym: 'alle', farbe: '#b8672f', name: 'Werkstatt-Meister', wie: 'Alle 47 Lektionen schaffen', ok: (x) => x.lektionen.every((l) => geschafft(l.id)) }
];
const modulFertig = (idx, m) => idx.lektionen.filter((l) => l.modul === m).every((l) => geschafft(l.id));
async function abzPruefen() {
  const idx = await INDEX();
  for (const a of ABZ) if (!Z.abz[a.id] && a.ok(idx)) { Z.abz[a.id] = Date.now(); toast('Neues Abzeichen: ' + a.name); }
  merken();
}

// ---------- Hilfen ----------
let tT;
export function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('an'); clearTimeout(tT); tT = setTimeout(() => el.classList.remove('an'), 2600); }
let ac;
export function piep(f = 1800, d = 0.12) {
  if (!Z.einst.ton) return;
  try {
    ac ??= new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === 'suspended') ac.resume();
    const o = ac.createOscillator(), g = ac.createGain();
    o.frequency.value = f; o.type = 'square'; g.gain.value = 0.04;
    o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + d);
  } catch { /* ohne Ton */ }
}
export const mischen = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const ruhig = () => Z.einst.ruhig || matchMedia('(prefers-reduced-motion: reduce)').matches;
const quelleLink = (titel, url, zusatz = '') => `<li><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${icon('link')}<span>${esc(titel)}${zusatz ? `<small>${esc(zusatz)}</small>` : ''}</span></a></li>`;
const STATUS = { belegt: ['ok', 'belegt'], 'belegt-widerspruechlich': ['warn', 'Quellen widersprechen sich'], teilweise: ['info', 'teilweise belegt'], unbestaetigt: ['warn', 'unbestätigt'], 'unbelegt-typisch': ['', 'typisch, hier nicht belegt'], offen: ['warn', 'offen'], 'nicht-gefunden': ['gefahr', 'nicht gefunden'] };
const statusChip = (s) => s && STATUS[s] ? `<span class="chip status ${STATUS[s][0]}">${STATUS[s][1]}</span>` : '';
const stufeName = ['', 'leicht', 'mittel', 'fortgeschritten'];
function sicherBox(s) {
  if (!s) return '';
  const t = { hinweis: ['info', 'Hinweis'], achtung: ['warn', 'Achtung'], gefahr: ['warn', 'Gefahr – Finger weg'] }[s.stufe] || ['info', 'Hinweis'];
  return `<div class="hinweis-box ${esc(s.stufe)}">${icon(s.stufe === 'hinweis' ? 'info' : 'warn')}<div><b>${t[1]}</b>${esc(s.text)}</div></div>`;
}
function gefahrBox(g) {
  if (!g) return '';
  if (g === 'klein') return `<div class="hinweis-box achtung">${icon('warn')}<div><b>Nur bei Kleinspannung</b>Im laufenden Gerät gemessen wird nur, wenn es seinen Strom von außen über ein Steckernetzteil oder Batterien bekommt. Ein Gerät mit eingebautem Netzteil wird nicht offen betrieben – dann hilft die Fachwerkstatt. <a href="#/sicher">Sicherheitsregeln</a></div></div>`;
  const t = g === 'hochspannung' ? 'Hochspannung: Inverter, Röhre oder Leuchtfolie nicht anfassen, auch nicht im ausgeschalteten Gerät. Bei Zweifel: Fachwerkstatt.'
    : 'Netzspannung: Nur am ausgesteckten Gerät. Netzteil-Bereich nicht berühren, Elkos dort nicht selbst entladen. Messungen auf der Netzseite gehören in die Fachwerkstatt.';
  return `<div class="hinweis-box gefahr">${icon('warn')}<div><b>Finger weg – warum</b>${t} <a href="#/sicher">Sicherheitsregeln</a></div></div>`;
}
const liste = (a, tag = 'ul') => Array.isArray(a) && a.length ? `<${tag} class="liste">${a.map((x) => `<li>${esc(typeof x === 'string' ? x : x.text || x.name)}</li>`).join('')}</${tag}>` : '';
function absaetze(t) {
  const s = String(t).split(/(?<=[.!?])\s+(?=[A-ZÄÖÜ0-9„])/);
  const out = []; for (let i = 0; i < s.length; i += 3) out.push(s.slice(i, i + 3).join(' '));
  return out.map((p) => `<p class="absatz">${esc(p)}</p>`).join('');
}

// ---------- Kopf / Navigation ----------
function kopf(titel, zurueck, bereich) {
  $('#titel').textContent = titel;
  const z = $('#zurueck');
  z.hidden = !zurueck;
  z.onclick = () => { if (typeof zurueck === 'function') zurueck(); else location.hash = zurueck; };
  $$('#nav a').forEach((a) => a.classList.toggle('an', a.dataset.b === bereich));
  document.title = titel === 'Elektronik-Werkstatt' ? titel : titel + ' · Elektronik-Werkstatt';
}

// ---------- Lernpfad (Start) ----------
function padSvg(zustand) {
  const f = zustand === 'fertig' ? 'url(#padZinn)' : zustand === 'zu' ? '#2a3a33' : 'url(#padKupfer)';
  return `<svg viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="25" fill="${f}" stroke="${zustand === 'zu' ? '#45574e' : '#f0a86a'}" stroke-width="2"/><circle cx="28" cy="28" r="15" fill="none" stroke="#0003" stroke-width="2"/></svg>`;
}
const PAD_DEFS = '<svg width="0" height="0" style="position:absolute"><defs><radialGradient id="padKupfer" cx=".35" cy=".3"><stop offset="0" stop-color="#ffd0a8"/><stop offset=".55" stop-color="#d4844a"/><stop offset="1" stop-color="#8a4f22"/></radialGradient><radialGradient id="padZinn" cx=".35" cy=".3"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#c8cfd6"/><stop offset="1" stop-color="#6f777e"/></radialGradient></defs></svg>';
const sterneHtml = (n) => `<span class="sterne" aria-label="${n} von 3 Sternen">${[0, 1, 2].map((i) => icon('stern', 'ic ' + (i < n ? 'an' : 'aus'))).join('')}</span>`;

async function startSeite() {
  kopf('Elektronik-Werkstatt', null, 'lernen');
  const idx = await INDEX();
  const gesamt = idx.lektionen.length, fertig = idx.lektionen.filter((l) => geschafft(l.id)).length;
  const nx = naechste(idx);
  const U = 2 * Math.PI * 38, anteil = fertig / gesamt;
  const abzHtml = ABZ.map((a) => `<button data-abz="${a.id}" aria-label="${esc(a.name)}">${abzeichen(a.sym, a.farbe, !!Z.abz[a.id])}<span>${esc(a.name)}</span></button>`).join('');
  const mods = idx.module.map((m) => {
    const ls = idx.lektionen.filter((l) => l.modul === m.id);
    const f = ls.filter((l) => geschafft(l.id)).length;
    return `<section class="karte modul-k" id="modul-${m.id}"><header>${abzeichen(m.id, ABZ.find((a) => a.id === m.id).farbe, !!Z.abz[m.id])}<div><h2>${esc(m.titel)}</h2><small>${esc(m.kurz)} · ${f}/${ls.length}</small></div></header>
      <ol class="pfad">${ls.map((l) => {
        const o = offen(idx, l), g = geschafft(l.id), st = g ? 'fertig' : o ? 'offen' : 'zu';
        return `<li class="${st}${nx && nx.id === l.id ? ' aktuell' : ''}"><a href="#/l/${l.id}" ${o ? '' : 'aria-disabled="true"'}><span class="pad">${padSvg(st)}<span class="nr">${o ? l.nr : ''}</span>${o ? '' : `<span class="nr" style="position:absolute">${icon('schloss', 'ic')}</span>`}</span>
          <span class="tx"><b>${esc(l.titel)}</b><span>${l.dauer_min} Min · ${stufeName[l.stufe]}${l.gefahr === 'gefahr' ? ' · Sicherheit' : ''}</span></span>${g || Z.lek[l.id] ? sterneHtml(sterne(l)) : ''}</a></li>`;
      }).join('')}</ol></section>`;
  }).join('');
  haupt.innerHTML = `${PAD_DEFS}
    <section class="karte kupfer"><div class="start-kopf">
      <svg class="ring" viewBox="0 0 92 92" aria-label="${fertig} von ${gesamt} Lektionen geschafft"><circle class="spur" cx="46" cy="46" r="38" fill="none" stroke-width="9"/><circle class="wert" cx="46" cy="46" r="38" fill="none" stroke-width="9" stroke-linecap="round" stroke-dasharray="${U.toFixed(1)}" stroke-dashoffset="${(U * (1 - anteil)).toFixed(1)}" transform="rotate(-90 46 46)"/><text x="46" y="44" text-anchor="middle" font-size="20">${fertig}</text><text x="46" y="62" text-anchor="middle" font-size="11" fill="#a9c7b7">von ${gesamt}</text></svg>
      <div><h1 style="font-size:1.3rem">${fertig ? 'Weiter geht’s' : 'Willkommen in der Werkstatt'}</h1><p class="leise" style="margin:0">${esc(idx.untertitel)}</p></div></div>
      ${nx ? `<a class="btn breit" style="margin-top:14px" href="#/l/${nx.id}">${icon('weiter')} Lektion ${nx.nr}: ${esc(nx.titel)}</a>` : '<p class="geschafft">' + icon('haken') + ' Alle Lektionen geschafft. Stark!</p>'}
      <div class="knopfreihe"><a class="btn zweit klein" href="#/hilfe">${icon('reparieren')} Gerät reparieren</a><a class="btn zweit klein" href="#/sicher">${icon('sicher')} Sicher arbeiten</a></div>
    </section>
    <div class="abz-reihe" aria-label="Abzeichen">${abzHtml}</div>
    <div class="module">${mods}</div>`;
  $$('[data-abz]').forEach((b) => b.onclick = () => { const a = ABZ.find((x) => x.id === b.dataset.abz); toast(`${a.name}: ${Z.abz[a.id] ? 'verdient' : a.wie}`); });
  $$('.pfad a[aria-disabled]').forEach((a) => a.onclick = (e) => { e.preventDefault(); toast(geschafft('sicherheit-zuerst') ? 'Erst die Lektion davor schaffen (Quiz mit 2 von 3).' : 'Zuerst Lektion 1: Sicherheit.'); });
}

// ---------- Lektion ----------
async function lektion(id, schritt = 'lernen') {
  const idx = await INDEX();
  const kurz = idx.lektionen.find((l) => l.id === id);
  if (!kurz) return nichtGefunden();
  if (!offen(idx, kurz)) { toast('Diese Lektion ist noch gesperrt.'); location.replace('#/'); return; }
  const mod = await MODUL(kurz.modul);
  const l = mod.lektionen.find((x) => x.id === id);
  Z.letzte = id; merken();
  kopf(`${l.nr}. ${l.titel}`, '#/', 'lernen');
  if ((l.modul === 'D' || l.modul === 'E') && !Z.sicherOk[l.modul]) sicherWiederholen(idx, l.modul);
  const u = L(id).u;
  const stepBtn = (k, t, ic, ok) => `<button data-s="${k}" class="${schritt === k ? 'an' : ''}">${icon(ok ? 'haken' : ic, 'ic' + (ok && schritt !== k ? ' ok' : ''))}${t}</button>`;
  haupt.innerHTML = `<div class="stepper" role="tablist">${stepBtn('lernen', 'Verstehen', 'lernen', false)}${stepBtn('ueben', 'Ausprobieren', 'hand', uFertig(id, l.uebung.length))}${stepBtn('quiz', 'Quiz', 'stern', geschafft(id))}</div><div id="schritt"></div>`;
  $$('.stepper button').forEach((b) => b.onclick = () => { location.replace(`#/l/${id}/${b.dataset.s}`); });
  const ziel = $('#schritt');
  if (schritt === 'ueben') return ueben(ziel, l, u, idx);
  if (schritt === 'quiz') return quiz(ziel, l, idx);
  ziel.innerHTML = `<div class="lek-kopf"><span class="chip">Modul ${l.modul}</span><span class="chip">${icon('uhr', 'ic')} ${l.dauer_min} Min</span><span class="chip">${stufeName[l.stufe]}</span>${l.sicherheit ? `<span class="chip ${l.sicherheit.stufe === 'gefahr' ? 'gefahr' : l.sicherheit.stufe === 'achtung' ? 'warn' : 'info'}">${esc(l.sicherheit.stufe)}</span>` : ''}</div>
    <div class="karte kupfer"><h3>Ziel</h3><p style="margin:0">${esc(l.ziel)}</p></div>
    ${absaetze(l.erklaerung)}
    <div class="merksatz">${icon('stern')}<span>${esc(l.merksatz)}</span></div>
    ${sicherBox(l.sicherheit)}
    <details class="klapp"><summary>${icon('link')} Zum Weiterlesen (${l.quellen.length})</summary><div class="innen"><ul class="quellen">${l.quellen.map((q) => quelleLink(q.titel, q.url)).join('')}</ul></div></details>
    <a class="btn breit" href="#/l/${id}/ueben" style="margin-top:12px">${icon('hand')} Ausprobieren: ${esc(l.interaktiv.titel)}</a>`;
}

function sicherWiederholen(idx, m) {
  const d = $('#dlg');
  d.innerHTML = `<h2 style="display:flex;gap:8px;align-items:center">${icon('sicher')} Kurz wiederholt: Sicherheit</h2><p>Bevor es in Modul ${m} an echte Geräte geht:</p>${liste(idx.sicherheitsgrundsatz.slice(0, 4))}<button class="btn breit" id="dlg-ok">Verstanden</button>`;
  d.showModal?.();
  $('#dlg-ok').onclick = () => { Z.sicherOk[m] = 1; merken(); d.close(); };
}

let uebMod = null;
async function ueben(ziel, l, u, idx) {
  let i = Math.max(0, l.uebung.findIndex((_, k) => !u[k])); if (i < 0) i = 0;
  const zeigen = async () => {
    const tabs = l.uebung.length > 1 ? `<div class="teil-tabs">${l.uebung.map((t, k) => `<button data-k="${k}" class="${k === i ? 'an' : ''}">${u[k] ? icon('haken', 'ic') : ''}Teil ${k + 1}: ${esc(t.titel || '')}</button>`).join('')}</div>` : '';
    ziel.innerHTML = `<div class="ehrlich">${icon('info')}<span>Simulation im Browser: Sie zeigt, wie es funktioniert, ersetzt aber keine Übung mit echtem Werkzeug.</span></div>${tabs}<div class="uebung" id="ub"><p class="leise">Übung wird geladen …</p></div>`;
    $$('.teil-tabs button', ziel).forEach((b) => b.onclick = () => { i = +b.dataset.k; zeigen(); });
    try { uebMod ??= await import('./uebungen.js'); }
    catch { $('#ub').innerHTML = '<p>Die Übung konnte nicht geladen werden. Bitte Verbindung prüfen und neu öffnen.</p>'; return; }
    const box = $('#ub');
    uebMod.starte(box, l.uebung[i], {
      lektion: l, ruhig, piep, toast, mischen, esc,
      fertig: (text) => {
        const neu = !u[i]; u[i] = true; L(l.id).u = u; L(l.id).t = Date.now(); merken(); abzPruefen();
        const weiter = i + 1 < l.uebung.length;
        const g = document.createElement('div'); g.className = 'geschafft';
        g.innerHTML = `${icon('haken')}<div style="flex:1"><b>${neu ? 'Geschafft!' : 'Wieder geschafft!'}</b> ${esc(text || '')}</div>`;
        const b = document.createElement('button'); b.className = 'btn klein';
        b.innerHTML = weiter ? 'Teil ' + (i + 2) + ' ' + icon('weiter') : 'Zum Quiz ' + icon('weiter');
        b.onclick = () => { if (weiter) { i++; zeigen(); } else location.replace(`#/l/${l.id}/quiz`); };
        g.append(b); box.querySelector('.geschafft')?.remove(); box.append(g);
        g.scrollIntoView({ block: 'nearest', behavior: ruhig() ? 'auto' : 'smooth' });
        const st = $$('.stepper button')[1]; if (st && uFertig(l.id, l.uebung.length)) st.querySelector('svg').outerHTML = icon('haken', 'ic');
      }
    });
  };
  zeigen();
}

function quiz(ziel, l, idx) {
  const fragen = l.quiz.map((q) => ({ ...q, reihe: mischen([0, 1, 2, 3]) }));
  let i = 0, richtig = 0;
  const frage = () => {
    const q = fragen[i];
    ziel.innerHTML = `<div class="karte"><div class="fortschritt"><i style="transform:scaleX(${(i / 3).toFixed(3)})"></i></div>
      <p class="leise" style="margin-top:10px">Frage ${i + 1} von 3</p><h2>${esc(q.frage)}</h2>
      <div class="quiz-opt">${q.reihe.map((k) => `<button data-k="${k}">${esc(q.antworten[k])}</button>`).join('')}</div><div id="qe"></div></div>`;
    $$('.quiz-opt button', ziel).forEach((b) => b.onclick = () => {
      const k = +b.dataset.k, ok = k === q.richtig;
      if (ok) { richtig++; piep(1400, 0.08); }
      $$('.quiz-opt button', ziel).forEach((x) => { x.disabled = true; if (+x.dataset.k === q.richtig) x.classList.add('richtig'); });
      if (!ok) b.classList.add('falsch');
      $('#qe').innerHTML = `<div class="erklaer ${ok ? 'ok' : 'nein'}"><b>${ok ? 'Richtig.' : 'Nicht ganz.'}</b> ${esc(q.erklaerung)}</div><button class="btn breit" id="qw" style="margin-top:12px">${i < 2 ? 'Nächste Frage' : 'Auswertung'} ${icon('weiter')}</button>`;
      $('#qw').onclick = () => { i++; i < 3 ? frage() : ende(); };
      $('#qw').focus({ preventScroll: true });
    });
  };
  const ende = () => {
    const e = L(l.id), vorher = geschafft(l.id);
    e.q = Math.max(e.q, richtig); e.t = Date.now(); merken(); abzPruefen();
    const kurz = idx.lektionen.find((x) => x.id === l.id);
    const nx = idx.lektionen[l.nr];
    const ok = richtig >= 2;
    ziel.innerHTML = `<div class="karte kupfer ergebnis"><h2>${richtig} von 3 richtig</h2>${sterneHtml(sterne(kurz))}
      <p>${ok ? (vorher ? 'Lektion bleibt geschafft.' : 'Lektion geschafft! ' + (nx ? 'Die nächste ist frei.' : '')) : 'Für das Freischalten brauchst du 2 von 3. Lies kurz nach und versuch es noch einmal.'}</p>
      <div class="knopfreihe" style="justify-content:center">${ok && nx ? `<a class="btn" href="#/l/${nx.id}">${icon('weiter')} Lektion ${nx.nr}: ${esc(nx.titel)}</a>` : ''}<button class="btn zweit" id="qn">${icon('nochmal')} Nochmal</button>${!ok ? `<a class="btn zweit" href="#/l/${l.id}/lernen">Nachlesen</a>` : ''}<a class="btn zweit" href="#/">Lernpfad</a></div></div>`;
    $('#qn').onclick = () => { fragen.forEach((q) => q.reihe = mischen([0, 1, 2, 3])); i = 0; richtig = 0; frage(); };
  };
  frage();
}

// ---------- Reparatur-Assistent ----------
const SYM_IC = { 'geht-nicht-an': 'blitz', display: 'info', tasten: 'hand', ton: 'ton', laufwerk: 'teile', einstellungen: 'zahnrad', wackelkontakt: 'reparieren' };
async function assistentListe() {
  kopf('Reparatur-Assistent', null, 'hilfe');
  const r = await REP();
  haupt.innerHTML = `<div class="karte kupfer"><h2>Was ist los mit dem Gerät?</h2><p class="leise" style="margin:0">Wähle das Symptom. Der Assistent führt dich Schritt für Schritt: prüfen, messen, entscheiden.</p></div>
    <div class="raster">${r.baeume.map((b) => `<a class="karte symptom" href="#/hilfe/${b.id}">${icon(SYM_IC[b.id] || 'reparieren')}<span><b>${esc(b.titel)}</b><small>${esc(b.symptom)}</small></span></a>`).join('')}</div>
    <h2 style="margin-top:22px">Typische Fehler alter Geräte</h2>
    <div class="raster">${r.fehler.map((f) => `<a class="karte symptom" href="#/fehler/${f.id}"><span><b>${esc(f.titel)}</b><small>${esc(f.kurz)}</small><br>${'<span class="chip">' + ['', 'leicht', 'mittel', 'schwer'][f.schwierigkeit] + '</span>'}</span></a>`).join('')}</div>
    <div class="ehrlich">${icon('info')}<span>Messwerte sind Richtwerte. Maßgeblich sind Schaltplan, Service-Handbuch und Datenblatt des Geräts.</span></div>`;
}
let spur = [];
function verweisLink(v, r) {
  if (!v) return '';
  if (v.startsWith('baum:')) { const b = r.baeume.find((x) => x.id === v.slice(5)); return b ? `<a class="btn zweit klein" href="#/hilfe/${b.id}">${icon('weiter')} Weiter mit: ${esc(b.titel)}</a>` : ''; }
  const [art, id] = v.includes(':') ? v.split(':') : [null, v];
  const f = r.fehler.find((x) => x.id === id);
  if (f && (!art || art === 'fehler')) return `<a class="btn zweit klein" href="#/fehler/${f.id}">${icon('info')} ${esc(f.titel)}</a>`;
  const t = [...r.ersatzteile.beschaffen, ...r.ersatzteile.nachbau].find((x) => x.id === id);
  if (t) return `<a class="btn zweit klein" href="#/teile/${t.id}">${icon('teile')} ${esc(t.titel)}</a>`;
  const s = r.sicherheit.find((x) => x.id === id);
  if (s) return `<a class="btn zweit klein" href="#/sicher">${icon('sicher')} ${esc(s.regel)}</a>`;
  return '';
}
const quellenRep = (ids, Q) => ids && ids.length ? `<details class="klapp"><summary>${icon('link')} Quellen (${ids.length})</summary><div class="innen"><ul class="quellen">${ids.filter((i) => Q[i]).map((i) => quelleLink(Q[i].titel, Q[i].url, [Q[i].art, Q[i].sprache === 'en' ? 'englisch' : ''].filter(Boolean).join(' · '))).join('')}</ul></div></details>` : '';

async function assistentKnoten(bid, kid) {
  const r = await REP();
  const b = r.baeume.find((x) => x.id === bid);
  if (!b) return nichtGefunden();
  kid ||= b.start;
  const n = b.knoten[kid];
  if (!n) return nichtGefunden();
  if (kid === b.start) spur = [kid]; else { const p = spur.indexOf(kid); if (p >= 0) spur = spur.slice(0, p + 1); else spur.push(kid); }
  kopf(b.titel, () => (spur.length > 1 ? history.back() : (location.hash = '#/hilfe')), 'hilfe');
  const schritte = spur.filter((k) => b.knoten[k]?.art === 'pruefung').length;
  const kopfzeile = `<div class="pfadspur"><span class="chip">${icon('reparieren', 'ic')} ${esc(b.titel)}</span><span class="chip">${n.art === 'ergebnis' ? 'Ergebnis' : 'Schritt ' + schritte}</span></div>`;
  let html = kopfzeile;
  if (kid === b.start) html += `<div class="hinweis-box achtung">${icon('warn')}<div><b>Vorab</b>${esc(b.vorab)}</div></div>`;
  if (n.art === 'pruefung') {
    const klein = n.gefahr === 'klein'; // Einschränkung zuerst zeigen, nicht erst unter der Messbox
    html += `<div class="karte baum-k"><h2>${esc(n.titel)}</h2>${klein ? gefahrBox('klein') : ''}<p>${esc(klein ? n.pruefen.replace(/^Nur bei Geräten mit Steckernetzteil oder Batterien: /, '') : n.pruefen)}</p>
      ${n.messen ? `<dl class="messbox"><dt>Messgerät</dt><dd>${esc(n.messen.geraet)}</dd>${n.messen.wo ? `<dt>Wo</dt><dd>${esc(n.messen.wo)}</dd>` : ''}<dt>Soll${n.messen.richtwert ? ' (Richtwert)' : ''}</dt><dd>${esc(n.messen.soll)}</dd></dl>` : ''}
      ${klein ? '' : gefahrBox(n.gefahr)}
      <h3 style="margin-top:14px">${esc(n.frage)}</h3><div class="wahl">${n.antworten.map((a) => `<button data-w="${esc(a.weiter)}">${icon('weiter')}${esc(a.text)}</button>`).join('')}</div>
      ${quellenRep(n.quellen, r.quellen)}</div>`;
  } else {
    html += `<div class="karte kupfer baum-k"><h2>${icon('haken', 'ic')} ${esc(n.titel)}</h2><p><b>${esc(n.diagnose)}</b></p>${n.tun?.length ? `<h3>Was tun</h3>${liste(n.tun, 'ol')}` : ''}
      ${n.profi_empfohlen ? `<div class="hinweis-box achtung">${icon('warn')}<div><b>Fachwerkstatt empfohlen</b>Dieser Schritt braucht Erfahrung oder Netz-Kenntnisse. Ein Repair-Café oder eine Werkstatt hilft.</div></div>` : ''}
      ${gefahrBox(n.gefahr)}<div class="knopfreihe">${verweisLink(n.verweis, r)}<a class="btn zweit klein" href="#/hilfe/${b.id}">${icon('nochmal')} Neu starten</a></div>${quellenRep(n.quellen, r.quellen)}</div>`;
  }
  haupt.innerHTML = html;
  $$('.wahl button').forEach((x) => x.onclick = () => { location.hash = `#/hilfe/${b.id}/${x.dataset.w}`; });
}

async function fehlerSeite(id) {
  const r = await REP();
  const f = r.fehler.find((x) => x.id === id);
  if (!f) return nichtGefunden();
  kopf(f.titel, '#/hilfe', 'hilfe');
  haupt.innerHTML = `<div class="karte kupfer"><h2>${esc(f.titel)}</h2><p><b>${esc(f.kurz)}</b></p><p>${esc(f.warum)}</p><span class="chip">Schwierigkeit: ${['', 'leicht', 'mittel', 'schwer'][f.schwierigkeit]}</span></div>
    <div class="raster"><div class="karte"><h3>${icon('lupe', 'ic')} Erkennen</h3>${liste(f.erkennen)}${f.messen ? `<dl class="messbox"><dt>Messen mit</dt><dd>${esc(f.messen.geraet)}</dd><dt>Soll${f.messen.richtwert ? ' (Richtwert)' : ''}</dt><dd>${esc(f.messen.soll)}</dd></dl>` : ''}</div>
    <div class="karte"><h3>${icon('reparieren', 'ic')} Lösung</h3>${liste(f.loesung, 'ol')}</div></div>
    ${f.vorsicht?.length ? `<div class="hinweis-box achtung">${icon('warn')}<div><b>Vorsicht</b>${liste(f.vorsicht)}</div></div>` : ''}
    ${f.unsicher ? `<div class="hinweis-box hinweis">${icon('info')}<div><b>Nicht belegt</b>${esc(f.unsicher)}</div></div>` : ''}
    ${f.recht ? `<div class="hinweis-box hinweis">${icon('info')}<div><b>Recht (keine Rechtsberatung)</b>${esc(f.recht)}</div></div>` : ''}
    <div class="karte"><h3>Material</h3><div class="knopfreihe" style="margin:0">${f.material.map((m) => `<span class="chip">${esc(m)}</span>`).join('')}</div></div>
    ${quellenRep(f.quellen, r.quellen)}`;
}

// ---------- Fälle ----------
const ZEIT = (f) => +(f.geraet?.baujahr?.wert || ({ '80er': 1984, '80er und 90er': 1986 }[f.geraet?.zeit]) || 1990);
async function faelleListe() {
  kopf('Fallbeispiele', null, 'faelle');
  const fb = await FAELLE();
  const fs = fb.faelle.slice().sort((a, b) => ZEIT(a) - ZEIT(b));
  haupt.innerHTML = `<div class="karte kupfer"><h2>Echte Fälle, Schritt für Schritt</h2><p class="leise" style="margin:0">Vier alte Geräte, vier typische Schäden. Jede Aussage zeigt, wie gut sie belegt ist.</p></div>
    <div class="raster">${fs.map((f) => `<a class="karte symptom" href="#/fall/${f.id}" style="align-items:flex-start">${icon(/display/.test(f.id) ? 'info' : /ton/.test(f.id) ? 'ton' : 'reparieren')}<span><b>${esc(f.titel)}</b><small>${esc(f.kurz)}</small><br><span class="chip">${esc(f.geraet?.zeit || '')}</span></span></a>`).join('')}</div>`;
}
function aussage(a, Q, titel = '') {
  if (!a) return '';
  const quell = a.quellen?.length ? `<ul class="quellen">${a.quellen.filter((i) => Q[i]).map((i) => quelleLink(Q[i].titel, Q[i].url, Q[i].art)).join('')}</ul>` : '';
  return `<div class="karte">${titel ? `<h3>${esc(titel)}</h3>` : ''}<p>${esc(a.text)} ${statusChip(a.status)}${a.schaetzung ? ' <span class="chip">Schätzung</span>' : ''}</p>${a.hinweis ? `<p class="leise">${esc(a.hinweis)}</p>` : ''}
    ${liste(a.erkennen)}${a.tun ? liste(a.tun, 'ol') : ''}${a.wege ? liste(a.wege) : ''}${gefahrBox(a.gefahr)}${quell ? `<details class="klapp"><summary>Quellen (${a.quellen.length})</summary><div class="innen">${quell}</div></details>` : ''}</div>`;
}
async function fallSeite(id) {
  const [fb, r] = await Promise.all([FAELLE(), REP()]);
  const f = fb.faelle.find((x) => x.id === id);
  if (!f) return nichtGefunden();
  const Q = fb.quellen;
  kopf(f.titel.split(':')[0], '#/faelle', 'faelle');
  const g = f.geraet || {};
  const vw = (arr) => arr?.length ? `<div class="knopfreihe">${arr.map((v) => verweisLink(v, r)).join('')}</div>` : '';
  let h = `<div class="karte kupfer"><h2>${esc(f.titel)}</h2><p>${esc(f.kurz)}</p><div class="knopfreihe" style="margin:0"><span class="chip">${esc(g.art)}</span>${g.baujahr ? `<span class="chip">Baujahr ${esc(g.baujahr.wert || g.baujahr.text)}</span>${statusChip(g.baujahr.status)}` : ''}</div></div>
    <details class="klapp"><summary>${icon('info')} Was die Markierungen bedeuten</summary><div class="innen">${Object.entries(fb.meta.status).map(([k, v]) => `<p>${statusChip(k)} ${esc(v)}</p>`).join('')}</div></details>`;
  if (f.schadensbild) h += `<div class="karte"><h3>Schadensbild</h3><p>${esc(f.schadensbild.text)}</p>${f.schadensbild.erste_hilfe ? `<div class="hinweis-box achtung">${icon('warn')}<div><b>Erste Hilfe</b>${liste(f.schadensbild.erste_hilfe)}</div></div>` : ''}</div>`;
  if (f.symptom) h += `<div class="karte"><h3>Symptom</h3><p>${esc(f.symptom)}</p></div>`;
  if (g.eckdaten) h += `<details class="klapp"><summary>Eckdaten des Geräts</summary><div class="innen">${g.eckdaten.map((a) => aussage(a, Q)).join('')}</div></details>`;
  if (g.display) h += aussage(g.display, Q, 'Display');
  if (f.ursachen) h += `<h2>Mögliche Ursachen</h2>${f.ursachen.map((a) => aussage(a, Q) + vw(a.verweis ? [a.verweis] : [])).join('')}`;
  if (f.display) h += `<h2>Das Display</h2>${Object.entries(f.display).map(([k, a]) => aussage(a, Q, { aufloesung: 'Auflösung', art: 'Art', farbe: 'Farbe', bedienelemente: 'Bedienelemente rundherum', groesse: 'Größe', controller: 'Controller', hintergrundlicht: 'Hintergrundlicht', anschluss: 'Anschluss', teilenummer: 'Teilenummer' }[k] || k)).join('')}`;
  if (f.plan) h += `<h2>Der Plan</h2>${f.plan.map((p) => `<div class="karte plan-schritt"><span class="n">${p.nr + (f.plan[0].nr === 0 ? 1 : 0)}</span><div><h3>${esc(p.titel)}</h3>${p.ziel ? `<p class="leise">${esc(p.ziel)}</p>` : ''}${liste(p.tun)}
      ${p.faelle ? p.faelle.map((c) => `<div class="messbox"><b>Wenn:</b> ${esc(c.wenn)}<br><b>Dann:</b> ${esc(c.dann)} ${statusChip(c.status)}${c.hinweis ? `<br><span class="leise">${esc(c.hinweis)}</span>` : ''}${vw(c.verweise)}</div>`).join('') : ''}
      ${p.achtung?.length ? `<div class="hinweis-box achtung">${icon('warn')}<div>${liste(p.achtung)}</div></div>` : ''}${gefahrBox(p.gefahr)}${vw(p.verweise?.filter((v) => !v.startsWith('sicherheit:')))}${p.quellen?.length ? `<details class="klapp"><summary>Quellen (${p.quellen.length})</summary><div class="innen"><ul class="quellen">${p.quellen.filter((i) => Q[i]).map((i) => quelleLink(Q[i].titel, Q[i].url, Q[i].art)).join('')}</ul></div></details>` : ''}</div></div>`).join('')}`;
  if (f.ersatz) h += `<h2>Ersatz finden</h2>${f.ersatz.map((a) => aussage(a, Q) + vw(a.verweis ? [a.verweis] : [])).join('')}`;
  if (f.modernes_ersatzdisplay) { const m = f.modernes_ersatzdisplay; h += `<div class="karte zinn"><h3>Modernes Display nachrüsten?</h3><p>${esc(m.text)} ${statusChip(m.status)}</p><h3>Voraussetzungen</h3>${liste(m.voraussetzungen)}${m.offene_fragen ? `<h3>Offene Fragen</h3>${liste(m.offene_fragen)}` : ''}${vw([m.verweis])}</div>`; }
  if (f.weitere_fehler) h += `<h2>Weitere typische Fehler</h2>${f.weitere_fehler.map((a) => aussage(a, Q, a.titel) + vw(a.verweise)).join('')}`;
  if (f.gemeinschaften) h += `<h2>Hilfe von anderen</h2><div class="raster">${f.gemeinschaften.map((c) => `<div class="karte"><h3>${esc(c.name)}</h3><p class="leise">${esc(c.wofuer)}${c.sprache === 'en' ? ' (englisch)' : ''}</p><ul class="quellen">${c.quellen.filter((i) => Q[i]).map((i) => quelleLink(Q[i].titel, Q[i].url)).join('')}</ul></div>`).join('')}</div>`;
  if (f.dienste_de) h += `<h2>Werkstätten und Dienste</h2><p class="leise">${esc(f.dienste_de.hinweis)}</p>${f.dienste_de.eintraege.map((a) => aussage(a, Q, a.name)).join('')}`;
  if (f.offene_fragen?.length) h += `<div class="karte zinn"><h3>Noch offen</h3>${liste(f.offene_fragen)}</div>`;
  if (f.verweise?.length) h += `<h3>Passt dazu</h3>${vw(f.verweise)}`;
  haupt.innerHTML = h;
}

// ---------- Teile & Werkzeug ----------
async function teileSeite(fokus) {
  kopf('Ersatzteile & Werkzeug', fokus ? '#/teile' : null, 'teile');
  const r = await REP();
  const e = r.ersatzteile, w = r.werkzeug, Q = r.quellen;
  const karte = (x, art) => `<details class="klapp karte" id="t-${x.id}" ${fokus === x.id ? 'open' : ''} style="padding:0"><summary>${icon(art === 'nachbau' ? 'reparieren' : 'teile')} ${esc(x.titel)}</summary><div class="innen">
    ${x.was ? `<p>${esc(x.was)}</p>` : ''}${x.vorteile ? `<h3>Vorteile</h3>${liste(x.vorteile)}` : ''}${x.tipps ? `<h3>Tipps</h3>${liste(x.tipps)}` : ''}
    ${x.wann_sinnvoll ? `<h3>Sinnvoll, wenn</h3>${liste(x.wann_sinnvoll)}<h3>Eher nicht, wenn</h3>${liste(x.wann_nicht)}` : ''}${x.pruefliste ? `<h3>Prüfliste</h3>${liste(x.pruefliste)}` : ''}
    ${x.schritte ? `<h3>Schritte</h3>${liste(x.schritte, 'ol')}` : ''}${x.wege ? `<h3>Wege</h3><ul class="liste">${x.wege.map((y) => `<li><b>${esc(y.name)}:</b> ${esc(y.fuer)}</li>`).join('')}</ul>` : ''}
    ${x.hinweis ? `<div class="hinweis-box hinweis">${icon('info')}<div>${esc(x.hinweis)}</div></div>` : ''}${quellenRep(x.quellen, Q)}</div></details>`;
  haupt.innerHTML = `<div class="karte kupfer"><h2>${esc(e.ablauf.titel)}</h2>${liste(e.ablauf.schritte, 'ol')}</div>
    <h2>Teile beschaffen</h2>${e.beschaffen.map((x) => karte(x, 'beschaffen')).join('')}
    <h2>Selbst nachbauen</h2><div class="ehrlich">${icon('info')}<span>Ehrlich: Nachbauen ist oft viel Arbeit. Erst suchen, dann Vergleichstyp, erst dann nachbauen.</span></div>${e.nachbau.map((x) => karte(x, 'nachbau')).join('')}
    <h2>Werkzeug</h2><p class="leise">${esc(w.hinweis_preise)}</p>
    ${w.stufen.map((s) => `<details class="klapp karte" style="padding:0" ${s.id === 'grund' ? 'open' : ''}><summary>${icon('reparieren')} ${esc(s.titel)} <span class="chip">${s.teile.length}</span></summary><div class="innen"><p class="leise">Für: ${esc(s.fuer)}</p>
      ${s.teile.map((t) => `<div class="messbox"><b>${esc(t.name)}</b> <span class="chip">ca. ${t.preis_eur.von}–${t.preis_eur.bis} €${t.preis_eur.schaetzung ? ' (Schätzung)' : ''}</span><br>${esc(t.wofuer)}${t.worauf_achten?.length ? `<br><span class="leise">Worauf achten: ${esc(t.worauf_achten.join(' · '))}</span>` : ''}</div>`).join('')}</div></details>`).join('')}`;
  if (fokus) $('#t-' + CSS.escape(fokus))?.scrollIntoView({ block: 'start' });
}

// ---------- Sicherheit ----------
const FINGERWEG = [
  { t: 'Netzanschluss und Netzteil', w: 'Hier liegen 230 V Wechselspannung an. Schon ein kleiner Strom durch den Körper kann das Herz aus dem Takt bringen.', s: 'Gerät immer ausstecken. Den Netzteil-Bereich nicht öffnen. Fehler auf der Netzseite: Fachwerkstatt oder Elektrofachkraft.', q: ['sam-safety'] },
  { t: 'Große Elkos im Netzteil', w: 'Sie speichern Ladung und können auch nach dem Ausstecken noch gefährlich geladen sein. Warten allein ist keine Garantie.', s: 'Nicht anfassen, nicht selbst entladen, nicht kurzschließen. Das macht eine Fachkraft mit Prüfgerät.', q: ['sam-safety'] },
  { t: 'Trafo-Primärseite', w: 'Die Primärwicklung hängt direkt am Netz, ebenso Sicherung und Netzschalter davor.', s: 'Nur auf der Kleinspannungsseite und nur am ausgesteckten Gerät arbeiten.', q: ['sam-tshoot'] },
  { t: 'Inverter fürs Hintergrundlicht', w: 'Wandler für Leuchtröhren und Leuchtfolien erzeugen mehrere hundert Volt, im Leerlauf teils noch mehr.', s: 'Inverter nicht öffnen, nicht anfassen und nicht daran messen, auch nicht im ausgesteckten Gerät. Prüfung und Umbau auf LED macht die Fachwerkstatt.', q: ['adi-dn1004', 'sam-safety'] },
  { t: 'Bildröhren alter Fernseher und Monitore', w: 'An der Röhre liegen viele tausend Volt. Die Ladung kann lange gespeichert bleiben.', s: 'Röhrengeräte nicht öffnen. Fachwerkstatt.', q: ['sam-safety'] },
  { t: 'Mikrowellengeräte', w: 'Hochspannungs-Trafo und Hochspannungs-Kondensator sind lebensgefährlich, auch ausgesteckt.', s: 'Nicht öffnen. Reparatur nur durch Fachleute.', q: ['sam-safety'] }
];
async function sicherSeite() {
  kopf('Sicher arbeiten', null, 'sicher');
  const [r, idx] = await Promise.all([REP(), INDEX()]);
  const Q = r.quellen;
  haupt.innerHTML = `<div class="karte kupfer"><h2>${icon('sicher', 'ic')} Die Grundregeln</h2>${liste(idx.sicherheitsgrundsatz)}</div>
    <h2>Finger weg – warum</h2><div class="raster">${FINGERWEG.map((k) => `<div class="karte fingerweg"><h3>${icon('blitz', 'ic')} ${esc(k.t)}</h3><p><b>Warum:</b> ${esc(k.w)}</p><p><b>Stattdessen:</b> ${esc(k.s)}</p>${quellenRep(k.q, Q)}</div>`).join('')}</div>
    <h2>Regeln in der Werkstatt</h2>${r.sicherheit.map((s) => `<details class="klapp"><summary>${icon('haken')} ${esc(s.regel)}</summary><div class="innen"><p>${esc(s.warum)}</p>${quellenRep(s.quellen, Q)}</div></details>`).join('')}
    <h2>Recht</h2><p class="leise">Allgemeine Information, keine Rechtsberatung.</p>${r.recht.map((x) => `<details class="klapp"><summary>${icon('info')} ${esc(x.titel)}</summary><div class="innen"><p>${esc(x.kern)}</p>${x.legal ? `<h3>Erlaubt</h3>${liste(x.legal)}` : ''}${x.nicht ? `<h3>Nicht erlaubt</h3>${liste(x.nicht)}` : ''}${quellenRep(x.quellen, Q)}</div></details>`).join('')}`;
}

// ---------- Mehr: Einstellungen, Abzeichen, Über ----------
async function mehrSeite() {
  kopf('Einstellungen', '#/', '');
  const idx = await INDEX();
  haupt.innerHTML = `<div class="karte"><h2>Einstellungen</h2>
     <label class="schalter"><span>Bewegung reduzieren</span><input type="checkbox" id="e-ruhig" ${Z.einst.ruhig ? 'checked' : ''}></label>
     <label class="schalter"><span>Töne (Durchgangsprüfer, Treffer)</span><input type="checkbox" id="e-ton" ${Z.einst.ton ? 'checked' : ''}></label>
     <label class="schalter" style="border:0"><span>Alle Lektionen öffnen<br><small class="leise">Lektion 1 (Sicherheit) bleibt Pflicht.</small></span><input type="checkbox" id="e-alles" ${Z.einst.alles ? 'checked' : ''}></label></div>
    <div class="karte"><h2>Abzeichen</h2><div class="raster" style="grid-template-columns:repeat(auto-fill,minmax(140px,1fr))">${ABZ.map((a) => `<div style="display:flex;gap:10px;align-items:center">${abzeichen(a.sym, a.farbe, !!Z.abz[a.id])}<div><b style="font-size:.9rem">${esc(a.name)}</b><br><small class="leise">${esc(a.wie)}</small></div></div>`).join('')}</div></div>
    <div class="karte"><h2>Dein Fortschritt</h2><p>${Sp.verfuegbar() ? 'Wird nur auf diesem Gerät gespeichert.' : 'Der Speicher ist in diesem Browser gesperrt (z. B. privates Fenster). Der Fortschritt geht beim Schließen verloren.'} Ein Cloud-Speicher zum Mitnehmen auf andere Geräte ist geplant.</p><button class="btn zweit" id="e-reset">${icon('nochmal')} Fortschritt zurücksetzen</button></div>
    <div class="karte zinn"><h2>Ehrlich gesagt</h2>${liste(['Die Übungen sind Simulationen. Echtes Messen und Löten lernt man nur mit echtem Werkzeug, am besten mit Hilfe, zum Beispiel im Repair-Café.', 'Zahlen sind typische Richtwerte. Maßgeblich sind Schaltplan und Datenblatt des Geräts.', 'Rechtliche Hinweise sind allgemeine Information, keine Rechtsberatung.', 'Viele Quellen konnten beim Erstellen nur über Suchergebnisse geprüft werden. Unsicheres ist markiert.', 'Arbeiten unter Netz- oder Hochspannung beschreibt diese App nicht.'])}<p class="leise">Fassung ${VERSION} · ${idx.lektionen.length} Lektionen</p></div>`;
  const setz = (k, v) => { Z.einst[k] = v; merken(); anwenden(); };
  $('#e-ruhig').onchange = (e) => setz('ruhig', e.target.checked);
  $('#e-ton').onchange = (e) => setz('ton', e.target.checked);
  $('#e-alles').onchange = (e) => setz('alles', e.target.checked);
  $('#e-reset').onclick = () => {
    const d = $('#dlg');
    d.innerHTML = '<h2>Fortschritt löschen?</h2><p>Alle Sterne, Abzeichen und erledigten Übungen auf diesem Gerät werden gelöscht.</p><div class="knopfreihe"><button class="btn" id="d-ja">Löschen</button><button class="btn zweit" id="d-nein">Abbrechen</button></div>';
    d.showModal?.();
    $('#d-nein').onclick = () => d.close();
    $('#d-ja').onclick = async () => { const e = Z.einst; Z = leer(); Z.einst = e; await Sp.speichern(Z); d.close(); toast('Fortschritt gelöscht'); location.hash = '#/'; };
  };
}
function anwenden() { document.documentElement.classList.toggle('ruhig', !!Z.einst.ruhig); }
function nichtGefunden() { kopf('Nicht gefunden', '#/', ''); haupt.innerHTML = '<div class="karte"><h2>Diese Seite gibt es nicht.</h2><a class="btn" href="#/">Zum Lernpfad</a></div>'; }

// ---------- Router ----------
const ROUTEN = [
  [/^#?\/?$/, () => startSeite()],
  [/^#\/l\/([a-z0-9-]+)(?:\/(lernen|ueben|quiz))?$/, (m) => lektion(m[1], m[2])],
  [/^#\/hilfe$/, () => assistentListe()],
  [/^#\/hilfe\/([a-z0-9-]+)(?:\/([a-z0-9-]+))?$/, (m) => assistentKnoten(m[1], m[2])],
  [/^#\/fehler\/([a-z0-9-]+)$/, (m) => fehlerSeite(m[1])],
  [/^#\/faelle$/, () => faelleListe()],
  [/^#\/fall\/([a-z0-9-]+)$/, (m) => fallSeite(m[1])],
  [/^#\/teile(?:\/([a-z0-9-]+))?$/, (m) => teileSeite(m[1])],
  [/^#\/sicher$/, () => sicherSeite()],
  [/^#\/mehr$/, () => mehrSeite()]
];
let lauf = 0;
async function route() {
  const h = location.hash || '#/';
  const nr = ++lauf;
  for (const [re, f] of ROUTEN) {
    const m = h.match(re);
    if (m) {
      try { await f(m); }
      catch (e) {
        if (nr !== lauf) return;
        console.warn(e);
        haupt.innerHTML = `<div class="karte"><h2>Das hat nicht geklappt.</h2><p>Die Daten konnten nicht geladen werden. Ohne Verbindung geht es, sobald die App einmal ganz geladen war.</p><button class="btn" onclick="location.reload()">${icon('nochmal')} Neu laden</button></div>`;
      }
      if (nr === lauf && !/^#\/l\/[^/]+\/(ueben|quiz)$/.test(h)) window.scrollTo(0, 0);
      return;
    }
  }
  nichtGefunden();
}

// ---------- Start ----------
async function init() {
  $$('#nav [data-i]').forEach((s) => s.outerHTML = icon(s.dataset.i));
  $('#zurueck').innerHTML = icon('zurueck');
  $('#mehr-knopf').innerHTML = icon('zahnrad');
  Z = normal(await Sp.laden());
  anwenden();
  window.addEventListener('hashchange', route);
  await route();
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    let gewollt = false, neu = false;
    navigator.serviceWorker.register('sw.js').then((reg) => {
      const zeig = (w) => { if (!w) return; $('#update').classList.add('an'); $('#update-jetzt').onclick = () => { gewollt = true; w.postMessage('jetzt'); }; };
      const beobachte = (w) => {
        if (!w) return;
        const pruef = () => { if (w.state === 'installed' && navigator.serviceWorker.controller) zeig(w); };
        pruef(); w.addEventListener('statechange', pruef);
      };
      beobachte(reg.waiting); beobachte(reg.installing);
      reg.addEventListener('updatefound', () => beobachte(reg.installing));
      // App bleibt auf dem Handy oft lange offen: beim Zurückkehren nach neuer Fassung sehen
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => {}); });
    }).catch(() => { /* ohne Offline-Modus */ });
    // Nur nach „Jetzt laden“ neu laden – nicht beim allerersten Einrichten (dort übernimmt der Worker still).
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (!gewollt || neu) return; neu = true; location.reload(); });
  }
}
init();
