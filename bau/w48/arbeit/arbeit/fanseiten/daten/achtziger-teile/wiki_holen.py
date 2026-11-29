import json,subprocess,sys,time,urllib.parse,os
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'wiki')
def api(params):
    params=dict(params,format='json')
    url="https://de.wikipedia.org/w/api.php?"+urllib.parse.urlencode(params)
    for i in range(3):
        r=subprocess.run(['curl','-s','-m','30','-A','fanlexikon-recherche/1.0 (research script)',url],capture_output=True,text=True).stdout
        try: return json.loads(r)
        except Exception: time.sleep(2)
    return {}
def extract(title):
    d=api({'action':'query','titles':title,'prop':'extracts','explaintext':1,'redirects':1})
    for p in d.get('query',{}).get('pages',{}).values():
        if 'missing' in p: return None,None
        return p.get('title'),p.get('extract','')
    return None,None
for line in sys.argv[1:]:
    key,title=line.split('=',1)
    t,txt=extract(title)
    if not txt or 'steht für' in txt[:400] or 'bezeichnet' in txt[:200] and len(txt)<3000:
        s=api({'action':'query','list':'search','srsearch':title+' Fernsehserie','srlimit':3})
        hits=[h['title'] for h in s.get('query',{}).get('search',[])]
        if hits:
            t,txt=extract(hits[0])
    open(os.path.join(OUT,key+'.txt'),'w').write((t or '')+'\n'+(txt or ''))
    print(key,'->',t,len(txt or ''))
