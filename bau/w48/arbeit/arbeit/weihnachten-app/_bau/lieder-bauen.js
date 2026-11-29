// Baut daten/lieder.json aus der Recherche-Liste arbeit/musik/daten/weihnachten.json (nur lesen!)
// Aufruf: node _bau/lieder-bauen.js
// Regeln: keine Label-/Laden-/Markennamen in Oberflächentexten; Kaufknöpfe in Xanders Reihenfolge
//   (1. Original-Single/-Album, 2. nächstliegende Original-Quelle, 3. Sammelalbum nur als letzter Ausweg, markiert)
'use strict';
const fs = require('fs');
const path = require('path');
const APP = path.resolve(__dirname, '..');
const QUELLE = path.resolve(APP, '..', 'musik', 'daten', 'weihnachten.json');
const ZIEL = path.join(APP, 'daten', 'lieder.json');
if (!fs.existsSync(QUELLE)) { console.error('Quelle fehlt:', QUELLE); process.exit(1); }
const roh = JSON.parse(fs.readFileSync(QUELLE, 'utf8'));

const LABELS = ['RCA Victor', 'RCA', 'Decca', 'Columbia', 'Capitol', 'Motown', 'Tamla', 'Reprise', 'Mercury', 'Asylum', 'Atlantic', 'Chess', 'Bluebird',
  'Epic', 'CBS', 'EMI', 'Parlophone', 'Polydor', 'DJM', 'MCA', 'Geffen', 'Stiff', 'Magnet', 'Island', 'RBMG', 'Republic', 'Verve', 'A&M', 'Harvest', 'RAK',
  'Phonogram', 'Warner Bros\\.', 'Warner', 'Philles Records', 'Philles', 'Eterna', 'Apple Records', '20th Century Fox', 'ZE'];
const L = '(?:' + LABELS.join('|') + ')';
const ERSATZ = [
  [/A Christmas Gift for You from Philles Records/g, 'A Christmas Gift for You'],
  [/\(1963, später '… from Phil Spector'\)/g, '(1963)'],
  [/MGM-Musical/g, 'Film-Musical'],
  [/ – dann als Compilation markieren\./g, ' – das ist dann ein Sammelalbum, kein Original-Album.'],
  [/ \(dann als Compilation markieren\)/g, ' (das ist dann ein Sammelalbum)'],
  [/dann als Compilation markieren/g, 'dann ist es ein Sammelalbum'],
  [/Tipp für den Original-Finder: /g, 'Tipp: '],
  [/für den Original-Finder/g, 'für die Original-Suche'],
  [/die Decca-Aufnahme bzw\. das/g, 'die Single von 1944 bzw. das'],
  [/Nur die Decca-Aufnahme vom/g, 'Nur die Aufnahme vom'],
  [/ Die erweiterte Neuausgabe von 1999 heißt 'Rockin' Around the Christmas Tree: The Decca Christmas Recordings'\./g, ' Es gibt eine erweiterte Neuausgabe von 1999.'],
  [/für das Weihnachtsalbum des Labels Philles geschrieben/g, "für das Weihnachtsalbum 'A Christmas Gift for You' geschrieben"],
  [/auf Capitol-Weihnachtssammlungen/g, 'auf Weihnachtssammlungen'],
  [/ \(RCA Victor Red Seal\)/g, ''],
  [/, RCA Victor Red Seal\)/g, ')'],
  [/dem ZE-Sampler/g, 'dem Label-Sampler'],
  [/für den Weihnachts-Sampler des Labels ZE/g, 'für einen Weihnachts-Sampler ihres Plattenlabels'],
  [/Die Eterna-EP/g, 'Die EP'],
  [/Eterna-EP/g, 'EP'],
  [/ \(Decca 1945, heute auch als 'White Christmas' bei MCA\/Geffen\)/g, " (1945, heute auch als 'White Christmas' erhältlich)"],
  [/; in den USA bei Warner Bros\./g, '.'],
  [/ \(24\.10\.1934, Decca 264A\)/g, ' (24.10.1934)'],
  [/Billboard[- ]Hot[- ]100/g, 'US-Single-Charts'],
  [/Billboard-Charts/g, 'US-Charts'],
  [/Billboard/g, 'US-Charts'],
  [/Apple-Music-Suchlink/g, 'Suchlink'],
  [/iTunes[^ ,.;)]*/g, 'Musik-Laden'],
  [/YouTube-Suche\.?/g, 'Video-Suche.'],
  // Label in Klammern: „(Capitol)“, „(RCA Victor)“, „(Benefiz-Sampler, A&M)“, „(Verve, 1960)“, „(Capitol, 1959)“
  [new RegExp(',\\s*' + L + '(?:\\s+[0-9][\\w-]*)?\\)', 'g'), ')'],
  [new RegExp('\\(' + L + '(?:\\s+[0-9][\\w-]*)?,\\s*', 'g'), '('],
  [new RegExp('\\s*\\(' + L + '(?:\\s*/\\s*' + L + ')*(?:\\s+[0-9][\\w-]*)?\\)', 'g'), ''],
  [new RegExp('\\s+(?:bei|für)\\s+' + L + '(?=[\\s.,;)])', 'g'), ''],
];
const MARKEN = new RegExp('\\b(?:' + LABELS.join('|') + '|iTunes|Apple Music|Spotify|YouTube|Musicnotes|Hal Leonard|Coca|Peanuts|MGM|Billboard)\\b');
function saeubern(s) {
  if (typeof s !== 'string') return s;
  let t = s;
  for (const [a, b] of ERSATZ) t = t.replace(a, b);
  return t.replace(/\s{2,}/g, ' ').replace(/\s+([.,;)])/g, '$1').trim();
}
const reste = [];
function pruefe(id, feld, s) { if (typeof s === 'string' && MARKEN.test(s)) reste.push(id + '.' + feld + ': ' + s); return s; }
const RANG = { original: 0, naechstes_original: 1, compilation: 2 };
const NOTEN_LINK = { gemeinfrei_suche: 'Gemeinfreie Noten suchen', text_gemeinfrei_suche: 'Liedtext suchen (gemeinfrei)' };

