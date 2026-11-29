// Wie ich ticke: Long Tasks beim Tippen (CPU 4×)
const { chromium } = require('playwright');
const B = process.argv[2] || 'http://127.0.0.1:8783/';
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 428, height: 926 }, hasTouch: true, isMobile: true, deviceScaleFactor: 3 });
  const p = await ctx.newPage(); const cdp = await ctx.newCDPSession(p);
  await p.goto(B + '?test=1#start'); await p.waitForTimeout(1200);
  await p.evaluate(() => { window.__lt = []; new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lt.push(Math.round(e.duration)); }).observe({ type: 'longtask' }); });
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const mess = {};
  const m = async (n, fn, w = 900) => { await p.evaluate(() => { window.__lt.length = 0; }); await fn(); await p.waitForTimeout(w); mess[n] = await p.evaluate(() => [...window.__lt]); };
  await m('Reiter Muster', () => p.locator('#leiste a[data-r="muster"]').tap(), 1500);
  await m('Reiter Fragen', () => p.locator('#leiste a[data-r="fragen"]').tap(), 1200);
  await m('Big Five öffnen', () => p.evaluate(() => { location.hash = '#fragen/bigfive/start'; }), 1500);
  await p.waitForSelector('.frage[data-bereit]');
  await m('Antwort tippen', () => p.locator('.antwort').nth(3).tap());
  await p.waitForSelector('.frage[data-bereit]');
  await m('Antwort tippen 2', () => p.locator('.antwort').nth(1).tap());
  await m('Schnelle Wahl öffnen', () => p.evaluate(() => { location.hash = '#spiel/runde'; }), 1500);
  await p.waitForSelector('.sp-paar[data-bereit]');
  await m('Wahl tippen', () => p.locator('.sp-links').tap());
  await m('Reiter Profil', () => p.locator('#leiste a[data-r="profil"]').tap(), 1500);
  await m('Reiter Training', () => p.locator('#leiste a[data-r="training"]').tap(), 1500);
  await m('Reiter Text', () => p.locator('#leiste a[data-r="text"]').tap(), 1500);
  console.log(JSON.stringify(mess));
  await b.close();
})();
