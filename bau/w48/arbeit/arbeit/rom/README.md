# Roma – Geschichte & Stadt

Statische Web-App (ohne Bibliotheken; nur die Karte lädt Leaflet 1.9.4 bei Bedarf von cdnjs, mit Prüfsumme):
römische Geschichte spielerisch lernen (Zeitstrahl, Personen, Quiz in 3 Stufen, Zeitreise, Karteikarten, Sterne/Ränge)
und Rom entdecken (67 Orte mit Liste/Karte, 3 Spaziergänge, Erleben, Geheimtipps, Praktisch).

## Veröffentlichen (nach /Synquenzer/rom/)
App-Dateien: `index.html`, `stil.css`, `app.js`, `sw.js`, `manifest.webmanifest`, `icon.svg`, `icon-180.png`,
`icon-192.png`, `icon-512.png`, `daten/app/geschichte.json`, `daten/app/orte.json`.
Nicht nötig: `daten/geschichte.json`, `daten/orte.json` (Rohdaten), `skripte/`, `werkzeug/`, `_pruefung/` (Prüfbilder).

## Ändern
1. Rohdaten in `daten/geschichte.json` / `daten/orte.json` bearbeiten (Orte-Generator: `werkzeug/`).
2. `python3 skripte/bau_app.py` – führt beide Dateien zusammen, prüft alle Ortskennungen, ergänzt Verknüpfungen
   Ereignis↔Ort, baut die Spaziergänge, schreibt `daten/app/` und trägt Version + Dateiliste in `sw.js` ein.
   Für eine neue Fassung `FASSUNG` im Skript hochzählen.
3. `node skripte/pruefung.js [leaflet-ordner]` – Prüflauf hochkant 428×926, quer 926×428, aufgeklappt 760×1000.
   Ohne Netz zu cdnjs den Ordner `package/dist` aus `npm pack leaflet@1.9.4` angeben, sonst wird nur die Ersatzliste geprüft.
4. Icons neu zeichnen: `node skripte/icons.js`.

## Gespeichert (nur im Browser, Schlüssel `roma-v1`)
Quiz-Bestwerte, Zeitreise, Karteikarten („gewusst“), Merkliste, „gesehen“, Filter.
