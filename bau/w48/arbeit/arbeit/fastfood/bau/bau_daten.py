#!/usr/bin/env python3
"""Nachgebaut – Daten für die App bauen.
Liest ../daten/fastfood_teil1.json, dessert-getraenke.json, rahmen.json und schreibt
../app/daten/index.json (klein, für Liste + Suche), k-<kategorie>.json (ganze Rezepte, erst bei Bedarf geladen),
grund.json (Grundrezepte + Techniken) und info.json (Hinweise, Sicherheit).
Prüft dabei: keine Markennamen in Oberflächen-Texten (außer im Feld 'v' = Vorbild), alle Verweise auflösbar.
Aufruf: python3 bau_daten.py
"""
import json, re, sys, os, unicodedata
from motive import MOTIV

HIER = os.path.dirname(os.path.abspath(__file__))
DATEN = os.path.join(HIER, '..', 'daten')
ZIEL = os.path.join(HIER, '..', 'app', 'daten')
os.makedirs(ZIEL, exist_ok=True)

T1 = json.load(open(os.path.join(DATEN, 'fastfood_teil1.json'), encoding='utf-8'))
T2 = json.load(open(os.path.join(DATEN, 'dessert-getraenke.json'), encoding='utf-8'))
RA = json.load(open(os.path.join(DATEN, 'rahmen.json'), encoding='utf-8'))

FEHLER = []

KATEGORIEN = [
    {'id': 'burger', 'n': 'Burger', 'kurz': 'Rind und vegetarisch'},
    {'id': 'huhn_fisch', 'n': 'Hähnchen und Fisch', 'kurz': 'Knusprig paniert'},
    {'id': 'beilagen', 'n': 'Beilagen', 'kurz': 'Pommes, Nuggets, Rösti'},
    {'id': 'saucen', 'n': 'Saucen', 'kurz': 'Dips zum Selbstrühren'},
    {'id': 'fruehstueck', 'n': 'Frühstück', 'kurz': 'Muffins und Pfannkuchen'},
    {'id': 'eis_dessert', 'n': 'Eis und Desserts', 'kurz': 'Softeis, Taschen, Muffins'},
    {'id': 'shakes', 'n': 'Shakes', 'kurz': 'Dick und kalt'},
    {'id': 'getraenke', 'n': 'Getränke', 'kurz': 'Café und Limos'},
]
# Nuggets sind in der Kette eine Beilage/Snack-Größe – bei uns unter Hähnchen (dort sucht man sie).
KAT_T1 = {'rind': 'burger', 'veggie': 'burger', 'huhn': 'huhn_fisch', 'fisch': 'huhn_fisch',
          'beilage': 'beilagen', 'sauce': 'saucen', 'fruehstueck': 'fruehstueck'}
KAT_T2 = {'eis': 'eis_dessert', 'gebaeck': 'eis_dessert', 'shake': 'shakes', 'kaffee': 'getraenke', 'limo': 'getraenke'}

