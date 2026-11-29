## 4.96.0 — MS 2000: dritte Hüllkurve, Formant-Oszillator und bis zu 8 Stimmen (Pakete MK12 und MK13) · 28.11.2026

- **Formant – ein Oszillator, der Vokale singt:** Auf Seite **05 OSC 1** gibt es bei **WELLE** jetzt **Formant**. **STEUER 1** formt den Mund stufenlos von **a** über **e**, **i**, **o** bis **u**. Die Kopfzeile zeigt, wo man gerade ist, z. B. „STEUER 1 (VOKAL) 041 · VOKAL e→i“. **STEUER 2** lässt LFO 1 den Vokal bewegen („wah-wah“). Der Formant klingt in allen Lagen etwa gleich laut wie eine Säge. Sehr hohe Töne werden etwas offener, wie bei einer Sängerin. Er geht auch als **Träger im Vocoder**.
- **HK 3 – eine dritte Hüllkurve je Timbre:** Seite **10 EG 1** hat ab **10F** die Ebene 2 mit **HK 3**. Die Anzeige schreibt „10F EB2 EG 3“, die Regler sind ATTACK, DECAY, SUSTAIN, RELEASE und NEUSTART. HK 3 bewegt nur, was man ihr zuweist:
  - im **VIRTUAL PATCH** als Quelle **EG 3** (die EG-1-LED blinkt dann, weil die Platte keine eigene LED hat),
  - als Hüllkurve von **Filter 2**: **08M F2-HK** schaltet jetzt zwischen EG 1 und EG 3,
  - im **Mod-Sequenzer** über vier neue Ziele: HK 3 ATTACK, DECAY, SUSTAIN und RELEASE, auch mit „Bewegung aufnehmen“.
- **STIMMEN-ZAHL – 4 oder 8 Stimmen je Spur:** Seite **03 VOICE**, Eintrag **03E** (Ebene 2): 4 wie das Original oder 8.
  - Bei 8 teilt **01 COMMON → STIMMEN** die zwei Timbres in **2+6, 4+4 oder 6+2**.
  - Unison stapelt bei 8 alle 8 Stimmen, gleichmäßig verstimmt und etwas leiser je Stimme, damit es nicht lauter wird.
  - Umschalten bei gehaltenen Tönen blendet weich über.
  - Die **SPIEL-Anzeige** der Platte zeigt „8St“. Ist es wegen viel Rechenlast gerade nur 4, steht dort „4St!“.
  - Wo im Kopf Platz ist (quer, Kopfzeile sichtbar), steht dort zusätzlich „8 St“ bzw. „4 St (Begrenzer)“.
- **Schutz für das iPhone:** Bei viel Rechenlast (Begrenzer-Stufe 1) spielen neue Noten wieder mit höchstens 4 Stimmen, bis die Last sinkt. Gespeichert wird dabei nichts anders.
  - Die **Leistungs-Probe** (Menü → Info) hat den neuen Fall **„8 Stimmen“**: 4 Spuren mit je 8 Stimmen, Akkorde mit 8 Tönen.
  - Zeigt die Probe auf dem Gerät mehr als 0,40 Last oder Aussetzer, merkt sich die App das **für dieses Gerät**. Dann klingen 8 Stimmen nur auf höchstens 2 MS-2000-Spuren gleichzeitig, weitere Spuren spielen mit 4. Ihre Anzeige sagt „4St!“.
- **Würfel 🎲** kann jetzt auch den Formant-Oszillator wählen.
- **Hilfe** (Menü → Hilfe): neue Zeilen HK 3, FORMANT und STIMMEN-ZAHL. Beim ersten Antippen der neuen Werte erscheint ein kurzer Hinweis in der Kopfzeile.
- **Alte Klänge und Projekte** klingen bitgleich. Die neuen Felder sind neutral (HK 3 ohne Zuweisung, `vmax` 4), das Speicherformat bleibt 5.
  - **Achtung, ältere Fassungen:** Wer einen Klang mit Formant, HK 3 oder 8 Stimmen in 4.95 oder älter öffnet, verliert dort diese Einstellungen. Dort wird z. B. Formant zur Säge und HK 3 fällt weg. Solche Projekte bitte nur in 4.96 oder neuer öffnen.

### Für Prüfer (MK12 und MK13, Nachtrag 3)

