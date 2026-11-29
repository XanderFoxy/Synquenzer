#!/usr/bin/env python3
"""Baut einfache Klavierfassungen (2 Systeme) als MusicXML.
Rechte Hand: Melodie (System 1, Stimme 1, mit Liedtext).  Linke Hand: Grundton + Akkord (System 2, Stimme 5).
Dauern in Sechzehnteln (divisions = 4 je Viertel).
"""
import os
import sys
from xml.sax.saxutils import escape

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ly_lesen import ly_noten, transponiere, midi, silben, HALB  # noqa: E402

TYP = {1: ('16th', 0), 2: ('eighth', 0), 3: ('eighth', 1), 4: ('quarter', 0), 6: ('quarter', 1),
       8: ('half', 0), 12: ('half', 1), 16: ('whole', 0)}
STEP = 'CDEFGAB'


def zerlege(d):
    """Dauer in darstellbare Stuecke (absteigend)."""
    out = []
    while d > 0:
        for k in (16, 12, 8, 6, 4, 3, 2, 1):
            if k <= d:
                out.append(k)
                d -= k
                break
    return out


# ───────────── Akkorde ─────────────
def ton_lesen(s):
    """'Bb' -> (6,-1), 'F#' -> (3,1)."""
    st = STEP.index(s[0])
    alter = s[1:].count('#') - s[1:].count('b')
    return st, alter


def plus(ton, stufen, halb):
    st, alter = ton
    nst = (st + stufen) % 7
    ziel = (HALB[st] + alter + halb) % 12
    na = (ziel - HALB[nst] + 6) % 12 - 6
    return nst, na


def akkord_toene(sym):
    """'G7' -> spelled tones (Grundton, Terz, [Quinte], [Septime]); fuer die Begleitung ohne Quinte bei 7."""
    if sym[1:2] in ('#', 'b'):
        wurzel, rest = sym[:2], sym[2:]
    else:
        wurzel, rest = sym[:1], sym[1:]
    r = ton_lesen(wurzel)
    moll = rest.startswith('m') and not rest.startswith('maj')
    sept = rest.endswith('7')
    terz = plus(r, 2, 3 if moll else 4)
    quinte = plus(r, 4, 7)
    voll = [r, terz, quinte]
    if sept:
        voll.append(plus(r, 6, 10))
        begl = [r, terz, voll[3]]
    else:
        begl = [r, terz, quinte]
    return r, voll, begl


def pc(t):
    return (HALB[t[0]] + t[1]) % 12


def lage_kandidaten(toene, unten=43, oben=62):
    """Alle engen Lagen (Umkehrungen) der Toene im Bereich -> Liste von [(midi, ton)]."""
    kand = []
    n = len(toene)
    for start in range(n):
        reihe = [toene[(start + i) % n] for i in range(n)]
        for okt in range(1, 5):
            m0 = 12 * (okt + 1) + pc(reihe[0])
            akk = [(m0, reihe[0])]
            for t in reihe[1:]:
                m = akk[-1][0] + 1
                while m % 12 != pc(t):
                    m += 1
                akk.append((m, t))
            if akk[0][0] >= unten and akk[-1][0] <= oben and akk[-1][0] - akk[0][0] <= 10:
                kand.append(akk)
    return kand


def waehle_lage(toene, vorher, mel_min, unten=43, oben=62):
    best = None
    for k in lage_kandidaten(toene, unten, oben):
        top = k[-1][0]
        if top >= mel_min:
            continue
        if vorher:
            a = sorted(x[0] for x in vorher)
            b = sorted(x[0] for x in k)
            kosten = sum(abs(x - y) for x, y in zip(a, b))
        else:
            kosten = abs(sum(x[0] for x in k) / len(k) - 52) * 1.5
        if top > mel_min - 3:
            kosten += 8
        if best is None or kosten < best[0]:
            best = (kosten, k)
    if best is None:
        raise ValueError(f'Keine Lage fuer {toene} unter Melodie {mel_min}')
    return best[1]


def grundton_unter(r, lage, unten=36):
    # Grundton am tiefsten Akkordton oder darunter (wenig Sprung fuer die linke Hand)
    m = lage[0][0]
    while m % 12 != pc(r):
        m -= 1
    if m < unten:
        m += 12
    return m


