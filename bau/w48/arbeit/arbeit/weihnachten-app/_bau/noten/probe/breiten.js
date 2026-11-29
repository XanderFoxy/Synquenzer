const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('http://127.0.0.1:8937/_bau/noten/probe/satz.html?b=396&d=stille-nacht-original-klavier.musicxml');
  await p.waitForFunction(() => document.title !== '');
  const r = await p.evaluate(() => fetch('../../../daten/noten/stille-nacht-original-klavier.musicxml').then(r => r.text()).then(x => { const st = window.SATZ_LESEN(x); window.SATZ_SETZEN(st, 396); return st.takte.slice(0, 3).map(t => ({ w: Math.round(t.w), laenge: t.laenge, sp: t.spalten.map(s => [s.start, Math.round(s.w), s.text]) })); }));
  console.log(JSON.stringify(r, null, 0)); await b.close();
})();
