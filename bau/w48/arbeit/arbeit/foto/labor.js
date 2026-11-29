// Bildwerk – Labor (0.6): Mehrband-Schärfe, Licht & Schatten (Abwedeln/Nachbelichten), Bereiche nach Farbe, Haarfarbe,
// Hintergrund-Fokus. 0.8: Kunstwerk auf einen Tipp (kunstVorbereiten), Tonwert-Wächter toene(), Schärfe auf einen Tipp. Import ohne Nebenwirkung, kein DOM → läuft im Haupt-Faden und im Rechen-Worker (reine Teile).
//
// ================================================================ SCHNITTSTELLE (für die Oberfläche, Teil 2)
// Laden:     const L = await app.labor();          // lädt dieses Modul einmal und registriert die Stufen
// Schritte:  app.aendere((d) => { d.schritte.push(L.mehrbandSchritt({ haare: 30 })); return d; }, { name: 'Schärfe' });
//            Werte ändern wie gewohnt über app.aendere(…, { zusammenfassen: 'mb-haare' }); die Vorschau rechnet sofort.
// Ansicht beim Ziehen (nur Bildschirm, nie Export/Undo):
//            L.zeigeBand(app, schrittId, 1…5) · L.zeigeKarte(app, schrittId) · L.zeigeMaske(app, schrittId) · L.ansichtAus(app)
//
// Schritt-Arten (params; Zahlen sind Reglerwerte wie in der Oberfläche):
//  'mehrband'  fein, haare, textur, kanten, plastizitaet  −100…100 (+ schärfen, − beruhigen)
//              rauschSchwelle 0…100 (Std 40), halo 0…100 (Std 60 = Überschwinger stark begrenzt), hautschutz 0…100 (Std 60),
//              hautRaster: Raster-ID einer Hautmaske (sonst Schätzung, nur wenn Gesichter erkannt sind)
//              Bänder (Quellpixel): fein ≈ 0,5–1 px · haare ≈ 1–2 px · textur ≈ 2–4 px · kanten ≈ 5–10 px · plastizitaet ≈ 20–60 px
//              (bei 12 MP; Plastizität wächst mit der Bildgröße). L.bandSichtbarkeit(pxProQuelle): welche Bänder die Vorschau zeigen kann.
//              L.autoSchaerfe(app) → { fein, haare, textur, kanten, plastizitaet, rauschSchwelle, hautschutz, grund, energie }
//  'plastik'   stil 'dezent'|'plastisch'|'malerisch', staerke 0…100, auto true/false (automatische Licht-/Schatten-Karte),
//              fein { licht, mikro, glanz, rand, farbe, malen } 0…100 (50 = wie der Stil), pinselStaerke 0…100,
//              pinsel.striche [{ id, punkte:[{x,y}] (Quelle normiert), radius (Anteil kurze Seite), haerte 0…1,
//              deckkraft 0…1, modus 'abwedeln'|'nachbelichten' }]. Malen: L.malePinsel(app, schrittId, strich).
//  'bereich'   punkt {x,y}, ziel [L,a,b] (OKLab, beim Antippen gemessen), modus 'zusammen'|'ueberall', toleranz 0…100,
//              weich 0…100, belichtung −3…3 (EV), lichter −100…100, leuchten 0…100, waerme −100…100, saettigung −100…100.
//              Anlegen: const s = await L.neuerBereich(app, punkt, { modus, toleranz }); dann push. Neu antippen: L.bereichPunkt(…).
//              Jeder Bereich ist ein eigener Schritt = eine Ebene (Ebenen-Blatt: an/aus, Deckkraft).
//  'haarfarbe' farbe '#rrggbb', staerke 0…100, helligkeit −100…100 (Struktur bleibt), glanz 0…100 (Lichter neutral halten);
//              braucht schritt.maske (MaskenRef). Maske: await L.haarMaske(app) (Modell „Haare fein“ 0,8 MB, sonst
//              „Haut, Haare, Kleidung“) – ohne Modell die Auswahl-Werkzeuge Farbe/Pinsel nutzen. Farben: L.HAARFARBEN.
//  'fokus'     unschaerfe, abdunkeln, entsaettigen, kante, lichter 0…100; maskeArt 'motiv'|'hintergrund'; braucht schritt.maske
//              (Motiv- oder Hintergrundmaske). Maske: await L.motivMaske(app) (Modell „Haut, Haare, Kleidung“) oder Auswahl „Antippen“.
//  'kunst'     (0.8) stil 'natuerlich'|'plastisch'|'dramatisch'|'lowkey'|'highkey', staerke 0…150 (Std 100), fein { licht, umgebung,
//              form, details, farbe } 0…100 (50 = Stil), karte (Raster-ID der Motiv-Karte), mess { eMo, eBg }, kal/kalLicht (eingemessen).
//              Anlegen: const p = await L.kunstVorbereiten(app, { stil }); push(L.kunstSchritt(p)). Ansicht: L.zeigeKarte = Motiv-Karte.
// Tonwert-Wächter (0.8): alle Labor-Stufen begrenzen mit toene(l0, e) (weiche Schulter/Fuß), gl.js wendet dieselbe Kurve am Ende
//              der ganzen Kette an (kein neues Clipping durch irgendeinen Regler). L.schaerfeEinTipp(app) → Werte für mehrbandSchritt.
// Masken aus Modellen werfen BildwerkFehler(KEIN_MODELL), wenn das Modell nicht im Cache liegt: vorher L.modellBedarf(zweck)
// prüfen und mit modelle.modellUI fragen (lädt nie still).
//
// Technik: alles in WebGL2-Shadern. Feine Bänder werden live auf dem aktuellen Bild gerechnet (Gauß-Differenzen, weiches
// Entkernen unter der Rauschschwelle, Überschwinger auf das örtliche Min/Max geklemmt). Großräumige Teile (Plastizität,
// Licht-/Schatten-Karte, Leuchten) kommen aus globalen Karten, die einmal je Bild auf dem Arbeitsbild gerechnet werden
// (ctx.karte) → Regler ziehen kostet nur den letzten Durchgang, Kacheln beim Export brauchen keinen großen Rand und
// sind nahtlos. Kantenschutz der großen Bänder: geführte Filter (He et al.) mit Halo-Bremse.
import { STUFE, ART, STANDARD, neuerSchritt, neueId, BildwerkFehler, FEHLER, KLASSE, gesichtsKopie } from './typen.js';
import { wbMatrix } from './regler.js';

export const LABOR_ARTEN = Object.freeze([ART.MEHRBAND, ART.PLASTIK, ART.BEREICH, ART.HAARFARBE, ART.FOKUS, ART.KUNST, ART.LICHTFORM]);

// ================================================================ Definitionen
/** Schärfe-Bänder. sigma = Gauß-Stufe in Quellpixeln (Band k = G(k−1) − G(k)); plastizitaet = Kanten-erhaltend (Karte). */
export const BAENDER = Object.freeze([
  { id: 'fein', titel: 'Feinste Details', beschreibung: 'Wimpern, Iris, Fasern (≈ 0,5–1 px)', sigma: 0.7 },
  { id: 'haare', titel: 'Haare', beschreibung: 'Strähnen, feine Linien (≈ 1–2 px)', sigma: 1.5 },
  { id: 'textur', titel: 'Textur / Gewebe', beschreibung: 'Stoff, Haut, Laub (≈ 2–4 px)', sigma: 3.2 },
  { id: 'kanten', titel: 'Kanten / Architektur', beschreibung: 'Konturen, Fenster, Gebäude (≈ 5–10 px)', sigma: 8.0 },
  { id: 'plastizitaet', titel: 'Plastizität / Klarheit', beschreibung: 'Örtlicher Kontrast der Formen (≈ 20–60 px)', sigma: null },
]);
/**
 * 1.0 Stufen im BILDMASSSTAB (σ als Anteil der kurzen Seite): bei Ansicht als ganzes Bild (Handy, Vorschau, geteiltes Foto)
 * sichtbar, im Export gleich stark. Struktur ≈ 2,4 px / Kontur ≈ 10 px bei 12 MP (≈ 0,8 / 3,2 px in der 1284er-Vorschau).
 */
export const BILD_BAENDER = Object.freeze([
  { id: 'struktur', titel: 'Struktur', beschreibung: 'Haare, Augen, Stoff – im ganzen Bild sichtbar', anteil: 0.0008, min: 0.6 },
  { id: 'kontur', titel: 'Kontur', beschreibung: 'Kanten und Formen knackig – im ganzen Bild sichtbar', anteil: 0.0033, min: 1.6 },
]);
const GI_MAX = [3.6, 2.6];
const G_MAX = [2.4, 2.0, 1.6, 1.2], G5_MAX = 0.9;        // Verstärkung bei Regler 100
const SIGMA_MIN = [0.5, 0.8, 1.3, 2.0];                 // kleinste Gauß-Stufe in der aktuellen Auflösung (Vorschau verkleinert)
const RAUSCH_BAND = [0.715, 0.295, 0.133, 0.069];       // Anteil (σ) weißen Rauschens je Band – gemessen mit bandEnergie (nu)
const R5 = [20, 60];                                     // Plastizität: Kastenradius der zwei Basen (Quellpixel bei 12 MP)

/** Stil-Vorgaben „Licht und Schatten“ (Faktoren; Feinregler 50 = 1×). */
export const PLASTIK_STILE = Object.freeze({
  dezent: { titel: 'Dezent', licht: 0.55, mikro: 0.25, glanz: 0.25, rand: 0.25, farbe: 0.5, malen: 0.0, kurve: 0.10 },
  plastisch: { titel: 'Plastisch', licht: 1.0, mikro: 0.45, glanz: 0.5, rand: 0.45, farbe: 0.8, malen: 0.0, kurve: 0.22 },
  malerisch: { titel: 'Intensiv-malerisch', licht: 1.5, mikro: 0.3, glanz: 0.8, rand: 0.7, farbe: 1.1, malen: 0.55, kurve: 0.35 },
});
/** Vorschläge für die Haarfarbe (eigene Werte). */
export const HAARFARBEN = Object.freeze([
  { id: 'hellblond', titel: 'Hellblond', farbe: '#c9a46a' }, { id: 'goldblond', titel: 'Goldblond', farbe: '#b8863b' },
  { id: 'kupfer', titel: 'Kupfer', farbe: '#a4522a' }, { id: 'kastanie', titel: 'Kastanie', farbe: '#6b3a24' },
  { id: 'dunkelbraun', titel: 'Dunkelbraun', farbe: '#3d2618' }, { id: 'aschbraun', titel: 'Aschbraun', farbe: '#6a5a4c' },
  { id: 'schwarz', titel: 'Schwarz', farbe: '#1c1716' }, { id: 'rose', titel: 'Rosé', farbe: '#c77a8a' },
  { id: 'blau', titel: 'Blau', farbe: '#3a5a9a' }, { id: 'violett', titel: 'Violett', farbe: '#6a3f8a' },
]);

// ================================================================ reine Hilfen (Node-/Worker-testbar)
const klemme = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const glatt = (a, b, x) => { const t = klemme((x - a) / (b - a || 1e-9)); return t * t * (3 - 2 * t); };
const zahl = (v, std = 0) => (typeof v === 'number' && isFinite(v) ? v : std);
const kod = (v) => (v <= 0.0031308 ? 12.92 * Math.max(v, 0) : 1.055 * Math.pow(v, 1 / 2.4) - 0.055);
const linear = (v) => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
/** linear sRGB → OKLab */
export function okLab(r, g, b) {
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b),
    s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}
/** '#rrggbb' → OKLCh [L, C, h (Bogenmaß)] */
export function hexZuOklch(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || '').trim()); const n = m ? parseInt(m[1], 16) : 0x8a4b2a;
  const [L, a, b] = okLab(linear(((n >> 16) & 255) / 255), linear(((n >> 8) & 255) / 255), linear((n & 255) / 255));
  return [L, Math.hypot(a, b), Math.atan2(b, a)];
}
/** Pixel je Quellpixel → je Band: Anteil, den die Vorschau zeigen kann (1 = voll, klein = erst beim Hineinzoomen sichtbar). */
export function bandSichtbarkeit(pxProQuelle = 1) {
  return BAENDER.map((b, k) => { if (b.sigma == null) return { id: b.id, anteil: 1, sichtbar: true }; const a = sigmaEff(pxProQuelle)[k].a; return { id: b.id, anteil: a, sichtbar: a > 0.5 }; });
}
function sigmaEff(px) { return BAENDER.slice(0, 4).map((b, k) => { const r = b.sigma * px, e = Math.max(r, SIGMA_MIN[k]); return { s: e, a: Math.min(1, (r / e) ** 2) }; }); }
/** Rauschen (σ kodierte Luma) in der aktuellen Auflösung (wie looks.js). */
function rauschJetzt(analyse, px = 1) { const s = analyse?.rauschen?.sigmaL ?? 0.004; return s * Math.min(1, Math.pow(Math.max(0.05, px), 0.75)); }
const groesseFaktor = (kurzQuelle) => klemme((kurzQuelle || 3024) / 3024, 0.5, 2);

/** Bereich: Farbabstand-Grenzen aus Toleranz/Weichheit (gleich für Shader und CPU-Grenze). */
export function bereichGrenzen(toleranz = 35, weich = 30) {
  const t = klemme(zahl(toleranz, 35) / 100), w = klemme(zahl(weich, 30) / 100), T = 0.012 + 0.22 * Math.pow(t, 1.4);
  return { gr: [T * (1 - 0.55 * w), T * (1 + 0.45 * w) + 0.004], gew: [1.0, 1.45] };
}
function aehnlich(L, A, B, z, g) {
  const dL = (L - z[0]) * g.gew[0], da = (A - z[1]) * g.gew[1], db = (B - z[2]) * g.gew[1];
  return 1 - glatt(g.gr[0], g.gr[1], Math.sqrt(dL * dL + da * da + db * db));
}
/** Zielfarbe (OKLab, Mittel 5×5) am Punkt (normiert) eines linearen Bildes (BildF32). */
export function bereichZiel(bild, punkt) {
  const { b, h } = bild, k = bild.kanaele || 4, x0 = Math.round(klemme(punkt.x) * (b - 1)), y0 = Math.round(klemme(punkt.y) * (h - 1));
  let s0 = 0, s1 = 0, s2 = 0, n = 0;
  for (let y = Math.max(0, y0 - 2); y <= Math.min(h - 1, y0 + 2); y++) for (let x = Math.max(0, x0 - 2); x <= Math.min(b - 1, x0 + 2); x++) {
    const i = (y * b + x) * k, o = okLab(Math.max(0, bild.daten[i]), Math.max(0, bild.daten[i + 1]), Math.max(0, bild.daten[i + 2])); s0 += o[0]; s1 += o[1]; s2 += o[2]; n++;
  }
  return [s0 / n, s1 / n, s2 / n].map((v) => Math.round(v * 1e5) / 1e5);
}
/** „Nur zusammenhängend“: Füllen ab dem Punkt über ähnliche Pixel, geschlossen + leicht geweitet → MaskeU8 (Bildgröße).
 *  Die genaue Kante kommt im Shader aus dem Farbabstand in voller Auflösung; diese Grenze sagt nur, WELCHE Fläche. */
export function bereichGate(bild, p) {
  const { b, h } = bild, n = b * h, k = bild.kanaele || 4, z = p.ziel, g = bereichGrenzen(p.toleranz, p.weich), sim = new Float32Array(n);
  for (let i = 0; i < n; i++) { const o = okLab(Math.max(0, bild.daten[i * k]), Math.max(0, bild.daten[i * k + 1]), Math.max(0, bild.daten[i * k + 2])); sim[i] = aehnlich(o[0], o[1], o[2], z, g); }
  let sx = Math.round(klemme(p.punkt?.x ?? 0.5) * (b - 1)), sy = Math.round(klemme(p.punkt?.y ?? 0.5) * (h - 1));
  if (sim[sy * b + sx] < 0.3) { let best = -1; for (let y = Math.max(0, sy - 4); y <= Math.min(h - 1, sy + 4); y++) for (let x = Math.max(0, sx - 4); x <= Math.min(b - 1, sx + 4); x++) if (sim[y * b + x] > best) { best = sim[y * b + x]; sx = x; sy = y; } }
  const drin = new Uint8Array(n), stapel = new Int32Array(n); let sp = 0;
  if (sim[sy * b + sx] >= 0.3) { drin[sy * b + sx] = 1; stapel[sp++] = sy * b + sx; }
  while (sp > 0) {
    const i = stapel[--sp], x = i % b;
    if (x > 0 && !drin[i - 1] && sim[i - 1] >= 0.3) { drin[i - 1] = 1; stapel[sp++] = i - 1; }
    if (x < b - 1 && !drin[i + 1] && sim[i + 1] >= 0.3) { drin[i + 1] = 1; stapel[sp++] = i + 1; }
    if (i >= b && !drin[i - b] && sim[i - b] >= 0.3) { drin[i - b] = 1; stapel[sp++] = i - b; }
    if (i < n - b && !drin[i + b] && sim[i + b] >= 0.3) { drin[i + b] = 1; stapel[sp++] = i + b; }
  }
  const r = Math.max(2, Math.round(0.003 * Math.min(b, h)));
  let m = minMax(minMax(drin, b, h, 1, true), b, h, 1, false);   // Schließen: Nadellöcher (Fensterkreuze, Rauschen) zu
  m = minMax(m, b, h, r, true);                                   // weiten: Feinkante kommt aus dem Shader
  const f = new Float32Array(n); for (let i = 0; i < n; i++) f[i] = m[i];
  const w = kastenF(f, b, h, 1), d = new Uint8Array(n); for (let i = 0; i < n; i++) d[i] = Math.round(klemme(w[i]) * 255);
  return { b, h, daten: d };
}
function minMax(src, b, h, r, max) {
  const t = new Uint8Array(b * h), o = new Uint8Array(b * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < b; x++) { let v = max ? 0 : 1; for (let k = Math.max(0, x - r); k <= Math.min(b - 1, x + r); k++) { const q = src[y * b + k]; v = max ? (q > v ? q : v) : (q < v ? q : v); } t[y * b + x] = v; }
  for (let y = 0; y < h; y++) for (let x = 0; x < b; x++) { let v = max ? 0 : 1; for (let k = Math.max(0, y - r); k <= Math.min(h - 1, y + r); k++) { const q = t[k * b + x]; v = max ? (q > v ? q : v) : (q < v ? q : v); } o[y * b + x] = v; }
  return o;
}
function kastenF(src, b, h, r) {
  const t = new Float32Array(b * h), o = new Float32Array(b * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < b; x++) { let s = 0, n = 0; for (let k = Math.max(0, x - r); k <= Math.min(b - 1, x + r); k++) { s += src[y * b + k]; n++; } t[y * b + x] = s / n; }
  for (let y = 0; y < h; y++) for (let x = 0; x < b; x++) { let s = 0, n = 0; for (let k = Math.max(0, y - r); k <= Math.min(h - 1, y + r); k++) { s += t[k * b + x]; n++; } o[y * b + x] = s / n; }
  return o;
}

