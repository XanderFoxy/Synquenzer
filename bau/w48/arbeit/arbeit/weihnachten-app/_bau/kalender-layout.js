// Berechnet unregelmäßige, lückenlose Türchen-Anordnungen für 4, 6 und 12 Spalten (Fläche 36).
// Ausgabe: _bau/kalender-layout.json  (wird in app.js eingetragen)
'use strict';
const fs = require('fs');
const path = require('path');
const GROSS = { 24: [2, 2] };
const DOMINO = [1, 6, 9, 13, 16, 18, 20, 22, 4];
function groesse(n) { if (GROSS[n]) return [GROSS[n]]; if (DOMINO.includes(n)) return [[2, 1], [1, 2]]; return [[1, 1]]; }
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

function loese(cols, seed) {
  const rows = 36 / cols; const r = rng(seed);
  const ord = Array.from({ length: 24 }, (_, i) => i + 1).sort(() => r() - 0.5);
  const grid = Array.from({ length: rows }, () => Array(cols).fill(0));
  const platz = {}; const frei = new Set(ord);
  function erstesLeeres() { for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) if (!grid[y][x]) return [x, y]; return null; }
  function passt(x, y, w, h) { if (x + w > cols || y + h > rows) return false; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (grid[y + j][x + i]) return false; return true; }
  function setze(x, y, w, h, v) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) grid[y + j][x + i] = v; }
  let schritte = 0;
  function rek() {
    if (++schritte > 200000) return false;
    const e = erstesLeeres(); if (!e) return frei.size === 0;
    const [x, y] = e;
    for (const n of ord) {
      if (!frei.has(n)) continue;
      const opts = groesse(n).slice(); if (opts.length > 1 && r() < 0.5) opts.reverse();
      for (const [w, h] of opts) {
        if (!passt(x, y, w, h)) continue;
        setze(x, y, w, h, n); frei.delete(n); platz[n] = [x + 1, y + 1, w, h];
        if (rek()) return true;
        setze(x, y, w, h, 0); frei.add(n); delete platz[n];
      }
    }
    return false;
  }
  if (!rek()) return null;
  // Bewertung: aufeinanderfolgende Zahlen sollen sich möglichst nicht berühren
  const zelle = {}; for (const [n, [x, y, w, h]] of Object.entries(platz)) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) zelle[(x + i) + ',' + (y + j)] = +n;
  let strafe = 0;
  for (let n = 1; n < 24; n++) {
    const [x, y, w, h] = platz[n]; let nah = false;
    for (let j = -1; j <= h && !nah; j++) for (let i = -1; i <= w && !nah; i++) if (zelle[(x + i) + ',' + (y + j)] === n + 1) nah = true;
    if (nah) strafe++;
  }
  // Tür 24 nicht ganz am Anfang
  if (platz[24][1] === 1 && cols < 12) strafe += 3;
  if (platz[1][0] === 1 && platz[1][1] === 1) strafe += 2;
  return { platz, strafe };
}

const aus = {};
for (const cols of [4, 6, 12]) {
  let best = null;
  for (let seed = 1; seed < 400; seed++) { const l = loese(cols, seed * 7919 + cols); if (l && (!best || l.strafe < best.strafe)) best = l; if (best && best.strafe === 0) break; }
  if (!best) throw new Error('keine Lösung für ' + cols);
  aus[cols] = Array.from({ length: 24 }, (_, i) => best.platz[i + 1]);
  // Kontrolle: lückenlos
  const rows = 36 / cols; const g = Array.from({ length: rows }, () => Array(cols).fill(0));
  aus[cols].forEach(([x, y, w, h], i) => { for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) { if (g[y - 1 + j][x - 1 + k]) throw new Error('Überlappung'); g[y - 1 + j][x - 1 + k] = i + 1; } });
  console.log('Spalten', cols, 'Strafe', best.strafe); console.log(g.map((r) => r.map((v) => String(v).padStart(3)).join('')).join('\n'));
}
fs.writeFileSync(path.join(__dirname, 'kalender-layout.json'), JSON.stringify(aus));
console.log(JSON.stringify(aus).length, 'Zeichen');
