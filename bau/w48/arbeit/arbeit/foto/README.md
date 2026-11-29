# Bildwerk – Foto-Bearbeitung auf dem Gerät

Web-App für das iPhone (Safari): <https://xanderfoxy.github.io/Synquenzer/foto/>

- Alles läuft auf dem Gerät. Es werden keine Bilder hochgeladen und es gibt keinen Server.
- Die Bild-Kette läuft auf WebGL2. Die Vorschau hat Bildschirmgröße, beim Sichern wird in voller Auflösung in Kacheln gerechnet.
- Schwere Rechnungen (Analyse, Masken, Füllen, Hochskalieren) laufen in Workern.
- Die KI-Modelle werden erst bei Bedarf vom CDN geladen. Die App zeigt dabei den Fortschritt und die Größe samt Laufzeit. Danach liegen die Modelle im Cache Storage und gehen auch offline.
- Jede KI-Funktion hat einen einfacheren Weg ohne Modell („Ohne Modell“).
- Gespeicherte Personen für „Gesicht auffrischen“ (Name, Referenzfotos, Merkmals-Vektoren) liegen nur auf dem Gerät (IndexedDB) und lassen sich mit „Alle löschen“ entfernen. Die Nutzungsprotokolle der Bild-Laufzeit (MediaPipe) werden gesperrt; außer den Modell-Downloads geht nichts ins Netz.

## Licht formen, harte Tonwert-Grenze, Schärfe sofort sichtbar (1.0.0-a)

Schritt A aus `PLAN-1-0.md`. Gemessen an vier selbst gezeichneten 12-MP-Testbildern (Porträt, Ganzkörper, Gegenlicht, Landschaft) in der Handy-Vorschau (lange Kante 1284 px). Skripte: `bw-test/a10/` (`mess-a.js`, `grenze-a.js`, `ui-a.js`). Keine fremden Fotos. Die Zielwerte sind eigene Startwerte und müssen an echten Fotos bestätigt werden.

- **Licht formen** (neuer Knopf ganz oben im Modus Auto, eigene Schritt-Art `lichtform`): Abwedeln und Nachbelichten auf einen Tipp, drei Stile (Natürlich, Plastisch, Dramatisch) und ein Stärke-Regler (0–150 %). Das Kunstwerk bleibt unverändert daneben.
  - Licht: Gesicht/Haut auf, Umgebung und Ränder weich zurück. Ohne Personen-Modell kennt die App den Körper nicht genau. Deshalb hellt sie dann nur das Gesicht auf (eine hautfarbene Wand neben dem Körper würde sonst mitleuchten) und belichtet die Umgebung über einen breiten, weichen Lichtfleck nach. Mit Modell folgt das Licht der Personenmaske, kantengeführt.
  - Formen und Details: kantenerhaltende Basen (geführte Filter) im Bildmaßstab (0,35 %, 1,2 % und 4 % der kurzen Seite). So sieht man die Wirkung in der Vorschau und im Export gleich. Große Ausschläge an harten Kanten sind gekappt, und die Bänder bleiben im Min/Max eines Fensters in Struktur-Größe. Das verhindert helle Säume neben großen Flächen. Dazu kommt eine Tonwert-Spreizung um die Bildmitte, aber nur so weit, wie bis Weiß/Schwarz Platz ist.
  - Haut: Details geschont, etwas entsättigt; Haare und Stoff gelten nicht als Haut.
  - Einmessen beim Tipp: örtlicher Kontrast im Motiv auf das Ziel des Stils, dann dieselbe Prüfung wie die harte Grenze. Der erste Tipp bleibt damit in voller Stärke.
  - Gemessen (Plastisch, örtlicher Kontrast 32 px im Motiv): Porträt ×1,47, Ganzkörper ×1,50, Landschaft ×1,46, Gegenlicht ×1,07. Neu geclippt 0, Tonwert-Umkehr ≤ 1,5 ‰, Haut-Feindetail ×1,10–1,25, Haut-Buntheit −17…−38 %.
