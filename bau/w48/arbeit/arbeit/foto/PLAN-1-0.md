# Bildwerk 1.0 – Plan nach der Rückmeldung zu 0.9.x (nur Analyse, nichts gebaut)

Die Rückmeldung zu 0.9.x in vier Punkten:

1. Der Knopf liefert noch nicht die starke Dodge-and-Burn-Optik. Gemeint ist der „Hollywood-Look“ aus deutschen Fotografen-Workshops: Licht formt Gesicht und Körper, starke örtliche Kontraste, knackige Details, die Haut etwas entsättigt. Das Ergebnis soll dramatisch sein, aber sauber, und schon beim ersten Tipp deutlich.
2. Wer mehrmals auf „Belichtung“ geht, bekommt Übersteuerung. Gewünscht ist eine harte Grenze über alle Schritte zusammen: Kurz bevor die Tonwerte umbrechen, gleißend hell oder schwarz werden, bleibt der Regler stehen und die App sagt „Grenze erreicht“.
3. Die Schärfe soll sofort sichtbar sein, knackig bis ins Detail.
4. Der Ablauf ist zu starr und unklar. Man versteht nicht, was die App gerade macht. Bildteile auszuwählen muss ganz einfach gehen.

Dazu kam die Frage nach dem Face-Swap (siehe 1.6).

## 0. Messaufbau

- Skripte liegen in `scratchpad/bw-test/plan10/`:
  - `mess-10.js` misst Kunstwerk, Schärfe, Belichtung, Stapeln und Vorschläge.
  - `grenze-10.js` misst Belichtungsreihen von ±0,25 bis 3 EV.
  - `verkleinern-10.js` misst, wie weich die Vorschau ist.
  - `autoton-check.js` prüft den Nebenbefund Auto-Ton.
- Die Ergebnisse stehen in `mess-10.json`, `grenze-10.json`, `grenze-10-anker.json` und `verkleinern-10.json`. Die Prüfbilder liegen in `plan10/bilder/`.
- **Testbilder**: vier selbst gezeichnete Szenen aus `pruef10/szenen.js` (Porträt, Ganzkörper, Gegenlicht, Landschaft), alle in **12 MP** (3024 × 4032). Es sind keine fremden Fotos dabei.
- **Vorschau** heißt hier: dieselbe Kette mit `pipeline.rendereMini(…, 1284)`. Die lange Kante hat dann 1284 px, das entspricht 428 pt × 3 auf dem iPhone 12 Pro Max. Bei 12 MP sind das 0,32 Bildpunkte je Quellpixel.
- **Messgrößen**: Helligkeit Y in 8-bit-Stufen. Wo ein Faktor steht, gilt nachher/vorher. Gemessen wird immer im Motiv (Referenz-Personenmaske).
  - *ΔY*: mittlere Helligkeitsänderung.
  - *Form*: Streuung der stark geglätteten Helligkeit (≈ 1,5 % der kurzen Seite), also das großflächige Licht.
  - *lok. Kontrast 32/8 px*: Streuung in Blöcken.
  - *Trennung*: mittleres Y im Motiv minus mittleres Y in der Umgebung.
  - *Feindetail*: Laplace-Energie ohne harte Kanten.
  - *Kanten-Steilheit*: mittlerer Gradient an mittleren Kanten.
  - *Zeichnung Lichter/Tiefen*: Streuung in 8×8-Blöcken, die nachher ≥ 220 bzw. ≤ 35 liegen, nachher/vorher.
  - *Umkehr ‰*: Nachbar-Paare, deren Hell-Dunkel-Reihenfolge kippt.
- Die Zeiten stammen aus Software-GL (headless) und gelten **nicht** fürs iPhone.

## 1. Befunde (Messwerte)

### 1.1 Kunstwerk: warum die Dodge-and-Burn-Wirkung fehlt

| Vorschau 1284 px, 12 MP | Porträt | Ganzkörper | Gegenlicht | Landschaft |
|---|---|---|---|---|
| **Kunstwerk Plastisch (1. Tipp, Standard)** mittl. ΔY / ΔE00 | 11,3 / 4,0 | 11,9 / 4,0 | 9,3 / 6,0 | 14,6 / 4,5 |
|   Form / lok. Kontrast 32 px | ×1,31 / ×1,28 | ×1,48 / ×1,39 | ×1,22 / ×1,22 | ×1,33 / ×1,33 |
|   Motiv − Umgebung (vorher → nachher) | −6,0 → −5,0 | −32,8 → −29,4 | −129,9 → −136,2 | 0,8 → 2,3 |
|   Feindetail / Haare / Kanten-Steilheit | ×1,06 / ×1,14 / ×1,41 | ×0,98 / ×0,76 / ×1,27 | ×1,06 / ×0,77 / ×1,16 | ×1,06 / – / ×1,50 |
|   Haut-Buntheit | +8 % | +13 % | +17 % | – |
| **Dramatisch** Form / Trennung / Haare | ×1,46 / −6,0 → −2,2 / ×0,96 | ×1,64 / −32,8 → −25,5 / ×0,65 | ×1,25 / −129,9 → −138,7 / ×0,64 | ×1,50 / 0,8 → 2,0 / – |
| **Modus Licht „Automatisch“ (50 %)** mittl. ΔY | 1,5 | 1,5 | 2,0 | 2,2 |
| **Referenz-Skizze** (eigene CPU-Skizze, nur Größenordnung) ΔY | 19,4 | 22,2 | 30,4 | 19,9 |
|   lok. Kontrast 32 px / Feindetail / Kanten-Steilheit | ×1,56 / ×1,70 / ×1,75 | ×1,51 / ×1,40 / ×1,76 | ×1,36 / ×1,44 / ×1,30 | ×1,74 / ×1,76 / ×1,82 |
|   Motiv − Umgebung | −6,0 → **+20,5** | −32,8 → **−17,4** | −129,9 → **−116,6** | 0,8 → **+32,2** |
|   Haut-Buntheit | −30 % | −38 % | −65 % | – |

