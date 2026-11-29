import json,glob,os,re,urllib.parse,subprocess,sys
B=os.path.dirname(os.path.abspath(__file__))
urls=set()
for f in glob.glob(os.path.join(B,'??.json')):
    d=json.load(open(f))
    for u in re.split(r'\s*;\s*',d['referenz']['quelle']): urls.add(u.strip())
    for k in d['korrekturen']:
        if k['quelle'].startswith('http'): urls.add(k['quelle'])
    for g in d['neue_gerichte']:
        for q in g['quellen']: urls.add(q['url'])
wiki={}; other=[]
for u in sorted(urls):
    m=re.match(r'https://([a-z]+)\.wikipedia\.org/wiki/(.+)$',u)
    if m: wiki.setdefault(m.group(1),[]).append((urllib.parse.unquote(m.group(2)).replace('_',' '),u))
    else: other.append(u)
bad=[]
for lang,items in wiki.items():
    for i in range(0,len(items),40):
        chunk=items[i:i+40]
        t='|'.join(x[0] for x in chunk)
        api=f'https://{lang}.wikipedia.org/w/api.php?action=query&format=json&redirects=1&titles='+urllib.parse.quote(t)
        r=subprocess.run(['curl','-s','-A','weltkueche-check/1.0','--max-time','30',api],capture_output=True,text=True)
        try: j=json.loads(r.stdout)
        except Exception: print('APIFEHLER',lang,r.stdout[:200]); continue
        norm={x['from']:x['to'] for x in j['query'].get('normalized',[])}
        missing={p['title'] for p in j['query']['pages'].values() if 'missing' in p or 'invalid' in p}
        for title,u in chunk:
            tt=norm.get(title,title)
            if tt in missing: bad.append(u)
for u in other:
    r=subprocess.run(['curl','-s','-o','/dev/null','-w','%{http_code}','-L','-A','Mozilla/5.0','--max-time','25',u],capture_output=True,text=True)
    if r.stdout not in ('200',): bad.append(u+'  ['+r.stdout+']')
print('geprueft',len(urls),'wiki',sum(len(v) for v in wiki.values()),'andere',len(other))
for b in bad: print('NICHT OK',b)
