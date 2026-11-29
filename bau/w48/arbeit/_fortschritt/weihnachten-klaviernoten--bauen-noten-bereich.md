# Fortschritt: weihnachten-klaviernoten / bauen-noten-bereich
Start: 2026-11-29. Arbeitsordner: scratchpad/arbeit/weihnachten-app/ (Stand wz-3)
## Erledigt
- (noch nichts) Fortschrittsdatei angelegt
## Nächster Schritt
- app.js, bereiche.js, index.html, sw.js lesen; Struktur verstehen
- [05:30] App gelesen: bereiche.js = cat _bau/b-teile/0*.js (bereiche-bauen.sh), Lieder in 03-lieder.js; app.js VERSION '3'; sw.js wz-3 (KERN/REST).
- Plan: Segment „Klaviernoten“ unter Lieder (#lieder/noten, #lieder/noten/original, #lieder/noten/frei/<id>, #lieder/noten/original/<id>);
  eigene Dateien noten.js + noten.css (lazy aus bereiche.js), Daten daten/noten-frei.json + daten/noten-original.json (gebaut von _bau/noten-daten-bauen.py);
  eigene SVG-Notendarstellung (2 Systeme, Balken, Bindebögen, Text) + Klavier-Player (Lookahead, Tempo, Hände, Antippen=ab Takt).
