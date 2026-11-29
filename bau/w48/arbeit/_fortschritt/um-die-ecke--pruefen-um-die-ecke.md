# Prüfrunde Um die Ecke
Start 2026-11-29. Prüfskripte/Notizen: arbeit/umdieecke/pruefen/
- [ ] (a) Sicherheit
- [ ] (b) 20 Stichproben
- [ ] (c) Technik
- [ ] (d) VEROEFFENTLICHEN.txt
- 410 Kniffe: 266 keine, 109 vorsicht, 35 finger_weg. finger_weg alle ohne Schritte (pruefen/p1.py). h13,h26 vorsicht ohne sh -> ergänzen.
- Geplant entschärfen (u-Feld): fw01 (Rohre stopfen), fw02, fw05 (Rost+Alu), fw06, fw07 (Trockeneisbombe).
- (a) vorsicht/finger_weg durchgesehen: ok bis auf fw01/02/05/06/07 u-Feld (zu genau), h13/h26 sh fehlt. AGB-Scan ok (d06 Widerruf legal, BGH 2016).
- (b) 20 Stichproben (pruefen/stichproben-ids.txt): alle plausibel. Zusätzlich ex18 Kandis Zuckermenge (500 g/250 ml = knapp gesättigt) -> prüfen/korrigieren.
- Nächster Schritt: Patch-Skript pruefen/fix.py (Quelle daten/*.json UND app/daten/*.json)
- ERLEDIGT (a)+(b): pruefen/fix.py gelaufen (idempotent, Sicherung in pruefen/vorher/). Geändert: app/daten/k-experimente, k-cookies, k-handy, suche.json; daten/experimente, cookies-kleingedrucktes, handy-privat, putzen-physik.json. fw01/02/05/06/07 entschärft, ex18 750 g Zucker, h13/h26 sh, Cashback-Markennamen raus. Keine Affiliate-Links gefunden.
- Nächster Schritt: (c) sw.js hochzählen, Playwright-Test test-b.cjs, Tippflächen/Emoji; (d) VEROEFFENTLICHEN.txt
- stil.css: .quellen a min-height 44px angehängt; sw.js ude-3; pruefen/test-c.cjs ALLES OK; pruefen/test-extra.cjs (Kapitel, fw-Karten, Tippflächen)
- ERLEDIGT (c): test-extra ALLES OK nach Quellen-Link-Fix; keine Emoji, Animationen nur transform/opacity, safe-area in stil.css, keine Affiliate-Links.
- ERLEDIGT (d): app/VEROEFFENTLICHEN.txt (27 Dateien, 1,4 MB).
- Offen: Markennamen in Kniff-Texten (iPhone, Netflix, YouTube …) – nötig für Anleitungen, nur Titel bereinigt.
- FERTIG, Bericht abgegeben.