# ---------- Marken neutralisieren (Quellentitel u. a.) ----------
# Reihenfolge wichtig: längere Begriffe zuerst.
NEUTRAL = [
    (r"McDonald[’']?s Deutschland Newsroom", 'Kette (DE), Presse'),
    (r"McDonald[’']?s Deutschland", 'Kette (DE)'), (r"McDonald[’']?s Österreich", 'Kette (AT)'),
    (r"McDonald[’']?s Schweiz", 'Kette (CH)'), (r"McDonald[’']?s Niederlande", 'Kette (NL)'),
    (r"McDonald[’']?s Kanada", 'Kette (CA)'), (r"McDonald[’']?s USA FAQ", 'Kette (USA), FAQ'),
    (r"McDonald[’']?s USA", 'Kette (USA)'), (r"McDonald[’']?s UK", 'Kette (UK)'),
    (r"McDonald[’']?s ice cream machine", 'Softeis-Automat der Kette'),
    (r"McDonald[’']?s Milkshake", 'Milchshake der Kette'), (r"McDonald[’']?s Shakes", 'Shakes der Kette'),
    (r"McDonald[’']?s soft serve", 'Softeis der Kette'), (r"McDonald[’']?s ice cream", 'Softeis der Kette'),
    (r"at McDonald[’']?s", 'bei der Kette'), (r"McDonald[’']?s", 'die Kette'), (r'McDonalds', 'die Kette'), (r'mcdonalds', 'Kette'),
    (r'McCafé Standardprodukte', 'Café-Standardprodukte'), (r'McCafé[- ]Seite', 'Café-Seite'), (r'McCafé[- ]Drinks', 'Café-Drinks'), (r'McCafé', 'Café-Bereich'),
    (r'Stroopwafel McFlurry', 'Softeis-Becher mit Sirupwaffel'),
    (r'M&M McFlurry', 'Softeis-Becher mit Schokolinsen'),
    (r"McFlurry Original Smarties Karamell-Sauce", 'Softeis-Becher mit Schokolinsen und Karamell'),
    (r'McFlurry Original Mix & Match', 'Softeis-Becher zum Selbst-Kombinieren'),
    (r'McFlurry Golden Caramel Crunch', 'Softeis-Becher mit Kokos-Karamell'),
    (r'McFlurry Magnum Billionaire', 'Softeis-Becher mit Schoko-Karamell'),
    (r'McFlurry Lotus Biscoff', 'Softeis-Becher mit Karamellkeks'),
    (r"McFlurry M&M[’']?s", 'Softeis-Becher mit Schokolinsen'),
    (r'McFlurry Stroopwafel', 'Softeis-Becher mit Sirupwaffel'),
    (r'McFlurry Twix-Karamell', 'Softeis-Becher mit Keks-Karamell-Riegel'),
    (r'McFlurry Snickers-Karamell', 'Softeis-Becher mit Erdnuss-Karamell-Riegel'),
    (r'McFlurry Daim', 'Softeis-Becher mit Mandelkrokant'),
    (r'McFlurry-Sorten', 'Sorten des Softeis-Bechers'), (r'McFlurry-Nachbau', 'Nachbau des Softeis-Bechers'),
    (r'Veganes McFlurry', 'Veganer Softeis-Becher'), (r'McFlurry', 'Softeis-Becher mit Stückchen'),
    (r'McSundae Original mit Karamell-Sauce', 'Sundae mit Karamellsauce'), (r'McSundae Original mit Schoko-Sauce', 'Sundae mit Schokosauce'),
    (r'McSundae', 'Sundae'), (r'McFrappé Vanille Regular', 'Frappé Vanille'), (r'McFrappé', 'Frappé'),
    (r'Pink Dragonfruit & Sprite', 'Drachenfrucht-Limo-Mischung'),
    (r'Coca-Cola', 'Cola'), (r'\bCoke\b', 'Cola'), (r'\bSprite\b', 'Zitronenlimo'), (r'Red Bull', 'Energydrink'),
    (r'Segafredo', 'italienischer Röster'), (r'Hochland', 'Käsehersteller'),
    (r'Big Mac Sauce', 'Spezialsauce'), (r'Big Mac', 'Doppeldecker'), (r'Big Tasty', 'großer Rauch-Burger'),
    (r'Chicken McNuggets', 'Hähnchen-Nuggets'), (r'McNuggets?', 'Nuggets'), (r'McChicken', 'Hähnchen-Burger'),
    (r'Filet[- ]?[oO][- ]?Fish', 'Fisch-Burger'), (r'Egg McMuffin', 'Frühstücks-Muffin'), (r'McMuffin', 'Frühstücks-Muffin'),
    (r'McWrap', 'Wrap'), (r'McVeggie', 'Veggie-Burger'), (r'Quarter Pounder', 'Viertelpfünder'), (r'Hamburger Royal', 'Viertelpfünder'),
    (r'Apple Salted Caramel Muffin', 'Apfel-Salzkaramell-Muffin'), (r'Saure Drachenzungen', 'saure Fruchtgummi-Zungen'),
    (r'\bDaim\b', 'Mandelkrokant'), (r'\bTwix\b', 'Keks-Karamell-Riegel'), (r'\bSnickers\b', 'Erdnuss-Riegel'),
    (r'\bSmarties\b', 'Schokolinsen'), (r'\bOreo\b', 'Kakaokeks'), (r'\bMagnum\b', 'Eisriegel'), (r'Lotus Biscoff', 'Karamellkeks'),
    (r"M&M[’']?s", 'Schokolinsen'), (r'KitKat', 'Knusperwaffel'), (r'Hitschies', 'Fruchtgummi'),
    (r'mcdomenu\.de', 'Preisübersicht (Drittseite)'), (r'Ninja Creami', 'Eis-Prozessor'), (r'Rainforest Alliance', 'Nachhaltigkeits-Siegel'),
]
NEUTRAL = [(re.compile(a), b) for a, b in NEUTRAL]
MARKEN_MC = re.compile(r"Mc[A-Z]|mcdo")
MARKEN_PRUEF = re.compile(r"McDonald|Big Mac|Big Tasty|Filet[- ]?o|Coca|\bCoke\b|Sprite|Red Bull|Segafredo|Hochland|\bDaim\b|Twix|Snickers|Smarties|Oreo|Magnum|Biscoff|M&M|KitKat|Hitschies|Burger King|\bKFC\b|Whopper|golden arches|goldene[n]? Bögen", re.I)

