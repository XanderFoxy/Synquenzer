import sys, json, re, unicodedata
sys.path.insert(0, sys.argv[1]); import charteintrag as c
F = sys.argv[2]
t = open(F + '/recherche-bohlen/roh/de-diskografie.wiki').read()
E = [e for e in c.parse(t) if e['abschnitt'] == 'Autorenbeteiligungen und Produktionen']
def n(s): s = unicodedata.normalize('NFKD', s.lower()); return re.sub(r'[^a-z0-9]', '', s)
d = json.load(open(F + '/recherche-bohlen/bohlen-produktionen.json'))
L = d['lieder']
idx = {}
for e in E:
    idx.setdefault(n(e['titel']), []).append(e)
prob = []
treffer = 0
for l in L:
    if not l.get('chart_de'): continue
    cands = idx.get(n(l['titel']), [])
    cands = [e for e in cands if n(l['interpret'])[:5] in n(e['interpret']) or n(e['interpret'])[:5] in n(l['interpret'])] or cands
    if not cands:
        prob.append(('KEIN_DISKO', l['id'], l['interpret'], l['titel'], l['jahr'], l['chart_de'])); continue
    treffer += 1
    e = min(cands, key=lambda e: abs(int(e['jahr'] or 0) - l['jahr']))
    ej = int((e['datum'] or e['jahr'] or '0')[:4])
    if e['pos_de'] != l['chart_de']['platz']:
        prob.append(('PLATZ', l['id'], l['interpret'], l['titel'], l['jahr'], l['chart_de'], e['pos_de'], e['jahr']))
    if ej != l['jahr']:
        prob.append(('JAHR', l['id'], l['interpret'], l['titel'], 'site', l['jahr'], 'disko', e['jahr'], e['datum']))
print('Chart-Lieder:', sum(1 for l in L if l.get('chart_de')), 'davon in Disko gefunden', treffer)
for p in prob: print(p)