Zur Referenz-Skizze: Sie ist absichtlich grob. Motiv-Lichter +0,35 EV, Umgebung −0,6 EV, Rand −0,5 EV, großradiger Kontrast +50 %, Detail-Hochpass +70 % (auf der Haut +30 %), Sättigung −25 %. Es gibt keine Kantenführung, deshalb hat sie Halos.

**Ursachen im Code (`labor.js` `KUNST_STILE`, Shader `kunst`):**

1. **Das Licht wird nicht gelenkt.** Das Motiv hebt sich kaum von der Umgebung ab: Die Trennung ändert sich nur um −6 bis +3 Stufen, in der Skizze um +13 bis +31.
   - Das Nachbelichten der Umgebung hängt am breiten Spot `Lb` (σ ≈ 16 % der kurzen Seite): `ev.y·(1−Lb)`. Der Hintergrund direkt neben der Person wird deshalb kaum dunkler.
   - Abgewedelt werden nur die oberen Mitten (`auf` = 0,22…0,62).
   - Die Stile sind zurückhaltend: Plastisch `ev [0,35, 0,45, 0,35]`, Ziel-Kontrast ×1,2.
   - Im Gegenlicht wird das Motiv im Verhältnis zur Umgebung sogar **dunkler**.
2. **Die Details sind in der Vorschau unsichtbar.** Die feinen Bänder sind in Quellpixeln festgelegt (0,7 / 1,5 / 3,2 px). Bei 12 MP und 0,32 px je Quellpixel liegen sie unter einem Vorschaupixel.
   - Feindetail ×0,98–1,06. Nur die Kanten-Steilheit steigt (×1,16–1,50), und die kommt aus den Formen-Bändern.
3. **Die Haare werden weicher** (Ganzkörper ×0,76, Gegenlicht ×0,77, Dramatisch bis ×0,64).
   - Der Haut-Schutz `Hs` greift bei Farbton 8–110° und Buntheit > 0,012. Braunes und blondes Haar fällt da hinein, also werden die Details dort um 80–90 % gedämpft.
4. **Die Farbe läuft in die falsche Richtung.** Der Look will entsättigte Haut, gemessen wird sie aber um **8–17 % bunter** (`q.yz *= 1 + st·kF.w·0,22·wm…`, Mitten satter).
5. Licht „Automatisch“ im Modus Licht (Plastik-Schritt 50 %) ist mit ΔY 1,5–2,2 praktisch **unsichtbar**. Er steht aber neben Kunstwerk und wirkt dadurch wie ein Fehler.

### 1.2 Belichtung: kein Halt, die Tonwerte kippen

| 12 MP, Vorschau | Porträt | Ganzkörper | Gegenlicht | Landschaft |
|---|---|---|---|---|
| vorher p1 … p99 | 39 … 200 | 56 … 188 | 33 … 249 | 63 … 208 |
| +1 EV: Zeichnung Lichter / Umkehr ‰ | 0,80 / 8 | **0,42** / 0 | 0,75 / 0 | 0,64 / 12 |
| +2 EV: Zeichnung Lichter / Umkehr ‰ / p99 | 0,80 / **77** / 234 | 0,18 / 7 / 231 | 0,43 / 11 / 252 | 0,35 / **67** / 234 |
| +3 EV: Zeichnung / Umkehr / Form | 0,55 / **182** / ×0,57 | 0,23 / 11 / ×0,84 | 0,28 / 25 / ×1,02 | 0,38 / **110** / ×0,26 |
| +5 EV (Reglerende): Zeichnung / Umkehr / Form | 0,36 / **290** / ×0,16 | 0,18 / 38 / ×0,49 | 0,17 / 43 / ×0,38 | 0,18 / **239** / ×0,15 |
| 8 × Maske „Aufhellen“: Zeichnung / Umkehr / p1…p99 | 0,41 / 266 / 182…234 | 0,18 / 37 / 182…236 | 0,20 / 36 / 170…252 | 0,17 / 205 / 197…239 |
| −3 EV / −5 EV: p1 … p99 | 14…76 / 12…44 | 19…71 / 14…42 | 12…97 / 11…55 | 21…79 / 16…46 |
| neu geclippt (alle Fälle) | 0 % | 0 % | 0 % | 0 % |

