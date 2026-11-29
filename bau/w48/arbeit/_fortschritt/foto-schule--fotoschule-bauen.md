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
## Neustart-Fortsetzung (2. Lauf, 29.11.)
- Gelesen: app.js-Schnittstelle FS.uebungen.starte(platz, L, {erfolg}) -> {stopp}; FS.kamera.starte(platz) -> {stopp}.
- uebungen.js wird aus werkzeug/ue/*.js zusammengesetzt (werkzeug/baue-uebungen.sh, Reihenfolge nach Dateiname):
  00-kern.js (vorhanden: regler/wahl/zieh/vergleich/punkte/timing/sortier) + 05-kern2.js (kette, zeichnen, halten, assistent, varianten)
  10-szenen.js (SVG-Helfer) + 20..80 je Kapitel (U['lektion-id']=function(platz,api)) + 99-ende.js (Export).
- labor.js (Canvas, lazy aus uebungen.js) für Lektionen 4, 26, 38, 39, 40, 41, 42.
- CSS: .szene touch-action pan-y als Standard, .szene.greif = none (nur Zieh/Mal-Übungen).
- 05-kern2.js (kette, zeichenUebung, halteUebung, labor-Lader), 10-szenen.js (Z.*-Zeichenhelfer, hell(), mischF()), 20-grundlagen.js (L1–L5) geschrieben.
- reglerUebung kann cfg.aktualisiere (Szene einmal zeichnen, danach nur Opacity umschalten).
- Nächster Schritt: 30-bildaufbau.js (L6–L15), 40-licht.js, 50-kamera.js, 60-genres.js, 70-bearbeitung.js, 80-rest.js, 99-ende.js, labor.js
- 30-bildaufbau.js (L6–L15), 40-licht.js (L16–L22), 50-kamera.js (L23–L27) geschrieben (noch ungetestet).
- Nächster Schritt: 60-genres.js (L28–L36), 70-bearbeitung.js (L37, L43 + labor-Aufrufe), 80-rest.js (L44–L46), 99-ende.js, baue-uebungen.sh, labor.js, kamera.js, CSS-Ergänzungen (.runden .zeitband .kontakt figure .szene.greif), sw.js, manifest, Icons
- 60-genres.js, 70-bearbeitung.js, 80-rest.js, 99-ende.js, werkzeug/baue-uebungen.sh fertig -> app/uebungen.js (178 KB, node --check ok). Alle 46 Lektionen haben eine Übung.
- Nächster Schritt: app/labor.js (Canvas: belichtung, raw, licht, farbe, lokal, dodge, schaerfe), dann kamera.js, CSS, sw/manifest/icons, Test.
- app/labor.js geschrieben (7 Arten: belichtung raw licht farbe lokal dodge schaerfe), node --check ok. Nächster Schritt: kamera.js, CSS, sw/manifest/icons, Test.
- kamera.js, CSS-Ergänzungen, sw.js (fs-1), manifest.webmanifest, icon.svg + icon-180/192/512.png (werkzeug/icons.js) fertig. Nächster Schritt: werkzeug/test-app.js (Playwright) schreiben und laufen lassen.
