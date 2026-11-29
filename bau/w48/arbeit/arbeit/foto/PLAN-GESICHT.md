# Bildwerk – Plan „Bestes Gesicht aus der Serie“ (Stand 0.9.1, nur Recherche und Plan)

**Kerngedanke (für alle, nicht für einen Einzelfall):** Bei Gruppenfotos und Porträt-Serien hat fast immer jemand die Augen zu,
schaut weg oder verzieht das Gesicht. Profis machen dann einen Kopftausch: Sie nehmen das Gesicht derselben Person aus einem
anderen Bild derselben Serie, richten es aus, gleichen Licht und Farbe an und blenden es weich ein. Bildwerk soll das auf dem
Gerät mit einem Tipp können, und zwar **nur innerhalb einer Serie**. Ein fremdes Gesicht in ein anderes Foto einzusetzen
geht bewusst nicht.

Kurzfassung:
- Es braucht **kein neues Modell**. Alles Nötige steht schon im Katalog (`modelle.js`): Gesichtspunkte inklusive Ausdruck
  (Blendshapes), Identität (SFace) und ein Gesichts-Finder für kleine Gesichter (YuNet). Alle Modelle sind frei lizenziert.
- Rechnung im Worker auf dem Gesichts-Ausschnitt (≤ 768 px). Das Ergebnis ist ein **Flicken** wie bei „Entfernen“, das die
  vorhandene WebGL-Flicken-Stufe anzeigt. Für das Mischen selbst bringt WebGL hier wenig (siehe 5.6).
- Schutz in drei Stufen: Prüfung der Serie, dieselbe Person an derselben Stelle, Nachprüfung des Ergebnisses.

Hinweis zur Recherche: Von hier aus waren `ai.google.dev`, `developers.google.com`, `blog.google` und `cdn.jsdelivr.net`
gesperrt. Modell-Bündel, Modellkarten (PDF) und Laufzeit-Typen wurden direkt bei Google Storage bzw. npm geprüft (Bytes, Inhalt,
Lizenz, API). Aussagen über fremde Apps stammen aus Berichten und sind als solche markiert.

---

## 1. Was es schon gibt (wiederverwendbar)

| Baustein | Datei / Funktion | Nutzen für „Bestes Gesicht“ |
|---|---|---|
| 478 Gesichtspunkte | `wk-ki.js gesichter()` → `modelle.mediapipeAufgabe('gesicht-landmarken')`, Bild ≤ 1280 px | Grundlage. **Blendshapes und Kopfhaltung sind noch nicht eingeschaltet** (`outputFaceBlendshapes` fehlt in `modelle.js erzeuge()`). |
| Ähnlichkeits-Transformation | `hoch.js aehnlichkeit(von, nach)` (kleinste Quadrate, Drehung + Maßstab + Verschiebung) | Ausrichten Spender → Ziel (B4). |
| Stückweise Verformung | `hoch.js delaunay()`, `verforme()`, `randPunkte()` | leichte Verzerrung am Saum (B4). |
| Gesichts-Regionen | `hoch.js REGION` (Oval, Augen L/R mit Brauen, Lippen), `regionsKarte()`, `gesichtsRechteck()` | Masken „Augen“ und „Gesicht“ (B5). |
| Identität | `hoch.js gesichtsMerkmal()`, `vergleiche()`, `urteilListe()`, `typen.js IDENTITAET` (0,363 / 0,45 / 0,30, Augenabstand ≥ 32 px); `personen.js ordneZu()` mit Abstand zur Zweitbesten (`ZUORDNUNG.marge` 0,10) | dieselbe Person über die Serie (B3), Nachprüfung (B7). |
| Ablauf mit Nachprüfung | `hoch.js frischeAuf()` (prüfen → rechnen im Worker → erneut prüfen → sonst sanfter oder Abbruch) | Vorlage für B7. |
| Membran-Ausbreitung | `entfernen.js ausbreiten()` (Pull-Push-Pyramide), `einblenden()` (Rand-Differenz glatt ins Loch, Korn-Angleich per MAD) | Licht- und Farb-Angleich wie beim Poisson-Klonen (B6). `ausbreiten` ist noch nicht exportiert. |
| Flicken-Stufe | `entfernen.js flickenStufe(arten, name)`, `merkeFlicken()`, Raster-Speicher `app.raster.lege/hole` | Anzeige und Export in voller Auflösung, Undo, Neustart (B8). |
| Mehrere Dateien wählen | `app.js dateiViele` (geht heute in den Batch) | gleiche Art Eingabe für die Serie. |
| EXIF | `typen.js quelle.exif` gibt es, wird aber **nicht gefüllt** (`app.js` übergibt kein EXIF) | kleiner Zeit-Leser nötig (B1). |

## 2. Modelle (alle schon im Katalog, nichts Neues)

