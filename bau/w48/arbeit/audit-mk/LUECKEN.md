# MS-2000-Engine: Lücken (Stand Synquenzer 4.96.2)

Geprüft hat das Audit 4.96.1. Der Arbeitsordner steht inzwischen auf **4.96.2**. Laut CHANGES ist dort nur der Verzerrer „Falter“ im Worklet geändert und `VERSION` hochgezählt. Alle anderen Funde gelten also weiter. Die Zeilennummern sind um etwa 35 Zeilen verschoben (z. B. mkInfo jetzt Z. 34046 statt 34011).
Spezifikation: `scratchpad/n3.md` (Nachtrag 3, MK1–MK13).

---

## 1. Kurzfassung für Xander

1. Du hast recht: Die MS 2000 klingt fast vollständig, aber das Bedienfeld wie am Original fehlt noch: Drehschalter, SHIFT, Bänke nach Genre, Nummerntasten und Holzrahmen.
2. Die Aufnahme deiner eigenen Wellen in der App wurde nie gebaut. Bis dahin laufen nur nachgemachte Platzhalter-Wellen.
3. Es fehlt auch: Schritte im Arpeggiator ein- und ausschalten, beide Klangteile gleichzeitig bearbeiten und Solo.
4. Zwei Klangfehler: Die 16 Vocoder-Werksklänge bleiben ohne Mikrofon stumm, und der Ensemble-Effekt macht den Klang 3 dB leiser.
5. Von dir brauche ich: dein Okay zum neuen Bedienfeld (zusätzlich zur heutigen Platte oder statt ihr?) und einmal die Leistungs-Probe am Handy (2 Minuten).

---

## 2. Bauliste nach Wichtigkeit

„erst fragen“ heißt: Die Oberfläche sieht danach anders aus. Nach CLAUDE.md Nr. 3 wird das zuerst im Funk vorgeschlagen.

