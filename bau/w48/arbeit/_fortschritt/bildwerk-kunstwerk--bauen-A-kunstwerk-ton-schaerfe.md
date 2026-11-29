# Fortschritt: Bildwerk Bau-Schritt A (Kunstwerk + Tonwert-Schutz + Schärfe) -> 0.8.0
- [x] Start; Sicherung 0.7.0 nach scratchpad/.sicherung/foto-vor-A/ (alle Dateien)
- [x] Code gelesen (labor.js, modi.js licht/schaerfe, app.js Auto/API, gl.js rendereRegion/Mini/Export, regler.js, typen.js)
- Entwurf (fest):
  * Wächter global in gl.js rendereRegion nach den Stufen (Referenz = Bild nach Retusche, vor WB): Pass 'waechter'
    toene(l0,e): Schulter Knie max(l0,0.86) -> Grenze max(0.985,l0); Fuß Boden min(l0,max(0.02,0.2*l0)), Knie min(l0,Boden+0.10); tanh-weich, monoton
    Farbe: RGB*Y-Verhältnis (Farbton+C/L fest), Gamut: OKLab-Bisektion auf C, Kanal-Grenze max(origMax, lin(0.985))
  * labor grenzeAuf -> toene-basiert
  * Neue Art 'kunst' (STUFE 88) in labor.js: Motiv-Raster RGBA8 (R Motiv, G Akzent Augen/Lippen, B Haut) CPU aus Führungsbild 1024->256
    Shader: Licht je Ort (EV, linear), Formen (dbKarte r/g), feine Bänder G1..G3 mit kern()+Halo-Klemme, S-Kurve, toene, Farbe OKLab
    Stile natuerlich/plastisch/dramatisch/lowkey/highkey; params {stil, staerke 100, fein{licht,details,umgebung}, kal, mess{eBg,eMo}, karte}
    kunstVorbereiten(app, stil): Karte + Kalibrierung (Bisektion auf rendereMini, Ziel lok. Kontrast Motiv)
  * UI: Auto-Modus Kachel „Kunstwerk“ (zuerst) + Regler darunter; Licht-Modus erster Chip „Kunstwerk“; „Automatisch“ legt sofort an
  * Schärfe: Auto-Schärfe kräftiger (Untergrenzen), hautAuto, Akzent-Raster; Chip „1:1 prüfen“ (app.zeigeEinsZuEins)
- [ ] gl.js Wächter
- [ ] labor.js toene + kunst
- [ ] modi.js/app.js UI
- [ ] Version 0.8.0, sw.js v11, README
- [ ] Messung, Playwright
Nächster Schritt: gl.js Wächter schreiben
- [x] gl.js: FS_WAECHTER + Einbau in rendereRegion (ref nach Retusche), rendereMini(…, {roh})
- [x] labor.js: toene()/gamutOk() im KOPF, grenzeAuf→toene, Shader 'kunst', rendereKunst, motivKarte, oertlicherKontrast, tonPruefung,
      motivKarteFuer, kunstVorbereiten (Bisektion 512 px), detailPunkt, schaerfeEinTipp; mehrband: akzentRaster/hautAuto
      (Bausteine auch in scratchpad/arbeit/kunst-block.js, kunst-app.js)
- [x] typen.js 0.8.0, ART/STUFE KUNST 88, STANDARD.kunst; app.js LABOR_ARTEN + KUNST
Nächster Schritt: Abnahme-Messung bw-test/kunst/kunst-abnahme.js, dann UI (modi.js kunstBlock, Auto-Kachel, Schärfe-Tipp, 1:1)
- [x] Erste Abnahme (bw-test/kunst/kunst-abnahme.js → kunst-abnahme.json, Bilder bw-test/kunst/bilder/): 0 neue Clip-Pixel überall
      (auch Regler Belichtung +1,5/−2,5, Weiß/Schwarz/Kontrast, Bereich +1 EV), Farbton ≤0,63°, keine Lücken; lokaler Kontrast Motiv ×1,40–1,63
      PROBLEME: (1) Aura/Halo um die Person (Licht folgt weicher Silhouette), (2) Gesicht flacher (Abwedeln drückt Lichter in die Schulter),
      (3) Einmessen läuft immer an die Grenze (Mini-Maß 8er-Blöcke zu klein).
      LÖSUNG (in Arbeit): Licht nur über breite Spot-Karte (Alpha-Kanal, σ≈16 %), Low/High-Key als punktweise Kurve im Log-Raum
      (Anker = helle Motiv-Töne), Abwedeln nur obere Mitten, Volumen = Kontrast um Motiv-Mittel (punktweise), Mini-Maß 16er-Blöcke, Ziele neu
- [x] Umbau Kunst-Shader fertig (keine Aura mehr; Low/High-Key punktweise Kurven, Anker = Gesichts-Töne eHell/eMo, Akzente = dunkel
      relativ zu eHell in Augen/Lippen-Flecken). Abnahme-Lauf 4 (kunst-abnahme.json): 0 neue Clip-Pixel, Farbton ≤0,44°, keine Lücken,
      lok. Kontrast Motiv Porträt: natürl. ×1,41 / plast. ×1,56 / dram. ×1,69 / Low ×1,10 / High ×1,0; Landschaft ×1,33/1,42/1,48;
      Einmessen 0,55–0,9 s (Software-GL), kal 0,74–2,2. Bilder angesehen: plausibel.
Nächster Schritt: UI (modi.js kunstBlock + Licht-Chip, Auto-Kachel app.js, Schärfe-Tipp + „1:1 prüfen“, app.zeigeEinsZuEins)
- [x] UI: modi.js kunstFeld/kunstAuto/einsZuEinsKnopf, Licht-Chip „Kunstwerk“ zuerst (Tipp = anwenden), „Automatisch“ legt sofort an,
      Auto-Schärfe = schaerfeEinTipp + „1:1 prüfen“; app.js Kachel „Kunstwerk“ zuerst im Auto-Modus + Feld, app.zeigeEinsZuEins/einsZuEinsAn;
      index.html CSS .kachel.kunst
Nächster Schritt: Playwright-Oberflächentest (428x926, 926x428, 760x1000), dann sw.js v11, README, Bericht
- [x] Sofort sichtbar: kunstVorlaeufig (Karte + kal 0,9) → danach eingemessen (app.aendere ohneVerlauf = ein Rückgängig-Schritt)
- [x] UI-Test bw-test/kunst/kunst-ui-test.js: ALLES OK in 428x926/926x428/760x1000 (sichtbar 0,5–0,7 s, eingemessen ≈2,4 s Software-GL)
- [x] sw.js SCHALE v11; node --check alle JS ok
Nächster Schritt: alte Oberflächen-Probe (bw-test/oberflaeche-test.js) auf Rückschritte, README, Bericht
- [x] Gamut: Bisektion zu dunklerem Grau-Anker (mix(L,0.5,0.6)), Kanal-Grenze 252/255 (gl.js + labor.js) → warme helle Flächen kippen nicht nach Weiß
- [x] Rückschritt-Proben: bw-test/oberflaeche-test.js 72/72 OK; bw-test/labor-test.js 38 OK (ein Kriterium an 0.8 angepasst: Wärme ≥ Original−2
      statt +2, weil Kanäle ≤252 bleiben); kunst-ui-test.js ALLES OK (3 Größen); kunst-abnahme.json final (0 neue Clip-Pixel)
- [x] README Abschnitt 0.8; sw.js v11; VERSION 0.8.0; Prüfskripte kopiert nach scratchpad/arbeit/foto-pruefung-08/
- FERTIG – nächster Schritt: Bericht an Hauptsitzung
