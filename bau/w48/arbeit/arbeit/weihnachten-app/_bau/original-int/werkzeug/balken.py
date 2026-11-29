#!/usr/bin/env python3
"""Fuegt Balken (<beam>) fuer Achtel/Sechzehntel ein – je Stimme und Viertelschlag gruppiert (besser lesbar).
Aufruf: balken.py datei.musicxml ...  (Datei wird ueberschrieben; Kopf mit Kommentar bleibt erhalten)."""
import sys
import xml.etree.ElementTree as ET

KURZ = {'eighth': 1, '16th': 2}


def balken_setzen(text):
    i = text.index('<score-partwise')
    kopf, rumpf = text[:i], text[i:]
    root = ET.fromstring(rumpf)
    div = int(root.find('.//attributes/divisions').text)
    schlag = div  # Viertel
    for m in root.iter('measure'):
        pos = 0
        noten = []  # (stimme, start, note-element)
        for el in list(m):
            if el.tag == 'backup':
                pos -= int(el.findtext('duration'))
            elif el.tag == 'forward':
                pos += int(el.findtext('duration'))
            elif el.tag == 'note':
                if el.find('chord') is not None:
                    continue
                d = int(el.findtext('duration'))
                noten.append(((el.findtext('staff') or '1') + '/' + (el.findtext('voice') or '1'), pos, el))
                pos += d
        # Gruppen bilden
        gruppen, akt, akt_key = [], [], None
        for stimme, start, el in noten:
            typ = el.findtext('type')
            ist_kurz = typ in KURZ and el.find('rest') is None and el.find('beam') is None
            key = (stimme, start // schlag)
            if ist_kurz and akt and akt_key == key:
                akt.append(el)
            else:
                if len(akt) >= 2:
                    gruppen.append(akt)
                akt, akt_key = ([el], key) if ist_kurz else ([], None)
        if len(akt) >= 2:
            gruppen.append(akt)
        for g in gruppen:
            n = len(g)
            stufen = [KURZ[e.findtext('type')] for e in g]
            for k, e in enumerate(g):
                werte = [(1, 'begin' if k == 0 else ('end' if k == n - 1 else 'continue'))]
                if stufen[k] == 2:
                    links = k > 0 and stufen[k - 1] == 2
                    rechts = k < n - 1 and stufen[k + 1] == 2
                    if links and rechts:
                        werte.append((2, 'continue'))
                    elif rechts:
                        werte.append((2, 'begin'))
                    elif links:
                        werte.append((2, 'end'))
                    else:
                        werte.append((2, 'backward hook' if k > 0 else 'forward hook'))
                # Einfuegen nach staff (bzw. stem/type), vor notations/lyric
                kinder = list(e)
                nach = None
                for name in ('staff', 'notehead', 'stem', 'accidental', 'dot', 'type'):
                    for idx in range(len(kinder) - 1, -1, -1):
                        if kinder[idx].tag == name:
                            nach = idx
                            break
                    if nach is not None:
                        break
                for j, (nr, wert) in enumerate(werte):
                    b = ET.Element('beam', number=str(nr))
                    b.text = wert
                    e.insert(nach + 1 + j, b)
    return kopf + ET.tostring(root, encoding='unicode') + '\n'


if __name__ == '__main__':
    for p in sys.argv[1:]:
        t = open(p, encoding='utf-8').read()
        if '<beam ' in t:
            print('schon Balken:', p)
            continue
        open(p, 'w', encoding='utf-8').write(balken_setzen(t))
        print('Balken gesetzt:', p.split('/')[-1])
