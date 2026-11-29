const { chromium } = require('playwright');
const http = require('http');
(async () => {
  const srv = http.createServer((q, r) => { r.writeHead(200, { 'content-type': 'text/html' }); r.end('<!doctype html><p>x'); }).listen(8794);
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('http://localhost:8794/');
  const r = await p.evaluate(async () => { try { const x = await fetch('https://dbdnsryoivvezspgydpx.supabase.co/functions/v1/speicher?forceFunctionRegion=eu-central-1'); return x.status + ' ' + (await x.text()).slice(0, 80); } catch (e) { return 'FEHLER ' + e.message; } });
  console.log('ohne Optionen:', r);
  await b.close(); srv.close();
})();
