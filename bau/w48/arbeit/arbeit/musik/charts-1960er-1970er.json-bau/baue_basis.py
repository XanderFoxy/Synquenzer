import json, re, unicodedata
# baue_basis.py -> lieder_basis.json : DE-Nr.-1 + DE-Jahreshitparade Top 10 + US Year-End Top 10 (1960-1979), Dubletten zusammengeführt
def norm(s):
    s = s.replace('’', "'").replace('`', "'")
    s = unicodedata.normalize('NFKD', s.lower()).encode('ascii', 'ignore').decode()
    s = re.sub(r'\(.*?\)', '', s); s = s.replace('&', 'and'); s = re.sub(r"'", '', s); s = re.sub(r'\bnothin\b', 'nothing', s)
    return re.sub(r'[^a-z0-9]+', ' ', s).strip()
def ikey(i):
    i = norm(i.split(' / ')[0]); i = re.sub(r'^the ', '', i); return i.split(' ')[0] if i else ''
nr1 = json.load(open('nr1_de.json')); jh = json.load(open('jahr_de.json')); bb = json.load(open('bb_top12.json'))
lieder = []; idx = {}
def finde(titel, interpret):
    k = (norm(titel), ikey(interpret))
    if k in idx: return idx[k]
    # Titel ohne Zusatz nach " / "
    k2 = (norm(titel.split(' / ')[0]), ikey(interpret))
    return idx.get(k2)
def neu(d):
    lieder.append(d); n = len(lieder) - 1
    for t in [d['titel']] + d.get('titel_alle', []):
        idx[(norm(t), ikey(d['interpret']))] = n
        idx[(norm(t.split(' / ')[0]), ikey(d['interpret']))] = n
    return n
for r in nr1:
    t = r['titel']
    if r['weitere'] and ' / ' in t: t = t.split(' / ')[0].strip()
    if ' // ' in t: t = t.split(' // ')[0].strip()
    jahr = int(r['erst_nr1'][:4])
    if jahr < 1960: jahr = 1960  # Marina: Nr. 1 ab Dez. 1959, Lauf bis Feb. 1960
    neu(dict(titel=t, interpret=r['interpret'], jahr_chart=jahr, quelle_liste='de_nr1', de_nr1=dict(erst=r['erst_nr1'], wochen=r['wochen_nr1'], tage=r['tage_nr1'], insges_text=r['insges_text'], laeufe=r['laeufe']),
             weitere_fassungen=r['weitere'], titel_alle=r['titel_alle'], de_link=r['titel_link'], autor=r['autor'], de_jahr=[], us_jahr=None, interpret_links=r['interpret_links']))
for y, liste in jh.items():
    for e in liste:
        ip = e['interpret'].split(' / ')[0]
        t = e['titel'].split(' / ')[0] if ' / ' in e['interpret'] else e['titel']
        n = finde(t, ip)
        if n is None:
            n = neu(dict(titel=t, interpret=ip, jahr_chart=int(y), quelle_liste='de_jahr', de_nr1=None, weitere_fassungen=[x for x in e['interpret'].split(' / ')[1:]], titel_alle=[e['titel']],
                         de_link=e['titel_link'], autor=e.get('autor', ''), de_jahr=[], us_jahr=None, interpret_links=e.get('interpret_links', [])))
        lieder[n]['de_jahr'].append(dict(jahr=int(y), platz=e['pos']))
        if not lieder[n]['de_link']: lieder[n]['de_link'] = e['titel_link']
for y, liste in bb.items():
    for e in liste:
        if e['pos'] > 10: continue
        t = e['titel'].split('"/"')[0]
        n = finde(t, e['interpret'])
        if n is None:
            n = neu(dict(titel=t, interpret=e['interpret'], jahr_chart=int(y), quelle_liste='us_jahr', de_nr1=None, weitere_fassungen=[], titel_alle=[e['titel']], de_link=None, autor='', de_jahr=[], us_jahr=None, interpret_links=[], interpret_links_en=e.get('interpret_links', [])))
        if lieder[n]['us_jahr'] is None: lieder[n]['us_jahr'] = dict(jahr=int(y), platz=e['pos'])
        lieder[n]['en_link'] = e['titel_link']
for i, l in enumerate(lieder): l['nr'] = i
if __name__ != '__main__': raise SystemExit
json.dump(lieder, open('lieder_basis.json', 'w'), ensure_ascii=False, indent=1)
from collections import Counter
print(len(lieder), Counter(l['quelle_liste'] for l in lieder))
print('DE-Nr1 auch US-Top10:', sum(1 for l in lieder if l['de_nr1'] and l['us_jahr']))
print('ohne de_link:', sum(1 for l in lieder if not l['de_link']), 'ohne en_link:', sum(1 for l in lieder if not l.get('en_link')))
for l in lieder:
    if l['quelle_liste'] == 'de_jahr': print('JH', l['jahr_chart'], l['titel'], '|', l['interpret'], '|', l['de_link'])
