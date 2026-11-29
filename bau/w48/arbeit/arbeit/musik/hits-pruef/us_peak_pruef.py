import json,sys,re,glob,urllib.parse,unicodedata
sys.path.insert(0,'hits-bau'); import bau
art={}
for f in glob.glob('charts-andere-bau/art/en*.json')+glob.glob('charts-1960er-1970er.json-bau/art/en*.json'):
    try: d=json.load(open(f))
    except Exception: continue
    for k,v in d.items():
        if isinstance(v,dict): v=v.get('wikitext') or ''
        if isinstance(v,str): art[k]=v
def n(s):
    s=unicodedata.normalize('NFKD',s or ''); s=''.join(c for c in s if not unicodedata.combining(c)).lower()
    return re.sub(r'[^a-z0-9]+','',re.sub(r'^the\s+','',s))
keys=set()
for f in bau.DATEIEN[:4]:
    for s in json.load(open('daten/'+f))['lieder']: keys.add(bau.schluessel(s['titel'],s['interpret']))
A=json.load(open('daten/charts-andere.json'))['lieder']
for i,s in enumerate(A):
    if bau.schluessel(s['titel'],s['interpret']) in keys: continue
    titel=[urllib.parse.unquote(q.split('/wiki/')[1]).replace('_',' ') for q in s.get('quellen') or [] if 'en.wikipedia.org/wiki/' in q and 'Billboard' not in q and 'List_of' not in q]
    wt=next((art[t] for t in titel if t in art),None)
    us=s['chart'].get('platz'); de=[w.get('platz') for w in s.get('weitere_charts') or [] if w.get('land')=='DE']
    if wt is None: print('KEIN', i, s['titel'], titel[:2]); continue
    hot=re.findall(r'\{\{\s*single ?chart\s*\|\s*Billboard ?hot ?100\s*\|\s*(\d+)([^}]*)',wt,re.I)
    ger=re.findall(r'\{\{\s*single ?chart\s*\|\s*(?:West )?Germany\d?\s*\|\s*(\d+)([^}]*)',wt,re.I)
    def first_for(lst):
        for p,rest in lst:
            m=re.search(r'artist\s*=\s*([^|}]+)',rest); a=m.group(1).strip() if m else ''
            if not a or n(a)[:5] in n(s['interpret']) or n(s['interpret'])[:5] in n(a): return int(p)
        return None
    hu=first_for(hot); hg=first_for(ger)
    flag=[]
    if hu is not None and us!=hu: flag.append('US %s->%s'%(us,hu))
    if hu is None and hot: flag.append('US nur andere Fassung %s'%us)
    if de and hg is not None and de[0]!=hg: flag.append('DE %s->%s'%(de[0],hg))
    if de and hg is None: flag.append('DE %s ohne Beleg dieser Fassung'%de[0])
    if flag: print('FLAG',i,s['titel'],'|',s['interpret'],'|',flag)
