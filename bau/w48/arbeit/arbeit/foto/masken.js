// Bildwerk 0.9 – Masken wie im Profi-Programm: Teile (Motiv, Haut, Gesicht, Haare, Kleidung (1.0), Himmel, Hintergrund, Farbe, Helligkeit,
// Verlauf, Kreis, Pinsel, Antippen) rechnen, kombinieren (Plus / Minus / Schnitt), Kante verfeinern, weich, umkehren.
// REIN (kein DOM): läuft im Rechen-Worker (wk-rechnen) und – als Rückfall – im Haupt-Faden. Masken: Uint8 0..255.
// Gerechnet wird auf dem Führungsbild (lange Seite 1024, linear); das Ergebnis wird auf die Arbeitsauflösung gebracht.
import { KLASSE } from './typen.js';
import { kasten, skaliereF, skaliereMaske, verfeinereKante, weichzeichnen, morph, kombiniere, umkehren, leer, pinsel, verlauf,
  maskeAusGesicht, magischerBereich, oklab, imGesicht, fuellePolygon } from './auswahl.js';

const kl = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const glatt = (a, b, x) => { const t = kl((x - a) / (b - a || 1e-9)); return t * t * (3 - 2 * t); };
const zuU8 = (f, b, h) => { const d = new Uint8Array(b * h); for (let i = 0; i < d.length; i++) { const v = f[i] * 255; d[i] = v <= 0 ? 0 : v >= 255 ? 255 : v + 0.5; } return { b, h, daten: d }; };

/** Teile, deren Raster teuer (Modell) oder nicht aus Parametern rekonstruierbar ist → werden als Raster gesichert. */
export const RASTER_TEILE = Object.freeze(['person', 'haut', 'haar', 'kleidung', 'hintergrund', 'himmel', 'objekt']);
/** Teile, die das Klassen-Modell („Haut, Haare, Kleidung“) brauchen. haut/himmel gehen auch ohne (eingeschränkt). */
export const KLASSEN_TEILE = Object.freeze(['person', 'hintergrund', 'kleidung']);

// ================================================================ Kontext je Bild (Führungsbild + abgeleitete Kanäle)
const KONTEXTE = new Map();   // schl → ctx (höchstens 2 Bilder)
/** Kontext anlegen/holen. fuehrung: BildF32 (linear, 4 Kanäle). gesichter: normierte Gesichter. */
export function kontext(schl, fuehrung, gesichter) {
  let c = KONTEXTE.get(schl);
  if (!c) {
    if (!fuehrung) return null;
    c = { schl, fuehrung, b: fuehrung.b, h: fuehrung.h, n: fuehrung.b * fuehrung.h, gesichter: gesichter || [], klassen: null, cache: new Map(), _k: {} };
    KONTEXTE.set(schl, c); while (KONTEXTE.size > 2) KONTEXTE.delete(KONTEXTE.keys().next().value);
  } else if (gesichter) { if (JSON.stringify(gesichter.map((g) => g.box)) !== JSON.stringify(c.gesichter.map((g) => g.box))) { c.gesichter = gesichter; c.cache.clear(); } }
  return c;
}
export const holeKontext = (schl) => KONTEXTE.get(schl) || null;
/** Klassen-Karten (weich) eintragen: liste = [{ roh:{b,h,kanaele[6] Uint8}, rect:[x,y,b,h] normiert }] (1. Eintrag ganzes Bild, 2. optional Ausschnitt). */
export function setzeKlassen(c, liste) { c.klassen = Array.isArray(liste) && liste.length ? liste : null; c._k = {}; for (const k of [...c.cache.keys()]) if (/"(person|haut|hintergrund|himmel|haar|kleidung)"/.test(k)) c.cache.delete(k); }

/** OKLab (L, a, b) und Farbverhältnisse a/L, b/L (unabhängig von Licht und Schatten: dunklere Stelle derselben Fläche = gleiche Verhältnisse). */
function lab(c) {
  if (c._lab) return c._lab;
  const { n, fuehrung: f } = c, k = f.kanaele || 4, L = new Float32Array(n), A = new Float32Array(n), B = new Float32Array(n), qa = new Float32Array(n), qb = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const o = oklab(Math.max(0, f.daten[i * k]), Math.max(0, f.daten[i * k + 1]), Math.max(0, f.daten[i * k + 2]));
    L[i] = o[0]; A[i] = o[1]; B[i] = o[2]; const d = o[0] + 0.04; qa[i] = o[1] / d; qb[i] = o[2] / d;
  }
  c._lab = { L, A, B, qa, qb }; return c._lab;
}
/** Örtliche Unruhe der Helligkeit (Standardabweichung L im 5×5-Fenster). */
function unruhe(c) {
  if (c._unruhe) return c._unruhe;
  const { b, h, n } = c, { L } = lab(c), q = new Float32Array(n); for (let i = 0; i < n; i++) q[i] = L[i] * L[i];
  const m = kasten(L, b, h, 2), m2 = kasten(q, b, h, 2), s = new Float32Array(n);
  for (let i = 0; i < n; i++) s[i] = Math.sqrt(Math.max(0, m2[i] - m[i] * m[i]));
  c._unruhe = s; return s;
}
/** Mittel (L, a, b) im 5×5-Fenster um einen normierten Punkt. */
export function referenz(c, p) {
  const { b, h } = c, { L, A, B } = lab(c), sx = Math.round(kl(p.x, 0, 1) * (b - 1)), sy = Math.round(kl(p.y, 0, 1) * (h - 1));
  let s0 = 0, s1 = 0, s2 = 0, k = 0;
  for (let y = Math.max(0, sy - 2); y <= Math.min(h - 1, sy + 2); y++) for (let x = Math.max(0, sx - 2); x <= Math.min(b - 1, sx + 2); x++) { const i = y * b + x; s0 += L[i]; s1 += A[i]; s2 += B[i]; k++; }
  return [s0 / k, s1 / k, s2 / k];
}

