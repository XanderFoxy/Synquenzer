import json, sys, os, time, urllib.request, urllib.parse
# batch_hole.py lang titelliste.txt ziel.json  (50er-Pakete, Inhalt + langlinks)
lang, liste, ziel = sys.argv[1], sys.argv[2], sys.argv[3]
titles=[t.strip() for t in open(liste,encoding='utf-8') if t.strip()]
res=json.load(open(ziel)) if os.path.exists(ziel) else {}
def get(params):
    url=f"https://{lang}.wikipedia.org/w/api.php?"+urllib.parse.urlencode(params)
    for v in range(14):
        try:
            return json.load(urllib.request.urlopen(urllib.request.Request(url,headers={"User-Agent":"musik-recherche/1.0 (research script)"}),timeout=90))
        except Exception as e:
            print("warte",e,file=sys.stderr); time.sleep(6*(v+1))
    raise SystemExit("aufgegeben")
offen=[t for t in titles if t not in res]
for i in range(0,len(offen),20):
    pack=offen[i:i+20]
    p={"action":"query","format":"json","prop":"revisions|langlinks|info","inprop":"url","rvprop":"content","rvslots":"main","lllang":"en" if lang!="en" else "de","lllimit":"max","redirects":"1","titles":"|".join(pack)}
    a=get(p); q=a.get("query",{})
    m={}
    for n in q.get("normalized",[]): m[n["from"]]=n["to"]
    for n in q.get("redirects",[]): m[n["from"]]=n["to"]
    pages={pg.get("title"):pg for pg in q.get("pages",{}).values()}
    for t in pack:
        tt=t
        for _ in range(3): tt=m.get(tt,tt)
        pg=pages.get(tt,{})
        wt=pg.get("revisions",[{}])[0].get("slots",{}).get("main",{}).get("*","") if "revisions" in pg else ""
        ll=[x.get("*") for x in pg.get("langlinks",[])]
        res[t]={"titel":tt,"fehlt":"missing" in pg,"url":pg.get("fullurl"),"ll":ll[0] if ll else None,"wikitext":wt}
    json.dump(res,open(ziel,"w"),ensure_ascii=False)
    print("paket",i,len(pack),file=sys.stderr); time.sleep(3)
print("fertig",len(res))
