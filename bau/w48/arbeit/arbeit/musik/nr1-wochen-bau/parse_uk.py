import json, re, datetime
# parse_uk.py -> uk_wochen.json: UK-Nr.-1 je Woche 14.11.1952–1959 aus en-Wiki "List of UK singles chart number ones of the 1950s"
B = '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/nr1-wochen-bau/'
d = json.load(open(B + 'roh/en.json', encoding='utf-8'))['List of UK Singles Chart number ones of the 1950s']
w = d['wikitext']; url = d['url']
def tmpl_sortname(s):
    # {{sortname|Al|Martino}} -> Al Martino ; {{sortname|The|Garden of Eden|link}} -> The Garden of Eden ; {{sort|Everly Brothers|[[The Everly Brothers]]}} -> 2nd
    s = re.sub(r'\{\{sortname\|([^|}]*)\|([^|}]*)(?:\|[^}]*)?\}\}', lambda m: (m.group(1) + ' ' + m.group(2)).strip(), s)
    s = re.sub(r'\{\{sort\|[^|}]*\|(\[\[[^\]]*\]\]|[^}]*)\}\}', r'\1', s)
    return s
def clean(s):
    s = re.sub(r'<ref[^>]*/>', '', s); s = re.sub(r'<ref.*?</ref>', '', s, flags=re.S); s = re.sub(r'\{\{#tag:ref.*$', '', s, flags=re.S)
    s = tmpl_sortname(s); s = re.sub(r'\{\{[^{}]*\}\}', '', s)
    s = re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]', r'\1', s); s = s.replace("''", '').replace('&nbsp;', ' ')
    return re.sub(r'\s+', ' ', s).strip()
i = w.find('{{anchor|1952}}'); j = w.find('\n|}', i); t = w[i:j]
laeufe = []
for r in t.split('\n|-'):
    m = re.search(r'\{\{dts\|format=dmy\|(\d{4})\|(\d+)\|(\d+)\}\}', r)
    if not m: continue
    start = datetime.date(int(m.group(1)), int(m.group(2)), int(m.group(3)))
    zeilen = r.split('\n')
    z = [x for x in zeilen if x.startswith('|') and not x.startswith('|-')]
    kopf = z[0][1:]
    teile = kopf.split('||')
    artist = clean(teile[0]); single = clean(teile[1]) if len(teile) > 1 else ''
    # Wochen: Zahl nach dem versteckten Sortier-span und dem {{0|...}}
    rest = r[m.end():]
    rest = re.sub(r'<span style="display:none">[^<]*</span>', '', rest); rest = re.sub(r'\{\{0\|<sup>\[nb \d+\]</sup>\}\}', '', rest)
    mw = re.search(r'\|\|\s*align="center"[^|]*\|\s*(\d+)', rest)
    weeks = int(mw.group(1))
    geteilt = 'lightgreen' in r
    laeufe.append(dict(start=start.isoformat(), wochen=weeks, interpret=artist, titel=single.replace('"', '').strip(), geteilt=geteilt))
woche = {}
for l in laeufe:
    s = datetime.date.fromisoformat(l['start'])
    for k in range(l['wochen']):
        woche.setdefault((s + datetime.timedelta(7*k)).isoformat(), []).append(l)
json.dump(dict(url=url, laeufe=laeufe, wochen={k: [dict(titel=x['titel'], interpret=x['interpret']) for x in v] for k, v in sorted(woche.items())}),
          open(B + 'uk_wochen.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
ds = sorted(woche)
print('Läufe', len(laeufe), 'Wochen', len(ds), ds[0], ds[-1])
for a, b in zip(ds, ds[1:]):
    if (datetime.date.fromisoformat(b) - datetime.date.fromisoformat(a)).days != 7: print('ABSTAND', a, b)
for k, v in sorted(woche.items()):
    if len(v) > 1: print('GETEILT', k, [x['titel'] + ' – ' + x['interpret'] for x in v])
for l in laeufe[:5] + laeufe[-3:]: print(l)
