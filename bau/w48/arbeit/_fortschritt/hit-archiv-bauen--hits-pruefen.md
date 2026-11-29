# Fortschritt: hits-pruefen (adversariale Prüfung Hit-Archiv)
Start: 2026-11-29
## Erledigt
- Stichprobe 40: arbeit/musik/hits-pruef/stichprobe.py -> stichprobe.json (seed 20261129)
- Wiki-Helfer: arbeit/musik/hits-pruef/hole.py (Cache hits-pruef/wiki/, 429 -> sleep 3)
- Linkprüfung: arbeit/musik/hits-pruef/linkpruef.py
- Stichprobe geprüft OK (Wiki): Like a Prayer DE2, My Heart Goes Boom DE1, Downtown DE1, Bridge DE3, Polonäse w1=9, Hello w1=11, MHWGO w1=13, Get Lucky 2, Tik Tok 6, Mamma Mia 1, No Milk Today DE2, Aquarius DE2, Hey Paula US-Jahr 6, Boom Boom Boom DE1
## Befunde (zu berichtigen) – NOCH NICHT umgesetzt
- Careless Whisper (charts-1980er idx244): DE Platz 3 fehlt; k2 Album Make It Big ist von Wham!
- Boombastic (charts-1990er idx225): DE Platz 2 fehlt
- Living in a Ghost Town (2000er idx377): Hackney Diamonds nur jap. Ausgabe
- Aquarius: vorlage Musical Hair (1967) fehlt
- Loco-Motion Grand Funk (charts-andere idx203): DE3 gehört Kylie 1988! entfernen; 'Höchstplatz 3 der Hot 100' falsch -> 1
- vorlage fehlt: How Do You Do Windows (Mouth & MacNeal 1971), American Pie Madonna (Don McLean 1971), Lady Marmalade 2001 (Labelle 1974), Haiducii (O-Zone 2003), Band Aid 30 Germany (Band Aid 1984), Loco-Motion GFR (Little Eva 1962), Wooden Heart Joe Dowell (Elvis 1960), Cotton Eye Joe (Volkslied)
- bau.py: 13 Videosuch-Links mit rohem & kaputt (Simon+&+Garfunkel) -> alle Such-Links neu kodieren; 1 http-Quelle; TikTok -> Kurzvideo-Plattform; Remix-k3-Hinweis 'kein Remix' widersprüchlich
- app.js: weitere.slice(0,2) versteckt Stufe 3 bei [1,2,2,3] -> je Stufe ein Knopf
## Nächster Schritt
- systematisch: DE-Platz in charts-andere aus falscher Fassung? dann Fixes umsetzen
## Stand 2 (Audit fertig, Fixes als Nächstes)
- de_fassung.py / us_peak_pruef.py (hits-pruef/): DE-Platz aus falscher Fassung (en_peak_de nimmt 1. Germany-Zeile):
  andere: 43 Surfin DE6(Leif Garrett), 47 Blue Velvet DE49(Lana), 101 Light My Fire DE44(Will Young), 112 Love is Blue DE27->32,
  144 American Woman DE78(Kravitz), 188 My Love DE43 unbelegt, 201 Redbone DE53(Real McCoy), 203 Loco-Motion DE3(Kylie), 262 HDIYL DE7(Take That), 472 Glad You Came DE44(Vize)
  60/70: 41 Wooden Heart Dowell DE1(Elvis), 301 Lean on Me DE9(Club Nouveau)
- US-Platz der Ur-Fassung an Cover gehängt (60/70+andere): Hundert Mann US1, Delilah P.Alexander US15, Mendocino Holm US27, Chirpy MotR US92 (Lally Stott), Ein Bett im Kornfeld US1/US36, Eruption Rain US38->18, Sunny Boney M US27 unbelegt
- andere 1960-78: US-Höchstplätze systematisch kaputt (469, 596...) -> Werte aus Jahrzehnt-Datei übernehmen (alle ~45 per Wissen bestätigt)
- Plan: hits-pruef/fix_daten.py (Sicherung in hits-pruef/sicherung/), dann bau.py-Fixes, app.js Leiter, sw.js -> hit-archiv-2, Test
## Stand 3
- ERLEDIGT: hits-pruef/fix_daten.py ausgeführt (idempotent; Originale in hits-pruef/sicherung/). 146 Änderungen in daten/charts-*.json
- NÄCHSTER: bau.py (Links neu kodieren, http->https, TikTok, Remix-Hinweise), app.js Leiter je Stufe, sw.js hit-archiv-2, neu bauen, Test
## Stand 4
- ERLEDIGT: fix_daten.py Abschnitt 6 (Pretty Belinda/JJF/Wig-Wam Sammlung->Stufe3, Faded NCS->Different World, I Like Albumname, Cold Heart ohne erfundene Urfassung)
- ERLEDIGT bau.py: such_url() kodiert alle Suchlinks (0 kaputte), quelle_url http->https, TikTok->Kurzvideo-Plattform, Remix-Hinweise, mischen(): Sammlung aus Nebenquelle nie Stufe 2 (Original bau.py in hits-pruef/sicherung/)
- ERLEDIGT app.js: Karte je Stufe ein Knopf (2 und 3); sw.js VERSION hit-archiv-2; node --check ok
- NÄCHSTER: Playwright-Test (hits-bau/test.js ansehen/anpassen), 44px, offline, Startdatengröße, Bericht
## Stand 5 – FERTIG
- test.js (hits-bau): 0 Fehler in 428x926, 926x428, 760x1000; ui-extra.js (hits-pruef): 0 Fehler (Remix-Karte s2+s3, Sonderzeichen-Suche, kaputter Speicher, unbekanntes Lied, Links)
- Startseite: index+css+app+merk+meta = 90,1 KB roh / 25,6 KB gzip; keine Jahrzehnt-Datei; SW holt suche.json (116 KB / 42 KB gz) im Hintergrund
- Bericht an Hauptsitzung geschickt
