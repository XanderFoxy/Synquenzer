# Cloud-Speicher – Bestandsaufnahme Alltags-Apps (29.11.2026)

Quelle: veröffentlichter Stand `scratchpad/push` (HEAD a31dc739). Ton-Post: `git show HEAD:ton-post/` (Commit 82baa198). In
`arbeit/ton-post` ist nur `ton.js` anders (Rückkehr-Fix, unveröffentlicht), der Speicher-Teil ist gleich. Ich habe alles nur
gelesen und nichts geändert. Rohnotizen je App liegen in `arbeit/speicher/alltag-notizen/01…07-*.md`.
Ziel (Xander 29.11.): Jede App hält ihren Speicherstand in der Datenbank. Danach läuft jede App direkt unter ihrer
pages.dev-Adresse (neuer Ursprung = leerer Browser-Speicher). Deshalb muss vorher alles Unverzichtbare in der Cloud liegen.

## 0. Was für alle acht gilt

- **Ein Ursprung heute**: Alle Kurzlinks leiten auf `https://xanderfoxy.github.io/Synquenzer/<app>/` um (`push/kurz/*`:
  mein-vorteil, weltkueche, atem, mein-amt → `amt/`, weihnachts-app → `weihnachten/`). Bildwerk, Ton-Post und Übersicht haben
  keinen Kurzlink. localStorage und IndexedDB gelten für den ganzen Ursprung. Alle Apps halten eigene Präfixe ein
  (`mein-vorteil-*`, `wk.*`, `atem.v1.*`, `jc-*`, `ton-post-*`, `bildwerk*`, `wz-*`, `uebersicht.*`). Ausnahmen bei Mein
  Vorteil: die Altschlüssel `vorteile-weg` und `konz-alle`.
- **Home-Bildschirm = eigener Speicher**: Mein Vorteil, Weltküche, Atem, Weihnachten und Bildwerk sind als Home-Bildschirm-App
  gedacht (`apple-mobile-web-app-capable`). Bei Mein Vorteil steht das ausdrücklich im README. Was in der Home-Bildschirm-App
  liegt, sieht Safari nicht. Den Umzug kann also nur die App selbst machen, und zwar auf der **alten** github.io-Adresse:
  hochladen → „alles gesichert“ zeigen → erst dann die neue Adresse anbieten. Lokale Altdaten werden nie gelöscht.
- **Gemeinsames 5-MB-Kontingent**: Heute teilen sich alle Apps und der Synquenzer den localStorage von github.io. Mein Vorteil
  legt allein 0,3–0,8 MB Zwischenspeicher hinein (Kommentar in woche.js:11 „den teilt sich die Seite mit dem Synquenzer“).
  Nach der Trennung gibt es diese Enge nicht mehr.
- **Cookies** nutzt keine App. Die **Cache API** enthält überall nur App-Schale, Inhalte, Modelle oder Stimmen und keine
  Nutzerdaten. Einzige Ausnahme sind die Datenstände von Mein Vorteil (`mv-woche`, `mv-essen`, `mv-spartricks`). Die kann man
  neu holen, also gehören sie nicht in die Cloud.
- **Keine App hört auf das `storage`-Ereignis**. Bei zwei Tabs gewinnt der zuletzt schreibende. Mit der Cloud wird daraus
  „mehrere Geräte“, deshalb steht unten je App eine Zusammenführ-Regel.
- **Gemeinsamer Baustein** (wie in plan-musik.md / plan-lernen.md): Tabelle `app_stand(owner, app, schluessel, wert jsonb, mt,
  geraet)` mit Zeilenschutz, Zugriff über RPC (Supabase-Projekt wie bei der Ton-Post). Lokal wird sofort geschrieben wie
  bisher. Die Cloud wird entprellt (2–5 s) beschrieben und sofort bei `pagehide`/`visibilitychange=hidden`. Übernahme genau
  einmal je Gerät und App. Große Dateien (Audio, Fotos) kommen nicht in die Tabelle, sondern höchstens in einen privaten
  Datei-Speicher.
