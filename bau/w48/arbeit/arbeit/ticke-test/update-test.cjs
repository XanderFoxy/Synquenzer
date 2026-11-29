// Wie ich ticke: Gerät mit 0.2.1 (Service Worker aktiv) bekommt 0.3.1 → „Neue Fassung bereit“ → Jetzt laden → 0.3.1 offline
const { chromium } = require('playwright'); const fs = require('fs');
const B = process.argv[2], WAHL = process.argv[3], ALT = process.argv[4], NEU = process.argv[5];
(async () => {
  fs.writeFileSync(WAHL, ALT);
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 428, height: 926 }, hasTouch: true, isMobile: true });
  const p = await ctx.newPage(); const fehler = [];
  p.on('pageerror', (e) => fehler.push(e.message));
  await p.goto(B + '#start'); await p.waitForTimeout(3000); await p.reload(); await p.waitForTimeout(1500);
  const alt = await p.evaluate(async () => ({ caches: await caches.keys(), ctl: !!navigator.serviceWorker.controller, v: (await import('./kern.js')).VERSION }));
  fs.writeFileSync(WAHL, NEU);
  await p.reload(); await p.waitForTimeout(600);
  await p.evaluate(async () => { const r = await navigator.serviceWorker.getRegistration(); await r.update().catch(() => {}); });
  let banner = false;
  for (let i = 0; i < 30 && !banner; i++) { await p.waitForTimeout(300); banner = await p.locator('.neu-fassung [data-neu="laden"]').isVisible().catch(() => false); }
  const zwischen = await p.evaluate(async () => { const r = await navigator.serviceWorker.getRegistration(); return { waiting: !!r.waiting, installing: !!r.installing, caches: await caches.keys() }; });
  if (banner) { await Promise.all([p.waitForEvent('load', { timeout: 8000 }).catch(() => null), p.locator('.neu-fassung [data-neu="laden"]').tap()]); await p.waitForTimeout(2000); }
  const neu = await p.evaluate(async () => ({ caches: await caches.keys(), ctl: !!navigator.serviceWorker.controller, v: (await import('./kern.js?x=' + Date.now()).catch(() => ({}))).VERSION, txt: document.title }));
  const kernHash = await p.evaluate(async () => { const r = await caches.match('./kern.js'); const t = r ? await r.text() : ''; return (t.match(/VERSION = '([^']+)'/) || [])[1]; });
  await ctx.setOffline(true); await p.reload().catch(() => {}); await p.waitForTimeout(1500);
  const offline = await p.evaluate(() => !!document.querySelector('#leiste a')).catch(() => false);
  console.log(JSON.stringify({ alt, banner, zwischen, neu, kernImSpeicher: kernHash, offline, fehler }));
  await b.close();
})();
