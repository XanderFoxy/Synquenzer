# Fortschritt: Koran arabisch – Daten + Plan
Arbeitsordner: religion/v2/arabisch/ (quellen/, app/, werkzeug/, pruef/)

## Erledigt
- Netz: cdn.jsdelivr.net 403 (gesperrt), tanzil.net gesperrt, api.github.com/repos gesperrt; git clone von github.com GEHT, raw.githubusercontent.com GEHT, npm-Registry geht.
- Quellen geklont nach quellen/git/ (blob:none):
  - iptvchecker_content-tanzil: tanzil-uthmani-1.1.txt (6236 Zeilen + Original-Hinweisblock, sha256 ac0724796cbb..., SOURCE.json sagt geprüft gegen tanzil.net/pub/download/index.php?quranType=uthmani&outType=txt am 2026-10-08)
  - RASHADSAMIR20_quran-data: arabic/quran-uthmani.zip (sqlite) -> quellen/rashad/ ; Text 6236 Verse IDENTISCH mit txt 1.1 (0 Unterschiede) => zwei unabhängige Spiegel stimmen überein
  - myquranapp_quran-data: quran-uthmani.xml (Version 1.0.2, 309 Verse anders = alte Fassung) + quran-data.xml (Blob ef53c5df... identisch in 3 Repos: myquranapp, ieasybooks/quran-detect-rs, brainheart/quran-contabulate)
- werkzeug/vergleich_quellen.py, Ergebnis pruef/vergleich_quellen.txt
- Befund: Tanzil-Uthmani 1.1 (Standard-Download) OHNE Pausenzeichen (keine U+06D6-06DB), ohne ۞ und ۩.

## Nächster Schritt
- Quelle MIT Pausenzeichen suchen (khaledhosny/quran-data geprüft?), sonst ohne + ehrlich sagen
- quran-data.xml auswerten (Juz, Hizb-Viertel, Seiten, Sajda)

## Recherche Seitenzählung (Stand 02:25)
- quran-data.xml: auch RASHADSAMIR20 identisch (nur CRLF) => 4 Spiegel gleich, sha256 8867c1d8...
- Ägypten: Shamarly-Ausgabe (seit 1975) üblich 522 Seiten à 15 Zeilen (Sekundärquelle Blog no-stan.blogspot.com/2024/10/522.html); Medina 604. Keine freie Zuordnung gefunden -> nur Medina-Seiten, ehrlich sagen.
- khaledhosny/quran-data: keine Lizenz, "nicht formell geprüft" -> NICHT verwenden.
- tanzil.net per WebFetch nicht erreichbar.

## Entscheidung (02:30)
- Text: Tanzil Uthmani 1.1 OHNE Pausenzeichen (nur diese Fassung verbatim erreichbar; 2 Spiegel identisch). Mit Pausenzeichen: später von tanzil.net laden (marks=true), Werkzeug nimmt dieselbe Datei-Form.
- Kopien: quellen/tanzil/quran-uthmani-1.1.txt, quran-data.xml, SHA256SUMS, HERKUNFT-commits.txt, SOURCE-spiegel.json
- Nächster Schritt: werkzeug/bau_arabisch.py (Basmala wie Tanzil-XML getrennt, Abgleich mit basis/koran-ar.json, app/u/NNN.json + app/meta.json + app/orient.js)

## Baustein 1 fertig (02:40): werkzeug/bau_arabisch.py läuft, FEHLER 0
- app/u/001..114.json (Uthmani 1.1, Basmala als Feld bas; 95/97 mit Schadda-Form „بِّسْمِ“ unverändert), app/meta.json, app/lizenz-tanzil.txt, pruef/bau-bericht.json
- Rückprüfung Zeichen für Zeichen = Original; Abgleich mit basis/koran-ar.json: 6236/6236 gleiche Versgrenzen (Gerüst 6233 gleich, 3 nur Schreibweise z. B. 72:16 ألّو/أن لو)
- Größen: Suren gz gesamt 365 KB (Sure 2: 21,1 KB gz, Sure 112: 0,4 KB), meta.json 27,3 KB roh / 9,4 KB gz; je Juz gz 9-11 KB (Summe 308 KB)
- Stichproben Juz/Hizb/Seite stimmen (2:142 J2 H3 S22, 2:255 J3 H5 S42, 18:1 J15 H30 S293, 36:1 S440, 67:1 S562, 78:1 S582)
## Nächster Schritt: app/orient.js (Sprung-Parser, Lage je Vers, arab. Ziffern) + node-Test; dann Schrift-Test Playwright

## Baustein 2 fertig (02:50): app/orient.js + werkzeug/test-orient.cjs, 59/59 bestanden
- deute(): ٢:٢٥٥ / 2:255 / #2:255 / #/s/2/255 / البقرة ٢٥٥ / سورة البقرة آية ٢٥٥ / Baqara 255 / جزء ٣ / حزب ٥ / ربع 240 / صفحة ٤٢ / ص ٤٢ (=Seite; „سورة ص ٢٤“=Sure 38) / Fehler ehrlich
- Befund: Seite 604 beginnt 112:1, Seite 440 beginnt 35:45 (Ende Fāṭir), Ḥizb 60 = 87:1, letztes Viertel 100:9
## Nächster Schritt: Schrift-Test (Amiri Quran woff2 laden, Playwright-Bild 428x926 + 926x428 ansehen)

## Baustein 3 fertig (02:58): Schrift-Test
- pruef/schrift/bau-test.cjs -> test.html, probe-*.png, schirm-*.png (428x926, 926x428, 760x1000): Amiri Quran geladen, keine Konsolenfehler, keine Querverschiebung; Vokale, ۥ ۦ ٰ ۢ ۜ ۣ ۨ ۪ ۫ ۬ ۭ, ۝+Ziffer, ۞, ۩ sauber. ۝ ohne Webfont = Kästchen -> nur mit Amiri Quran nutzen.
- Amiri Quran arabic-Teilmenge woff2 = 45,7 KB (fonts.gstatic.com v19) -> app/schrift/ + OFL.txt
## Nächster Schritt: PLAN-ARABISCH.md schreiben, dann Abschlussbericht
- 03:02 bau_arabisch.py erkennt ۞/۩ im Text (meta.text.rub_zeichen_im_text / sajda_zeichen_im_text, heute 0). Sure 55: App mk, Tanzil md (nur Hinweis im Plan).

## Baustein 4 fertig (03:10): PLAN-ARABISCH.md geschrieben; orient.js kann „جزء عم/تبارك/قد سمع/الم“, Test 65/65
## Nächster Schritt: Abschluss-Check (node --check, Bau FEHLER 0), sichern, Kurzbericht per SubagentHandback

## FERTIG (03:12): Bericht per SubagentHandback übergeben. App unter arbeit/koran NICHT angefasst.
