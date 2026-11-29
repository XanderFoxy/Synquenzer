# Cloud-Speicher – Bestandsaufnahme Lern- und Wissens-Apps (29.11.2026)

Quelle: veröffentlichter Stand `scratchpad/push` (HEAD 49376e3a, Seite 4.98.0). Feinschliff: `git show HEAD:c2/` (0.6.0,
Kopie in `arbeit/speicher/lernen-notizen/c2-head/`); `arbeit/c2` ist 0.7.0 (unveröffentlicht), die Speicher-Dateien
(speicher.js, konto.js, wiederholung.js, wuensche.js, pruefung.js, erinnerung.js) sind in beiden gleich, und app.js,
schreiben.js, quiz.js und ueben.js nutzen dieselben Schlüssel. Alles nur gelesen, nichts geändert.
Ziel (Xander 29.11.): Jede App hält ihren Speicherstand in der Datenbank. Danach läuft jede App direkt unter ihrer
pages.dev-Adresse (neuer Ursprung = leerer Browser-Speicher). Deshalb muss vorher alles Unverzichtbare in der Cloud liegen.

## 0. Wo die Daten heute liegen (gilt für alle Apps hier)

- Alle pages.dev-Adressen leiten heute um (mit curl geprüft): `kaninchenbau.pages.dev` → `xanderfoxy.github.io/Synquenzer/kaninchenbau/`,
  `wie-ich-ticke.pages.dev` → `…/ticke/`, `feinschliff-app.pages.dev` → `…/c2/` (die anderen genauso, siehe `push/kurz/*`).
  **Alle Altdaten liegen also auf EINEM Ursprung: `https://xanderfoxy.github.io`.** localStorage und IndexedDB gelten dort
  für den ganzen Ursprung, nicht je Pfad. Deshalb halten alle Apps nur eigene Präfixe ein (Kommentare in kaninchenbau/speicher.js:4 und ticke/kern.js:11).
- Folge 1 (gut): Eine einzige Umzugsseite auf github.io (z. B. `/Synquenzer/umzug/`) kann die Safari-Daten ALLER Apps auf
  einmal lesen und hochladen.
- Folge 2 (Gefahr): Auf dem iPhone hat jede **Home-Bildschirm-App ihren eigenen Speicher**, getrennt von Safari (das steht
  schon so in c2/app.js:220). Diese Daten sieht die Umzugsseite in Safari nicht. Hochladen kann sie nur die App selbst,
  wenn sie als Home-Bildschirm-App auf github.io läuft. Darum bekommt die github.io-Fassung jeder App **vor** der Umstellung
  einen kleinen Umzugs-Baustein: hochladen, dann „Neue Adresse“ zeigen.
- Folge 3: Nach der Umstellung dürfen die github.io-Fassungen nicht sofort verschwinden. Lokale Altdaten werden nie
  gelöscht, sie bleiben als zweite Sicherung liegen.
- Keine App legt Audio, Bilder oder Dateien in den Speicher. Alles ist kleines JSON, jede App unter 1 MB, meist unter 100 KB.
  Die Cache API enthält überall nur die App-Schale und Inhalte, keine Nutzerdaten. Cookies benutzt keine App.
- Keine App hört auf das `storage`-Ereignis. Schon heute gewinnt bei zwei offenen Tabs der zuletzt schreibende. Mit der Cloud
  wird daraus „mehrere Geräte“: Es braucht Zusammenführ-Regeln (je App unten genannt).
- Gemeinsame Bausteine wie in plan-musik.md: Tabelle `app_stand` (app, schluessel, wert jsonb, geaendert, geraet), Zugriff nur
  über RPC-Funktionen (Muster wie c2/wuensche.js:23-24, Supabase-Projekt `dbdnsryoivvezspgydpx`, öffentlicher Schlüssel),
  Schreiben entprellt (2–5 s) plus sofort bei `visibilitychange=hidden` und `pagehide`, Übernahme der Altdaten genau einmal je
  Gerät und App.

---

## 1. Kaninchenbau (`push/kaninchenbau`, 0.2.2)

