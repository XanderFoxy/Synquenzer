# Fortschritt: Recherche Weihnachtslieder (Original-Finder)
Start: 29.11.2026
Ziel: /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/daten/weihnachten.json
Bausteine: /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/weihnachten-bau/

## Erledigt
- Ordner angelegt

## Nächster Schritt
- Netz prüfen (iTunes-Search-API, Wikipedia-API) für direkte Links/Belege
- Liedliste als Bausteine schreiben (teil1.json, teil2.json ...)
- Netz: nur *.wikipedia.org per curl erreichbar (iTunes-API, Discogs, MusicBrainz, IMSLP, YouTube gesperrt). WebSearch-Tool geht.
- Wikipedia-Intros + Infobox gespeichert: weihnachten-bau/wiki_en/*.json (60 Artikel), wiki_de/*.json; Skript hole_wiki.py (mit Retry), Listen titel_en.txt / titel_de.txt
- Übersichten: weihnachten-bau/uebersicht_en.txt, uebersicht_de.txt (Infobox+Intro je Lied) – Grundlage für "geprüft"
- Volltexte laufen: weihnachten-bau/voll_en/*.txt, voll_de/*.txt (Skript hole_voll.py, überspringt Vorhandenes)
- Entscheidung: interpret = wer das Lied zuerst zum Hit machte; spätere berühmte Fassungen in "weitere_bekannte_fassungen" + zweiter kaufen-Eintrag
- Traditionelle/deutsche Volks-/Kirchenlieder: typ "traditionell", kein Original-Interpret, ehrlich so markiert
## Nächster Schritt
- Bausteine teil_*.py schreiben (Liste von dicts), danach bau.py -> weihnachten.json
- Volltexte fertig: voll_en (57), voll_de (24). Hilfsskript kw.py (Kontext-Grep). Charts/Fakten aus Volltexten geprüft für ca. 45 Lieder.
- Nachladen: titel_en2.txt (Alben Ella/Dean Martin/Sinatra/Elvis/Crosby/Cole, Carols, Do You Hear, Driving Home)
- BAUSTEIN FERTIG: weihnachten-bau/common.py (Link-Helfer), teil_a.py (25 Klassiker 1934–1958, geprüft gegen Wikipedia)
- Nächster: teil_b.py (1960er–heute), teil_c.py (deutsch + Carols), bau.py
- BAUSTEIN FERTIG: teil_b.py (29 Pop/Klassiker 1960–2021)
- BAUSTEIN FERTIG: teil_c.py (20 deutsche + 6 Carols). Nächster: bau.py
- FERTIG: bau.py -> arbeit/musik/daten/weihnachten.json (80 Lieder, 79 geprüft = 98,8 %, 51 ganz ohne offene Einzelpunkte; JSON mit python3 geprüft, alle Quellen-URLs existieren)
- Nur noch: Bericht an Hauptsitzung
