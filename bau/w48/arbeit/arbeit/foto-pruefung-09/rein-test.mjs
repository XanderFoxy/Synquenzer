// Node-Test der reinen Masken-Rechnung (masken.js) auf dem selbst erzeugten Testbild.
import { testbild, vergleiche } from './testbild.mjs';
import fs from 'fs';
const M = await import('../../arbeit/foto/masken.js');
const T = testbild(1024, 768);
const ergebnis = {};
const zeit = (f) => { const t0 = performance.now(); const r = f(); return [r, Math.round(performance.now() - t0)]; };
const roh = (m) => m;
// Ohne Modell
let c = M.kontext('ohne', T.fuehrung, T.gesichter);
let [r, ms] = zeit(() => M.rechneTeil(c, { quelle: 'haut', params: { toleranz: 50 } }));
ergebnis.hautOhneModell = { ...vergleiche(r.maske, T.wahr.haut), ms, text: r.info.text };
[r, ms] = zeit(() => M.rechneTeil(c, { quelle: 'himmel', params: {} }));
ergebnis.himmel = { ...vergleiche(r.maske, T.wahr.himmel), ms };
[r, ms] = zeit(() => M.rechneTeil(c, { quelle: 'farbe', params: { ref: M.referenz(c, { x: 0.3, y: 0.1 }), toleranz: 35, weich: 30 } }));
ergebnis.farbeHimmel = { ...vergleiche(r.maske, T.wahr.himmel), ms };
[r, ms] = zeit(() => M.rechneTeil(c, { quelle: 'luminanz', params: { ref: M.referenz(c, { x: 0.05, y: 0.9 })[0], toleranz: 20, weich: 20 } }));
ergebnis.luminanz = { ms, anteil: r.maske.daten.reduce((a, v) => a + (v > 127), 0) / r.maske.daten.length };
// Mit (ungenauem) Modell
c = M.kontext('mit', T.fuehrung, T.gesichter); M.setzeKlassen(c, [{ roh: T.roh, rect: [0, 0, 1, 1] }]);
[r, ms] = zeit(() => M.rechneTeil(c, { quelle: 'haut', params: { toleranz: 50 } }));
ergebnis.hautMitModell = { ...vergleiche(r.maske, T.wahr.haut), ms, info: r.info };
// Nur die Klassen allein (Vergleich: so viel Haut fände das Modell ohne Wachsen)
const nurKlassen = { b: 1024, h: 768, daten: new Uint8Array(1024 * 768) };
{ const A = await import('../../arbeit/foto/auswahl.js'); const k = A.maskeAusKlassen({ roh: T.roh }, [2, 3], 1024, 768); ergebnis.nurKlassenHaut = vergleiche(k, T.wahr.haut); }
for (const tol of [20, 80]) { [r, ms] = zeit(() => M.rechneTeil(c, { quelle: 'haut', params: { toleranz: tol } })); ergebnis['hautTol' + tol] = { ...vergleiche(r.maske, T.wahr.haut), ms }; }
[r, ms] = zeit(() => M.rechneTeil(c, { quelle: 'person', params: {} }));
ergebnis.person = { ...vergleiche(r.maske, T.wahr.person), ms };
[r, ms] = zeit(() => M.rechneTeil(c, { quelle: 'himmel', params: {} }));
ergebnis.himmelMitModell = { ...vergleiche(r.maske, T.wahr.himmel), ms };
// Kombination: Person minus Haut = Kleidung+Haare
[r, ms] = zeit(() => M.baueMaskeV2({ id: 'm1', teile: [{ quelle: 'person', modus: 'plus', params: {} }, { quelle: 'haut', modus: 'minus', params: { toleranz: 50 } }], weich: 0, verfeinern: false, umkehren: false }, c, 2048, 1536, { sichern: true }));
ergebnis.kombi = { ms, b: r.maske.b, anteil: +r.anteil.toFixed(3), neu: r.teile.map((t) => !!t.neu) };
console.log(JSON.stringify(ergebnis, null, 1));
fs.writeFileSync(new URL('./rein-test.json', import.meta.url), JSON.stringify(ergebnis, null, 1));
// PGM-Bilder zum Ansehen
const pgm = (m, f) => { const kopf = Buffer.from(`P5 ${m.b} ${m.h} 255\n`); fs.writeFileSync(new URL(f, import.meta.url), Buffer.concat([kopf, Buffer.from(m.daten)])); };
pgm(M.rechneTeil(c, { quelle: 'haut', params: { toleranz: 50 } }).maske, './haut-mit.pgm');
pgm(M.rechneTeil(M.holeKontext('ohne'), { quelle: 'haut', params: { toleranz: 50 } }).maske, './haut-ohne.pgm');
pgm(M.rechneTeil(c, { quelle: 'himmel', params: {} }).maske, './himmel.pgm');
// Ohne Modell, Tipp auf den linken Arm: Gesicht bleibt, Arm kommt dazu
{ const c3 = M.kontext('ohne2', T.fuehrung, T.gesichter); const r3 = M.rechneTeil(c3, { quelle: 'haut', params: { toleranz: 50, punkt: { x: 260 / 1024, y: 450 / 768 } } });
  const v = vergleiche(r3.maske, T.wahr.haut); console.log('hautOhneModellTippArm', JSON.stringify(v)); ergebnis.hautOhneModellTippArm = v; fs.writeFileSync(new URL('./rein-test.json', import.meta.url), JSON.stringify(ergebnis, null, 1)); }
