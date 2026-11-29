# Cloud-Speicher: eine App anschließen (EINBAU)

Stand 29.11.2026 · Baustein `speicher.js` 1.0 · Server: `BACKEND.md` · Pläne je App: `plan-musik.md`, `plan-lernen.md`, `plan-alltag.md`

Ein **Speicher-Code** (30 Zeichen, 6 × 5) statt Konto. Die App speichert lokal wie bisher. `speicher.js` legt jede
Änderung zusätzlich in eine Warteschlange (IndexedDB `speicher-v1`), sendet sie entprellt an den Server und holt Änderungen
anderer Geräte ab. Der neuere Stand gewinnt. Ein Stand, der bei einem Konflikt verliert, bleibt als `~alt/<gerät>/<name>` liegen.
Lokale Daten werden nie gelöscht.

| Datei | Wofür |
|---|---|
| `speicher.js` | Quelltext (43 KB, gzip 14 KB). Ohne Abhängigkeiten, ES5 + Promise, Safari 15+. |
| `speicher.min.js` | Dasselbe verkleinert (29 KB, gzip 11 KB). **Diese Datei ausliefern.** Neu bauen nach jeder Änderung an `speicher.js`: `esbuild speicher.js --minify --target=safari15 --legal-comments=none --charset=utf8 --outfile=speicher.min.js` (esbuild 0.24, liegt im npx-Zwischenspeicher). |
| `bau/uebersicht_einbauen.py` + `bau/sp-stil.css` + `bau/sp-block.js` | Bereich „Dein Speicher-Code“ in der Übersicht (Ergebnis: `uebersicht-neu/index.html`). |
| `test/test.cjs` + `test/testseite.html` | Echte Prüfrunde gegen den Server, räumt den Test-Code am Ende ab: `node test/test.cjs 8795`. |

---

## A. Eine App anschließen – Schritt für Schritt

### 1. Datei hinein, als erstes Skript laden

```html
<head>
  …
  <script src="speicher.min.js"></script>   <!-- vor jedem App-Skript, ohne defer/async/type=module -->
```

Das Skript liest `#sync=CODE` sofort aus der Adresse, merkt ihn sich und **nimmt ihn gleich wieder aus der Adresse**
(`history.replaceState`). Der übrige `#`-Teil bleibt. Darum muss es vor einem App-Skript laufen, das den `#`-Teil auswertet.
Je App eine **eigene Kopie** in den App-Ordner legen, nicht von fremder Adresse laden, denn nach der Umstellung hat jede App
ihren eigenen Ursprung.

### 2. Starten

```js
Speicher.start({
  app: 'weltkueche',          // Name im Speicher: a–z, 0–9, Bindestrich (Tabelle unten). Nie mehr ändern.
  spiegel: ['wk.*'],          // localStorage-Schlüssel, die automatisch mitlaufen (* = Präfix). Leer = nur direkte Aufrufe.
  abzeichen: true,            // kleines Wolken-Abzeichen unten links (oder { ort: 'unten-rechts' | 'oben-rechts' | 'oben-links' })
  // entprellen: 2500,        // ms bis zum Senden nach der letzten Änderung (spätestens 10 s nach der ersten)
  // verschluesseln: true,    // Werte im Browser verschlüsseln (Schlüssel aus dem Code). Für persönliche Daten.
  // warten: 4000,            // so lange wartet start() auf die Cloud, wenn der Spiegel leer ist (Standard: 4 s, sonst 0)
});
```

`start()` gibt ein Promise zurück. Es löst sofort auf, wenn lokale Daten da sind, und wartet bis zu 4 s, wenn der Spiegel
leer ist (erster Start auf einer neuen Adresse oder einem neuen Gerät). Danach liegen die Spiegel-Schlüssel schon im localStorage.

### 3. Eins von drei Mustern wählen

