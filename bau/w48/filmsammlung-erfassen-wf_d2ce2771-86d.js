export const meta = {
  name: 'filmsammlung-erfassen',
  description: 'Xanders Filmsammlung aus 4 Screenshots erfassen, Besitz-Link bauen, fehlende Reihen-Teile finden',
  phases: [{ title: 'Lesen', detail: 'je Bild ein Agent' }, { title: 'Zusammenführen', detail: 'Liste, Link, Lücken, Reihen in filme.json' }, { title: 'Prüfen', detail: 'Gegenprüfung' }],
}
const S = '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad'
const BILDER = [
  '/root/.claude/uploads/9f6e2ea9-5438-5564-bb39-64bc754f0143/b1e2dd2a-image.jpg',
  '/root/.claude/uploads/9f6e2ea9-5438-5564-bb39-64bc754f0143/fc29e885-image.jpg',
  '/root/.claude/uploads/9f6e2ea9-5438-5564-bb39-64bc754f0143/11cf3277-image.jpg',
  '/root/.claude/uploads/9f6e2ea9-5438-5564-bb39-64bc754f0143/2da6b684-image.jpg',
]
const LISTE = { type: 'object', properties: { filme: { type: 'array', items: { type: 'object', properties: { titel: { type: 'string' }, jahr: { type: 'number' }, reihe: { type: 'string' }, sicher: { type: 'boolean' }, hinweis: { type: 'string' } }, required: ['titel', 'sicher'] } }, anzahl_kacheln: { type: 'number' } }, required: ['filme', 'anzahl_kacheln'] }
phase('Lesen')
const teile = await parallel(BILDER.map((b, i) => () => agent(
`Das Bild ${b} ist ein Screenshot aus Xanders Apple-TV-Mediathek „Meine Filme ${i + 1}/4“ (PRIVAT: nur lokal ansehen, nirgends hochladen, nicht kopieren außer in ${S}/mv-privat/). Raster mit 8 Spalten, Filmplakate. Erfasse JEDES Plakat (Reihe für Reihe, links nach rechts) als Film: deutscher Apple-TV-Titel so, wie er im deutschen Store heißt (z. B. „Die nackte Kanone 33⅓“, „Harry Potter und der Gefangene von Askaban“), Erscheinungsjahr, Reihe (z. B. „Harry Potter“, „Jurassic Park“), sicher=true nur wenn eindeutig lesbar/erkennbar. Plakate sind klein: vergrößere Ausschnitte (z. B. Playwright/Chromium: Bild in Canvas laden, Kachel 3–4× hochskaliert als PNG nach ${S}/mv-privat/zoom-${i + 1}/ speichern und mit Read ansehen). Bei Remakes/Neuauflagen genau unterscheiden (z. B. RoboCop 1987 vs 2014, Die nackte Kanone 1988 vs 2025, Ghostbusters 2016 „Answer the Call“, Grinch 2000 vs 2018, Dumm und Dümmer vs Dumm und Dümmehr). anzahl_kacheln = Zahl der Plakate im Bild (oben rechts steht die erwartete Filmzahl als Kontrolle).`,
  { label: 'lesen:bild' + (i + 1), phase: 'Lesen', schema: LISTE })))
