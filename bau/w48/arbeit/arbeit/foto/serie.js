// Bildwerk 1.0 – „Bestes Gesicht aus der Serie“ (Rechnung). REIN (kein DOM): läuft im Rechen-Worker (wk-rechnen) und in Node-Tests.
// Ablauf (PLAN-GESICHT.md B1–B7): Serie prüfen (Format, ECC-Ausrichtung, Inhalt, Aufnahmezeit) → Gesichter bewerten (Augen offen:
// EAR aus Gesichtspunkten oder – ohne Modell – Augen-Kontrast) → Spender ausrichten (starre Punkte bzw. Serien-Ausrichtung +
// örtliche Feinsuche) → Naht nach kleinster Differenz → Licht/Farbe über die Membran angleichen → weich mischen (zwei Bänder) →
// Nachprüfung. Ergebnis ist ein Flicken (RGBA, A = Deckung), den die Stufe 'serie' (STUFE.SERIE, vor der Retusche) anzeigt.
// Nur innerhalb einer geprüften Serie: dieselbe Szene, dieselbe Stelle im Bild. Ein Gesicht aus einem fremden Foto geht bewusst nicht.
import { ART, STUFE } from './typen.js';
import { flickenStufe, ausbreiten } from './entfernen.js';

export const STUFEN = Object.freeze([flickenStufe([ART.SERIE], 'serie', STUFE.SERIE)]);

/** Startwerte (eigene Festlegung, an echten Serien zu eichen). */
export const GRENZEN = Object.freeze({
  format: 0.02, massstab: [0.8, 1.25], drehungGrad: 10, verschiebung: 0.2, ncc: 0.5, ueberlappung: 0.7, zeitS: 60,
  augenZu: 0.6, lichtEV: 1, maxBilder: 8,
});

const kl = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const glatt = (a, b, x) => { const t = kl((x - a) / (b - a || 1e-9)); return t * t * (3 - 2 * t); };
const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
const enc = (v) => { v = v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(Math.max(0, v), 1 / 2.4) - 0.055; return kl(v) * 255; };
const LIN = new Float32Array(256); for (let i = 0; i < 256; i++) LIN[i] = lin(i);

// ================================================================ Aufnahmezeit (EXIF, nur DateTimeOriginal)
/**
 * Aufnahmezeit aus den ersten Bytes einer JPEG-Datei (APP1/Exif → IFD0 → Exif-IFD: 0x9003, 0x9291, 0x9011).
 * → { ms, mitZone } oder null (kein JPEG, keine Zeit). Es wird nichts außer der Zeit gelesen.
 */
export function zeitAus(puffer) {
  const u = puffer instanceof Uint8Array ? puffer : new Uint8Array(puffer); if (u.length < 12 || u[0] !== 0xff || u[1] !== 0xd8) return null;
  let o = 2;
  while (o + 4 < u.length) {
    if (u[o] !== 0xff) return null; const m = u[o + 1], len = (u[o + 2] << 8) | u[o + 3];
    if (m === 0xda || m === 0xd9) return null;
    if (m === 0xe1 && u[o + 4] === 0x45 && u[o + 5] === 0x78 && u[o + 6] === 0x69 && u[o + 7] === 0x66) return exifZeit(u, o + 10, Math.min(u.length, o + 2 + len));
    o += 2 + len;
  }
  return null;
}
function exifZeit(u, t0, ende) {
  const le = u[t0] === 0x49; if (!le && u[t0] !== 0x4d) return null;
  const r16 = (p) => (le ? u[p] | (u[p + 1] << 8) : (u[p] << 8) | u[p + 1]);
  const r32 = (p) => (le ? (u[p] | (u[p + 1] << 8) | (u[p + 2] << 16) | (u[p + 3] << 24)) >>> 0 : ((u[p] << 24) | (u[p + 1] << 16) | (u[p + 2] << 8) | u[p + 3]) >>> 0);
  const ifd = (off) => { const p = t0 + off, n = p + 2 <= ende ? r16(p) : 0, e = new Map(); for (let i = 0; i < n; i++) { const q = p + 2 + i * 12; if (q + 12 > ende) break; e.set(r16(q), { typ: r16(q + 2), anz: r32(q + 4), wert: q + 8 }); } return e; };
  const text = (e) => { if (!e || e.typ !== 2) return null; const p = e.anz > 4 ? t0 + r32(e.wert) : e.wert; let s = ''; for (let i = 0; i < e.anz - 1 && p + i < ende; i++) { const c = u[p + i]; if (!c) break; s += String.fromCharCode(c); } return s; };
  const i0 = ifd(r32(t0 + 4)), zeiger = i0.get(0x8769); if (!zeiger) return null;
  const ex = ifd(r32(zeiger.wert)), dt = text(ex.get(0x9003)); if (!dt) return null;
  const m = /^(\d{4}):(\d{2}):(\d{2}) (\d{2}):(\d{2}):(\d{2})/.exec(dt); if (!m) return null;
  const sub = text(ex.get(0x9291)), zone = text(ex.get(0x9011));
  const naiv = Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]) + (sub && /^\d+$/.test(sub) ? Math.round(Number('0.' + sub) * 1000) : 0);
  const z = zone && /^([+-])(\d{2}):(\d{2})$/.exec(zone), ms = z ? naiv - (z[1] === '-' ? -1 : 1) * ((+z[2]) * 60 + (+z[3])) * 60000 : naiv;
  return { ms, naiv, mitZone: !!z };
}
/** Zeitabstand in s, wenn beide Zeiten lesbar sind (sonst null). */
export function zeitAbstand(a, b) { if (!a || !b) return null; return Math.abs(a.mitZone && b.mitZone ? a.ms - b.ms : a.naiv - b.naiv) / 1000; }   // ohne Zeitzone: Ortszeit vergleichen

