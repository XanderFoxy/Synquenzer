# Vollscan aller 1133 Steckbriefe: frühester DE-Single-Chart-Eintrag laut de-Wiki (Cache der Bauschritte + eigene Abrufe) vs. erster_hit_de
import json, os, re, sys, glob, urllib.parse, unicodedata
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pruef_k import eintraege, infobox
M = '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/'
D = M + 'daten/'
P = os.path.dirname(os.path.abspath(__file__))
SEITE = {}
def merke(titel, text):
    if titel and text and len(text) > 200: SEITE.setdefault(titel.replace('_', ' '), text)
for f in glob.glob(M + 'steckbriefe-bau/roh/de/*.json') + glob.glob(M + 'steckbriefe2000-bau/roh/de/*.json'):
    try: j = json.load(open(f))
    except Exception: continue
    merke(j.get('titel'), j.get('wikitext'))
for f in ('de_art.json', 'de_disko.json'):
    try:
        for k, v in json.load(open(M + 'steckbriefe80-bau/' + f)).items(): merke(v.get('titel') or k, v.get('wikitext'))
    except Exception: pass
for f in glob.glob(P + '/roh-k/*.txt'):
    pass  # eigene Abrufe werden über pruef_k.hole gelesen
MONAT = {m: i + 1 for i, m in enumerate(['januar','februar','märz','april','mai','juni','juli','august','september','oktober','november','dezember'])}
def datum(anm, jahr):
    m = re.search(r'(Charteinstieg|Erstveröffentlichung):\s*(?:(\d{1,2})\.\s*)?([A-Za-zä]+)?\s*(\d{4})', anm)
    if m:
        mo = MONAT.get((m.group(3) or '').lower(), 0)
        return '%s-%02d-%02d' % (m.group(4), mo, int(m.group(2) or 0)), m.group(1)
    return None, None
def norm(s):
    s = unicodedata.normalize('NFKD', s or '').encode('ascii', 'ignore').decode().lower()
    s = re.sub(r'\(.*?\)|\[\[[^|\]]*\||#.*$', ' ', s)
    return ' '.join(re.sub(r'[^a-z0-9]+', ' ', s).split())
erg = []; ohne = 0
for f, k in (('kuenstler-bis-1979.json', 'kuenstler'), ('kuenstler-1980-1999.json', 'interpreten'), ('kuenstler-ab-2000.json', 'interpreten')):
    for a in json.load(open(D + f))[k]:
        de = [q for q in a.get('quellen', []) if 'de.wikipedia.org/wiki/' in q and '/Diskografie' not in q]
        if not de: ohne += 1; continue
        tt = urllib.parse.unquote(de[0].split('/wiki/')[1]).replace('_', ' ').split('#')[0]
        texte = [SEITE.get(tt), SEITE.get(tt + '/Diskografie')]
        fn = P + '/roh-k/' + re.sub(r'[^\w.-]+', '_', tt) + '.txt'
        if os.path.exists(fn): texte.append(open(fn, errors='replace').read())
        fn2 = P + '/roh-k/' + re.sub(r'[^\w.-]+', '_', tt + '/Diskografie') + '.txt'
        if os.path.exists(fn2): texte.append(open(fn2, errors='replace').read())
        texte = [x for x in texte if x]
        if not texte: ohne += 1; continue
        e = []
        for x in texte: e += eintraege(x) + infobox(x)
        w = []
        for jde, titel, pos, jahr, anm in set(e):
            if not pos or pos.startswith('—') or not re.match(r'\d', pos): continue
            if jahr == 'Einstieg':
                dd = jde; j = int(jde[:4]); art = 'Einstieg'
            else:
                try: j = int(jde[:4])
                except ValueError: continue
                dd, art = datum(anm, j)
                if not dd or int(dd[:4]) != j: dd = '%d-00-00' % j; art = None
            w.append((dd, j, titel, pos.split()[0].split('{')[0], art, anm[:80]))
        if not w: continue
        w.sort()
        eh = a.get('erster_hit_de') or {}
        dj = eh.get('jahr'); dt = eh.get('titel')
        frueh = w[0]
        flag = None
        if not dt:
            flag = 'DATEN_LEER_WIKI_HAT_DE'
        elif dj and frueh[1] < dj and norm(frueh[2]) != norm(dt):
            flag = 'WIKI_FRUEHER'
        elif dj and frueh[1] < dj:
            flag = 'JAHR_FRUEHER'
        elif norm(dt) not in [norm(x[2]) for x in w] and not any(norm(dt) in norm(x[2]) or norm(x[2]) in norm(dt) for x in w if norm(x[2])):
            flag = 'TITEL_NICHT_IN_WIKI'
        if flag:
            erg.append({'datei': f, 'name': a['name'], 'flag': flag, 'daten': [dt, dj, eh.get('hoechster_platz')], 'wiki_frueh': w[:3]})
json.dump(erg, open(P + '/vollscan-ergebnis.json', 'w'), ensure_ascii=False, indent=1)
from collections import Counter
print('Seiten im Cache:', len(SEITE), 'ohne Quelle/Cache:', ohne, 'Auffällig:', len(erg), Counter(x['flag'] for x in erg))
