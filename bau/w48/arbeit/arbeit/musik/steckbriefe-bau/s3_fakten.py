import json, os, re, sys, unicodedata
# s3_fakten.py -> fakten.json : je Interpret die aus Wikipedia (de/en Wikitext) gezogenen Rohfakten
HIER = os.path.dirname(os.path.abspath(__file__)); os.chdir(HIER); sys.path.insert(0, HIER)
B = '../charts-1960er-1970er.json-bau/'
sys.path.insert(0, B)
from hole import seite
from infobox import finde_vorlage, felder, klar
from auswerten_hilfe import alle_vorlagen

I = json.load(open('interpreten.json'))
T = json.load(open('titel.json'))
DISKO = json.load(open(B + 'art/disko.json'))
NUR_CACHE = '--cache' in sys.argv

def n(s):
    s = (s or '').replace('’', "'").replace('&', ' and ')
    s = unicodedata.normalize('NFKD', s.lower()).encode('ascii', 'ignore').decode()
    s = re.sub(r'\(.*?\)', '', s); s = re.sub(r"'", '', s); s = re.sub(r'[^a-z0-9]+', ' ', s).strip()
    return re.sub(r'^the ', '', s)

def hol(lang, t):
    if not t: return None
    if lang == 'de' and t in DISKO and DISKO[t].get('wikitext'):
        v = DISKO[t]; return {'titel': v.get('titel') or t, 'url': v.get('url'), 'wikitext': v['wikitext'], 'fehlt': False}
    r = seite(lang, t, nur_cache=NUR_CACHE)
    return r if r and r.get('wikitext') else None

def ohne_refs(s):
    s = re.sub(r'<ref[^>]*/>', '', s); s = re.sub(r'(?s)<ref.*?</ref>', '', s); s = re.sub(r'(?s)<!--.*?-->', '', s)
    return s

def einleitung(w):
    """erster Fließtext-Absatz (ohne Vorlagen am Anfang)"""
    w = ohne_refs(w)
    i = 0
    while True:
        m = re.match(r'\s*(\{\{|\[\[(?:Datei|File|Bild|Image):)', w[i:])
        if not m: break
        j = i + m.end(1) - 2; tiefe = 0; k = j
        auf, zu = ('{{', '}}') if m.group(1) == '{{' else ('[[', ']]')
        while k < len(w):
            if w.startswith(auf, k): tiefe += 1; k += 2; continue
            if w.startswith(zu, k):
                tiefe -= 1; k += 2
                if tiefe == 0: break
                continue
            k += 1
        i = k
    rest = w[i:].lstrip()
    absatz = re.split(r'\n\s*\n|\n==', rest, 1)[0]
    return klar(absatz)[:1500]

def personendaten(w):
    v = finde_vorlage(w, ['Personendaten'])
    f = felder(v) if v else {}
    return {k: klar(f.get(k, '')) for k in ['name', 'alternativnamen', 'kurzbeschreibung', 'geburtsdatum', 'geburtsort', 'sterbedatum', 'sterbeort']} if f else {}

def de_band(w):
    v = finde_vorlage(w, ['Infobox Band', 'Infobox Musiker', 'Infobox Künstler'])
    f = felder(v) if v else {}
    return {k: klar(f.get(k, '')) for k in f} if f else {}

def en_artist(w):
    v = finde_vorlage(w, ['Infobox musical artist', 'Infobox Musical artist', 'Infobox band', 'Infobox musician', 'Infobox person', 'Infobox Musical Artist'])
    f = felder(v) if v else {}
    out = {k: klar(f.get(k, '')) for k in f} if f else {}
    if out: out['_vorlage'] = re.match(r'\{\{\s*([^|\n]+)', v).group(1).strip()
    return out

def kurzbeschr(w):
    m = re.search(r'\{\{\s*short description\s*\|([^}]*)\}\}', w, re.I)
    return m.group(1).strip() if m else ''

