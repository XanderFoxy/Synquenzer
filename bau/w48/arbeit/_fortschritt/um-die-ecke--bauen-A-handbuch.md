# Um die Ecke – Bauen A (Handbuch-App)
Stand: Baustein 1 fertig (Daten), 05:14 UTC
Arbeitsordner: .../scratchpad/arbeit/umdieecke/  Ausgabe: app/
## Erledigt
- Daten gesichtet: 13 Kniff-Dateien (410 Kniffe) + 5 Buch-Recherchedateien (keine Kniffe, nicht in die App; Vorbild-Bücher enthalten Comic-Marken)
- bau-app/verschlanken.py -> app/daten/start.json (11 KB), k-<kapitel>.json (13 Stück, 43-100 KB), suche.json (131 KB, 45 KB gz, erst bei Suche/Filter geladen)
  - gefahr gering->keine, mittel/hoch->vorsicht; beleg praxis/fachquelle/... -> geprüft (mit Quelle); Lieblinge ohne Unterthemen -> eigene Gruppen
  - Kniff des Kapitels: feste Wahl aus Rechercheberichten (k01, Glühwein, db17, z15, ex01, d21, ne01), sonst berechnet
  - Suche: 'espresso' findet k01
## Nächster Schritt
- app/index.html, stil.css, app.js (Hash-Routen: #/, #/k/<kap>, #/n/<kap>/<id>, #/suche, #/merk), SVG-Motive, sw.js, manifest, Icons
- dann bau-app/test.cjs (Playwright 428x926, 926x428, 760x1000)
- 05:20 app/stil.css fertig (Papier-Look, Reiter, Karten, Balken, Finger-weg, Mythos-Stempel, quer/Falt-Medienregeln)
- verschlanken.py: Shop-Suchlinks (ein Händler) -> Preisvergleich-Suche
- Nächster: app/app.js (Motive, Router, Seiten), index.html
- 05:35 app/motive.js (40 eigene Strichmotive + Startbild Ecke), app/app.js (Router, Start/Kapitel/Kniff/Suche/Merkliste, Kombinator, Finder), index.html, manifest.webmanifest, icon.svg, sw.js (VERSION ude-1) geschrieben, node --check ok
- Nächster: Icons PNG (180/192/512) per Playwright aus icon.svg; Testlauf bau-app/test.cjs
- 05:40 Icons PNG erzeugt (bau-app/icons.cjs). bau-app/test.cjs: 3 Viewports x 14 Schritte ALLES OK (keine Konsolenfehler, Espresso->k01)
- Nächster: Prüfbilder ansehen (bau-app/bilder/), Optik nachbessern, dann Bericht
- 05:50 Motiv-Zuordnung verbessert (Ibuprofen=Pille, Silber, Kolben, Eis), Startbild ohne Laterne, Kopfzeile kürzt sauber. Test erneut ALLES OK.
- FERTIG bis auf Bericht. Bitte prüfen: Foto-Thumbnails echt (Test nutzt Ersatzbild), Kniff des Kapitels für Handy/Strom/Gerät (berechnet).
- 05:55 Commons-Vorschaubilder auf Standardbreite 500px (Commons von hier nicht erreichbar, echte Bilder ungeprüft). Test ALLES OK. Bericht abgegeben.
