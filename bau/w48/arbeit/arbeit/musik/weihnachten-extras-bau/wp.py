# Hilfsskript: Wikipedia-API (Suche / Wikitext) mit Wiederholung
import sys, json, time, urllib.request, urllib.parse
def api(lang, params):
    params = dict(params); params['format']='json'
    url = f"https://{lang}.wikipedia.org/w/api.php?" + urllib.parse.urlencode(params)
    for i in range(5):
        try:
            req = urllib.request.Request(url, headers={'User-Agent':'LernApp-Recherche/1.0 (privat, nicht-kommerziell)'})
            with urllib.request.urlopen(req, timeout=20) as r:
                return json.loads(r.read().decode())
        except Exception as e:
            time.sleep(2+i*2)
    return None
if __name__=='__main__':
    mode, lang = sys.argv[1], sys.argv[2]
    if mode=='search':
        for q in sys.argv[3:]:
            d = api(lang, {'action':'query','list':'search','srsearch':q,'srlimit':5})
            print('==',q); 
            if d: [print('  ',x['title']) for x in d['query']['search']]
            time.sleep(1)
    elif mode=='wikitext':
        t = sys.argv[3]
        d = api(lang, {'action':'parse','page':t,'prop':'wikitext','redirects':1})
        print(d['parse']['wikitext']['*'] if d and 'parse' in d else 'FEHLER '+json.dumps(d)[:300])