**Muster A – Spiegel (Apps mit localStorage, kleinste Änderung).** Nur `spiegel` setzen, sonst nichts ändern. Jedes
`localStorage.setItem/removeItem` auf passende Schlüssel läuft automatisch in die Cloud, mit genau demselben Text.
Startmuster für Apps, die ihren Zustand beim Laden sofort lesen (fast alle):

```js
// ganz oben im App-Skript, vor dem ersten localStorage.getItem
Speicher.start({ app: 'weltkueche', spiegel: ['wk.*'], abzeichen: true }).then(los);
// Änderung von einem anderen Gerät: neu einlesen und zeichnen (Beispiel Weltküche: Merkliste neu lesen, merkZahl(), zeichnen)
Speicher.an('aenderung', d => { S.merk = lies('wk.merkliste'); merkZahl(); zeichne(); });
```

Grenzen des Spiegels: Er hört nur auf `setItem`/`removeItem`. `localStorage.x = …` und `localStorage.clear()` erreicht er
nicht. Mischpult ruft `localStorage.clear()` auf (ui.js:332): auf eigene Schlüssel umstellen. Ein Eintrag darf höchstens 2 MB
haben. Größere Schlüssel bleiben lokal, die App bekommt ein `fehler`-Ereignis.

**Muster B – direkt (IndexedDB oder eigener Zustand).** An der einen Schreibstelle der App zusätzlich:

```js
Speicher.speichere(name, wert);          // JSON-Wert; lokal sofort in der Warteschlange, Cloud entprellt
Speicher.loesche(name);                  // Grabstein: andere Geräte löschen beim Abgleich mit
const w = await Speicher.lade(name);     // wartet höchstens 2,5 s aufs Netz, sonst lokale Kopie
const alle = await Speicher.ladeAlle();  // { name: wert, … } nach einem Abgleich
```

**Namensregel für IndexedDB-Daten:** `idb:<db>/<store>/<schlüssel>`, z. B. `idb:mischpult/songs/song-ab12`.
Unter diesen Namen legt auch die Übernahme (Schritt 5) die Altdaten ab. So holt `Speicher.idbAusCloud({ db, store })`
beides zurück, ganz gleich ob der Stand aus der Übernahme oder aus dem laufenden Betrieb stammt.

**Muster C – Dateien (Aufnahmen, Fotos).**

```js
await Speicher.datei.hoch('aufnahmen/take-1.wav', blob);   // bis 50 MB je Datei; offline: wartet auf dem Gerät
const blob = await Speicher.datei.hole('aufnahmen/take-1.wav');
```

Namen: `A–Z a–z 0–9 . _ -`, Ordner mit `/`. HTML und SVG sind gesperrt. Ehrlich zum Platz: Das ganze Projekt hat im
Free-Plan 1 GB Datei-Speicher, davon belegt die Ton-Post schon ≈ 537 MB. Aufnahmen erst nach Xanders Entscheidung über
mehr Platz einschalten (BACKEND.md, „Offene Punkte“).

### 4. Auf andere Geräte reagieren

```js
Speicher.an('aenderung', d => …);  // { name, wert, geaendert, geraet, geloescht, konflikt?, lokal? }
Speicher.an('konflikt', d => …);   // eigener ungesendeter Stand war älter; d.lokal = eigener Stand (liegt auch als ~alt/… in der Cloud)
Speicher.an('status', s => …);     // { zustand: gesichert | sichert | offline | kein-code | fehler, text, offen }
Speicher.an('fehler', d => …);     // ehrlicher deutscher Satz in d.text
// dasselbe als window-Ereignisse: speicher-aenderung, speicher-konflikt, speicher-status, speicher-fehler
```

Wo eine App schon eine Zusammenführ-Regel hat, nutzt sie sie bei `konflikt`: Kaninchenbau `zusammen()` (app.js:108),
Merklisten als Vereinigung, Sterne als Maximum.

### 5. Altdaten einmal übernehmen (auf der ALTEN Adresse)

```js
const erg = await Speicher.uebernehmeLokal({
  localStorage: ['mp-haken:*'],
  indexedDB: [{ db: 'mischpult', store: 'songs' }, { db: 'mischpult', store: 'alben' }],
});
// erg = { hochgeladen, gleich, behalten, dateien, uebersprungen[], wartet }  (oder { schon } / { ohneCode })
```