// ================================================================ Grau, Glätten, Abtasten
/** RGBA (BildU8) → Helligkeit 0..1 mit langer Seite kante (Kastenmittel). → { b, h, d } */
export function grau(bild, kante = 256) {
  const { b, h, daten } = bild, s = Math.min(1, kante / Math.max(b, h)), B = Math.max(1, Math.round(b * s)), H = Math.max(1, Math.round(h * s));
  const d = new Float32Array(B * H), n = new Float32Array(B * H);
  for (let y = 0; y < h; y++) { const yy = Math.min(H - 1, Math.floor((y * H) / h)); for (let x = 0; x < b; x++) { const xx = Math.min(B - 1, Math.floor((x * B) / b)), i = (y * b + x) * 4, j = yy * B + xx;
    d[j] += 0.2126 * LIN[daten[i]] + 0.7152 * LIN[daten[i + 1]] + 0.0722 * LIN[daten[i + 2]]; n[j]++; } }
  for (let j = 0; j < d.length; j++) d[j] = Math.sqrt(d[j] / Math.max(1, n[j]));   // wahrnehmungsnah (≈ Gamma 2)
  return { b: B, h: H, d };
}
function verkleinere(g) { const B = Math.max(1, g.b >> 1), H = Math.max(1, g.h >> 1), d = new Float32Array(B * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < B; x++) { let s = 0, k = 0; for (let v = 0; v < 2; v++) for (let u = 0; u < 2; u++) { const X = Math.min(g.b - 1, 2 * x + u), Y = Math.min(g.h - 1, 2 * y + v); s += g.d[Y * g.b + X]; k++; } d[y * B + x] = s / k; }
  return { b: B, h: H, d }; }
function glaette(g, r = 1) {
  if (r < 1) return g; const { b, h } = g, t = new Float32Array(b * h), o = new Float32Array(b * h);
  for (let y = 0; y < h; y++) { let s = 0, n = 0; const z = y * b; for (let x = -r; x < b; x++) { if (x + r < b) { s += g.d[z + x + r]; n++; } if (x - r - 1 >= 0) { s -= g.d[z + x - r - 1]; n--; } if (x >= 0) t[z + x] = s / n; } }
  for (let x = 0; x < b; x++) { let s = 0, n = 0; for (let y = -r; y < h; y++) { if (y + r < h) { s += t[(y + r) * b + x]; n++; } if (y - r - 1 >= 0) { s -= t[(y - r - 1) * b + x]; n--; } if (y >= 0) o[y * b + x] = s / n; } }
  return { b, h, d: o };
}
function abtast(d, b, h, x, y) {
  if (x < 0 || y < 0 || x > b - 1 || y > h - 1) return NaN;
  const x0 = Math.floor(x), y0 = Math.floor(y), x1 = Math.min(b - 1, x0 + 1), y1 = Math.min(h - 1, y0 + 1), fx = x - x0, fy = y - y0;
  return (d[y0 * b + x0] * (1 - fx) + d[y0 * b + x1] * fx) * (1 - fy) + (d[y1 * b + x0] * (1 - fx) + d[y1 * b + x1] * fx) * fy;
}
function gradient(g) {
  const { b, h, d } = g, gx = new Float32Array(b * h), gy = new Float32Array(b * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < b; x++) { const i = y * b + x;
    gx[i] = 0.5 * (d[y * b + Math.min(b - 1, x + 1)] - d[y * b + Math.max(0, x - 1)]); gy[i] = 0.5 * (d[Math.min(h - 1, y + 1) * b + x] - d[Math.max(0, y - 1) * b + x]); }
  return { gx, gy };
}
function betrag(g) { const { gx, gy } = gradient(g), d = new Float32Array(g.b * g.h); for (let i = 0; i < d.length; i++) d[i] = Math.hypot(gx[i], gy[i]); return { b: g.b, h: g.h, d }; }

// ================================================================ Lineare Algebra (6×6)
function loese(A, v, n) {   // Gauß mit Pivot, A n×n (Array von Arrays) → x oder null
  const M = A.map((r, i) => [...r, v[i]]);
  for (let c = 0; c < n; c++) {
    let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    if (Math.abs(M[p][c]) < 1e-12) return null; [M[c], M[p]] = [M[p], M[c]];
    for (let r = 0; r < n; r++) if (r !== c) { const f = M[r][c] / M[c][c]; for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]; }
  }
  return M.map((r, i) => r[n] / r[i]);
}

// ================================================================ ECC (Evangelidis & Psarakis 2008), affin, Vorwärts-additiv
/** Affin p = [a11, a12, tx, a21, a22, ty]: Vorlage-Pixel (x, y) → Bild-Pixel (a11 x + a12 y + tx, a21 x + a22 y + ty). */
export const wendeA = (p, x, y) => [p[0] * x + p[1] * y + p[2], p[3] * x + p[4] * y + p[5]];
export function invertiereA(p) { const det = p[0] * p[4] - p[1] * p[3] || 1e-12, a = p[4] / det, b = -p[1] / det, c = -p[3] / det, d = p[0] / det; return [a, b, -(a * p[2] + b * p[5]), c, d, -(c * p[2] + d * p[5])]; }
export function verketteA(p, q) { // erst q, dann p
  return [p[0] * q[0] + p[1] * q[3], p[0] * q[1] + p[1] * q[4], p[0] * q[2] + p[1] * q[5] + p[2], p[3] * q[0] + p[4] * q[3], p[3] * q[1] + p[4] * q[4], p[3] * q[2] + p[4] * q[5] + p[5]];
}
function eccStufe(T, I, maske, p, iter) {
  const { gx, gy } = gradient(I), n = T.b * T.h; let rho = 0;
  for (let it = 0; it < iter; it++) {
    const t = [], w = [], J = []; let mt = 0, mw = 0;
    for (let y = 0; y < T.h; y++) for (let x = 0; x < T.b; x++) {
      const i = y * T.b + x; if (maske && maske[i] < 0.5) continue;
      const [u, v] = wendeA(p, x, y), iw = abtast(I.d, I.b, I.h, u, v); if (Number.isNaN(iw)) continue;
      const ix = abtast(gx, I.b, I.h, u, v), iy = abtast(gy, I.b, I.h, u, v);
      t.push(T.d[i]); w.push(iw); J.push([ix * x, ix * y, ix, iy * x, iy * y, iy]); mt += T.d[i]; mw += iw;
    }
    const N = t.length; if (N < 0.15 * n || N < 50) return { p, rho: 0, ok: false };
    mt /= N; mw /= N;
    const H = Array.from({ length: 6 }, () => new Array(6).fill(0)), pt = new Array(6).fill(0), pw = new Array(6).fill(0); let tt = 0, ww = 0, tw = 0;
    for (let k = 0; k < N; k++) { const a = t[k] - mt, b = w[k] - mw, j = J[k]; tt += a * a; ww += b * b; tw += a * b;
      for (let r = 0; r < 6; r++) { pt[r] += j[r] * a; pw[r] += j[r] * b; for (let c = r; c < 6; c++) H[r][c] += j[r] * j[c]; } }
    for (let r = 0; r < 6; r++) for (let c = 0; c < r; c++) H[r][c] = H[c][r];
    rho = tw / Math.sqrt(tt * ww || 1e-12);
    const Hw = loese(H, pw, 6), Ht = loese(H, pt, 6); if (!Hw || !Ht) return { p, rho, ok: false };
    let pwHw = 0, ptHw = 0; for (let r = 0; r < 6; r++) { pwHw += pw[r] * Hw[r]; ptHw += pt[r] * Hw[r]; }
    const ld = tw - ptHw; if (ld <= 0) return { p, rho, ok: false };
    const lam = (ww - pwHw) / ld;
    // Fehlerprojektion: J^T (λ t − w) = λ pt − pw  →  Δp = H^-1 (λ pt − pw)
    const e = pt.map((v, r) => lam * v - pw[r]), dp = loese(H, e, 6); if (!dp) return { p, rho, ok: false };
    p = p.map((v, r) => v + dp[r]);
    if (Math.hypot(dp[2], dp[5]) < 0.01 && Math.hypot(dp[0], dp[1], dp[3], dp[4]) < 1e-4) break;
  }
  return { p, rho, ok: true };
}
/** NCC zweier gleich großer Felder (nur maske ≥ 0,5). */
function ncc(a, b, maske) { let ma = 0, mb = 0, n = 0; for (let i = 0; i < a.length; i++) { if (maske && maske[i] < 0.5) continue; if (Number.isNaN(b[i])) continue; ma += a[i]; mb += b[i]; n++; }
  if (n < 10) return { r: 0, n }; ma /= n; mb /= n; let aa = 0, bb = 0, ab = 0;
  for (let i = 0; i < a.length; i++) { if (maske && maske[i] < 0.5) continue; if (Number.isNaN(b[i])) continue; const x = a[i] - ma, y = b[i] - mb; aa += x * x; bb += y * y; ab += x * y; }
  return { r: ab / Math.sqrt(aa * bb || 1e-12), n }; }