**Bau:** `apply.py <eingang 4.95.0, md5 f1be0950356cb182a044a56af5c2068d> <ausgang>` mit den Teilen `wk_fmt.js`, `wk_osc8.js`, `apply_main.py` und `apply_ui.py`.
- Zweimal bitgleich gebaut. Ausgang 7 386 661 B, also **+13,2 KB** (Budget MK12 +22 KB, MK13 +10 KB).
- Pflichtprüfungen bestanden:
  - „MS 2000“ genau 1× (nur `MK_LABEL`), „  live: true,“ genau 1×.
  - Gerätewörter 0, Markenwörter im AM-Teil (`sq-mk-src`, Worklet) 0.
  - Worklet nur ASCII.
  - Alle 38 Skript-Blöcke `node --check` ohne Fehler.
  - Keine neue `@font-face`, keine neuen Bild-Daten.
  - `sw.js` unverändert (kein Versionszähler).

**DSP (Worklet `eng 3`):**
- **EG 3** (`t[].e3` {a, d, s, r, rst}, neutral wie EG 1):
  - Derselbe Hüllkurven-Kern wie EG 1/EG 2 (W-06), gerechnet je Stimme und 128er-Block.
  - Patch-Quelle s 8, `f2.egs` 3.
  - Seq-Ziele 37–40 (`MKW.SQT`). `MK_SQN` geht von 37 auf 41, die Sonder-Stelle der Speicherwellen-Wahl wandert mit.
  - Eigene Seq-Hüllkurve je Stimme (`sqEnv3`).
- **Formant** (OSZ 1 Welle 8, W-44):
  - Quelle ist der Glottis-Puls der Stimmwelle (Rosenberg, polyBLAMP an der Schließecke, Öffnungsquotient `vowOQ` 0,6, unter C4 mit der Tonhöhe kleiner).
  - Er läuft in **4 parallele TPT-SVF-Bandpässe** F1–F4. Bandbreiten 80/90/120/150 Hz (`MKW.fmtB`), Vorzeichen abwechselnd, damit zwischen den Formanten keine Kerben entstehen. g kommt aus `GTAN`.
  - g, a1 und der Pegel werden je Sample über den 128er-Block interpoliert.
  - STEUER 1 morpht a → e → i → o → u, logarithmisch in Hz (MK7-Tabelle `MKW.VOW`, Peterson & Barney). STEUER 2 ist die LFO-1-Tiefe über `MKW.form`.
  - Pegel der Formanten zueinander: wie eine Kaskade der Resonatoren mit Lippen-Abstrahlung (+6 dB/Okt).
  - Liegt der Grundton über der doppelten Bandbreite eines Formanten, wird diese Bandbreite auf f0/2 verbreitert (`fmtBw` 0,5). Sonst schwankt der Pegel bei hohen Tönen je Vokal um ±15 dB.
  - **Pegelausgleich:** Eine Tabelle Morph × Tonhöhe (33 × 7, C1–C7) wird beim Laden des Worklet-Moduls einmal gerechnet (≈ 4,6 ms auf dem Prüfrechner, nicht im Audio-Takt). Damit klingt der Formant gegen die Säge bei −2,7 … −1,9 dB, über C2–C6 und alle Vokale innerhalb ±0,8 dB. Ausnahme ist u bei C7 (−5,8 dB), dort greift die Obergrenze des Ausgleichs (+12 dB).
  - Zustände werden am Blockende unter 1e-15 auf 0 gesetzt. Kein Rechnen in `process()` außer den Filtern.
- **STIMMEN-ZAHL** (`vmax` 4 | 8, Pfad `vmax`, Umschalten über `MkCore.recap` → `reassign`, die Engine-Blende der Umverteilung):
  - Einzeln 8. Dual/Split 2+6, 4+4, 6+2. Mono daneben 1, Poly daneben 7, Unison daneben 4. Unison mit 8 nach W-15 gleichmäßig über ±d/2, Pegel je Stimme 0,354 statt 0,5.
  - Begrenzer Stufe 1 (`mkLim` ≥ 1): wieder 4 für neue Noten. Regel MK13-05 je Gerät (`mk8off`, `localStorage` „sq-mk8cap“, gesetzt von der Leistungs-Probe): 4 ab der dritten Spur mit 8.
  - `MK_POOL` bleibt 12.

