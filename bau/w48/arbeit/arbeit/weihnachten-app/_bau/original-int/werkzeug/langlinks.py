import sys, json, time, urllib.request, urllib.parse
UA = 'Mozilla/5.0 (compatible; generic-research-client/1.0)'
def get(url):
    for i in range(4):
        try:
            return urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA}), timeout=25).read()
        except Exception as e:
            err = e; time.sleep(3 * (i + 1))
    raise err
out = {}
for t in sys.argv[2:]:
    lang, titel = t.split(':', 1)
    u = f'https://{lang}.wikipedia.org/w/api.php?action=query&titles={urllib.parse.quote(titel)}&prop=langlinks&lllimit=500&redirects=1&format=json'
    d = json.loads(get(u))
    for p in d['query']['pages'].values():
        out[t] = [(l['lang'], l['*']) for l in p.get('langlinks', [])]
    time.sleep(1)
json.dump(out, open(sys.argv[1], 'w'), ensure_ascii=False, indent=1)
for k, v in out.items(): print(k, len(v))
