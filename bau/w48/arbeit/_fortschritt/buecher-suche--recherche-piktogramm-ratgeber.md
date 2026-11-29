# Fortschritt: Buecher-Suche Piktogramm-Ratgeber
- Start: Fortschrittsdatei angelegt, noch keine Recherche.
- Ziel: /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/umdieecke/daten/buecher-piktogramm.json
- Naechster Schritt: WebSearch zu Kandidaten.

## Funde (Stand 1)
- Worst-Case-Szenario-Survival-Handbuch: dt. arsEdition 2020, ISBN 9783845833347 (Quelle ebay.de/p/7042134240, lovelybooks). Fruehere dt. Ausgabe noch pruefen.
- "Schlaue Tips und Tricks mit Tick, Trick & Track" Bd. 3, Egmont Schneider Muenchen 1998, 156 S., ISBN 9783505107825, Ill. Fernando Gueell (DDB-Eintrag, Host DDB nicht erreichbar).
- "Trickkiste: 1000 Langeweile-Killer-Tips", Lizenz Loewe Bindlach, 251 S. (DDB)
- "Die drei ??? verraten Tips und Tricks" Kosmos 1998 (ebay.de/p/1204381305)
- deutsche-digitale-bibliothek.de per WebFetch NICHT erreichbar.
- Naechster Schritt: Dangerous Book for Boys dt., Meyers Wie funktioniert das, 1000 Dinge, Kiosk-Reihen, Was ist was.

## Funde (Stand 2) – de.wikipedia "Das Schlaue Buch" (Rohtext: scratchpad/wp_buch/schlauesbuch.txt)
- Micky-Maus-Magazin (Ehapa, KIOSK) Sammelreihe "Das Schlaue Buch": Hefte 27/1994–24/1996, 24/1997–5/1998, 12/2000–28/2000. STARK.
- Unipart-Verlag um 1990: Nachahmer, z.B. "Das geheime Buch fuer drinnen und draussen" ISBN 978-3-8122-3173-2 (Survival, Allgemeinwissen, Comic).
- Dr. Ankowitschs Kleines Universal-Handbuch (Rezension media-mania.de id=815)
- Comic Collection Egmont 2016 "Das schlaue Buch – Die Geheimnisse des Faehnlein Fieselschweif" ISBN 978-3-7704-3869-3 (nur Comics)
- Dangerous Book for Boys dt.: cbj 2007, ISBN 978-3-570-13361-3 (penguin.de)
- Naechster Schritt: duckipedia + Unipart-Reihe pruefen, dann JSON.

## Funde (Stand 3) – de.wikipedia "Micky Maus (Zeitschrift)" (Rohtext scratchpad/wp_buch/mm.txt, Abschnitt Sammelkarten)
- Sammelkarten "Das schlaue Buch" 1. Serie 27/1994–24/1996; "Das schlaue Buch – Survival" 2. Serie 24/1997–5/1998 mit eigenem Sammelordner; "Das schlaue Buch 2000" 12–28/2000 (Ausschneideseiten); "Das neue schlaue Buch" 18/2001–31/2001 (Karteikarten, Sammelordner). Ausserdem "Detektive – Das Handbuch" 12–23/1998. KIOSK. Top-Kandidat.
- Worst-Case: en.wiki: Original 1999 Chronicle Books, Illustrator Brenda Brown (PW-Review). Dt. arsEdition 2020; Ullstein-TB 2002 ISBN 978-3-548-36310-3 (Titel unbestaetigt, Quelle cede.ch id=4725255).
- Moses Verlag 2013 "The Boys' Book" (Lecreux/Gallais) ISBN 9783897777279.
- WebFetch: fast alle Hosts blockiert (DDB, duckipedia, lovelybooks). Nur WebSearch + curl wikipedia.
- Naechster Schritt: Meyers Wie funktioniert das, Was ist was, Yps; dann JSON schreiben.

## Funde (Stand 4)
- Was ist was (Tessloff): 1961–63 zuerst als Monatshefte am KIOSK, 24 Hefte; danach Buchhandel, ~150 Baende (de.wiki Rohtext wp_buch/Was_ist_was.txt)
- Yps (Gruner+Jahr, 1975–2000, Kiosk, Gimmicks: Survival-, Agenten-, Zaubertricks) wp_buch/Yps.txt
- SAS Survival: Heyne 1987 "Das Survival Handbuch" ISBN 978-3-453-00547-1 (ramblingreaders.org/book/330148)
- Die drei ??? verraten Tips und Tricks, Kosmos 1998, 136 S., ISBN 9783440075418 (DDB); aeltere Ausg. 1983 ISBN 3440051951 (ebay)
- Das Buch der 1000 Tricks und Raetsel, ISBN 9783785527498, 349 S. (Loewe-Praefix 3-7855), Autor lt. ebay Nikolaus Lenz
- Das Beste: "Man muss sich nur zu helfen wissen" 1998 ISBN 3870707445 (ebay 357291004073)
- Naechster Schritt: JSON schreiben.

## FERTIG (Stand 5)
- JSON geschrieben und mit python3 geprueft (11 Kandidaten): scratchpad/arbeit/umdieecke/daten/buecher-piktogramm.json
- Bau-Skript: scratchpad/buecher_tools/bau_json.py (python3 -I bau_json.py <ziel.json>)
- Top 3: Micky-Maus-Sammelserie "Das schlaue Buch" 70, Schlaue Tips und Tricks mit TTT 65, Unipart-Nachahmer 60.
- Naechster Schritt: keiner, Antwort an Hauptsitzung.
