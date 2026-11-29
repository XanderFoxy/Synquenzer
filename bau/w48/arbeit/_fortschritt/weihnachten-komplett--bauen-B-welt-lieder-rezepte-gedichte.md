# Weihnachts-App Schritt B (Ursprung, Welt, Lieder, Rezepte, Gedichte, Suche)
Arbeitsordner: scratchpad/arbeit/weihnachten-app/
## Befunde
- Klavier-Lernhilfe (scratchpad/klavier/app/js/app.js): KEIN URL-Parameter zum Laden einer Datei (nur Datei-Auswahl, #stueck/<id> für eingebaute) -> nur Download-Knopf
- arbeit/musik/daten/weihnachten.json EXISTIERT (80 Lieder, kaufen[] mit art original/naechstes_original/compilation) -> daten/lieder.json bauen
## Plan
- Code-Aufteilung: app.js bleibt (Kranz, Kalender, Router, Helfer); NEU bereiche.js + bereiche.css werden erst beim 1. Öffnen von Welt/Lieder/Rezepte/Gedichte/Suche nachgeladen (window.WZ = Helfer-API)
- _bau/lieder-bauen.js: weihnachten.json -> daten/lieder.json (ohne Labels/Marken, Kaufknöpfe sortiert original>naechstes>compilation)
- Ursprung: waagerechte Wisch-Zeitleiste (scroll-snap), Jahr-Punkte oben, Mythos-Banner, Quelle je Karte; Was dazugehört = Kacheln mit SVG-Symbolen
- Länder: Kacheln mit SVG-Fahne (vereinfachte Streifen), Kontinent-Chips, Suche; Detail: Fahne groß, Gruß groß (lang-Attribut, Vorlesen in Landessprache), Rezept-Querverweis
- Lieder: Segmente Geschichten | Alle Lieder (Filter Jahrzehnt/deutsch/international, Suche), Detail mit aufklappbaren Abschnitten, Zeitleiste, MusicXML-Download, Kaufknöpfe „Original kaufen“
- Rezepte: Karten (Zeit, Schwierigkeit-Punkte, Herkunft), Portionen-Regler, Schritt-Modus mit Wake Lock (ehrlicher Hinweis)
- Gedichte: Leseansicht (Great Vibes Titel, Ornament, Strophen), Schriftgröße, Vorlesen per speechSynthesis strophenweise
- Suche #suche über alles
- SW wz-2, ?v=2, alle Dateien in Liste (Rest ohne Abbruch)
- Test: _bau/test-b.js (3 Geräte) + alter _bau/test.js muss grün bleiben
## Erledigt
- [x] Code/Daten von A gesichtet
- [x] _bau/lieder-bauen.js -> daten/lieder.json (107 KB, 80 Lieder, Marken-Prüfung grün; IDs von 8 Artikeln = Listen-IDs)
- [x] _bau/b-teile/01-kopf.js (Helfer, 40 SVG-Symbole b-*, 34 gezeichnete Fahnen)
- [x] _bau/b-teile/02-welt.js (Länder-Kacheln+Filter+Suche, Land-Detail mit Gruß groß+Vorlesen, Zeitleiste UR{}, Was-dazugehört-Kacheln)
- [x] 03-lieder.js (Geschichten-Karten, Alle Lieder mit Filtern, Kaufknöpfe, Download, Spieluhr), 04-rezepte.js (Regler, Schritt-Modus+WakeLock), 05-gedichte.js (Leseblatt, Vorleser strophenweise), 06-suche.js (Index über alles, window.WZB)
- [x] _bau/bereiche-bauen.sh -> bereiche.js (node --check ok)
- [x] _bau/patch3.py auf app.js angewandt (VERSION 2, Lader bereicheLaden/bereich(), window.WZ; app.js 64,7 -> 43 KB). Sicherung Stand A: _bau/vorher-A/
- [x] index.html: Suchknöpfe, Lieder-Segmente, v-suche, i-suche, ?v=2; style.css: .kopf.mit-suche
- [x] bereiche.css geschrieben; sw.js wz-2 mit KERN + REST (alle Dateien)
- [x] alter Test _bau/test.js nach Umbau: OK 89 FEHLER 0 (_bau/test-ergebnis.txt)
- [x] _bau/test-b.js geschrieben (19 KB, noch nicht gelaufen/geprüft)
- [x] test-b 428: OK 55 FEHLER 0 (Fixes: .segmente a min-height 44 in style.css; Vorlesen lange Strophen in 4-Zeilen-Häppchen; Test-Korrekturen Jh.-Sortierung, Vorlesen ohne Sprachmodul = Hinweis)
- [x] Prüfbilder 428 angesehen; Fixes: Segmente volle Breite (style.css .kopf.mit-suche), Quellen-Titel aus Wiki-URL (app.js quellenHtml), Noten-Schutzhinweis klarer (_bau/patch-b4.py auf 03-lieder.js), bereiche.js neu gebaut
- [x] test-b 3 Geräte: OK 165 FEHLER 0 (_bau/test-b-ergebnis.txt); alter test.js: OK 89 FEHLER 0 (_bau/test-ergebnis-nachB.txt); _bau/test-b-klein.js Tippflächen Detailseiten ok
- [x] SW wz-2: alle Dateien in KERN/REST (nur fonts/LIZENZ.txt nicht, unnötig)
## Status: FERTIG, Bericht abgegeben
- offen: keine Weltkarte (optional weggelassen); Klavier-Lernhilfe hat keinen URL-Parameter -> nur Download in Bausteinen _bau/b-teile/01-kopf.js, 02-welt.js, 03-lieder.js, 04-rezepte.js, 05-gedichte.js, 06-suche.js (+ _bau/bereiche-bauen.sh fügt zusammen)
