# Cloud-Speicher – Bestandsaufnahme Musik-Apps (29.11.2026)

Quelle: veröffentlichter Stand (`scratchpad/push`, HEAD 49376e3a, Seite 4.98.0). Nur gelesen, nichts geändert.
Ziel (Xander 29.11.): jede App hält ihren Speicherstand in der Datenbank; danach läuft jede App unter ihrer eigenen
pages.dev-Adresse (neuer Ursprung = leerer Browser-Speicher) → vorher muss alles Unverzichtbare in der Cloud liegen.

Gemeinsame Bausteine (für alle Apps gleich, siehe Schluss): Geräte-/Nutzerkennung, eine Tabelle `app_stand`
(app, schluessel, wert jsonb, geaendert, geraet), Schreiben gebündelt (Entprellen), Audio/Bilder NICHT in die Tabelle
(höchstens später Datei-Speicher), Übernahme der alten lokalen Daten genau einmal je Gerät.

---

## 1. Mischpult (`push/mischpult`, Fassung 0.2.0)

Hinweis: `arbeit/mischpult` weicht in kern.js, senden.js, sw.js, ui.js vom veröffentlichten Stand ab (laufende Arbeit).
Gelesen wurde HEAD (Kopie: `arbeit/speicher/_quelle-mischpult-HEAD/`).

**Speicherorte**

| Ort | Schlüssel / Store | Inhalt | Größe (geschätzt) | Schreibrate |
|---|---|---|---|---|
| IndexedDB `mischpult` v1 | `songs` (keyPath `id` = `song-<hash aus Dateinamen+Größen>`) | Name, Dateiliste (Name, Größe, Rolle, Hauptsache/So-lassen), `auswahl` (Ziel, Eingriff, Rollen, BPM, Kurve), `anfang`, `verlauf` (bis 50 Rückgängig-Schritte = Kopien von `auswahl`), `merkmale` (ohne große Reihen, `merkmaleKlein`: je Spur ca. 31 Terz- + 10 Oktavwerte + Kennzahlen), `zaehler`, `rezept` (Mischrezept-JSON) | je Song ca. 10–60 KB, kein Audio | bei jeder Regler-/Rollen-Änderung (entprellt 250 ms, `merke()` ui.js:45), nach Mischen (`schreibe()` ui.js:222), nach Speichern (ui.js:344) |
| | `alben` (keyPath `id` = `album-<zeit>`) | Name, songIds, Ziel, Eingriff, Bezug, ruhig[], kurve10, erstellt | < 2 KB | bei Album-Aktionen (album-ui.js:16, 24, 52–61, 84) |
| | `einstellungen` (keyPath `key`) | nur `letzter` = {song, name} | < 200 B | mit jedem `schreibe()` |
| localStorage | `mischpult-spuren` | Merker „1“ (schon einmal Spuren geladen) | 1 B | beim Laden von Spuren (ui.js:126) |
| | `mp-haken:<songId>:<erstellt>` | Häkchen im Mischrezept {k: true} | < 1 KB je Rezept | bei jedem Häkchen (ui.js:383) |
| Cache API | `mischpult-schale-v2` | nur App-Schale (sw.js), keine Nutzerdaten | – | – |
| Datei-Ausgabe | Download/Teilen | Master-WAV, Instrumental-WAV, Mischrezept.txt/.json, ZIP, Album-Bericht.html | WAV 30–150 MB | nur auf Tipp |
| Supabase (schon da) | RPC `mischpult_einsenden` (senden.js:8) | Messwerte an Claude, nur auf Tipp, Kennung pro Sitzung zufällig (nicht gespeichert) | – | – |

**Unverzichtbar**: `songs` (vor allem `auswahl`, `rezept`, `merkmale` – die Merkmale braucht der Album-Abgleich
ohne erneutes Laden der Spuren), `alben`, `mp-haken:*`. Verzichtbar: `einstellungen.letzter`, `mischpult-spuren`,
`verlauf` (könnte gekürzt werden, z. B. letzte 10).
Audio liegt nie im Speicher – die Spuren wählt man jedes Mal neu; die Song-ID entsteht aus Dateinamen+Größen und ist
damit auf jedem Gerät gleich → Cloud-Stand passt automatisch zu denselben Spuren.

**Gefahren**
- Häufiges Schreiben: jeder Reglerzug → `songs.put` (entprellt 250 ms). Für die Cloud zusätzlich entprellen (2–5 s) und
  bei `visibilitychange=hidden`/`pagehide` sofort senden.
