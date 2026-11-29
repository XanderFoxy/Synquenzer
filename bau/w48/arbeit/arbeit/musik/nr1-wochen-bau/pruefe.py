import json, datetime, sys, collections
# pruefe.py: Struktur- und Datumsprüfung der Ausgabe
F = '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/daten/nr1-wochen-1950-1979.json'
d = json.load(open(F, encoding='utf-8'))
D = datetime.date.fromisoformat; T = datetime.timedelta
fehler = []
for k in ['geschichte', 'vorlage_archiv_link', 'de', 'de_luecken', 'us', 'uk', 'zahlen', 'hinweise']:
    if k not in d: fehler.append('fehlt ' + k)
for g in d['geschichte']:
    if set(g) != {'jahr', 'satz', 'quelle'} or not g['quelle'].startswith('https://'): fehler.append(('geschichte', g))
def pflicht(x, land):
    for f in ['woche_ab', 'titel', 'interpret', 'erste_woche_auf_1', 'quelle']:
        if f not in x or (x[f] in ('', None) and f != 'erste_woche_auf_1'): fehler.append((land, x.get('woche_ab'), 'Feld', f))
    if x.get('erste_woche_auf_1') not in (True, False, None): fehler.append((land, x['woche_ab'], 'bool'))
# DE: lückenlos von bis zu bis, Lücken nur wie dokumentiert
de = d['de']; luecken = {(l['von'], l['bis']) for l in d['de_luecken']}
for x in de: pflicht(x, 'de')
c = collections.Counter(x['woche_ab'] for x in de)
fehler += [('de doppelt', k) for k, v in c.items() if v > 1]
if de[0]['woche_ab'] != '1954-03-01': fehler.append('de Start')
gef = set()
for a, b in zip(de, de[1:]):
    soll = D(a['bis']) + T(1)
    if D(b['woche_ab']) != soll:
        l = (soll.isoformat(), (D(b['woche_ab']) - T(1)).isoformat())
        if l in luecken: gef.add(l)
        else: fehler.append(('de Lücke', l))
    if D(b['woche_ab']) <= D(a['woche_ab']): fehler.append(('de Reihenfolge', b['woche_ab']))
if gef != luecken: fehler.append(('de dokumentierte Lücken passen nicht', gef, luecken))
for x in de:
    if x['rhythmus'] == 'wöchentlich' and (D(x['woche_ab']).weekday() != 0 or (D(x['bis']) - D(x['woche_ab'])).days != 6): fehler.append(('de Woche', x['woche_ab']))
if D(de[-1]['woche_ab']).year != 1979: fehler.append('de Ende')
# US/UK: 7-Tage-Folge, keine Doppelten
def folge(lst, land, ausnahmen):
    for x in lst: pflicht(x, land)
    c = collections.Counter(x['woche_ab'] for x in lst)
    fehler.extend((land + ' doppelt', k) for k, v in c.items() if v > 1)
    for a, b in zip(lst, lst[1:]):
        t = (D(b['woche_ab']) - D(a['woche_ab'])).days
        if t != 7 and (a['woche_ab'], b['woche_ab']) not in ausnahmen: fehler.append((land + ' Abstand', a['woche_ab'], b['woche_ab'], t))
folge(d['us'], 'us', {('1957-04-27', '1957-04-29')})
folge(d['uk'], 'uk', set())
if d['us'][0]['woche_ab'][:4] != '1950' or d['us'][-1]['woche_ab'][:4] != '1959': fehler.append('us Bereich')
if d['uk'][0]['woche_ab'] != '1952-11-14' or d['uk'][-1]['woche_ab'][:4] != '1959': fehler.append('uk Bereich')
# Wechsel der Listen
if not any(x['woche_ab'] == '1958-08-04' and x['liste'] == 'Billboard Hot 100' for x in d['us']): fehler.append('Hot-100-Start')
if not any(x['woche_ab'] == '1977-08-29' and x['liste'] == 'Media Control' for x in de): fehler.append('MC-Start')
print('Fehler', len(fehler))
for f in fehler[:40]: print(' ', f)
z = d['zahlen']; print(json.dumps(z, ensure_ascii=False))
sys.exit(1 if fehler else 0)
