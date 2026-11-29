export const meta = {
  name: 'app-auftrag-v3',
  description: 'Eine App für Xander: recherchieren, bauen, prüfen – mit Zwischenspeichern nach jedem Teilschritt',
  phases: [
    { title: 'Recherche', detail: 'parallele Recherche (falls nötig)' },
    { title: 'Bauen', detail: 'umsetzen' },
    { title: 'Prüfen', detail: 'kurze Prüfrunde mit Korrektur' },
  ],
}

const ARGS = {"name": "foto-schule", "recherche": [{"label": "lehrinhalte", "prompt": "RECHERCHE (nichts bauen, kein git). Arbeitsordner /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/fotoschule/daten/ (anlegen). Schreibe lektionen.json für eine App, die zeigt, wie man mit jedem Smartphone professionelle Fotos macht, ohne teure Technik, nur durch Können. Mindestens 30 Lektionen in sinnvoller Reihenfolge, je {id, titel, ziel, erklaerung (eigene Worte, einfach), so_gehts (Schritte), profi_trick, typischer_fehler, uebung (konkrete Foto-Aufgabe), interaktiv (Vorschlag für eine Übung in der App, z. B. Raster-Spiel, Licht-Quiz mit gezeichneten Szenen, Vorher/Nachher-Vergleich), geraete_hinweise {ios, android} (allgemein beschrieben), quellen}. Themen: Linse putzen und ruhig halten, Bildaufbau (Drittelregel, goldener Schnitt, führende Linien, Rahmen im Bild, Symmetrie, Vordergrund, Negativraum, Blickrichtung, Horizont gerade, Perspektive wechseln), Licht (Tageszeit, goldene und blaue Stunde, Lichtrichtung, weiches und hartes Licht, Gegenlicht, Fensterlicht für Porträts, Reflektor aus Alltagsdingen), Kamera-Bedienung (Fokus und Belichtung festhalten, Belichtungskorrektur, Objektivwahl statt Digitalzoom, Porträtmodus und seine Grenzen, Nachtmodus, RAW-Formate, HDR, Serienbild, Raster einschalten), Genres (Porträt, Gruppenfoto, Landschaft, Straße, Essen, Produkt, Nacht, Bewegung, Haustiere), Bearbeitung (Reihenfolge: gerade richten, zuschneiden, Licht, Farbe, lokale Korrekturen, Dodge and Burn, Schärfe, Export), Ausrüstung für wenig Geld (Stativ, Fernauslöser, Licht). Orientiere dich daran, wie Profis lehren, ohne Texte zu kopieren. JSON mit python3 prüfen. Bericht 6 Zeilen."}, {"label": "geraete-und-uebungen", "prompt": "RECHERCHE (nichts bauen, kein git). Arbeitsordner /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/fotoschule/daten/ (anlegen). Schreibe (1) kamera-funktionen.json: welche Profi-Funktionen aktuelle und ältere Smartphones haben und wo man sie findet, getrennt nach iOS (Stand iOS 26, auch für iPhone-Modelle ab etwa 2020, z. B. Belichtung sperren, Belichtungsregler, RAW-Format, Nachtmodus, Makro, Fotografische Stile, Raster, Spiegeln, Serienbild per Wischen, Lautstärketaste als Auslöser) und Android (allgemein, Pro-Modus mit ISO, Verschlusszeit, Weißabgleich, Fokus), je mit Quelle; welche kostenlosen Kamera-Apps Profi-Bedienung nachrüsten (nur nennen, ohne Werbung). (2) aufgaben.json: 30 Foto-Aufgaben als Spiel (Challenge je Tag oder Stufe), je {id, titel, aufgabe, worauf_achten, schwierigkeit, lektion_id}. (3) ausruestung.json: günstige Hilfen mit Preisrahmen und Wirkung, ohne Markenzwang. JSON mit python3 prüfen. Bericht 6 Zeilen."}], "schritte": [{"label": "fotoschule-bauen", "prompt": "BAUEN neue App Fotoschule (Name in der Oberfläche ohne Marken, z. B. Fotoschule – Profi-Fotos mit dem Handy) im Ordner /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/fotoschule/app/ aus arbeit/fotoschule/daten/. Kerngedanke für alle: Nicht die Technik macht das Bild, sondern das Können. Aufbau: Lernpfad mit Lektionen als Stufen (Fortschritt, gezeichnete Abzeichen), interaktive Übungen im Browser (Raster-Spiel: Motiv in einer gezeichneten Szene richtig platzieren; Licht-Quiz mit gezeichneten Szenen und Lichtrichtung; Vorher/Nachher-Regler für Bearbeitungsschritte an gezeichneten oder frei lizenzierten Beispielbildern mit Urheber/Lizenz), Kamera-Spickzettel nach Gerät (iOS/Android), Foto-Aufgaben als Spiel, Ausrüstung für wenig Geld, Kapitel Bearbeitung mit Sprung zur Foto-App Bildwerk (https://bildwerk-app.pages.dev/). Optional: Kamera-Übung im Browser (getUserMedia) mit eingeblendetem Raster und Horizont-Wasserwaage, nur nach Tippen, mit ehrlichem Hinweis, dass die Handy-Kamera-App mehr kann. Eigener Look: Fotostudio (dunkles Grau, warmes Licht, Kontaktbogen-Rahmen), gezeichnete SVG-Grafiken, Animationen nur transform/opacity, Bewegung reduzieren. Fortschritt über kleine Speicher-Hülle speicher.js (vorerst localStorage mit try/catch). Offline per Service Worker mit Version, manifest, Icons. Adresse später https://fotoschule-app.pages.dev/. Kein Name des Auftraggebers, keine Emoji als Grafik, keine geschützten Bilder. TEST: node --check, Playwright 428x926/926x428/760x1000, jede Übung bedienbar, offline, keine Konsolenfehler, Tippflächen mindestens 44 px, Prüfbilder ansehen. Nichts veröffentlichen, kein git. Bericht 8 Zeilen plus Bitte prüfen."}, {"label": "fotoschule-pruefen", "phase": "Prüfen", "prompt": "ADVERSARIALE PRÜFUNG der App /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/fotoschule/app/. (1) Fachlich 30 Aussagen prüfen (Bildaufbau, Licht, Geräte-Funktionen und wo sie in iOS/Android stehen, RAW, Nachtmodus) gegen Quellen, berichtigen. (2) Übungen rechnen und werten richtig. (3) Bilder nur frei lizenziert mit Urheber/Lizenz oder selbst gezeichnet. (4) UI 428x926/926x428/760x1000, offline, keine Konsolenfehler, Kamera-Übung nur nach Tippen. Fehler beheben, Tests grün. Nichts veröffentlichen, kein git. Bericht 8 Zeilen plus Bitte prüfen."}]};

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
