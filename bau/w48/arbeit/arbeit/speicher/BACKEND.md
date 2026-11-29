# Cloud-Speicher: Backend (Supabase-Projekt `dbdnsryoivvezspgydpx`)

Stand: 29.11.2026, Funktion `speicher` Version 1.1 (Deploy v2). Keine Secrets in dieser Datei.

## Adresse

```
POST https://dbdnsryoivvezspgydpx.supabase.co/functions/v1/speicher?forceFunctionRegion=eu-central-1
Content-Type: application/json
```

- `?forceFunctionRegion=eu-central-1` immer mitschicken. Die Funktion läuft dann neben der Datenbank in Frankfurt.
  Gemessen von einem Rechner außerhalb Europas: Median 321 ms statt 1294 ms je Anfrage.
- Kein API-Schlüssel nötig (`verify_jwt = false`), die Funktion prüft selbst mit dem Speicher-Code.
  Im Projekt gibt es den publishable key **„default“** (`sb_publishable_…`) und den alten **„anon“**-Key. Beide sind
  nicht nötig, stören aber auch nicht, wenn eine App sie als `apikey` mitschickt.
- `GET` (ohne Code) liefert eine Kurzinfo: `{ok, dienst:"speicher", version, grenzen, typen}`.
- Der Code steht **nur im Body**, nie in der URL.

## Speicher-Code

- Die Funktion erzeugt ihn (`neuer_code`): 30 Zeichen Crockford-Base32 in 6 Fünfergruppen, z. B. `ABCDE-FGHJK-MNPQR-STVWX-YZ012-34567` (nur Muster, kein echter Code).
  28 Zeichen sind Zufall (140 Bit), die letzten 2 sind Prüfzeichen.
- Die Prüfzeichen erkennen jeden einzelnen Tippfehler und jeden Dreher zweier Nachbarzeichen, das ist mit 20.000 Codes getestet.
  Die App kann so schon vor dem Senden „Tippfehler“ melden:
  ```js
  const A="0123456789ABCDEFGHJKMNPQRSTVWXYZ";
  function codeNorm(x){const s=String(x).toUpperCase().replace(/[\s\-_.‐-―]/g,"").replace(/O/g,"0").replace(/[IL]/g,"1").replace(/U/g,"V");
    if(!/^[0-9A-HJKMNP-TV-Z]{30}$/.test(s))return null;let c=0;for(const ch of s.slice(0,28))c=(c*32+A.indexOf(ch))%1021;
    return A[c>>5]+A[c&31]===s.slice(28)?s:null;}
  ```
- Bei der Eingabe sind Groß/Klein, Leerzeichen und Striche egal. O wird als 0 gelesen, I/L als 1 und U als V.
- In der Datenbank liegt nur `HMAC-SHA256(Pepper, "speicher-v1:" + Code)`, nie der Code selbst. Der Code lässt sich
  **nicht wiederherstellen**. Wer ihn verliert, kommt nicht mehr an die Cloud-Daten. Die Daten auf dem Gerät bleiben.

## Aktionen (alle POST, JSON-Body)

Jede Antwort ist `{ok:true, …}` oder `{ok:false, fehler:"<kennung>", text:"<deutscher Satz für die Oberfläche>", …}`.
`app` ist der App-Name (`^[a-z0-9][a-z0-9-]{0,39}$`, z. B. `kaninchenbau`, `wie-ich-ticke`, `synquenzer`).

