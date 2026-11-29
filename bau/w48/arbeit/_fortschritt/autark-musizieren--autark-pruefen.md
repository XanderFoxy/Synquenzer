# autark-pruefen – Fortschritt
Start 2026-11-29. Aufgabe: adversariale Prüfung App scratchpad/arbeit/autark/app/.
Netz: Herstellerseiten (anker.com, service.anker.com, ugreen.com) gesperrt -> nur WebSearch-Auszüge.
## Befunde
- (1) 8 Beispielgeräte vs kabel/ergebnis.md: Werte stimmen (V/A/Pol/Sicherheit). Perform-VK-Beleg nennt "B&H", ergebnis nennt Adorama/Sonovente -> angleichen.
- (1) FEHLER Sicherheit: logik.pruefe() gibt "passt" (grün) bei nur Händler-belegter Polarität (z. B. Asobilor 9V -> GAIA, myVolts PDT12P1 -> reface); geraetKarte zeigt passt_zu mit grüner LED auch bei "nur wenn Messung..."; kabel()-Titel ohne "erst messen" bei wahrscheinlich; Kfz->Hohlstecker ohne Messhinweis; Fußtext "vom Hersteller belegt ist sicher".
- (2) Powerbanks: UGREEN 130W C1 12V3A/15V3A ok, C2 ohne 15V ok; Prime 26K 12V3A/15V3A an beiden C ok; Anker A1695: Anker-Seiten widersprechen (12V 3A vs 12V 1,5A an USB-C) -> konservativ 1,5 A rechnen, Hinweis. USB-A A1695 5V3A/9V2A/12V1,5A 33W (NZ/UK).
- (3) Boxen geprüft: Thump GO f/Akku ok, 200 W laut Händler "Spitze", SPL 115 offen; EON ONE Compact alles ok; S1 Pro+ ok, 109 dB = Spitze (Dauer 103); STAGEPAS 1K mkII ok; CUBE Street II Akku ok.
## Nächster Schritt
- weitere Boxen (Soundboks Go, Hyperboom, iLoud MM Pro, Minirig 4, CUBE Street EX, Thump GO SPL), dann Fixes in logik.js/app.js/_bau_powerbanks.py/boxen-Daten, Tests.
- (3) weitere Boxen geprüft: Soundboks Go (121 dB, 40/10 h, 99 Wh LiFePO4) ok; Hyperboom (45–20k, 100 dBC, 24 h) ok; iLoud MM Pro (50 W RMS/Box, 94 dB Dauer, 50–20k ±2 dB, kein Akku) ok; Minirig 4 (100/30/5 h, 60–18k, 50 W) ok; CUBE Street EX Akkuzeiten = Roland-Support-Tabelle ok; Thump GO 115 dB Spitze ok. => 10/10 Boxen stimmen, keine Datenänderung nötig.
- (4) Links: 287 URLs, 0 Partner-Parameter; Amazon nur /dp/ angezeigt (Suchlinks nur als Datenfeld, nicht angezeigt). Bilder: 10, alle CC BY/BY-SA mit Urheber+Lizenzlink; thumb.wikimedia.org ist echte API-thumburl, Fallback upload.wikimedia.org vorhanden.
- [x] ERLEDIGT: _bau_powerbanks.py A1695 12V->1,5A konservativ + USB-A 5/9/12 V + ehrlich-Texte; neu gebaut (daten/powerbanks.json + app/daten via bau/daten.py). Sicherung alt: _fortschritt/powerbanks.vor-pruefen.json, _bau_powerbanks.vor-pruefen.py
- Sicherung App vor Änderungen: _fortschritt/autark-pruefen-sicherung/app-vorher
- NÄCHSTER: logik.js (pruefe/kabel/warnungen/portKann KFZ), app.js (Produkte-LED, Fußtext, setupWarnungen, zettel Multimeter, polCheck-Text), signal.js (gestrichelt bis gemessen)
- [x] ERLEDIGT logik.js: bau/patch-pruefen-logik.py + patch-pruefen-logik2.py (idempotent) + Nachbesserung polFrei-Zweig: polFrei/MESS_HINWEIS/polBekannt; pruefe nie "passt" ohne eigene Messung + Hersteller-Kabelpolarität; Messung widerspricht -> "nein"; Adapter "Sitz prüfen"; kabel()-Titel "– vorher messen"; unsicher nie als bekannt; weg(): Hohlbuchse+USB-Bus = usb5 (KeyStep/MicroFreak/Bass Station/G1 Four waren fälschlich 12-V-PD-direkt); Kfz-Kabel "Polarität erst messen"; Warnung info bei Hersteller-belegt.
- [x] bau/test-logik.mjs um Sicherheits-Sweep erweitert: alles OK.
- NÄCHSTER: app.js (Produkte-LED in Gerätekarte, polMarke "?", Fußtext, setupWarnungen wahrsch., zettel Multimeter, polCheck-Text), signal.js gestrichelt; sw.js Version; Playwright.
- [x] ERLEDIGT app.js/signal.js: bau/patch-pruefen-app.py (Marker PRUEF-RUNDE): polMarke "Mitte + ?", Produkte in Gerätekarte mit LED nach pruefe(), Übersicht nennt Händler-Polarität, Zettel Multimeter bei jedem Hohlstecker, Fußtext, Pol-Check-Text nach Herkunft; Signal gestrichelt + "· messen" bis gemessen.
- [x] VERSION 1.0.1, node bau/sw-liste.mjs -> am-1.0.1 PRUEF 347aff06742f341a (nach weiteren Änderungen erneut laufen lassen!)
- [x] Tests: test-logik OK, test-voll ALLES OK (103 ok, 3 Viewports, offline), test-kurz OK, neu bau/test-pruefen.cjs ALLES OK (428x926, 926x428).
- NÄCHSTER: Prüfbilder ansehen (bau/bilder/pruefen-*.png), dann Bericht.
- [x] Nachbesserung: setupWarnungen ohne USB-5-V-Geräte, unbelegte mit „?“; sw-liste erneut -> am-1.0.1 PRUEF aee582325b305510
- [x] Alle Tests erneut grün (logik, voll, kurz, pruefen), node --check alle JS ok, Server gestoppt.
- FERTIG bis auf Bericht.
