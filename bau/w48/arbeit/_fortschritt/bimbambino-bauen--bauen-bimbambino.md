# Fortschritt: Bim Bam Bino Fanseite bauen
Arbeitsordner: scratchpad/arbeit/fanseiten/
## Erledigt
- Schritt 0: Baukasten gelesen (LIESMICH, baue.py, normalisiere.py, fs_hilfe.py, kern.js, adapter_alf/achtziger, themen, zeichne.py), Daten daten/bimbambino.json komplett gesichtet.
## Plan
1. kern.js/kern.css generisch erweitern: karte.details (dl), '#'-Links intern, Block 'liste' (Suche+Filter, 200 Titel), Block 'programm' (Sendeplan-Raster), Block 'motiv' (eigene SVG).
2. normalisiere.py: Hook adapter.auslassen(pfad,text) für bewusst weggelassene Bau-Notizen (Xander-Erwähnung, Markenhinweis, Tele-5-Logo, Video-Bauhinweis, Stil-Notizen, kurze vertrauen-Schlüssel, YYYY-MM).
3. bau-werkzeug/adapter_bimbambino.py (Bereiche: steckbrief, zeitleiste, macher, sendeplatz, serien, alle, weisstdu, kurioses, videos, quellen).
4. themen/bimbambino.json (hell, Primärfarben) + zeichne.py bimbambino() (Fernseher mit Antenne, Glaskuppel-Schiff). Schrift: Fredoka selbst gehostet wenn ladbar, sonst ui-rounded.
5. baue.py reihe + bimbambino; Neubau aller 4; node --check; Playwright 3 Formate.
## Nächster Schritt
Schritt 1 (kern erweitern).
## Stand 2 (Schritt 1+2 erledigt)
- Sicherungen der Originale: scratchpad/arbeit/fanseiten-sicherung/*.vorher
- kern.js gepatcht via fanseiten-sicherung/patch_kern_js.py (details, knopf, #-Links intern, Blöcke liste/programm/motiv, Suche, Filter)
- kern.css: Stile Liste/Programm/Motiv angehängt
- normalisiere.py + baue.py gepatcht via fanseiten-sicherung/patch_bau.py (auslassen-Hook, Thema-dateien, vorladen, reihe+bimbambino)
- Schrift: themen/bimbambino-fredoka.woff2 (29,7 KB, OFL) + themen/bimbambino-OFL.txt
- Nächster Schritt: adapter_bimbambino.py schreiben
## Stand 3
- Bilder-Info für 3 Fotos ergänzt (bilder-info.json, Original gesichert), Skript fanseiten-sicherung/bilder_info_bino.py (de.wikipedia-API; commons.wikimedia.org gesperrt)
- zeichne.py um bimbambino() erweitert (Baustein fanseiten-sicherung/zeichne_bimbambino.py) -> themen/bimbambino-buehne.svg, -icon.svg, -motiv.svg
- themen/bimbambino.json geschrieben (hell, Primärfarben, Fredoka selbst gehostet, Fernseher-Rahmen-CSS)
- Nächster Schritt: bau-werkzeug/adapter_bimbambino.py
## Stand 4
- adapter_bimbambino.py fertig, normalisiere: FEHLT 0; Marken/Bau-Notizen umgeschrieben (T()-Funktion), Xander-Hinweis weggelassen
- Bau bimbambino/: Fassung 1.0-a898bded, 10 Bereiche, 116 Einträge, 68 Quellen, 3 Fotos, 308 KB; node --check ok
- pruefe.js erweitert (patch_pruefe.py): Liste Tele5/Kabel1-Filter, Listensuche Bobobobs, Serienfilter, Erinnerungs-Link
- Nächster Schritt: Sichtprüfung (Screenshots) + pruefe.js laufen lassen, dann alle 4 neu bauen
## Stand 5
- Sichtprüfung ok (Start, Sendeplan, Weißt du noch, Liste, Serien); Fixes: Kachel-Deko aus, Untertitel ohne Umbruch, Sender als Chip, http-Quelle über Internet-Archiv, Markenname-Karte nicht als Wusstest
- ACHTUNG: Anderer Arbeitsschritt hat parallel baue.py (KURZ = pages.dev-Kurzlinks für Geschwister, inkl. bim-bam-bino.pages.dev) und adapter_achtziger.py geändert – nicht zurückdrehen.
- LIESMICH ergänzt. Alle 4 neu gebaut: bimbambino 1.0-27c6de85 (307 KB). node --check alle ok.
- Nächster Schritt: pruefe.js für alle 4 laufen lassen, Bericht.
## FERTIG (Stand 6)
- pruefe.js alle 4 Seiten x 3 Formate: nur noch Fehler = Geschwister-Icons von *.pages.dev nicht ladbar (Sandbox; KURZ-Links stammen aus parallelem Schritt). Sonst ok: keine JS-Fehler, kein Querscrollen, Tippflächen >=44, Suche Bobobobs 6 Treffer, Liste 188/Tele5 61/Kabel1 139, Serienfilter, Offline.
- Bericht abgegeben.