// ---------------------------------------------------------------- Klassen-Karten (Modell) → Wahrscheinlichkeiten in Kontextgröße
function klassenWahrsch(c, klassen) {
  const schl = klassen.join(','); if (c._k[schl]) return c._k[schl];
  if (!c.klassen) return null;
  const { b, h, n } = c, out = new Float32Array(n);
  c.klassen.forEach((e, nr) => {
    const { roh } = e, r = e.rect || [0, 0, 1, 1], f = new Float32Array(roh.b * roh.h);
    for (const k of klassen) { const ch = roh.kanaele[k]; if (ch) for (let i = 0; i < f.length; i++) f[i] += ch[i] / 255; }
    // Ausschnitt in Kontext-Pixeln
    const x0 = Math.round(r[0] * b), y0 = Math.round(r[1] * h), bw = Math.max(1, Math.round(r[2] * b)), bh = Math.max(1, Math.round(r[3] * h));
    const g = skaliereF(f, roh.b, roh.h, bw, bh), rand = Math.max(2, Math.round(Math.min(bw, bh) * 0.04));
    for (let y = 0; y < bh; y++) { const yy = y0 + y; if (yy < 0 || yy >= h) continue;
      for (let x = 0; x < bw; x++) { const xx = x0 + x; if (xx < 0 || xx >= b) continue;
        const i = yy * b + xx, v = Math.min(1, g[y * bw + x]);
        if (nr === 0) { out[i] = v; continue; }
        // Ausschnitt (feiner) zum Rand hin weich überblenden – am Bildrand des Ausschnitts nicht (dort liegt das Bild)
        const dx = Math.min(r[0] > 0 ? x : rand, r[0] + r[2] < 1 ? bw - 1 - x : rand), dy = Math.min(r[1] > 0 ? y : rand, r[1] + r[3] < 1 ? bh - 1 - y : rand);
        const w = glatt(0, rand, Math.min(dx, dy)); out[i] = out[i] * (1 - w) + v * w;
      } }
  });
  c._k[schl] = out; return out;
}
const PERSON = [KLASSE.HAAR, KLASSE.KOERPERHAUT, KLASSE.GESICHTSHAUT, KLASSE.KLEIDUNG, KLASSE.SONSTIGES];
const HAUT = [KLASSE.KOERPERHAUT, KLASSE.GESICHTSHAUT];

/** Personen als zusammenhängende Flächen (Instanzen) auf einem groben Raster (≤ 256). → { lb, lh, label Int32, flaechen[], anzahl } */
export function personen(c) {
  if (c._inst) return c._inst;
  const P = klassenWahrsch(c, PERSON); if (!P) return null;
  const { b, h } = c, s = Math.min(1, 256 / Math.max(b, h)), lb = Math.max(1, Math.round(b * s)), lh = Math.max(1, Math.round(h * s));
  const g = skaliereF(P, b, h, lb, lh), label = new Int32Array(lb * lh), stapel = new Int32Array(lb * lh), flaechen = [0];
  let nr = 0;
  for (let i0 = 0; i0 < g.length; i0++) {
    if (g[i0] < 0.5 || label[i0]) continue;
    nr++; let sp = 0, a = 0; label[i0] = nr; stapel[sp++] = i0;
    while (sp) { const i = stapel[--sp], x = i % lb, y = (i / lb) | 0; a++;
      for (const j of [x > 0 ? i - 1 : -1, x < lb - 1 ? i + 1 : -1, y > 0 ? i - lb : -1, y < lh - 1 ? i + lb : -1]) if (j >= 0 && !label[j] && g[j] >= 0.5) { label[j] = nr; stapel[sp++] = j; } }
    flaechen.push(a);
  }
  // Winzige Flecken (< 0,3 % des Bildes) sind keine Person
  const min = 0.003 * lb * lh, gueltig = flaechen.map((a, k) => k > 0 && a >= min);
  c._inst = { lb, lh, label, flaechen, gueltig, anzahl: gueltig.filter(Boolean).length, P }; return c._inst;
}
/** Instanz am Punkt (oder nächste in 6 % Umkreis), sonst Person mit dem größten Gesicht, sonst die größte. → Nummer | 0 */
export function waehlePerson(c, punkt) {
  const I = personen(c); if (!I || !I.anzahl) return 0;
  const { lb, lh, label, flaechen, gueltig } = I;
  const bei = (p, r) => { const cx = Math.round(kl(p.x) * (lb - 1)), cy = Math.round(kl(p.y) * (lh - 1)), R = Math.round(r * Math.max(lb, lh)); let best = 0, bd = Infinity;
    for (let y = Math.max(0, cy - R); y <= Math.min(lh - 1, cy + R); y++) for (let x = Math.max(0, cx - R); x <= Math.min(lb - 1, cx + R); x++) { const k = label[y * lb + x]; if (!k || !gueltig[k]) continue; const d = (x - cx) ** 2 + (y - cy) ** 2; if (d < bd) { bd = d; best = k; } }
    return best; };
  if (punkt) { const k = bei(punkt, 0.06); if (k) return k; }
  const g = (c.gesichter || []).slice().sort((p, q) => q.box.b * q.box.h - p.box.b * p.box.h)[0];
  if (g) { const k = bei({ x: g.box.x + g.box.b / 2, y: g.box.y + g.box.h * 0.75 }, 0.08); if (k) return k; }
  let best = 0; for (let k = 1; k < flaechen.length; k++) if (gueltig[k] && (!best || flaechen[k] > flaechen[best])) best = k;
  return best;
}
/** Weiche Maske einer Person (Float32 in Kontextgröße): Instanz (grob, etwas erweitert) × Personen-Wahrscheinlichkeit. nr 0 = alle. */
function personWeich(c, nr) {
  const I = personen(c); if (!I) return null;
  const { b, h, n } = c, { lb, lh, label, gueltig, P } = I;
  if (!nr) { const o = new Float32Array(n); for (let i = 0; i < n; i++) o[i] = P[i]; return o; }
  const g = new Float32Array(lb * lh); for (let i = 0; i < g.length; i++) g[i] = label[i] === nr && gueltig[nr] ? 1 : 0;
  const w = kasten(kasten(g, lb, lh, 1), lb, lh, 1), voll = skaliereF(w, lb, lh, b, h), o = new Float32Array(n);
  for (let i = 0; i < n; i++) o[i] = P[i] * glatt(0.05, 0.45, voll[i]);
  return o;
}

