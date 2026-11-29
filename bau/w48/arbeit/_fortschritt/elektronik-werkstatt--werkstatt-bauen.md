# Elektronik-Werkstatt – App bauen (Fortschritt)
Ordner App: arbeit/elektronik/app/  · Bau-Skripte: arbeit/elektronik/bau/ (nicht veröffentlichen)
## Plan (Bausteine, je einzeln lauffähig)
1. bau/cfg_*.py (Übungs-Konfiguration je Lektion, eigene Texte) + bau/daten_bauen.py -> app/daten/index.json, modul-a..e.json, reparatur.json, faelle.json
2. app/speicher.js (laden/speichern, localStorage try/catch), app/grafik.js (SVG-Bauteile)
3. app/index.html, app.css, app.js (Router, Lernpfad, Lektion, Quiz, Assistent, Fälle, Teile, Sicherheit)
4. app/uebungen.js (Engines: labor-Presets, farbcode, multimeter, platine zonen/messen, karten, sortieren, paare, rechnen, loeten, chip, baum, fall)
5. sw.js (V, DATEIEN, PRUEF via bau/sw-liste.mjs), manifest, icons
6. Test: bau/test.cjs (Playwright 428x926, 926x428, 760x1000)
## Erledigt
- Daten gesichtet (47 Lektionen, 7 Bäume, 4 Fälle)
## Nächster Schritt
- Baustein 1
