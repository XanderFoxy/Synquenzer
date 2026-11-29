// Autark musizieren – Kern: Zustand, Daten, Navigation, Bereich „Mein Setup“, Teilen, Polaritäts-Check.
import * as L from './logik.js';
import { IC, geraetSym, polSymbol, messBild, LOGO } from './symbole.js';
import * as speicher from './speicher.js';

export const VERSION = '1.0.1';

// ---------- Zustand ----------
export const Z = { ids: [], gem: {}, box: null, tab: 'setup', w: {}, aus: {}, stunden: 3, handy: false, einkauf: '', eigen: {}, ruhig: false, haupt: null, bf: {}, vorher: null };
const $ = (s, el = document) => el.querySelector(s);
export const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export { IC, L };

const daten = {};
export function lade(name) {
  if (!daten[name]) {
    daten[name] = fetch('daten/' + name + '.json').then((r) => { if (!r.ok) throw new Error(name + ': ' + r.status); return r.json(); })
      .catch((e) => { delete daten[name]; throw e; });
  }
  return daten[name];
}
let GER = []; let BYID = {}; let PROD = { produkte: [], typen: [] };
export const geraet = (id) => BYID[id];
export const setupGeraete = () => Z.ids.map((id) => BYID[id]).filter(Boolean);
export const produkte = () => PROD;
export const pol = (g) => L.polaritaet(g, Z.gem[g.id]);

let merkTimer = 0;
export function merken() {
  clearTimeout(merkTimer);
  merkTimer = setTimeout(() => { speicher.speichern(Z); }, 250);
}
function hashSync() {
  const h = L.setupHash(Z.ids.filter((id) => BYID[id]), Z.gem, Z.box);
  const ziel = h || location.pathname + location.search;
  if ((h || '') !== location.hash) { try { history.replaceState(null, '', ziel); } catch { /* egal */ } }
}
export function geaendert() { hashSync(); merken(); zahlKnopf(); }

// ---------- kleine Helfer ----------
let toastT = 0;
export function toast(t) {
  const el = $('#toast'); el.textContent = t; el.classList.add('zeigen');
  clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('zeigen'), 2600);
}
export async function kopieren(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch { /* Ausweichweg */ }
  try {
    const t = document.createElement('textarea'); t.value = text; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
    document.body.appendChild(t); t.select(); const ok = document.execCommand('copy'); t.remove(); return ok;
  } catch { return false; }
}
export function linkHtml(q) {
  const s = String(q);
  if (/^https?:\/\//.test(s)) {
    let host = s; try { host = new URL(s).hostname.replace(/^www\./, ''); } catch { /* roh */ }
    return `<a class="linkzeile" href="${esc(s)}" target="_blank" rel="noopener noreferrer">${IC.link}<span>${esc(host)}</span></a>`;
  }
  return `<span class="klein leise">${esc(s)}</span>`;
}
export const dpLink = (asin) => 'https://www.amazon.de/dp/' + asin; // ohne Partner-Parameter
export function warnHtml(w) {
  const i = w.stufe === 'gut' ? IC.ok : w.stufe === 'info' ? IC.info : IC.warn;
  return `<div class="warn ${w.stufe}">${i}<div>${esc(w.text)}</div></div>`;
}
const LEDKL = { sicher: '', gemessen: '', wahrscheinlich: 'gelb', unsicher: 'rot' };
export function polMarke(g, p = pol(g)) {
  if (!p.hohl) return `<span class="marke blau">${esc(L.POL[p.wert] || '–')}</span>`;
  // PRUEF-RUNDE: „nicht belegt“ zeigt nie einen nackten Wert, nur „Mitte + ?“
  const kl = p.wert == null ? 'rot' : (LEDKL[p.sicherheit] ?? 'gelb');
  const txt = !p.wert ? 'unbekannt' : L.POL[p.wert] + (p.sicherheit === 'unsicher' ? ' ?' : '');
  return `<span class="marke ${kl || 'gut'}"><span class="led ${kl}"></span>${esc(txt)}</span>`;
}

// ---------- Dialog ----------
const dlg = () => $('#dlg');
export function dialogAuf(titel, innen) {
  const d = dlg();
  d.innerHTML = `<div class="dlg-kopf"><h2 id="dlg-titel">${esc(titel)}</h2><button class="knopf-ic" type="button" data-aktion="dlg-zu" aria-label="Schließen">${IC.x}</button></div><div class="dlg-innen">${innen}</div>`;
  if (!d.open) { try { d.showModal(); } catch { d.setAttribute('open', ''); } }
  d.scrollTop = 0;
}
export function dialogZu() { const d = dlg(); if (d.open) d.close(); d.innerHTML = ''; }

