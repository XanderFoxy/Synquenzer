#!/usr/bin/env python3
"""Baut alle Dateien nach daten/noten/original/ und schreibt _bau/original-int/bau-bericht.json."""
import json
import os
import sys
from xml.sax.saxutils import escape

HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HIER)
NACHBAR = os.path.normpath(os.path.join(HIER, '..', '..', 'klavier', 'werkzeug'))
sys.path.insert(1, NACHBAR)

import satz  # noqa: E402
from lieder_int import SATB, MELODIE, BEARB_LEICHT  # noqa: E402
import klavier_bau  # noqa: E402  (nur gelesen, nicht veraendert)

ZIEL = os.path.normpath(os.path.join(HIER, '..', '..', '..', 'daten', 'noten', 'original'))
os.makedirs(ZIEL, exist_ok=True)
nur = sys.argv[1:] or None
bericht = {}

for lied in SATB:
    if nur and lied['id'] not in nur:
        continue
    xml, b = satz.baue(lied)
    pfad = os.path.join(ZIEL, lied['id'] + '.musicxml')
    open(pfad, 'w', encoding='utf-8').write(xml)
    b['datei'] = pfad
    b['bytes'] = len(xml.encode())
    b['art'] = 'satb'
    bericht[lied['id']] = b
    print(lied['id'], b)


def kopf_kommentar(l):
    zeilen = [f'  Titel:      {l["titel"]}', f'  Komponist:  {l["komponist"]}',
              f'  Text:       {l["urheber"][1][1] if len(l["urheber"]) > 1 else "–"}', f'  Jahr:       {l["jahr"]}',
              f'  Fassung:    {l["fassung"]}', f'  Quelle:     {l["quelle"]}', f'  Klaviersatz: {BEARB_LEICHT}',
              f'  Lizenz:     {l["rechte"]}']
    if l.get('unsicher'):
        zeilen.append(f'  Unsicher:   {l["unsicher"]}')
    return '<!--\n' + '\n'.join(escape(z).replace('--', '–') for z in zeilen) + '\n-->'


for lied in MELODIE:
    if nur and lied['id'] not in nur:
        continue
    lied = dict(lied)
    lied['kopf'] = 'KOPF'
    xml, pr = klavier_bau.baue(lied)
    # Kopf ersetzen und Felder ergaenzen (Jahr, Fassung, Unsicher)
    xml = xml.replace('<!-- KOPF -->', kopf_kommentar(lied))
    xml = xml.replace('<creator type="arranger">Eigener einfacher Klaviersatz (Weihnachts-App, 2026)</creator>',
                      f'<creator type="arranger">{escape(BEARB_LEICHT)}</creator>')
    extra = (f'<miscellaneous-field name="fassung">{escape(lied["fassung"])}</miscellaneous-field>'
             f'<miscellaneous-field name="jahr">{escape(lied["jahr"])}</miscellaneous-field>')
    if lied.get('unsicher'):
        extra += f'<miscellaneous-field name="unsicher">{escape(lied["unsicher"])}</miscellaneous-field>'
    xml = xml.replace('</miscellaneous>', extra + '</miscellaneous>', 1)
    xml = xml.replace('<work><work-title>', '<work><work-title>', 1)
    pfad = os.path.join(ZIEL, lied['id'] + '.musicxml')
    open(pfad, 'w', encoding='utf-8').write(xml)
    ak = klavier_bau.akkordcheck(lied)
    bericht[lied['id']] = {'datei': pfad, 'takte': pr['takte'], 'noten': {'RH': pr['rh_noten'], 'LH': pr['lh_noten']},
                           'kollision': pr['kollision'], 'fremdtoene': ak, 'bytes': len(xml.encode()), 'art': 'melodie'}
    print(lied['id'], pr['takte'], 'Takte', pr['rh_noten'], 'RH', pr['lh_noten'], 'LH', 'Koll:', pr['kollision'], 'Fremdtoene:', len(ak))
    for a in ak:
        print('    ', a)

alt = {}
bp = os.path.join(HIER, '..', 'bau-bericht.json')
if nur and os.path.exists(bp):
    alt = json.load(open(bp))
alt.update(bericht)
json.dump(alt, open(bp, 'w'), ensure_ascii=False, indent=1)

# Balken fuer Achtel/Sechzehntel (Lesbarkeit)
from balken import balken_setzen  # noqa: E402
for _id, _b in bericht.items():
    _t = open(_b['datei'], encoding='utf-8').read()
    if '<beam ' not in _t:
        open(_b['datei'], 'w', encoding='utf-8').write(balken_setzen(_t))
print('Balken gesetzt:', len(bericht))