| Zweck | Modell | Adresse (fest) | Version | Lizenz | Größe | offline |
|---|---|---|---|---|---|---|
| Gesichtspunkte, Ausdruck, Kopfhaltung | MediaPipe Face Landmarker (Bündel) | `https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task` | float16 / 1 (Datei vom 03.05.2023, md5 `sOcnSQehZEQE/vZrKN1thQ==`) | Apache-2.0 (Modellkarten Face Mesh V2 und Blendshape V2) | 3 758 596 B (≈ 3,6 MiB) | ja (Cache Storage) |
| Gesichter finden, auch klein | YuNet (OpenCV Zoo) | `huggingface.co/opencv/face_detection_yunet`, Revision `3cc26e7f…`, `face_detection_yunet_2023mar.onnx` | 2023mar | MIT | 232 589 B | ja |
| Dieselbe Person? | SFace int8 (OpenCV Zoo) | `huggingface.co/opencv/face_recognition_sface`, Revision `3d708243…` | 2021dec int8 | Apache-2.0 | 9 896 933 B | ja |
| Haare vor der Stirn (optional, nie still geladen) | Selfie Multiclass | wie Katalog `klassen` | float32 / 1 | Apache-2.0 | 16 371 837 B | ja |

Laufzeiten: `@mediapipe/tasks-vision@1.2.3` (laut npm die aktuelle Fassung, Apache-2.0, ≈ 15,2 MB WASM) und
`onnxruntime-web@1.31.1` (MIT, ≈ 15 MB WASM). Beide stehen schon fest in `modelle.js LAUFZEIT`.

**Geprüft am Bündel selbst** (ZIP-Inhalt): `face_detector.tflite` 229 746 B, `face_landmarks_detector.tflite` 2 553 590 B,
`face_blendshapes.tflite` 955 312 B, `geometry_pipeline_metadata_landmarks.binarypb` 19 376 B. Die Blendshapes stecken also schon
in der Datei, die Bildwerk lädt. Unter anderem gibt es `eyeBlinkLeft/Right`, `eyeLook{In,Out,Up,Down}{Left,Right}`,
`eyeSquint*`, `eyeWide*` und `mouthSmileLeft/Right` (52 Werte 0…1, „Left“ = linke Seite der Person). In `vision.d.ts` von 1.2.3
gibt es `outputFaceBlendshapes`, `outputFacialTransformationMatrixes`, `faceBlendshapes` und `facialTransformationMatrixes`.

**Wichtig aus den Modellkarten:**
- Der eingebaute Gesichts-Finder (BlazeFace, kurze Reichweite) ist laut Karte nicht für Personen weiter als etwa 2 m gedacht
  und liefert höchstens rund 10 Treffer. Für Gruppenfotos findet darum **YuNet** die Gesichter. Danach läuft der Landmarker
  auf einem gedrehten Ausschnitt je Gesicht, in dem das Gesicht groß und aufrecht ist.
- Face Mesh V2: nicht geeignet bei mehr als 80° weggedreht, weniger als 50 % sichtbar oder zu weit weg. Die Neigung soll unter 8°
  liegen (die Karte nennt das für den Verfolgungs-Modus). Der Ausschnitt wird deshalb nach den Augen waagrecht gedreht.
- Alle drei Karten sagen ausdrücklich, dass Gesichtspunkte und Blendshapes **keine Identität** erkennen. Für die Identität nimmt
  Bildwerk weiter SFace.

**Ladezeit beim ersten Mal (gerechnet, nicht gemessen):** Liegt noch nichts im Cache, sind es Landmarker + MediaPipe-Laufzeit
≈ 19,0 MB, mit SFace + YuNet + ONNX-Laufzeit ≈ 44,1 MB. Bei 20 Mbit/s dauert das ≈ 8 s bzw. ≈ 18 s, bei 100 Mbit/s ≈ 1,5 s
bzw. ≈ 3,5 s. Wer „Gesicht auffrischen“ schon benutzt hat, hat meist alles im Cache. Wie immer fragt `modellUI` vorher und
zeigt Größe und Lizenz. Der Code des Werkzeugs (geschätzt 40–60 KB) lädt erst, wenn es geöffnet wird.

## 3. Wie andere das lösen (Recherche)