// ================================================================ Teile
/** Motiv/Person: alle Personen oder die angetippte. */
function teilPerson(c, p) {
  const I = personen(c); if (!I) throw klassenFehlen();
  if (!I.anzahl) return { maske: leer(c.b, c.h), info: { leer: true, text: 'Keine Person erkannt – für andere Motive „Antippen“ nutzen.' } };
  const nr = p.punkt ? waehlePerson(c, p.punkt) : 0, w = personWeich(c, nr);
  const m = kanteZweifach(zuU8(w, c.b, c.h), c.fuehrung);
  return { maske: m, info: { personen: I.anzahl, nr, text: I.anzahl > 1 && !nr ? `${I.anzahl} Personen erkannt – auf eine tippen, um nur sie zu wählen.` : '' } };
}
/** Hintergrund = alles außer den Personen. */
function teilHintergrund(c) {
  const I = personen(c); if (!I) throw klassenFehlen();
  const w = personWeich(c, 0); for (let i = 0; i < w.length; i++) w[i] = 1 - w[i];
  return { maske: kanteZweifach(zuU8(w, c.b, c.h), c.fuehrung), info: { personen: I.anzahl } };
}
/** 0.9.1: Personenkante zweimal am Bild ausrichten. Die Modell-Karte (256 px) ist sehr weich; nach einem Durchgang blieb ein Übergang von
 *  ±7 px (Führungsbild) – beim kräftigen Abdunkeln des Hintergrunds ein heller Saum um die Person. Der zweite Durchgang (kleinerer Radius)
 *  zieht die Kante an harte Bildkanten heran; weiche Haare bleiben weich, weil der Filter dort der Bildstruktur folgt. */
function kanteZweifach(m, fuehrung) { const o = { haar: true, band: 0.008 }; return verfeinereKante(verfeinereKante(verfeinereKante(m, fuehrung, { haar: true }), fuehrung, o), fuehrung, o); }

// Gesichtspunkte (Face-Mesh-Nummern): Augen, Brauen, Lippen – gehören nicht zur Haut
const AUGE_R = [33, 7, 163, 144, 145, 153, 154, 155, 133, 173, 157, 158, 159, 160, 161, 246], AUGE_L = [263, 249, 390, 373, 374, 380, 381, 382, 362, 398, 384, 385, 386, 387, 388, 466];
const BRAUE_R = [70, 63, 105, 66, 107, 55, 65, 52, 53, 46], BRAUE_L = [300, 293, 334, 296, 336, 285, 295, 282, 283, 276];
const LIPPEN = [61, 146, 91, 181, 84, 17, 314, 405, 321, 375, 291, 409, 270, 269, 267, 0, 37, 39, 40, 185];
/** Augen, Brauen, Lippen aller Gesichter mit Gesichtspunkten als Float32-Maske (etwas erweitert). */
function gesichtsMerkmale(c) {
  const gs = (c.gesichter || []).filter((g) => g.landmarken && g.landmarken.length >= 478 * 3); if (!gs.length) return null;
  const f = new Float32Array(c.n);
  for (const g of gs) for (const [idx, w] of [[AUGE_R, 1.35], [AUGE_L, 1.35], [BRAUE_R, 1.2], [BRAUE_L, 1.2], [LIPPEN, 1.08]]) {
    const pk = idx.map((k) => [g.landmarken[k * 3] * c.b, g.landmarken[k * 3 + 1] * c.h]); let mx = 0, my = 0; for (const [x, y] of pk) { mx += x; my += y; } mx /= pk.length; my /= pk.length;
    fuellePolygon(c.b, c.h, pk.map(([x, y]) => [mx + (x - mx) * w, my + (y - my) * w]), f);
  }
  return f;
}

/**
 * Haut der ganzen Person (Gesicht, Hals, Arme, Hände) – auch mit Schatten und Farbabstufungen.
 * 1) Saat: sichere Haut des Modells in der gewählten Person (ohne Modell: Wangen/Stirn der Gesichter oder der angetippte Punkt).
 * 2) Hautmodell aus der Saat in (a/L, b/L) – diese Verhältnisse bleiben gleich, wenn Licht oder Schatten die Helligkeit ändern.
 * 3) Wachsen ab der Saat in passende Nachbarn; ein Farb-Sprung (Kleidung, Haare, Hintergrund) stoppt, ein Helligkeits-Sprung (Schatten) nicht.
 * 4) Zweite Saat: deutlich hauttypische Flächen in der Person, die das Modell übersehen hat (z. B. Hand im Schatten).
 * 5) Kleine Löcher schließen, Kante am Bild ausrichten (geführter Filter), auf die Person begrenzen.
 */
