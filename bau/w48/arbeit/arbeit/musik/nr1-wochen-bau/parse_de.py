import json, re, datetime, calendar, sys
# parse_de.py -> de_laeufe.json: alle Nr.-1-Läufe DE 1954–1979 aus de-Wiki-Jahreslisten (Singles)
B = '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/'
MON = {'Januar':1,'Februar':2,'März':3,'April':4,'Mai':5,'Juni':6,'Juli':7,'August':8,'September':9,'Oktober':10,'November':11,'Dezember':12}
def clean(s):
    s = re.sub(r'<ref[^>]*/>', '', s); s = re.sub(r'<ref.*?</ref>', '', s, flags=re.S|re.I); s = re.sub(r'<!--.*?-->', '', s, flags=re.S)
    s = re.sub(r'\{\{[^{}]*\}\}', '', s)
    s = re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]', r'\1', s); s = re.sub(r"'''?", "", s); s = s.replace('&nbsp;', ' ')
    return re.sub(r'\s+', ' ', s).strip()
def links(s): return re.findall(r'\[\[([^|\]]*)', s)
L = {}
L.update(json.load(open(B + 'charts-1960er-1970er.json-bau/listen/de_listen.json', encoding='utf-8')))
L.update(json.load(open(B + 'nr1-wochen-bau/roh/de.json', encoding='utf-8')))
laeufe = []; warn = []
def monatsende(j, m): return datetime.date(j, m, calendar.monthrange(j, m)[1])
for y in range(1954, 1980):
    t = f'Liste der Nummer-eins-Hits in Deutschland ({y})'
    w = L[t]['wikitext']; url = L[t]['url']
    if '{{Nummer-eins-Hits Zeile' in w:
        a = w.find('== Singles'); a = a if a >= 0 else 0
        b = w.find('== Alben'); b = b if b > 0 else len(w)
        for z in re.findall(r'\{\{Nummer-eins-Hits Zeile(.*?)\n\s*\}\}', w[a:b], re.S):
            f = dict((k.strip(), v.strip()) for k, v in re.findall(r'\|\s*(\w+)\s*=([^\n]*)', z))
            e, au = f['Chartein'], f['Chartaus']
            if re.fullmatch(r'\d{4}-\d{2}', e):
                ein = datetime.date(int(e[:4]), int(e[5:]), 1); aus = monatsende(int(au[:4]), int(au[5:]))
            else:
                ein = datetime.date.fromisoformat(e); aus = datetime.date.fromisoformat(au)
            ti = f.get('Titel', ''); ip = f.get('Interpret', '')
            laeufe.append(dict(listjahr=y, quelle=url, ein=ein.isoformat(), aus=aus.isoformat(), titel=clean(ti), interpret=clean(ip),
                               interpret_links=links(ip), weitere=[], roh=None))
    else:
        i = w.find('Singles'); zl = w[i:].split('\n'); gesehen = False
        for k, line in enumerate(zl):
            if line.startswith('* '):
                gesehen = True
                if k + 1 >= len(zl) or not zl[k+1].startswith('**'): warn.append(('ohne Datum', y, line)); continue
                kopf = line[2:]
                m = re.search(r"'''\s*(?::|–|-)\s*''(?!')", kopf)
                if not m: warn.append(('kopf?', y, line)); continue
                ip_raw = kopf[:m.start()] + "'''"; ti_raw = kopf[m.end()-2:]
                ipg = re.split(r"'''\s*//\s*'''", ip_raw); tig = re.split(r"\s*//\s*", ti_raw)
                ips = [x for x in re.split(r"'''\s*/\s*'''", ipg[0])]
                tis = [x for x in re.split(r"''\s*/\s*''", tig[0])]
                if len(tis) == 1 and len(ips) > 1:
                    teile = clean(tis[0]).split(' / ')
                    tis_c = teile if len(teile) == len(ips) else [clean(tis[0])] * len(ips)
                else:
                    tis_c = [clean(x) for x in tis]
                    while len(tis_c) < len(ips): tis_c.append(tis_c[-1])
                haupt_t = tis_c[0] if len(ips) > 1 else ' / '.join(tis_c) if len(tis) > 1 and len(ips) == 1 else tis_c[0]
                weitere = [f'{clean(p)}: {tt}' if tt != haupt_t else clean(p) for p, tt in zip(ips[1:], tis_c[1:])]
                for g_ip, g_ti in zip(ipg[1:], tig[1:]):
                    for p in re.split(r"'''\s*/\s*'''", g_ip): weitere.append(f'{clean(p)}: {clean(g_ti)}')
                dz = zl[k+1]
                md = re.search(r'\((\d+)\.\s*([A-Za-zäöüÄÖÜ]+)\s*(\d{4})?\s*(?:[–-]|:)\s*(\d+)\.\s*([A-Za-zäöüÄÖÜ]+)\s*(\d{4})?', dz)
                if not md: warn.append(('Datum?', y, dz)); continue
                t1, m1, j1, t2, m2, j2 = md.groups()
                j2 = int(j2) if j2 else y
                j1 = int(j1) if j1 else (j2 - 1 if MON[m1] > MON[m2] else j2)
                ein = datetime.date(j1, MON[m1], int(t1)); aus = datetime.date(j2, MON[m2], int(t2))
                laeufe.append(dict(listjahr=y, quelle=url, ein=ein.isoformat(), aus=aus.isoformat(), titel=haupt_t, interpret=clean(ips[0]),
                                   interpret_links=links(ips[0]), weitere=weitere, roh=line + ' || ' + dz))
            elif gesehen and (line.startswith('|') or line.startswith('{|') or line.startswith('==')):
                break
json.dump(laeufe, open(B + 'nr1-wochen-bau/de_laeufe.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
for x in warn: print('WARN', x)
for r in laeufe: print(r['listjahr'], r['ein'], r['aus'], r['titel'], '|', r['interpret'], '|', r['weitere'])
print(len(laeufe))
