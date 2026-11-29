# Fortschritt: hit-archiv-2 / hits-2-pruefen (adversariale Prüfung)
Start: 2026-11-29
Arbeitsordner Prüfung: scratchpad/arbeit/musik/hits-pruef2/
## Plan
1. 40 Wochen-Stichproben (alle Jahrzehnte) gegen Wikipedia -> hits-pruef2/wochen-stichproben.json + ergebnis
2. 30 Steckbriefe (erster Hit, Jahr, vorher)
3. 15 Stile (Wurzeln, Jahr)
4. Chartgeschichte (geschichte.json / Quelle)
5. Fehler berichtigen in arbeit/musik/daten/*, neu bauen (hits-bau/bau.py), UI-Test (test2.js) 3 Größen + offline
## Stand 0
- Fortschrittsdatei angelegt, noch nichts geprüft
## Stand 1 – (1) Wochen-Stichproben FERTIG
- Skripte: hits-pruef2/app_nr1.py (Nachbau finde() auf GEBAUTEN hits/daten/nr1-*.json), waehle.py (40 Daten, Seed 20261129, inkl. Grenzfälle 1965-01-10, 1971-01-04, 2005-11-02, 2004-11-03, 1979-12-31), pruef_wochen.py (frische de-/en-Wiki-Rohseiten in hits-pruef2/roh/)
- Ergebnis wochen-ergebnis.json: 40/40 Titel + Interpret stimmen mit de-Wiki, alle 1970+ auch mit en-Wiki (3 Parserfälle 1977/2008/2016 von Hand geprüft: stimmt). n/L/G-Zähler stichprobenhaft ok (Sadeness 11, Human 12, Ein Stern 11, Butterfly 15 ...)
- FUND F1: „A Song of Joy“ (Miguel Ríos) mischt 5 Halbmonats- + 4 Wochenlisten; Karte 1971 sagt „insgesamt 9 Wochen auf Platz 1“ (falsche Einheit). Einziger Fall mit gemischtem Rhythmus. -> Fix in bau_extra.py (ex.gm) + e2-kalender.js
- Hinweis: de-Wiki 1990-Seite nennt Sadeness bis 17.01.1991, 1991-Seite bis 27.01. -> App folgt 27.01 (11 Wochen, en stimmt) ok
## Nächster Schritt: (2) 30 Steckbriefe
## Stand 2 – (2) 30 Steckbriefe geprüft (pruef_k.py, waehle_k.py Seed 4711, steckbrief-stichproben.json, steckbrief-wiki.json, Rohseiten roh-k/)
- Parser: Charttabelle/Charteintrag (nur Singles) + Infobox Chartplatzierungen ({{Charts|DE|..|TT.MM.JJJJ}})
- FEHLER (zu berichtigen in daten/kuenstler-*.json):
  K1 Billy Preston: erster_hit_de „I Want to Hold Your Hand“ 1964 FALSCH -> „Get Back“ (The Beatles mit Billy Preston) 1969, DE 1
  K2 Kylie Minogue: „The Loco-Motion“ 1987 FALSCH (1987 = AU-Fassung; DE-Fassung 1988, Jahrescharts 1988) -> „I Should Be So Lucky“ 1988, DE 1 (Platz 1 ab 11.04.1988)
  K3 Richard Sanderson: „Reality“ Jahr 1987 -> Einstieg DE 15.03.1982 (zunächst Platz 20), Platz 1 erst 1987 nach Wiederveröffentlichung -> jahr 1982, datum_einstieg 1982-03-15
  K4 AK Ausserkontrolle: früher als „Jim Beam & Voddi“ (Einstieg 19.05.2017) kam „Gift“ (Kontra K feat. BTNG & AK Ausserkontrolle, VÖ 21.04.2017, DE 59) -> als Gast-Hit vermerken
  K5 Donna Summer: „Lady of the Night“ 1974 = NL-VÖ; DE-VÖ 10.03.1975 -> DE-Jahr 1975
- OK (26): Guess Who, Trini Lopez, Streisand, Paul Simon, Greenbaum, Marshall Hain, B.J. Thomas, Skeeter Davis(null), Jesus Loves You, Tic Tac Toe, Werner Wichtig, Truck Stop, John Farnham, Dusty Springfield, Die Doofen, Baddiel/Skinner(null), Nightcrawlers, Milow, Kollegah (auch „seit 2025 Felix Blume“ belegt), Demi Lovato, Fonsi, Riton, Beyoncé, Ellie Goulding, Gracie Abrams (en: DE 73 schon Okt. 2024), AK „DramaKing“ belegt
- NÄCHSTER: Volltest „erster Hit gehört zu anderem Interpreten“ (Billy-Preston-Muster) über alle 1133, dann Stile
## Stand 3 – Vollscan Steckbriefe (hits-pruef2/vollscan_k.py -> vollscan-ergebnis.json)
- nutzt Cache der Bauschritte (steckbriefe-bau/roh/de, steckbriefe2000-bau/roh/de, steckbriefe80-bau/de_art.json+de_disko.json) + roh-k
- 152 auffällig; Sorten: (a) eigener früherer Hit übersehen (z. B. Christian Anders „Geh nicht vorbei“ 1969, Demis Roussos „We Shall Dance“ 1971, Redbone, Jackson 5, Barclay James Harvest, Lea, Matt Simons, Gerhard Wendland, Lale Andersen, Lolita, Dorthe, Freddy Breck, Ivo Robić, Jan & Kjeld, Joy Fleming, Jürgen Marcus, Bill Withers …), (b) früher als Gast/mit Band (Halsey, Sia, Katy Perry, Cardi B …), (c) Fehlalarme (Autor-/Produzent-Tabellen, Neuauflagen, Release-Jahr)
- NÄCHSTER: Scan verfeinern (Autor/Produzent raus, Gast markieren, Neuauflage raus), dann Fix-Skript fix_k.py: (a) erster_hit_de ersetzen, (b) vorher-Zeile „Schon früher in den deutschen Charts“
## Stand 4 – Vollscan v3 fertig (vollscan_k2.py, Parser-Fixes in pruef_k.py: Infobox nur Singles, refs raus, Datei-Links raus, FN-Fußnoten)
- A-Liste (eigener früherer Hit) 32, davon ~24 echte Fehler; B-Liste (früher als Gast) 37 -> Notiz
- zusätzlich: Elvis „It’s Now or Never“ hatte DE-Platz 2 (nicht 1); erster DE-Eintrag „Heartbreak Hotel“ 1956 Platz 10; erste DE-Nr.1 „In the Ghetto“ 1969
- Fehlalarme: Brenda Lee, Gilbert O’Sullivan, BJH (FN: erst 1982), Roxette, Cure, Human League, Masquerade (Drafi), DSDS, Torrini/J.N.Howard (Alben), Baddiel
- NÄCHSTER: fix_k.py schreiben/ausführen (MANUELL-Tabelle + Gast-Notizen frueher_in_charts) + vorher_zeilen in bau_extra.py rendert frueher_in_charts
## Stand 5 – Steckbrief-Fixes ANGEWENDET
- hits-pruef2/fix_k.py (idempotent) auf daten/kuenstler-*.json: 24 erster_hit_de berichtigt (Feld pruefung = „berichtigt 29.11.2026 (vorher …)“), 41 Notizen vorher.frueher_in_charts (Gast/anderer Name)
- bau_extra.py vorher_zeilen rendert frueher_in_charts („Schon vorher in den deutschen Charts: …“)
- Sicherung vorher: scratchpad/.sicherung/hits-vor-pruef2/{hits,bau,daten}
- NÄCHSTER: (3) 15 Stile prüfen
## Stand 6 – (3) Stile FERTIG
- 15 Stichproben (stil-stichproben.json, Seed 15) gegen en-Infobox (roh-s/) + de-Artikel: 11 ok
- berichtigt in _bau_stile (teil1/2/4.py) + neu gebaut (bau.py -> daten/stile.json, reproduzierbar geprüft): Blues 1900->1890, Jazz 1910->1900, Electroclash 2000->1998, Ambient + Wurzel Dub (289 Kanten)
- NÄCHSTER: (4) Chartgeschichte