function teilHaut(c, p) {
  const { b, h, n } = c, { L, qa, qb } = lab(c), tol = kl((p.toleranz ?? 50) / 100);
  const mitModell = !!c.klassen, gs = c.gesichter || [], kurz = Math.min(b, h);
  let inst = null, sk = null, nr = 0;
  if (mitModell) { nr = waehlePerson(c, p.punkt); inst = personWeich(c, nr); sk = klassenWahrsch(c, HAUT); if (!nr) inst = null; }
  const kante0 = 0.035 + 0.06 * tol;               // Farb-Sprung zum Nachbarn (a/L, b/L), der das Wachsen stoppt
  // 1) Saat
  const saat = new Uint8Array(n); let ns = 0, nsTipp = 0;
  if (sk) for (let i = 0; i < n; i++) if (sk[i] > 0.7 && (!inst || inst[i] > 0.5) && L[i] > 0.06) { saat[i] = 1; ns++; }
  // 0.9.1: Tipp-Saat nur aus zusammenhängenden, gleichfarbigen Pixeln um den Punkt (ein Tipp nahe am Rand eines schmalen Arms nahm sonst
  // Hintergrund mit in das Hautmodell – dann lief die Maske über das ganze Bild).
  const tippSaat = (pt) => {
    const x0 = Math.round(kl(pt.x) * (b - 1)), y0 = Math.round(kl(pt.y) * (h - 1)), R = Math.max(3, Math.round(0.012 * Math.max(b, h)));
    let a0 = 0, b0 = 0, l0 = 0, k = 0; for (let y = Math.max(0, y0 - 1); y <= Math.min(h - 1, y0 + 1); y++) for (let x = Math.max(0, x0 - 1); x <= Math.min(b - 1, x0 + 1); x++) { const i = y * b + x; a0 += qa[i]; b0 += qb[i]; l0 += L[i]; k++; }
    a0 /= k; b0 /= k; l0 /= k; const ok = (i) => Math.abs(qa[i] - a0) + Math.abs(qb[i] - b0) < 0.6 * kante0 && Math.min(L[i], l0) > 0.6 * Math.max(L[i], l0);
    const i0 = y0 * b + x0, st = [i0], ges = new Set([i0]); let neu = 0;
    while (st.length) { const i = st.pop(), x = i % b, y = (i / b) | 0; if (!ok(i)) continue; if (!saat[i]) { saat[i] = 1; neu++; }
      for (const j of [x > 0 ? i - 1 : -1, x < b - 1 ? i + 1 : -1, y > 0 ? i - b : -1, y < h - 1 ? i + b : -1]) { if (j < 0 || ges.has(j)) continue; const xj = j % b, yj = (j / b) | 0; if ((xj - x0) ** 2 + (yj - y0) ** 2 > R * R) continue; ges.add(j); st.push(j); } }
    return neu; };
  if (ns < 40) {   // ohne Modell (oder Modell fand keine Haut): Gesichter (Wangen + Nase; Stirn nicht: Pony) und der Tipp
    for (const g of gs) { const x = g.box; for (const [ux, uy] of [[0.3, 0.6], [0.7, 0.6], [0.5, 0.56]]) { const cx = (x.x + x.b * ux) * b, cy = (x.y + x.h * uy) * h, RX = Math.max(2, x.b * 0.07 * b), RY = Math.max(2, x.h * 0.04 * h);
      for (let y = Math.max(0, Math.floor(cy - RY)); y <= Math.min(h - 1, Math.ceil(cy + RY)); y++) for (let xx = Math.max(0, Math.floor(cx - RX)); xx <= Math.min(b - 1, Math.ceil(cx + RX)); xx++) {
        if (((xx - cx) / RX) ** 2 + ((y - cy) / RY) ** 2 <= 1 && !saat[y * b + xx]) { saat[y * b + xx] = 1; ns++; } } } }
    if (p.punkt) { nsTipp = tippSaat(p.punkt); ns += nsTipp; }
  }
  if (ns < 12) return { maske: leer(b, h), info: { leer: true, text: mitModell ? 'Keine Haut erkannt.' : 'Ohne Modell: bitte auf die Haut tippen.' } };
  // 2) Hautmodell (getrimmt): Mittel + Kovarianz in (a/L, b/L)
  const modell = (filter) => { let s = 0, m0 = 0, m1 = 0; for (let i = 0; i < n; i++) if (saat[i] && filter(i)) { s++; m0 += qa[i]; m1 += qb[i]; }
    if (s < 8) return null; m0 /= s; m1 /= s; let c00 = 0, c01 = 0, c11 = 0;
    for (let i = 0; i < n; i++) if (saat[i] && filter(i)) { const d0 = qa[i] - m0, d1 = qb[i] - m1; c00 += d0 * d0; c01 += d0 * d1; c11 += d1 * d1; }
    c00 = c00 / s + 4e-5; c01 /= s; c11 = c11 / s + 4e-5; const det = c00 * c11 - c01 * c01;
    return { m0, m1, i00: c11 / det, i01: -c01 / det, i11: c00 / det }; };
  let M = modell(() => true); if (!M) return { maske: leer(b, h), info: { leer: true } };
  const md = (i, m = M) => { const d0 = qa[i] - m.m0, d1 = qb[i] - m.m1; return Math.sqrt(Math.max(0, d0 * (m.i00 * d0 + m.i01 * d1) + d1 * (m.i01 * d0 + m.i11 * d1))); };
  M = modell((i) => md(i) < 2.5) || M;   // Ausreißer der Saat (Augen, Lippen, Fehlklassen) weg
  let medL = 0.5; { const ls = []; for (let i = 0; i < n; i++) if (saat[i] && md(i) < 2.5) ls.push(L[i]); if (ls.length) { ls.sort((x, y) => x - y); medL = ls[ls.length >> 1]; } }
  let T = 2.2 + 4.2 * tol, kante = kante0;
  // dunkle Stellen: Farbverhältnis rauscht → Grenze dort großzügiger
  const grenze = (i) => T * (1 + 0.8 * (1 - glatt(0.08, 0.25, L[i])));
  const darf = new Float32Array(n);                 // Begrenzung auf die Person (etwas großzügig, Modellkante ist grob)
  if (mitModell) { const P = inst || klassenWahrsch(c, PERSON), w = kasten(P, b, h, Math.max(2, Math.round(0.012 * kurz))); for (let i = 0; i < n; i++) darf[i] = w[i]; }
  else darf.fill(1);
  // Haare (Modell) und Augen/Brauen/Lippen (Gesichtspunkte) gehören nicht dazu – dunkles Braun hat fast dieselben Farbverhältnisse wie Haut
  const haar = mitModell ? klassenWahrsch(c, [KLASSE.HAAR]) : null, merk = gesichtsMerkmale(c);
  if (haar) for (let i = 0; i < n; i++) darf[i] *= 1 - glatt(0.35, 0.6, haar[i]);
  if (merk) for (let i = 0; i < n; i++) darf[i] *= 1 - merk[i];
  // 0.9.1 ohne Modell: Kopfzone (Haare um das Gesicht, Pony) – dort nur, was hell wie das Gesicht ist (Ohren), nicht dunkleres Haar
  let kopf = null;
  if (!mitModell && gs.length) {
    kopf = new Uint8Array(n);
    for (const g of gs) { const bx = g.box, fm = maskeAusGesicht(g, b, h), cx = (bx.x + bx.b / 2) * b, cy = (bx.y + bx.h * 0.35) * h, rx = bx.b * 0.95 * b, ry = bx.h * 0.8 * h, kinn = (bx.y + bx.h * 0.88) * h, stirn = (bx.y + bx.h * 0.3) * h;
      for (let y = Math.max(0, Math.floor(cy - ry)); y <= Math.min(h - 1, Math.floor(Math.min(kinn, cy + ry))); y++) for (let x = Math.max(0, Math.floor(cx - rx)); x <= Math.min(b - 1, Math.ceil(cx + rx)); x++) {
        if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 > 1) continue; const i = y * b + x; if (fm.daten[i] < 128) kopf[i] = 1; else if (y < stirn) kopf[i] = 2; } }
  }
  const sperre = (j) => kopf && kopf[j] && (L[j] < (kopf[j] === 1 ? 0.8 : 0.68) * medL || (kopf[j] === 1 && md(j) > grenze(j) * 0.55));
  // 3) Wachsen
  let drin = new Uint8Array(n); const stapel = new Int32Array(n); let sp = 0;
  const start = (i) => { if (!drin[i] && darf[i] > 0.12 && !sperre(i)) { drin[i] = 1; stapel[sp++] = i; } };
  const wachse = (grenzeRegion = null, streng = 1) => {
    while (sp) {
      const i = stapel[--sp], x = i % b, y = (i / b) | 0;
      for (const j of [x > 0 ? i - 1 : -1, x < b - 1 ? i + 1 : -1, y > 0 ? i - b : -1, y < h - 1 ? i + b : -1]) {
        if (j < 0 || drin[j] || darf[j] <= 0.12 || L[j] < 0.025) continue;
        if (grenzeRegion && !grenzeRegion(j)) continue;
        if (Math.abs(qa[j] - qa[i]) + Math.abs(qb[j] - qb[i]) > kante) continue;
        if (Math.min(L[i], L[j]) < 0.42 * Math.max(L[i], L[j])) continue;   // harter Helligkeits-Sprung in einem Pixel (Haaransatz), weicher Schatten geht durch
        if (md(j) > grenze(j) * streng || sperre(j)) continue;
        drin[j] = 1; stapel[sp++] = j;
      }
    }
  };
  const saeen = () => { for (let i = 0; i < n; i++) if (saat[i] && md(i) < grenze(i) * 1.2) start(i); };
  saeen(); wachse();
  // 0.9.1 Flut-Wächter ohne Modell: Läuft die Fläche über weite Teile des Bildes oder am Rand entlang (Sand, Holz, warme Wand),
  // war es kein Hautstück → strenger wiederholen, notfalls ohne den Tipp.
  let hinweis = '';
  if (!mitModell) {
    const flut = () => { let a = 0, r = 0; for (let i = 0; i < n; i++) if (drin[i]) a++; for (let x = 0; x < b; x++) { if (drin[x]) r++; if (drin[(h - 1) * b + x]) r++; } for (let y = 0; y < h; y++) { if (drin[y * b]) r++; if (drin[y * b + b - 1]) r++; } return a > 0.3 * n || r > 0.2 * 2 * (b + h); };
    for (let v = 0; v < 2 && flut(); v++) { T *= 0.6; kante *= 0.6; drin = new Uint8Array(n); sp = 0; saeen(); wachse(); }
    if (flut() && nsTipp) { drin = new Uint8Array(n); sp = 0; for (let i = 0; i < n; i++) saat[i] = 0; T = 2.2 + 4.2 * tol; kante = kante0;
      const gsSaat = gs.length; if (gsSaat) { for (const g of gs) { const x = g.box; for (const [ux, uy] of [[0.3, 0.6], [0.7, 0.6], [0.5, 0.56]]) { const i = Math.round((x.y + x.h * uy) * (h - 1)) * b + Math.round((x.x + x.b * ux) * (b - 1)); saat[i] = 1; } } saeen(); wachse(); }
      hinweis = 'Am Tipp ließ sich die Haut nicht sicher vom Hintergrund trennen – bitte mit Pinsel ergänzen oder das Modell laden.'; }
  }
  // 4) Zweite Saat: deutlich hauttypische Flächen, die das Modell übersehen hat (z. B. Hand im Schatten) – mit Modell in der Person,
  //    0.9.1 ohne Modell im Körperbereich unter dem Gesicht (Arme, Hände, Beine), aber nur abgegrenzte Stücke (keine Wand, kein Sand).
  if (mitModell) {
    const sicher = T * 0.55; let neu = 0;
    for (let i = 0; i < n; i++) if (!drin[i] && darf[i] > 0.5 && L[i] > 0.08 && md(i) < sicher) { start(i); neu++; }
    if (neu) wachse();
  } else if (gs.length && !hinweis) {
    const g0 = gs.slice().sort((x, y) => y.box.b * y.box.h - x.box.b * x.box.h)[0].box, fh = g0.h * h, fcx = (g0.x + g0.b / 2) * b, oben = (g0.y + g0.h * 0.75) * h, unten = g0.y * h + 9 * fh, fl = Math.PI / 4 * g0.b * b * fh;
    const imKoerper = (j) => { const x = j % b, y = (j / b) | 0; return y > oben && y < unten && Math.abs(x - fcx) < 4.5 * fh; };
    const vorher = drin; drin = Uint8Array.from(vorher); sp = 0; const sicher = T * 0.5;
    for (let i = 0; i < n; i++) if (!drin[i] && L[i] > 0.08 && md(i) < sicher && imKoerper(i)) start(i);
    wachse(imKoerper);
    // Stücke zählen: zu groß (mehr als 5 Gesichter) oder lang am Bildrand → weg
    const lab2 = new Int32Array(n), st = new Int32Array(n); let nr2 = 0;
    for (let i0 = 0; i0 < n; i0++) { if (!drin[i0] || vorher[i0] || lab2[i0]) continue; nr2++; let s = 0, a = 0, rand = 0; st[s++] = i0; lab2[i0] = nr2; const liste = [];
      while (s) { const i = st[--s]; liste.push(i); a++; const x = i % b, y = (i / b) | 0; if (x === 0 || y === 0 || x === b - 1 || y === h - 1) rand++;
        for (const j of [x > 0 ? i - 1 : -1, x < b - 1 ? i + 1 : -1, y > 0 ? i - b : -1, y < h - 1 ? i + b : -1]) if (j >= 0 && drin[j] && !vorher[j] && !lab2[j]) { lab2[j] = nr2; st[s++] = j; } }
      if (a > 5 * fl || a < 0.02 * fl || rand > 0.6 * fh) for (const i of liste) drin[i] = 0; }
  }
  // 5) Löcher schließen (Glanzlichter, Poren), einzelne Krümel weg
  let m = { b, h, daten: new Uint8Array(n) }; for (let i = 0; i < n; i++) m.daten[i] = drin[i] ? 255 : 0;
  const r = Math.max(1, Math.round(0.004 * kurz));
  m = morph(morph(m, r, 'dilat'), r, 'ero');
  m = morph(morph(m, 1, 'ero'), 1, 'dilat');
  m = verfeinereKante(m, c.fuehrung, { radius: 0.004, band: 0.006 });
  for (let i = 0; i < n; i++) if (darf[i] < 0.12) m.daten[i] = 0; else if (darf[i] < 0.5) m.daten[i] = Math.min(m.daten[i], Math.round(darf[i] * 510));
  let anteil = 0; for (let i = 0; i < n; i++) anteil += m.daten[i]; anteil /= 255 * n;
  const I = mitModell ? personen(c) : null;
  return { maske: m, info: { anteil, personen: I?.anzahl || 0, nr, ohneModell: !mitModell,
    text: hinweis || (!mitModell ? 'Haut nach Farbe gewählt (ohne Modell) – bitte prüfen.' : I?.anzahl > 1 ? `${I.anzahl} Personen – auf eine tippen, um ihre Haut zu wählen.` : '') } };
}

