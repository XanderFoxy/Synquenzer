import json,re,unicodedata
def norm(s):
    s=s.replace('’','').replace("'",'').replace('´','')
    s=unicodedata.normalize('NFKD',s.lower()).encode('ascii','ignore').decode()
    s=re.sub(r'\(.*?\)','',s); s=s.replace('&','and'); s=re.sub(r'[^a-z0-9]+',' ',s).strip()
    return s
nr1=json.load(open('nr1_alle.json')); jahr=json.load(open('jahr_top10.json'))
FIXI={'Musik: Asaf Avidan':'Asaf Avidan & the Mojos'}
for y,es in jahr.items():
    for e in es:
        for a,b in FIXI.items():
            if e['interpret'].startswith(a): e['interpret']=b
def key(t,a): return norm(t)[:18]+'|'+re.sub(r'^the ','',norm(a))[:6]
lieder={}
for r in nr1:
    k=key(r['titel'],r['interpret'])
    if k in lieder:
        L=lieder[k]; L['laeufe']=sorted(set(map(tuple,L['laeufe']))|set(map(tuple,r['laeufe']))); L['wochen_nr1']=max(L['wochen_nr1'],r['wochen_nr1']); L['dupl'].append(r['titel']+' | '+r['interpret']); continue
    lieder[k]=dict(titel=r['titel'],interpret=r['interpret'],de_link=r['titel_link'],interpret_link=r['interpret_link'],autor=r['autor'],nr1_ab=r['erst_nr1'],wochen_nr1=r['wochen_nr1'],laeufe=r['laeufe'],jahrescharts=[],dupl=[])
for y,es in sorted(jahr.items()):
    for e in sorted(es,key=lambda x:x['pos']):
        k=key(e['titel'],e['interpret'])
        cand=[kk for kk in lieder if kk==k or (kk.split('|')[0][:10]==k.split('|')[0][:10] and kk.split('|')[1][:4]==k.split('|')[1][:4])]
        if cand:
            L=lieder[cand[0]]; L['jahrescharts'].append(dict(jahr=int(y),platz=e['pos']))
            if not L['de_link'] and e['titel_link']: L['de_link']=e['titel_link']
        else:
            lieder[k]=dict(titel=e['titel'],interpret=e['interpret'],de_link=e['titel_link'],interpret_link=e['interpret_link'],autor=e['autor'],nr1_ab=None,wochen_nr1=0,laeufe=[],jahrescharts=[dict(jahr=int(y),platz=e['pos'])],dupl=[])
out=list(lieder.values())
out.sort(key=lambda l:(l['nr1_ab'] or f"{l['jahrescharts'][0]['jahr']}-12-31~"))
for i,l in enumerate(out): l['nr']=i+1
json.dump(out,open('lieder_basis.json','w'),ensure_ascii=False,indent=1)
print(len(out),'davon Nr1:',sum(1 for l in out if l['nr1_ab']),'nur Top10:',sum(1 for l in out if not l['nr1_ab']),'ohne de_link',sum(1 for l in out if not l['de_link']))
for l in out:
    if l['dupl']: print('DUP',l['nr'],l['titel'],'|',l['interpret'],l['dupl'])
for l in out:
    if len(l['jahrescharts'])>1: print('MEHRJ',l['nr'],l['titel'],l['jahrescharts'])
