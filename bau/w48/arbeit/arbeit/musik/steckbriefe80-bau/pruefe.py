# pruefe.py: Pflichtprüfung kuenstler-1980-1999.json
import json, re, sys, os
p=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','daten','kuenstler-1980-1999.json')
d=json.load(open(p,encoding='utf-8'))
F=['name','art','herkunft','aktiv_seit','vorher','erster_hit_de','durchbruch','stil','video','quellen','sicherheit']
err=[]; names=set()
emoji=re.compile('[\U0001F300-\U0001FAFF☀-➿]')
for x in d['interpreten']:
    n=x['name']
    if n in names: err.append('doppelt '+n)
    names.add(n)
    for f in F:
        if f not in x: err.append(f'{n}: Feld {f} fehlt')
    if x['art'] not in ('Solo','Band','Projekt'): err.append(f'{n}: art {x["art"]}')
    if x['sicherheit'] not in ('geprüft','aus_wissen'): err.append(f'{n}: sicherheit')
    if not isinstance(x['stil'],list) or not x['stil']: err.append(f'{n}: stil leer')
    if x['aktiv_seit'] is not None and not (1940<=x['aktiv_seit']<=1999): err.append(f'{n}: aktiv_seit {x["aktiv_seit"]}')
    v=x['vorher']
    if set(v)!={'schon_vorher_aktiv','frueherer_name','erste_veroeffentlichung','notiz'}: err.append(f'{n}: vorher-Felder')
    eh=x['erster_hit_de']
    if eh:
        if not eh.get('titel') or not isinstance(eh.get('jahr'),int): err.append(f'{n}: erster_hit unvollständig')
        if eh.get('hoechster_platz') is not None and not 1<=eh['hoechster_platz']<=100: err.append(f'{n}: platz {eh["hoechster_platz"]}')
        if eh.get('datum_einstieg') and not re.fullmatch(r'\d{4}-\d{2}-\d{2}',eh['datum_einstieg']): err.append(f'{n}: datum')
        if eh['jahr']>1999: err.append(f'{n}: erster Hit nach 1999?')
    else: err.append(f'{n}: kein erster_hit (Hinweis)')
    if not x['video'].get('suchlink','').startswith('https://www.youtube.com/results?search_query='): err.append(f'{n}: suchlink')
    if x['video'].get('offiziell_url') and not x['video']['offiziell_url'].startswith('https://'): err.append(f'{n}: video-url')
    for q in x['quellen']:
        if not q.startswith('https://'): err.append(f'{n}: quelle {q}')
    if not x['quellen']: err.append(f'{n}: keine quellen')
    t=x['durchbruch']
    if not t.endswith('.') or '\n' in t or len(t)>330: err.append(f'{n}: durchbruch-Form ({len(t)})')
    s=json.dumps(x,ensure_ascii=False)
    if emoji.search(s): err.append(f'{n}: Emoji')
    if 'Xander' in s: err.append(f'{n}: Xander')
print('Interpreten',len(d['interpreten']),'| Zahlen',d['zahlen'])
print('Befunde',len(err)); print('\n'.join(err[:60]))
