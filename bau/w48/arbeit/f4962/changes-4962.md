## 4.96.2 — MS 2000: Verzerrer „Falter“ braucht nur noch etwa so viel Rechenzeit wie „hart“ · 29.11.2026

- **Falter schneller, gleicher Klang:** Der DRIVE-Typ **Falter** (Seite 07D/07E) rechnet anders, klingt aber gleich: Der Unterschied zum alten Klang liegt bei höchstens −104 dB, also weit unter der Hörschwelle. Beim Aufdrehen wird er weiter stetig heller, der Pegel bleibt gleich, Knacksen und gefaltete Fremdtöne wie bisher.
- **Mehr Luft für Stimmen:** Eine Falter-Stimme kostet jetzt etwa so viel wie eine Stimme mit „hart“ oder „weich“. Vorher kostete sie gut das Doppelte.
- Unverändert und bitgleich: DRIVE aus, weich und hart, Filter 2, alle Routings, alle alten Klänge und Projekte, die anderen Engines, die Oberfläche.

### Für Prüfer (Leistung MK11-09, Falter)

**Bau:** `python3 scratchpad/f4962/build.py <eingang 4.96.1, md5 0b54465f2356e5f4977fd6f342bbdbb4> <ausgang>` (Teile `wk_fal.js`, `wk_falc.js`), zweimal bitgleich, md5 37537096ce99b768014f3e6d6aba22bf, 7 391 036 B (+2,4 KB). Geändert ist nur der Worklet-Block `sq-worklet-src` und `VERSION`. `sq-mk-src` ist unverändert, `sw.js` auch (kein Versionszähler).

**Ursache der +37 %:**
- Je Abtastwert liefen zwei `Math.round` (Bereichsreduktion des Sinus), ein Sinus-Polynom 7. Grades mit Faltung und in der Klemm-Stufe zwei ADAA-Divisionen. Das gilt auch dann, wenn die Klemme gar nicht greift (Q = 1, also STÄRKE bis 64).
- In der Node-Messung (vm-Kontext) kostet jeder Zugriff auf `Math` oder auf eine globale `function` rund 25-mal so viel wie im Browser (Abfangschicht des vm-Moduls, gemessen 600 statt 58 ms je 10⁷ Aufrufe). Deshalb kostete der Falter dort ×8,6 von „hart“, im Hauptkontext dagegen ×2,3.

**Änderung (nur `mkDrF`, neu `mkDrQ`, ein Aufruf in `mkF2`):**
- **Sinus aus Tabelle:** 1024 Punkte, linear interpoliert, Fehler < 5·10⁻⁶. Die ADAA-Produktform sin(m)·sinc(h) bleibt. sinc wird mit 1 − h²/6 genähert (für |h| < 0,32 rad, Fehler < 10⁻⁴), darüber genau. Im Abtastwert gibt es keinen `Math`-Aufruf mehr; die Hilfen sind `const`-Pfeilfunktionen.
- **Klemm-ADAA ohne Division im Normalfall:** Liegen beide Punkte innen, gilt der Mittelwert (mathematisch gleich). Liegen beide auf derselben Seite, gilt ±1. Nur beim Übergang wird geteilt (`mkFCA`).
- **Zwei Schleifen:** Bei Q = 1 läuft `mkDrF` ganz ohne Klemm-Logik (Mittelwert), sonst `mkDrQ`. `mkF2` wählt zwischen beiden. Lag die Weiche in `mkDrF` selbst, wurde dessen Schleife um 60 % langsamer, sobald auch `mkDrQ` lief (gemessen 7 → 12 ms).
- **12-kHz-Tiefpass vor dem Falter** als Biquad statt TPT-SVF: gleiche Übertragungsfunktion, 7 statt 12 Rechenschritte.
- In `mkF2` stehen in der DRIVE-Zeile `Math.min`/`Math.max` jetzt als Vergleich da: gleiche Werte, je Block.
- Zustände wie bisher: `v.du`, `v.dv`, `v.dc` und `v.dd[0..17]`, Löschen unter 1e-15 am Blockende.

**Klang (Node-Offline, App-Worklet; Skripte `scratchpad/f4962/t/`):**

| Prüfung | 4.96.1 | 4.96.2 |
|---|---|---|
| Abstand neu/alt, 27 Klänge, DRIVE 0–127 (`ft`) | – | max \|Δ\| 3,5·10⁻⁶, höchstens −104 dB |
| Gefaltete Energie Säge C5, DRIVE 32/64/96/127 | −52,6 / −50,3 / −47,4 / −47,1 dB | gleich (Grenze −45) |
| Säge C6, DRIVE 32/64/96/127 | −49,9 / −46,7 / −41,1 / −40,4 dB | gleich |
| Helligkeit Sinus C4, DRIVE 0…127 in 1er-Schritten | monoton, 263 → 819 → 1255 Hz | monoton, Abweichung 0,000 % |
| Pegel gegen aus | ≤ 0,04 dB | ≤ 0,04 dB |
| M-KLICK: DRIVE-Sprünge 0↔127, 40→100, 64→127; Typ Falter↔hart, Falter→aus | ≤ 1,2 dB | ≤ 1,2 dB (je Fall gleich) |
| Patch LFO1 → VERZERRER, Seq → DRIVE | – | −135 / −111 dB Abstand |
| Sauberkeit: 36 Extremfälle (alles 127, Rauschen, Reso 127, alle Routings) | – | NaN 0, Denormale 0, Spitze 0,45 |
| MK11-Abnahme `nt2` (MK11-02 … 08, SAUBER) | ALLES OK | ALLES OK, Ergebnisdatei identisch |
| Bitgleich `bt` (80 Klänge: weich/hart/aus, Filter 2, Patch/Seq auf DRIVE, Typwechsel), `nt1` (60 Zufallsklänge) | – | max \|Δ\| 0 |

