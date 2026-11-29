# wt.py lang out_prefix title1 title2 ... : holt Wikitext ueber API (mit Weiterleitungen)
import sys, json, urllib.request, urllib.parse, re, os
lang=sys.argv[1]; pre=sys.argv[2]; titles=sys.argv[3:]
q=urllib.parse.urlencode({"action":"query","prop":"revisions","rvprop":"content|timestamp","rvslots":"main","titles":"|".join(titles),"format":"json","redirects":"1","formatversion":"2"})
req=urllib.request.Request(f"https://{lang}.wikipedia.org/w/api.php?"+q,headers={"User-Agent":"fanlexikon-recherche/1.0 (research script)"})
import time
for i in range(5):
    try:
        d=json.load(urllib.request.urlopen(req,timeout=30)); break
    except Exception as e:
        print("retry",e); time.sleep(5*(i+1))
for r in d["query"].get("redirects",[]): print("REDIRECT",r["from"],"->",r["to"])
for p in d["query"]["pages"]:
    if p.get("missing"): print("FEHLT",p["title"]); continue
    rv=p["revisions"][0]; t=rv["slots"]["main"]["content"]
    fn=os.path.join(pre+re.sub(r'[^A-Za-z0-9]','_',p["title"])+".txt")
    open(fn,"w").write(t); print("OK",p["title"],len(t),rv["timestamp"],fn)
