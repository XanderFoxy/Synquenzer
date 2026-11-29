# Führt alle Teile aus: liest die gesicherten Originale, schreibt nach daten/. Idempotent.
import json, os, sys, glob
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HIER)
DATEN = os.path.normpath(os.path.join(HIER, '..', '..', 'daten'))
ORIG = os.path.join(HIER, 'original')
import p1_dubletten, p2_korrekturen, p3_streitpunkte, p4_verweise

D = {}
for f in sorted(glob.glob(os.path.join(ORIG, 'buecher-*.json'))):
    D[os.path.basename(f)] = json.load(open(f, encoding='utf-8'))
alle = []
for teil in (p1_dubletten, p2_korrekturen, p3_streitpunkte, p4_verweise):
    log = teil.anwenden(D)
    alle += [f"[{teil.__name__}] {z}" for z in log]
for name, d in D.items():
    with open(os.path.join(DATEN, name), 'w', encoding='utf-8') as fh:
        json.dump(d, fh, ensure_ascii=False, indent=1)
        fh.write('\n')
open(os.path.join(HIER, 'lauf-log.txt'), 'w').write('\n'.join(alle) + '\n')
print('\n'.join(alle))
