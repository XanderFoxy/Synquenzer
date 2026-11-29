# Fortschritt: hit-archiv-2 / hits-erweitern
Start: 2026-11-29
## Erledigt
- Vorbedingung geprüft: hits-pruefen meldet FERTIG (Stand 5)
- Sicherung: scratchpad/.sicherung/hits-vor-2/{hits,hits-bau}
## Nächster Schritt
- bau.py / app.js / sw.js / index.html lesen, Datenformate der neuen JSONs ansehen
## Stand 1 (Analyse fertig)
- Gelesen: bau.py, app.js (797 Z.), stil.css, sw.js (VERSION hit-archiv-2 -> wird hit-archiv-3), test.js
- Datenformate: nr1-1950-1979 {de[woche_ab,bis,rhythmus], de_luecken, us, uk, geschichte, vorlage_archiv_link (for-date-{ms}, ab 1977-01-03)}; nr1-1980-1999/2000-2026 {wochen[woche_ab, quelle_woche], jahre[jahres_nr1]}
- kuenstler-bis-1979: 'kuenstler' mit id + hits_im_archiv[id=Quell-ID]; 1980-1999/ab-2000: 'interpreten' ohne id, hits_im_archiv[titel,jahr,credit]
- stile.json: 102 stile, wurzeln/weiterentwicklung, hits mit chart_id/chart_datei
- Quell-IDs: charts-1980er.json hat KEINE id (nur nr) -> Zuordnung über schluessel(titel, interpret)
## Plan
- hits-bau/bau_extra.py: vorbereiten(alle) setzt d['ki'] (Künstler) + d['st'] (Stile) je Lied; schreiben(): daten/nr1-<jz>.json (Wochen+Jahrbuch je Jahrzehnt, 1950 = DE ab 1954 + US/UK), daten/register.json (Künstler+Stile für Suche/A-Z), daten/kuenstler-<n>.json (Teile), daten/stile.json, daten/geschichte.json
- app.js: Routen #/kalender, #/jahrbuch, #/jahr/<j>, #/kuenstler, #/k/<id>, #/stile, #/stil/<id>, #/charts (Geschichte); Start: Block „Entdecken“; Suche + Interpreten/Stile; Liedkarte: Steckbrief- und Stil-Chips
- Archivlink: quelle_woche wenn da, sonst ab 1977-01-03 for-date-<ms 0:00 Berlin> (zoneinfo im Bau)
## Stand 2 (Daten-Bau fertig)
- NEU hits-bau/bau_extra.py (von bau.py aufgerufen: vorbereiten() vor Jahrzehnt-Dateien, schreiben() am Ende). bau.py: 2 Einfügungen (import/vorbereiten, schreiben+meta.extra)
- Ausgabe hits/daten: nr1-1950..2020.json (38–57 KB, gz ~16 KB; je Datei l=Liedtabelle [t,a,id,[stufe,url],video,[kid]], de/us/uk=[ab,liedIdx,flags,n,L,G,{b,r,h,ff,e}], lu=Lücken, ls=Listen, j=Jahrbuch je Jahr {jn,neu,n,g}); flags 1 neu 2 wieder 4 keine_neue_ausgabe 8 unsicher 16 Archivlink 32 Sommerzeit
- jahre.json (4 KB), register.json (55 KB / 20 KB gz: k=[kid,name,j1,teil,art,nHits], s=[sid,name,jahr,alias]), kuenstler-0..19.json (je 57 KB), stile.json (152 KB / 56 KB gz), geschichte.json (4 KB)
- Lieder: 1619 mit ki (Interpret-Verweis), 504 mit st (Stil); Nr.1 ab 1960 zu 100 % im Archiv zugeordnet
- Stichproben (Python): 12.03.1960 Banjo Boy (Monatsliste), 01.01.1985 The Wild Boys (keine neue Ausgabe), 15.06.1998 Ein Schwein namens Männer, 01.11.2026 Housewife; Lücken 15.12.1960 / 02.01.1971 leer -> App zeigt Grund
## Nächster Schritt
- App: entdecken.js (lazy) + app.js-Hooks (Router, Start-Kacheln, Suche Interpreten/Stile, Liedkarte-Verweise), stil.css, sw.js hit-archiv-3
- Stand 2b: nr1-Dateien zusätzlich ls={land:[[liste,von,bis]]}, qs={land:{jahr:quelle}}, Eintrag-Extra q nur bei Abweichung; Liedtabelle Feld 5 = [[kid,name]]
## Stand 3 (app.js-Hooks fertig, node --check ok)
- app.js: leiste(titel, zurueck, klug) mit data-zurueck (Verlauf-Stapel VERLAUF/merkeWeg); entdecken() Kacheln auf Start (vor weg()); suchGruppen() Interpreten+Stile (register.json); mehrEntdecken() in detailsHtml; zeigeBasis: /jz/<jz>?jahr=, EXT_PFAD -> zeigeExt -> lädt entdecken.js (window.HA_EXT.zeige/gleicheBasis); window.HA = Helfer-API; Info: Abschnitt Entdecken + „Alles für offline speichern“
- NÄCHSTER: entdecken.js in Teilen hits-bau/teile/e1..e9.js schreiben, dann cat -> hits/entdecken.js; Icons (kalender, buch, baum, person, zufall) in index.html; CSS; sw.js
## Stand 4 (entdecken.js-Teile)
- hits-bau/teile/: e1-basis.js (Helfer, Laden), e2-kalender.js (Kalender komplett), e3-jahrbuch.js (Übersicht + Jahr), e4-kuenstler.js (A–Z + Steckbrief) GESCHRIEBEN
- OFFEN: e5-stile.js (Stammbaum-SVG + Stil-Seite mit Mini-Baum), e6-geschichte.js, e9-ende.js (zeige/gleicheBasis, window.HA_EXT, })();), dann: cat teile/e*.js > hits/entdecken.js; Icons kalender/buch/baum/person/zufall/ort in index.html; CSS; sw.js
- Stand 4b: e5-stile.js, e6-geschichte.js, e9-ende.js geschrieben; hits/entdecken.js = cat teile/e1..e9 (node --check ok)
- NÄCHSTER: Icons in index.html, CSS anhängen, sw.js hit-archiv-3, dann Playwright
## Stand 5 (alles verbaut, vor Test)
- index.html: Symbole i-kalender/buch/baum/person/zufall/ort + Beschreibung; stil.css: Block „Entdecken (Hit-Archiv 2)“ (+ @media 700px); sw.js VERSION hit-archiv-3, LISTE + entdecken.js/register/jahre, Cache-Regex für nr1-/kuenstler-/stile/geschichte
- NÄCHSTER: Playwright-Test hits-bau/test2.js (Start, Kalender-Stichproben, Jahr, Steckbrief, Stammbaum, Suche, offline, 44px, Konsolenfehler) in 428x926/926x428/760x1000
## Stand 6 (Test 1. Runde)
- hits-bau/test2.js (Prüflauf Entdecken) + smoke.js; Ergebnis test2-ergebnis.txt; Fotos hits-bau/fotos2/
- 1. Runde: fast alles OK; Fehler: Mini-Baum-Link „Disco“ 43x44 (Mini-Chip-Mindestbreite), siehe grep FEHLER
- Startdaten 117 KB roh / 31,3 KB gzip (vorher 90 KB / 25,6 KB)
## Stand 7
- test2.js: 0 Fehler in 428x926/926x428/760x1000 (inkl. offline); alter test.js: 0 Fehler
- Quer/breit: Kalender zweispaltig ab 860 px (.kal-seite), flache Querlage kompakter
- NEU hits-bau/pruefe2.py (Verweise, Marken, Partner-Kennungen, Auftraggeber-Name): 0 Fehler (US-Listennamen ohne Markennamen)
- NÄCHSTER: letzter Testlauf, Bericht
## Stand 8 – FERTIG
- Letzter Lauf: test2.js 0 Fehler (3 Größen, offline), test.js 0 Fehler, pruefe2.py 0 Fehler, node --check alle JS ok
- Startdaten 117,5 KB roh / 31,4 KB gzip; entdecken.js 58 KB/17,5 KB gz erst bei Bedarf
- Bericht an Hauptsitzung
