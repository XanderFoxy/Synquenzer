export const meta = {
  name: 'app-auftrag-v2',
  description: 'Eine App für Xander: recherchieren, bauen, prüfen – mit Zwischenspeichern nach jedem Teilschritt',
  phases: [
    { title: 'Recherche', detail: 'parallele Recherche (falls nötig)' },
    { title: 'Bauen', detail: 'umsetzen' },
    { title: 'Prüfen', detail: 'kurze Prüfrunde mit Korrektur' },
  ],
}

const ARGS = {"name": "hit-archiv-jahrzehnte", "rechercheVorlage": "RECHERCHE (nichts bauen) für Xanders „Original-Finder“: Er will Lieder IMMER in der originalsten Veröffentlichung kaufen – zuerst beim bekanntesten Interpreten, der das Lied bekannt gemacht hat: Erstveröffentlichung als Single oder im ursprünglichen Album (früheste Veröffentlichung in dessen Diskografie), erst wenn das digital nicht erhältlich ist, die nächstliegende originale Quelle, Compilations/Sampler nur als letzter Ausweg und dann markiert. BEREICH: {BEREICH}\n  Schreibe /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/daten/{DATEI} (nur diese Datei anlegen; Zwischenbausteine in einem eigenen Unterordner arbeit/musik/{DATEI}-bau/): {bereich, stand:\"Nov 2026\", lieder:[{titel, interpret (der, der es bekannt machte), jahr, chart:{land, platz, wochen}, erstveroeffentlichung:{art: Single|Album|EP, titel, jahr, label}, original_album:{titel, jahr} (falls das Lied auf einem regulären Album erschien), kaufen:[{shop: \"iTunes/Apple Music\", art: original|naechstes_original|compilation, link (direkter Album-/Song-Link wenn gefunden, sonst Suchlink https://music.apple.com/de/search?term=…), hinweis}], video:{offiziell_url oder Suchlink YouTube, hinweis}, hintergrund (1–3 Sätze eigene Worte), quellen:[…], sicherheit: geprüft|aus_wissen}]}. Netz: nur *.wikipedia.org per curl erreichbar, dazu das WebSearch-Tool; iTunes-API/Discogs/MusicBrainz sind gesperrt – dann Suchlinks. Diskografie-Angaben mit Wikipedia/offiziellen Seiten belegen; was nicht geprüft werden konnte, als „aus_wissen“ markieren. Keine Songtexte kopieren. JSON mit python3 prüfen. Antwort: Zahl der Lieder, Anteil geprüft, Unsicheres (5 Zeilen).", "rechercheTeile": [{"label": "recherche:charts-90er", "bereich": "Chartsongs der 1990er (Schwerpunkt, gleichwertig mit den 80ern): je Jahr 1990–1999 alle deutschen Nummer-eins-Hits (Media Control) plus die Jahres-Top-20 Deutschland, inkl. Eurodance/Techno-Hits (z. B. Culture Beat, Snap!, Haddaway, Dr. Alban, Scooter, Mr. President, Captain Jack, Vengaboys); UK-/US-Nummer-eins nur ergänzend, wenn in DE nicht dabei und sehr bekannt", "datei": "charts-1990er.json"}, {"label": "recherche:charts-60er-70er", "bereich": "Chartsongs der 1960er und 1970er: je Jahr die deutschen Nummer-eins-Hits (Musikmarkt/Media Control, soweit belegt) plus die bekanntesten internationalen Hits (je Jahr ca. 10), inkl. Schlager-Klassiker und Disco", "datei": "charts-1960er-1970er.json"}, {"label": "recherche:charts-2000er-2020er", "bereich": "Chartsongs 2000–2026: je Jahr die deutschen Nummer-eins-Hits (Media Control/GfK) plus die Jahres-Top-10 Deutschland", "datei": "charts-2000er-2020er.json"}], "schritte": []};

