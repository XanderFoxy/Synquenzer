// Fehlerbild: Bild (grau) + grün = richtig erkannt, rot = zu viel, blau = verpasst → PNG (2×2 Raster, halbe Größe)
import { testbild } from './testbild.mjs';
import { png } from './png.mjs';
import fs from 'fs';
const M = await import('../../arbeit/foto/masken.js');
const T = testbild(1024, 768);
const B = 1024, H = 768, out = Buffer.alloc(B * H * 3);
const male = (m, wahr, ox, oy) => { for (let y = 0; y < H; y += 2) for (let x = 0; x < B; x += 2) { const i = y * B + x, o = ((oy + y / 2) * B + ox + x / 2) * 3;
  const f = T.fuehrung.daten; const g = (k) => Math.round(Math.pow(Math.min(1, f[i * 4 + k]), 1 / 2.2) * 255);
  const d = m.daten[i] >= 128, w = wahr[i]; let px = [g(0), g(1), g(2)];
  if (d && w) px = [px[0] * 0.4, 200, px[2] * 0.4]; else if (d && !w) px = [255, 40, 40]; else if (!d && w) px = [40, 80, 255];
  out[o] = px[0]; out[o + 1] = px[1]; out[o + 2] = px[2]; } };
const c = M.kontext('mit', T.fuehrung, T.gesichter); M.setzeKlassen(c, [{ roh: T.roh, rect: [0, 0, 1, 1] }]);
male(M.rechneTeil(c, { quelle: 'haut', params: { toleranz: 50 } }).maske, T.wahr.haut, 0, 0);
const c2 = M.kontext('ohne', T.fuehrung, T.gesichter);
male(M.rechneTeil(c2, { quelle: 'haut', params: { toleranz: 50 } }).maske, T.wahr.haut, 512, 0);
male(M.rechneTeil(c, { quelle: 'himmel', params: {} }).maske, T.wahr.himmel, 0, 384);
male(M.rechneTeil(c, { quelle: 'person', params: {} }).maske, T.wahr.person, 512, 384);
fs.writeFileSync(new URL('./fehler.png', import.meta.url), png(out, B, H));
