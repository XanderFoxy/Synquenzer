# s6_pruefe.py: kuenstler-ab-2000.json formal prüfen
import json, os, collections
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'daten', 'kuenstler-ab-2000.json')
d = json.load(open(P, encoding='utf-8'))
L = d['interpreten']; fehler = []
for e in L:
    for k in ['name', 'art', 'herkunft', 'aktiv_seit', 'vorher', 'erster_hit_de', 'durchbruch', 'stil', 'video', 'quellen', 'sicherheit']:
        if k not in e: fehler.append((e.get('name'), 'fehlt ' + k))
    eh = e['erster_hit_de']
    for k in ['titel', 'jahr', 'datum_einstieg', 'hoechster_platz']:
        if k not in eh: fehler.append((e['name'], 'erster_hit_de fehlt ' + k))
    if not (e['video'].get('offiziell_url') or e['video'].get('suchlink')): fehler.append((e['name'], 'kein Video-Link'))
    if not e['quellen']: fehler.append((e['name'], 'keine Quelle'))
    if e['sicherheit'] not in ('geprüft', 'aus_wissen'): fehler.append((e['name'], 'sicherheit?'))
    if e['art'] not in ('Solo', 'Band', 'Projekt'): fehler.append((e['name'], 'art?'))
    if len(e['durchbruch']) > 330: fehler.append((e['name'], 'durchbruch lang %d' % len(e['durchbruch'])))
    for u in e['quellen']:
        if not u.startswith('https://'): fehler.append((e['name'], 'url? ' + u))
names = [e['name'] for e in L]
dup = [n for n, c in collections.Counter(names).items() if c > 1]
print('Interpreten', len(L), 'Doppelte', dup, 'Fehler', len(fehler))
for f in fehler[:30]: print(f)
print(d['zahlen'])
print('Art', collections.Counter(e['art'] for e in L))
print('mit offiziellem Video', sum(1 for e in L if e['video']['offiziell_url']), '| ohne Herkunft', [e['name'] for e in L if not e['herkunft']])
print('Größe KB', os.path.getsize(P) // 1024)
