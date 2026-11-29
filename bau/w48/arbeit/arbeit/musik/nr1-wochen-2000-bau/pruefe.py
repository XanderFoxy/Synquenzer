import json,datetime
D=datetime.date.fromisoformat
P='/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/daten/nr1-wochen-2000-2026.json'
d=json.load(open(P,encoding='utf-8'))
W=d['wochen']; fehler=[]
for w in W:
    for k,t in (('woche_ab',str),('titel',str),('interpret',str),('erste_woche_auf_1',bool),('wieder_auf_1',bool),('quelle',str)):
        if not isinstance(w.get(k),t) or (t is str and not w[k]): fehler.append(('feld',w['woche_ab'],k))
    dt=D(w['woche_ab']); soll=0 if dt<=D('2005-10-31') else 4
    if dt.weekday()!=soll: fehler.append(('Wochentag',w['woche_ab']))
    if not w['quelle'].startswith('https://') or str(dt.year) not in w['quelle']: fehler.append(('quelle',w['woche_ab']))
    if w.get('quelle_woche') and not w['quelle_woche'].startswith('https://www.offiziellecharts.de/charts/single/'): fehler.append(('qw',w['woche_ab']))
    if w['erste_woche_auf_1'] and w['wieder_auf_1']: fehler.append(('beides',w['woche_ab']))
    if any(c in w['titel']+w['interpret'] for c in '[]{}<>|='): fehler.append(('Zeichen',w['woche_ab']))
ds=[D(w['woche_ab']) for w in W]
assert ds==sorted(ds), 'Datumsfolge nicht aufsteigend'
lu=[(a,b) for a,b in zip(ds,ds[1:]) if (b-a).days!=7 and not (a==D('2005-10-31') and b==D('2005-11-04'))]
print('Wochen',len(W),ds[0],ds[-1],'Lücken',len(lu),'doppelt',len(ds)-len(set(ds)))
seen=set(); prev=None
for w in W:
    k=(w['titel'],w['interpret'])
    if w['erste_woche_auf_1']!=(k not in seen) and k!=('Maschen-Draht-Zaun','Stefan Raab & Truck Stop'): fehler.append(('erste',w['woche_ab']))
    if w['wieder_auf_1']!=(k in seen and prev!=k): fehler.append(('wieder',w['woche_ab']))
    if w.get('keine_neue_ausgabe') and prev not in (k,None): fehler.append(('keine_ausgabe aber Wechsel',w['woche_ab']))
    seen.add(k); prev=k
for j in d['jahre']:
    n=sum(1 for w in W if w['woche_ab'][:4]==str(j['jahr']))
    if n!=j['wochen']: fehler.append(('jahr',j['jahr']))
    jn=j['jahres_nr1']
    if j['jahr']<2026:
        assert jn and jn['quelle'].endswith(str(j['jahr'])) and (jn['titel'],jn['interpret']) in seen, j['jahr']
    else: assert jn is None
print('Jahre',len(d['jahre']),'Fehler',fehler)
print('Wochen je Jahr',[j['wochen'] for j in d['jahre']])
print('letzte 3',W[-3:])
