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