/** Pinsel-Raster für Abwedeln/Nachbelichten: RGBA8, R = aufhellen, G = abdunkeln (aufbauend wie Deckkraft-Malen). */
export function pinselRaster(striche, b, h, ziel = null, ab = 0) {
  const d = ziel || new Uint8Array(b * h * 4); if (!ziel) for (let i = 3; i < d.length; i += 4) d[i] = 255;
  const kurz = Math.min(b, h);
  for (let k = ab; k < (striche || []).length; k++) {
    const s = striche[k], pts = (s?.punkte || []).map((p) => [klemme(zahl(p.x)) * b, klemme(zahl(p.y)) * h]); if (!pts.length) continue;
    if (pts.length === 1) pts.push([pts[0][0] + 1e-3, pts[0][1]]);
    const r = Math.max(0.75, klemme(zahl(s.radius, 0.04), 0.002, 0.5) * kurz), innen = r * klemme(zahl(s.haerte, 0.3), 0, 0.98);
    const deck = klemme(zahl(s.deckkraft, 0.25)), kanal = s.modus === 'nachbelichten' ? 1 : 0; if (deck <= 0) continue;
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const [x, y] of pts) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
    x0 = Math.max(0, Math.floor(x0 - r - 1)); y0 = Math.max(0, Math.floor(y0 - r - 1)); x1 = Math.min(b - 1, Math.ceil(x1 + r + 1)); y1 = Math.min(h - 1, Math.ceil(y1 + r + 1));
    if (x1 < x0 || y1 < y0) continue;
    const bw = x1 - x0 + 1, cov = new Float32Array(bw * (y1 - y0 + 1));
    for (let j = 0; j + 1 < pts.length; j++) {
      const [ax, ay] = pts[j], [cx, cy] = pts[j + 1], dx = cx - ax, dy = cy - ay, L2 = dx * dx + dy * dy || 1e-9;
      const xa = Math.max(x0, Math.floor(Math.min(ax, cx) - r - 1)), xe = Math.min(x1, Math.ceil(Math.max(ax, cx) + r + 1));
      const ya = Math.max(y0, Math.floor(Math.min(ay, cy) - r - 1)), ye = Math.min(y1, Math.ceil(Math.max(ay, cy) + r + 1));
      for (let y = ya; y <= ye; y++) for (let x = xa; x <= xe; x++) {
        const px = x + 0.5 - ax, py = y + 0.5 - ay, t = klemme((px * dx + py * dy) / L2), ex = px - t * dx, ey = py - t * dy, dist = Math.sqrt(ex * ex + ey * ey);
        if (dist >= r) continue; const w = dist <= innen ? 1 : 1 - glatt(innen, r, dist), i = (y - y0) * bw + (x - x0); if (w > cov[i]) cov[i] = w;
      }
    }
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const c = cov[(y - y0) * bw + (x - x0)] * deck; if (c <= 0) continue;
      const o = (y * b + x) * 4 + kanal, v = d[o] / 255; d[o] = Math.round(255 * (v + (1 - v) * c));
    }
  }
  return { b, h, daten: d };
}
const PINSEL = new Map();   // schrittId → { sigs, b, h, daten, version }
const strichSig = (s) => { const p = s?.punkte || [], a = p[0] || {}, z = p[p.length - 1] || {}; return `${s?.id || ''}|${p.length}|${s?.modus}|${s?.deckkraft}|${s?.radius}|${s?.haerte}|${a.x},${a.y}|${z.x},${z.y}`; };
function fnv(t, hsh = 0x811c9dc5) { for (let i = 0; i < t.length; i++) { hsh ^= t.charCodeAt(i); hsh = Math.imul(hsh, 16777619) >>> 0; } return hsh; }
/** Pinsel-Daten eines Schritts, zwischengespeichert; neue Striche werden nur noch dazugemalt. */
function pinselQuelle(id, striche, b, h) {
  const sigs = striche.map(strichSig); let hsh = fnv(`${b}x${h}`); for (const s of sigs) hsh = fnv(s, hsh);
  const version = `${striche.length}:${hsh.toString(36)}`;
  return { version, erzeuge: () => {
    const c = PINSEL.get(id);
    if (c && c.version === version) return c;
    let gleich = 0; if (c && c.b === b && c.h === h) while (gleich < c.sigs.length && gleich < sigs.length && c.sigs[gleich] === sigs[gleich]) gleich++;
    const r = c && c.b === b && c.h === h && gleich === c.sigs.length ? pinselRaster(striche, b, h, c.daten, gleich) : pinselRaster(striche, b, h);
    const neu = { sigs, b, h, daten: r.daten, version }; PINSEL.set(id, neu); if (PINSEL.size > 12) PINSEL.delete(PINSEL.keys().next().value);
    return neu;
  } };
}

// ---- Auto-Schärfe: Energie je Band (CPU, auf einem Ausschnitt in Quell-Auflösung)
function gaussF(src, b, h, sigma) {
  if (sigma < 0.2) return Float32Array.from(src);
  const r = Math.ceil(3 * sigma), k = new Float32Array(2 * r + 1); let s = 0;
  for (let i = -r; i <= r; i++) { k[i + r] = Math.exp(-0.5 * i * i / (sigma * sigma)); s += k[i + r]; } for (let i = 0; i < k.length; i++) k[i] /= s;
  const t = new Float32Array(b * h), o = new Float32Array(b * h);
  for (let y = 0; y < h; y++) { const z = y * b; for (let x = 0; x < b; x++) { let v = 0; for (let i = -r; i <= r; i++) { const xx = x + i < 0 ? 0 : x + i >= b ? b - 1 : x + i; v += k[i + r] * src[z + xx]; } t[z + x] = v; } }
  for (let y = 0; y < h; y++) for (let x = 0; x < b; x++) { let v = 0; for (let i = -r; i <= r; i++) { const yy = y + i < 0 ? 0 : y + i >= h ? h - 1 : y + i; v += k[i + r] * t[yy * b + x]; } o[y * b + x] = v; }
  return o;
}
function baenderVarianz(L, b, h, f, rand) {
  const S = BAENDER.slice(0, 4).map((x) => x.sigma), G = []; let prev = L, ps = 0;
  for (const s of S) { const g = gaussF(prev, b, h, Math.sqrt(Math.max(s * s - ps * ps, 0.01))); G.push(g); prev = g; ps = s; }
  const E = [0, 0, 0, 0, 0]; let n = 0;
  for (let y = rand; y < h - rand; y++) for (let x = rand; x < b - rand; x++) {
    const i = y * b + x, d = [L[i] - G[0][i], G[0][i] - G[1][i], G[1][i] - G[2][i], G[2][i] - G[3][i]]; for (let k = 0; k < 4; k++) E[k] += d[k] * d[k]; n++;
  }
  for (let k = 0; k < 4; k++) E[k] /= Math.max(1, n);
  // Plastizität: verkleinert (÷4) als Gauß-Differenz der zwei Radien (Messung, nicht kantenerhaltend)
  const b4 = Math.max(1, b >> 2), h4 = Math.max(1, h >> 2), L4 = new Float32Array(b4 * h4);
  for (let y = 0; y < h4; y++) for (let x = 0; x < b4; x++) { let s = 0; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) s += L[Math.min(h - 1, y * 4 + j) * b + Math.min(b - 1, x * 4 + i)]; L4[y * b4 + x] = s / 16; }
  const a = gaussF(L4, b4, h4, 0.58 * R5[0] * f / 4), c = gaussF(a, b4, h4, Math.sqrt((0.58 * R5[1] * f / 4) ** 2 - (0.58 * R5[0] * f / 4) ** 2));
  let e5 = 0, n5 = 0; const r4 = Math.ceil(rand / 4);
  for (let y = r4; y < h4 - r4; y++) for (let x = r4; x < b4 - r4; x++) { const d = a[y * b4 + x] - c[y * b4 + x]; e5 += d * d; n5++; }
  E[4] = e5 / Math.max(1, n5);
  return { E, G };
}
let NU = null;   // Anteil weißen Rauschens (σ = 1) je Band – einmal gemessen
function rauschAnteile() {
  if (NU) return NU; const N = 256, L = new Float32Array(N * N); let s = 12345;
  for (let i = 0; i < L.length; i += 2) { s = (Math.imul(s, 1103515245) + 12345) >>> 0; const u1 = (s + 1) / 4294967297; s = (Math.imul(s, 1103515245) + 12345) >>> 0; const u2 = s / 4294967296;
    const r = Math.sqrt(-2 * Math.log(u1)); L[i] = r * Math.cos(2 * Math.PI * u2); L[i + 1] = r * Math.sin(2 * Math.PI * u2); }
  NU = baenderVarianz(L, N, N, 1, 24).E; return NU;
}
/**
 * Energie je Band. bild: { b, h, daten } – Uint8ClampedArray RGBA (sRGB-kodiert) oder Float32Array RGBA (linear).
 * opts: { sigmaL? (Rauschen kodiert, Quell-Auflösung), kurzQuelle? } → { E[5], nu[5], sigmaN, b, h }
 */
export function bandEnergie(bild, opts = {}) {
  const { b, h } = bild, n = b * h, k = bild.kanaele || 4, fl = bild.daten instanceof Float32Array, L = new Float32Array(n);
  const LUT = new Float32Array(256); for (let i = 0; i < 256; i++) LUT[i] = linear(i / 255);
  for (let i = 0; i < n; i++) { const r = fl ? bild.daten[i * k] : LUT[bild.daten[i * k]], g = fl ? bild.daten[i * k + 1] : LUT[bild.daten[i * k + 1]], bb = fl ? bild.daten[i * k + 2] : LUT[bild.daten[i * k + 2]];
    L[i] = kod(Math.min(1, Math.max(0, 0.2126 * r + 0.7152 * g + 0.0722 * bb))); }
  const f = groesseFaktor(opts.kurzQuelle), { E, G } = baenderVarianz(L, b, h, f, 24), nu = rauschAnteile();
  let sigmaN = opts.sigmaL;
  if (!(sigmaN > 0)) {   // Schätzung: 10 % ruhigste 16×16-Blöcke im feinsten Band
    const vs = [];
    for (let y = 24; y + 16 <= h - 24; y += 16) for (let x = 24; x + 16 <= b - 24; x += 16) { let s = 0, q = 0; for (let j = 0; j < 16; j++) for (let i = 0; i < 16; i++) { const p = (y + j) * b + x + i, d = L[p] - G[0][p]; s += d; q += d * d; } vs.push(q / 256 - (s / 256) ** 2); }
    vs.sort((a, c) => a - c); sigmaN = vs.length ? Math.sqrt(Math.max(0, vs[Math.floor(vs.length * 0.1)]) / nu[0]) : 0.004;
  }
  return { E, nu: [...nu], sigmaN, b, h };
}
/**
 * Startwerte aus der Band-Energie (eigene Faustregel, Vorschlag – kein Messwert): Ein scharfes Naturfoto hat etwa ein
 * 1/f²-Spektrum; gegenüber dem Kanten-Band (5–10 px) erwartete Anteile 0,25 / 0,71 / 0,71 (fein / haare / textur).
 * Fehlt Energie in den feinen Bändern (weich, verwackelt, hochgerechnet), werden sie stärker vorgeschlagen; wo das Band
 * kaum über dem Rauschen liegt, schwächer. opts: { gesichter: Anzahl }
 */
export function schaerfeVorschlag(en, opts = {}) {
  const n2 = en.sigmaN * en.sigmaN, s = en.E.map((e, k) => Math.max(e - n2 * en.nu[k], 1e-10)), snr = en.E.map((e, k) => s[k] / Math.max(n2 * en.nu[k], 1e-10));
  const t = [0.25, 0.71, 0.71], ref = Math.max(s[3], 1e-9), def = [0, 1, 2].map((k) => klemme(Math.log2(t[k] / Math.max(s[k] / ref, 1e-4)), -1.5, 3));
  const nf = (k) => 0.3 + 0.7 * glatt(1.5, 8, snr[k]);
  const B = [16, 20, 14], S = [12, 14, 10], MAX = [65, 65, 50];
  const v = [0, 1, 2].map((k) => Math.round(klemme(B[k] + S[k] * def[k], 0, MAX[k]) * nf(k)));
  const mitte = (def[0] + def[1] + def[2]) / 3;
  const kanten = Math.round(klemme(12 + 8 * mitte, 0, 35));
  const def5 = klemme(Math.log2(2.03 / Math.max(s[4] / ref, 1e-3)), -2, 2), plast = Math.round(klemme(10 + 8 * def5, 0, 30));
  if (opts.gesichter) v[2] = Math.round(v[2] * 0.6);
  const rausch = Math.round(klemme(30 + 13 * (en.sigmaN * 255 - 1.5), 25, 80));
  const weich = mitte > 0.8, laut = en.sigmaN * 255 > 3;
  const grund = weich ? 'Feine Bänder schwach – das Foto ist eher weich, mehr Schärfe vorgeschlagen.' : mitte < -0.3 ? 'Schon sehr knackig – nur wenig Schärfe vorgeschlagen.' : 'Ausgewogen – leichte Schärfe vorgeschlagen.';
  return { fein: v[0], haare: v[1], textur: v[2], kanten, plastizitaet: plast, rauschSchwelle: rausch, hautschutz: opts.gesichter ? 70 : 60,
    grund: grund + (laut ? ' Sichtbares Rauschen: höhere Rauschschwelle.' : ''), energie: { anteile: [0, 1, 2].map((k) => s[k] / ref), snr } };
}

// ================================================================ Shader
const KOPF = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
in vec2 uv; out vec4 aus; uniform sampler2D ein;
const vec3 LW = vec3(0.2126, 0.7152, 0.0722);
float kod1(float v){ v = max(v, 0.0); return v <= 0.0031308 ? 12.92*v : 1.055*pow(v, 1.0/2.4) - 0.055; }
vec3 kod(vec3 c){ return vec3(kod1(c.r), kod1(c.g), kod1(c.b)); }
float lin1(float v){ v = max(v, 0.0); return v <= 0.04045 ? v/12.92 : pow((v + 0.055)/1.055, 2.4); }
vec3 lin(vec3 c){ return vec3(lin1(c.r), lin1(c.g), lin1(c.b)); }
float cbrt(float x){ return sign(x)*pow(abs(x), 1.0/3.0); }
vec3 zuOk(vec3 c){ float l = cbrt(dot(c, vec3(0.4122214708, 0.5363325363, 0.0514459929))), m = cbrt(dot(c, vec3(0.2119034982, 0.6806995451, 0.1073969566))), s = cbrt(dot(c, vec3(0.0883024619, 0.2817188376, 0.6299787005)));
  return vec3(0.2104542553*l + 0.7936177850*m - 0.0040720468*s, 1.9779984951*l - 2.4285922050*m + 0.4505937099*s, 0.0259040371*l + 0.7827717662*m - 0.8086757660*s); }
vec3 ausOk(vec3 o){ float l = o.x + 0.3963377774*o.y + 0.2158037573*o.z, m = o.x - 0.1055613458*o.y - 0.0638541728*o.z, s = o.x - 0.0894841775*o.y - 1.2914855480*o.z;
  l = l*l*l; m = m*m*m; s = s*s*s;
  return vec3(4.0767416621*l - 3.3077115913*m + 0.2309699292*s, -1.2684380046*l + 2.6097574011*m - 0.3413193965*s, -0.0041960863*l - 0.7034186147*m + 1.7076147010*s); }
ivec2 PX(){ return ivec2(gl_FragCoord.xy); }
vec4 E(){ return texelFetch(ein, PX(), 0); }
float F(sampler2D t){ return texelFetch(t, PX(), 0).r; }
vec4 F4(sampler2D t){ return texelFetch(t, PX(), 0); }
// Masken/Raster über uv (auch 1×1-Platzhalter)
float M(sampler2D t){ return clamp(texture(t, uv).r, 0.0, 1.0); }
// verkleinerte Textur (Faktor s, aufgerundete Größen) an der Stelle dieses Pixels
vec4 K(sampler2D t, float s){ return texture(t, gl_FragCoord.xy/(s*vec2(textureSize(t, 0)))); }
float th(float x){ x = clamp(x, -9.0, 9.0); float e = exp(2.0*x); return (e - 1.0)/(e + 1.0); }
// 0.8 Tonwert-Wächter (gleiche Kurve wie gl.js FS_WAECHTER): e (kodiert) relativ zum Ausgangswert l0 weich begrenzt.
// Schulter: ab max(l0, 0,86) weich gegen max(0,985, l0); Fuß: unter min(l0, Boden + 0,10) weich gegen den Boden
// min(l0, max(0,02, 20 % von l0)). Monoton (keine Tonwertumkehr), Steigung 1 im Normalbereich → kein Clipping, Zeichnung bleibt.
float toene(float l0, float e){ l0 = max(l0, 0.0);
  float hi = max(0.985, l0), a = min(max(l0, 0.86), hi - 1e-4); if (e > a){ float h = hi - a; e = a + h*th((e - a)/h); }
  float lo = min(l0, max(0.02, 0.2*l0)), b = max(min(l0, lo + 0.10), lo + 1e-4); if (e < b){ float h = b - lo; e = b - h*th((b - e)/h); }
  return e; }
float grenzeAuf(float e, float d){ return toene(e, e + d); }
const float KGR = 0.9733;   // Kanal-Grenze linear (≈ 0,988 kodiert = 252/255; mit Dither nie 254)
vec3 mitLuma(vec3 c, float e2){ float Y = dot(c, LW), Y2 = lin1(e2); vec3 o = Y > 1e-6 ? c*(Y2/Y) : vec3(Y2);
  float m = max(o.r, max(o.g, o.b)), gr = max(max(c.r, max(c.g, c.b)), KGR);
  if (m > gr && m > Y2) o = vec3(Y2) + (o - vec3(Y2))*clamp((gr - Y2)/(m - Y2), 0.0, 1.0);
  return max(o, 0.0); }
vec3 schutz(vec3 o, vec3 c){ float Y = dot(o, LW), m = max(o.r, max(o.g, o.b)), gr = max(max(c.r, max(c.g, c.b)), KGR);
  if (m > gr && m > Y) o = vec3(Y) + (o - vec3(Y))*clamp((gr - Y)/(m - Y), 0.0, 1.0); return max(o, 0.0); }
// Farbe in den Farbraum holen (Kanäle ≤ g): Farbton und Helligkeit fest, per Bisektion zum Grau gleicher Helligkeit (1.0: der
// dunklere Anker von 0.8 machte helle, bunte Pixel dunkler als ihre Nachbarn – Tonwert-Umkehr, grauer Deckel)
vec3 gamutOk(vec3 q, float g){ vec3 r = ausOk(q); if (max(r.r, max(r.g, r.b)) <= g && min(r.r, min(r.g, r.b)) >= -1e-4) return r;
  vec3 a0 = vec3(min(q.x, pow(g, 1.0/3.0)), 0.0, 0.0); float lo = 0.0, hi = 1.0;   // 1.0: Grau gleicher Helligkeit (keine Tonwert-Umkehr)
  for (int i = 0; i < 9; i++){ float t = 0.5*(lo + hi); vec3 s = ausOk(mix(a0, q, t)); if (max(s.r, max(s.g, s.b)) <= g && min(s.r, min(s.g, s.b)) >= -1e-4) lo = t; else hi = t; }
  return clamp(ausOk(mix(a0, q, lo)), 0.0, g); }
float hautTon(vec3 c){ vec3 o = zuOk(max(c, 0.0)); float C = length(o.yz), h = degrees(atan(o.z, o.y));
  return smoothstep(0.02, 0.045, C)*(1.0 - smoothstep(0.15, 0.21, C))*smoothstep(18.0, 35.0, h)*(1.0 - smoothstep(78.0, 95.0, h))*smoothstep(0.28, 0.42, o.x); }
// weiches Entkernen: Ausschläge unter der Rauschschwelle t gehen gegen 0, große bleiben (stetig, steiles Knie, keine Stufe)
float kern(float d, float t){ float d4 = d*d*d*d, t4 = t*t*t*t; return d*d4/(d4 + t4 + 1e-20); }
float Dw(float b){ return b <= 0.25 ? ((16.0*b - 12.0)*b + 4.0)*b : sqrt(b); }
// Mischmodus „weiches Licht“ mit grauer Ebene (0,5 + x)
float weichesLicht(float b, float x){ x = clamp(x, -0.5, 0.5); return x <= 0.0 ? b + 2.0*x*b*(1.0 - b) : b + 2.0*x*(Dw(b) - b); }
// geführter Filter: Basis aus Koeffizienten (ā, b̄) in verkleinerter Auflösung; Halo-Bremse: ā≈1 = harte Kante → Band aus
float B(sampler2D k, float s, float l){ vec2 ab = K(k, s).rg; return ab.x*l + ab.y; }
float A(sampler2D k, float s){ return 1.0 - 0.85*smoothstep(0.55, 0.95, K(k, s).r); }
// 1.0 Halo-Bremse aus dem Koeffizienten ā eines geführten Filters: Varianz im Fenster v = eps·ā/(1−ā); starke Kanten (Streuung
// ≳ 16–32 Stufen im Fenster) → Band leiser. Gesichtszüge und Texturen liegen darunter und bleiben voll.
// weich begrenzt: kleine Ausschläge linear, große höchstens sr (monoton – nie Tonwert-Umkehr)
float ws(float d, float sr){ return sr*th(d/sr); }
float vBremse(float a, float eps){ float v = eps*clamp(a, 0.0, 0.999)/max(1.0 - a, 1e-3); return 1.0 - 0.85*smoothstep(0.003, 0.012, v); }
// Ansicht „wo wirkt es“: Bild grau gedämpft, Farbe f (kodiert) mit Gewicht w
vec3 ansicht(vec3 c, float w, vec3 f){ float g = 0.1 + 0.5*kod1(dot(c, LW)); return lin(mix(vec3(g), f, clamp(w, 0.0, 1.0)*0.88)); }
`;
const FS = {
  luma: KOPF + `void main(){ aus = vec4(kod1(min(dot(max(E().rgb, 0.0), LW), 4.0)), 0.0, 0.0, 1.0); }`,
  halb: KOPF + `void main(){ ivec2 p = PX()*2, g = textureSize(ein, 0) - 1;
  aus = 0.25*(texelFetch(ein, min(p, g), 0) + texelFetch(ein, min(p + ivec2(1, 0), g), 0) + texelFetch(ein, min(p + ivec2(0, 1), g), 0) + texelFetch(ein, min(p + ivec2(1, 1), g), 0)); }`,
  gf1: KOPF + `void main(){ float I = E().r; aus = vec4(I, I*I, 0.0, 1.0); }`,
  gf2: KOPF + `uniform float eps; void main(){ vec4 m = E(); float v = max(m.g - m.r*m.r, 0.0), a = v/(v + eps); aus = vec4(a, m.r - a*m.r, 0.0, 1.0); }`,
  mmH: KOPF + `uniform float r; void main(){ ivec2 P = PX(), G = textureSize(ein, 0) - 1; float lo = 1e4, hi = -1e4;
  for (int k = -8; k <= 8; k++){ if (float(abs(k)) > r) continue; float v = texelFetch(ein, clamp(P + ivec2(k, 0), ivec2(0), G), 0).r; lo = min(lo, v); hi = max(hi, v); } aus = vec4(lo, hi, 0.0, 1.0); }`,
  mmV: KOPF + `uniform float r; void main(){ ivec2 P = PX(), G = textureSize(ein, 0) - 1; float lo = 1e4, hi = -1e4;
  for (int k = -8; k <= 8; k++){ if (float(abs(k)) > r) continue; vec2 v = texelFetch(ein, clamp(P + ivec2(0, k), ivec2(0), G), 0).rg; lo = min(lo, v.r); hi = max(hi, v.g); } aus = vec4(lo, hi, 0.0, 1.0); }`,
  misch: KOPF + `uniform sampler2D neu; uniform sampler2D maske; void main(){ aus = mix(E(), F4(neu), M(maske)); }`,
  maskeMal: KOPF + `uniform sampler2D maske; void main(){ aus = vec4(E().r*M(maske), 0.0, 0.0, 1.0); }`,
  maskeVoll: KOPF + `uniform sampler2D maske; uniform int umk; void main(){ float m = M(maske); aus = vec4(umk == 1 ? 1.0 - m : m, 0.0, 0.0, 1.0); }`,

  // ---------------- 1) Mehrband-Schärfe
  // Karte (einmal je Bild): Plastizität = Differenz zweier kantenerhaltender Basen (geführte Filter), Halo-Bremse eingerechnet
  mb5: KOPF + `uniform sampler2D kA; uniform sampler2D kB; uniform vec2 s5;