// ---------- Navigation ----------
const BEREICHE = ['setup', 'einkauf', 'rechner', 'boxen', 'signal', 'wissen'];
const MODULE = { einkauf: './einkauf.js', rechner: './rechner.js', boxen: './boxen.js', signal: './signal.js', wissen: './wissen.js' };
const geladen = {};
export async function zeigeBereich(b, { scroll = true } = {}) {
  if (!BEREICHE.includes(b)) b = 'setup';
  Z.tab = b; merken();
  for (const btn of document.querySelectorAll('#nav button')) {
    if (btn.dataset.b === b) btn.setAttribute('aria-current', 'page'); else btn.removeAttribute('aria-current');
  }
  for (const sec of document.querySelectorAll('.bereich')) sec.hidden = sec.dataset.b !== b;
  const el = $('#b-' + b);
  if (scroll) window.scrollTo(0, 0);
  try {
    if (b === 'setup') zeigeSetup();
    else {
      if (!geladen[b]) geladen[b] = import(MODULE[b]);
      const m = await geladen[b];
      if (Z.tab === b) await m.zeige(el);
    }
  } catch (e) {
    console.warn(e);
    el.innerHTML = `<div class="karte"><b>Konnte nicht geladen werden.</b><p class="leise">Ohne Netz geht das erst, nachdem die App einmal online geöffnet wurde.</p><button class="btn" type="button" data-aktion="neu-laden">Nochmal versuchen</button></div>`;
    delete geladen[b];
  }
}

// ---------- Bereich: Mein Setup ----------
let suchText = ''; let artFilter = null; let neuId = null; // nur die neu dazugekommene Karte gleitet herein
function normal(t) { return String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ø/g, 'o').replace(/[^a-z0-9]+/g, ' ').trim(); }
let suchIndex = [];
function suche(q) {
  const n = normal(q); if (!n) return [];
  const teile = n.split(' ');
  const treffer = [];
  for (const e of suchIndex) {
    if (!teile.every((t) => e.t.includes(t))) continue;
    const start = e.m.startsWith(teile[0]) ? 0 : e.t.indexOf(' ' + teile[0]) >= 0 ? 1 : 2;
    treffer.push([start, e.g]);
  }
  return treffer.sort((a, b) => a[0] - b[0] || a[1].modell.localeCompare(b[1].modell, 'de')).map((x) => x[1]);
}

function vorschlagHtml(g) {
  const drin = Z.ids.includes(g.id);
  return `<li><button type="button" class="vorschlag ${drin ? 'drin' : ''}" data-aktion="${drin ? 'weg' : 'dazu'}" data-id="${esc(g.id)}" aria-label="${esc(g.hersteller + ' ' + g.modell)} ${drin ? 'entfernen' : 'hinzufügen'}">
    <span class="art-${esc(g.art)}">${geraetSym(g.art)}</span>
    <span class="n"><b>${esc(g.modell)}</b><span>${esc(g.hersteller)} · ${esc(L.ART[g.art] || g.art)}</span></span>
    ${polMarke(g)}<span class="sym-wrap">${drin ? IC.ok : IC.plus}</span></button></li>`;
}

function trefferHtml() {
  let liste = [];
  if (suchText.trim()) liste = suche(suchText).slice(0, 12);
  else if (artFilter) liste = GER.filter((g) => g.art === artFilter).sort((a, b) => (a.hersteller + a.modell).localeCompare(b.hersteller + b.modell, 'de'));
  if (!liste.length) return suchText.trim() ? `<p class="leise klein" style="margin-top:8px">Kein Gerät gefunden. Steht deins nicht in der Liste, hilft „Wissen → Welcher Weg passt?“ und ein Blick aufs Typenschild.</p>` : '';
  return `<ul class="vorschlaege" id="treffer">${liste.map(vorschlagHtml).join('')}</ul>`;
}

function artChips() {
  const arten = [...new Set(GER.map((g) => g.art))].sort((a, b) => GER.filter((g) => g.art === b).length - GER.filter((g) => g.art === a).length);
  return arten.map((a) => `<button type="button" class="chip" data-aktion="art" data-art="${esc(a)}" aria-pressed="${artFilter === a}">${esc(L.ART[a] || a)} <span class="leise klein">${GER.filter((g) => g.art === a).length}</span></button>`).join('');
}

function quelleListe(qs) { return qs && qs.length ? `<ul class="quellen">${qs.map((q) => `<li>${linkHtml(q)}</li>`).join('')}</ul>` : ''; }

function typChips(typen) {
  return typen.map((t) => `<div class="prod"><div class="n"><b>${esc(t.typ)}</b><small>${esc(t.hinweis || '')}</small></div>
    <button type="button" class="btn klein rand" data-aktion="suchbegriff" data-text="${esc(L.suchbegriff(t))}" aria-label="Suchbegriff für ${esc(t.typ)} kopieren">${IC.kopie}Suchbegriff</button></div>`).join('');
}