- Lädt nur hoch, was in der Cloud fehlt. Liegt in der Cloud schon ein anderer Stand, bleibt er dort. Der Gerätestand
  kommt daneben als `~alt/<gerät>/<name>`, es geht also nichts verloren, und die App bekommt ein `konflikt`-Ereignis.
  Mit `zeitVon: (name, wert) => wert.geaendert` darf ein nachweislich neuerer Gerätestand die Cloud ersetzen.
- Läuft je Code, App und Quellen-Liste **einmal**. Mit `{ nochmal: true }` als 2. Argument läuft sie erneut.
- Mit `spiegel` passiert das für die Spiegel-Schlüssel schon automatisch in `start()`.
- In IndexedDB werden Blob, ArrayBuffer und Uint8Array zu eigenen Dateien, Date und Map/Set werden markiert.
- **Auf der neuen Adresse** holt die App das zurück und schreibt es selbst in ihre DB, aber nur, wenn die DB dort leer ist:
  ```js
  for (const { schluessel, wert } of await Speicher.idbAusCloud({ db: 'mischpult', store: 'songs' })) store.put(wert); // keyPath-Store
  // ohne keyPath: store.put(wert, schluessel)
  ```

### 6. Service Worker, CSP, Texte

- **Service Worker:** `speicher.min.js` in die Dateiliste bzw. Prüfsummen aufnehmen und nach der App-eigenen Konvention
  hochzählen (Mischpult `SCHALE`/`V` + `node test/sw-pruefsummen.mjs`, Kaninchenbau `V` = `VERSION` + sw-liste,
  Weltküche/Erfinder/Rom `FASSUNG` in `skripte/bau_app.py`, Koran `werkzeug/bau.py`, Fanseiten `bau-werkzeug/baue.py`).
  Anfragen an `dbdnsryoivvezspgydpx.supabase.co` nie cachen (POST wird ohnehin nicht gecacht, die Datei-Adressen sind signiert
  und laufen ab).
- **CSP** (Kaninchenbau, Wie ich ticke): `connect-src 'self' https://dbdnsryoivvezspgydpx.supabase.co`. Die Datei-Adressen
  liegen auf demselben Host.
- **Ehrliche Texte:** Überall, wo „bleibt nur auf deinem Gerät“ steht, ehrlich umschreiben, z. B. „Liegt auf deinem Gerät und,
  mit deinem Speicher-Code, in deinem Cloud-Speicher.“ Die Stellen stehen je App in den plan-*.md (Mischpult, Kaninchenbau,
  Rom app.js:545, Fanseiten app.js:553, Gesangstrainer, Werkstatt 3).
- **Persönliche Daten** (Wie ich ticke, Kaninchenbau, Mein Vorteil): `verschluesseln: true`. Der Server sieht dann nur
  Zeichensalat. Ehrlich dazusagen: Wer den Code hat, kann es lesen. Bei Wie ich ticke vorher neu um Einwilligung fragen
  und `start()` erst danach aufrufen.

### 7. Übersicht: App als angeschlossen markieren

In `uebersicht/index.html` in `APPS` beim Eintrag der App **`sync: '<app-Name>'`** ergänzen, z. B.
`{ id: 'weltkueche', sync: 'weltkueche', adr: …`. Erst dann bekommt die Kachel `#sync=CODE` (Kachel, Öffnen-Knopf, Enter in der
Suche), und die App zählt bei „Alle Apps gesichert?“ mit. Apps **ohne** Baustein bekommen den Code absichtlich nicht: Er bliebe
sonst in ihrer Adresszeile stehen und würde beim Teilen der Adresse mitgehen. „Kopieren“ im App-Blatt gibt nie den Code mit.

### 8. Prüfen