- **Harte Tonwert-Grenze** (`grenze.js`, rein und in Node testbar): Nach jeder Änderung rechnet die App ein Probebild der ganzen Kette (256 px) und vergleicht es mit dem Bild ohne Licht-Schritte.
  - Geprüft wird auf neue Clip-Pixel, neue gleißende bzw. abgesoffene Fläche, Zeichnung in Lichtern und Tiefen und Tonwert-Umkehr. Bei einer Verletzung nimmt die App die letzte Änderung per Halbierung zurück und sagt „Grenze erreicht“. Die Statuszeile stößt dabei kurz an.
  - Beim Ziehen von Belichtung, Kontrast, Lichter, Tiefen, Weiß und Schwarz sucht die App vorab den erlaubten Bereich. Der Regler bleibt dann am Rand stehen, die Zeile zeigt eine Markierung, und die Statuszeile zeigt den echten Wert.
  - Reine Farb- und Effekt-Regler lösen keine Prüfung aus. Bei der Schärfe wird nur auf Clipping geprüft.
  - Messung: 10 × Belichtung plus über die Reglerzeile stoppt bei +0,63 bis +0,95 EV. Im Gegenlicht bleibt es bei 0, weil der Himmel schon an der Grenze liegt. 10 × minus stoppt bei −1,61 bis −1,77 EV. In allen vier Szenen gibt es 0 neue Clip-Pixel und 0 ‰ Umkehr (vorher bis 290 ‰).
  - Im Tonwert-Wächter (`gl.js`) zieht der Farbraum-Teil jetzt zu einem Grau gleicher Helligkeit statt zu einem dunkleren.
  - Vorschläge im Modus Auto sind Schalter: Ein zweiter Tipp nimmt einen Vorschlag zurück, nichts wird doppelt angehängt.
- **Schärfe sofort sichtbar**:
  - Zwei neue Stufen im Bildmaßstab, „Struktur“ (0,08 %) und „Kontur“ (0,33 % der kurzen Seite), stehen oben in „Schärfe“. Auto-Schärfe setzt sie kräftig (70/60).
  - Jede Stufe geht höchstens 60 % des Wegs bis zum örtlichen Min/Max. Kanten werden dadurch steiler, ohne Saum, und Nachbarpixel tauschen nicht die Reihenfolge.
  - Beim Schärfen erscheint von selbst eine runde 1:1-Lupe auf dem Auge (links vorher, rechts nachher). Sie blendet über opacity/transform ein und schließt nach 4 s oder per Tipp.
  - Vorschau-Kantensteilheit: Porträt ×1,21, Ganzkörper ×1,23, Landschaft ×1,31 (vorher ×1,13/×1,12/×1,20), Gegenlicht ×0,96. Haare: Porträt ×1,30. 1:1 örtlicher Kontrast ×1,17–1,31, Überschwinger 0,2–0,7 % (Gegenlicht 2,7 %).
- **Offen**:
  - Gegenlicht: Licht formen bleibt schwach, und die globale Belichtung hält sofort an. Gebraucht wird „Motiv aufhellen“ als Vorschlag beim Halt.
  - Ganzkörper: Der breite Lichtfleck wirkt um die Person wie ein Spot (aura +8).
  - Dunkles Haar wird bei Licht formen in Ganzkörper/Gegenlicht etwas weicher (×0,83–0,92).
  - Das Probebild der Grenze unterschätzt sehr feine Lichter-Zeichnung: Licht formen + Belichtung am Anschlag ergibt in der Vorschau 0,67–0,72 statt ≥ 0,75. Clipping und Umkehr bleiben dabei 0.
  - Die Schärfe-Zielwerte aus dem Plan (×1,35) sind nicht ganz erreicht.
  - Die Vorschau ist noch nicht schärfer verkleinert (C2).
  - Alle Zeiten sind auf dem iPhone nicht gemessen.

## Dateien

`index.html`, die ES-Module (`app.js`, `gl.js`, `regler.js`, `looks.js`, `analyse.js`, `auswahl.js`, `entfernen.js`, `hoch.js`, `batch.js`, `zuschnitt.js`, `modelle.js`, `personen.js`, `labor.js`, `modi.js`, `masken.js`, `maskenui.js`, `grenze.js`, `typen.js`, `rpc.js`), die Worker `wk-rechnen.js` und `wk-ki.js` sowie `sw.js` (Service Worker für den Offline-Betrieb). Es gibt keinen Build-Schritt. `labor.js` wird erst geladen, wenn ein Dokument Labor-Schritte hat oder die Oberfläche `app.labor()` ruft. `modi.js` (Oberfläche der Modi Licht, Schärfe, Bereiche, Haare, Hintergrund) lädt erst, wenn einer dieser Modi geöffnet wird. `masken.js` (Masken rechnen, rein, im Rechen-Worker) und `maskenui.js` (Oberfläche „Masken“) laden erst mit dem Modus „Masken“ bzw. wenn eine Maske neu gebaut werden muss.

## Modelle und Lizenzen

Die Modelle liegen nicht im Repo. Sie werden mit fester Revision von den Original-Quellen geladen.

