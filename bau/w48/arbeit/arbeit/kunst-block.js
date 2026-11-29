// ---------------- 6) Kunstwerk (0.8)
/**
 * Stile (eigene Startwerte, an künstlichen Testbildern abgestimmt – an echten Fotos zu prüfen):
 * ev = [Motiv auf, Umgebung ab, Rand ab] in Blenden · form/mitte = Formen-Bänder · fein = feine Bänder · farbe · kurve = S-Kurve
 * ziel = gewünschter Anstieg des örtlichen Kontrasts im Motiv durch Formen/Details (Kalibrierung beim Antippen)
 * modus 1 Low-Key (Umgebung → zielUmgebung, kodiert ≈ Zone I–II), 2 High-Key (Umgebung → Zone VII–VIII, Tiefen im Motiv auf).
 */
export const KUNST_STILE = Object.freeze({
  natuerlich: { titel: 'Natürlich', ev: [0.30, 0.35, 0.30], form: 1.4, mitte: 0.9, fein: 0.75, farbe: 0.45, kurve: 0.12, ziel: 1.28, modus: 0 },
  plastisch: { titel: 'Plastisch', ev: [0.42, 0.50, 0.40], form: 2.0, mitte: 1.2, fein: 0.9, farbe: 0.6, kurve: 0.2, ziel: 1.42, modus: 0 },
  dramatisch: { titel: 'Dramatisch', ev: [0.50, 0.85, 0.55], form: 2.6, mitte: 1.5, fein: 1.0, farbe: 0.75, kurve: 0.32, ziel: 1.6, modus: 0 },
  lowkey: { titel: 'Low-Key', ev: [0.18, 0.0, 0.35], form: 1.8, mitte: 1.1, fein: 0.9, farbe: 0.55, kurve: 0.24, ziel: 1.38, modus: 1, zielUmgebung: 0.14 },
  highkey: { titel: 'High-Key', ev: [0.10, 0.0, 0.0], form: 1.0, mitte: 0.8, fein: 0.9, farbe: 0.4, kurve: 0.04, ziel: 1.18, modus: 2, zielUmgebung: 0.84, tiefenAuf: 0.6 },
});
const KUNST_FEIN = [0.45, 0.55, 0.35];   // feine Bänder fein/haare/textur bei Stil-Wert 1 (wie Mehrband-Regler 45/55/35)
const KU = (s) => ({ ...STANDARD.kunst, ...(s.params || {}) });
function kunstWerte(p) {
  const stil = KUNST_STILE[p.stil] || KUNST_STILE.plastisch, st = klemme(zahl(p.staerke, 100) / 100, 0, 1.5);
  const f = (id) => klemme(zahl(p.fein?.[id], 50) / 50, 0, 2), kal = klemme(zahl(p.kal, 1), 0, 3), kl = klemme(zahl(p.kalLicht, 1), 0.3, 1.2), m = p.mess || {};
  const eBg = klemme(zahl(m.eBg, 0.45), 0.02, 0.98);
  let lk = [0, 0];
  if (stil.modus === 1) lk = [klemme(Math.log2(linear(stil.zielUmgebung) / linear(eBg)), -3.2, -0.5) * f('umgebung'), 0];
  if (stil.modus === 2) lk = [klemme(Math.log2(linear(stil.zielUmgebung) / linear(eBg)), 0.3, 2.6) * f('umgebung'), stil.tiefenAuf * f('licht')];
  return { stil, st, modus: stil.modus, lk, ev: [stil.ev[0] * f('licht') * kl, stil.ev[1] * f('umgebung') * kl, stil.ev[2] * f('umgebung') * kl],
    kF: [stil.form * kal * f('form'), stil.mitte * kal * f('form'), stil.fein * f('details'), stil.farbe * f('farbe')], kurve: stil.kurve };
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
    st: w.st, ev: w.ev, kF: w.kF, gB, tau, tauK: [0.3, 0.6].map((f) => Math.max(0.002, f * sig)), kKurve: w.kurve,
    pv: klemme(ctx.analyse?.belichtung?.p50 ?? 0.42, 0.25, 0.42), lk: w.lk, reg, seiten: gesB / gesH, ueber: 0.02 + 0.25 * 0.35,
  }, { ein, Lt, G1: G[0], G2: G[1], G3: G[2], mm, karte: karte || Lt, mk: mk || Lt, haut: ht || Lt });
  for (const t of new Set([Lt, ...G, mm])) if (t) ctx.frei(t);
  if (zeige) ctx.anzeigeFertig = true;
  return maskiere(ctx, ein, o, maske);
}
function randKunst(s, ks, probe) { const px = probe?.pxProQuelle ?? 1; return Math.ceil(3 * sigmaEff(px)[2].s) + 8 + 4; }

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
  const gs = opts.gesichter || [], F = new Float32Array(n), AK = new Float32Array(n);
  const blob = (cx, cy, r, w) => { const R = r * b; if (R < 0.5) return; for (let y = Math.max(0, Math.floor(cy * h - 2 * R)); y <= Math.min(h - 1, Math.ceil(cy * h + 2 * R)); y++) for (let x = Math.max(0, Math.floor(cx * b - 2 * R)); x <= Math.min(b - 1, Math.ceil(cx * b + 2 * R)); x++) {
    const dd = Math.hypot(x + 0.5 - cx * b, y + 0.5 - cy * h) / R, i = y * b + x, v = w * (1 - glatt(0.6, 1.6, dd)); if (v > AK[i]) AK[i] = v; } };
  for (const g of gs) {
    const bx = g.box; if (!bx) continue; const cx = bx.x + bx.b / 2, cy = bx.y + bx.h / 2;
    for (let y = 0; y < h; y++) for (let x = 0; x < b; x++) {
      const u = (x + 0.5) / b, v = (y + 0.5) / h, i = y * b + x;
      const dd = Math.hypot((u - cx) / (0.62 * bx.b), (v - cy) / (0.72 * bx.h)); let w = 1 - glatt(0.85, 1.45, dd);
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
  const akW = gaussF(AK, b, h, 0.6), d = new Uint8Array(n * 4);
  let sM = 0, sEM = 0, sU = 0, sEU = 0;
  for (let i = 0; i < n; i++) {
    const m = klemme(Mw[i] * 1.15), x = i % b, y = (i / b) | 0;
    const hs = hautM ? lies(hautM, x, y) : HT[i] * (P ? Math.max(0.15, lies(P, x, y)) : gs.length ? Math.max(0.15, F[i]) : 0.6);
    d[i * 4] = Math.round(m * 255); d[i * 4 + 1] = Math.round(klemme(akW[i]) * 255); d[i * 4 + 2] = Math.round(klemme(hs) * 255); d[i * 4 + 3] = 255;
    sM += m; sEM += m * E[i]; sU += 1 - m; sEU += (1 - m) * E[i];
  }
  const mess = { eMo: +(sEM / Math.max(sM, 1e-6)).toFixed(4), eBg: +(sEU / Math.max(sU, 1e-6)).toFixed(4), anteil: +(sM / n).toFixed(3), person: !!P, gesichter: gs.length };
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
