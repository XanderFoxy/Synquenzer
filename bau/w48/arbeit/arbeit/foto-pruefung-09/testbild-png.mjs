// Testbild als PNG + Klassen-Attrappe + Wahrheit (256×192) für den Oberflächen-Test
import { testbild } from './testbild.mjs';
import { png } from './png.mjs';
import fs from 'fs';
const T = testbild(1024, 768), B = 1024, H = 768, rgb = Buffer.alloc(B * H * 3);
const kod = (v) => (v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055);
for (let i = 0; i < B * H; i++) for (let k = 0; k < 3; k++) rgb[i * 3 + k] = Math.round(Math.min(1, Math.max(0, kod(T.fuehrung.daten[i * 4 + k]))) * 255);
fs.writeFileSync(new URL('./masken-test.png', import.meta.url), png(rgb, B, H));
const klein = (w) => { const o = []; for (let y = 0; y < 192; y++) for (let x = 0; x < 256; x++) o.push(w[(y * 4 + 2) * B + x * 4 + 2]); return o; };
fs.writeFileSync(new URL('./masken-test-daten.json', import.meta.url), JSON.stringify({
  roh: { b: T.roh.b, h: T.roh.h, kanaele: T.roh.kanaele.map((c) => Array.from(c)) },
  wahr: { haut: klein(T.wahr.haut), himmel: klein(T.wahr.himmel), person: klein(T.wahr.person) },
  gesichter: T.gesichter.map((g) => ({ ...g, punkte5: Array.from(g.punkte5) })),
}));
console.log('ok');
