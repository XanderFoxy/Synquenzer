# Fortschritt: Recherche Nr.-1-Wochen 1950–1979 (DE, US, UK) + Chart-Geschichte
Start: 29.11.2026
Ziel: /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/daten/nr1-wochen-1950-1979.json
Bau: /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/nr1-wochen-bau/ (roh/ = geholte Wikitexte)
Vorhanden (wiederverwendbar): ../charts-1960er-1970er.json-bau/listen/de_listen.json (de-Wiki-Listen Nr.1 1960–1979 als Wikitext), hole_seite.py

## Erledigt
- Fortschrittsdatei angelegt, Bauordner angelegt

## Nächster Schritt
- de-Wiki-Listen 1953–1959 + Artikel zur Chart-Geschichte holen, en-Wiki US-/UK-Listen 1950er holen
- Wikipedia-API stark gedrosselt (429): hole_mehr.py (5 Titel je Anfrage, Rückoff) -> roh/de.json läuft
- offiziellecharts.de vom Proxy gesperrt (nicht erreichbar). Archiv-Linkformat belegt über de-Wiki-Weblinks: 1977-Liste "https://www.offiziellecharts.de/charts/single/for-date-221094000000 (ab Januar 1977)" = 1977-01-03 0:00 MEZ in ms; 1978-Liste for-date-252543600000 (ab 2. Januar 1978). => vorlage_archiv_link gilt belegt ab 1977-01-03, davor null
- roh/de.json geholt: DE-Listen 1954–1959 + Hauptliste + Artikel Musikmarkt, Media Control, GfK Entertainment (Offizielle Deutsche Charts/Automatenmarkt: kein Artikel unter dem Titel)
- Belegte Geschichte (de-Wiki): Beginn 1. März 1954 (Automatenmarkt, monatl., Jukebox); ab Juni 1959 Musikmarkt (erste Ausgabe 15.7.1959; "Deutsche Hitparade" 20 Ränge; Umfang anfangs 20–70, ab 1960 meist 50); ab 1965 halbmonatl. (1./15.), 40 Plätze, reine Plattenverkäufe; ab 4.1.1971 wöchentlich montags, 50 Plätze; ab Sept. 1977 Media Control (Top 50 -> später Top 100); 2003 media control GfK International, 2013 GfK allein, 2014 Name GfK Entertainment. Dez. 1960 fehlt (Namensumstellung der Ausgaben).
- roh/en.json läuft (UK 1950er, Billboard 1950–1953 schon da)
- parse_de.py -> de_laeufe.json (288 Läufe aus Jahreslisten 1954–1979, Dubletten an Jahresgrenzen noch drin). Auffällig: 1978 Wiki-Fehler "You're the One That I Want 1978-01-01–01-15" (Insges=6, Position zwischen 17.9. und 9.10.) => wohl 18.9.–8.10.1978, gegen en-Wiki prüfen; 1971 My Sweet Lord "2. Februar" (Tippfehler, Montag 1.2.)
- parse_uk.py -> uk_wochen.json: 106 Läufe, 376 Wochen 14.11.1952–22.01.1960, keine Lücke, 4 geteilte Wochen (Ties)
- Nächster Schritt: parse_us.py (rowspan-Tabellen; Hauptliste Best Sellers in Stores bis 28.7.1958, ab 4.8.1958 Hot 100), dann baue_json.py
- wikitab.py (rowspan-Parser) + parse_us.py -> us_roh.json: 522 Ausgaben 1950-01-07..1959-12-28 (alle Billboard-Spalten roh), einziger Abstand 1957-04-27 -> 04-29 (Billboard stellte Ausgabetag Sa -> Mo um, keine Lücke)
- läuft: roh/de.json + Deutsche Singlecharts, Automatenmarkt-/Musikmarkt-Chartsongs-Listen (Listengröße); roh/en_de.json = en-Wiki "List of number-one hits of YYYY (Germany)" 1954–1979 zum Gegenprüfen
- Nächster Schritt: baue_json.py (DE Ausgaben aus Läufen, US Hauptliste + weitere Listen, UK)
- geschichte.json geschrieben (16 belegte Sätze; Listengröße: Automatenmarkt ~30, 1959 20–70, 1960 ~50, 1965 40, 1971 50, 1977 MC Top 50, 1980 Top 75, Aug. 1989 Top 100; Quelle u. a. de-Wiki Deutsche Singlecharts)
- baue_json.py geschrieben + Probelauf -> daten/nr1-wochen-1950-1979.json: DE 740 Ausgaben (129 monatl., 144 halbmonatl., 467 wöchentl.), US 522 Wochen, UK 372 Wochen (4 geteilt). Offen: 1978 Wiki-Fehler (Konflikt 2./9.1.1978, Lücke 18.9.–8.10.1978) -> Korrektur über de_korrekturen.json nach en-Gegenprüfung
- Gegenprüfung 1971–1979 mit en-Wiki (gegenpruef_en.py -> en_de_wochen.json, gegenpruef2.py): en 1971–75 mit Freitagsdaten (= Freitag vor dem Montag), danach Montag; 442 Wochen gleich, 19 nur Schreibweise (Block Buster!/Blockbuster, SOS/S.O.S., El Lute Doppel-A-Seite), 6 ohne en-Datum. en-Listen vor 1971 = interpolierte Wochenlisten (Ehnert) -> nicht vergleichbar.
- 1978 bestätigt: You're the One That I Want 18.9.–8.10.1978 -> de_korrekturen.json
- parse_us.py: songs() trennt Gleichstände (<hr>), <sup> entfernt; baue_json: US geteilt_mit (2 Wochen 1952), de_luecken + 1.–3.1.1971
- pruefe.py geschrieben: 0 Fehler (DE lückenlos bis auf 2 dokumentierte Lücken, Wochen Mo–So, US/UK 7-Tage-Folge, keine Doppelten)
- Stand: DE 743 Ausgaben (129 monatl./144 halbmonatl./470 wöchentl., 228 verschiedene Nr.1), US 522 Wochen (123 Nr.1), UK 372 Wochen (94 Nr.1)
- Nächster Schritt: Stichproben DE vor 1971 (Mehrfach-Fassungen, Titel), Abschluss-Bericht
- Hinweise ergänzt (Gegenprüfung, interpolierte Wochenlisten vor 1971), Lücken-Text präzisiert, JSON kompakt geschrieben; pruefe.py 0 Fehler
## FERTIG (bis auf Bericht)