- `verlauf` bläht den Datensatz auf (50 × auswahl) – in der Cloud weglassen oder kürzen.
- `A.loeschen` (ui.js:332) ruft `localStorage.clear()` – auf dem heutigen gemeinsamen Ursprung löscht das den
  localStorage ALLER Apps der Seite. Mit eigenem pages.dev-Ursprung harmlos; bis dahin nur eigene Schlüssel löschen.
  „Alles löschen“ muss künftig auch die Cloud-Zeilen löschen (und das sagen).
- Mehrere Tabs/Geräte: zwei Tabs mit demselben Song überschreiben sich (letzter gewinnt). Akzeptabel; Zeitstempel
  `geaendert` ist schon im Datensatz → „neuer gewinnt“ beim Zusammenführen.
- Text in der App: „Alles bleibt auf deinem Gerät“ (index.html, Startseite) und „Gespeichert werden nur kleine
  Merkmale, kein Audio“ – muss ehrlich angepasst werden („Einstellungen werden in deinem Konto gesichert, Ton nie“).

**Einhängepunkte**
- Ein einziger Engpass: `idb(store, art, wert)` in ui.js:34. Hier `put`/`weg`/`leeren` zusätzlich in eine
  Cloud-Warteschlange legen (store+key) → bester Punkt für „bei Änderung sichern“ (fängt auch album-ui.js ab).
- Start: ui.js:457 `S.zeige = start; zeigeZuletzt();` – davor (nicht blockierend) Cloud-Stand holen und in die
  IndexedDB schreiben (neuer `geaendert` gewinnt), danach `zeigeZuletzt()` neu auslösen. `waehle()` (ui.js:130) liest
  den Song erst beim Spurenladen → Cloud muss nur bis dahin da sein.
- Einmalige Übernahme: `idb('songs','alle')`, `idb('alben','alle')`, `einstellungen` + alle localStorage-Schlüssel
  `mp-haken:*` hochladen, Merker `cloud-uebernommen` setzen.
- Häkchen: `C.haken` (ui.js:383) und `A.rezept` (ui.js:373) auf denselben Cloud-Speicher umstellen.
- Löschen: `A.loeschen` (ui.js:332).
- Service Worker: `sw.js` mit `SCHALE`/`V`/`DATEIEN`/`PRUEF` – nach Änderung `node test/sw-pruefsummen.mjs`
  (Prüfsummen neu) und SCHALE/V hochzählen.

**Aufwand**: klein (≈ 0,5 Tag) – ein Engpass, kleine JSON-Daten, kein Audio.

---

## 2. Synquenzer (`push/index.html`, 4.98.0, ≈ 7,5 MB, eine Datei)

**Wichtigster Befund: Es gibt schon einen Cloud-Speicher** (Supabase, Projekt `dbdnsryoivvezspgydpx`, Anmeldung mit
E-Mail/Passwort, Zeile ≈ 57575 `CLOUD`, ≈ 57584 `SYNC`). Er sichert **Projekte** (RPC `save_project`, Tabellen
`projects`/`project_data`, mit Versionen, Papierkorb, Konflikt-Abfrage „Übernehmen / Beide behalten“, Zusammenarbeit
in „Spaces“) und die **Sound-Bibliothek** (`user_libraries`). Er läuft aber NUR, wenn
`location.origin === 'https://xanderfoxy.github.io'` und der Pfad mit `/Synquenzer/` beginnt (`cloudWhere()`,
Zeile ≈ 57588). **Unter einer pages.dev-Adresse wäre das Online-Speichern sofort AUS** („Nur auf diesem Gerät“).

**Speicherorte**

