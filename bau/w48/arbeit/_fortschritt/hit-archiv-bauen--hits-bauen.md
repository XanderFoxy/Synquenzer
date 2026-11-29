# Fortschritt Hit-Archiv (hits)
Stand: Start 29.11.2026
## Erledigt
- Daten gesichtet (5 Quelldateien; jedes Lied hat kaufen[0].art=original; Felder je Datei verschieden -> Normalisierung in bau.py)
## Entscheidungen
- Filter "nur Originale" = ohne Coverversionen (vorlage/original_aufnahme), weil jede Karte eine Original-Stufe hat
- Kauf-Leiter: 1. Kauf-Eintrag = Stufe Original, weitere original/naechstes_original = Stufe 2, compilation = Stufe 3
- Disclaimer-Saetze (Suchlink nicht geprueft) aus den Hinweisen entfernen, einmal global zeigen
- Keine Markennamen in Oberflaeche (Shop/Video/Quelle neutral benennen)
- Dubletten: Schluessel Titel+Erst-Interpret normalisiert; Primaer = Jahrzehnt-Dateien, andere.json ergaenzt; Lied in jedem Jahrzehnt seiner Chartjahre
## Naechster Schritt
- hits-bau/bau.py schreiben -> hits/daten/{1960..2020}.json + suche.json
## Schritt 1 erledigt (bau.py)
- arbeit/musik/hits-bau/bau.py -> hits/daten/1960..2020.json (je ~55 KB gzip), suche.json (116 KB roh/43 KB gzip), meta.json
- 2191 Roheintraege -> 1625 Lieder; 3 Lieder in zwei Jahrzehnten (Maybe, Another Day in Paradise, Smooth)
- Felder kompakt: t,a,j,jj,c[{l,p,w1,wc,jp,jj,ab,n}],e{a,t,j,lb,d,bs},alb,k[{s,u,h}],v{o,s},hg,q,si(g/w),vo,aus,nt,nb,id,cov,ld
- Suchindex-Zeile: [id,titel,interpret,jahr,[jz],laender,bestplatz,cover]
## Plan Oberflaeche
- Routen #/ #/jz/1980 #/suche #/merk #/lied/<id> #/info; Liedkarte als Sheet aus Suche/Deep-Link
- Looks: 60 Pop-Art creme/tomate, 70 Disco braun/orange, 80 Neon violett/pink/cyan, 90 Memphis gelb/lila Offset-Schatten, 00 Y2K Chrom/blau, 10 Flat koralle/mint, 20 Dunkel lila/lime
- 80er/90er Kachel doppelt breit + Plakette "mit Jahres-Top 20" (sachlich)
## Naechster Schritt
- index.html, stil.css, merk.js, app.js, sw.js, manifest, icons schreiben
## Schritt 2 erledigt: index.html, merk.js, stil.css geschrieben (hits/)
- Suche liegt auf der Startseite (Feld bleibt fokussiert; Kacheln weichen den Treffern), Hash #/?q=...
- Sheet fuer Liedkarte aus Suche/Deep-Link (#/lied/<id>)
## Naechster Schritt
- app.js (Router, Karten, Filter, Suche, Merkliste, Info, SW-Registrierung), dann sw.js, manifest, icons
## Schritt 3 erledigt: app.js, sw.js (VERSION hit-archiv-1), manifest.webmanifest, icon.svg, icon-180/192/512.png
- Icons: hits-bau/icon-voll.svg + hits-bau/icons.js (Playwright rendert PNGs), danach PIL-Quantisierung
## Naechster Schritt
- Playwright-Test hits-bau/test.js (428x926, 926x428, 760x1000), Fotos ansehen, Fehler beheben
## Schritt 4: Test erster Lauf 0 Fehler (hits-bau/test.js, Ergebnis hits-bau/test-ergebnis.txt, Fotos hits-bau/fotos/)
- Server: cd hits && python3 -m http.server 8765 --bind 127.0.0.1 ; Test: NODE_PATH=$(npm root -g) node hits-bau/test.js 8765
## Naechster Schritt
- Fotos ansehen, Optik nachbessern
## Schritt 5 (Optik): Kachel-Aufbau (Jahre oben links, Motiv oben rechts, Text unten), Weg-Plaketten, Leeren-Knopf [hidden], Sheet visibility, Hero-Motiv kleiner
- Sichtpruefung: hits-bau/fotos-jz.js <port> <w> <h> -> fotos/jz-<w>-*.png
## Schritt 6 FERTIG: Test 3 Groessen 0 Fehler (inkl. kalter Direktlink, offline, Merkliste nach Neuladen, Tippflaechen >=44)
- Nachbesserungen: nativer Such-x ausgeblendet, Offline-Text Grammatik, 20er-Motiv Wellen rechts
- Groessen: app.js 52 KB, stil.css 31 KB, je Jahrzehnt ~55 KB gzip, suche.json 43 KB gzip
- Offen: PNG-Icons nicht quantisiert (PIL kaputt), Schriften = iOS-Systemschriften (im Test Ersatzschrift)
- Bericht an Hauptsitzung abgegeben. Nichts veroeffentlicht, kein git.
