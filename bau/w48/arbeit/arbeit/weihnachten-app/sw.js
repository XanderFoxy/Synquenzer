/* Service Worker – Weihnachtszeit. Bei jeder neuen Fassung VERSION hochzählen (und ?v= in index.html). */
'use strict';
var VERSION = 'wz-1';
var KERN = [
  './', 'index.html', 'style.css?v=1', 'app.js?v=1', 'manifest.webmanifest', 'icon.svg', 'icon-180.png',
  'fonts/cinzel-latin.woff2', 'fonts/greatvibes-latin.woff2', 'fonts/nunitosans-latin.woff2',
  'daten/kalender.json'
];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) {
    return c.addAll(KERN.map(function (u) { return new Request(u, { cache: 'reload' }); }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('wz-') === 0 && k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
function merken(req, res) {
  if (res && res.ok && res.type === 'basic') { var kopie = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, kopie); }); }
  return res;
}
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // Bilder von außen: normal laden
  // Seite selbst: erst Netz (damit Updates sofort ankommen), offline aus dem Speicher
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(function (r) { return merken(new Request('index.html'), r); }).catch(function () {
      return caches.match('index.html', { ignoreSearch: true });
    }));
    return;
  }
  // Schriften und Noten ändern sich nie: Speicher zuerst
  if (/\/(fonts|daten\/noten)\//.test(url.pathname)) {
    e.respondWith(caches.match(req).then(function (h) { return h || fetch(req).then(function (r) { return merken(req, r); }); }));
    return;
  }
  // Alles andere (Daten, Code): sofort aus dem Speicher, im Hintergrund frisch holen
  e.respondWith(caches.match(req).then(function (h) {
    var netz = fetch(req).then(function (r) { return merken(req, r); }).catch(function () { return h; });
    return h || netz;
  }));
});