| Ort | Schlüssel / Store | Inhalt | Größe | Schreibrate | in der Cloud? |
|---|---|---|---|---|---|
| IndexedDB `synquenzer` v2, Store `kv` (Fallback localStorage `synquenzer.*`, dann Arbeitsspeicher) – Schicht `KV()` Zeile ≈ 28283 | `project` | laufendes Projekt (Autosave-Schnappschuss {mt, app, project}) | 50 KB – 2 MB JSON | entprellt 0,8 s / max. 4 s, beim Abspielen 2 s / 20 s (`Autosave`, ≈ 28390; eingerichtet in `boot()` ≈ 57540) | ja (über `cloudOnWrite` → Outbox → `save_project`) |
| | `proj:<id>` + `projIndex` | weitere (geparkte) Songs | je wie oben | beim Song-Wechsel | ja (Outbox, `cloudReconcile` ≈ 57865) |
| | `hist:<pid>:<mt>` | automatische Versionen, 12 je Song, alle 10 min | je wie `project` | alle 10 min | nein (Server hat eigene Versionen) |
| | `lib` | Sound-Bibliothek (eigene Klänge) | 10–500 KB | bei Änderung | ja (`cloudLibSync` ≈ 58126) |
| | `cloud:*` (`device`, `me`, `meta:<lid>`, `outbox:<uid>`, `seen:<uid>`, `lib:<uid>`, `libown`) | Verknüpfung lokal↔online, Warteschlange | klein | laufend | – (gehört zum Gerät) |
| localStorage `synquenzer.rescue` | Notfall-Kopie (synchron bei `pagehide`/`hidden`) | wie `project` | bis 2 MB (Grenze ~5 MB!) | beim Verlassen | – |
| IndexedDB `synquenzer`, Store `audio` | **Takes/Aufnahmen**: Int16-PCM in Stücken zu 524 288 Werten (`TK_CHUNK`, ≈ 63837), Schlüssel `<takeId>:<n>`, `:r<n>`, `:lv1`, `:c…`, `:ci…` | Mikrofon-Aufnahmen, Chor-/Klon-Stimmen | **≈ 5,8 MB je Minute** (48 kHz, 16 bit, mono); ein Song mit vielen Takes leicht 100–500 MB | während der Aufnahme laufend (`tkStore` ≈ 63998, ≈ 71920) | **NEIN – größte Lücke** |
| IndexedDB `synq-hist` (Stores `c`, `m`) | Rückgängig-Verlauf über Neuladen hinaus, Grenze 20 MB (`HIST.limit`, ≈ 39221) | Ereignisse + Schlüsselbilder (komprimiert) | bis 20 MB | alle paar Hundert ms gebündelt | nein (verzichtbar) |
| IndexedDB `synquenzer-abspann` (Store `f`) | `logo` (eigenes Logo/Video für den Abspann), `vid5` (zuletzt gerenderter Film) | Bild/Video-Datei | Logo bis einige MB, Film bis > 64 MB | selten, auf Tipp | nein (Logo wichtig, Film verzichtbar) |
| localStorage | `synquenzer.ui` (alt `dirigent.v2.ui`) | Oberflächen-Einstellungen, Erinnerungs-Zeitstempel | < 5 KB | bei Einstellungsänderung | nein |
| | `synq-stimme-v1` | Stimmprofil (Stimmumfang/Route) | < 5 KB | selten | nein – **wichtig** |
| | `synq-spk7`, `synq-spk5-farbe`, `sq.kmp1.view`, `sq.kmp1.sec`, `sq.mlg3.view`, `synq-chs-open`, `synq-fll-grid`, `synq.perf1b.sr`, `sq-mk8cap` | Ansichts-/Gerätewahl | Bytes | bei Klick | nein (verzichtbar, gerätebezogen) |
| | `sq-vd3mo-<songId>` + `sq-vd3mo-idx` (max. 12) | Kamerafahrten-Protokoll fürs Video | bis ~100 KB je Song | beim Aufnehmen der Fahrt | nein (sollte mit) |
| | `synq-ki1`, `synq-ki1-how`, `synq-ki1-sps`, `synq-g9-asr`, `synq-g9-asr-how` | Merker „KI-Modell geladen“ | Bytes | selten | – |
| | `synq-auth`, `synq-auth-user` | Anmelde-Sitzung (Supabase) | klein | Login | – (neu anmelden) |
| | `dirigent.v1`, `dirigent.v2` | Altbestand Vorgänger-App (nur gelesen) | – | nie | – |
| sessionStorage | `synq.vw`, `synq.cloudHint` | Neu-Laden-Schutz, Hinweis einmal | Bytes | – | – |
| Cache API | `synq-app-*` (App-Schale), `synq-g9-v1`, `synq-g9-asr-v1`, `synq-ki1-v1` | heruntergeladene KI-/Sprachmodelle | **Dutzende bis Hunderte MB** | einmalig | nein – nachladbar, keine Nutzerdaten |
| IndexedDB `synq-miccheck` | nur Schreibtest, wird wieder gelöscht | – | – | – | – |
| Datei-Ausgabe | „Als Datei sichern“, „Alles sichern“ (`backupAll` ≈ 58090: alle Projekte + Sounds als JSON), ZIP mit Takes, WAV/Video-Export | – | – | auf Tipp | – |

