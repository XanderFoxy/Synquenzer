// Kurzprüfung Tippflächen in Gedicht/Lied/Rezept (Schritt B)
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const APP = path.resolve(__dirname, '..');
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; const f = path.join(APP, p); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' }[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
(async () => {
  await new Promise((r) => srv.listen(0, r)); const B = 'http://127.0.0.1:' + srv.address().port + '/';
  const br = await chromium.launch();
  for (const vp of [{ width: 428, height: 926 }, { width: 926, height: 428 }]) {
    const pg = await (await br.newContext({ viewport: vp, deviceScaleFactor: 1 })).newPage();
    for (const [u, sel] of [['#gedichte/g-storm-ruprecht', '.lese-blatt button, .gedicht-detail a.knopf, .detail-kopf a, .zurueck'], ['#welt/land/MX', '.land-detail button, .land-detail a.knopf'], ['#rezepte/r-kartoffelsalat', '.rezept-detail button, .portionen button']]) {
      await pg.goto(B + u); await pg.waitForTimeout(900);
      const m = await pg.$$eval(sel, (es) => es.filter((e) => e.offsetParent).map((e) => { const r = e.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height), (e.getAttribute('aria-label') || e.textContent).trim().slice(0, 14)]; }));
      console.log(vp.width, u, 'zu klein:', JSON.stringify(m.filter(([w, h]) => w < 44 || h < 44)), 'von', m.length);
    }
  }
  await br.close(); srv.close();
})();