const GA = `
GRUNDREGELN FÜR APPS (Xander):
- Arbeite NUR in deinem Arbeitsordner (unten genannt). Kein git, nichts veröffentlichen, nichts außerhalb löschen. Die Hauptsitzung veröffentlicht später.
- Geräte: iPhone 12 Pro Max (428×926 hochkant und quer) und künftig ein faltbares iPhone (aufgeklappt hochkant, teste z. B. 760×1000). Safe-Areas, Tippflächen mindestens 44 px.
- Designregel (Xander): App-Look statt Textwände – schöne Farben, Optik, klarer Arbeitsfluss, Animationen nur mit transform/opacity. Man findet alles sofort, verliert nie den Spaß, super einfach. Jede App hat ihren eigenen passenden Look. Was Xander bewusst festgelegt hat (Aussehen, Größe, Bedienung), bleibt, außer der Auftrag ändert es.
- Keine Emoji als Grafik (Formen als SVG zeichnen). Keine Marken-/Produktnamen in der App-Oberfläche.
- Fehler schon beim Bau ausschließen: jede JS-Datei mit node --check; ein kurzer Playwright-Lauf (require('playwright'), chromium.launch() ohne Optionen, Viewport 428×926 und 926×428): keine Konsolenfehler, Hauptwege antippbar. Prüfbilder nur für dich (deviceScaleFactor 1). Kleine Prüfrunden, nicht endlos testen.
- Hat die App einen Service Worker mit Version/Dateiliste/Prüfsummen: nach der App-eigenen Konvention hochzählen/aktualisieren, damit das Update auf dem iPhone ankommt.
- Schnell laden: keine schweren Bibliotheken ohne Grund, Daten erst laden, wenn gebraucht. WebGL nur, wo es wirklich etwas bringt.
- Urheberrecht: keine geschützten Texte, Rezepte, Bilder abschreiben; eigene Texte schreiben, Zitate nur sehr kurz. Quellen verlinken statt kopieren. Nie Quellen, Zahlen oder Patente erfinden – Unsicheres weglassen oder markieren.
- Ehrlichkeit: Was technisch im Browser nicht zuverlässig geht, offen in der App sagen statt vortäuschen.
- Am Ende kurz berichten: geänderte Dateien, was neu ist, offene Punkte, und 1–3 Schritte „Bitte prüfen" für Xander.
`


const ZS = (label) => `
ZWISCHENSPEICHERN (Pflicht – Xander zahlt jede verlorene Minute mit seinen Credits):
- Fortschrittsdatei: /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/_fortschritt/${ARGS.name}--${label.replace(/[^a-z0-9äöüß.-]+/gi, '-')}.md. Lies sie ZUERST. Steht dort schon Fortschritt (z. B. nach einem Container-Neustart), mach genau dort weiter und nutze die gespeicherten Zwischenstände – nie von vorn anfangen.
- Nach JEDEM Teilschritt, spätestens alle 10 Minuten: Fortschrittsdatei aktualisieren (erledigt, erzeugte/geänderte Dateien mit Pfad, Messwerte, nächster Schritt). Keine privaten Daten hinein (keine Besitzlisten, Krypto-Werte, Gesundheit, Namen Dritter).
- Zwischenergebnisse sofort als Dateien speichern (Bau-Bausteine, Patches, Messergebnisse, Testskripte) – nichts Wichtiges nur im Kopf behalten. Große Änderungen in kleine, einzeln lauffähige Bausteine zerlegen und jeden fertigen Baustein sofort auf die Platte schreiben.
- Danach jeweils einmal: bash /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/sichern-einmal.sh (sichert die Text-Arbeitsstände; dauert Sekunden, Fehler dabei ignorieren).
`

const rech = (ARGS.recherche || []).concat((ARGS.rechercheTeile || []).map(t => ({ label: t.label, prompt: ARGS.rechercheVorlage.split('{BEREICH}').join(t.bereich).split('{DATEI}').join(t.datei) })))
const schritte = ARGS.schritte || []
let fundus = ''
if (rech.length) {
  const r = await parallel(rech.map(x => () => agent(GA + ZS(x.label) + '\n' + x.prompt, { label: x.label, phase: 'Recherche' })))
  fundus = r.map((t, i) => `[${rech[i].label}] ${t ? String(t).slice(0, 1500) : 'FEHLGESCHLAGEN'}`).join('\n')
}
const ergebnisse = []
let vorher = fundus
for (const s of schritte) {
  const t = await agent(GA + ZS(s.label) + '\n' + s.prompt + (vorher ? `\n\nBERICHTE DER VORHERIGEN SCHRITTE (Kurzfassung):\n${vorher}` : ''), { label: s.label, phase: s.phase || 'Bauen' })
  ergebnisse.push({ schritt: s.label, bericht: t })
  vorher += `\n[${s.label}] ${t ? String(t).slice(0, 2500) : 'FEHLGESCHLAGEN'}`
}
return { name: ARGS.name, ergebnisse }