function geraetKarte(g) {
  const p = pol(g); const k = L.kabel(g, p, PROD.typen); const ws = L.warnungen(g, p);
  const w = L.watt(g); const a = L.ampere(g);
  const pr = L.produkteFuer(g.id, PROD.produkte);
  return `<article class="karte geraet art-${esc(g.art)}${g.id === neuId ? ' neu' : ''}" data-id="${esc(g.id)}">
    <div class="schiene"></div>
    <div class="kopf"><span>${geraetSym(g.art)}</span>
      <div class="n"><h3>${esc(g.modell)}</h3><div class="her">${esc(g.hersteller)} · ${esc(L.ART[g.art] || g.art)}</div></div>
      <button type="button" class="knopf-ic" data-aktion="weg" data-id="${esc(g.id)}" aria-label="${esc(g.modell)} aus dem Setup entfernen">${IC.x}</button></div>
    <div class="innen">
      <div class="fakten">
        <div class="wert"><b>${g.spannung_v != null ? L.fmt(g.spannung_v) + ' V' : '?'}</b><span>Spannung</span></div>
        <div class="wert"><b>${a != null ? L.fmt(a, 2) + ' A' : '?'}</b><span>Strom</span></div>
        <div class="wert"><b>${w.w != null ? L.fmt(w.w) + ' W' : '?'}</b><span>${w.art === 'netzteil' ? 'Netzteil max.' : 'Leistung'}</span></div>
        <div class="wert pol"><b>${polMarke(g, p)}</b><span>${esc(L.SICHER[p.sicherheit] || 'Polarität')}</span></div>
      </div>
      <div class="kabel-box"><b>${esc(k.titel)}</b><p>${esc(k.text)}</p></div>
      ${ws.map(warnHtml).join('')}
      <div class="knopfreihe">
        ${p.hohl ? `<button type="button" class="btn klein" data-aktion="polcheck" data-id="${esc(g.id)}">${IC.mess}Polaritäts-Check</button>` : `<button type="button" class="btn klein" data-aktion="polcheck" data-id="${esc(g.id)}">${IC.info}Strom-Check</button>`}
      </div>
      <details class="mehr" data-id="${esc(g.id)}"><summary>${IC.pfeil}Weg, Produkte, Quellen</summary>
        <h4>Strom unterwegs</h4><p class="klein">${esc(g.usb_weg)}</p>
        ${g.batterie ? `<p class="klein"><b>Batterie:</b> ${esc(g.batterie)}</p>` : ''}
        <p class="klein"><b>Stecker:</b> ${esc(g.stecker || 'nicht belegt')}</p>
        <p class="klein"><b>Beleg Polarität:</b> ${esc(g.polaritaet_beleg || '–')}</p>
        ${g.hinweis ? `<div class="warn info">${IC.info}<div>${esc(g.hinweis)}</div></div>` : ''}
        ${k.typen.length ? `<h4>Passender Kabeltyp</h4>${typChips(k.typen)}` : ''}
        ${pr.passt.length ? `<h4>Geprüfte Produkte</h4><p class="klein leise">Gelb = passt nur mit Bedingung (meist: erst messen).</p>${pr.passt.map((x) => { const r = L.pruefe(x.p, g, p); return prodZeile(x.p, r.text, r.stufe === 'passt' ? 'gut' : r.stufe === 'nein' ? 'rot' : 'gelb'); }).join('')}` : ''}
        ${pr.nicht.length ? `<h4>Nicht nehmen</h4>${pr.nicht.map((x) => prodZeile(x.p, x.text, 'rot')).join('')}` : ''}
        <div class="foto-platz"></div>
        <h4>Quellen</h4>${quelleListe(g.quellen)}${g.hersteller_link ? `<p class="klein leise">Hersteller:</p>${linkHtml(g.hersteller_link)}` : ''}
      </details>
    </div></article>`;
}

export function prodZeile(p, text, kl) {
  return `<div class="prod"><span class="led ${kl === 'rot' ? 'rot' : kl === 'gelb' ? 'gelb' : ''}"></span><div class="n"><b>${esc(p.titel)}</b><small>${esc(text)}</small>
    <a class="linkzeile" href="${esc(dpLink(p.asin))}" target="_blank" rel="noopener noreferrer">${IC.link}<span>Produktseite ${esc(p.asin)}</span></a></div></div>`;
}

function fotoHtml(g) {
  const b = g.bild;
  if (!b || !b.vorschau_url) {
    return `<figure class="foto"><div class="leer art-${esc(g.art)}" style="padding:10px">${geraetSym(g.art)}<p class="klein leise">Kein frei lizenziertes Foto gefunden – gezeichnetes Symbol.</p></div></figure>`;
  }
  const alt = b.vorschau_url.replace('://thumb.wikimedia.org/', '://upload.wikimedia.org/');
  return `<figure class="foto"><img src="${esc(b.vorschau_url)}" data-alt="${esc(alt)}" alt="${esc(g.hersteller + ' ' + g.modell)}" loading="lazy" decoding="async" referrerpolicy="no-referrer">
    <figcaption>Foto: ${esc(b.urheber || 'unbekannt')} · <a href="${esc(b.lizenz_url)}" target="_blank" rel="noopener noreferrer">${esc(b.lizenz)}</a> · <a href="${esc(b.seite)}" target="_blank" rel="noopener noreferrer">Datei-Seite</a></figcaption></figure>`;
}

