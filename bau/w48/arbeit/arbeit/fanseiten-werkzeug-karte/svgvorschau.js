const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 820, height: 760 }, deviceScaleFactor: 1 });
  const T = process.argv[2];
  const h = fs.readFileSync(T + '-buehne.svg', 'utf8'), i = fs.readFileSync(T + '-icon.svg', 'utf8');
  await p.setContent('<body style="margin:0;background:#888"><div style="width:800px;height:220px;position:relative">' + h.replace('class="hero', 'style="width:800px;height:220px" class="hero') + '</div><div style="width:428px;height:220px;position:relative;margin-top:8px">' + h.replace('class="hero', 'style="width:428px;height:220px" class="hero') + '</div><div style="width:256px;margin-top:8px">' + i.replace('<svg ', '<svg width="256" height="256" ') + '</div></body>');
  await p.screenshot({ path: process.argv[3] }); await b.close();
})();