| Ort | Schlüssel / Store | Inhalt | Größe | Schreibrate |
|---|---|---|---|---|
| localStorage | `kaninchenbau.v2` | ganzer Zustand als JSON (FORMAT 2): `thema`, `lernen` {profil, lauf, stufen, quiz, letztes}, `wesen` {antw {frage-id: {w, t, t0}}, runde, runden, ideen[], defrag, laenge, weg[]}, `migriert`, `stand` (Zeit der letzten Änderung) | 123 Fragen × ca. 55 B ≈ 7 KB; Ideen bis 300 × 280 Zeichen (Grenzfall ca. 100 KB). Typisch 8–20 KB | bei jeder Antwort oder Tat (kern.js:18 `sichern()`), also in Runden etwa alle 1–2 s |
| | `kaninchenbau.v1` | Altformat 0.1 (Lernen-Teil), wird nur gelesen | < 2 KB | nie |
| | `kaninchenbau.filter`, `kaninchenbau.antwFilter` | Filter der Oberfläche | < 20 B | auf Tipp (lernen.js:344, seiten.js:414) |
| IndexedDB `kaninchenbau` v1 | Store `zustand`, Schlüssel `v2` | derselbe JSON-Text als Sicherheitskopie | wie oben | 400 ms entprellt, sofort bei pagehide/hidden (app.js:75-76) |
| Cache API | `kaninchenbau-schale-*` | nur App | – | – |
| Datei | Export/Import JSON (seiten.js:435/444, kern.js:92 `datei()`) | Zustand + Auswertung | wie oben | nur auf Tipp |

**Unverzichtbar**: `wesen.antw`, `wesen.ideen`, `wesen.runden`, `wesen.defrag`, `wesen.weg`, `lernen.profil`, `lernen.stufen`.
Nicht nötig: laufende `runde`, `quiz`, `letztes`, die Filter, `thema` (nur angenehm).

**Einhängepunkte**
- Start: kern.js:7 `speicher.laden()` (synchron, zuerst lokal zeigen). Die Cloud danach so abholen wie die IDB-Kopie in
  app.js:105-127 (`idbLaden` → Vergleich über `stand` → `zurueckAusKopie`/`zusammen`). Diese Logik passt fast unverändert für
  die Cloud-Kopie.
- Bei Änderung: kern.js:18 `sichern()` bzw. speicher.js `sichern(z)`. Das ist die einzige Schreibstelle. Daneben in die Cloud
  (entprellt), sofort bei app.js:75-76.
- Übernahme: Quelle ist die neuere von `kaninchenbau.v2` und IDB `zustand/v2` (nach `stand`), sonst `v1` über `normal()`.
- Import (seiten.js:452) und „Alles löschen“ (seiten.js:457 `speicher.loeschen()`) müssen auch die Cloud setzen bzw. löschen.

**Gefahren**: Der ganze Zustand liegt in einem Schlüssel, zwei Geräte überschreiben sich also komplett. Zusammenführen geht gut,
denn jede Antwort hat `t` (Beispiel `zusammen()` in app.js:108) und jede Idee hat `id` und `t`. Die CSP in index.html hat
`connect-src 'self'`, der Datenbank-Host muss hinein. Die Oberfläche verspricht „Alles bleibt auf deinem Gerät – nichts wird
gesendet“ (seiten.js:13, 336-344, speicher.js:1). Das muss ehrlich umgeschrieben werden. Die Daten sind persönlich
(Selbstbeobachtung).
Neue Fassung: `V` in sw.js = `VERSION` in kern.js, dann sw-liste (Werkzeug liegt in `scratchpad/kb-weiter-test/sw-liste.mjs`).

**Aufwand: klein bis mittel.** Ein Objekt, eine Schreibstelle, die Vergleichslogik gibt es schon.

---

## 2. Wie ich ticke (`push/ticke`, 0.3.0)

