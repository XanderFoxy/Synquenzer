import json, datetime, sys
sys.path.insert(0, '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/nr1-wochen-bau')
from baue_json import tnorm
B = '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/nr1-wochen-bau/'
en = json.load(open(B + 'en_de_wochen.json', encoding='utf-8'))
out = json.load(open('/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/daten/nr1-wochen-1950-1979.json', encoding='utf-8'))
D = datetime.date; T = datetime.timedelta
for off in (0, 4, -3, 11):
    ok = ab = fe = 0; liste = []
    for x in out['de']:
        if x['rhythmus'] != 'wöchentlich': continue
        d = D.fromisoformat(x['woche_ab']); e = en.get((d + T(off)).isoformat()) if d.year <= 1975 or off == 0 else en.get(d.isoformat())
        if not e: fe += 1; continue
        if tnorm(e[0])[:10] == tnorm(x['titel'])[:10]: ok += 1
        else: ab += 1; liste.append((x['woche_ab'], x['titel'], e[0]))
    print('Versatz', off, 'gleich', ok, 'anders', ab, 'fehlt', fe)
    if off == 4 or off == -3:
        for l in liste: print('   ', l)