def charteintraege(w):
    """Single-Charteinträge DE aus {{Charttabelle ... Art = Singles}}"""
    out = []
    for tab in alle_vorlagen(w, ['Charttabelle']):
        kopf = tab[:600]
        art = re.search(r'\|\s*Art\s*=\s*([^\n|]*)', kopf)
        art = art.group(1).strip() if art else ''
        if not re.search(r'(?i)single|lied|song', art): continue
        for e in alle_vorlagen(tab, ['Charteintrag']):
            f = felder(e)
            jahr = re.search(r'\d{4}', f.get('jahr', '') or '')
            for suf in [''] + [str(i) for i in range(2, 13)]:
                t = f.get('titel' + suf)
                if not t: continue
                pos = re.search(r'\d+', klar(f.get('pos_de' + suf, '') or ''))
                jde = re.search(r'\d{4}', f.get('jahr_de' + suf, '') or '')
                jj = re.search(r'\d{4}', f.get('jahr' + suf, '') or '') if suf else None
                out.append({'titel': klar(t), 'jahr': int((jj or jahr).group(0)) if (jj or jahr) else None,
                            'jahr_de': int(jde.group(0)) if jde else None,
                            'pos_de': int(pos.group(0)) if pos else None,
                            'anmerkung': klar(f.get('anmerkung' + suf, '') or '')[:200]})
    return out

def single_liste(w):
    """frühe Singles aus Aufzählungen (* 1965: ''Titel'') in Abschnitten 'Singles'"""
    out = []
    teile = re.split(r'(?m)^(=+[^=\n]+=+)\s*$', w)
    aktiv = False
    for t in teile:
        if re.match(r'^=+', t):
            aktiv = bool(re.search(r'(?i)single|lieder', t)) and not re.search(r'(?i)album', t); continue
        if not aktiv: continue
        for m in re.finditer(r"(?m)^\*+\s*(\d{4})\s*[:–-]?\s*(?:'')?\[*([^'\]\n|]+)", t):
            out.append({'jahr': int(m.group(1)), 'titel': m.group(2).strip()})
    return out

ZAHLW = r'(\d{4})'
def de_gruendung(lead):
    m = re.search(r'(\d{4}) (?:in [^ ]+ )?gegründete', lead) or re.search(r'gegründet (?:im Jahr |\w+ )?(\d{4})', lead)
    return int(m.group(1)) if m else None

def frueher_name(texte):
    out = []
    pats = [r"(?:originally|initially|formerly|first) (?:called|named|known as|performing as|billed as) (?:the )?[\"“']{0,2}([A-Z][^,.;\"”'()]{1,40})",
            r"(?:zunächst|ursprünglich|anfangs|zuerst|früher) (?:unter dem Namen|als|namens) [„\"']{0,2}([A-ZÄÖÜ][^,.;\"“”'()]{1,40})"]
    for t in texte:
        for p in pats:
            for m in re.finditer(p, t or ''):
                s = m.group(1).strip().rstrip(' “”"\'')
                if s and s not in out and len(out) < 4: out.append(s)
    return out

def textstellen(w, n_zeichen=60000):
    return klar(ohne_refs(w[:n_zeichen]))

res = {}
for x in I:
    name = x['name']; t = T.get(name, {})
    de = hol('de', t.get('de')); en = hol('en', t.get('en'))
    dd = None
    if de:
        dd = hol('de', de['titel'] + '/Diskografie')
    f = {'name': name, 'de_titel': de['titel'] if de else None, 'de_url': de.get('url') if de else None,
         'en_titel': en['titel'] if en else None, 'en_url': en.get('url') if en else None,
         'disko_url': dd.get('url') if dd else None}
    if de:
        w = de['wikitext']
        f['de_lead'] = einleitung(w)
        f['de_person'] = personendaten(w)
        f['de_band'] = de_band(w)
        f['de_charts'] = charteintraege(w) + (charteintraege(dd['wikitext']) if dd else [])
        f['de_singles'] = single_liste(w) + (single_liste(dd['wikitext']) if dd else [])
        f['de_gruendung'] = de_gruendung(f['de_lead'])
        f['de_bkl'] = bool(re.search(r'\{\{\s*Begriffsklärung', w))
    if en:
        w = en['wikitext']
        f['en_kurz'] = kurzbeschr(w)
        f['en_lead'] = einleitung(w)
        f['en_info'] = en_artist(w)
    texte = []
    if en: texte.append(textstellen(en['wikitext'], 25000))
    if de: texte.append(textstellen(de['wikitext'], 25000))
    f['frueher_namen'] = frueher_name(texte)
    res[name] = f
json.dump(res, open('fakten.json', 'w'), ensure_ascii=False, indent=0)
print(len(res), 'de', sum(1 for v in res.values() if v.get('de_titel')), 'en', sum(1 for v in res.values() if v.get('en_titel')),
      'charts', sum(1 for v in res.values() if any(c['pos_de'] for c in v.get('de_charts', []))))