| Ort | Schlüssel | Inhalt | Größe | Schreibrate |
|---|---|---|---|---|
| localStorage, Präfix `ticke.v1.` | `kern` | format, einwilligung {an, zeit}, einst {alter, schrift, einstieg} | < 300 B | bei Einstellungen |
| | `ergebnisse` | {schluessel: Eintrag[] (bis zu 30 frühere Stände je Ergebnis)} für bigfive, interessen.*, muster, spiel, passt.wachstum, textspiegel … | typisch 10–60 KB, mit vollem Verlauf einige 100 KB | bei jedem Ergebnis |
| | `m.bigfive` | antworten, vorher, lauf, zeiten, gruppe | 1–5 KB | jede Antwort |
| | `m.interessen` | riasec, rhythmus, ehrlichkeit, vorher, weitere Teile | 2–10 KB | jede Antwort |
| | `m.muster`, `m.passt`, `m.spiel` | antworten/vorher, probe/vorher, lauf | je < 5 KB | jede Antwort |
| | `m.textspiegel` | `texte` {aufgabe: Freitext bis 8000 Zeichen} (12 Aufgaben), `vorher` (die letzten 5 Fassungen je Text), `sig` | typisch 5–30 KB, Grenzfall ca. 0,6 MB | **beim Tippen, 400 ms entprellt** (modul.js:234/245) |
| | `m.training` | tage, plaene, wechsel, erinnerung, schwerpunkt, zeit | 1–20 KB | je Trainingstag oder Plan |
| | `m.weg` | start, aus | < 1 KB | selten |
| IndexedDB, Cache API | – (allesLoeschen räumt `ticke*` vorsorglich mit) | nur Schale | – | – |
| Datei | export()/import() in den Einstellungen; Profil-Karte als PNG (passt/modul.js:193, wird nicht gespeichert) | | | auf Tipp |

**Besonderheit**: Gespeichert wird **nur mit Einwilligung** (kern.js:34 `schreibeDurch`, :63 `setzeEinwilligung`). Ohne sie
liegt alles nur im Arbeitsspeicher, und für diese Nutzer gibt es nichts zu übernehmen. Für die Cloud braucht es eine **neue,
eigene Einwilligung** („in der Datenbank sichern“). Der Text in kern.js:296-298 `frageEinwilligung` sagt „nur hier auf dem Gerät,
nichts geht ins Netz“, die Kopfzeile in kern.js:2 „Nichts wird gesendet“. Die CSP hat `connect-src 'self'`. Alle drei Stellen
müssen sich ändern. Das sind die sensibelsten Daten der Gruppe: Persönlichkeit, Ehrlichkeit, Freitexte, und es gibt eine
Krisen-Wort-Prüfung. Profis würden das im Browser verschlüsseln (Schlüssel nur beim Nutzer), dann liegt in der Datenbank nur
unlesbarer Text. Das ist zu empfehlen.

**Unverzichtbar**: `ergebnisse` (mindestens der jeweils letzte Eintrag), alle `m.*.antworten`, `m.textspiegel.texte`,
`m.training.plaene` und `tage`, `kern.einst`. Nicht nötig: `vorher`-Verläufe (eventuell gekürzt), `m.weg`.

**Einhängepunkte**
- Start: kern.js:366-367 `starte()` → `ladeGespeichert()`. Danach Cloud holen und in MEM mischen (`migriere()` mit FORMAT gibt es schon).
- Bei Änderung: kern.js:34 `schreibeDurch(k)`. Alle Schreibvorgänge laufen über diese eine Stelle, je Schlüssel, ideal für einen
  Abgleich je Schlüssel.
- Übernahme: alle `ticke.v1.*`, falls `kern.einwilligung.an`. Format wie `export()` (kern.js:101), das kann man direkt so hochladen.
- `import()` (kern.js:102) und `allesLoeschen()` (kern.js:113) müssen auch die Cloud setzen bzw. löschen.

**Gefahren**: Häufiges Schreiben beim Tippen im Textspiegel, daher für die Cloud 3–5 s entprellen. Der Verlauf in `ergebnisse`
wächst. Zusammenführen geht je Schlüssel nach der Zeit (`zeit` in jedem Ergebnis-Eintrag).
Neue Fassung: `V` in sw.js = `VERSION` in kern.js, dann `scratchpad/ticke-w/werkzeug/sw-liste.mjs` (DATEIEN und PRUEF).

**Aufwand: mittel.** Technisch eine Stelle, aber Einwilligung, Texte, CSP und Verschlüsselung kommen dazu.

---

