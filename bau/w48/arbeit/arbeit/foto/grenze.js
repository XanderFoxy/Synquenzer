// Bildwerk 1.0 – harte Tonwert-Grenze über ALLE Schritte zusammen (rein: kein DOM, keine GPU; Browser und Node; nur typen.js).
// Idee: Nach jeder Änderung rechnet die App ein kleines Probebild der ganzen Kette und vergleicht es mit dem Ausgangsbild.
// Brennen Lichter aus, saufen Tiefen ab oder kippen Tonwerte (hell/dunkel vertauscht), wird die letzte Änderung so weit
// zurückgenommen, dass alles hält („Grenze erreicht“). Die Grenzwerte sind eigene Startwerte (an gezeichneten Testbildern
// gemessen, PLAN-1-0.md 1.2) und an echten Fotos zu prüfen.

/** Grenzwerte. Flächen in % des Bildes, Umkehr in ‰ der Nachbarpaare, Zeichnung = Streuung nachher/vorher in 8×8-Blöcken. */
import { STANDARD, REGLER_STANDARD } from './typen.js';

export const GRENZE = Object.freeze({
  clipNeuProzent: 0.02,     // neu geclippte Pixel (ein Kanal ≥ 254 bzw. Luma ≤ 1)
  neuHellProzent: 0.8,      // neue Fläche mit Luma ≥ 245 („gleißend“) – Probebild 256 px unterschätzt kleine Lichter etwas
  neuDunkelProzent: 1.0,    // neue Fläche mit Luma ≤ 10 („abgesoffen“)
  lichterZeichnung: 0.8,    // Zeichnung in Blöcken, die nachher ≥ 220 liegen (Ziel 0,75 in der Vorschau, Probebild mit Luft)
  tiefenZeichnung: 0.6,     // Zeichnung in Blöcken, die nachher ≤ 35 liegen
  umkehrPromille: 3,        // Nachbarpaare (≥ 8 Stufen Abstand), deren Hell-Dunkel-Reihenfolge kippt
});
/** Kantenlänge des Probebildes (lange Seite). */
export const PROBE_KANTE = 256;

const luma = (d, n) => { const y = new Float32Array(n); for (let p = 0, i = 0; p < n; p++, i += 4) y[p] = 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]; return y; };
const r3 = (v) => (v == null ? null : Math.round(v * 1000) / 1000);

/**
 * Prüfmaße zweier RGBA8-Bilder gleicher Größe ({ b, h, daten }). vor = Ausgangsbild (ohne Licht/Farbe), nach = ganze Kette.
 * → { ok, grund: null | 'hell' | 'dunkel' | 'umkehr', werte: { clipNeu, neuHell, neuDunkel, lichterZeichnung, tiefenZeichnung, umkehr } }
 * opts.nurClip: nur Clipping und Umkehr prüfen (gewollt dunkle/helle Stile wie Low-Key/High-Key).
 */
export function tonPruefung(vor, nach, opts = {}) {
  const b = vor.b, h = vor.h, n = b * h, A = vor.daten, C = nach.daten;
  if (!A || !C || nach.b !== b || nach.h !== h) return { ok: true, grund: null, werte: {} };
  const ya = luma(A, n), yc = luma(C, n);
  let clip = 0, hellA = 0, hellC = 0, dunkA = 0, dunkC = 0;
  for (let p = 0, i = 0; p < n; p++, i += 4) {
    const mc = Math.max(C[i], C[i + 1], C[i + 2]), ma = Math.max(A[i], A[i + 1], A[i + 2]);
    if ((mc >= 254 && ma < 252) || (yc[p] <= 1 && ya[p] > 2.5)) clip++;
    if (ya[p] >= 245) hellA++; if (yc[p] >= 245) hellC++;
    if (ya[p] <= 10) dunkA++; if (yc[p] <= 10) dunkC++;
  }
  // Zeichnung in 8×8-Blöcken (nur Blöcke, die vorher Zeichnung hatten)
  let hiA = 0, hiC = 0, hiN = 0, loA = 0, loC = 0, loN = 0, nb = 0;
  for (let by = 0; by + 8 <= h; by += 8) for (let bx = 0; bx + 8 <= b; bx += 8) {
    let ma = 0, qa = 0, mc = 0, qc = 0; nb++;
    for (let y = by; y < by + 8; y++) for (let x = bx; x < bx + 8; x++) { const p = y * b + x, va = ya[p], vc = yc[p]; ma += va; qa += va * va; mc += vc; qc += vc * vc; }
    ma /= 64; mc /= 64; const sa = Math.sqrt(Math.max(0, qa / 64 - ma * ma)), sc = Math.sqrt(Math.max(0, qc / 64 - mc * mc));
    if (sa < 1.5) continue;
    if (mc >= 220) { hiA += sa; hiC += sc; hiN++; }
    if (mc <= 35) { loA += sa; loC += sc; loN++; }
  }
  const minBl = Math.max(3, 0.004 * nb);   // zu wenige Blöcke: nicht aussagekräftig
  // Umkehr: Nachbarpaare mit ≥ 8 Stufen Abstand vorher, Richtung nachher umgedreht (≥ 2 Stufen)
  let paare = 0, umk = 0;
  for (let y = 0; y < h - 1; y += 2) for (let x = 0; x < b - 1; x += 2) {
    const i = y * b + x;
    for (const j of [i + 1, i + b]) { const di = ya[j] - ya[i]; if (di > -8 && di < 8) continue; paare++; const dO = yc[j] - yc[i]; if ((di > 0 ? dO <= -2 : dO >= 2)) umk++; }
  }
  const werte = {
    clipNeu: r3(100 * clip / n), neuHell: r3(100 * (hellC - hellA) / n), neuDunkel: r3(100 * (dunkC - dunkA) / n),
    lichterZeichnung: hiN >= minBl ? r3(hiC / Math.max(hiA, 1e-6)) : null, tiefenZeichnung: loN >= minBl ? r3(loC / Math.max(loA, 1e-6)) : null,
    umkehr: paare ? r3(1000 * umk / paare) : 0,
  };
  return { ...bewerte(werte, opts), werte };
}