`node --check` auf jede geänderte JS-Datei. Kurz im Browser: Abzeichen zeigt „gesichert“. Zweiter Browser-Kontext mit
`#sync=CODE` holt den Stand. Offline schalten, ändern, wieder online: Abzeichen „offline – wird nachgeholt“ → „gesichert“.
Vorlage: `test/test.cjs` (Test-Code anlegen, am Ende `code_loeschen`).

---

## B. Vorschlag je App (Name im Speicher und Muster)

| App | `app` | Muster | Was hinein (Quelle) |
|---|---|---|---|
| Weltküche | `weltkueche` | A | `spiegel: ['wk.*']`, Merkliste vereinigen (plan-alltag §2) |
| Mein Amt | `mein-amt` | A | `['jc-*']` |
| Weihnachtszeit | `weihnachten` | A | `['wz-*']` |
| Atem | `atem` | A | `['atem.v1.*']` (protokoll bis ≈ 1,5 MB, unter der 2-MB-Grenze). Musik in IDB bleibt lokal. |
| Mein Vorteil | `mein-vorteil` | A | nur die Nutzer-Schlüssel einzeln (filme-besitz, krypto, produkte, …-gemerkt, bewerbung, weg + Einstellungen). **Nicht** den Zwischenspeicher (0,3–0,8 MB). `verschluesseln: true`. |
| Kaninchenbau | `kaninchenbau` | A | `['kaninchenbau.v2', 'kaninchenbau.filter', 'kaninchenbau.antwFilter']`, bei `konflikt` → `zusammen()`. CSP. `verschluesseln: true`. |
| Wie ich ticke | `wie-ich-ticke` | A | `['ticke.v1.*']`, erst nach neuer Einwilligung. CSP. `verschluesseln: true`. |
| Feinschliff | `feinschliff` | A | `['fs1:*']`. Entwürfe werden bei jedem Tastendruck geschrieben, das fängt das Entprellen ab. |
| Koran im Faktencheck | `koran` | A | `['koran.fahnen', 'koran.einst', 'koran.fahnen-sort', 'koran.zuletzt']`, Fähnchen vereinigen |
| Rom | `rom` | A | `['roma-v1']`, „Alles zurücksetzen“ → `Speicher.loescheAlle()` |
| Fanseiten | `garfield`, `alf`, `achtziger`, `bimbambino` | A | `['fs-<id>-merk']`, einmal im Kern |
| Erfinder-Check | `erfinder` | A | `['erfinder-thema']` (optional) |
| Mischpult | `mischpult` | B | im Engpass `idb()` (ui.js:34): `idb:mischpult/songs/<id>` ohne `verlauf`, `…/alben/<id>`, dazu `spiegel: ['mp-haken:*']` |
| Klavier-Lernhilfe | `klavier` | B | `idb:klavier-lernhilfe/stuecke/<id>`. `daten` (ArrayBuffer) wird bei der Übernahme eine Datei. Im Betrieb: `datei.hoch('stuecke/<id>', …)`. |
| Gesangstrainer | `gesangstrainer` | A+B(+C) | `['gt.*']`, Lieder als `idb:gesangstrainer/lieder/<id>`. Audio (3–60 MB) erst nach der Platz-Entscheidung. |
| The Wall (Werkstatt 2/3) | `the-wall` | A+B(+C) | `['tw-gesang-werkstatt-2', 'w3-einst']`, `idb:werkstatt3-verlauf/meta/<id>`. Audio erst nach der Platz-Entscheidung. |
| Bildwerk | `bildwerk` | B(+C) | Rezepte ja. Originale und Gesichtsmerkmale entscheidet Xander (plan-alltag §6). |
| Synquenzer | – | – | Hat eine eigene Cloud mit Konto. Erst die Adresse freischalten (plan-musik §2), Takes später. |
| Ton-Post, Übersicht | – | – | Kein Cloud-Speicher nötig. Die Übersicht hält nur den Code. |

---

## C. Reihenfolge der Umstellung (damit nichts verloren geht)

