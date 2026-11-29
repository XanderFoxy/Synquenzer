# Bildwerk – Plan „Kunstwerk auf Knopfdruck“ und „Masken wie in Profi-Programmen“ (Stand 0.7.0, nur Analyse)

Xanders Wunsch in Kurzform: Ein Knopf macht das Bild plastisch, mit Tiefe und klaren Details. Die Wirkung soll sofort deutlich
sein. Die Tonwerte dürfen dabei nie kippen, und die Farben dürfen nicht abdriften. Low-Key und High-Key sollen so aussehen, als
sei das Licht beim Fotografieren so gewesen. Dazu Masken wie in Lightroom: anheben und absenken, kombinieren, eine Toleranz
und das automatische Erkennen der ganzen Haut bzw. des ganzen Körpers.

Messung: `../../bw-test/kunst/kunst-mess.js` (Ergebnis `kunst-mess.json`). Das Testbild ist künstlich (Porträt-Attrappe
1600×1200 mit Rauschen σ ≈ 1,5/255). Gerechnet wurde headless mit Software-GL, die Zeiten gelten also **nicht** fürs iPhone.

## 1. Was es schon gibt

| Wunsch | vorhanden (Datei / Funktion) | Befund |
|---|---|---|
| Abwedeln/Nachbelichten automatisch | `labor.js` Shader `plastik` + `dbKarte` (geführte Filter, 3 Radien), Stile `PLASTIK_STILE`, UI `modi.js licht()` | Den Schritt gibt es erst, wenn ein Stil angetippt ist. Standard 50 %. **Gemessen: Plastisch 50 % → mittlere Änderung 1,5/255, örtlicher Kontrast ×1,10, Feindetail ×1,05.** Das ist zu schwach, um es sofort zu sehen. Malerisch 100 %: ×1,09, aber Feindetail ×0,75 (es glättet). |
| Abwedeln/Nachbelichten von Hand | `malePinsel`, Pinsel-Raster 1024, `grenzeAuf` | gut, bleibt so |
| Tonwert-Schutz | GLSL `grenzeAuf()` (Lichter weich ≤ 0,995, Tiefen nie unter 15 % des Werts), `mitLuma()`/`schutz()` (Farbraum), Export mit Dither (`gl.js dither`), Rechnung in rgba16f | Die Grenze liegt bei 0,995, also praktisch an Weiß. **Bereich +1 EV „überall“: 0,96 % der Fläche werden bis 254 gedrückt.** Die Lichter laufen also ohne Schulter an die Decke. Es gibt kein Ziel aus Zonen oder Histogramm und keine Prüfung danach. Low-Key und High-Key fehlen. Farbton-Abweichung gemessen ≤ 0,4° (gut). |
| Feine Schärfe | `mehrband` (5 Bänder, Rauschschwelle, Halo-Bremse, Hautschutz), `autoSchaerfe`/`schaerfeVorschlag` | Die Vorschläge sind bewusst vorsichtig (Testbild: haare 6, textur 11 → Änderung 0,19/255). **Vorschau 428 px bei 12 MP: von den Bändern fein/haare/textur sind nur 9/16/27 % sichtbar** (`bandSichtbarkeit`). Die Schärfe wirkt also, man sieht sie in der Gesamtansicht nur nicht. `gl.js rendereLupe()` gibt es, es wird aber nirgends benutzt. |
| Masken kombinieren | `auswahl.js kombiniere()` plus/minus/schnitt, `baueMaske`, `auswahlUI` (Plus/Minus/Schnitt, Umkehren, Kante verfeinern, Weichheit) | Das Verknüpfen gibt es. Nach „Fertig“ lässt sich die Maske aber nicht mehr ändern (nur „Neue Auswahl“). Es gibt keine Maskenliste, keine Teile-Liste und keine „Menge“ je Maske. |
| Toleranz | `modi.js bereiche()` (Toleranz, weiche Kante), `magischerBereich(p.toleranz)` | Antippen ohne Modell und das Werkzeug „Farbe“ haben **keinen** Toleranz-Regler (fest ±0,12 L / ±0,05 C / ±18°). Bereiche nach Luminanz oder Farbe als Schnitt-Teil fehlen. |
| Haut / Körper | Werkzeuge Haut/Person/Kleidung/Haare (`maskeAusKlassen`, Modell `klassen` 16 MB, 256×256), `hautMaske()` (Mahalanobis in OKLab, Klassen als Lernmenge) | Haut mit Modell nimmt **alle** Haut im Bild (nicht nach Person getrennt). „Antippen“ auf einen Arm geht an den Interactive Segmenter. Der trifft oft nur einen Teil. Das Modell rechnet mit 256 px, bei Ganzkörperbildern ist ein Arm darin nur 10–20 px breit, die Kante wird grob. |

