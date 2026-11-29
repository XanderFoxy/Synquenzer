#!/usr/bin/env python3
"""Baut alle Dateien nach daten/noten/original/ und prüft sie (eigene Prüfung + Zusammenklang)."""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from satz import baue, pruefe_xml, harmonie_check, tonname
from lieder_deutsch import LIEDER
ZIEL = '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/weihnachten-app/daten/noten/original'
BER = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'bau-bericht.json')
nur = sys.argv[1:]
os.makedirs(ZIEL, exist_ok=True)
alt = json.load(open(BER)) if os.path.exists(BER) else {}
fehler_gesamt = 0
for l in LIEDER:
    if nur and l['id'] not in nur:
        continue
    try:
        xml, b = baue(l)
    except Exception as e:
        print('BAUFEHLER', l['id'], e); fehler_gesamt += 1; continue
    f, info = pruefe_xml(xml)
    koll, lage = harmonie_check(b)
    pfad = os.path.join(ZIEL, l['id'] + '.musicxml')
    open(pfad, 'w', encoding='utf-8').write(xml)
    mel = [tonname(e['p'][0]) for e in b['stimmen'][0]['ev'] if e['k'] == 'n'][:8]
    alt[l['id']] = {'datei': pfad, 'takte': info['takte'], 'oben': b['noten_oben'], 'unten': b['noten_unten'], 'div': info['div'],
                    'fehler': f, 'kollisionen': koll, 'lage': lage, 'bytes': len(xml.encode()), 'anfang': mel}
    fehler_gesamt += len(f)
    print(('OK ' if not f else 'FEHLER ') + l['id'], '| Takte', info['takte'], '| RH', b['noten_oben'], 'LH', b['noten_unten'],
          '| Koll', len(koll), '| LH max', lage['unten_max'], 'RH min', lage['oben_min'], '|', ' '.join(mel))
    for x in f[:8]: print('    ', x)
    for x in koll[:5]: print('    !', x)
json.dump(alt, open(BER, 'w'), ensure_ascii=False, indent=1)
print('Fehler gesamt:', fehler_gesamt)
