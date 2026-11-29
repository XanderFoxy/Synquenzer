// Baut die schlanken App-Daten aus den Recherche-Dateien (nur lesen!) -> weihnachten-app/daten/
// Aufruf: node _bau/daten-bauen.js
'use strict';
const fs = require('fs');
const path = require('path');
const APP = path.resolve(__dirname, '..');
const QUELLE = path.resolve(APP, '..', 'musik');
const ZIEL = path.join(APP, 'daten');
fs.mkdirSync(path.join(ZIEL, 'noten'), { recursive: true });

const lies = (f) => JSON.parse(fs.readFileSync(path.join(QUELLE, 'daten', f), 'utf8'));
const welt = lies('weihnachten-welt.json');
const extras = lies('weihnachten-extras.json');
const gesch = lies('weihnachten-geschichte.json');

// --- Marken-/Produktnamen aus Oberflächentexten nehmen (Regel: keine Marken in der App) ---
const ERSATZ = [
  [/ für Decca auf\./g, ' auf.'],
  [/ als Decca 18429 A im 78er-Album/g, ' im 78er-Album'],
  [/Decca 18429 A, /g, ''],
  [/Studioaufnahme für Decca in/g, 'Studioaufnahme in'],
  [/Veröffentlichung: Decca 18429 A im Album/g, 'Veröffentlichung im Album'],
  [/der Billboard-Charts/g, 'der US-Charts'],
  [/, zum Beispiel beim Notenverlag Hal Leonard \(Klavier\/Gesang\/Gitarre\)/g, ' von Musikverlagen'],
  [/; offizielle Ausgaben z\. B\. Hal Leonard\./g, '; es gibt lizenzierte Notenausgaben.'],
  [/ \(Billboard Hot 100\)/g, ''],
  [/ \(Billboard\)/g, ''],
  [/ \(Columbia 38610\)/g, ''],
  [/; Columbia brachte es im September 1949 als Kinderplatte heraus \(Nr\. 38610\), eigentlich als/g, '; im September 1949 erschien es als Kinderplatte, eigentlich als'],
  [/Veröffentlichung: Columbia 38610\./g, 'Veröffentlichung als Kinderplatte.'],
  [/das erste Peanuts-Fernsehspecial\. Coca-Cola gab es in Auftrag, in/g, 'das erste Fernsehspecial mit den Comicfiguren von Charles M. Schulz. Ein Werbekunde gab es in Auftrag, in'],
  [/Die Fernsehleute von CBS/g, 'Die Fernsehleute des Senders'],
  [/Peanuts-Zeichner Charles M\. Schulz/g, 'Zeichner Charles M. Schulz'],
  [/für die Peanuts-Musik/g, 'für die Musik zu den Zeichentrickfilmen'],
  [/ \(Fantasy Records, Dezember 1965\)/g, ' (Dezember 1965)'],
  [/ bei Fantasy Records\./g, '.'],
  [/ auf CBS\./g, ' im US-Fernsehen.'],
  [/Peanuts-Figuren ebenfalls geschützt/g, 'die Comicfiguren sind ebenfalls geschützt'],
  [/ bei Epic heraus/g, ' heraus'],
  [/Single bei Epic \(/g, 'Single ('],
  [/ \(1986, Columbia USA \/ Epic Japan\)/g, ' (1986)'],
  [/ \(Columbia, Ende Oktober 1994\)/g, ' (Ende Oktober 1994)'],
  [/Album „Merry Christmas“ \(Columbia\)\./g, 'Album „Merry Christmas“.'],
  [/der US-Hot-100/g, 'der US-Single-Charts'],
  [/US-Hot-100/g, 'US-Single-Charts'],
];
const MARKEN = /\b(Decca|Columbia|Epic|Fantasy Records|Hal Leonard|Coca|Billboard|CBS|Peanuts|KFC|Kentucky)\b/;
function saeubern(x) {
  if (typeof x === 'string') { let s = x; for (const [a, b] of ERSATZ) s = s.replace(a, b); return s; }
  if (Array.isArray(x)) return x.map(saeubern);
  if (x && typeof x === 'object') { const o = {}; for (const k of Object.keys(x)) o[k] = saeubern(x[k]); return o; }
  return x;
}
const ohne = (o, ...k) => { const r = { ...o }; for (const z of k) delete r[z]; return r; };
const alsListe = (q) => (q == null ? [] : Array.isArray(q) ? q : [q]);

// --- Kalender (24 Türchen) ---
const kalender = {
  hinweis: 'Jedes Türchen öffnet sich an seinem Tag (deutsche Zeit).',
  tuerchen: extras.adventskalender.map((t) => {
    const r = { tag: t.tag, art: t.art, titel: t.titel, inhalt: t.inhalt };
    r.inhalt = r.inhalt.replace('(„Im Lande des Christkinds“) Um', '(„Im Lande des Christkinds“). Um');
    const q = alsListe(t.quelle); if (q.length) r.quelle = q;
    if (t.verweis) r.verweis = t.verweis;
    if (t.verweis_2) r.verweis_2 = t.verweis_2;
    if (t.lied_titel) r.lied = t.lied_titel;
    if (t.loesung) r.loesung = t.loesung;
    if (t.advent_sonntag) r.advent = t.advent_sonntag;
    return r;
  }),
};

// --- Gedichte ---
const gedichte = extras.gedichte.map((g) => {
  const ab = /Wikipedia/.test(g.pruefung) && !/^Text nach der gängigen/.test(g.pruefung) ? 'quelle' : 'gaengig';
  return {
    id: g.id, titel: g.titel, autor: g.autor, lebensdaten: g.lebensdaten, jahr: g.jahr || null, sprache: g.sprache,
    kurz: g.kurz, text: g.text,
    beleg: g.quelle && g.quelle.beleg || null, wikisource: g.quelle && g.quelle.wikisource || null,
    erstdruck: g.quelle && g.quelle.original || null,
    abgleich: /Wortlaut so übernommen|abgeglichen|verglichen/.test(g.pruefung) ? 'teil' : 'gaengig',
  };
});

// --- Rezepte ---
const rezepte = extras.rezepte.map((r) => ohne(r));

// --- Welt ---
const weltApp = {
  ursprung: welt.ursprung.map((u) => ohne(u, 'nur_intern')),
  laender: welt.laender.map((l) => ohne(l, 'nur_intern')),
  dazu: welt.was_dazugehoert.map((w) => ohne(w)),
};

// --- Lieder-Artikel ---
const lieder = gesch.artikel.map((a) => {
  const r = saeubern(ohne(a, 'sicherheit'));
  r.bilder = (r.bilder || []).filter((b) => !/Etikett|Single von|Plattenlabel/i.test(a.bilder.find((x) => x.datei_url === b.datei_url).titel));
  r.quellen = (r.quellen || []).filter((q) => !/Hal Leonard|halleonard/i.test(q.titel + q.url));
  r.noten = (a.noten_dateien || []).map((n) => ({ datei: n.datei, inhalt: saeubern(n.inhalt), hinweis: n.hinweis || null }));
  delete r.noten_dateien;
  if (r.bekannte_aufnahme) {
    const b = r.bekannte_aufnahme;
    r.bekannte_aufnahme = { interpret: b.interpret, jahr: b.jahr, chart: b.chart ? { land: b.chart.land, platz: b.chart.platz } : null, hinweis: b.hinweis || null };
  }
  return r;
});

// --- Schreiben + Prüfen ---
const dateien = { 'kalender.json': kalender, 'gedichte.json': gedichte, 'rezepte.json': rezepte, 'welt.json': weltApp, 'lieder-artikel.json': lieder };
let fehler = 0;
for (const [f, d] of Object.entries(dateien)) {
  const s = JSON.stringify(d);
  const m = s.match(MARKEN);
  if (m) { console.error('MARKE in', f, '→', m[0], s.slice(Math.max(0, m.index - 80), m.index + 40)); fehler++; }
  fs.writeFileSync(path.join(ZIEL, f), s);
  console.log(f.padEnd(22), (s.length / 1024).toFixed(1), 'KB');
}
for (const f of fs.readdirSync(path.join(QUELLE, 'noten'))) {
  if (f.endsWith('.musicxml')) fs.copyFileSync(path.join(QUELLE, 'noten', f), path.join(ZIEL, 'noten', f));
}
// Verweise im Kalender prüfen
const ids = new Set([...gedichte.map((g) => g.id), ...rezepte.map((r) => r.id)]);
for (const t of kalender.tuerchen) for (const v of [t.verweis, t.verweis_2]) if (v && !ids.has(v)) { console.error('Verweis fehlt:', t.tag, v); fehler++; }
if (kalender.tuerchen.length !== 24) { console.error('Nicht 24 Türchen'); fehler++; }
console.log(fehler ? 'FEHLER: ' + fehler : 'ok, Noten kopiert:', fs.readdirSync(path.join(ZIEL, 'noten')).length);
process.exit(fehler ? 1 : 0);