def neutral(s):
    for a, b in NEUTRAL:
        s = a.sub(b, s)
    return s

# ---------- Verweise in Texten ----------
ALLE_IDS = {}
for p in T1['produkte']:
    ALLE_IDS[p['id']] = p['generischer_name']
for p in T2['produkte']:
    ALLE_IDS[p['id']] = p['generischer_name']
GRUND_NAMEN = {
    'gl-softeis-mix': 'Softeis-Grundmix', 'gl-shake-mix': 'Shake-Mix', 'gl-ohne-eismaschine': 'Softeis ohne Eismaschine',
    'gl-bindemittel': 'Bindemittel richtig einsetzen', 'gl-kaelte': 'Kälte ist die halbe Miete',
    'g-espresso': 'Espresso und Milch – Grundregeln', 'g-limo': 'Limo-Grundregel',
    'zwiebeln_rehydriert': 'Eingeweichte Trockenzwiebeln', 'brot_gedaempft': 'Weiches, gedämpftes Brötchen',
    'patty_duenn': 'Dünne Rindfleisch-Patties', 'sicher_frittieren': 'Sicher frittieren',
}
ALLE_IDS.update(GRUND_NAMEN)
Q2 = {q['id']: q for q in T2['quellen']}

ID_RE = re.compile(r"\(\s*(gl-[a-z-]+)(,\s*([^)]*))?\)|'([a-z0-9_-]+)'|\b(gl-[a-z-]+)\b")

def verweise(s, sammel_q=None):
    """Interne ids im Text -> [[id]] (die App macht daraus einen Link mit dem Namen)."""
    if not isinstance(s, str):
        return s
    s = s.replace("(siehe 'sorten')", '(Sorten siehe unten)')
    s = re.sub(r'siehe (espresso_grundregel|ohne_siebtraeger)', 'siehe [[g-espresso]]', s)
    def quelle(m):
        if sammel_q is not None:
            sammel_q.append(m.group(1))
        return ''
    s = re.sub(r'\s*\(Quelle (q-[a-z0-9-]+)\)', quelle, s)
    def ers(m):
        if m.group(1):
            rest = (', ' + m.group(3)) if m.group(3) else ''
            return '(siehe [[' + m.group(1) + ']]' + rest + ')'
        if m.group(4):
            if m.group(4) in ALLE_IDS:
                return '[[' + m.group(4) + ']]'
            return m.group(0)
        return '[[' + m.group(5) + ']]'
    s = ID_RE.sub(ers, s)
    for i in re.findall(r'\[\[([^\]]+)\]\]', s):
        if i not in ALLE_IDS:
            FEHLER.append('unbekannter Verweis ' + i + ' in: ' + s[:80])
    return s

# ---------- Sicherheit ----------
SICH = RA['sicherheit']
SQ = {q['id']: q for q in SICH['quellen']}
THEMA_FUER = {}
for th in SICH['themen']:
    for f in th['fuer']:
        THEMA_FUER.setdefault(f, []).append(th['id'])

# Zutaten, die nicht mit der Portion wachsen (Frittieröl, Wasser zum Wässern): Menge hängt vom Topf ab.
FEST_RE = re.compile(r'zum Frittieren|Frittierfett|zum Wässern|zum Blanchieren|Wasser zum Kochen', re.I)