Heute liegen alle Apps auf **einem** Ursprung (`xanderfoxy.github.io/Synquenzer/<app>/`). Die pages.dev-Adressen leiten
dorthin um. Der Code im localStorage gilt dort für alle Apps zugleich, auch ohne `#sync`.

**a) Cloud-Fassung jeder App veröffentlichen** (noch auf der alten Adresse, Cloudflare leitet weiter um).
   Je App die Schritte A1–A8. Dazu die Übersicht mit dem Speicher-Bereich und `sync:` bei genau diesen Apps:
   `python3 bau/uebersicht_einbauen.py push/uebersicht/index.html <ziel>/index.html`, danach `einbetten.py` wie gewohnt.

**b) Xander richtet den Code ein und öffnet jede App einmal.**
   1. Übersicht → Wolke oben (oder „Speicher einrichten“) → **Neuen Code erzeugen** → **Kopieren** und sicher aufbewahren
      (Passwort-App oder Zettel). Ohne Code gibt es keinen Weg zurück an die Cloud-Daten.
   2. Jede angeschlossene App **einmal von der Übersicht aus** öffnen. Die App übernimmt dabei ihre Altdaten und zeigt im
      Abzeichen „gesichert“.
   3. **Home-Bildschirm-Apps** (Mein Vorteil, Weltküche, Atem, Weihnachten, Bildwerk, Feinschliff …) haben einen eigenen
      Speicher, getrennt von Safari, und bekommen den Code nicht über den Link. In jeder dieser Apps einmal auf das
      Wolken-Abzeichen tippen, den Code eingeben und auf **Verbinden** tippen. Erst dann sind ihre Daten oben.
   4. In der Übersicht unter der Wolke prüfen: **„Alle N Apps gesichert“** (grüner Punkt). Steht dort „noch nichts in der
      Cloud“, diese App noch einmal öffnen.

**c) Erst dann Cloudflare auf direkte Auslieferung umstellen** (pages.dev ohne Umleitung, also ein eigener Ursprung je App).
   - Die Kacheln der Übersicht geben den Code per `#sync` mit. Auf der neuen Adresse ist der Speicher leer, `start()` holt die
     Cloud (Spiegel sofort, IndexedDB-Apps über `idbAusCloud`).
   - Zieht auch die Übersicht auf eine neue Adresse um, dort einmal den Code eingeben (Wolke → „Code schon vorhanden?“).
   - Home-Bildschirm-Symbole zeigen noch auf die alte Adresse. Neu von der pages.dev-Adresse zum Home-Bildschirm hinzufügen,
     dann einmal im Abzeichen den Code eingeben.
   - Die alten github.io-Fassungen und ihre lokalen Daten **nicht löschen**. Sie bleiben die zweite Sicherung.

---

## D. Ehrlich gesagt (Grenzen)

- **Kein Live-Abgleich:** Andere Geräte sehen Änderungen beim Öffnen, beim Zurückkehren in die App und alle 45 s.
- **Zwei Geräte gleichzeitig am selben Eintrag:** Der neuere gewinnt (Gerätezeit, auf 5 min gegen Uhrfehler abgesichert).
  Der ältere bleibt als `~alt/…` erhalten. Ganze Zustände in **einem** Schlüssel (Kaninchenbau `kaninchenbau.v2`, Rom
  `roma-v1`) brauchen die Zusammenführ-Regel der App, sonst überschreiben sie sich.
- **Code verloren = Cloud-Kopie verloren.** Der Server speichert nur einen Hash. Die Daten auf den Geräten bleiben.
- **Abzeichen-Panel:** Es zeigt den Zustand, nimmt einen Code an und hat „Jetzt sichern“. Einen neuen Code erzeugt nur die
  Übersicht, damit es nicht aus Versehen mehrere Codes gibt.
- **Nicht im Test abgedeckt:** echtes iPhone (Safari 15/16/17, Home-Bildschirm-App) und Antwortzeiten aus Deutschland.
  Getestet wurde Chromium auf diesem Rechner gegen den echten Server (`test/ergebnis.txt`).