function setupWarnungen(gs) {
  const w = [];
  // Geräte, die über USB (5 V) laufen, brauchen kein Hohlstecker-Kabel – hier nicht mitzählen
  const hohl = gs.map((g) => ({ g, p: pol(g) })).filter((x) => x.p.hohl && x.g.spannung_v != null && L.weg(x.g).weg !== 'usb5');
  const nachV = {};
  for (const x of hohl) { (nachV[x.g.spannung_v] ||= []).push(x); }
  for (const [v, xs] of Object.entries(nachV)) {
    const nm = (x) => x.g.modell + (x.p.sicherheit === 'unsicher' ? ' ?' : '');
    const plus = xs.filter((x) => x.p.wert === 'mitte_plus').map(nm);
    const minus = xs.filter((x) => x.p.wert === 'mitte_minus').map(nm);
    if (plus.length && minus.length) w.push({ stufe: 'rot', text: `${L.fmt(+v)} V gibt es hier mit Mitte + (${plus.join(', ')}) und Mitte − (${minus.join(', ')}). Kabel farbig markieren und nie vertauschen.` });
  }
  const messen = hohl.filter((x) => x.p.wert == null || x.p.sicherheit === 'unsicher').map((x) => x.g.modell);
  if (messen.length) w.push({ stufe: 'rot', text: `Erst messen: ${messen.join(', ')}. Ohne Messung kein Kabel einstecken.` });
  const haendler = hohl.filter((x) => x.p.wert != null && x.p.sicherheit === 'wahrscheinlich' && L.weg(x.g).weg !== 'usb5').map((x) => x.g.modell);
  if (haendler.length) w.push({ stufe: 'gelb', text: `Polarität nur von Händlern belegt: ${haendler.join(', ')}. Vor dem ersten Einstecken am Gerät ablesen und das Kabel messen.` });
  const ac = gs.filter((g) => L.weg(g).weg === 'ac').map((g) => g.modell);
  if (ac.length) w.push({ stufe: 'gelb', text: `Nicht per USB: ${ac.join(', ')} – Batterien oder Powerstation mit 230 V.` });
  if (gs.length >= 2) w.push({ stufe: 'info', text: 'Mehrere Geräte an einer Powerbank: alles vor dem Auftritt einstecken, nichts umstecken. Brummt es, Geräte auf zwei Banken verteilen oder einen Ground-Loop-Isolator in die Audioleitung.' });
  return w;
}

function zettel(gs) {
  const posten = new Map();
  const add = (k, titel, sub, typ, n = 1) => { const e = posten.get(k) || { n: 0, titel, sub, typ }; e.n += n; posten.set(k, e); };
  let messen = false; let tips = 0;
  for (const g of gs) {
    const p = pol(g); const k = L.kabel(g, p, PROD.typen);
    if (k.messen || k.pruefen) messen = true;
    if (k.weg.weg === 'usb5') add('usb5-' + (g.stecker || ''), 'USB-Kabel passend zum Gerät', `Stecker: ${g.stecker || 'prüfen'}`, null);
    else if (k.weg.weg === 'pd' && k.weg.direkt) add(k.schluessel, `USB-C-Kabel 3 A (C auf C)`, `für ${fmtStufe(k.weg.v)} PD`, k.typen[0]);
    else if (k.weg.weg === 'pd' || k.weg.weg === 'stepup') { add(k.schluessel, k.titel, k.messen ? 'erst nach der Messung kaufen' : '', k.typen.length === 1 ? k.typen[0] : null); if (k.weg.weg === 'pd') tips++; }
    else if (k.weg.weg === 'ac') add('ac', 'Batterien oder Powerstation (230 V)', '', null);
    else add('unklar', 'Erst Typenschild ablesen', '', null);
  }
  if (messen) add('mm', 'Multimeter (Gleichspannung)', 'jedes neue Hohlstecker-Kabel vor dem Einstecken messen', null);
  const z = [...posten.values()];
  return `<ul class="zettel">${z.map((e) => `<li><span class="anz">${e.n}×</span><div class="n"><b>${esc(e.titel)}</b>${e.sub ? `<small>${esc(e.sub)}</small>` : ''}</div>
    ${e.typ ? `<button type="button" class="btn klein rand" data-aktion="suchbegriff" data-text="${esc(L.suchbegriff(e.typ))}" aria-label="Suchbegriff kopieren">${IC.kopie}</button>` : ''}</li>`).join('')}</ul>
    ${tips ? '<p class="klein leise">Aufsteck-Tips statt fester Trigger-Kabel brauchen zusätzlich je ein USB-C-Kabel für 3 A.</p>' : ''}`;
}
const fmtStufe = (v) => L.fmt(v) + ' V';