/** Gesicht (Umriss aus den Gesichtspunkten, sonst Ellipse aus dem Kasten). */
function teilGesicht(c, p) {
  const gs = c.gesichter || []; if (!gs.length) return { maske: leer(c.b, c.h), info: { leer: true, text: 'Kein Gesicht erkannt.' } };
  const wahl = p.alle ? gs : [gs.find((g) => g.id === p.gesichtId) || (p.punkt && gs.find((g) => imGesicht(g, p.punkt, 0.3))) || gs.slice().sort((x, y) => y.box.b * y.box.h - x.box.b * x.box.h)[0]];
  let m = null; for (const g of wahl) { const t = maskeAusGesicht(g, c.b, c.h, { mitHals: !!p.hals }); m = m ? kombiniere(m, t, 'plus') : t; }
  return { maske: m, info: { gesichter: gs.length } };
}

/** Haare aus dem Klassen-Modell (das feine Haar-Modell rechnet der Haupt-Faden und gibt ein Raster). */
/** 1.0: Kleidung der angetippten Person (bzw. aller Personen) aus der Klassen-Karte, Kante am Bild ausgerichtet. */
function teilKleidung(c, p) {
  const Km = klassenWahrsch(c, [KLASSE.KLEIDUNG]); if (!Km) throw klassenFehlen();
  let w = Km; const nr = p.punkt ? waehlePerson(c, p.punkt) : 0, inst = nr ? personWeich(c, nr) : null;
  if (inst) { w = new Float32Array(Km); for (let i = 0; i < w.length; i++) w[i] *= glatt(0.05, 0.4, inst[i] + 0.2); }
  let anz = 0; for (let i = 0; i < w.length; i++) if (w[i] > 0.5) anz++;
  if (anz < c.n * 0.002) return { maske: leer(c.b, c.h), info: { leer: true, text: 'Keine Kleidung erkannt – mit „Pinsel“ oder „Farbe“ wählen.' } };
  return { maske: kanteZweifach(zuU8(w, c.b, c.h), c.fuehrung), info: {} };
}