| aktion | Body (zusätzlich zu `aktion`) | Antwort |
|---|---|---|
| `neuer_code` | – | `{code:"XXXXX-…", hinweis}` |
| `pruefen` | `code` | `{belegt, grenze}` (Bytes). Zum Prüfen eines eingegebenen Codes |
| `liste` | `code`, `app?` (ohne: alle Apps) | `{eintraege:[{app,name,groesse,geaendert,geraet,geloescht?}], dateien:[{app,name,groesse,typ,geaendert}], belegt, grenze}` |
| `lesen` | `code`, `app`, optional `namen:[…]` oder `name`, `seit` (ISO/ms), `ab` (Fortsetzung) | `{app, weiter_seit, mehr, ab?, eintraege:[{name, wert, geaendert, geraet, geloescht?}]}` |
| `schreiben` | `code`, `app`, `geraet?`, und `eintraege:[{name, wert, geaendert}]` (bis 500) **oder** `name`,`wert`,`geaendert` | `{gespeichert:[namen], abgelehnt:[{name, geaendert, grund}], belegt}` |
| `loeschen` | `code`, `app`, `namen:[…]`/`name` oder `alle:true`; `dateien:[…]` oder `dateien:true`; `endgueltig?`, `geaendert?` | `{geloescht:[namen], dateien_geloescht:[…], endgueltig}` |
| `datei_hochladen` | `code`, `app`, `name` (z. B. `aufnahmen/take-1.wav`), `groesse` (Byte), `typ` (MIME), `geraet?` | `{url, methode:"PUT", kopf:{content-type, x-upsert}, gueltig_s:7200, grenze}` |
| `datei_holen` | `code`, `app`, `name` **oder** `namen:[…]` (bis 100) | einzeln `{url, groesse, typ, geaendert, gueltig_s:3600}`; mehrere `{dateien:[{name,url,…} oder {name, fehlt:true}]}` |
| `code_loeschen` | `code`, `bestaetigen:"ALLES LOESCHEN"` | `{geloescht:true, dateien_geloescht:n}`: löscht alle Daten, Dateien und den Code |

### Regeln für den Abgleich

- **Der neuere Stand gewinnt.** `geaendert` ist die Änderungszeit auf dem Gerät (ms seit 1970 oder ISO). Der Server
  übernimmt einen Eintrag nur, wenn er neuer ist als der gespeicherte. Sonst kommt er unter `abgelehnt` zurück, dann
  `lesen` und den Serverstand übernehmen. Liegt die Uhr des Geräts mehr als 5 Minuten vorne, nimmt der Server die Serverzeit.
- **Ohne `geaendert`** gilt die Serverzeit, der Eintrag gewinnt dann also fast immer.
- **Geändert seit:** `seit` filtert nach der *Serverzeit des Eingangs*, nicht nach der Gerätezeit. So gehen auch Stände
  nicht verloren, die ein Gerät nach längerer Offline-Zeit hochlädt. Für den nächsten Abruf `weiter_seit` aus der
  Antwort merken. Es liegt 30 s zurück, Einträge können also doppelt kommen. Das ist gewollt und schadet nicht.
- **Löschen** hinterlässt standardmäßig einen Grabstein (`wert:null`, `geloescht:true` beim Lesen). So löschen andere
  Geräte beim Abgleich mit. Mit `endgueltig:true` verschwindet die Zeile ganz.
- JSON-`null` als Wert ist erlaubt und kein Löschen. Gelöscht ist nur, was `geloescht:true` trägt.
- `lesen` liefert höchstens etwa 16 MB je Antwort. Bei `mehr:true` erneut mit `ab` aus der Antwort fragen.
- Mehrere Einträge zusammen in **einem** `schreiben` schicken (Stapel) und Schreibvorgänge entprellen (z. B. 2–5 s nach
  der letzten Änderung). Das spart Anfragen.

### Dateien hochladen und holen

1. `datei_hochladen` mit Größe und Typ aufrufen. Die Funktion prüft Platz und Typ und gibt eine signierte Upload-URL
   zurück (2 h gültig).
2. Die Datei direkt dorthin senden: `fetch(url, {method:"PUT", headers: kopf, body: blob})`. Der Inhalt geht nicht
   durch die Funktion. Der `content-type` muss genau `typ` sein.
3. `datei_holen` gibt eine signierte Download-URL (1 h gültig), danach `fetch(url)`.
- Erlaubte Typen: Audio (mpeg, mp4, aac, wav, webm, ogg, flac, m4a, opus), Bilder (jpeg, png, webp, gif, heic, heif,
  avif), Video (mp4, quicktime, webm), PDF, JSON, ZIP, GZIP, octet-stream, Text, CSV. HTML und SVG sind gesperrt, weil
  sie Skripte enthalten können. Parameter wie `;codecs=opus` werden abgeschnitten, beim PUT also den reinen Typ senden.
- Dateinamen: `A–Z a–z 0–9 . _ -`, Ordner mit `/` (höchstens 5 Ebenen, 200 Zeichen), kein `..`.

## Grenzen