## 2. Was fehlt, und wie es technisch geht

### A1 Tonwert-Wächter (Grundlage für alles Weitere)
- Eine gemeinsame GLSL-Funktion `toene(l, e, ziel)` in `labor.js KOPF` ersetzt das bloße `grenzeAuf` für plastik, bereich, mehrband und kunst.
  Sie wirkt nur auf die **Änderung** und nur auf die Helligkeit (OKLab-L), sie ist monoton und hat Steigung ≥ 0,3. Damit gibt es nie Tonwertumkehr und keine Abrisse.
  Lichter: Schulter ab 0,86, Grenze 0,985 bzw. das alte Maximum, falls es höher lag. Tiefen: Fuß ab 0,08, Grenze ist das alte p001 des Bildes (`analyse.belichtung.p001`).
- Farbe: L ändern, Farbton fest. Buntheit nur so weit, wie der Farbraum reicht (die Binärsuche `imGamut` aus dem Haar-Shader wiederverwenden). Haut-Farbton bleibt in ±2°.
- Eine Prüfung nach jedem Knopfdruck auf dem Mini-Render (256 px, `pipeline.rendereMini`) misst neue Clip-Pixel (Ziel ≤ 0,05 %), Farbton-Abweichung (≤ 1,5°), Lücken im Histogramm (0) und den Hautton (ΔE00 ≤ 3).
  Wird eine Grenze überschritten, nimmt die App die Stärke automatisch zurück (höchstens 2 Runden). Die Messfunktionen aus `kunst-mess.js` werden dafür ins Modul übernommen.

### A2 Ein-Knopf-Kunstwerk
- Neue Schritt-Art `kunst` in `labor.js`. Es ist **eine** Ebene mit **einem** Stärke-Regler (0–150 %). Gerechnet wird mit den vorhandenen Durchgängen (plastik + mehrband) plus zwei kleinen Ergänzungen:
  1. **Motiv-Karte** (einmal je Bild, Rechen-Worker, 256–512 px). Quellen: Gesichter (BlazeFace läuft schon im Hintergrund) und die Personenmaske, wenn das Modell im Cache liegt (sonst ohne).
     Dazu eine einfache Auffälligkeit (Farb- und Kontrast-Abstand zum Bildmittel, nach Achanta 2009) und eine Mittenbetonung. Daraus wird über geführten Filter eine weiche Karte.
  2. **Licht lenken**: Im Motiv werden die Lichter der Formen abgewedelt, um das Motiv herum und am Rand wird nachbelichtet. Grundlage ist die vorhandene `dbKarte`, gewichtet mit der Motiv-Karte. Die Aufhellung fällt wie bei echtem Licht weich ab (etwa 1/r²), statt als Vignette.
  3. **Details**: Die Bänder kanten und plastizitaet sind in der Vorschau sichtbar und tragen den „Pop“. fein/haare/textur kommen dazu, mit einer Untergrenze im Motiv (Augen, Haare), Hautschutz an und nur dort, wo das Bild scharf ist (Band-Energie/Tiefe). Unschärfe im Hintergrund und Rauschen werden nicht geschärft.
  4. **Farbe**: Mitten etwas satter, Lichter etwas neutraler (der vorhandene `kSatt`-Zweig). Haut ist geschützt.
- **Ziel-Stärke statt fester 50 %**: Auf dem Mini-Render sucht die App in 3 Schritten (Bisektion) die Stärke, bei der der örtliche Kontrast im Motiv ×1,35–1,5 erreicht (heute ×1,10) und im Hintergrund ×1,1.
  Der Tonwert-Wächter (A1) begrenzt dabei. So ist die Wirkung **beim ersten Druck** deutlich zu sehen, egal ob das Bild flau oder schon knackig ist.
