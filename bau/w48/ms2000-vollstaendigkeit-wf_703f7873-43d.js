export const meta = {
  name: 'ms2000-vollstaendigkeit',
  description: 'MS 2000 (microKORG-Engine) gegen die Spezifikation MK1–MK13 prüfen: was fehlt oder ist halb fertig',
  phases: [{ title: 'Prüfen', detail: 'je Paketgruppe ein Prüfer' }, { title: 'Bewerten', detail: 'Lücken zusammenführen und gewichten' }],
}
const S = '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad'
const GRUPPEN = [
  { k: 'MK1-MK3', t: 'MK1 (Klangkern, Bedienfeld wie das Original, Räder, Leistungs-Probe), MK2 (alle Oszillator-Arten, PATCH 1–4), MK3 (zwei Timbres, Split, Stimmung)' },
  { k: 'MK4-MK6', t: 'MK4 (Mod-FX, Delay, EQ), MK5 (Step-Arpeggiator), MK6 (Mod-Sequenzer 3×16, Bewegung aufnehmen)' },
  { k: 'MK7-MK8-MK10', t: 'MK7 (Vocoder 16 Bänder, Eingänge), MK8 (Werksklänge in acht Genre-Bänken, 64 Werksklänge laut H-3), MK10 (Speicherwellen: Aufnahme in der App und Einbau, Teil D Aufnahme-Anleitung)' },
  { k: 'MK11-MK13-TeilFG', t: 'MK11–MK13 (Filter 2, Routing, Verzerrer, HK 3, Formant, 8 Stimmen) sowie Teil F (Fach-Prüfung, ● blockierend), Teil G (Pflichten für andere Pakete, z. B. H-9 Regler im App-Mod-System, Klangschule-Locks), Teil H Entscheidungen H-1…H-15' },
]
const LUECKEN = { type: 'object', properties: { luecken: { type: 'array', items: { type: 'object', properties: { paket: { type: 'string' }, punkt: { type: 'string' }, was_fehlt: { type: 'string' }, beleg: { type: 'string' }, schwere: { type: 'string', enum: ['blockierend', 'wichtig', 'klein'] }, sichtbar_anders: { type: 'boolean' }, aufwand: { type: 'string' } }, required: ['paket', 'was_fehlt', 'beleg', 'schwere', 'sichtbar_anders'] } }, fertig: { type: 'array', items: { type: 'string' } } }, required: ['luecken', 'fertig'] }
phase('Prüfen')
const funde = await parallel(GRUPPEN.map(g => () => agent(
`VOLLSTÄNDIGKEITSPRÜFUNG (nur lesen und testen, NICHTS im Arbeitsordner ändern): Synquenzer 4.96.1, Engine „MS 2000“ (Nachbau des microKORG/MS2000). Xander sagt: „Mit dem microKORG, das ist doch auch noch nicht fertig.“ Finde heraus, was genau gegenüber der Spezifikation fehlt oder nur halb gebaut ist.
Spezifikation: ${S}/n3.md – lies Teil B (Bauweise) und in Teil C deine Pakete: ${g.t}. Dazu Teil E (Reihenfolge/Budgets) und Teil H (Entscheidungen) soweit sie deine Pakete betreffen. MK9 (Import .syx) ist laut H-7 bewusst zurückgestellt – nicht als Lücke zählen.
App: ${S}/arbeit/synq/index.html (7,4 MB, gezielt mit grep/python suchen; NICHT ändern). Für Browser-Tests eine Kopie nach ${S}/audit-mk/${g.k}/ legen und dort mit Playwright (Chromium vorinstalliert, eigener Port 98xx) prüfen; Touch 428×926 und quer 926×428. Änderungsverlauf: ${S}/arbeit/synq/CHANGES-V3.md (dort stehen frühere „offene Punkte“).
Für JEDEN Umfangspunkt und jedes Abnahme-Kriterium (MKx-01 …) deiner Pakete: vorhanden und funktioniert? Beleg (Code-Stelle oder Testergebnis). Lücken mit Schwere (blockierend = Abnahme ● verfehlt oder Funktion fehlt; wichtig = Funktion halb; klein = Feinschliff), ob die Behebung sichtbar etwas am Aussehen ändern würde (sichtbar_anders), grober Aufwand. In „fertig“ kurz die erfüllten Punkte auflisten.`,
  { label: 'prüfen:' + g.k, phase: 'Prüfen', schema: LUECKEN })))
phase('Bewerten')
const alle = funde.filter(Boolean)
const bericht = await agent(
`Führe die Lücken-Funde zur MS-2000-Engine zusammen (Synquenzer 4.96.1, Spezifikation ${S}/n3.md). Funde: ${JSON.stringify(alle).slice(0, 60000)}
Prüfe die 10 schwersten Funde selbst kurz nach (grep in ${S}/arbeit/synq/index.html, NICHT ändern) und verwirf falsche. Schreibe ${S}/audit-mk/LUECKEN.md: (1) Kurzfassung in 5 Zeilen für Xander (einfaches Deutsch, keine Gerätenamen außer „MS 2000“), (2) Bauliste nach Wichtigkeit, jeweils Paket, Punkt, was fehlt, Aufwand, ob sichtbar anders (dann „erst fragen“), (3) was vollständig ist.
Rückgabe: die Kurzfassung und die Bauliste (max. 15 Punkte) als Text.`,
  { label: 'bewerten', phase: 'Bewerten' })
return { bericht, roh: alle }