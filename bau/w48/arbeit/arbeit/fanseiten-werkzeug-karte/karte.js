// Kartengrundlage Europa (+ Nahost-Rand) aus Natural Earth 50m (gemeinfrei, über world-atlas@2.0.2).
// Projektion: einfache Plattkarte mit Breitenkorrektur (cos 50°), Maßstab S Einheiten je Grad.
// Ausgabe: JSON {vb, land, grenzen, proj:{lon0,lat0,S,k}} für den Katalog-Block „Karte“.
const topo = require('topojson-client');
const fs = require('fs');
const welt = require('world-atlas/countries-50m.json');
const LON0 = -11, LON1 = 46, LAT0 = 64, LAT1 = 33, K = Math.cos(50 * Math.PI / 180), S = +(process.env.S || 17);
const px = (lon, lat) => [(lon - LON0) * K * S, (LAT0 - lat) * S];
const W = (LON1 - LON0) * K * S, H = (LAT0 - LAT1) * S;
const RAND = 2; // Grad Rand, damit Küsten nicht am Bildrand abreißen
function dp(pts, tol) {
  if (pts.length < 3) return pts;
  let max = 0, idx = 0; const [a, b] = [pts[0], pts[pts.length - 1]];
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1e-9;
  for (let i = 1; i < pts.length - 1; i++) {
    const d = Math.abs(dy * pts[i][0] - dx * pts[i][1] + b[0] * a[1] - b[1] * a[0]) / l;
    if (d > max) { max = d; idx = i; }
  }
  if (max <= tol) return [a, b];
  return dp(pts.slice(0, idx + 1), tol).slice(0, -1).concat(dp(pts.slice(idx), tol));
}
function flaeche(pts) { let s = 0; for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; s += p[0] * q[1] - q[0] * p[1]; } return Math.abs(s / 2); }
function kodiere(pts, zu) { // ganze Zahlen, relative Schritte, knappe Trennzeichen
  const r = pts.map(p => [Math.round(p[0]), Math.round(p[1])]);
  let d = 'M' + r[0][0] + ' ' + r[0][1], txt = '';
  for (let i = 1; i < r.length; i++) {
    const dx = r[i][0] - r[i - 1][0], dy = r[i][1] - r[i - 1][1];
    if (!dx && !dy) continue;
    const t = (dx < 0 || !txt ? '' : ' ') + dx + (dy < 0 ? '' : ' ') + dy;
    txt += t;
  }
  return txt ? d + 'l' + txt + (zu ? 'z' : '') : '';
}
const TOL = +(process.env.TOL || 0.7), MINF = +(process.env.MINF || 3);
function drin(lon, lat) { return lon > LON0 - RAND && lon < LON1 + RAND && lat < LAT0 + RAND && lat > LAT1 - RAND; }
function linieZuPfad(ring, schliessen) {
  // nur Abschnitte im Ausschnitt; Punkte unter 0,8 Einheiten Abstand fallen weg
  let d = '', teil = [], aus = [];
  const flush = () => { if (teil.length > 1) aus.push(teil); teil = []; };
  for (const [lon, lat] of ring) {
    if (!drin(lon, lat)) { flush(); continue; }
    const p = px(lon, lat);
    const l = teil[teil.length - 1];
    if (l && Math.hypot(p[0] - l[0], p[1] - l[1]) < 0.8) continue;
    teil.push(p);
  }
  flush();
  for (let t of aus) {
    t = dp(t, TOL);
    d += kodiere(t, schliessen && aus.length === 1 && t.length > 2);
  }
  return d;
}
const land = topo.feature(welt, welt.objects.countries);
let dLand = '';
for (const f of land.features) {
  const g = f.geometry; if (!g) continue;
  const polys = g.type === 'Polygon' ? [g.coordinates] : g.coordinates;
  for (const poly of polys) {
    const ring = poly[0];
    if (!ring.some(([lon, lat]) => drin(lon, lat))) continue;
    // Flächen: Ringe ganz übernehmen, aber Punkte außerhalb auf den Rand klemmen (damit die Fläche geschlossen bleibt)
    const pts = [];
    for (const [lon, lat] of ring) {
      const c = [Math.min(LON1 + RAND, Math.max(LON0 - RAND, lon)), Math.max(LAT1 - RAND, Math.min(LAT0 + RAND, lat))];
      const p = px(c[0], c[1]); const l = pts[pts.length - 1];
      if (l && Math.hypot(p[0] - l[0], p[1] - l[1]) < 0.9) continue;
      pts.push(p);
    }
    if (flaeche(pts) < MINF) continue;
    let far = 0, fd = 0; pts.forEach((p, i) => { const d = Math.hypot(p[0] - pts[0][0], p[1] - pts[0][1]); if (d > fd) { fd = d; far = i; } });
    let ps = dp(pts.slice(0, far + 1), TOL).slice(0, -1).concat(dp(pts.slice(far).concat([pts[0]]), TOL).slice(0, -1));
    if (ps.length > 2) dLand += kodiere(ps, true);
  }
}
const grenzen = topo.mesh(welt, welt.objects.countries, (a, b) => a !== b);
let dGrenze = '';
for (const line of grenzen.coordinates) dGrenze += linieZuPfad(line, false);
const out = { vb: '0 0 ' + W.toFixed(0) + ' ' + H.toFixed(0), land: dLand, grenzen: dGrenze, proj: { lon0: LON0, lat0: LAT0, S, k: K },
  quelle: 'Natural Earth 1:50 Mio. (gemeinfrei), über world-atlas 2.0.2' };
fs.writeFileSync(process.argv[2], JSON.stringify(out));
console.log('Karte', out.vb, 'Land', dLand.length, 'Grenzen', dGrenze.length, 'Zeichen');