| # | Paket | Punkt | Was fehlt | Aufwand | Sichtbar anders |
|---|---|---|---|---|---|
| 1 | MK1 (+ MK8, MK11–13) | B.3 / EN3-20 „genau so“: Bedienfeld wie die Vorderseite des Originals | EDIT-WAHL 1/2 als Drehschalter (11 Stellungen) mit Matrix, 5 Regler mit SPIEL-Belegung, SHIFT mit Ebene 2/3 und seinen Funktionen, BANK-Drehschalter mit den 8 Genres, SEITE A/B, Nummerntasten 1–8 mit LEDs und Anzeige „A.24“, Holzwangen, eigene deutsche Beschriftung ohne großen Schriftzug „MS 2000“, Halb-Ansicht [LINKS]/[RECHTS], quer Tastatur und Räder frei. Dazu: Trefferflächen ≥ 44 px (heute quer 60 von 86 Elementen darunter, kleinstes 30 px), die MK11–13-Werte auf den SHIFT-Ebenen und `mkPanel().zones`. Heute gibt es nur die MS2000-Platte (16 Regler, englische Original-Beschriftung). Die Kompakt-Platte aus 4.84.0 ist kein Ersatz. | 12–16 h, dazu 3–5 h für die MK11–13-Ebenen. Am besten als zusätzliche Ansicht neben der MS2000-Platte. | ja, erst fragen |
| 2 | MK10 Abschnitt 1 | Speicherwellen aufnehmen (Umfang 1–6, MK10-02…13) | Gar nicht gebaut: Seite „Wellen aufnehmen“ mit Eingang, Kanalwahl, Warnung „Sprach-Filter aktiv“, geführtem Ablauf mit 67 Schritten, Einsatz-Erkennung, Pegelanzeige und Fortschritt. Ersatzweg [Dateien laden] (WAV/AIFF, Zuordnung über Dateinamen, [Testdatei prüfen]). Analyse im Browser (Periode, Teiltöne, Korrektur über die Bezugs-Säge, Oktav-Tabellen). Eigene Datenbank `synq-mkwaves` mit [Platzhalter benutzen]. Wellen-Paket [Wellen an den Bau geben] mit Güte-Bericht. `mkRecInfo()`. | 13–16 h (Budget +35 KB) | ja, erst fragen |
| 3 | MK5 | Step-Arp bedienen (Umfang 4 und 9, MK5-06, MK5-17) | Der Wert LÄNGE (letzter Schritt 1–8) und die Schritt-Tasten mit den LED-Zuständen an, Pause (blinkt), dunkel und laufender Schritt. Kern und Datenmodell (`arp.last`, `arp.steps`) sind fertig, nur die Bedienung fehlt. | 2–3 h | ja, erst fragen |
| 4 | MK3 | TIMBRE „beide“ (Edit Sync) und Solo (H-11, MK3-04, MK3-13) | Die TIMBRE-Taste kennt nur T1 und T2, der dritte Zustand fehlt. Solo kann das Worklet (`mkSolo`), aber in der Bedienung gibt es keinen Weg dazu. Auf der heutigen Platte fehlt dafür die SHIFT-Taste. | 2–3 h (mit Punkt 1 einfacher) | ja, erst fragen |
| 5 | MK13 / MK11 | FP-IPHONE ● (blockierende Fach-Prüfung), MK13-05 | Xanders Leistungs-Probe am Handy für „8 Stimmen“ und „+Filter 2/Drive“ fehlt, und CHANGES hat keinen Handy-Wert. Vorher bekommt die Probe einen eigenen Falter-Fall, denn heute misst „f2“ nur weich und hart. | 0,25 h Falter-Fall, Xander ca. 2 min, danach 0,5 h Eintrag | nein |
| 6 | MK11–13 | Datensicherheit L7/EN3-04 | Ältere Fassungen (4.94/4.95) werfen Filter 2, DRIVE, HK 3, Formant und 8 Stimmen still weg. Autosave, Bibliothek oder Paar-Raum können das zurückschreiben. Es fehlt ein `need`-Merkmal (z. B. `mk2`); `KNOWN_NEED` enthält nichts zur MS 2000. Dazu den falschen CHANGES-Satz berichtigen: In 4.95 wird Formant zu „Eingang“, nicht zur Säge. | 1–2 h | nein |
| 7 | MK8 | MK8-05: Vocoder-Bank klingt ohne Mikrofon | Alle 16 Klänge der Genre-Bank VOCODER sind ohne `voc.hold` gespeichert und bleiben ohne Mikrofon stumm (−240 dBFS). Das ist ein bekannter roter Test (MK8b-04 „k801“). Nur ▶ Vorhören setzt ein Probe-Spektrum (`pvFix`). | 1–2 h | nein |
| 8 | MK4 | MK4-03: Ensemble-Pegel | Bei TIEFE 127 ist der Klang rund −3 dB leiser als trocken (Grenze ±1 dB). Die Mischung L = Abgriff 1 + ½ Abgriff 2 hat keinen Pegelausgleich. Werksklänge mit Ensemble werden nach der Korrektur lauter; das muss in CHANGES stehen. | 0,5–1 h | nein |
| 9 | SL1 (E.3a, H-1 = b) | Dateigröße EN2-28 | Die Datei ist 7,39 MB groß (Grenze 5,0 MB, ab 4,5 MB soll SL1 starten), und SL1 ist nicht gebaut. Die Startzeit ist in CHANGES nicht eingetragen (gemessen +57 ms gegen 4.94, also in Ordnung). | 5–7 h (eigenes Paket), Startzeit nachtragen 0,25 h | nein |
| 10 | MK11–13 | Klangschule-Locks (Teil G, „jeder Regler lockbar“) | F2-CUTOFF/RESO/HK-INT/KEYTR./ANSCHL., DRIVE, F-BALANCE und HK 3 (A/D/S/R) lassen sich nicht je Schritt locken. `PV_LAYOUT.M` hat 92 Einträge, keiner davon ist f2, drv, fbal, fr oder e3. | 2–3 h | nein |
| 11 | V5d, V6a, V5b/c, V1d, VC4 | H-9 „jeder Regler modulierbar“ (Xander, 25.10.) | Kein MS-2000-Regler ist im App-Mod-System (Halten → Mod-Picker). `MOD_DST` kennt nur VA, FM und FX; die Pakete dafür sind nicht gebaut. | +5 h (+12 KB), dazu V5d selbst | ja (neue Einträge im Mod-Picker), von Xander entschieden, kurz ankündigen |
| 12 | MK10 Abschnitt 2 | Einbau der Wellen (MK10-01, MK10-14, Umfang 7–9) | Einbau-Skript, Datenblock ≤ 45 KB, die Nachzeichnung `MK_WD` entfernen, `mkInfo().waves` = 'eingebaut' statt fest 'platzhalter', Wahl [Eigene Aufnahme │ Eingebaut], Pegel-Nachlauf MK8-04. Das geht erst, wenn Punkt 2 steht und Xander aufgenommen hat (Tor MK10-T). | 2 h nach Eingang des Pakets | kaum (das „≈“ verschwindet) |
| 13 | MK1, MK4, MK7, MK8, MK13 | Klang-Feinschliff | 12HPF dämpft höchstens −37 dB, 12BPF weit oben nur −20 dB (MK1-11). M-KLICK bei PRIORITÄT bzw. MODUS 6,4–7,9 dB (MK1-18/MK3-09). Begrenzer-Stufe 2 schaltet das Ensemble nicht auf 1 Abgriff (MK4-11). Die Regel „2 Spuren mit 8 Stimmen“ zählt die Spur-Reihenfolge statt der klingenden Spuren (MK13-05). Pegel-Ausreißer der Werksklänge (MK8-04, 42 + 30 außerhalb −18 ± 3 LUFS). Nur 2 Genre-Klänge mit Speicherwelle (MK8-05). Vokal F1 bei i/u (MK7-16, erst nachmessen). | 7–10 h | nein (Klänge ändern sich hörbar, CHANGES) |
| 14 | MK1, MK2, MK8, MK13, MK4–6 | Kleine sichtbare Korrekturen | Engine-Knöpfe VA/FM/WT hochkant nur 32×34 px mit 2 px Abstand; quer gibt es keine Engine-Wahl im Kopf. Kopf-Anzeige „8 St“ / „4 St (Begrenzer)“ ist in keinem Format sichtbar. Bibliothek-Chips Bank/Micro/Genre nur 32–36 px hoch. „≈“ steht nur an Welle 60 statt an jeder Speicherwelle. „Pioneer Seq“ (Firmenname) und Bankname „S.E./HIT“ (wörtlich wie am Original). ARP- und SEQ-Tasten der Platte zum Teil unter 44 px. | 2–4 h | ja, erst fragen |
| 15 | MK1–MK13 | Doku, Test-API, kleine unsichtbare Fehler | MK6: [● AUFN.] in SCHRITTE springt nicht zu GERÄT zurück (`viewClose` fehlt, 15 min). `mkSet` nimmt keine Liste an, und mit Clip-Klanganker widersprechen sich `mkSet`/`mkGet`. CHANGES-Einträge mit Messwerten zu MK1–MK6, Geräte-Abgleich, W-45 in der Spec nachtragen, Fach-Prüfungen FP-DSP/FP-KLANG festhalten, Zwischenstand nach MK13 auf Artifact/Pages belegen, EG3-CPU (MK12-07) genauer messen. | 3–4 h | nein |