**Unverzichtbar**: Projekte (schon in der Cloud, sofern angemeldet), Sound-Bibliothek (schon), **Takes-Audio (fehlt)**,
Stimmprofil `synq-stimme-v1`, Abspann-Logo, Kamerafahrten `sq-vd3mo-*`. Verzichtbar: `synq-hist`, `hist:*`,
Ansichts-Merker, Modell-Caches, gerenderter Film `vid5`.

**Gefahren**
1. **Ursprungswechsel schaltet die Cloud ab** (`cloudWhere()` vergleicht fest mit `CLOUD.origin`/`CLOUD.path`).
   Außerdem: Service Worker wird mit `scope: CLOUD.path` (`/Synquenzer/`) registriert (≈ 57797) – unter pages.dev
   (Wurzel `/`) passt das nicht; `cloudPagesExtras()` lädt Manifest/Schriften relativ. In Supabase-Auth müssen die
   neue Site-URL/Redirect-URLs eingetragen werden (E-Mail-Bestätigung, Passwort vergessen).
2. **Nicht angemeldet = nichts in der Cloud.** Wer heute ohne Konto arbeitet, verliert beim Umzug alles, was nicht als
   Datei gesichert ist. Projekte eines anderen Kontos auf dem Gerät werden absichtlich nicht hochgeladen (`foreign`).
3. **Takes sind nur lokal** und groß (5,8 MB/min). Gehören nicht in eine Tabelle, sondern in einen Datei-Speicher
   (Supabase Storage: frei ca. 1 GB gesamt, bitte prüfen – reicht für wenige Stunden Aufnahme; sonst Cloudflare R2). Upload muss
   stückweise, wiederaufnehmbar und nur im WLAN/auf Wunsch laufen; nie während der Aufnahme (Ton-Aussetzer).
4. Sehr häufiges Schreiben ist schon gelöst (Entprellen + Outbox + Rückoff 2/5/15/60 s).
5. Mehrere Tabs/Geräte: schon gelöst über `p_base`-Version → Antwort `conflict` → Nutzer wählt.
6. `synquenzer.rescue` in localStorage: bei großen Projekten > 5 MB scheitert die Notfallkopie still.

**Einhängepunkte**
- **pages.dev-Freischaltung**: `cloudWhere()` (≈ 57588) – statt festem `CLOUD.origin` eine Liste erlaubter Heimat-
  Adressen (alte github.io + neue pages.dev); `CLOUD.path` je Adresse (`/Synquenzer/` bzw. `/`); SW-`scope` mit.
  Override existiert schon: `window.__synqCloud` (≈ 57582).
- **Beim Start aus der Cloud laden**: schon vorhanden – `cloudInit()` (≈ 57787) → `cloudSignedIn()` →
  `cloudReconcile()` holt fehlende Songs (`missing`), öffnet den neuesten, wenn das Gerät leer ist („Deine Songs sind
  da“). Auf dem neuen Ursprung reicht: Anmelden.
- **Bei Änderung sichern**: schon vorhanden – `Autosave.onWritten` → `cloudOnWrite(snap)` → `cloudFlush()`.
- **Takes nachrüsten**: einziger Engpass `KV().aput/aget/adel` (≈ 28334–28337). `aput` → zusätzlich Upload-
  Warteschlange (Schlüssel = `<takeId>:<n>`, Pfad `takes/<uid>/<songSid>/<key>`); `aget` → wenn lokal leer, aus der
  Cloud holen und lokal ablegen. Aufräumen (`adel`, ≈ 65069/65313) spiegeln.
- **Kleinkram nachrüsten** (Stimmprofil, Kamerafahrten, Abspann-Logo): als Teil des Projekts (`S.settings`) oder als
  eigene Zeile `app_stand` (`synquenzer`, `stimme`/`vd3:<sid>`/`logo`). Logo als Datei in Storage.
- **Einmalige Übernahme**: Auf der ALTEN Adresse (github.io/Synquenzer) vor dem Umzug: anmelden, `cloudReconcile`
  mit `claim` alle lokalen Songs hochladen lassen, dann Takes hochladen; erst wenn „alles gespeichert“ steht,
  umleiten. Rückfall: `backupAll()` (+ ZIP mit Takes) als Datei. Ein Hinweis-Banner auf der alten Adresse „Bitte
  einmal anmelden, damit deine Songs mitkommen“ ist der sicherste Weg.

**Aufwand**: Projekte/Sounds: klein (Adressliste + Auth-URLs, ≈ 0,5 Tag). Takes-Audio in die Cloud: groß
(≈ 2–3 Tage: Storage-Bucket + Regeln, stückweiser Upload, Nachladen, Platzanzeige, Tests). Kleinkram: ≈ 0,5 Tag.

---

