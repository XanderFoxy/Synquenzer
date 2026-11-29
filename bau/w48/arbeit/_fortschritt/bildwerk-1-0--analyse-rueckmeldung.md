# Bildwerk 1.0 – Analyse Rückmeldung (Dodge&Burn, Belichtungsgrenze, Schärfe, UX)
Start: 2026-11-29
## Stand
- [x] Code gelesen. Befunde aus dem Code (noch ohne Messung):
  - Belichtung: regler.js FS ev = reine Verstärkung (p.rgb*g), Regler bis ±5 EV; Masken ±3 EV × Menge 200 % = ±6 EV.
    Einziger Schutz: gl.js FS_WAECHTER am Ende (kumulativ gegen ref = Bild nach Retusche) – aber nur WEICHE Schulter
    (ab 0,86 → nie über 0,985) und Fuß (nie < 20 % von l0). Kein Stopp, keine Meldung → Lichter werden zusammengedrückt (gleißend, flach).
  - app.js vorschlagAnwenden() schiebt bei jedem Tipp die Schritte NEU an (stapelt: Auto-Ton, „Gesicht aufhellen“ …).
    Masken-Vorlagen ersetzen (stapeln nicht); mehrere Masken übereinander stapeln.
  - Alte Messung pruef-abnahme.json: Belichtung +2 → Umkehr 4–65 ‰, lokaler Kontrast Umgebung ×0,70 (ganzkoerper) – Clip-Zähler aber 0.
  - Kunstwerk Plastisch (Standard): ev [0.35,0.45,0.35], Haut stark geschont (1-0.8..0.9·Hs), Farbe Mitten SATTER (Gegenteil vom Hollywood-Look), Ziel lok. Kontrast ×1,2.
  - Schärfe ein Tipp: Bänder in Quellpixeln (fein 0,7 / haare 1,5 px) → bei 12 MP in Vorschau 9–27 % sichtbar; Vorschau liest Arbeitsbild per Kastenfilter (weich).
  - UX: 11 Modi unten, Doppelungen (Licht/Kunstwerk/Masken, Bereiche/Masken-Farbe, Hintergrund/Masken, Haare/Masken).
- [ ] Messskript bauen: scratchpad/bw-test/plan10/mess-10.js (nutzt pruef10/szenen.js + messen.js, 12-MP-Szenen k=2.52, rendereMini 1284)
- [ ] Messungen (1) Kunstwerk, (2) Belichtung mehrfach, (3) Schärfe
- [ ] Recherche D&B / UX
- [ ] PLAN-1-0.md schreiben
## Nächster Schritt
Messskript schreiben + laufen lassen
