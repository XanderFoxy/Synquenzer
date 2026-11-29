// Selbst erzeugtes Testbild (kein fremdes Foto): Himmel oben, Wand/Wiese unten, Holztisch (hautähnlich!), Person mit Gesicht,
// Hals, rotem Hemd, zwei Armen (einer mit Schatten über dem Unterarm) und Händen, dunkle Haare. Dazu Wahrheits-Masken und eine
// absichtlich ungenaue Klassen-Karte wie vom Modell (grob, Unterarm im Schatten als Kleidung, Hand halb verpasst).
export function testbild(B = 1024, H = 768) {
  const n = B * H, daten = new Float32Array(n * 4), wahr = { haut: new Uint8Array(n), himmel: new Uint8Array(n), person: new Uint8Array(n) };
  let s = 12345; const rnd = () => { s = (Math.imul(s, 1103515245) + 12345) >>> 0; return s / 4294967296; };
  const lin = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const ell = (x, y, cx, cy, rx, ry) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1;
  // Kapsel (Arm): Strecke a→b mit Radius r
  const kapsel = (x, y, ax, ay, bx, by, r) => { const dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy))); return Math.hypot(x - ax - t * dx, y - ay - t * dy) <= r; };
  const sx = B / 1024, sy = H / 768;
  for (let y = 0; y < H; y++) for (let x = 0; x < B; x++) {
    const X = x / sx, Y = y / sy, i = y * B + x; let rgb, art = 'hg';
    if (Y < 300) { const t = Y / 300; rgb = [0.35 + 0.35 * t, 0.55 + 0.3 * t, 0.9 + 0.05 * t]; art = 'himmel'; }       // Himmel (sRGB)
    else if (Y < 520) { const k = ((X >> 4) + (Y >> 3)) & 1 ? 0.62 : 0.58; rgb = [k, k * 0.97, k * 0.92]; }          // Wand mit Fugen
    else rgb = [0.25 + 0.05 * Math.sin(X * 0.3), 0.45 + 0.05 * Math.sin(Y * 0.5), 0.2];                              // Wiese
    if (X > 700 && X < 1000 && Y > 560 && Y < 700) rgb = [0.72 + 0.05 * Math.sin(X * 0.2), 0.5, 0.33];              // Holztisch (hautähnlich)
    // Person
    const haare = ell(X, Y, 420, 170, 95, 95) && Y < 175;
    const gesicht = ell(X, Y, 420, 205, 72, 92);
    const hals = X > 385 && X < 455 && Y > 280 && Y < 330;
    const hemd = (X > 300 && X < 540 && Y > 320 && Y < 768) && !(Y > 700 && (X < 330 || X > 510));
    const armL = kapsel(X, Y, 310, 340, 210, 560, 34), armR = kapsel(X, Y, 530, 340, 640, 560, 34);
    const handL = ell(X, Y, 205, 595, 30, 38), handR = ell(X, Y, 650, 595, 30, 38);
    let haut = false, schatten = 1;
    if (hemd) { rgb = [0.75, 0.12, 0.15]; art = 'person'; }
    if (armL || armR || handL || handR) { haut = true; }
    if (hals || gesicht) haut = true;
    if (haut) {
      // Hautton mit Verlauf (Abstufungen); rechter Unterarm + Hand im Schatten (×0,22 linear)
      const t = Math.min(1, Math.max(0, (Y - 150) / 500));
      rgb = [0.93 - 0.12 * t, 0.72 - 0.12 * t, 0.6 - 0.1 * t];
      if ((armR && Y > 450) || handR) schatten = 0.22;
      art = 'haut';
    }
    if (haare) { rgb = [0.12, 0.08, 0.06]; art = 'person'; }
    if (gesicht && ell(X, Y, 392, 195, 11, 6) || gesicht && ell(X, Y, 448, 195, 11, 6)) { rgb = [0.1, 0.08, 0.08]; art = 'person'; }   // Augen
    let r = lin(rgb[0]) * schatten, g = lin(rgb[1]) * schatten, b = lin(rgb[2]) * schatten;
    const nz = (rnd() - 0.5) * 0.006; r = Math.max(0, r + nz); g = Math.max(0, g + nz); b = Math.max(0, b + nz);
    daten.set([r, g, b, 1], i * 4);
    if (art === 'haut') wahr.haut[i] = 1; if (art === 'himmel') wahr.himmel[i] = 1; if (art === 'haut' || art === 'person') wahr.person[i] = 1;
  }
  // Klassen-Karte wie vom Modell: 256×192, grob (Kasten), Fehler absichtlich
  const rb = 256, rh = 192, kan = Array.from({ length: 6 }, () => new Float32Array(rb * rh));
  for (let y = 0; y < rh; y++) for (let x = 0; x < rb; x++) {
    const X = (x + 0.5) * 4, Y = (y + 0.5) * 4, j = y * rb + x;
    const haare = ell(X, Y, 420, 170, 95, 95) && Y < 175, gesicht = ell(X, Y, 420, 205, 72, 92), hals = X > 385 && X < 455 && Y > 280 && Y < 330;
    const hemd = (X > 300 && X < 540 && Y > 320) && !(Y > 700 && (X < 330 || X > 510));
    const armL = kapsel(X, Y, 310, 340, 210, 560, 34), armR = kapsel(X, Y, 530, 340, 640, 560, 34), handL = ell(X, Y, 205, 595, 30, 38), handR = ell(X, Y, 650, 595, 30, 38);
    let k = 0;
    if (hemd) k = 4; if (armL || (armR && Y <= 450) || (handL && X > 200)) k = 2;   // linke Hand halb verpasst
    if (armR && Y > 450) k = 4;        // Unterarm im Schatten: Modell meint „Kleidung“
    if (handR) k = 5;                  // Hand im Schatten: „Sonstiges“
    if (hals || gesicht) k = 3; if (haare) k = 1;
    kan[k][j] = 1;
  }
  // grob machen (Modell-Unschärfe)
  const roh = { b: rb, h: rh, kanaele: kan.map((c) => { const o = new Uint8Array(rb * rh); for (let y = 0; y < rh; y++) for (let x = 0; x < rb; x++) { let su = 0, m = 0; for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { const xx = Math.min(rb - 1, Math.max(0, x + i)), yy = Math.min(rh - 1, Math.max(0, y + j)); su += c[yy * rb + xx]; m++; } o[y * rb + x] = Math.round(su / m * 255); } return o; }) };
  const gesichter = [{ id: 'g1', box: { x: 348 / 1024, y: 113 / 768, b: 144 / 1024, h: 184 / 768 }, landmarken: null, punkte5: new Float32Array(10), sicherheit: 0.99, augenAbstandPx: 56 }];
  return { fuehrung: { b: B, h: H, kanaele: 4, daten, farbraum: 'srgb', linear: true }, wahr, roh, gesichter };
}
/** Trefferquote/Fehlgriffe einer Maske gegen die Wahrheit (Maske ≥ 128 = drin). */
export function vergleiche(m, wahr) {
  let tp = 0, fn = 0, fp = 0, tn = 0;
  for (let i = 0; i < wahr.length; i++) { const d = m.daten[i] >= 128; if (wahr[i]) d ? tp++ : fn++; else d ? fp++ : tn++; }
  return { treffer: +(tp / Math.max(1, tp + fn)).toFixed(3), fehlgriff: +(fp / Math.max(1, fp + tn)).toFixed(4) };
}
