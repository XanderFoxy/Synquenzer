import json, sys, os, re, time, urllib.request, urllib.parse, urllib.error
from concurrent.futures import ThreadPoolExecutor
# raw_hole.py lang liste.txt ziel.json  -> {anfrage: {titel,url,fehlt,ll,wikitext}} über index.php?action=raw (folgt Weiterleitungen)
lang, liste, ziel = sys.argv[1], sys.argv[2], sys.argv[3]
titles=[t.strip() for t in open(liste,encoding='utf-8') if t.strip()]
res=json.load(open(ziel)) if os.path.exists(ziel) else {}
UA={"User-Agent":"charts-recherche-2000er/0.2 (private research script)"}
def raw(t):
    url=f"https://{lang}.wikipedia.org/w/index.php?"+urllib.parse.urlencode({"title":t,"action":"raw"})
    for v in range(6):
        try:
            return urllib.request.urlopen(urllib.request.Request(url,headers=UA),timeout=40).read().decode('utf-8','ignore')
        except urllib.error.HTTPError as e:
            if e.code==404: return None
            time.sleep(5*(v+1))
        except Exception as e:
            time.sleep(5*(v+1))
    return 'FEHLER'
def one(t):
    cur=t
    for _ in range(3):
        w=raw(cur)
        if w is None: return t,{"titel":cur,"fehlt":True,"url":None,"ll":None,"wikitext":""}
        if w=='FEHLER': return t,None
        m=re.match(r'\s*#(?:REDIRECT|WEITERLEITUNG)\s*\[\[([^\]|#]+)',w,re.I)
        if m: cur=m.group(1).strip(); continue
        return t,{"titel":cur,"fehlt":False,"url":f"https://{lang}.wikipedia.org/wiki/"+urllib.parse.quote(cur.replace(' ','_')),"ll":None,"wikitext":w}
    return t,None
offen=[t for t in titles if t not in res]
with ThreadPoolExecutor(4) as ex:
    for i,(t,r) in enumerate(ex.map(one,offen)):
        if r: res[t]=r
        if i%25==0:
            json.dump(res,open(ziel,'w'),ensure_ascii=False); print('stand',i,len(res),file=sys.stderr)
json.dump(res,open(ziel,'w'),ensure_ascii=False)
print('fertig',len(res),'von',len(titles),'fehlend',sum(1 for v in res.values() if v['fehlt']))
