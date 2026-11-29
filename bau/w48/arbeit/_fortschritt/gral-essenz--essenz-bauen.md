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
- [x] bau_app.py erweitert (Name, neutral() für „Gral“-Rollenwort, thumb.wikimedia.org, link/siehe/streitpunkt/sprache/niveau/fsk, Essenz -> b/<id>.json 'essenz' + index 'e', GRUPPEN, buecher-index -> index 'buecher' + daten/buecher-frei.json, Merge-Hinweise Horror als Extra). Bau läuft: 25 Bereiche/382 Kat., Ab18 4/32, index.json 27 KB, suche 118 KB, buecher-frei 12 KB, Essenz 25/25.
- Nächster Schritt: app.js (Essenz-Karte, Bestenliste, Beste Wahl groß, Kostenlos lesen), stil.css, index.html/manifest Name, Test erweitern.
- [x] app.js Teil 1 (arbeit/gral/_patch_app_1.py, Original vor Patch: arbeit/gral/_app_vor_patch.js): Name im Kopfkommentar, Index/Bereich-Prüfung (e, gruppen, buecher, frei), ROLLE gral='Beste Wahl' + ROLLE_UNTER, essenzHtml/essenzBildHtml, Plakette Nr. 1 (Klasse nr1), Alternativen siehe/fsk, Streitpunkt. node --check ok.
- Nächster Schritt: _patch_app_2.py (Startseite Bestenliste+Gruppen+Bücher-Essenz, Bereichsseite Essenz zuerst + Chip Kostenlos lesen, Ansicht #/kostenlos-lesen, Router, Titel)
- [x] app.js Teil 2 (_patch_app_2.py): Bestenliste nach Gruppen, Bücher-Essenz, #/kostenlos-lesen, Essenz oben im Bereich, Chip Kostenlos lesen. index.html/manifest/sw/css umbenannt (Nur das Beste). CSS-Baustein _css_essenz.css eingefügt; Tippflächen auf 44 px.
- Nächster Schritt: bau_app.py laufen lassen, Test test.cjs erweitern (Essenz, Fotos, Suche Horror/Gratis/Buch, Tippflächen, kostenlos-lesen), testen.
- [x] Test erweitert (werkzeug-app/test.cjs, alt: test_vor_1.1.cjs). Lauf 1: nur 2 Fehler (Querscrollen spartipps durch lange URL in Spar-Box) -> overflow-wrap behoben. Debug-Helfer werkzeug-app/dbg_breit.cjs.
- Nächster Schritt: Prüfbilder ansehen (pruefbilder/gral-428x926-*.png), Feinschliff, Testlauf 2.
- [x] Prüfbilder angesehen (pruefbilder/kurz/*.png, Skript werkzeug-app/bilder.cjs): Bestenliste, Essenz, Nr. 1, Bücher-Essenz, Kostenlos lesen sehen gut aus. Feinschliff: Bild-Fehler -> Knopf „Foto beim Hersteller“, gold nur für Hersteller/offizielle Seite, Untertitel „Für die meisten das Richtige“, Autor/Jahr kürzer.
- Nächster Schritt: Testlauf 2 (gesamt), dann Bericht.
- [x] Testlauf 2: ALLES GRÜN (586 Prüfungen, _test_lauf2.txt), Version 20261129-809830ff. Startdaten: index.json 26 KB (gzip 10 KB), app.js gzip 18 KB, stil.css gzip 7,5 KB. Ab-18-Ausgabe: laut-Presse 55x, 30 Hersteller-Knöpfe, freihand-halterung da, keine Bilder.
- Nächster Schritt: nur noch Bericht.
- FERTIG (Bericht abgegeben).
