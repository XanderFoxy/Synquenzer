## 4.99.0 — MS 2000: eigene Speicherwellen aufnehmen, Arp-Schritte mit LEDs, TIMBRE „beide“ und Solo auch auf der Platte · 29.11.2026

- **Neu: Wellen aufnehmen** (Menü → Klang → Wellen aufnehmen). Die Seite führt dich durch 67 Schritte: Pegel-Test, Bezug (Säge), Speicherwelle 1 bis 64 und zum Schluss 10 s Stille. Bei jedem Schritt steht groß da, was du am Gerät einstellst, zum Beispiel „OSC1 WAVE: 6. Stellung (Speicherwellen)“ und „OSC1 CONTROL 2 auf 12“.
  - Du tippst auf ● Aufnehmen und spielst die sieben C. Die App erkennt die Töne selbst (sieben Punkte leuchten nacheinander) und hört 1 s nach dem letzten Ton von allein auf.
  - Danach steht ✓ da oder der Grund, warum es nicht geklappt hat: „zu leise“, „übersteuert“, „nur 6 Töne erkannt“, „Ton zu kurz“. Dann einfach Nochmal.
  - Die Pegel-Anzeige zeigt Spitze und RMS. Grün ist der Zielbereich −12 bis −6 dBFS, rot heißt übersteuert (ab −1 dBFS).
  - Das Mikrofon geht erst nach deinem Tipp an. Sind Echo-Unterdrückung, Rauschunterdrückung oder Pegel-Automatik an, steht rot „Sprach-Filter aktiv – so nicht aufnehmen“, und Aufnehmen bleibt gesperrt.
  - Solange die Seite offen ist, spielt die App nichts: Der Transport steht und der Ausgang ist stumm. Beim Schließen klingt alles wieder.
  - Der Fortschritt bleibt gespeichert. Du kannst aufhören und später beim nächsten offenen Schritt weitermachen. Die Liste „Alle Schritte“ zeigt jeden Schritt mit Farbe (grün ✓, gelb mit Hinweis, rot) und springt per Tipp dorthin.
- **Ersatzweg über Dateien:** WAV oder AIFF aus „Dateien“ laden, auch 24 Bit, 32-Bit-Float, 44,1 oder 48 kHz, mono oder stereo. Bei Stereo nimmt die App den Kanal mit Signal.
  - Die Namen sind test, ref-saege, sw-01 bis sw-64, stille. Es gehen auch Sammel-Dateien mit je 8 Wellen (sw-01-08 bis sw-57-64, mit 3 s Stille dazwischen).
  - Hat eine Datei einen anderen Namen, ordnest du sie von Hand zu.
  - „Testdatei prüfen“ sagt dir, ob der Pegel passt („zu leise“, „übersteuert“, „stille Datei“).
  - M4A oder AAC kann die App nicht lesen. Dann steht da, wie du die Datei als AIFF sicherst.
  - Mit Abbrechen hörst du jederzeit auf. Fertig ausgewertete Wellen bleiben gespeichert, halbe Wellen nicht.
- **Sofort hörbar, aber nur auf diesem Gerät:** Jede fertige Welle klingt gleich in der App, wenn du OSZ 1 → WELLE → Speicherwelle wählst. In der Anzeige steht dann „eigene Aufnahme“ statt „nachgezeichnet“, und an Welle 60 verschwindet das „≈“.
  - Über „Eigene Wellen │ Platzhalter“ schaltest du zurück.
  - Die Wellen liegen in einer eigenen Datenbank im Browser. Sie kommen nie in ein Projekt, einen Sound, die Bibliothek oder den Paar-Raum und werden nie hochgeladen. Andere Geräte hören bis zum Einbau weiter die Platzhalter.
- **Wellen an den Bau geben:** Das baut die Datei `mkwaves-paket.json` und öffnet das Teilen-Blatt. Gibt es keins, wird die Datei gesichert. In der Datei stehen nur die gerechneten Wellen und der Güte-Bericht, keine Aufnahme. Den Güte-Bericht siehst du auch in der App: je Welle Wiederholung, Pegel gegenüber dem Platzhalter und Abweichung der Teiltöne 1–16.
- **Arp-Schritte auf der Platte:** Auf Seite 25 ARPEGGIO (im Vocoder Seite 19) gibt es den neuen Wert LÄNGE (25J), das ist der letzte Schritt.
  - Auf dieser Seite schalten die Tasten 1–8 die Schritte. Die Tasten 9–16 wechseln weiter die Seiten.
  - Die LEDs zeigen: leuchtet = Schritt spielt, blinkt (1 Hz) = Pause, dunkel = hinter LÄNGE. Der laufende Schritt leuchtet hell.
  - Im Reiter ORIGINAL ist es genauso (bei EDIT-WAHL 2 auf ARP A/B): Eine Pause blinkt jetzt, statt gedimmt zu sein, und der laufende Schritt leuchtet hell.