| Grenze | Wert |
|---|---|
| JSON-Eintrag | 2 MB (als JSON-Text gemessen) |
| Anfrage | 8 MB |
| Einträge je `schreiben` | 500 |
| Einträge je Code | 20.000 |
| Datei | 50 MiB (Bucket-Grenze) |
| Gesamt je Code | 800 MB (JSON + Dateien) |
| Anfragen | 120 je Minute je Code (dann 429 mit `warte_s`) |
| Neue Codes | 10 je Stunde je IP, 300 je Stunde insgesamt |
| Fehlversuche (falscher Code) | 30 je Minute je IP (nur im Speicher der Funktion, IP wird nicht gespeichert) |
| Ganzes Projekt | Datenbank bis 400 MB, Dateien bis 900 MB (Free-Plan: 500 MB bzw. 1 GB, geteilt mit Ton-Post) |

Fehlerkennungen: `herkunft` 403, `json` 400, `aktion` 400, `code_form` 400 (Tippfehler), `code` 403 (gibt es nicht),
`drossel` 429, `app`/`name`/`typ`/`eingabe`/`bestaetigen` 400, `eintrag_zu_gross`/`anfrage_zu_gross`/`datei_zu_gross`/`voll` 413,
`nicht_da` 404, `projekt_voll` 507, `nicht_eingerichtet` 503, `server` 500. Jede Fehlermeldung enthält einen
fertigen deutschen Satz in `text`.

## CORS

Erlaubt sind `https://*.pages.dev` (auch Vorschau-Adressen wie `https://abc.app.pages.dev`), `https://xanderfoxy.github.io`,
`http://localhost:*` und `http://127.0.0.1:*` (Liste `HERKUNFT` in der Funktion). Eine andere Herkunft bekommt 403.
Ohne `Origin`-Kopf (also kein Browser) prüft die Funktion nichts, denn der Schutz ist der Code.

## Was im Projekt angelegt wurde (nichts Bestehendes geändert)

- Migration `speicher_cloud_v1`: Tabellen im Schema `privat` (für anon/authenticated nicht erreichbar, nicht über die REST-API):
  - `speicher_code(code_hash pk, angelegt, zuletzt)`
  - `speicher_stand(code_hash, app, name, wert jsonb, geaendert, groesse, geraet, eingang)`, Schlüssel (code_hash, app, name),
    Index (code_hash, app, eingang). `eingang` kam zum Entwurf dazu, weil „geändert seit“ sonst Offline-Stände verliert.
  - `speicher_datei` (Anmeldung der Uploads für die Platzgrenze)
  - `speicher_drossel` (unlogged, Zähler je Minute, wird nach 2 h aufgeräumt)
  - RLS an, `revoke all` für public/anon/authenticated.
  - Privater Bucket `speicher` (50 MiB, Typ-Liste), Pfad `<code_hash>/<app>/<name>`, ohne Storage-Policies.
- Migration `speicher_cloud_v1_kein_direktzugriff`: restriktive Policies `using (false)` für anon/authenticated
  (macht das Verbot ausdrücklich, Advisor-Hinweis „RLS ohne Policy“ behoben).
- Vault-Secret `speicher_pepper` (64 Hex-Zeichen, in der DB erzeugt, nie angezeigt).
- Edge Function `speicher` (`verify_jwt=false`, nur `npm:postgres`, keine schwere Bibliothek; Dateien über die Storage-REST-API).
- Quelltext: `arbeit/speicher/backend/speicher/index.ts`, SQL: `arbeit/speicher/backend/00*.sql`.

## Abweichung vom Entwurf: Pepper im Vault statt als Edge-Function-Secret

`create_edge_function_secret` geht nur, wenn Xander den Wert selbst im Supabase-Dashboard eintippt. Die Anfrage ist
abgelaufen. Deshalb liegt der Pepper im **Supabase Vault**: verschlüsselt gespeichert, nur über die Datenbankverbindung
der Funktion lesbar, von niemandem gesehen. Die Funktion liest den Pepper **nur** von dort.
**Nie ändern, löschen oder zusätzlich eine Umgebungsvariable `SPEICHER_PEPPER` setzen.** Ein anderer Pepper heißt:
Kein Code passt mehr, alle Cloud-Daten sind unerreichbar. Soll er doch als Edge-Secret liegen, muss es **derselbe Wert**
sein, und die Funktion muss gleichzeitig umgestellt werden.

