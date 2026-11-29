import json, re, glob, urllib.parse, collections
B='../hits/daten/'
seen={}
for f in sorted(glob.glob(B+'[12]*.json')):
    for d in json.load(open(f))['lieder']:
        seen[d['id']]=d
prob=collections.Counter(); bsp=collections.defaultdict(list)
ok_chars=re.compile(r"^[A-Za-z0-9\-._~%!$'()*+,;=:@/?&]*$")
def rep(k,d,u):
    prob[k]+=1
    if len(bsp[k])<6: bsp[k].append((d['t'],d['a'],u))
for d in seen.values():
    urls=[('k%d'%k['s'],k['u']) for k in d['k']]+[('vo',d['v'].get('o')),('vs',d['v'].get('s'))]+[('q',q) for q in d['q']]
    for art,u in urls:
        if not u: continue
        p=urllib.parse.urlsplit(u)
        if p.scheme!='https': rep('kein https '+art,d,u)
        if not ok_chars.match(u): rep('unerlaubte Zeichen '+art,d,u)
        if '%25' in u: rep('doppelt kodiert '+art,d,u)
        if art.startswith('k'):
            if p.netloc!='music.apple.com' or not p.path.startswith('/de/search'): rep('kein Apple-Suchlink '+art,d,u); continue
            qs=urllib.parse.parse_qs(p.query)
            if list(qs)!=['term']: rep('Query kaputt '+art,d,u)
            if '+' in p.query: rep('plus statt %20 '+art,d,u)
            if re.search(r"[&#?]", urllib.parse.unquote(p.query.split('term=',1)[1])) and '%26' not in p.query: pass
        if art=='vs':
            if p.netloc!='www.youtube.com': rep('Videosuche anderer Host',d,u)
            qs=urllib.parse.parse_qs(p.query)
            if list(qs)!=['search_query']: rep('Videosuche Query kaputt',d,u)
        if art=='vo' and not re.match(r'^https://(www\.youtube\.com/watch\?v=[\w-]{11}|youtu\.be/[\w-]{11}|www\.youtube\.com/[\w@/.-]+)$',u): rep('Video-URL ungewöhnlich',d,u)
    # Kauf-Leiter
    st=[k['s'] for k in d['k']]
    if not st or st[0]!=1: rep('keine Stufe 1 zuerst',d,str(st))
    if st!=sorted(st): rep('Stufen unsortiert',d,str(st))
    if len(st)!=len(set(st)): rep('Stufe doppelt',d,str(st))
    h1=(d['k'][0].get('h') or '') if d['k'] else ''
    if re.search(r'(?i)best of|greatest|compilation|sampler|hits\b|sammlung|anthology|collection',
                 urllib.parse.unquote(d['k'][0]['u']) if d['k'] else ''): rep('Stufe-1-Link nach Sammlung?',d,d['k'][0]['u'])
for k,v in sorted(prob.items()): print(v,k); [print('     ',x) for x in bsp[k]]
print('Lieder',len(seen))