| Lösung | Wie es dort geht | Was Bildwerk übernimmt |
|---|---|---|
| Galerie-Funktion „Best Take“ auf Pixel-Telefonen (seit 2023) | Mehrere Fotos kurz nacheinander. Ein Bericht nennt ein Fenster von etwa 10 s, andere sagen nur „innerhalb weniger Sekunden“ (nicht selbst nachgeprüft). Pro Gesicht tippt man Varianten aus den anderen Bildern an. Laut Berichten nur für Menschen und nicht, wenn Hände das Gesicht verdecken. Die Automatik auf neueren Modellen wertet laut Berichten bis zu 150 Bilder aus. | Varianten je Gesicht antippen; Zeitfenster als Hinweis, aber nicht als einzige Prüfung; Automatik „Alle verbessern“. |
| Profi-Retusche am Rechner | Ebenen automatisch ausrichten, dann Kopf mit Ebenenmaske und weichem Pinsel einblenden, Licht von Hand angleichen. | B4–B6 sind genau diese Schritte, nur automatisch. |
| Forschung: „Interactive Digital Photomontage“ (Agarwala u. a., SIGGRAPH 2004) | Naht über einen Graph-Schnitt dort, wo sich die Bilder am wenigsten unterscheiden, danach Mischen im Gradienten-Bereich. Ein Beispiel im Paper ist ein Gruppenfoto. | Naht nach kleinster Differenz (B5) und Membran-Angleich (B6). |
| „Poisson Image Editing“ (Pérez, Gangnet, Blake, SIGGRAPH 2003) | Gradienten vom Spender, Rand vom Ziel; Licht und Farbe gleichen sich dadurch von selbst an. | B6, als schnelle Näherung. |
| „A Multiresolution Spline …“ (Burt & Adelson, ACM TOG 1983) | Laplace-Pyramide: feine Details werden schmal, grobe Töne breit überblendet. | B6: kein Geisterbild, kein Halo. |
| „Coordinates for Instant Image Cloning“ (Farbman u. a., SIGGRAPH 2009), „Convolution Pyramids“ (Farbman, Fattal, Lischinski, SIGGRAPH Asia 2011) | Ergebnis wie beim Poisson-Klonen, aber ohne langsamen iterativen Löser. | Bildwerks `ausbreiten()` arbeitet ähnlich als Pyramide. |
| Lidschlag aus Gesichtspunkten: EAR (Soukupová & Čech, CVWW 2016) | Verhältnis von Augenhöhe zu Augenbreite aus 6 Punkten je Auge. | Zweites Maß neben `eyeBlink*`, je Person über die Serie normiert. |
| Globale Ausrichtung: ECC (Evangelidis & Psarakis, IEEE TPAMI 2008) | Affine Ausrichtung über den Korrelations-Koeffizienten, robust gegen Helligkeits-Änderungen. | Serien-Prüfung und Lage-Zuordnung (B1, B3). |
| Saum-Verzerrung: „Image Deformation Using Moving Least Squares“ (Schaefer u. a., SIGGRAPH 2006) | glatte Verformung aus Punkt-Paaren | Ersatz, falls die stückweise affine Verformung am Saum Knicke zeigt. |

## 4. Ablauf in der App (Bedienung)

Ort: **Retusche → vierter Chip „Bestes Gesicht“** (neben Entfernen, Gesicht auffrischen, Hochskalieren). Das offene Foto ist
das Hauptbild. Das Aussehen bleibt im bestehenden App-Look. Grafiken sind als SVG gezeichnet, keine Emoji, keine Marken.

1. **Leer:** In der Mitte eine Zeichnung (drei versetzte Bildrahmen, ein Gesicht mit Häkchen), darunter ein Satz: „Wähle 2–8
   Fotos derselben Aufnahme, kurz nacheinander gemacht.“ Darunter der Hauptknopf **„Fotos der Serie wählen“** und eine
   kleine Zeile „Nur innerhalb einer Serie – warum?“ mit Info-Knopf (Text in 6).
2. **Prüfen:** Ein Filmstreifen der Serie (Kacheln 56 px) mit Fortschritts-Ring. Jede Kachel bekommt ein Häkchen oder wird grau
   mit kurzem Grund („anderes Motiv“, „anderes Format“, „zu weit auseinander“).
3. **Gesichter:** Im Hauptbild bekommt jedes Gesicht einen Ring, grün für gut, gelb für verbesserbar, mit Kurzwort („Augen zu“,
   „schaut weg“, „unscharf“). Darunter ein großer Knopf **„Alle verbessern (2)“**. Ein Tipp tauscht alle gelben Gesichter gegen
   die beste Variante, und das ist ein einziger Rückgängig-Schritt.
4. **Ein Gesicht antippen:** Es erscheint eine Leiste mit runden Varianten dieses Gesichts aus jedem Serienbild (Tippfläche
   ≥ 44 px). Ganz links steht „Original“, die beste Variante ist markiert. Kleine Symbole zeigen Auge offen/zu, Lächeln und Blick.
   **Tippen tauscht sofort.** Der Ring dreht sich, das Ergebnis blendet weich ein (nur opacity). Ist eine Variante nicht
   nutzbar, ist sie grau, und ein Tipp nennt den Grund („Kopf zu anders gedreht“).
5. **„Feiner“** (aufklappbar): Bereich [Augen | Gesicht] (automatisch gewählt), Regler „Übergang“, Vorher durch Gedrückthalten
   wie überall.
- Statuszeile: „Du bearbeitest: Person 2 – aus Foto 3“.
- Quer (926×428): Filmstreifen und Varianten rechts in der Regler-Spalte. Aufgeklappt (760×1000): Varianten unter dem Bild in
  zwei Reihen.
- **Ohne Modell** („Bereich von Hand“): Man malt einen Kreis oder Pinsel im Hauptbild und wählt ein Serienbild. Die App nimmt
  denselben Bereich daraus (globale Ausrichtung + örtliche Feinverschiebung) und mischt mit Naht und Angleich wie in B5/B6. Das
  hilft auch bei Händen oder Haarsträhnen. Es gelten dieselben Serien-Regeln.