function stufenZaehlen(gs) {
  const st = {};
  for (const g of gs) { const t = L.stufenText(L.weg(g)); st[t] = (st[t] || 0) + 1; }
  return Object.entries(st).sort().map(([t, n]) => `<span class="marke">${esc(t)} <b class="mono">×${n}</b></span>`).join('');
}

export function zeigeSetup() {
  const el = $('#b-setup');
  const gs = setupGeraete();
  const summe = gs.reduce((s, g) => s + (L.watt(g).w || 0), 0);
  const unbek = gs.filter((g) => L.watt(g).w == null).length;
  const roteW = gs.reduce((s, g) => s + L.warnungen(g, pol(g)).filter((w) => w.stufe === 'rot').length, 0);
  el.innerHTML = `
    <h2>Mein Setup</h2>
    <p class="unter">Geräte wählen – sofort siehst du Kabel, Polarität und Warnungen.</p>
    ${Z.vorher ? `<div class="warn info" id="vorher">${IC.info}<div>Dieses Setup kommt aus einem Link. Dein vorheriges Setup (${Z.vorher.ids.length} ${Z.vorher.ids.length === 1 ? 'Gerät' : 'Geräte'}) ist noch gemerkt.
      <div class="knopfreihe"><button type="button" class="btn klein" data-aktion="vorher-zurueck">Mein Setup zurückholen</button><button type="button" class="btn klein rand" data-aktion="vorher-weg">Dieses behalten</button></div></div></div>` : ''}
    <div class="karte case">
      <div class="suchfeld">${IC.such}<input class="feld" id="suche" type="search" inputmode="search" autocomplete="off" enterkeyhint="search" placeholder="Gerät suchen, z. B. Mischpult oder Modellname" value="${esc(suchText)}" aria-label="Gerät suchen"></div>
      <div id="treffer-platz">${trefferHtml()}</div>
      <h4>Oder nach Art</h4><div class="chips" id="art-chips">${artChips()}</div>
    </div>
    ${gs.length ? `
    <div class="karte case" id="uebersicht">
      <div style="display:flex;align-items:center;gap:10px"><span class="led ${roteW ? 'rot blink' : ''}"></span><h3 style="flex:1">${gs.length} ${gs.length === 1 ? 'Gerät' : 'Geräte'}</h3>
        <button type="button" class="btn klein" data-aktion="teilen">${IC.teilen}Link teilen</button></div>
      <div class="uebersicht">
        <div class="wert"><b>${L.fmt(summe)} W</b><span>Summe${unbek ? ` (+${unbek} unbekannt)` : ''}</span></div>
        <div class="wert"><b>${roteW}</b><span>rote Warnungen</span></div>
        <div class="wert"><b>${gs.filter((g) => pol(g).hohl).length}</b><span>Hohlstecker</span></div>
      </div>
      <h4>Die Stromquelle braucht</h4><div class="stufen">${stufenZaehlen(gs)}</div>
      ${setupWarnungen(gs).map(warnHtml).join('')}
      <div class="knopfreihe"><button type="button" class="btn klein" data-aktion="gehe" data-b="rechner">${IC.akku}Powerbank rechnen</button>
        <button type="button" class="btn klein" data-aktion="gehe" data-b="signal">${IC.signal}Signalweg</button>
        <button type="button" class="btn klein rand" data-aktion="leeren">${IC.muell}Leeren</button></div>
    </div>
    <div class="raster zwei" id="geraete">${gs.map(geraetKarte).join('')}</div>
    <div class="karte case" id="zettel" style="margin-top:12px"><h3>Einkaufszettel fürs Setup</h3><p class="klein leise">Gattungen statt Marken – „Suchbegriff“ kopiert den Text für jeden Shop.</p>${zettel(gs)}</div>
    ` : `<div class="karte leer"><span>${geraetSym('mischpult')}</span><p><b>Noch keine Geräte gewählt.</b></p><p class="leise klein">Suche oben nach deinem Mischpult, Synth oder Effektgerät.</p>
      <button type="button" class="btn" data-aktion="beispiel">${IC.plus}Beispiel-Setup ansehen</button></div>`}
    <p class="klein leise">Polarität nie raten: „nicht belegt“ – ohne Messung nie einstecken. „Nur Händlerangaben“ – am Gerät ablesen und messen. „Vom Hersteller belegt“ – Symbol am Gerät einmal ansehen. Jedes neue Kabel vor dem ersten Einstecken messen. Alle Angaben ohne Gewähr – Stand der Daten ${esc(GER_STAND)}.</p>`;
  const s = $('#suche', el);
  s.addEventListener('input', () => { suchText = s.value; $('#treffer-platz', el).innerHTML = trefferHtml(); });
}
let GER_STAND = '';

