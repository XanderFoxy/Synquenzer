// app.js – Oberfläche des Gesangstrainers. Reines ES-Modul, keine Bibliotheken.
// Die Fach-Module (phonetik, ton, uebungen) werden dynamisch geladen; fehlt eines oder wirft es, zeigt die App einen
// einfachen Ersatz statt abzustürzen. Alles bleibt auf dem Gerät (IndexedDB/localStorage über speicher.js).
import * as speicher from './speicher.js';

const M = { ph: {}, ton: {}, ue: {}, eg: {} };
// Bildschirm wach halten, solange Uhr oder Vorspielen laufen (sonst sperrt das iPhone nach 30 s und alles hält an)
let wachF = null; import('./wach.js').then((m) => { wachF = m.wach; }).catch(() => {});
const wach = (wer, an) => { try { if (wachF) wachF(wer, an); } catch (e) { /* egal */ } };
const bereit = Promise.all([
  import('./phonetik.js').then((m) => { M.ph = m; }).catch((e) => console.warn('phonetik.js fehlt', e)),
  import('./ton.js').then((m) => { M.ton = m; }).catch((e) => console.warn('ton.js fehlt', e)),
  import('./uebungen.js').then((m) => { M.ue = m; }).catch((e) => console.warn('uebungen.js fehlt', e)),
  import('./eignung.js').then((m) => { M.eg = m; }).catch((e) => console.warn('eignung.js fehlt', e)),
]);

