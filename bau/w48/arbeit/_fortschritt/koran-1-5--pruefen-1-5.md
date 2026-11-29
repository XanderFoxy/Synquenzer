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
