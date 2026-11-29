## 4.96.1 — Song-Loop: Gesang mit Vorlauf-Fähnchen in jedem Durchgang vollständig · 28.11.2026

- **Song mit Loop:** Ein Gesang-Clip mit Vorlauf-Fähnchen beginnt jetzt auch nach jedem Rücksprung am Vorlauf-Fähnchen, wie in jeder anderen Runde. Vorher fehlte dort der Vorlauf. Lief die Gesang-Spur über das Loop-Ende hinaus weiter, war nach dem Rücksprung sogar die ganze erste Runde stumm – nur der Vorlauf klang kurz an und brach kurz vor der 1 ab.
- **Nachklang am Rücksprung:** Die letzte Runde vor dem Rücksprung klingt bis zum Ende-Fähnchen aus, statt am Loop-Ende abgeschnitten zu werden – genau wie zwischen den Runden in der Matrix.
- **Song mitten im Gesang starten:** Die Runde beginnt sauber an der 1. Vorher klang kurz davor ein Schnipsel Vorlauf an (etwa 50 ms).
- Unverändert: Matrix, Song ohne Loop, ▶ im Gesang-Editor, Clip-WAV, alle Klänge (MS 2000 und die anderen Engines).

### Für Prüfer (adversariale Kurzprüfung 4.94–4.96)

**Bau:** `python3 scratchpad/adv496/fix4961.py <eingang 4.96.0, md5 8ff1ac8bf60e94cc50feb442e8a2dd68> <ausgang>`, zweimal bitgleich, md5 0b54465f2356e5f4977fd6f342bbdbb4, 7 388 597 B (+1,9 KB). Worklet- und MS-2000-Block (`sq-worklet-src`, `sq-mk-src`) unverändert.

**Ursache:** Den Vorlauf der Runde am Loop-Ende legte `vrnSched` noch mit dem alten Bezug an. Der Rücksprung steht im Takt-Raster erst ≈ 0,1 s vorher fest. Er schnitt diese Quelle ab, ihr Schlüssel blieb belegt, und die neue erste Runde wurde nicht mehr angelegt. Ohne weiterlaufende Spur fehlte nur der Vorlauf (`g3Entry` ist am Rücksprung bewusst gesperrt).

**Änderung (nur VRN-Weg):**
- `vrnLoopEnd()`: Loop-Ende, wenn der Song dort zurückspringt (dieselbe Regel wie `songTickInner`, auch `R.loopX`).
- `vl2Continues`: keine Runde am oder hinter diesem Loop-Ende.
- `g3SongTick` → `vrnWrap`: am Rücksprung `g3Exit` (Nachklang bis zum Ende-Fähnchen) und vorab `g3Entry` für die erste Runde (gleicher Schlüssel wie die Runde, nur wenn dort eine Runde beginnt).
- `vrnSched`: Lag der Vorlauf vor dem Start der Wiedergabe (`G3.run.b0`), beginnt die Runde an der 1.

**Messungen** (Chromium, Mitschrift aller AudioBufferSource-Starts; Skripte `scratchpad/adv496/t/`):

| Fall | Ergebnis |
|---|---|
| Song-Loop Takt 0–4, Spur bis Takt 4 bzw. bis Takt 8 (`adv2`) | Runden ab −1, 7, 15, 23, 31 – alle ab dem Vorlauf (Aufnahme 1,5 s), Nachklang je Rücksprung bis 18,6 bzw. 34,6. Vorher: Runde 16 ohne Vorlauf bzw. stumm |
| Song ab Takt 2 | Runde ab der 1 (Aufnahme 2,0 s), Nachklang der Vorrunde läuft weiter; vorher Start bei −0,11 mit Aufnahme 1,946 s |
| Song ohne Loop, Start hinter dem Loop, Song-Ende, Spur stoppt (`adv2`, `probe2`) | wie 4.96.0 |
| Matrix `test494` | 24/24 hochkant Touch, 24/24 quer Maus |
| Tempo 120 → 90 mitten in Runde 1 (`adv1`) | nächste Runden ab 7,25 und 15,25 (= 8 − 0,5 s), je eine Quelle, Ende-Fähnchen 15,96 |
| Clip-Wechsel während / vor dem Vorlauf, Clip-Länge 2 → 4 Takte | Vorlauf weich beendet bzw. gar nicht angelegt; neuer Clip ab der 1; nächste Runde ab 15 |
| MS 2000, Node-Offline (`dsp1`) | 4.94 → 4.96 60 Zufallsklänge max \|Δ\| 0; `normMk` mit kaputten Feldern ohne Fehler; Fuzz 120 Klänge mit allen neuen Feldern: NaN 0, Denormale 0, Spitze 1,39; Sprünge F2-CUTOFF/RESO, F-BALANCE, DRIVE (alle Typen), F2-HK-INT mit EG 3, PATCH EG 3, STEUER 1: M-KLICK ≤ 4,1 dB (Bezug F1-CUTOFF 2,8 dB); DRIVE-Pegel mit Säge-Akkord +0,0 … +1,9 dB gegen aus; Strukturwechsel ≤ 2,7 dB |
| CPU neutraler Klang 4.94 : 4.96 (`cpu`) | 1,05 (Minimum) / 0,89 (Median), Streuung der Maschine ±20 % |
| Rauchtest 428 × 926, 926 × 428, 760 × 1000 (`rauch`, `ui12`) | ▶/■ per Touch, Menü, MS-2000-Platte, alle MK12/MK13-Bedienwege: keine Konsolenfehler |

**Pflicht:** „MS 2000“ genau 1× (`MK_LABEL`), „  live: true,“ genau 1×, Gerätewörter 0, Markenwörter im AM-Teil 0, Worklet ASCII, 38 Skript-Blöcke `node --check` ohne Fehler, `sw.js` unverändert (kein Versionszähler).

**Offen (unverändert aus 4.95/4.96):** Falter +37 % CPU je Stimme (Grenze +10 %); iPhone-Werte der Leistungs-Probe „8 Stimmen“ und „+Filter 2/Drive“.

