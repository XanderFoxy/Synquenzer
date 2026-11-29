import json,re,sys
sys.path.insert(0,'.')
from infobox import klar
d=json.load(open('listen/bb_listen.json'))
out={}
for y in range(2000,2026):
    w=d[f'Billboard Year-End Hot 100 singles of {y}']['wikitext']
    i=w.find('{|'); w=w[i:]
    rows=w.split('|-')
    L=[]
    for r in rows:
        r2=re.sub(r'<!--.*?-->','',r,flags=re.S)
        m=re.match(r'\s*[!|]\s*(?:scope="row"\s*\|\s*)?(?:style="[^"]*"\s*\|\s*)?(\d{1,3})\s*(?:\|\||\n\|)',r2)
        if not m: continue
        nr=int(m.group(1))
        rest=r2[m.end():]
        teile=re.split(r'\|\||\n\|',rest)
        teile=[t for t in teile if t.strip()]
        if not teile: continue
        if len(teile)<2: teile.append(L[-1]['interpret'] if L else '')
        tl=re.search(r'\[\[([^|\]]+)',teile[0]); 
        L.append(dict(platz=nr,titel=klar(teile[0]).strip('"'),en_link=tl.group(1) if tl else None,interpret=klar(re.sub(r'^\s*rowspan="?\d+"?\s*\|','',teile[1]))))
        if nr>=15: break
    out[y]=L
    if len(L)<15: print('wenig',y,len(L))
json.dump(out,open('bb_top15.json','w'),ensure_ascii=False,indent=0)
for y in (2000,2013,2025): print(y,[(x['platz'],x['titel'],x['interpret'],x['en_link']) for x in out[y][:6]])