## 3. Feinschliff C1/C2 (`HEAD:c2/` 0.6.0; `arbeit/c2` 0.7.0)

| Ort | Schlüssel (Präfix `fs1:`) | Inhalt | Größe | Schreibrate |
|---|---|---|---|---|
| localStorage | `tage` | {JJJJ-MM-TT: {p, n, r, e, b: {bereich: {p, n, r}}}} | ca. 150–250 B je Lerntag → ca. 60–90 KB im Jahr | **jede Antwort** (konto.js:14/23/26) |
| | `themen`, `summe` | {bereich/id: {n, r, t}}, {p} | 10–40 KB, < 20 B | jede Antwort (konto.js:15-16) |
| | `karten`, `zyklen` | Wiederholung je Übung {k, n, r, z, f, zy} | ca. 40 B je Übung → bis ca. 100 KB | jede Antwort (wiederholung.js:17/49) |
| | `erledigt` | {pool/aufgabe: Tag} | < 10 KB | je Einheit |
| | `entwuerfe` | eigene Schreibtexte {aufgabe: Text} | ca. 2–3 KB je Text | **bei jedem Tastendruck, nicht entprellt** (schreiben.js:50-51) |
| | `pruefungen` (bis 50), `pruefung_texte` | Prüfungs-Verlauf, simulierte Texte | < 30 KB | je Prüfung |
| | `quiz`, `einst` | Bestwert/Runden; Ziel/Modus | < 200 B | selten |
| | `erinnerung` | ntfy-**Thema** (zufällige Kennung), Zeit, Tage, geplante IDs | < 1 KB | beim Einstellen |
| | `walkie` | **Gerätekennung** `geraet` für den Wünsche-Kanal, Entwurf, Warteschlange, Kopien eigener Posts | 1–20 KB | beim Senden/Prüfen |
| | `iosHinweis` | Merker | 1 B | einmal |
| sessionStorage | `fs-neu` | Schutz gegen doppeltes Neuladen | – | – |
| Cache API | `fs-schale-*`, `fs-daten-v4`, `fs-audio-v1` | nur App, Übungen, Audio | – | – |
| Supabase (gibt es schon) | RPC `c2_post_senden`, `c2_fragen_offen`, `c2_meine_posts` (wuensche.js:23-24) | Wünsche-Kanal | – | auf Tipp |
| Datei | „Stand sichern/laden“ (app.js:230-238, speicher.js:17-18) | alle `fs1:*` | wie oben | auf Tipp |
| Aufnahmen | schreiben.js:103 nur als Object-URL, **werden nicht gespeichert** | | | |

**Unverzichtbar**: tage, themen, summe, karten, zyklen, erledigt, entwuerfe, pruefungen, pruefung_texte, quiz, einst, und
ausdrücklich **`walkie.geraet`** (ohne sie sieht man seine eigenen Nachrichten und Antworten im Wünsche-Kanal nicht mehr) und
**`erinnerung.thema`** (ohne es lassen sich geplante Erinnerungen nicht mehr ändern, und man müsste in der Benachrichtigungs-App
neu abonnieren). Nicht nötig: iosHinweis, fs-neu.

**Einhängepunkte**
- Start: speicher.js liest träge (`lies()` füllt beim ersten Zugriff die `mem`-Map). Die Cloud muss also **vor** app.js:287
  `route();` in `mem` stehen oder danach einmal `route()` neu zeichnen.
- Bei Änderung: speicher.js:14 `schreib()`. Auch `aendere()` läuft darüber, also nur eine Stelle.
- Übernahme: `speicher.export()` (speicher.js:17) liefert schon alles als {app, stand, daten}, das kann man direkt so hochladen.
- Löschen: speicher.js:20 `allesLoeschen()` behält `walkie`. Dieselbe Regel gilt in der Cloud.
- Ein Supabase-Zugang ist schon eingebaut, eine CSP gibt es nicht. Der Text in app.js:220 („bleibt auf diesem Gerät, kein
  Konto“) muss geändert werden.