- Sichtbare Zusatz-Idee (erst im Funk vorschlagen, nicht einfach bauen): Wählt jemand über „Mehrere öffnen“ Fotos, die eine Serie
  sind, fragt die App „Das sieht nach einer Serie aus – bestes Gesicht wählen?“.

## 5. Bausteine

Neue Dateien: `serie.js` (reine Rechnung, Node-testbar, im Rechen-Worker), `serieui.js` (Oberfläche), beide lazy wie
`maskenui.js`. Worker-Aufgaben: `wk-ki` für die Modelle, `wk-rechnen` für die Rechnung.

### B1 Serie prüfen (`serie.js pruefeSerie`, wk-rechnen)
- Je Datei: `dekodiere` → Arbeitsfassung (Längsseite 1280) und Grau 256 px. Die volle Auflösung wird sofort wieder
  geschlossen (Speicher, siehe 7). Höchstens 8 Bilder, nacheinander.
- a) **Format:** gleiche Ausrichtung, Seitenverhältnis ±2 %.
- b) **Globale Ausrichtung:** ECC affin auf einer Pyramide 64 → 128 → 256 px, auf Gradienten. Gesichter (Kästen ×1,6) sind
  ausgeblendet, weil sie sich bewegen dürfen. Plausibel sind Maßstab 0,8–1,25, Drehung ≤ 10°, Verschiebung ≤ 20 % der Breite.
- c) **Inhalt:** NCC der ausgerichteten Gradientenbilder außerhalb der Gesichter ≥ 0,50, Überlappung ≥ 70 % (Startwerte, an
  echten Serien eichen). Helligkeit darf schwanken, ECC/NCC sind dagegen robust.
- d) **Zeit**, nur wenn beide Bilder sie haben: |Δt| ≤ 60 s (Startwert; großzügiger als die etwa 10 s aus den Berichten, weil
  der Inhalt ohnehin geprüft wird). Kleiner EXIF-Leser (`zeitAus(datei)`): JPEG APP1 → IFD0 → Exif-IFD mit DateTimeOriginal
  0x9003, SubSecTimeOriginal 0x9291 und OffsetTimeOriginal 0x9011, gelesen aus den ersten 128 KB (`Blob.slice`). Es wird nichts
  angezeigt oder gespeichert außer der Zeit. **Ehrlich:** Safari auf dem iPhone wandelt HEIC beim Auswählen in JPEG und entfernt
  dabei oft EXIF (WebKit-Bug 207088 und Berichte). Fehlt die Zeit, gibt es keinen Ausschluss, sondern den Hinweis „Aufnahmezeit
  nicht lesbar – geprüft nach Bildinhalt“.
- Ergebnis je Bild: `{ ok, grund, T (affin 2×3), uebereinstimmung, dt }`. Ein Bild, das die Prüfung nicht besteht, wird nie Spender.

### B2 Gesichter finden und bewerten (wk-ki)
- Finden: YuNet auf dem Arbeitsbild (Größe 640 und, falls nötig, in Kacheln) plus der bisherige Landmarker-Lauf. Treffer mit
  IoU > 0,4 werden zusammengeführt. **Beim Einbau prüfen:** Ist die Eingabe von YuNet 2023mar fest 640×640 oder dynamisch? Wie
  werden die Ausgaben je Schrittweite (8/16/32) dekodiert?
- Je Gesicht ein ausgerichteter Ausschnitt (Augen waagrecht, Augenabstand ≈ 90 px, Kante 3,2 × Augenabstand ≈ 288 px; Face Mesh
  rechnet intern mit 256×256). Darauf läuft der Landmarker mit `numFaces: 1`, `outputFaceBlendshapes: true` und
  `outputFacialTransformationMatrixes: true`. Die Punkte werden ins Quellbild zurückgerechnet. In `modelle.js` kommt dafür eine
  eigene Aufgabe `gesicht-detail` dazu (gleiche Datei, eigene Optionen), damit der bestehende Lauf unverändert bleibt.
- Bewertung (0–100, je Person über die Serie normiert, Startwerte):
  - Augen offen: `1 − max(eyeBlinkL, eyeBlinkR)` und EAR / größtes EAR dieser Person in der Serie. Dadurch gelten schmale Augen
    nicht als geschlossen. Gewicht 0,4.
  - Schärfe: Varianz des Laplace im Augenbereich, geteilt durch den örtlichen Kontrast, relativ zum Serien-Besten. Gewicht 0,2.
  - Blick: `eyeLook*` klein und Kopf nahe frontal (Gieren/Nicken aus der Transformations-Matrix). Gewicht 0,2.
  - Ausdruck: `mouthSmile*` leicht positiv, ein halb offener Sprech-Mund (`jawOpen` > 0,3) und `eyeSquint*` negativ. Ein neutraler
    Ausdruck ist in Ordnung. Gewicht 0,2.
  - Marken: „Augen zu“ (Blink > 0,5 oder EAR < 0,6 × Maximum), „schaut weg“ (Gieren > 20° oder Blick > 0,5), „unscharf“
    (< 0,6 × Bestwert).

