const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 428, height: 926 }, hasTouch: true, isMobile: true })).newPage();
  await p.goto('http://127.0.0.1:8783/?test=1#antworten'); await p.waitForTimeout(800);
  const info = await p.evaluate(() => { const bs = [...document.querySelectorAll('#inhalt button')]; const x = bs.find((e) => /Fantasie/.test(e.textContent)); if (!x) return 'nicht gefunden ' + bs.length; const r = x.getBoundingClientRect(); const d = x.closest('details'); return { html: x.outerHTML.slice(0, 300), r: [r.x, r.y, r.width, r.height], details: d ? d.open : null, parentHidden: !!x.closest('[hidden]'), vis: getComputedStyle(x).visibility, cv: getComputedStyle(x.parentElement).contentVisibility, disp: getComputedStyle(x).display }; });
  console.log(JSON.stringify(info, null, 1));
  try { await p.locator('#inhalt button', { hasText: 'Fantasie' }).first().tap({ timeout: 3000 }); console.log('tap ok'); } catch (e) { console.log(e.message.split('\n').slice(0, 12).join('\n')); }
  await b.close();
})();