- Stile als Chips: Natürlich · Plastisch · Dramatisch · **Low-Key** · **High-Key**.
  - Low-Key: Das Motiv bleibt in seiner Helligkeit (Gesicht etwa Zone V–VI). Hintergrund und Ränder werden über eine glatte, ortsabhängige Kurve (Motiv-Karte + geführter Filter) in Zone I–II abgesenkt. Der Fuß ist weich, die Lichter bleiben.
    Das wirkt wie ein Spot auf dem Motiv und nicht wie ein heruntergezogenes Bild.
  - High-Key: Tiefen und Hintergrund werden mit Schulter in Zone VII–VIII angehoben, der Kontrast im Hintergrund wird gesenkt. Augen, Lippen und Haare behalten ihre dunklen Akzente (Maske aus Gesichtspunkten oder Kontrast). Es entsteht nie reines Weiß.
- Rechenaufwand: Die Karten werden einmal je Bild auf dem Arbeitsbild gerechnet (`ctx.karte`). Ein Regler-Zug kostet nur die letzten Durchgänge (etwa 12–16 Vollbild-Durchgänge in der Vorschau).
  Speicher kommt dazu: Motiv-Karte r8 1024 (≈ 1 MB) und Kunst-Karte rgba16f auf dem Arbeitsbild (≈ 6–12 MB). Das passt unter die 256-MB-Grenze des Textur-Pools.

### A3 Schärfe sichtbar machen (ehrlich)
- Beim Knopfdruck auf Kunstwerk bzw. Auto-Schärfe zeigt die App eine **1:1-Lupe** (`rendereLupe`, bisher ungenutzt). Sie sitzt über dem detailreichsten Motivpunkt (Auge bzw. höchste Band-Energie), hat Vorher/Nachher und steht als Schalter in der Bildleiste.
  So sieht man die feinen Bänder sofort, ohne dass die Vorschau etwas vortäuscht.
- Die Untergrenze der Auto-Schärfe im Motiv (zum Beispiel haare ≥ 30, fein ≥ 20 bei SNR > 8) gilt nur, wo die Rauschschwelle es erlaubt.

### B1 Masken-Liste wie in Profi-Programmen
- Neues Blatt „Masken“ (aus der Bildleiste). Jede Maske ist eine Zeile mit Augen-Symbol, Name, Teilen (Symbol des Werkzeugs und +/−/∩) und Menge.
  Eine Maske lässt sich nach „Fertig“ **wieder öffnen**: Teile hinzufügen, abziehen, schneiden, abschalten oder löschen. Das Datenmodell `MaskenRef.teile[]` kann das schon, `baueMaske` rechnet neu.
- **Anheben/Absenken**: Je Maske gibt es einen Licht-Regler −/+ mit Mitte (Belichtung über den Tonwert-Wächter, also ohne Clipping) und eine „Menge“ 0–200 %, die alle lokalen Werte zugleich skaliert.
  Dazu die Vorlagen Hervorheben (Plastizität + Licht), Zurücktreten (dunkler, weicher, weniger satt) und Kunstwerk nur hier (Schritt `kunst` mit `maske`).

### B2 Toleranz und Bereichsmaske
- Jeder Teil bekommt Feinregler: Antippen ohne Modell und Farbe → **Toleranz** + Glättung. Neue Teile „Luminanzbereich“ (zwei Griffe + Glättung) und „Farbbereich“ (Farbe antippen + Toleranz), meist als ∩ mit der Maske. So funktioniert die Bereichsmaske in Lightroom.
- Die Teile werden live im Rechen-Worker auf dem Führungsbild 1024 gerechnet (entprellt, etwa 100 ms). Während man zieht, liegt die Masken-Überlagerung über dem Bild. Die fertige Maske wird über geführten Filter auf die Arbeitsauflösung gebracht.

### B3 Ganze Haut / ganzer Arm / ganzer Körper auf einen Tipp
- **Einrasten nach Bedeutung**: Ein Tipp prüft zuerst die Klassen-Karte am Punkt. Bei Haut wird die ganze Haut **dieser Person** gewählt: die zusammenhängende Personen-Fläche, die den Punkt enthält, geschnitten mit Körper- und Gesichtshaut.
  Das nimmt den ganzen Arm samt Schatten und Farbabstufungen, weil es nach Bedeutung geht und nicht nach Farbe. Genauso wählt ein Tipp auf Kleidung bzw. Haare die ganze Fläche. Ein zweiter Tipp erweitert zu „ganze Person“.
- **Feinere Kante**: Zuerst rechnet das Modell aufs ganze Bild. Dann rechnet es noch einmal auf den Ausschnitt um die Person (Rand 15 %, wieder 256 px) und führt beides zusammen. Danach kommen geführter Filter bzw. das vorhandene MODNet-Matting für die Haarkante.
  Die Hautfarbe wird zusätzlich über einen Farbton-/Buntheits-Abgleich unabhängig von der Helligkeit (Mahalanobis auf a/b, L breit) innerhalb der Person ergänzt. Damit kommen auch stark beschattete Stellen mit.
