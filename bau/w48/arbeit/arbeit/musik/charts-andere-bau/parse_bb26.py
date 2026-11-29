import json,re,sys
sys.path.insert(0,'.')
from infobox import klar
d=json.load(open('listen/bb_listen.json'))
w=d['List of Billboard Hot 100 number ones of 2026']['wikitext']
i=w.find('{|'); j=w.find('|}',i); w=w[i:j]
rows=w.split('|-')[1:]
cur=None; wo={}; info={}; ersteNr={}
for r in rows:
    r=re.sub(r'<ref.*?</ref>','',r,flags=re.S); r=re.sub(r'<ref[^>]*/>','',r)
    dm=re.search(r'!\s*scope=row\s*\|\s*([A-Za-z]+ \d+)',r)
    if not dm: continue
    sm=re.search(r'\|\s*(?:rowspan=\d+\s*\|\s*)?"\[\[([^|\]]+)(?:\|([^\]]+))?\]\]"\s*\n\|\s*(?:rowspan=\d+\s*\|\s*)?(.+)',r)
    if sm:
        cur=(sm.group(2) or sm.group(1)).strip(); info[cur]=dict(en_link=sm.group(1),interpret=klar(sm.group(3)))
        neu=re.search(r'\|\s*(?:bgcolor=\w+\s*)?(?:rowspan=\d+\s*)?\|\s*(\d{4}|re)\s*\n',r)
        ersteNr.setdefault(cur,neu.group(1) if neu else '?')
    wo[cur]=wo.get(cur,0)+1
L=[dict(titel=k,wochen=v,neu_2026=ersteNr.get(k)!='re',**info[k]) for k,v in wo.items()]
L.sort(key=lambda x:-x['wochen'])
json.dump(L,open('bb_2026.json','w'),ensure_ascii=False,indent=0)
for x in L: print(x)
