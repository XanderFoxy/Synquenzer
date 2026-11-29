import json, os, re, sys, unicodedata
# s2_titel.py -> titel.json : de-/en-Artikel je Interpret (aus Links, Liedartikel-Infobox, sonst Raten + Prüfen)
HIER = os.path.dirname(os.path.abspath(__file__)); os.chdir(HIER)
sys.path.insert(0, HIER)
from hole import seite, suche
B = '../charts-1960er-1970er.json-bau/'
I = json.load(open('interpreten.json'))
HAND = json.load(open('titel_hand.json')) if os.path.exists('titel_hand.json') else {}

def n(s):
    s = (s or '').replace('’', "'").replace('&', ' and ')
    s = unicodedata.normalize('NFKD', s.lower()).encode('ascii', 'ignore').decode()
    s = re.sub(r'\(.*?\)', '', s); s = re.sub(r"'", '', s); s = re.sub(r'[^a-z0-9]+', ' ', s).strip()
    return re.sub(r'^the ', '', s)

def passt(name, link):
    a, b = n(name), n(link)
    return bool(a) and (a == b or (len(a) > 3 and (a in b or b in a)))

lied_de, lied_en = {}, {}
for f in ['de', 'de2', 'de3', 'de4', 'erg_de', 'erg_de2']:
    try: lied_de.update(json.load(open(B + f'art/{f}.json')))
    except Exception: pass
for f in ['en', 'en2', 'en3', 'en4', 'erg_en']:
    try: lied_en.update(json.load(open(B + f'art/{f}.json')))
    except Exception: pass
DISKO = json.load(open(B + 'art/disko.json'))

def infobox_links(wt, feld):
    m = re.search(r'\|\s*(?:%s)\s*=\s*([^\n]*)' % feld, wt or '', re.I)
    if not m: return []
    return [x.split('|')[0].strip() for x in re.findall(r'\[\[([^\]]+)\]\]', m.group(1))]

def ist_bkl(wt):
    return bool(re.search(r'\{\{\s*(Begriffsklärung|disambiguation|dab|hndis|geodis|surname|given name)\s*(\||\}\})', wt or '', re.I)) or 'may refer to' in (wt or '')[:3000]

MUSIK = re.compile(r'(?i)sänger|band|musik|gruppe|duo|interpret|komponist|orchester|singer|musician|group|rapper|songwriter|record|album|single')
def prueft(lang, t, x, locker=False):
    r = seite(lang, t)
    if not r or not r.get('wikitext') or ist_bkl(r['wikitext']): return None
    w = r['wikitext']; wn = n(w[:200000])
    if re.search(r'(?i)\{\{\s*infobox (song|single|album|film|television)', w[:3000]): return None
    kopf = n(w[:4000])
    namen = [x['name']] + x.get('auch_als', [])
    if not any(n(nm) and (n(nm) in kopf or n(nm) in n(r['titel'])) for nm in namen): return None
    treffer = any(len(n(l['titel'])) > 3 and n(l['titel'])[:18] in wn for l in x['lieder'])
    if treffer: return r['titel']
    if locker and MUSIK.search(w[:6000]): return r['titel']
    return None

def kandidaten(x, lang):
    name = x['name']; out = []
    collab = any(g != name for g in [l['gutschrift'] for l in x['lieder']])
    links = x['links_de'] if lang == 'de' else x['links_en']
    for L in links:
        if passt(name, L) or (not collab and len(links) == 1): out.append(L)
    for l in x['lieder']:
        if lang == 'de' and l.get('de_t') in lied_de:
            for L in infobox_links(lied_de[l['de_t']].get('wikitext'), 'Interpret'):
                if passt(name, L) or not collab: out.append(L)
        if lang == 'en' and l.get('en_t') in lied_en:
            for L in infobox_links(lied_en[l['en_t']].get('wikitext'), 'artist'):
                if passt(name, L) or not collab: out.append(L)
    zus = ['', ' (Band)', ' (Sänger)', ' (Sängerin)', ' (Musiker)'] if lang == 'de' else ['', ' (band)', ' (singer)', ' (musician)', ' (group)']
    out += [name + z for z in zus]
    seen = []
    for o in out:
        if o and o not in seen: seen.append(o)
    return seen

res = json.load(open('titel.json')) if os.path.exists('titel.json') else {}
for x in I:
    name = x['name']
    if name in res and res[name].get('fertig'): continue
    r = {'fertig': True}
    for lang in ('de', 'en'):
        h = HAND.get(name, {}).get(lang, 'AUTO')
        if h != 'AUTO':
            r[lang] = h; continue
        gef = None
        kand = kandidaten(x, lang)
        for k in kand[:7]:
            gef = prueft(lang, k, x)
            if gef: break
        if not gef:
            for k in kand[:7]:
                if passt(name, k):
                    gef = prueft(lang, k, x, locker=True)
                    if gef: break
        if not gef:
            for k in suche(lang, name + ' ' + x['lieder'][0]['titel'])[:4] + suche(lang, name)[:3]:
                if n(k) == n(x['lieder'][0]['titel']): continue
                if re.match(r'(?i)(list|liste|discography|diskografie|timeline|chronologie)\b', k) or '/' in k: continue
                if not passt(name, k): continue
                g = prueft(lang, k, x)
                if g: gef = g; break
        r[lang] = gef
    res[name] = r
    print(name, '|', r.get('de'), '|', r.get('en'), flush=True)
    json.dump(res, open('titel.json', 'w'), ensure_ascii=False, indent=0)
print('fertig', len(res), sum(1 for v in res.values() if v.get('de')), sum(1 for v in res.values() if v.get('en')))
