# Erfinder-Check – Wer war's wirklich?

Statische Web-App (ohne Bibliotheken): Wer hat eine Erfindung bekannt gemacht oder das Patent bekommen,
wer war vorher dran, wer zur selben Zeit, wie lange gab es das Konzept schon – und wem stehen die Credits zu.

## Veröffentlichen (nach /Synquenzer/erfinder/)
App-Dateien: `index.html`, `stil.css`, `app.js`, `sw.js`, `manifest.webmanifest`, `icon.svg`, `icon-180.png`,
`icon-192.png`, `icon-512.png`, `daten/app/*.json`.
Nicht nötig: `daten/*.json` (Rohrecherche), `skripte/`, `bau_*.py`, `_pruefung/` (Prüfbilder).

## Ändern
1. Recherche in `daten/*.json` bearbeiten (eine Datei je Bereich).
2. `python3 skripte/bau_app.py` – führt alles zusammen, schreibt `daten/app/` und trägt Version + Dateiliste
   in `sw.js` ein (Prüfsumme ändert sich automatisch; für eine neue Fassung `FASSUNG` im Skript hochzählen).
3. `node skripte/pruefung.js` – Prüflauf hochkant/quer/aufgeklappt (Konsole, Suche, Akte, Kopieren, Personen).

Gegenproben (brauchen Netz, Ergebnisse liegen in `skripte/`):
- Links: `skripte/quellen_status.txt` (HTTP-Status je Link, 28.11.2026)
- Patentnummern gegen Wikipedia: `python3 skripte/pruefe_patente.py` → `skripte/patent_pruefung.json`
- Icons neu zeichnen: `node skripte/icons.js`