Summe grob 60–80 h. Ohne Xanders Okay gehen sofort: 5 (Falter-Fall), 6, 7, 8, 9, 10, 13 und 15. Auf sein Okay warten: 1, 2, 3, 4, 11 und 14. Punkt 12 kommt erst nach seiner Aufnahme.

---

### Nachprüfung der schwersten Funde (grep in `arbeit/synq/index.html`, nichts geändert)

| Fund | Ergebnis | Beleg |
|---|---|---|
| MK1 Bedienfeld wie das Original | **bestätigt** | `EDIT-WAHL`, `Holzwange`, `Z13` je 0×. Es gibt eine Kompakt-Platte (4.84.0, `kmp1*`: LCD, PROGRAMM ‹ ›, 3 × 4 Regler, kleine Tastatur), aber kein Bedienfeld nach B.3. |
| MK1 Name/Beschriftung | **bestätigt** | Z. 9673 `.mkpname` = `MK_LABEL` in 30 px. 'OSCILLATOR 1', 'VIRTUAL PATCH' und 'ARPEGGIATOR' stehen im Code. |
| MK3 TIMBRE „beide“/Solo | **bestätigt** | Z. 9779 `P.tim=P.tim===1?2:1`. `mkSolo` nur im Worklet (Z. 15682) und in mkRender (Z. 34056). |
| MK5 Step-Arp-Bedienung | **bestätigt** | Seite 25 (Z. 9303) ohne LÄNGE/Schritte. Datenmodell `last:[1,8,8], steps:[0,255,255]` (Z. 26435). Kein K('…','arp.last') und kein K('…','arp.steps'). |
| MK10 Abschnitt 1 und 2 | **bestätigt** | `sq-mkrec-src`, `Wellen aufnehmen`, `mkRecInfo`, `synq-mkwaves`, `ref-saege`, `Testdatei`, `Dateien laden`, `mkwaves-paket`, `Wellen an den Bau`, `Platzhalter benutzen` je 0×. `const MK_WD` steht weiter da (Z. 8803), `waves:'platzhalter'` ist fest (Z. 34046). |
| MK13/MK11 Handy-Probe | **bestätigt** | CHANGES 4.96.2 „Offen: iPhone-Werte fehlen weiter“, „Leistungs-Probe … weiter keinen eigenen Falter-Fall“. |
| MK11-09 Falter-CPU | **verworfen (behoben in 4.96.2)** | CHANGES 4.96.2: Node-Offline +5,9…10,4 % (Grenze +10 %), Klang max. −104 dB Abstand, alles andere bitgleich. Offen bleibt nur der Falter-Fall der Leistungs-Probe (Punkt 5). |
| MK4-03 Ensemble-Pegel | **bestätigt (Code)** | Z. 13989 `oL[i]=a+.5*c;oR[i]=d+.5*c` ohne Ausgleich. MkFx liest keinen Begrenzer (0× `lim`). |
| MK8 Vocoder-Bank stumm | **bestätigt** | `pvFix` nur beim Vorhören (Z. 11389, 52230). CHANGES Z. 7218: „MK8b-04 ‚k801 −200 dBFS‘ wie auf der Basis“. |
| MK8 Genre-Bänke am Gerät | **teilweise** | BANK/SELECT der Platte wählen nur A01–H16 (Z. 11089). Die Kompakt-Platte blättert aber mit PROGRAMM ‹ › durch alle 128 Genre-Klänge (`kmp1Prog` → `MKK.rec`, Z. 48343), sobald ein Micro-Klang geladen ist. Es fehlen BANK, SEITE und Nummerntasten. Das gehört zu Punkt 1. |
| MK11–13 Locks | **bestätigt** | `PV_LAYOUT.M` (Z. 32616) mit 92 Einträgen, 0× f2/drv/fbal/fr/e3. |
| H-9 Mod-System | **bestätigt** | `MOD_DST` (Z. 31198) ohne 'mk.'-Ziel. |
| need-Schutz MK11–13 | **bestätigt** | Z. 122190 `KNOWN_NEED=['lf','lk','lw','sr','st','xl']`, `needCalc` ohne `mk`. |
| SL1 Größe | **bestätigt** | index.html 7 391 036 B. |

