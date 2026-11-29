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