- **Startmuster**: Fast alle Apps lesen ihren Zustand beim Laden des Skripts sofort aus localStorage, ohne `await`. Deshalb gilt
  einheitlich: (a) Ist der lokale Speicher leer (erster Start auf der neuen Adresse), zuerst die Cloud holen, in den
  localStorage schreiben und dann das Hauptskript starten (bzw. einmal neu laden). (b) Sonst zuerst lokal zeigen und die
  Cloud im Hintergrund vergleichen. Ist die Cloud neuer (anderes Gerät), schreiben und neu zeichnen.
- **Ehrliche Texte**: Mehrere Apps versprechen „bleibt auf dem Gerät“ (je App genannt). Diese Texte müssen umgeschrieben werden.

---

## 1. Mein Vorteil (`push/mein-vorteil`, SW `mein-vorteil-15`; `push/vorteile` ist nur noch Weiterleitung)

Jede Datei hat ihr eigenes `lies`/`merk`-Paar: index.html:908-909, woche.js:78-79, filme.js:78-79, essen.js:40-41,
spartricks.js:38-39, ausfluege.js:23-24. Alles liegt synchron im localStorage. Es gibt keine IndexedDB und kein CSP-Meta.
`push/vorteile/index.html:232-233` liest nur noch `vorteile-weg`, und `vorteile/sw.js` löscht alte `vorteile-*`-Caches.

| Ort | Schlüssel | Inhalt | Größe | Schreibrate |
|---|---|---|---|---|
| LS (Nutzerdaten) | `mein-vorteil-filme-besitz` | {v:1, roh: bis 3000 Titel, modus, nicht: bis 500} | typ. 5–40 KB, max ≈ 150 KB | auf Tipp, Link-Import `#besitz=` (index.html:624-645) |
| | `mein-vorteil-krypto` | {v:2, coins:{…:{kaeufe:[{betrag, kurs/menge}], aktuell}}} | < 2 KB | auf Tipp (2790 `kryptoMerken`), Link-Import `#krypto=` (588-609) |
| | `mein-vorteil-krypto-zone` | zuletzt gemeldete Zone je Coin | < 200 B | bei Zonenwechsel (2791) |
| | `mein-vorteil-krypto-thema` | privates ntfy-Thema (Name) | < 70 B | auf Eingabe (3023), Link `#ntfy=` (612-621) |
| | `mein-vorteil-produkte` | {aus:[ids], eigene:[Wörter]} | < 3 KB | auf Tipp (1172 `merkMeine`, 3389-3397) |
| | `mein-vorteil-woche-produkte` | {v:1, liste: bis 12 {w, sorte, seit}} | < 1 KB | woche.js:301 |
| | `mein-vorteil-woche-gemerkt` | {v:1, liste, gesendet, offen} | 1–10 KB | woche.js:318 |
| | `mein-vorteil-essen-gemerkt` (+ `-gesendet`) | [ids] / {zeit, offen} | < 2 KB | essen.js:662, 672/677 |
| | `mein-vorteil-spartricks-gemerkt`, `-geburtstag` | [ids] / „MM-TT“ | < 2 KB | spartricks.js:276, 426 |
| | `mein-vorteil-bewerbung` | {v:1, profil{hoerprobe, video, fotos, kontakt}, texte: bis 40 {betreff, text, t}} | 2–80 KB | index.html:2598 `bewMerken` |
| | `mein-vorteil-weg` (+ alt `vorteile-weg`) | ausgeblendete Einträge, bis 300 ids | < 10 KB | auf Tipp (3375, 3379) |
| LS (abgeleitet) | `mein-vorteil-filme-hab` | {v:1, ids: bis 3000 Apple-Nummern} aus Besitz berechnet | < 60 KB | filme.js:760-771 |
| LS (Einstellungen) | `-woche-stufe/-markt/-weitere`, `-essen-chip/-filter`, `-filme-chip/-filter/-auswahl`, `-spartricks-chip`, `-ausfluege-filter`, `-neben-filter`, `konz-alle`, `-umzug`, `-filme-{wunsch,most,advent}-gesehen`, `-filme-besitz-neu` | Wahl der Oberfläche, Melde-Signaturen | je < 200 B | auf Tipp |
| LS (sensibel, gerätegebunden) | `mein-vorteil-woche-standort` | {lat, lon auf ≈ 1 km gerundet, t} | < 100 B | woche.js:796 |
| LS (Zwischenspeicher) | `mein-vorteil-daten-{angebote,vorteile,konzerte,filme,filmkatalog,musik}`, `-ausfluege`, `-bands`, `-kurs`, `-essen-kachel`, `-spartricks-kachel`, `-woche-merk-kachel`, alt `-daten-spartricks` | letzte Abrufe | zusammen 0,3–0,8 MB | bei jedem Laden, Kurs alle 60 s (2835) |
| Cache API | `mein-vorteil-15`, `mv-woche`, `mv-essen`, `mv-spartricks`; `synq-app-1` wird nur gelesen/repariert (3504-3515) | Schale + Datenstände | – | – |

