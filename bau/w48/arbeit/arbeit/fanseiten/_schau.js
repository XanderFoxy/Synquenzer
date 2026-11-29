// Prüfbilder mit Schritten: node _schau.js <thema> <w> <h> '<json [[hash, [[aktion, sel, wert]...], name]...]>'
const { chromium } = require('playwright');
(async () => {
  const [th, w, h, js] = process.argv.slice(2);
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1, hasTouch: true, isMobile: +w < 900 });
  const p = await ctx.newPage(); const fehler = [];
  p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) fehler.push(m.text()); }); p.on('pageerror', e => fehler.push('pageerror ' + e.message));
  await p.goto('http://127.0.0.1:8765/' + th + '/', { waitUntil: 'networkidle' });
  for (const [hash, schritte, name] of JSON.parse(js)) {
    if (hash) { await p.evaluate(x => { location.hash = x; }, hash); await p.waitForTimeout(700); }
    for (const [a, s, v] of schritte || []) {
      if (a === 'click') await p.click(s); else if (a === 'fill') await p.fill(s, v);
      else if (a === 'sel') await p.$eval(s, e => e.scrollIntoView({ block: 'start' }));
      else if (a === 'scroll') await p.evaluate(y => window.scrollBy(0, y), +s);
      await p.waitForTimeout(450);
    }
    await p.screenshot({ path: 'prueffotos-musik/' + th + '-' + w + '-' + name + '.png' });
  }
  console.log('Konsole:', fehler.length ? fehler.join(' | ') : 'sauber');
  await b.close();
})();
