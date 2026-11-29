import json,sys,re,collections
p=sys.argv[1]; d=json.load(open(p))
assert set(['bereich','stand','lieder'])<=set(d), 'Kopf fehlt'
F=[]; ids=set(); keys=collections.Counter()
for x in d['lieder']:
    for k in ['titel','interpret','jahr','chart','erstveroeffentlichung','kaufen','video','hintergrund','quellen','sicherheit']:
        if k not in x or x[k] in (None,'',[]): F.append((x.get('id'),'fehlt '+k))
    if 'original_album' not in x: F.append((x['id'],'original_album-Schlüssel fehlt'))
    if x['id'] in ids: F.append((x['id'],'doppelte id'))
    ids.add(x['id']); keys[(x['titel'].lower(),x['interpret'].lower())]+=1
    c=x['chart']; 
    for k in ['land','platz','wochen']:
        if k not in c: F.append((x['id'],'chart.'+k))
    e=x['erstveroeffentlichung']
    if e.get('art') not in ('Single','Album','EP'): F.append((x['id'],'art '+str(e.get('art'))))
    for k in ['titel','jahr','label']:
        if k not in e: F.append((x['id'],'erst.'+k))
    for k in x['kaufen']:
        if k['art'] not in ('original','naechstes_original','compilation'): F.append((x['id'],'kaufart'))
        if not k['link'].startswith('https://music.apple.com/'): F.append((x['id'],'link'))
    v=x['video']
    if not (v.get('offiziell_url') or v.get('suchlink')): F.append((x['id'],'video'))
    if x['sicherheit'] not in ('geprüft','aus_wissen'): F.append((x['id'],'sicherheit'))
    if len(x['hintergrund'])>420: F.append((x['id'],'hintergrund zu lang'))
    if re.search(r'\[\[|\{\{|<ref|\]\]',json.dumps(x,ensure_ascii=False)): F.append((x['id'],'Wiki-Markup'))
dups=[k for k,v in keys.items() if v>1]
print('Lieder',len(d['lieder']),'Fehler',len(F),'Doppelte',dups)
for f in F[:40]: print(f)
