// Service Worker: richtet sich ein (Version im Speicher, alle Dateien), App startet offline, Akte offline lesbar
const { chromium } = require('playwright');
const B = process.argv[2] || 'http://127.0.0.1:8784/';
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 428, height: 926 }, hasTouch: true, isMobile: true }); const p = await ctx.newPage();
  const fehler = []; p.on('pageerror', (e) => fehler.push(e.message));
  await p.goto(B + '#/'); await p.waitForSelector('.karte');
  await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForTimeout(2500);
  const speicher = await p.evaluate(async () => { const k = await caches.keys(); const c = k.length ? await caches.open(k[0]) : null; return { k, n: c ? (await c.keys()).length : 0 }; });
  await ctx.setOffline(true); await p.reload(); await p.waitForSelector('.karte', { timeout: 8000 }).catch(() => {});
  const offStart = await p.evaluate(() => !!document.querySelector('.karte'));
  await p.evaluate(() => { location.hash = '#/akte/telefon'; }); await p.waitForTimeout(1500);
  const offAkte = await p.evaluate(() => document.querySelector('#ansicht h1')?.textContent.trim() || '');
  console.log(JSON.stringify({ speicher, offStart, offAkte, fehler }));
  await b.close();
})();
