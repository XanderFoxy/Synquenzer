// Wie ich ticke: richtet sich der Service Worker ein (Prüfsummen stimmen)? Offline-Start danach?
const { chromium } = require('playwright');
const B = process.argv[2] || 'http://127.0.0.1:8783/';
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 428, height: 926 } });
  const p = await ctx.newPage(); const log = [];
  ctx.on('serviceworker', (w) => w.on('console', (m) => log.push(m.text())));
  await p.goto(B + '#start'); await p.waitForTimeout(4000);
  const r = await p.evaluate(async () => ({ caches: await caches.keys(), sw: !!navigator.serviceWorker.controller, reg: !!(await navigator.serviceWorker.getRegistration()), version: (await import('./kern.js')).VERSION }));
  await p.goto(B + '#einstellungen'); await p.waitForTimeout(1500);
  const off = await p.locator('#offline').textContent().catch(() => '');
  let offline = null;
  if (r.caches.length) { await ctx.setOffline(true); await p.reload().catch(() => {}); await p.waitForTimeout(1500); offline = await p.evaluate(() => !!document.querySelector('#leiste a')).catch(() => false); await ctx.setOffline(false); }
  console.log(JSON.stringify({ ...r, anzeige: off, offlineStart: offline, log: log.slice(0, 3) }));
  await b.close();
})();
