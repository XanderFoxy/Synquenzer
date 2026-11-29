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
## Update (Messung)
- [x] Messskript: scratchpad/bw-test/plan10/mess-10.js (+ zeige.py zum Auflisten). Probe-Lauf klein (1200×1600) → plan10/mess-10-klein.json
  Erste Befunde (klein): Wächter ist KUMULATIV (Regler +1,8 = 4× Maske +0,45: identische Werte), aber nur weich:
  +3 EV: Clip neu 0, aber Umkehr 117 ‰, Form ×0,56, Lichter-Zeichnung 0,56, p99 nur 234 (grau-weiß); +5 EV: Form ×0,16, Umkehr 206 ‰.
  Vorschlag „auto-ton“ 2×/3×/5× getippt: Farbton-Drift 26°/56°/76° (WB-Gewinne stapeln). Auto-Ton 1× auf Porträt: Haut-Chroma −90 % (prüfen!).
  Kunst Plastisch: dY 11, Form ×1,30, lok8 ×1,33, Akutanz ×1,49, Haut-Chroma +8 % (satter statt entsättigt), Trennung Motiv/Umgebung −5,9 → −4,8 (kaum Licht-Lenkung).
  Ref-Skizze D&B: Trennung → +20,7, lok32 ×1,58, Detail ×1,7, Haut −30 %.
  Schärfe 1 Tipp (Vorschau): fein ×1,06–1,10, dY 0,5 → unsichtbar; USM in Vorschau-Pixeln: fein ×1,47–1,57.
- [ ] 12-MP-Lauf läuft im Hintergrund → plan10/mess-10.json, lauf.log
- [x] Recherche (kurz): Curves-D&B mit Füllmethode Luminanz, Makro/Mikro-D&B, Frequenztrennung (fstoppers/slrlounge/creativelive/adobe);
  großradiger USM 30–100 px / 5–20 % (Wikipedia Unsharp masking); Lightroom-Masken Personen: Gesichtshaut, Körperhaut, Brauen,
  Augenweiß, Lippen, Zähne, Haare, Kleidung + Motiv/Himmel/Hintergrund/Objekte (helpx.adobe.com mask-with-ai).
  „Freaky Details“-Ablauf per Suche NICHT belegt → nur als Mathematik beschreiben (kantenerhaltende Basis/Detail-Zerlegung:
  Durand&Dorsey 2002, Farbman 2008, Paris 2011 Local Laplacian, Aubry 2014, He 2010 Guided Filter, Chen 2016 Bilateral Guided Upsampling).
- [x] 12-MP-Lauf: portraet, ganzkoerper, gegenlicht fertig (je ~45 s) → plan10/mess-10.json; Bilder plan10/bilder/
  Porträt 12 MP: Schärfe 1 Tipp Vorschau dY 0,19, fein ×1,04, Akutanz ×1,13; 1:1 fein ×1,03 lok8 ×1,21; USM Vorschau fein ×1,52 Haar ×1,67.
  Kunst Plastisch: Form ×1,31, lok8 ×1,27, fein ×1,06 (12 MP!), Akutanz ×1,41, Trennung −6,0→−5,0, Haut-Chroma +7,9 %.
  Belichtung: +1 Umk 8 ‰ Lz 0,80 · +2 Umk 77 ‰ p99 234 · +3 Form ×0,57 Umk 182 ‰ · +5 Form ×0,16 Umk 290 ‰; clip neu immer 0.
  p99 klebt bei 234: Ursache gl.js FS_WAECHTER Farbraum-Teil zieht helle bunte Pixel zum dunkleren Grau-Anker (a0 = mix(L,0.5,0.6)) → Umkehr.
- [x] NEBENBEFUND (wichtig): Auto-Ton auf Porträt: „Licht etwa 3800 K, ΔE 14“, Sicherheit 0,9 → Haut grau-weiß (231,184,154 → 232,233,233),
  Hintergrund stark blau. Bild: plan10/bilder/portraet-autoton-x1.png. Skript plan10/autoton-check.js. 2× getippt: (227,248,248).
- [x] 12-MP-Lauf fertig, alle 4 Szenen (je 42–47 s), plan10/mess-10.json. Kernwerte (Vorschau 1284):
  Kunst Plastisch: dY 9–15, Form ×1,22–1,48, Trennung Motiv−Umgebung Δ −6,3…+3,4 (Ref-Skizze +13…+31), fein ×0,98–1,06, Haar ×0,76–1,14, Akutanz ×1,16–1,50, Haut-Chroma +8…+17 %.
  Licht „Automatisch“ (Plastik 50 %): dY 1,5–2,2 = unsichtbar.
  Schärfe 1 Tipp: dY 0,15–0,59, fein ×0,98–1,04, Akutanz ×1,04–1,20; 1:1 fein ×0,99–1,03; USM-Vorschau fein ×1,31–1,53, Akutanz ×1,16–1,49.
  Belichtung: kumulativ bestätigt (4 Szenen identisch); +1 EV Lichter-Zeichnung 0,42–0,80; +2 Umk 7–77 ‰; +5 Form ×0,15–0,49; clip neu immer 0; p99 klebt 233–252.
  Vorschlag auto-ton 2×: Farbton +26/137/2/41°; Auto-Ton 1×: Haut −90 % (Porträt), −53 % (Ganzkörper).
- [x] Face-Swap: personen.js/hoch.js = nur „Gesicht auffrischen“ mit Fotos DERSELBEN Person (SFace-Prüfung), kein Tausch fremder Gesichter (Regel).
- [ ] PLAN-1-0.md schreiben (nächster Schritt)
- [x] Tabellen aus mess-10.json: plan10/tabellen.md (fertig formatiert für den Plan)
- [ ] Läuft: plan10/grenze-10.js (EV-Reihe ±0,25…3) gegen Original → grenze-10.json und gegen Kopie mit Anker-Fix
  (plan10/exp-anker/foto/gl.js: a0 = vec3(q.x,0,0) statt mix(q.x,0.5,0.6)) → grenze-10-anker.json. Logs grenze*.log
- [ ] Danach PLAN-1-0.md in arbeit/foto/ schreiben (Gerüst wird parallel geschrieben)
- [x] Grenz-Reihe fertig: plan10/grenze-10.json (heute), grenze-10-anker.json (Anker-Fix), Tabelle plan10/grenze-tabelle.md
  Anker-Fix (a0 = gleiche Helligkeit) senkt Umkehr: Porträt +2 EV 77→1,6 ‰, +3 EV 182→4 ‰; Landschaft +2 67→0,15 ‰; Ganzkörper +1 Lichter-Zeichnung 0,42→1,08; p99 erreicht 246–253 statt grau bei 234.
  Grenze (Lz≥0,75, Umkehr≤3‰, neu≥245 ≤1 %; ab: Tz≥0,6, neu≤10 ≤1 %): Porträt +0,5…0,75/−1,5; Ganzkörper +0,5…0,75/−1,5; Gegenlicht 0/−1,5; Landschaft +0,5/−1,5.
- [x] Vorschau-Weichheit: plan10/verkleinern-10.js/.json: App-Vorschau Kanten 9–15 % weicher als Lanczos-3 aus 12 MP, 4–6 % weicher als Kasten aus 12 MP (liest Arbeitsbild 2048 → doppelt verkleinert).
- [x] PLAN-1-0.md geschrieben: arbeit/foto/PLAN-1-0.md (Befunde 1.1–1.6, Recherche, Bausteine A–E, Reihenfolge, Offen)
## FERTIG – nur noch Bericht (8 Zeilen) an die Hauptsitzung
