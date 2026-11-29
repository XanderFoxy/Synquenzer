# Fortschritt: Musik-Originale – Recherche Weihnachten-Geschichte (Lexikon)
Start: 29.11.2026
Ziel: /…/scratchpad/arbeit/musik/daten/weihnachten-geschichte.json ({bereich, stand, artikel:[…]}) + MusicXML für gemeinfreie Melodien in /…/scratchpad/arbeit/musik/noten/
Bausteine (Zwischenstände je Artikel): /…/scratchpad/arbeit/musik/weihnachten-bausteine/<name>.json

## Erledigt
- Ordner angelegt; Klavier-App-Parser angesehen (einlesen.js: Standard-MusicXML partwise, 1 System G-Schlüssel ok, Auftakt mit implicit="yes")

## Nächster Schritt
- Recherche Stille Nacht (WebSearch), Baustein schreiben
- Bausteine fertig (arbeit/musik/weihnachten-bausteine/): 01-stille-nacht.json, 02-jingle-bells.json, 03-o-tannenbaum.json, 04-leise-rieselt.json, 05-o-du-froehliche.json (alle mit Commons-Bildern via en.wikipedia API, Lizenz geprüft)
- Netz: stillenacht.at, commons.wikimedia.org, bu.edu NICHT erreichbar; Wikipedia per WebFetch geht (auch API für imageinfo); curl zur Wikipedia-API rate-limited
- Plan Artikel: + White Christmas, Rudolph, Christmas Time Is Here, Last Christmas, All I Want for Christmas Is You (=10)
- Noten geplant: stille-nacht (D-Dur 6/8), jingle-bells (Refrain G-Dur), o-tannenbaum (G 3/4), leise-rieselt (G 6/8), o-du-froehliche (F 4/4) → Generator-Skript arbeit/musik/weihnachten-bausteine/noten_bau.py
## Nächster Schritt
- Recherche White Christmas (1942/1947, Noten-Status), dann Rudolph, Charlie Brown, Last Christmas, Mariah Carey
- Bausteine 06-white-christmas, 07-rudolph, 08-christmas-time-is-here, 09-last-christmas, 10-all-i-want fertig (alle 10 Artikel recherchiert)
## Nächster Schritt
- noten_bau.py schreiben → 5 MusicXML; dann zusammenbau.py → daten/weihnachten-geschichte.json; Parser-Test mit klavier/app/js/einlesen.js (node)
- noten_bau.py fertig; 6 MusicXML in arbeit/musik/noten/ (stille-nacht, stille-nacht-original [2 Stimmen, ohne Text], o-tannenbaum, leise-rieselt-der-schnee, o-du-froehliche, jingle-bells) – XML wohlgeformt. Vorlagen: LilyPond-Notenbeispiele aus Wikipedia (raw), Jingle Bells aus Wissen
## Nächster Schritt
- Parser-Test mit klavier/app/js/einlesen.js; dann zusammenbau → daten/weihnachten-geschichte.json
- Parser-Test (klavier/app/js/einlesen.js, node): alle 6 MusicXML OK (Takte/Tempo/Noten plausibel) – Testskript weihnachten-bausteine/parser_test.mjs
- FERTIG: daten/weihnachten-geschichte.json (10 Artikel, python3 geprüft) via weihnachten-bausteine/zusammenbau.py
## Nächster Schritt
- nur noch Bericht an Hauptsitzung
