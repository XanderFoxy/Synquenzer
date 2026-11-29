# Fortschritt: Steckbriefe Interpreten mit erstem Erfolg bis 1979
Start: 29.11.2026
Ziel: /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/daten/kuenstler-bis-1979.json
Bau: /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/steckbriefe-bau/

## Erledigt
- Fortschrittsdatei angelegt, Bauordner angelegt

## Nächster Schritt
- Interpretenliste aus charts-1960er-1970er.json + charts-andere.json ziehen (interpreten.json)
- s1_interpreten.py -> interpreten.json: 337 kanonische Interpreten (Kollaborationen aufgeteilt, Schreibvarianten zusammen, KANON-Tabelle im Skript), je mit Archiv-Liedern aus allen charts-*.json, Wiki-Links aus ../charts-1960er-1970er.json-bau/lieder_verkn.json
- Netz: Wikipedia-API (api.php, rest.php/links) = 429 gedrosselt; ABER /w/index.php?title=X&action=raw (Wikitext) und rest.php/v1/search/page gehen (200). Discogs/Wikidata nicht erreichbar.
- Cache wiederverwendbar: ../charts-1960er-1970er.json-bau/art/disko.json (98 de-Interpretenartikel + Diskografie-Unterseiten, {{Charteintrag}} mit POS_DE), art/en*.json + de*.json (Liedartikel mit Infobox artist/Interpret)
## Nächster Schritt
- s2_titel.py (de/en-Artikeltitel je Interpret), s3_hole.py (action=raw, Cache roh/de, roh/en, Weiterleitungen folgen)
- hole.py (action=raw-Cache roh/<lang>/, suche() über rest.php search), s2_titel.py läuft -> titel.json (Name -> de/en-Artikel; Prüfung: Artikel nennt einen Hit-Titel; Listen/BKL abgelehnt); s2.log
- s3_fakten.py geschrieben (Infobox/Personendaten/Charteintrag DE/Singles-Listen/frühere Namen -> fakten.json), noch nicht gelaufen
- s2_titel.py überarbeitet (Archiv-Links streng mit Hit-Titel, Namensvarianten locker, Suche nur bei Namensgleichheit), läuft neu -> titel.json
- s4_baue.py geschrieben (Herkunft/aktiv_seit/art/stil/vorher/erster_hit_de aus de-Charttabelle + Nr.1-Liste 1954–79 + Archiv; Durchbruch-Satz; Video; Quellen) -> steckbriefe_roh.json; hand.json für Handkorrekturen
- Fehler behoben: BKL-Erkennung traf {{Begriffsklärungshinweis}} (George Harrison u. a. fälschlich abgelehnt); Suche nur 3 Versuche (429). titel.json: Fehlende auf fertig=False, s2 läuft weiter
- s3: frühere Namen nur aus Anführungszeichen/„unter dem Namen“; DE-Chartplätze aus en-Liedartikeln ({{single chart|West Germany|N}}) -> en_lied_de
- s4: Solo-Herkunft = Geburtsort; Stil-Fallback aus de-Kurzbeschreibung; Aliasse aus Personendaten (Nachname, Vorname -> Vorname Nachname)
- s5_final.py (Kopf/Hinweise/Zahlen, interne _felder -> belege/nicht_belegt) und s6_pruefe.py (Auffälligkeiten) geschrieben
## Nächster Schritt
- warten bis s2 fertig, dann: python3 s3_fakten.py (holt fehlende Artikel + /Diskografie), s4_baue.py, s6_pruefe.py -> hand.json für Lücken/Fehler, s5_final.py
- s3: lied_kontext (ESC-Sieg/ESC/Film aus Einleitung des de-Liedartikels); s4: Kontext in Klammern hinter dem Liedtitel im Durchbruch-Satz
- s3_fakten.py läuft parallel zu s2 (Cache füllen); danach beide noch einmal komplett
- s2: Name muss im Artikelkopf stehen (Cover-Originale wie Tom Jones bei Peter Alexander abgelehnt); s2b_pruefe_titel.py listet Verdächtige
- s3: en-Infobox person + musical artist zusammengeführt (birth_place, years_active)
- s4: späte Chart-Rückkehrer (Weihnachtslieder, Anmerkung mit 20xx) nicht als erster Hit; aktiv_seit-Näherung aus frühester Single; Länder vereinheitlicht
- s4: Jahreshitparade-Einträge ohne Höchstplatz zählen als DE-Erfolg (jahreshitparade_platz), Texte angepasst (patch11.py)
- Stand 06:40 UTC: s2 bei S..., danach Ablauf: s2b_pruefe_titel.py -> Verdächtige zurücksetzen -> s2 erneut -> s3 -> s4 -> s6 -> hand.json -> s5
- titel.json FERTIG: 337 Interpreten, 329 mit de-, 322 mit en-Artikel; titel_hand.json (Sœur Sourire, Vader Abraham=Pierre Kartner, Shirley & Company, Thelma Houston, Love Unlimited Orchestra ohne de)
## Nächster Schritt
- python3 s3_fakten.py (ohne --cache: holt fehlende Artikel + Diskografien), dann s4, s6 -> hand.json
- s3 voll gelaufen (329 de / 322 en, 222 mit DE-Charttabelle); Kommentare vor Infobox-Parsing entfernt (patch14) -> Lücken: erster_hit_de 39 (meist reine US-Hits), stil 17, herkunft 14, aktiv_seit 19
## Nächster Schritt
- Lücken herkunft/aktiv_seit/stil aus de/en-Einleitung von Hand (hand.json, Beleg = Einleitungssatz), frühere Namen prüfen, The Highwaymen (falscher en-Artikel: Supergroup 1985)
- hand.json angelegt (24 Einträge: Herkunft/Stil aus Einleitungssätzen, Five Tops Rag Doll Platz 4, frühere Namen korrigiert, Whistling-Jack-Smith-Widerspruch); patch15/16: Stil-Fallbacks, aktiv_spaetestens, hinweis
- Stand: Lücken nur noch erster_hit_de 39 (US-only), aktiv_seit 17 (-> aktiv_spaetestens), stil 8, herkunft 1
## Nächster Schritt
- Stichproben (Beatles, Elvis, ABBA ...), dann s5_final.py -> daten/kuenstler-bis-1979.json, JSON prüfen, Bericht
- patch17/18: Rock ’n’ Roll nicht mehr zerlegt, Städte/Regionen übersetzt, ESC-Hinweis in die Klammer hinter dem Titel, Doppel-Titel gekürzt, späte Neuaufnahmen (>5 J.) nicht als Top-10-Durchbruch
- FERTIG: s5_final.py -> /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/daten/kuenstler-bis-1979.json (337 Interpreten, JSON mit python3 geprüft, ids eindeutig, keine Wiki-Markup-Reste)
- Reihenfolge zum Neubauen: s1_interpreten.py, s2_titel.py, s3_fakten.py, s4_baue.py, s5_final.py (s6_pruefe.py = Auffälligkeiten)
## Offen
- datum_einstieg überall null (offiziellecharts.de gesperrt); 1950er-Nr.-1-Interpreten ohne Archivtitel nicht enthalten
