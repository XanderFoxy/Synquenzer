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
   (Supabase Storage: frei 1 GB gesamt – reicht für wenige Stunden Aufnahme; sonst Cloudflare R2). Upload muss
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
