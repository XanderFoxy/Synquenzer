#!/usr/bin/env python3
"""MusicXML-Pruefung: Takte voll (je Stimme), Taktart/Tonart vorhanden, Notenwerte passen zur Dauer,
Haltebögen gepaart, Silbentrennung schluessig, Kopfangaben vorhanden.
Aufruf: pruefen.py datei.musicxml ... -> Ausgabe + Rueckgabecode 1 bei Fehlern."""
import sys
import xml.etree.ElementTree as ET

BASIS = {'whole': 16, 'half': 8, 'quarter': 4, 'eighth': 2, '16th': 1, '32nd': 0.5}


def pruefe(pfad):
    fehler, info = [], {}
    roh = open(pfad, encoding='utf-8').read()
    for feld in ('Titel:', 'Komponist:', 'Jahr:', 'Quelle:', 'Lizenz:'):
        if feld not in roh.split('<score-partwise')[0]:
            fehler.append(f'Kopfkommentar ohne {feld}')
    root = ET.fromstring(roh.encode('utf-8'))
    if root.get('version') != '4.0':
        fehler.append('version != 4.0')
    titel = root.findtext('work/work-title')
    if not titel:
        fehler.append('kein work-title')
    if not root.findall('identification/creator[@type="composer"]'):
        fehler.append('kein composer')
    if not root.findtext('identification/rights'):
        fehler.append('keine rights')
    parts = root.findall('part')
    if len(parts) != 1:
        fehler.append(f'{len(parts)} parts')
    takte = parts[0].findall('measure')
    att = takte[0].find('attributes')
    div = int(att.findtext('divisions'))
    beats, btype = int(att.findtext('time/beats')), int(att.findtext('time/beat-type'))
    voll = beats * 4 * div // btype
    fifths = int(att.findtext('key/fifths'))
    staves = int(att.findtext('staves') or 1)
    info.update(titel=titel, takte=len(takte), taktart=f'{beats}/{btype}', quinten=fifths, systeme=staves)
    auftakt = takte[0].get('implicit') == 'yes'
    erste_laenge = None
    offene_ties = {}
    silbe_offen = False
    n_noten = n_silben = 0
    for i, m in enumerate(takte):
        summe = {}
        pos = 0
        for el in m:
            if el.tag == 'backup':
                pos -= int(el.findtext('duration'))
            elif el.tag == 'forward':
                pos += int(el.findtext('duration'))
            elif el.tag == 'note':
                d = int(el.findtext('duration'))
                v = (el.findtext('staff') or '1') + '/' + (el.findtext('voice') or '1')
                typ = el.findtext('type')
                punkte = len(el.findall('dot'))
                soll = BASIS[typ] * div / 4 * (2 - 0.5 ** punkte)
                if abs(soll - d) > 1e-9:
                    fehler.append(f'T{m.get("number")}: Dauer {d} passt nicht zu {typ}+{punkte} Punkt(e)')
                if el.find('chord') is None:
                    summe[v] = summe.get(v, 0) + d
                    pos += d
                p = el.find('pitch')
                if p is not None:
                    n_noten += 1
                    key = (v, p.findtext('step'), p.findtext('alter') or '0', p.findtext('octave'))
                    tys = [t.get('type') for t in el.findall('tie')]
                    if 'stop' in tys:
                        if key not in offene_ties:
                            fehler.append(f'T{m.get("number")}: tie stop ohne start {key}')
                        else:
                            del offene_ties[key]
                    if 'start' in tys:
                        offene_ties[key] = m.get('number')
                    ly = el.find('lyric')
                    if ly is not None:
                        n_silben += 1
                        syl = ly.findtext('syllabic')
                        if syl in ('begin', 'single') and silbe_offen:
                            fehler.append(f'T{m.get("number")}: neue Silbe, obwohl Wort offen')
                        if syl in ('middle', 'end') and not silbe_offen:
                            fehler.append(f'T{m.get("number")}: Silbe {syl} ohne begin')
                        silbe_offen = syl in ('begin', 'middle')
        laengen = set(summe.values())
        if len(laengen) != 1:
            fehler.append(f'T{m.get("number")}: Stimmen ungleich lang {summe}')
            continue
        L = laengen.pop()
        if i == 0 and auftakt:
            erste_laenge = L
            if L >= voll:
                fehler.append('Auftakt nicht kuerzer als Takt')
        elif i == len(takte) - 1 and erste_laenge:
            if L not in (voll, voll - erste_laenge):
                fehler.append(f'Schlusstakt {L} (erwartet {voll - erste_laenge} oder {voll})')
        elif L != voll:
            fehler.append(f'T{m.get("number")}: {L} statt {voll}')
    if offene_ties:
        fehler.append(f'offene Haltebögen: {offene_ties}')
    if silbe_offen:
        fehler.append('letzte Silbe offen')
    info.update(noten=n_noten, silben=n_silben)
    return fehler, info


if __name__ == '__main__':
    schlecht = 0
    for p in sys.argv[1:]:
        f, info = pruefe(p)
        status = 'OK ' if not f else 'FEHLER '
        print(status + p.split('/')[-1], info)
        for x in f[:12]:
            print('   -', x)
        schlecht += bool(f)
    print('Dateien mit Fehlern:', schlecht)
    sys.exit(1 if schlecht else 0)
