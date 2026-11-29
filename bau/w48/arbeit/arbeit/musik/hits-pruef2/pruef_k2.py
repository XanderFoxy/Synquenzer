# Wie pruef_k.py, aber für eine Namensliste (Verdachtsfälle)
import json, sys, os, urllib.parse
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pruef_k import hole, eintraege, infobox
D = '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/daten/'
alle = {}
for f, k in (('kuenstler-bis-1979.json', 'kuenstler'), ('kuenstler-1980-1999.json', 'interpreten'), ('kuenstler-ab-2000.json', 'interpreten')):
    for a in json.load(open(D + f))[k]: alle[a['name']] = (f, a)
erg = {}
for name in sys.argv[1:]:
    f, a = alle[name]
    de = [q for q in a.get('quellen', []) if 'de.wikipedia' in q and '/Diskografie' not in q]
    titel = urllib.parse.unquote(de[0].split('/wiki/')[1]).replace('_', ' ') if de else name
    tt, t = hole(titel)
    e = eintraege(t) + infobox(t)
    if 'Diskografie' in t:
        _, t2 = hole(tt + '/Diskografie')
        if len(t2) > 200: e += eintraege(t2) + infobox(t2)
    mitde = sorted(set(x for x in e if x[2] and not x[2].startswith('—')), key=lambda x: (x[0], x[3]))
    eh = a.get('erster_hit_de') or {}
    erg[name] = mitde
    print('##', name, '| Daten:', eh.get('titel'), eh.get('jahr'), eh.get('hoechster_platz'), eh.get('datum_einstieg'))
    for x in mitde[:5]: print('     ', x[:3], x[4][:110])
json.dump(erg, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'verdacht-wiki.json'), 'w'), ensure_ascii=False, indent=1)
