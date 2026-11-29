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