**Unverzichtbar**: Filmsammlung (`filme-besitz`), Krypto-Käufe (`krypto`), gemerkte Produkte, Angebote und Tipps
(`produkte`, `woche-produkte`, `woche-gemerkt`, `essen-gemerkt`, `spartricks-gemerkt`), Bewerbungstexte (`bewerbung`),
`weg`, Geburtstag. Angenehm sind die Einstellungen. **Nicht** in die Cloud gehören alle `-daten-*`, `-kachel`, `-kurs` und
`-bands` (neu holbar), `filme-hab` (wird neu berechnet) und der Standort (wird neu geortet).

**Einhängepunkte**
- Start: Der Zustand wird beim Laden gelesen, an vielen Stellen verteilt: `<head>`-Importe 588-645, `meine` 1171, `weg` 1753,
  `nf` 2107, `bew` 2591, `kryptoLaden()` 2777, `zonen` 2791, Module bei `start()`. Deshalb Startmuster (a) aus Abschnitt 0:
  bei leerem Speicher Cloud → localStorage → Hauptskript. Der beste Ort ist ein kleines Skript vor dem `<head>`-Import-Block
  (vor Zeile 588).
- Bei Änderung: Sechs `merk`-Helfer müssten je einen Aufruf `MVSicherung.geaendert(k)` bekommen. Einfacher und robuster ist ein
  Baustein mit einer **Erlaubt-Liste** der unverzichtbaren Schlüssel. Er liest bei `geaendert()`, `pagehide` und `hidden` diese
  Schlüssel aus und lädt nur Abweichungen hoch.
- Übernahme: dieselbe Erlaubt-Liste einmal hochladen, `vorteile-weg` in `mein-vorteil-weg` zusammenführen.

**Gefahren**: Krypto-Bestand, privates ntfy-Thema und Standort sind privat. Sie dürfen nur mit Zeilenschutz in die Cloud,
das Thema und den Standort besser gar nicht (das Thema kommt per `#ntfy=`-Link neu). Die Merklisten gehen heute schon an ein
öffentliches ntfy-Thema (Radar), das ist kein Ersatz für die Sicherung. Zusammenführen: Listen als Vereinigung mit
Löschvermerk, `krypto`/`bewerbung` je Eintrag nach Zeit, sonst gewinnt der neueste Stand. Die Seite sagt an mehreren Stellen
„nur auf diesem Gerät … nie gesendet“ (Kommentare 586, 612, 624, 2105, 2589, 3002 und in der Oberfläche). Diese Texte müssen
angepasst werden.
Neue Fassung: `CACHE` in sw.js hochzählen (`mein-vorteil-16`).

**Aufwand: mittel (≈ 1 Tag).** Es sind viele Schlüssel in sechs Dateien, verteilte Leser und private Werte. Die Daten selbst
sind aber klein.

---

## 2. Weltküche (`push/weltkueche`, FASSUNG 5; SW `weltkueche-5-78f15d17`, von `skripte/bau_app.py` erzeugt)