def zutat_t1(z):
    o = {'n': neutral(z['name']), 'm': z['menge'], 'e': z['einheit']}
    if z.get('hinweis'):
        o['h'] = verweise(neutral(z['hinweis']))
    if z.get('stueck'):
        o['s'] = z['stueck']
    if z.get('verweis'):
        o['r'] = z['verweis']
        o['n'] = re.sub(r'\s*\(Rezept: [^)]*\)', '', o['n'])
    if FEST_RE.search(z['name']):
        o['f'] = 1
    return o

def zutat_t2(z):
    n = verweise(neutral(z['zutat']))
    o = {'n': n, 'm': z['menge'], 'e': z['einheit']}
    if z.get('hinweis'):
        o['h'] = verweise(neutral(z['hinweis']))
    m = re.search(r'\[\[([^\]]+)\]\]', n)
    if m:
        o['r'] = m.group(1)
    if FEST_RE.search(z['zutat']):
        o['f'] = 1
    return o

KONSENS = {'hoch': 'stark', 'stark': 'stark', 'mittel': 'mittel', 'umstritten': 'umstritten', 'einzelstimme': 'einzel', 'eigener_tipp': 'eigen'}

def quelle_t1(q):
    return {'t': neutral(q['titel']), 'u': q['url'], 'a': {'offiziell': 'offiziell', 'blog': 'Nachbau-Blog', 'presse': 'Presse', 'lexikon': 'Lexikon', 'sonstige': 'sonstige'}.get(q.get('art'), q.get('art', ''))}

def quelle_t2(qid):
    q = Q2.get(qid)
    if not q:
        FEHLER.append('Quelle fehlt: ' + qid)
        return None
    a = q.get('art', '')
    a = re.sub(r'offiziell', 'offiziell', a)
    return {'t': neutral(q['titel']), 'u': q['url'], 'a': neutral(a)}

def suchtext(*teile):
    s = ' '.join(t for t in teile if t)
    s = unicodedata.normalize('NFKD', s.lower())
    s = ''.join(c for c in s if not unicodedata.combining(c))
    s = re.sub(r'ß', 'ss', s)
    s = re.sub(r'[^a-z0-9 ]+', ' ', s)
    w = []
    for x in s.split():
        if len(x) > 2 and x not in w:
            w.append(x)
    return ' '.join(w)

STATUS_T1 = {'dauerhaft': 'dauerhaft im Sortiment (DE)', 'wechselnd': 'nur zeitweise im Sortiment', 'unsicher': 'aktuell in DE nicht bestätigt'}

REZ = []      # ganze Rezepte
# ---------- Teil 1 ----------
for p in sorted(T1['produkte'], key=lambda x: x['reihenfolge']):
    r = p['rezept']
    o = {
        'id': p['id'], 'n': p['generischer_name'], 'k': KAT_T1[p['kategorie']],
        'v': p['vorbild'], 'vs': STATUS_T1.get(p['status'], p['status']), 'st': p['status'],
        'was': neutral(p['was_es_ausmacht']),
        'fakten': [{'t': neutral(f['fakt']), 'u': f['quelle']} for f in p['offizielle_zutaten_hinweise']],
        'p': r['portionen'], 'z': r['zeit_min'], 'kc': r['kosten_ca_eur'],
        'zut': [zutat_t1(z) for z in r['zutaten']],
        'schr': [verweise(neutral(s)) for s in r['schritte']],
        'ger': [neutral(g) for g in r.get('geraete', [])],
        'tipps': [{'t': neutral(t['tipp']), 'k': KONSENS[t['konsens']], 'g': neutral(t.get('gegenstimmen', ''))} for t in p['geheimtipps']],
        'quellen': [quelle_t1(q) for q in p['quellen']],
        'beleg': {'s': p['sicherheit'], 'h': neutral(p['sicherheit_hinweis'])},
        'sich': THEMA_FUER.get(p['id'], []),
    }
    if r.get('portionen_hinweis'): o['ph'] = r['portionen_hinweis']
    if r.get('zeit_hinweis'): o['zh'] = r['zeit_hinweis']
    if r.get('verweis'): o['siehe'] = r['verweis']
    if r.get('varianten'):
        o['var'] = []
        for v in r['varianten']:
            vv = {'n': v['name']}
            if v.get('ersetzt'): vv['ers'] = v['ersetzt']
            if v.get('zutaten'): vv['zut'] = [zutat_t1(z) for z in v['zutaten']]
            o['var'].append(vv)
    if r.get('unterrezepte'):
        o['unter'] = [{'n': u['name'], 'zut': [zutat_t1(z) for z in u['zutaten']], 'schr': [neutral(s) for s in u['schritte']]} for u in r['unterrezepte']]
    REZ.append(o)

