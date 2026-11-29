// Rollen-Chips: trifft ein Tipp 1 px über/unter dem sichtbaren Chip noch den Chip (44-px-Tippfläche)? Und: „NICHTS“-Knöpfe sind schon aktiv?
const { chromium } = require('playwright');
const B = process.argv[2] || 'http://127.0.0.1:8784/';
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 428, height: 926 }, hasTouch: true, isMobile: true }); const p = await ctx.newPage();
  await p.goto(B + '#/akte/gluehbirne'); await p.waitForSelector('.legende .chip');
  const chips = await p.evaluate(() => [...document.querySelectorAll('.legende .chip')].map((c) => { c.scrollIntoView({ block: 'center' }); const r = c.getBoundingClientRect(); const x = r.left + r.width / 2; const o = document.elementFromPoint(x, r.top - 1.5)?.closest('.chip') === c; const u = document.elementFromPoint(x, r.bottom + 1.5)?.closest('.chip') === c; return { t: c.textContent.trim(), h: Math.round(r.height), oben: o, unten: u }; }));
  await p.goto(B + '#/'); await p.waitForSelector('.karte');
  const aktiv = await p.evaluate(() => [...document.querySelectorAll('button')].filter((x) => /^(Alle|Nach Jahr|Alle Personen)$/.test(x.textContent.trim())).map((x) => ({ t: x.textContent.trim(), gedrueckt: x.getAttribute('aria-pressed') || x.getAttribute('aria-selected') || x.className })));
  console.log(JSON.stringify({ chips, aktiv }));
  await b.close();
})();
