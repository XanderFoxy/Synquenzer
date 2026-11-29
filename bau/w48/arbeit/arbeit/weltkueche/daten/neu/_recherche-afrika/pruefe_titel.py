# Prüft, ob Wikipedia-Artikel existieren (50 Titel je Anfrage). Aufruf: python3 pruefe_titel.py en Titel1 Titel2 ...
import sys, json, urllib.request, urllib.parse, time
lang=sys.argv[1]; titel=sys.argv[2:]
for i in range(0,len(titel),50):
    chunk=titel[i:i+50]
    u=f"https://{lang}.wikipedia.org/w/api.php?action=query&prop=info&redirects=1&format=json&formatversion=2&titles="+urllib.parse.quote('|'.join(t.replace('_',' ') for t in chunk))
    for k in range(6):
        try:
            d=json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'recipe-research-script/1.0 (checking article titles)'}),timeout=30)); break
        except Exception as e:
            print('retry',e,file=sys.stderr); time.sleep(10*(k+1))
    red={r['from']:r['to'] for r in d['query'].get('redirects',[])}
    norm={r['from']:r['to'] for r in d['query'].get('normalized',[])}
    pages={p['title']:p for p in d['query']['pages']}
    for t in chunk:
        t1=t.replace('_',' '); t1=norm.get(t1,t1); t2=red.get(t1,t1)
        p=pages.get(t2,{})
        st='MISSING' if p.get('missing') or not p else ('REDIRECT->'+t2 if t2!=t1 else 'OK')
        print(f"{lang}\t{t}\t{st}")
    time.sleep(3)