# ---------- Teil 2 ----------
for i, p in enumerate(T2['produkte']):
    r = p['rezept']
    qs = list(p['quellen'])
    o = {
        'id': p['id'], 'n': p['generischer_name'], 'k': KAT_T2[p['kategorie']],
        'v': p['vorbild'], 'vs': p['vorbild_status'],
        'was': verweise(neutral(p['was_es_ausmacht'])),
        'fakten': [],
        'p': r['portionen'], 'z': r['zeit_min'], 'kc': r['kosten_ca_eur'],
        'zut': [zutat_t2(z) for z in r['zutaten']],
        'schr': [verweise(neutral(s), qs) for s in r['schritte']],
        'ger': [neutral(g) for g in r.get('geraete', [])],
        'tipps': [],
        'sich': THEMA_FUER.get(p['id'], []),
        'sichx': [neutral(x) for x in p.get('sicherheit', [])],
    }
    for f in p['offizielle_zutaten_hinweise']:
        q = quelle_t2(f['quelle'])
        fo = {'t': neutral(f['fakt']), 'u': q['u'] if q else '', 'land': f.get('land', '')}
        if f.get('gewissheit'): fo['gew'] = neutral(f['gewissheit'])
        o['fakten'].append(fo)
    for t in p['geheimtipps']:
        to = {'t': verweise(neutral(t['tipp'])), 'k': KONSENS[t['konsens']], 'g': neutral(t.get('gegenstimme', ''))}
        to['q'] = [x for x in (quelle_t2(qid) for qid in t.get('quellen', [])) if x]
        o['tipps'].append(to)
    if r.get('zeit_aktiv_min') is not None: o['za'] = r['zeit_aktiv_min']
    if r.get('zeit_hinweis'): o['zh'] = verweise(r['zeit_hinweis'])
    if r.get('kosten_hinweis'): o['kh'] = verweise(r['kosten_hinweis'])
    var = []
    if r.get('variante_ohne_eismaschine'): var.append({'n': 'Ohne Eismaschine', 't': verweise(neutral(r['variante_ohne_eismaschine']), qs)})
    if r.get('variante_gebacken'): var.append({'n': 'Gebacken statt frittiert', 't': verweise(neutral(r['variante_gebacken']))})
    if r.get('variante_blaetterteig'): var.append({'n': 'Mit fertigem Blätterteig', 't': verweise(neutral(r['variante_blaetterteig']))})
    if r.get('variante_wassersprudler'): var.append({'n': 'Mit Wassersprudler', 't': verweise(neutral(r['variante_wassersprudler']))})
    for v in r.get('varianten', []):
        var.append({'n': neutral(v['name']), 't': verweise(neutral(v.get('aenderung', '')))})
    if var: o['var'] = var
    if p.get('sorten'):
        o['sorten'] = []
        for s in p['sorten']:
            so = {'n': s['generischer_name'], 'ein': neutral(s['einruehren']), 'sauce': s.get('sauce', ''), 'st': neutral(s.get('status_de', '')), 'sv': s.get('vorbild', '')}
            if s.get('basis_hinweis'): so['basis'] = verweise(neutral(s['basis_hinweis']))
            o['sorten'].append(so)
    # alle Quellen (Rezept + Fakten + Tipps), ohne Doppel
    alle = []
    for qid in qs + [f['quelle'] for f in p['offizielle_zutaten_hinweise']]:
        if qid not in alle: alle.append(qid)
    o['quellen'] = [x for x in (quelle_t2(q) for q in alle) if x]
    o['ord'] = 100 + i
    REZ.append(o)

for o in REZ:
    if o['id'] in MOTIV:
        o['m'] = MOTIV[o['id']]
    else:
        FEHLER.append('kein Motiv: ' + o['id'])