### B3 Dieselbe Person über die Serie (Spuren)
- Lage: Die Gesichtsmitte im Serienbild wird mit T ins Hauptbild abgebildet. Kosten = Abstand / Gesichtsbreite (≤ 1,0) +
  Identitäts-Kosten. Die Zuordnung ist eindeutig: je Bild und Person ein Gesicht, gierig nach Kosten wie `personen.ordneZu`.
- Identität (wenn der Augenabstand ≥ 32 px ist und SFace geladen): Kosinus ≥ 0,363 (`IDENTITAET.schwelle`) und mindestens 0,10
  Abstand zur zweitbesten Person. **Zu messen:** Wie stark senken geschlossene Augen den SFace-Wert? Falls nötig, gilt die Spur
  über die anderen Bilder derselben Person mit offenen Augen (transitiv).
- Ohne SFace oder bei kleinem Gesicht: nur nach Lage, eindeutig und über mindestens 2 Bilder stimmig. Die Oberfläche sagt dann
  „Person nach Lage im Bild zugeordnet“.
- Daraus folgt: Ein Spender kommt immer aus der Spur derselben Person. **Ein Tausch zwischen zwei Personen ist nicht möglich**,
  auch nicht innerhalb der Serie.

### B4 Ausrichten (Spender → Ziel), Rechnung im Worker
- Ausschnitt um das Zielgesicht mit `gesichtsRechteck(g, B, H, 2.2)`. Gerechnet wird auf ≤ 768 px, angewendet in Quellauflösung
  (wie `frischeAuf`).
- **Starre Punkte**, die sich mit dem Ausdruck kaum bewegen: Stirn 10, 151, 9, 8; Nasenrücken und Nase 168, 6, 197, 195, 5, 4, 1;
  Schläfen und Wangen 127, 356, 234, 454, 93, 323, 116, 345; Augenwinkel 33, 133, 362, 263. Lider (159, 145, 386, 374), Lippen und
  Kinn bleiben draußen, weil sie sich gerade beim schlechten Ausdruck verschieben.
- `aehnlichkeit()` mit 2 robusten Runden (Punkte mit Rest > 2,5 × Median fallen weg). Ziel: Restfehler ≤ 1,5 % des Augenabstands.
- Kopfhaltung aus den Matrizen: ΔGieren ≤ 12°, ΔNicken ≤ 10° (Startwerte), sonst ist die Variante gesperrt („Kopf zu anders
  gedreht“).
- **Leichte Verzerrung** nur am Saum: Die Ovalpunkte am Maskenrand werden auf das Ziel gezogen, innen (Augen, Nase, Mund) bleibt
  die Verschiebung 0. Umgesetzt mit `delaunay/verforme` (oder MLS, falls Knicke sichtbar sind), begrenzt auf 6 % des
  Augenabstands. So passt der Umriss, und der Ausdruck innen bleibt der des Spenders.
- Feinschliff: Subpixel-Verschiebung ±3 px per NCC auf dem Saum-Band.

### B5 Maske und Naht
- **Bereich „Augen“:** Hüllen von Auge und Braue (`REGION.augeL/augeR`) ×1,5, über die Nasenwurzel verbunden. Das ist die
  sicherste Wahl bei geschlossenen Augen. **Bereich „Gesicht“:** Oval innen ×0,92, oben Brauen + 0,35 Augenabstand (ohne
  Haaransatz), ohne Ohren. Automatisch gilt: Sind nur die Augen schlecht, wird „Augen“ genommen, sonst „Gesicht“.
- Ein Kern bleibt immer beim Spender, ein Außenbereich immer beim Ziel. Dazwischen läuft die **Naht nach kleinster Differenz**:
  Das Band wird in Polarkoordinaten um die Gesichtsmitte aufgerollt (256 Winkel × 32 Radien). Kosten sind |Spender − Ziel| nach
  dem Farbangleich plus |∇(Spender − Ziel)| plus ein kleiner Glätte-Anteil. Gesucht wird der kürzeste geschlossene Pfad per
  dynamischer Programmierung mit 3 Start-Radien (wie der „minimum error boundary cut“ bei Efros & Freeman, SIGGRAPH 2001).
- Haarsträhnen vor der Stirn: Liegt `klassen` im Cache (wird nie still geladen), bleiben Haar-Pixel des Ziels im Band beim Ziel.
- Weiche Kante: 0,03–0,06 × Augenabstand, über den Regler „Übergang“.

### B6 Licht, Farbe und Korn angleichen, mischen
- **Grob (Licht/Farbe):** Die Differenz Ziel − Spender wird auf dem Saum genommen. Robust heißt hier: nur Pixel unter dem
  80. Perzentil der Differenz, so verfälschen Strähnen und Kanten nichts. Mit `ausbreiten()` wird sie ins Innere verteilt, als
  Verhältnis in linearem Licht je Kanal, damit der Farbton bleibt. Das entspricht dem Poisson-Klonen mit den Gradienten des
  Spenders. Begrenzung ±1 EV; darüber erscheint der Hinweis „Licht zu unterschiedlich (z. B. Blitz in nur einem Foto)“.
