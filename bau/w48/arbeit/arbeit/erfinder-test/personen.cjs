// Personenliste: Höhen der Einträge (für content-visibility), Zurück an dieselbe Stelle, Long Task beim Öffnen (4×)
const { chromium } = require('playwright');
const B = process.argv[2] || 'http://127.0.0.1:8784/';
(async () => {
  const b = await chromium.launch(); const erg = {};
  for (const [f, vp] of [['hoch', { width: 428, height: 926 }], ['quer', { width: 926, height: 428 }], ['falt', { width: 760, height: 1000 }]]) {
    const ctx = await b.newContext({ viewport: vp, hasTouch: true, isMobile: true }); const p = await ctx.newPage();
    const fehler = []; p.on('pageerror', (e) => fehler.push(e.message));
    await p.goto(B + '#/'); await p.waitForSelector('.karte');
    await p.evaluate(() => { window.__lt = []; new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lt.push(Math.round(e.duration)); }).observe({ type: 'longtask' }); });
    const cdp = await ctx.newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    await p.locator('.leiste-unten a[data-tab="personen"]').tap(); await p.waitForTimeout(1200);
    const lt = await p.evaluate(() => [...window.__lt]);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
    const hoehen = await p.evaluate(() => { const h = {}; document.querySelectorAll('.personen-liste li:not(.buchstabe)').forEach((li) => { li.style.contentVisibility = 'visible'; }); document.querySelectorAll('.personen-liste li:not(.buchstabe)').forEach((li) => { const x = Math.round(li.getBoundingClientRect().height); h[x] = (h[x] || 0) + 1; }); document.querySelectorAll('.personen-liste li').forEach((li) => { li.style.contentVisibility = ''; }); return h; });
    // weit runter scrollen, Person öffnen, Zurück → gleiche Stelle, richtige Person sichtbar
    await p.evaluate(() => scrollTo(0, 15000)); await p.waitForTimeout(300);
    const ziel = await p.evaluate(() => { const a = [...document.querySelectorAll('.personen-liste a')].find((x) => { const r = x.getBoundingClientRect(); return r.top > 200 && r.bottom < innerHeight - 100; }); a.setAttribute('data-z', '1'); return { name: a.querySelector('.p-name').textContent, top: Math.round(a.getBoundingClientRect().top), y: scrollY }; });
    await p.locator('[data-z]').tap(); await p.waitForTimeout(500);
    await p.locator('#zurueck').tap(); await p.waitForTimeout(700);
    const zur = await p.evaluate((n) => { const a = [...document.querySelectorAll('.personen-liste a')].find((x) => x.querySelector('.p-name').textContent === n); return { y: scrollY, top: a ? Math.round(a.getBoundingClientRect().top) : null }; }, ziel.name);
    erg[f] = { longtasks: lt, hoehen, ziel, zurueck: zur, gleicheStelle: Math.abs(zur.top - ziel.top) <= 4, fehler };
    await ctx.close();
  }
  console.log(JSON.stringify(erg, null, 1)); await b.close();
})();