void main(){ float l = E().r; float bA = B(kA, s5.x, l), bB = B(kB, s5.y, bA); aus = vec4((bA - bB)*A(kA, s5.x)*A(kB, s5.y), bB, 0.0, 1.0); }`,
  mehrband: KOPF + `uniform sampler2D Lt; uniform sampler2D G1; uniform sampler2D G2; uniform sampler2D G3; uniform sampler2D G4; uniform sampler2D mmK; uniform sampler2D mmG; uniform sampler2D k5; uniform sampler2D haut; uniform sampler2D ak; uniform int mitAk;
uniform sampler2D S1; uniform sampler2D S2; uniform vec2 gI; uniform vec2 gIN; uniform vec2 tauI; uniform int mitI; uniform int zeigeI;
uniform vec4 gP; uniform vec4 gN; uniform float g5; uniform vec4 tau; uniform float ueber; uniform int mitHaut; uniform int hautSchaetzen; uniform float hschutz; uniform int zeige; uniform int mit5; uniform int mitMM;
void main(){ vec4 p = E(); vec3 c = max(p.rgb, 0.0); float l = F(Lt);
  float a1 = F(G1), a2 = F(G2), a3 = F(G3), a4 = F(G4);
  float d1 = l - a1, d2 = a1 - a2, d3 = a2 - a3, d4 = a3 - a4;
  float hs = (mitHaut == 1 ? M(haut) : (hautSchaetzen == 1 ? 0.8*hautTon(c) : 0.0))*hschutz;
  vec4 km = mitAk == 1 ? texture(ak, uv) : vec4(0.0); hs = max(hs, km.b*hschutz);         // 0.8: Motiv-Karte (G Augen/Lippen/Brauen, B Haut)
  vec4 sp = vec4((1.0 - 0.45*hs)*(1.0 + 0.9*km.g), (1.0 - 0.85*hs)*(1.0 + 0.6*km.g), 1.0 - 0.85*hs, 1.0 - 0.3*hs);          // Haut: Poren/Textur geschont, Wimpern/Konturen weniger
  vec2 lk = mitMM == 1 ? F4(mmK).rg : vec2(l), lg = mitMM == 1 ? F4(mmG).rg : vec2(l);
  float spK = max(lk.y - lk.x, 0.0), spG = max(lg.y - lg.x, 0.0);
  float br = 1.0 - 0.6*smoothstep(0.25, 0.6, spK);                                    // schon harte Kanten: weniger
  vec4 cb = vec4(kern(d1, tau.x), kern(d2, tau.y), kern(d3, tau.z), kern(d4, tau.w)); // Rauschschwelle
  vec4 w = gP*sp*vec4(br, br, br, 1.0 - 0.7*smoothstep(0.2, 0.6, spG));               // Kanten-Band: harte Kanten sind schon scharf
  float e = l + w.x*cb.x + w.y*cb.y + w.z*cb.z;
  // 1.0 Stufen im Bildmaßstab (Struktur, Kontur): gleiche Rauschschwelle, Haut geschont, harte Kanten weniger – und dieselbe Halo-Klemme
  float s1 = l, s2 = l, cI1 = 0.0, cI2 = 0.0;
  if (mitI == 1){ s1 = F(S1); s2 = F(S2); cI1 = kern(l - s1, tauI.x)*(1.0 - 0.75*hs)*(1.0 + 0.6*km.g)*br; cI2 = kern(s1 - s2, tauI.y)*(1.0 - 0.5*hs)*(1.0 - 0.5*smoothstep(0.2, 0.6, spK));
    // höchstens die halbe Strecke bis zum örtlichen Min/Max (3×3 bzw. 5×5): steilere Kanten, aber Nachbarn tauschen nie die Reihenfolge
    float dI = gI.x*cI1 + gI.y*cI2; vec2 lr = mitMM == 1 ? F4(mmK).rg : vec2(l - 0.02, l + 0.02);
    e += dI > 0.0 ? min(dI, 0.6*max(lr.y - l, 0.0) + 0.002) : max(dI, -0.6*max(l - lr.x, 0.0) - 0.002); }
  // Halo-Begrenzung: Überschwinger nur bis zu einem Anteil der örtlichen Spanne über das Min/Max (5×5) hinaus
  // 0.9.1: an harten Kanten (Arm vor Himmel) fast kein Überschwingen mehr – dort entstand ein heller/dunkler Saum
  if (mitMM == 1){ float dk = 0.0015 + ueber*spK*(1.0 - 0.95*smoothstep(0.15, 0.45, spK)); e = clamp(e, lk.x - dk, lk.y + dk); }
  e -= gN.x*d1 + gN.y*d2 + gN.z*d3 + gIN.x*(l - s1) + gIN.y*(s1 - s2);            // negative Regler: Band beruhigen
  float e1 = e; e += w.w*cb.w;
  if (mitMM == 1){ float dg = 0.0015 + ueber*spG*(1.0 - 0.95*smoothstep(0.12, 0.4, spG)); e = clamp(e, min(e1, min(l, lg.x) - dg), max(e1, max(l, lg.y) + dg)); }
  e -= gN.w*d4;
  float c5 = 0.0;
  if (mit5 == 1){ float lc = clamp(e, 0.0, 1.0); c5 = F4(k5).r*(0.35 + 0.65*(1.0 - pow(abs(2.0*lc - 1.0), 2.0))); e += g5*c5*(g5 > 0.0 ? 1.0 - 0.4*hs : 1.0); }
  if (zeigeI > 0){ float v = zeigeI == 1 ? abs(cI1) : abs(cI2); aus = vec4(ansicht(c, 1.0 - exp(-v/0.006), vec3(0.96, 0.68, 0.22)), 1.0); return; }
  if (zeige > 0 && zeige <= 5){ float v = zeige == 1 ? abs(cb.x)*sp.x*br : zeige == 2 ? abs(cb.y)*sp.y*br : zeige == 3 ? abs(cb.z)*sp.z*br : zeige == 4 ? abs(cb.w)*sp.w : abs(c5);
    aus = vec4(ansicht(c, 1.0 - exp(-v/(zeige == 5 ? 0.012 : 0.006)), vec3(0.96, 0.68, 0.22)), 1.0); return; }
  aus = vec4(mitLuma(c, grenzeAuf(l, e - l)), p.a); }`,

  // ---------------- 2) Licht & Schatten (Abwedeln/Nachbelichten)
  // Karte (einmal je Bild, kantenerhaltend): r = Form (grob), g = Mitte (Struktur), b = Basis grob, a = Basis mittel
  dbKarte: KOPF + `uniform sampler2D k1; uniform sampler2D k2; uniform sampler2D k3; uniform vec3 s;
void main(){ float l = E().r; float b1 = B(k1, s.x, l), b2 = B(k2, s.y, b1), b3 = B(k3, s.z, b1); float a2 = A(k2, s.y), a3 = A(k3, s.z);
  aus = vec4((b2 - b3)*a2*a3, (b1 - b2)*a2, b3, b2); }`,
  plastik: KOPF + `uniform sampler2D Lt; uniform sampler2D Gp; uniform sampler2D Gm; uniform sampler2D mm; uniform sampler2D karte; uniform sampler2D pinsel; uniform sampler2D haut;
uniform int mitAuto; uniform int mitPinsel; uniform int mitHaut; uniform int hautSchaetzen; uniform int zeige;
uniform float st; uniform float kForm; uniform float kMikro; uniform float kGlanz; uniform float kRand; uniform float kSatt; uniform float kMalen; uniform float kKurve; uniform float pv; uniform float kPinsel;
uniform vec3 tau; uniform vec4 reg; uniform float seiten;
void main(){ vec4 p = E(); vec3 c = max(p.rgb, 0.0); float l = F(Lt), e = l;
  float hs = mitHaut == 1 ? M(haut) : (hautSchaetzen == 1 ? 0.8*hautTon(c) : 0.0);
  float wL = 0.0;
  if (mitAuto == 1){
    vec4 k = F4(karte); float dForm = kern(k.r, tau.z), dMitte = kern(k.g, tau.y), b3 = k.b, b2 = k.a;
    wL = smoothstep(0.42, 0.88, b3); float wS = 1.0 - smoothstep(0.08, 0.45, b3);
    // 1) mehrstufiger Hochpass als weiches Licht (Form grob + Struktur mittel) – vorhandenes Licht wird herausmodelliert
    float x = st*kForm*(3.0*dForm + 1.2*dMitte*(1.0 - 0.5*hs));
    float ec = clamp(e, 0.0, 1.0); e = weichesLicht(ec, x) + (e - ec);
    // 2) Abwedeln auf den Lichtern der Formen (Negativ multiplizieren), Nachbelichten in ihren Tiefen (tiefste Tiefen geschont)
    float hell = smoothstep(0.0, 0.05, dForm), dunkel = smoothstep(0.0, 0.05, -dForm);
    e = 1.0 - (1.0 - e)*(1.0 - 0.45*st*kForm*wL*hell);
    e *= 1.0 - 0.35*st*kForm*wS*dunkel*smoothstep(0.03, 0.16, e);
    // 3) Glanz auf Lichtkanten (helle Seite der Strukturen in den Lichtern)
    float gl = smoothstep(0.5, 0.92, b2)*smoothstep(0.0, 0.03, dMitte)*(1.0 - 0.6*hs);
    e = 1.0 - (1.0 - e)*(1.0 - 0.4*st*kGlanz*gl);
    // 4) Mikrokontrast (entkernt, Überschwinger geklemmt); „malerisch“ beruhigt dazu die feinste Textur außerhalb von Kanten
    vec2 mn = F4(mm).rg; float span = max(mn.y - mn.x, 0.0); float a0 = F(Gp), a1 = F(Gm);
    float mik = st*kMikro*2.2*kern(a0 - a1, tau.x)*(1.0 - 0.7*hs)*(1.0 - 0.6*smoothstep(0.25, 0.6, span));
    float del = 0.002 + 0.15*span; e += clamp(l + mik, mn.x - del, mn.y + del) - l;
    e -= st*kMalen*0.9*(l - a0)*(1.0 - smoothstep(0.08, 0.25, span));
    // 5) sanft zum Rand abdunkeln (Lichter etwas geschont)
    vec2 g = reg.xy + uv*reg.zw, d = (g - 0.5)*vec2(seiten, 1.0)/max(seiten, 1.0)*2.0; float r = length(d)/1.41421, v = smoothstep(0.35, 1.05, r);
    e *= 1.0 - 0.32*st*kRand*v*v*(1.0 - 0.5*wL);
    // 6) sanfte S-Kurve um die Bildmitte pv (Tiefe, kein HDR)
    ec = clamp(e, 0.0, 1.0); float sk = 2.0*ec*(1.0 - ec)*(ec - pv); if (sk < 0.0) sk *= smoothstep(0.02, 0.16, ec); e += kKurve*st*sk*(1.0 - 0.6*hs);
  }
  // Pinsel: Abwedeln/Nachbelichten in Blenden (R auf, G ab), Lichter/Tiefen weich begrenzt
  if (mitPinsel == 1){ vec2 pr = texture(pinsel, uv).rg; float dv = kPinsel*(pr.x - pr.y); if (abs(dv) > 1e-4){ float t = kod1(lin1(clamp(e, 0.0, 4.0))*exp2(dv)); e = grenzeAuf(e, t - e); } }
  float e2 = grenzeAuf(l, e - l);
  if (zeige == 1){ aus = vec4(lin(vec3(clamp(0.5 + 2.5*(e2 - l), 0.0, 1.0))), 1.0); return; }   // D&B-Karte (grau)
  vec3 o = mitLuma(c, e2);
  // Farbe: Mitten satter (wenig Bunte mehr), Lichter leicht entsättigt, Haut ruhiger
  if (mitAuto == 1 && kSatt > 0.0){ vec3 q = zuOk(o); float C = length(q.yz), ee = clamp(e2, 0.0, 1.0);
    float wm = 1.0 - pow(abs(2.0*ee - 1.0), 2.0), wh = smoothstep(0.72, 0.97, ee);
    float f = 1.0 + st*kSatt*(0.28*wm*(1.0 - smoothstep(0.1, 0.24, C))*(1.0 - 0.5*hs) - 0.22*wh);
    q.yz *= max(f, 0.0); o = schutz(max(ausOk(q), 0.0), c); }
  aus = vec4(o, p.a); }`,

  // ---------------- 3) Bereiche (lokale Korrekturen nach Farbe/Helligkeit)
  bereichMaske: KOPF + `uniform sampler2D orig; uniform sampler2D gate; uniform int mitGate; uniform vec3 ziel; uniform vec2 gr; uniform vec2 gew;
void main(){ vec3 d = zuOk(max(texelFetch(orig, PX(), 0).rgb, 0.0)) - ziel; float dist = length(vec3(d.x*gew.x, d.yz*gew.y));
  float w = 1.0 - smoothstep(gr.x, gr.y, dist); if (mitGate == 1) w *= M(gate); aus = vec4(w, 0.0, 0.0, 1.0); }`,
  glowQ: KOPF + `uniform sampler2D gate; uniform int mitGate; uniform vec3 ziel; uniform vec2 gr; uniform vec2 gew;
void main(){ vec3 c = max(E().rgb, 0.0), d = zuOk(c) - ziel; float w = 1.0 - smoothstep(gr.x, gr.y, length(vec3(d.x*gew.x, d.yz*gew.y)));
  if (mitGate == 1) w *= M(gate); aus = vec4(c*w*smoothstep(0.1, 0.75, kod1(dot(c, LW))), 1.0); }`,
  glowMisch: KOPF + `uniform sampler2D g2; void main(){ aus = vec4(0.55*E().rgb + 0.45*F4(g2).rgb, 1.0); }`,
  bereich: KOPF + `uniform sampler2D mk; uniform sampler2D glow; uniform int mitGlow; uniform float kGlow; uniform float ev; uniform float li; uniform float sat; uniform mat3 W; uniform int mitW; uniform int zeige;
void main(){ vec4 p = E(); vec3 c = max(p.rgb, 0.0); float m = clamp(F(mk), 0.0, 1.0);
  if (zeige == 1){ aus = vec4(mix(c, vec3(1.0, 0.25, 0.2), 0.6*m), 1.0); return; }
  vec3 o = c;
  if (m > 1e-4){
    if (mitW == 1) o = mix(o, max(W*o, 0.0), m);
    float Y = max(dot(o, LW), 1e-6), e = kod1(Y), e2 = e;
    // Aufhellen nur so weit, wie der Farbraum für diese Farbe reicht (kräftige Farben bleiben satt statt nach Weiß zu kippen)
    if (ev > 0.0){ float mx = max(o.r, max(o.g, o.b)), Ym = Y*max(0.995/max(mx, 1e-5), 1.0), Y2 = Y*exp2(ev*m), h = max(Ym - Y, 1e-6); e2 = kod1(Y + h*th((Y2 - Y)/h)); }
    else if (ev < 0.0) e2 = kod1(Y*exp2(ev*m));
    if (li != 0.0) e2 = grenzeAuf(e2, li*0.22*smoothstep(0.4, 0.95, e2)*m);
    o = mitLuma(o, e2);
    if (sat != 0.0){ vec3 q = zuOk(o); q.yz *= max(1.0 + sat*m, 0.0); o = schutz(max(ausOk(q), 0.0), c); }
  }
  // Leuchten: Licht des Bereichs strahlt über seinen Rand hinaus – linear addiert (Licht addiert sich, warm bleibt warm),
  // danach weich unter Weiß begrenzt; im Kern schwächer, damit die Fläche ihre Farbe behält
  if (mitGlow == 1){ vec3 g = F4(glow).rgb*exp2(max(ev, 0.0))*(1.0 - 0.85*m); if (mitW == 1) g = max(W*g, 0.0);
    vec3 o2 = o + kGlow*g; float e0 = kod1(dot(o, LW)), e1 = kod1(dot(o2, LW)); o = mitLuma(o2, grenzeAuf(e0, e1 - e0)); }
  aus = vec4(o, p.a); }`,

  // ---------------- 4) Haarfarbe (OKLCh, Helligkeit bleibt)
  haar: KOPF + `uniform sampler2D maske; uniform vec3 ziel; uniform float st; uniform float hell; uniform float glanz; uniform int zeige;
bool drin(vec3 r){ return all(greaterThanEqual(r, vec3(-1e-4))) && all(lessThanEqual(r, vec3(1.0001))); }
vec3 imGamut(vec3 o){ vec3 r = ausOk(o); if (drin(r)) return r; float lo = 0.0, hi = 1.0;
  for (int i = 0; i < 7; i++){ float m = 0.5*(lo + hi); if (drin(ausOk(vec3(o.x, o.yz*m)))) lo = m; else hi = m; } return clamp(ausOk(vec3(o.x, o.yz*lo)), 0.0, 1.0); }
void main(){ vec4 p = E(); vec3 c = max(p.rgb, 0.0); float m = M(maske);
  if (zeige == 1){ aus = vec4(mix(c, vec3(1.0, 0.25, 0.2), 0.6*m), 1.0); return; }
  m *= st; if (m < 1e-4){ aus = p; return; }
  vec3 o = zuOk(c); float L = clamp(o.x, 0.0, 1.0);
  float L2 = pow(max(L, 1e-4), exp2(-1.1*hell));                                        // heller/dunkler, Strähnen-Struktur bleibt
  float rel = clamp(L2/max(ziel.x, 0.08), 0.0, 2.5);
  // Buntheit folgt der Helligkeit (dunkle Strähnen weniger bunt), Glanzlichter bleiben neutral
  float fC = smoothstep(0.0, 0.25, L2)*mix(1.0, sqrt(rel), 0.55)*(1.0 - glanz*0.65*smoothstep(0.72, 0.97, L2));
  vec3 n = vec3(L2, ziel.y*fC*cos(ziel.z), ziel.y*fC*sin(ziel.z));
  aus = vec4(mix(c, imGamut(n), m), p.a); }`,

  // ---------------- 5) Hintergrund-Fokus (objektivähnliche Unschärfe, Motiv blutet nicht ein)
  fokusVor: KOPF + `uniform sampler2D mf; void main(){ vec3 c = max(E().rgb, 0.0); float w = 1.0 - smoothstep(0.08, 0.5, F(mf)); aus = vec4(c*w, w); }`,
  fokusBokeh: KOPF + `uniform float maxR; uniform int n; uniform float hl;
void main(){ vec2 gr = vec2(textureSize(ein, 0)), P = gl_FragCoord.xy; vec4 acc = vec4(0.0);
  for (int i = 0; i < 160; i++){ if (i >= n) break; float t = (float(i) + 0.5)/float(n), r = maxR*sqrt(t), w0 = float(i)*2.39996323;
    vec4 v = texture(ein, (P + r*vec2(cos(w0), sin(w0)))/gr); vec3 col = v.a > 1e-4 ? v.rgb/v.a : vec3(0.0);
    float wt = v.a*(1.0 + hl*smoothstep(0.6, 1.0, kod1(dot(col, LW)))); acc += vec4(col*wt, wt); }
  aus = acc/float(n); }`,
  fokus: KOPF + `uniform sampler2D bok; uniform float sk; uniform sampler2D mf; uniform int mitBlur; uniform float dunkel; uniform float entsatt; uniform int zeige;