/** Welche Grenze ist verletzt? → { ok, grund, verletzt: string[] } (opts.nurClip: Clipping + Umkehr, opts.nurDetail: nur Clipping) */
export function bewerte(w, opts = {}) {
  const G = GRENZE, v = [];
  if (w.clipNeu > G.clipNeuProzent) v.push('clipNeu');
  if (!opts.nurDetail && w.umkehr > G.umkehrPromille) v.push('umkehr');
  if (!opts.nurClip && !opts.nurDetail) {
    if (w.neuHell > G.neuHellProzent) v.push('neuHell');
    if (w.lichterZeichnung != null && w.lichterZeichnung < G.lichterZeichnung) v.push('lichterZeichnung');
    if (w.neuDunkel > G.neuDunkelProzent) v.push('neuDunkel');
    if (w.tiefenZeichnung != null && w.tiefenZeichnung < G.tiefenZeichnung) v.push('tiefenZeichnung');
  }
  const hell = v.some((k) => k === 'neuHell' || k === 'lichterZeichnung' || k === 'clipNeu'), dunkel = v.some((k) => k === 'neuDunkel' || k === 'tiefenZeichnung');
  return { ok: v.length === 0, grund: !v.length ? null : hell ? 'hell' : dunkel ? 'dunkel' : 'umkehr', verletzt: v };
}

/** Wie weit ist ein Maß über seiner Grenze? (0 = hält) – für „nicht schlimmer als vorher“. */
function ueber(w, k) {
  const G = GRENZE, x = w?.[k];
  if (x == null) return 0;
  if (k === 'lichterZeichnung' || k === 'tiefenZeichnung') return Math.max(0, G[k] - x);
  return Math.max(0, x - G[k === 'clipNeu' ? 'clipNeuProzent' : k === 'umkehr' ? 'umkehrPromille' : k === 'neuHell' ? 'neuHellProzent' : 'neuDunkelProzent']);
}
const MASSE = ['clipNeu', 'umkehr', 'neuHell', 'lichterZeichnung', 'neuDunkel', 'tiefenZeichnung'];
/**
 * Darf der neue Zustand bleiben? Ja, wenn er alle Grenzen hält – oder (der alte Zustand verletzte schon etwas, z. B. ein
 * Look) wenn er kein verletztes Maß verschlechtert. alt/neu: Ergebnisse von tonPruefung.
 */
export function erlaubt(alt, neu, opts = {}) {
  if (neu.ok) return true;
  const ks = opts.nurDetail ? ['clipNeu'] : opts.nurClip ? ['clipNeu', 'umkehr'] : MASSE;
  for (const k of ks) { const a = ueber(alt?.werte, k), c = ueber(neu.werte, k); if (c > a + (k === 'umkehr' ? 0.3 : k.endsWith('Zeichnung') ? 0.01 : 0.05)) return false; }
  return true;
}

/** Größtes t in [0, 1] mit pruefe(t) === true (pruefe(0) gilt als erlaubt). n Halbierungen. Erst t = 1 versuchen. */
export async function sucheStaerke(pruefe, n = 6) {
  if (await pruefe(1)) return 1;
  let lo = 0, hi = 1;
  for (let i = 0; i < n; i++) { const t = 0.5 * (lo + hi); if (await pruefe(t)) lo = t; else hi = t; }
  return lo;
}