## 3. Gesangstrainer (`push/gesangstrainer`, ES-Module, kein Service Worker)

Alle Zugriffe laufen über **eine Datei: `js/speicher.js`** (mit Ersatz im Arbeitsspeicher, falls der Speicher fehlt).

**Speicherorte**

| Ort | Schlüssel / Store | Inhalt | Größe | Schreibrate |
|---|---|---|---|---|
| IndexedDB `gesangstrainer` v1 | `lieder` (keyPath `id`) | eigene Lieder: Titel, Sprache, Teile, Zeilen mit Silben und Zeiten, Umfang, BPM, `audioArt` (`getrennt`/`mix`) | 5–50 KB je Lied | beim Anlegen (app.js:1576), Löschen (app.js:624) |
| | `audio` (Schlüssel `<liedId>` und `<liedId>#instrumental`) | **hochgeladene Audiodateien als Blob** (Gesangsspur, Instrumental oder Mix; MP3/WAV/AIFF …) | **3–60 MB je Datei** | beim Anlegen (app.js:1550, 1551, 1561) |
| localStorage, Vorsilbe `gt.` (über `hole`/`merke`, speicher.js:97–111) | `gt.stimme` | gemessene Stimmlage | < 2 KB | nach Stimmtest |
| | `gt.profil` | Stimmprofil (aus Liedern abgeleitet) | < 5 KB | nach Analyse (app.js:1352) |
| | `gt.stimmAnalysen` | bis 12 kompakte Stimm-Analysen (app.js:354) | 10–100 KB | je Analyse |
| | `gt.fortschritt` | {liedId: {teile, stufen}} – abgehakte Teile/Stufen | 1–20 KB | bei jedem Haken (speicher.js:131) |
| | `gt.verlauf` | Übungsverlauf, bis 400 Einträge (app.js:419) mit Prozent/Teilen | 20–150 KB | nach jeder Übung/Zeile |
| | `gt.einheitStand` | laufende Übungseinheit (Schritt) | < 2 KB | je Schritt (app.js:1692, 1741, 1770) |
| | `gt.letztesLied`, `gt.liedHoehe`, `gt.lmTeil`, `gt.trans` | zuletzt geöffnet, Transposition, Teil | Bytes | bei Bedienung |
| | `gt.einst`, `gt.trainerEin`, `gt.trainerPause`, `gt.warmEin`, `gt.uebFilter`, `gt.kopfhoererGesagt` | Einstellungen, Merker | Bytes | bei Bedienung |
| Datei-Ausgabe | – | keine Export-Funktion gefunden | – | – |

**Unverzichtbar**: `lieder`, `audio` (die eigenen Dateien – ohne sie keine Mitsing-Wiedergabe/Melodie), `stimme`,
`profil`, `stimmAnalysen`, `fortschritt`, `verlauf`. Verzichtbar: die übrigen Merker (aber billig mitzunehmen).

**Gefahren**
- Audio-Blobs sind groß → nicht in die Tabelle, sondern Datei-Speicher (Storage); ohne Audio funktioniert ein Lied
  noch (Text/Silben/Noten), aber nicht das Mitsingen mit Original → Hochladen ist Pflicht, sonst „verloren“.
  Die Dateien sind oft fremde, geschützte Aufnahmen → nur privat ablegen, nie teilen/öffentlich verlinken.
- `merke()` schreibt bei jeder Übung den ganzen `verlauf` (bis 150 KB) neu → für die Cloud entprellen (z. B. 3 s)
  und nur geänderte Schlüssel senden.
- Mehrere Tabs: `verlauf`/`fortschritt` werden als Ganzes überschrieben → beim Zusammenführen Einträge vereinen
  (Verlauf: nach `datum` mischen; Fortschritt: Haken vereinigen), nicht „letzter gewinnt“.
- Texte in der App: Kopfkommentar „Alles bleibt auf dem Gerät“ (speicher.js:1, app.js:3) und evtl. Hinweise in der
  Oberfläche ehrlich anpassen.

**Einhängepunkte** (alles in `js/speicher.js`)
- Bei Änderung sichern: `merke()` (Z. 105), `speichereLied()` (Z. 63), `speichereAudio()` (Z. 82),
  `loescheLied()` (Z. 72) → Cloud-Warteschlange.
- Beim Start laden: `hole()` ist **synchron** (localStorage) → Cloud-Stand vor dem ersten `zeige()` holen
  (app.js:1974 `hashchange` + Erstaufruf) und in localStorage/IndexedDB spiegeln; danach Seite neu zeichnen.
  `lieder()`/`ladeAudio()` (Z. 47, 90): fehlt ein Lied/Audio lokal → aus der Cloud nachladen (Audio erst beim Öffnen).
