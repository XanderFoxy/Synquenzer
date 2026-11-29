// Atem – Service Worker. 0.1.4: Schale zuerst aus dem Cache (kein Warten aufs Netz nach dem Aktualisieren),
// eine Fassung pro Cache: neu nur über eine neue sw.js, die beim Einrichten JEDE Datei gegen ihre Prüfsumme prüft (PRUEF).
// Versionswechsel: SCHALE und VERSION in app.js zusammen hochzählen; nach jeder Änderung an app/: node test/sw-pruefsummen.mjs (daten-test prüft beides).
const SCHALE = 'atem-schale-v13';   // v13: 0.2.5 (Gegenprüfung: Summ-Atmung, Doppeltipp), v12: 0.2.4 (Logik-Prüfung: Summ-Atmung, Unterbrechungen), v11: 0.2.3 (Klang & Vagus, Klang-Atem, Summ-Atmung mit Mikrofon, Selbsthypnose, Ton „Welle“), v10: 0.2.2 (Glas-Hände, ruhiger Stoß-Takt), v9: 0.2.1 (gläserner Mensch zurück + Leuchtlunge, Ton/Ansage stabil), v8 = 0.2.0, v7 = 0.1.6, v6 = 0.1.5
const V = '0.2.5';   // 025
// 016: + stimme.js, meditation.js, meditation-seite.js; Audio stimme/… NICHT (eigener Cache atem-stimme-v1, lädt bei Bedarf)
// 020: + layout (Rahmen/Token), figur (stilisierte Figur), signale (Zähltöne), ziele (Ziele/Programm/Fortschritt/Erinnerung/Health)
const DATEIEN = ['./', './index.html', './app.js', './symbole.js', './daten.js', './wissen.js', './plan.js', './uhr.js', './training.js',
  './sitzung.js', './fuehrung.js', './anatomie.js', './vorschau.js', './ton.js', './musik.js', './speicher.js', './manifest.webmanifest', './icon.svg', './icon-180.png',
  './icon-192.png', './icon-512.png',
  './stimme.js', './meditation.js', './meditation-seite.js',
  './layout.js', './figur.js', './signale.js', './ziele.js', './ziele-daten.js', './fortschritt.js', './erinnerung.js', './health.js',
  './klang.js', './klang-motor.js', './summ-mikro.js', './hypnose.js'];   // 023: Klang & Vagus (laden erst beim Öffnen, offline aus der Schale)
// SHA-256, erste 16 Zeichen – ERZEUGT von test/sw-pruefsummen.mjs, nicht von Hand ändern
const PRUEF = {'./':'8a18a6738053b5be', './index.html':'8a18a6738053b5be', './app.js':'197a1e71633db730', './symbole.js':'9db8e66221ca81bd', './daten.js':'306bb5ab261a5f82', './wissen.js':'1161763c05ab2ad4', './plan.js':'43babcbde603722b', './uhr.js':'bd85cbf3b5666388', './training.js':'354c65e339c6f68e', './sitzung.js':'b2eba434780de576', './fuehrung.js':'c30046c3d0586d58', './anatomie.js':'d65a46485b5ecc03', './vorschau.js':'f1583a7733cb2582', './ton.js':'f4672912b92cbbd5', './musik.js':'bee2f65b966f967e', './speicher.js':'0329adcf2fae1f49', './manifest.webmanifest':'de4a2d00f5c421dd', './icon.svg':'300072b0d1558b2a', './icon-180.png':'7e9a7bb31569bcbe', './icon-192.png':'345935289c33d11f', './icon-512.png':'cde2cd0b942bef9d', './stimme.js':'72dc05d5fb8e11bf', './meditation.js':'3752857d3bf68f40', './meditation-seite.js':'b23065927dfb06e7', './layout.js':'1b458dcd6b2aedd6', './figur.js':'d58d7bcfc6f6199c', './signale.js':'c10d1705f4fbcc2d', './ziele.js':'ec83e24c08eaec94', './ziele-daten.js':'08c795ff95283910', './fortschritt.js':'40e8839a95367997', './erinnerung.js':'b9ed6bc653e6cfba', './health.js':'1e23bde2afcf548b', './klang.js':'27daceedca280a6d', './klang-motor.js':'225b306c2a5b2482', './summ-mikro.js':'8abfabec9ebb1b81', './hypnose.js':'606918ddd1aeb236'};
// 016 Anfang: Stimmen (stimme/<sp>/…) in einem eigenen Cache – nie in der Schale (die wird bei jedem Versionswechsel gelöscht).
// Dateien mit Hash im Namen: erst Cache, sonst Netz, nur vollständige 200 ablegen; *.json: erst Netz, offline aus dem Cache;
// Range-Anfragen nicht abfangen. speicher.allesLoeschen() löscht atem-stimme-* mit (alle atem-* außer der Schale).
const STIMME = 'atem-stimme-v1';
async function stimme(e, url) {
  const c = await caches.open(STIMME);
  if (/\.[0-9a-f]{8}\.mp3$/.test(url.pathname)) {
    const r = await c.match(e.request); if (r) return r;
    const n = await fetch(e.request); if (n.status === 200 && !n.redirected) e.waitUntil(c.put(e.request, n.clone())); return n;
  }
  try { const n = await fetch(e.request, { cache: 'no-cache' }); if (n.status === 200) e.waitUntil(c.put(e.request, n.clone())); return n; }
  catch { const r = await c.match(e.request); return r || new Response('offline', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }); }
}
// 016 Ende
const neu = (d) => new Request(d, { cache: 'reload' });
const summe = async (r) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', await r.clone().arrayBuffer()))].slice(0, 8).map((b) => b.toString(16).padStart(2, '0')).join('');
self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    // Fassungs-Prüfung je Datei: liefert der Server (CDN-Cache, bis 600 s) noch EINE alte Datei, scheitert die Einrichtung;
    // der alte Worker bleibt, nächster Versuch beim nächsten Öffnen. Erst wenn alle stimmen, kommt alles in den Cache (nie halbe Fassungen).
    const alle = await Promise.all(DATEIEN.map(async (d) => { const r = await fetch(neu(d)); if (!r.ok || (await summe(r)) !== PRUEF[d]) throw new Error(d + ' ist nicht ' + V); return [d, r]; }));
    const c = await caches.open(SCHALE);
    for (const [d, r] of alle) await c.put(d, r);
    await self.skipWaiting();
  })().catch(async (f) => { await caches.delete(SCHALE); throw f; }));
});
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const n of await caches.keys()) if (n.startsWith('atem-schale-') && n !== SCHALE) await caches.delete(n);
    await self.clients.claim();
    for (const k of await self.clients.matchAll({ type: 'window' })) k.postMessage({ atem: V });   // Seiten mit anderer Fassung laden neu (app.js)
  })());
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.pathname.endsWith('/sw.js')) return;
  if (url.pathname.includes('/stimme/')) { if (!e.request.headers.has('range')) e.respondWith(stimme(e, url)); return; }   // 016
  e.respondWith((async () => {
    const c = await caches.open(SCHALE);
    let r = await c.match(e.request, { ignoreSearch: true });
    if (!r && e.request.mode === 'navigate') r = await c.match('./index.html');
    if (r) return r;
    try { return await fetch(e.request); } catch { return new Response('offline', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }); }
  })());
});