// ================================================================ kleine Helfer
const $ = (s, w = document) => w.querySelector(s);
function h(tag, attr, ...kinder) {
  const el = document.createElement(tag);
  if (attr) for (const [k, v] of Object.entries(attr)) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v; // nur für feste, eigene Zeichenketten (SVG)
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const k of kinder.flat(Infinity)) {
    if (k == null || k === false) continue;
    el.append(k instanceof Node ? k : document.createTextNode(String(k)));
  }
  return el;
}
const fuelle = (el, ...k) => el.replaceChildren(...k.flat(Infinity).filter((x) => x != null && x !== false));
const ic = (name, cls = 'ic') => h('span', { html: `<svg class="${cls}" aria-hidden="true"><use href="#i-${name}"/></svg>`, style: { display: 'contents' } });
function versuch(f, ersatz) { try { const r = f(); return r === undefined ? ersatz : r; } catch (e) { console.warn(e); return ersatz; } }
const istFn = (f) => typeof f === 'function';
const zeilenZahl = (n) => (n === 1 ? '1 Zeile' : `${n} Zeilen`);
const ht = (n) => (n === 1 ? '1 Halbton' : `${n} Halbtöne`);
const mmss = (s) => { s = Math.max(0, Math.round(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const enc = encodeURIComponent;
const minText = (m) => String(Math.round((Number(m) || 1) * 10) / 10).replace('.', ',');

let meldTimer = 0;
function meldung(text, ms = 2600) {
  const el = $('#meldung'); if (!el) return;
  el.textContent = text; el.classList.add('zeigen');
  clearTimeout(meldTimer); meldTimer = setTimeout(() => el.classList.remove('zeigen'), ms);
}

// ================================================================ Noten-Namen, Vokale
const N_B = ['C', 'Des', 'D', 'Es', 'E', 'F', 'Ges', 'G', 'As', 'A', 'B', 'H'];
function nName(n, tonart = 'es-Moll') {
  if (n == null || !isFinite(n)) return '–';
  const r = istFn(M.ton.midiName) ? versuch(() => M.ton.midiName(Math.round(n), tonart), '') : '';
  if (r) return r;
  const m = Math.round(n); return N_B[((m % 12) + 12) % 12] + (Math.floor(m / 12) - 1);
}
const VKL = { a: 'v-a', e: 'v-e', i: 'v-i', y: 'v-i', o: 'v-o', u: 'v-u', 'ä': 'v-ae', 'ö': 'v-oe', 'ü': 'v-ue' };
const VFARBE = { a: '#ff7f4e', e: '#ffc23e', i: '#33cdd0', o: '#b56cff', u: '#5a98ff', 'ä': '#ffa253', 'ö': '#b9a3cf', 'ü': '#5fd884' };
const vNorm = (v) => { const c = String(v || 'a').trim().toLowerCase()[0] || 'a'; return VKL[c] ? (c === 'y' ? 'i' : c) : 'a'; };
const vKlasse = (v) => VKL[vNorm(v)];

/** Vokal-Kugel: Hauptvokal groß, Nachlaut klein angeheftet. */
function kugel(s, cls = '') {
  const anz = String(s.anzeige || s.vokal || 'a');
  const haupt = anz[0] || 'a';
  const nach = s.gleit ? String(s.gleit) : (anz.length > 1 ? anz.slice(1) : '');
  return h('span', { class: `kugel ${vKlasse(s.vokal || haupt)} ${cls}`, 'aria-label': anz },
    haupt, nach ? h('span', { class: `nach ${vKlasse(nach)}` }, nach) : null);
}

// einfache Ersatz-Phonetik, nur falls phonetik.js fehlt
function ersatzSilben(text) {
  const out = [];
  (String(text).match(/[\p{L}']+/gu) || []).forEach((wort, wi) => {
    const gruppen = wort.toLowerCase().match(/[aeiouyäöü]+/g) || [];
    gruppen.forEach((g, si) => {
      let vokal = vNorm(g), gleit = '';
      if (/^(ai|ei|ay|ey)$/.test(g)) { vokal = 'a'; gleit = 'i'; } else if (/^(au|ou|ow)$/.test(g)) { vokal = 'a'; gleit = 'u'; } else if (/^(eu|äu|oi|oy)$/.test(g)) { vokal = 'o'; gleit = 'i'; }
      out.push({ text: g, vokal, gleit, anzeige: vokal.toUpperCase() + gleit, wort, wi, erste: si === 0 });
    });
  });
  return out;
}
/** Silben einer Zeile (flach, mit Wort-Index). */
function silbenVon(text, sprache) {
  if (istFn(M.ph.zeileZuVokalen)) {
    const r = versuch(() => M.ph.zeileZuVokalen(text, sprache), null);
    if (Array.isArray(r)) {
      const out = [];
      r.forEach((w, wi) => (w.silben || []).forEach((s, si) => out.push({ ...s, wort: w.wort, wi, erste: si === 0 })));
      if (out.length) return out;
    }
  }
  return ersatzSilben(text);
}
const spracheVon = (text, vorgabe) => vorgabe || (istFn(M.ph.erkenneSprache) ? versuch(() => M.ph.erkenneSprache(text), 'en') : 'en');
function kettenText(silben) { return silben.map((s) => s.anzeige || s.vokal).join(' · '); }
function uebergaengeVon(silben) {
  if (!istFn(M.ph.uebergaenge)) return [];
  let r = versuch(() => M.ph.uebergaenge(silben), null);
  if (!Array.isArray(r)) r = versuch(() => M.ph.uebergaenge(silben.map((s) => s.anzeige || s.vokal)), []);
  return Array.isArray(r) ? r : [];
}

// ================================================================ Lieder
const liedCache = new Map();
function normalisiere(l, id) {
  l.id = l.id || id; l.teile = Array.isArray(l.teile) ? l.teile : []; l.zeilen = Array.isArray(l.zeilen) ? l.zeilen : [];
  const alle = l.zeilen.flatMap((z) => (z.silben || []).map((s) => s.midi)).filter((m) => isFinite(m) && m > 0);
  if (!l.umfang || !isFinite(l.umfang.tief)) l.umfang = alle.length ? { tief: Math.min(...alle), hoch: Math.max(...alle) } : null;
  l.umfangTeile = l.umfangTeile || {};
  for (const t of l.teile) {
    if (l.umfangTeile[t.id]) continue;
    const m = l.zeilen.filter((z) => z.teil === t.id).flatMap((z) => (z.silben || []).map((s) => s.midi)).filter((x) => isFinite(x) && x > 0);
    if (m.length) l.umfangTeile[t.id] = { tief: Math.min(...m), hoch: Math.max(...m) };
  }
  return l;
}
async function holeLied(id) {
  if (liedCache.has(id)) return liedCache.get(id);
  let l = null;
  if (id === 'the-wall') {
    try { const r = await fetch('daten/the-wall.json'); if (r.ok) l = await r.json(); } catch (e) { console.warn(e); }
  } else l = await speicher.lied(id);
  if (l) { normalisiere(l, id); liedCache.set(id, l); }
  return l;
}
async function alleLieder() {
  const eigene = await speicher.lieder();
  const wall = await holeLied('the-wall');
  return [wall || { id: 'the-wall', titel: 'The Wall', kuenstler: 'Xander', teile: [], zeilen: [] }, ...eigene.map((l) => normalisiere(l, l.id))];
}
const stimme = () => speicher.ladeStimme();
const profil = () => speicher.ladeProfil() || {};
const grundton = (st = stimme()) => (st && st.kern && isFinite(st.kern[0]) ? Math.round((st.kern[0] + st.kern[1]) / 2) : 55);
const zeilenVon = (lied, teil) => lied.zeilen.filter((z) => z.teil === teil && z.text);
const gesungeneTeile = (lied) => lied.teile.filter((t) => zeilenVon(lied, t.id).length);

// Transposition je Lied (Knopf in der Eignungs-Karte, Tonart-Regler der Zeile): Übungen, Lernweg und Warm-up folgen ihr.
const transVon = (id) => { const a = speicher.hole('trans', {}) || {}; const x = Number(a[id]); return isFinite(x) ? Math.max(-12, Math.min(12, Math.round(x))) : 0; };
function setzeTrans(id, x) { const a = { ...(speicher.hole('trans', {}) || {}) }; a[id] = x; speicher.merke('trans', a); }
const transCache = new Map();
function liedFuer(lied) {
  const t = transVon(lied.id); if (!t) return lied;
  const k = lied.id + ':' + t; if (transCache.has(k)) return transCache.get(k);
  const sh = (m) => (isFinite(m) && m > 0 ? m + t : m);
  const c = { ...lied, transponiert: t,
    zeilen: lied.zeilen.map((z) => ({ ...z, silben: (z.silben || []).map((s) => ({ ...s, midi: sh(s.midi), ...(Array.isArray(s.noten) ? { noten: s.noten.map((n) => ({ ...n, midi: sh(n.midi) })) } : {}) })) })),
    umfang: lied.umfang ? { tief: lied.umfang.tief + t, hoch: lied.umfang.hoch + t } : null,
    umfangTeile: Object.fromEntries(Object.entries(lied.umfangTeile || {}).map(([k2, u]) => [k2, { tief: u.tief + t, hoch: u.hoch + t }])) };
  transCache.set(k, c); return c;
}
const eignungVon = (lied) => (istFn(M.eg.eignung) ? versuch(() => M.eg.eignung(lied, stimme()), null) : null);
const bibliothek = () => (istFn(M.ue.fuerStimme) ? versuch(() => M.ue.fuerStimme(stimme()), null) : null) || uebungsListe();
let frisch = '';

/** Noten einer Zeile mit Vokalen. t ab 0, in Sekunden bei Originaltempo. */
function zeilenNoten(z, P) {
  const D = (z.silben || []).filter((s) => s && isFinite(s.midi) && s.midi > 0);
  if (D.length) {
    const t0 = isFinite(D[0].t) ? D[0].t : 0;
    return D.map((s, i) => {
      const pi = P.length ? (P.length === D.length ? i : Math.min(P.length - 1, Math.floor((i * P.length) / D.length))) : -1;
      const p = P[pi] || {};
      return { t: isFinite(s.t) ? s.t - t0 : i * 0.5, dauer: s.dauer || 0.4, midi: s.midi, pi, text: s.text || p.text || '', vokal: p.vokal || 'a', gleit: p.gleit || '' };
    });
  }
  const g = grundton();
  return P.map((p, i) => ({ t: i * 0.6, dauer: 0.5, midi: g, pi: i, text: p.text || '', vokal: p.vokal || 'a', gleit: p.gleit || '', ohneMelodie: true }));
}

function planVon(lied) {
  const st = stimme();
  if (istFn(M.ue.plan)) { const r = versuch(() => M.ue.plan(liedFuer(lied), st), null); if (Array.isArray(r)) return r; }
  // Ersatz-Lernweg
  const stufen = ['Melodie auf Lippenflattern oder Summen', 'Nur die Vokale singen', 'Vokal-Übergänge der schweren Stellen langsam', 'Silben auf „da“ im Rhythmus', 'Text im halben Tempo', 'Text im Originaltempo', 'Mit Musik'];
  return gesungeneTeile(lied).map((t) => ({ teil: t.id, name: t.name, schwierig: [], schritte: stufen.map((s) => ({ uebung: '', text: s, zeilen: zeilenVon(lied, t.id).map((z) => z.id) })) }));
}
const uebungsListe = () => (Array.isArray(M.ue.UEBUNGEN) ? M.ue.UEBUNGEN : []);
const uebungVon = (id) => uebungsListe().find((u) => u.id === id) || null;
const UEB_FARBE = { hoehe: 'o', tiefe: 'u', uebergang: 'i', diphthong: 'e', atem: 'u', rhythmus: 'a', lockerung: 'ue', sovt: 'i', vokale: 'e' };
function uebFarbe(u) {
  const sw = (u && u.stichworte) || [];
  for (const s of sw) if (UEB_FARBE[s]) return UEB_FARBE[s];
  return 'a';
}
function uebSymbol(u, gross = false) {
  const v = uebFarbe(u);
  const sw = (u && u.stichworte) || [];
  const name = sw.includes('atem') ? 'uhr' : sw.includes('lockerung') ? 'warm' : sw.includes('rhythmus') ? 'welle' : 'stimme';
  return h('span', { class: `ueb-symbol ${VKL[v === 'ue' ? 'ü' : v] || 'v-a'}`, style: { background: 'linear-gradient(145deg, var(--v1), var(--v2))', width: gross ? '52px' : '44px', height: gross ? '52px' : '44px' } }, ic(name));
}

// ================================================================ Klaviatur-Streifen
let svgNr = 0;
function klaviatur(baender, marken = [], tonart) {
  const werte = baender.flatMap((b) => [b.lo, b.hi]).concat(marken).filter(isFinite);
  if (!werte.length) return h('div');
  const schwarz = (n) => [1, 3, 6, 8, 10].includes(((n % 12) + 12) % 12);
  let von = Math.min(...werte) - 3, bis = Math.max(...werte) + 3;
  while (schwarz(von)) von--; while (schwarz(bis)) bis++;
  const W = 16, KH = 58, BH = 12, oben = baender.length * (BH + 4) + 6;
  const weisse = []; for (let n = von; n <= bis; n++) if (!schwarz(n)) weisse.push(n);
  const xL = (n) => { if (!schwarz(n)) return weisse.indexOf(n) * W; return (weisse.indexOf(n - 1) + 1) * W - W * 0.32; };
  const xR = (n) => xL(n) + (schwarz(n) ? W * 0.64 : W);
  const B = weisse.length * W, H = oben + KH + 16;
  const id = 'kv' + (++svgNr);
  let s = `<svg class="klaviatur" viewBox="0 0 ${B} ${H}" role="img" aria-label="Tonbereich auf der Klaviatur"><defs>`;
  baender.forEach((b, i) => { s += `<linearGradient id="${id}g${i}" x1="0" x2="1"><stop offset="0" stop-color="${b.f1}"/><stop offset="1" stop-color="${b.f2}"/></linearGradient>`; });
  s += '</defs>';
  baender.forEach((b, i) => {
    const x1 = xL(b.lo), x2 = xR(b.hi), y = 4 + i * (BH + 4);
    s += `<rect x="${x1}" y="${y}" width="${Math.max(6, x2 - x1)}" height="${BH}" rx="${BH / 2}" fill="url(#${id}g${i})"/>`;
  });
  for (const n of weisse) {
    const inBand = baender.some((b) => n >= b.lo && n <= b.hi);
    s += `<rect class="weiss" x="${xL(n) + .5}" y="${oben}" width="${W - 1}" height="${KH}" rx="3" ${inBand ? `style="fill:${baender[0].f1}33"` : ''}/>`;
  }
  for (let n = von; n <= bis; n++) if (schwarz(n)) s += `<rect class="schwarz" x="${xL(n)}" y="${oben}" width="${W * 0.64}" height="${KH * 0.62}" rx="2"/>`;
  for (const n of weisse) if (((n % 12) + 12) % 12 === 0) s += `<text class="beschr" x="${xL(n) + W / 2}" y="${H - 3}" text-anchor="middle">${nName(n, tonart)}</text>`;
  for (const m of marken) { if (!isFinite(m)) continue; const x = (xL(m) + xR(m)) / 2; s += `<path d="M${x - 5} ${oben - 2} L${x + 5} ${oben - 2} L${x} ${oben + 6} Z" fill="${VFARBE.i}"/>`; }
  s += '</svg>';
  return h('div', { html: s });
}
function legende(baender, marken) {
  return h('div', { class: 'legende' },
    baender.map((b) => h('span', null, h('i', { style: { background: `linear-gradient(90deg, ${b.f1}, ${b.f2})` } }), b.name)),
    marken && marken.length ? h('span', null, h('i', { style: { background: VFARBE.i, width: '10px', height: '10px' } }), 'Übergang deiner Stimme') : null);
}
const BAND_LIED = { f1: '#ffb057', f2: '#ff4f8b' };
const BAND_KERN = { f1: '#8cc8ff', f2: '#9b4dff' };
const BAND_GANZ = { f1: '#a8f59a', f2: '#1fb5c9' };

function lageSaetze(umf, st, tonart) {
  if (!umf) return [];
  if (!st || !st.kern || !isFinite(st.kern[0])) return [];
  const [lo, hi] = st.kern, out = [];
  const ueber = umf.hoch - hi, unter = lo - umf.tief;
  if (ueber <= 0 && unter <= 0) out.push('Das Lied liegt ganz in deinem Kernbereich – gute Voraussetzungen.');
  if (ueber > 0) out.push(`Geht bis ${ht(ueber)} über deinen Kernbereich (höchster Ton ${nName(umf.hoch, tonart)}, dein Kern endet bei ${nName(hi, tonart)}).`);
  if (unter > 0) out.push(`Reicht ${ht(unter)} unter deinen Kernbereich (tiefster Ton ${nName(umf.tief, tonart)}).`);
  if (isFinite(st.hoch) && umf.hoch > st.hoch) out.push(`Der höchste Ton liegt über deinem höchsten bequemen Ton (${nName(st.hoch, tonart)}) – hier helfen Vokal-Ausgleich und Transponieren.`);
  const ue = (st.uebergaenge || []).filter((m) => isFinite(m) && m >= umf.tief && m <= umf.hoch);
  if (ue.length) out.push(`Dein Stimm-Übergang (${ue.map((m) => nName(m, tonart)).join(', ')}) liegt im Lied – genau dort üben wir den Vokal-Ausgleich.`);
  return out;
}

// ================================================================ Audio
let ctxA = null;
const instrumente = new WeakMap();
function audio() {
  const C = window.AudioContext || window.webkitAudioContext;
  if (!ctxA || ctxA.state === 'closed') ctxA = new C();
  if (ctxA.state !== 'running') { try { ctxA.resume().catch(() => {}); } catch (e) { /* egal */ } } // auch „interrupted“ (iPhone)
  return ctxA;
}
function ersatzKlang(ctx) {
  const ton = (midi, start, dauer) => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'triangle'; o.frequency.value = 440 * Math.pow(2, (midi - 69) / 12);
    g.gain.setValueAtTime(0.0001, start); g.gain.exponentialRampToValueAtTime(0.25, start + 0.03); g.gain.exponentialRampToValueAtTime(0.001, start + Math.max(0.12, dauer));
    o.connect(g).connect(ctx.destination); o.start(start); o.stop(start + dauer + 0.1);
  };
  return { spiele: ton, singe: (v, m, s, d) => ton(m, s, d), stopp() {} };
}
function instrument(art) {
  const ctx = audio();
  let i = instrumente.get(ctx); if (!i) { i = {}; instrumente.set(ctx, i); }
  if (!i[art]) {
    i[art] = art === 'klavier' ? (istFn(M.ton.klavier) && versuch(() => M.ton.klavier(ctx), null)) : (istFn(M.ton.vokalStimme) && versuch(() => M.ton.vokalStimme(ctx), null));
    if (!i[art]) i[art] = ersatzKlang(ctx);
  }
  return i[art];
}
function spieleFolge(noten, { art = 'stimme', tempo = 1, trans = 0, vorlauf = 0.12 } = {}) {
  try { if (navigator.audioSession && !micAn) navigator.audioSession.type = 'playback'; } catch (e) { /* egal */ }
  const ctx = audio(), inst = instrument(art);
  const t0 = ctx.currentTime + vorlauf;
  for (const n of noten) {
    const st = t0 + n.t / tempo, d = Math.max(0.08, n.dauer / tempo), m = n.midi + trans;
    try {
      if (art === 'klavier' && istFn(inst.spiele)) inst.spiele(m, st, d);
      else if (istFn(inst.singe)) inst.singe(n.vokal || 'a', m, st, d, n.gleit || '');
      else inst.spiele(m, st, d);
    } catch (e) { console.warn(e); }
  }
  const ende = noten.length ? Math.max(...noten.map((n) => (n.t + n.dauer) / tempo)) : 0;
  return { ctx, t0, ende };
}
function stoppeKlang() {
  if (!ctxA) return;
  const i = instrumente.get(ctxA);
  if (i) for (const k of Object.keys(i)) try { i[k].stopp && i[k].stopp(); } catch (e) { /* egal */ }
  try { ctxA.close(); } catch (e) { /* egal */ }
  ctxA = null;
}
let micAn = false;
async function starteMikro(onTon, onFehler) {
  if (!istFn(M.ton.mikrofon)) throw new Error('Die Tonhöhen-Erkennung ist noch nicht geladen.');
  // kein await davor: iOS erlaubt AudioContext + Mikrofon nur direkt im Tipp
  const r = await M.ton.mikrofon({ onTon, onFehler: onFehler || ((e) => meldung(String(e && e.message || e), 4500)) });
  micAn = true;
  const stop = istFn(r) ? r : (r && (r.stop || r.stopp)) || (() => {});
  return () => { micAn = false; try { stop(); } catch (e) { /* egal */ } };
}
const tonAusEreignis = (e) => {
  if (!e || !(e.hz > 0)) return null;
  if (e.sicher === false || (typeof e.sicher === 'number' && e.sicher < 0.5)) return null;
  return isFinite(e.midiGenau) ? e.midiGenau : 69 + 12 * Math.log2(e.hz / 440);
};
async function ladeDatei(datei) {
  if (istFn(M.ton.ladeAudio)) return M.ton.ladeAudio(datei);
  const C = window.AudioContext || window.webkitAudioContext, ctx = new C();
  try {
    const ab = await new Promise(async (ok, f) => { const p = ctx.decodeAudioData(await datei.arrayBuffer(), ok, f); if (p && p.then) p.then(ok, f); });
    const x = new Float32Array(ab.length);
    for (let c = 0; c < ab.numberOfChannels; c++) { const d = ab.getChannelData(c); for (let i = 0; i < x.length; i++) x[i] += d[i] / ab.numberOfChannels; }
    return { x, sr: ab.sampleRate };
  } finally { try { ctx.close(); } catch (e) { /* egal */ } }
}
/** Stereo-Kanäle einer Datei (für den Mitte-Trick). */
async function ladeStereo(datei) {
  const O = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  const off = new O(2, 1, 44100);
  const ab = await datei.arrayBuffer();
  const b = await new Promise((ok, f) => { const p = off.decodeAudioData(ab, ok, f); if (p && p.then) p.then(ok, f); });
  const kanaele = []; for (let c = 0; c < Math.min(2, b.numberOfChannels); c++) kanaele.push(b.getChannelData(c).slice());
  if (kanaele.length === 2) { let gleich = true; for (let i = 0; i < kanaele[0].length; i += 997) if (Math.abs(kanaele[0][i] - kanaele[1][i]) > 1e-6) { gleich = false; break; } if (gleich) kanaele.pop(); }
  return { kanaele, sr: b.sampleRate };
}
function imHintergrund(auftrag, x, sr, opt) {
  if (istFn(M.ton.imHintergrund)) return M.ton.imHintergrund(auftrag, x, sr, opt);
  return Promise.resolve().then(() => {
    if (auftrag === 'melodie') return M.ton.melodieAusAudio(x, sr);
    const spur = M.ton.tonhoehe(x, sr);
    return auftrag === 'stimmlage' ? { spur, stimme: M.ton.stimmlage(spur, opt) } : spur;
  });
}

// ================================================================ Stimmanalyse (Register, Sauberkeit) – erst bei Bedarf geladen
let saVersprechen = null;
const ladeSA = () => (saVersprechen = saVersprechen || import('./stimmanalyse.js').catch((e) => { saVersprechen = null; throw e; }));
const REG_FARBE = { Brust: '#ff9a3d', Misch: '#b56cff', Kopf: '#33cdd0' };
const ZONE_FARBE = { bequem: '#6fe3a8', sicher: '#8cc8ff', rand: '#ff8a9a' };
const SAUBER_DECK = { klar: 1, 'meist klar': 0.68, wackelig: 0.42, unsauber: 0.2 };
const SAUBER_WORTE = { klar: 'klar und ruhig', 'meist klar': 'meist klar', wackelig: 'etwas wackelig', unsauber: 'noch unsauber' };
const ZONE_WORT = { bequem: 'bequem', sicher: 'sicher', rand: 'Rand' };
async function analysiereDatei(datei, name, fortschritt) {
  const sa = await ladeSA();
  const { x, sr } = await ladeDatei(datei);
  const a = await sa.imHintergrund(x, sr, { name, fortschritt });
  const pool = (speicher.hole('stimmAnalysen', []) || []).filter((p) => p && p.name !== name || (p && p.datum && Date.now() - p.datum > 36e5));
  pool.push(sa.kompakt(a));
  speicher.merke('stimmAnalysen', pool.slice(-12));
  return a;
}
/** Klaviatur-Karte: Zone je Ton (Tastenfarbe), Register-Band darüber, Sauberkeit als ruhige Farbstufen darunter. */
function stimmKlaviatur(st) {
  const toene = st.toene || {};
  const ms = Object.keys(toene).map(Number).filter(isFinite);
  if (!ms.length) return h('div');
  const schwarz = (n) => [1, 3, 6, 8, 10].includes(((n % 12) + 12) % 12);
  let von = Math.min(...ms) - 1, bis = Math.max(...ms) + 1;
  while (schwarz(von)) von--; while (schwarz(bis)) bis++;
  const weisse = []; for (let n = von; n <= bis; n++) if (!schwarz(n)) weisse.push(n);
  const W = Math.max(12, Math.min(20, 380 / weisse.length)), RH = 14, KH = 60, SH = 10, oben = 26;
  const xL = (n) => (!schwarz(n) ? weisse.indexOf(n) * W : (weisse.indexOf(n - 1) + 1) * W - W * 0.32);
  const xR = (n) => xL(n) + (schwarz(n) ? W * 0.64 : W);
  const mitte = (n) => (xL(n) + xR(n)) / 2;
  const zelle = (n) => [n === von ? 0 : (mitte(n - 1) + mitte(n)) / 2, n === bis ? weisse.length * W : (mitte(n) + mitte(n + 1)) / 2];
  const B = weisse.length * W, yK = oben + RH + 4, yS = yK + KH + 4, H = yS + SH + 16;
  let s = `<svg class="klaviatur stimmkarte" viewBox="0 0 ${B} ${H}" role="img" aria-label="Deine Töne: Zone, Register und Sauberkeit">`;
  const rw = st.register && st.register.wechsel;
  if (rw && isFinite(rw[0])) {
    const x1 = xL(rw[0]), x2 = xR(rw[1]);
    s += `<path class="sk-klammer" d="M${x1} ${oben - 4} V${oben - 9} H${x2} V${oben - 4}"/><text class="beschr" x="${(x1 + x2) / 2}" y="${oben - 12}" text-anchor="middle">Wechsel</text>`;
  } else if (st.register && isFinite(st.register.angedeutet)) {
    const x = mitte(st.register.angedeutet);
    s += `<text class="beschr" x="${x}" y="${oben - 10}" text-anchor="middle">Übergang?</text>`;
  }
  for (const m of ms) {
    const t = toene[m], [a, b] = zelle(m), p = t.reg ? Math.max(...t.reg) : 0.5;
    s += `<rect class="sk-reg" x="${a + 0.5}" y="${oben}" width="${Math.max(1, b - a - 1)}" height="${RH}" rx="3" fill="${REG_FARBE[t.register] || '#999'}" fill-opacity="${(0.35 + 0.65 * p).toFixed(2)}"><title>${nName(m)}: ${t.register}</title></rect>`;
  }
  for (const n of weisse) { const t = toene[n]; s += `<rect class="weiss" x="${xL(n) + .5}" y="${yK}" width="${W - 1}" height="${KH}" rx="3"${t && t.zone ? ` style="fill:${ZONE_FARBE[t.zone]}"` : ''}/>`; }
  for (let n = von; n <= bis; n++) if (schwarz(n)) { const t = toene[n]; s += `<rect class="schwarz" x="${xL(n)}" y="${yK}" width="${W * 0.64}" height="${KH * 0.62}" rx="2"/>${t && t.zone ? `<rect x="${xL(n) + 1.5}" y="${yK + KH * 0.62 - 12}" width="${W * 0.64 - 3}" height="9" rx="2" fill="${ZONE_FARBE[t.zone]}"/>` : ''}`; }
  for (const m of ms) { const t = toene[m], [a, b] = zelle(m); s += `<rect x="${a + 0.5}" y="${yS}" width="${Math.max(1, b - a - 1)}" height="${SH}" rx="3" fill="#1fb5c9" fill-opacity="${SAUBER_DECK[t.sauber] || 0.3}"><title>${nName(m)}: ${SAUBER_WORTE[t.sauber] || ''}</title></rect>`; }
  for (const n of weisse) if (((n % 12) + 12) % 12 === 0) s += `<text class="beschr" x="${xL(n) + W / 2}" y="${H - 2}" text-anchor="middle">${nName(n)}</text>`;
  s += '</svg>';
  return h('div', { class: 'sk-rahmen', html: s });
}
function stimmLegende() {
  const fleck = (f, o = 1) => h('i', { style: { background: f, opacity: String(o) } });
  return h('div', { class: 'sk-legende' },
    h('div', null, h('b', null, 'Tasten'), Object.entries(ZONE_FARBE).map(([z, f]) => h('span', null, fleck(f), ZONE_WORT[z]))),
    h('div', null, h('b', null, 'Band oben'), Object.entries(REG_FARBE).map(([r, f]) => h('span', null, fleck(f), r === 'Misch' ? 'Misch' : `${r}stimme`))),
    h('div', null, h('b', null, 'Streifen unten'), Object.entries(SAUBER_DECK).map(([w, o]) => h('span', null, fleck('#1fb5c9', o), SAUBER_WORTE[w]))));
}
function stimmKarte(st) {
  const n = (st.aufnahmen || []).length;
  const z = Object.values(st.toene || {});
  const bequem = z.filter((t) => t.zone === 'bequem').map((t) => t.midi);
  return h('section', { class: 'karte stimmkarte-karte frisch-rein' },
    h('span', { class: 'band' }),
    h('p', { class: 'leise klein' }, `Schätzung aus ${n === 1 ? 'einer Aufnahme' : `${n} Aufnahmen`} deiner Lieder`),
    h('h3', { style: { fontSize: '24px', margin: '2px 0 4px' } }, st.fachText ? st.fachText.replace(/^am ehesten/, 'Am ehesten').replace(/^zwischen/, 'Zwischen') : (st.typ || 'Deine Lage')),
    h('p', { class: 'leise klein', style: { margin: '0 0 10px' } }, [bequem.length ? `bequem ${nName(Math.min(...bequem))}–${nName(Math.max(...bequem))}` : null, isFinite(st.tief) ? `sicher ${nName(st.tief)}–${nName(st.hoch)}` : null].filter(Boolean).join(' · ')),
    stimmKlaviatur(st), stimmLegende(),
    st.text ? h('p', { style: { marginTop: '12px' } }, st.text) : null,
    h('p', { class: 'sk-hinweis klein' }, ic('hinweis'), h('span', null, 'Die Tagesform schwankt: morgens, müde oder ohne Aufwärmen liegt die Grenze oft 1–2 Halbtöne anders. Mehrere Aufnahmen von verschiedenen Tagen machen die Schätzung genauer.')));
}

// ================================================================ Führung: Übungs-Spieler + Pläne – erst bei Bedarf geladen
let trVersprechen = null;
const ladeTrainer = () => (trVersprechen = trVersprechen || Promise.all([import('./trainer.js'), import('./uebungsplan.js')])
  .then(([t, p]) => ({ t, p })).catch((e) => { trVersprechen = null; throw e; }));
/** Verlauf: {art:'einheit'|'uebung'|'zeile', titel, uebung?, liedId?, zeile?, schritt?, prozent|null, teile?, datum} – nur lokal. */
function merkeVerlauf(e) {
  const v = speicher.hole('verlauf', []) || [];
  v.push({ ...e, datum: Date.now() });
  speicher.merke('verlauf', v.slice(-400));
}
const verlauf = () => (speicher.hole('verlauf', []) || []).filter((x) => x && x.datum);
const tagSchluessel = (d) => { const x = new Date(d); return `${x.getFullYear()}-${x.getMonth() + 1}-${x.getDate()}`; };
const teileKurz = (e) => (e && e.teile ? Object.fromEntries(e.teile.filter((t) => t.wert != null).map((t) => [t.id, Math.round(t.wert * 100)])) : null);
const prozentVon = (e) => (e && e.gueltig && isFinite(e.gesamt) ? e.gesamt : null);

// ================================================================ Router
let aufraeumen = [];
function raeumeAuf() { for (const f of aufraeumen.splice(0)) try { f(); } catch (e) { /* egal */ } stoppeKlang(); }
const ansicht = () => $('#ansicht');
function setzeKopf(titel, zurueck) {
  $('#kopf-titel').textContent = titel || 'Gesangstrainer';
  const z = $('#zurueck');
  if (zurueck) { z.hidden = false; z.setAttribute('href', zurueck); } else z.hidden = true;
  document.title = titel && titel !== 'Gesangstrainer' ? `${titel} · Gesangstrainer` : 'Gesangstrainer';
}
function setzeNav(name) { document.querySelectorAll('.leiste a').forEach((a) => a.classList.toggle('an', a.dataset.nav === name)); }

function liesProfilLink() {
  const m = location.hash.match(/^#profil=([A-Za-z0-9_\-+/=]+)/);
  if (!m) return;
  const weg = () => { try { history.replaceState(null, '', location.pathname + location.search + '#start'); } catch (e) { location.hash = '#start'; } };
  try {
    let b = m[1].replace(/-/g, '+').replace(/_/g, '/'); while (b.length % 4) b += '=';
    const j = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(b), (c) => c.charCodeAt(0))));
    const zahl = (v) => (isFinite(v) && v > 20 && v < 100 ? Math.round(Number(v)) : null);
    const s = j.stimme || {};
    const st = s && (zahl(s.tief) || (Array.isArray(s.kern) && zahl(s.kern[0]))) ? {
      tief: zahl(s.tief), hoch: zahl(s.hoch),
      kern: Array.isArray(s.kern) && zahl(s.kern[0]) && zahl(s.kern[1]) ? [zahl(s.kern[0]), zahl(s.kern[1])] : null,
      typ: String(s.typ || '').slice(0, 40), text: String(s.text || '').slice(0, 600),
      uebergaenge: Array.isArray(s.uebergaenge) ? s.uebergaenge.map(zahl).filter(Boolean).slice(0, 6) : [],
      quelle: 'profil', datum: Date.now(),
    } : null;
    speicher.speichereProfil({ name: String(j.name || '').slice(0, 40), datum: Date.now() });
    if (st) speicher.speichereStimme(st);
    weg(); setTimeout(() => meldung('Dein Stimmprofil ist gespeichert'), 300);
  } catch (e) { console.warn(e); weg(); setTimeout(() => meldung('Der Profil-Link ließ sich nicht lesen'), 300); }
}

async function zeige() {
  raeumeAuf();
  const roh = location.hash.replace(/^#\/?/, '');
  if (roh.startsWith('profil=')) { liesProfilLink(); return zeige(); }
  const [seite = 'start', a, b, c, d] = roh.split('/').map((x) => { try { return decodeURIComponent(x); } catch (e) { return x; } });
  const v = ansicht();
  let inhalt;
  try {
    await bereit;
    if (seite === 'lied' && a && b === 'teil' && c) inhalt = await seiteTeil(a, c);
    else if (seite === 'lied' && a && b === 'zeile' && c) inhalt = await seiteZeile(a, c, d === 'bau');
    else if (seite === 'lied' && a && b === 'weg') inhalt = await seiteWeg(a);
    else if (seite === 'lied' && a && b === 'ueben') inhalt = await seiteLiedUeben(a, c, d);
    else if (seite === 'einsingen') inhalt = await seiteEinsingen(a);
    else if (seite === 'uebung' && a) inhalt = await seiteUebung(a, b);
    else if (seite === 'verlauf') inhalt = seiteVerlauf();
    else if (seite === 'lied' && a) inhalt = await seiteLied(a);
    else if (seite === 'mitsingen') inhalt = await seiteMitsingen(a || speicher.hole('letztesLied', 'the-wall'));
    else if (seite === 'warmup') inhalt = await seiteWarmup(a || speicher.hole('letztesLied', 'the-wall'));   // Warm-up mit Uhr (ohne Mikrofon)
    else if (seite === 'stimme') inhalt = seiteStimme();
    else if (seite === 'neu') inhalt = seiteNeu();
    else if (seite === 'uebungen') inhalt = seiteUebungen();
    else inhalt = await seiteStart();
  } catch (e) {
    console.error(e);
    setzeKopf('Hoppla'); inhalt = h('div', { class: 'karte leer' }, h('p', null, 'Diese Seite ließ sich gerade nicht öffnen.'), h('p', { class: 'klein' }, String(e && e.message || e)), h('a', { class: 'knopf', href: '#start', style: { marginTop: '14px' } }, 'Zur Startseite'));
  }
  v.replaceChildren(...[].concat(inhalt).flat(Infinity).filter((x) => x != null && x !== false));
  v.classList.remove('rein'); void v.offsetWidth; v.classList.add('rein');
  window.scrollTo(0, 0);
}

// ================================================================ #start
async function seiteStart() {
  setzeKopf('Gesangstrainer'); setzeNav('start');
  const st = stimme(), name = profil().name || 'Xander';
  const lieder = await alleLieder();
  const letzt = speicher.hole('letztesLied', 'the-wall');
  const stunde = new Date().getHours();
  const gruss = stunde < 11 ? 'Guten Morgen' : stunde < 18 ? 'Hallo' : 'Guten Abend';
  const wall = lieder[0];
  const ersteZeile = wall && wall.zeilen.find((z) => z.text);
  const deko = ersteZeile ? silbenVon(ersteZeile.text, ersteZeile.sprache).slice(0, 6) : [];
  setTimeout(() => ladeTrainer().catch(() => {}), 900); // Übungs-Spieler schon einmal laden: „Einsingen starten“ reagiert sofort

  // heutiger Stand aus dem Verlauf
  const v = verlauf(), heute = tagSchluessel(Date.now());
  const heuteE = v.filter((x) => x.art === 'einheit' && tagSchluessel(x.datum) === heute);
  const tage = new Set(v.map((x) => tagSchluessel(x.datum)));
  let folge = 0; for (let d = new Date(); tage.has(tagSchluessel(d)); d.setDate(d.getDate() - 1)) folge++;
  const letzteE = heuteE[heuteE.length - 1];
  const standText = letzteE ? (letzteE.prozent != null ? `Heute eingesungen: ${letzteE.prozent} %${letzteE.prozent >= 70 ? ' – du bist warm.' : ''}` : 'Heute schon eingesungen.')
    : folge ? `${folge === 1 ? 'Gestern' : `${folge} Tage in Folge`} geübt – heute noch nicht eingesungen.` : '7 kurze Übungen im Takt – mit Vorsingen, Nachsingen und Rückmeldung in Prozent.';
  const lid = lieder.find((l) => l.id === letzt) ? letzt : 'the-wall';
  const lt = (lieder.find((l) => l.id === lid) || {}).titel || 'The Wall';

  const held = h('section', { class: 'held start-held' },
    h('h1', null, `${gruss}, ${name}`),
    h('p', null, letzteE ? 'Schön, dass du da bist.' : 'Bereit zum Einsingen?'),
    h('div', { class: 'held-kugeln', 'aria-hidden': 'true' }, deko.map((s) => kugel(s, 'mini'))),
    h('a', { class: 'knopf weiss breit einsingen', href: `#einsingen/${enc(lid)}`, style: { marginTop: '16px' } }, ic('play'), letzteE ? 'Nochmal einsingen' : 'Einsingen starten'),
    h('p', { class: 'start-stand' }, ic('warm'), h('span', null, standText)));

  const wege = h('div', { class: 'wege' },
    h('a', { class: 'weg-kachel v-o', href: `#lied/${enc(lid)}/ueben` }, h('span', { class: 'kachel-ic' }, ic('lieder')), h('b', null, 'Lied üben'), h('small', null, `„${kurz(lt, 22)}“ Zeile für Zeile`)),
    h('a', { class: 'weg-kachel v-i', href: '#uebungen' }, h('span', { class: 'kachel-ic' }, ic('uebungen')), h('b', null, 'Freie Übungen'), h('small', null, `${uebungsListe().length || 34} Übungen im Takt`)),
    h('a', { class: 'weg-kachel v-a', href: '#verlauf' }, h('span', { class: 'kachel-ic' }, ic('verlauf')), h('b', null, 'Verlauf'), h('small', null, v.length ? `${tage.size} ${tage.size === 1 ? 'Tag' : 'Tage'} geübt` : 'noch leer – leg los')));

  const stimmKarte = st && st.kern ? h('a', { class: 'karte', href: '#stimme' },
    h('div', { class: 'ueb-kopf' }, h('span', { class: 'ueb-symbol', style: { background: `linear-gradient(145deg, ${BAND_KERN.f1}, ${BAND_KERN.f2})` } }, ic('stimme')),
      h('div', null, h('h3', null, `Deine Stimme${st.typ ? ': ' + st.typ : ''}`), h('p', { class: 'leise klein' }, `Kernbereich ${nName(st.kern[0])}–${nName(st.kern[1])}${st.quelle === 'profil' ? ' · aus deinem Profil' : ' · Schätzung'}`)),
      h('span', { class: 'pfeil' }, ic('weiter'))))
    : h('a', { class: 'karte', href: '#stimme' },
      h('div', { class: 'ueb-kopf' }, h('span', { class: 'ueb-symbol', style: { background: `linear-gradient(145deg, ${BAND_KERN.f1}, ${BAND_KERN.f2})` } }, ic('stimme')),
        h('div', null, h('h3', null, 'Stimmlage ermitteln'), h('p', { class: 'leise klein' }, 'Einmal kurz singen – danach passen Starttöne und Übungen genau zu dir.')),
        h('span', { class: 'pfeil' }, ic('weiter'))));

  const karten = lieder.map((l) => {
    const teile = gesungeneTeile(l), f = speicher.fortschritt(l.id);
    const fertig = teile.filter((t) => f.teile && f.teile[t.id]).length;
    const z = l.zeilen.find((x) => x.text);
    const vk = z ? silbenVon(z.text, z.sprache).slice(0, 8) : [];
    const farben = [...new Set(vk.map((s) => vNorm(s.vokal)))].slice(0, 3).map((x) => VFARBE[x]);
    return h('a', { class: 'karte lied-karte', href: `#lied/${enc(l.id)}` },
      h('span', { class: 'band', style: { background: `linear-gradient(90deg, ${(farben.length > 1 ? farben : ['#ffb057', '#ff4f8b']).join(', ')})` } }),
      h('div', { class: 'zeile1' },
        h('div', null, h('h3', null, l.titel || 'Ohne Titel'),
          h('p', { class: 'leise klein' }, [l.kuenstler, l.umfang ? `${nName(l.umfang.tief, l.tonart)}–${nName(l.umfang.hoch, l.tonart)}` : 'nur Vokale', teile.length ? `${teile.length} Teile` : null].filter(Boolean).join(' · '))),
        h('span', { class: 'pfeil' }, ic('weiter'))),
      h('div', { class: 'mini-kette', style: { marginTop: '10px' }, 'aria-hidden': 'true' }, vk.map((s) => kugel(s, 'mini'))),
      teile.length ? h('div', { class: 'fortschritt-balken', title: `${fertig} von ${teile.length} Teilen geschafft` }, h('i', { style: { transform: `scaleX(${teile.length ? fertig / teile.length : 0})` } })) : null);
  });

  return [held, wege, stimmKarte,
    h('h2', null, 'Meine Lieder'), ...karten,
    h('div', { class: 'kacheln', style: { marginTop: '18px' } },
      kachel('#neu', 'plus', 'Lied hinzufügen', 'a'),
      kachel('#stimme', 'stimme', 'Meine Stimmlage', 'o'),
      kachel(`#mitsingen/${enc(lid)}`, 'welle', 'Mitsingen', 'i'))];
}
function kachel(href, icon, text, v) {
  return h('a', { class: 'kachel', href }, h('span', { class: `kachel-ic ${VKL[v]}`, style: { background: 'linear-gradient(145deg, var(--v1), var(--v2))' } }, ic(icon)), h('span', null, text));
}

// ================================================================ #lied/<id>
async function seiteLied(id) {
  const lied = await holeLied(id);
  if (!lied) return nichtGefunden();
  speicher.merke('letztesLied', id);
  setzeKopf(lied.titel, '#start'); setzeNav('start');
  const st = stimme(), umf = lied.umfang, ton = lied.tonart;
  const plan = planVon(lied);
  const f = speicher.fortschritt(id);
  const teile = gesungeneTeile(lied);
  const naechster = teile.find((t) => !(f.teile && f.teile[t.id])) || teile[0];

  const kopf = h('section', { class: 'held' },
    h('h1', null, lied.titel || 'Ohne Titel'),
    h('p', null, [lied.kuenstler, lied.bpm ? `${lied.bpm} BPM` : null, lied.tonart].filter(Boolean).join(' · ')),
    h('a', { class: 'knopf weiss breit', href: `#lied/${enc(id)}/ueben`, style: { marginTop: '16px', minHeight: '56px' } }, ic('play'), 'Lied üben – Zeile für Zeile'),
    h('div', { class: 'knopf-reihe', style: { marginTop: '10px' } },
      h('a', { class: 'knopf weiss', href: `#einsingen/${enc(id)}` }, ic('warm'), 'Einsingen für dieses Lied'),
      h('a', { class: 'knopf weiss', href: `#mitsingen/${enc(id)}` }, ic('welle'), 'Mitsingen'),
      naechster ? h('a', { class: 'knopf weiss', href: `#lied/${enc(id)}/teil/${enc(naechster.id)}` }, ic('pfad'), 'Lernweg') : null));

  let umfKarte;
  if (umf) {
    const baender = [{ ...BAND_LIED, lo: umf.tief, hi: umf.hoch, name: `Lied ${nName(umf.tief, ton)}–${nName(umf.hoch, ton)}` }];
    if (st && st.kern && isFinite(st.kern[0])) baender.push({ ...BAND_KERN, lo: st.kern[0], hi: st.kern[1], name: `Dein Kern ${nName(st.kern[0], ton)}–${nName(st.kern[1], ton)}` });
    const marken = (st && st.uebergaenge) || [];
    const saetze = lageSaetze(umf, st, ton);
    umfKarte = h('section', { class: 'karte' },
      h('h3', null, 'Tonumfang'),
      h('p', { class: 'leise', style: { margin: '4px 0 10px' } }, `Vom tiefsten ${nName(umf.tief, ton)} bis zum höchsten ${nName(umf.hoch, ton)} (${ht(umf.hoch - umf.tief)}).`),
      klaviatur(baender, marken, ton), legende(baender, marken),
      saetze.length ? h('div', { style: { marginTop: '10px' } }, saetze.map((s) => h('p', { style: { marginTop: '6px' } }, s)))
        : h('a', { class: 'knopf klein', href: '#stimme', style: { marginTop: '12px' } }, ic('stimme'), 'Stimmlage ermitteln, um zu vergleichen'));
  } else {
    umfKarte = h('section', { class: 'karte' }, h('h3', null, 'Nur Vokal-Übungen'), h('p', { class: 'leise' }, 'Zu diesem Lied gibt es keine Melodie. Die Vokale werden auf einem bequemen Ton vorgesungen.'));
  }

  const pfad = h('ol', { class: 'pfad' }, teile.map((t, i) => {
    const p = plan.find((x) => x.teil === t.id) || {};
    const fertig = !!(f.teile && f.teile[t.id]);
    const ut = lied.umfangTeile[t.id];
    const schwer = (p.schwierig || []).length;
    const haken = h('button', { class: `haken-knopf ${fertig ? 'an' : ''}`, 'aria-label': fertig ? 'Als nicht geschafft markieren' : 'Als geschafft markieren', 'aria-pressed': String(fertig),
      onclick: (e) => { e.preventDefault(); e.stopPropagation(); speicher.setzeFortschritt(id, 'teile', t.id, !fertig); zeige(); } }, ic('haken'));
    return h('li', { class: `station ${fertig ? 'erledigt' : ''} ${t === naechster && !fertig ? 'naechste' : ''}` },
      h('span', { class: 'punkt' }, fertig ? ic('haken') : String(i + 1)),
      h('div', { class: 'inhalt' }, h('a', { class: 'karte', href: `#lied/${enc(id)}/teil/${enc(t.id)}` },
        h('div', { class: 'station-kopf' }, h('div', null, h('h3', null, t.name || t.id),
          h('p', { class: 'leise klein' }, [isFinite(t.start) ? mmss(t.start) : null, ut ? `${nName(ut.tief, ton)}–${nName(ut.hoch, ton)}` : null, zeilenZahl(zeilenVon(lied, t.id).length)].filter(Boolean).join(' · '))), haken),
        (t.merkmale && t.merkmale.length) || schwer ? h('div', { class: 'chips', style: { marginTop: '10px' } },
          schwer ? h('span', { class: 'chip warm' }, `${schwer} schwierige ${schwer === 1 ? 'Stelle' : 'Stellen'}`) : null,
          (t.merkmale || []).slice(0, 3).map((m) => h('span', { class: 'chip' }, kurzMerkmal(m)))) : null)));
  }));

  const ohneGesang = lied.teile.filter((t) => !zeilenVon(lied, t.id).length);
  const extra = [];
  if (id !== 'the-wall') extra.push(h('button', { class: 'knopf klein', style: { marginTop: '24px' }, onclick: async () => {
    if (!confirm(`„${lied.titel}“ von diesem Gerät löschen?`)) return;
    await speicher.loescheLied(id); liedCache.delete(id); meldung('Lied gelöscht'); location.hash = '#start';
  } }, ic('loeschen'), 'Lied löschen'));

  const eg = eignungVon(lied);
  const egKarte = eg ? eignungsKarte(lied, eg) : null;
  if (egKarte && frisch === id) { egKarte.classList.add('frisch'); frisch = ''; }
  return [kopf, egKarte, umfKarte, hoeheKarte(lied), h('h2', null, 'Dein Lernweg'),
    h('p', { class: 'leise klein', style: { marginTop: '-4px' } }, 'Teil für Teil: erst Melodie und Vokale, dann Übergänge, dann Text. Tippe einen Teil an.'),
    pfad,
    ohneGesang.length ? h('p', { class: 'leise klein' }, `Ohne Gesang: ${ohneGesang.map((t) => t.name).join(', ')} – Zeit zum Atmen.`) : null,
    ...extra];
}
// ================================================================ „Deine Höhe in diesem Lied“
function merkeLiedHoehe(id, r, sa) {
  const alle = { ...(speicher.hole('liedHoehe', {}) || {}) };
  alle[id] = sa.liedHoeheKompakt(r);
  const ids = Object.keys(alle).sort((a, b) => (alle[b].datum || 0) - (alle[a].datum || 0)).slice(0, 6);
  speicher.merke('liedHoehe', Object.fromEntries(ids.map((k) => [k, alle[k]])));
}
function hoeheKarte(lied) {
  const id = lied.id, ton = lied.tonart;
  const box = h('section', { class: 'karte hoehe-karte' });
  const hatSilben = lied.zeilen.some((z) => (z.silben || []).some((s) => isFinite(s.t)));
  const laden = (titel) => h('label', { class: 'datei-feld', style: { marginTop: '12px' } }, ic('datei'), h('span', null, h('b', null, titel), h('br'), h('span', { class: 'leise klein' }, 'deine eigene Gesangsaufnahme dieses Lieds')),
    h('input', { type: 'file', 'data-lied-aufnahme': '1', accept: 'audio/*,.wav,.mp3,.m4a,.aif,.aiff,.flac', onchange: (e) => e.target.files[0] && auswerten(e.target.files[0], e.target.files[0].name) }));
  async function auswerten(datei, name) {
    const balkenI = h('i');
    fuelle(box, h('h3', null, 'Deine Höhe in diesem Lied'), h('div', { class: 'laden-kugeln', style: { justifyContent: 'center', marginTop: '10px' } }, h('span'), h('span'), h('span')),
      h('p', { class: 'leise', style: { marginTop: '10px' } }, 'Deine Aufnahme wird ausgewertet …'), h('div', { class: 'zeit-balken', 'aria-hidden': 'true' }, balkenI));
    try {
      const sa = await ladeSA();
      const a = await analysiereDatei(datei, name || lied.titel, (p) => { balkenI.style.transform = `scaleX(${p / 100})`; });
      const r = sa.liedHoehe(lied, a);
      merkeLiedHoehe(id, r, sa);
      zeigeErgebnis(r, true);
    } catch (e) { console.warn(e); meldung('Aufnahme ließ sich nicht auswerten: ' + (e && e.message || e), 5000); start(); }
  }
  function silbenZeile(z) {
    return h('div', { class: 'hz-silben' }, z.silben.map((s) => h('span', { class: `hz-silbe ${s.q != null ? '' : 'leer'}`,
      style: s.q != null ? `--r:${REG_FARBE[s.register]};--s:${SAUBER_DECK[s.sauber]}` : null,
      title: s.q != null ? `${nName(s.midi, ton)} · ${s.register} · ${SAUBER_WORTE[s.sauber]}${s.angestrengt ? ' · angestrengt' : ''}` : '' }, s.text || '·', s.angestrengt ? h('b', { class: 'hz-druck', 'aria-label': 'angestrengt' }, '!') : null)));
  }
  function zeigeErgebnis(r, neu) {
    if (!r || !r.zeilen || !r.zeilen.length && !(r.befunde || []).length) {
      fuelle(box, h('h3', null, 'Deine Höhe in diesem Lied'), h('p', { class: 'leise' }, (r && r.text) || 'Keine klaren Töne gefunden.'), laden('Andere Aufnahme laden'));
      return;
    }
    const zeilen = new Map(r.zeilen.map((z) => [z.zid, z]));
    const bib = bibliothek();
    const tipps = (r.tipps || []).slice(0, 4).map((t) => {
      const u = bib.find((x) => x.id === t.uebung) || uebungVon(t.uebung);
      let folge = null, gleiten = null;
      if (isFinite(t.ziel)) {
        if (t.sirene) { folge = [t.ziel - 7, t.ziel, t.ziel - 7]; gleiten = true; }
        else if (u && u.folge && u.folge.length) { const d = t.ziel - Math.max(...u.folge); folge = u.folge.map((m) => m + d); }
      }
      return h('div', { class: 'hz-tipp' }, h('h4', null, t.titel), h('p', null, t.text),
        u ? uebungsDetails(u, folge ? { folge, gleiten } : null) : null,
        t.zid ? h('a', { class: 'knopf klein', href: `#lied/${enc(id)}/zeile/${enc(t.zid)}`, style: { marginTop: '8px' } }, ic('play'), 'Diese Zeile üben') : null);
    });
    fuelle(box, 
      h('span', { class: 'band' }),
      h('p', { class: 'leise klein' }, 'Schätzung aus deiner Aufnahme'),
      h('h3', null, 'Deine Höhe in diesem Lied'),
      h('p', { style: { marginTop: '6px' } }, r.text),
      (r.befunde || []).length ? h('div', { class: 'hz-liste' }, r.befunde.slice(0, 4).map((b) => {
        const z = zeilen.get(b.zid);
        const was = [b.angestrengt ? 'wird lauter und drückt' : null, b.unsauber ? 'wird unruhiger' : null, b.kippt ? 'kippt Richtung Kopfstimme' : b.kopf ? 'in Misch-/Kopfstimme' : null].filter(Boolean).join(', ');
        return h('a', { class: 'hz-zeile', href: `#lied/${enc(id)}/zeile/${enc(b.zid)}` }, z ? silbenZeile(z) : h('p', null, b.text),
          h('p', { class: 'klein leise' }, `„${b.woerter.join(' … ')}“ (${nName(b.midi, ton)}): ${was}`));
      })) : null,
      h('div', { class: 'sk-legende', style: { marginTop: '10px' } },
        h('div', null, h('b', null, 'Linie'), Object.entries(REG_FARBE).map(([k, f]) => h('span', null, h('i', { style: { background: f } }), k === 'Misch' ? 'Misch' : `${k}stimme`))),
        h('div', null, h('b', null, 'Fläche'), Object.entries(SAUBER_DECK).map(([w, o]) => h('span', null, h('i', { style: { background: '#1fb5c9', opacity: String(o) } }), SAUBER_WORTE[w])))),
      tipps.length ? h('div', { class: 'hz-tipps' }, h('p', { class: 'klein leise', style: { marginTop: '14px' } }, 'So übst du genau diese Stellen'), tipps) : null,
      laden('Neue Aufnahme dieses Lieds laden'));
    if (neu) box.classList.add('frisch');
  }
  function start() {
    fuelle(box, h('h3', null, 'Deine Höhe in diesem Lied'),
      h('p', { class: 'leise', style: { marginTop: '4px' } }, hatSilben ? 'Lade deine eigene Aufnahme dieses Lieds: Ich zeige dir je Zeile, wo es in der Höhe unsauber oder angestrengt wird, wo du in die Kopfstimme kippst – und wie du genau das übst.' : 'Zu diesem Lied gibt es noch keine Silbenzeiten – die Auswertung je Zeile braucht ein Lied mit Melodie.'),
      hatSilben ? laden('Meine Aufnahme dieses Lieds laden') : null);
  }
  const alt = (speicher.hole('liedHoehe', {}) || {})[id];
  if (alt) zeigeErgebnis(alt, false); else start();
  // eigene gespeicherte Aufnahme dieses Lieds: gleich im Hintergrund auswerten
  if (!alt && hatSilben && id !== 'the-wall') speicher.ladeAudio(id).then((b) => { if (b && box.isConnected) auswerten(b, lied.titel); }).catch(() => {});
  return box;
}

// ================================================================ Eignung (Ampel-Karte) und „Weg zu diesem Lied“
const AMPEL = { passt: ['#6fe3a8', '#1fb5c9'], 'mit Übung': ['#ffd36e', '#ff9a3d'], 'noch weit': ['#ff8a9a', '#d9367a'] };
const STUFE_TITEL = { passt: 'Passt zu deiner Stimme', 'mit Übung': 'Mit Übung erreichbar', 'noch weit': 'Noch ein weiter Weg' };
const ohneStufe = (t) => String(t || '').replace(/^[^.]*\(Schätzung\)\.\s*/, '');
const vz = (t) => (t > 0 ? '+' : t < 0 ? '−' : '±') + Math.abs(t);
function eignungsKarte(lied, e) {
  const id = lied.id, ton = lied.tonart, tAkt = transVon(id);
  const [f1, f2] = e.ohneMelodie ? ['#cdbdc8', '#9d8c99'] : AMPEL[e.stufe] || AMPEL['mit Übung'];
  const ampel = h('div', { class: 'ampel', 'aria-hidden': 'true' }, ['passt', 'mit Übung', 'noch weit'].map((x) => h('i', { class: x === e.stufe && !e.ohneMelodie ? 'an' : '', style: `--f:${AMPEL[x][0]}` })));
  const gr = e.gruende || [];
  const transReihe = [];
  if (e.transponieren) {
    const an = tAkt === e.transponieren;
    transReihe.push(h('div', { class: 'eg-trans' },
      h('p', null, h('b', null, `Transponieren um ${vz(e.transponieren)}`), ` – dann liegt die Kernlage bei ${nName(e.kern[0] + e.transponieren, ton)}–${nName(e.kern[1] + e.transponieren, ton)}, höchster Ton ${nName(e.umfang.hoch + e.transponieren, ton)}.`),
      h('button', { class: `knopf ${an ? '' : 'haupt'} breit`, 'aria-pressed': String(an), onclick: () => {
        setzeTrans(id, an ? 0 : e.transponieren);
        meldung(an ? 'Übungen wieder in der Originaltonart' : `Alle Übungen um ${vz(e.transponieren)} transponiert`); zeige();
      } }, ic(an ? 'haken' : 'klavier'), an ? `Übungen sind transponiert (${vz(tAkt)}) – zurück zum Original` : `Übungen um ${vz(e.transponieren)} transponieren`)));
  } else if (tAkt) {
    transReihe.push(h('button', { class: 'knopf breit', onclick: () => { setzeTrans(id, 0); meldung('Übungen wieder in der Originaltonart'); zeige(); } }, ic('klavier'), `Übungen laufen um ${vz(tAkt)} – zurück zum Original`));
  }
  const stellen = (e.schwierig || []).slice(0, 4).map((x) => h('a', { class: 'chip', href: `#lied/${enc(id)}/zeile/${enc(x.zeile)}`, style: { minHeight: '44px' }, title: x.warum }, ic('play'), `„${kurz(x.silbe, 14)}“ ${nName(x.midi, ton)}`));
  return h('section', { class: 'karte eignung', style: `--e1:${f1};--e2:${f2}` },
    h('span', { class: 'band' }),
    h('div', { class: 'eg-kopf' }, ampel, h('div', null,
      h('p', { class: 'leise klein' }, e.ohneStimme ? 'Eignung · Schätzung mit Annahme' : 'Eignung für deine Stimme · Schätzung'),
      h('h3', null, e.ohneMelodie ? 'Tonlage noch offen' : STUFE_TITEL[e.stufe] || e.stufe))),
    h('p', { class: 'eg-satz' }, ohneStufe(e.text)),
    h('ul', { class: 'eg-gruende' }, gr.slice(0, 4).map((g) => h('li', null, g))),
    gr.length > 4 ? h('details', null, h('summary', { class: 'klein' }, `${gr.length - 4} weitere Gründe`), h('ul', { class: 'eg-gruende' }, gr.slice(4).map((g) => h('li', null, g)))) : null,
    ...transReihe,
    stellen.length ? h('div', null, h('p', { class: 'klein leise', style: { marginTop: '12px' } }, 'Schwierigste Stellen'), h('div', { class: 'chips', style: { marginTop: '6px' } }, stellen)) : null,
    h('div', { class: 'knopf-reihe', style: { marginTop: '14px' } },
      h('a', { class: 'knopf haupt', href: `#lied/${enc(id)}/weg` }, ic('pfad'), 'Weg zu diesem Lied'),
      e.ohneStimme ? h('a', { class: 'knopf', href: '#stimme' }, ic('stimme'), 'Stimmlage ermitteln') : null));
}

/** Tonfolge einer Bibliotheks-Übung (ab Startton aus dem Profil) vorspielen. */
function spieleUebung(u, folge, gleiten) {
  folge = (folge || u.folge || []).filter(isFinite);
  if (!folge.length) { meldung('Für diese Übung erst die Stimmlage ermitteln – dann gibt es einen Startton.'); return; }
  stoppeKlang();
  const d = gleiten ? 1.3 : 0.45; let t = 0;
  const vok = u.vokal || (/(summen|ng-)/.test(u.id) ? 'u' : 'a');
  spieleFolge(folge.map((m) => { const n = { t, dauer: d * 0.95, midi: m, vokal: vok }; t += d; return n; }), { art: 'klavier' });
}
function uebungsDetails(u, extra) {
  const folge = extra && extra.folge ? extra.folge : u.folge;
  return h('details', { class: 'karte ueb' },
    h('summary', null, uebSymbol(u), h('div', { style: { flex: '1', minWidth: '0' } }, h('h3', null, u.titel),
      h('p', { class: 'leise klein' }, [u.startName ? `Start ${u.startName}` : null, u.grund || null, u.dauerMin ? `${minText(u.dauerMin)} Min.` : null].filter(Boolean).join(' · ') || u.ziel || '')),
      h('span', { class: 'pfeil' }, ic('weiter'))),
    h('div', { class: 'ueb-inhalt' }, u.ziel ? h('p', { class: 'leise' }, u.ziel) : null,
      u.anleitung && u.anleitung.length ? h('ol', { class: 'anleitung' }, u.anleitung.map((a) => h('li', null, a))) : null,
      h('a', { class: 'knopf haupt breit', style: { marginTop: '12px' }, href: `#uebung/${enc(u.id)}${folge && folge.length && extra && extra.folge ? '/' + Math.min(...folge) : ''}` }, ic('play'), 'Üben – im Takt mit Rückmeldung'),
      folge && folge.length ? h('button', { class: 'knopf klein breit', style: { marginTop: '8px' }, onclick: () => spieleUebung(u, folge, extra && extra.gleiten != null ? extra.gleiten : u.gleiten) }, ic('klavier'),
        `Nur anhören (${nName(Math.min(...folge))}–${nName(Math.max(...folge))})`) : null));
}

async function seiteWeg(id) {
  const lied = await holeLied(id);
  if (!lied) return nichtGefunden();
  setzeKopf('Weg zu diesem Lied', `#lied/${enc(id)}`); setzeNav('start');
  const e = eignungVon(lied);
  if (!e) return h('div', { class: 'karte leer' }, h('p', null, 'Die Eignungs-Schätzung ist gerade nicht verfügbar.'));
  const bib = bibliothek(), ton = lied.tonart;
  const finde = (uid) => bib.find((u) => u.id === uid) || uebungVon(uid);
  const f = speicher.fortschritt(id);
  const erste = e.weg.findIndex((w) => !(f.weg && f.weg[w.woche]));
  const pfad = h('ol', { class: 'pfad' }, e.weg.map((w, i) => {
    const fertig = !!(f.weg && f.weg[w.woche]);
    const ueb = w.uebungen.map(finde).filter(Boolean);
    return h('li', { class: `station ${fertig ? 'erledigt' : ''} ${i === erste ? 'naechste' : ''}` },
      h('span', { class: 'punkt' }, fertig ? ic('haken') : String(w.woche)),
      h('div', { class: 'inhalt' }, h('div', { class: 'karte' },
        h('div', { class: 'station-kopf' }, h('div', null, h('p', { class: 'leise klein' }, `Woche ${w.woche}`), h('h3', null, w.ziel)),
          h('button', { class: `haken-knopf ${fertig ? 'an' : ''}`, 'aria-label': `Woche ${w.woche} geschafft`, 'aria-pressed': String(fertig), onclick: () => { speicher.setzeFortschritt(id, 'weg', w.woche, !fertig); zeige(); } }, ic('haken'))),
        h('p', { style: { marginTop: '6px' } }, w.text),
        isFinite(w.trans) ? h('button', { class: 'knopf klein', style: { marginTop: '10px' }, onclick: () => { setzeTrans(id, w.trans); meldung(`Übungen auf ${vz(w.trans)} gestellt`); } }, ic('klavier'), `Übungen auf ${vz(w.trans)} stellen`) : null,
        h('div', { style: { marginTop: '10px' } }, ueb.map((u) => uebungsDetails(u, w.ton && /sirene|glissando/.test(u.id) ? { folge: [w.ton.von, w.ton.bis, w.ton.von], gleiten: true } : null))))));
  }));
  const stellen = (e.schwierig || []).map((x) => h('a', { class: 'karte hinweis-karte', href: `#lied/${enc(id)}/zeile/${enc(x.zeile)}/bau` },
    h('span', { class: 'pfeil', style: { color: 'var(--sanft)' } }, ic('hinweis')),
    h('div', null, h('p', null, h('b', null, `„${x.silbe}“ · ${nName(x.midi, ton)}`), ' – ', x.warum), h('p', { class: 'leise klein' }, x.zeilenText || ''))));
  const egF = AMPEL[e.stufe] || AMPEL['mit Übung'];
  return [h('section', { class: 'held' }, h('h1', null, `Weg zu „${lied.titel || 'diesem Lied'}“`), h('p', null, ohneStufe(e.text)),
      h('div', { class: 'chips', style: { marginTop: '12px' } }, h('span', { class: 'chip', style: { background: `linear-gradient(90deg, ${egF[0]}, ${egF[1]})`, color: '#2b1d24' } }, STUFE_TITEL[e.stufe] || e.stufe),
        h('span', { class: 'chip', style: { background: 'rgba(255,255,255,.22)', color: '#fff' } }, `${e.weg.length} Wochen · Schätzung`))),
    e.ohneStimme ? h('a', { class: 'karte hinweis-karte', href: '#stimme' }, h('span', { class: 'pfeil' }, ic('hinweis')), h('p', { class: 'klein' }, 'Stimmlage ermitteln – bis dahin gilt der Weg für einen typischen Bariton (Annahme).')) : null,
    h('h2', null, 'Woche für Woche'),
    h('p', { class: 'leise klein', style: { marginTop: '-4px' } }, 'Täglich 15–20 Minuten. Erst weiter, wenn sich die Woche leicht anfühlt – Tempo bestimmst du.'),
    pfad,
    stellen.length ? h('h2', null, 'Diese Stellen auseinandernehmen') : null, ...stellen,
    h('p', { class: 'leise klein', style: { textAlign: 'center', marginTop: '18px' } }, 'Bei Kratzen, Schmerz oder Heiserkeit: aufhören und Pause machen.')];
}
function kurzMerkmal(m) {
  const s = typeof m === 'string' ? m : (m && (m.text || m.name)) || '';
  const k = s.split(/[;:(]/)[0].trim();
  return k.length > 46 ? k.slice(0, 44) + '…' : k;
}
function nichtGefunden() { setzeKopf('Nicht gefunden', '#start'); return h('div', { class: 'karte leer' }, h('p', null, 'Dieses Lied gibt es auf diesem Gerät nicht (mehr).'), h('a', { class: 'knopf', href: '#start', style: { marginTop: '12px' } }, 'Zu meinen Liedern')); }

// ================================================================ #lied/<id>/teil/<teil>
async function seiteTeil(id, tid) {
  const lied = await holeLied(id);
  if (!lied) return nichtGefunden();
  const t = lied.teile.find((x) => x.id === tid);
  if (!t) return nichtGefunden();
  setzeKopf(t.name || tid, `#lied/${enc(id)}`); setzeNav('start');
  const ton = lied.tonart;
  const p = planVon(lied).find((x) => x.teil === tid || x.name === t.name) || { schritte: [], schwierig: [] };
  const zeilen = zeilenVon(lied, tid);
  const f = speicher.fortschritt(id);
  const teile = gesungeneTeile(lied), idx = teile.indexOf(t);
  const ut = lied.umfangTeile[tid];
  const zeilenLink = (zid) => {
    const z = lied.zeilen.find((x) => x.id === (zid && zid.id ? zid.id : zid));
    return z ? h('a', { class: 'chip', href: `#lied/${enc(id)}/zeile/${enc(z.id)}`, style: { minHeight: '44px' } }, ic('play'), kurz(z.text, 28)) : null;
  };

  const kopf = h('section', { class: 'held' },
    h('h1', null, t.name || tid),
    h('p', null, [lied.titel, ut ? `${nName(ut.tief, ton)}–${nName(ut.hoch, ton)}` : null, zeilenZahl(zeilen.length)].filter(Boolean).join(' · ')),
    zeilen[0] ? h('a', { class: 'knopf weiss breit', href: `#lied/${enc(id)}/zeile/${enc(zeilen[0].id)}`, style: { marginTop: '16px', minHeight: '56px' } }, ic('play'), 'Erste Zeile üben') : null);

  const schwierig = (p.schwierig || []).map((s) => {
    const text = typeof s === 'string' ? s : s.text || s.tipp || s.hinweis || s.art || '';
    const tipp = typeof s === 'object' && s.tipp && s.tipp !== text ? s.tipp : '';
    const u = typeof s === 'object' && s.uebung ? uebungVon(s.uebung) : null;
    return h('div', { class: 'karte hinweis-karte' }, h('span', { class: 'pfeil', style: { color: 'var(--sanft)' } }, ic('hinweis')),
      h('div', null, h('p', null, text), tipp ? h('p', { class: 'leise klein', style: { marginTop: '4px' } }, tipp) : null,
        h('div', { class: 'chips', style: { marginTop: '8px' } }, u ? h('span', { class: 'chip warm' }, u.titel) : null, typeof s === 'object' && s.zeile ? zeilenLink(s.zeile) : null)));
  });

  const schritte = p.schritte || [];
  const erste = schritte.findIndex((_, i) => !(f.stufen && f.stufen[`${tid}:${i}`]));
  const pfad = h('ol', { class: 'pfad' }, schritte.map((s, i) => {
    const key = `${tid}:${i}`, fertig = !!(f.stufen && f.stufen[key]);
    const u = uebungVon(s.uebung);
    const zl = s.bau ? (s.zeilen || []).map((zid) => { const z = lied.zeilen.find((x) => x.id === zid); return z ? h('a', { class: 'chip warm', href: `#lied/${enc(id)}/zeile/${enc(z.id)}/bau`, style: { minHeight: '44px' } }, ic('schleife'), kurz(z.text, 26)) : null; })
      : (s.zeilen || []).slice(0, 3).map(zeilenLink);
    return h('li', { class: `station ${fertig ? 'erledigt' : ''} ${i === erste ? 'naechste' : ''}` },
      h('span', { class: 'punkt' }, fertig ? ic('haken') : String(i + 1)),
      h('div', { class: 'inhalt' }, h('div', { class: 'karte' },
        h('div', { class: 'station-kopf' }, h('h3', null, s.titel || (u ? u.titel : `Stufe ${i + 1}`)),
          h('button', { class: `haken-knopf ${fertig ? 'an' : ''}`, 'aria-label': 'Stufe erledigt', 'aria-pressed': String(fertig), onclick: () => {
            const neu = speicher.setzeFortschritt(id, 'stufen', key, !fertig);
            const alle = schritte.every((_, k) => neu.stufen[`${tid}:${k}`]);
            if (alle && !(neu.teile && neu.teile[tid])) { speicher.setzeFortschritt(id, 'teile', tid, true); meldung(`${t.name} geschafft – schön!`); }
            zeige();
          } }, ic('haken'))),
        s.text ? h('p', { class: 'leise', style: { marginTop: '6px' } }, s.text) : null,
        u && u.anleitung && u.anleitung.length ? h('details', { style: { marginTop: '8px' } }, h('summary', { class: 'klein', style: { cursor: 'pointer', minHeight: '32px' } }, 'So geht die Übung'), h('ol', { class: 'anleitung klein' }, u.anleitung.map((a) => h('li', null, a)))) : null,
        zl.length ? h('div', { class: 'chips', style: { marginTop: '10px' } }, zl) : null)));
  }));

  const zeilenKarten = zeilen.map((z) => {
    const P = silbenVon(z.text, z.sprache);
    return h('a', { class: 'karte zeile-karte', href: `#lied/${enc(id)}/zeile/${enc(z.id)}` },
      h('div', null, h('div', { class: 'mini-kette' }, P.map((s) => kugel(s, 'mini'))), h('p', { class: 'text' }, z.text)),
      h('span', { class: 'rund-knopf klein', 'aria-hidden': 'true' }, ic('play')));
  });

  const nav = h('div', { class: 'knopf-reihe', style: { marginTop: '18px' } },
    idx > 0 ? h('a', { class: 'knopf', href: `#lied/${enc(id)}/teil/${enc(teile[idx - 1].id)}` }, ic('zurueck'), teile[idx - 1].name) : null,
    idx >= 0 && idx < teile.length - 1 ? h('a', { class: 'knopf', href: `#lied/${enc(id)}/teil/${enc(teile[idx + 1].id)}` }, teile[idx + 1].name, ic('weiter')) : null);

  return [kopf,
    schwierig.length ? h('h2', null, 'Darauf achten') : null, ...schwierig,
    h('h2', null, 'Lernweg in Stufen'), schritte.length ? pfad : h('p', { class: 'leise' }, 'Für diesen Teil gibt es noch keinen Lernweg.'),
    h('h2', null, 'Zeilen'), ...zeilenKarten, nav];
}
const kurz = (s, n) => { s = String(s || ''); return s.length > n ? s.slice(0, n - 1) + '…' : s; };

// ================================================================ #lied/<id>/zeile/<zid>
async function seiteZeile(id, zid, bauZiel = false) {
  const lied = await holeLied(id);
  if (!lied) return nichtGefunden();
  const z = lied.zeilen.find((x) => x.id === zid);
  if (!z) return nichtGefunden();
  const t = lied.teile.find((x) => x.id === z.teil);
  setzeKopf(t ? `${t.name} · Zeile` : 'Zeile', t ? `#lied/${enc(id)}/teil/${enc(t.id)}` : `#lied/${enc(id)}`); setzeNav('start');
  const ton = lied.tonart;
  const sprache = spracheVon(z.text, z.sprache);
  const P = silbenVon(z.text, sprache);
  const noten = zeilenNoten(z, P);
  const ein = Object.assign({ stufe: 'vokale', art: 'stimme', tempo: 0.8, trans: 0, schleife: false }, speicher.hole('einst', {}) || {});
  ein.trans = transVon(id);
  const merkeEin = () => { speicher.merke('einst', { stufe: ein.stufe, art: ein.art, tempo: ein.tempo, schleife: ein.schleife }); setzeTrans(id, ein.trans); };
  const span = noten.length ? Math.max(...noten.map((n) => n.t + n.dauer)) : 1;

  // --- Bühne: Vokal-Kugeln
  const kette = h('div', { class: 'kette gross', 'aria-live': 'off' });
  const unter = h('p', { class: 'zeilen-text' });
  let kugelEls = [];
  function baueKette() {
    kette.replaceChildren(); kette.classList.toggle('text', ein.stufe === 'text');
    const quelle = ein.stufe === 'text' && noten.length && !noten[0].ohneMelodie ? noten.map((n) => ({ ...(P[n.pi] || {}), text: n.text, wi: (P[n.pi] || {}).wi })) : P;
    kugelEls = [];
    let vorWi = null;
    quelle.forEach((s, i) => {
      if (vorWi != null && s.wi !== vorWi) kette.append(h('span', { class: 'wortgrenze' }));
      vorWi = s.wi;
      let el;
      if (ein.stufe === 'vokale') el = h('div', { class: 'kugel-wort' }, kugel(s), h('span', { class: 'silbe' }, s.text || ''));
      else if (ein.stufe === 'da') el = h('div', { class: 'kugel-wort' }, kugel({ vokal: 'a', anzeige: 'da' }), h('span', { class: 'silbe' }, s.anzeige || s.vokal || ''));
      else el = h('div', { class: 'kugel-wort' }, h('span', { class: 'gross-text' }, s.text || ''), h('span', { class: 'silbe' }, s.anzeige || s.vokal || ''));
      kette.append(el); kugelEls.push(el);
    });
    unter.textContent = ein.stufe === 'vokale' ? z.text : ein.stufe === 'da' ? `${kettenText(P)}  ·  ${z.text}` : kettenText(P);
    kugelIndex = ein.stufe === 'text' && quelle !== P ? noten.map((_, i) => i) : noten.map((n) => n.pi);
    const ab = abIdx > 0 ? kugelIndex[abIdx] : 0;
    kugelEls.forEach((el, i) => el.classList.toggle('aus', ab > 0 && i < ab));
  }
  let abIdx = 0; // Bau-Schritt: ab dieser Note spielen
  const versatzT = () => (abIdx > 0 && noten[abIdx] ? noten[abIdx].t : 0);
  let kugelIndex = [];

  // --- Steuerung
  const seg = (werte, schluessel, nachher) => {
    const box = h('div', { class: 'segment', role: 'group' });
    for (const [wert, text, icon] of werte) {
      const b = h('button', { class: ein[schluessel] === wert ? 'an' : '', 'aria-pressed': String(ein[schluessel] === wert), onclick: () => {
        ein[schluessel] = wert; merkeEin();
        box.querySelectorAll('button').forEach((x) => { const an = x === b; x.classList.toggle('an', an); x.setAttribute('aria-pressed', String(an)); });
        nachher && nachher();
      } }, icon ? ic(icon) : null, text);
      box.append(b);
    }
    return box;
  };
  const stufenSeg = seg([['vokale', 'Vokale'], ['da', 'Silben „da“'], ['text', 'Text']], 'stufe', () => { baueKette(); if (spielt) neuStart(); });
  const artSeg = seg([['stimme', 'Vokalstimme', 'welle'], ['klavier', 'Klavier', 'klavier']], 'art', () => {
    if (spielt) { neuStart(); return; }
    stoppeKlang(); spieleFolge([{ t: 0, dauer: 0.6, midi: (noten[0] ? noten[0].midi : grundton()) + ein.trans, vokal: (noten[0] && noten[0].vokal) || 'a' }], { art: ein.art }); // Klangprobe
  });

  const tempoOut = h('output', null, `${Math.round(ein.tempo * 100)} %`);
  const tempoIn = h('input', { type: 'range', min: '50', max: '100', step: '5', value: String(Math.round(ein.tempo * 100)), 'aria-label': 'Tempo',
    oninput: (e) => { ein.tempo = Number(e.target.value) / 100; tempoOut.textContent = `${e.target.value} %`; merkeEin(); },
    onchange: () => { if (spielt) neuStart(); } });
  const transOut = h('output', null, '');
  const zeigeTrans = () => { transOut.textContent = ein.trans === 0 ? '±0' : (ein.trans > 0 ? '+' : '−') + Math.abs(ein.trans); };
  zeigeTrans();
  const transSchritt = (d) => { ein.trans = Math.max(-6, Math.min(6, ein.trans + d)); zeigeTrans(); merkeEin(); zeichne(); if (spielt) neuStart(); };

  const playKnopf = h('button', { class: 'rund-knopf', 'aria-label': 'Abspielen', onclick: () => (spielt ? stopp() : start()) }, ic('play'));
  const schleifeKnopf = h('button', { class: `rund-knopf klein ${ein.schleife ? 'an' : ''}`, 'aria-label': 'Schleife', 'aria-pressed': String(ein.schleife), onclick: () => {
    ein.schleife = !ein.schleife; merkeEin(); schleifeKnopf.classList.toggle('an', ein.schleife); schleifeKnopf.setAttribute('aria-pressed', String(ein.schleife));
  } }, ic('schleife'));
  const micKnopf = h('button', { class: 'rund-knopf klein', 'aria-label': 'Mikrofon', 'aria-pressed': 'false', onclick: () => (micStop ? micAus() : micEin()) }, ic('stimme'));

  // --- Leinwand
  const cv = h('canvas', { 'aria-label': 'Zielnoten und deine Tonhöhe' });
  const anzeige = h('div', { class: 'anzeige', style: { opacity: '0' } }, '');
  const leinwand = h('div', { class: 'leinwand-box' }, cv, anzeige);

  let spielt = false, t0 = 0, endeZeit = 0, raf = 0, wiederTimer = 0, micStop = null, micStart = 0;
  const punkte = [];
  const lage = () => {
    const ms = noten.map((n) => n.midi + ein.trans);
    return { lo: Math.min(...ms) - 3, hi: Math.max(...ms) + 3 };
  };
  const pos = () => (spielt && ctxA ? (ctxA.currentTime - t0) * ein.tempo + versatzT() : micStop ? (((performance.now() - micStart) / 1000) * ein.tempo) % span : -1);
  function zeichne() {
    const dpr = window.devicePixelRatio || 1, w = cv.clientWidth || 300, hh = cv.clientHeight || 160;
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(hh * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(hh * dpr); }
    const g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, hh);
    if (!noten.length) return;
    const { lo, hi } = lage();
    const y = (m) => hh - 12 - ((m - lo) / (hi - lo)) * (hh - 30);
    const x = (tt) => 10 + (tt / span) * (w - 20);
    const dunkel = matchMedia('(prefers-color-scheme: dark)').matches;
    g.strokeStyle = dunkel ? 'rgba(255,255,255,.06)' : 'rgba(80,40,30,.07)'; g.lineWidth = 1;
    for (let m = Math.ceil(lo); m <= hi; m++) { g.beginPath(); g.moveTo(0, y(m)); g.lineTo(w, y(m)); g.stroke(); }
    const p = pos();
    for (const n of noten) {
      const x1 = x(n.t), x2 = x(n.t + n.dauer), yy = y(n.midi + ein.trans);
      const jetzt = p >= n.t && p < n.t + n.dauer;
      g.fillStyle = VFARBE[vNorm(ein.stufe === 'da' ? 'a' : n.vokal)] || '#ff7f4e';
      g.globalAlpha = jetzt ? 1 : 0.6;
      const hgt = jetzt ? 12 : 9;
      g.beginPath(); if (g.roundRect) g.roundRect(x1, yy - hgt / 2, Math.max(4, x2 - x1 - 2), hgt, hgt / 2); else g.rect(x1, yy - hgt / 2, Math.max(4, x2 - x1 - 2), hgt); g.fill();
    }
    g.globalAlpha = 1;
    if (punkte.length) {
      g.strokeStyle = dunkel ? '#ffffff' : '#2b1d24'; g.lineWidth = 2.5; g.lineJoin = 'round'; g.lineCap = 'round';
      g.beginPath(); let vor = null;
      for (const q of punkte) {
        if (!vor || q.t < vor.t || q.t - vor.t > 0.18) g.moveTo(x(q.t), y(q.m)); else g.lineTo(x(q.t), y(q.m));
        vor = q;
      }
      g.stroke();
    }
    if (p >= 0) { g.fillStyle = dunkel ? 'rgba(255,255,255,.5)' : 'rgba(43,29,36,.4)'; g.fillRect(x(p) - 1, 0, 2, hh); }
  }
  function schleifeAnimation() {
    const p = pos();
    let aktiv = -1;
    if (spielt) for (let i = 0; i < noten.length; i++) if (p >= noten[i].t && p < noten[i].t + noten[i].dauer + 0.05) { aktiv = i; break; }
    const ki = aktiv >= 0 ? kugelIndex[aktiv] : -1;
    kugelEls.forEach((el, i) => {
      const k = el.querySelector('.kugel');
      el.classList.toggle('jetzt', i === ki);
      if (k) { k.classList.toggle('jetzt', i === ki); k.classList.toggle('war', spielt && ki >= 0 && i < ki); }
    });
    zeichne();
    if (spielt || micStop) raf = requestAnimationFrame(schleifeAnimation);
  }
  function start() {
    stoppeKlang(); clearTimeout(wiederTimer);
    const v0 = versatzT();
    const nn = (ein.stufe === 'da' ? noten.map((n) => ({ ...n, vokal: 'a', gleit: '' })) : noten).slice(abIdx).map((n) => ({ ...n, t: n.t - v0 }));
    const r = spieleFolge(nn, { art: ein.art, tempo: ein.tempo, trans: ein.trans });
    t0 = r.t0; endeZeit = r.ende; spielt = true; wach('zeile', true);
    punkte.length = 0;
    playKnopf.replaceChildren(ic('stop')); playKnopf.setAttribute('aria-label', 'Anhalten'); playKnopf.classList.add('puls');
    cancelAnimationFrame(raf); raf = requestAnimationFrame(schleifeAnimation);
    wiederTimer = setTimeout(() => { if (!spielt) return; if (ein.schleife) start(); else stopp(); }, (endeZeit + 0.12 + (ein.schleife ? 0.9 : 0.2)) * 1000);
  }
  function neuStart() { start(); }
  function stopp() {
    spielt = false; clearTimeout(wiederTimer); stoppeKlang(); wach('zeile', false);
    playKnopf.replaceChildren(ic('play')); playKnopf.setAttribute('aria-label', 'Abspielen'); playKnopf.classList.remove('puls');
    schleifeAnimation();
  }
  async function micEin() {
    try {
      micStart = performance.now(); punkte.length = 0;
      micStop = await starteMikro((e) => {
        const m = tonAusEreignis(e), p = pos();
        if (m == null || p < 0) { if (m == null) anzeige.style.opacity = '0.0'; return; }
        // Ziel-Note an dieser Stelle; Oktave an das Ziel angleichen (tiefe/hohe Stimmen singen oft eine Oktave versetzt)
        const ziel = spielt ? noten.find((n) => p >= n.t && p < n.t + n.dauer) : null;
        const bezug = ziel ? ziel.midi + ein.trans : (lage().lo + lage().hi) / 2;
        const mm = m + 12 * Math.round((bezug - m) / 12);
        punkte.push({ t: p, m: mm }); if (punkte.length > 2000) punkte.splice(0, 500);
        if (ziel) {
          const d = mm - (ziel.midi + ein.trans);
          anzeige.className = 'anzeige ' + (Math.abs(d) <= 0.5 ? 'passt' : d < 0 ? 'hoeher' : 'tiefer');
          anzeige.textContent = Math.abs(d) <= 0.5 ? 'passt' : d < 0 ? 'etwas höher' : 'etwas tiefer';
        } else { anzeige.className = 'anzeige'; anzeige.textContent = `du singst ${nName(m, ton)}`; }
        anzeige.style.opacity = '1';
      });
      micKnopf.classList.add('an'); micKnopf.setAttribute('aria-pressed', 'true');
      cancelAnimationFrame(raf); raf = requestAnimationFrame(schleifeAnimation);
      meldung('Mikrofon an – sing mit');
    } catch (e) { micStop = null; meldung(String(e && e.message || e), 4500); }
  }
  function micAus() {
    if (micStop) micStop(); micStop = null; anzeige.style.opacity = '0';
    micKnopf.classList.remove('an'); micKnopf.setAttribute('aria-pressed', 'false');
  }
  aufraeumen.push(() => { spielt = false; wach('zeile', false); clearTimeout(wiederTimer); cancelAnimationFrame(raf); if (micStop) micStop(); micStop = null; });
  // Mitteilung/App-Wechsel: Vorspielen sauber anhalten (sonst läuft die Schleife ohne Ton weiter); das Mikrofon verbindet sich selbst neu
  const weg = () => { if (document.visibilityState === 'hidden' && spielt) stopp(); };
  document.addEventListener('visibilitychange', weg); aufraeumen.push(() => document.removeEventListener('visibilitychange', weg));
  const beiGroesse = () => zeichne();
  window.addEventListener('resize', beiGroesse); aufraeumen.push(() => window.removeEventListener('resize', beiGroesse));

  baueKette();
  requestAnimationFrame(() => zeichne());

  // --- Übergänge
  const ue = uebergaengeVon(P);
  const ueKarten = ue.slice(0, 6).map((u) => {
    const text = typeof u === 'string' ? u : u.hinweis || u.text || u.tipp || '';
    const von = typeof u === 'object' ? (u.von || u.a) : null, nach = typeof u === 'object' ? (u.nach || u.b) : null;
    const k = (v) => kugel(typeof v === 'object' ? v : { vokal: v, anzeige: String(v) }, 'mini');
    return h('div', { class: 'karte hinweis-karte' },
      von && nach ? h('div', { class: 'hk-kugeln' }, k(von), h('span', { class: 'pfeil-klein' }, '→'), k(nach)) : h('span', { class: 'pfeil' }, ic('hinweis')),
      h('div', null, typeof u === 'object' && u.woerter ? h('p', { class: 'klein leise' }, [].concat(u.woerter).join(' → ')) : null, h('p', null, text)));
  });

  // --- Zeilen-Navigation
  const zs = lied.zeilen.filter((x) => x.text), zi = zs.indexOf(z);
  const nav = h('div', { class: 'knopf-reihe' },
    zi > 0 ? h('a', { class: 'knopf', href: `#lied/${enc(id)}/zeile/${enc(zs[zi - 1].id)}` }, ic('zurueck'), 'Vorige Zeile') : null,
    zi < zs.length - 1 ? h('a', { class: 'knopf', href: `#lied/${enc(id)}/zeile/${enc(zs[zi + 1].id)}` }, 'Nächste Zeile', ic('weiter')) : null);

  const buehne = h('section', { class: 'karte buehne' }, kette, unter,
    h('div', { class: 'steuer' }, schleifeKnopf, playKnopf, micKnopf));
  const regler = h('section', { class: 'karte' }, stufenSeg,
    h('div', { style: { marginTop: '12px' } }, artSeg),
    h('div', { class: 'regler', style: { marginTop: '12px' } }, h('label', null, 'Tempo'), tempoIn, tempoOut),
    h('div', { class: 'regler' }, h('label', null, 'Tonart'), h('div', { class: 'stepper' },
      h('button', { 'aria-label': 'Einen Halbton tiefer', onclick: () => transSchritt(-1) }, '−'), transOut,
      h('button', { 'aria-label': 'Einen Halbton höher', onclick: () => transSchritt(1) }, '+')), h('span')),
    noten[0] && noten[0].ohneMelodie ? h('p', { class: 'leise klein', style: { marginTop: '10px' } }, `Ohne Melodie: die Vokale klingen auf ${nName(noten[0].midi, ton)}.`) : null);

  // --- Auseinandernehmen und zusammenbauen: Rückwärts-Aufbau und Vorwärts-Kette als abspielbare Schritte
  const wiVon = (i) => (P[noten[i] && noten[i].pi] || {}).wi;
  const textAb = (k) => { let out = '', vw = null; for (let i = k; i < noten.length; i++) { const w = wiVon(i); out += (vw != null && w !== vw ? ' ' : '') + (noten[i].text || ''); vw = w; } return out.trim(); };
  let starts = noten.map((_, i) => i);
  if (noten.length > 8) starts = starts.filter((i) => i === noten.length - 1 || i === 0 || wiVon(i) !== wiVon(i - 1));
  starts = [...new Set(starts)].sort((a, b) => b - a);
  const bauKnoepfe = [];
  const bauSchritt = (nr, titel, unterzeile, f) => {
    const b = h('button', { class: 'bau-schritt', onclick: () => { bauKnoepfe.forEach((x) => x.classList.toggle('an', x === b)); f(); } },
      h('span', { class: 'bau-nr' }, String(nr)), h('span', { class: 'bau-text' }, h('b', null, titel), unterzeile ? h('span', { class: 'leise klein' }, unterzeile) : null), ic('play'));
    bauKnoepfe.push(b); return b;
  };
  const setzeStufe = (wert) => { ein.stufe = wert; merkeEin(); stufenSeg.querySelectorAll('button').forEach((x, k) => { const an = ['vokale', 'da', 'text'][k] === wert; x.classList.toggle('an', an); x.setAttribute('aria-pressed', String(an)); }); };
  const spieleBau = (ab, stufe) => { abIdx = ab; setzeStufe(stufe); baueKette(); start(); };
  const rw = starts.map((k, n) => bauSchritt(n + 1, k === 0 ? 'Ganze Zeile' : `Ab „${kurz(noten[k].text, 14)}“`, kurz(textAb(k), 40), () => spieleBau(k, 'text')));
  const vw = [['vokale', 'Nur Vokale', kettenText(P)], ['da', 'Silben auf „da“', 'gleicher Rhythmus, nur „da“'], ['text', 'Mit Text', z.text]]
    .map(([st, titel, unterzeile], n) => bauSchritt(n + 1, titel, kurz(unterzeile, 40), () => spieleBau(0, st)));
  const bauKarte = noten.length ? h('section', { class: 'karte bau', id: 'bau' },
    h('h3', null, 'Auseinandernehmen und zusammenbauen'),
    h('p', { class: 'leise klein', style: { marginTop: '4px' } }, 'Rückwärts: von der letzten Silbe bis zur ganzen Zeile – das Ende sitzt immer zuerst. Vorwärts: erst Vokale, dann „da“, dann Text.'),
    h('p', { class: 'bau-titel' }, 'Rückwärts-Aufbau'), h('div', { class: 'bau-liste' }, rw),
    h('p', { class: 'bau-titel' }, 'Vorwärts-Kette'), h('div', { class: 'bau-liste' }, vw)) : null;
  if (bauZiel && bauKarte) setTimeout(() => { try { bauKarte.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { /* egal */ } }, 450);
  const ganz = () => { abIdx = 0; bauKnoepfe.forEach((x) => x.classList.remove('an')); baueKette(); };
  playKnopf.addEventListener('dblclick', ganz);

  const gefuehrt = noten.length && !noten[0].ohneMelodie ? h('a', { class: 'karte hinweis-karte', href: `#lied/${enc(id)}/ueben/${enc(zid)}` },
    h('span', { class: 'ueb-symbol', style: { background: 'var(--verlauf)', width: '44px', height: '44px' } }, ic('play')),
    h('div', null, h('h3', null, 'Geführt üben'), h('p', { class: 'leise klein' }, 'Vorsingen → Einzählen → Nachsingen, mit Klick, Begleitung und Rückmeldung in Prozent.')), h('span', { class: 'pfeil' }, ic('weiter'))) : null;
  return [gefuehrt, h('div', { class: 'zwei-spalten' },
    h('div', null, buehne, h('div', { style: { marginTop: '12px' } }, leinwand),
      h('p', { class: 'leise klein', style: { marginTop: '8px', textAlign: 'center' } }, 'Mikrofon an: deine Linie gegen die Notenbalken – nur zur Orientierung.')),
    h('div', null, regler, bauKarte,
      ueKarten.length ? h('h2', null, 'Übergänge in dieser Zeile') : null, ...ueKarten)),
    nav];
}

// ================================================================ #warmup/<id>
async function seiteWarmup(id) {
  setzeNav('einsingen');
  const lied = await holeLied(id) || await holeLied('the-wall');
  if (!lied) return nichtGefunden();
  setzeKopf(`Warm-up · ${lied.titel}`, `#lied/${enc(lied.id)}`);
  const st = stimme(), ton = lied.tonart;
  let schritte = istFn(M.ue.warmup) ? versuch(() => M.ue.warmup(liedFuer(lied), st), []) : [];
  if (!Array.isArray(schritte) || !schritte.length) {
    const u = lied.umfang || { tief: grundton() - 5, hoch: grundton() + 5 };
    schritte = [
      { uebung: '', titel: 'Lockern', text: 'Schultern kreisen, Kiefer locker hängen lassen, gähnen.', minuten: 1 },
      { uebung: '', titel: 'Lippenflattern', text: 'Auf „brrr“ bequem auf und ab gleiten.', minuten: 2, ton: [u.tief, u.hoch] },
      { uebung: '', titel: 'Sirene über den Umfang des Lieds', text: 'Auf „ng“ vom tiefsten zum höchsten Ton des Lieds gleiten.', minuten: 2, ton: [u.tief, u.hoch + 1] },
      { uebung: '', titel: 'Vokal-Leiter', text: 'i – e – a – o – u auf einem bequemen Ton.', minuten: 2, ton: grundton(st) },
    ];
  }
  const gesamt = schritte.reduce((s, x) => s + (Number(x.minuten) || 1), 0);
  let i = 0, rest = 0, laeuft = false, uhrTimer = 0;
  const ein = Object.assign({ art: 'klavier' }, speicher.hole('warmEin', {}) || {});
  const box = h('div');
  const punkteLeiste = h('div', { class: 'schritt-punkte', 'aria-hidden': 'true' });
  aufraeumen.push(() => { clearInterval(uhrTimer); wach('uhr', false); });

  function notenAus(tonWert, schritt, verschiebung = 0) {
    if (tonWert == null) return [];
    const u = uebungVon(schritt && schritt.uebung);
    // Vokale: aus dem Schritt (vokale), aus der Zeile (vokale-melodie) oder sanfter Standard „u“
    let vokale = Array.isArray(schritt && schritt.vokale) && schritt.vokale.length ? schritt.vokale.map((v) => ({ vokal: v })) : null;
    if (!vokale && schritt && schritt.zeile) {
      const z = lied.zeilen.find((x) => x.id === schritt.zeile);
      if (z) vokale = silbenVon(z.text, z.sprache);
    }
    const vk = (k) => (vokale ? vokale[k % vokale.length] : { vokal: (u && u.vokal) || 'u' });
    let liste = null, dauern = null, lo, hi;
    if (typeof tonWert === 'number') liste = [tonWert];
    else if (Array.isArray(tonWert)) liste = tonWert.filter(isFinite);
    else if (typeof tonWert === 'object') {
      if (Array.isArray(tonWert.folge)) liste = tonWert.folge.filter(isFinite);
      else if (Array.isArray(tonWert.noten)) liste = tonWert.noten.map((n) => (typeof n === 'object' ? n.midi : n)).filter(isFinite);
      if (Array.isArray(tonWert.dauern)) dauern = tonWert.dauern;
      lo = tonWert.tief ?? tonWert.von ?? tonWert.start ?? tonWert.midi; hi = tonWert.hoch ?? tonWert.bis ?? lo;
      if (!liste && isFinite(lo)) liste = lo === hi ? [lo] : [lo, hi, lo];
    }
    if (!liste || !liste.length) return [];
    const lang = (tonWert && tonWert.gleiten) || liste.length <= 2 ? 1.2 : 0.42;
    let t = 0;
    return liste.map((m, k) => {
      const d = dauern && isFinite(dauern[k]) ? dauern[k] : liste.length === 1 ? 1.8 : lang;
      const p = vk(k), n = { t, dauer: d * 0.95, midi: m + verschiebung, vokal: p.vokal || 'u', gleit: p.gleit || '' };
      t += d; return n;
    });
  }
  function zeigeSchritt() {
    clearInterval(uhrTimer); laeuft = false; wach('uhr', false); stoppeKlang();
    const s = schritte[i] || {};
    const u = uebungVon(s.uebung);
    rest = Math.round((Number(s.minuten) || 1) * 60);
    const ges = rest;
    punkteLeiste.replaceChildren(...schritte.map((_, k) => h('i', { class: k === i ? 'an' : k < i ? 'fertig' : '' })));
    const uhr = h('div', { class: 'uhr' }, mmss(rest));
    const balken = h('i');
    const zb = h('div', { class: 'zeit-balken' }, balken);
    const startKnopf = h('button', { class: 'knopf breit', onclick: () => {
      if (laeuft) { clearInterval(uhrTimer); laeuft = false; wach('uhr', false); startKnopf.replaceChildren(ic('play'), 'Weiter laufen lassen'); return; }
      if (rest === 0) { rest = ges; uhr.textContent = mmss(rest); balken.style.transform = 'scaleX(0)'; } // „Zeit um“ angetippt: noch einmal
      laeuft = true; wach('uhr', true); startKnopf.replaceChildren(ic('pause'), 'Pause');
      uhrTimer = setInterval(() => {
        if (document.visibilityState === 'hidden') return; // weg von der App: die Uhr wartet
        rest = Math.max(0, rest - 1); uhr.textContent = mmss(rest); balken.style.transform = `scaleX(${1 - rest / ges})`;
        if (rest === 0) { clearInterval(uhrTimer); laeuft = false; wach('uhr', false); startKnopf.replaceChildren(ic('haken'), 'Zeit um – noch einmal'); meldung(i < schritte.length - 1 ? 'Gut – weiter zum nächsten Schritt' : 'Warm-up geschafft'); }
      }, 1000);
    } }, ic('uhr'), 'Zeit starten');
    const starts = s.ton && Array.isArray(s.ton.starts) && s.ton.starts.length > 1 ? s.ton.starts : null;
    let durchgang = 0;
    const versatz = () => (starts ? starts[durchgang] - (s.ton.start ?? starts[0]) : 0);
    const nn0 = notenAus(s.ton, s);
    const artSeg = h('div', { class: 'segment' }, [['klavier', 'Klavier', 'klavier'], ['stimme', 'Vokalstimme', 'welle']].map(([w, txt, icn]) => {
      const b = h('button', { class: ein.art === w ? 'an' : '', onclick: () => { ein.art = w; speicher.merke('warmEin', ein); artSeg.querySelectorAll('button').forEach((x) => x.classList.toggle('an', x === b)); if (nn0.length) { stoppeKlang(); spieleFolge([{ ...nn0[0], t: 0, dauer: 0.6 }], { art: w }); } } }, ic(icn), txt);
      return b;
    }));
    const bereichText = () => { const nn = notenAus(s.ton, s, versatz()); const ms = nn.map((n) => n.midi); return nName(Math.min(...ms), ton) + (Math.max(...ms) > Math.min(...ms) ? '–' + nName(Math.max(...ms), ton) : ''); };
    const spielKnopf = h('button', { class: 'knopf haupt breit', onclick: () => { stoppeKlang(); spieleFolge(notenAus(s.ton, s, versatz()), { art: ein.art }); } }, ic('play'), h('span', null, ''));
    const setzeSpielText = () => { spielKnopf.lastChild.textContent = `Vorspielen (${nn0.length ? bereichText() : ''})`; };
    const durchText = h('output', null, '');
    const zeigeDurch = () => { durchText.textContent = `Durchgang ${durchgang + 1} von ${starts.length}`; setzeSpielText(); };
    const durchReihe = starts ? h('div', { class: 'regler', style: { marginTop: '12px' } },
      h('button', { class: 'knopf klein', 'aria-label': 'Einen Halbton tiefer', onclick: () => { durchgang = Math.max(0, durchgang - 1); zeigeDurch(); spielKnopf.click(); } }, '−'),
      durchText,
      h('button', { class: 'knopf klein', 'aria-label': 'Nächster Durchgang, einen Halbton höher', onclick: () => { durchgang = Math.min(starts.length - 1, durchgang + 1); zeigeDurch(); spielKnopf.click(); } }, '+')) : null;
    if (starts) { durchText.style.textAlign = 'center'; zeigeDurch(); } else setzeSpielText();
    const zeileLink = s.zeile && lied.zeilen.find((x) => x.id === s.zeile) ? h('a', { class: 'chip', href: `#lied/${enc(lied.id)}/zeile/${enc(s.zeile)}`, style: { minHeight: '44px', marginTop: '12px' } }, ic('play'), 'Diese Zeile üben') : null;
    const vorspielen = nn0.length ? h('div', null, spielKnopf, durchReihe, h('div', { style: { marginTop: '10px' } }, artSeg)) : null;
    const vokalReihe = Array.isArray(s.vokale) && s.vokale.length ? h('div', { class: 'kette', style: { paddingTop: '10px' } }, s.vokale.map((v) => kugel({ vokal: v, anzeige: String(v).toUpperCase() }))) : null;
    box.replaceChildren(
      h('section', { class: 'karte' },
        h('div', { class: 'ueb-kopf' }, uebSymbol(u, true), h('div', null,
          h('p', { class: 'leise klein' }, `Schritt ${i + 1} von ${schritte.length} · ${minText(s.minuten)} Min.`),
          h('h3', { style: { fontSize: '21px' } }, s.titel || (u && u.titel) || 'Übung'))),
        vokalReihe,
        s.text ? h('p', { style: { marginTop: '12px' } }, s.text) : null, zeileLink,
        u && u.anleitung ? h('ol', { class: 'anleitung' }, u.anleitung.map((a) => h('li', null, a))) : null),
      h('section', { class: 'karte' }, uhr, zb, h('div', { style: { marginTop: '12px' } }, startKnopf)),
      vorspielen ? h('section', { class: 'karte' }, vorspielen) : null,
      h('div', { class: 'knopf-reihe' },
        i > 0 ? h('button', { class: 'knopf', onclick: () => { i--; zeigeSchritt(); window.scrollTo(0, 0); } }, ic('zurueck'), 'Zurück') : null,
        i < schritte.length - 1 ? h('button', { class: 'knopf haupt', onclick: () => { i++; zeigeSchritt(); window.scrollTo(0, 0); } }, 'Weiter', ic('weiter'))
          : h('a', { class: 'knopf haupt', href: `#lied/${enc(lied.id)}`, onclick: () => meldung('Warm-up geschafft – viel Freude beim Singen') }, ic('haken'), 'Fertig – zum Lied')));
    box.classList.remove('rein'); void box.offsetWidth; box.classList.add('ansicht', 'rein');
    box.style.padding = '0'; box.style.maxWidth = 'none';
  }
  zeigeSchritt();
  return [h('section', { class: 'held' }, h('h1', null, 'Warm-up'), h('p', null, `${Math.round(gesamt)} Minuten, passend zu „${lied.titel}“${st && st.kern ? ' und deiner Stimme' : ''}.`),
    h('div', { style: { marginTop: '14px' } }, punkteLeiste)),
  !st || !st.kern ? h('a', { class: 'karte hinweis-karte', href: '#stimme' }, h('span', { class: 'pfeil' }, ic('hinweis')), h('p', { class: 'klein' }, 'Stimmlage ermitteln für genauere Übungen.')) : null,
  box,
  h('p', { class: 'leise klein', style: { textAlign: 'center' } }, 'Bei Schmerz, Kratzen oder Heiserkeit: aufhören und Pause machen.')];
}

// ================================================================ #mitsingen/<id>
async function seiteMitsingen(id) {
  const lied = await holeLied(id);
  if (!lied) return nichtGefunden();
  setzeKopf(`Mitsingen · ${lied.titel || 'Lied'}`, `#lied/${enc(id)}`); setzeNav('start');
  const box = h('div', { class: 'mitsingen' });
  let mod = null;
  try { mod = await import('./mitsingen.js'); } catch (e) { mod = null; }
  if (mod && istFn(mod.zeige)) {
    try {
      const r = await mod.zeige(box, liedFuer(lied), { stimme: stimme(), trans: transVon(id), meldung });
      if (istFn(r)) aufraeumen.push(r); else if (r && istFn(r.stopp || r.stop)) aufraeumen.push(() => (r.stopp || r.stop)());
      return box;
    } catch (e) { console.warn(e); }
  }
  return [h('section', { class: 'held' }, h('h1', null, 'Mitsingen'), h('p', null, `Mit Instrumental zu „${lied.titel || 'deinem Lied'}“ singen.`)),
    h('div', { class: 'karte leer' }, h('p', null, 'Das Mitsingen mit Instrumental wird gerade gebaut und kommt mit der nächsten Fassung.'),
      h('p', { class: 'leise klein', style: { marginTop: '8px' } }, 'Bis dahin: Zeilen einzeln mit Vokalstimme oder Klavier üben.'),
      h('a', { class: 'knopf haupt', href: `#lied/${enc(id)}`, style: { marginTop: '14px' } }, ic('pfad'), 'Zum Lernweg'))];
}

// ================================================================ #stimme
function seiteStimme() {
  setzeKopf('Meine Stimmlage'); setzeNav('stimme');
  const box = h('div');
  const SCHRITTE = [
    { titel: 'Tiefster bequemer Ton', text: 'Sing auf „a“ oder „u“ langsam von der Mitte nach unten – nur so tief, wie es ohne Knarren geht. Den tiefsten bequemen Ton 2–3 Sekunden halten.', sek: 8 },
    { titel: 'Höchster bequemer Ton', text: 'Jetzt langsam nach oben gleiten – so hoch, wie es ohne Druck geht. Den höchsten bequemen Ton 2–3 Sekunden halten.', sek: 8 },
    { titel: 'Sirene', text: 'Auf „u“ oder „ng“ einmal von ganz unten nach ganz oben und zurück gleiten – wie eine Sirene, leicht und leise.', sek: 10 },
  ];
  let stufe = 0, stopFn = null, timer = 0;
  let spur = [];
  const stoppeAlles = () => { clearInterval(timer); if (stopFn) stopFn(); stopFn = null; };
  aufraeumen.push(stoppeAlles);

  function ergebnis(st) {
    if (st.toene && Object.keys(st.toene).length) return stimmKarte(st);
    const baender = [{ ...BAND_GANZ, lo: st.tief, hi: st.hoch, name: `Bequem ${nName(st.tief)}–${nName(st.hoch)}` }];
    if (st.kern && isFinite(st.kern[0])) baender.push({ ...BAND_KERN, lo: st.kern[0], hi: st.kern[1], name: `Kern ${nName(st.kern[0])}–${nName(st.kern[1])}` });
    return h('section', { class: 'karte' },
      h('p', { class: 'leise klein' }, st.quelle === 'profil' ? 'Aus deinem Stimmprofil' : st.quelle === 'hand' ? 'Von Hand gewählt' : 'Schätzung aus deiner Aufnahme'),
      h('h3', { style: { fontSize: '24px', margin: '2px 0 8px' } }, st.typ ? `Eher ${st.typ}` : 'Deine Lage'),
      isFinite(st.tief) ? klaviatur(baender.filter((b) => isFinite(b.lo) && isFinite(b.hi)), st.uebergaenge || []) : null,
      legende(baender.filter((b) => isFinite(b.lo)), st.uebergaenge || []),
      st.text ? h('p', { style: { marginTop: '12px' } }, st.text) : null,
      h('p', { class: 'leise klein', style: { marginTop: '8px' } }, 'Eine Schätzung, kein Urteil – die Lage ändert sich mit Übung, Tagesform und Aufwärmen.'));
  }
  function zeigeUebersicht() {
    stoppeAlles();
    const st = stimme();
    fuelle(box, 
      h('section', { class: 'held' }, h('h1', null, 'Meine Stimmlage'), h('p', null, 'Sing kurz ins Mikrofon, lade eine Gesangsaufnahme oder wähle deine Töne von Hand. Alles bleibt auf diesem Gerät.')),
      st && (isFinite(st.tief) || st.kern) ? ergebnis(st) : h('div', { class: 'karte leer' }, h('p', null, 'Noch keine Stimmlage gespeichert.')),
      h('button', { class: 'knopf haupt breit', onclick: gefuehrt }, ic('stimme'), st ? 'Neu ermitteln (singen)' : 'Jetzt singen – 3 kurze Schritte'),
      h('button', { class: 'knopf breit', style: { marginTop: '10px' }, onclick: vonHand }, ic('klavier'), 'Ton von Hand wählen (Klaviatur)'),
      h('label', { class: 'datei-feld' }, ic('datei'), h('span', null, h('b', null, 'Gesangsdatei laden'), h('br'), h('span', { class: 'leise klein' }, 'WAV, MP3, M4A – am besten nur Gesang')),
        h('input', { type: 'file', accept: 'audio/*,.wav,.mp3,.m4a,.aif,.aiff,.flac', onchange: (e) => e.target.files[0] && ausDatei(e.target.files[0]) })),
      ausLiedernKarte(),
      st ? h('button', { class: 'knopf klein', onclick: () => { speicher.loescheStimme(); meldung('Stimmlage gelöscht'); zeigeUebersicht(); } }, ic('loeschen'), 'Gespeicherte Stimmlage löschen') : null);
  }
  // „Aus meinen Liedern ermitteln“: mehrere eigene Gesangsdateien oder gespeicherte Lieder mit Audio
  function ausLiedernKarte() {
    const pool = speicher.hole('stimmAnalysen', []) || [];
    const liederBox = h('div', { class: 'chips', style: { marginTop: '8px' } });
    const karte = h('section', { class: 'karte aus-liedern' },
      h('h3', null, 'Aus meinen Liedern ermitteln'),
      h('p', { class: 'leise', style: { margin: '4px 0 10px' } }, 'Unsicher beim Test? Deine Lieder zeigen, wo du wirklich viel, lange und sauber singst – und wo du in Misch- oder Kopfstimme wechselst. Mehrere Aufnahmen von verschiedenen Tagen werden zusammengeführt.'),
      h('label', { class: 'datei-feld' }, ic('datei'), h('span', null, h('b', null, 'Gesangsdateien wählen (mehrere)'), h('br'), h('span', { class: 'leise klein' }, 'am besten nur Gesang, ohne Instrumente')),
        h('input', { type: 'file', multiple: true, 'data-aus-liedern': '1', accept: 'audio/*,.wav,.mp3,.m4a,.aif,.aiff,.flac', onchange: (e) => e.target.files.length && ausLiedern([...e.target.files].map((f) => ({ datei: f, name: f.name }))) })),
      liederBox,
      pool.length ? h('div', { class: 'aufnahmen-liste' },
        h('p', { class: 'klein leise', style: { marginTop: '12px' } }, `Schon ausgewertet: ${pool.length === 1 ? '1 Aufnahme' : `${pool.length} Aufnahmen`}`),
        h('ul', null, pool.map((a, i) => h('li', null, h('span', null, kurz(a.name || 'Aufnahme', 34), h('span', { class: 'leise klein' }, a.datum ? ` · ${new Date(a.datum).toLocaleDateString('de-DE')}` : '')),
          h('button', { class: 'knopf klein', 'aria-label': `${a.name || 'Aufnahme'} entfernen`, onclick: () => { const p = (speicher.hole('stimmAnalysen', []) || []).filter((_, k) => k !== i); speicher.merke('stimmAnalysen', p); neuBerechnen(p); } }, ic('loeschen'))))),
        h('button', { class: 'knopf breit', style: { marginTop: '8px' }, onclick: () => neuBerechnen(speicher.hole('stimmAnalysen', []) || []) }, ic('schleife'), 'Stimmprofil aus allen neu berechnen')) : null);
    // gespeicherte eigene Lieder mit Audio anbieten
    speicher.lieder().then(async (ls) => {
      for (const l of ls) {
        const blob = await speicher.ladeAudio(l.id).catch(() => null);
        if (!blob || !karte.isConnected && liederBox.childElementCount > 20) continue;
        liederBox.append(h('button', { class: 'chip', onclick: () => ausLiedern([{ datei: blob, name: l.titel || 'Lied', liedId: l.id }]) }, ic('play'), `„${kurz(l.titel || 'Lied', 18)}“ auswerten`));
      }
    }).catch(() => {});
    return karte;
  }
  async function neuBerechnen(pool) {
    if (!pool.length) { meldung('Keine Aufnahmen mehr – das bisherige Profil bleibt'); zeigeUebersicht(); return; }
    try { const sa = await ladeSA(); speichereLiederProfil(sa.stimmlageAusLiedern(pool)); }
    catch (e) { meldung('Auswertung nicht möglich: ' + (e && e.message || e), 5000); }
    zeigeUebersicht();
  }
  function speichereLiederProfil(p) {
    if (!p || !isFinite(p.tief)) { meldung(p && p.text || 'Zu wenige klare Töne in den Aufnahmen', 5000); return; }
    speicher.speichereStimme(p);
    meldung('Dein Stimmprofil aus deinen Liedern ist gespeichert – Eignung und Übungen nutzen es jetzt');
  }
  async function ausLiedern(liste) {
    stoppeAlles();
    const stand = h('p', { style: { marginTop: '14px' } }, 'Aufnahme wird ausgewertet …');
    const balkenI = h('i'), balken = h('div', { class: 'zeit-balken', 'aria-hidden': 'true' }, balkenI);
    fuelle(box, h('div', { class: 'karte leer' }, h('div', { class: 'laden-kugeln', style: { justifyContent: 'center' } }, h('span'), h('span'), h('span')), stand, balken,
      h('p', { class: 'leise klein' }, 'Tonhöhe, Sauberkeit und Register je Ton – alles auf diesem Gerät.')));
    try {
      const sa = await ladeSA();
      for (let i = 0; i < liste.length; i++) {
        const { datei, name, liedId } = liste[i];
        stand.textContent = liste.length > 1 ? `Aufnahme ${i + 1} von ${liste.length}: ${kurz(name, 28)} …` : `${kurz(name, 34)} wird ausgewertet …`;
        const a = await analysiereDatei(datei, name, (p) => { balkenI.style.transform = `scaleX(${Math.max(0, Math.min(1, (i + p / 100) / liste.length))})`; });
        if (liedId) { const l = await holeLied(liedId); if (l) merkeLiedHoehe(liedId, sa.liedHoehe(l, a), sa); }
      }
      speichereLiederProfil(sa.stimmlageAusLiedern(speicher.hole('stimmAnalysen', []) || []));
    } catch (e) { console.warn(e); meldung('Datei ließ sich nicht auswerten: ' + (e && e.message || e), 5000); }
    zeigeUebersicht();
  }
  const typVon = (lo, hi) => { const m = (lo + hi) / 2; return m < 51 ? 'Bass' : m < 55.5 ? 'Bariton' : m < 60 ? 'Tenor' : m < 64 ? 'Alt' : m < 68 ? 'Mezzosopran' : 'Sopran'; };
  // Ersatz, falls stimmlage() aus den Live-Meldungen nichts Sicheres findet: Quantile der klar erkannten Töne
  function ausMeldungen(sp) {
    const ms = sp.filter((e) => e.hz > 0 && e.sicher >= 0.5).map((e) => 69 + 12 * Math.log2(e.hz / 440)).sort((a, b) => a - b);
    if (ms.length < 15) return null;
    const q = (p) => Math.round(ms[Math.min(ms.length - 1, Math.floor(p * (ms.length - 1)))]);
    const tief = q(0.04), hoch = q(0.96), kern = [q(0.2), q(0.8)], typ = typVon(kern[0], kern[1]);
    return { tief, hoch, kern, typ: `${typ} (Schätzung)`, sicherheit: 0.3,
      text: `Schätzung aus ${Math.round(ms.length / 30)} s klar erkannten Tönen: sicher ${nName(tief)}–${nName(hoch)}, am wohlsten ${nName(kern[0])}–${nName(kern[1])}. Das passt am ehesten zu ${typ}.` };
  }
  function auswerten(sp) {
    let st = istFn(M.ton.stimmlage) ? versuch(() => M.ton.stimmlage(sp), null) : null;
    if (!st || !isFinite(st.tief)) st = ausMeldungen(sp) || st;
    fertig(st);
  }
  function fertig(st, quelle = 'aufnahme') {
    if (!st || !isFinite(st.tief)) {
      fuelle(box, h('div', { class: 'karte leer' }, h('p', null, (st && st.text) || 'Es wurden zu wenige klare Töne erkannt. Bitte noch einmal – etwas lauter, näher am Mikrofon, Töne kurz halten.')),
        h('button', { class: 'knopf haupt breit', onclick: gefuehrt }, 'Noch einmal singen'), h('button', { class: 'knopf breit', style: { marginTop: '10px' }, onclick: vonHand }, ic('klavier'), 'Ton von Hand wählen'),
        h('button', { class: 'knopf breit', style: { marginTop: '10px' }, onclick: zeigeUebersicht }, 'Zurück'));
      return;
    }
    const alt = stimme();
    const neu = { tief: st.tief, hoch: st.hoch, kern: st.kern, typ: st.typ, sicherheit: st.sicherheit, text: st.text, uebergaenge: st.uebergaenge || (alt && alt.uebergaenge) || [], quelle, datum: Date.now() };
    speicher.speichereStimme(neu);
    meldung('Deine Stimmlage ist gespeichert – Übungen und Eignung nutzen sie jetzt');
    zeigeUebersicht();
  }
  async function ausDatei(datei) {
    fuelle(box, h('div', { class: 'karte leer' }, h('div', { class: 'laden-kugeln', style: { justifyContent: 'center' } }, h('span'), h('span'), h('span')), h('p', { style: { marginTop: '14px' } }, 'Aufnahme wird ausgewertet …')));
    try {
      const { x, sr } = await ladeDatei(datei);
      const r = await imHintergrund('stimmlage', x, sr, {});
      fertig(r && r.stimme ? r.stimme : r);
    } catch (e) { meldung('Datei ließ sich nicht lesen: ' + (e && e.message || e), 5000); zeigeUebersicht(); }
  }
  function gefuehrt() { stoppeAlles(); stufe = 0; spur = []; zeigeStufe(); }
  function zeigeStufe() {
    const s = SCHRITTE[stufe];
    const blase = h('div', { class: 'ton-blase' }, '–');
    const pegelBalken = h('i'); const pegel = h('div', { class: 'zeit-balken', 'aria-hidden': 'true' }, pegelBalken);
    const bisher = h('p', { class: 'leise klein', style: { marginTop: '8px' } }, '');
    const ring = h('div', { class: 'mic-ring' }, h('span', { class: 'welle' }), h('span', { class: 'welle' }), h('button', { class: 'rund-knopf', 'aria-label': 'Aufnahme starten', onclick: () => los() }, ic('stimme')));
    const info = h('p', { class: 'leise' }, 'Tippe auf das Mikrofon, wenn du bereit bist.');
    const leiste = h('div', { class: 'stufen-leiste' }, SCHRITTE.map((x, k) => h('div', { class: k === stufe ? 'an' : k < stufe ? 'fertig' : '' }, h('b', null, k < stufe ? '✓' : String(k + 1)), x.titel)));
    fuelle(box, h('section', { class: 'karte' }, leiste),
      h('section', { class: 'karte mic-buehne' }, h('h3', { style: { fontSize: '22px' } }, s.titel), h('p', null, s.text), ring, blase, pegel, bisher, info),
      h('div', { class: 'knopf-reihe' }, h('button', { class: 'knopf', onclick: () => { stoppeAlles(); weiter(); } }, stufe < SCHRITTE.length - 1 ? 'Schritt überspringen' : 'Auswerten'),
        h('button', { class: 'knopf', onclick: zeigeUebersicht }, 'Abbrechen')));
    const klar = () => spur.filter((e) => e.hz > 0).map((e) => 69 + 12 * Math.log2(e.hz / 440));
    async function los() {
      if (stopFn) return;
      info.textContent = 'Mikrofon wird gestartet …';
      try {
        stopFn = await starteMikro((e) => {
          if (!e) return;
          spur.push({ hz: e.hz > 0 ? e.hz : 0, sicher: typeof e.sicher === 'number' ? e.sicher : e.hz > 0 ? 1 : 0, pegel: isFinite(e.pegel) ? e.pegel : -100 });
          const m = tonAusEreignis(e);
          blase.textContent = m == null ? '…' : nName(m);
          blase.classList.toggle('an', m != null);
          pegelBalken.style.transform = `scaleX(${Math.max(0, Math.min(1, ((isFinite(e.pegel) ? e.pegel : -100) + 70) / 60))})`;
          if (m != null && spur.length % 6 === 0) { const k = klar(); if (k.length > 5) bisher.textContent = `Erkannt bisher: ${nName(Math.min(...k))} bis ${nName(Math.max(...k))}`; }
        }, (err) => { info.textContent = String(err && err.message || err); });
      } catch (err) { info.textContent = String(err && err.message || err); meldung(String(err && err.message || err), 6000); return; }
      ring.classList.add('aktiv');
      let r = s.sek; info.textContent = `Noch ${r} s …`;
      timer = setInterval(() => {
        if (document.visibilityState === 'hidden') return; // unterbrochen: die Sekunden laufen erst weiter, wenn du zurück bist
        r--; info.textContent = r > 0 ? `Noch ${r} s …` : 'Danke!';
        if (r <= 0) { stoppeAlles(); ring.classList.remove('aktiv'); setTimeout(weiter, 500); }
      }, 1000);
    }
  }
  function weiter() {
    if (stufe < SCHRITTE.length - 1) { stufe++; zeigeStufe(); return; }
    auswerten(spur);
  }
  // Ausweg ohne Mikrofon: tiefsten und höchsten bequemen Ton auf der Klaviatur antippen
  function vonHand() {
    stoppeAlles();
    const alt = stimme();
    const wahl = { tief: alt && isFinite(alt.tief) ? alt.tief : null, hoch: alt && isFinite(alt.hoch) ? alt.hoch : null };
    let ziel = 'tief';
    const anzeige = h('p', { class: 'hand-anzeige' });
    const tasten = h('div', { class: 'hand-tasten' });
    const zielSeg = h('div', { class: 'segment', role: 'group' });
    const speichern = h('button', { class: 'knopf haupt breit', style: { marginTop: '12px' }, onclick: () => {
      const lo = Math.min(wahl.tief, wahl.hoch), hi = Math.max(wahl.tief, wahl.hoch);
      const kern = hi - lo >= 8 ? [lo + 2, hi - 2] : [lo, hi], typ = typVon(kern[0], kern[1]);
      fertig({ tief: lo, hoch: hi, kern, typ: `${typ} (Schätzung)`, sicherheit: 0.2, text: `Von Hand gewählt: bequem ${nName(lo)}–${nName(hi)}, Kernbereich angenommen ${nName(kern[0])}–${nName(kern[1])}. Das passt am ehesten zu ${typ} – eine grobe Schätzung; mit dem Mikrofon wird sie genauer.` }, 'hand');
    } }, ic('haken'), 'Diese Lage speichern');
    const male = () => {
      anzeige.textContent = `Tiefster: ${wahl.tief != null ? nName(wahl.tief) : '–'}   ·   Höchster: ${wahl.hoch != null ? nName(wahl.hoch) : '–'}`;
      tasten.querySelectorAll('button').forEach((b) => { const m = Number(b.dataset.m); b.classList.toggle('an', m === wahl.tief || m === wahl.hoch); b.classList.toggle('drin', wahl.tief != null && wahl.hoch != null && m > Math.min(wahl.tief, wahl.hoch) && m < Math.max(wahl.tief, wahl.hoch)); });
      zielSeg.querySelectorAll('button').forEach((b) => { const an = b.dataset.z === ziel; b.classList.toggle('an', an); b.setAttribute('aria-pressed', String(an)); });
      speichern.disabled = !(wahl.tief != null && wahl.hoch != null && wahl.tief !== wahl.hoch);
    };
    for (const [z, t] of [['tief', 'Tiefsten wählen'], ['hoch', 'Höchsten wählen']]) zielSeg.append(h('button', { 'data-z': z, onclick: () => { ziel = z; male(); } }, t));
    for (let m = 38; m <= 76; m++) {
      const schwarz = [1, 3, 6, 8, 10].includes(m % 12);
      tasten.append(h('button', { class: `hand-taste ${schwarz ? 'schwarz' : ''}`, 'data-m': String(m), 'aria-label': nName(m), onclick: () => {
        stoppeKlang(); spieleFolge([{ t: 0, dauer: 0.9, midi: m, vokal: 'a' }], { art: 'klavier' });
        wahl[ziel] = m; if (ziel === 'tief') ziel = 'hoch'; male();
      } }, nName(m)));
    }
    fuelle(box, 
      h('section', { class: 'held' }, h('h1', null, 'Ton von Hand wählen'), h('p', null, 'Tippe eine Taste: sie klingt. Sing sie nach – geht sie bequem? Dann ist sie dein tiefster bzw. höchster Ton.')),
      h('section', { class: 'karte' }, zielSeg, anzeige, tasten, speichern),
      h('button', { class: 'knopf breit', onclick: zeigeUebersicht }, ic('zurueck'), 'Zurück'));
    male();
    const start = tasten.querySelector(`[data-m="${wahl.tief != null ? wahl.tief : 45}"]`);
    if (start) setTimeout(() => { try { tasten.scrollLeft = start.offsetLeft - 20; } catch (e) { /* egal */ } }, 50);
  }
  zeigeUebersicht();
  return box;
}

// ================================================================ #neu
function seiteNeu() {
  setzeKopf('Lied hinzufügen', '#start'); setzeNav('start');
  let datei = null, dateiInst = null, dateiMix = null, spracheWahl = '', audioModus = 'text';
  const titel = h('input', { type: 'text', id: 'f-titel', placeholder: 'z. B. Mein Lied', autocomplete: 'off', maxlength: '80' });
  const text = h('textarea', { id: 'f-text', placeholder: 'Liedtext hier einfügen – eine Zeile pro Gesangszeile.\nLeerzeile = neuer Teil, [Refrain] = Name des Teils.' });
  const sprachChip = h('span', { class: 'chip warm' }, 'Sprache: –');
  const vorschau = h('div', { class: 'kette', style: { justifyContent: 'flex-start', gap: '10px 6px' } });
  const vorschauText = h('p', { class: 'vokal-text', style: { textAlign: 'left' } });
  const dateiName = h('span', { class: 'leise klein' }, 'Nur deine Stimme (a cappella) – daraus werden die Noten.');
  const instName = h('span', { class: 'leise klein' }, 'Optional – die Begleitung ohne Gesang, fürs Mitsingen.');
  const mixName = h('span', { class: 'leise klein' }, 'Ein fertiges Lied mit Gesang und Instrumenten.');
  const bpmFeld = h('input', { type: 'number', id: 'f-bpm', inputmode: 'numeric', min: '40', max: '220', placeholder: 'z. B. 120', style: { maxWidth: '140px' } });
  let vt = 0;
  const aktualisiere = () => {
    clearTimeout(vt);
    vt = setTimeout(() => {
      const zeilen = text.value.split('\n').map((x) => x.trim()).filter((x) => x && !/^\[.*\]$/.test(x));
      const sp = spracheWahl || spracheVon(zeilen.join(' '));
      sprachChip.textContent = `Sprache: ${sp === 'de' ? 'Deutsch' : 'Englisch'}${spracheWahl ? '' : ' (erkannt)'}`;
      const erste = zeilen[0] || '';
      const P = erste ? silbenVon(erste, sp) : [];
      vorschau.replaceChildren(...P.slice(0, 14).map((s) => kugel(s, 'mini')));
      vorschauText.textContent = P.length ? kettenText(P) : 'Hier erscheint die Vokal-Kette deiner ersten Zeile.';
    }, 200);
  };
  text.addEventListener('input', aktualisiere);
  const sprachWahl = h('select', { 'aria-label': 'Sprache', onchange: (e) => { spracheWahl = e.target.value; aktualisiere(); } },
    h('option', { value: '' }, 'automatisch'), h('option', { value: 'en' }, 'Englisch'), h('option', { value: 'de' }, 'Deutsch'));
  const status = h('p', { class: 'leise', style: { textAlign: 'center' } });
  const speichernKnopf = h('button', { class: 'knopf haupt breit', onclick: speichern }, ic('haken'), 'Speichern');

  async function speichern() {
    const roh = text.value.replace(/\r/g, '');
    if (!roh.trim()) { meldung('Bitte zuerst den Liedtext einfügen'); text.focus(); return; }
    speichernKnopf.disabled = true;
    try {
      const id = 'eigen-' + Date.now().toString(36);
      const teile = [], zeilen = [];
      let teil = null, nr = 0;
      const neuerTeil = (name) => { nr++; teil = { id: 't' + nr, name: name || `Teil ${nr}` }; teile.push(teil); };
      for (const zeile of roh.split('\n')) {
        const t = zeile.trim();
        const kopfM = t.match(/^\[(.+)\]$/);
        if (kopfM) { neuerTeil(kopfM[1].trim()); continue; }
        if (!t) { if (teil && zeilen.some((z) => z.teil === teil.id)) teil = null; continue; }
        if (!teil) neuerTeil();
        zeilen.push({ id: `${teil.id}-${zeilen.filter((z) => z.teil === teil.id).length + 1}`, teil: teil.id, text: t });
      }
      const sp = spracheWahl || spracheVon(zeilen.map((z) => z.text).join(' '));
      for (const z of zeilen) { z.sprache = sp; z.silben = silbenVon(z.text, sp).map((s) => ({ text: s.text || '' })); }
      let noten = null, umfang = null, audioArt = null;
      if (audioModus === 'getrennt' && datei) {
        status.textContent = 'Melodie wird aus deiner Gesangsspur gelesen … (kann etwas dauern)';
        try {
          const { x, sr } = await ladeDatei(datei);
          const r = await imHintergrund('melodie', x, sr, {});
          noten = Array.isArray(r) ? r.filter((n) => isFinite(n.midi) && n.midi > 0) : null;
          await speicher.speichereAudio(id, datei); audioArt = 'getrennt';
          if (dateiInst) await speicher.speichereAudio(id + '#instrumental', dateiInst);
        } catch (e) { console.warn(e); meldung('Audio ließ sich nicht auswerten – das Lied wird ohne Melodie gespeichert', 4500); }
      } else if (audioModus === 'mix' && dateiMix) {
        status.textContent = 'Stimme wird mit dem Mitte-Trick angenähert und die Melodie gelesen … (kann eine Weile dauern)';
        try {
          const { kanaele, sr } = await ladeStereo(dateiMix);
          const vf = await import('./vokalfilter.js');
          const r0 = await vf.imHintergrund(kanaele.length > 1 ? kanaele : kanaele[0], sr, { trennen: kanaele.length > 1 });
          const r = await imHintergrund('melodie', r0.y, sr, {});
          noten = Array.isArray(r) ? r.filter((n) => isFinite(n.midi) && n.midi > 0) : null;
          await speicher.speichereAudio(id, dateiMix); audioArt = 'mix';
          if (kanaele.length < 2) meldung('Die Datei ist mono – der Mitte-Trick braucht Stereo, die Noten sind deshalb unsicher', 5000);
        } catch (e) { console.warn(e); meldung('Die Aufnahme ließ sich nicht auswerten – das Lied wird ohne Melodie gespeichert', 4500); }
      }
      if (noten && noten.length) {
        verteileSilben(zeilen, noten);
        for (const z of zeilen) { const ss = z.silben.filter((s) => isFinite(s.t)); if (ss.length) { z.start = ss[0].t; z.ende = ss[ss.length - 1].t + ss[ss.length - 1].dauer; } }
        const ms = noten.map((n) => Math.round(n.midi)).sort((a, b) => a - b);
        const q = (p) => ms[Math.min(ms.length - 1, Math.max(0, Math.round(p * (ms.length - 1))))];
        // seltene Ausreißer (Erkennungsfehler) nicht als Umfang zählen
        umfang = { tief: q(0.02), hoch: q(0.98) };
      }
      const bpmWert = Number(bpmFeld.value);
      const lied = { id, titel: titel.value.trim() || 'Mein Lied', kuenstler: 'eigenes Lied', sprache: sp, teile, zeilen, umfang: umfang || null, erstellt: Date.now(),
        mitAudio: !!audioArt, audioArt, bpm: isFinite(bpmWert) && bpmWert >= 40 && bpmWert <= 220 ? Math.round(bpmWert) : null };
      const dauerhaft = await speicher.speichereLied(lied);
      liedCache.delete(id); frisch = id;
      meldung(dauerhaft ? 'Gespeichert – hier ist die Eignung für deine Stimme' : 'Gespeichert bis zum Neuladen (Speicher hier nicht verfügbar)', 3500);
      location.hash = `#lied/${enc(id)}`;
    } finally { speichernKnopf.disabled = false; status.textContent = ''; }
  }
  function audioKarte() {
    const feld = (titelText, info, onwahl) => h('label', { class: 'datei-feld', style: { marginTop: '10px' } }, ic('datei'), h('span', null, h('b', null, titelText), h('br'), info),
      h('input', { type: 'file', accept: 'audio/*,.wav,.mp3,.m4a,.aif,.aiff,.flac', onchange: (e) => onwahl(e.target.files[0] || null) }));
    const teilA = h('div', null,
      feld('Gesangsspur', dateiName, (f) => { datei = f; dateiName.textContent = f ? f.name : 'Keine Datei'; }),
      feld('Instrumental (optional)', instName, (f) => { dateiInst = f; instName.textContent = f ? f.name : 'Keine Datei'; }));
    const teilB = h('div', null, feld('Fertiges Lied', mixName, (f) => { dateiMix = f; mixName.textContent = f ? f.name : 'Keine Datei'; }),
      h('p', { class: 'sk-hinweis klein' }, ic('hinweis'), h('span', null, 'Ehrlich gesagt: Echte Stimmtrennung braucht große KI-Modelle, die im Browser auf dem iPhone nicht zuverlässig laufen. Hier wird angenähert: Was in beiden Stereo-Kanälen gleich klingt (meist der Gesang), wird hervorgehoben, dazu ein Stimmfilter. Bass, Schlagzeug und Hall bleiben teilweise – die Noten können daneben liegen.')));
    const wahlen = [['text', 'Nur Text', 'Vokal-Übungen ohne Melodie.'], ['getrennt', 'Gesang und Instrumental getrennt', 'Beste Qualität: genaue Noten, Vorsingen mit deiner Stimme, Mitsingen mit dem Instrumental.'], ['mix', 'Fertig gemischtes Lied', 'Näherung mit dem Mitte-Trick – klappt bei klar abgemischtem Gesang am besten.']];
    const box = h('div', { class: 'laden-wahl', role: 'radiogroup', 'aria-label': 'Audio zum Lied' });
    const zeigeTeile = () => { teilA.hidden = audioModus !== 'getrennt'; teilB.hidden = audioModus !== 'mix'; box.querySelectorAll('label.wahl').forEach((l) => l.classList.toggle('an', l.dataset.w === audioModus)); };
    for (const [w, t, info] of wahlen) box.append(h('label', { class: 'wahl', 'data-w': w }, h('input', { type: 'radio', name: 'audio-modus', value: w, checked: w === audioModus, onchange: () => { audioModus = w; zeigeTeile(); } }), h('span', null, h('b', null, t), h('br'), h('span', { class: 'leise klein' }, info))));
    zeigeTeile();
    return h('section', { class: 'karte' }, h('h3', null, 'Audio dazu'), h('p', { class: 'leise klein', style: { margin: '4px 0 10px' } }, 'Die Dateien bleiben auf diesem Gerät. Es wird nichts hochgeladen.'), box, teilA, teilB,
      h('div', { class: 'feld', style: { marginTop: '14px' } }, h('label', { for: 'f-bpm' }, 'Tempo in BPM (optional – für Klick und Takt)'), bpmFeld));
  }
  aktualisiere();
  return [h('section', { class: 'held' }, h('h1', null, 'Lied hinzufügen'), h('p', null, 'Text einfügen – der Trainer macht daraus Vokal-Ketten, Übergänge und einen Lernweg.')),
    h('section', { class: 'karte' },
      h('div', { class: 'feld' }, h('label', { for: 'f-titel' }, 'Titel'), titel),
      h('div', { class: 'feld' }, h('label', { for: 'f-text' }, 'Liedtext'), text),
      h('div', { class: 'feld', style: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: '10px' } }, sprachChip, sprachWahl)),
    h('section', { class: 'karte' }, h('h3', null, 'Vorschau: erste Zeile'), vorschau, vorschauText),
    audioKarte(),
    speichernKnopf, status,
    h('p', { class: 'leise klein', style: { textAlign: 'center' } }, 'Text und Audio bleiben auf diesem Gerät. Es wird nichts gesendet.')];
}

/** Silben auf erkannte Noten: Noten nach Pausen in Phrasen = Zeilen teilen, in jeder Zeile die Silben gleichmäßig verteilen. */
function verteileSilben(zeilen, noten0) {
  const noten = noten0.slice().sort((a, b) => a.t - b.t).map((n) => ({ t: n.t, dauer: Math.max(0.05, n.dauer || 0.3), midi: n.midi }));
  const Z = zeilen.length; if (!Z || !noten.length) return;
  const luecke = (a, b) => b.t - (a.t + a.dauer);
  let phr = [[noten[0]]];
  for (let i = 1; i < noten.length; i++) { if (luecke(noten[i - 1], noten[i]) > 0.3) phr.push([noten[i]]); else phr[phr.length - 1].push(noten[i]); }
  while (phr.length > Z) { // zu viele Phrasen: die mit der kleinsten Pause zusammenlegen
    let bi = 1, bl = Infinity;
    for (let i = 1; i < phr.length; i++) { const l = luecke(phr[i - 1][phr[i - 1].length - 1], phr[i][0]); if (l < bl) { bl = l; bi = i; } }
    phr.splice(bi - 1, 2, phr[bi - 1].concat(phr[bi]));
  }
  while (phr.length < Z) { // zu wenige: an der größten Pause innerhalb einer Phrase teilen
    let pi = -1, best = -Infinity, at = -1;
    phr.forEach((p, i) => { for (let k = 1; k < p.length; k++) { const l = luecke(p[k - 1], p[k]) + 0.0005 * p.length; if (l > best) { best = l; pi = i; at = k; } } });
    if (pi < 0) break;
    phr.splice(pi, 1, phr[pi].slice(0, at), phr[pi].slice(at));
  }
  zeilen.forEach((z, zi) => {
    const N = phr[Math.min(zi, phr.length - 1)], S = z.silben.length;
    if (!S || !N || !N.length) return;
    if (N.length >= S) {
      z.silben.forEach((s, k) => {
        const a = Math.floor((k * N.length) / S), b = Math.max(a + 1, Math.floor(((k + 1) * N.length) / S)), g = N.slice(a, b);
        const lang = g.reduce((x, y) => (y.dauer > x.dauer ? y : x)), e = g[g.length - 1];
        s.t = g[0].t; s.dauer = Math.max(0.15, e.t + e.dauer - g[0].t); s.midi = Math.round(lang.midi);
        if (g.length > 1) s.noten = g.map((n) => ({ t: n.t, dauer: n.dauer, midi: Math.round(n.midi) }));
      });
    } else {
      const ni = (k) => Math.min(N.length - 1, Math.floor((k * N.length) / S));
      z.silben.forEach((s, k) => {
        const n = N[ni(k)], gruppe = z.silben.filter((_, j) => ni(j) === ni(k)), p = gruppe.indexOf(s);
        s.dauer = Math.max(0.12, n.dauer / gruppe.length); s.t = n.t + (p * n.dauer) / gruppe.length; s.midi = Math.round(n.midi);
      });
    }
  });
}

// ================================================================ #uebungen
function seiteUebungen() {
  setzeKopf('Übungen'); setzeNav('uebungen');
  const liste = bibliothek(), st = stimme();
  if (!liste.length) return h('div', { class: 'karte leer' }, h('p', null, 'Die Übungs-Bibliothek wird gerade vorbereitet.'));
  const NAMEN = { hoehe: 'Höhe', tiefe: 'Tiefe', uebergang: 'Übergang', diphthong: 'Diphthonge', atem: 'Atem', rhythmus: 'Rhythmus', lockerung: 'Lockerung', sovt: 'Halb-geschlossen (SOVT)', vokale: 'Vokale', resonanz: 'Resonanz', text: 'Text', konsonanten: 'Konsonanten' };
  const alleSw = [...new Set(liste.flatMap((u) => u.stichworte || []))];
  let filter = speicher.hole('uebFilter', '') || '';
  const karten = h('div');
  const chips = h('div', { class: 'chips', style: { overflowX: 'auto', flexWrap: 'nowrap', paddingBottom: '4px' } });
  function male() {
    chips.replaceChildren(...[''].concat(alleSw).map((sw) => h('button', { class: `chip ${filter === sw ? 'an' : ''}`, style: { flex: 'none' }, onclick: () => { filter = sw; speicher.merke('uebFilter', sw); male(); } }, sw ? (NAMEN[sw] || sw) : 'Alle')));
    const sicht = liste.filter((u) => !filter || (u.stichworte || []).includes(filter));
    const karte = (u) => { const d = uebungsDetails(u); d.querySelector('.ueb-inhalt').append((u.stichworte || []).length ? h('div', { class: 'chips', style: { marginTop: '10px' } }, u.stichworte.map((s) => h('span', { class: 'chip' }, NAMEN[s] || s))) : ''); return d; };
    const zuerst = sicht.filter((u) => u.fuerDich), rest = sicht.filter((u) => !u.fuerDich);
    karten.replaceChildren(
      zuerst.length ? h('h2', null, 'Für deine Stimme zuerst') : null,
      zuerst.length ? h('p', { class: 'leise klein', style: { marginTop: '-4px' } }, `Passend zu deinem Kernbereich ${nName(st.kern[0])}–${nName(st.kern[1])}${(st.uebergaenge || []).length ? ` und deinem Übergang um ${st.uebergaenge.map((m) => nName(m)).join(', ')}` : ''}. Startton jeweils aus deinem Profil.`) : null,
      ...zuerst.map(karte), zuerst.length && rest.length ? h('h2', null, 'Alle weiteren') : null, ...rest.map(karte));
  }
  male();
  return [h('section', { class: 'held' }, h('h1', null, 'Übungen'), h('p', null, `${liste.length} bewährte Übungen – tippe eine an und übe sie im Takt, mit Vorsingen und Rückmeldung.`)),
    st && st.kern ? null : h('a', { class: 'karte hinweis-karte', href: '#stimme' }, h('span', { class: 'pfeil' }, ic('hinweis')), h('p', { class: 'klein' }, 'Stimmlage ermitteln – dann sortiert sich die Bibliothek nach deiner Stimme und jede Übung bekommt deinen Startton.')),
    chips, karten];
}

// ================================================================ #einsingen/<id> – geführte Einheit „Heute einsingen“
const SICHER_TEXT = 'Bei Kratzen, Schmerz oder Heiserkeit: aufhören und Pause machen. Die Übungen ersetzen keinen Gesangsunterricht.';
async function seiteEinsingen(id) {
  setzeNav('einsingen');
  const lied0 = (await holeLied(id || speicher.hole('letztesLied', 'the-wall'))) || (await holeLied('the-wall'));
  const lied = lied0 ? liedFuer(lied0) : null;
  setzeKopf('Heute einsingen', lied0 && id ? `#lied/${enc(lied0.id)}` : '#start');
  const T = await ladeTrainer();
  const st = stimme();
  const plaene = T.p.einheitPlan(lied, st);
  if (!plaene.length) return h('div', { class: 'karte leer' }, h('p', null, 'Die Übungen ließen sich gerade nicht vorbereiten.'));
  const n = plaene.length;
  const erg = new Array(n).fill(undefined);
  let idx = 0, teil = 0, sp = null, gespeichert = false;
  // Stand der Einheit merken (Schritt + Ergebnisse): lädt das iPhone die Seite nach einer Unterbrechung neu,
  // geht es beim selben Schritt weiter statt bei 1. Gilt am selben Tag bis zu 3 Stunden.
  const SCHLUESSEL = plaene.map((p) => p.key).join(',') + '|' + (lied0 ? lied0.id : '');
  const kompakt = (e) => (e ? { gesamt: e.gesamt, gueltig: !!e.gueltig, teile: e.teile, tipp: e.tipp, atem: e.atem, bewegung: e.bewegung } : null);
  const standMerken = () => speicher.merke('einheitStand', { s: SCHLUESSEL, idx, fertig: erg.map((x) => x !== undefined), werte: erg.map(kompakt), zeit: Date.now() });
  const altStand = speicher.hole('einheitStand', null);
  if (altStand && altStand.s === SCHLUESSEL && Date.now() - (altStand.zeit || 0) < 3 * 36e5 && tagSchluessel(altStand.zeit) === tagSchluessel(Date.now())
    && ((altStand.fertig || []).some(Boolean) || altStand.idx > 0) && altStand.idx >= 0 && altStand.idx < n) {
    idx = altStand.idx;
    altStand.fertig.forEach((f, k) => { if (f && k < n) erg[k] = (altStand.werte || [])[k] || null; });
    setTimeout(() => meldung(`Weiter bei Schritt ${idx + 1} von ${n} – deine Ergebnisse sind noch da`), 400);
  }
  const ringEl = T.t.ring(0, { text: 'warm' });
  const kopf = h('section', { class: 'held eh-held' });
  const box = h('div');
  const fuss = h('div', { class: 'eh-fuss' });
  aufraeumen.push(() => { if (sp) sp.stopp(); T.t.beendeSitzung(); });
  const fertigAnzahl = () => erg.filter((x) => x !== undefined).length;
  const warm = () => Math.min(1, (fertigAnzahl() + teil) / n);
  const schnitt = () => { const w = erg.filter((e) => e && e.gueltig).map((e) => e.gesamt); return w.length ? Math.round(w.reduce((a, b) => a + b, 0) / w.length) : null; };
  const punkte = () => h('div', { class: 'eh-punkte', 'aria-hidden': 'true' }, plaene.map((_, k) => h('i', { class: k === idx ? 'an' : erg[k] !== undefined ? 'fertig' : '' })));
  function kopfZeigen() {
    const p = plaene[idx];
    fuelle(kopf, h('div', null,
      h('span', { class: 'eh-schritt' }, `Schritt ${idx + 1} / ${n}`),
      h('h1', null, p.titel),
      h('p', { class: 'eh-ertrag' }, h('b', null, 'Bringt dir: '), p.ertrag),
      h('p', { class: 'eh-kurz' }, p.kurz), punkte()), ringEl);
    ringEl.setze(warm());
  }
  function zeigeSchritt() {
    if (sp) sp.stopp();
    teil = 0; kopf.classList.remove('eh-ende');
    const p = plaene[idx];
    kopfZeigen();
    box.replaceChildren();
    sp = T.t.spieler(box, p, {
      tonart: lied && lied.tonart, meldung,
      weiterText: idx < n - 1 ? `Weiter zu ${idx + 2}/${n}` : 'Zum Abschluss', onWeiter: weiter,
      onDurchgang: (k, m) => { teil = (k / m) * 0.99; ringEl.setze(warm()); },
      onFertig: (e) => {
        erg[idx] = e || null; teil = 0; kopfZeigen(); standMerken();
        merkeVerlauf({ art: 'uebung', inEinheit: true, uebung: p.uebung, titel: p.titel, liedId: lied0 && lied0.id, prozent: prozentVon(e), teile: teileKurz(e) });
      },
    });
    fuelle(fuss, idx > 0 ? h('button', { class: 'knopf', onclick: () => { idx--; zeigeSchritt(); } }, ic('zurueck'), 'Zurück') : h('span'),
      h('button', { class: 'knopf', onclick: weiter }, idx < n - 1 ? 'Überspringen' : 'Zum Abschluss', ic('weiter')));
    if (fertigAnzahl() || idx > 0) standMerken();
    window.scrollTo(0, 0);
  }
  function weiter() { if (idx < n - 1) { idx++; zeigeSchritt(); } else ende(); }
  function ende() {
    if (sp) sp.stopp(); sp = null;
    speicher.merke('einheitStand', null); // Einheit abgeschlossen: beim nächsten Öffnen beginnt sie neu
    const avg = schnitt(), gemacht = fertigAnzahl();
    const warmGesungen = avg != null && avg >= 70 && gemacht >= Math.ceil(n * 0.6);
    const ohneMikro = avg == null && gemacht > 0;
    const schwach = plaene.map((p, k) => [p, erg[k]]).filter(([, e]) => e && e.gueltig).sort((a, b) => a[1].gesamt - b[1].gesamt)[0];
    const genug = gemacht >= Math.ceil(n * 0.6);
    const titel = warmGesungen ? 'Du bist warm gesungen' : !gemacht ? 'Heute noch nichts gesungen' : !genug ? 'Gut angefangen' : ohneMikro ? 'Alle Übungen im Takt gemacht' : avg >= 55 ? 'Fast warm' : 'Noch nicht ganz warm';
    const text = warmGesungen ? `Im Schnitt ${avg} % – deine Stimme ist bereit${lied0 ? ` für „${lied0.titel}“` : ''}.`
      : !gemacht ? 'Mach ein paar Übungen, dann zeige ich dir hier, wie warm du bist.'
        : !genug ? `${gemacht} von ${n} Übungen gemacht${avg != null ? ` (im Schnitt ${avg} %)` : ''} – für „warm gesungen“ brauchst du mindestens ${Math.ceil(n * 0.6)} Übungen und 70 % im Schnitt.`
          : ohneMikro ? 'Ohne Mikrofon kann ich keinen Prozentwert zeigen – bewegt hast du die Stimme trotzdem.'
            : `Im Schnitt ${avg} %${schwach ? ` – wiederhole „${schwach[0].titel}“ noch einmal locker` : ''}, dann bist du warm (ab 70 %).`;
    kopf.classList.add('eh-ende');
    fuelle(kopf, h('div', null, h('span', { class: 'eh-schritt' }, 'Abschluss'), h('h1', null, titel), h('p', { class: 'eh-kurz' }, text)),
      T.t.ring(avg != null ? avg / 100 : warm(), { text: avg != null ? 'Prozent' : 'warm' }));
    const liste = plaene.map((p, k) => {
      const e = erg[k], w = prozentVon(e);
      return h('div', { class: 'eh-zeile' },
        h('div', null, h('b', null, p.titel), h('p', { class: 'leise klein' }, e === undefined ? 'übersprungen' : e === null ? 'ohne Messung' : e.bewegung ? 'erledigt' : e.tipp || '')),
        h('b', { class: 'p' }, w != null ? `${w} %` : '–'),
        h('button', { class: 'knopf klein', 'aria-label': `${p.titel} wiederholen`, onclick: () => { idx = k; zeigeSchritt(); } }, ic('schleife')));
    });
    box.replaceChildren(
      h('section', { class: 'karte' }, h('h3', null, 'Deine Übungen heute'), h('div', { class: 'eh-liste', style: { marginTop: '10px' } }, liste)),
      h('div', { class: 'knopf-reihe' },
        lied0 ? h('a', { class: 'knopf haupt', href: `#lied/${enc(lied0.id)}/ueben` }, ic('lieder'), 'Jetzt das Lied üben') : null,
        h('a', { class: 'knopf', href: '#verlauf' }, ic('verlauf'), 'Verlauf')),
      lied0 ? h('a', { class: 'knopf klein', href: `#warmup/${enc(lied0.id)}` }, ic('uhr'), 'Warm-up mit Uhr (ohne Mikrofon)') : null);
    fuelle(fuss, h('a', { class: 'knopf', href: '#start' }, ic('zurueck'), 'Zur Startseite'),
      h('button', { class: 'knopf', onclick: () => { erg.fill(undefined); idx = 0; gespeichert = false; speicher.merke('einheitStand', null); zeigeSchritt(); } }, ic('schleife'), 'Neu beginnen'));
    if (gemacht && !gespeichert) {
      gespeichert = true;
      merkeVerlauf({ art: 'einheit', titel: 'Heute einsingen', liedId: lied0 && lied0.id, prozent: avg, anzahl: gemacht, von: n, warm: warmGesungen,
        uebungen: plaene.map((p, k) => ({ titel: p.titel, prozent: prozentVon(erg[k]) })) });
    }
    window.scrollTo(0, 0);
  }
  zeigeSchritt();
  return [kopf,
    !st || !st.kern ? h('a', { class: 'karte hinweis-karte', href: '#stimme' }, h('span', { class: 'pfeil' }, ic('hinweis')), h('p', { class: 'klein' }, 'Noch kein Stimmprofil – die Starttöne gelten für einen typischen Bariton. Stimmlage ermitteln macht sie passend.')) : null,
    box, fuss, h('p', { class: 'leise klein', style: { textAlign: 'center' } }, SICHER_TEXT)];
}

// ================================================================ #uebung/<id>[/<startton>] – eine Übung im Takt
async function seiteUebung(id, startRoh) {
  setzeNav('uebungen');
  const u = uebungVon(id);
  if (!u) { setzeKopf('Übung', '#uebungen'); return h('div', { class: 'karte leer' }, h('p', null, 'Diese Übung gibt es nicht.'), h('a', { class: 'knopf', href: '#uebungen', style: { marginTop: '12px' } }, 'Zu den Übungen')); }
  setzeKopf(u.titel, '#uebungen');
  const T = await ladeTrainer();
  const lied0 = (await holeLied(speicher.hole('letztesLied', 'the-wall'))) || (await holeLied('the-wall'));
  const lied = lied0 ? liedFuer(lied0) : null;
  const start = startRoh != null && isFinite(Number(startRoh)) ? Math.round(Number(startRoh)) : undefined;
  const plan = T.p.spielplan(id, { stimme: stimme(), lied, start });
  if (!plan || !plan.durchgaenge.length) return h('div', { class: 'karte leer' }, h('p', null, 'Für diese Übung gibt es gerade keinen Ablauf.'));
  const box = h('div'); let sp = null;
  aufraeumen.push(() => { if (sp) sp.stopp(); T.t.beendeSitzung(); });
  sp = T.t.spieler(box, plan, { tonart: lied && lied.tonart, meldung, weiterText: 'Andere Übung', onWeiter: () => { location.hash = '#uebungen'; },
    onFertig: (e) => merkeVerlauf({ art: 'uebung', uebung: id, titel: plan.titel, liedId: lied0 && lied0.id, prozent: prozentVon(e), teile: teileKurz(e) }) });
  const letzte = verlauf().filter((x) => x.uebung === id && x.prozent != null).slice(-1)[0];
  return [h('section', { class: 'held' }, h('h1', null, plan.titel),
    h('p', { class: 'eh-ertrag' }, h('b', null, 'Bringt dir: '), plan.ertrag),
    h('p', { class: 'eh-kurz' }, plan.kurz),
    letzte ? h('p', { class: 'klein', style: { marginTop: '8px' } }, `Zuletzt: ${letzte.prozent} % (${new Date(letzte.datum).toLocaleDateString('de-DE')})`) : null),
  box,
  u.anleitung && u.anleitung.length ? h('details', { class: 'karte' }, h('summary', { class: 'klein', style: { minHeight: '44px', display: 'flex', alignItems: 'center', cursor: 'pointer', fontWeight: '700' } }, 'Ausführliche Anleitung'),
    u.ziel ? h('p', { class: 'leise', style: { marginTop: '6px' } }, u.ziel) : null, h('ol', { class: 'anleitung' }, u.anleitung.map((a) => h('li', null, a)))) : null,
  h('p', { class: 'leise klein', style: { textAlign: 'center' } }, SICHER_TEXT)];
}

// ================================================================ #lied/<id>/ueben[/<zeile>[/<schritt>]] – Liedmodus
async function seiteLiedUeben(id, zid, nrRoh) {
  const lied0 = await holeLied(id);
  if (!lied0) return nichtGefunden();
  speicher.merke('letztesLied', id); setzeNav('start');
  const lied = liedFuer(lied0), ton = lied.tonart;
  const T = await ladeTrainer();
  const st = stimme(), S = T.p.stimmeVon(st);
  const info = T.p.zeilenInfo(lied, st);
  const v = verlauf();
  const bestes = (z2, nr2) => { const e = v.filter((x) => x.art === 'zeile' && x.liedId === id && x.zeile === z2 && String(x.schritt) === String(nr2) && x.prozent != null); return e.length ? Math.max(...e.map((x) => x.prozent)) : null; };
  if (zid) return seiteLiedZeile(lied0, lied, T, st, info, zid, nrRoh, bestes);
  setzeKopf(`${lied0.titel || 'Lied'} üben`, `#lied/${enc(id)}`);
  const mitMel = info.some((x) => x.mitMelodie);
  const teile = lied.teile.filter((t) => info.some((x) => x.teil === t.id));
  let wahl = (speicher.hole('lmTeil', {}) || {})[id];
  if (!teile.some((t) => t.id === wahl)) wahl = (teile.find((t) => info.some((x) => x.teil === t.id && x.hart >= 2)) || teile[0] || {}).id;
  const chips = h('div', { class: 'lm-teile', role: 'group', 'aria-label': 'Liedteil' });
  const liste = h('div');
  const schritteVon = (x) => {
    if (!x.mitMelodie) return [{ nr: 1, titel: 'Im Rhythmus sprechen' }];
    const out = [{ nr: 1, titel: 'Nur Vokale' }, { nr: 2, titel: 'Mit Text und Begleitung' }, { nr: 3, titel: `Tief → hoch bis ${nName(x.hoch, ton)}` }];
    const g = x.gruende.find((r) => r.art === 'sprung') || x.gruende.find((r) => r.art === 'diphthong') || x.gruende.find((r) => r.art === 'atem');
    if (g) out.push({ nr: 4, titel: g.art === 'sprung' ? 'Der Sprung' : g.art === 'diphthong' ? 'Doppellaut oben' : 'Atem für den Bogen' });
    return out;
  };
  function male() {
    chips.replaceChildren(...teile.map((t) => h('button', { class: `chip ${t.id === wahl ? 'an' : ''}`, 'aria-pressed': String(t.id === wahl), onclick: () => {
      wahl = t.id; const a = { ...(speicher.hole('lmTeil', {}) || {}) }; a[id] = wahl; speicher.merke('lmTeil', a); male();
    } }, t.name)));
    liste.replaceChildren(...info.filter((x) => x.teil === wahl).map((x) => h('section', { class: 'karte lm-zeile' },
      h('div', { class: 'station-kopf' }, h('p', { class: 'lm-text' }, x.text),
        x.mitMelodie ? h('span', { class: `lm-badge ${x.hoch >= S.ue ? '' : 'ruhig'}` }, x.hoch >= S.ue ? `bis ${nName(x.hoch, ton)}` : 'bequem') : h('span', { class: 'lm-badge ruhig' }, 'gesprochen')),
      h('div', { class: 'lm-kette', 'aria-label': `Vokale: ${x.kette.map((k) => k.anzeige).join(' ')}` }, x.kette.map((k) => kugel(k))),
      x.gruende.length ? h('p', { class: 'lm-grund' }, ic('hinweis'), h('span', null, x.gruende[0].text.split(' – ')[0],
        x.gruende[0].uebung && uebungVon(x.gruende[0].uebung) ? h('b', null, ` → ${uebungVon(x.gruende[0].uebung).titel}`) : null,
        x.gruende.length > 1 ? h('span', null, ` (+${x.gruende.length - 1})`) : null))
        : h('p', { class: 'lm-grund' }, ic('haken'), h('span', null, 'Keine besondere Hürde – gut zum Festigen.')),
      h('div', { class: 'lm-schritte' }, schritteVon(x).map((s) => { const b = bestes(x.zid, s.nr); return h('a', { class: 'lm-schritt', href: `#lied/${enc(id)}/ueben/${enc(x.zid)}/${s.nr}` }, h('span', { class: 'nr' }, String(s.nr)), h('span', null, s.titel), b != null ? h('span', { class: 'p' }, `${b} %`) : null); })))));
  }
  male();
  // Welche Übung hilft wo – und warum
  const jeUebung = new Map();
  for (const x of info) for (const g of x.gruende) {
    if (!g.uebung || !uebungVon(g.uebung)) continue;
    const e = jeUebung.get(g.uebung) || { zeilen: [], text: g.text, art: g.art };
    if (!e.zeilen.includes(x)) e.zeilen.push(x);
    jeUebung.set(g.uebung, e);
  }
  const hilfe = [...jeUebung.entries()].sort((a, b) => b[1].zeilen.length - a[1].zeilen.length).slice(0, 6).map(([uid, e]) => {
    const u = uebungVon(uid);
    const texte = [...new Set(e.zeilen.map((z) => kurz(z.text, 30)))];
    return h('a', { class: 'karte hinweis-karte', href: `#uebung/${enc(uid)}` }, uebSymbol(u),
      h('div', null, h('h3', null, u.titel), h('p', { class: 'leise klein', style: { marginTop: '2px' } }, `${e.zeilen.length === 1 ? '1 Zeile' : `${e.zeilen.length} Zeilen`}: ${texte.slice(0, 3).map((t) => `„${t}“`).join(', ')}${texte.length > 3 ? ' …' : ''}`),
        h('p', { class: 'klein', style: { marginTop: '4px' } }, h('b', null, 'Warum: '), e.text.split(' – ')[0] + '.')), h('span', { class: 'pfeil' }, ic('weiter')));
  });
  return [h('section', { class: 'held' }, h('h1', null, `${lied0.titel || 'Lied'} üben`),
    h('p', null, 'Zeile für Zeile: erst die reinen Vokale, dann mit Text und Begleitung, dann der Weg in die Höhe.'),
    h('div', { class: 'chips', style: { marginTop: '12px' } },
      h('span', { class: 'chip', style: { background: 'rgba(255,255,255,.22)', color: '#fff' } }, `Dein Übergang: ${nName(S.ue, ton)}`),
      h('span', { class: 'chip', style: { background: 'rgba(255,255,255,.22)', color: '#fff' } }, `sicher bis ${nName(S.hoch, ton)}`),
      S.annahme ? h('a', { class: 'chip', href: '#stimme', style: { background: '#fff', color: '#2b1d24', minHeight: '44px' } }, 'Annahme – Stimmlage ermitteln') : null)),
  mitMel ? null : h('div', { class: 'karte leer' }, h('p', null, 'Zu diesem Lied gibt es noch keine Melodie. Lade beim Anlegen eine Gesangsaufnahme dazu – dann gibt es Vorsingen und Nachsingen je Zeile.'), h('a', { class: 'knopf', href: '#neu', style: { marginTop: '12px' } }, ic('plus'), 'Lied mit Audio anlegen')),
  chips, liste,
  hilfe.length ? h('h2', null, 'Welche Übung hilft wo') : null,
  hilfe.length ? h('p', { class: 'leise klein', style: { marginTop: '-4px' } }, 'Aus deinem Lied und deiner Stimme berechnet – tippe eine Übung an, um sie im Takt zu üben.') : null, ...hilfe];
}
function seiteLiedZeile(lied0, lied, T, st, info, zid, nrRoh, bestes) {
  const id = lied0.id, ton = lied.tonart;
  const z = lied.zeilen.find((x) => x.id === zid);
  if (!z) return nichtGefunden();
  const t = lied.teile.find((x) => x.id === z.teil);
  setzeKopf(`${t ? t.name : 'Zeile'} üben`, `#lied/${enc(id)}/ueben`);
  const schritte = T.p.zeilenSchritte(lied, zid, st);
  if (!schritte.length) return h('div', { class: 'karte leer' }, h('p', null, 'Für diese Zeile gibt es keine Übung.'));
  const zi0 = info.find((x) => x.zid === zid);
  const zs = lied.zeilen.filter((x) => x.text), zi = zs.indexOf(z);
  let k = Math.max(0, schritte.findIndex((s) => String(s.nr) === String(nrRoh)));
  const tabs = h('div', { class: 'lm-schritte', role: 'tablist' });
  const warum = h('div', { class: 'lm-warum' });
  const box = h('div'); let sp = null;
  aufraeumen.push(() => { if (sp) sp.stopp(); T.t.beendeSitzung(); });
  function tabsZeigen() {
    tabs.replaceChildren(...schritte.map((x, j) => { const b = bestes(zid, x.nr); return h('button', { class: `lm-schritt ${j === k ? 'an' : ''}`, role: 'tab', 'aria-selected': String(j === k), onclick: () => waehle(j) },
      h('span', { class: 'nr' }, String(x.nr)), h('span', null, x.titel), b != null ? h('span', { class: 'p' }, `${b} %`) : null); }));
  }
  function waehle(j) {
    k = j; if (sp) sp.stopp();
    const s = schritte[k];
    try { history.replaceState(null, '', `#lied/${enc(id)}/ueben/${enc(zid)}/${s.nr}`); } catch (e) { /* egal */ }
    tabsZeigen();
    fuelle(warum, ic('hinweis'), h('div', null, h('b', null, `Schritt ${s.nr} – warum: `), s.warum));
    box.replaceChildren();
    const weiterZu = k < schritte.length - 1 ? () => waehle(k + 1) : zi < zs.length - 1 ? () => { location.hash = `#lied/${enc(id)}/ueben/${enc(zs[zi + 1].id)}/1`; } : () => { location.hash = `#lied/${enc(id)}/ueben`; };
    sp = T.t.spieler(box, s.plan, { tonart: ton, meldung,
      weiterText: k < schritte.length - 1 ? `Weiter: Schritt ${schritte[k + 1].nr}` : zi < zs.length - 1 ? 'Nächste Zeile' : 'Zur Übersicht', onWeiter: weiterZu,
      onFertig: (e) => {
        merkeVerlauf({ art: 'zeile', liedId: id, zeile: zid, schritt: s.nr, titel: `„${kurz(z.text, 30)}“ · ${s.titel}`, prozent: prozentVon(e), teile: teileKurz(e) });
        bestesNeu(); tabsZeigen();
      } });
  }
  // nach dem Speichern die Bestwerte neu lesen
  const bestesNeu = () => { const neu = verlauf(); bestes = (z2, nr2) => { const e = neu.filter((x) => x.art === 'zeile' && x.liedId === id && x.zeile === z2 && String(x.schritt) === String(nr2) && x.prozent != null); return e.length ? Math.max(...e.map((x) => x.prozent)) : null; }; };
  waehle(k);
  const nav = h('div', { class: 'knopf-reihe' },
    zi > 0 ? h('a', { class: 'knopf', href: `#lied/${enc(id)}/ueben/${enc(zs[zi - 1].id)}` }, ic('zurueck'), 'Vorige Zeile') : null,
    h('a', { class: 'knopf', href: `#lied/${enc(id)}/ueben` }, 'Alle Zeilen'),
    zi < zs.length - 1 ? h('a', { class: 'knopf', href: `#lied/${enc(id)}/ueben/${enc(zs[zi + 1].id)}` }, 'Nächste Zeile', ic('weiter')) : null);
  return [h('section', { class: 'held' },
    h('p', { class: 'klein', style: { marginTop: 0 } }, `${t ? t.name : ''} · Zeile ${zi + 1} von ${zs.length}`),
    h('h1', { style: { fontSize: '26px', marginTop: '4px' } }, z.text),
    h('div', { class: 'held-kugeln', style: { flexWrap: 'wrap' } }, (zi0 ? zi0.kette : []).map((x) => kugel(x, 'mini'))),
    zi0 && zi0.mitMelodie ? h('p', { class: 'klein' }, `${nName(zi0.tief, ton)}–${nName(zi0.hoch, ton)}${lied.transponiert ? ` · transponiert ${lied.transponiert > 0 ? '+' : '−'}${Math.abs(lied.transponiert)}` : ''}`) : null),
  tabs, warum, box,
  zi0 && zi0.gruende.length ? h('details', { class: 'karte' }, h('summary', { class: 'klein', style: { minHeight: '44px', display: 'flex', alignItems: 'center', cursor: 'pointer', fontWeight: '700' } }, 'Darauf achten in dieser Zeile'),
    h('ul', { class: 'lm-gruende', style: { marginTop: '6px' } }, zi0.gruende.map((g) => h('li', null, g.text)))) : null,
  nav];
}

// ================================================================ #verlauf
function seiteVerlauf() {
  setzeKopf('Verlauf', '#start'); setzeNav('start');
  const v = verlauf();
  const held = h('section', { class: 'held' }, h('h1', null, 'Verlauf'), h('p', null, 'Deine Einheiten und Übungen – gespeichert nur auf diesem Gerät.'));
  if (!v.length) return [held, h('div', { class: 'karte leer' }, h('p', null, 'Noch nichts geübt. Nach jeder Übung erscheint hier dein Prozentwert.'),
    h('a', { class: 'knopf haupt', href: '#einsingen', style: { marginTop: '14px' } }, ic('play'), 'Einsingen starten'))];
  const tage = new Map();
  for (const x of v) { const k = tagSchluessel(x.datum); if (!tage.has(k)) tage.set(k, []); tage.get(k).push(x); }
  let folge = 0; for (const d = new Date(); tage.has(tagSchluessel(d)); d.setDate(d.getDate() - 1)) folge++;
  const mittel = (a) => (a.length ? Math.round(a.reduce((s, x) => s + x, 0) / a.length) : null);
  const w7 = v.filter((x) => x.datum >= Date.now() - 7 * 864e5 && x.prozent != null && x.art !== 'einheit').map((x) => x.prozent);
  const zahlen = h('div', { class: 'vl-zahlen' },
    h('div', { class: 'vl-zahl' }, h('b', null, String(folge)), h('small', null, folge === 1 ? 'Tag in Folge' : 'Tage in Folge')),
    h('div', { class: 'vl-zahl' }, h('b', null, String(v.filter((x) => x.art === 'einheit').length)), h('small', null, 'Einheiten')),
    h('div', { class: 'vl-zahl' }, h('b', null, mittel(w7) != null ? `${mittel(w7)} %` : '–'), h('small', null, 'Ø 7 Tage')));
  // Balken: letzte 14 Tage (Durchschnitt aller gemessenen Übungen)
  const W = 350, H = 150, tage14 = [];
  for (let i = 13; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const e = tage.get(tagSchluessel(d)) || []; tage14.push({ d, w: mittel(e.filter((x) => x.prozent != null && x.art !== 'einheit').map((x) => x.prozent)), n: e.length }); }
  const bw = W / 14;
  let svg = `<svg class="vl-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Durchschnitt der letzten 14 Tage"><defs><linearGradient id="vlg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff9a52"/><stop offset="1" stop-color="#a56bff"/></linearGradient></defs>`;
  svg += `<line x1="0" x2="${W}" y1="${H - 22 - 0.7 * (H - 40)}" y2="${H - 22 - 0.7 * (H - 40)}" stroke="#6fe3a8" stroke-dasharray="4 4" stroke-width="1"/><text class="achse" x="${W - 2}" y="${H - 26 - 0.7 * (H - 40)}" text-anchor="end">70 %</text>`;
  tage14.forEach((t, i) => {
    const x = i * bw + 4, hgt = t.w != null ? Math.max(3, (t.w / 100) * (H - 40)) : t.n ? 3 : 0;
    if (hgt) svg += `<rect x="${x}" y="${H - 22 - hgt}" width="${bw - 8}" height="${hgt}" rx="5" fill="${t.w != null ? 'url(#vlg)' : '#9d8c99'}"/>`;
    if (t.w != null) svg += `<text class="achse" x="${x + (bw - 8) / 2}" y="${H - 26 - hgt}" text-anchor="middle">${t.w}</text>`;
    if (i % 2 === 1 || i === 13) svg += `<text class="achse" x="${x + (bw - 8) / 2}" y="${H - 6}" text-anchor="middle">${t.d.getDate()}.</text>`;
  });
  svg += '</svg>';
  const tagListe = [...tage.entries()].sort((a, b) => b[1][0].datum - a[1][0].datum).slice(0, 21).map(([, eintraege]) => {
    const d = new Date(eintraege[0].datum);
    return h('div', null, h('p', { class: 'vl-tag' }, d.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })),
      h('div', { class: 'eh-liste' }, eintraege.slice().reverse().map((x) => h('div', { class: 'eh-zeile' },
        h('div', null, h('b', null, x.art === 'einheit' ? `Einsingen${x.warm ? ' – warm gesungen' : ''}` : x.titel || x.uebung || 'Übung'),
          h('p', { class: 'leise klein' }, [new Date(x.datum).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }), x.art === 'einheit' ? `${x.anzahl} von ${x.von} Übungen` : x.inEinheit ? 'in der Einheit' : x.art === 'zeile' ? 'Liedzeile' : 'freie Übung',
            x.teile && x.teile.treff != null ? `Treffen ${x.teile.treff} %` : null].filter(Boolean).join(' · '))),
        h('b', { class: 'p' }, x.prozent != null ? `${x.prozent} %` : '–')))));
  });
  return [held, zahlen, h('section', { class: 'karte' }, h('h3', null, 'Die letzten 14 Tage'), h('p', { class: 'leise klein' }, 'Durchschnitt deiner gemessenen Übungen je Tag; die Linie zeigt 70 % („warm“).'), h('div', { html: svg, style: { marginTop: '8px' } })),
    ...tagListe,
    h('button', { class: 'knopf klein', style: { marginTop: '20px' }, onclick: () => { if (confirm('Den ganzen Verlauf auf diesem Gerät löschen?')) { speicher.merke('verlauf', []); meldung('Verlauf gelöscht'); zeige(); } } }, ic('loeschen'), 'Verlauf löschen')];
}

// ================================================================ Start
window.addEventListener('hashchange', zeige);
zeige();
