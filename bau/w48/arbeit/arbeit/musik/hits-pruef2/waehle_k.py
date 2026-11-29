import json, random
D = '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/daten/'
random.seed(4711)
aus = []
for f, k in (('kuenstler-bis-1979.json', 'kuenstler'), ('kuenstler-1980-1999.json', 'interpreten'), ('kuenstler-ab-2000.json', 'interpreten')):
    L = json.load(open(D + f))[k]
    mit = [x for x in L if x.get('erster_hit_de')]
    ohne = [x for x in L if not x.get('erster_hit_de')]
    w = random.sample(mit, 9) + random.sample(ohne, 1) if ohne else random.sample(mit, 10)
    for x in w:
        e = x.get('erster_hit_de') or {}
        v = x.get('vorher') or {}
        aus.append({'datei': f, 'name': x['name'], 'aktiv_seit': x.get('aktiv_seit'), 'erster_hit': e.get('titel'), 'jahr': e.get('jahr'),
                    'platz': e.get('hoechster_platz'), 'vorher': v, 'durchbruch': x.get('durchbruch'),
                    'quellen': [q for q in x.get('quellen', []) if 'wikipedia' in q][:4]})
json.dump(aus, open('steckbrief-stichproben.json', 'w'), ensure_ascii=False, indent=1)
for a in aus: print(a['datei'][10:14], '|', a['name'], '|', a['aktiv_seit'], '|', a['erster_hit'], a['jahr'], a['platz'], '|', json.dumps(a['vorher'], ensure_ascii=False)[:230])