- **TIMBRE auf der Platte (auch in SPIEL):** Bei DUAL oder SPLIT schaltet ein Tipp T1 → T2 → beide → T1. Bei „beide“ leuchten beide LEDs, und die Anzeige zeigt „T1+2“.
  - Lang drücken schaltet das gewählte Timbre solo, seine LED blinkt. Ein Tipp beendet Solo.
  - Nichts davon wird gespeichert.
- **„beide“ verschiebt jetzt beide Timbres um denselben Betrag** (Platte und ORIGINAL; Spezifikation MK3-13). Beispiel: CUTOFF T1 100, T2 60, ein Zug um −23 ergibt 77 und 37. In 4.98 bekamen beide denselben Wert, T2 sprang also auf den Wert von T1. Listen-Werte wie WELLE oder TYP bekommen weiter für beide denselben Eintrag. Ein Zug ist ein Rückgängig für beide.
- Klang und Speicherformat bleiben gleich. Ohne eigene Wellen klingt alles bitgleich zu 4.98.0.

### Für Prüfer (Lückenbericht MS 2000, Punkte 2–4; MK10 Abschnitt 1 mit Teil D, MK5 Umfang 4/9 mit MK5-06/17, MK3 Umfang 3 und H-11 mit MK3-04/13)

**Bau:** `python3 scratchpad/mk499/apply.py <eingang 4.98.0, md5 2260b8b9f43f4649852bf557344c91be> <ausgang>`, Teile `ew.js` (eigene Wellen, TIMBRE, Step-Arp), `ew.css`, `rec.js` (Seite). Zweimal gebaut ist die Datei bitgleich: md5 c5989accc1fdad9182c76dcfc0ca270c, 7 523 047 B (+57,5 KB).
- Neuer Block `sq-mkrec-src` mit 44,5 KB. Er wird erst beim Öffnen der Seite geladen und braucht dafür 1,5 ms.
- Der MS-2000-Block wächst um 11,2 KB. Er lädt in 14,3 ms (vorher 15,1 ms, Median 5, im Rauschen).
- Der immer geladene Teil wächst um 1,8 KB (Menü-Knopf, Hilfe-Zeilen, Lader, Test-API, `VERSION`).
- Der Worklet-Block `sq-worklet-src` ist byte-gleich zu 4.98.0 (md5 d3fc37d6…).
- `sw.js` bleibt unverändert (kein Versionszähler), `version.json` steht auf 4.99.0.
- Pflichtregeln: „MS 2000“ steht genau 1× (`MK_LABEL`). Die Marken-Prüfung B.6 Nr. 9 (a) ergibt in `sq-mk-src` und `sq-mkrec-src` je 0 Treffer, (b) ergibt 0. Die Seite enthält auch kein „iPhone“, „Safari“ oder Gerätenamen. `@font-face`, `data:image` und `<img>` sind unverändert. „  live: true,“ steht 1×. `node --check` läuft für alle 39 Skript-Blöcke durch.

**Technik:**
- **Analyse** (gleich für Aufnahme und Datei, in Häppchen ≤ 6 ms):
  - Einsatz-Erkennung über die Hüllkurve (10-ms-Raster, Schwelle 20 dB über dem Grundrauschen), auf die Probe genau verfeinert.
  - Stabiler Abschnitt 0,45–1,55 s nach dem Einsatz.
  - Die Periode wird gemessen. Die Wiederholung r ∈ {1; 1,4983; 2} wird über die Korrelation erkannt (Median über C2–C5). Ist sie unklar, wird über die Notenperiode gemittelt und die Welle gelb markiert.
  - Die Teiltöne kommen aus einer Hann-gefensterten DFT über zwei Hälften. Der Rest-Drift der Periode wird aus dem Phasenversatz geschätzt. „Periode stabil“ ist der Abstand der beiden Hälften in dB.
  - N = min(64·r, 0,47 · Periodenlänge).
  - Phasen sind auf den stärksten Teilton bezogen und für alle Oktaven gleich, aus C3, sonst einer Nachbar-Oktave.