- **Fein (Mischen):** Laplace-Pyramide mit 5 Stufen und je Stufe weichgezeichneter Maske.
- **Korn:** Angleich wie in `entfernen.einblenden` (MAD-Schätzung). Ein deutlich unschärferer Spender wird nicht automatisch
  gewählt (Bewertung B2). Nachgeschärft wird nicht.
- Ergebnis: Flicken RGBA (A = Maske) in Quellauflösung → `app.raster.lege` + `merkeFlicken`.

### 5.6 Mischen in WebGL? (Recherche-Ergebnis)
- Laplace-Pyramide in WebGL2 ist leicht: je Stufe ein Verkleinern, ein Vergrößern und ein Mischen in rgba16f wie in `gl.js`.
- Poisson mit Jacobi-Schritten braucht bei großen Flächen hunderte bis tausende Durchgänge. Mehrgitter (V-Zyklen) oder
  Convolution Pyramids schaffen es in wenigen.
- **Entscheidung:** Ein Tausch wird einmal je Gesicht auf ≤ 768 px im Worker gerechnet (geschätzt 0,2–0,5 s). Angezeigt wird über
  die vorhandene WebGL-Flicken-Stufe. Nur das letzte Mischen kommt nach WebGL (Spender, Korrektur und Maske als Texturen), und
  zwar erst, wenn die iPhone-Messung beim Ziehen am „Übergang“ über 300 ms je Zug liegt.

### B7 Ergebnis prüfen (automatisch, bevor es gezeigt wird)
1. Der Landmarker findet auf dem Ergebnis-Ausschnitt ein Gesicht. War das Ziel „Augen zu“, ist der Blink-Wert jetzt < 0,35.
2. Identität (wenn messbar): SFace(Ergebnis) gegen Spender ≥ 0,45 (`IDENTITAET.median`) und gegen das Ziel-Original ≥ 0,363.
3. Naht: Die Gradienten-Energie auf dem Saum ist höchstens 1,3 × die desselben Rings im Ziel. Die mittlere Farbdifferenz innen
   gegen außen am Saum liegt bei ΔE(OKLab × 100) ≤ 2,5. Überschwinger ≤ 2/255.
4. Ton: kein neuer Clip-Pixel im Flicken (≤ 0,05 %). Der Tonwert-Wächter läuft danach ohnehin über die ganze Kette.
- Fällt eine Prüfung durch, versucht die App selbst die nächstbeste Variante, dann den Bereich „Augen“. Klappt beides nicht, sagt
  sie es offen („Dieses Gesicht passt nicht sauber: Kopf zu anders gedreht“) und ändert nichts.

### B8 Datenmodell, Rückgängig, Neustart
- `typen.js`: `ART.SERIE = 'serie'`, `STUFE.SERIE = 5`. Das liegt **vor** der Retusche (10): Das getauschte Gesicht ist die
  Grundlage für Entfernen, Auffrischen und Masken. `flickenStufe(arten, name, stufe = STUFE.RETUSCHE)` bekommt dafür einen
  Parameter. `serie.js` exportiert `STUFEN = [flickenStufe([ART.SERIE], 'serie', STUFE.SERIE)]`. `app.js` lädt bei
  `arten.has(ART.SERIE)` das Modul `serie` und registriert die Stufe (wie heute bei AUFFRISCHEN).
- `params`: `{ spur, gesichtId, spender: { foto, box }, bereich: 'augen'|'gesicht', uebergang, flicken: { px, rasterId, quelle },
  pruefung, serie: { id, anzahl } }`. Ein Rückgängig-Schritt je Gesicht, „Alle verbessern“ ergibt einen Schritt. Jeder Tausch
  ist eine Ebene („Bestes Gesicht – Person 2 aus Foto 3“) mit an/aus und Deckkraft.
- Neustart: Der Flicken liegt im Raster-Speicher, angezeigt wird also ohne Serie. Um eine andere Variante zu wählen, werden die
  Gesichts-Ausschnitte der Serie (≤ 768 px, JPEG 0,92) im Raster-Speicher am Dokument gehalten. Sie werden mit dem Dokument
  gelöscht; dazu gibt es den Knopf „Serie vergessen“. Alles bleibt auf dem Gerät.
- Folgen eines Tauschs: `doc.gesichter` bekommt für dieses Gesicht die Punkte aus B7. Ein Auffrischen-Schritt derselben Person
  wird entfernt und neu angeboten. Masken mit Gesichts- oder Hautbezug und die Motiv-Karte des Kunstwerks werden neu gerechnet
  (Raster-ID über den Inhalt; beim Einbau prüfen, dass das greift).

## 6. Missbrauchsschutz und Ehrlichkeit

1. Spender nur aus einer **geprüften Serie** (B1). Es gibt keinen Weg, ein einzelnes Gesichtsfoto als Spender zu laden. Der
   Personen-Speicher von „Gesicht auffrischen“ wird hier nicht benutzt.