/**
 * 1.0 „Was ist hier?“ – Rangliste der Bildteile am angetippten Punkt (normiert). Mit Klassen-Karte (Modell) nach deren
 * Wahrscheinlichkeiten im 5×5-Fenster, sonst nach Farbe und Lage (hauttypischer Farbton, Himmel = hell/blau, glatt, oben).
 * → { liste: [{ id: 'haut'|'person'|'haar'|'kleidung'|'himmel'|'hintergrund', p }], modell: bool }
 */
export function wasIstHier(c, punkt) {
  const { b, h } = c, sx = Math.round(kl(punkt.x) * (b - 1)), sy = Math.round(kl(punkt.y) * (h - 1));
  const mittel = (f) => { let s = 0, k = 0; for (let y = Math.max(0, sy - 2); y <= Math.min(h - 1, sy + 2); y++) for (let x = Math.max(0, sx - 2); x <= Math.min(b - 1, sx + 2); x++) { s += f[y * b + x]; k++; } return k ? s / k : 0; };
  const { L, A, B } = lab(c), U = unruhe(c), l = mittel(L), a = mittel(A), bb = mittel(B), u = mittel(U), C = Math.hypot(a, bb);
  let H = (Math.atan2(bb, a) * 180) / Math.PI; if (H < 0) H += 360;
  const hautFarbe = glatt(0.02, 0.04, C) * (1 - glatt(0.16, 0.22, C)) * (1 - glatt(0, 18, Math.max(0, 22 - H, H - 78))) * glatt(0.3, 0.45, l);
  const blau = glatt(0.015, 0.035, C) * (1 - glatt(0, 25, Math.max(0, 195 - H, H - 285))) * glatt(0.38, 0.5, l), hellNeutral = (1 - glatt(0.03, 0.06, C)) * glatt(0.66, 0.78, l);
  const himmel = Math.max(blau, hellNeutral * 0.8) * (1 - glatt(0.012, 0.04, u)) * (1 - glatt(0.45, 0.8, punkt.y));
  const imGes = (c.gesichter || []).some((g) => punkt.x >= g.box.x && punkt.x <= g.box.x + g.box.b && punkt.y >= g.box.y && punkt.y <= g.box.y + g.box.h);
  const P = {};
  const kw = (kl0) => { const f = klassenWahrsch(c, kl0); return f ? mittel(f) : null; };
  const pHg = kw([KLASSE.HINTERGRUND]);
  if (pHg != null) {
    P.haut = kw(HAUT); P.haar = kw([KLASSE.HAAR]); P.kleidung = kw([KLASSE.KLEIDUNG]); P.person = Math.max(0.05, kw([KLASSE.SONSTIGES]) || 0) + (1 - pHg) * 0.35;
    P.himmel = pHg * (0.25 + 0.75 * himmel); P.hintergrund = pHg * (1 - 0.6 * himmel);
  } else {
    P.haut = Math.max(hautFarbe * (imGes ? 1 : 0.8), imGes ? 0.6 : 0); P.himmel = himmel; P.hintergrund = 0.3 * (1 - hautFarbe) * (1 - himmel) + 0.05;
    P.person = imGes ? 0.4 : 0.15; P.haar = imGes ? 0.2 : 0.08; P.kleidung = 0.1;
  }
  const liste = Object.entries(P).map(([id, p]) => ({ id, p: Math.round(kl(p || 0) * 1000) / 1000 })).sort((x, y) => y.p - x.p);
  return { liste, modell: pHg != null };
}

function teilHaar(c, p) {
  const Hm = klassenWahrsch(c, [KLASSE.HAAR]); if (!Hm) throw klassenFehlen();
  let w = Hm; if (p.punkt) { const nr = waehlePerson(c, p.punkt), inst = nr ? personWeich(c, nr) : null; if (inst) { w = new Float32Array(Hm); for (let i = 0; i < w.length; i++) w[i] *= glatt(0.05, 0.4, inst[i] + 0.2); } }
  return { maske: verfeinereKante(zuU8(w, c.b, c.h), c.fuehrung, { haar: true }), info: {} };
}

/**
 * Himmel (kein eigenes Modell): hell, blau oder hell-neutral, glatt und mit dem oberen Bildrand verbunden. Ein Sprung in Farbe oder
 * Helligkeit stoppt (Dachkante, Baum). Flächen zwischen Zweigen mit derselben Himmelsfarbe kommen dazu. Personen (Modell) sind ausgenommen.
 */
