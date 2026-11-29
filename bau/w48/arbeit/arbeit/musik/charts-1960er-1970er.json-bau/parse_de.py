import json, re, datetime
# parse_de.py -> nr1_de.json (Nr.-1-Lieder DE 1960-1979, zusammengefasst) + jahr_de.json (Jahreshitparade Top 10)
MON = {'Januar':1,'Februar':2,'März':3,'April':4,'Mai':5,'Juni':6,'Juli':7,'August':8,'September':9,'Oktober':10,'November':11,'Dezember':12}
def clean(s):
    s = re.sub(r'<ref[^>]*/>', '', s); s = re.sub(r'<ref.*?</ref>', '', s, flags=re.S); s = re.sub(r'<!--.*?-->', '', s, flags=re.S)
    s = re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]', r'\1', s); s = re.sub(r"''+", "", s); s = s.replace('&nbsp;', ' ')
    return re.sub(r'\s+', ' ', s).strip()
def links(s):
    return [m for m in re.findall(r'\[\[([^|\]]*)', s)]
def d(tag, mon, jahr):
    return datetime.date(int(jahr), MON[mon], int(tag))
L = json.load(open('listen/de_listen.json'))
zeilen = []; jahrliste = {}
for y in range(1960, 1980):
    w = L[f'Liste der Nummer-eins-Hits in Deutschland ({y})']['wikitext']
    if '{{Nummer-eins-Hits Zeile' in w:
        a = w.find('== Singles'); b = w.find('== Alben'); b = b if b > 0 else w.find('== Jahreshitparade')
        for z in re.findall(r'\{\{Nummer-eins-Hits Zeile(.*?)\n\s*\}\}', w[a:b], re.S):
            f = dict((k.strip(), v.strip()) for k, v in re.findall(r'\|\s*(\w+)\s*=([^\n]*)', z))
            ti = f.get('Titel', ''); ip = f.get('Interpret', '')
            zeilen.append(dict(listjahr=y, ein=f['Chartein'], aus=f['Chartaus'], insges=f.get('Insges', ''), titel=clean(ti),
                               titel_link=(links(ti) or [None])[0], interpret=clean(ip), interpret_links=links(ip), weitere=[],
                               autor=clean(f.get('Autor', '')), info=clean(f.get('Info', ''))))
    i = w.find('Jahreshitparade')
    if '{{Jahreshitparaden Zeile' in w[i:]:
        for z in re.findall(r'\{\{Jahreshitparaden Zeile(.*?)\}\}\s*(?=\{\{Jahreshitparaden|\}\}|$)', w[i:], re.S):
            f = dict((k.strip(), v.strip()) for k, v in re.findall(r'\|\s*(\w+)\s*=([^\n]*)', z))
            if 'Position' in f:
                jahrliste.setdefault(y, []).append(dict(pos=int(f['Position']), titel=clean(f.get('Single', '')), titel_link=(links(f.get('Single', '')) or [None])[0],
                                                        interpret=clean(f.get('InterpretS', '')), interpret_links=links(f.get('InterpretS', '')), autor=clean(f.get('Autor', ''))))
    if '{{Nummer-eins-Hits Zeile' not in w:
        # Aufzählungsformat 1960-1971
        a = w.find('Singles'); b = w.find('| width="50%" |', w.find('|width="50%"|') + 20 if '|width="50%"|' in w else a + 50)
        teil = w[a:]
        # Singles-Spalte endet beim zweiten Spaltenbeginn
        m2 = [m.start() for m in re.finditer(r'\n\|\s*width="\d+%"\s*\|', teil)]
        if len(m2) >= 2: teil = teil[:m2[1]]
        else:
            e = teil.find('\n|}\n\n=='); e2 = teil.find('== Jahreshitparade')
            teil = teil[:min([x for x in [e2] if x > 0] or [len(teil)])]
        zl = teil.split('\n')
        for k, line in enumerate(zl):
            if line.startswith('* ') and k + 1 < len(zl) and zl[k + 1].startswith('**'):
                kopf = line[2:]
                if ':' in kopf and "'''" in kopf:
                    ip_raw, ti_raw = re.split(r"'''\s*:\s*''", kopf, maxsplit=1) if re.search(r"'''\s*:\s*''", kopf) else kopf.split(':', 1)
                    ip_raw = ip_raw + "'''"; ti_raw = "''" + ti_raw
                else:
                    continue
                ips = [clean(x) for x in re.split(r"'''\s*/\s*'''", ip_raw)]
                tis = [x for x in re.split(r"''\s*/\s*''", ti_raw)]
                dz = zl[k + 1]
                m = re.search(r'\((\d+)\.\s*(\w+)\s*(\d{4})?\s*[–-]\s*(\d+)\.\s*(\w+)\s*(\d{4})?', dz)
                if not m:
                    print('KEIN DATUM', y, dz); continue
                t1, m1, j1, t2, mm2, j2 = m.groups()
                j1 = j1 or (j2 if j2 and int(j2) < y + 1 and MON[m1] > MON[mm2] and False else None) or y
                if j2 is None: j2 = y
                if int(j1) > int(j2): j1 = int(j2) - 1
                ein = d(t1, m1, j1); aus = d(t2, mm2, j2)
                if ein > aus: ein = d(t1, m1, int(j2) - 1)
                ins = re.search(r'insgesamt ([\d½]+\s*\w+)', dz)
                dauer = re.match(r'\*\*\s*([\d½]+\s*\w+)', dz)
                zeilen.append(dict(listjahr=y, ein=ein.isoformat(), aus=aus.isoformat(), insges=ins.group(1) if ins else '', dauer=dauer.group(1) if dauer else '',
                                   titel=clean(tis[0]), titel_link=(links(tis[0]) or [None])[0], titel_alle=[clean(x) for x in tis],
                                   interpret=ips[0], interpret_links=links(ip_raw.split("'''/'''")[0].split("''' / '''")[0]), weitere=ips[1:], autor='', info=''))
    if '{{Jahreshitparaden Zeile' not in w[i:]:
        i = w.find('== Jahreshitparade')
        for pos, line in enumerate([l for l in w[i:].split('\n') if l.startswith('# ')], start=1):
            if pos > 10: break
            mm = re.match(r"#\s*(?:''')?(.*?)(?:''')?\s*(?:–|:|-)\s*''(.*?)''\s*$", line.strip())
            if mm:
                jahrliste.setdefault(y, []).append(dict(pos=pos, titel=clean(mm.group(2)), titel_link=(links(mm.group(2)) or [None])[0], interpret=clean(mm.group(1)), interpret_links=links(mm.group(1)), autor=''))
            else:
                print('JH?', y, line)
