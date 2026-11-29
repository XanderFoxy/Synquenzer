# Fortschritt: Weltküche Recherche Süd-/Westeuropa + GB/IE
Stand: Start (29.11.)
Ziel: daten/neu/sued-gb.json; Bausteine je Land: daten/neu/bau-sued-gb.json/<iso2>.json
Quellen gelesen: daten/europa_west_sued.json (IT, SM, MT, ES, PT, GR, CY), daten/nachtrag_gb_ie.json (GB, IE)

## Plan neue Gerichte (Ziel)
- IT (vorh. Pizza napoletana, Carbonara): +Tagliatelle al ragù, Lasagne bolognese, Risotto milanese, Trofie al pesto, Tiramisù, Arancini -> 8
- ES (Paella, Tortilla, Tarta La Viña): +Gazpacho, Pulpo a la gallega, Cocido madrileño, Croquetas, Churros -> 8; Korrektur Name Käsekuchen
- GR (Moussaka, Souvlaki): +Choriatiki, Fasolada, Spanakopita, Tzatziki -> 6
- PT (Bacalhau à Brás, Pastel de nata): +Caldo verde, Sardinhas assadas, Cozido à portuguesa -> 5
- CY (Kleftiko, Halloumi): +Souvla/Sheftalia?, Afelia -> 4
- MT (Stuffat, Pastizzi): +Ftira, Timpana -> 4
- SM (Torta Tre Monti): +Nidi di rondine, Fagioli con le cotiche (prüfen) -> 3
- GB (Fish&Chips, Sunday roast): +Full English, Shepherd's pie, Haggis, Welsh rarebit, Scones/Cream tea, Chicken tikka masala -> 8
- IE (Irish stew, Colcannon): +Soda bread, Boxty, Dublin coddle -> 5

## Erledigt
- IT fertig: daten/neu/bau-sued-gb.json/IT.json (6 neu: Tagliatelle ragù, Lasagne, Risotto milanese, Trofie pesto, Tiramisù, Arancine; 0 Korrekturen; Referenz Pizza)
- ES fertig: ES.json (5 neu: Gazpacho, Pulpo, Cocido, Croquetas, Churros; 3 Korrekturen Käsekuchen name/kurz/herkunft-NYT; Referenz Paella, Streit Tortilla)
- Hinweis: Netz erlaubt nur en/de.wikipedia per curl; es/it-Wiki und viele Seiten blockiert -> nur geprüfte URLs (de/en-Wiki, Suchtreffer) verwenden
- PT fertig (3 neu: Caldo verde, Sardinhas assadas, Cozido; Referenz Bacalhau via Bacalhau à Brás)
- GR fertig (4 neu: Choriatiki, Fasolada, Spanakopita, Tzatziki; Referenz Moussaka, Streit Fasolada)
- CY fertig (2 neu: Souvla, Afelia; Referenz Halloumi, Kleftiko/Souvla als warme Nationalgerichte)
- MT fertig (2 neu: Ftira, Timpana; Referenz Stuffat)
- SM fertig (2 neu: Nidi di rondine, Fagioli con le cotiche; Referenz Tre Monti; 1942/La Serenissima per Wiki bestätigt)
- Werkzeug: scratchpad/wikihtml.sh URL regex N (HTML-Seiten von en/de-Wiki gehen, API ist gedrosselt)
- GB fertig (6 neu: Full English, Shepherd's/Cottage pie, Haggis neeps tatties, Cawl, Cream tea/Scones, Chicken tikka masala; Referenz Fish and chips; 1 Korrektur Fish&Chips-Herkunft Bow/1860)
- IE fertig (3 neu: Soda bread, Boxty, Dublin coddle; Referenz Irish stew)
- Alle 9 Bausteine fertig in daten/neu/bau-sued-gb.json/*.json

- Zusammengeführt: daten/neu/sued-gb.json (Skript daten/neu/bau-sued-gb.json/zusammen.py, prüft Schema/Einheiten/Dubletten/https); 33 neu, 4 Korrekturen, keine Fehler; alle en/de-Wiki-URLs HTTP 200
- Faktenprüfung nachgeschärft: Tiramisù (1969/1972 Le Beccherie), Lasagne (1284, Liber de coquina), Nidi di rondine, Tikka-Masala-Suppengeschichte

## Nächster Schritt
FERTIG – nur noch Abschlussbericht.

## Zwischenstand 1 (Web-Prüfung)
- Käsekuchen: en.wikipedia Basque cheesecake: Namen euskal gazta-tarta / tarta de queso vasca / tarta de queso de La Viña; intern. Basque (burnt) cheesecake, San Sebastián cheesecake; 1988 Santiago Rivera; "burnt" lokal selten; NYT: Trendvorschau 2021. Deutsch: meist "Baskischer Käsekuchen" / "San Sebastian Cheesecake" (lecker.de, berliner-kurier), "gebrannter" selten.
- Carbonara 1939 De Koerier: bestätigt (Feb. 2026, ilpost/gamberorosso) -> keine Korrektur.
- Ftira UNESCO 2020: https://ich.unesco.org/en/RL/il-ftira-culinary-art-and-culture-flattened-sourdough-bread-in-malta-01580
- San Marino: en.wikipedia Sammarinese cuisine: Nidi di rondine, Fagioli con le cotiche (Weihnachten), Bustrengo; kein Nationalgericht; La Serenissima 1942 dort NICHT belegt.
- PT 7 Maravilhas 2011: Alheira, Queijo Serra da Estrela, Caldo verde, Arroz de marisco, Sardinha assada, Leitão da Bairrada, Pastel de Belém (Quelle marketeer.sapo.pt/?p=18789)
- CY: kein offizielles Nationalgericht; Kandidaten Kleftiko, Souvla, Halloumi.
- Ragù: Accademia Bologna deponiert 17.10.1982, neu 20.04.2023 (bo.camcom.gov.it, accademiaitalianadellacucina.it); Tagliatella-Maß 1972.
- Tiramisù: Treviso (Le Beccherie) vs Friuli (Tolmezzo, Roma, Beleg 1959); kein eindeutiger Beweis.
- Chicken tikka masala: Robin Cook 19.04.2001; Ali Ahmed Aslam Shish Mahal Glasgow (Anspruch 1970er), umstritten.
- Fasolada: "national food of the Greeks" (inoffiziell). Cawl: als Nationalgericht Wales. Welsh rabbit 1725 erstmals, rarebit 1781.
- Wikipedia-API rate-limited; holen_langsam.sh in _bau_sued_gb_wiki/
