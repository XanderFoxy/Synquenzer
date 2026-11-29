import json, sys, time, urllib.request, urllib.parse
lang, q = sys.argv[1], sys.argv[2]
lim = sys.argv[3] if len(sys.argv)>3 else "100"
url = f"https://{lang}.wikipedia.org/w/api.php?" + urllib.parse.urlencode({"action":"query","format":"json","list":"search","srsearch":q,"srlimit":lim,"srprop":"snippet"})
for v in range(6):
    try:
        a = json.load(urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent":"musik-recherche/1.0 (research script)"}), timeout=60)); break
    except Exception as e:
        print("warte", e, file=sys.stderr); time.sleep(5*(v+1))
print(json.dumps(a.get("query",{}).get("search",[]) if "query" in a else a, ensure_ascii=False))
