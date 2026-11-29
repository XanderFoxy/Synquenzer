const { chromium } = require('playwright'); const { spawn } = require('child_process'); const fs = require('fs');
const APP = process.argv[2]; const PORT = 8950; const B = `http://127.0.0.1:${PORT}/`;
(async () => {
  const sv = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1'], { cwd: APP, stdio: 'ignore' });
  await new Promise((r) => setTimeout(r, 600));
  const br = await chromium.launch(); const ctx = await br.newContext({ viewport: { width: 428, height: 926 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage(); await p.goto(B); await p.waitForSelector('.sure-zeile'); await p.click('#knopf-sprache'); await p.waitForSelector('.sure-zeile[dir="rtl"]');
  await p.goto(B + '#/s/3/141'); await p.waitForSelector('#v173 .ar.uth', { timeout: 8000 }).catch(() => console.log('173 fehlt'));
  const u = JSON.parse(fs.readFileSync(APP + '/daten/u/003.json'));
  for (const a of [141, 143, 173]) {
    const t = await p.evaluate((a) => { const el = document.querySelector(`#v${a} .ar.uth`); if (!el) return null; const k = el.cloneNode(true); k.querySelectorAll('.aend-uth,.aend,.sajda-z').forEach((x) => x.remove()); return k.textContent.replace(/\s+$/, ''); }, a);
    console.log(a, t === u.v[a - 1] ? 'gleich' : 'ANDERS', t === null ? 'null' : '');
  }
  await br.close(); sv.kill();
})();
