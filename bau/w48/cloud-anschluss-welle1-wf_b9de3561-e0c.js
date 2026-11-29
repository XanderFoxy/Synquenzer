export const meta = {
  name: 'cloud-anschluss-welle1',
  description: 'Erste Apps an den Cloud-Speicher anschließen (speicher.min.js), prüfen, Übersicht mit Speicher-Code vorbereiten',
  phases: [
    { title: 'Anschließen', detail: '4 Gruppen bauen den Baustein ein' },
    { title: 'Prüfen', detail: 'je Gruppe ein unabhängiger Prüfer' },
    { title: 'Übersicht', detail: 'Speicher-Bereich + sync-Markierung' },
  ],
}

const S = '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad'
const REGELN = `
GEMEINSAME REGELN (Cloud-Anschluss):
- Lies zuerst ${S}/arbeit/speicher/EINBAU.md (Anschluss in 8 Schritten, Muster A = localStorage spiegeln), ${S}/arbeit/speicher/BACKEND.md und den passenden Abschnitt in ${S}/arbeit/speicher/plan-alltag.md bzw. plan-lernen.md. Der Baustein ist ${S}/arbeit/speicher/speicher.min.js (Quelle speicher.js) – NICHT ändern; wenn du einen Fehler darin findest, beschreibe ihn im Bericht.
- Quelle der Wahrheit ist der veröffentlichte Stand ${S}/push/<ordner>. Arbeite im Arbeitsordner der App (unten genannt). Vorher sichern nach ${S}/.sicherung/cloud-welle1/<app>/. Prüfe, ob der Arbeitsordner dem veröffentlichten Stand entspricht (diff); wenn der Arbeitsordner ÄLTER ist, erst den veröffentlichten Stand übernehmen.
- Ohne Speicher-Code verhält sich die App GENAU wie bisher (lokal, offline, keine Netzanfrage an den Speicher). Hochgeladen wird nur mit Code. Code kommt aus dem Fragment #sync=… (sofort aus der Adresse entfernen) oder aus dem lokalen Merker. Übernahme vorhandener lokaler Daten nur nach EINBAU.md (nie Cloud-Daten mit älteren überschreiben).
- Kleines gezeichnetes Status-Abzeichen (SVG, kein Emoji, keine Markennamen), unauffällig am Rand, Tippfläche ≥ 44 px, darf nichts verdecken. Antippen: Status + Code eingeben/ändern (für Home-Bildschirm-Apps nötig).
- Animationen nur transform/opacity. Kein „Xander“ oder persönliche Etiketten in der Oberfläche.
- Version der App hochzählen (Patch-Stufe), Service Worker so aktualisieren, dass speicher.min.js mit ausgeliefert/gecacht wird und die neue Fassung sicher geladen wird (Werkzeug der App benutzen, falls vorhanden, z. B. sw-liste).
- Content-Security-Policy der App (falls vorhanden) um https://dbdnsryoivvezspgydpx.supabase.co erweitern (connect-src) – sonst nichts lockern.
- Tests: node --check aller JS-Dateien; die vorhandenen Tests der App; Playwright 428x926 und 926x428 ohne Code (keine Anfrage an supabase.co, keine Konsolenfehler) UND mit einem frisch erzeugten Test-Code gegen das echte Backend (speichern → zweite Seite/zweiter Kontext lädt den Stand; Übernahme vorhandener localStorage-Daten), danach den Test-Code mit code_loeschen entfernen. Chromium liegt bereit (require('playwright')).
- Nichts veröffentlichen, kein git, nichts in ${S}/push ändern. Supabase nur Projekt dbdnsryoivvezspgydpx und nur über die Edge Function; rolcktiryrvjzbwuvobb nie anfassen; Vault-Secret speicher_pepper und Function speicher nie ändern.
- Am Ende je App eine Datei VEROEFFENTLICHEN.txt im Arbeitsordner (falls nicht vorhanden) bzw. aktualisieren: Liste der Dateien, die nach push/<ordner> gehören (inkl. speicher.min.js).
- Bericht: je App 4 Zeilen (Version alt→neu, Schlüssel, Testergebnis, Besonderheiten) + Liste geänderter Dateien.`

