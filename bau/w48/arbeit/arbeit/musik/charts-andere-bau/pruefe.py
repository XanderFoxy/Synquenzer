import json, collections, re, sys
d = json.load(open('/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/daten/charts-andere.json'))
L = d['lieder']; fehler = []
for k in ('bereich', 'stand', 'lieder'): assert k in d, k
assert d['stand'] == 'Nov 2026'
ids = collections.Counter(e['id'] for e in L)
fehler += [f'doppelte id {i}' for i, c in ids.items() if c > 1]
for e in L:
    for k in ('titel', 'interpret', 'jahr', 'chart', 'erstveroeffentlichung', 'original_album', 'kaufen', 'video', 'hintergrund', 'quellen', 'sicherheit'):
        if k not in e: fehler.append(f"{e['id']} fehlt {k}")
    c = e['chart']
    for k in ('land', 'platz', 'wochen'):
        if k not in c: fehler.append(f"{e['id']} chart.{k}")
    E = e['erstveroeffentlichung']
    if E.get('art') not in ('Single', 'Album', 'EP'): fehler.append(f"{e['id']} art {E.get('art')}")
    for k in ('titel', 'jahr', 'label'):
        if k not in E: fehler.append(f"{e['id']} erst.{k}")
    if e['original_album'] is not None and not {'titel', 'jahr'} <= set(e['original_album']): fehler.append(f"{e['id']} album")
    if not e['kaufen']: fehler.append(f"{e['id']} kaufen leer")
    for k in e['kaufen']:
        if k.get('art') not in ('original', 'naechstes_original', 'compilation'): fehler.append(f"{e['id']} kauf-art {k.get('art')}")
        if not str(k.get('link', '')).startswith('https://music.apple.com/'): fehler.append(f"{e['id']} link {k.get('link')}")
        if k.get('shop') != 'iTunes/Apple Music': fehler.append(f"{e['id']} shop")
    v = e['video']
    if not (v.get('offiziell_url') or v.get('suchlink')): fehler.append(f"{e['id']} video")
    if not e['quellen']: fehler.append(f"{e['id']} quellen leer")
    if e['sicherheit'] not in ('geprüft', 'aus_wissen'): fehler.append(f"{e['id']} sicherheit")
    if len(re.findall(r'[.!?](?:\s|$)', e['hintergrund'])) > 4: fehler.append(f"{e['id']} hintergrund lang")
# je Jahr
de = collections.Counter(e['jahr'] for e in L if e['auswahl'].startswith('DE'))
it = collections.Counter(e['jahr'] for e in L if e['auswahl'].startswith('International'))
for j in list(range(1960, 1980)) + list(range(2000, 2027)):
    if de[j] > 10 or de[j] == 0: fehler.append(f'{j}: DE {de[j]}')
    if it[j] != 5: fehler.append(f'{j}: International {it[j]}')
z = collections.Counter(e['sicherheit'] for e in L)
print('Lieder', len(L), dict(z), 'Anteil geprüft %.1f %%' % (100 * z['geprüft'] / len(L)))
print('je Jahrzehnt', d['zahlen']['je_jahrzehnt'])
print('Fehler', len(fehler)); [print(' ', f) for f in fehler[:40]]
sys.exit(1 if fehler else 0)