- **Der Wächter wirkt über die ganze Kette.** Belichtung +1,8 EV in einem Schritt und 4 × Maske +0,45 EV ergeben in allen vier Szenen **bis auf die Stelle gleiche** Werte. Gerechnet wird einmal am Ende (`gl.js FS_WAECHTER`, Bezug: Bild nach der Retusche). Die einzelnen Schritte begrenzen sich nicht gegenseitig.
- **Er drückt aber nur weich zusammen und hält nie an.** Die Schulter beginnt bei 0,86 und geht bis 0,985, der Fuß hält mindestens 20 % des Ausgangswerts. Der Regler läuft weiter bis ±5 EV, Masken kommen mit ±3 EV × Menge 200 % auf ±6 EV. Es gibt keinen Halt und keine Meldung.
  - Die Zählung „neu geclippt“ steht deshalb immer auf 0. Trotzdem gehen Zeichnung und Form verloren: Form ×0,15, Umkehr bis 290 ‰. Das ist genau das, was der Nutzer als „gleißend“ und „keine echten Tonwerte mehr“ beschreibt (Bild `plan10/bilder/ganzkoerper-belichtung+3.png`: flach, pastell-grau).
- **Die Tonwerte kippen wegen des Farbraum-Teils im Wächter.** Kanäle über 252/255 werden zu einem *dunkleren* Grau-Anker gezogen (`a0 = vec3(mix(q.x, 0.5, 0.6), 0, 0)`). Helle, bunte Pixel (Haut, Himmel) werden dadurch dunkler als weniger helle Nachbarn. Das führt zu Umkehr und zu einem grauen Deckel: p99 klebt bei 233–234.
  - **Gegenprobe** mit einer Kopie, in der der Anker dieselbe Helligkeit hat (`plan10/exp-anker/`):

    | Fall | Umkehr heute | Umkehr Gegenprobe |
    |---|---|---|
    | Porträt +2 EV | 77 ‰ | 1,6 ‰ |
    | Porträt +3 EV | 182 ‰ | 4 ‰ |
    | Landschaft +2 EV | 67 ‰ | 0,15 ‰ |

    Bei Ganzkörper +1 EV steigt die Zeichnung in den Lichtern von 0,42 auf 1,08, und p99 erreicht 246–253 statt einem Grau bei 234. Damit werden die Lichter wirklich hell. Gerade deshalb braucht es zusätzlich den harten Halt.
- **Der Regler ist zu empfindlich.** −5…+5 EV verteilen sich auf die ganze Zeile, also etwa 0,025 EV je Pixel. Ein kurzer Wisch von 40 px ergibt schon +1 EV, und Ziehen addiert sich bei jedem neuen Wisch (`regler.js zeile()`).
- **Vorschläge stapeln sich.** `app.js vorschlagAnwenden()` hängt die Schritte bei **jedem** Tipp neu an:

  | „Licht und Farbe richten“ getippt | Porträt | Ganzkörper | Gegenlicht | Landschaft |
  |---|---|---|---|---|
  | 2× Farbton-Drift | 26° | 137° | 2° | 41° |
  | 5× Farbton-Drift | 76° | 124° | 3° | 137° |
  | 2× Fläche ≥ 235 | – | 46 % | – | – |
- **Wo eine Grenze nach den Testbildern läge.** Startwerte: Lichter-Zeichnung ≥ 0,75, Umkehr ≤ 3 ‰, neue Fläche ≥ 245 höchstens +1 %. Abdunkeln: Tiefen-Zeichnung ≥ 0,6, neue Fläche ≤ 10 höchstens +1 %.

  | Szene | Grenze heute (auf / ab) | Grenze mit Anker-Fix (auf / ab) |
  |---|---|---|
  | Porträt | +0,75 / −1,5 EV | +0,5 / −1,5 EV |
  | Ganzkörper | +0,5 / −1,5 EV | +0,75 / −1,5 EV |
  | Gegenlicht | 0 / −1,5 EV | 0 / −1,5 EV |
  | Landschaft | +0,5 / −1,5 EV | +0,5 / −1,5 EV |

  Im Gegenlicht ist globale Belichtung das falsche Werkzeug: Schon +0,25 EV legt 20 % Himmel über 245. Dort muss die App beim Halt „Motiv aufhellen“ anbieten (Maske Motiv, die Lichter bleiben).

### 1.3 Schärfe: in der Vorschau nicht zu sehen

| 12 MP | Porträt | Ganzkörper | Gegenlicht | Landschaft |
|---|---|---|---|---|
| **Schärfe auf einen Tipp** – Vorschau mittl. ΔY | 0,19 | 0,38 | 0,15 | 0,59 |
|   Feindetail Motiv / bei 428 pt / Haare | ×1,04 / ×1,03 / ×1,09 | ×0,98 / ×1,10 / ×1,03 | ×1,03 / ×1,00 / ×1,02 | ×1,04 / ×1,15 / – |
|   Kanten-Steilheit | ×1,13 | ×1,12 | ×1,04 | ×1,20 |
| 1:1-Ausschnitt 640 px: Feindetail / lok. Kontrast 8 px / Überschwinger | ×1,03 / ×1,21 / 0,75 % | ×1,00 / ×1,12 / 0,13 % | ×1,03 / ×1,11 / 0,41 % | ×0,99 / ×1,11 / 0,15 % |
| Zum Vergleich: Schärfen in Vorschau-Pixeln (CPU, Kasten r1 ×3, 80 %): Feindetail / Haare / Kanten | ×1,52 / ×1,67 / ×1,36 | ×1,31 / ×1,60 / ×1,49 | ×1,53 / ×1,44 / ×1,16 | ×1,46 / – / ×1,48 |