| Ort | Schlüssel | Inhalt | Größe | Schreibrate |
|---|---|---|---|---|
| localStorage, Präfix `wk.` (Helfer `sp` app.js:15-20) | `wk.merkliste` | [Gericht-ids] | < 2 KB | auf Tipp (205 `merkUmschalten`, 689) |
| | `wk.portionen.<id>` | Zahl | je < 10 B | auf Tipp (399) |
| | `wk.schritte.<id>` | [bool] Koch-Fortschritt | je < 100 B | auf Tipp (426, 684) |
| | `wk.filter` | Kontinent | < 20 B | auf Tipp (188) |
| Cache API | `weltkueche-5-*`, `weltkueche-daten` | Schale, Kontinent-JSON | – | – |

**Unverzichtbar**: `wk.merkliste`. Angenehm: Portionen und Schritte. Es gibt keine IndexedDB, keine Cookies, keinen Export.
**Einhängepunkte**: `sp.schreiben`/`sp.weg` (app.js:17-19) sind die einzigen Schreibstellen. Start: `S.merk` wird in Zeile 25
sofort gelesen, die Cloud danach in `los()` (748) nachladen, dann `merkZahl()` aufrufen und neu zeichnen. Übernahme: alle
`wk.*`-Schlüssel.
**Gefahren**: keine. Merkliste als Vereinigung zusammenführen. Neue Fassung über `FASSUNG` in `bau_app.py` (nicht von Hand).
**Aufwand: sehr klein (1–2 Std.).**

---

## 3. Atem (`push/atem`, 0.2.4; SW `atem-schale-v12` + `V`)

| Ort | Schlüssel / Store | Inhalt | Größe | Schreibrate |
|---|---|---|---|---|
| localStorage `atem.v1.*` (nur über speicher.js:4-5) | `protokoll` | bis 3000 Sitzungen {t, technik, plan_s, ist_s, ende, tabelle?, anstrengung?, zeichen?} | typ. 10–100 KB, max ≈ 1,5 MB | je Sitzungsende (app.js:284, meditation-seite.js:179, summ-mikro.js:114) |
| | `training`, `singen4w` | 8-Wochen-Plan, Teilplan | 1–10 KB | je Einheit/Tipp (app.js:287, 296, 309, 335-338) |
| | `messwerte` | {Übung: [Werte]} | < 20 KB | je Messung (app.js:260) |
| | `sicherheit` | erst, lang_gesehen, **sperre_bis**, kraft_zuletzt, med_erst | < 1 KB | selten (app.js:67, 79, 253, 285) |
| | `einst`, `klang` | Einstellungen inkl. `laengen` je Übung | < 1 KB | **beim Ziehen am Längen-Schieber bei jedem `oninput`** (app.js:204) |
| | `ziel`, `selbst` (bis 2000), `zielwahl`, `zvor`, `erinnerung` (ntfy-Thema), `health` | Ziele/Erinnerung | < 30 KB | auf Tipp (ziele.js:21-32, erinnerung.js:11-12, health.js:34) |
| | `neu`, `thema` (layout.js:41/51, direkt) | Hinweis-Punkte, Hell/Dunkel | < 200 B | auf Tipp |
| IndexedDB `atem.v1.musik` v1, Store `stueck`, Schlüssel `aktuell` | {meta, pcm Int16, 22 050 Hz, bis 300 s} | **eigenes Musikstück als Audio** | **bis ≈ 13 MB** | beim Wählen (musik.js:138-150, 172) |
| Cache API | `atem-schale-v12`, `atem-stimme-v1` | Schale, Stimm-MP3 | – | – |
| Datei | `speicher.export(VERSION)` = {app:'atem', format:1, daten{alle atem.v1.*}} (speicher.js:18-26), Teilen/Download app.js:447-452, Import app.js:439 | ganzer Stand | wie oben | auf Tipp |

