import json,re,datetime
# parse_listen.py -> nr1_alle.json (Nr.-1-Singles 2000-2026 zusammengefasst), jahr_top10.json
def nocom(s): return re.sub(r'<!--.*?-->','',s,flags=re.S)
def clean(s):
    s=nocom(s); s=re.sub(r'</?nowiki>','',s); s=re.sub(r'<ref[^>]*/>','',s); s=re.sub(r'<ref[^>]*>.*?</ref>','',s,flags=re.S)
    s=re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]',r'\1',s); s=re.sub(r"''+","",s); s=re.sub(r'\{\{[^{}]*\}\}','',s); return s.strip()
def link(s):
    m=re.search(r'\[\[([^|\]]*)',nocom(s)); return m.group(1) if m else None
def fields(z):
    z=nocom(z); return dict((k.strip(),v.strip()) for k,v in re.findall(r'\|\s*(\w+)\s*=([^\n]*)',z))
out=[]; jahr={}
for y in range(2000,2027):
    w=json.load(open(f'listen/de_nr1_{y}.json'))['wikitext']
    a=w.find('== Singles'); b=w.find('== Alben')
    for z in re.findall(r'\{\{Nummer-eins-Hits Zeile(.*?)\n\s*\}\}',w[a:b],re.S):
        f=fields(z)
        out.append(dict(listjahr=y,ein=f['Chartein'],aus=f['Chartaus'],insges=re.sub(r'\D','',f.get('Insges','')),titel=clean(f['Titel']),titel_link=link(f['Titel']),interpret=clean(f['Interpret']),interpret_link=link(f['Interpret']),autor=clean(f.get('Autor',''))))
    i=w.find('== Jahreshitparaden')
    if i>=0:
        for z in re.findall(r'\{\{Jahreshitparaden Zeile(.*?)\}\}',w[i:],re.S):
            f=fields(z)
            if not f.get('Single'): continue
            jahr.setdefault(y,[]).append(dict(pos=int(f['Position']),titel=clean(f['Single']),interpret=clean(f['InterpretS']),titel_link=link(f['Single']),interpret_link=link(f['InterpretS']),autor=clean(f.get('Autor',''))))
songs={}
for r in out:
    k=(r['titel'].lower(),r['interpret'].lower())
    s=songs.setdefault(k,dict(titel=r['titel'],interpret=r['interpret'],titel_link=r['titel_link'],interpret_link=r['interpret_link'],autor=r['autor'],laeufe=set(),insges=r['insges']))
    s['laeufe'].add((r['ein'],r['aus']))
    s['titel_link']=s['titel_link'] or r['titel_link']; s['interpret_link']=s['interpret_link'] or r['interpret_link']
    if r['insges']: s['insges']=max(s['insges'] or '0',r['insges'],key=int)
res=[]
for s in songs.values():
    l=sorted(s['laeufe']); wochen=sum(round(((datetime.date.fromisoformat(b)-datetime.date.fromisoformat(a)).days+1)/7) for a,b in l)
    res.append(dict(titel=s['titel'],interpret=s['interpret'],titel_link=s['titel_link'],interpret_link=s['interpret_link'],autor=s['autor'],erst_nr1=l[0][0],wochen_nr1=int(s['insges']) if s['insges'] else wochen,wochen_gezaehlt=wochen,laeufe=l))
res.sort(key=lambda x:x['erst_nr1'])
json.dump(res,open('nr1_alle.json','w'),ensure_ascii=False,indent=1)
json.dump({str(k):v for k,v in jahr.items()},open('jahr_top10.json','w'),ensure_ascii=False,indent=1)
print('Nr1-Lieder',len(res)); print({y:len(v) for y,v in jahr.items()})
import collections; c=collections.Counter(int(r['erst_nr1'][:4]) for r in res); print(sorted(c.items()))