# ---------- Grundrezepte und Techniken ----------
GRUND = []
for t in T1['meta']['grundtechniken']:
    GRUND.append({'id': t['id'], 'n': t['name'], 'art': 'technik', 'was': neutral(t['warum']), 'text': neutral(t['so_gehts']),
                  'quellen': [{'t': ('Kette (USA), FAQ' if 'mcdonalds' in u else 'Nachbau-Rezept (' + re.sub(r'^https?://(www\.)?([^/]+).*$', r'\2', u) + ')'), 'u': u, 'a': ('offiziell' if 'mcdonalds' in u else 'Nachbau-Blog')} for u in t['quellen']]})
for g in T2['grundlagen']:
    qs = []
    o = {'id': g['id'], 'n': GRUND_NAMEN.get(g['id'], g['titel']), 'titel': neutral(g['titel']), 'art': 'grundrezept' if g.get('zutaten') else 'wissen'}
    if g.get('warum'): o['was'] = verweise(neutral(g['warum']))
    if g.get('zutaten'):
        o['zut'] = [zutat_t2(z) for z in g['zutaten']]
        o['schr'] = [verweise(neutral(s), qs) for s in g['schritte']]
        o['p'] = 1; o['pe'] = 'Ansatz'
        o['ph'] = g.get('ergibt', '')
        o['z'] = g.get('zeit_min'); o['za'] = g.get('zeit_aktiv_min'); o['kc'] = g.get('kosten_ca_eur')
        if g.get('kosten_hinweis'): o['kh'] = g['kosten_hinweis']
        o['ger'] = g.get('geraete', [])
        if g.get('haltbarkeit'): o['halt'] = neutral(g['haltbarkeit'])
    if g.get('punkte'): o['punkte'] = [verweise(neutral(x)) for x in g['punkte']]
    if g.get('wege'):
        o['wege'] = [{'n': w['name'], 'schr': [verweise(neutral(s), qs) for s in w['schritte']], 'h': verweise(neutral(w.get('hinweis', '')), qs)} for w in g['wege']]
    if g.get('ehrlich'): o['ehrlich'] = neutral(g['ehrlich'])
    fq = []
    if g.get('offizielle_bezuege'):
        o['fakten'] = []
        for f in g['offizielle_bezuege']:
            q = quelle_t2(f['quelle'])
            o['fakten'].append({'t': neutral(f['fakt']), 'u': q['u'] if q else '', 'land': f.get('land', ''), 'gew': neutral(f.get('gewissheit', ''))})
            fq.append(f['quelle'])
    alle = []
    for q in qs + fq:
        if q not in alle: alle.append(q)
    o['quellen'] = [x for x in (quelle_t2(q) for q in alle) if x]
    if g['id'] in MOTIV: o['m'] = MOTIV[g['id']]
    GRUND.append(o)
gk = T2['gemeinsam']['kaffee']
GRUND.append({'id': 'g-espresso', 'n': GRUND_NAMEN['g-espresso'], 'art': 'wissen', 'punkte': [neutral(gk['espresso_grundregel']), neutral(gk['ohne_siebtraeger'])],
              'fakten': [{'t': neutral(f['fakt']), 'u': (quelle_t2(f['quelle']) or {}).get('u', ''), 'land': f.get('land', ''), 'gew': neutral(f.get('gewissheit', ''))} for f in gk['offizielle_zutaten_hinweise']],
              'quellen': [x for x in (quelle_t2(f['quelle']) for f in gk['offizielle_zutaten_hinweise']) if x]})
gl = T2['gemeinsam']['limo']
GRUND.append({'id': 'g-limo', 'n': GRUND_NAMEN['g-limo'], 'art': 'wissen', 'punkte': [neutral(gl['grundregel'])],
              'fakten': [{'t': neutral(f['fakt']), 'u': (quelle_t2(f['quelle']) or {}).get('u', ''), 'land': f.get('land', ''), 'gew': neutral(f.get('gewissheit', ''))} for f in gl['offizielle_zutaten_hinweise']],
              'quellen': [x for x in (quelle_t2(f['quelle']) for f in gl['offizielle_zutaten_hinweise']) if x]})