**Unverzichtbar**: `protokoll`, `training`, `messwerte`, `sicherheit` (wegen der Sperre nach Warnzeichen), `ziel`/`selbst`.
Angenehm: `einst`, `klang`, `erinnerung`. **Nicht** in die Tabelle gehört die eigene Musik. Die Nutzerin hat die
Originaldatei. Ehrlicher Weg: `meta.name` sichern und auf der neuen Adresse sagen „bitte das Stück neu wählen“.

**Einhängepunkte**
- Start: app.js:490 `rahmen(); route();`. Davor (bei leerem Speicher) bzw. danach die Cloud holen. Die Cloud speichert genau
  das Export-Format, Wiederherstellen also über `speicher.import()` und dann `route()`.
- Bei Änderung: `schreib()` in speicher.js:5 ist die einzige Schreibstelle (dazu layout.js:48/55). Dort entprellt spiegeln,
  wegen des Schiebers mindestens 3 s.
- Übernahme: `speicher.export(VERSION)` liefert schon alles, 1:1 hochladen.
- `allesLoeschen` (speicher.js:27-31, app.js:453-460) muss die Cloud mitlöschen.

**Gefahren**: Die Daten sind gesundheitsnah (Anhalte-Zeiten, Warnzeichen, Anstrengung). Zusammenführen: Protokoll als
Vereinigung nach `t`, `sperre_bis` immer der spätere Wert, sonst gewinnt der neueste Stand. Die CSP in index.html hat
`connect-src 'self' https://ntfy.sh`, der Datenbank-Host muss hinein. Texte anpassen: app.js:1 „nichts wird gesendet“,
app.js:241, ziele.js:2 „Alles bleibt auf dem Gerät“. Neue Fassung: `VERSION` (app.js:11), `SCHALE` und `V` (sw.js:4-5).
**Aufwand: klein (≈ 0,5 Tag).** Ein Baustein, das Export-Format ist fertig.

---

## 4. Mein Amt (`push/amt`, eine index.html, ein Inline-Skript ab Z. 825)

| Ort | Schlüssel | Inhalt | Größe | Schreibrate |
|---|---|---|---|---|
| localStorage | `jc-<karten-id>` (6 Karten) | '1'/'0' erledigt | je 1 B | auf Tipp (lies/schreib 876-877, gesetzt 980) |
| | `jc-s-<karte>-<nr>` (18 Schritte) | '1'/'0' Schritt erledigt | je 1 B | auf Tipp (lsGet/lsSet 984-985, 997, 1005) |
| Dateien | `belege/` (13 PNG/PDF, ≈ 10 MB) | **feste Dateien im Repo, keine Browserdaten** | – | – |

Es gibt keinen Service Worker, kein Manifest, keine IndexedDB, keine Cookies. Die Suche `#q` wird nicht gespeichert.
**Unverzichtbar**: die Haken (< 2 KB). Die Belege ziehen mit dem Deploy um und müssen nicht in die Datenbank.
**Einhängepunkte**: `schreib` und `lsSet` sind die einzigen Schreibstellen, beide als ein Objekt {jc-…: 0/1} spiegeln. Start:
`zeichne(true)` (1051), danach die Cloud holen, Haken setzen und `zeichne(false)`. Übernahme: alle `jc-*`.
**Gefahren**: Heute wird ohne Zeitstempel gespeichert, für das Zusammenführen also je Schlüssel einen ergänzen. Kein
Speicher-Thema, aber ein Hinweis: Die Belege sind amtliche, persönliche Unterlagen und heute unter der öffentlichen Adresse
abrufbar. Nach dem Umzug gilt das genauso, solange sie im Repo liegen. Sie besser in einen privaten Speicher legen? Das ist
Xanders Entscheidung.
**Aufwand: sehr klein (1 Std.).**

---

## 5. Ton-Post (`HEAD:ton-post/`, kein Service Worker)

| Ort | Schlüssel | Inhalt | Größe | Schreibrate |
|---|---|---|---|---|
| localStorage (Helfer `ls` ton.js:14-18) | `ton-post-code` | **Zugangscode (Geheimnis)** | < 100 B | beim ersten Senden (449), gelöscht 220/472 |
| | `ton-post-stand-1` | {v:1, sha{Datei: Prüfsumme}, dateien{satzId, nr, uploads[signierte URLs, 2 h gültig], da '0101…', teile, groesse, flac, bis, angekommen}, name}, je bis 400 | typ. 1–30 KB, max ≈ 200 KB | **nach jedem hochgeladenen 16-MB-Teil** (398), Name bei jedem Tastendruck (223) |

