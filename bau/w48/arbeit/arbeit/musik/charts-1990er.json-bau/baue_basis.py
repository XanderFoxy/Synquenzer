import json,re,unicodedata
def norm(s):
    s=s.replace('’','').replace("'",'').replace('´','')
    s=unicodedata.normalize('NFKD',s.lower()).encode('ascii','ignore').decode()
    s=re.sub(r'\(.*?\)','',s); s=s.replace('&','and'); s=re.sub(r'[^a-z0-9]+',' ',s).strip()
    return s
def clean(s):
    s=re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]',r'\1',s); s=re.sub(r"''+","",s); return s.strip()
def link(s):
    s=s.strip(); m=re.match(r'\[\[([^|\]]*)',s); return m.group(1) if m else None
nr1=json.load(open('nr1_alle.json'))
for r in nr1:
    if r['titel_link'] and not r['titel'].lower().startswith(norm(r['titel_link'].split('(')[0])[:3]) and r['titel_link'] in ('Party Animals (Band)',): r['titel_link']=None
jahr={}
for y in range(1990,2000):
    w=json.load(open(f'listen/de_nr1_{y}.json'))['wikitext']; i=w.find('Jahreshitparaden')
    for z in re.findall(r'\{\{Jahreshitparaden Zeile(.*?)\}\}',w[i:],re.S):
        f=dict((k.strip(),v.strip()) for k,v in re.findall(r'\|\s*(\w+)\s*=([^\n]*)',z))
        jahr.setdefault(y,[]).append(dict(pos=int(f['Position']),titel=clean(f['Single']),interpret=clean(f['InterpretS']),titel_link=link(f['Single']),interpret_link=link(f['InterpretS'])))
for l in open('jahr_11_20.txt',encoding='utf-8'):
    if l.startswith('#') or not l.strip(): continue
    y,p,t,a=l.rstrip('\n').split('|'); jahr.setdefault(int(y),[]).append(dict(pos=int(p),titel=t,interpret=a,titel_link=None,interpret_link=None))
lieder={}
def key(t,a): return norm(t)[:18]+'|'+re.sub(r'^the ','',norm(a))[:6]
for r in nr1:
    k=key(r['titel'],r['interpret'])
    lieder[k]=dict(titel=r['titel'],interpret=r['interpret'],de_link=r['titel_link'],interpret_link=r['interpret_link'],autor=r['autor'],nr1_ab=r['erst_nr1'],wochen_nr1=r['wochen_nr1'],laeufe=r['laeufe'],jahrescharts=[])
for y,es in sorted(jahr.items()):
    for e in sorted(es,key=lambda x:x['pos']):
        k=key(e['titel'],e['interpret'])
        cand=[kk for kk in lieder if kk==k or (kk.split('|')[0][:10]==k.split('|')[0][:10] and kk.split('|')[1][:4]==k.split('|')[1][:4])]
        if cand:
            L=lieder[cand[0]]; L['jahrescharts'].append(dict(jahr=y,platz=e['pos']))
            if not L['de_link'] and e['titel_link']: L['de_link']=e['titel_link']
        else:
            lieder[k]=dict(titel=e['titel'],interpret=e['interpret'],de_link=e['titel_link'],interpret_link=e['interpret_link'],autor='',nr1_ab=None,wochen_nr1=0,laeufe=[],jahrescharts=[dict(jahr=y,platz=e['pos'])])
out=list(lieder.values())
for i,l in enumerate(out): l['nr']=i+1
json.dump(out,open('lieder_basis.json','w'),ensure_ascii=False,indent=1)
print(len(out),'davon Nr1:',sum(1 for l in out if l['nr1_ab']),'nur Top20:',sum(1 for l in out if not l['nr1_ab']))
for l in out:
    if not l['nr1_ab'] or len(l['jahrescharts'])!=1: print(l['nr'],l['titel'],'|',l['interpret'],l['jahrescharts'],l['de_link'])
