import json,re,datetime
def clean(s):
    s=re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]',r'\1',s); s=re.sub(r"''+","",s); return s.strip()
def link(s):
    m=re.search(r'\[\[([^|\]]*)',s); return m.group(1) if m else None
out=[]
for y in range(1990,2000):
    w=json.load(open(f'listen/de_nr1_{y}.json'))['wikitext']
    a=w.find('== Singles'); b=w.find('== Alben')
    for z in re.findall(r'\{\{Nummer-eins-Hits Zeile(.*?)\n\s*\}\}',w[a:b],re.S):
        f=dict((k.strip(),v.strip()) for k,v in re.findall(r'\|\s*(\w+)\s*=([^\n]*)',z))
        out.append(dict(listjahr=y,ein=f['Chartein'],aus=f['Chartaus'],insges=f.get('Insges',''),titel=clean(f['Titel']),titel_link=link(f['Titel']),interpret=clean(f['Interpret']),interpret_link=link(f['Interpret']),autor=clean(f.get('Autor',''))))
# zusammenfassen
songs={}
for r in out:
    k=(r['titel'].lower(),r['interpret'].lower())
    d0=datetime.date.fromisoformat(r['ein']); d1=datetime.date.fromisoformat(r['aus'])
    s=songs.setdefault(k,dict(titel=r['titel'],interpret=r['interpret'],titel_link=r['titel_link'],interpret_link=r['interpret_link'],autor=r['autor'],laeufe=set(),insges=r['insges']))
    s['laeufe'].add((r['ein'],r['aus']))
    s['titel_link']=s['titel_link'] or r['titel_link']; s['interpret_link']=s['interpret_link'] or r['interpret_link']
    if r['insges']: s['insges']=r['insges']
res=[]
for s in songs.values():
    l=sorted(s['laeufe']); wochen=sum(round(((datetime.date.fromisoformat(b)-datetime.date.fromisoformat(a)).days+1)/7) for a,b in l)
    erst=l[0][0]
    res.append(dict(titel=s['titel'],interpret=s['interpret'],titel_link=s['titel_link'],interpret_link=s['interpret_link'],autor=s['autor'],erst_nr1=erst,wochen_nr1=int(s['insges']) if s['insges'] else wochen,laeufe=l))
res.sort(key=lambda x:x['erst_nr1'])
json.dump(res,open('nr1_alle.json','w'),ensure_ascii=False,indent=1)
for r in res: print(r['erst_nr1'],r['wochen_nr1'],r['titel'],'|',r['interpret'],'|',r['titel_link'])
print(len(res))