**Schon in der Cloud**: Das Audio geht direkt in den privaten Supabase-Speicher (Edge Functions, ton.js:6/238). Der Server ist
die Wahrheit darüber, was angekommen ist. **Zusätzlich unverzichtbar: nichts.** Der Fortsetz-Stand hilft nur auf demselben
Gerät mit derselben Datei, und die signierten Adressen sind Geheimnisse, gehören also nicht in die Tabelle.
**Einhängepunkte**: (falls je gewünscht) `merke()` ton.js:20-25 ist die einzige Schreibstelle. Start: Z. 19 und
`codeAnsicht()` 217.
**Gefahren beim Ursprungswechsel**: Halb hochgeladene Sätze lassen sich auf der neuen Adresse nicht fortsetzen, also vorher
fertig senden. Den Code einmal neu eingeben oder per `#code=`-Link übergeben (Muster wie `#ntfy=` bei Mein Vorteil). Die
Edge Functions müssen den neuen Ursprung zulassen (CORS, siehe plan-musik.md Punkt 4). Heute teilt die Werkstatt 3 den Code
über denselben Ursprung, nach der Trennung nicht mehr.
**Aufwand: keiner für den Speicher. Für den Umzug ≈ 1 Std. (Code-Übergabe, CORS).**

---

## 6. Bildwerk (`push/foto`, 0.9.0; SW `bildwerk-schale-v12`)

| Ort | Store / Schlüssel | Inhalt | Größe | Schreibrate |
|---|---|---|---|---|
| IndexedDB `bildwerk` v1 (typen.js:31-32; geöffnet app.js:50-56 und hoch.js:548-555) | `dokumente` (keyPath id) | Bearbeitungs-Rezept: {id, name, erstellt, geaendert, quelle{b, h, rasterId, mime, exif}, geometrie, schritte[{art, params, maske?}], gesichter?} | 1–30 KB je Foto | **500 ms entprellt nach jeder Änderung** (`sichereBald` app.js:121-130, über `nachAenderung` 149), beim Regler-Ziehen also etwa 2× je Sekunde |
| | `raster` (keyPath rasterId) | `original`: die Fotodatei als Blob (2–15 MB); `referenz`: JPEG (50–300 KB); `flicken`; `maske`: {b, h, daten Uint8Array} = 1 Byte je Pixel, **12–48 MB unkomprimiert** | groß | beim Öffnen (423), Hochrechnen (hoch.js:604, 688), Labor-Masken (labor.js:1003, 1034) |
| | `referenzen` (hoch.js:546-563) | Referenzfotos: rasterId, merkmal Float32Array(128), gesicht, qualitaet | je ≈ 1 KB + Foto | auf Tipp |
| IndexedDB `bildwerk-personen` v1, Store `personen` (personen.js:70-91) | {id, name, refs[{merkmal Float32Array(128), rasterId…}]} | **Gesichtsmerkmale (biometrisch)** | je 1–10 KB | auf Tipp |
| localStorage | `bildwerk-einfuehrung`, `bildwerk-personen-da`, `bildwerk-personen-auto`, `bildwerk-personen-aus` | Merker/Schalter | < 1 KB | selten (app.js:858, personen.js:90, 94, 150) |
| sessionStorage | `bildwerk-offen` | zuletzt offenes Dokument (je Tab) | < 50 B | bei jeder Sicherung (app.js:128, gelesen 943) |
| Cache API | `bildwerk-schale-v12`, `bildwerk-laufzeit-v1`, Modell-Cache (modelle.js:99) | Schale, KI-Laufzeit und Modelle (neu ladbar) | – | – |
| Datei | fertiges Bild per Download (app.js:836) | nur Ausgabe, **kein Projekt-Export** | – | auf Tipp |

