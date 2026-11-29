import json,urllib.request,urllib.parse,time,sys
UA={'User-Agent':'recipe-research-script/1.0'}
def api(host,q):
    for k in range(6):
        try: return json.load(urllib.request.urlopen(urllib.request.Request(f'https://{host}/w/api.php?'+q,headers=UA),timeout=30))
        except urllib.error.HTTPError as e:
            if e.code==429: time.sleep(12*(k+1)); continue
            return {'err':e.code}
        except Exception as e: return {'err':str(e)[:60]}
    return {'err':'429'}
for a in sys.argv[1:]:
    kind,host,s=a.split('::')
    time.sleep(4)
    if kind=='s':
        d=api(host,'action=query&list=search&format=json&srlimit=5&srsearch='+urllib.parse.quote(s))
        print('SUCHE',host,s,[x['title'] for x in d.get('query',{}).get('search',[])], d.get('err',''),flush=True)
    else:
        lang,t=s.split(':',1)
        d=api(host,'action=query&format=json&formatversion=2&redirects=1&prop=langlinks&lllang='+lang+'&titles='+urllib.parse.quote(t))
        ps=d.get('query',{}).get('pages',[])
        print('LL',t,lang,[x['title'] for p in ps for x in p.get('langlinks',[])], d.get('err',''),flush=True)
