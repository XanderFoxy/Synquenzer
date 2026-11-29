const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const dir = process.argv[2], out = process.argv[3], ids = process.argv.slice(4);
const osmd = fs.readFileSync(path.join(__dirname, 'node_modules/opensheetmusicdisplay/build/opensheetmusicdisplay.min.js'), 'utf8');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 900, height: 1200 }, deviceScaleFactor: 1 });
  const fehler = []; p.on('pageerror', e => fehler.push(e.message)); p.on('console', m => { if (m.type() === 'error') fehler.push(m.text()); });
  await p.setContent('<html><body style="background:#fff;margin:0"><div id="s"></div></body></html>');
  await p.addScriptTag({ content: osmd });
  for (const id of ids) {
    const xml = fs.readFileSync(path.join(dir, id + '.musicxml'), 'utf8');
    const r = await p.evaluate(async (xml) => {
      document.getElementById('s').innerHTML = '';
      const o = new opensheetmusicdisplay.OpenSheetMusicDisplay('s', { autoResize: false, drawTitle: true, drawCredits: false, drawPartNames: false });
      try { await o.load(xml); o.render(); return 'ok ' + document.querySelector('#s svg')?.getAttribute('height'); } catch (e) { return 'FEHLER ' + e.message; }
    }, xml);
    console.log(id, r);
    await p.screenshot({ path: path.join(out, id + '.png'), fullPage: true });
  }
  console.log('Konsolenfehler:', fehler.length, fehler.slice(0, 5));
  await b.close();
})();
