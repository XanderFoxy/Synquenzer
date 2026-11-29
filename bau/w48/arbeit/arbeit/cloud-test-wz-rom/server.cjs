// Kleiner statischer Server: node server.cjs <ordner> <port>
const http = require('http'), fs = require('fs'), path = require('path');
const WURZEL = path.resolve(process.argv[2]), PORT = +process.argv[3];
const TYP = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json', '.musicxml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.jpg': 'image/jpeg', '.webp': 'image/webp' };
http.createServer((q, r) => {
  let u = decodeURIComponent(q.url.split('?')[0].split('#')[0]);
  if (u.endsWith('/')) u += 'index.html';
  const p = path.join(WURZEL, u);
  if (!p.startsWith(WURZEL)) { r.writeHead(403); return r.end(); }
  fs.readFile(p, (e, d) => {
    if (e) { r.writeHead(404, { 'content-type': 'text/plain' }); return r.end('nicht da'); }
    r.writeHead(200, { 'content-type': TYP[path.extname(p)] || 'application/octet-stream', 'cache-control': 'no-store' }); r.end(d);
  });
}).listen(PORT, () => console.log('läuft', PORT, WURZEL));