**Rechenzeit:** 4 Stimmen, Muster wie MK11-09 (Akkord C3–E4, alle 0,5 s neu), Aufschlag je Stimme gegen „ohne Filter 2/Drive“. Jede Datei läuft in einem eigenen Prozess, die Einstellungen wechseln sich ab, gemessen wird CPU-Zeit, 2 × 31 Runden. Angegeben ist der Median der Runden, in Klammern das Verhältnis der Minima. Die Maschine streut um ±20 % und mehr (andere Prozesse).

| Messung | Falter (DRIVE 64) | Falter DRIVE 127 | hart / weich (bitgleich, zum Vergleich) |
|---|---|---|---|
| **Node-Offline wie MK11-09 (vm)**, 4.96.1 | +44,8 / +45,1 % (+48,0 / +47,3 %) | +45,8 / +42,8 % | +9 / +8 % |
| **Node-Offline wie MK11-09 (vm)**, 4.96.2 | **+5,9 / +7,7 % (+3,6 / +9,8 %)** | **+8,6 / +10,4 % (+5,0 / +9,1 %)** | +3,5…7,8 % |
| Hauptkontext (wie im Browser), 4.96.1 → 4.96.2 | +51,7 / +54,3 → +29,9 / +34,9 % | +53,1 / +53,8 → +43,3 / +41,6 % | +25…29 % |
| Chromium, Offline-Rendern, 2 × 16 Runden, 4.96.1 → 4.96.2 | +34,5 → +20,5 % (Minima +47,2 → +13,0 %) | +42,1 → +25,6 % | +19…22 % |
| Befehle (valgrind, Hauptkontext, einfädig), 4.96.1 → 4.96.2 | +48,3 → +32,5 % | +41,7 → +36,3 % | +35…37 % |
| Nur die Verzerrer-Funktion, Hauptkontext, ms je 10 s und Stimme | 14,6 → 8,7 (hart 6,4…7,1) | 14,6 → 11,2 | – |
| Nur die Verzerrer-Funktion, vm | 61,7 → 7,4 (hart 7,5…7,7) | 67,6 → 9,6 | – |

**Lesart:**
- MK11-09 (Verzerrer ≤ +10 %, Node-Offline) ist jetzt für alle drei Typen erfüllt. Beim Falter mit DRIVE 127 liegt ein Lauf bei +10,4 %, also an der Grenze.
- Die vm-Messung bläht den Kern um etwa das Dreifache auf: Kern 160 statt 33 ms je 10 s und Stimme, weil `tg()` fünfmal je Abtastwert als globale Funktion aufgerufen wird. Dadurch wirken dort alle Aufschläge kleiner, als sie im Browser sind.
- Im Browser (Hauptkontext, Befehle, Chromium) kosten alle drei Typen etwa +20…35 %. Der Falter liegt jetzt bei hart und weich, vorher deutlich darüber.
- Der größere Teil dieser +20…35 % kommt nicht von der Verzerrung selbst, sondern vom gemeinsamen Weg Filter 2/Drive (`mkF2`): eigener Block-Durchlauf und eine zweite Kopie der Filter-1-Schleife. Im Profil von 8 s Audio kosten `mkDrC` rund 17 ms und `mkDrF` rund 23 ms. Der Weg selbst kostet rund 45 ms gegenüber dem Kern.

**Pflicht:**
- „MS 2000“ genau 1× (`MK_LABEL`), „  live: true,“ genau 1×
- Gerätewörter 0, Markenwörter im AM-Teil 0, Worklet ASCII
- 38 Skript-Blöcke `node --check` ohne Fehler
- Rauchtest in 428 × 926, 926 × 428 und 760 × 1000: Laden, ▶/■ per Touch, Menü, MS-2000-Platte – keine Konsolenfehler
- Chromium-Renders mit Falter ohne Fehler

**Offen:**
- **Vorschlag, nicht gebaut:** den gemeinsamen Filter-2/Drive-Weg in `mkF2` zusammenlegen (ein Durchlauf statt zwei, Filter-1-Schleife nur einmal). Das würde weich, hart, Falter und Filter 2 im Browser grob um die Hälfte ihres Aufschlags entlasten. Bitgleich ist das machbar und prüfbar mit `bt`/`nt1`, gehört aber nicht zu diesem Auftrag.
- Die Leistungs-Probe der App (Menü → Info) hat weiter keinen eigenen Falter-Fall.
- iPhone-Werte fehlen weiter.
- Die Node-Messung sollte künftig auch im Hauptkontext laufen (`HAUPT=1` in `scratchpad/f4962/t/wkload.cjs`), sonst täuscht sie bei `Math` und globalen Funktionen.