function verzerre(I, p, B, H) { const o = new Float32Array(B * H); for (let y = 0; y < H; y++) for (let x = 0; x < B; x++) { const [u, v] = wendeA(p, x, y); o[y * B + x] = abtast(I.d, I.b, I.h, u, v); } return o; }

/**
 * Ausrichtung Vorlage (Hauptbild) → Bild (Serienbild) auf einer Pyramide (≈ 48 → 96 → 192 → Vollgröße der Graubilder).
 * maske: Float32 in Vorlage-Größe (Gesichter ausgeblendet). → { p (Vorlage-Pixel → Bild-Pixel), rho, ok }
 */
export function richteSerieAus(T, I, maske = null) {
  const pyrT = [T], pyrI = [I], pyrM = [maske ? { b: T.b, h: T.h, d: maske } : null];
  while (Math.max(pyrT[pyrT.length - 1].b, pyrT[pyrT.length - 1].h) > 56) {
    pyrT.push(verkleinere(pyrT[pyrT.length - 1])); pyrI.push(verkleinere(pyrI[pyrI.length - 1])); const m = pyrM[pyrM.length - 1]; pyrM.push(m ? verkleinere(m) : null);
  }
  const L = pyrT.length - 1, T0 = glaette(pyrT[L], 1), I0 = glaette(pyrI[L], 1), M0 = pyrM[L]?.d;
  // Grobsuche: Maßstab × Verschiebung (± 22 %), damit die ECC-Iteration im richtigen Tal beginnt
  const sx = I0.b / T0.b, sy = I0.h / T0.h; let best = { r: -2, p: [sx, 0, 0, 0, sy, 0] };
  const GT = betrag(T0), GI = betrag(I0);
  for (const s of [0.9, 0.95, 1, 1.05, 1.1]) {
    const R = Math.round(0.22 * T0.b);
    for (let dy = -R; dy <= R; dy += 1) for (let dx = -R; dx <= R; dx += 1) {
      const cx = T0.b / 2, cy = T0.h / 2, p = [sx * s, 0, sx * (cx - s * cx) + dx, 0, sy * s, sy * (cy - s * cy) + dy];
      const w = verzerre(GI, p, GT.b, GT.h), r = ncc(GT.d, w, M0).r; if (r > best.r) best = { r, p };
    }
  }
  let p = best.p, rho = 0, ok = true;
  for (let l = L; l >= 0; l--) {
    if (l < L) p = [p[0], p[1], p[2] * 2 - 0.5 * (p[0] + p[1] - 1), p[3], p[4], p[5] * 2 - 0.5 * (p[3] + p[4] - 1)];   // grob → fein: x_f = 2 x_c + 0,5
    const Tl = glaette(pyrT[l], l === 0 ? 1 : 0), Il = glaette(pyrI[l], l === 0 ? 1 : 0);
    const r = eccStufe(Tl, Il, pyrM[l]?.d || null, p, l === 0 ? 12 : 20); if (r.ok) p = r.p; rho = r.rho; if (l === 0) ok = r.ok;
  }
  return { p, rho, ok };
}
/** Vorlage-Pixel ↔ normierte Koordinaten: p in Graubild-Pixeln → q (normiert Haupt → normiert Serienbild). */
export function normiereA(p, T, I) {
  // x_px = x_n·Tb − 0,5 ; u_n = (u_px + 0,5) / Ib
  const a = [T.b, 0, -0.5, 0, T.h, -0.5], c = [1 / I.b, 0, 0.5 / I.b, 0, 1 / I.h, 0.5 / I.h];
  return verketteA(c, verketteA(p, a));
}

/** Gesichter (normierte Kästen) ×1,6 als 0 in einer Maske der Größe b×h, Rand 2 % ebenfalls 0. */
export function gesichtsMaske(b, h, kaesten = []) {
  const m = new Float32Array(b * h).fill(1), r = Math.round(0.02 * Math.max(b, h));
  for (let y = 0; y < h; y++) for (let x = 0; x < b; x++) if (x < r || y < r || x >= b - r || y >= h - r) m[y * b + x] = 0;
  for (const k of kaesten) { const cx = (k.x + k.b / 2) * b, cy = (k.y + k.h / 2) * h, rx = k.b * b * 0.8, ry = k.h * h * 0.8;
    for (let y = Math.max(0, Math.floor(cy - ry)); y < Math.min(h, Math.ceil(cy + ry)); y++) for (let x = Math.max(0, Math.floor(cx - rx)); x < Math.min(b, Math.ceil(cx + rx)); x++) m[y * b + x] = 0; }
  return m;
}

/**
 * Serienbild gegen das Hauptbild prüfen (B1). haupt/bild: Graubilder (grau()), opts: { kaesten (Gesichter, normiert), dt (s) }.
 * → { ok, grund, q (normiert Haupt → Serienbild), ncc, ueberlappung, massstab, drehung, verschiebung, dt }
 */