# ---------- Info (Rahmen) ----------
mr = RA['markenrecht']
INFO = {
    'hinweis': 'Private Nachbau-Rezepte. Keine Verbindung zu den genannten Ketten oder Marken, nicht von ihnen geprüft oder unterstützt. Namen nur zur Beschreibung des Vorbilds; Marken gehören ihren Inhabern. Geschmack kann abweichen.',
    'stand': T1['meta']['stand'],
    'grenzen': [neutral(x) for x in T1['meta']['recherche_grenzen']] + [neutral(T2['meta']['hinweis_quellenlage']), neutral(T2['meta']['hinweis_ehrlichkeit'])],
    'kosten': neutral(T1['meta']['felder']['kosten_ca_eur']) + ' ' + neutral(T2['meta']['kosten_hinweis']),
    'beleg': neutral(T1['meta']['felder']['sicherheit']),
    'urheber': neutral(T2['meta']['hinweis_urheberrecht']),
    'sicherheit': {
        'kurz': SICH['kurz'],
        'quellenlage': SICH['hinweis'],
        'themen': [{'id': th['id'], 'n': th['titel'], 'regeln': [{'t': rg['regel'], 'q': [{'t': SQ[q]['titel'], 'u': SQ[q]['url']} for q in rg.get('quellen', []) if q in SQ], **({'a': rg['anmerkung']} if rg.get('anmerkung') else {})} for rg in th['regeln']], **({'hq': th['hinweis_quellenlage']} if th.get('hinweis_quellenlage') else {})} for th in SICH['themen']],
    },
}

# ---------- Prüfen: Marken in Oberflächen-Texten ----------
def walk(o, pfad=''):
    if isinstance(o, dict):
        for k, v in o.items():
            yield from walk(v, pfad + '.' + k)
    elif isinstance(o, list):
        for v in o:
            yield from walk(v, pfad + '[]')
    elif isinstance(o, str):
        yield pfad, o

for wurzel, name in ((REZ, 'rez'), (GRUND, 'grund'), (INFO, 'info')):
    for pfad, s in walk(wurzel):
        if pfad.endswith('.v') or pfad.endswith('.sv') or pfad.endswith('.u') or pfad.endswith('.id') or pfad.endswith('.r'):
            continue
        if MARKEN_PRUEF.search(s) or MARKEN_MC.search(s):
            FEHLER.append('Marke in ' + name + pfad + ': ' + s[:120])

# ---------- Schreiben ----------
def schreibe(datei, obj):
    with open(os.path.join(ZIEL, datei), 'w', encoding='utf-8') as f:
        json.dump(obj, f, ensure_ascii=False, separators=(',', ':'))
    return os.path.getsize(os.path.join(ZIEL, datei))

index = {'v': 1, 'stand': T1['meta']['stand'], 'kat': KATEGORIEN, 'rez': [], 'grund': [{'id': g['id'], 'n': g['n'], 'art': g['art'], **({'m': g['m']} if g.get('m') else {})} for g in GRUND]}
for o in REZ:
    e = {'id': o['id'], 'n': o['n'], 'k': o['k'], 'v': o['v'], 'p': o['p'], 'z': o['z'], 'kc': o['kc'], 'm': o.get('m')}
    if o.get('za') is not None: e['za'] = o['za']
    if o.get('st'): e['st'] = o['st']
    if o.get('ph'): e['ph'] = o['ph']
    sorten = ' '.join((s['n'] + ' ' + s.get('sv', '')) for s in o.get('sorten', []))
    e['s'] = suchtext(o['n'], o['v'], ' '.join(z['n'] for z in o['zut']), sorten, ' '.join(v['n'] for v in o.get('var', [])))
    index['rez'].append(e)

groessen = {}
groessen['index.json'] = schreibe('index.json', index)
for k in KATEGORIEN:
    teil = [o for o in REZ if o['k'] == k['id']]
    if not teil:
        FEHLER.append('leere Kategorie ' + k['id'])
    groessen['k-' + k['id'] + '.json'] = schreibe('k-' + k['id'] + '.json', {'v': 1, 'rez': teil})
groessen['grund.json'] = schreibe('grund.json', {'v': 1, 'grund': GRUND})
groessen['info.json'] = schreibe('info.json', INFO)

print('Rezepte:', len(REZ), '| Grundrezepte/Techniken:', len(GRUND))
for k in KATEGORIEN:
    print('  ', k['id'], sum(1 for o in REZ if o['k'] == k['id']))
for d, g in groessen.items():
    print('  ', d, round(g / 1024, 1), 'KB')
if FEHLER:
    print('FEHLER (' + str(len(FEHLER)) + '):')
    for f in FEHLER:
        print('  -', f)
    sys.exit(1)
print('ok, 0 Fehler')
