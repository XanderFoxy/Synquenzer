import sys,json,urllib.request,urllib.parse,os,re,time
out=sys.argv[1]; lang=sys.argv[2]
for t in sys.argv[3:]:
    q=urllib.parse.urlencode({'action':'query','prop':'revisions','rvprop':'content','rvslots':'main','redirects':1,'titles':t,'format':'json','formatversion':2})
    u=f'https://{lang}.wikipedia.org/w/api.php?'+q
    fn0=os.path.join(out,lang+'_'+re.sub(r'[^\w]+','_',t)[:60]+'.txt')
    if os.path.exists(fn0) and not open(fn0).read().startswith('FEHLER'):
        print(t,'schon da'); continue
    txt='FEHLER'
    for versuch in range(4):
        try:
            req=urllib.request.Request(u,headers={'User-Agent':'buchpruefung/1.0 (research script)'})
            d=json.load(urllib.request.urlopen(req,timeout=30))
            p=d['query']['pages'][0]
            txt=p['revisions'][0]['slots']['main']['content'] if 'revisions' in p else 'FEHLT'
            break
        except Exception as e:
            txt='FEHLER '+str(e); time.sleep(8*(versuch+1))
    time.sleep(2.5)
    fn=os.path.join(out,lang+'_'+re.sub(r'[^\w]+','_',t)[:60]+'.txt')
    open(fn,'w').write(txt)
    print(t, len(txt))