# ───────────── XML ─────────────
def pitch_xml(m, ton):
    st, alter = ton
    okt = (m - alter - HALB[st]) // 12 - 1
    s = f'<pitch><step>{STEP[st]}</step>'
    if alter:
        s += f'<alter>{alter}</alter>'
    return s + f'<octave>{okt}</octave></pitch>'


def note_xml(m, ton, d, staff, voice, akkord=False, tie_start=False, tie_stop=False, lyric=None):
    typ, punkt = TYP[d]
    x = '<note>' + ('<chord/>' if akkord else '')
    x += '<rest/>' if m is None else pitch_xml(m, ton)
    x += f'<duration>{d}</duration>'
    if m is not None:
        if tie_stop:
            x += '<tie type="stop"/>'
        if tie_start:
            x += '<tie type="start"/>'
    x += f'<voice>{voice}</voice><type>{typ}</type>' + '<dot/>' * punkt + f'<staff>{staff}</staff>'
    if m is not None and (tie_start or tie_stop):
        x += '<notations>' + ('<tied type="stop"/>' if tie_stop else '') + ('<tied type="start"/>' if tie_start else '') + '</notations>'
    if lyric:
        syl, text = lyric
        x += f'<lyric number="1"><syllabic>{syl}</syllabic><text>{escape(text)}</text></lyric>'
    return x + '</note>'


TAKTFUELLE = {(4, 4): 16, (3, 4): 12, (6, 8): 12, (2, 4): 8, (2, 2): 16}
# Muster fuer einen ganzen Takt mit einem Akkord: (Grundton-Dauer, Akkord-Dauer)
MUSTER = {(4, 4): (8, 8), (3, 4): (4, 8), (6, 8): (6, 6), (2, 4): (4, 4), (2, 2): (8, 8)}


def melodie(lied):
    noten = ly_noten(lied['ly'], lied.get('bezug', "c'"), lied.get('sprache', 'nederlands'))
    if lied.get('trans'):
        st, ht = lied['trans']
        for n in noten:
            if n['p'] is not None:
                n['p'] = transponiere(n['p'], st, ht)
    return noten


def in_takte(noten, voll, auftakt):
    """-> Liste von Takten, jeder Takt Liste von Stuecken {m, ton, d, tie_start, tie_stop, neu(bool, Silbe nehmen)}."""
    takte, akt, rest = [], [], (auftakt or voll)
    tie_offen = False
    for n in noten:
        d = n['d']
        erstes = True
        while d > 0:
            teil = min(d, rest)
            stuecke = zerlege(teil)
            for j, s in enumerate(stuecke):
                letzter_teil = (d - teil == 0) and (j == len(stuecke) - 1)
                if n['p'] is None:
                    akt.append({'m': None, 'ton': None, 'd': s, 'neu': False, 'ts': False, 'te': False})
                else:
                    st, alter, okt = n['p']
                    akt.append({'m': midi(n['p']), 'ton': (st, alter), 'd': s,
                                'neu': erstes and not tie_offen,
                                'te': (not erstes) or tie_offen,
                                'ts': (not letzter_teil) or n['tie']})
                erstes = False
                tie_offen = False
            d -= teil
            rest -= teil
            if rest == 0:
                takte.append(akt)
                akt, rest = [], voll
        tie_offen = n['tie'] and n['p'] is not None
    if akt:
        takte.append(akt)
    return takte


def akkorde_lesen(zeile, laengen):
    takte = [t.strip() for t in zeile.split('|')]
    if len(takte) != len(laengen):
        raise ValueError(f'Akkordzeile hat {len(takte)} Takte, Melodie {len(laengen)}')
    out = []
    for t, L in zip(takte, laengen):
        if t in ('', '-'):
            out.append([(None, L)])
            continue
        teile = t.split()
        seg = []
        frei = [p for p in teile if ':' not in p]
        fest = sum(int(p.split(':')[1]) for p in teile if ':' in p)
        je = (L - fest) // len(frei) if frei else 0
        for p in teile:
            if ':' in p:
                s, d = p.split(':')
                seg.append((s, int(d)))
            else:
                seg.append((p, je))
        if sum(d for _, d in seg) != L:
            raise ValueError(f'Akkorde {t!r} ergeben {sum(d for _, d in seg)} statt {L}')
        out.append(seg)
    return out


