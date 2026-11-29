// Quer: passen die Beschriftungen der senkrechten Werkzeugleiste in ihre Knöpfe? node pruefen/quer-leiste.cjs
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const APP = path.join(__dirname, '..', 'app');
const srv = http.createServer((q, a) => { let f = decodeURIComponent(q.url.split('?')[0]); if (f.endsWith('/')) f += 'index.html'; fs.readFile(path.join(APP, f), (e, d) => { if (e) { a.writeHead(404); a.end(); return; } a.writeHead(200, { 'content-type': f.endsWith('.js') ? 'text/javascript' : f.endsWith('.css') ? 'text/css' : f.endsWith('.json') ? 'application/json' : f.endsWith('.html') ? 'text/html' : 'application/octet-stream' }); a.end(d); }); }).listen(0);
(async () => {
  const b = await chromium.launch(); let ok = true;
  for (const vp of [{ width: 926, height: 428 }, { width: 844, height: 390 }, { width: 428, height: 926 }, { width: 375, height: 667 }, { width: 760, height: 1000 }]) {
    const p = await b.newPage({ viewport: vp, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
    await p.goto('http://127.0.0.1:' + srv.address().port + '/'); await p.waitForSelector('.heute');
    const r = await p.$$eval('.messer a', l => l.map(a => { const s = a.querySelector('span'), ra = a.getBoundingClientRect(), rs = s.getBoundingClientRect();
      return [s.textContent, Math.round(rs.left - ra.left), Math.round(ra.right - rs.right), Math.round(rs.right), Math.round(ra.width), s.scrollWidth > s.clientWidth + 1]; }));
    const schlecht = r.filter(x => x[1] < 1 || x[2] < 1 || x[3] > vp.width - 2 || x[5]);
    console.log(vp.width + 'x' + vp.height, schlecht.length ? 'ENG ' + JSON.stringify(schlecht) : 'ok', JSON.stringify(r.map(x => x[0] + ':' + x[1] + '/' + x[2])));
    if (schlecht.length) ok = false; await p.close();
  }
  await b.close(); srv.close(); console.log(ok ? 'ALLES OK' : 'BEFUND');
})();
