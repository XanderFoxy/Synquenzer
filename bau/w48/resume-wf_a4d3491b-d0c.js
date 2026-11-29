export const meta = {
  name: 'app-auftrag-v2',
  description: 'Eine App für Xander: recherchieren, bauen, prüfen – mit Zwischenspeichern nach jedem Teilschritt',
  phases: [
    { title: 'Recherche', detail: 'parallele Recherche (falls nötig)' },
    { title: 'Bauen', detail: 'umsetzen' },
    { title: 'Prüfen', detail: 'kurze Prüfrunde mit Korrektur' },
  ],
}

const ARGS = {"name": "koran-arabisch-und-farben", "schritte": [{"label": "bauen:A-arabisch", "phase": "Bauen", "prompt": "AUFTRAG Koran-App 1.2 – arabische Leser. Arbeitsordner /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/koran/ (Stand 1.1, gerade veröffentlicht; Daten baut werkzeug/bau.py aus /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/religion/v2 – bau.py am Ende laufen lassen, Privatsphäre-Prüfung muss OK sein; Test node werkzeug/test.cjs). Fertige Daten + Plan: /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/religion/v2/arabisch/ – PLAN-ARABISCH.md genau befolgen (app/u/001–114.json Tanzil Uthmani unverändert + Lizenz, app/meta.json, app/orient.js, Schrift Amiri Quran OFL). Xander wünscht das ausdrücklich (Freundin aus Ägypten soll sich sofort zurechtfinden), also Schalter „Mushaf-Schrift“ und „العربية“ einbauen (Standard bleibt wie heute). Umsetzen: Uthmani-Text umschaltbar mit Versende-Zeichen ۝ + arabischen Ziffern; arabische Bedienung RTL (nur Navigation/Bedienung/Surennamen, Kommentare bleiben deutsch); Navigation Sure:Āya, Juzʾ 1–30, Ḥizb/Rubʿ, Seite (Medina-Mushaf, ehrlicher Hinweis: ägyptische Drucke wie Šamarlī haben andere Seitenzahlen); Sprungfeld akzeptiert „٢:٢٥٥“, „البقرة ٢٥٥“, „2:255“, „جزء عم“, „صفحة ٤٢“; Teilen-Link #2:255; Hinweis zur Zählung (Ḥafṣ, kufisch, Kairo 1924 = ägyptischer Standard). Sure 55 Mekka/Medina: als „umstritten“ anzeigen. Lizenz-/Quellenhinweise (Tanzil CC BY 3.0 unverändert, Amiri OFL) in „Über“. Daten erst bei Bedarf laden, Service-Worker-Prüfsummen (bau.py). Playwright hochkant/quer/760×1000 inkl. RTL, keine Konsolenfehler, Fotos selbst ansehen."}, {"label": "bauen:B-farben-netz", "phase": "Bauen", "prompt": "AUFTRAG Koran-App 1.3 – optisches Feedback und Widerspruchs-Netz (Arbeitsordner wie zuvor, Stand 1.2). Xander: „Die farbkodierten Leisten – was sagen die aus? … Kacheln in der Suche farblich umrahmen nach dem, was hervorschwingt: psychologisch kritisch, wissenschaftlich im Widerspruch, generell im Widerspruch, geschichtlich bedenklich … und den Abschnitt zeigen, der im Widerspruch steht, bzw. die vielen Abschnitte, als Sprunglinks, schnell hinein und easy zurück.“\nUMSETZEN: (1) Die Kategorien-Leiste erklären: kleine Legende (antippbar) „Anteil der Anmerkungen je Art“, nicht „Prozent bedenklich“. (2) Suchtreffer, Surenkacheln und Vers-Notizen bekommen einen farbigen Rahmen/Randstreifen nach der vorherrschenden Kategorie + kleines Symbol (gezeichnet) und Kurz-Etikett (z. B. „Widerspruch“, „Wissenschaft“, „Psychologie“, „Geschichte/Überlieferung“, „Gewalt“), mit Legende; barrierearm (nicht nur Farbe). (3) Widerspruchs-Netz: aus den Notizen/Thesen/Dossiers die Querverweise ableiten (Vers-Referenzen im Text „2:256“ usw., gemeinsame Themen-Gruppen, Abrogations-Paare) → bei jedem Vers „Steht im Widerspruch zu …“ / „Gleiches Thema …“ als Sprung-Chips; Sprung merkt sich den Weg (Verlauf-Leiste „← zurück zu 2:256“), Wischen/Zurück-Geste funktioniert. Netz-Daten in bau.py erzeugen (eigene kleine Datei, erst bei Bedarf laden). Keine inhaltlichen Aussagen erfinden – nur vorhandene Verweise verknüpfen; Gegenstimmen bleiben sichtbar. Version 1.3, bau.py, Test anpassen, Playwright hochkant/quer/760×1000."}, {"label": "prüfen:koran-1.2-1.3", "phase": "Prüfen", "prompt": "AUFTRAG: Adversariale Prüfung Koran-App 1.2–1.3 in /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/koran/: (1) Uthmani-Text unverändert gegen Tanzil-Quelle (Stichprobe 50 Verse + alle Versgrenzen), Lizenzhinweise vollständig; (2) arabische Bedienung RTL ohne Layoutfehler, Sprungfeld mit allen Schreibweisen (arabische/westliche Ziffern, Surennamen mit/ohne Artikel, Juzʾ-Namen), Juzʾ/Ḥizb/Seite stimmen (Stichproben 2:142, 2:255, 18:1, 67:1, Seite 604); (3) Farbrahmen + Legende verständlich, nicht nur Farbe; Widerspruchs-Netz: Links führen auf die richtige Stelle, Rückweg funktioniert über mehrere Sprünge, keine erfundenen Verknüpfungen; (4) Leistung: Startzeit, Datenmenge bei Bedarf, Offline; (5) Privatsphäre (bau.py OK, keine Daten aus religion/notiz), keine Konsolenfehler, Tippflächen ≥ 44 px. Fehler direkt beheben, bau.py zuletzt. Bericht + „Bitte prüfen“ (3 Schritte, einer davon für die Freundin aus Ägypten)."}]};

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
