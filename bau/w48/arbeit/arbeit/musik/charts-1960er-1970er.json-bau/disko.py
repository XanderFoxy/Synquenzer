import json, os, re, sys, unicodedata
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from infobox import felder, klar
from auswerten_hilfe import alle_vorlagen
from alben import datum
# disko.py -> disko.json : Erscheinungsdaten aus de-Diskografien ({{Charteintrag}}) bzw. Diskografie-Listen im Interpretenartikel
P = json.load(open('art/disko.json')) if os.path.exists('art/disko.json') else {}
L = json.load(open('lieder_basis.json')); need = set(json.load(open('disko/need.json')))
def n(s):
    s = (s or '').replace('’', "'"); s = unicodedata.normalize('NFKD', s.lower()).encode('ascii', 'ignore').decode()
    s = re.sub(r'\(.*?\)', '', s); s = re.sub(r"'", '', s); return re.sub(r'[^a-z0-9]+', ' ', s).strip()
def gleich(a, b):
    if ' / ' in a and ' / ' in b:
        if {n(x) for x in a.split(' / ')} == {n(x) for x in b.split(' / ')}: return True
    a, b = n(a), n(b)
    return bool(a) and (a == b or (len(a) > 8 and b.startswith(a)) or (len(b) > 8 and a.startswith(b)))
eintraege = {}  # seite -> Liste von Zeilen
for k, v in P.items():
    w = v.get('wikitext') or ''
    if not w or v.get('fehlt'): continue
    rows = []
    heads = [(m.start(), m.group(1)) for m in re.finditer(r'(?m)^=+\s*(.*?)\s*=+\s*$', w)]
    for t in alle_vorlagen(w, ['Charteintrag']):
        p = w.find(t); h = ''
        for hp, ht in heads:
            if hp < p: h = ht
        if re.search(r'(?i)alben|album|kompilation|EPs|boxset|video', h) and not re.search(r'(?i)single', h): continue
        f = felder(t); jahr = klar(f.get('jahr', ''))
        for i in [''] + [str(x) for x in range(2, 12)]:
            ti = f.get('titel' + i)
            if not ti: continue
            an = klar(f.get('anmerkung' + i, ''))
            m = re.search(r'Erstveröffentlichung:\s*([^/;]+?)(?:\s*/|$|;|Verkäufe|Autor|Produzent|Original)', an)
            rows.append(dict(titel=klar(ti), jahr=jahr, album=klar(f.get('album' + i, '')), pos_de=klar(f.get('pos_de' + i, '')), mt_de=klar(f.get('mt_de' + i, '')),
                             wo_de=klar(f.get('wo_de' + i, '')), erst=datum(m.group(1)) if m else None, erst_text=m.group(1).strip() if m else None))
    # einfache Listen: "* 1969: Titel" oder "* 1969 – Titel"
    for m in re.finditer(r'^\*+\s*(19[5-8]\d)\s*[:–-]\s*(.+)$', w, re.M):
        z = klar(m.group(2)); t0 = re.split(r'\s+[/–]\s+|\s*\(', z)[0]
        rows.append(dict(titel=t0, jahr=m.group(1), album='', pos_de='', mt_de='', wo_de='', erst=None, erst_text=None, liste=True))
    eintraege[k] = (v['url'], v['titel'], rows)
out = {}
for l in L:
    if l['nr'] not in need: continue
    ips = [x.split('#')[0] for x in (l.get('interpret_links') or [])][:2] or [l['interpret'].split(' & ')[0].split(' / ')[0]]
    kandid = []
    for ip in ips:
        for s in (ip + '/Diskografie', ip):
            if s in eintraege: kandid.append(s)
    titel = [l['titel']] + l.get('titel_alle', [])
    for s in kandid:
        url, st, rows = eintraege[s]
        treffer = [r for r in rows if any(gleich(r['titel'], t) for t in titel)]
        if not treffer: continue
        # bevorzugt Charteintrag mit Datum, Jahr nahe am Chartjahr
        treffer.sort(key=lambda r: (r.get('liste', False), r['erst'] is None, abs((int(r['jahr']) if r['jahr'].isdigit() else 0) - l['jahr_chart'])))
        r = treffer[0]
        j = r['erst'][0] if r['erst'] else (int(r['jahr']) if r['jahr'].isdigit() else None)
        if not j or abs(j - l['jahr_chart']) > 2: continue
        alb = r['album'] if r['album'] not in ('', '–', '-') else None
        out[str(l['nr'])] = dict(jahr=j, monat=r['erst'][1] if r['erst'] else None, erst_text=r['erst_text'], album=alb, de_platz=int(r['pos_de']) if r['pos_de'].isdigit() else None,
                                 de_dauer=(r['mt_de'] + ' Monate') if r['mt_de'] else ((r['wo_de'] + ' Wochen') if r['wo_de'] else None), url=url, seite=st, art='Diskografie-Liste' if r.get('liste') else 'Charteintrag')
        break
json.dump(out, open('disko.json', 'w'), ensure_ascii=False, indent=1)
print('Diskografie-Treffer', len(out), 'von', len(need))
for k, v in list(out.items())[:400]:
    l = L[int(k)]; print(' ', l['titel'], '|', l['interpret'], '->', v['jahr'], v['monat'], v['album'], v['de_platz'], v['seite'], v['art'])
