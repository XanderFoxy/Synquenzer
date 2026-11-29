# Fanseiten-Baukasten

Eine gemeinsame Grundlage für Fan-Lexika (Garfield, ALF, Serien der 80er – und später weitere).

## Neue Fanseite in 3 Schritten
1. `daten/<thema>.json` im Normformat `fanseite-1` anlegen (Aufbau siehe `bau-werkzeug/fs_hilfe.py`, Beispiel: `normiert/garfield.json`).
   Alternativ Rohdaten + `bau-werkzeug/adapter_<thema>.py` (so wie bei Garfield, ALF, 80er).
2. `themen/<thema>.json` (Farben, Kachelfarben, Schriften, Suchvorschläge, „Über diese Seite“) und in `themen/zeichne.py`
   ein eigenes Motiv für Bühne und App-Icon ergänzen (`python3 -I themen/zeichne.py`). Keine Figuren nachzeichnen.
3. `python3 -I bau-werkzeug/baue.py .` – baut alle Ordner neu (index.html, stil.css, app.js, sw.js, manifest, Icons, daten/).

## Bausteine (Blocktypen)
text (ton: frage/hinweis/unsicher) · fakten (stil: ausweis/mag) · karten (filter: plakette/chips) · zeitleiste · schritte ·
punkte (stil: haken/rang) · links · balken · tabelle · bilder · quellen · serien (80er-Filter) ·
liste (viele kurze Einträge mit eigener Suche und Filtern, z. B. 188 Serientitel) · programm (Sendeplan-Raster: Zeitraum → Uhrzeit/Was) ·
motiv (eigene SVG-Zeichnung mit Bildunterschrift). Karten können `details` (Liste k/v im Aufklapp-Teil) und `knopf` (Text des Aufklapp-Knopfs) haben;
Links, die mit `#/` beginnen, bleiben in der Seite.

## Thema: eigene Dateien
`"dateien": {"schrift/x.woff2": "<thema>-x.woff2"}` kopiert Dateien aus `themen/` in den Ordner (z. B. freie Schrift + Lizenz),
`"vorladen": ["schrift/x.woff2"]` lädt die Schrift früh vor. Adapter dürfen mit `auslassen(pfad, text)` bewusst Bau-Notizen
(interne Hinweise, Markennamen) von der Prüfung „nichts ausgelassen“ ausnehmen – nur mit Begründung im Adapter.

## Prüfen
`python3 -m http.server 8765` im Fanseiten-Ordner, dann `node bau-werkzeug/pruefe.js http://127.0.0.1:8765/ prueffotos`
(3 Formate: 428×926, 926×428, 760×1000; Kacheln, Suche, Merken, Filter, Links, Offline).

## Fotos
Nur frei lizenzierte Commons-Fotos mit Urheber/Lizenz. Sie werden zur Laufzeit von Wikimedia geladen.
Lokal ablegen (dann auch offline): `python3 -I bau-werkzeug/hole_bilder.py .` und danach neu bauen.

## Fassung
Der Bau setzt in `sw.js` und `index.html` automatisch eine neue Fassung (Prüfsumme über alle Dateien) – so kommt jedes Update auf dem iPhone an.
