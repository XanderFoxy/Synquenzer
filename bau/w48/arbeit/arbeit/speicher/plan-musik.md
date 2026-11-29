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
