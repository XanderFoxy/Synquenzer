import json,datetime,re,unicodedata,sys
sys.path.insert(0,'/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/nr1-wochen-2000-bau')
from raster import raster
B='/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/nr1-wochen-2000-bau/'
D=datetime.date.fromisoformat; T=datetime.timedelta
z=json.load(open(B+'zeilen.json')); en=json.load(open(B+'en_wochen.json'))
def norm(s):
    s=s.replace('<nowiki>','').replace('</nowiki>','')
    s=unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower()
    s=s.replace('&','and'); s=re.sub(r'\(.*?\)','',s); s=re.sub(r'[^a-z0-9]','',s); return s
R=raster(); RS=set(R)
# de: Rasterwoche -> Zeile (Woche gehört zur Zeile, wenn Wochenbeginn in [ein,aus])
de={}; konf=[]
for r in z:
    a,b=D(r['ein']),D(r['aus'])
    for d in R:
        if a<=d<=b:
            k=d.isoformat()
            if k in de and norm(de[k]['titel'])!=norm(r['titel']): konf.append((k,de[k]['titel'],r['ein'],r['titel'],r['ein']))
            if k not in de or r['listjahr']==d.year: de[k]=r
print('de-Konflikte (überlappende Zeilen)',konf)
enm={}; en_aus=[]
for y,v in en.items():
    for w in v['wochen']:
        if D(w['woche_ab']) not in RS: en_aus.append((w['woche_ab'],w.get('titel')))
        enm[w['woche_ab']]=w
print('en-Daten außerhalb Raster',en_aus)
fehlt_de=[];fehlt_en=[];abw=[]
for d in R:
    k=d.isoformat()
    if k not in de: fehlt_de.append(k)
    if k not in enm: fehlt_en.append(k)
    if k in de and k in enm and not enm[k].get('keine_ausgabe'):
        a,b=norm(de[k]['titel']),norm(enm[k]['titel'])
        if a!=b and not (a in b or b in a): abw.append((k,de[k]['titel'],de[k]['interpret'],'| en:',enm[k]['titel'],enm[k]['interpret']))
print('Raster',len(R),R[0],R[-1]); print('fehlt_de',fehlt_de); print('fehlt_en',fehlt_en)
print('keine_ausgabe en',[k for k,w in enm.items() if w.get('keine_ausgabe')])
print('Abweichungen',len(abw))
for x in abw: print(*x)
# Interpret-Abgleich (grob)
ia=[]
for d in R:
    k=d.isoformat()
    if k in de and k in enm and not enm[k].get('keine_ausgabe'):
        a,b=norm(de[k]['interpret'])[:5],norm(enm[k]['interpret'])[:5]
        if a!=b: ia.append((de[k]['titel'],de[k]['interpret'],'| en:',enm[k]['interpret']))
print('Interpret-Abweichungen (je Lied einmal)')
for x in sorted(set(ia)): print(*x)
