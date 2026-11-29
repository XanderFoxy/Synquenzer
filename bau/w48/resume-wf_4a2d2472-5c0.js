export const meta = {
  name: 'app-auftrag-v3',
  description: 'Eine App für Xander: recherchieren, bauen, prüfen – mit Zwischenspeichern nach jedem Teilschritt',
  phases: [
    { title: 'Recherche', detail: 'parallele Recherche (falls nötig)' },
    { title: 'Bauen', detail: 'umsetzen' },
    { title: 'Prüfen', detail: 'kurze Prüfrunde mit Korrektur' },
  ],
}

const ARGS = {"name": "weltkueche-fotos", "rechercheVorlage": "RECHERCHE (nichts bauen, kein git, nichts in der App ändern). App Weltküche in /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/weltkueche/ (Daten daten/*.json mit region und laender; dazu neue Gerichte in daten/neu/*.json, falls vorhanden – dort nur lesen). BEREICH: {BEREICH}. Ziel: Für JEDES Gericht dieses Bereichs ein Referenzfoto, das wirklich genau das Gericht zeigt, wie es im Rezept beschrieben ist (richtige Beilagen, Zubereitung, Form; z. B. Szegediner Gulasch mit Sauerkraut, Wiener Schnitzel paniert mit Zitrone, Basque Cheesecake mit dunkler Oberfläche). Weg: zuerst den passenden Wikipedia-Artikel (de oder en) des Gerichts suchen und dessen Bilder prüfen; Bildinfos über https://en.wikipedia.org/w/api.php oder https://de.wikipedia.org/w/api.php abrufen (action=query, prop=imageinfo, iiprop=url|extmetadata, iiurlwidth=640 für ein Vorschaubild; titles=File:...), dabei langsam arbeiten (1 Anfrage pro Sekunde, bei HTTP 429 warten und wiederholen) und einen allgemeinen User-Agent ohne persönliche Daten senden. Nur frei lizenzierte Bilder (CC0, CC BY, CC BY-SA, gemeinfrei). Bildbeschreibung und Kategorien lesen: Zeigt das Foto wirklich dieses Gericht in dieser Form? Schreibe /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/weltkueche/daten/fotos/{DATEI}.json: Liste {land, gericht (Name wie in den Daten), gericht_id falls vorhanden, datei (File-Name), bild_url (Original), vorschau_url (Breite 640 aus der API), seite (Beschreibungsseite), urheber (ohne HTML), lizenz, lizenz_url, passt (genau | aehnlich), abweichung (bei aehnlich: was anders ist, z. B. andere Beilage), geprueft_am}. Wenn kein passendes freies Foto existiert: passt = keins und such_link (Bildersuche). Keine geschützten Bilder, keine Bilder von Kochseiten. JSON mit python3 prüfen. Bericht 6 Zeilen: Zahl der Gerichte, genau, aehnlich, keins.", "rechercheTeile": [{"label": "fotos-europa", "bereich": "Europa: daten/europa_west_sued.json, daten/europa_nord_ost.json, daten/nachtrag_gb_ie.json", "datei": "europa"}, {"label": "fotos-afrika-nahost", "bereich": "Afrika und Nahost: daten/afrika.json, daten/nahost_nordafrika.json", "datei": "afrika-nahost"}, {"label": "fotos-asien", "bereich": "Asien: daten/asien_ost_suedost.json, daten/asien_sued_zentral.json", "datei": "asien"}, {"label": "fotos-amerika-ozeanien", "bereich": "Amerika und Ozeanien: daten/amerika_nord_karibik.json, daten/suedamerika_ozeanien.json", "datei": "amerika-ozeanien"}], "schritte": []};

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
- FÜR ALLE, NICHT FÜR XANDER ZUGESCHNITTEN (Xander, 29.11.): Seine Beispiele sind Brainstorming, um eine Idee zu erklären – nicht seine Favoriten und nicht der Mittelpunkt. Filtere den Kerngedanken und baue die App für die Allgemeinheit: Auswahl und Reihenfolge nach allgemeinem Nutzen (objektiv das Beste, am meisten Ersparnis, am häufigsten gebraucht), nicht nach seinen genannten Beispielen. Keine „Xanders Wahl/Favorit/Lieblings…“-Etiketten, kein „Xander“ in der Oberfläche, seine Beispiele höchstens gleichrangig unter vielen.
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
