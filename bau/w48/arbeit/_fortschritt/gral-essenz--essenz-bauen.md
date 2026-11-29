# Gral 1.1 Essenz bauen – Fortschritt
Start: 2026-11-29
## Erledigt
- Sicherung: scratchpad/.sicherung/gral-vor-1.1/ (daten, bau_app.py, app) – 6 MB
- Gelesen: bau_app.py, app/app.js, stil.css, index.html, sw.js, werkzeug-app/test.cjs, daten/_essenz.json (25 Bereiche)
- Befund: Essenz-Fotos z. T. auf thumb.wikimedia.org (echter Host laut Wikipedia-API) -> FREIE_BILDHOSTS ergänzen
## Nächster Schritt
- neue Daten ansehen (buecher-index, gratis, sprachen, horror, ab18-Felder), dann bau_app.py erweitern
- [x] Neue Daten gesichtet (Kontext 2): gratis/sprachen Produkte+Alternativen haben 'link' (String) -> als Knopf; Bücher-Alternativen 'siehe' {datei,kategorie,kategorie_name} -> interner Link; Bücher-Kat. 'streitpunkt'; Sprachen-Kat. 'sprache','niveau'; Horror-Kat. heißen 'Horror: …' und werden mit filme-doku zusammengeführt (gleicher Bereichsname). Ab-18-Daten sind fertig (laut Presse inline, Hersteller-Knöpfe, freihand-halterung) – Bau zeigt sie schon ohne Bilder.
- Plan Bau: bau_app.py -> Essenz je Bereich in b/<id>.json ('essenz') + kurz in index.json ('e'), Gruppen in index.json, buecher-index -> index 'buecher' (start_auswahl) + daten/buecher-frei.json (gemeinfrei, bei Bedarf). app.js: Essenz-Karte oben, Startseite Bestenliste nach Gruppen, Beste Wahl groß, Kostenlos-lesen-Filter + Ansicht #/kostenlos-lesen, Name „Nur das Beste“.
- Buch-Look (MacGyver/Bücher) NICHT bauen: Nutzer will erst die Bücher verifizieren -> offener Punkt im Bericht.
