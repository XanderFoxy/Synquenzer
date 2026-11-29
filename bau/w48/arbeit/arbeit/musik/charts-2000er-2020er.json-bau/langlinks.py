import json, sys, time, urllib.request, urllib.parse
# langlinks.py lang ziel.json  -> setzt 'll' (en bzw. de) für alle Einträge ohne ll
lang, ziel = sys.argv[1], sys.argv[2]
res=json.load(open(ziel)); other='en' if lang!='en' else 'de'
UA={"User-Agent":"charts-recherche-2000er/0.2 (private research script)"}
tit=sorted(set(v['titel'] for v in res.values() if not v['fehlt'] and v.get('ll') is None))
ll={}
for i in range(0,len(tit),50):
    p={"action":"query","format":"json","prop":"langlinks","lllang":other,"lllimit":"max","titles":"|".join(tit[i:i+50])}
    url=f"https://{lang}.wikipedia.org/w/api.php?"+urllib.parse.urlencode(p)
    for v in range(8):
        try: a=json.load(urllib.request.urlopen(urllib.request.Request(url,headers=UA),timeout=60)); break
        except Exception as e: print('warte',e,file=sys.stderr); time.sleep(8*(v+1))
    else: continue
    q=a.get('query',{}); m={n['from']:n['to'] for n in q.get('normalized',[])}
    for pg in q.get('pages',{}).values():
        l=pg.get('langlinks',[]); ll[pg.get('title')]=l[0]['*'] if l else ''
    for k,v in m.items():
        if v in ll: ll[k]=ll[v]
    time.sleep(2)
n=0
for v in res.values():
    if v['titel'] in ll and v.get('ll') is None: v['ll']=ll[v['titel']] or None; n+=1
json.dump(res,open(ziel,'w'),ensure_ascii=False); print('langlinks gesetzt',n)
