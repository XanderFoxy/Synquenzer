// Muster-Baum: neue Fassung zeichnet exakt denselben Baum wie vorher (hoch/quer/falt)
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const erg = {};
  for (const [f, vp] of [['hoch', { width: 428, height: 926 }], ['quer', { width: 926, height: 428 }], ['falt', { width: 760, height: 1000 }]]) {
    const svgs = [];
    for (const u of ['http://127.0.0.1:8785/', 'http://127.0.0.1:8783/']) {
      const p = await (await b.newContext({ viewport: vp })).newPage();
      await p.goto(u + '?test=1#muster'); await p.waitForTimeout(1500);
      svgs.push(await p.evaluate(() => [...document.querySelectorAll('#inhalt svg')].map((s) => s.outerHTML).sort((a, b) => b.length - a.length)[0] || ''));
      await p.close();
    }
    erg[f] = { gleich: svgs[0] === svgs[1] && svgs[0].length > 1000, laenge: svgs[0].length };
  }
  console.log(JSON.stringify(erg)); await b.close();
})();