export function pruefePaar(haupt, bild, opts = {}) {
  const G = GRENZEN, vT = haupt.b / haupt.h, vI = bild.b / bild.h;
  if ((vT > 1) !== (vI > 1) && Math.abs(vT - 1) > 0.05) return { ok: false, grund: 'anderes Format (hoch/quer)' };
  if (Math.abs(vT / vI - 1) > G.format) return { ok: false, grund: 'anderes Seitenverhältnis' };
  if (opts.dt != null && opts.dt > G.zeitS) return { ok: false, grund: `zu weit auseinander (${Math.round(opts.dt)} s)`, dt: opts.dt };
  const M = gesichtsMaske(haupt.b, haupt.h, opts.kaesten || []);
  const r = richteSerieAus(haupt, bild, M), p = r.p;
  const det = p[0] * p[4] - p[1] * p[3], sx = bild.b / haupt.b, s = Math.sqrt(Math.abs(det)) / sx, dreh = (Math.atan2(p[3] - p[1], p[0] + p[4]) * 180) / Math.PI;
  const [mu, mv] = wendeA(p, haupt.b / 2, haupt.h / 2), versch = Math.hypot(mu / bild.b - 0.5, mv / bild.h - 0.5);
  // Inhalt: Kanten (Betrag des Gradienten) nach der Ausrichtung, außerhalb der Gesichter
  const GT = betrag(glaette(haupt, 1)), GI = betrag(glaette(bild, 1)), w = verzerre(GI, p, GT.b, GT.h);
  let drin = 0; for (let i = 0; i < w.length; i++) if (!Number.isNaN(w[i])) drin++;
  const ueber = drin / w.length, k = ncc(GT.d, w, M).r;
  const aus = { q: normiereA(p, haupt, bild), ncc: +k.toFixed(3), ueberlappung: +ueber.toFixed(3), massstab: +s.toFixed(3), drehung: +dreh.toFixed(2), verschiebung: +versch.toFixed(3), dt: opts.dt ?? null, rho: +r.rho.toFixed(3) };
  if (det <= 0 || s < G.massstab[0] || s > G.massstab[1]) return { ...aus, ok: false, grund: 'anderer Bildausschnitt (Maßstab)' };
  if (Math.abs(dreh) > G.drehungGrad) return { ...aus, ok: false, grund: 'zu stark gedreht' };
  if (versch > G.verschiebung) return { ...aus, ok: false, grund: 'zu weit verschoben' };
  if (ueber < G.ueberlappung) return { ...aus, ok: false, grund: 'zu wenig Überlappung' };
  if (k < G.ncc) return { ...aus, ok: false, grund: 'anderes Motiv' };
  return { ...aus, ok: true, grund: '' };
}
/** Ganze Serie prüfen: haupt + bilder (Graubilder), zeiten (optional, je Bild { ms, mitZone } | null). */
export function pruefeSerie(haupt, bilder, opts = {}) {
  return bilder.slice(0, GRENZEN.maxBilder - 1).map((g, i) => {
    const dt = zeitAbstand(opts.zeitHaupt, opts.zeiten?.[i]);
    try { return pruefePaar(haupt, g, { kaesten: opts.kaesten, dt }); } catch (e) { return { ok: false, grund: 'nicht lesbar', fehler: String(e?.message || e) }; }
  });
}

// ================================================================ Gesichter: Punkte, Bewertung, Ausrichtung
/** Starre Gesichtspunkte (Face-Mesh-Nummern), die sich mit dem Ausdruck kaum bewegen – Lider, Lippen und Kinn bleiben draußen. */
export const STARR = Object.freeze([10, 151, 9, 8, 168, 6, 197, 195, 5, 4, 1, 127, 356, 234, 454, 93, 323, 116, 345, 33, 133, 362, 263]);
const AUGE_R6 = [33, 160, 158, 133, 153, 144], AUGE_L6 = [362, 385, 387, 263, 373, 380];
export const OVAL = Object.freeze([10, 338, 297, 332, 284, 251, 389, 356, 454, 323, 361, 288, 397, 365, 379, 378, 400, 377, 152, 148, 176, 149, 150, 136, 172, 58, 132, 93, 234, 127, 162, 21, 54, 103, 67, 109]);
/** Punkt k eines Gesichts in Pixeln (B×H) – aus landmarken (normiert, x,y,z). */
const lmPx = (g, k, B, H) => [g.landmarken[k * 3] * B, g.landmarken[k * 3 + 1] * H];
const hatLm = (g) => !!g?.landmarken && g.landmarken.length >= 478 * 3;
/** Augen-Öffnung (EAR, Soukupová & Čech 2016) beider Augen. → [rechts, links] oder null */
export function ear(g, B, H) {
  if (!hatLm(g)) return null;
  const e = (idx) => { const p = idx.map((k) => lmPx(g, k, B, H)), d = (a, b) => Math.hypot(p[a][0] - p[b][0], p[a][1] - p[b][1]); return (d(1, 5) + d(2, 4)) / (2 * d(0, 3) || 1); };
  return [e(AUGE_R6), e(AUGE_L6)];
}
/** Augenpunkte (Pixel B×H): aus landmarken, sonst punkte5 (0, 1). → [[x,y],[x,y]] | null */
export function augen(g, B, H) {
  if (hatLm(g)) { const m = (idx) => { let x = 0, y = 0; for (const k of idx) { const p = lmPx(g, k, B, H); x += p[0]; y += p[1]; } return [x / idx.length, y / idx.length]; }; return [m(AUGE_R6), m(AUGE_L6)]; }
  const p = g?.punkte5; if (!p || p.length < 4) return null; return [[p[0] * B, p[1] * H], [p[2] * B, p[3] * H]];
}
/**
 * Augen-Kontrast (ohne Modell): offene Augen haben helles Weiß und dunkle Iris dicht beieinander, geschlossene sind Haut mit
 * Wimpernlinie. Maß = Quartilsabstand (p75 − p25) der Helligkeit im Augenfenster (geschätzt, kein Modell). bild: RGBA, a: Augenpunkte in dessen Pixeln.
 */