---

## 3. Was vollständig ist

- **Daten und Format (MK1):** `normMk` ist mit 1000 Zufalls-Patches geprüft. PROJECT_FORMAT 5, „MS 2000“ genau 1× (`MK_LABEL`), 0 Markenwörter. VA→MS→VA ist hashgleich, Engine-Wechsel = 1 Undo, INIT-Klang vorhanden.
- **Klangkern MK1:** Säge, Puls, Dreieck, OSZ 2, Ring, Sync, Rauschen, alle Filtertypen (bis auf die Sperrdämpfung von HPF/BPF), Selbstoszillation, Verstärker, Verzerrer, Hüllkurven, LFOs, Tonhöhe, Portamento, Bend, Stimmen (Poly 4, Last/Low/High, Unison) sind gemessen und bestanden. Die Räder PITCH/MOD sind gebaut. Die Leistungs-Probe „Kern“ läuft (load_med 0,057).
- **MK2:** Sinus×, Stimmwelle, Endlos, Rauschen-Oszillator, PATCH 1–4, 64 Tabellen ohne Ruckler, Wellenliste mit Gruppen.
- **MK3:** Dual und Split, Stimmen-Teilung, Balance/Pan je Timbre, 9 Stimmungen plus Eigene, Timbre tauschen/kopieren/neu je 1 Undo.
- **MK4:** Mod-FX (Cho/Flg, Ensemble, Phaser), Delay (Stereo, Cross, L/R, Tempo Sync) und EQ im Worklet. Alle Messpunkte bestehen außer dem Ensemble-Pegel.
- **MK5 (Kern):** alle Arp-Typen, Random mit Seed, 6 Auflösungen, Gate, Swing, Key Sync, Latch, Dual/Split-Ziel, Panik/Stopp. tick 0,24 ms mit 4 Arp-Spuren.
- **MK6:** Mod-Sequenzer 3×16 mit allen 40 Zielen, alle Abläufe, Aufnahme mit echtem Touch-Zug und Ansicht SCHRITTE in allen Formaten (bis auf den Rücksprung nach [● AUFN.]).
- **MK7 Vocoder:** Bänder, Folger, Halten, Gate, HPF, Direkt, Kanäle, Träger, Eingänge, Leistung, Oberfläche und ECO. Offen ist nur die Vokal-Messung bei i/u.
- **MK8 (größtenteils):** 255 Werksklänge plus INIT, Bibliothek mit Filter, Bank-Wahl und 8 Genre-Reitern, Vorhören, Laden = 1 Undo, Werksdaten 9,4 + 8,8 KB, Markenregel.
- **MK11:** Filter 2 (seriell/parallel/individuell), Routing und Verzerrer weich/hart/Falter. MK11-01…08 alle OK. Ab 4.96.2 ist auch der Falter in der CPU-Grenze.
- **MK12:** dritte Hüllkurve und Formant-Oszillator, MK12-01…06 bestanden.
- **MK13:** 8 Stimmen mit Teilung, Unison, Vocoder 8, Begrenzer-Stufen und Leistungs-Probe-Fall „8 Stimmen“. MK13-01…04 bestanden.
- **Übergreifend:** bitgleich 4.94 → 4.96.x (60 + 80 Zufallsklänge, 4.96.2 nochmals 80 + 60), NaN/Denormal-Prüfung (FP-DSP), Budgets MK11–13, Startzeit +57 ms, alle neuen MK11–13-Werte per Touch in 7 Formaten erreichbar, keine Konsolenfehler.
- **Nicht gewertet:** MK9 (Import) ist laut H-7 zurückgestellt. Die MIDI-Zugabe ist freiwillig (EN3-21). Ein Geräte-Abgleich für MK11–13 entfällt (kein Original-Gerät).
