import json,re,collections
nr1=[x for x in json.load(open('nr1_alle.json')) if x['jahr']>=2000]
bb=json.load(open('bb_top15.json')); bb26=json.load(open('bb_2026.json'))
def norm(t): 
    t=t.lower().replace('’',"'").replace('‘',"'")
    t=re.sub(r'\(.*?\)','',t); t=re.sub(r'[^a-z0-9äöüß ]','',t); return re.sub(r'\s+',' ',t).strip()
proJahr=collections.defaultdict(list)
for x in nr1: proJahr[x['jahr']].append(x)
TAUSCH={2001:[('Can’t Get You Out of My Head','Follow Me')],2003:[('White Flag','You Drive Me Crazy')],
 2006:[('SexyBack','I Still Burn')],2009:[('Paparazzi','Anything but Love')],2012:[('Skyfall','Don’t Think About Me')],
 2015:[('Lieblingsmensch','Reality')],2018:[('One Kiss','5 Songs in einer Nacht')],2023:[('Atemlos durch die Nacht','Summertime')]}
basis=[]; weg=[]
for y in sorted(proJahr):
    L=sorted(proJahr[y],key=lambda x:(-x['wochen_nr1'],0 if x['de_link'] else 1,x['erst_nr1']))
    for rein,raus in TAUSCH.get(y,[]):
        a=[x['titel'] for x in L].index(rein); b=[x['titel'] for x in L].index(raus); assert a>=10 and b<10,(rein,raus)
        L[a],L[b]=L[b],L[a]; L[b]=dict(L[b],handtausch=True)
    for i,x in enumerate(L):
        x=dict(x); x['quelle_liste']='DE'; x['rang_im_jahr']=i+1; x['nr1_anzahl_jahr']=len(L)
        (basis if i<10 else weg).append(x)
def iw(s):
    s=re.sub(r'^the ','',s.lower().replace('’',"'")); return s.split()[0] if s.split() else ''
def gleich(t1,i1,t2,i2): return norm(t1)==norm(t2) and (iw(i1) in i2.lower() or iw(i2) in i1.lower())
def de_treffer(k): return [x for x in basis if x.get('quelle_liste')=='DE' and gleich(k['titel'],k['interpret'],x['titel'],x['interpret'])]
def nr1_treffer(k): 
    m=[x for x in nr1 if gleich(k['titel'],k['interpret'],x['titel'],x['interpret'])]; return m[0] if m else None
for y in range(2000,2027):
    kand=bb[str(y)] if y<2026 else [dict(platz=None,**k) for k in bb26 if k['neu_2026']]
    n=0
    for k in kand:
        t=norm(k['titel'])
        if de_treffer(k): continue
        if any(b.get('quelle_liste')=='US' and gleich(b['titel'],b['interpret'],k['titel'],k['interpret']) for b in basis): continue
        basis.append(dict(titel=k['titel'],interpret=k['interpret'],en_link=k.get('en_link'),jahr=y,quelle_liste='US',
                          us_jahresplatz=k.get('platz'),us_wochen_nr1=k.get('wochen')))
        m=nr1_treffer(k)
        if m: basis[-1]['de_nr1_auch']=dict(erst_nr1=m['erst_nr1'],wochen_nr1=m['wochen_nr1'],de_link=m['de_link'],interpret=m['interpret'])
        n+=1
        if n==5: break
for i,b in enumerate(basis): b['nr']=i+1
json.dump(basis,open('lieder_basis.json','w'),ensure_ascii=False,indent=0)
json.dump(weg,open('nr1_nicht_gewaehlt.json','w'),ensure_ascii=False,indent=0)
print(len(basis), collections.Counter(b['quelle_liste'] for b in basis), 'weg',len(weg))
for b in basis:
    if b['quelle_liste']=='DE': print(b['nr'],b['jahr'],b['titel'],'|',b['interpret'],b['wochen_nr1'],b['de_link'])
    else: print(b['nr'],b['jahr'],'US',b['us_jahresplatz'],b['titel'],'|',b['interpret'])
