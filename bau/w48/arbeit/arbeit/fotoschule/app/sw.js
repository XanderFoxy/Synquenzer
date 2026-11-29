/* Fotoschule – Service Worker. Bei jeder Änderung VERSION hochzählen (fs-1, fs-2, …), damit das Update ankommt. */
var VERSION = 'fs-1';
var DATEIEN = ['./', 'index.html', 'stil.css', 'speicher.js', 'bilder.js', 'app.js', 'uebungen.js', 'labor.js', 'kamera.js', 'manifest.webmanifest', 'icon.svg', 'icon-180.png', 'icon-192.png',
  'daten/pfad.json', 'daten/aufgaben.json', 'daten/ausruestung.json', 'daten/kamera.json', 'daten/l-grundlagen.json', 'daten/l-bildaufbau.json', 'daten/l-licht.json', 'daten/l-kamera.json',
  'daten/l-genres.json', 'daten/l-bearbeitung.json', 'daten/l-ausruestung.json', 'daten/l-abschluss.json'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(DATEIEN.map(function (d) { return new Request(d, { cache: 'reload' }); })); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (n) { return n !== VERSION && n.indexOf('fs-') === 0; }).map(function (n) { return caches.delete(n); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request; if (r.method !== 'GET') return;
  var u = new URL(r.url); if (u.origin !== location.origin) return;
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(function (a) { var k = a.clone(); caches.open(VERSION).then(function (c) { c.put('index.html', k); }); return a; }).catch(function () { return caches.match('index.html'); }));
    return;
  }
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(function (t) {
    return t || fetch(r).then(function (a) { if (a.ok) { var k = a.clone(); caches.open(VERSION).then(function (c) { c.put(r, k); }); } return a; });
  }));
});
