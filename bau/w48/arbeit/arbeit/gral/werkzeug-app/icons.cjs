// Erzeugt die PNG-Icons aus der gezeichneten Kelch-SVG (einmalig, Playwright).
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const ICONS = path.resolve(process.argv[2]);
const svgSrc = fs.readFileSync(path.join(ICONS, 'icon.svg'), 'utf8');
const kelch = svgSrc.match(/<g transform[^>]*>([\s\S]*?)<\/g>/)[1];
const defs = svgSrc.match(/<defs>[\s\S]*?<\/defs>/)[0];
function svg(rund, skala) {
  const off = (64 - 64 * skala) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="100%" height="100%">${defs}` +
    `<rect width="64" height="64" ${rund ? 'rx="14"' : ''} fill="url(#h)"/>` +
    `<g transform="translate(${off} ${off + 0.6}) scale(${skala})">${kelch}</g></svg>`;
}
(async () => {
  const b = await chromium.launch();
  const jobs = [
    ['icon-192.png', 192, true, 0.7], ['icon-512.png', 512, true, 0.7],
    ['apple-touch-icon.png', 180, false, 0.68], ['icon-maskable-512.png', 512, false, 0.52],
  ];
  for (const [name, size, rund, skala] of jobs) {
    const p = await b.newPage({ viewport: { width: size, height: size }, deviceScaleFactor: 1 });
    await p.setContent(`<html><body style="margin:0;background:transparent">${svg(rund, skala)}</body></html>`);
    await p.screenshot({ path: path.join(ICONS, name), omitBackground: true });
    await p.close();
  }
  await b.close();
  console.log('Icons fertig');
})();
