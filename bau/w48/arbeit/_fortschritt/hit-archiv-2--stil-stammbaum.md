# hit-archiv-2 / stil-stammbaum
Ziel: arbeit/musik/daten/stile.json (>=70 Stile, Kanten konsistent)
Bauordner: arbeit/musik/_bau_stile/
## Stand
- 1. erledigt: Chart-Korpus kompakt: _bau_stile/lieder_kompakt.json + lieder.txt (id|jahr|land|interpret|titel), 1634 Lieder, kein Genre-Feld -> Abgleich per Titel/Interpret.
- 2. Plan: ~100 Stile in 4 Bausteinen teil1.py..teil4.py (je Liste STILE via basis.S()), bau.py fügt zusammen,
  berechnet weiterentwicklung = Umkehr von wurzeln, gleicht typische_hits mit Charts ab (chart_id, chart_jahr), prüft Kanten, schreibt stile.json.
  Keine Produktnamen in technik (generisch: Drumcomputer, Bass-Synthesizer ...). quellen = Wikipedia-Artikel (de:/en:).
- 3. erledigt: basis.py, teil1.py (26 Stile: ragtime..folk_rock)
- 4. erledigt: teil2.py (25 Stile: rocksteady..post_punk)
## Nächster Schritt
- teil3.py schreiben (two_tone..trip_hop, 25 Stile)
