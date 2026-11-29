// Zusatzfotos: Randmarken (2:253 Juz 3/Seite 42), Sajda 7:206, Einstellungen arabisch – nur zum Ansehen
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const APP = process.argv[2]; const OUT = process.argv[3];
const PORT = 8000 + Math.floor(Math.random() * 900); const B = `http://127.0.0.1:${PORT}/`;
const warte = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const server = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1'], { cwd: APP, stdio: 'ignore' });
  await warte(600);
  const br = await chromium.launch();
  const ctx = await br.newContext({ viewport: { width: 428, height: 926 }, deviceScaleFactor: 1, hasTouch: true });
  const p = await ctx.newPage(); const fehler = [];
  p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') fehler.push(m.text()); });
  p.on('pageerror', (e) => fehler.push(e.message));
  await p.goto(B); await p.evaluate(() => localStorage.setItem('koran.einst', JSON.stringify({ ar: true, en: false, no: true, gr: 1, uth: true, arUI: true, mk: true, uthGesetzt: true })));
  await p.goto(B + 'index.html#/s/2/252'); await p.reload(); await p.waitForSelector('#v253 .rand'); await warte(600);
  await p.screenshot({ path: path.join(OUT, 'x1-rand-253.png') });
  await p.goto(B + '#/s/7/205'); await p.waitForSelector('#v206'); await warte(600);
  await p.screenshot({ path: path.join(OUT, 'x2-sajda-7-206.png') });
  await p.click('[data-act="einst"]'); await p.waitForSelector('#blatt.auf'); await warte(500);
  await p.screenshot({ path: path.join(OUT, 'x3-einst-ar.png') });
  await p.goto(B + '#/s/1'); await p.waitForSelector('#v1'); await warte(600);
  await p.screenshot({ path: path.join(OUT, 'x4-fatiha.png') });
  console.log('Konsole:', fehler.length ? fehler : 'keine Fehler');
  await br.close(); server.kill();
})();