function teilHimmel(c, p) {
  const { b, h, n } = c, { L, A, B } = lab(c), U = unruhe(c), tol = kl((p.toleranz ?? 50) / 100);
  const s = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const C = Math.hypot(A[i], B[i]); let H = (Math.atan2(B[i], A[i]) * 180) / Math.PI; if (H < 0) H += 360;
    const blau = glatt(0.015, 0.035, C) * (1 - glatt(0, 25, Math.max(0, 195 - H, H - 285))) * glatt(0.38, 0.5, L[i]);
    const neutral = (1 - glatt(0.03, 0.06, C)) * glatt(0.66, 0.78, L[i]) * 0.85;
    const warm = glatt(0.62, 0.75, L[i]) * (1 - glatt(0, 30, Math.max(0, 15 - H, H - 95))) * (1 - glatt(0.12, 0.18, C)) * 0.5;   // Abendhimmel (schwach)
    // 0.9.1: neutral-helle Flächen (Schnee, weiße Wand) brauchen eine viel ruhigere Umgebung als blauer Himmel – an der Kante Schnee/Himmel
    // ist das Fenster unruhig, so entsteht eine Sperre (vorher kroch das Wachsen an flachen Hügelkanten in den Schnee)
    const ruhig = 1 - glatt(0.012 + 0.02 * tol, 0.035 + 0.03 * tol, U[i]), sehrRuhig = 1 - glatt(0.006 + 0.01 * tol, 0.016 + 0.016 * tol, U[i]);
    s[i] = Math.max(blau * ruhig, neutral * sehrRuhig, warm * ruhig);
  }
  const P = c.klassen ? klassenWahrsch(c, PERSON) : null;
  if (P) for (let i = 0; i < n; i++) s[i] *= 1 - glatt(0.3, 0.6, P[i]);
  const drin = new Uint8Array(n), stapel = new Int32Array(n); let sp = 0;
  const reihen = Math.max(2, Math.round(h * 0.03));
  for (let y = 0; y < reihen; y++) for (let x = 0; x < b; x++) { const i = y * b + x; if (s[i] > 0.5) { drin[i] = 1; stapel[sp++] = i; } }
  const kL = 0.02 + 0.03 * tol, kC = 0.012 + 0.02 * tol, schwelle = 0.42 - 0.2 * tol;
  while (sp) {
    const i = stapel[--sp], x = i % b, y = (i / b) | 0;
    for (const j of [x > 0 ? i - 1 : -1, x < b - 1 ? i + 1 : -1, y > 0 ? i - b : -1, y < h - 1 ? i + b : -1]) {
      if (j < 0 || drin[j] || s[j] < schwelle) continue;
      if (Math.abs(L[j] - L[i]) > kL || Math.abs(A[j] - A[i]) + Math.abs(B[j] - B[i]) > kC) continue;
      // 0.9.1: Sprung über zwei Pixel – beim Verkleinern verteilt sich eine Kante auf 2 px (Schnee-Hügel vor hellem Himmel lief sonst durch)
      const k2 = 2 * j - i; if (k2 >= 0 && k2 < n && Math.abs((k2 % b) - (j % b)) <= 1 && (Math.abs(L[k2] - L[i]) > kL * 1.3 || Math.abs(A[k2] - A[i]) + Math.abs(B[k2] - B[i]) > kC * 1.3)) continue;
      drin[j] = 1; stapel[sp++] = j;
    }
  }
  let anz = 0, m0 = 0, m1 = 0, m2 = 0; for (let i = 0; i < n; i++) if (drin[i]) { anz++; m0 += L[i]; m1 += A[i]; m2 += B[i]; }
  if (anz < n * 0.004) return { maske: leer(b, h), info: { leer: true, text: 'Kein Himmel gefunden – mit „Farbe“ oder „Verlauf“ wählen.' } };
  m0 /= anz; m1 /= anz; m2 /= anz;
  // Himmel zwischen Zweigen: gleiche Farbe wie der gefundene Himmel, obere drei Viertel
  const tiefe = Math.round(h * 0.75), dE = 0.03 + 0.04 * tol;
  for (let y = 0; y < tiefe; y++) for (let x = 0; x < b; x++) { const i = y * b + x; if (!drin[i] && s[i] > 0.55 && Math.hypot(L[i] - m0, A[i] - m1, B[i] - m2) < dE) drin[i] = 1; }
  let m = { b, h, daten: new Uint8Array(n) }; for (let i = 0; i < n; i++) m.daten[i] = drin[i] ? 255 : 0;
  m = morph(morph(m, 1, 'dilat'), 1, 'ero');
  m = verfeinereKante(m, c.fuehrung, { radius: 0.006, eps: 4e-5, band: 0.01 });
  if (P) for (let i = 0; i < n; i++) if (P[i] > 0.6) m.daten[i] = 0;
  return { maske: m, info: { anteil: anz / n, text: 'Himmel nach Farbe, Helligkeit und Lage erkannt – bei Dunst oder Abendhimmel bitte prüfen.' } };
}

/** Farbbereich: Abstand zur angetippten Farbe (Helligkeit zählt weniger: dieselbe Farbe im Schatten gehört dazu). */
function teilFarbe(c, p) {
  if (!Array.isArray(p.ref)) return { maske: leer(c.b, c.h), info: { leer: true } };
  const { n } = c, { L, A, B } = lab(c), tol = kl((p.toleranz ?? 35) / 100), weich = kl((p.weich ?? 30) / 100), [r0, r1, r2] = p.ref;
  const g0 = 0.012 + 0.13 * Math.pow(tol, 1.3), g1 = g0 + (0.006 + 0.1 * weich);
  const o = new Float32Array(n);
  for (let i = 0; i < n; i++) { const d = Math.hypot((L[i] - r0) * 0.45, A[i] - r1, B[i] - r2); o[i] = 1 - glatt(g0, g1, d); }
  return { maske: zuU8(kasten(o, c.b, c.h, 1), c.b, c.h), info: {} };
}
/** Helligkeitsbereich (Luminanz) um den angetippten Wert. */
function teilLuminanz(c, p) {
  const { n } = c, { L } = lab(c), tol = kl((p.toleranz ?? 35) / 100), weich = kl((p.weich ?? 30) / 100);
  const ref = typeof p.ref === 'number' ? p.ref : Array.isArray(p.ref) ? p.ref[0] : 0.5;
  const g0 = 0.015 + 0.32 * tol, g1 = g0 + 0.01 + 0.25 * weich, o = new Float32Array(n);
  for (let i = 0; i < n; i++) o[i] = 1 - glatt(g0, g1, Math.abs(L[i] - ref));
  return { maske: zuU8(kasten(o, c.b, c.h, 1), c.b, c.h), info: {} };
}
function teilVerlauf(c, p) {
  if (!p.a || !p.b) return { maske: leer(c.b, c.h), info: { leer: true } };
  return { maske: verlauf(c.b, c.h, { art: p.art === 'radial' ? 'radial' : 'linear', a: p.a, b: p.b, weich: kl((p.weich ?? 70) / 100, 0.02, 1), umkehren: !!p.umkehren }), info: {} };
}
function teilPinsel(c, p) {
  const st = p.striche || []; let m = pinsel(null, c.b, c.h, st);
  if (p.kante && st.length) { const r = Math.max(...st.map((s) => s.radiusAnteil || 0.03)); m = verfeinereKante(m, c.fuehrung, { radius: 0.005, band: kl(r * 0.5, 0.004, 0.05) }); }
  return { maske: m, info: {} };
}
function teilObjekt(c, p) {   // ohne Modell: Bereich nach Farbe/Helligkeit ab dem Punkt
  if (!p.punkt) return { maske: leer(c.b, c.h), info: { leer: true } };
  return { maske: magischerBereich(c.fuehrung, p.punkt, { toleranz: kl((p.toleranz ?? 50) / 100) }), info: { ohneModell: true, text: 'Ohne Modell nach Farbe/Helligkeit gewählt.' } };
}
function klassenFehlen() { const e = new Error('Klassen-Modell fehlt'); e.code = 'klassen'; return e; }

