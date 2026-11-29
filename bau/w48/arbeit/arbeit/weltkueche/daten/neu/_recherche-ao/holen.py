import sys, json, urllib.request, urllib.parse, os, time
out=sys.argv[1]
for t in sys.argv[2:]:
    lang='en'
    if ':' in t and t.split(':')[0] in ('de','es','fr','pt'):
        lang,t=t.split(':',1)
    u=f"https://{lang}.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&redirects=1&format=json&formatversion=2&titles="+urllib.parse.quote(t)
    req=urllib.request.Request(u,headers={'User-Agent':'recipe-research-script/1.0'})
    time.sleep(1.2)
    for k in range(4):
      try:
        d=json.load(urllib.request.urlopen(req,timeout=30)); break
      except Exception as e:
        if '429' in str(e): time.sleep(5*(k+1)); continue
        d=None; break
    try:
        if d is None: raise Exception('fail')
        p=d['query']['pages'][0]
        txt=p.get('extract','') if not p.get('missing') else 'MISSING'
        title=p.get('title',t)
    except Exception as e:
        txt='ERR '+str(e); title=t
    fn=os.path.join(out,(lang+'_'+t).replace('/','_').replace(' ','_')+'.txt')
    open(fn,'w').write(title+'\n'+txt)
    print(lang, t, '->', title, len(txt))