def baue(lied):
    beats, btype = lied['takt']
    voll = TAKTFUELLE[(beats, btype)]
    noten = melodie(lied)
    takte = in_takte(noten, voll, lied.get('auftakt', 0))
    laengen = [sum(s['d'] for s in t) for t in takte]
    for i, L in enumerate(laengen):
        if 0 < i < len(laengen) - 1 and L != voll:
            raise ValueError(f'{lied["id"]}: Takt {i} hat {L} statt {voll}')
    akk = akkorde_lesen(lied['akkorde'], laengen)
    takte2 = None
    if lied.get('ly2'):  # zweite Stimme der rechten Hand (ohne Text)
        noten2 = ly_noten(lied['ly2'], lied.get('bezug2', "c'"), lied.get('sprache', 'nederlands'))
        takte2 = in_takte(noten2, voll, lied.get('auftakt', 0))
        if [sum(s['d'] for s in t) for t in takte2] != laengen:
            raise ValueError(f'{lied["id"]}: zweite Stimme passt nicht zu den Takten')

    # Liedtext
    sil = silben(lied['text']) if lied.get('text') else None
    if sil is not None:
        neu = sum(1 for t in takte for s in t if s.get('neu'))
        if neu != len(sil):
            raise ValueError(f'{lied["id"]}: {neu} Toene, aber {len(sil)} Silben')
    si = 0
    silbe_offen = False

    z = ['<?xml version="1.0" encoding="UTF-8"?>',
         '<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 4.0 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">',
         f'<!-- {escape(lied["kopf"])} -->',
         '<score-partwise version="4.0">',
         f'  <work><work-title>{escape(lied["titel"])}</work-title></work>',
         '  <identification>']
    for typ, nm in lied['urheber']:
        z.append(f'    <creator type="{typ}">{escape(nm)}</creator>')
    z.append('    <creator type="arranger">Eigener einfacher Klaviersatz (Weihnachts-App, 2026)</creator>')
    z.append(f'    <rights>{escape(lied["rechte"])}</rights>')
    z.append('    <encoding><software>eigener Satz (klavier_bau.py)</software><encoding-date>2026-11-29</encoding-date></encoding>')
    z.append(f'    <miscellaneous><miscellaneous-field name="melodie-quelle">{escape(lied["quelle"])}</miscellaneous-field>'
             f'<miscellaneous-field name="schwierigkeit">{escape(lied["schwierigkeit"])}</miscellaneous-field></miscellaneous>')
    z.append('  </identification>')
    z.append('  <part-list><score-part id="P1"><part-name>Klavier</part-name></score-part></part-list>')
    z.append('  <part id="P1">')

    vorher = None
    pruef = {'lh_noten': 0, 'rh_noten': 0, 'kollision': []}
    for i, takt in enumerate(takte):
        auftakt = i == 0 and lied.get('auftakt')
        nummer = 0 if auftakt else (i if lied.get('auftakt') else i + 1)
        L = laengen[i]
        z.append(f'    <measure number="{nummer}"' + (' implicit="yes"' if auftakt else '') + '>')
        if i == 0:
            z.append(f'      <attributes><divisions>4</divisions><key><fifths>{lied["quinten"]}</fifths><mode>major</mode></key>'
                     f'<time><beats>{beats}</beats><beat-type>{btype}</beat-type></time><staves>2</staves>'
                     '<clef number="1"><sign>G</sign><line>2</line></clef><clef number="2"><sign>F</sign><line>4</line></clef></attributes>')
            bu, dot, bpm = lied['metronom']
            z.append(f'      <direction placement="above"><direction-type><metronome><beat-unit>{bu}</beat-unit>' +
                     ('<beat-unit-dot/>' if dot else '') + f'<per-minute>{bpm}</per-minute></metronome></direction-type>'
                     f'<staff>1</staff><sound tempo="{lied["tempo_viertel"]}"/></direction>')
        # rechte Hand
        pos = 0
        rh_zeit = []
        for s in takt:
            ly = None
            if s.get('neu') and sil is not None:
                t = sil[si]
                si += 1
                if t != '_':
                    weiter = t.endswith('-')
                    text = t.rstrip('-')
                    syl = ('middle' if weiter else 'end') if silbe_offen else ('begin' if weiter else 'single')
                    silbe_offen = weiter
                    ly = (syl, text)
            z.append('      ' + note_xml(s['m'], s['ton'], s['d'], 1, 1, tie_start=s.get('ts'), tie_stop=s.get('te'), lyric=ly))
            if s['m'] is not None:
                pruef['rh_noten'] += 1
                rh_zeit.append((pos, pos + s['d'], s['m']))
            pos += s['d']
        if takte2:
            z.append(f'      <backup><duration>{L}</duration></backup>')
            pos2 = 0
            for s in takte2[i]:
                z.append('      ' + note_xml(s['m'], s['ton'], s['d'], 1, 2, tie_start=s.get('ts'), tie_stop=s.get('te')))
                if s['m'] is not None:
                    pruef['rh_noten'] += 1
                    rh_zeit.append((pos2, pos2 + s['d'], s['m']))
                pos2 += s['d']
        z.append(f'      <backup><duration>{L}</duration></backup>')
        # linke Hand
        segs = akk[i]
        letzter = i == len(takte) - 1
        p0 = 0
        for sym, d in segs:
            if sym is None:
                for k in zerlege(d):
                    z.append('      ' + note_xml(None, None, k, 2, 5))
                p0 += d
                continue
            r, voll_t, begl = akkord_toene(sym)
            mel = [m for a, b, m in rh_zeit if a < p0 + d and b > p0]
            mel_min = min(mel) if mel else 72
            if letzter:
                lage = waehle_lage(voll_t[:3], vorher, mel_min)
            else:
                lage = waehle_lage(begl, vorher, mel_min)
            vorher = lage
            ganzer_takt = (d == L == voll and not letzter and lied.get('muster', 'bass-akkord') == 'bass-akkord')
            stuecke = []  # (start, dauer, [(midi, ton)])
            if ganzer_takt:
                a, b = MUSTER[(beats, btype)]
                g = grundton_unter(r, lage)
                stuecke.append((p0, a, [(g, r)]))
                stuecke.append((p0 + a, b, lage))
            else:
                stuecke.append((p0, d, lage))
            for st0, dd, toene in stuecke:
                teile = zerlege(dd)
                for j, k in enumerate(teile):
                    ts = j < len(teile) - 1
                    te = j > 0
                    for n, (m, ton) in enumerate(toene):
                        z.append('      ' + note_xml(m, ton, k, 2, 5, akkord=n > 0, tie_start=ts, tie_stop=te))
                        pruef['lh_noten'] += 1
                for m, _ in toene:
                    for a, b, mm in rh_zeit:
                        if a < st0 + dd and b > st0 and mm == m:
                            pruef['kollision'].append((nummer, m))
            p0 += d
        if p0 != L:
            raise ValueError(f'{lied["id"]}: LH Takt {nummer} {p0} statt {L}')
        if letzter:
            z.append('      <barline location="right"><bar-style>light-heavy</bar-style></barline>')
        z.append('    </measure>')
    z.append('  </part>')
    z.append('</score-partwise>')
    if sil is not None and si != len(sil):
        raise ValueError('Silben uebrig')
    pruef['takte'] = len(takte)
    return '\n'.join(z) + '\n', pruef