**Messungen** (Node-Offline mit dem App-Worklet aus der neuen Datei; Chromium mit `mkRender`/`perfProbe`; Skripte in `scratchpad/mk12/t/`):

| Punkt | Ergebnis |
|---|---|
| MK12-01 / MK13-01 neutral = bitgleich | 140 Zufallsklänge alt/neu max \|Δ\| 0 (MK1–MK11-Felder: Filter 2, ROUTING, DRIVE, Seq-Ziele 1–36, Dual/Split/Vocoder, Unison, `vmax` 4). In Chromium: 256 MS-2000-Werksklänge und 64 VA/FM/WT-Werksklänge SHA-256-gleich. Im Endlauf 319 von 320 gleich. Die Ausnahme ist „Nass-Quietsch“ (VA), der schon in 4.94/4.95 bei jedem Lauf anders ist. In einem früheren Lauf unter Parallel-Last war „Wellenchor“ einmal stumm (Speicherwelle noch nicht geladen); im Endlauf und einzeln 3× nachgerendert ist er bitgleich |
| MK12-02 EG 3 | Verlauf = EG 1 bei gleichen Werten (\|Δ\| 0). Attack 152 ms (W-06 154 ms, 1,4 %), Decay 587 ms (584, 0,5 %), Release 392 ms (409, 4,2 %; Raster 2,7 ms). PATCH EG 3 → CUTOFF gleicht EG 1 → CUTOFF bitgleich und wirkt. F2-HK EG 3 gleicht F2-HK EG 1 bei gleichen Werten und wirkt |
| MK12-03 Vokale | Hülle des Formant-Filters = Teiltöne des Ausgangs ÷ Teiltöne der Glottis-Quelle, dicht abgetastet aus 16 Grundtönen um C2 bzw. C3 (±2 HT, Fein ±50 ct). Spitzen bei F1 ≤ 3,0 %, F2 ≤ 1,5 %, F3 ≤ 0,6 % (Grenzen 7/7/10 %). Nur an den Teiltönen von genau C3 (131 Hz Abstand) lassen sich F1/F2 von o nicht trennen. Eine LPC-Hülle (10 Pole, 9,6 kHz, Vorbetonung ab 50 Hz) liegt bei F1 von i/u um bis zu 15 % höher. Das ist die bekannte Schwäche von LPC bei tiefem F1, keine Verschiebung im Klang |
| MK12-04 Morph | Zug STEUER 1 0 → 127 in 1 s (Bruchwerte je 128 Samples), C3: größter F2-Schritt je Block 1,5 % (≤ 5 %). M-KLICK als 2-ms-HF-Energie (Hochpass 4 kHz) gegen die ruhenden Nachbar-Vokale: 0,8 dB (≤ 6), C2 0,5 dB, C4 1,6 dB |
| MK12-05 Alias C6 | gefaltete Energie (B.6 Nr. 12) a/e/i/o/u −63,9 / −65,3 / −66,4 / −63,9 / −63,9 dB (≤ −50); C2–C7 überall ≤ −63,9 dB |
| MK12-06 Vocoder-Träger | Formant als Träger (Halten, kein Mikrofon): hörbar, Pegel wie Säge/Stimmwelle (±4 dB). Akkord C-E-G-H: alle 4 Tonhöhen im Spektrum (7–10 von 10 Teiltönen je Ton ≥ 10 dB über Grund) |
| Formant sauber / Wechsel | 15 Fälle C1–C8, LFO schnell, Reso 100: NaN 0, Denormale 0, Spitze 0,09. Welle 0↔8 und 4↔8 bei klingender Note (SXF): M-KLICK ≤ 3,7 dB, M-EINBRUCH ≥ −0,9 dB |
| MK12-07 CPU | Node-Offline, alt/neu abwechselnd im selben Prozess, 10 Runden × 10 s, 4 Stimmen: Formant 1,17 × Säge (Median; Minimum 1,12 ×; Grenze 1,5). EG 3 nicht messbar: Minimum +1,9 %, Median −14 % bei ±20 % Streuung dieser Maschine (Grenze +2 %; EG 3 ist ein Funktionsaufruf je Stimme und 128er-Block) |
| MK12-08 / MK13-06 Oberfläche | per Touch in 428 × 926, 926 × 428, 760 × 1000, jeweils mit ↶: 05A WELLE Formant, STEUER 1 per Anzeige-Zug mit „VOKAL e→i“, 10F „10F EB2 EG 3“ bis 10J NEUSTART, 08M F2-HK EG 1 ↔ EG 3 (+/YES, −/NO), PATCH 1 QUELLE EG 3, 03E „03E EB2 VOICE“ STIMMEN-ZAHL 4 → 8, SPIEL-Anzeige „EINZ. 8St ♩=112“. Keine Konsolenfehler. Die Platte selbst ist unverändert (keine neue Taste, keine neue Zone) |
| MK13-01 Stimmen | 8 Tasten = 8 Stimmen, die 9. stiehlt (bleibt 8), M-KLICK beim Stehlen 5,0 dB. `vmax` 4 = 4 Stimmen. 4 → 8 bei 6 gehaltenen Tasten: 6 Stimmen, M-KLICK 4,2 dB, M-EINBRUCH −1,8 dB. 8 → 4: 4 Stimmen, M-KLICK 3,9 dB, M-EINBRUCH −3,3 dB (dieselbe Blende wie ein PRIORITÄT-Wechsel, dort schon −3,9 dB). Unison mit 8: Verstimmung −20 … +20 ct in gleichen Schritten |
| MK13-02 Teilung | 2+6 / 4+4 / 6+2 mit 8 Tasten: T1 2/4/6, T2 6/4/2. T1 Mono + T2 Poly: 1 + 7. T1 Unison + T2 Mono: 4 gestapelt + 1. 4+4 mit T1 Unison: 4 + 4 |
| MK13-03 CPU | 8 Stimmen 1,98 × 4 Stimmen (Median; Minimum 1,95 ×; Grenze 2,1). Chromium-Leistungs-Probe (Gegenprobe, Σ 4 Engines): „Kern“ 0,066, „+Filter 2/Drive“ 0,116, „8 Stimmen“ 0,140, `frames_ok` |
| MK13-04 Begrenzer | Node: `mkLim` 1 + `vmax` 8, 8 Tasten → 4 Stimmen. `mk8off` → 4. Chromium mit simulierter Last 0,5: Begrenzer-Stufe 1, 8 Tasten im Studio-Klang → 4 Stimmen (vorher 8), Sound und Clip-Zustand deep-equal, Anzeige „4 St (Begrenzer)“ bzw. „4St!“ |
| MK13-05 iPhone | **fehlt noch:** Xanders Leistungs-Probe „8 Stimmen“. Die Regel greift von selbst, wenn die Probe auf dem Gerät > 0,40 oder Aussetzer meldet |

