import json,datetime,re,unicodedata
B='/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/nr1-wochen-bau/'
D=datetime.date.fromisoformat
z=json.load(open(B+'zeilen.json')); en=json.load(open(B+'en_wochen.json'))
def norm(s):
    s=unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower()
    s=s.replace('&','and'); s=re.sub(r'\(.*?\)','',s); s=re.sub(r'[^a-z0-9]','',s); return s
# de: Montag -> Zeile
de={}
konf=[]
for r in z:
    a,b=D(r['ein']),D(r['aus'])
    d=a+datetime.timedelta((7-a.weekday())%7)  # erster Montag >= ein
    while d<=b:
        k=d.isoformat()
        if k in de and (norm(de[k]['titel'])!=norm(r['titel'])): konf.append((k,de[k]['titel'],r['titel']))
        if k not in de or r['listjahr']==d.year: de[k]=r
        d+=datetime.timedelta(7)
print('de-Konflikte',konf)
enm={}
for y,v in en.items():
    for w in v['wochen']: enm[w['woche_ab']]=w
start=datetime.date(1980,1,7); ende=datetime.date(1999,12,27)
d=start; n=0; fehlt_de=[]; fehlt_en=[]; abw=[]
while d<=ende:
    k=d.isoformat(); n+=1
    if k not in de: fehlt_de.append(k)
    if k not in enm: fehlt_en.append(k)
    if k in de and k in enm and not enm[k].get('keine_ausgabe'):
        a,b=norm(de[k]['titel']),norm(enm[k]['titel'])
        if a!=b and not (a in b or b in a): abw.append((k,de[k]['titel'],de[k]['interpret'],'| en:',enm[k]['titel'],enm[k]['interpret']))
    d+=datetime.timedelta(7)
print('Wochen',n,'fehlt_de',fehlt_de,'fehlt_en',fehlt_en)
print('Abweichungen',len(abw))
for x in abw: print(*x)
