/* Fanseiten-Kern – Offline-Speicher. VERSION und DATEIEN setzt der Bau (bau-werkzeug/baue.py) bei jeder Fassung neu. */
'use strict';
var VERSION = '1.0-29503ae3';
var PRAEFIX = 'fanseite-garfield-';
var DATEIEN = ["./", "index.html", "stil.css?v=1.0-29503ae3", "app.js?v=1.0-29503ae3", "manifest.webmanifest", "icon.svg", "icon-180.png", "icon-192.png", "icon-512.png", "daten/buecher.json", "daten/comics.json", "daten/deutschland.json", "daten/figuren.json", "daten/kurioses.json", "daten/macher.json", "daten/quellen.json", "daten/sammeln.json", "daten/spiele.json", "daten/steckbrief.json", "daten/strips.json", "daten/theorien.json", "daten/tv.json", "daten/zeitleiste.json", "daten/zukunft.json"];
var BILDER = PRAEFIX + 'fotos';
var MAX_BILDER = 80;

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(PRAEFIX + VERSION).then(function (c) {
    return c.addAll(DATEIEN.map(function (d) { return new Request(d, { cache: 'reload' }); }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf(PRAEFIX) === 0 && k !== PRAEFIX + VERSION && k !== BILDER; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
function aufraeumen(c) {
  return c.keys().then(function (ks) { if (ks.length > MAX_BILDER) return c.delete(ks[0]).then(function () { return aufraeumen(c); }); });
}
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin === location.origin) {
    // Seite und Daten: aus dem Speicher dieser Fassung, sonst Netz
    e.respondWith(caches.open(PRAEFIX + VERSION).then(function (c) {
      return c.match(req, { ignoreSearch: true }).then(function (r) {
        if (r) return r;
        if (req.mode === 'navigate') return c.match('./').then(function (s) { return s || fetch(req); });
        return fetch(req);
      });
    }));
    return;
  }
  if (req.destination === 'image' && /(^|\.)wikimedia\.org$/.test(url.hostname)) {
    // freie Fotos von Wikimedia Commons: einmal geladen, dann auch offline
    e.respondWith(caches.open(BILDER).then(function (c) {
      return c.match(req).then(function (r) {
        return r || fetch(req).then(function (n) {
          if (n && (n.ok || n.type === 'opaque')) c.put(req, n.clone()).then(function () { return aufraeumen(c); });
          return n;
        });
      });
    }));
  }
});
