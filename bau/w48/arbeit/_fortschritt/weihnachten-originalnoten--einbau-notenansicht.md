# Fortschritt: weihnachten-originalnoten / einbau-notenansicht
Start: 2026-11-29 05:54 UTC. Arbeitsordner: scratchpad/arbeit/weihnachten-app/
## Prüfung Klaviernoten-Bau
- weihnachten-klaviernoten--bauen-noten-bereich.md: STAND FERTIG (05:42 geändert) -> Einbau direkt erlaubt
## Erledigt
- Fortschrittsdatei angelegt
## Nächster Schritt
- App-Struktur lesen (noten.js, 03-lieder.js, sw.js, daten/noten/original/, daten-roh/noten-geschuetzt.json)
- [05:58] Struktur gelesen. Klaviernoten-Bereich (noten.js aus _bau/noten/teile/*.js, bauen.sh) hat schon: frei (eigener SVG-Satz+Spieler) und original (geschützt, Kauf-Link).
  Plan: neue Route #lieder/noten/blatt/<id>/<original|heute> in neuer Datei _bau/noten/teile/4-blatt.js (OSMD 1.8.9 von jsdelivr, lazy, SRI),
  Wiedergabe über vorhandenes lesen()+neuerSpieler(), OSMD-Cursor folgt. Daten: _bau/originalnoten/fassungen-bauen.py -> daten/noten-fassungen.json.
- Sicherung wz-4: _bau/originalnoten/vorher-wz4/ ; OSMD lokal (nur Test): _bau/originalnoten/lib/opensheetmusicdisplay-1.8.9.min.js (1,17 MB, 300 KB gzip), SRI in lib/osmd-1.8.9.sri.txt
- jsdelivr/unpkg/cdnjs aus der Umgebung gesperrt (403) -> im Test per context.route lokal ausliefern.
