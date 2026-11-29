import json, re, datetime, sys
sys.path.insert(0,'.')
from infobox import felder, klar
d=json.load(open('listen/de_listen.json'))
def zeilen(w):
    i=w.find('== Singles'); j=w.find('== Alben')
    w=w[i:j]
    out=[]; k=0
    while True:
        m=re.search(r'\{\{\s*Nummer-eins-Hits Zeile',w[k:])
        if not m: break
        s=k+m.start(); t=s; tiefe=0
        while t<len(w):
            if w.startswith('{{',t): tiefe+=1; t+=2; continue
            if w.startswith('}}',t):
                tiefe-=1; t+=2
                if tiefe==0: break
                continue
            t+=1
        out.append(felder(w[s:t])); k=t
    return out
def link(s):
    m=re.search(r'\[\[([^|\]]+)',s or ''); return m.group(1).strip() if m else None
lieder={}
for y in range(2000,2027):
    k=f'Liste der Nummer-eins-Hits in Deutschland ({y})'
    for z in zeilen(d[k]['wikitext']):
        ein=z.get('chartein','').strip()[:10]; aus=z.get('chartaus','').strip()[:10]
        try:
            a=datetime.date.fromisoformat(ein); b=datetime.date.fromisoformat(aus)
        except Exception as e:
            print('datum?',y,z.get('titel'),ein,aus); continue
        wo=round(((b-a).days+1)/7)
        titel=klar(z.get('titel','')); ip=klar(z.get('interpret',''))
        key=(titel.lower().replace('’',"'"), ip.lower().split(' feat')[0].split(' &')[0].split(' x ')[0].strip())
        # gleicher Titel, Interpret gekürzt?
        rk=None
        for kk in lieder:
            if kk[0]==key[0] and (kk[1] in ip.lower() or key[1] in kk[1]): rk=kk; break
        if rk is None:
            rk=key; lieder[rk]=dict(titel=titel,interpret=ip,de_link=link(z.get('titel')),ip_link=link(z.get('interpret')),
                autor=klar(z.get('autor','')),info=klar(z.get('info','')),laeufe=[],listen=[])
        L=lieder[rk]
        if (ein,aus) not in [(x[0],x[1]) for x in L['laeufe']]:
            L['laeufe'].append((ein,aus,wo))
        if y not in L['listen']: L['listen'].append(y)
        if not L['de_link'] and link(z.get('titel')): L['de_link']=link(z.get('titel'))
        if not L['info'] and z.get('info'): L['info']=klar(z.get('info'))
res=[]
for L in lieder.values():
    L['laeufe'].sort(); L['erst_nr1']=L['laeufe'][0][0]; L['wochen_nr1']=sum(x[2] for x in L['laeufe'])
    L['jahr']=int(L['erst_nr1'][:4])
    if L['jahr']<2000: L['jahr_vor2000']=True
    res.append(L)
res.sort(key=lambda x:x['erst_nr1'])
json.dump(res,open('nr1_alle.json','w'),ensure_ascii=False,indent=0)
import collections
c=collections.Counter(x['jahr'] for x in res); print(sorted(c.items())); print(len(res))
for x in res:
    if x['jahr']<2000 or len(x['laeufe'])>1 and int(x['laeufe'][-1][0][:4])-x['jahr']>1: print(x['jahr'],x['titel'],x['interpret'],x['laeufe'])
