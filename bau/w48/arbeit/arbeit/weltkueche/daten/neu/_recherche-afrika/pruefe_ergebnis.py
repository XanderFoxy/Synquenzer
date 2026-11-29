import json, glob, urllib.parse, os
B=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
neu=json.load(open(os.path.join(B,'afrika.json')))
alt=json.load(open(os.path.join(B,'..','afrika.json')))
altl={l['iso2']:l for l in alt['laender']}
alle={}
for f in glob.glob(os.path.join(B,'..','*.json')):
    for l in json.load(open(f))['laender']:
        alle.setdefault(l['iso2'],[]).extend(g['name'] for g in l['gerichte'])
urls=set(); probleme=[]
for l in neu['laender']:
    iso=l['iso2']; namen=[g['name'] for g in altl[iso]['gerichte']]
    r=l['referenz']
    if r['schon_vorhanden'] and r['name_des_gerichts'] not in namen: probleme.append(f'{iso}: Referenz {r["name_des_gerichts"]} nicht im Bestand')
    if r.get('verweis'):
        v=r['verweis']
        if v['gericht'] not in alle.get(v['iso2'],[]): probleme.append(f'{iso}: Verweis-Ziel fehlt {v}')
    for k in l['korrekturen']:
        g=[x for x in altl[iso]['gerichte'] if x['name']==k['gericht']]
        if not g: probleme.append(f'{iso}: Korrektur-Gericht fehlt {k["gericht"]}'); continue
        feld=g[0].get(k['feld'])
        if k['feld']=='quellen': ok=any(q['url']==k['alt'] for q in feld)
        else: ok=k['alt'] in (feld or '')
        if not ok: probleme.append(f'{iso}: Korrektur alt-Text nicht gefunden ({k["feld"]})')
        urls.add(k['quelle'])
    for q in r['quelle']: urls.add(q['url'])
    for g in l['neue_gerichte']:
        for q in g['quellen']: urls.add(q['url'])
        if g['name'] in namen: probleme.append(f'{iso}: neues Gericht schon vorhanden {g["name"]}')
    n=len(namen)+len(l['neue_gerichte'])
    print(iso, l['land'], 'gesamt', n, f"(+{len(l['neue_gerichte'])})", 'REF:', r['name_des_gerichts'], 'vorh' if r['schon_vorhanden'] else ('verweis '+r['verweis']['iso2'] if r.get('verweis') else 'NEU'))
titel={}
for u in urls:
    if 'wikipedia.org/wiki/' in u:
        lang=u.split('//')[1].split('.')[0]; t=urllib.parse.unquote(u.split('/wiki/')[1].split('#')[0])
        titel.setdefault(lang,set()).add(t)
    else: probleme.append('Nicht-Wiki-URL: '+u)
for lang,ts in titel.items():
    open(os.path.join(B,'_recherche-afrika',f'titel_{lang}.txt'),'w').write('\n'.join(sorted(ts)))
print('URLs', len(urls), {k:len(v) for k,v in titel.items()})
for p in probleme: print('PROBLEM', p)