export function augenKontrast(bild, a) {
  if (!a) return null; const d = Math.hypot(a[1][0] - a[0][0], a[1][1] - a[0][1]); if (d < 6) return null;
  const rx = 0.2 * d, ry = 0.11 * d, w = [];
  for (const [cx, cy] of a) { const v = [];
    for (let y = Math.round(cy - ry); y <= Math.round(cy + ry); y++) for (let x = Math.round(cx - rx); x <= Math.round(cx + rx); x++) {
      if (x < 0 || y < 0 || x >= bild.b || y >= bild.h) continue; const i = (y * bild.b + x) * 4; v.push(0.2126 * bild.daten[i] + 0.7152 * bild.daten[i + 1] + 0.0722 * bild.daten[i + 2]); }
    if (v.length < 6) return null; v.sort((p, q) => p - q); w.push(v[Math.floor(v.length * 0.75)] - v[Math.floor(v.length * 0.25)]); }   // Quartilsabstand: eine dünne Wimpernlinie zählt kaum
  return Math.min(w[0], w[1]);
}
/** Kopfdrehung (Gieren, grob) aus Gesichtspunkten: Nase zur Augenmitte relativ zum Augenabstand → Grad (nur Vergleich). */
export function gieren(g, B, H) {
  const a = augen(g, B, H); if (!a) return null; let n;
  if (hatLm(g)) n = lmPx(g, 1, B, H); else if (g.punkte5?.length >= 6) n = [g.punkte5[4] * B, g.punkte5[5] * H]; else return null;
  const mx = (a[0][0] + a[1][0]) / 2, d = Math.hypot(a[1][0] - a[0][0], a[1][1] - a[0][1]) || 1;
  return (Math.asin(kl((n[0] - mx) / (0.55 * d), -1, 1)) * 180) / Math.PI;
}
/**
 * Varianten eines Gesichts bewerten (B2, je Person über die Serie normiert). werte: [{ ear?: [r,l], kontrast?, gieren? }] (Index 0 = Original).
 * → [{ punkte 0–100, augen 0–1, marke: 'Augen zu'|'schaut weg'|'', besser }]
 */
export function bewerteVarianten(werte) {
  const offen = werte.map((w) => (w?.ear ? Math.min(w.ear[0], w.ear[1]) : w?.kontrast ?? null));
  const max = Math.max(1e-6, ...offen.filter((v) => v != null));
  return werte.map((w, i) => {
    const o = offen[i] == null ? null : offen[i] / max, gi = w?.gieren == null ? 0 : Math.abs(w.gieren);
    const marke = o != null && o < GRENZEN.augenZu ? 'Augen zu' : gi > 20 ? 'schaut weg' : '';
    const punkte = Math.round(100 * ((o == null ? 0.7 : o) * 0.6 + (1 - kl(gi / 30)) * 0.4));
    return { punkte, augen: o == null ? null : +o.toFixed(3), marke, gieren: w?.gieren ?? null };
  });
}

/** Ähnlichkeit (Drehung + Maßstab + Verschiebung) von → nach, kleinste Quadrate mit 2 robusten Runden. → { p: affin, rest } */
export function aehnlich(von, nach) {
  let idx = von.map((_, i) => i), p = null, rest = Infinity;
  for (let runde = 0; runde < 3; runde++) {
    let mx = 0, my = 0, nx = 0, ny = 0; for (const i of idx) { mx += von[i][0]; my += von[i][1]; nx += nach[i][0]; ny += nach[i][1]; }
    const n = idx.length || 1; mx /= n; my /= n; nx /= n; ny /= n;
    let sxx = 0, sxy = 0, q = 0; for (const i of idx) { const x = von[i][0] - mx, y = von[i][1] - my, u = nach[i][0] - nx, v = nach[i][1] - ny; sxx += x * u + y * v; sxy += x * v - y * u; q += x * x + y * y; }
    const a = sxx / (q || 1e-9), b = sxy / (q || 1e-9);
    p = [a, -b, nx - (a * mx - b * my), b, a, ny - (b * mx + a * my)];
    const r = von.map((v, i) => { const [u, w] = wendeA(p, v[0], v[1]); return Math.hypot(u - nach[i][0], w - nach[i][1]); });
    const med = [...idx.map((i) => r[i])].sort((x, y) => x - y)[Math.floor(idx.length / 2)] || 0; rest = med;
    if (runde === 2 || idx.length < 4) break;
    const neu = idx.filter((i) => r[i] <= Math.max(2.5 * med, 0.5)); if (neu.length === idx.length || neu.length < 3) break; idx = neu;
  }
  return { p, rest };
}
/** Spender → Ziel (Pixel) aus Gesichtspunkten: starre Punkte, sonst Augen + Nase aus punkte5. → { p, rest } | null */
export function ausrichtungAusPunkten(spender, Bs, Hs, ziel, Bz, Hz) {
  if (hatLm(spender) && hatLm(ziel)) return aehnlich(STARR.map((k) => lmPx(spender, k, Bs, Hs)), STARR.map((k) => lmPx(ziel, k, Bz, Hz)));
  const p5 = (g, B, H) => (g?.punkte5?.length >= 6 ? [[g.punkte5[0] * B, g.punkte5[1] * H], [g.punkte5[2] * B, g.punkte5[3] * H], [g.punkte5[4] * B, g.punkte5[5] * H]] : null);
  const a = p5(spender, Bs, Hs), b = p5(ziel, Bz, Hz); if (!a || !b) return null;
  return aehnlich(a, b);
}

