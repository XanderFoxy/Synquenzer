const { chromium } = require('playwright');
(async () => {
  const [th, w, h, ...ziele] = process.argv.slice(2);
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
  const p = await ctx.newPage(); const fehler = [];
  p.on('console', m => { if (m.type() === 'error') fehler.push(m.text()); }); p.on('pageerror', e => fehler.push('pageerror ' + e.message));
  await p.goto('http://127.0.0.1:8765/' + th + '/', { waitUntil: 'networkidle' });
  for (const z of ziele) {
    const [hash, aktion] = z.split('|');
    if (hash) { await p.evaluate(x => { location.hash = x; }, hash); await p.waitForTimeout(700); }
    if (aktion) { for (const a of aktion.split(';')) { if (a.startsWith('click:')) await p.click(a.slice(6)); else if (a.startsWith('fill:')) { const [s, v] = a.slice(5).split('='); await p.fill(s, v); } else if (a.startsWith('scroll:')) await p.evaluate(y => window.scrollTo(0, +y), a.slice(7)); else if (a.startsWith('sel:')) await p.$eval(a.slice(4), e => e.scrollIntoView({block:'start'})); await p.waitForTimeout(450); } }
    await p.screenshot({ path: 'prueffotos-musik/' + th + '-' + w + '-' + (hash || 'x').replace(/[#\/?=&]+/g, '_') + (aktion ? '-' + aktion.replace(/[^a-z0-9]+/gi, '_').slice(0, 30) : '') + '.png' });
  }
  console.log('Konsole:', fehler.length ? fehler.join(' | ') : 'sauber');
  await b.close();
})();