**Gefahren**: Pro Antwort gibt es 4 Schreibvorgänge (tage, themen, summe, karten), bei Entwürfen einen pro Tastendruck. Für die
Cloud bündeln (ein Sammel-Upload 3–5 s nach der letzten Änderung). `tage` und `summe` sind Zähler: Rechnet man auf zwei Geräten
am selben Tag, verliert „zuletzt gewinnt“ Punkte. Besser je Tag pro Feld das Maximum nehmen oder je Gerät speichern und beim
Lesen addieren.
Neue Fassung: `VERSION` in sw.js **und** app.js von Hand hochzählen (sw.js-Kopf).

**Aufwand: mittel.** Eine gute zentrale Stelle, aber träges Lesen, Zähler-Zusammenführung, Entwurf-Drosselung, und Gerätekennung
und Erinnerungs-Thema müssen mit umziehen.

---

## 4. Erfinder-Check (`push/erfinder`)

| Ort | Schlüssel | Inhalt | Größe | Schreibrate |
|---|---|---|---|---|
| localStorage | `erfinder-thema` | auto/hell/dunkel | < 10 B | auf Tipp (app.js:754/792/802) |
| Cache API | Version aus skripte/bau_app.py | App und Akten | – | – |

Sonst kein Nutzerzustand: keine Merkliste, kein Fortschritt. **Unverzichtbar: nichts.** Das Thema kann einfach mitwandern.
Neue Fassung: `FASSUNG` in skripte/bau_app.py hochzählen, Skript laufen lassen.

**Aufwand: sehr klein** (oder ganz weglassen und nur später, falls eine Merkliste kommt).

---

## 5. Koran im Faktencheck (`push/koran`, SW `koran-1.3-6e9a0a7a`)

| Ort | Schlüssel (Präfix `koran.`) | Inhalt | Größe | Schreibrate |
|---|---|---|---|---|
| localStorage | `fahnen` | Lesezeichen {sure:vers: {t, de (Verstext bis 180 Zeichen)}} | ca. 250 B je Fähnchen | auf Tipp (app.js:945, 1677) |
| | `einst` | ar, en, no, gr, uth, arUI, mk | < 150 B | auf Tipp (886, 1661, 1690, 1715) |
| | `fahnen-sort` | Sortierung | < 10 B | auf Tipp (1678) |
| | `zuletzt` | Leseposition {s, a} | < 30 B | **beim Scrollen**, 500 ms nach Stillstand (app.js:686-694), plus bei Sprüngen (676) |
| sessionStorage | `koran.stapel`, `koran.weg` | Navigation „Zurück“ | – | nur Sitzung |
| Cache API | Schale und Daten-Cache | nur Inhalte | – | – |
| Datei | – (kein Export) | | | |

**Unverzichtbar**: `fahnen`. Angenehm: `einst`, `zuletzt`.
**Einhängepunkte**: Helfer `Sp.get/Sp.set` in app.js:25-32 ist die einzige Stelle für Lesen und Schreiben. Start: app.js:35-37
(einst, FAHNEN werden sofort gelesen). Die Cloud danach holen, FAHNEN mischen (Vereinigung, `t` gewinnt), dann neu zeichnen.
`zuletzt` nicht bei jedem Scrollen hochladen, nur bei hidden/pagehide.
**Gefahren**: nur das Scroll-Schreiben. Sonst klein. Es gibt keine CSP.
Neue Fassung: werkzeug/bau.py trägt VERSION, SCHALE, PRUEF und DATEN ein.

**Aufwand: klein.**

---

## 6. Rom (`push/rom`, SW `rom-1-6d50db25`)

| Ort | Schlüssel | Inhalt | Größe | Schreibrate |
|---|---|---|---|---|
| localStorage | `roma-v1` | ein Objekt `sp`: gesehen[], gemerkt[], karten {deck: {g[], n}}, quiz {stufe: Sterne}, zr, zeit {kern, sage}, orteF {art, ep}, erlF | < 5–10 KB | auf Tipp (umschalten app.js:130-137, Karten 775/818/824, Quiz 602, Filter 394/870/991) |
| Cache API | Schale | nur App/Daten | – | – |
| Standort | nur auf Wunsch, wird nicht gespeichert (app.js:1179) | | | |

