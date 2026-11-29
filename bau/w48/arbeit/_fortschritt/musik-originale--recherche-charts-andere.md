# Fortschritt: musik-originale / Recherche Charts andere (60er, 70er, 2000er, 2010er, 2020er)
Start: 29.11.2026
Ziel: scratchpad/arbeit/musik/daten/charts-andere.json
Bauordner: scratchpad/arbeit/musik/charts-andere-bau/

## Lage beim Start
- charts-1960er-1970er.json existiert schon (anderer Workflow, 885 KB) -> fuer 60er/70er NUR LESEN und auf Umfang (DE-Nr.1 + 5 international/Jahr) zuschneiden
- charts80-bau/ hat Hilfsskripte (hole_seite.py, batch_hole.py, infobox.py) -> kopieren

## Erledigt
- Fortschrittsdatei, Bauordner angelegt

## Nächster Schritt
- Struktur charts-1960er-1970er.json ansehen; Netz pruefen; DE-Nr.1-Listen 2000-2026 holen
- listen/de_listen.json (27 DE-Nr.1-Listen 2000-2026), parse_nr1.py -> nr1_alle.json (428 Nr.1-Lieder 2000-2026, +1 aus 1999 raus)
- listen/bb_listen.json (Billboard Year-End 2000-2025 + Hot-100-Nr.1 2026), parse_bb.py -> bb_top15.json, parse_bb26.py -> bb_2026.json
- Regel: >10 Nr.1 im Jahr -> 10 mit den meisten Wochen auf 1 (Gleichstand: Laenge en-Artikel). International: 5 je Jahr aus US-Jahresliste, Dubletten zu DE-Nr.1 uebersprungen; 2026 = US-Nr.1 nach Wochen (Jahresliste noch nicht da)
## Nächster Schritt
- auswahl.py -> lieder_basis.json; dann Artikel holen (de + en), Infobox auswerten
- auswahl.py -> lieder_basis.json (401: 266 DE-Nr.1 2000-2026, 135 US/International), nr1_nicht_gewaehlt.json (161)
- teil6070.py -> teil6070.json (278 Eintraege 60er/70er aus Fremd-Datei, mit Handtausch TAUSCH fuer Hey Jude, Whiter Shade, In the Ghetto, Amarillo, Theo Lodz, Those Were the Days)
- Hintergrund: art/de1.json + art/en1.json werden geholt (Log art/hole1.log)
## Nächster Schritt
- Artikel auswerten (verknuepfe), fehlende raten, Infobox -> fakten.json; dann Hintergrund-Texte in Bausteinen
- auswahl.py: TAUSCH 2000-2026 (Kylie, White Flag, SexyBack, Paparazzi, Skyfall, Lieblingsmensch, One Kiss, Atemlos) -> NR HAT SICH VERSCHOBEN; Texte daher nach TITEL schluesseln (titel|text), nicht nach nr
- fakten.py (Datums-/Video-/Album-Parser), intro.py (Artikel-Einleitung) geschrieben
- texte/entwurf_A_nr_alt.txt = Entwurf mit alter Nummerierung + einigen unsicheren Angaben -> NICHT verwenden, nur als Ideen
## Nächster Schritt
- warten auf art/de1.json + art/en1.json; dann verknuepfe.py (Runde 2: Gegenartikel ueber langlinks), dann Intros je ~70 lesen und Texte titel|text schreiben
- art/de1.json (227) + art/en1.json (135) fertig; verknuepfe.py -> lieder_verkn.json; Runde 2 laeuft: art/en2.json (en-Gegenartikel + Ratetitel), art/de2.json (Log art/hole2.log)
- tabelle.py geschrieben (-> tabelle.json mit Infobox, Video-ID, Intros)
- texte/hg_A.txt (2000-2008, 90) + texte/hg_B.txt (2009-2018) fertig; Schluessel = Titel, bei Doppeltitel Titel@Jahr (Señorita@2017 / Señorita@2019)
- auswahl.py: US-Dublettenpruefung jetzt Titel+Interpret (neu: Mario Let Me Love You, Maroon 5 Sugar, Halsey Without Me, DaBaby Rockstar); verknuepfe.py danach neu laufen lassen + diese 4 en-Artikel holen
## Nächster Schritt
- Texte 2019-2026 DE (hg_C) und US/International 2000-2026 (hg_D, hg_E); Runde-2-Fetch abwarten
- texte/hg_C.txt (DE 2019-2026) + texte/hg_D.txt (US/International 2000-2026, Rockstar@2018/@2020) fertig -> ALLE Hintergrundtexte 2000-2026 da
## Nächster Schritt
- Runde 2 abwarten, dann en Mario/Maroon5/Halsey/DaBaby + Alben holen; hand.json (Cover/Remix/Album-Korrekturen) + baue_json.py
- Runde 2 fertig (art/en2.json, de2.json, en3.json = Ratetitel); waehle_raten.py -> hand_artikel.json (37 auto, Schluessel titel|interpret)
- Runde 4 laeuft: art/en4.json + art/de4.json (4 neue US-Lieder, Ratetitel, ALLE Album-Artikel), Log art/hole4.log
## Nächster Schritt
- hand.json mit Cover/Remix/Original-Faellen + baue_json.py schreiben (waehrend Runde 4 laeuft)
- hand.py fertig: 81 Handkorrekturen je nr (Cover/Remix/Vorlage, Album, Art), alle Titel geprueft
## Nächster Schritt
- baue_json.py schreiben (60er/70er aus teil6070.json + 2000-2026 aus tabelle.json + texte/hg_*.txt + hand.py), nach Runde 4 laufen lassen
- baue_json.py fertig + Probelauf OK: daten/charts-andere.json (679 Lieder: 278 aus 60er/70er + 401 neu), pruef.json = Auffaelligkeiten
## Nächster Schritt
- nach Runde 4 (Albumjahre, 4 US-Artikel): tabelle.py + baue_json.py neu, Albumjahre pruefen, JSON-Pruefung, Bericht
- en4 fertig; tabelle.py mit besserem US-Hoechstplatz-Parser; baue_json: Album-vor-Single-Erkennung (Datum Album < Single -> Erstveroeffentlichung Album), hand.py 96 Eintraege (u. a. Neuauflagen Hips Don't Lie, Beautiful Liar, Remixe Save Your Tears, Calm Down, I'm Real)
## Nächster Schritt
- de4 (de-Alben) abwarten -> tabelle.py + baue_json.py -> python3-Pruefung -> Bericht
- ERGEBNIS: arbeit/musik/daten/charts-andere.json (679 Lieder, 572 geprueft = 84.2 %, 107 aus_wissen; 1.6 MB), gebaut mit charts-andere-bau/baue_json.py, geprueft mit pruefe.py (0 Fehler: Felder, Enums, Links, je Jahr DE<=10 und genau 5 International)
- Nur noch: Abschlussbericht
