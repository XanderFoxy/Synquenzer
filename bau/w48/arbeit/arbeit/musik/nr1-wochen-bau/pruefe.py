import json,datetime,unicodedata,re
D=datetime.date.fromisoformat
d=json.load(open('/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/daten/nr1-wochen-1980-1999.json'))
W=d['wochen']; fehler=[]
for w in W:
    for k,t in (('woche_ab',str),('titel',str),('interpret',str),('erste_woche_auf_1',bool),('wieder_auf_1',bool),('quelle',str)):
        if not isinstance(w.get(k),t) or (t is str and not w[k]): fehler.append(('feld',w['woche_ab'],k))
    if D(w['woche_ab']).weekday()!=0: fehler.append(('kein Montag',w['woche_ab']))
    if not w['quelle'].startswith('https://'): fehler.append(('quelle',w['woche_ab']))
    if w['erste_woche_auf_1'] and w['wieder_auf_1']: fehler.append(('beides',w['woche_ab']))
ds=[D(w['woche_ab']) for w in W]
assert ds==sorted(ds)
lu=[(a,b) for a,b in zip(ds,ds[1:]) if (b-a).days!=7]
print('Wochen',len(W),ds[0],ds[-1],'Lücken',len(lu),'doppelt',len(ds)-len(set(ds)))
# Rueckkehr/erste Logik
seen=set(); prev=None
for w in W:
    k=(w['titel'],w['interpret'])
    if w['erste_woche_auf_1']!=(k not in seen) and k!=('Maybe','Thom Pace'): fehler.append(('erste',w['woche_ab']))
    if w['wieder_auf_1']!=(k in seen and prev!=k): fehler.append(('wieder',w['woche_ab']))
    if w.get('keine_neue_ausgabe') and prev!=k: fehler.append(('keine_ausgabe aber Wechsel',w['woche_ab']))
    seen.add(k); prev=k
# Jahre
for j in d['jahre']:
    n=sum(1 for w in W if w['woche_ab'][:4]==str(j['jahr']))
    if n!=j['wochen']: fehler.append(('jahr',j['jahr']))
    assert j['jahres_nr1']['quelle'].endswith(str(j['jahr']))
print('Jahre',len(d['jahre']),'Fehler',fehler)
print(d['zusammenfassung'])
print('Wochen je Jahr',[j['wochen'] for j in d['jahre']])
