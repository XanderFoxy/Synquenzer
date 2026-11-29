/* Heiliger Gral – Service Worker: App-Schale vorab, Bereichsdaten beim ersten Öffnen (danach offline). */
'use strict';
const VERSION = '20261129-435bf59f';
const CACHE = 'gral-' + VERSION;
const PFLICHT = ['./', 'index.html', 'stil.css?v=' + VERSION, 'app.js?v=' + VERSION, 'daten/index.json'];
const EXTRA = ['manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', (ev) => {
  ev.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(PFLICHT.map((u) => new Request(u, { cache: 'reload' })));
    await Promise.all(EXTRA.map((u) => c.add(new Request(u, { cache: 'reload' })).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (ev) => {
  ev.waitUntil((async () => {
    const namen = await caches.keys();
    await Promise.all(namen.filter((n) => n.startsWith('gral-') && n !== CACHE).map((n) => caches.delete(n)));
    await self.clients.claim();
  })());
});

function mitZeitlimit(p, ms) {
  return new Promise((ok, nein) => {
    const t = setTimeout(() => nein(new Error('Zeit')), ms);
    p.then((r) => { clearTimeout(t); ok(r); }, (e) => { clearTimeout(t); nein(e); });
  });
}

self.addEventListener('fetch', (ev) => {
  const req = ev.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith(new URL('./', self.location).pathname)) return;

  if (req.mode === 'navigate') {
    // Seite: zuerst Netz (frisch), sonst gespeicherte Fassung
    ev.respondWith((async () => {
      const c = await caches.open(CACHE);
      try {
        const r = await mitZeitlimit(fetch(req), 4000);
        if (r && r.ok) c.put('index.html', r.clone()).catch(() => {});
        return r;
      } catch (e) {
        return (await c.match('index.html')) || (await c.match('./')) || Response.error();
      }
    })());
    return;
  }

  // Alles andere (Schale, Daten mit ?v=, Symbole): erst Speicher, sonst Netz und merken
  ev.respondWith((async () => {
    const c = await caches.open(CACHE);
    const treffer = await c.match(req);
    if (treffer) return treffer;
    const r = await fetch(req);
    if (r && r.ok && r.type === 'basic') c.put(req, r.clone()).catch(() => {});
    return r;
  })());
});
