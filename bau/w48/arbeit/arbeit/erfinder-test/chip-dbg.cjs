const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 428, height: 926 }, hasTouch: true, isMobile: true }); const p = await ctx.newPage();
  await p.goto('http://127.0.0.1:8784/#/akte/gluehbirne'); await p.waitForSelector('.legende .chip');
  console.log(await p.evaluate(() => { const c = document.querySelector('.legende .chip'); c.scrollIntoView({ block: 'center' }); const r = c.getBoundingClientRect(); const x = r.left + r.width / 2; const out = []; for (const dy of [0.5, 1, 1.5, 2.5]) { const e = document.elementFromPoint(x, r.bottom + dy); out.push(dy + ':' + e.tagName + '.' + e.className + ' ' + (e.textContent || '').slice(0, 30)); } const L = c.parentElement; const cs = getComputedStyle(L); return out.join(' | ') + ' || legende overflow=' + cs.overflow + ' ' + L.className + ' next=' + L.nextElementSibling?.className + ' ' + JSON.stringify(L.nextElementSibling?.getBoundingClientRect().top) + ' chipBottom=' + r.bottom + ' after=' + getComputedStyle(c, '::after').bottom + ' parentOverflow=' + getComputedStyle(L.parentElement).overflow + ' ' + L.parentElement.className; }));
  await b.close();
})();
