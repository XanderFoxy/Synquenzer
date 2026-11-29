import json, os, re, sys, unicodedata
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from infobox import felder, klar
from auswerten_hilfe import alle_vorlagen
# kandidaten_waehlen.py -> such/treffer.json : geratene Artikeltitel prüfen (Infobox-Interpret passt oder Interpret im Artikel genannt)
K = json.load(open('such/kandidaten.json')); L = json.load(open('lieder_basis.json'))
EN = json.load(open('art/en4.json')) if os.path.exists('art/en4.json') else {}
DE = json.load(open('art/de4.json')) if os.path.exists('art/de4.json') else {}
STOP = {'the', 'and', 'his', 'her', 'orchestra', 'band', 'singers', 'with', 'feat', 'featuring', 'und', 'die', 'der', 'orchester', 'chor', 'group', 'starring', 'von'}
def toks(s):
    s = unicodedata.normalize('NFKD', (s or '').lower()).encode('ascii', 'ignore').decode()
    return {t for t in re.split(r'[^a-z0-9]+', s) if len(t) >= 3 and t not in STOP}
def norm(s):
    s = unicodedata.normalize('NFKD', (s or '').replace('’', "'").lower()).encode('ascii', 'ignore').decode()
    s = re.sub(r'\(.*?\)', '', s); s = s.replace("'", ''); return re.sub(r'[^a-z0-9]+', ' ', s).strip()
out = {}
for k, c in K.items():
    l = L[int(k)]; it = toks(l['interpret']); tn = norm(l['titel'].split(' / ')[0])
    for lang, db, namen, feld in [('en', EN, ['Infobox song', 'Infobox single'], 'artist'), ('de', DE, ['Infobox Song', 'Infobox Single'], 'interpret')]:
        for t in c[lang]:
            v = db.get(t)
            if not v or v.get('fehlt') or not v.get('wikitext'): continue
            w = v['wikitext']
            if re.search(r'\{\{\s*(disambiguation|Begriffsklärung|dab|hndis)', w, re.I): continue
            if norm(v['titel']) != tn and not norm(v['titel']).startswith(tn): continue
            boxen = [felder(b) for b in alle_vorlagen(w, namen)]
            artists = [klar(b.get(feld, '')) for b in boxen if b]
            match = any(toks(a) & it for a in artists) if it else False
            erwaehnt = bool(it) and len(it & toks(re.sub(r'\[\[|\]\]', '', w[:20000]))) >= max(1, min(2, len(it)))
            if match or (boxen and erwaehnt):
                out.setdefault(k, {})[lang] = t
                out[k][lang + '_passt'] = match
                break
json.dump(out, open('such/treffer.json', 'w'), ensure_ascii=False, indent=1)
print('Treffer', len(out), 'von', len(K), '| en', sum(1 for v in out.values() if 'en' in v), 'de', sum(1 for v in out.values() if 'de' in v))
for k in K:
    l = L[int(k)]; print(' ', '+' if k in out else '-', l['titel'], '|', l['interpret'], '->', out.get(k))
