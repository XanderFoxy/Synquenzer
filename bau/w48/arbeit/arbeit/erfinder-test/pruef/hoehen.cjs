const { chromium } = require('playwright');
const B = process.argv[2] || 'http://127.0.0.1:8874/';
(async () => {
  const b = await chromium.launch();
  for (const vp of [{ width: 428, height: 926 }, { width: 926, height: 428 }, { width: 760, height: 1000 }]) {
    const ctx = await b.newContext({ viewport: vp, hasTouch: true, isMobile: true }); const p = await ctx.newPage();
    await p.goto(B + '#/personen'); await p.waitForSelector('.personen-liste li a'); await p.waitForTimeout(500);
    // alle einmal echt setzen und Höhen messen
    const h = await p.evaluate(() => {
      const li = [...document.querySelectorAll('.personen-liste li:not(.buchstabe)')];
      li.forEach((x) => (x.style.contentVisibility = 'visible'));
      const m = {}; li.forEach((x) => { const v = Math.round(x.getBoundingClientRect().height); m[v] = (m[v] || 0) + 1; });
      li.forEach((x) => (x.style.contentVisibility = ''));
      return { n: li.length, m };
    });
    // Ohne Scroll-Verankerung (wie Safari ohne overflow-anchor): tief springen, dann hochwischen – springt der Inhalt?
    await p.reload(); await p.waitForSelector('.personen-liste li a'); await p.waitForTimeout(400);
    const spr = await p.evaluate(async () => {
      document.documentElement.style.overflowAnchor = 'none'; document.body.style.overflowAnchor = 'none';
      window.scrollTo(0, document.documentElement.scrollHeight * 0.7); await new Promise((r) => setTimeout(r, 300));
      const res = [];
      for (let i = 0; i < 25; i++) {
        const a = [...document.querySelectorAll('.personen-liste li:not(.buchstabe) a')].find((x) => x.getBoundingClientRect().top > 120);
        const t0 = a.getBoundingClientRect().top;
        window.scrollBy(0, -300); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        const t1 = a.getBoundingClientRect().top;
        res.push(Math.round(t1 - t0 - 300));
      }
      return res.filter((x) => Math.abs(x) > 1);
    });
    console.log(JSON.stringify({ vp: vp.width + 'x' + vp.height, ...h, sprungOhneVerankerung: spr }));
    await ctx.close();
  }
  await b.close();
})();