## Testergebnis (29.11., echte Runde, Testdaten danach gelöscht)

`arbeit/speicher/backend/test_runde.py --region` → **49 OK, 0 Fehler** (`backend/test-ergebnis-region.txt`):
- Geprüfte Wege:
  - CORS für erlaubte Adressen, 403 für fremde und die Täuschung `pages.dev.boese.com`.
  - Neuen Code anlegen, Code klein und mit Leerzeichen.
  - Falsche Codes: zu kurz, Tippfehler, unbekannt, fehlend.
  - Schreiben: einzeln und als Stapel. Lesen: alle, nach Namen und mit `seit`.
  - Älterer Stand wird abgelehnt, neuerer gewinnt, Uhr in der Zukunft wird auf Serverzeit gesetzt.
  - Größen: Eintrag mit 2 MB abgelehnt, 1,99 MB angenommen, Anfrage über 8 MB abgelehnt.
  - Eingaben: falscher App-Name, unsichtbares Zeichen im Namen.
  - Dateien: Hochladen per PUT, sha256 nach dem Herunterladen gleich. HTML abgelehnt, sowohl angemeldet als auch beim
    PUT. Über 50 MB abgelehnt, `..` im Pfad abgelehnt. Fehlende Datei gibt 404.
  - Löschen als Grabstein, Datei löschen, alles endgültig löschen.
  - Drossel greift (429), `code_loeschen`, Code danach ungültig.
- Antwortzeiten (Region Frankfurt erzwungen, gemessen von außerhalb Europas): Median 321 ms, 90 % 534 ms. Am schnellsten
  waren 236 ms, das ist fast nur die Leitung. Aus Deutschland ist die Antwort deutlich schneller zu erwarten. Gemessen ist
  das nicht.
- Danach war alles leer: 0 Codes, 0 Stände, 0 Dateien, 0 Objekte, 0 Zähler.
- Behobener Fehler aus Runde 1: Bei einer Anfrage über 8 MB hing die Verbindung. Jetzt wird der Body immer gelesen und
  dann sauber mit 413 abgelehnt.

## Offene Punkte / Ehrlich gesagt

- **Platz:** Free-Plan, 1 GB Datei-Speicher für das ganze Projekt, davon belegt Ton-Post gerade etwa 537 MB. Für
  Aufnahmen (Synquenzer, Mischpult) reicht das nicht lange. Die Funktion meldet dann `projekt_voll` und die Datei bleibt
  auf dem Gerät. Für viele Aufnahmen braucht es mehr Platz: Pro-Plan oder einen eigenen Speicher.
- **Backups:** Soweit bekannt gibt es im Free-Plan keine wiederherstellbaren Backups, erst im Pro-Plan. Das ist
  unsicher, bitte auf der Supabase-Preisseite prüfen. Bis dahin sind Gerät und Cloud die zwei Kopien. Ein Export in
  jeder App bleibt sinnvoll.
- **Pausieren:** Free-Projekte können nach längerer Inaktivität pausiert werden. Bei regelmäßiger Nutzung der Apps ist
  das kein Thema.
- **Persönliche Inhalte** (Wie ich ticke, Kaninchenbau): Der Server sieht die Werte im Klartext, geschützt durch Code,
  HTTPS und RLS. Für Persönlichkeitsdaten ist zusätzlich Verschlüsselung im Browser mit einem aus dem Code abgeleiteten
  Schlüssel empfehlenswert. Das ist noch nicht gebaut.
- **Kein Live-Push:** Andere Geräte sehen Änderungen beim nächsten `lesen` mit `seit`, etwa beim Öffnen oder alle 30–60 s.
- **Altbefunde der Advisors, nicht von mir und nicht geändert:**
  - 23 SECURITY-DEFINER-Funktionen in `public` sind für authenticated ausführbar, 4 davon auch für anon (`c2_*`,
    `mischpult_einsenden`).
  - Der Schutz vor geleakten Passwörtern ist aus.
  - `list_tables` meldet 7 Tabellen in `private.*` ohne RLS, auf das Schema `private` hat authenticated USAGE.
