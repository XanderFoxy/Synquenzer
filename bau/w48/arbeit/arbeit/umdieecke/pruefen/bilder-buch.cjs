// Prüfbilder (nur zum Ansehen): Startseite weiter unten, Kapitel-Liste, Suche – node pruefen/bilder-buch.cjs
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const APP = path.join(__dirname, '..', 'app'), BILD = path.join(__dirname, 'bilder');
const typ = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png' };
const srv = http.createServer((q, a) => { let f = decodeURIComponent(q.url.split('?')[0]); if (f.endsWith('/')) f += 'index.html'; const p = path.join(APP, f);
  fs.readFile(p, (e, d) => { if (e) { a.writeHead(404); a.end(); return; } a.writeHead(200, { 'content-type': typ[path.extname(p)] || 'application/octet-stream' }); a.end(d); }); }).listen(0);
const U = 'http://127.0.0.1:' + srv.address().port + '/';
(async () => {
  const b = await chromium.launch(); const fehler = [];
  for (const vp of [{ width: 428, height: 926 }, { width: 760, height: 1000 }, { width: 926, height: 428 }]) {
    const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 1, hasTouch: true, isMobile: true }); const p = await ctx.newPage();
    p.on('console', m => { if (m.type() === 'error') fehler.push(m.text()); }); p.on('pageerror', e => fehler.push(e.message));
    const t = vp.width + 'x' + vp.height;
    await p.goto(U); await p.waitForSelector('.raster .top');
    await p.evaluate(() => document.querySelector('.raster').scrollIntoView()); await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(BILD, 'e-' + t + '-1-beste.png') });
    await p.evaluate(() => document.querySelector('.kapliste').scrollIntoView()); await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(BILD, 'e-' + t + '-2-inhalt.png') });
    await p.goto(U + '#/k/experimente'); await p.waitForSelector('.ut .zeile'); await p.waitForTimeout(500);
    await p.evaluate(() => document.querySelector('.ut').scrollIntoView()); await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(BILD, 'e-' + t + '-3-liste.png') });
    await p.goto(U + '#/n/experimente/ex18'); await p.waitForSelector('.k-kopf'); await p.waitForTimeout(400);
    await p.screenshot({ path: path.join(BILD, 'e-' + t + '-4-vorsicht.png') });
    await ctx.close();
  }
  console.log(fehler.length ? fehler : 'keine Konsolenfehler'); await b.close(); srv.close();
})();
