import json, sys, time, urllib.parse, subprocess, os
# Holt Wikipedia-Auszüge einzeln (exlimit=1 bei explaintext voll), langsam, mit Client-Name
lang = sys.argv[1]; titles = sys.argv[2:]
out = {}
for t in titles:
    fn = f"{lang}_{t.replace('/','_')}.txt"
    if os.path.exists(fn) and os.path.getsize(fn) > 400: continue
    url = f"https://{lang}.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&format=json&redirects=1&titles={urllib.parse.quote(t)}"
    for v in range(3):
        r = subprocess.run(["curl","-s","-A","LernRecherche/1.0 (privat; einmalig)",url],capture_output=True,text=True)
        try:
            d = json.loads(r.stdout); break
        except Exception:
            time.sleep(5*(v+1)); d=None
    if not d: print(t,"FEHLER"); continue
    for p in d['query']['pages'].values():
        ex = p.get('extract')
        if ex: open(fn,'w').write(p['title']+"\n"+ex); print(t,'->',p['title'],len(ex))
        else: print(t,'FEHLT')
    time.sleep(1.5)
