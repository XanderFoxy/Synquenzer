// Rendert die PNG-Icons aus icon.svg (Playwright, ohne Zusatzpakete).
const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path');
const APP = path.join(__dirname, '..', 'app');
const svg = fs.readFileSync(path.join(APP, 'icon.svg'), 'utf8');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ deviceScaleFactor: 1 });
  for (const [name, s, maske] of [['icon-180.png', 180, true], ['icon-192.png', 192, false], ['icon-512.png', 512, false], ['icon-maskable-512.png', 512, true]]) {
    // Maskable/Apple: volle Fläche ohne runde Ecken, Motiv etwas kleiner (Sicherheitszone)
    const inner = maske ? svg.replace('rx="112"', 'rx="0"').replace('<svg ', '<svg ') : svg;
    const html = `<html><body style="margin:0;background:${maske ? '#0e3a2b' : 'transparent'}"><div style="width:${s}px;height:${s}px;display:grid;place-items:center">${maske ? `<div style="width:${s}px;height:${s}px;transform:scale(.86)">${inner.replace('<svg ', `<svg width="${s}" height="${s}" `)}</div>` : inner.replace('<svg ', `<svg width="${s}" height="${s}" `)}</div></body></html>`;
    await p.setViewportSize({ width: s, height: s });
    await p.setContent(html);
    await p.screenshot({ path: path.join(APP, name), omitBackground: !maske, clip: { x: 0, y: 0, width: s, height: s } });
    console.log('ok', name);
  }
  await b.close();
})();