| Funktion | Modell | Lizenz |
|---|---|---|
| Gesichtspunkte, Gesichter finden, Haut/Haare/Kleidung, Haare fein, Antippen | MediaPipe Face Landmarker, BlazeFace, Selfie Multiclass, Hair Segmenter, Interactive Segmenter, Magic Touch | Apache-2.0 |
| Feine Kanten (Haarspitzen) | MODNet (quantisiert) | Apache-2.0 |
| Tiefe im Bild | Depth Anything V2 Small | Apache-2.0 (nur Small) |
| Füllen | MI-GAN | MIT |
| Füllen, hohe Qualität (optional, groß) | LaMa | Apache-2.0 |
| Hochskalieren | Real-ESRGAN general-x4v3 | BSD-3-Clause |
| Identitäts-Prüfung beim Auffrischen | SFace (OpenCV Zoo) | Apache-2.0 |
| Gesicht ausrichten | YuNet (OpenCV Zoo) | MIT |

Die Laufzeiten sind `@mediapipe/tasks-vision` (Apache-2.0) und `onnxruntime-web` (MIT), beide vom CDN mit fester Version.

Beim Auffrischen eines Gesichts darf die Referenz nur dieselbe Person zeigen. Das prüft die App per Gesichts-Merkmal-Vergleich. Ist das Prüfmodell nicht geladen, bleibt die Funktion gesperrt.

## Labor-Schnittstelle (0.6, für die Oberfläche)

Die Bild-Engine für fünf Profi-Werkzeuge steckt in `labor.js` (Shader-Stufen + Rechenhilfen). Die Oberfläche dazu kommt in Teil 2. Der Kopf-Kommentar in `labor.js` beschreibt jeden Wert genau.

**Laden und Schritte anlegen**

```js
const L = await app.labor();                       // Modul laden, Stufen registrieren, Shader + Karten in Ruhe vorrechnen
app.aendere((d) => { d.schritte.push(L.mehrbandSchritt({ haare: 30 })); return d; }, { name: 'Schärfe' });
app.aendere((d) => { /* Wert ändern */ return d; }, { zusammenfassen: 'mb-haare' });   // Ziehen = ein Undo-Eintrag
```

Jeder Labor-Schritt ist eine Ebene im Ebenen-Blatt (an/aus, Deckkraft). `schritt.maske` (MaskenRef aus der Auswahl) begrenzt wie bei allen Schritten.

| Art | Werte (`params`) | Hilfen |
|---|---|---|
| `mehrband` – Schärfe in Stufen | `fein`, `haare`, `textur`, `kanten`, `plastizitaet` −100…100 (+ schärfen, − beruhigen); `rauschSchwelle`, `halo`, `hautschutz` 0…100; `hautRaster` (Raster-ID einer Hautmaske) | `L.BAENDER`, `L.autoSchaerfe(app)` → Startwerte + `grund`, `L.bandSichtbarkeit(pxProQuelle)` |
| `plastik` – Licht und Schatten | `stil` `dezent`/`plastisch`/`malerisch`, `staerke` 0…100, `auto`, `fein.{licht,mikro,glanz,rand,farbe,malen}` (50 = Stil), `pinselStaerke`, `pinsel.striche` | `L.PLASTIK_STILE`, `L.malePinsel(app, id, { punkte, radius, haerte, deckkraft, modus: 'abwedeln'/'nachbelichten' })`, `L.pinselLeeren` |
| `bereich` – Bereich nach Farbe | `punkt`, `ziel` (gemessen), `modus` `zusammen`/`ueberall`, `toleranz`, `weich`, `belichtung` −3…3, `lichter`, `leuchten`, `waerme`, `saettigung` | `await L.neuerBereich(app, punkt, opts)` → Schritt; `L.bereichPunkt(app, id, punkt)` |
| `haarfarbe` | `farbe` `#rrggbb`, `staerke`, `helligkeit` −100…100, `glanz`; braucht `maske` | `L.HAARFARBEN`, `await L.haarMaske(app)` |
| `fokus` – Hintergrund | `unschaerfe`, `abdunkeln`, `entsaettigen`, `kante`, `lichter` 0…100, `maskeArt` `motiv`/`hintergrund`; braucht `maske` | `await L.motivMaske(app)` oder Auswahl „Antippen“ |
| `kunst` – Kunstwerk (0.8) | `stil` `natuerlich`/`plastisch`/`dramatisch`/`lowkey`/`highkey`, `staerke` 0…150 (Std 100), `fein.{licht,umgebung,form,details,farbe}` (50 = Stil), `karte` (Motiv-Karte), `mess`, `kal`/`kalLicht` (eingemessen) | `await L.kunstVorbereiten(app, { stil })` → params, `L.kunstSchritt(params)`, `L.KUNST_STILE`, `L.detailPunkt(app)` |