- Einmalige Übernahme: alle `gt.*`-Schlüssel + `lieder.getAll()` + alle `audio`-Schlüssel hochladen, Merker setzen.

**Aufwand**: mittel (≈ 1 Tag) – kleine Werte sehr einfach (ein Engpass), Audio-Upload braucht den gemeinsamen
Datei-Speicher (siehe Synquenzer-Takes, gleicher Baustein).

---

## 4. Klavier-Lernhilfe (`push/klavier`, ES-Module, kein Service Worker)

**Speicherorte**

| Ort | Schlüssel / Store | Inhalt | Größe | Schreibrate |
|---|---|---|---|---|
| IndexedDB `klavier-lernhilfe` v1 | `stuecke` (keyPath `id` = `eigen-<zeit>`) | eigene Stücke: `{id, titel, name, daten, datum, haende?, scan?}`; `daten` = Original-Datei als ArrayBuffer (MusicXML, MXL, MIDI) oder MusicXML-Text aus dem Noten-Scanner; `scan` = {gesamt, sicher, geprueft, markiert[]} | MusicXML 20–500 KB, MIDI 5–100 KB, Grenze 30 MB (`MAX_DATEI`, app.js:132) | beim Laden einer Datei (app.js:148), Hände-Wahl (app.js:187), Scan übernehmen (app.js:359), Löschen (app.js:333) |
| localStorage / sessionStorage / Cache | – | **nichts** (Tempo, Übungsstand, Einstellungen werden gar nicht gemerkt) | – | – |
| Noten-Scanner | – | Fotos/PDFs und gelesene Takte nur im Arbeitsspeicher, beim Neuladen weg | – | – |
| Datei-Ausgabe | Download (app.js:244) | MusicXML/MIDI-Ausgabe | klein | auf Tipp |

**Unverzichtbar**: der Store `stuecke`. Beispiele (`beispiele/*.musicxml`) kommen vom Server.

**Gefahren**: binäre `daten` (MXL = ZIP, MIDI) müssen für eine JSON-Tabelle als Base64 (+33 %) oder als Datei in
Storage abgelegt werden; MusicXML als Text geht direkt. Sehr seltenes Schreiben, keine Mehr-Tab-Probleme.
Laufender Scan geht beim Neuladen verloren (heute schon so – wäre ein eigener Wunsch, nicht Teil des Umzugs).

**Einhängepunkte** (app.js:85–92, alle in einem Block)
- Sichern: `eigenesSpeichern()` (Z. 90), `eigenesLoeschen()` (Z. 92).
- Laden: `eigeneListe()` (Z. 85) / `eigenesHolen()` (Z. 91) – beim Start Cloud-Liste holen und fehlende Stücke in
  IndexedDB legen; Aufruf vor `route()` (letzte Zeile app.js).
- Übernahme: `dbTun('readonly', s => s.getAll())` einmal hochladen.

**Aufwand**: klein (≈ 0,5 Tag).

---

## 5. The Wall (`push/the-wall`: Ablage `index.html`, `werkstatt2/`, `werkstatt3/`, statische Ordner `projekt12/`, `gesang-vokale/`)

`index.html` (Ablage) speichert nichts; `projekt12/` und `gesang-vokale/` sind feste Dateien auf dem Server
(MP3/WAV, bis 70 MB) – keine Nutzerdaten, ziehen mit der Seite um.

**Speicherorte**

