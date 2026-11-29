/* Um die Ecke – Service Worker. Bei jeder neuen Fassung VERSION hochzählen (ude-1, ude-2, …). */
'use strict';
var VERSION = 'ude-4';
var SCHALE = ['./', 'index.html', 'stil.css', 'motive.js', 'schritt.js', 'app.js', 'manifest.webmanifest', 'icon.svg', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'daten/start.json'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(SCHALE); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== VERSION && k.indexOf('ude-') === 0; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return; // Fotos und Links nach außen: direkt übers Netz
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(function (a) {
      var k = a.clone(); caches.open(VERSION).then(function (c) { c.put('index.html', k); }); return a;
    }).catch(function () { return caches.match('index.html'); }));
    return;
  }
  if (u.pathname.indexOf('/daten/') >= 0) {
    // Kapitel erst laden, wenn sie gebraucht werden; danach sofort aus dem Speicher, im Hintergrund auffrischen
    e.respondWith(caches.open(VERSION).then(function (c) {
      return c.match(r).then(function (alt) {
        var neu = fetch(r).then(function (a) { if (a.ok) c.put(r, a.clone()); return a; });
        if (alt) { neu.catch(function () {}); return alt; }
        return neu;
      });
    }));
    return;
  }
  e.respondWith(caches.match(r).then(function (alt) {
    return alt || fetch(r).then(function (a) {
      if (a.ok) { var k = a.clone(); caches.open(VERSION).then(function (c) { c.put(r, k); }); }
      return a;
    });
  }));
});