// ================================================================ Tausch (B4 Feinsuche, B5 Naht, B6 Angleich + Mischen, B7 Prüfung)
function lum8(bild) { const n = bild.b * bild.h, o = new Float32Array(n); for (let i = 0; i < n; i++) o[i] = 0.2126 * bild.daten[i * 4] + 0.7152 * bild.daten[i * 4 + 1] + 0.0722 * bild.daten[i * 4 + 2]; return o; }
function kastenF(src, b, h, r) { return glaette({ b, h, d: src }, Math.max(0, Math.round(r))).d; }
/** Form (Kern) → Radius r0(θ) je Winkel um die Mitte. form: { art: 'ellipse', cx, cy, rx, ry } | { art: 'polygon', punkte, cx?, cy? } */
function formRadien(form, N) {
  const r0 = new Float32Array(N);
  if (form.art === 'ellipse') { for (let k = 0; k < N; k++) { const t = (2 * Math.PI * k) / N, c = Math.cos(t), s = Math.sin(t); r0[k] = 1 / Math.sqrt((c * c) / (form.rx * form.rx) + (s * s) / (form.ry * form.ry)); } return { cx: form.cx, cy: form.cy, r0 }; }
  const P = form.punkte; let cx = form.cx, cy = form.cy; if (cx == null) { cx = 0; cy = 0; for (const [x, y] of P) { cx += x; cy += y; } cx /= P.length; cy /= P.length; }
  for (let k = 0; k < N; k++) {   // Strahl vom Mittelpunkt: weitester Schnitt mit dem Polygon
    const t = (2 * Math.PI * k) / N, dx = Math.cos(t), dy = Math.sin(t); let best = 0;
    for (let i = 0; i < P.length; i++) { const [x1, y1] = P[i], [x2, y2] = P[(i + 1) % P.length], ex = x2 - x1, ey = y2 - y1, den = dx * ey - dy * ex; if (Math.abs(den) < 1e-9) continue;
      const u = ((x1 - cx) * ey - (y1 - cy) * ex) / den, v = ((x1 - cx) * dy - (y1 - cy) * dx) / den; if (u > 0 && v >= 0 && v <= 1 && u > best) best = u; }
    r0[k] = best || 1;
  }
  return { cx, cy, r0 };
}
/** Örtliche Feinsuche (Verschiebung, ganze + Subpixel) des Spenders auf dem Ring um den Kern (Kopfumriss, Haare). */
function feinsuche(LZ, LS, b, h, f, R) {
  const s = Math.max(1, Math.round(Math.max(b, h) / 192)), B = Math.ceil(b / s), H = Math.ceil(h / s);
  const klein = (L) => { const o = new Float32Array(B * H), n = new Float32Array(B * H); for (let y = 0; y < h; y++) for (let x = 0; x < b; x++) { const j = Math.floor(y / s) * B + Math.floor(x / s); o[j] += L[y * b + x]; n[j]++; } for (let j = 0; j < o.length; j++) o[j] /= n[j] || 1; return o; };
  const gz = betrag({ b: B, h: H, d: klein(LZ) }).d, gs = betrag({ b: B, h: H, d: klein(LS) }).d;
  const ring = new Float32Array(B * H), N = f.r0.length;
  for (let y = 0; y < H; y++) for (let x = 0; x < B; x++) { const X = (x + 0.5) * s - f.cx, Y = (y + 0.5) * s - f.cy, t = Math.atan2(Y, X), k = ((Math.round((t / (2 * Math.PI)) * N) % N) + N) % N, r = Math.hypot(X, Y) / f.r0[k]; ring[y * B + x] = r > 0.7 && r < 1.45 ? 1 : 0; }
  const Rk = Math.max(1, Math.round(R / s)); let best = { r: -2, dx: 0, dy: 0 }; const tab = new Map();
  for (let dy = -Rk; dy <= Rk; dy++) for (let dx = -Rk; dx <= Rk; dx++) {
    const w = new Float32Array(B * H); for (let y = 0; y < H; y++) for (let x = 0; x < B; x++) { const X = x + dx, Y = y + dy; w[y * B + x] = X < 0 || Y < 0 || X >= B || Y >= H ? NaN : gs[Y * B + X]; }
    const r = ncc(gz, w, ring).r; tab.set(`${dx},${dy}`, r); if (r > best.r) best = { r, dx, dy };
  }
  // Subpixel (Parabel je Achse)
  const sub = (a, m, c) => { const d = a - 2 * m + c; return Math.abs(d) < 1e-9 ? 0 : kl(0.5 * (a - c) / d, -0.5, 0.5); };
  const g = (dx, dy) => tab.get(`${dx},${dy}`) ?? best.r;
  const fx = sub(g(best.dx - 1, best.dy), best.r, g(best.dx + 1, best.dy)), fy = sub(g(best.dx, best.dy - 1), best.r, g(best.dx, best.dy + 1));
  const ohne = tab.get('0,0') ?? best.r;
  // Nur verschieben, wenn es den Ring deutlich besser deckt (sonst bleibt die Ausrichtung aus Serie/Punkten)
  if (best.r - ohne < 0.02) return { dx: 0, dy: 0, r: ohne, r0: ohne };
  return { dx: (best.dx + fx) * s, dy: (best.dy + fy) * s, r: best.r, r0: ohne };
}
function verschiebeRGBA(bild, dx, dy) {
  if (!dx && !dy) return bild; const { b, h, daten } = bild, o = new Uint8ClampedArray(daten.length);
  for (let y = 0; y < h; y++) for (let x = 0; x < b; x++) {
    const u = kl(x + dx, 0, b - 1), v = kl(y + dy, 0, h - 1), x0 = Math.floor(u), y0 = Math.floor(v), x1 = Math.min(b - 1, x0 + 1), y1 = Math.min(h - 1, y0 + 1), fx = u - x0, fy = v - y0, i = (y * b + x) * 4;
    for (let k = 0; k < 4; k++) o[i + k] = (daten[(y0 * b + x0) * 4 + k] * (1 - fx) + daten[(y0 * b + x1) * 4 + k] * fx) * (1 - fy) + (daten[(y1 * b + x0) * 4 + k] * (1 - fx) + daten[(y1 * b + x1) * 4 + k] * fx) * fy;
  }
  return { b, h, daten: o };
}
function oklab8(r, g, b) {
  const R = LIN[r], G = LIN[g], B = LIN[b];
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B), m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B), s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}

/**
 * Tausch rechnen. d: { ziel: RGBA, spender: RGBA (gleiche Größe, schon grob ausgerichtet), form (Kern in Pixeln),
 *   uebergang 0–1 (Std 0,5), suche: px (örtliche Feinsuche, Std 4 % der Form), augenZiel/augenSpender: Augenpunkte (optional, für die Prüfung) }
 * → { flicken: RGBA (A = Deckung), pruefung: { ok, gruende[], nahtDE, nahtGrad, ueberschwinger, lichtEV, verschiebung, augenVorher, augenNachher } }
 */