2. Spender ist immer **dieselbe Person an derselben Stelle** (B3). Kein Tausch zwischen Personen.
3. **Nachprüfung** der Identität am Ergebnis (B7).
4. Text in der App (Info-Knopf, kurz): „Bestes Gesicht nimmt ein Gesicht nur aus einem anderen Foto derselben Serie: dieselbe
   Person, dieselbe Szene, kurz nacheinander. Ein Gesicht aus einem fremden Foto einzusetzen geht hier bewusst nicht. Das schützt
   Menschen davor, in Bilder montiert zu werden, in denen sie nie waren.“
5. Nichts wird hochgeladen, es gibt keinen Server.
6. Offen (Vorschlag): ein Vermerk „bearbeitet“ in den Metadaten beim Sichern. Heute schreibt Bildwerk keine solchen Metadaten.

**Grenzen, die die App offen nennt:** Kopf deutlich anders gedreht (mehr als etwa 12°); Gesicht teilweise verdeckt (Hand, Glas,
andere Person); starke Bewegungsunschärfe; Blitz nur in einem der Bilder; sehr kleine Gesichter (Augenabstand unter etwa 20 px
sind die Punkte unzuverlässig, unter 32 px gibt es keine Identitätsprüfung); Brillen, deren Spiegelung von Bild zu Bild wandert;
Tiere (das Modell ist für Menschen). Das Bewegtbild eines Live-Fotos kommt im Browser nicht an, man bekommt nur das Standbild.
Ob die Aufnahmezeit lesbar ist, hängt vom iPhone ab.

## 7. Leistung und Speicher

- Je Serienbild werden nur die Arbeitsfassung (1280 px, ≈ 6,5 MB RGBA), das Grau 256 px und die Gesichts-Ausschnitte gehalten.
  Die volle Auflösung wird nur kurz für den Spender-Ausschnitt dekodiert und sofort geschlossen. Bei 8 Bildern sind das
  ≈ 55 MB plus kurz einmal ≈ 48 MB (12 MP). Acht volle 12-MP-Bilder (≈ 384 MB) würden Safari sprengen.
- Zeiten (Schätzung, headless zu messen, iPhone offen): Serie prüfen 60–150 ms je Bild; Landmarker je Gesichts-Ausschnitt
  15–40 ms; SFace je Gesicht 20–60 ms; Tausch je Gesicht (768 px) 0,2–0,5 s; Anwenden in voller Auflösung bis 2048² 1–2 s mit
  Fortschritt.
- Oberfläche: Alles Schwere läuft im Worker. Der Haupt-Faden zeigt nur Ringe und Kacheln, Animationen nur mit
  transform/opacity.

## 8. Testkriterien

| Prüfung | Aufbau | Ziel |
|---|---|---|
| Serie erkennt Serie | selbst erzeugte Szene (`bw-test/pruef10/szenen.js`): verschoben ±5 %, gedreht ±3°, Maßstab ±5 %, ±0,5 EV, Rauschen | 100 % angenommen |
| Serie lehnt Fremdes ab | 10 verschiedene Testszenen paarweise; dieselbe Szene auf 50 % beschnitten | 100 % abgelehnt (Überlappung < 70 %) |
| Zeit | EXIF-Testdateien mit Δt 3 s / 300 s / ohne EXIF | an / ab / an mit Hinweis |
| Ausrichtung | synthetische 478-Punkt-Sätze mit bekannter Ähnlichkeit + σ 0,5 px Rauschen + „geschlossene Lider“ (Lidpunkte verschoben) | Restfehler ≤ 0,5 px bei 100 px Augenabstand; Lidpunkte ohne Einfluss |
| Naht | Spender = Ziel mit +0,3 EV, warmem Stich und 4 px Versatz im Band | ΔE am Saum ≤ 1,5; Gradienten-Energie ≤ 1,2 ×; Überschwinger ≤ 2/255 |
| Licht-Angleich | Spender mit Faktor 1,2 und Farbstich | mittleres ΔE im Band ≤ 1,0 |
| Schutz | Spender aus einem Nicht-Serienbild; Spender einer anderen Person (anderer Merkmals-Vektor) in derselben Serie | beides gesperrt, Grund wird angezeigt |
| Ergebnis | Spender mit offenen Augen (Blendshape-Attrappe) | Blink danach < 0,35, sonst kein Schritt |
| Export | 12-MP-Bild mit Tausch, Sichern in Kacheln | keine Kachel-Naht, Spitze GPU-Speicher ≤ 450 MB wie 0.9.1 |
| Oberfläche | Playwright 428×926, 926×428, 760×1000, Gesichter über eine Test-Schnittstelle (Attrappe) | keine Konsolenfehler; Werkzeug öffnen → Serie → Gesicht → tauschen → Rückgängig; Tippflächen ≥ 44 px |
| Code | `node --check` aller JS-Dateien; Node-Tests von `serie.js` | grün |
| Gerät (Xander) | eigene Serie: eine Person mit Augen zu; Gruppe mit 3 Personen | richtiges Gesicht, keine sichtbare Naht, Zeit je Tausch notieren |

