import json, sys, os, re, time, urllib.request, urllib.parse, unicodedata
# suche2.py eingabe.json ziel.json : je Lied eine Volltextsuche (de oder en), speichert die 6 besten Treffer; Fehler werden NICHT als "kein Treffer" gespeichert
ein, ziel = sys.argv[1], sys.argv[2]
items = json.load(open(ein)); res = json.load(open(ziel)) if os.path.exists(ziel) else {}
DEUTSCH = re.compile(r'[äöüßÄÖÜ]|\b(der|die|das|und|ich|du|ein|eine|mein|dein|nicht|wir|ist|mit|vom|lass|wenn|kein|zwei|weiße|liebe|sonne|herz|nach|schön|land|mann|nur|wie)\b', re.I)
def get(lang, q):
    url = f"https://{lang}.wikipedia.org/w/api.php?" + urllib.parse.urlencode({"action": "query", "format": "json", "list": "search", "srsearch": q, "srlimit": "6", "srprop": ""})
    for v in range(12):
        try:
            return json.load(urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "musik-recherche/1.0 (research script)"}), timeout=60))["query"]["search"]
        except Exception as e:
            print("warte", e, file=sys.stderr); time.sleep(8 * (v + 1))
    return None
for it in items:
    k = it['key']
    if k in res: continue
    lang = 'de' if DEUTSCH.search(it['titel'] + ' ' + it['interpret']) else 'en'
    kern = re.sub(r'\(.*?\)', '', it['titel']).strip()
    r = get(lang, '"' + kern + '" ' + it['interpret'])
    if r is None: continue
    if not r:
        r2 = get(lang, f'{it["titel"]} {it["interpret"]}'); r = r2 if r2 else []
    res[k] = {'lang': lang, 'treffer': [x['title'] for x in r]}
    json.dump(res, open(ziel, 'w'), ensure_ascii=False, indent=0)
    print(it['titel'], '|', it['interpret'], '->', lang, res[k]['treffer'][:3], file=sys.stderr)
    time.sleep(2.5)
print('fertig', len(res))
