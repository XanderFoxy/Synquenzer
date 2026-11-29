const { chromium } = require('playwright'); const fs=require('fs'); const path=require('path');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 926, height: 428 }, deviceScaleFactor: 1, serviceWorkers: 'block' });
  await ctx.route(/opensheetmusicdisplay@1\.8\.9\/build\/opensheetmusicdisplay\.min\.js$/, r => r.fulfill({ status: 200, contentType: 'application/javascript', headers: { 'access-control-allow-origin': '*' }, body: fs.readFileSync(path.join(__dirname,'..','lib','opensheetmusicdisplay-1.8.9.min.js')) }));
  const p = await ctx.newPage();
  await p.goto('http://localhost:8951/#lieder/noten/blatt/stille-nacht/original');
  await p.waitForFunction(() => document.querySelector('#bl-osmd svg') && !document.querySelector('#nt-play').disabled);
  const r = await p.evaluate(() => {
    var box = document.querySelector('#bl-osmd'); var rb = box.getBoundingClientRect();
    var img = box.querySelector('img'); var ri = img.getBoundingClientRect();
    var c = window.opensheetmusicdisplay ? null : null;
    return { box: [rb.top, rb.height], img: [ri.top - rb.top, ri.left - rb.left, ri.height, img.style.top, img.style.left, img.height, img.style.height, img.getAttribute('height')], svgs: box.querySelectorAll('svg').length, kids: Array.from(box.children).map(e => e.tagName + '.' + e.className + ' ' + e.style.position) };
  });
  console.log(JSON.stringify(r));
  await b.close();
})();
