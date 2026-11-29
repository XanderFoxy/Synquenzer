# Fortschritt: Recherche Charts 2000–2026 (Original-Finder)
Start: 29.11.2026
Ziel: /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/daten/charts-2000er-2020er.json
Bausteine: /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/charts-2000er-2020er.json-bau/
Vorlage: Pipeline aus arbeit/musik/charts-1990er.json-bau (hole_seite.py, batch_hole.py, wtparse.py, finde_artikel.py kopiert; resolve/baue_json dort als Muster)
Bereich: je Jahr 2000–2026 Nr.-1-Singles DE + Jahres-Top-10 DE

## Erledigt
- Ordner angelegt, Skripte kopiert

## Nächster Schritt
- listen/de_nr1_2000..2026.json holen (Liste der Nummer-eins-Hits in Deutschland (JJJJ))
- listen/de_nr1_2000..2026.json geholt (2026 per action=raw, API gab 429). 2026: keine Jahreshitparade (noch nicht erschienen)
- parse_listen.py -> nr1_alle.json (430 Nr.-1-Singles inkl. 1 aus 1999), jahr_top10.json (2000-2025 je 10)
- baue_basis.py -> lieder_basis.json: 511 Lieder (430 Nr.1 + 81 nur Top10). Fix: 2012 Pl.5 Reckoning Song (Interpret-Fehler in Wikipedia-Liste)
- de_titel_1.txt -> de_art.json (batch_hole.py läuft, Log de_art.log)
- nowiki-Fix: lieder_basis.json jetzt 510 Lieder (429 Nr.1 + 81 Top10). EINGEFROREN als lieder_basis_v1.json (Nummern fest! Ergänzungen nur hinten anhängen)
- notizen/hg_a.txt (1-129, Format nr<TAB>text), notizen/hg_b.txt (130-262, Format nr<TAB>titelanfang<TAB>text) fertig
- de_art.json: ~260/355 geholt (429-Drosselung, läuft weiter)
- Nächster Schritt: notizen/hg_c.txt (263-400), hg_d.txt (401-510); dann en-Artikel via langlinks

## Stand 05:12 (nach Neustart geprüft)
- de_art.json vollständig (355 Einträge), notizen hg_a..hg_d fertig (510 Zeilen = alle Lieder)
- Nächster Schritt: langlinks/en-Artikel holen, dann resolve (Album/Single/Label aus Infoboxen), baue_json
- 05:20 langlinks in de_art.json gesetzt (278 mit en). listen_en/en_nr1_2000..2026.txt geholt (en-Listen). titel_je_lied.py -> de_titel_je_lied.json (346), en_titel_je_lied.json (340), kand_de/kand_en (.json/.txt)
- läuft: raw_hole.py en kand_en.txt en_art.json (Log en_art.log), raw_hole.py de kand_de.txt de_kand.json (Log de_kand.log) – bei Abbruch einfach neu starten (setzt fort)
- danach: Treffer prüfen (Infobox-Interpret), Album-Artikel holen (alben_en), resolve.py/baue_json.py nach Muster charts-1990er.json-bau
- 05:35 en_art.json (841), de_kand.json (650), de_erg/en_erg.json, titel_manuell.json; resolve.py (angepasst, musiker/P!nk) -> roh.json, ohne_box.txt; baue_json.py geschrieben (-> stufe1.json); notizen/hintergrund.json (510)
- läuft: Diskografie-Seiten de (disko_kand.txt -> disko_de.json) für Lieder ohne Infobox
- nächster Schritt: Album-Artikel holen (alben_en.json/alben_de.json), Diskografie auswerten -> manuell.json, baue_json, endfassung
- 05:55 alben_en.json (264), alben_de.json (43), disko_de.json + disko_parse.py/disko_manuell.py -> manuell_disko.json (70), manuell_hand.json (Sonderfälle), manuell.json (Merge). baue_json.py -> stufe1.json (510). Nächster Schritt: Plausibilitätsprüfung (Jahr-Abweichungen, Wochen, Cover), dann endfassung.py
- 06:10 disko_de2.json (166 weitere Diskografien), fill_wochen.py -> manuell_wochen.json (80), merge_manuell.py (disko+wochen+hand). Remix-Hits: Hit-Fassung zuerst in kaufen. stufe1.json neu gebaut. Nächster Schritt: Stichproben/Hintergrundtexte prüfen, endfassung.py -> daten/charts-2000er-2020er.json
- 06:20 baue_json.py: Neuauflagen (Deluxe/+5/II/Encore) nicht als Original-Album-Erstveröffentlichung; ungenaue Singledaten mit de-Datum ersetzt. Nächster Schritt: Hintergrundtexte gegen Einleitungen prüfen, endfassung.py
- 06:35 FERTIG: daten/charts-2000er-2020er.json geschrieben (510 Lieder: 429 Nr.1 + 81 nur Jahres-Top-10; alle geprüft; 91 ohne Label, 29 ohne Chartwochen). Hintergrund-Korrekturen in notizen/korrekturen.json (unbelegte Rekord-Behauptungen entfernt). Pipeline: resolve.py -> disko_parse.py -> disko_manuell.py -> fill_wochen.py -> merge_manuell.py -> baue_json.py -> endfassung.py
- offen: Shop-Verfügbarkeit ungeprüft (Suchlinks), 2026 ohne Jahrescharts
