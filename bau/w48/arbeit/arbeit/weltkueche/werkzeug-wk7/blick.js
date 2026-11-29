// Schneller Blick (nur für mich): node werkzeug-wk7/blick.js [breite hoehe]
const { chromium } = require('playwright');
const http = require('http'); const fs = require('fs'); const path = require('path');
const W = path.join(__dirname, '..'); const B = path.join(__dirname, 'bilder');
const T = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png' };
const srv = http.createServer((q, r) => { let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html'; const f = path.join(W, p); if (!fs.existsSync(f)) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
(async () => {
  await new Promise((r) => srv.listen(8791, r));
  const br = await chromium.launch();
  const w = +(process.argv[2] || 428), h = +(process.argv[3] || 926);
  const ctx = await br.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: true });
  const pg = await ctx.newPage(); const k = [];
  pg.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') k.push(m.text()); });
  pg.on('pageerror', (e) => k.push('pageerror ' + e.message));
  const U = 'http://localhost:8791/';
  const shot = (n) => pg.screenshot({ path: path.join(B, `${w}-${n}.png`) });
  await pg.goto(U); await pg.waitForSelector('.karte'); await pg.waitForTimeout(600); await shot('1-start');
  await pg.goto(U + '#/l/de'); await pg.waitForSelector('#land .gk'); await pg.waitForTimeout(400); await shot('2-land-de');
  await pg.evaluate(() => window.scrollTo(0, 700)); await shot('2b-land-de-unten');
  await pg.click('#land .gk .herz'); await pg.waitForTimeout(200);
  await pg.goto(U + '#/l/mr'); await pg.waitForSelector('#land .gk'); await pg.waitForTimeout(300); await pg.click('#l-warum summary').catch(() => {}); await shot('3-land-mr');
  await pg.goto(U + '#/g/de-bratwurst'); await pg.waitForSelector('.zutat'); await shot('4-gericht');
  await pg.goto(U + '#/'); await pg.waitForSelector('.karte'); await pg.click('.chip[data-welt]'); await pg.waitForTimeout(300); await shot('5-welt');
  await pg.fill('#suche', 'dumplings'); await pg.waitForTimeout(300); await shot('6-suche');
  await pg.fill('#suche', ''); await pg.click('.chip[data-welt]');
  await pg.goto(U + '#/favoriten'); await pg.waitForSelector('.merk-kopf'); await shot('7-fav');
  console.log('Konsole:', k.length ? k : 'leer');
  await br.close(); srv.close();
})();