export function tausch(d) {
  const Z = d.ziel, { b, h } = Z, n = b * h, N = 192, J = 28;
  const f = formRadien(d.form, N), rMittel = f.r0.reduce((s, v) => s + v, 0) / N;
  // B4 Feinsuche: Ring um den Kern
  const LZ = lum8(Z); let S = d.spender;
  const fF = d.suchForm ? formRadien(d.suchForm, N) : f, rSuch = fF.r0.reduce((q, v) => q + v, 0) / N;   // Feinsuche am ganzen Gesicht (mehr Umriss als nur die Augen)
  const fs = d.suche === 0 ? { dx: 0, dy: 0, r: 0, r0: 0 } : feinsuche(LZ, lum8(S), b, h, fF, d.suche ?? Math.max(4, 0.1 * rSuch));
  S = verschiebeRGBA(S, fs.dx, fs.dy);
  const LS = lum8(S);
  // grober Licht-Unterschied (für die Naht-Kosten): Mittel im Ring
  // B5 Naht: Band 0,8 … 1,2 × Kern, Kosten = |S − Z| + |∇(S − Z)| (nach grobem Helligkeits-Angleich), DP über die Winkel
  const diff = new Float32Array(n); let sZ = 0, sS = 0, k0 = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < b; x++) { const X = x - f.cx, Y = y - f.cy, t = Math.atan2(Y, X), kk = ((Math.round((t / (2 * Math.PI)) * N) % N) + N) % N, r = Math.hypot(X, Y) / f.r0[kk]; if (r > 0.8 && r < 1.2) { sZ += LZ[y * b + x]; sS += LS[y * b + x]; k0++; } }
  const off = k0 ? (sZ - sS) / k0 : 0; for (let i = 0; i < n; i++) diff[i] = LS[i] + off - LZ[i];
  const dg = gradient({ b, h, d: diff }), kosten = new Float32Array(N * J);
  for (let k = 0; k < N; k++) { const t = (2 * Math.PI * k) / N, c = Math.cos(t), s = Math.sin(t);
    for (let j = 0; j < J; j++) { const rr = f.r0[k] * (0.8 + (0.4 * j) / (J - 1)), x = f.cx + c * rr, y = f.cy + s * rr;
      const a = abtast(diff, b, h, x, y), gx = abtast(dg.gx, b, h, x, y), gy = abtast(dg.gy, b, h, x, y);
      kosten[k * J + j] = Number.isNaN(a) ? 400 : Math.abs(a) + 2 * Math.hypot(gx, gy) + 0.4 * Math.abs(j - (J - 1) / 2); } }
  let bestPfad = null, bestK = Infinity;
  for (const j0 of [Math.round(J * 0.3), Math.round(J * 0.5), Math.round(J * 0.7)]) {
    const D = new Float32Array(N * J).fill(Infinity), V = new Int8Array(N * J); D[j0] = kosten[j0];
    for (let k = 1; k < N; k++) for (let j = 0; j < J; j++) { let m = Infinity, w = 0; for (const dj of [-1, 0, 1]) { const q = j + dj; if (q < 0 || q >= J) continue; const v = D[(k - 1) * J + q] + (dj ? 0.6 : 0); if (v < m) { m = v; w = dj; } } D[k * J + j] = m + kosten[k * J + j]; V[k * J + j] = w; }
    let jE = j0, mE = Infinity; for (const dj of [-1, 0, 1]) { const q = j0 + dj; if (q >= 0 && q < J && D[(N - 1) * J + q] < mE) { mE = D[(N - 1) * J + q]; jE = q; } }
    if (mE < bestK) { bestK = mE; const pf = new Int16Array(N); let j = jE; for (let k = N - 1; k >= 0; k--) { pf[k] = j; j += V[k * J + j]; } bestPfad = pf; }
  }
  const RN = new Float32Array(N); for (let k = 0; k < N; k++) { let s = 0; for (let q = -3; q <= 3; q++) { const kk = (k + q + N) % N; s += f.r0[kk] * (0.8 + (0.4 * bestPfad[kk]) / (J - 1)); } RN[k] = s / 7; }
  // Deckung: weiche Kante um die Naht (Übergang)
  const ue = kl(d.uebergang ?? 0.5), feder = Math.max(1.5, rMittel * (0.025 + 0.06 * ue));
  const A1 = new Float32Array(n), rad = new Float32Array(n);
  for (let y = 0; y < h; y++) for (let x = 0; x < b; x++) { const X = x - f.cx, Y = y - f.cy, t = Math.atan2(Y, X), u = ((t / (2 * Math.PI)) * N + N) % N, k = Math.floor(u), w = u - k, R = RN[k % N] * (1 - w) + RN[(k + 1) % N] * w, r = Math.hypot(X, Y), i = y * b + x;
    rad[i] = r / R; A1[i] = 1 - glatt(R - feder, R + feder, r); }
  // B6 Licht und Farbe: Verhältnis (linear) auf einem Ring knapp außerhalb der Naht, robust (unter dem 80. Perzentil), ins Innere ausgebreitet
  const bekannt = new Float32Array(n), ringI = [];
  for (let i = 0; i < n; i++) if (rad[i] > 1.04 && rad[i] < 1.22) ringI.push(i);
  const ad = ringI.map((i) => Math.abs(LS[i] - LZ[i])).sort((p, q) => p - q), schwelle = ad.length ? ad[Math.floor(ad.length * 0.8)] : Infinity;
  for (const i of ringI) if (Math.abs(LS[i] - LZ[i]) <= schwelle) bekannt[i] = 1;
  let evSumme = 0, evN = 0;
  const korr = [0, 1, 2].map((c) => { const w = new Float32Array(n);
    for (let i = 0; i < n; i++) if (bekannt[i]) { const v = Math.log((LIN[Z.daten[i * 4 + c]] + 0.004) / (LIN[S.daten[i * 4 + c]] + 0.004)); w[i] = kl(v, -Math.LN2 * 1.5, Math.LN2 * 1.5); if (c === 1) { evSumme += w[i]; evN++; } }
    return glaette({ b, h, d: ausbreiten(w, bekannt, b, h) }, Math.round(rMittel * 0.06)).d; });
  const lichtEV = evN ? evSumme / evN / Math.LN2 : 0;
  const Sk = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) for (let c = 0; c < 3; c++) { const g = kl(korr[c][i], -Math.LN2 * GRENZEN.lichtEV, Math.LN2 * GRENZEN.lichtEV); Sk[i * 3 + c] = enc(LIN[S.daten[i * 4 + c]] * Math.exp(g)); }
  // Mischen in zwei Bändern (Laplace-Prinzip): Grobes breit, Feines schmal überblenden → keine Geisterbilder, keine harte Kante
  const sigma = Math.max(2, rMittel * 0.08), A2 = kastenF(kastenF(A1, b, h, feder * 1.5), b, h, feder * 1.5);
  const ZK = [0, 1, 2].map((c) => { const a = new Float32Array(n); for (let i = 0; i < n; i++) a[i] = Z.daten[i * 4 + c]; return a; });
  const SK = [0, 1, 2].map((c) => { const a = new Float32Array(n); for (let i = 0; i < n; i++) a[i] = Sk[i * 3 + c]; return a; });
  const tief = (a) => kastenF(kastenF(a, b, h, sigma), b, h, sigma);
  const ZT = ZK.map(tief), ST = SK.map(tief);
  const aus = new Uint8ClampedArray(n * 4), erg = new Float32Array(n * 3);
  let ueberschw = 0, flaeche = 0;
  for (let i = 0; i < n; i++) {
    const ah = A1[i], al = Math.max(A2[i], ah * 0.999), A = Math.max(ah, al);
    for (let c = 0; c < 3; c++) {
      const zt = ZT[c][i], st = ST[c][i], z = ZK[c][i], s = SK[c][i];
      const r = z + ah * ((s - st) - (z - zt)) + al * (st - zt); erg[i * 3 + c] = r;
      const lo = Math.min(z, s) - 2, hi = Math.max(z, s) + 2; if (A > 0.02 && (r < lo || r > hi)) ueberschw++;
      aus[i * 4 + c] = A > 0.002 ? kl(z + (r - z) / A, 0, 255) : z;
    }
    if (A > 0.02) flaeche++;
    aus[i * 4 + 3] = A * 255 + 0.5;
  }
  // B7 Nachprüfung: Naht (Farbsprung innen/außen gegen das Original, Kanten-Energie im Saum), Überschwinger, Licht
  let dE = 0, dE0 = 0, gN = 0, g0 = 0, m = 0;
  for (let k = 0; k < N; k += 2) { const t = (2 * Math.PI * k) / N, c = Math.cos(t), s = Math.sin(t), R = RN[k];
    const p = (rr) => [Math.round(f.cx + c * rr), Math.round(f.cy + s * rr)], [xi, yi] = p(R - feder - 2), [xa, ya] = p(R + feder + 2);
    if (xi < 0 || yi < 0 || xa < 0 || ya < 0 || xi >= b || xa >= b || yi >= h || ya >= h) continue;
    const ii = yi * b + xi, ia = ya * b + xa, lab = (arr, j) => oklab8(Math.round(kl(arr(j, 0), 0, 255)), Math.round(kl(arr(j, 1), 0, 255)), Math.round(kl(arr(j, 2), 0, 255)));
    const E = (j, c2) => erg[j * 3 + c2], O = (j, c2) => Z.daten[j * 4 + c2];
    const e1 = lab(E, ii), e2 = lab(E, ia), o1 = lab(O, ii), o2 = lab(O, ia);
    dE += Math.hypot(e1[0] - e2[0], e1[1] - e2[1], e1[2] - e2[2]) * 100; dE0 += Math.hypot(o1[0] - o2[0], o1[1] - o2[1], o1[2] - o2[2]) * 100; m++;
    for (let rr = R - feder; rr <= R + feder; rr += 1) { const [x, y] = p(rr); if (x < 1 || y < 1 || x >= b - 1 || y >= h - 1) continue; const j = y * b + x;
      const le = (q) => 0.2126 * erg[q * 3] + 0.7152 * erg[q * 3 + 1] + 0.0722 * erg[q * 3 + 2];
      gN += Math.hypot(le(j + 1) - le(j - 1), le(j + b) - le(j - b)); g0 += Math.hypot(LZ[j + 1] - LZ[j - 1], LZ[j + b] - LZ[j - b]); }
  }
  const nahtDE = m ? Math.max(0, (dE - dE0) / m) : 0, nahtGrad = g0 > 0 ? gN / g0 : 1, uebAnteil = flaeche ? ueberschw / (flaeche * 3) : 0;
  const gruende = [];
  if (Math.abs(lichtEV) > GRENZEN.lichtEV) gruende.push('Licht zu unterschiedlich (z. B. Blitz in nur einem Foto)');
  if (nahtDE > 4) gruende.push('Farbe am Rand passt nicht sauber');
  if (nahtGrad > 1.6) gruende.push('sichtbare Kante am Rand');
  // Augen nachher (ohne Modell: Kontrast im Augenfenster des Ergebnisses)
  let augenNachher = null, augenVorher = null;
  if (d.augenZiel) { const R8 = { b, h, daten: new Uint8ClampedArray(n * 4) }; for (let i = 0; i < n; i++) { for (let c = 0; c < 3; c++) R8.daten[i * 4 + c] = erg[i * 3 + c]; R8.daten[i * 4 + 3] = 255; }
    augenNachher = augenKontrast(R8, d.augenZiel); augenVorher = augenKontrast(Z, d.augenZiel); }
  return { flicken: { b, h, daten: aus }, pruefung: { ok: gruende.length === 0, gruende, nahtDE: +nahtDE.toFixed(2), nahtGrad: +nahtGrad.toFixed(3), ueberschwinger: +uebAnteil.toFixed(4),
    lichtEV: +lichtEV.toFixed(2), verschiebung: [+fs.dx.toFixed(2), +fs.dy.toFixed(2)], ringNcc: [+(fs.r0 || 0).toFixed(3), +(fs.r || 0).toFixed(3)], augenVorher, augenNachher } };
}

