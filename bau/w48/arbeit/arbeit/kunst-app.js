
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
  const lc0 = oertlicherKontrast(await probe(0), gew);
  let lo = 0.25, hi = 3, kal = 1, best = { kal: 1, q: 0, abw: Infinity, bild: null };
  for (let i = 0; i < 4; i++) {
    const bild = await probe(kal), q = oertlicherKontrast(bild, gew) / Math.max(lc0, 1e-3), abw = Math.abs(q - stil.ziel);
    if (abw < best.abw) best = { kal, q, abw, bild };
    if (q < stil.ziel) lo = kal; else hi = kal; kal = 0.5 * (lo + hi);
  }
  let kalLicht = 1, pr = tonPruefung(vorher, best.bild);
  for (let r = 0; r < 2 && (pr.clipNeu > 0.0005 || pr.farbton > 1.5); r++) { best.kal *= 0.8; kalLicht *= 0.85; best.bild = await probe(best.kal, kalLicht); pr = tonPruefung(vorher, best.bild); }
  return { ...basis, kal: Math.round(best.kal * 1000) / 1000, kalLicht: Math.round(kalLicht * 1000) / 1000,
    pruefung: { kontrastFaktor: +best.q.toFixed(3), ziel: stil.ziel, clipNeuProzent: +(pr.clipNeu * 100).toFixed(3), farbtonGrad: +pr.farbton.toFixed(2), ms: Math.round(performance.now() - t0) } };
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
  const w = { fein: u(v.fein, laut ? 22 : 32, 70), haare: u(v.haare, laut ? 30 : 42, 75), textur: u(v.textur, 26, 60), kanten: u(v.kanten, 28, 55), plastizitaet: u(v.plastizitaet, 30, 55),
    rauschSchwelle: Math.max(40, v.rauschSchwelle), halo: 65, hautschutz: 80, hautAuto: true, akzentRaster: K?.id || null };
  return { ...w, grund: v.grund };
}
