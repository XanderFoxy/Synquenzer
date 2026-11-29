const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext(); const p = await ctx.newPage();
  const log = []; p.on('console', (m) => log.push(m.type() + ': ' + m.text()));
  ctx.on('serviceworker', (w) => { log.push('SW da ' + w.url()); w.on('console', (m) => log.push('SW: ' + m.text())); });
  await p.goto(process.argv[2] + '#start'); await p.waitForTimeout(1500);
  const r = await p.evaluate(async () => { try { const reg = await navigator.serviceWorker.register('./sw.js'); await new Promise((ok) => setTimeout(ok, 3000)); return { install: !!reg.installing, waiting: !!reg.waiting, active: !!reg.active, caches: await caches.keys() }; } catch (e) { return 'FEHLER ' + e.message; } });
  console.log(JSON.stringify(r), log.slice(0, 8));
  await b.close();
})();