- **Korrektur:** H(f) = gemessene Säge / AM-Säge (2/π)/k, als Median in 1/6-Oktaven geglättet. Damit gilt die Pegel-Eichung „Säge = AM-Säge bei Mixer 127“ von selbst. Ohne Bezug wird der Pegel bei C4 auf den Platzhalter gesetzt (Hinweis „ohne Bezug – Pegel geschätzt“).
- **Klang:** je Welle 8 Oktav-Tabellen C1–C8 (C8 = C7, eine fehlende Oktave nimmt die Nachbaroktave). Sie laufen über den vorhandenen Oktav-Weg des Worklets (`o:1` ohne Hüllkurven-Modell). Über K hinaus wird mit der Gruppen-Steigung extrapoliert, wie bei den Platzhaltern. Gebaut wird nur, was ein Klang braucht.
- **Datenbank:** `synq-mkwaves` (Version 1, Stores `r` und `k`), wie `synq-miccheck`. Die Datenbank `synquenzer` bleibt unberührt. `navigator.storage.persist()` wird beim ersten Speichern aufgerufen, das Ergebnis steht auf der Seite.
- **Eingang:** `getUserMedia` mit `MIC_ASK` + `channelCount: 2` und der `deviceId` des externen Geräts (`micInPick`). Wer den gemeinsamen Mikrofon-Abgriff hielt (Vocoder), wird beim Start abgemeldet und beim Schließen wieder angemeldet. Die Aufnahme läuft über den vorhandenen Abgriff-Prozessor `synq-miccap` (beide Kanäle getrennt) an einem 0-Gain-Halter. Der Master ist stumm, solange die Seite offen ist.

**Test-API:**
- `SYNQUENZER.mkRecInfo()` liefert `{step, steps: 67, input: {label, ec, ns, agc, ch, sr}, peakDb, rmsDb, notes, ok[67], res, trim, files, pk, persist, mute, gum}`.
- `SYNQUENZER.mkRecOpen()` öffnet die Seite.
- `mkInfo().waves` ist 'lokal', wenn eigene Wellen klingen, sonst 'platzhalter'.
- `mkPanel()` hat neu `arpLauf`, `arpLaufN`, `sync` und `solo`.
- `MKUI.ew` (`info`, `load`, `setOn`, …).

**Tests** (`scratchpad/mk499/t/`, Chromium, Touch über CDP):

| Test | Inhalt | Ergebnis |
|---|---|---|
| `an.cjs` (Node) | synthetische Aufnahmen mit eigener Kette (Hochpass 25 Hz, Tiefpass 9 kHz, Rauschen) | r = 1 / 2 / 1,4983 richtig erkannt; Teiltöne nach der Korrektur max 0,07 / 0,11 / 0,12 dB (Median ≤ 0,003); Säge nach der Korrektur max 0,07 dB von 1/n (C1–C5, Teiltöne 1–20); Einsätze ± 2,3 ms; 6 Töne, Clipping und „zu leise“ werden erkannt; WAV 16/24/32f, AIFF, M4A-Meldung, Dateinamen. 0,2–0,3 s je Welle |
| `rec.cjs` | 428×926, 926×428, 760×1000 (dazu 844×390, 375×667) | Menü-Weg per Touch; Transport steht und Master ist 0; gUM 0 vor dem Tipp; Treffer ≥ 44 px; alle Texte ganz lesbar, kein Querscrollen; 67 Schritte wie Teil D.3 ohne Marken- und Gerätenamen. Datei-Weg: Testdatei leise/still/gut; 7 Dateien (Bezug AIFF 24 Bit 44,1 kHz, Float-WAV mit Signal nur auf Kanal 2, AIFF 16, Sammel-Datei 9–16 mit 193 s, Stille, M4A abgewiesen, „meine aufnahme“ von Hand zu sw-05) in 1,7 s ohne Long Task > 50 ms; danach `waves` 'lokal' mit 11 Wellen. Paket über das Teilen-Blatt (Stub) mit genau 1 Datei, Prüfsumme stimmt, kein Roh-Audio, 25,5 KB für 11 Wellen (hochgerechnet ≈ 110 KB für 64). Platzhalter ⇄ eigene; Güte-Bericht mit 64 Zeilen; nach dem Neuladen bleiben 13 Schritte ✓, weiter beim ersten offenen. 42 Punkte OK |
| `mic.cjs` | Fake-Mikrofon (`--use-fake-device-for-media-stream`, Bezugs-Säge) | gUM erst nach Tipp; EC/NS/AGC aus; 7 Töne, Auto-Stopp, Analyse 123–138 ms; Pegel-Anzeige −9,41 dBFS gegen Datei −9,41 dBFS; Master 0, Transport steht. Stub „Echo an“ ergibt rote Warnung, Aufnehmen gesperrt. Profil ohne Mikrofon: gUM 0, nur der Datei-Weg. 20 Punkte OK |
| `own.cjs` | Neu-Synthese mit der eigenen Welle 1 (C4, Filter offen) gegen das wahre Spektrum | Teiltöne 1–16 max 0,25 dB, Median 0,02 dB; der Platzhalter weicht bis 56 dB ab |
| `db.cjs` | `synquenzer@2` bleibt unverändert, `synq-mkwaves@1` kommt dazu; ein 4.98-Tab im selben Ursprung öffnet mit IndexedDB ohne Rückfall | OK. Netz: Die Wellen-Seite ruft nichts auf. Gezählt wurde nur die übliche `version.json`-Prüfung der App |
| `ui.cjs` | 428×926, 926×428, 760×1000 | Platte: TIMBRE T2 → beide (LEDs, „T1+2“, kein Undo-Eintrag) → CUTOFF-Zug T1 100→77 / T2 60→37 (1 Undo, ↶ stellt beide zurück) → T1. Lang drücken = Solo (LED blinkt, Worklet `mkSolo` 1, dann 0). EINZELN bleibt auf T1. Taste 15 → Seite 25 mit Hinweis, 25J LÄNGE; Taste 2: steps 255 → 253 (1 Undo), LED „on pz“ (1 s Blinken); LÄNGE 6 → Tasten 7/8 dunkel, Taste 7 wirkt nicht; Akkord gehalten: laufender Schritt 1–6 hell. ORIGINAL ebenso und „beide“ mit gleichem Δ. 72 Punkte OK |
| `spiel.cjs` | SPIEL-Ansicht 428×926, 926×428 | TIMBRE 44×44, T1 → T2 → beide → T1, lang = Solo, Tipp = aus. OK |
| `bit.cjs` | 40 Zufallsklänge (jeder 5. mit Speicherwelle), mkRender 4.98.0 gegen 4.99.0 | max \|Δ\| = 0 |
| Regression | 4.98-Test `orig.cjs` in 5 Formaten | 222 von 224 OK. Die 2 Abweichungen sind die gewollte Änderung von „beide“ (gleiches Δ statt gleicher Wert). MK12-Platte `ui12.cjs` in 3 Formaten OK. Rauchtest 3 Formate OK (geladen in 560–662 ms), keine Konsolenfehler |

