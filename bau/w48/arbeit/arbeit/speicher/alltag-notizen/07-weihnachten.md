# Weihnachts-App (push/weihnachten, VERSION '3' app.js:4; sw.js VERSION 'wz-3' + ?v=3 in index.html) – Notizen
Kein CSP-Meta, kein IDB, keine Cookies, kein Export. Helfer speicherLesen/speicherSchreiben app.js:10-11 (auch als window.WZ für bereiche.js).
- wz-tueren-<Jahr> [geöffnete Türchen 1-24] app.js:353-360 (tuerMerken) – das einzige „Erlebnis“-Datum, < 200 B; je Tür einmal
- wz-filter {k:v} app.js:498-500 filterSetzen – Bequemlichkeit
- wz-lesegroesse Zahl bereiche.js:844/889 – Bequemlichkeit
- sessionStorage wz-zl (Karussell-Stelle) bereiche.js:319/330 – nicht sichern
Cache API: wz-3 (Schale + Daten) – keine Nutzerdaten.
Einhängen: speicherSchreiben app.js:11 = einzige Schreibstelle; Start: offeneListe() 354 liest lazy -> Cloud vor erstem Kalender-Zeichnen holen (oder nachladen und Kalender neu zeichnen). SW-Anmeldung app.js:609.
Zusammenführen: Türen = Vereinigung (nur dazu). Aufwand: sehr klein. (arbeit/weihnachten-app nutzt dieselben Schlüssel.)
