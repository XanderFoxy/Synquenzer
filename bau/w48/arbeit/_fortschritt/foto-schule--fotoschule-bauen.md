# Fortschritt: Fotoschule bauen
Start: 29.11. (kein früherer Stand gefunden)
## Plan (Architektur)
- app/: index.html, stil.css, speicher.js, app.js (Router, Lernpfad, Lektion, Spickzettel, Aufgaben, Ausrüstung, Einstellungen),
  uebungen.js (lazy: 8 Bausteine + Konfig je Lektion, SVG-Szenen), labor.js (lazy: Canvas-Bildlabor für Belichtung/Farbe/Schärfe/Dodge&Burn/HDR/RAW),
  kamera.js (lazy: getUserMedia + Raster + Wasserwaage), sw.js (VERSION fs-1), manifest.webmanifest, icon.svg/png
- daten/: pfad.json (Index), l-<kapitel>.json, kamera.json, aufgaben.json, ausruestung.json – gebaut mit werkzeug/baue-app-daten.py
  (lektion_id-Umschlüsselung l01..l14 -> echte IDs im Skript)
- Look: Fotostudio dunkelgrau, Wolfram-Bernstein, Kontaktbogen-Rahmen, Fettstift-Rot für erledigt.
## Erledigt
- Fortschrittsdatei angelegt
- werkzeug/baue-app-daten.py geschrieben + gelaufen -> app/daten/* (187 KB gesamt)
- app/speicher.js, app/stil.css, app/index.html, app/bilder.js (Piktogramme/Abzeichen), app/app.js (Router + alle Ansichten außer Übungen) geschrieben, node --check ok
## Nächster Schritt
- uebungen.js (Bausteine + 46 Konfigs), labor.js (Canvas), kamera.js, sw.js, manifest, icons, Test
