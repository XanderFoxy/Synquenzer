const { chromium } = require('playwright');
const fs = require('fs');
const d = JSON.parse(fs.readFileSync(process.argv[2]));
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 900, height: 760 }, deviceScaleFactor: 1 });
  const svg = (vb) => `<svg viewBox="${vb}" width="440" style="background:#123;margin:4px"><path d="${d.land}" fill="#456" stroke="#9ab" stroke-width="1" vector-effect="non-scaling-stroke"/><path d="${d.grenzen}" fill="none" stroke="#fff" stroke-width=".7" stroke-dasharray="2 2" vector-effect="non-scaling-stroke"/></svg>`;
  await p.setContent('<body style="margin:0;background:#000">' + svg(d.vb) + svg(process.argv[4] || '200 170 190 220') + '</body>');
  await p.screenshot({ path: process.argv[3] }); await b.close();
})();