**Ansicht beim Ziehen** (nur Bildschirm, nie Export, nicht im Undo): `L.zeigeBand(app, id, 1…5)` zeigt, wo ein Schärfe-Band wirkt; `L.zeigeKarte(app, id)` die Licht-/Schatten-Karte in Grau; `L.zeigeMaske(app, id)` die Fläche eines Bereichs, der Haare oder des Hintergrunds; `L.ansichtAus(app)`. Allgemein: `app.setzeAnzeige({ schritt, art })`.

**Modelle**: `haarMaske`/`motivMaske` laden nie still. Fehlt das Modell, kommt `BildwerkFehler` mit Code `kein-modell`. Vorher `await L.modellBedarf(app, 'haar' | 'motiv')` prüfen und mit `modelle.modellUI` fragen. Ohne Modell bleiben die Auswahl-Werkzeuge Farbe und Pinsel.

**Ehrlich zur Vorschau**: Die feinsten Bänder (0,5–2 px) sind in der verkleinerten Vorschau nur angedeutet. Wie stark, sagt `L.bandSichtbarkeit(pxProQuelle)`. Richtig prüft man sie bei 100 % Zoom oder im gesicherten Bild.

**Technik**: Feine Schärfe-Bänder laufen live als Gauß-Differenzen auf der Luminanz. Unter der Rauschschwelle werden sie weich entkernt, Überschwinger auf das örtliche Min/Max geklemmt. Großräumige Teile (Plastizität, Licht-/Schatten-Karte, Leuchten) kommen aus Karten, die einmal je Bild auf dem Arbeitsbild gerechnet werden (`ctx.karte` in `gl.js`). Kanten erhalten sie mit geführten Filtern. Dadurch kostet ein Regler-Zug nur den letzten Durchgang, und Export-Kacheln bleiben nahtlos. `gl.js` begrenzt seit 0.6 außerdem den Textur-Pool auf 256 MB. Vorher wuchs er beim Export mit jeder Kachelgröße.

## Oberfläche (0.7)

Großes Bild, darunter die Werkzeuge des aktiven Modus, darunter die Regler, ganz unten die Modus-Leiste. Quer liegt die Modus-Leiste links und die Regler rechts.

| Bereich | Was dort ist |
|---|---|
| Statuszeile (oben) | Menü · „Du bearbeitest: Bereich 2 – Gelb“ bzw. „Pinsel: Abwedeln 30 %“, beim Ziehen kurz der Wert · Rückgängig · Wiederholen · Sichern |
| Bildleiste (über dem Bild) | Vorher (gedrückt halten) · Maske/Karte ein/aus (nur wenn der Modus eine hat) · Zoom-Anzeige (Tipp = ganzes Bild) · Vergleichslinie · Ebenen |
| Modus-Leiste (unten) | Auto · Look · Licht · Schärfe · Bereiche · Haare · Hintergrund · Regler · Auswahl · Retusche · Zuschnitt |

**Gesten**: Zwei Finger zoomen und schieben immer. Ist ein Pinsel aktiv (Licht: Abwedeln/Nachbelichten, Auswahl: Pinsel/Verlauf, Retusche: Entfernen), malt ein Finger. Ein Hinweis oben im Bild zeigt das an. Landet ein zweiter Finger während eines Strichs, wird der Strich verworfen. Ohne Pinsel verschiebt ein Finger das gezoomte Bild, Gedrückthalten zeigt das Vorher, Doppeltipp zoomt. Regler: über die ganze Zeile ziehen, Finger nach oben = feiner, Doppeltipp = Standardwert.

**Modi aus dem Labor** (`modi.js`):
- *Licht*: „Automatisch“ (Stil, Stärke, Feinregler) oder Pinsel „Abwedeln“/„Nachbelichten“ (Größe, Stärke je Strich, Härte). „Karte“ zeigt die Licht-/Schatten-Karte.
- *Schärfe*: Auto-Schärfe, fünf Bänder, Schutz (Rauschschwelle, Halo-Bremse, Hautschutz). Mit „Wirkung zeigen“ sieht man beim Ziehen, wo ein Band wirkt. Ein Hinweis sagt, welche Bänder in der aktuellen Ansicht nur angedeutet sind.
- *Bereiche*: Ins Bild tippen legt einen Bereich nach Farbe an. Name aus der Farbe, umbenennbar. Liste mit Augen-Symbol, Vorlagen (Hervorheben, Leuchten lassen, Abdunkeln, Farbe weg), „Nur diese Fläche“ oder „Überall im Bild“, „Neu antippen“. Tippt man eine Farbe, die schon ein Bereich hat, wird dieser gewählt.
- *Haare*, *Hintergrund*: „Haare finden“ bzw. „Motiv finden“ mit Modell (lädt nur nach Rückfrage), sonst „Selbst wählen“ mit den Auswahl-Werkzeugen. Danach Farbfelder bzw. Vorlagen und Regler, „Maske neu“, „Umkehren“ (Hintergrund).

