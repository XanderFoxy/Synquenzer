import json, sys, os, time, urllib.request, urllib.parse
# hole_seite.py lang "Titel" ziel.json  -> volle Wikitext-Seite
lang, t, fn = sys.argv[1], sys.argv[2], sys.argv[3]
if os.path.exists(fn): print("da", fn); sys.exit()
url = f"https://{lang}.wikipedia.org/w/api.php?" + urllib.parse.urlencode({"action":"query","format":"json","prop":"revisions|info","inprop":"url","rvprop":"content","rvslots":"main","redirects":"1","titles":t})
for v in range(5):
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "musik-recherche/1.0 (research script)"})
        a = json.load(urllib.request.urlopen(req, timeout=30)); break
    except Exception as e:
        print("warte", e); time.sleep(4*(v+1))
p = list(a["query"]["pages"].values())[0]
wt = p.get("revisions",[{}])[0].get("slots",{}).get("main",{}).get("*","")
json.dump({"titel":p.get("title"),"url":p.get("fullurl"),"wikitext":wt}, open(fn,"w",encoding="utf-8"), ensure_ascii=False)
print("ok", t, len(wt))
