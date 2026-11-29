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
- [06:10] FERTIG Baustein 1 (Daten): _bau/originalnoten/fassungen-bauen.py -> daten/noten-fassungen.json (37 KB, 15 Lieder; Knopf „Original/Urtext/Frühe Fassung/Schlichter Satz“ ehrlich nach Art).
  _bau/noten/daten-bauen.py um TONART (5 geschützte Lieder, nur aus Rohdaten) ergänzt -> daten/noten-original.json hat Feld „tonart“. noten-frei.json unverändert.
  OSMD-Probe: drawingParameters 'compact' am saubersten; Zoom ~0.75 hochkant. Probe: _bau/originalnoten/probe/osmd.html + probe.js (Server :8951)
- Nächster: _bau/noten/teile/4-blatt.js (OSMD laden, Ansicht, Spieler-Kopplung), dann 4-ansicht.js-Anbindung, noten.css, sw.js wz-5
- [06:25] FERTIG Baustein 2 (Ansicht): _bau/noten/teile/4-blatt.js (OSMD-Lader jsdelivr→unpkg mit SRI, detailBlatt, Umschalter, Tempo-Regler 40–120 %, Hände, Zoom, Cursor+rote Noten, Antippen=ab Takt, Fehlerfall offline).
  4-ansicht.js angepasst (Route blatt, Abschnitt „Original und heute“ in Übersicht, Verweis im freien Lied, Tonart/Schwierigkeit/„exakt wie die Aufnahme“ bei geschützten). noten.js neu gebaut (bauen.sh).
- Nächster: noten.css ergänzen, sw.js wz-5 (+CDN-Cache), app.js/index.html v5, Test
- [06:35] FERTIG Baustein 3: noten.css + Block aus _bau/originalnoten/blatt.css; sw.js wz-5 (noten-fassungen.json + 25 Original-Dateien in REST, OSMD-CDN Speicher-zuerst, OSMD-Kopie aus alter Version übernehmen); app.js VERSION '5'; index.html ?v=5; VEROEFFENTLICHEN.txt ergänzt.
- Nächster: Playwright-Test _bau/originalnoten/test-blatt.js (OSMD per context.route lokal)
- [06:50] Test _bau/originalnoten/test-blatt.js: OK in 428x926/926x428/760x1000 (15 Karten, SN Original+Heute spielen, Antippen, Zoom, Hand, Jingle-Original ohne Noten, alle 25 Dateien gesetzt 55–270 ms, White Christmas ohne Noten mit Kauf-Knopf+Tonart, keine Tippflächen <44, kein Querscrollen, 0 Konsolenfehler). Ergebnis: _bau/originalnoten/test-ergebnis.txt, Bilder _bau/originalnoten/bilder/
  Fixes: Rot-Markierung je Hand (gehalten bis neue Note), Antippen = nächste Zeile, Zoomstufen 0.55–1.25 (Start 0.75 hochkant / 0.95 breit).
- Nächster: Prüfbilder ansehen, Feinschliff, SW-Test kurz
- [07:00] Feinschliff: Fassungs-Info kompakt (Details aufklappbar), Noten früher im Bild; interne Wörter („aus dieser Umgebung“, „aus dem Gedächtnis“) in fassungen-bauen.py nutzerfreundlich ersetzt; SW-Kurztest _bau/originalnoten/test-sw.js OK (wz-5, 25 Originaldateien + Fassungen + OSMD im Speicher).
- Nächster: Schlussprüfung (test-blatt.js), Bericht
- [07:10] Schlussprüfung: node --check app.js/bereiche.js/noten.js/sw.js ok, JSON ok, test-blatt.js OK in allen 3 Größen (0 Konsolenfehler, 0 Probleme). noten.js 84 KB (24 KB gzip), noten.css 15 KB, noten-fassungen.json 37 KB. Server :8951 beendet.
- STAND: FERTIG. Nicht veröffentlicht (macht die Hauptsitzung).
