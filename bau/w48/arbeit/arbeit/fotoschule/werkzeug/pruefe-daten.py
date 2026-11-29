import json,sys,os
d=os.path.dirname(os.path.abspath(__file__))+'/../daten/'
K=json.load(open(d+'kamera-funktionen.json',encoding='utf-8'))
A=json.load(open(d+'aufgaben.json',encoding='utf-8'))
R=json.load(open(d+'ausruestung.json',encoding='utf-8'))
L={l['id'] for l in A['meta']['lektionen']}
f=K['ios']['funktionen']+K['android']['funktionen']
ids=[x['id'] for x in f]; assert len(ids)==len(set(ids)),'doppelte ids'
for x in f:
    assert {'id','name','wozu','wo','modelle','profi_tipp','lektion_id','quellen','pruefen'}<=set(x),x['id']
    assert x['lektion_id'] in L,(x['id'],x['lektion_id'])
    assert all(u.startswith('https://') for u in x['quellen'])
for x in K['apps_kostenlos']['liste']: assert x['quellen'] and all(u.startswith('https://') for u in x['quellen'])
a=A['aufgaben']; assert len(a)==30
for x in a: assert set(x)=={'id','titel','aufgabe','worauf_achten','schwierigkeit','lektion_id'} and x['lektion_id'] in L
h=R['hilfen']; assert len({x['id'] for x in h})==len(h)
for x in h:
    assert 0<=x['preis_eur']['von']<=x['preis_eur']['bis'] and x['prioritaet'] in (1,2,3) and x['lektion_id'] in L, x['id']
import re
for n,t in [('kamera',open(d+'kamera-funktionen.json',encoding='utf-8').read()),('aufgaben',open(d+'aufgaben.json',encoding='utf-8').read()),('ausruestung',open(d+'ausruestung.json',encoding='utf-8').read())]:
    assert 'Xander' not in t, n
    assert not re.search(r'[\U0001F300-\U0001FAFF☀-➿]',t), n+' emoji'
print('OK', 'iOS',len(K['ios']['funktionen']),'Android',len(K['android']['funktionen']),'Apps',len(K['apps_kostenlos']['liste']),'Aufgaben',len(a),'Hilfen',len(h),
      'pruefen=true',sum(1 for x in f if x['pruefen']), 'Bytes', sum(os.path.getsize(d+p) for p in ['kamera-funktionen.json','aufgaben.json','ausruestung.json']))
