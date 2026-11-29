#!/usr/bin/env python3
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from klavier_bau import baue, akkordcheck
from lieder_klavier import LIEDER
ziel = sys.argv[1]
nur = sys.argv[2:] or None
os.makedirs(ziel, exist_ok=True)
bericht = {}
for lied in LIEDER:
    if nur and lied['id'] not in nur:
        continue
    lied.setdefault('kopf', 'Eigene einfache Klavierfassung: rechte Hand Melodie, linke Hand Grundton + Akkord. Melodie-Quelle: ' + lied['quelle'] + ' Begleitung: eigener Satz.')
    xml, pr = baue(lied)
    if os.path.basename(ziel) == 'noten':
        pfad = os.path.join(ziel, lied['id'] + '-klavier.musicxml')
    else:
        pfad = os.path.join(ziel, lied['id'] + '-klavier.musicxml')
    with open(pfad, 'w', encoding='utf-8') as f:
        f.write(xml)
    ak = akkordcheck(lied)
    bericht[lied['id']] = {'datei': pfad, 'takte': pr['takte'], 'rh': pr['rh_noten'], 'lh': pr['lh_noten'], 'kollision': pr['kollision'], 'fremdtoene': ak, 'bytes': len(xml.encode())}
    print(lied['id'], pr['takte'], 'Takte', pr['rh_noten'], 'RH', pr['lh_noten'], 'LH', 'Koll:', pr['kollision'], '| Fremdtoene:', len(ak))
    for a in ak: print('    ', a)
json.dump(bericht, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'bau-bericht.json'), 'w'), ensure_ascii=False, indent=1)
