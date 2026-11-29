# Holt die Einleitungen (exintro) von bis zu 20 Artikeln je Anfrage. Aufruf: python3 intro.py en Titel1 Titel2 ...  -> intro/<lang>_<Titel>.txt
import sys, json, urllib.request, urllib.parse, time, os
lang=sys.argv[1]; titel=sys.argv[2:]; os.makedirs('intro',exist_ok=True)
for i in range(0,len(titel),20):
    chunk=titel[i:i+20]
    u=f"https://{lang}.wikipedia.org/w/api.php?action=query&prop=extracts&exintro=1&explaintext=1&exlimit=20&redirects=1&format=json&formatversion=2&titles="+urllib.parse.quote('|'.join(t.replace('_',' ') for t in chunk))
    d=None
    for k in range(6):
        try:
            d=json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'recipe-research-script/1.0 (reading article intros)'}),timeout=30)); break
        except Exception as e:
            print('retry',e,file=sys.stderr); time.sleep(10*(k+1))
    if not d: continue
    for p in d['query']['pages']:
        t=p['title']; x=p.get('extract','MISSING')
        open(os.path.join('intro',(lang+'_'+t).replace('/','_').replace(' ','_')+'.txt'),'w').write(t+'\n'+x)
        print('=== '+t+'\n'+x[:1500]+'\n')
    time.sleep(3)
