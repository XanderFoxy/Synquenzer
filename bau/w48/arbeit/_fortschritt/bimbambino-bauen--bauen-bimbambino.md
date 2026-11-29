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
