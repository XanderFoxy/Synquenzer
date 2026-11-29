import json,re,datetime,collections
B='/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/'
def clean(s):
    s=re.sub(r'<ref[^>]*/>','',s); s=re.sub(r'<ref.*?</ref>','',s,flags=re.S)
    s=re.sub(r'\{\{[^{}]*\}\}','',s)
    s=re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]',r'\1',s); s=re.sub(r"''+","",s); s=re.sub(r'<br\s*/?>',' ',s); return re.sub(r'\s+',' ',s).strip()
out=[]
for y in range(1980,2000):
    fn=B+('charts80-bau' if y<1990 else 'charts-1990er.json-bau')+f'/listen/de_nr1_{y}.json'
    d=json.load(open(fn)); w=d['wikitext']
    a=w.find('== Singles'); b=w.find('== Alben')
    zs=re.findall(r'\{\{Nummer-eins-Hits Zeile(.*?)\n\s*\}\}',w[a:b],re.S)
    for z in zs:
        f={}
        for k,v in re.findall(r'\|\s*(\w+)\s*=([^\n]*)',z): f[k.strip()]=v.strip()
        out.append(dict(listjahr=y,ein=f['Chartein'],aus=f['Chartaus'],titel=clean(f['Titel']),interpret=clean(f['Interpret']),roh_titel=f['Titel'],info=f.get('Info',''),url=d['url']))
json.dump(out,open(B+'nr1-wochen-bau/zeilen.json','w'),ensure_ascii=False,indent=1)
wd=collections.Counter()
for r in out:
    for k in ('ein','aus'):
        dt=datetime.date.fromisoformat(r[k]); wd[(k,dt.strftime('%a'))]+=1
print(len(out), wd)
for r in out:
    e=datetime.date.fromisoformat(r['ein']); a=datetime.date.fromisoformat(r['aus'])
    if e.weekday()!=0 or a.weekday()!=6: print('ABW',r['ein'],e.strftime('%a'),r['aus'],a.strftime('%a'),r['titel'],'|',r['interpret'])