Testbilder mit echten Gesichtern kommen nicht ins Repo. Für die Prüfung mit dem Modell nur eigene Aufnahmen mit Einverständnis
oder Bilder mit freier Lizenz (CC0), und diese nur im Arbeitsordner.

## 9. Bau-Reihenfolge (jeder Teil für sich lauffähig)

1. **T1 `serie.js` rein:** EXIF-Zeit, ECC, Serien-Urteil, Spuren, Bewertung, starre Ausrichtung, Saum-Verzerrung, Naht-DP,
   Membran (`ausbreiten` aus `entfernen.js` exportieren), Laplace-Mischung, Prüfmaße. Dazu Node-Tests mit synthetischen Daten.
2. **T2 Modelle:** `modelle.js` Aufgabe `gesicht-detail` (Blendshapes + Matrizen); in `wk-ki` die Aufgaben `gesichtDetail`
   (Ausschnitt → Punkte, Blendshapes, Haltung) und `yunet` (Dekoder, Eingabegröße prüfen).
3. **T3 `wk-rechnen`:** Aufgaben `serie-pruefen` und `serie-tausch` (B4–B7).
4. **T4 Datenmodell:** `ART.SERIE`, `STUFE.SERIE`, Parameter `stufe` in `flickenStufe`, Laden in `app.js`, Folgen
   (Gesichter, Auffrischen, Masken).
5. **T5 `serieui.js`:** Oberfläche mit SVG-Grafiken, Retusche-Chip.
6. **T6 Abnahme:** Tests aus 8, `sw.js` auf `bildwerk-schale-v14` mit `serie.js` und `serieui.js` in `DATEIEN`, README,
   `VERSION` 1.0.0.

## 10. Offene Punkte

- YuNet: feste oder dynamische Eingabe, Dekodierung der Ausgaben (mit onnxruntime prüfen).
- Schwellen für Blendshapes, EAR, NCC und Haltung an echten Serien eichen; SFace-Verhalten bei geschlossenen Augen messen.
- Zeiten und Speicher auf dem iPhone messen. Prüfen, ob die Aufnahmezeit beim Auswählen auf dem iPhone überhaupt erhalten bleibt.
- Vorschläge, die man sehen würde (erst im Funk): Serie beim Öffnen mehrerer Fotos erkennen; Metadaten-Vermerk „bearbeitet“.

## Quellen

- Face-Landmarker-Bündel (Bytes, Inhalt geprüft): https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task
- Modellkarte Face Mesh V2: https://storage.googleapis.com/mediapipe-assets/Model%20Card%20MediaPipe%20Face%20Mesh%20V2.pdf
- Modellkarte Blendshape V2: https://storage.googleapis.com/mediapipe-assets/Model%20Card%20Blendshape%20V2.pdf
- Modellkarte BlazeFace (kurze Reichweite): https://storage.googleapis.com/mediapipe-assets/MediaPipe%20BlazeFace%20Model%20Card%20(Short%20Range).pdf
- Laufzeit `@mediapipe/tasks-vision` 1.2.3 (Apache-2.0): https://www.npmjs.com/package/@mediapipe/tasks-vision
- Anleitung Face Landmarker (von hier aus nicht abrufbar): https://ai.google.dev/edge/mediapipe/solutions/vision/face_landmarker
- SFace: https://huggingface.co/opencv/face_recognition_sface · YuNet: https://huggingface.co/opencv/face_detection_yunet
- Berichte zu „Best Take“: https://www.tomsguide.com/how-to/how-to-use-best-take-on-pixel-8 · https://www.androidcentral.com/phones/how-to-use-best-take-on-the-pixel-8 · https://store.google.com/magazine/pixel-best-take?hl=en-US
- EXIF auf dem iPhone beim Hochladen: https://bugs.webkit.org/show_bug.cgi?id=207088
- Fachliteratur (nur genannt, nicht kopiert): Pérez, Gangnet, Blake 2003 „Poisson Image Editing“ (SIGGRAPH); Burt & Adelson 1983
  „A Multiresolution Spline With Application to Image Mosaics“ (ACM TOG); Agarwala u. a. 2004 „Interactive Digital Photomontage“
  (SIGGRAPH); Farbman u. a. 2009 „Coordinates for Instant Image Cloning“ (SIGGRAPH); Farbman, Fattal, Lischinski 2011
  „Convolution Pyramids“ (SIGGRAPH Asia); Efros & Freeman 2001 „Image Quilting for Texture Synthesis and Transfer“ (SIGGRAPH);
  Soukupová & Čech 2016 „Real-Time Eye Blink Detection using Facial Landmarks“ (CVWW); Evangelidis & Psarakis 2008 „Parametric
  Image Alignment Using Enhanced Correlation Coefficient Maximization“ (IEEE TPAMI); Schaefer, McPhail, Warren 2006 „Image
  Deformation Using Moving Least Squares“ (SIGGRAPH).