const TEIL = { person: teilPerson, hintergrund: teilHintergrund, haut: teilHaut, gesicht: teilGesicht, haar: teilHaar, kleidung: teilKleidung, himmel: teilHimmel,
  farbe: teilFarbe, luminanz: teilLuminanz, verlauf: teilVerlauf, pinsel: teilPinsel, objekt: teilObjekt };
export const TEIL_ARTEN = Object.freeze(Object.keys(TEIL));
const teilSchl = (t) => JSON.stringify([t.quelle, t.params || {}, t.rasterId || null]);

/**
 * Einen Teil in Kontextgröße rechnen (mit Cache). raster: vorhandenes Raster des Teils (rasterId) – hat Vorrang.
 * → { maske: MaskeU8 (Kontextgröße), info, neu: true wenn eben gerechnet }
 */
export function rechneTeil(c, t, raster = null) {
  const schl = teilSchl(t);
  if (c.cache.has(schl)) { const e = c.cache.get(schl); c.cache.delete(schl); c.cache.set(schl, e); return { ...e, neu: false }; }
  let e;
  if (raster?.daten) e = { maske: skaliereMaske(raster, c.b, c.h), info: {} };
  else { const f = TEIL[t.quelle]; if (!f) return { maske: leer(c.b, c.h), info: { leer: true, text: `Unbekannter Teil: ${t.quelle}` }, neu: false }; e = f(c, t.params || {}); }
  c.cache.set(schl, e); while (c.cache.size > 14) c.cache.delete(c.cache.keys().next().value);
  return { ...e, neu: true };
}

/**
 * Ganze Maske (MaskenRef v2) → MaskeU8 in (b,h). opts.teilRaster: { rasterId: MaskeU8 }.
 * Ablauf: Teile (an) kombinieren → Kante verfeinern → weich → umkehren → auf (b,h).
 * opts.sichern: teure Teile ohne Raster als Kopie zurückgeben (zum Sichern in IndexedDB).
 * → { maske, teile: [{ i, info, neu?: MaskeU8 (Kontextgröße) }], anteil }
 */
export function baueMaskeV2(ref, c, b, h, opts = {}) {
  let m = null; const teile = [];
  (ref.teile || []).forEach((t, i) => {
    if (t.aus) { teile.push({ i, info: { aus: true } }); return; }
    let r;
    try { r = rechneTeil(c, t, t.rasterId ? opts.teilRaster?.[t.rasterId] : null); }
    catch (e) { if (!opts.still) throw e; r = { maske: leer(c.b, c.h), info: { leer: true, fehlt: e.code || 'fehler' } }; }
    const aus = { i, info: r.info };
    // frisch gerechneter teurer Teil → Kopie zum Sichern (der Cache behält sein eigenes Feld; Worker überträgt Puffer)
    if (opts.sichern && !t.rasterId && RASTER_TEILE.includes(t.quelle) && !r.info?.leer) aus.neu = { b: r.maske.b, h: r.maske.h, daten: Uint8Array.from(r.maske.daten) };
    teile.push(aus);
    const tm = r.maske, mo = t.modus || 'plus';
    if (!m) m = mo === 'minus' ? kombiniere(leer(c.b, c.h, 255), tm, 'minus') : mo === 'schnitt' ? leer(c.b, c.h) : { b: tm.b, h: tm.h, daten: Uint8Array.from(tm.daten) };
    else m = kombiniere(m, tm, mo);
  });
  if (!m) m = leer(c.b, c.h);
  if (ref.verfeinern) m = verfeinereKante(m, c.fuehrung, { haar: (ref.teile || []).some((t) => ['haar', 'person', 'hintergrund'].includes(t.quelle)) });
  if ((ref.weich || 0) > 0) m = weichzeichnen(m, ref.weich * 0.03);
  if (ref.umkehren) m = umkehren(m);
  let anteil = 0; for (let i = 0; i < m.daten.length; i++) anteil += m.daten[i]; anteil /= 255 * m.daten.length;
  return { maske: skaliereMaske(m, b, h), teile, anteil };
}

/** Einmal bauen ohne gemerkten Kontext (Neustart, Rückgängig): Teile mit Raster kommen aus o.teile, teure Teile ohne Raster bleiben leer. */
export function baueAusRezept(ref, o) {
  const f = o.fuehrung, c = { schl: '_einmal', fuehrung: f, b: f.b, h: f.h, n: f.b * f.h, gesichter: o.gesichter || [], klassen: o.klassen || null, cache: new Map(), _k: {} };
  return baueMaskeV2(ref, c, o.b, o.h, { teilRaster: o.teile || {}, still: true }).maske;
}

/** Deterministische Raster-ID einer Maskenfassung (nicht in IndexedDB: wird bei Bedarf aus den Teilen neu gebaut). */
export function maskenRasterId(ref) {
  const s = JSON.stringify([ref.teile, ref.weich, ref.verfeinern, ref.umkehren]); let x = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 0x01000193) >>> 0; }
  return `${ref.id}~${x.toString(36)}`;
}
