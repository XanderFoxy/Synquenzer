// Prüfbild aller Motive (nur zum Ansehen beim Bau)
import { bild } from '../app/bilder.js';
import fs from 'node:fs';
const idx = JSON.parse(fs.readFileSync(new URL('../app/daten/index.json', import.meta.url)));
const alle = [...idx.rez.map((r) => [r.id, r.m]), ...idx.grund.filter((g) => g.m).map((g) => [g.id, g.m])];
const html = `<!doctype html><meta charset=utf-8><style>body{margin:0;background:#fff6e9;font:11px sans-serif;display:grid;grid-template-columns:repeat(8,150px);gap:6px;padding:6px}div{background:#fff;border-radius:8px;padding:4px}svg{width:142px;height:106px;display:block}</style>` +
  alle.map(([id, m]) => `<div>${bild(m, { saat: id })}${id}</div>`).join('');
fs.writeFileSync(new URL('../_pruef/motive.html', import.meta.url), html);
console.log(alle.length, 'Motive');
