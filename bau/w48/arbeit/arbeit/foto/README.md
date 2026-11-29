# Bildwerk – Foto-Bearbeitung auf dem Gerät

Web-App für das iPhone (Safari): <https://xanderfoxy.github.io/Synquenzer/foto/>

- Alles läuft auf dem Gerät. Es werden keine Bilder hochgeladen und es gibt keinen Server.
- Die Bild-Kette läuft auf WebGL2. Die Vorschau hat Bildschirmgröße, beim Sichern wird in voller Auflösung in Kacheln gerechnet.
- Schwere Rechnungen (Analyse, Masken, Füllen, Hochskalieren) laufen in Workern.
- Die KI-Modelle werden erst bei Bedarf vom CDN geladen. Die App zeigt dabei den Fortschritt und die Größe samt Laufzeit. Danach liegen die Modelle im Cache Storage und gehen auch offline.
- Jede KI-Funktion hat einen einfacheren Weg ohne Modell („Ohne Modell“).
- Gespeicherte Personen für „Gesicht auffrischen“ (Name, Referenzfotos, Merkmals-Vektoren) liegen nur auf dem Gerät (IndexedDB) und lassen sich mit „Alle löschen“ entfernen. Die Nutzungsprotokolle der Bild-Laufzeit (MediaPipe) werden gesperrt; außer den Modell-Downloads geht nichts ins Netz.

## Dateien

`index.html`, die ES-Module (`app.js`, `gl.js`, `regler.js`, `looks.js`, `analyse.js`, `auswahl.js`, `entfernen.js`, `hoch.js`, `batch.js`, `zuschnitt.js`, `modelle.js`, `personen.js`, `labor.js`, `modi.js`, `typen.js`, `rpc.js`), die Worker `wk-rechnen.js` und `wk-ki.js` sowie `sw.js` (Service Worker für den Offline-Betrieb). Es gibt keinen Build-Schritt. `labor.js` wird erst geladen, wenn ein Dokument Labor-Schritte hat oder die Oberfläche `app.labor()` ruft. `modi.js` (Oberfläche der Modi Licht, Schärfe, Bereiche, Haare, Hintergrund) lädt erst, wenn einer dieser Modi geöffnet wird.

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
