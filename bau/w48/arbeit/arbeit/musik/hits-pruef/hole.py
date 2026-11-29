import json, sys, os, time, urllib.request, urllib.parse, re
# hole.py lang "Titel" [regex...] -> speichert wiki/<lang>_<titel>.json, zeigt passende Zeilen
lang, t = sys.argv[1], sys.argv[2]
pats = sys.argv[3:] or ['Germany|Deutschland|GER|DE']
fn = 'wiki/%s_%s.json' % (lang, re.sub(r'[^\w]+', '_', t)[:80])
if not os.path.exists(fn):
    url = f"https://{lang}.wikipedia.org/w/api.php?" + urllib.parse.urlencode({"action":"query","format":"json","prop":"revisions","rvprop":"content","rvslots":"main","redirects":"1","titles":t})
    for v in range(4):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "musik-recherche/1.0 (research script)"})
            a = json.load(urllib.request.urlopen(req, timeout=30)); break
        except Exception as e:
            print("warte", e); time.sleep(3*(v+1))
    p = list(a["query"]["pages"].values())[0]
    wt = p.get("revisions",[{}])[0].get("slots",{}).get("main",{}).get("*","")
    json.dump({"titel":p.get("title"),"wikitext":wt}, open(fn,"w",encoding="utf-8"), ensure_ascii=False)
wt = json.load(open(fn))['wikitext']
print('##', lang, t, len(wt))
for z in wt.split('\n'):
    if any(re.search(p, z) for p in pats):
        print('  ', z[:240])