- **Warum man nichts sieht:** Die Schärfe wirkt auf Bänder, die in Quellpixeln festgelegt sind. Bei 12 MP zeigt die Vorschau fein/haare/textur nur zu etwa 20/36/61 % (1284 Gerätepixel) bzw. 9/16/27 % (428 pt), laut `L.bandSichtbarkeit`.
  - Die Auto-Werte sind mit fein 32–50 und haare 64–75 kräftig. Sie liegen aber in Bändern, die verkleinert verschwinden. Die sichtbaren Bänder textur (26–40) und kanten (28–38) sind schwach.
  - Wer das gesicherte 12-MP-Bild später auf dem Handy ansieht, sieht es ebenfalls verkleinert. Die feine Schärfe ist dann genauso unsichtbar.
- **Die Vorschau selbst ist weicher als nötig** (`verkleinern-10.json`). Sie liest das Arbeitsbild (2048 px, Kasten-Mittel aus 12 MP) und verkleinert dann noch einmal.
  - Die Kanten sind dadurch **9–15 % weicher** als bei einer Lanczos-3-Verkleinerung des 12-MP-Bildes und 4–6 % weicher als bei einem Kasten direkt aus 12 MP.
- Auch bei 1:1 ist der Gewinn klein (Feindetail ×0,99–1,03). Ein Teil davon kommt von den Testbildern: Gezeichnete Bilder haben wenig echtes Feindetail über dem Rauschen, und das Rauschen wird absichtlich entkernt. Das muss an echten Fotos nachgemessen werden.

### 1.4 Nebenbefund: Auto-Ton macht Haut grau (wichtig)

- „Licht und Farbe richten“ bzw. „Alles automatisch“ schätzt im Porträt „Licht etwa 3800 K, Farbstich ΔE 14“, mit **Sicherheit 0,9**.
- Dann macht es die Haut neutral: Wange (231, 184, 154) wird zu **(232, 233, 233)**, und der Hintergrund wird kräftig blau. Bild: `plan10/bilder/portraet-autoton-x1.png`.
- Haut-Buntheit: Porträt −91 %, Ganzkörper −53 %, Farbton-Drift dort 16°.
- Ursache: Die Grau- und Weißpunktsuche in `analyse.js wbIntern` nimmt hautfarbene Flächen als Graureferenz, wenn die Haut viel Fläche hat.
- Bei Gegenlicht und Landschaft ist der Fehler klein.

### 1.5 Ablauf und Bedienung (Code und Prüfbilder 0.8/0.9)

- **Elf Modi** in der unteren Leiste: Auto, Look, Licht, Schärfe, Bereiche, Haare, Hintergrund, Regler, Masken, Retusche, Zuschnitt. Bei 428 pt scrollt die Leiste, „Hintergrund“ ist abgeschnitten.
- **Doppelte Wege:**
  - Licht „Automatisch“ und Kunstwerk.
  - Bereiche und Masken→Farbe.
  - Haare und Hintergrund und die entsprechenden Masken.
  - Wer etwas sucht, weiß nicht, wohin.
- **Die Auswahl dauert lange:** Modus „Masken“ → „Neue Maske“ → Kachel. „Antippen“ ist ein eigenes Werkzeug. Ein Tipp ins Bild wählt sonst nichts aus.
- **Text statt Erklärung:** Im Modus Auto steht „Belichtung −1,2 EV empfohlen · Farbstich ΔE 11,5 · Analyse in 665 ms · 0,5 MP“. Was die App gemacht hat bzw. machen wird, steht dort nicht.
- **Kein sichtbarer Verlauf:** Die Schritte liegen im versteckten Ebenen-Blatt. Vorher/Nachher gibt es nur über Gedrückthalten oder die Vergleichslinie, und das muss man kennen.
- **Chip-Reihen scrollen waagerecht:** „Licht und Farbe richten“ ist bei 428 pt abgeschnitten.

### 1.6 Gesichter (Frage „Face-Swap“)

- Bildwerk tauscht **keine** Gesichter zwischen verschiedenen Personen. Das ist eine bestehende Regel (README, `personen.js`).
- Es gibt „Gesicht auffrischen“: Feine Details kommen aus eigenen Referenzfotos **derselben** Person. Davor und danach prüft ein Merkmal-Vergleich (SFace), ob es wirklich diese Person ist. Licht, Farbe und Form bleiben die des Fotos.
- Wie gut das Auffrischen ist, wurde in dieser Analyse **nicht** gemessen.
- Ein echter Face-Swap mit fremden Gesichtern wäre eine neue Grundsatzentscheidung (Einwilligung, Missbrauch) und gehört zuerst in den Funk.

## 2. Wie Profis arbeiten, und wie das im Browser geht

**Abwedeln/Nachbelichten (Dodge and Burn):**
- Üblich sind zwei Gradationskurven-Ebenen, eine hellt auf, eine dunkelt ab. Beide haben schwarze Masken, die man mit weichem Pinsel und wenig Deckkraft frei malt. Die Füllmethode „Luminanz“ hält die Hautfarbe.
- Alternativ nimmt man eine 50-%-Grau-Ebene im Modus „Weiches Licht“ oder „Ineinanderkopieren“.
- Man unterscheidet **Makro** (Volumen und Licht formen: Wangenknochen, Kiefer, Nasenrücken, Körperkonturen hell und dunkel) und **Mikro** (Unebenheiten der Haut in Pixelgröße angleichen).