const GRUPPEN = [
  { key: 'weihnachten-rom', text: `Apps: (1) Weihnachtszeit – Arbeitsordner ${S}/arbeit/weihnachten-app (veröffentlicht: push/weihnachten), app-Name 'weihnachten', Schlüssel wz-* (wz-tueren-<Jahr>, wz-filter, wz-lesegroesse), siehe plan-alltag §7. (2) Rom – Arbeitsordner ${S}/arbeit/rom (push/rom), app-Name 'rom', Schlüssel roma-v1, „Alles zurücksetzen“ → Speicher.loescheAlle().` },
  { key: 'atem-erfinder', text: `Apps: (1) Atem – Arbeitsordner ${S}/arbeit/atem (push/atem), app-Name 'atem', Schlüssel atem.v1.* (protokoll bis ≈1,5 MB), die Musik in IndexedDB bleibt lokal; siehe plan-alltag §3. (2) Erfinder-Check – Arbeitsordner ${S}/arbeit/erfinder (push/erfinder), app-Name 'erfinder', Schlüssel erfinder-thema; siehe plan-lernen §4.` },
  { key: 'koran-feinschliff', text: `Apps: (1) Koran im Faktencheck – Arbeitsordner ${S}/arbeit/koran (push/koran; Veröffentlichung ohne werkzeug/ und *.md), app-Name 'koran', Schlüssel koran.fahnen, koran.einst, koran.fahnen-sort, koran.zuletzt; Fähnchen bei Konflikt vereinigen. (2) Feinschliff – Arbeitsordner ${S}/arbeit/c2 (push/c2, 0.7.0), app-Name 'feinschliff', Schlüssel fs1:* (Entwürfe bei jedem Tastendruck – Entprellen nutzen). Siehe plan-lernen.` },
  { key: 'fanseiten', text: `Fanseiten-Baukasten ${S}/arbeit/fanseiten (LIESMICH.md, kern/kern.js, bau-werkzeug/baue.py). Einmal im Kern einbauen, gilt für alle 6 Seiten: garfield, alf, achtziger, bimbambino, bohlen, alphaville (push/<id>). app-Name je Seite = Seiten-id, Schlüssel fs-<id>-merk (Merkliste). speicher.min.js über den Bau in jede Seite kopieren. Danach alle 6 Seiten mit baue.py neu bauen und pruefe.js laufen lassen. ACHTUNG: ALF behält das kompakte Kopfbild; Kauf-Knopf (kaufen.js) und fehlende Querverweise Bohlen/Alphaville bleiben so.` },
]

const ergebnisse = await pipeline(
  GRUPPEN,
  g => agent(`BAUEN – Cloud-Speicher anschließen. ${g.text}\n${REGELN}`, { label: `anschliessen:${g.key}`, phase: 'Anschließen' }),
  (bericht, g) => agent(`PRÜFEN (unabhängig, kritisch) – Ein anderer Agent hat diese Apps an den Cloud-Speicher angeschlossen: ${g.text}\nSein Bericht:\n${bericht}\n\nPrüfe selbst, ob es stimmt, und BEHEBE gefundene Fehler direkt im Arbeitsordner (vorher sichern nach ${S}/.sicherung/cloud-welle1-pruef/<app>/). Schwerpunkte: (a) ohne Code keinerlei Netzanfrage an supabase.co und Verhalten wie vorher; (b) Code verschwindet sofort aus der Adresse und wird nie in Links/Teilen mitgegeben; (c) Übernahme überschreibt nie neuere Cloud-Daten; (d) Offline: Änderungen werden nachgeholt; (e) Service Worker lädt die neue Fassung, offline weiter benutzbar; (f) Abzeichen verdeckt nichts, hochkant und quer, Tippfläche ≥ 44 px, gezeichnet, kein Emoji; (g) VEROEFFENTLICHEN.txt vollständig (speicher.min.js enthalten), keine privaten Dateien darin (keine *.md außer README falls bisher veröffentlicht, keine Werkzeuge); (h) Datenschutz-Grep über die zu veröffentlichenden Dateien: 0 Treffer für [privat-1]|[privat-2]|[privat-3]|[privat-4]|[privat-5]|privaterelay. Echter Test mit eigenem Test-Code gegen das Backend, danach code_loeschen.\n${REGELN}\nBericht: je App „OK“ oder gefundene + behobene Fehler, Endergebnis der Tests, Bitte-prüfen-Schritte für das iPhone (2 pro App).`, { label: `pruefen:${g.key}`, phase: 'Prüfen' }),
)

phase('Übersicht')
const ueb = await agent(`BAUEN – Übersicht mit Speicher-Bereich vorbereiten. Kopiere den AKTUELLEN veröffentlichten Stand ${S}/push/uebersicht frisch nach ${S}/arbeit/speicher/uebersicht-neu2/ (die alte uebersicht-neu ist veraltet). Baue dort mit ${S}/arbeit/speicher/bau/uebersicht_einbauen.py (sp-stil.css, sp-block.js) den Bereich „Dein Speicher-Code“ ein (ggf. Pfade im Skript anpassen, das Skript nicht kaputt machen). Markiere in APPS mit sync: '<app-Name>' genau diese angeschlossenen Apps: weihnachten (id weihnachten), rom, atem, erfinder, koran, feinschliff (id c2), garfield, alf, achtziger, bimbambino, bohlen, alphaville – prüfe die ids in APPS. Danach python3 einbetten.py im Arbeitsordner (falls es mit relativen Pfaden arbeitet) und den Übersicht-Test: UEBERSICHT_ORT=${S}/arbeit/speicher/uebersicht-neu2 NODE_PATH=$(npm root -g) node ${S}/arbeit/uebersicht/_test/test.mjs <freier Port> (siehe Kopf der Testdatei, wie der Ort gesetzt wird). Zusätzlich Playwright: Code erzeugen gegen das echte Backend → Kachel-Link einer markierten App enthält #sync=, eine nicht markierte nicht; danach Test-Code löschen. Nichts veröffentlichen, kein git. Bericht 6 Zeilen + Liste der Dateien, die nach push/uebersicht kopiert werden müssen.\nZur Info, Prüfergebnisse der Apps:\n${ergebnisse.filter(Boolean).join('\n---\n').slice(0, 6000)}`, { label: 'uebersicht-speicher', phase: 'Übersicht' })

return { apps: ergebnisse, uebersicht: ueb }