**Einführung**: Beim ersten Öffnen erscheinen drei kurze Schritte. Danach steht in `localStorage` `bildwerk-einfuehrung = 1`, und sie kommt nicht wieder. Im Menü gibt es „Kurze Einführung zeigen“.

**Für Module**: `app.setzeStatus(vor, haupt)`, `app.statusWert(vor, haupt, phase)`, `app.setzeMaskenSchalter(fn | null, 'Maske' | 'Karte')`, `app.tippModus` (setzt den Pinsel-Hinweis), `regler.reglerZeile(el, def, wert, onAendern)`, `regler.reglerWert(def, wert)`. `auswahl.auswahlUI` kennt neu `ohneLokal` und `werkzeuge`.

## Kunstwerk, Tonwert-Wächter, Schärfe auf einen Tipp (0.8)

**Kunstwerk** (erste Kachel im Modus Auto, erster Chip im Modus Licht): Ein Tipp, und das Bild bekommt Licht und Tiefe. Danach lassen sich Stil (Natürlich, Plastisch, Dramatisch, Low-Key, High-Key), Stärke und fünf Feinregler einstellen.

- **Motiv-Karte**: Sie wird einmal je Bild auf dem Gerät gerechnet (256 px, `labor.motivKarte`). Grundlage sind die Gesichter, darunter der Körper als Schätzung, und die Personenmaske, falls es schon eine gibt oder das Modell „Haut, Haare, Kleidung“ im Cache liegt (es wird nie still geladen). Ohne Gesicht nimmt sie die Auffälligkeit (Farb- und Helligkeitsabstand nach Achanta et al. 2009 plus örtlicher Kontrast) mit Mittenbetonung. Kanäle: R Motiv, G Akzente (Augen, Brauen, Lippen), B Haut, A breiter Licht-Spot.
- **Licht wie beim Fotografieren**: Großflächige Helligkeit hängt nur am breiten Spot (σ ≈ 16 % der kurzen Seite) oder an punktweisen Kurven. Darum entsteht keine Aura um die Person. Abgewedelt werden nur die oberen Mitten des Motivs, damit Gesichter nicht flach werden. Die Umgebung und die Ränder werden nachbelichtet. Low-Key ist „auf die Lichter belichtet“: Töne unter den hellen Motiv-Tönen sinken zunehmend, mit weichem Fuß. High-Key hebt die Motiv-Lichter auf etwa Zone VII und dann die Tiefen. Pupillen, Brauen und Lippen behalten ihr Dunkel.
- **Plastizität**: Volumen ist Kontrast um die Motiv-Mitte (punktweise). Dazu kommen die kantenerhaltenden Formen-Bänder der Licht-Karte und Mehrband-Details. Die feinen Bänder werden unter der Rauschschwelle entkernt, Überschwinger auf das örtliche Min/Max geklemmt und die Haut geschont.
- **Eingemessen**: Das Ergebnis ist sofort sichtbar (übliche Stärke). Danach sucht die App auf einem 512-px-Probebild in 3 Schritten die Stärke der Formen, mit der der örtliche Kontrast im Motiv das Ziel des Stils erreicht. Sie prüft dabei neue Clip-Pixel (≤ 0,05 %) und die Farbton-Abweichung (≤ 1,5°) und nimmt sonst selbst zurück. Das Einmessen erzeugt keinen eigenen Rückgängig-Schritt (`app.aendere(…, { ohneVerlauf: true })`).