const roh = teile.filter(Boolean)
log(`gelesen: ${roh.map(t => t.filme.length).join(' + ')} Filme`)
phase('Zusammenführen')
const zus = await agent(
`Zusammenführen von Xanders Filmsammlung (PRIVAT: Liste nur nach ${S}/mv-privat/, NIE in Repo-Dateien, nie ins Netz).
Gelesene Listen (4 Screenshots): ${JSON.stringify(roh)}
Xander ergänzt: „Die Police-Academy-Reihe ist jetzt komplett (alle 7). Neu gekauft: Minions – Auf der Suche nach dem Mini-Boss; Die zauberhaften Schwestern (Original 1998). ‚Ich glaub, ich steh im Wald‘ und RoboCop müssten schon drin sein.“ (Zauberhafte Schwestern Teil 2 kommt laut ihm wahrscheinlich im Adventskalender für 4,99 €.)
AUFGABEN:
1) Gesamtliste ohne Dubletten, mit Ergänzungen → ${S}/mv-privat/besitz.json ([{titel,jahr,reihe}]) und ${S}/mv-privat/besitz-link.txt: genau der Import-Link https://xanderfoxy.github.io/Synquenzer/mein-vorteil/#besitz=<Titel 1|Titel 2 (Jahr)|…> im Format, das die Seite erwartet (lies dazu in ${S}/arbeit/mv/mein-vorteil/filme.js bzw. index.html den #besitz=-Import: Trenner, Jahr-Schreibweise, URL-Kodierung). Prüfe mit node, dass der Link von der echten Parser-Funktion der Seite fehlerfrei gelesen wird und alle Titel ergibt.
2) LÜCKEN: Für jede Reihe/Franchise in der Sammlung: welche Kinofilme fehlen (deutsche Titel + Jahr)? Z. B. Jurassic Park/World, John Wick, Mad Max, Fantastische Tierwesen, Beverly Hills Cop, Zurück in die Zukunft, Karate Kid, Top Gun, Ice Age, Spider-Man (Holland), Venom, Sonic, Pitch Perfect, Bill & Ted, Die nackte Kanone, Godzilla/MonsterVerse, Star Trek (auch die Kinofilme I–X), Star Wars, Men in Black, Terminator, Transformers, Addams Family, Garfield, Schlümpfe, Minions/Ich – Einfach unverbesserlich, Zauberhafte Schwestern usw. Gleiche mit der Most-Wanted-Liste ab (${S}/arbeit/mv/vorteile/filme.json Abschnitt mostWanted). Ergebnis nach ${S}/mv-privat/luecken.json: [{reihe, hat:[…], fehlt:[{titel,jahr}]}] und eine kurze Top-Liste (max. 15) der wichtigsten fehlenden Filme.
3) RADAR: In ${S}/arbeit/mv/vorteile/filme.json im Abschnitt „reihen“ (Format dort ansehen) die Reihen ergänzen, die für die Lückenanzeige nötig sind (nur Reihen-Definitionen mit allen Teilen – KEINE Besitzangaben, nichts Privates; das ist öffentlich). Vorher Sicherung nach ${S}/.sicherung/filme-vor-reihen.json. Tests danach: cd ${S}/arbeit/mv/vorteile && node --test scan/test/*.test.mjs und cd ${S}/arbeit/mv/mein-vorteil && node --test test/*.test.mjs (Zählungen in Tests nur anpassen, wenn sie die Reihenzahl prüfen, und das nennen).
Rückgabe: Filmzahl gesamt, Liste unsicherer Titel, Top-Lücken (Text), geänderte Repo-Dateien, Testergebnis.`,
  { label: 'zusammenführen', phase: 'Zusammenführen' })
phase('Prüfen')
const pruef = await agent(
`Gegenprüfung der Filmsammlung (PRIVAT, nur lokal). Bilder: ${BILDER.join(', ')}. Ergebnis des Zusammenführens: ${String(zus).slice(0, 6000)}
Dateien: ${S}/mv-privat/besitz.json, besitz-link.txt, luecken.json; geändert: ${S}/arbeit/mv/vorteile/filme.json (Reihen).
1) Zähle die Plakate je Bild selbst und vergleiche mit besitz.json (fehlt eins, doppelt, falsch erkannt?). Besonders die als unsicher markierten Titel mit vergrößerten Ausschnitten prüfen. Fehler in besitz.json und besitz-link.txt direkt beheben (Link neu erzeugen, mit dem Parser der Seite testen).
2) Lücken: Stimmen „fehlt“-Einträge (wirklich nicht in der Sammlung? gibt es den Film wirklich, deutscher Titel/Jahr richtig)? Falsches korrigieren.
3) filme.json-Reihen: Format gültig, Teile vollständig und richtig, nichts Privates (keine Besitzangaben), Tests grün (beide node --test Läufe).
Rückgabe: was korrigiert wurde, endgültige Filmzahl, Top-Lücken (max. 15, je „Titel (Jahr)“), Testergebnis.`,
  { label: 'gegenprüfung', phase: 'Prüfen' })
return { zus, pruef }