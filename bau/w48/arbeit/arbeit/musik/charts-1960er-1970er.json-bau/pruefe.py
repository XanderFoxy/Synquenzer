import json, re, sys, os
# pruefe.py : Strukturprüfung der Ausgabedatei
p = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'daten', 'charts-1960er-1970er.json')
d = json.load(open(p)); fehler = []
for k in ['bereich', 'stand', 'lieder']: assert k in d, k
ids = set()
for e in d['lieder']:
    f = lambda m: fehler.append(f"{e.get('id')} {e.get('titel')}: {m}")
    if e['id'] in ids: f('doppelte id')
    ids.add(e['id'])
    for k in ['titel', 'interpret', 'jahr', 'chart', 'erstveroeffentlichung', 'original_album', 'kaufen', 'video', 'hintergrund', 'quellen', 'sicherheit']:
        if k not in e: f('fehlt ' + k)
    if not (isinstance(e['jahr'], int) and 1960 <= e['jahr'] <= 1979): f('jahr')
    c = e['chart']
    if c.get('land') not in ('DE', 'US') or not all(k in c for k in ('land', 'platz', 'wochen')): f('chart')
    if c.get('platz') is not None and not (isinstance(c['platz'], int) and 1 <= c['platz'] <= 100): f('chart.platz ' + str(c.get('platz')))
    if c.get('wochen') is not None and not (isinstance(c['wochen'], int) and 0 < c['wochen'] < 120): f('chart.wochen ' + str(c.get('wochen')))
    ev = e['erstveroeffentlichung']
    if ev.get('art') not in ('Single', 'Album', 'EP') or not ev.get('titel') or 'label' not in ev or 'jahr' not in ev: f('erstveroeffentlichung ' + str(ev))
    if ev.get('jahr') is not None and not (1920 <= ev['jahr'] <= 1979): f('ev.jahr ' + str(ev['jahr']))
    if ev.get('jahr') and ev['jahr'] > e['jahr']: f('Erscheinen nach Chartjahr')
    if ev.get('label') and ('&nbsp;' in ev['label'] or '{{' in ev['label'] or '[[' in ev['label']): f('label unsauber ' + ev['label'])
    oa = e['original_album']
    if oa is not None and (not oa.get('titel') or 'jahr' not in oa): f('original_album')
    if not e['kaufen']: f('kaufen leer')
    for kf in e['kaufen']:
        if kf.get('shop') != 'iTunes/Apple Music' or kf.get('art') not in ('original', 'naechstes_original', 'compilation') or not kf.get('link', '').startswith('https://music.apple.com/de/') or not kf.get('hinweis'): f('kaufen ' + str(kf))
        if '%20%20' in kf['link'] or kf['link'].endswith('%20') or 'term=%20' in kf['link']: f('kaufen link Leerzeichen')
    v = e['video']
    if not (v.get('offiziell_url', '').startswith('https://www.youtube.com/watch?v=') or v.get('suchlink', '').startswith('https://www.youtube.com/results?search_query=')): f('video')
    h = e['hintergrund']
    if not h or len(re.findall(r'[.!?](?:\s|$)', h)) > 4 or len(h) > 480: f('hintergrund Länge ' + str(len(h)))
    if not e['quellen'] or not all(q.startswith('https://') and 'wikipedia.org' in q for q in e['quellen']): f('quellen')
    if e['sicherheit'] not in ('geprüft', 'aus_wissen'): f('sicherheit')
    for feld in ('titel', 'interpret', 'hintergrund'):
        if re.search(r'\[\[|\]\]|\{\{|\}\}|&nbsp;|<ref|\'\'|\||\{|\}|<|>', e[feld]): f('Wiki-Reste in ' + feld)
print('Lieder', len(d['lieder']), 'Fehler', len(fehler))
for x in fehler[:60]: print(' ', x)
from collections import Counter
print(Counter(e['sicherheit'] for e in d['lieder']), Counter(e['auswahl'] for e in d['lieder']), Counter(e['erstveroeffentlichung']['art'] for e in d['lieder']))
print('offizielle Videos', sum(1 for e in d['lieder'] if 'offiziell_url' in e['video']), 'mit Album', sum(1 for e in d['lieder'] if e['original_album']), 'Vorlage', sum(1 for e in d['lieder'] if e.get('vorlage')))