**Tonwert-Wächter** (`gl.js FS_WAECHTER`, gleiche Kurve wie `labor.js toene()`): Er läuft nach allen Stufen über die ganze Kette, also auch für Regler, Kurve, Looks und Bereiche. Bezug ist das Bild nach der Retusche. Die Helligkeit bekommt eine weiche, monotone Schulter (ab 0,86, nie über 0,985 bzw. das Original) und einen weichen Fuß (nie unter 20 % des Ausgangswerts, mindestens 0,02, außer das Original war dunkler). Die Farbe folgt als RGB × Helligkeitsverhältnis, Farbton und Sättigungs-Eindruck bleiben also. Kanäle über 252/255 werden in OKLab zu einem etwas dunkleren Grau-Anker zurückgeholt, wobei der Farbton fest bleibt. Gerechnet wird in rgba16f, ausgegeben mit Dither.
Gemessen an selbst erzeugten Testbildern (`bw-test/kunst/kunst-abnahme.js`): keine neuen Clip-Pixel, auch nicht bei Belichtung +1,5 / −2,5 EV, Weiß/Schwarz +100, Kontrast +80 oder Bereich +1 EV. Farbton-Abweichung ≤ 0,7°, keine Histogramm-Lücken.

**Schärfe auf einen Tipp** („Auto-Schärfe“): Die App misst die Bänder wie bisher. Die Werte sind jetzt kräftig, mit Untergrenzen (z. B. Haare ≥ 42, Kanten ≥ 28), Haut wird automatisch geschont (`hautAuto`) und Augen werden über die Motiv-Karte betont (`akzentRaster`). **„1:1 prüfen“** (Kunstwerk und Schärfe) zoomt auf 1 Bildpixel = 1 Gerätepixel ans Auge bzw. ins Motiv (`app.zeigeEinsZuEins(punkt | null)`). Die feinsten Stufen sind in der Gesamtansicht nur angedeutet, und das sagt die App auch.

**Offen**: Die Zeiten auf dem iPhone sind noch nicht gemessen (Messungen headless mit Software-GL: sichtbar nach ≈ 0,6 s, eingemessen nach ≈ 2,4 s, Vorschau 428×926 ≈ 60 ms). Die Zielwerte der Stile sind eigene Startwerte und an echten Fotos zu prüfen. Ohne Personenmaske ist die Trennung von Person und Hintergrund nur geschätzt.

## Masken wie im Profi-Programm (0.9)

Der Modus **„Masken“** (früher „Auswahl“) arbeitet mit einer Masken-Liste. Jede Maske ist ein lokaler Schritt mit eigenen Reglern, und der Tonwert-Wächter aus 0.8 schützt auch hier Lichter und Tiefen.

- **Werkzeuge**: *Automatisch* sind Motiv (Personen), Haut, Gesicht, Haare, Himmel und Hintergrund. *Von Hand* sind Pinsel (Malen/Radieren, Größe, Härte, „Kanten folgen“), Verlauf, Kreis, Farbe, Helligkeit und Antippen (ganzes Objekt). Automatische Masken starten mit einer passenden Vorlage, die Wirkung ist also sofort zu sehen (z. B. Haut → „Haut sanft“, Himmel → „Himmel tiefer“, Hintergrund → „Zurücktreten“). Die Maske blitzt dazu kurz rot auf.
- **Anpassen**: Vorlagen (Hervorheben, Plastisch, Zurücktreten, Aufhellen, Abdunkeln, Haut sanft, Himmel tiefer, Glanz, Wärmer), **Menge** 0–200 % (skaliert alle Werte der Maske zugleich) und Belichtung, Kontrast, Lichter, Tiefen, Weiß, Schwarz, Temperatur, Tönung, Sättigung, Klarheit und Schärfe. Alle lassen sich anheben und absenken; Schärfe unter 0 macht weicher.
- **Auswahl**: Hier stehen die Teile der Maske. Das Symbol vorne wechselt beim Antippen zwischen Plus, Minus und Schnitt. Ein Teil lässt sich ausblenden oder löschen. Mit „Plus / Minus / Schnitt“ kommt ein neuer Teil dazu. Je Teil gibt es Feinregler: **Toleranz** und **weiche Kante** (Farbe, Helligkeit), Toleranz (Haut, Himmel, Antippen ohne Modell) und weicher Übergang (Verlauf, Kreis). Tippen ins Bild setzt die Referenz neu (Farbe, Helligkeit) bzw. wählt die Person (Haut, Motiv). Für die ganze Maske gibt es „Kante verfeinern“ (geführter Filter mit Farb-Führung), Weichheit und Umkehren.
- **Rote Maske**: Der Knopf „Maske“ in der Bildleiste schaltet die rote Überlagerung ein und aus.