**Wichtig**: `dokumente` und `raster` werden **nie gelöscht**. Der Speicher wächst also mit jedem geöffneten Foto. Ein Rezept
ohne sein Original ist wertlos.
**Unverzichtbar**: die Rezepte (`dokumente`), dazu für „weiter bearbeiten“ die Originale. Personen-Namen sind klein. Die
Gesichtsmerkmale sollten nur mit ausdrücklicher Zustimmung in die Cloud (besondere Daten, DSGVO Art. 9). Mein Vorschlag: nicht
hochladen und auf der neuen Adresse die Referenzfotos neu wählen.
**Einhängepunkte**
- Bei Änderung: `sichereBald()` ist die einzige Dokument-Schreibstelle. Dort die Cloud entprellt (3–5 s) und bei `pagehide`
  beschreiben. `raster.lege()` (app.js:104-113) ist die einzige Blob-Stelle (für den Bucket).
- Start: `zuletzt()` (319) für die Liste „Zuletzt bearbeitet“, `weiterBearbeiten()` (428) und die sessionStorage-Rückkehr (943).
  Die Cloud-Liste mit der lokalen zusammenführen. Fehlt das Original lokal, aus dem Bucket holen oder sagen „Foto neu wählen“.
- Übernahme: `dokumente.getAll()` plus die zugehörigen `original`-Blobs. Masken nur als PNG komprimiert oder neu berechnen.

**Gefahren**: große Blobs (Speicherplatz im kostenlosen Tarif: ≈ 1 GB Dateien, vor der Entscheidung im Dashboard prüfen),
sehr häufiges Schreiben beim Regeln, zwei Tabs am selben Dokument (der letzte gewinnt). Texte in der Oberfläche: „Alles bleibt
auf diesem Gerät“ (app.js:314) und „Alles läuft auf diesem Gerät, keine Bilder verlassen es“ (app.js:872). Diese müssen
ehrlich angepasst werden, die Fotos sollten nur mit Zustimmung hochgehen. Neue Fassung: `VERSION` (typen.js:26) und `SCHALE`
(sw.js:4).
**Aufwand: Rezepte klein bis mittel (0,5 Tag). Mit Originalen im privaten Datei-Speicher mittel bis groß (1,5–2 Tage).**

---

## 7. Weihnachts-App (`push/weihnachten`, VERSION '3'; SW `wz-3` + `?v=3`)

| Ort | Schlüssel | Inhalt | Größe | Schreibrate |
|---|---|---|---|---|
| localStorage (Helfer app.js:10-11, auch `window.WZ`) | `wz-tueren-<Jahr>` | geöffnete Türchen [1–24] | < 200 B | je Tür einmal (353-360 `tuerMerken`) |
| | `wz-filter` | {Bereich: Wahl} | < 200 B | auf Tipp (498-500) |
| | `wz-lesegroesse` | Zahl | < 10 B | auf Tipp (bereiche.js:844/889) |
| sessionStorage | `wz-zl` | Karussell-Stelle | – | beim Wischen (bereiche.js:319/330), nicht sichern |
| Cache API | `wz-3` | Schale + Daten | – | – |

**Unverzichtbar**: die Türchen. **Einhängepunkte**: `speicherSchreiben` (app.js:11) ist die einzige Schreibstelle. Start:
`offeneListe()` (354) liest beim ersten Kalender-Zeichnen, die Cloud vorher holen oder nachladen und den Kalender neu zeichnen.
SW-Anmeldung 609. Übernahme: alle `wz-*` außer `wz-zl`. Zusammenführen: Türen als Vereinigung.
`arbeit/weihnachten-app` nutzt dieselben Schlüssel.
**Aufwand: sehr klein (1 Std.).**

---

## 8. Übersicht (`push/uebersicht`)

- Einziger Speicher: localStorage `uebersicht.thema` (auto/hell/dunkel). Er wird in Z. 15 vor dem ersten Bild gelesen, dazu
  813, und in 823 geschrieben. Es gibt keinen Service Worker, keine IndexedDB, keinen Export.
