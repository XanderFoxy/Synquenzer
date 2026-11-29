import json, sys, os, re, time, urllib.request, urllib.parse
lang, liste, ziel = sys.argv[1], sys.argv[2], sys.argv[3]
def get(params):
    url = f"https://{lang}.wikipedia.org/w/api.php?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": "musik-recherche/1.0 (research script)"})
    with urllib.request.urlopen(req, timeout=30) as r: return json.load(r)
for t in open(liste, encoding="utf-8").read().splitlines():
    t=t.strip()
    if not t: continue
    fn=os.path.join(ziel, re.sub(r'[^A-Za-z0-9äöüÄÖÜß]+','_',t)[:80]+".txt")
    if os.path.exists(fn) and os.path.getsize(fn)>50: continue
    for v in range(5):
        try:
            a=get({"action":"query","format":"json","prop":"extracts","explaintext":"1","redirects":"1","titles":t}); break
        except Exception as e:
            time.sleep(5*(v+1)); a=None
    if not a: print("FEHLER",t); continue
    p=list(a["query"]["pages"].values())[0]
    open(fn,"w",encoding="utf-8").write(p.get("title","")+"\n"+p.get("extract",""))
    print("ok",t,len(p.get("extract","")))
    time.sleep(1.5)