**Frequenztrennung:**
- Das Bild wird in eine tiefe Ebene (Farbe/Ton, weichgezeichnet) und eine hohe Ebene (Struktur) geteilt.
- Licht und Ton bearbeitet man auf der tiefen Ebene, die Struktur bleibt. Die Quellen sehen beides als Ergänzung zu Dodge and Burn.

**Luminanzmasken:** Masken nach Helligkeitsbereich (Lichter, Mitten, Tiefen in Stufen). Damit gilt Abwedeln und Nachbelichten oder Kontrast nur für einen Tonbereich.

**Großradiger örtlicher Kontrast:** Unscharf maskieren mit großem Radius (etwa 30–100 px) und kleiner Menge (5–20 %). Das hebt den örtlichen Kontrast statt der Schärfe. Bei zu viel entstehen Halos.

**Hochpass-Schärfe / Detail-Look:**
- Eine Hochpass-Ebene mit 1–3 px in „Ineinanderkopieren“ oder „Weiches Licht“ schärft. Mit größerem Radius entsteht der „Detail-Look“.
- Der Hollywood-Look aus Workshops verbindet stark verstärkte, kantenerhaltende Details mit Entsättigung, nachbelichteten Rändern und abgewedeltem Licht auf Gesicht und Körper.
- Wie das in den Workshops genau gemacht wird (Ebenen-Rezepte), ließ sich **nicht** belegen. Übernommen wird deshalb nur das technische Prinzip. In der App steht kein Name.

**Technisch ist das eine kantenerhaltende Zerlegung in Basis und Detail:** Basis = geführter oder bilateraler Filter auf der Log-Helligkeit, Detail = Bild − Basis. Das Detail wird verstärkt, die Basis bekommt die Kurven fürs Licht. Dazu:
- Durand & Dorsey 2002, „Fast Bilateral Filtering for the Display of HDR Images“
- Farbman et al. 2008, „Edge-Preserving Decompositions for Multi-Scale Tone and Detail Manipulation“
- Paris, Hasinoff, Kautz 2011, „Local Laplacian Filters“, und die schnelle Fassung von Aubry et al. 2014
- He, Sun, Tang, „Guided Image Filtering“ (2010/2013), ist schon in `gl.js`/`labor.js` eingebaut.

**Echtzeit bei 12 MP im Browser:**
- Die teuren Basen werden **einmal je Bild auf dem Arbeitsbild** (2048 px) gerechnet. Der Weg `ctx.karte` existiert schon.
- Auf volle Auflösung kommen sie über geführtes Hochrechnen der Filter-Koeffizienten (Chen et al. 2016, „Bilateral Guided Upsampling“). Das passiert beim Sichern in Kacheln.
- Ein Regler-Zug kostet dann nur den letzten Durchgang. Radien, die sich auf die Bildgröße beziehen statt auf Pixel, sehen in Vorschau und Export gleich aus.
- WebGL lohnt sich hier: Das sind Vollbild-Durchgänge auf rgba16f, und die laufen schon so.

**Bedienung bei Profi-Apps (allgemeine Muster):**
- Automatische Masken für Motiv, Himmel, Hintergrund und Personen, bei Personen mit Teilen (Gesichtshaut, Körperhaut, Augenbrauen, Augenweiß, Lippen, Zähne, Haare, Kleidung).
- Bearbeitungen als sichtbare Liste, die man einzeln an- und ausschalten kann.
- Vorher/Nachher per Tipp oder Gedrückthalten.
- Ein Hauptregler je Werkzeug, die Feinheiten einklappbar.

