/* Autark musizieren – Service Worker (offline).
   Bei jeder neuen Fassung: VERSION in app.js hochzählen, dann `node bau/sw-liste.mjs` laufen lassen.
   Das Skript schreibt V, DATEIEN und PRUEF neu – geänderte Bytes in sw.js lösen auf dem Gerät das Update aus. */
'use strict';
// >>> automatisch (bau/sw-liste.mjs)
const V = 'am-1.0.0';
const PRUEF = 'a67fc067f00abfae';
const KERN = ["./","index.html","app.css","app.js","logik.js","symbole.js","speicher.js","manifest.webmanifest","icon.svg","icon-180.png","daten/geraete.json","daten/produkte.json"];
const REST = ["boxen.js","daten/boxen.json","daten/powerbanks.json","daten/wissen.json","einkauf.js","icon-192.png","icon-512.png","icon-maskable-512.png","rechner.js","signal.js","wissen.js"];
// <<< automatisch
const CACHE = 'autark-musizieren-' + V;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) =>
    c.addAll(KERN.map((u) => new Request(u, { cache: 'reload' }))).then(() =>
      Promise.all(REST.map((u) => c.add(new Request(u, { cache: 'reload' })).catch(() => { /* später beim Öffnen */ })))
    )
  ).then(() => { if (!self.registration.active) return self.skipWaiting(); }));
});

// Update erst übernehmen, wenn der Nutzer „Jetzt laden“ tippt
self.addEventListener('message', (e) => { if (e.data === 'jetzt') self.skipWaiting(); });

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys
    .filter((k) => k.startsWith('autark-musizieren-') && k !== CACHE)
    .map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

function merken(schluessel, res) {
  if (res && res.ok && res.type === 'basic') { const kopie = res.clone(); caches.open(CACHE).then((c) => c.put(schluessel, kopie)); }
  return res;
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // Fotos und Links nach außen: normal laden
  if (req.mode === 'navigate') {
    // App-Hülle sofort aus dem Speicher (schnell, auch offline); das Adress-Fragment (#setup=…) bleibt im Browser.
    e.respondWith(caches.match('index.html').then((h) => h || fetch(req).then((r) => merken('index.html', r))));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((h) => h || fetch(req).then((r) => merken(req, r))));
});