**Bildschirmfotos** (`scratchpad/mk499/fotos/`):
- `mkrec-428x926-schritt.png`, `mkrec-428x926-aufnahme.png`, `mkrec-428x926-dateien.png`, `mkrec-428x926-ohne-mikrofon.png`
- `mkrec-926x428-schritt.png`, `mkrec-926x428-aufnahme.png`
- `mkrec-760x1000-schritt.png`, `mkrec-844x390-schritt.png`, `mkrec-375x667-schritt.png`
- `platte-428x926-arp.png`, `platte-926x428-arp.png`, `platte-760x1000-arp.png`
- `orig-428x926-arp.png`, `orig-926x428-arp.png`, `orig-760x1000-arp.png`

**Offen:**
- **Budget:** Abschnitt 1 hat +57,5 KB statt ≤ 35 KB. Davon sind 44,5 KB die Seite, die nur bei Bedarf geladen wird. Am Start und an der Ladezeit ändert sich messbar nichts.
- **Nur am Gerät prüfbar:**
  - Schaltet Safari bei einem USB-Gerät die Sprach-Filter wirklich ab? Dafür sind `getSettings()` und die rote Warnung da.
  - Den iPhone-Wert der Analysezeit je Schritt gibt es noch nicht (Chromium: 0,12–0,14 s).
  - Ob 2 Kanäle wirklich ankommen.
- **Abschnitt 2 (Einbau für alle)** folgt erst mit Xanders Paket (Tor MK10-T). Der Übergabe-Weg H-15 ist noch offen.
- **Korrektur unter 33 Hz:** Unter 33 Hz (nur die Unteroktav-Teiltöne bei C1 und r = 2) gilt die Korrektur von 33 Hz. Im synthetischen Test mit Hochpass 25 Hz waren das dort bis 3 dB.
- **„≈“:** Das Zeichen steht weiter nur an Welle 60 (Lückenbericht Punkt 14, sichtbar anders, erst fragen).
- **„beide“:** Ob das Original beim gleichzeitigen Bearbeiten den Betrag verschiebt oder den Wert gleichsetzt, zeigt der Geräte-Abgleich. Die Spezifikation verlangt den Betrag.
- **Seite 25:** Dort sind die Tasten 1–8 Schritt-Tasten. Zu den Seiten 01–08 kommt man über die Tasten 9–16 oder ◀ ▶.

### Bitte prüfen

1. In Safari: Menü → Klang → **Wellen aufnehmen** → „Mikrofon starten“. Steht dein Mischpult als Eingang da, und „Sprach-Filter aus“ in Grün? Dann den Pegel-Test (C4 halten) und einen Wellen-Schritt aufnehmen. Kommt ✓?
2. MS 2000, Reiter GERÄT: MODUS auf DUAL stellen. TIMBRE antippen (T2, dann beide LEDs = beide) und einmal lang drücken: Solo, die LED blinkt. Ein Tipp beendet Solo.
3. Seite 25 ARPEGGIO (Taste 15): Arp an, Akkord halten, Taste 2 antippen. Die LED blinkt = Pause, und der laufende Schritt leuchtet hell.