**Unverzichtbar**: gesehen, gemerkt, karten, quiz, zr (Fortschritt und Sterne). Nicht nötig: zeit, orteF, erlF (Filter).
**Einhängepunkte**: Start app.js:124-127 (`sp` lesen). Speichern: `speichern()` in app.js:128 ist die einzige Schreibstelle.
„Alles zurücksetzen“ in app.js:1189-1193 muss auch die Cloud leeren. Zusammenführen: Listen vereinigen, Sterne als Maximum.
Text in app.js:545 („nur auf diesem Gerät“) anpassen. Es gibt keine CSP.
Neue Fassung: `FASSUNG` in skripte/bau_app.py.

**Aufwand: klein.**

---

## 7. Fanseiten (`push/garfield`, `push/alf`, `push/achtziger`, `push/bimbambino`)

garfield, alf und achtziger haben dieselbe app.js („Fanseiten-Kern 1.0“, md5 d7cf1cc7…). bimbambino hat eine eigene
Variante (51 KB), aber denselben Speicher-Teil. Die App-ID kommt aus `<script id="start">` (garfield, alf, achtziger, bimbambino).

| Ort | Schlüssel | Inhalt | Größe | Schreibrate |
|---|---|---|---|---|
| localStorage | `fs-<id>-merk` | Merkliste [{b: Bereich, id, t: Titel}] | ca. 60 B je Eintrag, < 5 KB | auf Tipp (garfield app.js:603-611; bimbambino 655-662) |
| Cache API | `fanseite-<id>-<VERSION>`, `fanseite-<id>-fotos` (bis 80 Bilder) | nur Inhalte und Fotos aus dem Netz, keine Nutzerdaten | – | – |

**Unverzichtbar**: die Merkliste.
**Einhängepunkte**: `lies()` und `schreib()` in app.js:55-56 (gleich in allen vier). Gelesen wird über `gemerkt()` in app.js:546.
Eine Änderung im Kern gilt für alle vier, wenn bau-werkzeug/baue.py den Kern verteilt (bimbambino gesondert prüfen).
Zusammenführen: Vereinigung über (b, id). Text „nur auf diesem Gerät“ (garfield app.js:553) anpassen.
Achtung: `fs-` ist hier der Präfix der Fanseiten. Er hat nichts mit `fs1:` von Feinschliff zu tun (dort mit Doppelpunkt,
keine Überschneidung).
Neue Fassung: bau-werkzeug/baue.py setzt VERSION und DATEIEN.

**Aufwand: klein** (einmal im Kern, dann viermal bauen).

---

## Reihenfolge und offene Entscheidungen

1. **Kennung (Entscheidung für Xander und die Hauptsitzung).** Wer bin ich in der Datenbank? Ein zufälliger Speicher-Schlüssel nur
   im Browser geht wieder verloren, wenn der Browser-Speicher leer ist. Das widerspricht „nie wieder etwas verlieren“. Daher:
   entweder (a) ein Schlüssel, den die App groß zum Aufheben zeigt (Code oder QR, auch für ein zweites Gerät), oder (b) eine
   Anmeldung (z. B. per Mail-Link) über das schon vorhandene Supabase-Projekt. (b) ist robuster.
2. **Umzug zuerst auf github.io ausliefern**: eine gemeinsame Umzugsseite für die Safari-Daten aller Apps (ein Ursprung), dazu in
   jeder App ein kleiner Baustein für die Home-Bildschirm-Speicher. Den Schlüssel beim Weiterleiten zur pages.dev-Adresse im
   `#`-Teil mitgeben und sofort mit `history.replaceState` aus der Adresse entfernen. Lokale Daten nie löschen.
3. Erst wenn die Uploads angekommen sind (Zähler je App in der Datenbank), die pages.dev-Adressen von Umleitung auf direkten
   Betrieb umstellen.
4. In allen Apps die Datenschutz-Texte ehrlich ändern, in Kaninchenbau und Ticke zusätzlich die CSP. Bei Ticke eine neue
   Einwilligung einholen und möglichst im Browser verschlüsseln.
5. Reihenfolge nach Aufwand: Rom, Fanseiten, Koran, Erfinder (klein) → Kaninchenbau → Feinschliff → Wie ich ticke.