void main(){ vec4 p = E(); vec3 c = max(p.rgb, 0.0); float ms = smoothstep(0.35, 0.95, clamp(F(mf), 0.0, 1.0));
  if (zeige == 1){ aus = vec4(mix(c, vec3(1.0, 0.25, 0.2), 0.6*(1.0 - ms)), 1.0); return; }
  vec3 bg = c;
  if (mitBlur == 1){ vec4 b = K(bok, sk); vec3 u = b.a > 1e-5 ? b.rgb/b.a : c; bg = mix(c, u, smoothstep(0.0, 0.02, b.a)); }
  bg *= exp2(-dunkel);
  if (entsatt > 0.0){ vec3 q = zuOk(bg); q.yz *= 1.0 - entsatt; bg = max(ausOk(q), 0.0); }
  aus = vec4(mix(bg, c, ms), p.a); }`,

  // ---------------- 6) Kunstwerk (0.8): ein Tipp – Licht lenken, Formen modellieren, Mehrband-Details, Farbe; Tonwert-Wächter
  // mk = Motiv-Karte (RGBA8, klein): R Motiv (weich), G Akzente (Augen, Brauen, Lippen), B Haut, A breiter Licht-Spot.
  // Alles, was die Helligkeit großflächig ändert, hängt nur am breiten Spot oder ist punktweise (Kurven) → keine Aura um die Person.
  kunst: KOPF + `uniform sampler2D Lt; uniform sampler2D G1; uniform sampler2D G2; uniform sampler2D G3; uniform sampler2D mm; uniform sampler2D karte; uniform sampler2D mk; uniform sampler2D haut;
uniform int mitKarte; uniform int mitMk; uniform int mitHaut; uniform int zeige; uniform int modus;
uniform float st; uniform vec3 ev; uniform vec4 kF; uniform vec3 gB; uniform vec3 tau; uniform vec2 tauK; uniform float kKurve; uniform float kVol; uniform vec3 anker; uniform vec3 lk;
uniform vec4 reg; uniform float seiten; uniform float ueber;
// weiches max(t, 0)
float sp(float t){ return 0.5*(t + sqrt(t*t + 0.3)); }
void main(){ vec4 p = E(); vec3 c = max(p.rgb, 0.0); float l = F(Lt);
  vec2 g = reg.xy + uv*reg.zw, d = (g - 0.5)*vec2(seiten, 1.0)/max(seiten, 1.0)*2.0; float rr = length(d)/1.41421, vr = smoothstep(0.4, 1.1, rr);
  float Mo, Ak, Hs, Lb;
  if (mitMk == 1){ vec4 m4 = texture(mk, uv); Mo = m4.r; Ak = m4.g; Hs = m4.b; Lb = m4.a; }
  else { vec2 dm = (g - vec2(0.5, 0.45))*vec2(seiten, 1.0)/max(seiten, 1.0)*2.0; Mo = 1.0 - smoothstep(0.15, 0.95, length(dm)); Lb = 1.0 - smoothstep(0.0, 1.2, length(dm)); Ak = 0.0; Hs = 0.8*hautTon(c); }
  if (mitHaut == 1) Hs = max(Hs, M(haut));
  // 0.9.1: Haut-Schutz nur auf hautfarbenen Pixeln – die weiche Haut-Karte reichte über die Kante hinaus, im Low-Key blieb so ein heller Saum um Gesicht/Schultern
  { vec3 oh = zuOk(c); float Ch = length(oh.yz), hh = degrees(atan(oh.z, oh.y)); Hs *= smoothstep(0.012, 0.03, Ch)*smoothstep(8.0, 25.0, hh)*(1.0 - smoothstep(90.0, 110.0, hh)); }
  if (zeige == 1){ aus = vec4(ansicht(c, max(Mo, 0.5*Lb), vec3(0.96, 0.68, 0.22)), 1.0); return; }
  float wO = mix(0.45, 1.0, clamp(Mo, 0.0, 1.0));
  vec4 k = mitKarte == 1 ? F4(karte) : vec4(0.0, 0.0, l, l);
  float Y = max(dot(c, LW), 1e-7), x = log2(Y/anker.x);
  // 1) Licht wie beim Fotografieren: Low-Key = für die Lichter belichtet (Töne unter den hellen Motiv-Tönen sinken
  //    zunehmend, weicher Fuß), High-Key = Tiefen angehoben (Augen/Brauen/Lippen behalten ihr Dunkel).
  //    0.9.1: Die Kurve liest die Helligkeit leicht geglättet (feinstes Band G1, ≈ 1 px): Bildrauschen wird im Low-Key nicht
  //    aufgeraut, an Kanten entsteht kein Saum (eine breitere Basis gäbe dunkle Ränder an Gesicht/Schultern).
  // Akzente nur dort, wo sie deutlich dunkler als die hellen Motiv-Töne sind (Pupille, Braue, Lippe) – nicht die Haut drumherum
  float akz = Ak*smoothstep(0.08, 0.22, kod1(anker.x) - l);
  //    In ruhigen Flächen (Unterschied G1/G2 nur Rauschen) liest sie das breitere Band G2: sonst verstärkt die steile Low-Key-Kurve das Korn.
  float a1 = F(G1), a2 = F(G2), wfl = 1.0 - smoothstep(1.5*tau.y, 4.0*tau.y, abs(a1 - a2));
  float xb = log2(max(lin1(clamp(mix(a1, a2, wfl), 0.0, 1.0)), 1e-7)/anker.x);
  if (modus == 1) x -= st*lk.x*sp(-xb)*(1.0 - 0.9*akz)*(1.0 - 0.45*Hs);
  // 0.9.1: High-Key hebt höchstens ≈ 2,5 Blenden – sehr dunkle Flächen (Low-Key-Foto, Nacht) zeigten sonst Streifen (8-Bit-Stufen) und Korn
  if (modus == 2){ float hl = st*lk.x*sp(-xb)*(1.0 - 0.8*akz); x += 2.5*tanh(hl/2.5); }
  // Licht-Spot (breit): Motiv-Lichter auf (nur obere Mitten → das Gesicht wird nicht flach), Umgebung und Ränder ab
  float e0 = kod1(anker.x*exp2(x));
  float auf = smoothstep(0.22, 0.5, e0)*(1.0 - smoothstep(0.62, 0.88, e0));
  float evx = st*(ev.x*Lb*auf - ev.y*(1.0 - Lb) - ev.z*vr*vr*(1.0 - 0.5*Lb)) + (modus == 2 ? st*lk.y*(1.0 - 0.5*akz) : 0.0);
  // 0.9.1 Aufhell-Licht (Gegenlicht): Tiefen/Mitten des Motivs auf, Umgebung nur wenig, Lichter/Himmel nie
  if (modus == 0) evx += st*lk.z*mix(0.3, 1.0, clamp(Mo, 0.0, 1.0))*(1.0 - smoothstep(0.42, 0.72, e0));
  float e = kod1(anker.x*exp2(x + evx));
  // 2) Volumen: Kontrast um die Motiv-Mitte (punktweise, nur im Motiv) – Lichtseite heller, Schattenseite tiefer
  float wMi = 0.3 + 0.7*(1.0 - pow(abs(2.0*clamp(e, 0.0, 1.0) - 1.0), 2.0));
  e += st*kVol*Mo*wMi*(e - anker.y)*(1.0 - 0.3*Hs);
  // 3) Formen modellieren (kantenerhaltende Bänder der Licht-Karte): Lichter der Formen heben, Schatten vertiefen
  if (mitKarte == 1) e += st*wO*wMi*(kF.x*kern(k.r, tauK.x)*(1.0 - 0.3*Hs) + kF.y*kern(k.g, tauK.y)*(1.0 - 0.55*Hs))*(modus == 2 ? mix(0.6, 1.0, Mo) : 1.0);
  // 4) Mehrband-Details: entkernt unter der Rauschschwelle, Akzente betont, Haut geschont; Überschwinger auf das örtliche Min/Max
  float a3 = F(G3), d1 = l - a1, d2 = a1 - a2, d3 = a2 - a3;
  // 0.9.1: Haut stärker geschont (Poren/Korn) – der Pop auf der Haut kommt aus Licht, Form und Volumen, nicht aus Mikro-Textur
  float det = st*kF.z*wO*(gB.x*kern(d1, tau.x)*(1.0 + 0.9*Ak)*(1.0 - 0.8*Hs) + gB.y*kern(d2, tau.y)*(1.0 + 0.6*Ak)*(1.0 - 0.9*Hs) + gB.z*kern(d3, tau.z)*(1.0 - 0.9*Hs));
  vec2 mn = F4(mm).rg; float span = max(mn.y - mn.x, 0.0), dk = 0.002 + ueber*span*(1.0 - 0.95*smoothstep(0.15, 0.45, span));
  // 0.9.1: Details (gemessen an der Ausgangshelligkeit) im Verhältnis der Tonänderung einsetzen – wo Low-Key stark abdunkelt, behielt
  // das Korn sonst seine alte Stärke und wirkte im Dunkeln doppelt so grob; aufgehellte Tiefen (High-Key) verstärken das Rauschen nicht
  e += clamp(e/max(l, 0.02), 0.2, 1.0)*(clamp(l + det, mn.x - dk, mn.y + dk) - l);
  // 5) sanfte S-Kurve um die Bildmitte (Tiefe ohne HDR-Look)
  float ec = clamp(e, 0.0, 1.0), sk = 2.0*ec*(1.0 - ec)*(ec - anker.z); if (sk < 0.0) sk *= smoothstep(0.02, 0.16, ec); e += kKurve*st*sk*(1.0 - 0.6*Hs);
  // 6) Tonwert-Wächter: weiche Schulter/Fuß, nie neues Clipping
  float e2 = toene(l, e);
  // 7) Farbe: Licht skaliert RGB (Farbton und Sättigungs-Eindruck bleiben); Mitten etwas satter, Lichter neutraler, Haut ruhig;
  //    Low-/High-Key: Umgebung leiser. Dann in den Farbraum (OKLab: L und Farbton fest)
  vec3 o = c*(lin1(e2)/Y), q = zuOk(o); float C = length(q.yz), ee = clamp(e2, 0.0, 1.0);
  float wm = 1.0 - pow(abs(2.0*ee - 1.0), 2.0), wh = smoothstep(0.78, 0.97, ee);
  q.yz *= max(1.0 + st*kF.w*(0.22*wm*(1.0 - smoothstep(0.08, 0.22, C))*(1.0 - 0.6*Hs) - 0.16*wh - (modus > 0 ? 0.22*(1.0 - Mo) : 0.0)), 0.0);
  aus = vec4(gamutOk(q, max(max(c.r, max(c.g, c.b)), KGR)), p.a); }`,
  // ---------------- 7) Licht formen (1.0): Abwedeln und Nachbelichten auf einen Tipp – Licht folgt dem Motiv (kantengeführte
  // Motiv-Maske), Formen und Struktur aus kantenerhaltenden Basen im BILDMASSSTAB (in Vorschau und Export gleich sichtbar),
  // feine Details mit Halo-Klemme, Haut ruhig und etwas entsättigt, Haare/Stoff vom Hautschutz ausgenommen.
  // Karte (einmal je Bild): Eingang (I, p, I², I·p) für den geführten Filter der Motiv-Maske (Führung = Helligkeit)
  lfJ0: KOPF + `uniform sampler2D mk; void main(){ float I = E().r, p = M(mk); aus = vec4(I, p, I*I, I*p); }`,
  lfJ2: KOPF + `uniform float eps; void main(){ vec4 m = E(); float v = max(m.b - m.r*m.r, 0.0), a = (m.a - m.r*m.g)/(v + eps); a = clamp(a, -40.0, 40.0); aus = vec4(a, m.g - a*m.r, 0.0, 1.0); }`,
  // r = Basis 1,2 % (Struktur/Form), g = Basis 4 % (Licht), b = Halo-Bremse, a = Motiv-Maske kantengeführt
  lfKarte: KOPF + `uniform sampler2D k2; uniform sampler2D k3; uniform sampler2D kj; uniform vec3 s; uniform int mitJ; uniform vec2 eps;
void main(){ float l = E().r; float b2 = B(k2, s.x, l), b3 = B(k3, s.y, b2);
  // Halo-Bremse: ā nahe 1 = harte Kante im Fenster (Gesichtszüge bleiben darunter) → Bänder dort leiser, kein Saum, kein Schein
  float br = vBremse(K(k2, s.x).r, eps.x)*vBremse(K(k3, s.y).r, eps.y);
  vec2 ab = K(kj, s.z).rg; float mo = mitJ == 1 ? clamp(ab.x*l + ab.y, 0.0, 1.0) : 0.5;
  aus = vec4(b2, b3, br, mo); }`,
  lichtform: KOPF + `uniform sampler2D Lt; uniform sampler2D k1; uniform sampler2D k2; uniform sampler2D k3; uniform vec4 s23; uniform sampler2D lf; uniform sampler2D mk; uniform sampler2D haut; uniform sampler2D mm; uniform sampler2D mmW;
