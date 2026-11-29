// Kurzer Blick: Blatt im Dunkelmodus mit gültig geformtem, aber unbekanntem Code (Fehlerzustand). Kein Datensatz wird angelegt.
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const ueb = fs.readFileSync(path.join(__dirname, '../uebersicht-neu/index.html'), 'utf8').replace("{ id: 'kb', ", "{ id: 'kb', sync: 'kaninchenbau', ");
const srv = http.createServer((q, r) => { if (q.url.startsWith('/uebersicht/')) { r.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); r.end(ueb); } else { r.writeHead(204); r.end(); } }).listen(8796);
const A = '0123456789ABCDEFGHJKMNPQRSTVWXYZ'; let s = ''; for (let i = 0; i < 28; i++) s += A[(i * 7 + 3) % 32];
let c = 0; for (const ch of s) c = (c * 32 + A.indexOf(ch)) % 1021; const code = s + A[c >> 5] + A[c & 31];
(async () => {
  const b = await chromium.launch(); const x = await b.newContext({ viewport: { width: 428, height: 926 }, deviceScaleFactor: 1, colorScheme: 'dark', hasTouch: true, isMobile: true });
  await x.addInitScript(k => localStorage.setItem('speicher-code', k), code);
  const p = await x.newPage(); const fe = []; p.on('pageerror', e => fe.push(e.message));
  await p.goto('http://localhost:8796/uebersicht/#speicher'); await p.waitForFunction(() => /Fehler/.test(document.querySelector('.b-plak')?.textContent || ''), null, { timeout: 15000 }).catch(() => {});
  await p.waitForTimeout(400); await p.screenshot({ path: path.join(__dirname, 'fotos/11-dunkel-unbekannter-code.png') });
  console.log('Zustand:', await p.locator('.sp-stand').innerText(), '| Skriptfehler:', fe.length);
  await b.close(); srv.close();
})();