function setzeTreffer() { const t = $('#treffer-platz'); if (t) t.innerHTML = trefferHtml(); const c = $('#art-chips'); if (c) c.innerHTML = artChips(); }

// ---------- Polaritäts-Check ----------
function polCheck(id) {
  const g = BYID[id]; if (!g) return;
  const p = pol(g); const k = L.kabel(g, p, PROD.typen);
  if (!p.hohl) {
    dialogAuf(`Strom-Check: ${g.modell}`, `<p>${esc(g.polaritaet === 'intern' ? 'Netzkabel, Netzteil im Gerät – hier gibt es keine Polarität zu prüfen. Unterwegs nur mit 230 V.' : 'USB-Buchse – hier gibt es keine Polarität zu prüfen.')}</p>
      ${g.polaritaet === 'usb' ? `<p>Wichtig ist die <b>Spannungsstufe</b>: ${esc(L.stufenText(L.weg(g)))}${g.strom_a ? `, mindestens ${L.fmt(g.strom_a, 2)} A` : ''}. Auf der Powerbank steht sie unter „Output“, z. B. „15V⎓3A“.</p>` : ''}
      <div class="kabel-box"><b>${esc(k.titel)}</b><p>${esc(k.text)}</p></div>`);
    return;
  }
  const v = g.spannung_v != null ? L.fmt(g.spannung_v) : '?';
  const bekannt = L.polBekannt(p);
  dialogAuf(`Polaritäts-Check: ${g.modell}`, `
    <p>${!bekannt ? '<b>Polarität nicht belegt.</b> Erst am Gerät oder Original-Netzteil ablesen – oder messen.'
      : p.sicherheit === 'gemessen' ? `Selbst gemessen: <b>${esc(L.POL[p.wert])}</b>.`
      : p.sicherheit === 'sicher' ? `Laut Hersteller braucht dieses Gerät <b>${esc(L.POL[p.wert])}</b>. Symbol am Gerät trotzdem einmal ansehen.`
      : `Laut Händlern (nicht vom Hersteller bestätigt) braucht dieses Gerät <b>${esc(L.POL[p.wert])}</b>. Vor dem ersten Einstecken am Gerät ablesen.`}</p>
    <h4>1 · Am Gerät: Symbol lesen</h4>
    ${polSymbol(bekannt ? p.wert : null)}
    <p class="klein leise">Neben der Buchse oder auf dem Original-Netzteil. Der Punkt in der Mitte zeigt zur Polarität der Mitte.</p>
    <h4>2 · Am Stromkabel: messen, bevor es ins Gerät kommt</h4>
    ${messBild(bekannt ? p.wert : null, g.spannung_v != null ? Math.round(g.spannung_v) : 12)}
    <ol class="schritte">
      <li>Multimeter auf <b>Gleichspannung (V⎓), Bereich 20 V</b>.</li>
      <li>Kabel an Powerbank oder Ladegerät stecken (Trigger-Kabel zeigen erst am PD-Ladegerät etwas).</li>
      <li><b>Rote</b> Spitze in das Loch in der Mitte, <b>schwarze</b> außen an die Hülse.</li>
      <li>Anzeige <b>+${esc(v)}</b> heißt Mitte +, <b>−${esc(v)}</b> heißt Mitte −. ${bekannt ? `Für dieses Gerät muss <b>${p.wert === 'mitte_plus' ? '+' : '−'}${esc(v)}</b> erscheinen.` : ''}</li>
    </ol>
    ${L.warnungen(g, p).map(warnHtml).join('')}
    <h4>Selbst gemessen?</h4>
    <p class="klein leise">Trage hier ein, was Gerät oder Original-Netzteil zeigt. Das Setup und der geteilte Link merken es sich.</p>
    <div class="messen-wahl">
      <button type="button" class="chip" data-aktion="gemessen" data-id="${esc(g.id)}" data-w="p" aria-pressed="${Z.gem[g.id] === 'p'}">Mitte +</button>
      <button type="button" class="chip" data-aktion="gemessen" data-id="${esc(g.id)}" data-w="m" aria-pressed="${Z.gem[g.id] === 'm'}">Mitte −</button>
      ${Z.gem[g.id] ? `<button type="button" class="chip" data-aktion="gemessen" data-id="${esc(g.id)}" data-w="">Zurücksetzen</button>` : ''}
    </div>`);
}