**Ganze Haut der Person** (`masken.js teilHaut`): Saat ist die sichere Haut des Modells „Haut, Haare, Kleidung“ in der gewählten Person (Person = zusammenhängende Fläche, die dem Tipp bzw. dem größten Gesicht am nächsten liegt). Ohne Modell sind es Wangen und Nase der Gesichter oder der angetippte Punkt. Das Hautmodell rechnet in den Verhältnissen a/L und b/L (OKLab). Diese bleiben gleich, wenn Licht oder Schatten nur die Helligkeit ändern. Von der Saat aus wächst die Maske in passende Nachbarn: Ein Farbsprung (Kleidung, Haare, Hintergrund) stoppt sie, ein weicher Schatten nicht. Eine zweite Saat holt deutlich hauttypische Flächen in der Person dazu, die das Modell übersehen hat (z. B. eine Hand im Schatten). Haare (Modell) sowie Augen, Brauen und Lippen (Gesichtspunkte, wenn vorhanden) gehören nicht dazu. Zum Schluss werden kleine Löcher geschlossen und die Kante mit dem geführten Filter ans Bild gelegt. Ist die Person klein im Bild, rechnet das Modell ein zweites Mal auf dem Ausschnitt um die Person (feinere Kanten an Armen und Händen).

**Himmel** (kein eigenes Modell): hell, blau oder hell-neutral (auch schwach Abendhimmel), glatt und mit dem oberen Bildrand verbunden. Ein Sprung in Farbe oder Helligkeit stoppt (Dachkante, Baum). Lücken zwischen Zweigen mit derselben Himmelsfarbe kommen dazu, Personen sind ausgenommen. Bei Dunst, Nebel oder kräftigem Abendrot muss man nachbessern; das sagt die App auch.

**Technik**: Gerechnet wird im Rechen-Worker auf dem Führungsbild (1024 px). Das Bild geht einmal je Foto in den Worker (`masken-kontext`), danach nur noch Rezepte (`masken-bauen`). Teile werden zwischengespeichert, und die Führungs-Statistik des geführten Filters wird je Bild gemerkt (zweiter Aufruf etwa 160 statt 400 ms). Teure Teile (Motiv, Haut, Haare, Hintergrund, Himmel, Antippen) werden als Raster in IndexedDB gesichert, billige (Farbe, Helligkeit, Verlauf, Kreis, Pinsel, Gesicht) aus ihren Parametern neu gerechnet. Die Masken-Fassung hat eine Raster-ID aus Inhalt und Hash. Rückgängig und Neustart bauen sie bei Bedarf mit derselben Rechnung neu (`auswahl.baueMaske` → `masken.baueAusRezept`). Ziehen an einem Regler ergibt genau einen Rückgängig-Schritt.

Schnittstelle: Schritt `ART.LOKAL` mit `params = { regler: { belichtung, kontrast, lichter, tiefen, weiss, schwarz, temp (−100…100, relativ: 6504 K · 2^(temp/100)), toenung, saettigung, klarheit, schaerfe (−100…100) }, menge (0–200) }` und `maske = { v: 2, id, teile: [{ quelle, modus: 'plus'|'minus'|'schnitt', params, rasterId?, aus? }], weich, verfeinern, umkehren, rasterId }`. Umrechnung in `regler.js lokalParams()`; ältere lokale Schritte (Temperatur in K, ohne Menge) bleiben unverändert.

Gemessen am selbst erzeugten Testbild (`bw-test/masken/rein-test.mjs`, mit absichtlich ungenauer Klassen-Karte: Unterarm im Schatten als „Kleidung“, Hand halb verpasst): **Haut Treffer 0,986, Fehlgriff 0 %** (das Modell allein: 0,771), Himmel 0,998 / 0 %, Person 0,994 / 0,1 %. Ohne Modell findet „Haut“ nur die Haut, die mit dem Gesicht bzw. dem Tipp zusammenhängt; Arme kommen dann per Tipp dazu.

**Offen**: Die Zeiten auf dem iPhone sind nicht gemessen (headless, Software-GL: Haut auf einen Tipp ≈ 0,8 s). Das Klassen-Modell ist für Porträts und Selfies gebaut; bei Ganzkörperbildern, ungewöhnlichen Posen, farbigem Licht oder Handschuhen irrt es, darum gibt es Pinsel und Minus. Berührende Personen gelten als eine Person. Einen Himmel erkennt die App nur nach Farbe, Helligkeit und Lage.

## Prüfung und Feinschliff (0.9.1)

Adversarial geprüft an zehn selbst gezeichneten Testbildern mit Referenz-Masken (Porträt, Gegenlicht, Nacht, Schnee, High-Key, Low-Key, Landschaft, Farbfelder, Innenraum mit Holztisch, Ganzkörper vor Sandwand; Prüfskripte im Arbeitsordner `bw-test/pruef10/`). Keine fremden Fotos.

