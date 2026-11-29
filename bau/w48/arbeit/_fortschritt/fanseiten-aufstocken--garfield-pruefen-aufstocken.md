# Garfield prüfen + aufstocken – Fortschritt
Start 29.11. Arbeitsordner: scratchpad/arbeit/fanseiten (nur dort arbeiten).
## Erledigt
- (noch nichts) Bestandsaufnahme läuft
## Nächster Schritt
- garfield.json + adapter_garfield.py lesen, Figuren/Spiele/Bilder prüfen
- 29.11. Befunde Figuren+Spiele gespeichert: arbeit/fanseiten/recherche-garfield/pruefung-2911/befunde.md
- Nächster: Commons-Bilder recherchieren, dann garfield.json ergänzen (Figuren, Spiele, Strip-Karte)
- Bilder-Befund: Commons hat GEMEINFREIE frühe Strips (Pendleton Times 1976–78, „PD US no notice“): File:Jon - 1976-01-08.png, File:And this is my cat Garfield, first panel from Jon (1976-01-08).png (Garfields 1. Auftritt), File:Garfield - 1978-01-26.png. Skript recherche-garfield/pruefung-2911/jon_strips.py → jon-strips.json (läuft/lief im Hintergrund).
- Wikipedia-API liefert Vorschaubilder jetzt unter thumb.wikimedia.org (…?utm_source…) – unsere src nutzte upload.wikimedia.org/…/thumb/… → src künftig = API-thumburl, alt = upload-Pfad.
- GoComics: seit 01.04.2025 Paywall (ohne Konto 14 Tage, Gratis-Konto 30 Tage, Rest Premium) – in der App ehrlich sagen.
- Graffito-Foto Commons (Evelyn Simak, CC BY-SA 2.0): File:Sovereign House - graffiti - geograph.org.uk - 5854795.jpg
- 29.11. kern/kern.js + kern/kern.css erweitert (Sicherung alt: recherche-garfield/pruefung-2911/vorher/): Blocktyp 'strip' (Strip von heute / Zufall / Wunschtag / erster), START.strip-Karte auf Startseite, Bild-Formen 'streifen'/'panel', 'gross'-Link, 'wort' (Zeichnung/Foto), Ersatz mit Commons-Link. node --check OK.
- ALF geprüft: Besetzung/Lebensdaten stimmen (Schedeen † 14.06.2026, LaMotta † 29.01.2014, Dooley lebt), 97/100 Folgen ok. 80er Stichprobe ok (Ein Fall für zwei Ende 2027 belegt).
- Nächster: adapter_garfield.py (neuer Bereich 'strips', Figuren gruppiert+Links, Spiele nach Jahrzehnt), daten/garfield.json ergänzen (Skript recherche-garfield/pruefung-2911/aufstocken.py), baue.py: START.strip durchreichen, preconnect thumb.wikimedia.org
- 29.11. Skript recherche-garfield/pruefung-2911/aufstocken.py (liest vorher/garfield.json, schreibt daten/garfield.json): Stretch-Fehler korrigiert, 42 Figuren in 6 Gruppen, 37 Spiele (vorher 19), neuer Datenteil g['strips'] (strip-Kalender, Jon-Text, Figurenseiten). Ausgeführt OK.
- Nächster: Bilder (jon-strips.json abwarten), adapter_garfield.py umbauen, baue.py START.strip
- 29.11. 90 gemeinfreie Strips gefunden (recherche-garfield/pruefung-2911/jon-strips.json). kern: Blocktyp 'streifen' (Blätterer, lädt nur 1 Bild), Fehler-Kette alt→alt2. fs_hilfe.commons_bild: src = API-Vorschau (thumb.wikimedia.org), alt = upload/thumb, alt2 = Original (≤1700px); gibt jetzt 5 Werte (alf/bimbambino-Adapter angepasst). bilder-info.json neu geholt.
- adapter_garfield.py umgebaut (Bereich 'strips', Figuren-Filter/Links/Bild, Spiele nach Jahrzehnt + Neueste), baue.py: START.strip + preconnect thumb. Bau garfield OK: Fassung 1.0-d396b0b5, 15 Bereiche, 294 KB.
- Nächster: Playwright-Prüfung, dann alle bauen
- 29.11. Bugfix: Streifen-Daten hießen 'eintraege' → kollidierte mit Suchindex (Suche kaputt) → umbenannt in 'folge', Suchindex kennt strip/streifen. neu-test.js (recherche-garfield/pruefung-2911/) „alles gut“ (Start-Karte, Zufall, Blättern, Wunschtag, Filter, Suche Pooky/Kart 2/Stretch/Squeak, 3 Formate).
- Spiele: „Sind alle dabei?“ + „Die neuesten Spiele“ jetzt ganz oben. ALF: LaMotta-Sterbedatum ergänzt (29.01.2014). Alle 4 Fanseiten neu gebaut, node --check ok.
- Nächster: pruefe.js (alle Themen) laufen lassen, dann Bericht
- 29.11. ACHTUNG: paralleler Agent „alf-aufwerten“ hat gleichzeitig kern/fs_hilfe/baue/adapter_alf geändert – beide Änderungen geprüft, bestehen nebeneinander. Meine ALF-Änderung entfiel (LaMotta-Datum hatte der andere schon).
- Wusstest-Quelle-Link auf 44 px Tippfläche gebracht (kern.css .wk-quelle a).
- Alle 4 neu gebaut: garfield 1.0-29503ae3, alf 1.0-ca0adbfc, achtziger 1.0-3861406f, bimbambino 1.0-58839e1b. node --check ok. pruefe.js: nur gesperrte Geschwister-Icons (*.pages.dev) in der Sandbox; neu-test.js „alles gut“. LIESMICH ergänzt.
- FERTIG – Bericht an Hauptsitzung.
