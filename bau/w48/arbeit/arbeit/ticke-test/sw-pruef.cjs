const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext()).newPage();
  await p.goto(process.argv[2] + 'manifest.webmanifest');
  const r = await p.evaluate(async () => {
    const t = await (await fetch('./sw.js', { cache: 'reload' })).text();
    const D = JSON.parse(t.match(/\/\*DATEIEN\*\/(\[[^\]]*\])/)[1]), P = JSON.parse(t.match(/\/\*PRUEF\*\/(\{[^}]*\})/)[1]);
    const falsch = [];
    for (const d of D) { const res = await fetch(new Request(d, { cache: 'reload' })); const h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', await res.arrayBuffer()))].slice(0, 8).map((b) => b.toString(16).padStart(2, '0')).join(''); if (!res.ok || h !== P[d]) falsch.push(d + ' ' + res.status + ' ' + h + ' ≠ ' + P[d]); }
    return { n: D.length, falsch };
  });
  console.log(JSON.stringify(r, null, 1)); await b.close();
})();
