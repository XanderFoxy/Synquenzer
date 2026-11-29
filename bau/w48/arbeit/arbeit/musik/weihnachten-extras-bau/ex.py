import sys,json,time
sys.path.insert(0,'.')
from wp import api
lang=sys.argv[1]
for t in sys.argv[2:]:
    d=api(lang,{'action':'query','prop':'extracts','explaintext':1,'titles':t,'redirects':1})
    try:
        p=list(d['query']['pages'].values())[0]; txt=p.get('extract','')
        open(f"ex/{lang}_{t.replace('/','_')}.txt","w").write(p.get('title','')+"\n"+txt)
        print(t, '->', p.get('title'), len(txt))
    except Exception as e: print(t,'FEHLER',e)
    time.sleep(0.7)