**Offen:**
- iPhone-Werte der Leistungs-Probe („8 Stimmen“, dazu weiter „+Filter 2/Drive“ aus 4.95).
- Kopf-Anzeige: Hochkant hat die Kopfzeile auf dem iPhone keinen Platz, wie beim ECO-Hinweis. Die Stimmenzahl steht deshalb in der SPIEL-Anzeige der Platte („8St“/„4St!“) und auf 03E.
- HK 3 und STIMMEN-ZAHL sind nicht lock-bar (Klangschule-Locks; die Lock-Liste des Worklets ist fest). Das App-Mod-System kennt sie erst mit V5d.
- ECO-Klang (ohne AudioWorklet): Formant spielt dort als Säge, HK 3 wirkt nicht, es bleiben 4 Stimmen.
- Geräte-Abgleich entfällt (kein RADIAS vorhanden). Die Vokal-Tabelle stammt aus der Sprachforschung, nicht vom Gerät.

**iPhone (Xander):**
1. EDIT → Seite 05 → WELLE mit +/YES bis „Formant“ → ▶ 05B → auf der Anzeige langsam hochziehen. Man hört a-e-i-o-u.
2. Seite 14 PATCH 1 → QUELLE „EG 3“, ZIEL „OSZ 1 STEUER 1“, INTENSITÄT +40 → Seite 10 → ▶ bis 10F (HK 3) → DECAY verstellen. Der Vokal wandert bei jedem Anschlag.
3. Seite 03 → ▶ 03E STIMMEN-ZAHL → +/YES (8) → EXIT: die Anzeige zeigt „EINZ. 8St“. Volle Akkorde spielen. Danach Menü → Info → Leistungs-Probe → Ergebnis schicken.
