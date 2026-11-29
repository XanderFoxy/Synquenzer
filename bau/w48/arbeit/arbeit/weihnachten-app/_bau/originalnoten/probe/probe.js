const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const cases = [['tochter-zion-original',0.8,'compact',926],['tochter-zion-original',0.75,'compact',428]];
  for (const [f,z,dp,w] of cases) {
    const p = await b.newPage({ viewport: { width: w, height: w>500?428:926 }, deviceScaleFactor: 1 });
    const errs=[]; p.on('console', m => { if (m.type()==='error') errs.push(m.text()); }); p.on('pageerror', e=>errs.push(String(e)));
    const t0=Date.now();
    await p.goto(`http://localhost:8951/_bau/originalnoten/probe/osmd.html?f=${f}&z=${z}&dp=${dp}`);
    await p.waitForFunction(()=>window.FERTIG||window.FEHLER,{timeout:30000});
    const r = await p.evaluate(()=>({fehler:window.FEHLER, n:(window.STEPS||[]).length, first:(window.STEPS||[]).slice(0,4), last:(window.STEPS||[]).slice(-2), h:document.getElementById('blatt').scrollHeight}));
    console.log(f,z,dp,w,'ms',Date.now()-t0,JSON.stringify(r),errs.slice(0,3));
    await p.screenshot({ path: `${__dirname}/../bilder/probe-${f}-${z}-${dp}-${w}.png`, fullPage: true });
    await p.close();
  }
  await b.close();
})();
