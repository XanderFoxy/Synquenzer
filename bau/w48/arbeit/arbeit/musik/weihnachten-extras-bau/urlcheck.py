import json,sys,urllib.parse,time
sys.path.insert(0,'.')
from wp import api
urls=set()
def walk(o):
    if isinstance(o,dict): [walk(v) for v in o.values()]
    elif isinstance(o,list): [walk(v) for v in o]
    elif isinstance(o,str) and "wikipedia.org/wiki/" in o: urls.add(o.split(" ")[0])
for f in sys.argv[1:]: walk(json.load(open(f)))
bad=[]
for u in sorted(urls):
    lang=u.split("//")[1].split(".")[0]; t=urllib.parse.unquote(u.split("/wiki/")[1]).replace("_"," ")
    d=api(lang,{'action':'query','titles':t,'redirects':1})
    p=list(d['query']['pages'].values())[0] if d else {}
    ok = d and 'missing' not in p
    print("OK " if ok else "FEHLT", u, "->", p.get('title'))
    if not ok: bad.append(u)
    time.sleep(0.4)
print("fehlend:",bad)