def akkordcheck(lied):
    """Melodietoene auf Schlagzeiten, die nicht im Akkord liegen (zur Kontrolle)."""
    beats, btype = lied['takt']
    voll = TAKTFUELLE[(beats, btype)]
    schlag = 6 if btype == 8 else (8 if (beats, btype) == (2, 2) else 4)
    takte = in_takte(melodie(lied), voll, lied.get('auftakt', 0))
    laengen = [sum(s['d'] for s in t) for t in takte]
    akk = akkorde_lesen(lied['akkorde'], laengen)
    out = []
    for i, takt in enumerate(takte):
        pos = 0
        # Positionen relativ zum Taktanfang (Auftakt: von hinten)
        off = voll - laengen[0] if i == 0 and lied.get('auftakt') else 0
        for s in takt:
            if s['m'] is not None and (pos + off) % schlag == 0:
                p0 = 0
                for sym, d in akk[i]:
                    if p0 <= pos < p0 + d and sym:
                        _, voll_t, _ = akkord_toene(sym)
                        if s['m'] % 12 not in {pc(t) for t in voll_t}:
                            out.append(f'T{i} pos{pos} {STEP[s["ton"][0]]}{"#" if s["ton"][1] > 0 else ("b" if s["ton"][1] < 0 else "")} ueber {sym} (Dauer {s["d"]})')
                    p0 += d
            pos += s['d']
    return out
