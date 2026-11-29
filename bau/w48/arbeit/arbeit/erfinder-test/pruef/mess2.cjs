const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 428, height: 926 }, isMobile: true, hasTouch: true })).newPage();
  await p.goto('http://127.0.0.1:8874/#/personen'); await p.waitForSelector('.personen-liste li a'); await p.waitForTimeout(400);
  console.log(await p.evaluate(() => [...document.querySelectorAll('.personen-liste li:not(.buchstabe)')].slice(0, 8).map((x) => x.getBoundingClientRect().height + '/' + x.querySelector('a').getBoundingClientRect().height).join(' ')));
  await b.close(); })();
