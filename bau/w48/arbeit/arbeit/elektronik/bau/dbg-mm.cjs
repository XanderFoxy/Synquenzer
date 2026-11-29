const T = require('./test-gemein.cjs');
(async () => {
  const srv = await T.server(); const b = await T.chromium.launch();
  try {
    const ctx = await b.newContext({ viewport: { width: 428, height: 926 }, serviceWorkers: 'block' });
    await ctx.addInitScript(([k, z]) => { try { if (!sessionStorage.getItem('init')) { localStorage.setItem(k, JSON.stringify(z)); sessionStorage.setItem('init', '1'); } } catch {} }, [T.KEY, T.ALLES]);
    const p = await ctx.newPage();
    await p.goto(T.BASE + '#/l/multimeter-kennenlernen/ueben'); await p.waitForSelector('#ub .mm');
    for (const [sel, n] of [['[data-pos="V="]'], ['[data-a="anlegen"]'], ['.kf > .btn'], ['[data-pos="Ω"]'], ['[data-a="anlegen"]'], ['.kf > .btn'], ['[data-pos="diode"]'], ['[data-a="anlegen"]'], ['.kf > .btn'], ['[data-pos="mA"]'], ['[data-bu="mA"]'], ['[data-a="offen"]'], ['[data-a="luecke"]']]) {
      const l = p.locator('#ub ' + sel).first();
      await l.evaluate((e) => e.scrollIntoView({ block: 'center' }));
      try { await l.click({ timeout: 1500 }); console.log('ok', sel); } catch (e) { console.log('FAIL', sel, e.message.split('\n').slice(6, 16).join(' | ')); break; }
      console.log('   anz', await p.$eval('.mm .anz', (x) => x.textContent), await p.$eval('.mm-obj .melde', (x) => x.textContent.slice(0, 60)));
    }
  } finally { await b.close(); srv.kill(); }
})();
