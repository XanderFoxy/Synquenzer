import json, os, sys, urllib.parse
B = os.path.dirname(os.path.abspath(__file__))
ZIEL = os.path.join(os.path.dirname(B), 'daten', 'macgyver-kombinator.json')
kniffe = []
for t in ['teil1', 'teil2', 'teil3', 'teil4']:
    kniffe += json.load(open(os.path.join(B, t + '.json')))
verz = json.load(open(os.path.join(B, 'verzeichnis.json')))
komb = json.load(open(os.path.join(B, 'kombinator.json')))
FELDER = ['id','rubrik','titel','ziel','ueblicher_weg','kniff','schritte','warum','kosten','zeit','kaufen','grenzen','gefahr','sicherheitshinweis','mythos','bild','quellen','beleg','beste_wahl']
fehler = []
ids = set()
for k in kniffe:
    if k['id'] in ids: fehler.append('doppelt ' + k['id'])
    ids.add(k['id'])
    for f in FELDER:
        if f not in k: fehler.append(k['id'] + ' fehlt ' + f)
    neu = []
    for e in k.get('kaufen', []):
        q = e.pop('suche', None)
        if q and 'link' not in e:
            e['link'] = 'https://duckduckgo.com/?q=' + urllib.parse.quote_plus(q)
        neu.append({'was': e['was'], 'wo': e['wo'], 'link': e['link']})
    k['kaufen'] = neu
    if k['gefahr'] not in ('keine','gering','mittel','hoch'): fehler.append(k['id'] + ' gefahr')
    if k['beleg'] not in ('studie','fachquelle','ratgeber','aus_wissen'): fehler.append(k['id'] + ' beleg')
    if k['beleg'] != 'aus_wissen' and not k['quellen']: fehler.append(k['id'] + ' beleg ohne quelle')
    for q in k['quellen']:
        if not q['url'].startswith('https://'): fehler.append(k['id'] + ' url ' + q['url'])
    k2 = {f: k[f] for f in FELDER}
    kniffe[kniffe.index(k)] = k2
for p in verz['prinzipien']:
    for i in p['kniff_ids']:
        if i not in ids: fehler.append('prinzip ' + p['id'] + ' -> ' + i)
for e in verz['ersatz']:
    if e['kniff_id'] and e['kniff_id'] not in ids: fehler.append('ersatz ' + e['id'])
for w in verz['werkzeug']:
    if w['kniff_id'] and w['kniff_id'] not in ids: fehler.append('werkzeug ' + w['id'])
for i, c in enumerate(komb):
    if c['kniff_id'] and c['kniff_id'] not in ids: fehler.append('kombi %d -> %s' % (i, c['kniff_id']))
    if set(c) != {'habe','ergibt','kurz','kniff_id'}: fehler.append('kombi %d felder' % i)
zutaten = sorted({z for c in komb for z in c['habe']}, key=lambda s: s.lower())
out = {
  'bereich': 'MacGyver-Küche und -Alltag: aus dem, was da ist',
  'stand': '2026-11-29',
  'hinweis': 'Eigene Texte und Mengen, keine abgeschriebenen Rezepte. Preise: Richtwerte Discounter Deutschland Nov 2026 ohne Energie, null = keine verlässliche Zahl. beleg: studie | fachquelle | ratgeber | aus_wissen (Allgemeinwissen, ohne eigene Quelle). gefahr: keine | gering | mittel | hoch. bild: Schlüssel für ein selbst gezeichnetes SVG-Motiv.',
  'kniffe': kniffe,
  'verzeichnis': verz,
  'kombinator': komb,
  'zutaten': zutaten,
}
if fehler:
    print('FEHLER:', *fehler, sep='\n  '); sys.exit(1)
os.makedirs(os.path.dirname(ZIEL), exist_ok=True)
json.dump(out, open(ZIEL, 'w'), ensure_ascii=False, indent=1)
print('ok', ZIEL, 'kniffe', len(kniffe), 'kombinator', len(komb), 'zutaten', len(zutaten), 'prinzipien', len(verz['prinzipien']), 'ersatz', len(verz['ersatz']), 'werkzeug', len(verz['werkzeug']), 'bytes', os.path.getsize(ZIEL))
