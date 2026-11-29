# Fortschritt: ALF aufwerten (Wusstest-du-Titel, Fakten prüfen, eigener Look)
Start: 2026-11-29
- [x] 1 Bestandsaufnahme: Wusstest-Einträge haben NIE titel (kern zeigt nur "Wusstest du?"+Text). garfield 44 (Karten haben Titel), alf 32 (zeitleiste 9 + kurioses 8 Karten OHNE Titel),
      achtziger 68 (Titel = Serienname als Präfix), bimbambino 18 (kurioses 11 ohne Titel). satz() schneidet bei "27. Juni", "James M.", "Bros." falsch ab.
      Melmac-Karte (alf theorien-5 "Warum explodierte Melmac?") Text beginnt mit "Laut englischer Wikipedia..." -> ohne Titel kontextlos.
- Netz: nur WebFetch/WebSearch brauchbar (curl wikipedia 429, commons/upload gesperrt). WebFetch en.wikipedia ALF ok.
- [x] 2 Generator: fs_hilfe.py (saetze/kurz_text/satz neu, wusst(titel,eigen), wusstest_aufbereiten), baue.py ruft es auf + 'symbole' aus Thema in START; kern.js wkHtml (Bereich-Chip, h3-Titel, Jahr, Quelle-Link), SYM += START.symbole, Karte.ersatz -> ersatzHtml; kern.css .wk-titel/.wk-quelle/.ersatz-bild. node --check ok.
- [x] daten/alf.json berichtigt per notizen-alf/korrektur-2911.py (Backup notizen-alf/alf-vor-2911.json); Titel für 26 Zeitleiste + 8 Kurioses
- [x] 3 ALF-Fakten geprüft -> notizen-alf/pruefung-2911.md (30: 25 ok, 4 berichtigt, 1 unsicher). Korrekturen in daten/alf.json noch einspielen (Skript notizen-alf/korrektur-2911.py)
- [ ] 4 ALF-Look (SVG-Bühne, Kachelsymbole, Bild-ansehen-Knopf, Commons-Fotos)
- [ ] 5 Neubau aller Ordner, node --check, Playwright 3 Formate
Nächster Schritt: adapter_alf.py (Titel, Links 'Bild ansehen', ersatz, motiv, Symbole), bimbambino-Kurioses-Titel, dann Look (themen/zeichne_alf.py)
- [x] themen/zeichne_alf.py (Bühne TV-Rahmen+Melmac+Raumschiff+Garage+Katze, Icon, 3 Motive), zeichne.py delegiert ALF; themen/alf.json: symbole, ueber, extra_css (TV, Animationen)
- [x] adapter_alf.py: Titel, PERSON-Links (Bild ansehen), ersatz, motiv-Blöcke, Symbole; adapter_bimbambino.py: KURIOSES_TITEL
- nächster Schritt: bauen (python3 -I bau-werkzeug/baue.py . alf bimbambino), Wusstest-Ausgabe prüfen, dann alle 4, dann Playwright
- [x] Bau alf+bimbambino ok (alf 1.0-bf37f1ba). Prüfskript arbeit/alf-pruef/foto.js, Server: python3 -m http.server 8817 im fanseiten-Ordner (8791 belegt von anderem Agent). Meldungen nur gesperrte Fremd-Hosts (wikimedia, *.pages.dev), keine pageerror.
- Bilder angesehen: Start hoch gut (TV-Rahmen, Melmac, Garage), Wohnzimmer gut. Nächster: quer/falt/steckbrief/theorien ansehen, Schiff größer, dann alle 4 bauen
- [x] Feinschliff: Sprechblase 2 Zeilen, Poppschutz, Schiff größer, ZDF-Kartentitel. Alle 4 gebaut: garfield 1.0-7fbe8f88, alf 1.0-58277a1b, achtziger 1.0-0ab64d4c, bimbambino 1.0-dd686912; node --check ok
- [x] Playwright start-alle.js (4 Seiten x 3 Formate): nur gesperrte Fremd-Hosts, keine anderen Meldungen; Wusstest alle mit Titel (44/32/68/18), alle mit Quelle
- [x] LIESMICH.md ergänzt. FERTIG – Bericht an Hauptsitzung.
