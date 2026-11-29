const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage();
 p.on('console', m => console.log('C', m.type(), m.text())); p.on('pageerror', e => console.log('PE', e.message));
 p.on('requestfailed', r => console.log('RF', r.url(), r.failure().errorText));
 await p.goto(process.argv[2], { waitUntil: 'load' }); await p.waitForTimeout(2000);
 console.log((await p.content()).slice(0, 300)); console.log(await p.evaluate(() => document.querySelector('#ansicht').innerHTML.slice(0, 300)));
 await b.close(); })();