- **Unverzichtbar: nichts.** Cloud ist hier nicht nötig (höchstens das Thema, aber das ist nicht lohnend).
- Nicht Speicher, aber beim Umzug wichtig: `liesVersion()` (826-838) holt die Versionsnummern relativ (`../atem/app.js`,
  `../foto/typen.js`, `../mein-vorteil/sw.js`, `../weihnachten/sw.js`, `../version.json` …). Auf eigenem pages.dev-Ursprung
  zeigen diese Pfade ins Leere. Das ist harmlos, denn die bekannte Version bleibt stehen, aber „frisch gelesen“ geht dann nicht
  mehr. Die Pfade müssen auf absolute Adressen mit CORS umgestellt werden.
- **Aufwand: keiner für den Speicher. ≈ 30 Min. für die Versions-Adressen.**

---

## Reihenfolge und offene Entscheidungen

1. Zuerst den gemeinsamen Baustein (Tabelle `app_stand`, RPC, Anmeldung wie in plan-musik.md) bauen. Die drei sehr kleinen
   Apps (Weltküche, Mein Amt, Weihnachten) eignen sich als erster Probelauf, jeweils eine Schreibstelle.
2. Danach Atem (Export-Format vorhanden) und Mein Vorteil (Erlaubt-Liste).
3. Bildwerk zuletzt, mit Entscheidung für Xander: nur Rezepte (klein, aber ohne Original wertlos) **oder** Rezepte plus
   Originale im privaten Datei-Speicher (Platz und Kosten prüfen). Gesichtsmerkmale: ja oder nein.
4. Ton-Post und Übersicht brauchen keinen Cloud-Speicher, nur Umzugsarbeit: Code-Übergabe, CORS, Versions-Adressen.
5. Für jede App gilt: erst auf der **alten** github.io-Adresse (auch in der Home-Bildschirm-App) hochladen und „gesichert“
   zeigen, dann umleiten. Lokale Daten bleiben als zweite Sicherung liegen.

| App | wichtigste Schlüssel/Stores | typische Größe (Nutzerdaten) | Aufwand |
|---|---|---|---|
| Mein Vorteil | LS `mein-vorteil-filme-besitz`, `-krypto`, `-produkte`, `-woche-gemerkt/-produkte`, `-essen-/-spartricks-gemerkt`, `-bewerbung`, `-weg` (+ ≈ 20 Einstellungen; Zwischenspeicher 0,3–0,8 MB bleibt lokal) | 10–150 KB | mittel (≈ 1 Tag) |
| Weltküche | LS `wk.merkliste`, `wk.portionen.<id>`, `wk.schritte.<id>`, `wk.filter` | < 5 KB | sehr klein (1–2 Std.) |
| Atem | LS `atem.v1.*` (protokoll, training, messwerte, sicherheit, einst, ziel …); IDB `atem.v1.musik` (Audio bis 13 MB, bleibt lokal) | 10–100 KB (max ≈ 1,5 MB) | klein (≈ 0,5 Tag) |
| Mein Amt | LS `jc-<id>`, `jc-s-<karte>-<nr>` (24 Haken); Belege sind Repo-Dateien | < 2 KB | sehr klein (1 Std.) |
| Ton-Post | LS `ton-post-code` (Geheimnis), `ton-post-stand-1` (Fortsetzen); Audio schon in Supabase | – | keiner (Umzug ≈ 1 Std.) |
| Bildwerk | IDB `bildwerk` (dokumente, raster, referenzen), IDB `bildwerk-personen`, LS `bildwerk-*` | Rezepte 1–30 KB je Foto; Originale 2–15 MB, Masken bis 48 MB je Foto | Rezepte 0,5 Tag; mit Originalen 1,5–2 Tage |
| Weihnachten | LS `wz-tueren-<Jahr>`, `wz-filter`, `wz-lesegroesse` | < 1 KB | sehr klein (1 Std.) |
| Übersicht | LS `uebersicht.thema` | < 10 B | keiner (Versions-Adressen ≈ 30 Min.) |