- **Haut ohne Modell** (Modell nicht geladen oder offline): Ein Tipp nimmt jetzt auch Arme, Hände und Beine. Unter dem Gesicht sucht die App hauttypische, abgegrenzte Stücke; große Flächen und Flächen am Bildrand (Sandwand, Holz) fallen weg. Haare um das Gesicht bleiben draußen (Kopfzone: nur, was so hell ist wie das Gesicht). Ein Tipp auf einen schmalen Arm nimmt nur zusammenhängende, gleichfarbige Pixel als Saat. Vorher lief die Maske dabei manchmal über das ganze Bild (Fehlgriff bis 99 %). Läuft sie trotzdem über, wiederholt die App strenger, sonst sagt sie es offen. Treffer ohne Modell: vorher 0,16–0,36 (nur das Gesicht), jetzt 0,77–0,997. Mit Modell unverändert 0,92–0,998.
- **Himmel**: Helle, neutrale Flächen (Schnee, weiße Wand) brauchen eine viel ruhigere Umgebung als blauer Himmel, und eine Kante wird über zwei Pixel geprüft. Im Schneebild lief der Himmel vorher in den Schnee (Fehlgriff 58 %), jetzt 0 %.
- **Person/Hintergrund-Kante**: Die Kante wird dreimal am Bild ausgerichtet. Der Übergang schrumpft von ±7 px auf ±2 px (Führungsbild 1024). Beim kräftigen Abdunkeln des Hintergrunds bleibt so kein heller Saum um die Person. Haare sind besser gedeckt (0,97 → 0,99).
- **Schärfe** (Auto-Schärfe, Mehrband, Kunstwerk): An harten Kanten gibt es fast kein Überschwingen mehr. Überschwinger-Anteil 19–26 % → 0,1–1,5 %, der Feindetail-Gewinn bleibt gleich.
- **Kunstwerk Low-Key**: Der Haut-Schutz wirkt nur auf hautfarbenen Pixeln, der helle Saum um Schultern und Ohren ist weg. In ruhigen Flächen liest die Low-Key-Kurve ein etwas breiteres Band: Das Korn neben dem Hals sinkt von ×1,15 auf ×0,83. Die Details werden im Verhältnis der Tonänderung eingesetzt.
- **Kunstwerk Gegenlicht**: Ein Aufhell-Licht hebt die Tiefen eines dunklen Motivs vor hellem Himmel, die Lichter und der Himmel bleiben. Das Motiv wurde vorher dunkler (Mittel 51 → 30), jetzt bleibt es (51 → 50 bei „Natürlich“).
- **High-Key** hebt die Tiefen höchstens um etwa 2,5 Blenden. Auf einem sehr dunklen Foto zeigte ein grauer Hintergrund sonst Streifen (8-Bit-Stufen) und Korn.
- **Gemessen** (10 Bilder × Kunstwerk-Stile, Schärfe, Regler-Extreme, Masken-Schritte, Pinsel = 165 Messungen): In keiner Messung ist ein Pixel neu ausgefressen oder zugelaufen. Nur Schwarz −100/−80 (gewollt) legt 0,2 % mehr Tiefen an den Anschlag. Es gibt keine Histogramm-Lücken. Farbton-Abweichung bei Kunstwerk/Schärfe: Median 0,6°, 90 % unter 1,1°, höchstens 3,0° (Landschaft Low-Key). Die Schärfe auf einen Tipp lässt die Haut ruhig (Feindetail Haut ×0,88–1,07) und schärft dunkles Haar ×1,13–1,37. Helles, blondes Haar gilt dem Haut-Schutz als hautfarben und bleibt fast unverändert (×0,98, wie in 0.9.0). Das ist offen.
- **12-MP-Foto** (4032 × 3024, Kunstwerk + Schärfe + Himmel-Maske): Das Sichern in voller Auflösung klappt. Der GPU-Speicher liegt auf dem Höchststand bei 444 MB, genauso wie bei 0.9.0. Die Zeiten sind im Test-Browser ohne GPU gemessen und gelten nicht fürs iPhone.

**Offen**: Bei High-Key und +2 EV kehrt sich an einzelnen Kanten die Helligkeitsfolge um (gesättigte Haut neben hellem Hintergrund). Das ist gewollt und gehört zum Look, ist aber kein Fehler im Bild. Ohne Modell nimmt die Haut-Maske Holz, das im Schatten genau hautfarben ist, mit (Testbild „Innen“: 15 % Fehlgriff). Mit Modell sind es 7 %. Auf dem iPhone sind die Zeiten nicht gemessen.
