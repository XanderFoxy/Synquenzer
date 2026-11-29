import json,re,unicodedata
def norm(s):
    s=s.replace('’','').replace("'",'').replace('Bonnie Bianco & Pierre Cosso','Pierre Cosso & Bonnie Bianco'); s=unicodedata.normalize('NFKD',s.lower()).encode('ascii','ignore').decode()
    s=re.sub(r'\(.*?\)','',s); s=s.replace('&','and'); s=re.sub(r'[^a-z0-9]+',' ',s).strip()
    return s
def clean(s):
    s=re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]',r'\1',s); return s.strip()
def link(s):
    m=re.search(r'\[\[([^|\]]*)',s); return m.group(1) if m else None
nr1=json.load(open('nr1_alle.json'))
# Jahres-Top-10 aus Wikipedia + 11-20 aus Datei
jahr={}
for y in range(1980,1990):
    w=json.load(open(f'listen/de_nr1_{y}.json'))['wikitext']; i=w.find('Jahreshitparaden')
    for z in re.findall(r'\{\{Jahreshitparaden Zeile(.*?)\}\}',w[i:],re.S):
        f=dict((k.strip(),v.strip()) for k,v in re.findall(r'\|\s*(\w+)\s*=([^\n]*)',z))
        jahr.setdefault(y,[]).append(dict(pos=int(f['Position']),titel=clean(f['Single']),interpret=clean(f['InterpretS']),titel_link=link(f['Single'])))
# Korrektur 1989 (Swing the Mood auf 7, Rest rückt)
j89=[e for e in jahr[1989] if e['pos']<=6]
j89.append(dict(pos=7,titel='Swing the Mood',interpret='Jive Bunny & the Mastermixers',titel_link='Swing the Mood'))
for p,(t,a) in enumerate([("She Drives Me Crazy","Fine Young Cannibals"),("The Way to Your Heart","Soulsister"),("Don’t Worry, Be Happy","Bobby McFerrin")],start=8):
    alt=[e for e in jahr[1989] if e['titel']==t][0]; j89.append(dict(alt,pos=p))
jahr[1989]=j89
for l in open('jahr_11_20.txt',encoding='utf-8'):
    if l.startswith('#') or not l.strip(): continue
    y,p,t,a=l.rstrip('\n').split('|'); jahr.setdefault(int(y),[]).append(dict(pos=int(p),titel=t,interpret=a,titel_link=None))
lieder={}
def key(t,a): return norm(t)[:18]+'|'+norm(a)[:6]
alias={}
# Maid of Orleans zusammenführen
for r in nr1:
    if r['interpret']=='OMD': r['interpret']='OMD (Orchestral Manoeuvres in the Dark)'
for r in nr1:
    k=key(r['titel'],r['interpret'])
    if k in lieder:
        L=lieder[k]; L['wochen_nr1']+=r['wochen_nr1']; L['laeufe']+=r['laeufe']; continue
    lieder[k]=dict(titel=r['titel'],interpret=r['interpret'],de_link=r['titel_link'],interpret_link=r['interpret_link'],autor=r['autor'],nr1_ab=r['erst_nr1'],wochen_nr1=r['wochen_nr1'],laeufe=r['laeufe'],jahrescharts=[])
for y,es in sorted(jahr.items()):
    for e in sorted(es,key=lambda x:x['pos']):
        k=key(e['titel'],e['interpret'])
        cand=[kk for kk in lieder if kk==k or (kk.split('|')[0][:10]==k.split('|')[0][:10] and kk.split('|')[1][:4]==k.split('|')[1][:4])]
        if cand:
            lieder[cand[0]]['jahrescharts'].append(dict(jahr=y,platz=e['pos']))
            if not lieder[cand[0]]['de_link'] and e['titel_link']: lieder[cand[0]]['de_link']=e['titel_link']
        else:
            lieder[k]=dict(titel=e['titel'],interpret=e['interpret'],de_link=e['titel_link'],interpret_link=None,autor='',nr1_ab=None,wochen_nr1=0,laeufe=[],jahrescharts=[dict(jahr=y,platz=e['pos'])])
out=list(lieder.values())
for i,l in enumerate(out): l['nr']=i+1
json.dump(out,open('lieder_basis.json','w'),ensure_ascii=False,indent=1)
print(len(out), 'davon Nr1:',sum(1 for l in out if l['nr1_ab']), 'nur Top20:',sum(1 for l in out if not l['nr1_ab']))
for l in out:
    if not l['nr1_ab'] or len(l['jahrescharts'])>1: print(l['titel'],'|',l['interpret'],l['jahrescharts'])