/** Zwischenwert zweier Werte gleicher Form: Zahlen linear, Objekte/Listen gleicher Länge rekursiv, sonst der neue Wert. */
export function zwischen(a, c, t) {
  if (typeof a === 'number' && typeof c === 'number' && isFinite(a) && isFinite(c)) return a + (c - a) * t;
  if (Array.isArray(a) && Array.isArray(c)) return a.length === c.length ? c.map((x, i) => zwischen(a[i], x, t)) : c;
  if (a && c && typeof a === 'object' && typeof c === 'object') { const o = {}; for (const k of Object.keys(c)) o[k] = k in a ? zwischen(a[k], c[k], t) : c[k]; return o; }
  return c;
}
/** Neutrale Werte neuer Regler-Schritte (Zahlen mit Standard → Standard, sonst bleibt der Wert, z. B. Temperatur). */
const NEUTRAL = { regler: () => REGLER_STANDARD, lokal: () => ({ regler: REGLER_STANDARD }), bereich: () => STANDARD.bereich };
function neutralVon(v, std) {
  if (typeof v === 'number') return typeof std === 'number' ? std : v;
  if (v && typeof v === 'object' && !Array.isArray(v)) { const o = {}; for (const k of Object.keys(v)) o[k] = neutralVon(v[k], std?.[k]); return o; }
  return v;
}
/**
 * Schritte „zwischen“ zwei Zuständen: gleiche Schritte (gleiche id) bekommen Zwischenwerte ihrer Zahlen; neue Regler/Masken/
 * Bereiche Zwischenwerte ab ihren neutralen Werten (der Regler zeigt dann den echten, begrenzten Wert), andere neue Schritte die
 * Deckkraft t. alt/neu: Schritt-Listen. → neue Liste (alt bleibt unverändert).
 */
export function zwischenSchritte(alt, neu, t) {
  const m = new Map((alt || []).map((s) => [s.id, s]));
  return (neu || []).map((s) => {
    let a = m.get(s.id);
    if (!a && NEUTRAL[s.art]) a = { ...s, params: neutralVon(s.params || {}, NEUTRAL[s.art]()) };
    if (!a) return { ...s, deckkraft: (s.deckkraft ?? 1) * t };
    if (JSON.stringify(a) === JSON.stringify(s)) return s;
    return { ...s, params: zwischen(a.params || {}, s.params || {}, t), deckkraft: zwischen(a.deckkraft ?? 1, s.deckkraft ?? 1, t) };
  });
}

/** Arten, deren Änderung die Grenze prüft ('voll'), nur auf Clipping/Umkehr ('clip'), nur auf Clipping ('detail') oder gar nicht (null). */
export function pruefArt(s) {
  if (!s) return null;
  if (s.art === 'lichtform') return 'voll';
  if (s.art === 'kunst') return (s.params?.stil === 'lowkey' || s.params?.stil === 'highkey') ? 'clip' : 'voll';
  if (['regler', 'lokal', 'bereich', 'plastik', 'auto-ton', 'kurve'].includes(s.art)) return 'voll';
  if (['mehrband', 'schaerfe'].includes(s.art)) return 'detail';   // Schärfe: nur neues Clipping (feine Texturen dürfen kontrastreicher werden)
  return null;   // Looks, Effekte, Hintergrund, Haarfarbe, Retusche: gewollte Gestaltung – bleiben in der Kette, werden aber nicht begrenzt
}
/** Regler-Werte, die Tonwerte bewegen (Farbe, Vignette, Korn, Schärfe usw. sind gewollte Gestaltung und lösen keine Prüfung aus). */
export const TON_REGLER = Object.freeze(['belichtung', 'kontrast', 'lichter', 'tiefen', 'weiss', 'schwarz', 'kurve', 'klarheit', 'dunst']);
/** Welche Prüfung braucht die Änderung von alt zu neu? → null | 'voll' | 'clip' */
export function pruefungFuer(alt, neu) {
  const m = new Map((alt || []).map((s) => [s.id, s])); let art = null;
  for (const s of neu || []) {
    const a = m.get(s.id);
    if (a && JSON.stringify(a) === JSON.stringify(s)) continue;
    if (a && s.art === 'regler' && a.an === s.an && a.deckkraft === s.deckkraft && JSON.stringify(a.maske) === JSON.stringify(s.maske)
      && TON_REGLER.every((k) => JSON.stringify(a.params?.[k]) === JSON.stringify(s.params?.[k]))) continue;   // nur Farbe/Effekte geändert
    const p = pruefArt(s); if (p === 'voll') return 'voll'; if (p === 'clip') art = 'clip'; else if (p === 'detail' && !art) art = 'detail';
  }
  return art;
}
/** Optionen für tonPruefung/erlaubt zur Prüf-Art. */
export const pruefOptionen = (art) => ({ nurClip: art === 'clip', nurDetail: art === 'detail' });
/** Text für die Meldung. */
export function grenzText(grund, anteil) {
  const wo = grund === 'dunkel' ? 'Tiefen würden absaufen' : grund === 'umkehr' ? 'Tonwerte würden kippen' : 'Lichter würden ausbrennen';
  if (anteil != null && anteil < 0.02) return `Grenze erreicht – ${wo}. Weiter geht es nicht.`;
  return anteil != null && anteil < 0.995 ? `Grenze erreicht – ${wo}. Auf ${Math.round(anteil * 100)} % begrenzt.` : `Grenze erreicht – ${wo}.`;
}