// ---------- Teilen ----------
export function setupLink() {
  const h = L.setupHash(Z.ids.filter((id) => BYID[id]), Z.gem, Z.box);
  return location.origin + location.pathname + h;
}
function teilen() {
  if (!Z.ids.length) { toast('Erst Geräte ins Setup legen.'); zeigeBereich('setup'); return; }
  const url = setupLink();
  const namen = setupGeraete().map((g) => g.modell).join(', ');
  dialogAuf('Setup als Link', `<p>Der Link enthält nur die Auswahl – kein Server, keine Anmeldung. Wer ihn öffnet, sieht dasselbe Setup.</p>
    <textarea class="feld teil-link" readonly rows="4" id="teil-feld" aria-label="Link">${esc(url)}</textarea>
    <div class="knopfreihe">${navigator.share ? `<button type="button" class="btn haupt" data-aktion="teilen-system">${IC.teilen}Teilen</button>` : ''}
      <button type="button" class="btn" data-aktion="link-kopieren">${IC.kopie}Kopieren</button></div>
    <p class="klein leise">${esc(namen)}</p>`);
}

// ---------- Ereignisse ----------
async function klick(e) {
  const t = e.target.closest('[data-aktion]'); if (!t) return;
  const a = t.dataset.aktion; const id = t.dataset.id;
  switch (a) {
    case 'dazu':
      if (!Z.ids.includes(id)) Z.ids.push(id);
      neuId = id; geaendert(); zeigeSetup(); neuId = null; toast(`${BYID[id].modell} im Setup`);
      requestAnimationFrame(() => { const k = document.querySelector(`.geraet[data-id="${CSS.escape(id)}"]`); if (k) k.scrollIntoView({ block: 'nearest', behavior: Z.ruhig ? 'auto' : 'smooth' }); });
      break;
    case 'weg':
      Z.ids = Z.ids.filter((x) => x !== id); delete Z.gem[id]; if (Z.haupt === id) Z.haupt = null;
      geaendert(); zeigeSetup(); break;
    case 'art': artFilter = artFilter === t.dataset.art ? null : t.dataset.art; suchText = ''; { const s = $('#suche'); if (s) s.value = ''; } setzeTreffer(); break;
    case 'leeren':
      if (!confirm('Alle Geräte aus dem Setup nehmen?')) return;
      Z.ids = []; Z.gem = {}; Z.haupt = null; geaendert(); zeigeSetup(); break;
    case 'beispiel':
      Z.ids = ['rodecaster-pro-2', 'tc-helicon-perform-vk', 'korg-microkorg-2002', 'kodamo-essencefm'].filter((x) => BYID[x]);
      geaendert(); zeigeSetup(); toast('Beispiel geladen – frei änderbar'); break;
    case 'polcheck': polCheck(id); break;
    case 'vorher-zurueck':
      if (Z.vorher) { Z.ids = Z.vorher.ids.filter((x) => BYID[x]); Z.gem = Z.vorher.gem || {}; Z.box = Z.vorher.box || null; Z.vorher = null; geaendert(); zeigeSetup(); toast('Dein Setup ist zurück'); }
      break;
    case 'vorher-weg': Z.vorher = null; merken(); zeigeSetup(); break;
    case 'gemessen':
      if (t.dataset.w) Z.gem[id] = t.dataset.w; else delete Z.gem[id];
      geaendert(); polCheck(id); if (Z.tab === 'setup') zeigeSetup(); else zeigeBereich(Z.tab, { scroll: false });
      toast(t.dataset.w ? `Gemessen: ${t.dataset.w === 'p' ? 'Mitte +' : 'Mitte −'}` : 'Messung entfernt'); break;
    case 'dlg-zu': dialogZu(); break;
    case 'teilen': teilen(); break;
    case 'teilen-system':
      try { await navigator.share({ title: 'Mein Setup – Autark musizieren', url: setupLink() }); } catch { /* abgebrochen */ }
      break;
    case 'link-kopieren': toast((await kopieren(setupLink())) ? 'Link kopiert' : 'Kopieren ging nicht – Link markieren und kopieren'); { const f = $('#teil-feld'); if (f) f.select(); } break;
    case 'suchbegriff': toast((await kopieren(t.dataset.text)) ? `Kopiert: ${t.dataset.text}` : t.dataset.text); break;
    case 'gehe': zeigeBereich(t.dataset.b); break;
    case 'neu-laden': zeigeBereich(Z.tab); break;
    default: break;
  }
}

function fotoBeimOeffnen(e) {
  const d = e.target;
  if (!(d instanceof HTMLDetailsElement) || !d.open || !d.dataset.id) return;
  const platz = d.querySelector('.foto-platz');
  if (!platz || platz.dataset.fertig) return;
  platz.dataset.fertig = '1';
  const g = BYID[d.dataset.id]; if (!g) return;
  platz.innerHTML = '<h4>Bild</h4>' + fotoHtml(g);
  const img = platz.querySelector('img');
  if (img) {
    img.addEventListener('error', () => {
      if (img.dataset.alt && img.src !== img.dataset.alt) { img.src = img.dataset.alt; img.dataset.alt = ''; return; }
      platz.innerHTML = `<h4>Bild</h4><figure class="foto"><div class="leer art-${esc(g.art)}" style="padding:10px">${geraetSym(g.art)}<p class="klein leise">Foto gerade nicht erreichbar (z. B. offline) – <a href="${esc(g.bild.seite)}" target="_blank" rel="noopener noreferrer">Datei-Seite</a>, ${esc(g.bild.urheber || '')}, ${esc(g.bild.lizenz || '')}.</p></div></figure>`;
    });
  }
}