Quellen:
- [Fstoppers: Dodge & Burn mit Kurven](https://fstoppers.com/post-production/ultimate-guide-dodge-burn-technique-part-3-curves-setup-more-9281)
- [CreativeLive: nicht-destruktives Dodge & Burn](https://www.creativelive.com/blog/dodging-burning-images-photo-editing/)
- [SLR Lounge: Mikro-Dodge-&-Burn](https://www.slrlounge.com/how-to-micro-dodge-burn-skin-in-adobe-photoshop/)
- [Fstoppers: Dodge & Burn vs. Frequenztrennung](https://fstoppers.com/photoshop/dodge-and-burn-versus-frequency-separation-which-better-581270)
- [Adobe: Frequenztrennung](https://www.adobe.com/products/photoshop/frequency-separation.html)
- [Wikipedia: Unsharp masking (örtlicher Kontrast mit großem Radius)](https://en.wikipedia.org/wiki/Unsharp_masking)
- [Adobe Hilfe: Maskieren mit KI (Personen-Teile)](https://helpx.adobe.com/lightroom-cc/web/edit-photos/apply-masks/mask-with-ai.html)

## 3. Bausteine 1.0 (Datei · Funktion · Prüfkriterium)

Die Zielwerte sind **eigene Startwerte**, abgeleitet aus den Messungen oben. Sie müssen an echten Fotos bestätigt werden. Abnahme-Skript ist `plan10/mess-10.js`, dazu die bestehende `pruef10/pruef-abnahme.js` (10 Szenen) als Regressionsprüfung.

### A. Harte Tonwert-Grenze über alle Schritte (zuerst, alles andere baut darauf)

| # | Datei · Funktion | Was | Prüfkriterium |
|---|---|---|---|
| A1 | `gl.js FS_WAECHTER` | Der Farbraum-Teil zieht zu einem Anker **gleicher Helligkeit** (`a0 = vec3(q.x, 0, 0)`). Bisher ist der Anker dunkler. Der Wächter bleibt als letzte Sicherung. | +2 EV: Umkehr ≤ 3 ‰ in allen 4 Szenen (Gegenprobe: 0,15–2,8 ‰). Kein neues Clipping. Farbton ≤ 1,5° |
| A2 | neu `grenze.js` (rein, Node-testbar, ≈ 150 Zeilen) + `sw.js DATEIEN` | `tonPruefung(vorher, nachher, maske?)` auf 128–160 px gibt `{ ok, lichterZeichnung, umkehr, neuHell, neuDunkel, tiefenZeichnung, grund }` zurück. Startwerte: Lichter-Zeichnung ≥ 0,75, Umkehr ≤ 3 ‰, neue Fläche ≥ 245 ≤ 1 %, Tiefen-Zeichnung ≥ 0,6, neue Fläche ≤ 10 ≤ 1 % | Node-Test mit den Messreihen aus `grenze-10.json`: liefert die Grenzen der Tabelle in 1.2 (±0,25 EV) |
| A3 | `gl.js rendereMini(…, { ohneWaechter, ref })` | Ein Aufruf liefert das Bild vor dem Wächter und den Bezug (Stufen < WB) in Mini-Größe | Ein Aufruf mit 160 px ≤ 15 ms auf dem iPhone (**noch zu messen**) |
| A4 | `regler.js zeile()` + `app.js setzeRegler` | Bei `start` sucht die App für die Regler Belichtung, Weiß, Lichter, Tiefen, Schwarz, Kontrast per Halbierung (≤ 6 Mini-Renders) den erlaubten Bereich über die **ganze Kette**. Beim Ziehen bleibt der Wert am Rand stehen. Die Zeile zeigt eine Markierung und „Grenze erreicht“. Beim Gegenlicht kommt der Chip „Motiv aufhellen“ dazu. | Playwright: 3× über die ganze Zeile ziehen → der Wert bleibt an der Grenze, Hinweis sichtbar. In allen Szenen Lichter-Zeichnung ≥ 0,75 und Umkehr ≤ 3 ‰ |
| A5 | `app.js aendere(…, { mitGrenze })` | Tipp-Aktionen (Vorlagen, Masken-Menge/Belichtung, Bereich-Belichtung, Kunstwerk-Stärke, Vorschläge): Verletzt das Ergebnis die Grenze, nimmt die App die Stärke dieses Schritts per Halbierung zurück und meldet „auf 70 % begrenzt – Grenze erreicht“ | 8 × Maske „Aufhellen“ und Menge 200 % +3 EV: alle Grenzwerte gehalten |
| A6 | `app.js vorschlagAnwenden` | Jeder Schritt bekommt das Merkmal `vorschlag: id`. Ein zweiter Tipp nimmt ihn heraus, wie ein Schalter mit `aria-pressed`. Es wird nie doppelt angehängt. | 5 Tipps ergeben denselben Zustand wie 1 Tipp, Farbton-Drift ≤ 1,5° |
| A7 | `regler.js` Belichtung | Die volle Zeilenbreite deckt nur den erlaubten Bereich ab (statt ±5 EV). Das Ziehen wird feiner. *Sichtbar anders → im Funk vorschlagen.* | ≥ 120 px Zeile je 1 EV |

### B. Kunstwerk „Licht & Kontur“ (Dodge and Burn auf einen Tipp)

| # | Datei · Funktion | Was | Prüfkriterium (Vorschau 1284, 12 MP) |
|---|---|---|---|
| B1 | `labor.js KUNST_STILE` + `modi.js MERK.kunst.stil` | Neuer Stil `kontur` wird Standard beim ersten Tipp. Arbeitsname in der App: „Licht & Kontur“. *Name und Reihenfolge im Funk vorschlagen.* Die anderen Stile bleiben. | – |
| B2 | Shader `kunst`: Licht lenken | Das Nachbelichten der Umgebung folgt der **Motiv-Maske** (Kanal R der Motiv-Karte, weich ≈ 3 % der kurzen Seite) statt nur dem breiten Spot. Abgewedelt wird über die Licht-Karte (`dbKarte`): Die Lichtseite der Formen wird heller, die Schattenseite tiefer, Ränder werden nachbelichtet. Startwerte: Motiv +0,45 EV, Umgebung −0,9 EV, Rand −0,7 EV. Begrenzt wird über A2. | Trennung Motiv − Umgebung **≥ +12** (Porträt, Ganzkörper, Landschaft). Gegenlicht: Motiv ≥ +10 heller, Himmel unverändert. Halo (`aura`) ≤ 3 Stufen |
| B3 | `labor.js` neue Karte `ctx.karte('labor-detail')` | Kantenerhaltende Basis/Detail-Zerlegung auf Log-Helligkeit mit zwei geführten Filtern (r ≈ 0,4 % und 1,5 % der kurzen Seite, **bezogen auf die Bildgröße**). Gerechnet einmal je Bild auf dem Arbeitsbild, beim Export geführt hochgerechnet. Detail ×1,6–2,2 im Motiv, ×1,2 in der Umgebung. Rauschen wird entkernt, Überschwinger bleiben auf das örtliche Min/Max geklemmt (wie heute). | lok. Kontrast 32 px **≥ ×1,5**, Kanten-Steilheit **≥ ×1,5**, Feindetail bei 428 pt ≥ ×1,3. Überschwinger ≤ 1,5 % |
| B4 | Shader `kunst` Haut/Haar | Die Haut behält Struktur (Detail ×1,25 statt fast 0). Haare sind vom Haut-Schutz ausgenommen: Klassen-Karte „Haare“, wenn vorhanden, sonst dunkel/hell-texturierte Pixel mit hoher Band-Energie. | Haare **≥ ×1,15** (heute ×0,64–1,14). Haut-Feindetail ≤ ×1,3 |
| B5 | Shader `kunst` Farbe | Der Stil entsättigt: Haut −25 %, sonst −15 %, Lichter neutraler. Der Feinregler „Farbtiefe“ führt zurück zu satten Farben. | Haut-Buntheit **−15…−35 %** (heute +8…+17 %). Farbton ≤ 1,5° |
| B6 | `labor.js kunstVorbereiten` | Einmessen auf das Ziel des neuen Stils (lok. Kontrast ×1,55, Trennung) und auf die Grenze A2. Weiterhin 3 Schritte, ohne eigenen Rückgängig-Schritt. | Mittl. ΔE00 beim ersten Tipp ≥ 6. Clip neu ≤ 0,05 %. Umkehr ≤ 3 ‰ |
| B7 | `modi.js licht()` | Chip „Automatisch“ (Plastik 50 %, unsichtbar) entfällt. Der Modus zeigt Kunstwerk und die Pinsel Abwedeln/Nachbelichten. *Im Funk vorschlagen.* | – |
| B8 | Leistung | Neu: 2 geführte Filter je Bild auf 2048 px, je Regler-Zug ein Lookup mehr | iPhone (**zu messen**): Kunstwerk sichtbar ≤ 0,8 s, Ziehen ≥ 30 Bilder/s. Heute Software-GL: sichtbar 0,22–0,29 s, eingemessen 0,69–0,78 s, Vorschau-Render 0,52–0,57 s |

### C. Schärfe sofort sichtbar

| # | Datei · Funktion | Was | Prüfkriterium |
|---|---|---|---|
| C1 | `labor.js BAENDER`, `schaerfeEinTipp`, Shader `mehrband` | Neue Bänder **im Bildmaßstab**, die bei Ansicht als ganzes Bild sichtbar sind: „Struktur“ (σ ≈ 0,06 % der langen Seite, ≈ 2,5 px bei 12 MP) und „Kontur“ (≈ 0,25 %). Auto-Werte kräftig, Halo-Bremse und Rausch-Entkernung wie heute. fein und haare bleiben für 1:1. | Vorschau: Kanten-Steilheit **≥ ×1,35**, Feindetail bei 428 pt ≥ ×1,3, Haare ≥ ×1,3 (Vergleich CPU: ×1,16–1,49 / ×1,29–1,44 / ×1,44–1,67). Haut ≤ ×1,15. Überschwinger bei 1:1 ≤ 1,5 % |
| C2 | `gl.js FS_EINLESEN` / Vorschau-Pfad | Die Vorschau wird bei Verkleinerung aus dem vollen Bild bzw. mit schärferem Filter gerechnet (Lanczos-artig bzw. bikubisch statt doppeltem Kasten). Kein künstliches Nachschärfen. | Vorschau-Kanten ≥ ×1,09 gegen heute (Lanczos-3-Abstand 9–15 %). Keine Treppchen, kein Flimmern beim Zoomen |
| C3 | `modi.js einsZuEinsKnopf` → automatisch | Nach Tipp auf Schärfe oder Kunstwerk erscheint für ≈ 2,5 s eine runde 1:1-Lupe am Detailpunkt (`L.detailPunkt`, `app.zeigeEinsZuEins` bzw. `rendereLupe`), links Vorher, rechts Nachher. Sie blendet nur per opacity ein und aus. *Sichtbar neu → im Funk vorschlagen.* | Lupe erscheint ≤ 0,3 s nach dem Tipp. Tippflächen ≥ 44 px. Keine Konsolenfehler |
| C4 | `app.js` Sichern-Blatt | Option „Fürs Teilen schärfen“ beim Sichern in verkleinerter Größe (z. B. 2048 px). Geschärft wird in der Ausgabe-Größe. | Kanten-Steilheit im verkleinerten Export ≥ ×1,3 gegen ohne |

### D. Ablauf, der sich erklärt (sichtbar anders → **erst im Funk vorschlagen**, dann bauen)

| # | Datei · Funktion | Was | Prüfkriterium (Playwright 428×926, 926×428, 760×1000) |
|---|---|---|---|
| D1 | `app.js` + `index.html` | **Rezept-Leiste** über den Werkzeugen. Jeder Schritt ist ein Chip mit Symbol und Klartext („Licht & Kontur“, „Haut heller“, „Schärfe“). Tipp schaltet an/aus, Gedrückthalten zeigt das Vorher dieses Schritts, Wischen löscht. Daten: `doc.schritte` (gibt es schon). | Schritt aus- und einschalten mit 1 Tipp. Liste bei 20 Schritten flüssig |
| D2 | `app.js MODI` | Untere Leiste mit 6 statt 11 Einträgen: **Auto · Licht · Details · Bereiche · Look · Mehr** (Regler, Retusche, Zuschnitt). „Bereiche“ fasst Bereiche, Haare, Hintergrund und Masken zusammen. Die Werkzeuge bleiben, nur die Wege werden kürzer. | Alle 6 ohne Scrollen sichtbar bei 428 pt. Tippflächen ≥ 44 px |
| D3 | `maskenui.js` + `masken.js` neu `wasIstHier(punkt)` | **Ins Bild tippen wählt aus.** Die App zeigt nahe am Finger, was dort ist, sortiert nach Klassen-Karte, Himmel-Erkennung und Farbe: „Haut (ganze Person) · Person · Haare · Kleidung · Himmel · Hintergrund · diese Farbe“. Die erste Wahl ist sofort aktiv, die rote Maske blinkt, eine passende Vorlage wirkt schon (Heller/Dunkler/Plastisch). | Foto → „Haut heller“ in **2 Tipps**. Foto → „Himmel dunkler“ in 2 Tipps. Haut-Treffer ≥ 0,9 wie `rein-test` |
| D4 | `app.js analyseText` → Karten | Klartext statt Technik. Jede Aktion bekommt einen Satz mit Mini-Vorschau. Beispiel „Kunstwerk: Gesicht +0,4 Blenden, Hintergrund −0,9, Details ×1,6, Haut −25 % Farbe“, die Werte kommen aus der Mini-Messung. | Kein „EV/ΔE/ms“ in der Grundansicht |
| D5 | `app.js` nach dem Öffnen | Drei große Karten mit Live-Mini: „Automatisch verbessern“, „Licht & Kontur“, „Bereich antippen“ | Foto → Kunstwerk in 1 Tipp |
| D6 | `gl.js` Vergleichslinie | Nach jeder Ein-Tipp-Aktion wischt die Vergleichslinie einmal von rechts nach links (≈ 1 s, Uniform `teil`, kein Umbau des Layouts) | Läuft flüssig, abschaltbar im Menü |

### E. Nebenbefund Auto-Ton

| # | Datei · Funktion | Was | Prüfkriterium |
|---|---|---|---|
| E1 | `analyse.js wbIntern`/`autoTonIntern` | Hautfarbene Pixel und Gesichtsflächen zählen nicht für Grau- und Weißpunkt. Danach eine Plausibilitätsprüfung: Haut-Farbton (OKLCh) muss 20–75° bleiben und darf ≤ 25 % Buntheit verlieren. Sonst wird der Weißabgleich abgeschwächt und die Sicherheit < 0,6 gesetzt, damit „Alles automatisch“ ihn auslässt. | Porträt/Ganzkörper: Haut-Buntheit −15…+15 %, Farbton Haut ≤ 3°. Gegenlicht/Landschaft unverändert (±1°). `pruef-abnahme.js` ohne Rückschritt |

## 4. Reihenfolge und Abschluss

1. **A + E + A6** (Grenze, Vorschläge, Auto-Ton): Das ist die Grundlage, etwa 1 Sitzung. Danach `mess-10.js`/`grenze-10.js` wiederholen.
2. **B + C1–C2** (Licht & Kontur, Schärfe im Bildmaßstab, schärfere Vorschau): etwa 1 Sitzung. Abnahme mit `mess-10.js` (Zielwerte oben) und `pruef-abnahme.js` (10 Szenen, kein Rückschritt bei Clip/Farbton/Halo).
3. **D + C3 + A7 + B7** erst nach Xanders Okay im Funk, weil die Oberfläche sichtbar anders wird. Etwa 1 Sitzung.
4. Abschluss:
   - `typen.js VERSION` auf 1.0.0 setzen.
   - `sw.js SCHALE` auf `bildwerk-schale-v14` setzen und `grenze.js` in `DATEIEN` aufnehmen.
   - README-Abschnitt 1.0 schreiben.
   - Playwright in drei Größen laufen lassen.
   - **Zeiten auf dem iPhone messen** (Grenz-Suche, Kunstwerk, Ziehen).

## 5. Offen / unsicher

- Alle Messungen beruhen auf gezeichneten Testbildern. Echte Fotos haben mehr Feindetail, deshalb sind die 1:1-Werte der Schärfe hier zu niedrig. Die Zielwerte sind Startwerte und müssen an echten Fotos geprüft werden.
- Zeiten auf dem iPhone sind nicht gemessen. Software-GL sagt nichts über die Geräte-GPU.
- Die Grenzwerte (Lichter-Zeichnung 0,75, Umkehr 3 ‰, +1 % Fläche) sind eine eigene Festlegung. Im Gegenlicht hält die globale Belichtung damit sofort an. Das ist gewollt, dann führt die App zu „Motiv aufhellen“.
- Den Hollywood-Look aus Workshops gibt es nicht als belegtes Rezept. Gebaut wird das Prinzip: kantenerhaltende Detail-Verstärkung, gelenktes Licht, Entsättigung. In der App steht kein Name.
