// Einzelprüfung: Aufklapp-Zeilen in #uebungen und „Verlauf löschen“ (mit angenommener Rückfrage)
const { chromium } = require('playwright');
const U = 'http://localhost:8961/app/';
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 428, height: 926 }, hasTouch: true, isMobile: true });
  await ctx.addInitScript(() => { if (!localStorage.getItem('gt.stimme')) localStorage.setItem('gt.stimme', JSON.stringify({ tief: 46, hoch: 58, kern: [49, 58], typ: 'Bariton', uebergaenge: [54, 58], quelle: 'profil' })); });
  const p = await ctx.newPage(); const fehler = [];
  p.on('pageerror', (e) => fehler.push(e.message));
  await p.goto(U + '#uebungen'); await p.waitForTimeout(1500);
  const n = await p.locator('#ansicht summary').count(); const res = [];
  for (let i = 0; i < Math.min(n, 40); i++) {
    const s = p.locator('#ansicht summary').nth(i);
    const t = (await s.innerText()).split('\n')[0];
    await s.scrollIntoViewIfNeeded(); const vor = await s.evaluate((e) => e.parentElement.open);
    await s.tap(); await p.waitForTimeout(120);
    const nach = await s.evaluate((e) => e.parentElement.open);
    if (vor === nach) res.push('OHNE WIRKUNG: ' + t);
  }
  console.log(`summary geprüft: ${Math.min(n, 40)} von ${n}`, res.length ? res : 'alle klappen auf/zu');
  // Verlauf löschen mit „OK“
  await p.evaluate(() => localStorage.setItem('gt.verlauf', JSON.stringify([{ art: 'uebung', titel: 'Test', datum: Date.now(), prozent: 70 }])));
  await p.goto(U + '#verlauf'); await p.waitForTimeout(800);
  p.once('dialog', (d) => d.accept());
  const vor = await p.locator('#ansicht').innerText();
  const k = p.locator('#ansicht button', { hasText: 'Verlauf löschen' });
  if (await k.count()) { await k.tap(); await p.waitForTimeout(500); }
  const nach = await p.locator('#ansicht').innerText();
  console.log('Verlauf löschen:', await k.count() ? (vor !== nach ? 'wirkt' : 'OHNE WIRKUNG') : 'Knopf nicht da', '| Verlauf jetzt:', await p.evaluate(() => localStorage.getItem('gt.verlauf')));
  console.log(fehler.length ? fehler : 'keine Fehler');
  await b.close();
})();
