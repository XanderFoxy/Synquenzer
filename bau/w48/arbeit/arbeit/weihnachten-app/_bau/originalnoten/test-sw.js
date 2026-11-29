// Kurzprüfung Service Worker wz-5: installiert, Fassungsdaten im Speicher, OSMD wird nach dem ersten Notenblatt aufgehoben.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 428, height: 926 } });
  await ctx.route(/opensheetmusicdisplay@1\.8\.9\/build\/opensheetmusicdisplay\.min\.js$/, r => r.fulfill({ status: 200, contentType: 'application/javascript', headers: { 'access-control-allow-origin': '*' }, body: fs.readFileSync(path.join(__dirname, 'lib', 'opensheetmusicdisplay-1.8.9.min.js')) }));
  const p = await ctx.newPage(); const fehler = [];
  p.on('console', m => { if (m.type() === 'error' && !/ERR_TUNNEL|ERR_PROXY|ERR_NAME/.test(m.text())) fehler.push(m.text()); });
  p.on('pageerror', e => fehler.push(e.message));
  await p.goto('http://localhost:8951/');
  await p.evaluate(() => navigator.serviceWorker.ready);
  await p.waitForTimeout(3000);
  await p.reload();
  await p.goto('http://localhost:8951/#lieder/noten/blatt/stille-nacht');
  const ok = await p.waitForSelector('#bl-osmd svg', { timeout: 20000 }).then(() => true).catch(() => false);
  await p.waitForTimeout(1500);
  const r = await p.evaluate(async () => {
    const keys = await caches.keys(); const c = await caches.open('wz-5'); const reqs = (await c.keys()).map(q => q.url);
    return { keys, n: reqs.length, fass: reqs.some(u => /noten-fassungen\.json/.test(u)), orig: reqs.filter(u => /noten\/original\//.test(u)).length, osmd: reqs.filter(u => /opensheetmusicdisplay/.test(u)), kontrolle: !!navigator.serviceWorker.controller };
  });
  console.log('Notenblatt gesetzt:', ok, JSON.stringify(r), 'Fehler:', fehler.length ? fehler : 'keine');
  await b.close();
})().catch(e => { console.error('ABBRUCH', e); process.exit(1); });