- **Mehrere Personen**: Die Personen-Flächen werden nach zusammenhängenden Teilen getrennt und dem nächsten Gesicht zugeordnet. So gibt es Chips „Person 1 / Person 2“.
- **Ehrlich in der App**: Das Klassen-Modell ist für Selfies und Porträts gebaut. Bei Ganzkörper-Fotos, ungewöhnlichen Posen, farbigem Licht oder Handschuhen macht es Fehler. Die App zeigt die Maske deshalb kurz farbig an und bietet ±Pinsel zum Nachbessern.
  Ohne Modell bleibt nur die Auswahl nach Farbe, und das sagt die App auch.
- Speicher: Masken sind Uint8 in Arbeitsauflösung (bei 2048×1536 etwa 3 MB je Teil). Die Raster liegen in IndexedDB (`app.raster.lege`), auf der GPU nur die aktiven Masken (Ziel ≤ 64 MB). Der Teile-Cache bleibt bei 6.
  Zweimal Klassen-Modell (Bild + Ausschnitt): die Zeit auf dem iPhone ist **noch nicht gemessen** (CPU-Delegat wegen des iOS-Fehlers), sie muss beim Bau geprüft werden.

## 3. Reihenfolge

**Bau-Schritt A – Kunstwerk + Tonwert-Schutz + Schärfe** (etwa 1 Sitzung)
1. A1 Tonwert-Wächter (`labor.js` KOPF `toene()`, Prüf-Metrik) und Umstellung von plastik, bereich und mehrband. Der Test muss zeigen: neue Clip-Pixel ≤ 0,05 % (heute Bereich +1 EV: 0,96 % an 254).
2. Motiv-Karte (`wk-rechnen.js`: Auffälligkeit + Gesichter + Personenmaske, falls im Cache) und Schritt `kunst` mit 5 Stilen und Ziel-Stärke (Bisektion auf `rendereMini`).
3. Oberfläche: Kachel „Kunstwerk“ zuerst im Modus Auto und als erster Chip im Modus Licht. „Automatisch“ legt den Schritt **sofort** an, ohne erst einen Stil zu wählen. Dazu die 1:1-Lupe. Die Bedienung sonst bleibt, wie Xander sie festgelegt hat.
4. `kunst-mess.js` wird zur Abnahme. Ziele: örtlicher Kontrast im Motiv ≥ ×1,3, Farbton-Abweichung ≤ 1,5°, Lücken im Histogramm 0. Dazu Playwright bei 428×926, 926×428 und 760×1000.
   `sw.js` SCHALE auf v11 hochzählen, `labor.js`/`modi.js` stehen schon in DATEIEN (eine neue Datei käme in die Liste).

**Bau-Schritt B – Masken wie in Profi-Programmen** (etwa 1 Sitzung)
1. B3 Einrasten nach Bedeutung (Personen-Instanz, Haut/Kleidung/Haare je Person, Ausschnitt-Inferenz, Kante). Es kommt zuerst, weil es Xanders Kernbeispiel ist.
2. B1 Masken-Liste mit Bearbeiten bestehender Masken (Teile ±/∩, an/aus, löschen), Licht −/+ und Menge.
3. B2 Toleranz je Teil, Luminanz- und Farbbereich als Schnitt-Teil, live im Worker.
4. Speichergrenzen prüfen (GPU-Masken ≤ 64 MB), Test mit 3 Masken × 4 Teilen bei 12 MP, Playwright in allen drei Größen.

## 4. Offen / unsicher
- Rechenzeiten auf dem iPhone 12 Pro Max sind nicht gemessen (Klassen-Modell 2×, Bisektion 3 Mini-Renders). Die Zeiten hier stammen aus Software-GL und gelten nicht.
- Die Zielwerte (×1,35–1,5, Clip ≤ 0,05 %, ΔE00 ≤ 3) sind eigene Startwerte. Sie müssen an echten Fotos geprüft werden. Das Testbild ist künstlich.
- „Wie Calvin Hollywood“ ist eine Stilrichtung (kräftiges Abwedeln/Nachbelichten, Plastizität, Detailkontrast). Es werden keine fremden Rezepte übernommen. In der App steht kein Name.