uniform int mitMk; uniform int mitHaut; uniform int mitLf; uniform int zeige;
uniform float st; uniform float s1; uniform float eps1; uniform float praez; uniform vec3 ev; uniform vec3 gD; uniform vec2 tau; uniform float satt; uniform float fuell; uniform float kurve; uniform float pv; uniform vec3 spr;
uniform vec4 reg; uniform float seiten;
void main(){ vec4 p = E(); vec3 c = max(p.rgb, 0.0); float l = F(Lt);
  vec2 g = reg.xy + uv*reg.zw, d = (g - 0.5)*vec2(seiten, 1.0)/max(seiten, 1.0)*2.0; float vr = smoothstep(0.45, 1.15, length(d)/1.41421);
  float Mo, Ak, Hs, Lb;
  if (mitMk == 1){ vec4 m4 = texture(mk, uv); Mo = m4.r; Ak = m4.g; Hs = m4.b; Lb = m4.a; }
  else { vec2 dm = (g - vec2(0.5, 0.45))*vec2(seiten, 1.0)/max(seiten, 1.0)*2.0; Mo = 1.0 - smoothstep(0.15, 0.95, length(dm)); Lb = 1.0 - smoothstep(0.0, 1.2, length(dm)); Ak = 0.0; Hs = 0.8*hautTon(c); }
  if (mitHaut == 1) Hs = max(Hs, M(haut));
  vec2 mn = F4(mm).rg; float span = max(mn.y - mn.x, 0.0);
  // Hautschutz der Details aus der weichen Karte (räumlich glatt → keine Tonwert-Umkehr durch springende Verstärkung); Haare,
  // Stoff, Wimpern (kräftige feine Struktur im 5×5-Fenster) sind keine Haut. Fürs Licht und die Farbe zählt die Hautfarbe je Pixel.
  // fürs Aufhellen die Haut-Karte geglättet (3×3 Proben im Abstand 1,5 Texel): in kleinen Probebildern ist ein Karten-Texel
  // sonst ein Pixel, und eine springende Aufhellung vertauscht Nachbarn
  float HsK = Hs;
  if (mitMk == 1){ vec2 dt = 1.5/vec2(textureSize(mk, 0)); float a = 0.0; for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) a += texture(mk, uv + vec2(float(i), float(j))*dt).b; HsK = a/9.0; }
  float HsG = Hs*(1.0 - 0.8*smoothstep(0.06, 0.16, span));
  { vec3 oh = zuOk(c); float Ch = length(oh.yz), hh = degrees(atan(oh.z, oh.y)); Hs *= smoothstep(0.012, 0.03, Ch)*smoothstep(8.0, 25.0, hh)*(1.0 - smoothstep(90.0, 110.0, hh)); }
  Hs *= 1.0 - smoothstep(0.06, 0.14, span);
  // Basen LIVE aus der Helligkeit dieser Stufe (die Karte hat nur die Motiv-Maske): sonst stünde eine vorher geänderte Belichtung als
  // falsches „Band“ im Bild – helle Säume an allen Kanten
  vec4 q4 = mitLf == 1 ? F4(lf) : vec4(l, l, 1.0, Mo); float b2 = B(k2, s23.x, l), b3 = B(k3, s23.y, b2), br = vBremse(K(k2, s23.x).r, s23.z)*vBremse(K(k3, s23.y).r, s23.w), mL = smoothstep(0.15, 0.85, mitLf == 1 ? clamp(mix(q4.a, Mo, 0.1), 0.0, 1.0) : Mo);
  if (zeige == 1){ aus = vec4(ansicht(c, mL, vec3(0.96, 0.68, 0.22)), 1.0); return; }
  vec2 ab = K(k1, s1).rg; float b1 = ab.x*l + ab.y, a1 = vBremse(ab.x, eps1);
  // 1) Licht: Motiv-Mitten auf, Umgebung und Ränder ab (Lichter/Himmel geschont), Gegenlicht: Motiv-Tiefen auf (wie ein Aufheller)
  //    Aufhellen nach der Helligkeit des Pixels selbst (sanfte Flanken → als Tonkurve monoton): hinge es an der kantenerhaltenden
  //    Basis, würde an einer Kante die dunklere Seite aufgehellt, die hellere nicht – Nachbarn könnten die Reihenfolge tauschen
  float auf = smoothstep(0.10, 0.42, l)*(1.0 - smoothstep(0.62, 1.0, l)), hiS = 1.0 - 0.6*smoothstep(0.80, 0.97, b3);
  //    Ohne genaue Personenmaske (praez 0) liegt die Motiv-Karte als weicher Fleck auch auf dem Hintergrund: dann wird nur Haut
  //    (und Augen/Lippen) aufgehellt und die Umgebung über den breiten Licht-Spot nachbelichtet – so entsteht kein Schein ums Motiv.
  //    Ohne Maske nur das Gesicht (Kern der Motiv-Karte ≥ 0,8 – der Körper ist dort höchstens 0,78): eine hautfarbene Wand neben
  //    dem Körper würde sonst mit aufgehellt.
  float mB = mix(Lb, mL, praez), wHaut = clamp(1.6*HsK + 0.8*Ak, 0.0, 1.0), mG = smoothstep(0.8, 0.97, Mo)*wHaut;   // glatte Haut-Karte: keine springende Aufhellung (Umkehr)
  float mD = mix(mG, mL, praez), mF = mix(mG, mL, praez);
  float evx = st*(ev.x*mD*auf - ev.y*(1.0 - mB)*hiS - ev.z*vr*vr*(1.0 - 0.6*mB)*hiS + fuell*mF*(1.0 - smoothstep(0.30, 0.62, l)));
  float eL = kod1(lin1(l)*exp2(evx));
  //    Tonwerte spreizen (punktweise um die Bildmitte, im Motiv etwas mehr; nur so weit Platz ist – die Ränder hält toene())
  { float k = eL > spr.x ? spr.y : spr.z; k = 1.0 + st*(k - 1.0)*(0.6 + 0.4*mB); eL = spr.x + (eL - spr.x)*k; }
  float rr = clamp(eL/max(l, 0.02), 0.35, 1.6);
  // 2) Formen und Struktur aus den kantenerhaltenden Basen: Lichtseite heller, Schattenseite tiefer (Haut: weich, aber geformt)
  float wM = mix(0.6, 1.0, clamp(Mo, 0.0, 1.0));
  float dF = (b2 - b3)*br, dS = (b1 - b2)*br*a1;
  //    Kantenstopp im Tonwert (wie lokale Laplace-Filter): kleine Ausschläge (Formen, Züge) werden verstärkt, große (harte Kanten,
  //    an denen die Basis über die Kante greift) nur bis zu einer Obergrenze – örtlicher Kontrast ohne breiten Saum, monoton
  float bS = st*wM*(gD.z*ws(dF, 0.045)*(1.0 - 0.25*HsG) + gD.y*ws(dS, 0.035)*(1.0 - 0.6*HsG));
  // 3) feine Details (unter 0,35 % der kurzen Seite): entkernt unter der Rauschschwelle, Überschwinger auf das örtliche Min/Max
  float dD = kern(l - b1, tau.x)*(1.0 + 0.6*Ak)*(1.0 - 0.8*HsG);
  float dk = 0.002 + 0.08*span*(1.0 - 0.95*smoothstep(0.15, 0.45, span));
  float bD = clamp(l + st*wM*gD.x*dD, mn.x - dk, mn.y + dk) - l;
  // an harten Kanten (große örtliche Spanne) bleibt die Summe der Bänder im örtlichen Min/Max → kein heller/dunkler Saum
  //    (dort auch leiser: an steilen Kanten kippen sonst Nachbarpixel – Tonwert-Umkehr)
  float hk = smoothstep(0.08, 0.24, span), bb = (bS + bD)*(1.0 - 0.75*hk), bk = clamp(l + bb, mn.x - 0.004, mn.y + 0.004) - l;
  //    kein Saum neben großen Flächen: die Bänder bleiben im Min/Max eines Fensters in Struktur-Größe (Hintergrund neben dem dunklen
  //    Hemd wird nicht heller als der Hintergrund selbst); in Gesicht und Texturen ist das Fenster weit genug für den Kontrast
  { vec2 w = K(mmW, 2.0).rg, sp = vec2(w.y - w.x); float dw = 0.008 + 0.1*sp.x; bb = clamp(l + bb, w.x - dw, w.y + dw) - l; }
  float e = eL + rr*mix(bb, bk, hk);
  // 4) sanfte S-Kurve (Tiefe, kein HDR-Look)
  float ec = clamp(e, 0.0, 1.0), sk = 2.0*ec*(1.0 - ec)*(ec - pv); if (sk < 0.0) sk *= smoothstep(0.02, 0.16, ec); e += kurve*st*sk*(1.0 - 0.5*Hs);
  // 5) Tonwert-Wächter (weich, monoton), dann Farbe: Helligkeit skaliert RGB, entsättigt (Haut etwas mehr, Lichter neutraler)
  float e2 = toene(l, e), Y = max(dot(c, LW), 1e-7);
  vec3 o = c*(lin1(e2)/Y), q = zuOk(o); float wh = smoothstep(0.80, 0.97, clamp(e2, 0.0, 1.0));
  q.yz *= max(1.0 - st*(satt*(1.0 + 0.25*Hs) + 0.12*wh), 0.0);
  aus = vec4(gamutOk(q, max(max(c.r, max(c.g, c.b)), KGR)), p.a); }`,
};
export const SHADER = Object.freeze(Object.fromEntries(Object.entries(FS).map(([k, v]) => ['labor-' + k, v])));
const prog = (ctx, n) => ctx.programm('labor-' + n, FS[n]);

// ================================================================ Bausteine (GPU)
const ist1x1 = (t) => !t || (t.b === 1 && t.h === 1);
const luma = (ctx, t) => ctx.pass(prog(ctx, 'luma'), {}, { ein: t }, 'r16f', ctx.temp('r16f', t.b, t.h));
function maskiere(ctx, ein, aus, maske) {
  if (!maske || aus === ein) return aus;
  const m = ctx.pass(prog(ctx, 'misch'), {}, { ein, neu: aus, maske }); ctx.frei(aus); return m;
}
/** Min/Max-Hülle (rg) mit Radius r (Pixel, ≤ 8). */
function minmax(ctx, Lt, r) {
  const a = ctx.pass(prog(ctx, 'mmH'), { r }, { ein: Lt }, 'rgba16f', ctx.temp('rgba16f', Lt.b, Lt.h));
  const b = ctx.pass(prog(ctx, 'mmV'), { r }, { ein: a }, 'rgba16f', ctx.temp('rgba16f', Lt.b, Lt.h)); ctx.frei(a); return b;
}
/** Schneller geführter Filter: Koeffizienten (ā, b̄) in verkleinerter Auflösung; rPx = Kastenradius in Pixeln von Lt. */
function gfKoeff(ctx, Lt, rPx, eps) {
  let s = 1; while (s < 16 && rPx / (s * 2) >= 3) s *= 2;
  let t = Lt, b = Lt.b, h = Lt.h;
  for (let k = 1; k < s; k *= 2) { b = Math.ceil(b / 2); h = Math.ceil(h / 2); const o = ctx.pass(prog(ctx, 'halb'), {}, { ein: t }, 'r16f', ctx.temp('r16f', b, h)); if (t !== Lt) ctx.frei(t); t = o; }
  const m = ctx.pass(prog(ctx, 'gf1'), {}, { ein: t }, 'rgba16f', ctx.temp('rgba16f', b, h)); if (t !== Lt) ctx.frei(t);
  const sig = (0.58 * rPx / s) / ctx.kurzeSeite;   // Gauß gleicher Varianz wie der Kasten
  const mb = ctx.unschaerfe(m, sig); ctx.frei(m);
  const ab = ctx.pass(prog(ctx, 'gf2'), { eps }, { ein: mb }, 'rgba16f', ctx.temp('rgba16f', b, h)); ctx.frei(mb);
  const abm = ctx.unschaerfe(ab, sig); ctx.frei(ab);
  return { tex: abm, s };
}
const hautTex = (ctx, id) => { const t = id ? ctx.raster(id) : (ctx.basis ? ctx.basis('haut') : null); return ist1x1(t) ? null : t; };
const anzeigeFuer = (ctx, s, art) => (ctx.anzeige && ctx.anzeige.schritt === s.id && ctx.anzeige.art === art ? ctx.anzeige : null);
const zeigtProbe = (probe, s) => !!(probe?.anzeige && probe.anzeige.schritt === s.id);

// ---------------- 1) Mehrband
const MB = (s) => ({ ...STANDARD.mehrband, ...(s.params || {}) });
const mbWerte = (p) => BAENDER.map((b) => klemme(zahl(p[b.id]), -100, 100));
function mbKarte(g, quelle) {   // auf dem ganzen Arbeitsbild
  const Lt = luma(g, quelle), px = g.pxProQuelle || 1, f = groesseFaktor(g.kurzeSeite / px);
  const kA = gfKoeff(g, Lt, R5[0] * f * px, 0.002), kB = gfKoeff(g, Lt, R5[1] * f * px, 0.002);
  const o = g.pass(prog(g, 'mb5'), { s5: [kA.s, kB.s] }, { ein: Lt, kA: kA.tex, kB: kB.tex }, 'rgba16f', g.temp('rgba16f', Lt.b, Lt.h));
  g.frei(Lt); g.frei(kA.tex); g.frei(kB.tex); return o;
}
function mbStufen(p, zeige) { const v = mbWerte(p); let n = 0; for (let k = 0; k < 4; k++) if (v[k] !== 0 || zeige === k + 1) n = k + 1;
  const vi = BILD_BAENDER.map((b) => klemme(zahl(p[b.id]), -100, 100)); return { v, n, mit5: v[4] !== 0 || zeige === 5, vi, mitI: vi.some((x) => x !== 0) || zeige >= 6 }; }
const sigmaBild = (ks) => BILD_BAENDER.map((b) => Math.max(b.min, b.anteil * ks));
function rendereMehrband(ctx, ein, s, maske) {
  const p = MB(s), px = ctx.pxProQuelle || 1, an = anzeigeFuer(ctx, s, 'band'), zeige = an ? klemme(an.band | 0, 1, 7) : 0;
  const { v, n, mit5, vi, mitI } = mbStufen(p, zeige); if (!n && !mit5 && !mitI) return ein;
  const sg = sigmaEff(px), Lt = luma(ctx, ein), G = []; let prev = Lt, ps = 0;
  // 1.0 Bildmaßstab-Stufen: zwei Gauß-Stufen relativ zur Bildgröße
  let S1 = null, S2 = null; const sI = sigmaBild(ctx.kurzeSeite);
  if (mitI) { S1 = ctx.unschaerfe(Lt, sI[0] / ctx.kurzeSeite); S2 = ctx.unschaerfe(S1, Math.sqrt(Math.max(sI[1] * sI[1] - sI[0] * sI[0], 0.25)) / ctx.kurzeSeite); }
  for (let k = 0; k < n; k++) { const inc = Math.sqrt(Math.max(sg[k].s * sg[k].s - ps * ps, 0.0625)); const g = ctx.unschaerfe(prev, inc / ctx.kurzeSeite); G.push(g); prev = g; ps = sg[k].s; }
  while (G.length < 4) G.push(G.length ? G[G.length - 1] : Lt);
  // Grenzen: feine Bänder aus dem Bild selbst (Wimpern dürfen kräftiger werden), Kanten-Band aus der entrauschten Stufe G2 –
  // sonst weiten Rauschspitzen die Grenzen auf und ein breiter Saum bleibt neben harten Kanten stehen
  const mmK = (n || mitI) ? minmax(ctx, Lt, klemme(Math.round(2 * px), 1, 4)) : null, mmG = n >= 4 ? minmax(ctx, G[1], klemme(Math.round(3 * px), 1, 8)) : mmK;
  const k5 = mit5 ? ctx.karte('labor-mb5', mbKarte) : null;
  const ht = hautTex(ctx, p.hautRaster), sig = rauschJetzt(ctx.analyse, px), rs = 0.5 + 3.5 * klemme(zahl(p.rauschSchwelle, 40) / 100);
  const akT = p.akzentRaster ? ctx.raster(p.akzentRaster) : null, ak = ist1x1(akT) ? null : akT;
  const tau = RAUSCH_BAND.map((f) => Math.max(0.003, 2.2 * rs * sig * f));   // Schwelle ≈ 4× Rauschen IM Band (Std) bei Regler 40
  const gP = v.slice(0, 4).map((x, k) => (Math.max(x, 0) / 100) * G_MAX[k] * sg[k].a), gN = v.slice(0, 4).map((x) => Math.max(-x, 0) / 100);
  const gI = vi.map((x, k) => (Math.max(x, 0) / 100) * GI_MAX[k]), gIN = vi.map((x) => Math.max(-x, 0) / 100);
  const tauI = [Math.max(0.003, 2.2 * rs * sig * 0.45), Math.max(0.002, 2.2 * rs * sig * 0.12)];
  const o = ctx.pass(prog(ctx, 'mehrband'), {
    gI, gIN, tauI, mitI: mitI ? 1 : 0, zeigeI: zeige >= 6 ? zeige - 5 : 0,
    gP, gN, g5: (v[4] / 100) * G5_MAX, tau, ueber: 0.02 + 0.25 * (1 - klemme(zahl(p.halo, 60) / 100)), mitHaut: ht ? 1 : 0,
    hautSchaetzen: !ht && ((ctx.gesichter || []).length || p.hautAuto) ? 1 : 0, hschutz: klemme(zahl(p.hautschutz, 60) / 100), zeige, mit5: k5 ? 1 : 0, mitMM: mmK ? 1 : 0, mitAk: ak ? 1 : 0,
  }, { ein, Lt, G1: G[0], G2: G[1], G3: G[2], G4: G[3], mmK: mmK || Lt, mmG: mmG || Lt, k5: k5 || Lt, haut: ht || Lt, ak: ak || Lt, S1: S1 || Lt, S2: S2 || Lt });
  for (const t of new Set([Lt, ...G, mmK, mmG, S1, S2])) if (t) ctx.frei(t);
  if (zeige) ctx.anzeigeFertig = true;
  return maskiere(ctx, ein, o, maske);
}
function randMehrband(s, ks, probe) {
  const px = probe?.pxProQuelle ?? 1, { n, mitI } = mbStufen(MB(s), zeigtProbe(probe, s) ? 4 : 0); if (!n && !mitI) return 0;
  return Math.max(n ? Math.ceil(3 * sigmaEff(px)[n - 1].s) : 0, mitI ? Math.ceil(3 * sigmaBild(ks)[1]) : 0) + 8 + 4;
}

// ---------------- 2) Licht & Schatten
const RDB = [0.004, 0.013, 0.032];   // Radien der Karte (Anteil kurze Seite): fein / Struktur / Form
function dbKarte(g, quelle) {
  const Lt = luma(g, quelle), ks = g.kurzeSeite, eps = [0.002, 0.001, 0.0005];
  const k = RDB.map((r, i) => gfKoeff(g, Lt, r * ks, eps[i]));
  const o = g.pass(prog(g, 'dbKarte'), { s: k.map((x) => x.s) }, { ein: Lt, k1: k[0].tex, k2: k[1].tex, k3: k[2].tex }, 'rgba16f', g.temp('rgba16f', Lt.b, Lt.h));
  g.frei(Lt); for (const x of k) g.frei(x.tex); return o;
}
const PL = (s) => ({ ...STANDARD.plastik, ...(s.params || {}) });
const plFein = (p, id, stil) => (stil[id] ?? 0) * (zahl(p.fein?.[id], 50) / 50);
function plAktiv(p) { return (p.auto !== false && zahl(p.staerke, 50) > 0) || (p.pinsel?.striche || []).length > 0; }
function rendereFormat(ctx) {   // Pinsel-Raster: lange Seite 1024, Seitenverhältnis der Quelle
  const gesB = ctx.region ? ctx.b / ctx.region.b : ctx.b, gesH = ctx.region ? ctx.h / ctx.region.h : ctx.h, a = Math.round((gesB / gesH) * 1e4) / 1e4;
  return a >= 1 ? [1024, Math.max(1, Math.round(1024 / a))] : [Math.max(1, Math.round(1024 * a)), 1024];
}
function renderePlastik(ctx, ein, s, maske) {
  const p = PL(s), stil = PLASTIK_STILE[p.stil] || PLASTIK_STILE.plastisch, st = klemme(zahl(p.staerke, 50) / 100, 0, 1.5);
  const zeige = !!anzeigeFuer(ctx, s, 'karte'), auto = p.auto !== false && (st > 0 || zeige), striche = p.pinsel?.striche || [];
  if (!auto && !striche.length && !zeige) return ein;
  const px = ctx.pxProQuelle || 1, ks = ctx.kurzeSeite, Lt = luma(ctx, ein);
  let Gp = Lt, Gm = Lt, mm = null, karte = null;
  if (auto) {
    const sp = Math.max(0.5, 1.0 * px), sm = Math.max(1.2, 3.5 * px);
    Gp = ctx.unschaerfe(Lt, sp / ks); Gm = ctx.unschaerfe(Gp, Math.sqrt(sm * sm - sp * sp) / ks);
    mm = minmax(ctx, Lt, klemme(Math.round(2 * px), 1, 4)); karte = ctx.karte('labor-db', dbKarte);
  }
  let pin = null;
  if (striche.length) { const [rb, rh] = rendereFormat(ctx), q = pinselQuelle(s.id, striche, rb, rh); pin = ctx.textur('labor-pinsel:' + s.id, q.version, q.erzeuge); }
  const reg = ctx.region ? [ctx.region.x, ctx.region.y, ctx.region.b, ctx.region.h] : [0, 0, 1, 1];
  const gesB = ctx.region ? ctx.b / ctx.region.b : ctx.b, gesH = ctx.region ? ctx.h / ctx.region.h : ctx.h;
  const ht = hautTex(ctx), sig = rauschJetzt(ctx.analyse, px);
  const o = ctx.pass(prog(ctx, 'plastik'), {
    mitAuto: auto && karte ? 1 : 0, mitPinsel: pin ? 1 : 0, mitHaut: ht ? 1 : 0, hautSchaetzen: !ht && (ctx.gesichter || []).length ? 1 : 0, zeige: zeige ? 1 : 0,
    st: zeige && st === 0 ? 0.5 : st, kForm: plFein(p, 'licht', stil), kMikro: plFein(p, 'mikro', stil), kGlanz: plFein(p, 'glanz', stil), kRand: plFein(p, 'rand', stil),
    kSatt: plFein(p, 'farbe', stil), kMalen: plFein(p, 'malen', stil), kKurve: stil.kurve, pv: klemme(ctx.analyse?.belichtung?.p50 ?? 0.42, 0.25, 0.42),
    kPinsel: 1.25 * klemme(zahl(p.pinselStaerke, 100) / 100, 0, 2), tau: [1.5, 0.6, 0.3].map((f) => Math.max(0.002, f * sig)), reg, seiten: gesB / gesH,
  }, { ein, Lt, Gp, Gm, mm: mm || Lt, karte: karte || Lt, pinsel: pin || Lt, haut: ht || Lt });
  for (const t of new Set([Lt, Gp, Gm, mm])) if (t) ctx.frei(t);
  if (zeige) ctx.anzeigeFertig = true;
  return maskiere(ctx, ein, o, maske);
}
function randPlastik(s, ks, probe) { const px = probe?.pxProQuelle ?? 1; return PL(s).auto !== false ? Math.ceil(3 * Math.max(1.2, 3.5 * px)) + 8 : 0; }

// ---------------- 3) Bereiche
const BE = (s) => ({ ...STANDARD.bereich, ...(s.params || {}) });
/** Raster-ID der Grenze („nur zusammenhängend“) – hängt nur an Punkt, Zielfarbe, Toleranz, Weichheit. */
export function gateId(p) { return 'labor-gate:' + fnv(JSON.stringify([p.punkt, p.ziel, Math.round(zahl(p.toleranz, 35)), Math.round(zahl(p.weich, 30))])).toString(36); }
const LETZTE_GATES = new Map();   // schrittId → [rasterIds] (neueste zuletzt)
function gateFuer(ctx, s) {
  const t = ctx.raster(gateId(s.params)); if (t) return t;
  const l = LETZTE_GATES.get(s.id); if (l) for (let i = l.length - 1; i >= 0; i--) { const x = ctx.raster(l[i]); if (x) return x; }   // während neu gerechnet wird: letzte Grenze
  return null;
}
const beKorr = (p) => zahl(p.belichtung) !== 0 || zahl(p.lichter) !== 0 || zahl(p.leuchten) > 0 || zahl(p.waerme) !== 0 || zahl(p.saettigung) !== 0;
const waermeMatrix = (w) => { const M = wbMatrix(6504 * Math.pow(2, klemme(w / 100, -1, 1) * 0.9), 0); return new Float32Array([M[0], M[3], M[6], M[1], M[4], M[7], M[2], M[5], M[8]]); };
function rendereBereich(ctx, ein, s, maske) {
  const p = BE(s); if (!Array.isArray(p.ziel)) return ein;
  const zeige = !!anzeigeFuer(ctx, s, 'maske'); if (!beKorr(p) && !zeige) return ein;
  const zus = p.modus !== 'ueberall', gate = zus ? gateFuer(ctx, s) : null; if (zus && !gate) return ein;   // Grenze wird noch gerechnet
  const g = bereichGrenzen(p.toleranz, p.weich), werte = { ziel: p.ziel, gr: g.gr, gew: g.gew, mitGate: gate ? 1 : 0 };
  let mk = ctx.pass(prog(ctx, 'bereichMaske'), werte, { orig: ctx.original || ein, gate: gate || ein }, 'r16f', ctx.temp('r16f', ein.b, ein.h));
  const sw = (klemme(zahl(p.weich, 30) / 100)) * 0.004;
  if (sw * ctx.kurzeSeite >= 0.5) { const b = ctx.unschaerfe(mk, sw); ctx.frei(mk); mk = b; }
  if (maske) { const m2 = ctx.pass(prog(ctx, 'maskeMal'), {}, { ein: mk, maske }, 'r16f', ctx.temp('r16f', mk.b, mk.h)); ctx.frei(mk); mk = m2; }
  const kGlow = klemme(zahl(p.leuchten) / 100) * 1.6;
  let glow = null;
  if (kGlow > 0) {
    const schl = 'labor-glow:' + fnv(JSON.stringify([p.ziel, p.toleranz, p.weich, zus ? gateId(p) : 0])).toString(36);
    glow = ctx.karte(schl, (k, quelle) => {
      const gt = zus ? k.raster(gateId(p)) : null; if (zus && !gt) return null;
      const Q = k.pass(prog(k, 'glowQ'), werte, { ein: quelle, gate: gt || quelle }, 'rgba16f', k.temp('rgba16f', quelle.b, quelle.h));
      let t = Q; for (let i = 0; i < 2; i++) { const h = k.pass(prog(k, 'halb'), {}, { ein: t }, 'rgba16f', k.temp('rgba16f', Math.ceil(t.b / 2), Math.ceil(t.h / 2))); k.frei(t); t = h; }
      const g1 = k.unschaerfe(t, 0.008 / 4), g2 = k.unschaerfe(g1, Math.sqrt(0.025 ** 2 - 0.008 ** 2) / 4); k.frei(t);
      const o = k.pass(prog(k, 'glowMisch'), {}, { ein: g1, g2 }, 'rgba16f', k.temp('rgba16f', g1.b, g1.h)); k.frei(g1); k.frei(g2); return o;
    });
  }
  const w = zahl(p.waerme);
  const o = ctx.pass(prog(ctx, 'bereich'), {
    mitGlow: glow ? 1 : 0, kGlow, ev: klemme(zahl(p.belichtung), -3, 3), li: klemme(zahl(p.lichter) / 100, -1, 1), sat: klemme(zahl(p.saettigung) / 100, -1, 1),
    W: w ? waermeMatrix(w) : new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1]), mitW: w ? 1 : 0, zeige: zeige ? 1 : 0,
  }, { ein, mk, glow: glow || mk });
  ctx.frei(mk); if (zeige) ctx.anzeigeFertig = true;
  return o;
}
function randBereich(s, ks) { const p = BE(s); return Math.ceil(3 * klemme(zahl(p.weich, 30) / 100) * 0.004 * ks) + 4; }

// ---------------- 4) Haarfarbe
const HF = (s) => ({ ...STANDARD.haarfarbe, ...(s.params || {}) });
function rendereHaar(ctx, ein, s, maske) {
  if (!maske) return ein;
  const p = HF(s), zeige = !!anzeigeFuer(ctx, s, 'maske');
  const o = ctx.pass(prog(ctx, 'haar'), { ziel: hexZuOklch(p.farbe), st: klemme(zahl(p.staerke, 80) / 100), hell: klemme(zahl(p.helligkeit) / 100, -1, 1), glanz: klemme(zahl(p.glanz, 60) / 100), zeige: zeige ? 1 : 0 }, { ein, maske });
  if (zeige) ctx.anzeigeFertig = true;
  return o;
}

// ---------------- 5) Hintergrund-Fokus
const FO = (s) => ({ ...STANDARD.fokus, ...(s.params || {}) });
const foRadius = (p, ks) => klemme(zahl(p.unschaerfe, 50) / 100) * 0.025 * ks;   // Kreis-Radius (px) bei 100 = 2,5 % der kurzen Seite
const foKante = (p, ks) => (0.0015 + klemme(zahl(p.kante, 40) / 100) * 0.008) * ks;
function rendereFokus(ctx, ein, s, maske) {
  if (!maske) return ein;
  const p = FO(s), ks = ctx.kurzeSeite, zeige = !!anzeigeFuer(ctx, s, 'maske'), R = foRadius(p, ks);
  const dunkel = klemme(zahl(p.abdunkeln, 15) / 100) * 1.0, entsatt = klemme(zahl(p.entsaettigen, 15) / 100);
  if (R < 0.6 && dunkel <= 0 && entsatt <= 0 && !zeige) return ein;
  let mf = ctx.pass(prog(ctx, 'maskeVoll'), { umk: p.maskeArt === 'hintergrund' ? 1 : 0 }, { maske }, 'r16f', ctx.temp('r16f', ein.b, ein.h));
  const mb = ctx.unschaerfe(mf, foKante(p, ks) / ks); ctx.frei(mf); mf = mb;
  let bok = null, sk = 1;
  if (R >= 0.6) {
    let t = ctx.pass(prog(ctx, 'fokusVor'), {}, { ein, mf }, 'rgba16f');
    while (sk < 8 && R / sk > 10 && t.b > 16 && t.h > 16) { const h = ctx.pass(prog(ctx, 'halb'), {}, { ein: t }, 'rgba16f', ctx.temp('rgba16f', Math.ceil(t.b / 2), Math.ceil(t.h / 2))); ctx.frei(t); t = h; sk *= 2; }
    bok = ctx.pass(prog(ctx, 'fokusBokeh'), { maxR: R / sk, n: ctx.qualitaet === 'zieh' ? 40 : 96, hl: 1.5 * klemme(zahl(p.lichter, 50) / 100) }, { ein: t }, 'rgba16f', ctx.temp('rgba16f', t.b, t.h)); ctx.frei(t);
  }
  const o = ctx.pass(prog(ctx, 'fokus'), { sk, mitBlur: bok ? 1 : 0, dunkel, entsatt, zeige: zeige ? 1 : 0 }, { ein, bok: bok || mf, mf });
  ctx.frei(mf); if (bok) ctx.frei(bok); if (zeige) ctx.anzeigeFertig = true;
  return o;
}
function randFokus(s, ks) { const p = FO(s); return Math.ceil(foRadius(p, ks) + 3 * foKante(p, ks)) + 24; }

// ---------------- 6) Kunstwerk (0.8)
/**
 * Stile (eigene Startwerte, an künstlichen Testbildern abgestimmt – an echten Fotos zu prüfen):
 * ev = [Motiv auf, Umgebung ab, Rand ab] in Blenden · form/mitte = Formen-Bänder · fein = feine Bänder · farbe · kurve = S-Kurve
 * ziel = gewünschter Anstieg des örtlichen Kontrasts im Motiv durch Formen/Details (Kalibrierung beim Antippen)
 * modus 1 Low-Key (Umgebung → zielUmgebung, kodiert ≈ Zone I–II), 2 High-Key (Umgebung → Zone VII–VIII, Tiefen im Motiv auf).
 */
export const KUNST_STILE = Object.freeze({
  natuerlich: { titel: 'Natürlich', ev: [0.25, 0.30, 0.25], form: 1.2, mitte: 0.8, vol: 0.25, fein: 0.75, farbe: 0.45, kurve: 0.10, ziel: 1.12, modus: 0, fuell: 0.5 },
  plastisch: { titel: 'Plastisch', ev: [0.35, 0.45, 0.35], form: 1.7, mitte: 1.05, vol: 0.4, fein: 0.9, farbe: 0.6, kurve: 0.16, ziel: 1.2, modus: 0, fuell: 0.65 },
  dramatisch: { titel: 'Dramatisch', ev: [0.40, 0.75, 0.50], form: 2.2, mitte: 1.35, vol: 0.55, fein: 1.0, farbe: 0.7, kurve: 0.26, ziel: 1.3, modus: 0, fuell: 0.55 },
  lowkey: { titel: 'Low-Key', ev: [0.30, 0.35, 0.40], form: 1.6, mitte: 1.0, vol: 0.35, fein: 0.9, farbe: 0.5, kurve: 0.12, ziel: 1.18, modus: 1, zielUmgebung: 0.16 },
  highkey: { titel: 'High-Key', ev: [0.0, 0.0, 0.0], form: 1.0, mitte: 0.8, vol: 0.15, fein: 1.4, farbe: 0.4, kurve: 0.0, ziel: 1.1, modus: 2, zielUmgebung: 0.82, zielMotiv: 0.76 },
});
const KUNST_FEIN = [0.45, 0.55, 0.35];   // feine Bänder fein/haare/textur bei Stil-Wert 1 (wie Mehrband-Regler 45/55/35)
const KU = (s) => ({ ...STANDARD.kunst, ...(s.params || {}) });
const weichMax = (t) => 0.5 * (t + Math.sqrt(t * t + 0.3));   // = sp() im Shader
/** Shader-Werte eines Kunstwerk-Schritts (rein, testbar). */
export function kunstWerte(p) {
  const stil = KUNST_STILE[p.stil] || KUNST_STILE.plastisch, st = klemme(zahl(p.staerke, 100) / 100, 0, 1.5);
  const f = (id) => klemme(zahl(p.fein?.[id], 50) / 50, 0, 2), kal = klemme(zahl(p.kal, 1), 0, 3), kl = klemme(zahl(p.kalLicht, 1), 0.3, 1.2), m = p.mess || {};
  const eBg = klemme(zahl(m.eBg, 0.45), 0.03, 0.97), eHell = klemme(zahl(m.eHell, 0.6), 0.35, 0.85), eMo = klemme(zahl(m.eMo, 0.45), 0.15, 0.85);
  const Ya = linear(eHell), xbg = Math.log2(linear(eBg) / Ya);
  let lk = [0, 0, 0];
  if (stil.modus === 1) {   // Low-Key: Kurvenstärke so, dass die Umgebung im Mittel auf zielUmgebung sinkt
    const xT = Math.log2(linear(stil.zielUmgebung) / Ya); lk = [klemme((xbg - xT) / Math.max(weichMax(-xbg), 0.2), 0.3, 1.6) * f('umgebung'), 0, 0];
  }
  if (stil.modus === 2) {   // High-Key: Motiv-Lichter auf ≈ Zone VII (nie weiß), dann Tiefen so weit anheben, dass die Umgebung auf zielUmgebung kommt
    const evM = klemme(Math.log2(linear(stil.zielMotiv) / Ya), 0, 1.4) * f('licht'), xT = Math.log2(linear(stil.zielUmgebung) / Ya) - evM;
    lk = [klemme((xT - xbg) / Math.max(weichMax(-xbg), 0.2), 0.15, 0.7) * f('umgebung'), evM, 0];
  }
  if (stil.modus === 0 && stil.fuell) {   // 0.9.1 Aufhell-Licht bei Gegenlicht: Motiv deutlich dunkler als die Umgebung → Motiv-Tiefen auf (wie ein Aufhell-Blitz, höchstens stil.fuell Blenden)
    const eh = klemme(zahl(m.eHell, 0.6), 0.03, 0.97), diff = klemme(zahl(m.eBg, 0.45), 0.03, 0.97) - eh, k = klemme((diff - 0.05) / 0.25, 0, 1);
    lk = [0, 0, klemme(Math.log2(linear(0.62) / linear(eh)), 0, 1) * k * k * (3 - 2 * k) * stil.fuell * f('licht')];
  }
  return { stil, st, modus: stil.modus, lk, anker: [Ya, eMo], ev: [stil.ev[0] * f('licht') * kl, stil.ev[1] * f('umgebung') * kl, stil.ev[2] * f('umgebung') * kl],
    kF: [stil.form * kal * f('form'), stil.mitte * kal * f('form'), stil.fein * f('details'), stil.farbe * f('farbe')], kVol: stil.vol * kal * f('form'), kurve: stil.kurve };
}
function rendereKunst(ctx, ein, s, maske) {
  const p = KU(s), w = kunstWerte(p), zeige = !!anzeigeFuer(ctx, s, 'karte');
  if (w.st <= 0 && !zeige) return ein;
  const px = ctx.pxProQuelle || 1, sg = sigmaEff(px), Lt = luma(ctx, ein);
  const gB = KUNST_FEIN.map((g, k) => g * G_MAX[k] * sg[k].a);
  let n = 0; for (let k = 0; k < 3; k++) if (gB[k] * w.kF[2] > 0.01) n = k + 1;
  if (ctx.qualitaet === 'zieh') n = Math.min(n, 2);            // beim Ziehen: feinstes nur bis „Haare“
  const G = []; let prev = Lt, ps = 0;
  for (let k = 0; k < n; k++) { const inc = Math.sqrt(Math.max(sg[k].s * sg[k].s - ps * ps, 0.0625)); const g = ctx.unschaerfe(prev, inc / ctx.kurzeSeite); G.push(g); prev = g; ps = sg[k].s; }
  for (let k = n; k < 3; k++) gB[k] = 0;
  while (G.length < 3) G.push(G.length ? G[G.length - 1] : Lt);
  const mm = minmax(ctx, Lt, klemme(Math.round(2 * px), 1, 4)), karte = ctx.karte('labor-db', dbKarte);
  const mkT = p.karte ? ctx.raster(p.karte) : null, mk = ist1x1(mkT) ? null : mkT, ht = hautTex(ctx);
  const sig = rauschJetzt(ctx.analyse, px), tau = RAUSCH_BAND.slice(0, 3).map((f) => Math.max(0.003, 2.2 * 1.9 * sig * f));
  const reg = ctx.region ? [ctx.region.x, ctx.region.y, ctx.region.b, ctx.region.h] : [0, 0, 1, 1];
  const gesB = ctx.region ? ctx.b / ctx.region.b : ctx.b, gesH = ctx.region ? ctx.h / ctx.region.h : ctx.h;
  const o = ctx.pass(prog(ctx, 'kunst'), {
    mitKarte: karte ? 1 : 0, mitMk: mk ? 1 : 0, mitHaut: ht ? 1 : 0, zeige: zeige ? 1 : 0, modus: w.modus,
    st: w.st, ev: w.ev, kF: w.kF, gB, tau, tauK: [0.3, 0.6].map((f) => Math.max(0.002, f * sig)), kKurve: w.kurve, kVol: w.kVol,
    anker: [w.anker[0], w.anker[1], klemme(ctx.analyse?.belichtung?.p50 ?? 0.42, 0.25, 0.42)], lk: w.lk, reg, seiten: gesB / gesH, ueber: 0.02 + 0.25 * 0.35,
  }, { ein, Lt, G1: G[0], G2: G[1], G3: G[2], mm, karte: karte || Lt, mk: mk || Lt, haut: ht || Lt });
  for (const t of new Set([Lt, ...G, mm])) if (t) ctx.frei(t);
  if (zeige) ctx.anzeigeFertig = true;
  return maskiere(ctx, ein, o, maske);
}
function randKunst(s, ks, probe) { const px = probe?.pxProQuelle ?? 1; return Math.ceil(3 * sigmaEff(px)[2].s) + 8 + 4; }

// ---------------- 7) Licht formen (1.0)
/**
 * Stile (eigene Startwerte, an gezeichneten Testbildern gemessen – an echten Fotos zu prüfen):
 * ev = [Motiv auf, Umgebung ab, Rand ab] in Blenden · gD = [feine Details, Struktur, Form] (Verstärkung der Bänder bei kal 1)
 * satt = Entsättigung (Haut × 1,5) · kurve = S-Kurve · fuell = Aufheller bei Gegenlicht (höchstens, Blenden)
 * spreiz = Tonwerte um die Bildmitte spreizen, höchstens so weit, wie Platz bis Weiß/Schwarz ist (punktweise: kein Saum, keine Umkehr)
 * ziel = örtlicher Kontrast im Motiv gegenüber vorher (Einmessen beim Antippen)
 */
export const LF_STILE = Object.freeze({
  natuerlich: { titel: 'Natürlich', ev: [0.25, 0.45, 0.30], gD: [0.45, 0.55, 0.45], satt: 0.10, kurve: 0.06, fuell: 0.45, spreiz: 1.2, ziel: 1.35 },
  plastisch: { titel: 'Plastisch', ev: [0.50, 0.85, 0.50], gD: [0.70, 0.90, 0.75], satt: 0.15, kurve: 0.12, fuell: 0.55, spreiz: 1.55, ziel: 1.65 },
  dramatisch: { titel: 'Dramatisch', ev: [0.60, 1.20, 0.70], gD: [0.95, 1.25, 1.05], satt: 0.24, kurve: 0.22, fuell: 0.6, spreiz: 1.7, ziel: 1.9 },
});
const LF = (s) => ({ ...STANDARD.lichtform, ...(s.params || {}) });
const RLF = [0.0035, 0.012, 0.04], RLF_J = 0.015;
// eps der geführten Filter (kodierte Helligkeit²): groß genug, dass Gesichtszüge im Band bleiben (örtlicher Kontrast), klein genug,
// dass harte Kanten (Arm vor Himmel, Haar vor Wand) erhalten bleiben – dort greift zusätzlich die Halo-Bremse
const LF_EPS = [0.004, 0.003, 0.0015];   // Basen (Anteil kurze Seite): Details | Struktur | Form/Licht; Motiv-Maske geführt
/** Shader-Werte eines Licht-formen-Schritts (rein, testbar). */
export function lichtformWerte(p) {
  const stil = LF_STILE[p.stil] || LF_STILE.plastisch, st = klemme(zahl(p.staerke, 100) / 100, 0, 1.5), kal = klemme(zahl(p.kal, 1), 0, 6), m = p.mess || {};
  const eh = klemme(zahl(m.eHell, 0.6), 0.03, 0.97), diff = klemme(zahl(m.eBg, 0.45), 0.03, 0.97) - eh, k = klemme((diff - 0.05) / 0.25, 0, 1);
  const fuell = klemme(Math.log2(linear(0.62) / linear(eh)), 0, 1) * k * k * (3 - 2 * k) * stil.fuell;
  // Spreizung (oberhalb / unterhalb der Bildmitte pv) nur so weit, wie Platz bis 0,96 bzw. 0,035 ist (Quantile der Analyse)
  const b = p.analyse || {}, pv = klemme(zahl(b.p50, 0.42), 0.2, 0.6), hoch = zahl(b.p995, 0.85), tief = zahl(b.p001, 0.08);
  const kH = klemme((0.96 - pv) / Math.max(hoch - pv, 0.05), 1, stil.spreiz), kT = klemme((pv - 0.035) / Math.max(pv - tief, 0.05), 1, 1 + 0.5 * (stil.spreiz - 1));   // Tiefen weniger (dunkles Haar behält Zeichnung)
  const t = p.test || {};   // nur Messskripte: Teile einzeln abschalten
  return { stil, st, ev: t.ohneLicht ? [0, 0, 0] : stil.ev.slice(), gD: stil.gD.map((g, i) => (t.ohneBand || (t.nurBand != null && t.nurBand !== i) ? 0 : g * kal)), satt: stil.satt, kurve: t.ohneLicht ? 0 : stil.kurve, fuell: t.ohneLicht ? 0 : fuell, spr: t.ohneLicht ? [pv, 1, 1] : [pv, kH, kT] };
}
/** Geführter Filter einer Maske P mit der Helligkeit Lt als Führung (He et al.): Koeffizienten (ā, b̄) verkleinert. */
function gfGefuehrt(g, Lt, P, rPx, eps) {
  let s = 1; while (s < 16 && rPx / (s * 2) >= 3) s *= 2;
  let t = g.pass(prog(g, 'lfJ0'), {}, { ein: Lt, mk: P }, 'rgba16f', g.temp('rgba16f', Lt.b, Lt.h)), b = Lt.b, h = Lt.h;
  for (let k = 1; k < s; k *= 2) { b = Math.ceil(b / 2); h = Math.ceil(h / 2); const o = g.pass(prog(g, 'halb'), {}, { ein: t }, 'rgba16f', g.temp('rgba16f', b, h)); g.frei(t); t = o; }
  const sig = (0.58 * rPx / s) / g.kurzeSeite, mb = g.unschaerfe(t, sig); g.frei(t);
  const ab = g.pass(prog(g, 'lfJ2'), { eps }, { ein: mb }, 'rgba16f', g.temp('rgba16f', b, h)); g.frei(mb);
  const abm = g.unschaerfe(ab, sig); g.frei(ab); return { tex: abm, s };
}
/** Karte „Licht formen“ (einmal je Bild und Motiv-Karte, Arbeitsbild): Basen 1,2 % / 4 %, Halo-Bremse, kantengeführte Motiv-Maske. */
const lfKarte = (mkId) => (g, quelle) => {
  const Lt = luma(g, quelle), ks = g.kurzeSeite, k2 = gfKoeff(g, Lt, RLF[1] * ks, LF_EPS[1]), k3 = gfKoeff(g, Lt, RLF[2] * ks, LF_EPS[2]);
  const P = mkId ? g.raster(mkId) : null, kj = P && !ist1x1(P) ? gfGefuehrt(g, Lt, P, RLF_J * ks, 0.004) : null;
  const o = g.pass(prog(g, 'lfKarte'), { s: [k2.s, k3.s, kj ? kj.s : 1], mitJ: kj ? 1 : 0, eps: [LF_EPS[1], LF_EPS[2]] }, { ein: Lt, k2: k2.tex, k3: k3.tex, kj: kj ? kj.tex : Lt }, 'rgba16f', g.temp('rgba16f', Lt.b, Lt.h));
  g.frei(Lt); g.frei(k2.tex); g.frei(k3.tex); if (kj) g.frei(kj.tex); return o;
};
function rendereLichtform(ctx, ein, s, maske) {
  const p = LF(s), w = lichtformWerte({ ...p, analyse: ctx.analyse?.belichtung }), zeige = !!anzeigeFuer(ctx, s, 'karte');
  if (w.st <= 0 && !zeige) return ein;
  const px = ctx.pxProQuelle || 1, ks = ctx.kurzeSeite, Lt = luma(ctx, ein);
  const k2 = gfKoeff(ctx, Lt, RLF[1] * ks, LF_EPS[1]), k3 = gfKoeff(ctx, Lt, RLF[2] * ks, LF_EPS[2]);
  const k1 = gfKoeff(ctx, Lt, Math.max(1.5, RLF[0] * ks), LF_EPS[0]), mm = minmax(ctx, Lt, klemme(Math.round(Math.max(1, RLF[0] * ks * 0.5)), 1, 4));
  // Min/Max-Hülle in Struktur-Größe (halbe Auflösung, Radius ≈ 1,2 % der kurzen Seite)
  const Lh = ctx.pass(prog(ctx, 'halb'), {}, { ein: Lt }, 'r16f', ctx.temp('r16f', Math.ceil(Lt.b / 2), Math.ceil(Lt.h / 2)));
  const mmW = minmax(ctx, Lh, klemme(Math.round(RLF[1] * ks * 0.5), 1, 8)); ctx.frei(Lh);
  const mkT = p.karte ? ctx.raster(p.karte) : null, mk = ist1x1(mkT) ? null : mkT, ht = hautTex(ctx);
  const lf = ctx.karte('labor-lf:' + (mk ? p.karte : '-'), lfKarte(mk ? p.karte : null));
  const sig = rauschJetzt(ctx.analyse, px), reg = ctx.region ? [ctx.region.x, ctx.region.y, ctx.region.b, ctx.region.h] : [0, 0, 1, 1];
  const gesB = ctx.region ? ctx.b / ctx.region.b : ctx.b, gesH = ctx.region ? ctx.h / ctx.region.h : ctx.h;
  const o = ctx.pass(prog(ctx, 'lichtform'), {
    mitMk: mk ? 1 : 0, mitHaut: ht ? 1 : 0, mitLf: lf ? 1 : 0, zeige: zeige ? 1 : 0, st: w.st, s1: k1.s, eps1: LF_EPS[0], s23: [k2.s, k3.s, LF_EPS[1], LF_EPS[2]], praez: p.mess?.person ? 1 : 0, ev: w.ev,
    // feinste Stufe erst, wenn sie mindestens 2,5 Pixel breit ist (Probebilder/Miniaturen: sonst Pixel-Schärfung mit Tonwert-Umkehr)
    gD: [w.gD[0] * klemme((RLF[0] * ks / 2.5) ** 2, 0, 1), w.gD[1] * klemme((RLF[1] * ks / 5) ** 2, 0, 1), w.gD[2]],
    tau: [Math.max(0.003, 2.2 * 1.9 * sig * 0.5), 0.002], satt: w.satt, fuell: w.fuell, kurve: w.kurve, spr: w.spr,
    pv: klemme(ctx.analyse?.belichtung?.p50 ?? 0.42, 0.25, 0.42), reg, seiten: gesB / gesH,
  }, { ein, Lt, k1: k1.tex, k2: k2.tex, k3: k3.tex, lf: lf || Lt, mk: mk || Lt, haut: ht || Lt, mm, mmW });
  for (const t of [Lt, k1.tex, k2.tex, k3.tex, mm, mmW]) ctx.frei(t);
  if (zeige) ctx.anzeigeFertig = true;
  return maskiere(ctx, ein, o, maske);
}
function randLichtform(s, ks) { return Math.ceil(2.4 * RLF[2] * ks + 2 * RLF[1] * ks) + 16; }   // geführte Basen bis 4 % live (Kacheln beim Sichern)

/**
 * Motiv-Karte (CPU, klein): wo liegt das Bildwichtige? Gesichter (+ Körper darunter), Personenmaske (falls vorhanden),
 * sonst Auffälligkeit (Farb-/Helligkeitsabstand zum Bildmittel, frequenz-abgestimmt nach Achanta et al. 2009, plus örtlicher
 * Kontrast) mit Mittenbetonung. Weich gerechnet (Licht fällt weich ab). bild: linear (BildF32, z. B. Führungsbild 1024).
 * opts: { gesichter, person: MaskeU8 (beliebige Größe), haut: MaskeU8 } → { b, h, daten RGBA8 (R Motiv, G Akzente, B Haut), mess }
 */
export function motivKarte(bild, opts = {}) {
  const B = bild.b, H = bild.h, k = bild.kanaele || 4, sk = 256 / Math.max(B, H), b = Math.max(8, Math.round(B * Math.min(1, sk))), h = Math.max(8, Math.round(H * Math.min(1, sk)));
  const n = b * h, L = new Float32Array(n), A = new Float32Array(n), Bc = new Float32Array(n), E = new Float32Array(n), HT = new Float32Array(n);
  for (let y = 0; y < h; y++) for (let x = 0; x < b; x++) {
    const x0 = Math.floor(x * B / b), x1 = Math.max(x0 + 1, Math.floor((x + 1) * B / b)), y0 = Math.floor(y * H / h), y1 = Math.max(y0 + 1, Math.floor((y + 1) * H / h));
    let r = 0, g = 0, bl = 0, c = 0;
    for (let yy = y0; yy < y1; yy += 1) for (let xx = x0; xx < x1; xx += 1) { const i = (yy * B + xx) * k; r += bild.daten[i]; g += bild.daten[i + 1]; bl += bild.daten[i + 2]; c++; }
    r = Math.max(0, r / c); g = Math.max(0, g / c); bl = Math.max(0, bl / c);
    const o = okLab(r, g, bl), i = y * b + x; L[i] = o[0]; A[i] = o[1]; Bc[i] = o[2]; E[i] = kod(Math.min(1, 0.2126 * r + 0.7152 * g + 0.0722 * bl));
    const C = Math.hypot(o[1], o[2]), hg = ((Math.atan2(o[2], o[1]) * 180 / Math.PI) + 360) % 360;
    HT[i] = glatt(0.02, 0.045, C) * (1 - glatt(0.15, 0.21, C)) * glatt(18, 35, hg) * (1 - glatt(78, 95, hg)) * glatt(0.28, 0.42, o[0]);
  }
  const kurz = Math.min(b, h);
  // Auffälligkeit
  let mL = 0, mA = 0, mB = 0; for (let i = 0; i < n; i++) { mL += L[i]; mA += A[i]; mB += Bc[i]; } mL /= n; mA /= n; mB /= n;
  const Lg = gaussF(L, b, h, 1.2), Ag = gaussF(A, b, h, 1.2), Bg = gaussF(Bc, b, h, 1.2), Lw = gaussF(L, b, h, 0.08 * kurz);
  const sal = new Float32Array(n);
  for (let i = 0; i < n; i++) sal[i] = Math.hypot(Lg[i] - mL, 1.6 * (Ag[i] - mA), 1.6 * (Bg[i] - mB)) + 0.9 * Math.abs(Lg[i] - Lw[i]);
  const so = Float32Array.from(sal).sort(), p95 = Math.max(1e-4, so[Math.floor(n * 0.95)]);
  const asp = b / h, salC = new Float32Array(n);
  for (let y = 0; y < h; y++) for (let x = 0; x < b; x++) {
    const u = ((x + 0.5) / b - 0.5) * (asp >= 1 ? 1 : asp), v = ((y + 0.5) / h - 0.46) * (asp >= 1 ? 1 / asp : 1);
    const C = Math.exp(-0.5 * (u * u + v * v) / (0.36 * 0.36)), i = y * b + x;
    salC[i] = Math.pow(klemme(sal[i] / p95), 0.9) * (0.35 + 0.65 * C);
  }
  // Gesichter (+ Körper darunter) und Akzente (Augen, Brauen, Lippen)
  const gs = opts.gesichter || [], F = new Float32Array(n), FG = new Float32Array(n), FK = new Uint8Array(n), AK = new Float32Array(n);
  const blob = (cx, cy, r, w) => { const R = r * b; if (R < 0.5) return; for (let y = Math.max(0, Math.floor(cy * h - 2 * R)); y <= Math.min(h - 1, Math.ceil(cy * h + 2 * R)); y++) for (let x = Math.max(0, Math.floor(cx * b - 2 * R)); x <= Math.min(b - 1, Math.ceil(cx * b + 2 * R)); x++) {
    const dd = Math.hypot(x + 0.5 - cx * b, y + 0.5 - cy * h) / R, i = y * b + x, v = w * (1 - glatt(0.6, 1.6, dd)); if (v > AK[i]) AK[i] = v; } };
  for (const g of gs) {
    const bx = g.box; if (!bx) continue; const cx = bx.x + bx.b / 2, cy = bx.y + bx.h / 2;
    for (let y = 0; y < h; y++) for (let x = 0; x < b; x++) {
      const u = (x + 0.5) / b, v = (y + 0.5) / h, i = y * b + x;
      const dd = Math.hypot((u - cx) / (0.62 * bx.b), (v - cy) / (0.72 * bx.h)); let w = 1 - glatt(0.85, 1.45, dd); if (w > FG[i]) FG[i] = w;
      if (dd < 0.62 && v > cy - 0.22 * bx.h) FK[i] = 1;   // 0.9.1: Gesichts-Kern (Wangen, Nase, Mund) – ohne Himmel/Wand um kleine Gesichter, ohne Stirn/Pony
      if (v > cy) { const t = klemme((v - bx.y - bx.h) / (1.5 * bx.h)), hb = bx.b * (0.85 + 1.5 * t), unten = 1 - glatt(cy + 4.5 * bx.h, cy + 6.5 * bx.h, v);
        w = Math.max(w, 0.78 * (1 - glatt(0.75, 1.25, Math.abs(u - cx) / hb)) * unten * glatt(cy, cy + 0.6 * bx.h, v)); }
      if (w > F[i]) F[i] = w;
    }
    const lm = g.landmarken, ab = bx.b;   // Gesichtsbreite (Anteil der Bildbreite)
    if (lm && lm.length >= 478 * 3) { for (const [j, r, w] of [[468, 0.085, 1], [473, 0.085, 1], [13, 0.11, 0.8], [105, 0.07, 0.6], [334, 0.07, 0.6]]) blob(lm[j * 3], lm[j * 3 + 1], r * ab, w); }
    else { blob(bx.x + 0.3 * bx.b, bx.y + 0.42 * bx.h, 0.09 * ab, 1); blob(bx.x + 0.7 * bx.b, bx.y + 0.42 * bx.h, 0.09 * ab, 1); blob(cx, bx.y + 0.76 * bx.h, 0.11 * ab, 0.8); }
  }
  const lies = (m, x, y) => { if (!m?.daten) return 0; const xx = Math.min(m.b - 1, Math.floor((x + 0.5) / b * m.b)), yy = Math.min(m.h - 1, Math.floor((y + 0.5) / h * m.h)); return m.daten[yy * m.b + xx] / 255; };
  const P = opts.person, hautM = opts.haut, M = new Float32Array(n);
  for (let y = 0; y < h; y++) for (let x = 0; x < b; x++) {
    const i = y * b + x;
    if (P) M[i] = Math.max(0.95 * lies(P, x, y), F[i], 0.35 * salC[i]);
    else if (gs.length) M[i] = Math.max(F[i], 0.6 * salC[i]);
    else M[i] = salC[i];
  }
  if (!P && !gs.length) { const s2 = Float32Array.from(M).sort(), p90 = Math.max(0.05, s2[Math.floor(n * 0.9)]); for (let i = 0; i < n; i++) M[i] = klemme(M[i] / p90); }
  let Mw = gaussF(M, b, h, 0.035 * kurz); Mw = gaussF(Mw, b, h, 0.035 * kurz);
  // breiter Licht-Spot (Alpha): kein Umriss der Person, nur ein weicher Lichtkegel → keine Aura
  const Lb = gaussF(M, b, h, 0.16 * kurz); let lbMax = 1e-6; for (let i = 0; i < n; i++) if (Lb[i] > lbMax) lbMax = Lb[i];
  const akW = gaussF(AK, b, h, 0.6), d = new Uint8Array(n * 4), hell = [];
  let sM = 0, sEM = 0, sU = 0, sEU = 0, sWA = 0;
  for (let i = 0; i < n; i++) {
    const m = klemme(Mw[i] * 1.15), x = i % b, y = (i / b) | 0;
    const hs = hautM ? lies(hautM, x, y) : HT[i] * (P ? Math.max(0.15, lies(P, x, y)) : gs.length ? Math.max(0.15, F[i]) : 0.6);
    d[i * 4] = Math.round(m * 255); d[i * 4 + 1] = Math.round(klemme(akW[i]) * 255); d[i * 4 + 2] = Math.round(klemme(hs) * 255); d[i * 4 + 3] = Math.round(klemme(Lb[i] / lbMax) * 255);
    // Anker: mit Gesicht die Gesichtstöne (sonst zieht Kleidung den Mittelwert), sonst das Motiv
    const wa = gs.length ? (FG[i] > 0.6 ? 1 : 0) : m; sM += wa; sU += 1 - m; sEU += (1 - m) * E[i];
    if (!gs.length) { sEM += wa * E[i]; sWA += wa; if (wa > 0.5) hell.push(E[i]); } else if (FK[i]) hell.push(E[i]);
  }
  if (gs.length) {
    // 0.9.1: helle Töne aus dem Gesichts-Kern (bei kleinem Gesicht im Gegenlicht lag sonst der Himmel darin); die Motiv-Mitte (eMo,
    // Drehpunkt für „Volumen“) bleibt das Mittel der Gesichts-Ellipse, aber Töne heller als jede Gesichtsfarbe (Himmel, Wand) zählen
    // nur bis knapp über den hellsten Gesichtston.
    if (hell.length < 12) { hell.length = 0; for (let i = 0; i < n; i++) if (FG[i] > 0.6) hell.push(E[i]); }
    const hs = Float32Array.from(hell).sort(), o = hs.length ? hs[Math.floor(hs.length * 0.95)] + 0.05 : 1;
    for (let i = 0; i < n; i++) if (FG[i] > 0.6) { sEM += Math.min(E[i], o); sWA += 1; }
  }
  if (hell.length < 12) { hell.length = 0; for (let i = 0; i < n; i++) hell.push(E[i]); }
  hell.sort((a, c) => a - c);
  const mess = { eMo: +(sEM / Math.max(sWA, 1e-6)).toFixed(4), eBg: +(sEU / Math.max(sU, 1e-6)).toFixed(4), eHell: +hell[Math.floor(hell.length * 0.8)].toFixed(4), anteil: +(sM / n).toFixed(3), person: !!P, gesichter: gs.length };
  return { b, h, daten: d, mess };
}
/** Örtlicher Kontrast (Mittel der Luma-Streuung in 8×8-Blöcken, gewichtet mit gew 0…1 je Pixel) eines RGBA8-Bildes. */
export function oertlicherKontrast(bild, gew = null, blk = 8) {
  const { b, h, daten } = bild; let s = 0, sw = 0;
  for (let by = 0; by + blk <= h; by += blk) for (let bx = 0; bx + blk <= b; bx += blk) {
    let m = 0, q = 0, w = 0;
    for (let y = by; y < by + blk; y++) for (let x = bx; x < bx + blk; x++) { const i = (y * b + x) * 4, v = 0.2126 * daten[i] + 0.7152 * daten[i + 1] + 0.0722 * daten[i + 2]; m += v; q += v * v; if (gew) w += gew[y * b + x]; }
    const N = blk * blk; m /= N; const sd = Math.sqrt(Math.max(0, q / N - m * m)), ww = gew ? w / N : 1; s += sd * ww; sw += ww;
  }
  return s / Math.max(sw, 1e-6);
}
/** Prüfmaße zweier RGBA8-Bilder gleicher Größe: neue Clip-Pixel (Anteil), mittlere Farbton-Abweichung (°, nur bunte Pixel). */
export function tonPruefung(vor, nach) {
  const a = vor.daten, c = nach.daten, LUT = new Float32Array(256); for (let i = 0; i < 256; i++) LUT[i] = linear(i / 255);
  let clipA = 0, clipB = 0, dh = 0, nh = 0, n = 0;
  for (let i = 0; i < a.length; i += 8) {
    const ya = 0.2126 * a[i] + 0.7152 * a[i + 1] + 0.0722 * a[i + 2], yb = 0.2126 * c[i] + 0.7152 * c[i + 1] + 0.0722 * c[i + 2];
    clipA += (a[i] >= 254 || a[i + 1] >= 254 || a[i + 2] >= 254 || ya <= 1) ? 1 : 0; clipB += (c[i] >= 254 || c[i + 1] >= 254 || c[i + 2] >= 254 || yb <= 1) ? 1 : 0; n++;
    const oa = okLab(LUT[a[i]], LUT[a[i + 1]], LUT[a[i + 2]]), ob = okLab(LUT[c[i]], LUT[c[i + 1]], LUT[c[i + 2]]);
    if (Math.hypot(oa[1], oa[2]) > 0.04 && Math.hypot(ob[1], ob[2]) > 0.04) { let d = Math.atan2(ob[2], ob[1]) - Math.atan2(oa[2], oa[1]); d = Math.atan2(Math.sin(d), Math.cos(d)); dh += Math.abs(d) * 180 / Math.PI; nh++; }
  }
  return { clipVorher: clipA / n, clipNachher: clipB / n, clipNeu: Math.max(0, clipB - clipA) / n, farbton: dh / Math.max(1, nh) };
}

// ================================================================ Stufen-Module
const modul = (name, stufe, arten, aktiv, rendere, rand, braucht = []) => ({ name, stufe, arten, aktiv, rendere, rand, braucht });
/** StufenModul[] für gl.js (registriereStufen). */
export const STUFEN = Object.freeze([
  modul('labor-mehrband', STUFE.DETAILS, [ART.MEHRBAND], (s, probe) => { const r = mbStufen(MB(s), zeigtProbe(probe, s) ? 1 : 0); return r.n > 0 || r.mit5 || r.mitI; }, rendereMehrband, randMehrband, ['haut', 'gesichter']),
  modul('labor-plastik', STUFE.PLASTIK, [ART.PLASTIK], (s, probe) => plAktiv(PL(s)) || zeigtProbe(probe, s), renderePlastik, randPlastik, ['haut', 'gesichter']),
  modul('labor-bereich', STUFE.BEREICH, [ART.BEREICH], (s, probe) => Array.isArray(s.params?.ziel) && (beKorr(BE(s)) || zeigtProbe(probe, s)), rendereBereich, randBereich),
  modul('labor-haarfarbe', STUFE.HAARFARBE, [ART.HAARFARBE], (s, probe) => !!s.maske && (zahl(HF(s).staerke, 80) > 0 || zeigtProbe(probe, s)), rendereHaar, () => 0),
  modul('labor-kunst', STUFE.KUNST, [ART.KUNST], (s, probe) => zahl(KU(s).staerke, 100) > 0 || zeigtProbe(probe, s), rendereKunst, randKunst, ['haut', 'gesichter']),
  modul('labor-lichtform', STUFE.LICHTFORM, [ART.LICHTFORM], (s, probe) => zahl(LF(s).staerke, 100) > 0 || zeigtProbe(probe, s), rendereLichtform, randLichtform, ['haut', 'gesichter']),
  modul('labor-fokus', STUFE.FOKUS, [ART.FOKUS], (s, probe) => { const p = FO(s); return !!s.maske && (zahl(p.unschaerfe) > 0 || zahl(p.abdunkeln) > 0 || zahl(p.entsaettigen) > 0 || zeigtProbe(probe, s)); }, rendereFokus, randFokus),
]);

// ================================================================ Schritte
/** @returns {import('./typen.js').Schritt} */
export function mehrbandSchritt(params = {}) { return neuerSchritt(ART.MEHRBAND, params, { name: 'Schärfe in Stufen' }); }
export function plastikSchritt(params = {}) { return neuerSchritt(ART.PLASTIK, { pinsel: { striche: [] }, fein: {}, ...params }, { name: 'Licht und Schatten' }); }
export function bereichSchritt(params = {}) { return neuerSchritt(ART.BEREICH, params, { name: 'Bereich' }); }
export function haarfarbeSchritt(maske, params = {}) { return neuerSchritt(ART.HAARFARBE, params, { maske, name: 'Haarfarbe' }); }
export function fokusSchritt(maske, params = {}) { return neuerSchritt(ART.FOKUS, params, { maske, name: 'Hintergrund' }); }

// ================================================================ App-Helfer (Haupt-Faden)
const finde = (app, id) => app.zustand().doc?.schritte.find((s) => s.id === id) || null;
export const zeigeBand = (app, schritt, band) => app.setzeAnzeige(band ? { schritt, art: 'band', band } : null);
export const zeigeKarte = (app, schritt, an = true) => app.setzeAnzeige(an ? { schritt, art: 'karte' } : null);
export const zeigeMaske = (app, schritt, an = true) => app.setzeAnzeige(an ? { schritt, art: 'maske' } : null);
export const ansichtAus = (app) => app.setzeAnzeige(null);

let FUEHRUNG = null;   // { schl, bild } Arbeitsbild 1024 (linear) für Farbe antippen / Grenzen
async function fuehrungsbild(app) {
  const d = app.zustand().doc, schl = `${d?.id}:${d?.quelle?.rasterId}`;
  if (FUEHRUNG?.schl === schl) return FUEHRUNG.bild;
  const bild = await app.arbeitsbild({ kante: 1024 }); FUEHRUNG = { schl, bild }; return bild;
}

/** Bereich anlegen: Farbe am Punkt messen. opts: modus, toleranz, weich und Startwerte (belichtung, leuchten, …). → Schritt (noch nicht im Dokument). */
export async function neuerBereich(app, punkt, opts = {}) {
  const ziel = bereichZiel(await fuehrungsbild(app), punkt);
  return bereichSchritt({ ...opts, punkt: { x: punkt.x, y: punkt.y }, ziel });
}
/** Bereich neu antippen (Farbe neu messen) – im Undo. */
export async function bereichPunkt(app, schrittId, punkt) {
  const ziel = bereichZiel(await fuehrungsbild(app), punkt);
  app.aendere((d) => { const s = d.schritte.find((x) => x.id === schrittId); if (s) s.params = { ...s.params, punkt: { x: punkt.x, y: punkt.y }, ziel }; return d; }, { name: 'Bereich antippen' });
}

const GATE_LAEUFT = new Map();
function merkeGate(app, schrittId, id) {
  const l = LETZTE_GATES.get(schrittId) || []; const i = l.indexOf(id); if (i >= 0) l.splice(i, 1); l.push(id); LETZTE_GATES.set(schrittId, l);
  const benutzt = new Set((app.zustand().doc?.schritte || []).filter((s) => s.art === ART.BEREICH && s.params?.ziel).map((s) => gateId(s.params)));
  while (l.length > 4) { const alt = l.shift(); if (!benutzt.has(alt)) app.pipeline.entferneRaster?.(alt); }
}
function baueGate(app, s) {
  const id = gateId(s.params); if (app.pipeline.hatRaster?.(id)) { merkeGate(app, s.id, id); return; }
  const lauf = GATE_LAEUFT.get(s.id); if (lauf) { lauf.naechste = s; return; }
  const job = { naechste: null }; GATE_LAEUFT.set(s.id, job);
  (async () => {
    try {
      const f = await fuehrungsbild(app), params = { punkt: s.params.punkt, ziel: s.params.ziel, toleranz: s.params.toleranz, weich: s.params.weich };
      let m; try { m = await app.rechnen.rufe('labor-bereich', { bild: f, params }); } catch { m = bereichGate(f, params); }
      if (m?.daten) { app.pipeline.setzeRaster(id, m); merkeGate(app, s.id, id); app.neuZeichnen?.(); }
    } catch (e) { console.warn('Bereich-Grenze', e); }
    finally { GATE_LAEUFT.delete(s.id); if (job.naechste && gateId(job.naechste.params) !== id) baueGate(app, job.naechste); }
  })();
}
/** Fehlende Raster der Labor-Schritte bauen/laden (app.js ruft das nach jeder Änderung; doppelte Aufträge werden zusammengelegt). */
export function sichereRaster(app) {
  const doc = app.zustand().doc; if (!doc || !app.pipeline?.hatQuelle?.()) return;
  for (const s of doc.schritte) {
    if (!s.an) continue;
    if (s.art === ART.BEREICH && Array.isArray(s.params?.ziel) && s.params.modus !== 'ueberall') baueGate(app, s);
    // Raster aus IndexedDB zurückholen (nach Neustart): Hautmaske, Motiv-Karte (Kunstwerk, Akzente der Schärfe)
    for (const hr of [s.art === ART.MEHRBAND ? s.params?.hautRaster : null, s.art === ART.MEHRBAND ? s.params?.akzentRaster : null, (s.art === ART.KUNST || s.art === ART.LICHTFORM) ? s.params?.karte : null]) {
      if (hr && !app.pipeline.hatRaster?.(hr)) app.raster.hole(hr).then((r) => { if (r && !app.pipeline.hatRaster(hr)) { app.pipeline.setzeRaster(hr, r); app.neuZeichnen?.(); } }).catch(() => {});
    }
  }
}

/** Pinsel-Strich für Abwedeln/Nachbelichten anhängen (im Undo, ein Eintrag je Strich). */
export function malePinsel(app, schrittId, strich) {
  const st = { id: neueId('p'), radius: 0.04, haerte: 0.3, deckkraft: 0.25, modus: 'abwedeln', ...strich };
  app.aendere((d) => { const s = d.schritte.find((x) => x.id === schrittId); if (s) { s.params.pinsel = { ...(s.params.pinsel || {}), striche: [...(s.params.pinsel?.striche || []), st] }; } return d; }, { name: st.modus === 'nachbelichten' ? 'Nachbelichten' : 'Abwedeln' });
  return st;
}
export function pinselLeeren(app, schrittId) { app.aendere((d) => { const s = d.schritte.find((x) => x.id === schrittId); if (s) s.params.pinsel = { striche: [] }; return d; }, { name: 'Pinsel leeren' }); }

/** Auto-Schärfe: misst die Band-Energie auf einem Ausschnitt (768², Quell-Auflösung; Gesicht, sonst Mitte) und schlägt Startwerte vor. */
export async function autoSchaerfe(app) {
  const doc = app.zustand().doc, bmp = app.quelleBitmap(); if (!doc || !bmp) throw new BildwerkFehler(FEHLER.UNBEKANNT, 'Kein Bild');
  const W = bmp.width, H = bmp.height, S = Math.min(768, W, H), g = (doc.gesichter || []).slice().sort((a, b) => b.box.b * b.box.h - a.box.b * a.box.h)[0];
  const cx = g ? g.box.x + g.box.b / 2 : 0.5, cy = g ? g.box.y + g.box.h / 2 : 0.5;
  const sx = Math.round(klemme(cx * W - S / 2, 0, W - S)), sy = Math.round(klemme(cy * H - S / 2, 0, H - S));
  const opts = { sigmaL: doc.analyse?.rauschen?.sigmaL, kurzQuelle: Math.min(W, H) };
  let en = null;
  try { const crop = await createImageBitmap(bmp, sx, sy, S, S); en = await app.rechnen.rufe('labor-energie', { bild: crop, ...opts }, { transfer: [crop] }); } catch { en = null; }
  if (!en) { const c = new OffscreenCanvas(S, S), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(bmp, sx, sy, S, S, 0, 0, S, S); en = bandEnergie({ b: S, h: S, daten: x.getImageData(0, 0, S, S).data }, opts); }
  return schaerfeVorschlag(en, { gesichter: (doc.gesichter || []).length });
}

/** Welche Modelle eine Masken-Hilfe braucht (für die Lade-Frage). zweck 'haar' | 'motiv'. */
export async function modellBedarf(app, zweck) {
  let st = null; try { st = await app.ki.rufe('status', {}); } catch { st = null; }
  const da = (id) => !!st?.ids?.[id]?.imCache;
  if (zweck === 'haar') return da('haar') ? { bereit: true, modell: 'haar', fehlen: [] } : da('klassen') ? { bereit: true, modell: 'klassen', fehlen: [] } : { bereit: false, modell: 'haar', fehlen: ['haar'] };
  return da('klassen') ? { bereit: true, modell: 'klassen', fehlen: [] } : { bereit: false, modell: 'klassen', fehlen: ['klassen'] };
}
async function maskeAusModell(app, zweck, opts = {}) {
  const bed = await modellBedarf(app, zweck);
  if (!bed.bereit && !opts.laden) throw new BildwerkFehler(FEHLER.KEIN_MODELL, zweck === 'haar' ? 'Für die Haarmaske wird das Modell „Haare fein“ (0,8 MB) gebraucht.' : 'Für die Motivmaske wird das Modell „Haut, Haare, Kleidung“ (16 MB) gebraucht.');
  const q = app.pipeline.quelleGroesse(), b = q.arbeitB, h = q.arbeitH, A = await import('./auswahl.js');
  const kopie = await gesichtsKopie(app.quelleBitmap(), 1280);
  let m;
  if (bed.modell === 'haar') m = await app.ki.rufe('haar', { bild: kopie, b, h }, { transfer: [kopie], signal: opts.signal });
  else { const k = await app.ki.rufe('klassen', { bild: kopie, b, h }, { transfer: [kopie], signal: opts.signal }); m = A.maskeAusKlassen(k, zweck === 'haar' ? [KLASSE.HAAR] : [KLASSE.HAAR, KLASSE.KOERPERHAUT, KLASSE.GESICHTSHAUT, KLASSE.KLEIDUNG, KLASSE.SONSTIGES], b, h); }
  const f = await fuehrungsbild(app);
  try { m = A.skaliereMaske(await app.rechnen.rufe('maske-verfeinern', { maske: A.skaliereMaske(m, f.b, f.h), fuehrung: f, opts: { haar: true } }), b, h); } catch { /* unverfeinert */ }
  const rasterId = await app.raster.lege(m, 'maske'); app.pipeline.setzeRaster(rasterId, m);
  return { id: neueId('maske'), teile: [{ quelle: zweck === 'haar' ? 'haar' : 'person', modus: 'plus', params: { modell: bed.modell }, rasterId }], weich: 0, verfeinern: false, umkehren: false, rasterId };
}
/** Haarmaske (MaskenRef) aus „Haare fein“ (sonst „Haut, Haare, Kleidung“), mit feiner Kante. opts.laden: Modell darf laden. */
export const haarMaske = (app, opts) => maskeAusModell(app, 'haar', opts);
/** Motiv-/Personenmaske (MaskenRef) aus „Haut, Haare, Kleidung“. */
export const motivMaske = (app, opts) => maskeAusModell(app, 'motiv', opts);

// ---- 0.8 Kunstwerk: Motiv-Karte + Kalibrierung (Haupt-Faden)
const mitZeit = (p, ms) => Promise.race([p, new Promise((_, f) => setTimeout(() => f(new Error('zeit')), ms))]);
/** Personen-/Hautmaske, nur wenn ohne Laden möglich: vorhandene Personenmaske im Dokument, sonst Modell aus dem Cache. */
async function personFuerKunst(app) {
  const doc = app.zustand().doc;
  for (const s of doc?.schritte || []) {
    const t = s.maske?.teile?.find((x) => x.quelle === 'person' && x.rasterId);
    if (t) { const r = await app.raster.hole(t.rasterId); if (r?.daten && r.daten.length === r.b * r.h) return { maske: r, haut: null }; }
  }
  const bed = await modellBedarf(app, 'motiv'); if (!bed.bereit) return null;
  const A = await import('./auswahl.js'), kopie = await gesichtsKopie(app.quelleBitmap(), 1280), b = 320, h = Math.max(1, Math.round(320 * kopie.height / kopie.width));
  const k = await app.ki.rufe('klassen', { bild: kopie, b, h }, { transfer: [kopie] });
  return { maske: A.maskeAusKlassen(k, [KLASSE.HAAR, KLASSE.KOERPERHAUT, KLASSE.GESICHTSHAUT, KLASSE.KLEIDUNG, KLASSE.SONSTIGES], b, h), haut: A.maskeAusKlassen(k, [KLASSE.KOERPERHAUT, KLASSE.GESICHTSHAUT], b, h) };
}
const KARTE = { schl: null, id: null, mess: null, daten: null };
/** Motiv-Karte des aktuellen Bildes (einmal je Bild/Gesichter), als Raster abgelegt. → { id, mess, b, h, daten } */
export async function motivKarteFuer(app) {
  const d = app.zustand().doc; if (!d) throw new BildwerkFehler(FEHLER.UNBEKANNT, 'Kein Bild');
  const schl = `${d.id}:${d.quelle?.rasterId}:${(d.gesichter || []).length}`;
  if (KARTE.schl === schl && app.pipeline.hatRaster?.(KARTE.id)) return KARTE;
  const f = await fuehrungsbild(app);
  let person = null; try { person = await mitZeit(personFuerKunst(app), 8000); } catch { person = null; }
  const k = motivKarte(f, { gesichter: d.gesichter || [], person: person?.maske, haut: person?.haut });
  const r = { b: k.b, h: k.h, daten: k.daten }, id = await app.raster.lege(r, 'maske'); app.pipeline.setzeRaster(id, r);
  Object.assign(KARTE, { schl, id, mess: k.mess, b: k.b, h: k.h, daten: k.daten });
  return KARTE;
}
function motivGewicht(K, b, h) {   // R-Kanal der Motiv-Karte auf b×h (für die Messung im Motiv)
  const g = new Float32Array(b * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < b; x++) { const xx = Math.min(K.b - 1, Math.floor((x + 0.5) / b * K.b)), yy = Math.min(K.h - 1, Math.floor((y + 0.5) / h * K.h)); g[y * b + x] = K.daten[(yy * K.b + xx) * 4] / 255; }
  return g;
}
/** @returns {import('./typen.js').Schritt} */
export function kunstSchritt(params = {}) { return neuerSchritt(ART.KUNST, { fein: {}, ...params }, { name: 'Kunstwerk' }); }
/** Sofort sichtbarer Start (vor dem Einmessen): Motiv-Karte + Stil mit üblicher Stärke. → params für kunstSchritt */
export async function kunstVorlaeufig(app, opts = {}) {
  const stilId = KUNST_STILE[opts.stil] ? opts.stil : 'plastisch', K = await motivKarteFuer(app);
  return { stil: stilId, staerke: zahl(opts.staerke, 100), fein: { ...(opts.fein || {}) }, karte: K.id, mess: K.mess, kal: 0.9, kalLicht: 1, pruefung: null };
}
/**
 * Ein Tipp „Kunstwerk“: Motiv-Karte holen und die Stärke der Formen/Details so einmessen, dass die Wirkung sofort sichtbar
 * ist (Ziel: örtlicher Kontrast im Motiv × stil.ziel gegenüber nur Licht; Bisektion auf einem 512-px-Probebild). Danach Prüfung:
 * neue Clip-Pixel ≤ 0,05 %, Farbton-Abweichung ≤ 1,5° – sonst nimmt es die Stärke selbst zurück (höchstens 2 Runden).
 * opts: { stil, staerke, fein } → params für kunstSchritt (+ params.pruefung mit den Messwerten).
 */
export async function kunstVorbereiten(app, opts = {}) {
  const t0 = performance.now(), d = app.zustand().doc; if (!d) throw new BildwerkFehler(FEHLER.UNBEKANNT, 'Kein Bild');
  const stilId = KUNST_STILE[opts.stil] ? opts.stil : 'plastisch', stil = KUNST_STILE[stilId], K = await motivKarteFuer(app);
  const basis = { stil: stilId, staerke: zahl(opts.staerke, 100), fein: { ...(opts.fein || {}) }, karte: K.id, mess: K.mess, kalLicht: 1 };
  const andere = d.schritte.filter((s) => s.art !== ART.KUNST || s.maske), mini = (schritte) => app.pipeline.rendereMini({ doc: { ...d, schritte }, vergleich: 'nachher' }, 512, { roh: true });
  const probe = (kal, kalLicht = 1) => mini([...andere, kunstSchritt({ ...basis, kal, kalLicht })]);
  const vorher = await mini(andere), gew = motivGewicht(K, vorher.b, vorher.h);
  const lc0 = oertlicherKontrast(await probe(0), gew, 16);
  let lo = 0.3, hi = 2.4, kal = 1, best = { kal: 1, q: 0, abw: Infinity, bild: null };
  for (let i = 0; i < 3; i++) {
    const bild = await probe(kal), q = oertlicherKontrast(bild, gew, 16) / Math.max(lc0, 1e-3), abw = Math.abs(q - stil.ziel);
    if (abw < best.abw) best = { kal, q, abw, bild };
    if (q < stil.ziel) lo = kal; else hi = kal; kal = 0.5 * (lo + hi);
  }
  let kalLicht = 1, pr = tonPruefung(vorher, best.bild);
  for (let r = 0; r < 2 && (pr.clipNeu > 0.0005 || pr.farbton > 1.5); r++) { best.kal *= 0.8; kalLicht *= 0.85; best.bild = await probe(best.kal, kalLicht); pr = tonPruefung(vorher, best.bild); }
  return { ...basis, kal: Math.round(best.kal * 1000) / 1000, kalLicht: Math.round(kalLicht * 1000) / 1000,
    pruefung: { kontrastFaktor: +best.q.toFixed(3), ziel: stil.ziel, clipNeuProzent: +(pr.clipNeu * 100).toFixed(3), farbtonGrad: +pr.farbton.toFixed(2), ms: Math.round(performance.now() - t0) } };
}
// ---- 1.0 Licht formen: ein Tipp (Motiv-Karte wie beim Kunstwerk, dann Einmessen auf den örtlichen Kontrast im Motiv)
/** @returns {import('./typen.js').Schritt} */
export function lichtformSchritt(params = {}) { return neuerSchritt(ART.LICHTFORM, params, { name: 'Licht formen' }); }
/** Sofort sichtbarer Start (vor dem Einmessen). → params für lichtformSchritt */
export async function lichtformVorlaeufig(app, opts = {}) {
  const stilId = LF_STILE[opts.stil] ? opts.stil : 'plastisch', K = await motivKarteFuer(app);
  return { stil: stilId, staerke: zahl(opts.staerke, 100), karte: K.id, mess: K.mess, kal: 1, pruefung: null };
}
/**
 * Einmessen: Stärke der Bänder (kal) per Halbierung auf einem 512-px-Probebild so, dass der örtliche Kontrast im Motiv das Ziel
 * des Stils erreicht (Plastisch ×1,6). Danach Prüfung neue Clip-Pixel ≤ 0,05 % und Farbton ≤ 1,5°, sonst zurück (2 Runden).
 * Die harte Grenze über alle Schritte (grenze.js) prüft die App danach noch einmal. → params für lichtformSchritt
 */
export async function lichtformVorbereiten(app, opts = {}) {
  const t0 = performance.now(), d = app.zustand().doc; if (!d) throw new BildwerkFehler(FEHLER.UNBEKANNT, 'Kein Bild');
  const stilId = LF_STILE[opts.stil] ? opts.stil : 'plastisch', stil = LF_STILE[stilId], K = await motivKarteFuer(app);
  const basis = { stil: stilId, staerke: zahl(opts.staerke, 100), karte: K.id, mess: K.mess };
  const andere = d.schritte.filter((s) => s.art !== ART.LICHTFORM || s.maske), mini = (schritte) => app.pipeline.rendereMini({ doc: { ...d, schritte }, vergleich: 'nachher' }, 512, { roh: true });
  const probe = (kal) => mini([...andere, lichtformSchritt({ ...basis, staerke: 100, kal })]);
  const vorher = await mini(andere), gew = motivGewicht(K, vorher.b, vorher.h), lc0 = oertlicherKontrast(vorher, gew, 16);
  let lo = 0.5, hi = 6, kal = 2.5, best = { kal: 1, q: 0, abw: Infinity, bild: null };
  for (let i = 0; i < 4; i++) {
    const bild = await probe(kal), q = oertlicherKontrast(bild, gew, 16) / Math.max(lc0, 1e-3), abw = Math.abs(q - stil.ziel);
    if (abw < best.abw) best = { kal, q, abw, bild };
    if (q < stil.ziel) lo = kal; else hi = kal; kal = 0.5 * (lo + hi);
  }
  // Prüfung wie die harte Grenze (grenze.js): kein neues Clipping, Farbton ruhig, keine Tonwert-Umkehr (≤ 2,5 ‰ mit Luft zur Grenze 3 ‰)
  const G = await import('./grenze.js'), umk = (b) => G.tonPruefung(vorher, b, { nurClip: true }).werte.umkehr;
  let pr = tonPruefung(vorher, best.bild), u = umk(best.bild);
  for (let r = 0; r < 3 && (pr.clipNeu > 0.0005 || pr.farbton > 1.5 || u > 2.5); r++) { best.kal *= 0.75; best.bild = await probe(best.kal); pr = tonPruefung(vorher, best.bild); u = umk(best.bild); best.q = oertlicherKontrast(best.bild, gew, 16) / Math.max(lc0, 1e-3); }
  // dieselbe Prüfung wie die App danach (Probebild der Grenze): hält sie nicht, Bänder etwas leiser – so bleibt der erste Tipp voll
  const klein = (schritte) => app.pipeline.rendereMini({ doc: { ...d, schritte }, vergleich: 'nachher' }, G.PROBE_KANTE, { roh: true }), v0 = await klein(andere);
  { let k = best.kal, gut = null;
    for (let r = 0; r < 3; r++) { const g = G.tonPruefung(v0, await klein([...andere, lichtformSchritt({ ...basis, staerke: 100, kal: k })])); if (g.ok) { gut = k; break; } k *= 0.75; }
    if (gut != null) best.kal = gut; }   // hilft leiser nicht (Grund liegt im Licht), bleibt die Stärke – die App begrenzt dann die Deckkraft
  return { ...basis, kal: Math.round(best.kal * 1000) / 1000,
    pruefung: { kontrastFaktor: +best.q.toFixed(3), ziel: stil.ziel, clipNeuProzent: +(pr.clipNeu * 100).toFixed(3), farbtonGrad: +pr.farbton.toFixed(2), umkehrPromille: u, ms: Math.round(performance.now() - t0) } };
}
/** Punkt mit den meisten feinen Details im Motiv (Quelle normiert): Auge des größten Gesichts, sonst Mitte der Motiv-Karte. */
export function detailPunkt(app) {
  const d = app.zustand().doc, g = (d?.gesichter || []).slice().sort((a, c) => c.box.b * c.box.h - a.box.b * a.box.h)[0];
  if (g) { const lm = g.landmarken; if (lm && lm.length >= 478 * 3) return { x: lm[468 * 3], y: lm[468 * 3 + 1] }; return { x: g.box.x + 0.3 * g.box.b, y: g.box.y + 0.42 * g.box.h }; }
  if (KARTE.daten && KARTE.schl?.startsWith(`${d?.id}:`)) { let s = 0, sx = 0, sy = 0; for (let y = 0; y < KARTE.h; y++) for (let x = 0; x < KARTE.b; x++) { const w = KARTE.daten[(y * KARTE.b + x) * 4] / 255; const w4 = w * w * w * w; s += w4; sx += w4 * (x + 0.5) / KARTE.b; sy += w4 * (y + 0.5) / KARTE.h; } if (s > 0) return { x: sx / s, y: sy / s }; }
  return { x: 0.5, y: 0.45 };
}
/**
 * „Schärfe“ als ein Tipp: misst die Bänder (autoSchaerfe) und legt kräftige, aber halo-freie Werte fest – mit Untergrenzen,
 * damit man es sofort sieht (Kanten/Plastizität schon in der Gesamtansicht, feine Bänder bei 1:1), Haut automatisch geschont,
 * Augen/Haare/Texturen betont (Motiv-Karte). → Werte für mehrbandSchritt (+ grund).
 */
export async function schaerfeEinTipp(app) {
  const v = await autoSchaerfe(app); let K = null; try { K = await motivKarteFuer(app); } catch { K = null; }
  const laut = v.rauschSchwelle > 55, u = (wert, min, max) => Math.round(klemme(Math.max(wert * 1.6, min), min, max));
  // 1.0: Struktur/Kontur im Bildmaßstab – sofort sichtbar, auch auf dem Handy und im geteilten Bild
  const w = { struktur: laut ? 50 : 70, kontur: laut ? 45 : 60,
    fein: u(v.fein, laut ? 22 : 32, 70), haare: u(v.haare, laut ? 30 : 42, 75), textur: u(v.textur, 26, 60), kanten: u(v.kanten, 28, 55), plastizitaet: u(v.plastizitaet, 30, 55),
    rauschSchwelle: Math.max(40, v.rauschSchwelle), halo: 65, hautschutz: 80, hautAuto: true, akzentRaster: K?.id || null };
  return { ...w, grund: v.grund };
}

/** Alle Labor-Shader einmal übersetzen und die Karten des Bildes vorrechnen (in Ruhe, Mini 48 px). */
export async function vorwaermen(app) {
  const doc = app.zustand().doc; if (!doc || !app.pipeline.hatQuelle?.()) return;
  const id = '_labor-vw'; app.pipeline.setzeRaster(id, { b: 1, h: 1, daten: new Uint8Array([200]) });
  const ref = { id, rasterId: id, teile: [], weich: 0, verfeinern: false, umkehren: false };
  const schritte = [mehrbandSchritt({ fein: 10, haare: 10, textur: 10, kanten: 10, plastizitaet: 10 }), plastikSchritt({ staerke: 40 }),
    bereichSchritt({ ziel: [0.5, 0, 0], punkt: { x: 0.5, y: 0.5 }, modus: 'ueberall', belichtung: 0.2, waerme: 10 }), haarfarbeSchritt(ref), fokusSchritt(ref, { unschaerfe: 40 }), kunstSchritt({ staerke: 60 }), lichtformSchritt({ staerke: 60 })];
  try { const bm = await app.pipeline.rendereMini({ doc: { ...doc, schritte }, vergleich: 'nachher' }, 48); bm?.close?.(); } catch (e) { console.warn('Labor vorwärmen', e); }
  app.pipeline.entferneRaster(id);
}
