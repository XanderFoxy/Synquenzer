import json,subprocess,urllib.parse,os,time
d=json.load(open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'achtziger.json')))
titel={}
for s in d['serien']:
    for u in s['quellen']:
        if 'de.wikipedia.org/wiki/' in u:
            titel[urllib.parse.unquote(u.split('/wiki/',1)[1]).replace('_',' ')]=s['id']
ts=list(titel)
fehlt=[];ok=0
for i in range(0,len(ts),40):
    chunk=ts[i:i+40]
    data=urllib.parse.urlencode({'action':'query','titles':'|'.join(chunk),'format':'json','redirects':1})
    for v in range(4):
        r=subprocess.run(['curl','-s','-m','30','-A','fanlexikon-recherche/1.0 (research script)','--data',data,'https://de.wikipedia.org/w/api.php'],capture_output=True,text=True).stdout
        try: j=json.loads(r); break
        except Exception: time.sleep(5); j=None
    if not j: print('Abfrage fehlgeschlagen',r[:200]); continue
    norm={n['from']:n['to'] for n in j['query'].get('normalized',[])}
    for p in j['query']['pages'].values():
        if 'missing' in p: fehlt.append(p['title'])
        else: ok+=1
print('ok',ok,'fehlt',fehlt)
