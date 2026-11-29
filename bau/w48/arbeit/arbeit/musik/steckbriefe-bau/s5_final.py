import json, os, re, collections
# s5_final.py -> ../daten/kuenstler-bis-1979.json (Kopf, Hinweise, Zahlen; interne Felder -> belege)
HIER = os.path.dirname(os.path.abspath(__file__)); os.chdir(HIER)
R = json.load(open('steckbriefe_roh.json'))
out = []
for e in R:
    e = dict(e)
    belege = {}
    if e.get('_herkunft_quelle'): belege['herkunft'] = {'de': 'de-Wiki (Personendaten bzw. Infobox Band)', 'en': 'en-Wiki (Infobox: birth_place/origin)'}[e['_herkunft_quelle']]
    if e.get('_aktiv_quelle'): belege['aktiv_seit'] = e['_aktiv_quelle']
    if e.get('_stil_quelle'): belege['stil'] = e['_stil_quelle']
    if e.get('_hand'): belege['hand'] = e['_hand']
    luecken = e.get('_luecken') or []
    for k in list(e):
        if k.startswith('_'): e.pop(k)
    if belege: e['belege'] = belege
    if luecken: e['nicht_belegt'] = luecken
    out.append(e)
ids = collections.Counter(e['id'] for e in out)
assert all(v == 1 for v in ids.values()), [k for k, v in ids.items() if v > 1]
z = collections.Counter(e['art'] for e in out)
doc = {
    'bereich': 'Steckbriefe der Interpreten im Hit-Archiv, deren erster Archiv-Titel bis 1979 liegt (aus charts-1960er-1970er.json und charts-andere.json; Kollaborationen aufgeteilt, Schreibvarianten zusammengelegt).',
    'stand': 'Nov 2026',
    'hinweise': [
        'Quellen: Wikitext der Artikel in der deutschen und englischen Wikipedia (Einleitung, Infobox, Personendaten, Charttabellen der Diskografie), die Nummer-eins-Listen 1954–1979 (nr1-wochen-1950-1979.json) und die Hit-Archiv-Dateien. Discogs und offizielle Seiten waren aus der Recherche-Umgebung nicht erreichbar.',
        'erster_hit_de = frühester belegter Eintrag in den deutschen Single-Charts. Reihenfolge der Belege: Charttabelle im de-Wiki-Artikel bzw. der Diskografie-Unterseite, deutsche Nummer-eins-Liste, Chart-Tabelle im en-Wiki-Liedartikel, Hit-Archiv. Steht im Feld „beleg“ „frühere Einträge nicht ausgeschlossen“, gab es keine vollständige Charttabelle.',
        'datum_einstieg ist durchweg null: Einstiegsdaten nennt Wikipedia für diese Jahre nicht, die Seite der offiziellen Charts war nicht erreichbar. Wo das Lied Nummer 1 war, steht stattdessen datum_platz_1 (erste Ausgabe auf Platz 1; vor 1971 Monats- bzw. Halbmonatslisten).',
        'aktiv_seit: Gründungsjahr (Band) bzw. Karrierebeginn laut Infobox; vorher.jahre_bis_erster_hit = Abstand zum ersten deutschen Hit. vorher.erste_veroeffentlichung = früheste in der de-Diskografie aufgeführte Single – frühere Aufnahmen sind möglich.',
        'durchbruch: eigener Satz aus den belegten Chartdaten (erster Top-10-Hit in Deutschland bzw. bei reinen US-Erfolgen der US-Hit).',
        'video: offizieller Link nur, wenn der Wikipedia-Artikel zum Lied ihn nennt; sonst ein YouTube-Suchlink.',
        'sicherheit „geprüft“ = Angaben aus den genannten Quellen; „aus_wissen“ = einzelne Felder von Hand ergänzt (siehe belege.hand) – bitte als unsicher behandeln. nicht_belegt listet Felder, die sich nicht belegen ließen.',
        'Keine Songtexte, keine kopierten Biografien; Herkunft und Geburtsdaten sind Fakten aus den Quellen, die Sätze sind eigene Formulierungen.',
    ],
    'zahlen': {'kuenstler': len(out), 'je_art': dict(z), 'geprueft': sum(1 for e in out if e['sicherheit'] == 'geprüft'),
               'aus_wissen': sum(1 for e in out if e['sicherheit'] == 'aus_wissen'),
               'mit_erstem_hit_de': sum(1 for e in out if e.get('erster_hit_de')),
               'mit_offiziellem_video': sum(1 for e in out if (e.get('video') or {}).get('offiziell_url'))},
    'kuenstler': out,
}
json.dump(doc, open('../daten/kuenstler-bis-1979.json', 'w'), ensure_ascii=False, indent=1)
json.load(open('../daten/kuenstler-bis-1979.json'))
print(json.dumps(doc['zahlen'], ensure_ascii=False))
