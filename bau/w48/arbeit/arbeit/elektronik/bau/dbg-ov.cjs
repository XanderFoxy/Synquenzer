const T = require('./test-gemein.cjs');
(async () => {
  const srv = await T.server(); const b = await T.chromium.launch();
  try {
    const p = await (await b.newContext({ viewport: { width: 428, height: 926 }, serviceWorkers: 'block' })).newPage();
    await p.goto(T.BASE + '#/fall/arranger-display-bruch'); await p.waitForTimeout(800);
    console.log(await p.evaluate(() => { const W = window.innerWidth; return [...document.querySelectorAll('#haupt *')].filter((e) => e.getBoundingClientRect().right > W + 1).slice(0, 8).map((e) => e.tagName + '.' + e.className + ' r=' + Math.round(e.getBoundingClientRect().right) + ' "' + (e.textContent || '').slice(0, 60) + '"'); }));
    console.log(await p.evaluate(() => [...document.querySelectorAll('label.schalter')].map((l) => Math.round(l.getBoundingClientRect().height))));
  } finally { await b.close(); srv.kill(); }
})();
