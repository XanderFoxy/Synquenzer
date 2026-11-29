# Koran 1.5 – adversariale Prüfung
Start: 2026-11-29
Arbeitsordner Prüfung: scratchpad/koran15/pruef/
## Stand
- [ ] 1 Kernaussagen widerlegen (30)
- [ ] 2 Überschneidungen-Ziele
- [ ] 3 Bedienung (navigation-plan.md Wege, 3 Formate, Ladezeit)
## Nächster Schritt
- Dateien lesen
- (Neustart erkannt 2026-11-29: pruef/adam_rest.txt + elohim.txt waren schon Textauszüge; weiter mit Lesen + Prüfliste pruef/kernaussagen.md)
- [x] Teil 1a: alle 3 Dossiers gelesen, Prüfliste koran15/pruef/kernaussagen.md (41 Punkte), Web: Dtn 32,8 (4QDtq hat V.8 nicht!), Kuntillet C14 (F&P 2008: 820-795 gebaut, nach 745 verlassen), Suchard/Stavrakopoulou ok
- [x] Teil 1b: koran15/pruef/verse_pruef.py (+zaehl2.py): 110 Stellen gegen Tanzil OK (53:20 nur Schreibung manawat); Adam 25 Verse = Liste; banu Adam 7; Allah 2699 (bestätigt); Allahumma 5; alihah 34 Verse (Text „rund 34“ -> „34“)
- Nächster Schritt: Korrektur-Skript koran15/pruef/korrektur.py (dossiers + dossiers-1-5), dann bau, dann Überschneidungen, dann Bedienung
- [x] Teil 1c: Berichtigungen koran15/pruef/korrektur.py (idempotent, auf dossiers/ + dossiers-1-5/), 15 Ersetzungen + 2 Quellen; Sicherung vorher .sicherung/koran-dossiers-vor-pruef15/
  FIX: Dtn 32,8 (nur 4QDtn j), Kuntillet C14, Gen 14,22 Textzeugen, Götterfamilie = Bild des Korans, alihah 34, Gen 3,20 vor Vertreibung, Hebat, Sir 25,24, Y-Adam 160-310 ka (Text+Tabelle), Poznik, Hu-Verteidigung gestrichen, Jes 34,14 rufen, Schwein-These Islam neutral
- Nächster Schritt: Teil 2 Überschneidungen (register/ueberschneidungen.json Ziele inhaltlich), dann bau.py
- [x] Teil 2: Überschneidungen 60/60 Ziele inhaltlich richtig (koran15/pruef/ueb_pruef.py, Log ueb_pruef.log); 5 Sätze berichtigt (eva-chawwa, dtn-32-8, elohim-einzahl-verb, koran-wir, schwein-sarazenen)
  Stichwortindex: 20 falsche Ziele entfernt (Namenskollisionen: David Clines/Hume…, Samuel Noah Kramer, Nuh Ha Mim Keller, Nūḥ ibn Abī Maryam, Muqatil ibn Sulaiman, Alexander Heidel, al-Hira, Hunderte; Wortmitte: diagnostiziert/agnostisch, Dschalalain, unverfälscht) – koran15/pruef/index_kollision.py + index_fix.py (Liste index_weg.json); auf register/ + dossiers-1-5/
- Nächster Schritt: bau.py neu (arbeit/koran/werkzeug/bau.py), Tests, dann Teil 3 Bedienung
- [x] Bau 6 (koran15/pruef/bau6.log): SW koran-1.5-3edeba08, alle Prüfungen ok; node --check alle JS ok; test.cjs/test-nav.cjs ok (Logs koran15/pruef/t-*.log)
- Nächster Schritt: Teil 3 eigene Bedienungsprüfung nach navigation-plan.md (pruef/bedienung.cjs), Ladezeit Start
- [x] Teil 3a: Ladezeit koran15/pruef/ladezeit.cjs (ladezeit.json): Start lädt index.html 4,7 KB + app.js 156 KB + stil.css 74 KB + daten/index.json 48 KB = rund 283 KB roh / rund 82 KB gz; Start sichtbar lokal 120–151 ms, keine Fehler
- [x] Teil 3b: koran15/pruef/bedienung.cjs (Wege A–M, 3 Formate). Gefunden + behoben:
  1) Pille nannte Abschnitt oben am Kopf statt Abschnitt des Links (Adam ab6 -> „Abschn. 6“) -> app.js WEG_VON.thema(el)
  2) Vers-Chips im Dossier 34 px hoch -> stil.css unsichtbare Tippfläche ::after (44 px), Optik gleich
  3) Filter/Suche -> Notiz: Pille unter dem Blatt verdeckt -> stil.css body.mit-weg .rueck z-index 42 + Abstand im Blatt
  Sicherung vorher: koran15/pruef/app.vor-pruef.js, stil.vor-pruef.css. bedienung3.log: alles ok
- Nächster Schritt: Prüfbild Filter->Notiz mit Pille ansehen, bau.py neu, alle 5 Tests, Bericht
- [x] Querformat: Pille über dem Blatt rechts im Blatt zentriert (stil.css :has(#blatt.auf)); Prüfbilder koran15/pruef/bilder/*p1*
- [x] Endbau koran15/pruef/bau7.log: SW koran-1.5-c48714c0; test 111 / nav 134 / arabisch 150 / netz 90 / wege 151 ok (Logs koran15/pruef/e-*.log); neu: werkzeug/test-wege.cjs
- [x] Ladezeit final: Startdaten 280 KB roh / 80 KB gz (+ index.html 4,7/1,8 KB), Start sichtbar 143–183 ms lokal
- Offener Punkt (nicht geändert): Etikett „These Xander“ 348× in daten + 9× app.js sichtbar – Grundregel „kein Xander in der Oberfläche“ vs. bewusst beibehaltenes Etikett -> Entscheidung Xander
- Nächster Schritt: Bericht
## FERTIG (Bericht abgegeben)
