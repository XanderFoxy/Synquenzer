import json, sys, os, re, time, urllib.request, urllib.parse, unicodedata
# finde_artikel.py lang eingabe.json(liste {key,titel,interpret}) ziel.json
lang, ein, ziel = sys.argv[1], sys.argv[2], sys.argv[3]
items=json.load(open(ein)); res=json.load(open(ziel)) if os.path.exists(ziel) else {}
def n(s):
    s=s.replace('’',"'"); s=unicodedata.normalize('NFKD',s.lower()).encode('ascii','ignore').decode(); return re.sub(r'[^a-z0-9]+',' ',s).strip()
def get(q):
    url=f"https://{lang}.wikipedia.org/w/api.php?"+urllib.parse.urlencode({"action":"query","format":"json","list":"search","srsearch":q,"srlimit":"8","srprop":""})
    for v in range(8):
        try: return json.load(urllib.request.urlopen(urllib.request.Request(url,headers={"User-Agent":"musik-recherche/1.0 (research script)"}),timeout=60))["query"]["search"]
        except Exception as e: print("warte",e,file=sys.stderr); time.sleep(6*(v+1))
    return []
for it in items:
    k=it['key']
    if k in res: continue
    haupt=n(re.sub(r'\(.*?\)','',it['titel']))
    wort = "Lied" if lang=="de" else "song"
    treffer=None
    for q in [f'{it["titel"]} {it["interpret"]} {wort}', f'{it["titel"]} {it["interpret"]}']:
        r=get(q); time.sleep(1.5)
        for x in r:
            t=n(re.sub(r'\(.*?\)','',x['title']))
            if t==haupt or (len(haupt)>6 and t.startswith(haupt)) or (len(t)>6 and haupt.startswith(t)):
                treffer=x['title']; break
        if treffer: break
    res[k]=treffer; json.dump(res,open(ziel,'w'),ensure_ascii=False,indent=0)
    print(it['titel'],'->',treffer,file=sys.stderr)
print("fertig",len(res),sum(1 for v in res.values() if v))
