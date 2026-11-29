# Koran 1.5 – einbauen
Start: 2026-11-29
## Stand
- [x] Vorbedingung: 1.4 Schritt 3 erledigt (FERTIG), push/koran status leer
- [x] Sicherung: .sicherung/koran-vor-1.5/ und .sicherung/koran-dossiers-vor-1.5/ ; dazu koran15/bau.vor-1.5.py, app.vor-1.5.js, stil.vor-1.5.css
- Arbeitsordner für Patches/Logs: scratchpad/koran15/
- [x] Aufgabe 1: koran15/schritt1_dossiers.py (idempotent) – adam_eva, elohim_allah kopiert; schwein.json +4 Abschnitte (20-23), +1 Tabelle, +2 Korrekturen, +4 Thesen. Verweise stichwortindex (1740) + ueberschneidungen (60): alle Ziele + Titel stimmen.
- [x] Aufgabe 5: koran15/schritt5_xander.py – 22 Stellen in 11 Dossiers neutral formuliert, 0 „Xander“ außerhalb thesen_xander
- [x] bau.py: koran15/patch_bau.py (+ kleiner Nachpatch: Thesen in suche-themen.json als Feld „these“ → Privatsphäre-Prüfung ok). FASSUNG 1.5.
  Register-Quellen: religion/v2/register/{stichwortindex,ueberschneidungen}.json (Kopie aus dossiers-1-5)
  Neue Ausgaben: daten/suche-themen.json (1.18 MB / 439 KB gz, Volltext Themen + Thesen + 264 Stichwörter), stichworte.json (19 KB gz), ueberschneidungen.json (15 KB gz); suche-de.json ohne Themen (1.45 MB)
  themen/<key>.json haben neu 'dn' (Dossier-Kurzname -> key) für Links im Text. Bau ok (koran15/bau2.log), SW koran-1.5-…
- [~] app.js (Zwischenstände koran15/app.zwischen1.js, app.zwischen2.js; Bausteine koran15/thema_neu.js, index_quer.js):
  [x] Kopf: Pfadleiste/Ortszeile (Sure „Vers x von y“, Dossier „Abschnitt x von y · Titel“), Kopf-Zurück mit Ziel-Label, scrollRestoration manual
  [x] Dossier: gleiches Dossier ohne Neuaufbau, Hash zieht beim Lesen mit (replaceState), Fortschritt --fp, Inhalt-Blatt (Pfad, markiert, gelesen), Dossier-Namen als Links
  [x] Vers-Ankunft mit Kontext (Vorvers sichtbar, hochkant), Start: Karten Themen A–Z + Überschneidungen, Weiterlesen im Dossier, „Stellen nach Kategorie“
  [x] Weg-Pille für Sprünge aus thema/suche/thesen/filter/index/quer (WEG_VON); Seiten #/themen/index, #/themen/quer
  [x] Suche mit suche-themen.json (gruppiert je Dossier, Stichwort-Boost, kurze Wörter = ganzes Wort), CSS (Anhang 1.5 in stil.css), bau.py index.zahlen stichworte/ueberschneidungen
  [x] Bau ok (koran15/bau3.log, SW koran-1.5-0fe3f333); test.cjs 111 ok, test-arabisch 150 ok, test-netz 90 ok (Logs koran15/test1.log, test-ar1.log, test-netz1.log)
  Zwischenstände: koran15/app.zwischen3.js, stil.zwischen1.css
- [x] neuer Test werkzeug/test-nav.cjs (134 ok in 3 Formaten); Prüfbilder koran15/bilder (n*, m*) angesehen; Korrekturen: Kopf nennt Zielvers nach Kontext-Sprung (kontextBis), weg-zu/pfad ≥ 44 px, gelesen = Menge angesehener Abschnitte
- [x] Endbau koran15/bau5.log: SW koran-1.5-c1917fe1, Privatsphäre ok; test 111 ok, test-arabisch 150 ok, test-netz 90 ok (final-*.log); test-nav läuft
## Nächster Schritt
- Bericht (alles fertig)
## FERTIG (Bericht abgegeben)
