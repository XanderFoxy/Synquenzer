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
## Nächster Schritt
- app.js umbauen (_bau/patch3.py: alte Bereichs-Funktionen raus, Lader + window.WZ rein), index.html (Suche, Segmente Lieder, v=2), bereiche.css, sw.js wz-2 in Bausteinen _bau/b-teile/01-kopf.js, 02-welt.js, 03-lieder.js, 04-rezepte.js, 05-gedichte.js, 06-suche.js (+ _bau/bereiche-bauen.sh fügt zusammen)
