const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--autoplay-policy=no-user-gesture-required'] });
  const ctx = await b.newContext({ viewport: { width: 428, height: 926 }, hasTouch: true, isMobile: true, permissions: ['microphone'] });
  const p = await ctx.newPage(); p.on('pageerror', (e) => console.log('pageerror', e.message));
  await p.goto('http://localhost:8961/app/#uebungen'); await p.waitForTimeout(1000);
  const s = p.locator('summary', { hasText: 'Vokal-Übergänge langsam' }).first();
  console.log('summary vorhanden', await s.count());
  await s.scrollIntoViewIfNeeded(); await s.tap(); await p.waitForTimeout(400);
  console.log('offen nach Tipp:', await s.evaluate((e) => e.parentElement.open), '| Box:', JSON.stringify(await s.boundingBox()));
  await p.goto('http://localhost:8961/app/#mitsingen/the-wall'); await p.waitForTimeout(2500);
  console.log('Teil-Chips:', (await p.locator('.ms-chips button').allInnerTexts()).join(' | '));
  for (const t of ['Zwischenteil', 'Refrain 2']) {
    const k = p.locator('.ms-chips button', { hasText: t }).first();
    if (!(await k.count())) { console.log(t, 'fehlt'); continue; }
    await k.scrollIntoViewIfNeeded(); await k.tap(); await p.waitForTimeout(300);
    console.log(t, 'an:', await p.locator('.ms-chips button.an').innerText(), '| Box', JSON.stringify(await k.boundingBox()));
  }
  await b.close();
})();