| Seite | Ort | Schlüssel / Store | Inhalt | Größe | Schreibrate |
|---|---|---|---|---|---|
| Werkstatt 2 | localStorage | `tw-gesang-werkstatt-2` | {v:1, `zg` (eigene Zieh-/Zuordnungs-Änderungen an Silben/Tönen), `hist`/`redo` (je bis 80 Schritte), `notiz`, `gesendet`, `ansicht`} | 10–300 KB | entprellt 400 ms nach jeder Bearbeitung (`sichernSpaeter`, Z. ≈ 298) |
| Werkstatt 3 | IndexedDB `werkstatt3-verlauf` v1 | `meta` (keyPath `id`): Versionen ohne Audio (Name, Nr., Noten, Anker, Spitzen, Bericht, Einstellungen, Silben) | 20–200 KB je Version | je Bearbeitung (`sichern(v)`, verlauf.js:90) |
| | | `audio` (Schlüssel = Versions-ID): **Float32-Audio jeder Version** (Original, Gereinigt, Auto-Durchlauf, jeder manuelle Zug), max. 20 Versionen (`MAX`) | **≈ 11 MB je Minute** (48 kHz, mono, 32 bit) → eine 4-Minuten-Spur ≈ 45 MB je Version, voll ≈ 0,9 GB | je Bearbeitung |
| | | `zustand` (`vorne`) | welche Version vorne liegt | Bytes | bei jedem Wechsel |
| | localStorage | `w3-einst` | BPM, Taktart, Versatz, Raster, Skala, Grundton, Stärken, Reinigungs-Schalter | < 1 KB | bei Einstellungsänderung |
| | | `w3-thema` | Farbthema | Bytes | selten |
| | | `ton-post-code` | **Zugangscode der Ton-Post** (gemeinsam mit `ton-post/`, gleicher Ursprung) | Bytes | einmal |
| | Cache API | `synq-g9-asr-v1` | Sprachmodell (Whisper base), **gemeinsam mit dem Synquenzer** | ≈ 95 MB (WASM) / ≈ 125 MB (WebGPU) | einmalig |
| | Supabase (schon da) | Edge-Functions `ton-ticket`/`ton-fertig`, Bucket `ton-eingang` (senden.js:24) | Gesang privat an Claude senden, in 16-MiB-Teilen, fortsetzbar | – | auf Tipp |
| | Datei-Ausgabe | Download (io.js:277) | WAV/Export | – | auf Tipp |

**Unverzichtbar**: Werkstatt 2 `zg` + `notiz` (+ `hist`); Werkstatt 3 die Versions-Metadaten (`meta`) und
mindestens Audio von „Original“ und der vordersten/neuesten Version; `w3-einst`. Verzichtbar: Zwischen-Versionen-
Audio (aus Original + Metadaten nicht immer exakt nachrechenbar → ehrlich als „nur auf diesem Gerät“ kennzeichnen
oder wahlweise hochladen), Thema, Modell-Cache.

**Gefahren**
- **Riesige Float32-Blobs** (bis ≈ 1 GB) – niemals in eine Tabelle; in Storage nur ausgewählte Versionen, vorher in
  16-bit oder verlustfrei komprimieren (halbiert die Größe). Upload nur auf Wunsch/WLAN.
- **Fester Ursprung im Code**: senden.js:24 `HERKUNFT = 'https://xanderfoxy.github.io'` – die Edge-Functions
  `ton-ticket`/`ton-fertig` lassen per CORS nur diese Seite zu → unter pages.dev geht „An Claude senden“ kaputt, bis
  die Function die neue Adresse erlaubt.
- **Gemeinsam genutzte Daten zerfallen**: `ton-post-code` (mit Ton-Post) und der Modell-Cache (mit Synquenzer)
  funktionieren nur, solange beide auf demselben Ursprung liegen. Getrennte pages.dev-Adressen = Code neu eingeben
  und **das Modell ein zweites Mal laden (≈ 95 MB)**. Der Code ist ein Geheimnis → nicht im Klartext in die
  allgemeine Tabelle, sondern im Konto (eigene Zeile nur für den Besitzer lesbar) oder weiterhin nur lokal.
- Werkstatt 2 schreibt alle 400 ms den ganzen Stand (mit 80 Rückgängig-Schritten) → für die Cloud ohne `hist`/`redo`
  oder stark entprellt (5 s + beim Verlassen).

**Einhängepunkte**
- Werkstatt 2: `sichern()` (index.html Z. ≈ 293) → Cloud; Laden-Block Z. ≈ 283 (vor dem ersten Zeichnen
  Cloud-Stand holen; neuerer gewinnt – Feld `mt` fehlt noch, muss dazu).
- Werkstatt 3: `verlauf.js` ist der Engpass – `sichern(v)` (Z. 90), `zustandSichern()` (Z. 103),
  `entfernenGespeichert()` (Z. 107), `leeren()`, `wiederherstellen()` (Z. 243, aufgerufen ui.js:1136).
  Einstellungen: `einstSichern()` (ui.js:22). Code: `codeMerken`/`codeVergessen` (senden.js).
- Übernahme: `tw-gesang-werkstatt-2` und `w3-einst` hochladen; `meta.getAll()` hochladen; Audio nur „Original“ +
  vorderste Version (Rest auf Wunsch).

**Aufwand**: Werkstatt 2 klein (≈ 2 h). Werkstatt 3 Metadaten/Einstellungen klein, Audio mittel–groß (≈ 1–1,5 Tage,
gleicher Datei-Baustein wie Synquenzer/Gesangstrainer). CORS-Freigabe der Ton-Post-Functions: klein, aber Pflicht.