const lieder = roh.lieder.map((x) => {
  const id = x.id;
  const t = (feld, s) => pruefe(id, feld, saeubern(s));
  const liedgut = x.typ === 'liedgut';
  const o = { id, titel: x.titel, typ: liedgut ? 'liedgut' : 'hit', gruppe: x.gruppe, jahr: x.jahr };
  if (!liedgut || !/^traditionell/.test(x.interpret || '')) o.interpret = t('interpret', x.interpret);
  if (x.chart && (x.chart.platz || x.chart.hinweis)) {
    o.chart = { land: x.chart.land || null, platz: x.chart.platz || null, wochen: x.chart.wochen || null, hinweis: t('chart', x.chart.hinweis || '') || null };
    if (x.chart.weitere && x.chart.weitere.length) o.chart.weitere = x.chart.weitere.map((w) => ({ land: w.land, platz: w.platz || null, hinweis: t('chart.weitere', w.hinweis || '') || null }));
  }
  const e = x.erstveroeffentlichung;
  if (e) o.erst = { art: e.art, titel: t('erst.titel', e.titel), jahr: e.jahr || null, hinweis: t('erst.hinweis', e.hinweis || '') || null };
  if (x.original_album) o.album = { titel: t('album', x.original_album.titel), jahr: x.original_album.jahr || null };
  o.kaufen = (x.kaufen || []).filter((k) => /^https:\/\/music\.apple\.com\//.test(k.link || ''))
    .sort((a, b) => (RANG[a.art] ?? 3) - (RANG[b.art] ?? 3))
    .map((k) => ({ art: k.art in RANG ? k.art : 'compilation', link: k.link, hinweis: t('kaufen', k.hinweis || '') || null }));
  if (x.komponist_texter) o.von = t('von', x.komponist_texter);
  if (x.entstehung) o.entstehung = t('entstehung', x.entstehung);
  if (x.hintergrund) o.hintergrund = t('hintergrund', x.hintergrund);
  if (x.weitere_bekannte_fassungen && x.weitere_bekannte_fassungen.length) {
    o.fassungen = x.weitere_bekannte_fassungen.map((f) => ({ interpret: t('fassung', f.interpret), jahr: f.jahr || null, auf: t('fassung.auf', f.erschienen_auf || '') || null, hinweis: t('fassung.hinweis', f.hinweis || '') || null }));
  }
  if (x.noten) {
    o.noten = { frei: !!x.noten.gemeinfrei, hinweis: t('noten', x.noten.hinweis || '') || null };
    const links = (x.noten.quellen || []).filter((q) => NOTEN_LINK[q.art]).map((q) => ({ titel: NOTEN_LINK[q.art], url: q.url }));
    if (x.noten.gemeinfrei && links.length) o.noten.links = links;
  }
  o.quellen = (x.quellen || []).filter((q) => typeof q === 'string' && /^https:\/\//.test(q));
  o.geprueft = x.sicherheit === 'geprüft';
  if (x.ungeprueft && x.ungeprueft.length) o.offen = x.ungeprueft.map((u) => t('offen', u)).filter((u) => !/Label/i.test(u));
  if (o.offen && !o.offen.length) delete o.offen;
  return o;
});

const aus = {
  stand: roh.stand || roh.erstellt || null,
  anzahl: lieder.length,
  hinweis: 'Interpret = wer das Lied zuerst zum Hit machte. Kauf-Links öffnen eine Suche im Musik-Laden; dort die Aufnahme mit passendem Jahr und Album wählen. Belege stammen aus der verlinkten Enzyklopädie.',
  lieder,
};
const s = JSON.stringify(aus);
fs.writeFileSync(ZIEL, s);
const ids = new Set(); let doppelt = 0; lieder.forEach((l) => { if (ids.has(l.id)) doppelt++; ids.add(l.id); });
console.log('lieder.json', (s.length / 1024).toFixed(1), 'KB ·', lieder.length, 'Lieder · ohne Kauf-Link:', lieder.filter((l) => !l.kaufen.length).length, '· doppelte IDs:', doppelt);
if (reste.length) { console.error('MARKEN-RESTE (' + reste.length + '):\n' + reste.join('\n')); process.exit(1); }
console.log('ok, keine Marken-Reste');
