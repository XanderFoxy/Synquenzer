// Extra-Prüfung Prüfrunde: alle Kapitel, Finger-weg-Karten, Tippflächen in Karten
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const APP = path.join(__dirname, '..', 'app');
const typ = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((q, a) => { let f = decodeURIComponent(q.url.split('?')[0]); if (f.endsWith('/')) f += 'index.html'; const p = path.join(APP, f);
  fs.readFile(p, (e, d) => { if (e) { a.writeHead(404); a.end(); return; } a.writeHead(200, { 'content-type': typ[path.extname(p)] || 'application/octet-stream' }); a.end(d); }); }).listen(0);
const U = 'http://127.0.0.1:' + srv.address().port + '/';
const KAP = ['kueche','weihnachten','billiger','lieblinge','daheim','zweck','eingeraet','strom','experimente','digital','handy','cookies','not'];
(async () => {
  const b = await chromium.launch(); let ok = true;
  for (const vp of [{ width: 428, height: 926 }, { width: 926, height: 428 }, { width: 760, height: 1000 }]) {
    const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
    await ctx.route(/upload\.wikimedia\.org/, r => r.fulfill({ status: 200, contentType: 'image/png', body: fs.readFileSync(path.join(APP, 'icon-192.png')) }));
    const p = await ctx.newPage(), fehler = [];
    p.on('console', m => { if (m.type() === 'error') fehler.push(m.text()); }); p.on('pageerror', e => fehler.push(e.message));
    p.on('response', r => { if (r.status() >= 400) fehler.push('HTTP ' + r.status() + ' ' + r.url()); });
    for (const k of KAP) { await p.goto(U + '#/n/' + k); await p.waitForTimeout(250);
      const w = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth]); if (w[0] > w[1] + 1) { fehler.push('Überlauf ' + k); } }
    for (const [kap, id, muss] of [['experimente','fw06','Gas aus Abflussreiniger'],['experimente','fw05','Metall-Reaktion'],['experimente','ex18','750 g'],['handy','h13','Arztpraxis']]) {
      await p.goto(U + '#/n/' + kap + '/' + id); await p.waitForTimeout(350);
      const r = await p.evaluate(() => { const c = document.querySelector('.karte') || document.body; return { t: c.innerText, sch: !!c.querySelector('.schritte'),
        klein: [...c.querySelectorAll('a,button,summary')].filter(e => e.offsetParent !== null).map(e => { const q = e.getBoundingClientRect(); return [e.textContent.trim().slice(0,20), Math.round(q.width), Math.round(q.height)]; }).filter(x => x[2] < 44 && x[0]) }; });
      if (!r.t.toLowerCase().includes(muss.toLowerCase())) fehler.push(id + ': Text fehlt ' + muss); // innerText zeigt Großbuchstaben-Titel in Großbuchstaben
      if (id.startsWith('fw') && r.sch) fehler.push(id + ': hat Schritte');
      if (id.startsWith('fw') && !(await p.locator('.k-kopf .warnbild').count())) fehler.push(id + ': Warnschild fehlt');
      if (!id.startsWith('fw') && (await p.locator('.schritte li').count()) !== (await p.locator('.schritte li svg.sb').count())) fehler.push(id + ': Schrittbilder fehlen');
      if (r.klein.length) fehler.push(id + ' klein: ' + JSON.stringify(r.klein.slice(0, 6)));
      if (id === 'fw06') await p.screenshot({ path: path.join(__dirname, 'bilder', 'fw06-' + vp.width + '.png') });
    }
    console.log('==', vp.width + 'x' + vp.height, fehler.length ? fehler.join('\n  ') : 'ok'); if (fehler.length) ok = false; await ctx.close();
  }
  await b.close(); srv.close(); console.log(ok ? 'ALLES OK' : 'FEHLER');
})();