---

## Übergreifend: was für alle fünf gilt

1. **Zwei Arten Daten**: (a) kleine JSON-Stände (Einstellungen, Fortschritt, Projekte, Stücke) → eine Tabelle
   `app_stand(owner, app, schluessel, wert jsonb, mt, geraet)` mit Zeilenschutz (nur Besitzer); (b) große Dateien
   (Takes, eigene Lieder-Audios, Werkstatt-Versionen) → Datei-Speicher (Supabase Storage, privater Bucket je
   Nutzer, signierte Uploads wie bei der Ton-Post – der Weg existiert schon: `ton-ticket` mit 16-MiB-Teilen).
   **Platz ehrlich prüfen**: Der kostenlose Supabase-Tarif hat (Stand meines Wissens, vor der Entscheidung im Dashboard prüfen) 1 GB Datei-Speicher und 500 MB Datenbank; die
   Werkstatt-3-Versionen allein können das sprengen. Für Audio größer planen (Pro-Tarif oder Cloudflare R2) –
   Entscheidung für Xander.
2. **Anmeldung**: Der Synquenzer hat schon Konto + E-Mail/Passwort (Supabase Auth). Alle Apps sollten dasselbe Konto
   nutzen (ein Login für alle). Achtung: Auf getrennten pages.dev-Ursprüngen teilt sich der Browser die Anmeldung
   NICHT – jede App braucht einmal ihr eigenes Anmelden (oder eine gemeinsame Anmeldeseite mit Weitergabe).
3. **Reihenfolge für den Umzug** (damit nichts verloren geht): (1) Cloud-Speicher in die Apps auf der ALTEN Adresse
   einbauen, (2) Nutzer meldet sich dort an, alte lokale Daten werden einmal hochgeladen, Anzeige „alles gesichert“,
   (3) erst dann umleiten. Auf der alten Adresse die lokalen Daten NICHT löschen (Rückfall).
4. **Feste Adressen im Code**, die beim Umzug brechen: Synquenzer `CLOUD.origin`/`CLOUD.path` + SW-Scope; Werkstatt 3
   `HERKUNFT` + CORS der Edge-Functions `ton-ticket`/`ton-fertig` (auch die Ton-Post selbst); Supabase-Auth Site-URL/
   Redirects. Mischpult-`senden.js` (REST-RPC) ist ursprungsunabhängig.
5. **Gemeinsamer Ursprung heute** (`xanderfoxy.github.io`): Mischpult `localStorage.clear()` löscht heute fremde
   Schlüssel mit; Modell-Cache und Ton-Post-Code werden heute geteilt – nach der Trennung nicht mehr.
6. **Schreib-Takt für die Cloud**: lokal sofort wie bisher, Cloud entprellt 2–5 s, sofort bei `pagehide`/
   `visibilitychange=hidden` (Synquenzer-Muster mit Outbox und Rückoff übernehmen).
7. **Ehrliche Texte** anpassen: Mischpult („Alles bleibt auf deinem Gerät“), Gesangstrainer (Kommentar/Hinweise),
   Werkstatt 3 („nur auf diesem Gerät“).

| App | wichtigste Schlüssel/Stores | typische Größe | Aufwand |
|---|---|---|---|
| Synquenzer | IDB `synquenzer` (`kv`: project, proj:*, lib; `audio`: Takes), `synq-stimme-v1`, `sq-vd3mo-*`, Abspann-Logo | JSON bis 2 MB/Song, Takes 5,8 MB/min | Cloud für Projekte existiert → nur Adresse freischalten (klein); Takes groß (2–3 Tage) |
| Mischpult | IDB `mischpult` (songs, alben, einstellungen), LS `mp-haken:*` | 10–60 KB je Song, kein Audio | klein (0,5 Tag) |
| Gesangstrainer | IDB `gesangstrainer` (lieder, audio), LS `gt.*` (11 Schlüssel) | JSON < 300 KB, Audio 3–60 MB je Lied | mittel (1 Tag) |
| Klavier | IDB `klavier-lernhilfe` (stuecke) | 5–500 KB je Stück | klein (0,5 Tag) |
| The Wall | LS `tw-gesang-werkstatt-2`, `w3-einst`, IDB `werkstatt3-verlauf` (meta, audio, zustand) | JSON < 300 KB, Audio bis 45 MB je Version (≈ 0,9 GB voll) | W2 klein; W3 Audio mittel–groß (1–1,5 Tage) |