# zusammenfassen je Lied
def key(t, i):
    t = re.sub(r'\(.*?\)', '', t.lower()); t = re.sub(r'[^a-z0-9äöüß]+', ' ', t).strip()
    return t
songs = {}
for r in zeilen:
    k = key(r['titel'], r['interpret'])
    s = songs.setdefault(k, dict(titel=r['titel'], interpret=r['interpret'], titel_link=r['titel_link'], interpret_links=r['interpret_links'], weitere=set(r['weitere']),
                                autor=r['autor'], laeufe=set(), insges=r['insges'], titel_alle=r.get('titel_alle', [r['titel']])))
    s['laeufe'].add((r['ein'], r['aus'])); s['weitere'] |= set(r['weitere'])
    s['titel_link'] = s['titel_link'] or r['titel_link']; s['autor'] = s['autor'] or r['autor']
    if r['insges']: s['insges'] = r['insges']
res = []
for s in songs.values():
    l = sorted(s['laeufe'])
    tage = sum((datetime.date.fromisoformat(b) - datetime.date.fromisoformat(a)).days + 1 for a, b in l)
    erst = l[0][0]
    wochen = round(tage / 7)
    ins = s['insges']
    if ins and re.fullmatch(r'\d+', ins): wochen = int(ins)
    elif ins and 'Woche' in ins: wochen = int(re.match(r'\d+', ins).group(0))
    res.append(dict(titel=s['titel'], interpret=s['interpret'], titel_link=s['titel_link'], interpret_links=s['interpret_links'], weitere=sorted(s['weitere']),
                    titel_alle=s['titel_alle'], autor=s['autor'], erst_nr1=erst, wochen_nr1=wochen, tage_nr1=tage, insges_text=ins, laeufe=l))
res.sort(key=lambda x: x['erst_nr1'])
# Läufe, die vor 1960 begannen (Marina) bleiben drin; Lieder mit Start ab 1980 raus
res = [r for r in res if r['interpret'] not in ('Soundtrack','Verschiedene Interpreten') and r['erst_nr1'] < '1980-01-01' and max(b for a, b in r['laeufe']) >= '1960-01-01']
json.dump(res, open('nr1_de.json', 'w'), ensure_ascii=False, indent=1)
json.dump(jahrliste, open('jahr_de.json', 'w'), ensure_ascii=False, indent=1)
for r in res: print(r['erst_nr1'], r['wochen_nr1'], r['titel'], '|', r['interpret'], '|', r['titel_link'], '|', r['weitere'])
print(len(res), {y: len(v) for y, v in jahrliste.items()})
