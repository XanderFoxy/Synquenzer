# Heiliger Gral – bauen (Fortschritt)
Start 29.11. – Fortschrittsdatei neu angelegt (gab es noch nicht).
- [ ] Daten-Schema sichten
- [ ] Bau-Skript (zusammenführen, prüfen) -> app/daten/
- [ ] index.html, stil.css, app.js, sw.js, manifest, Icons
- [ ] node --check + Playwright 3 Größen
- [x] Daten-Schema gesichtet (24 Dateien, 4 davon ab18:true: erotik-ab18 + ab18-maenner-geraete/puppen/reizstrom)
- [x] bau_app.py geschrieben (arbeit/gral/bau_app.py) – normalisiert, überspringt Fehler, schreibt app/daten/{index,suche,ab18-index}.json, b/*.json, a/*.json, setzt Version
- [x] app/index.html + app/stil.css geschrieben (Kelch als SVG-Symbol #s-kelch im HTML)
- [ ] app/app.js (in Arbeit), dann sw.js, manifest, Icons (per Playwright aus SVG), bau_app.py laufen lassen, Test
- [x] app.js, sw.js, manifest, icons (werkzeug-app/icons.cjs) fertig; bau_app.py gelaufen: 21 Bereiche/297 Kat. sichtbar, 4 Ab-18-Bereiche/32 Kat., keine Lesefehler
- [ ] Playwright-Test (werkzeug-app/test.cjs) 428x926, 926x428, 760x1000
- [x] Playwright 285 Prüfungen ok (3 Größen, offline, keine Konsolenfehler). Fix: .karten grid minmax(0,1fr) gegen Überbreite durch Tabellen
- [x] FERTIG: Fassung 20261129-f516404b, node --check ok, Playwright 285/285 ok (428x926, 926x428, 760x1000, offline, Konsole leer)
  Neu bauen nach Datenänderung: python3 arbeit/gral/bau_app.py ; Test: NODE_PATH=$(npm root -g) node arbeit/gral/werkzeug-app/test.cjs arbeit/gral/app arbeit/gral/pruefbilder
