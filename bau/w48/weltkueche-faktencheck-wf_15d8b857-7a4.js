export const meta = {
  name: 'weltkueche-faktencheck',
  description: 'Alle Weltküche-Gerichte je Region gegen Quellen prüfen und Fehler direkt beheben',
  phases: [{ title: 'Prüfen', detail: 'eine Region je Agent' }],
}
const S = '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad'
const REG = ['afrika','amerika_nord_karibik','asien_ost_suedost','asien_sued_zentral','europa_nord_ost','europa_west_sued','nahost_nordafrika','suedamerika_ozeanien']
const SCHEMA = { type: 'object', properties: { geprueft: { type: 'number' }, korrigiert: { type: 'number' }, entfernt_unbelegt: { type: 'number' }, beispiele: { type: 'array', items: { type: 'string' } }, json_ok: { type: 'boolean' } }, required: ['geprueft', 'korrigiert', 'json_ok'] }
phase('Prüfen')
const res = await parallel(REG.map(r => () => agent(
`FAKTENCHECK Weltküche, Region-Datei ${S}/arbeit/weltkueche/daten/${r}.json (Format: {region, laender:[{land, gerichte:[{name, herkunft, urrezept, heute, echt_tipps, beruehmte_versionen, quellen, ...}]}]}).
Eine Stichprobe fand 5 Fehler in 39 Gerichten (falsche Jahreszahlen, falsche Personen, veralteter Status). Prüfe JETZT JEDES Gericht dieser Datei: Jahreszahlen, Personen, Orte, Restaurant-/Erfinder-Angaben, UNESCO-Status, „erstmals erwähnt“-Angaben – mit WebSearch/WebFetch (Wikipedia de/en, Fachquellen). 
Regeln: Falsches korrigieren. Nicht Belegbares entweder als „angeblich“/„der Überlieferung nach“ kennzeichnen oder streichen – nie erfinden. Eigene Worte, keine Abschrift. Rezepte (zutaten, schritte) nicht anfassen, außer offensichtlich falsch. Quellen-URL ergänzen, wenn du eine bessere findest. Format, Schlüssel und Reihenfolge unverändert lassen; schreiben mit json.dump(ensure_ascii=False, indent=1) – vorher Sicherung nach ${S}/.sicherung/weltkueche-fc/${r}.json. Wenn ein Bauskript ${S}/arbeit/weltkueche/_bau_*/ denselben Text enthält, dort ebenso ändern. Nur diese eine Datei (und ggf. ihr Bauskript) ändern, sonst nichts. Am Ende JSON mit python3 laden (json_ok).
Rückgabe: Anzahl geprüft/korrigiert/gestrichen und bis zu 6 Beispiele „Gericht: alt → neu“.`,
  { label: 'faktencheck:' + r, phase: 'Prüfen', schema: SCHEMA })))
return res.map((x, i) => ({ region: REG[i], ...(x || { fehlgeschlagen: true }) }))