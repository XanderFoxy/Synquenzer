import json, re, datetime, sys
sys.path.insert(0, '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/nr1-wochen-bau')
from wikitab import tabelle
from parse_us import clean
from baue_json import tnorm
B = '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/nr1-wochen-bau/'
E = json.load(open(B + 'roh/en_de.json', encoding='utf-8'))
MON = {m: i for i, m in enumerate(['January','February','March','April','May','June','July','August','September','October','November','December'], 1)}
en = {}
for y in range(1971, 1980):
    w = E[f'List of number-one hits of {y} (Germany)']['wikitext']
    for m in re.finditer(r'\{\|[^\n]*wikitable[^\n]*\n(.*?)\n\|\}', w, re.S):
        kopf, daten = tabelle(m.group(0))
        if not kopf: continue
        kopf = [clean(k) for k in kopf]
        if not any('date' in k.lower() for k in kopf): continue
        di = [i for i, k in enumerate(kopf) if 'date' in k.lower()][0]
        si = [i for i, k in enumerate(kopf) if k.lower() in ('song', 'title', 'single')][0]
        ai = [i for i, k in enumerate(kopf) if 'artist' in k.lower()][0]
        for z in daten:
            if len(z) <= max(di, si, ai): continue
            dat = clean(re.sub(r'\{\{dts\|([^}]*)\}\}', lambda mm: mm.group(1).replace('|', ' '), z[di]))
            md = re.search(r'(\d+)\s+([A-Z][a-z]+)', dat) or re.search(r'([A-Z][a-z]+)\s+(\d+)', dat)
            if not md: continue
            a, b = md.groups()
            tag, mon = (int(a), MON[b]) if a.isdigit() else (int(b), MON[a])
            en[datetime.date(y, mon, tag).isoformat()] = (clean(z[si]).strip('"“” '), clean(z[ai]))
json.dump(en, open(B + 'en_de_wochen.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
out = json.load(open('/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/daten/nr1-wochen-1950-1979.json', encoding='utf-8'))
abw = 0; fehlt = 0
for x in out['de']:
    if x['rhythmus'] != 'wöchentlich': continue
    e = en.get(x['woche_ab'])
    if not e: fehlt += 1; print('EN FEHLT', x['woche_ab'], x['titel']); continue
    if tnorm(e[0])[:12] != tnorm(x['titel'])[:12]:
        abw += 1; print('ABWEICHUNG', x['woche_ab'], 'de:', x['titel'], '|', x['interpret'], ' en:', e[0], '|', e[1])
print('en-Wochen', len(en), 'Abweichungen', abw, 'fehlend', fehlt)
for d in ['1978-09-18', '1978-09-25', '1978-10-02', '1978-01-02', '1978-01-09']: print(d, en.get(d))