/**
 * Bereich (Kern) für einen Tausch in Ausschnitt-Pixeln. g: Gesicht (normiert in der Quelle), umrechnen(x,y) → Ausschnitt-Pixel,
 * bereich 'augen' | 'gesicht'. Ohne Gesichtspunkte: Ellipsen aus Kasten bzw. Augenpunkten. Mit Gesichtspunkten: Oval × 0,92.
 */
export function bereichForm(g, B, H, umrechnen, bereich = 'gesicht') {
  const a = augen(g, B, H)?.map(([x, y]) => umrechnen(x, y));
  if (bereich === 'augen' && a) {
    const cx = (a[0][0] + a[1][0]) / 2, cy = (a[0][1] + a[1][1]) / 2, d = Math.hypot(a[1][0] - a[0][0], a[1][1] - a[0][1]);
    return { art: 'ellipse', cx, cy: cy - 0.12 * d, rx: 0.95 * d, ry: 0.5 * d };
  }
  if (hatLm(g)) {
    const P = OVAL.map((k) => umrechnen(...lmPx(g, k, B, H))); let cx = 0, cy = 0; for (const [x, y] of P) { cx += x; cy += y; } cx /= P.length; cy /= P.length;
    return { art: 'polygon', cx, cy, punkte: P.map(([x, y]) => [cx + (x - cx) * 0.92, cy + (y - cy) * 0.92]) };
  }
  const k = g.box, [x0, y0] = umrechnen(k.x * B, k.y * H), [x1, y1] = umrechnen((k.x + k.b) * B, (k.y + k.h) * H);
  return { art: 'ellipse', cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 - (y1 - y0) * 0.03, rx: Math.abs(x1 - x0) * 0.4, ry: Math.abs(y1 - y0) * 0.42 };
}