function ausHash(meldung) {
  const s = L.parseSetup(location.hash);
  if (!s.gefunden) return false;
  const bekannt = s.ids.filter((id) => BYID[id]);
  const fremd = s.ids.length - bekannt.length;
  // Eigenes Setup nicht stillschweigend verlieren, wenn ein fremder Link geöffnet wird
  if (Z.ids.length && Z.ids.join() !== bekannt.join()) Z.vorher = { ids: Z.ids.slice(), gem: { ...Z.gem }, box: Z.box };
  Z.ids = bekannt; Z.gem = Object.fromEntries(Object.entries(s.gem).filter(([id]) => BYID[id])); Z.box = s.box;
  merken();
  if (meldung) toast(`Setup aus dem Link: ${bekannt.length} ${bekannt.length === 1 ? 'Gerät' : 'Geräte'}${fremd ? `, ${fremd} unbekannt` : ''}`);
  return true;
}

// ---------- Service Worker ----------
function swStart() {
  if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
  navigator.serviceWorker.register('sw.js').then((reg) => {
    const zeigen = (w) => { if (!w) return; $('#update').classList.add('zeigen'); $('#update-jetzt').onclick = () => w.postMessage('jetzt'); };
    if (reg.waiting && navigator.serviceWorker.controller) zeigen(reg.waiting);
    reg.addEventListener('updatefound', () => {
      const n = reg.installing; if (!n) return;
      n.addEventListener('statechange', () => { if (n.state === 'installed' && navigator.serviceWorker.controller) zeigen(n); });
    });
  }).catch(() => { /* ohne Offline-Modus weiter */ });
  let neu = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (neu) return; neu = true; location.reload(); });
}

// ---------- Start ----------
async function start() {
  $('#logo').innerHTML = LOGO;
  $('#teilen-knopf').innerHTML = IC.teilen + '<span class="zahl" id="zahl" hidden></span>';
  for (const sp of document.querySelectorAll('#nav [data-i]')) sp.innerHTML = IC[sp.dataset.i] || '';
  const alt = await speicher.laden();
  if (alt && typeof alt === 'object') {
    for (const k of Object.keys(Z)) if (k in alt) Z[k] = alt[k];
    if (!Array.isArray(Z.ids)) Z.ids = [];
    if (!Z.gem || typeof Z.gem !== 'object') Z.gem = {};
  }
  if (Z.ruhig) document.documentElement.classList.add('ruhig');
  document.addEventListener('click', klick);
  document.addEventListener('toggle', fotoBeimOeffnen, true);
  $('#nav').addEventListener('click', (e) => { const b = e.target.closest('button[data-b]'); if (b) zeigeBereich(b.dataset.b); });
  $('#dlg').addEventListener('click', (e) => { if (e.target === e.currentTarget) dialogZu(); });
  try {
    const [g, p] = await Promise.all([lade('geraete'), lade('produkte')]);
    GER = g.geraete; GER_STAND = g.stand; BYID = Object.fromEntries(GER.map((x) => [x.id, x])); PROD = p;
    suchIndex = GER.map((x) => ({ g: x, m: normal(x.modell), t: ' ' + normal(`${x.hersteller} ${x.modell} ${L.ART[x.art] || x.art} ${x.art} ${x.stecker || ''}`) }));
  } catch (e) {
    console.warn(e);
    $('#b-setup').innerHTML = '<div class="karte"><b>Daten konnten nicht geladen werden.</b><p class="leise">Bitte mit Internet einmal neu laden – danach geht es auch offline.</p><button class="btn" type="button" onclick="location.reload()">Neu laden</button></div>';
    return;
  }
  const ausLink = ausHash(true);
  Z.ids = Z.ids.filter((id) => BYID[id]);
  hashSync();
  zahlKnopf();
  zeigeBereich(ausLink ? 'setup' : Z.tab, { scroll: false });
  window.addEventListener('hashchange', () => { if (ausHash(true)) zeigeBereich('setup'); });
  // Beim Verlassen sofort sichern (iPhone beendet Seiten oft ohne Vorwarnung)
  window.addEventListener('pagehide', () => { clearTimeout(merkTimer); speicher.speichern(Z); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { clearTimeout(merkTimer); speicher.speichern(Z); } });
  swStart();
}
function zahlKnopf() { const z = $('#zahl'); if (!z) return; z.hidden = !Z.ids.length; z.textContent = Z.ids.length; }
start();
