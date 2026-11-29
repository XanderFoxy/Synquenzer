// Alle Kniff-Karten einmal aufschlagen (428×926): Kopfbild in der Karte, je Schritt ein Schrittbild,
// Finger weg mit Warnschild, kein waagrechter Überlauf, keine Fehler. node pruefen/test-alle-karten.cjs
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const APP = path.join(__dirname, '..', 'app');
const typ = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((q, a) => { let f = decodeURIComponent(q.url.split('?')[0]); if (f.endsWith('/')) f += 'index.html'; const p = path.join(APP, f);
  fs.readFile(p, (e, d) => { if (e) { a.writeHead(404); a.end(); return; } a.writeHead(200, { 'content-type': typ[path.extname(p)] || 'application/octet-stream' }); a.end(d); }); }).listen(0);
const U = 'http://127.0.0.1:' + srv.address().port + '/';
const ix = JSON.parse(fs.readFileSync(path.join(APP, 'daten', 'ix.json'), 'utf8'));
(async () => {
  const b = await chromium.launch(); let ok = true; const stat = {};
  for (const vp of [{ width: 428, height: 926 }, { width: 926, height: 428 }]) {
    const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
    await ctx.route(/upload\.wikimedia\.org/, r => r.fulfill({ status: 200, contentType: 'image/png', body: fs.readFileSync(path.join(APP, 'icon-192.png')) }));
    const p = await ctx.newPage(), fehler = []; let n = 0;
    p.on('console', m => { if (m.type() === 'error') fehler.push(m.text()); }); p.on('pageerror', e => fehler.push(e.message));
    await p.goto(U); await p.waitForSelector('.heute');
    for (const kap of Object.keys(ix)) for (const id of ix[kap].split(' ')) {
      await p.evaluate(h => { location.hash = h; }, '#/n/' + kap + '/' + id);
      await p.waitForFunction(i => { const b = document.querySelector('.merk'); return b && b.getAttribute('data-merk') === i; }, id, { timeout: 5000 });
      const r = await p.evaluate(() => {
        const k = document.querySelector('.karte'), kb = document.querySelector('.k-kopf svg'), fw = !!document.querySelector('.fw-karte');
        const kr = k.getBoundingClientRect(), br = kb ? kb.getBoundingClientRect() : null;
        return { fw, kb: !!kb, warn: !!document.querySelector('.k-kopf .warnbild'), raus: br ? br.right - kr.right : 0,
          h1: (() => { const h = document.querySelector('.k-kopf h1'); return h.scrollWidth - h.clientWidth; })(),
          li: document.querySelectorAll('.schritte li').length, sb: document.querySelectorAll('.schritte li svg.sb').length,
          akt: [...document.querySelectorAll('.schritte svg.sb')].map(s => s.getAttribute('data-akt')),
          breit: document.documentElement.scrollWidth - innerWidth };
      });
      n++;
      if (!r.kb) fehler.push(id + ': kein Kopfbild');
      if (r.fw && !r.warn) fehler.push(id + ': Finger weg ohne Warnschild');
      if (r.raus > 1) fehler.push(id + ': Kopfbild ragt ' + r.raus + ' px aus der Karte');
      if (r.h1 > 1) fehler.push(id + ': Titel läuft über');
      if (r.li !== r.sb) fehler.push(id + ': ' + r.li + ' Schritte, ' + r.sb + ' Bilder');
      if (r.breit > 1) fehler.push(id + ': waagrechter Überlauf');
      if (vp.width === 428) r.akt.forEach(a => { stat[a] = (stat[a] || 0) + 1; });
    }
    console.log('==', vp.width + 'x' + vp.height, n, 'Karten', fehler.length ? '\n  ' + fehler.slice(0, 20).join('\n  ') : 'ok');
    if (fehler.length) ok = false; await ctx.close();
  }
  console.log('Handgriffe in Schrittbildern:', JSON.stringify(stat));
  await b.close(); srv.close(); console.log(ok ? 'ALLES OK' : 'FEHLER'); process.exit(ok ? 0 : 1);
})();
