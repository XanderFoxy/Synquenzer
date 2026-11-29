# Rohdaten -> Normformat; prüft, dass kein Text der Rohdaten verloren geht.
# Aufruf: python3 -I normalisiere.py <fanseiten-ordner> <thema>
import json, os, re, sys, importlib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from fs_hilfe import alle_texte

def normalisiere(F, thema):
    roh = json.load(open(os.path.join(F, 'daten', thema + '.json')))
    if roh.get('format') == 'fanseite-1':
        return roh, []
    info = json.load(open(os.path.join(F, 'bau-werkzeug', 'bilder-info.json')))
    mod = importlib.import_module('adapter_' + thema)
    S = mod.baue(roh, info)
    auslassen = getattr(mod, 'auslassen', None)  # bewusst nicht gezeigte Bau-Notizen (z. B. interne Hinweise)
    norm = S.d
    alles = json.dumps(norm, ensure_ascii=False)
    fehlt = []
    for pfad, t in alle_texte(roh):
        if t.startswith('http') or pfad.startswith('/meta/') or pfad.endswith('/passt_zu') or len(t) < 3:
            continue
        if auslassen and auslassen(pfad, t):
            continue
        if re.search(r'/(id|datei|bereich)$', pfad) or (re.search(r'/quellen\[\d+\]$', pfad) and ' ' not in t):
            continue
        if re.match(r'^\d{4}-\d\d-\d\d$', t) and '%s.%s.%s' % (t[8:], t[5:7], t[:4]) in alles:
            continue
        if t not in alles and json.dumps(t, ensure_ascii=False)[1:-1] not in alles:  # Texte mit " stehen im JSON maskiert (29.11.)
            fehlt.append((pfad, t[:90]))
    return norm, fehlt

if __name__ == '__main__':
    F, thema = sys.argv[1], sys.argv[2]
    norm, fehlt = normalisiere(F, thema)
    os.makedirs(os.path.join(F, 'normiert'), exist_ok=True)
    json.dump(norm, open(os.path.join(F, 'normiert', thema + '.json'), 'w'), ensure_ascii=False, indent=1)
    n = sum(len(b.get('karten', [])) + len(b.get('zeilen', [])) + len(b.get('schritte', [])) + len(b.get('punkte', []))
            for x in norm['bereiche'] for b in x['bloecke'])
    print(thema, 'bereiche', len(norm['bereiche']), 'einträge', n, 'quellen', len(norm['quellen']), 'bilder', len(norm['bilder']),
          'wusstest', len(norm['wusstest']))
    print('FEHLT', len(fehlt))
    for p, t in fehlt:
        print('  ', p, '|', t)
