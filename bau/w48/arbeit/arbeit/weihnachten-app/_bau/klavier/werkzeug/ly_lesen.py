#!/usr/bin/env python3
"""Kleiner Leser fuer einstimmige LilyPond-Melodien im \\relative-Modus (nur das Noetigste).

ly_noten(text, bezug="c'", sprache="nederlands") -> Liste von dicts
  {p: (stufe 0-6, alter, oktave) oder None fuer Pause, d: Dauer in Sechzehnteln,
   tie: bool (Haltebogen zum naechsten Ton), melisma: bool (unter Bindebogen, keine eigene Silbe)}
Unterstuetzt: Tonnamen (nederlands: c d e f g a b, cis/es/bes ...; deutsch: h = B, b = Bb),
Oktavzeichen ' und , , Dauern 1 2 4 8 16 mit Punkten, Pausen r, ~, ( ), [ ], Taktstriche |.
Alles andere (Befehle mit \\, Strings, Artikulation) wird uebersprungen.
"""
import re

STUFE = {'c': 0, 'd': 1, 'e': 2, 'f': 3, 'g': 4, 'a': 5, 'b': 6, 'h': 6}
HALB = [0, 2, 4, 5, 7, 9, 11]


def name_lesen(n, sprache):
    """'fis' -> (3, +1); deutsch 'b' -> (6,-1), 'h' -> (6,0)."""
    if sprache == 'deutsch':
        if n == 'h':
            return 6, 0
        if n == 'b':
            return 6, -1
        if n == 'heses':
            return 6, -2
        if n == 'his':
            return 6, 1
        if n == 'hisis':
            return 6, 2
    st = STUFE[n[0]]
    rest = n[1:]
    alter = 0
    # nederlands: es/as (eb, ab), is, es; Doppel: isis/eses
    if n in ('es', 'ees'):
        return 2, -1
    if n in ('as', 'aes'):
        return 5, -1
    if n == 'eses':
        return 2, -2
    if n == 'ases':
        return 5, -2
    while rest:
        if rest.startswith('is'):
            alter += 1
            rest = rest[2:]
        elif rest.startswith('es'):
            alter -= 1
            rest = rest[2:]
        elif rest.startswith('s'):  # 'as' oben abgefangen
            alter -= 1
            rest = rest[1:]
        else:
            raise ValueError('Unbekannter Tonname: ' + n)
    return st, alter


def bezug_lesen(s, sprache='nederlands'):
    m = re.fullmatch(r"([a-h][a-z]*)([',]*)", s)
    st, alter = name_lesen(m.group(1), sprache)
    okt = 3 + m.group(2).count("'") - m.group(2).count(',')  # c = C3, c' = C4
    return st, alter, okt


TOKEN = re.compile(r'''\\[A-Za-z]+|"(?:[^"\\]|\\.)*"|[a-h](?:[a-z]*)[',]*(?:\d+\.*)?!?|r(?:\d+\.*)?|s(?:\d+\.*)?|R\d+(?:\*\d+)?|~|\(|\)|\[|\]|\||\{|\}|<<|>>|\S''')
NOTE = re.compile(r"([a-h][a-z]*)([',]*)(\d+)?(\.*)!?$")


def dauer16(zahl, punkte):
    basis = {1: 16, 2: 8, 4: 4, 8: 2, 16: 1}[zahl]
    d = basis
    add = basis
    for _ in range(punkte):
        add //= 2
        d += add
    return d


def ly_noten(text, bezug="c'", sprache='nederlands'):
    text = re.sub(r'%.*', '', text)
    letzte = bezug_lesen(bezug, sprache)  # (stufe, alter, okt)
    dauer = 4
    out = []
    slur = False
    for tok in TOKEN.findall(text):
        if tok.startswith('\\') or tok.startswith('"') or tok in '{}[]|' or tok in ('<<', '>>'):
            continue
        if tok == '~':
            if out:
                out[-1]['tie'] = True
            continue
        if tok == '(':
            slur = True
            continue
        if tok == ')':
            slur = False
            continue
        m = re.fullmatch(r'r(\d+)?(\.*)', tok)
        if m:
            if m.group(1):
                dauer = dauer16(int(m.group(1)), len(m.group(2)))
            out.append({'p': None, 'd': dauer, 'tie': False, 'melisma': False})
            continue
        m = NOTE.fullmatch(tok)
        if not m or m.group(1) not in _gueltig(sprache):
            continue  # z. B. Artikulationen wie -> oder ^
        st, alter = name_lesen(m.group(1), sprache)
        # relative Oktave: kleinster Abstand (<= Quarte) zur letzten Note
        lst, _, lokt = letzte
        kand = []
        for okt in (lokt - 1, lokt, lokt + 1):
            abstand = (okt * 7 + st) - (lokt * 7 + lst)
            kand.append((abs(abstand), okt))
        kand.sort()
        okt = kand[0][1]
        okt += m.group(2).count("'") - m.group(2).count(',')
        if m.group(3):
            dauer = dauer16(int(m.group(3)), len(m.group(4)))
        mel = bool(slur and out and out[-1]['p'] is not None)
        out.append({'p': (st, alter, okt), 'd': dauer, 'tie': False, 'melisma': mel})
        letzte = (st, alter, okt)
    # Melisma auch fuer Ton nach Haltebogen
    for i in range(1, len(out)):
        if out[i - 1]['tie'] and out[i]['p'] is not None:
            out[i]['melisma'] = True
    return out


_NAMEN = {}


def _gueltig(sprache):
    if sprache not in _NAMEN:
        s = set()
        for b in 'cdefgab':
            s |= {b, b + 'is', b + 'isis', b + 'es', b + 'eses'}
        s |= {'es', 'eses', 'as', 'ases'}
        if sprache == 'deutsch':
            s |= {'h', 'his', 'hisis', 'heses'}
        _NAMEN[sprache] = s
    return _NAMEN[sprache]


def midi(p):
    st, alter, okt = p
    return 12 * (okt + 1) + HALB[st] + alter


def transponiere(p, stufen, halbtoene):
    """Diatonisch um 'stufen' verschieben, Vorzeichen so, dass genau 'halbtoene' herauskommen."""
    st, alter, okt = p
    n = okt * 7 + st + stufen
    nst, nokt = n % 7, n // 7
    ziel = midi(p) + halbtoene
    nalter = ziel - (12 * (nokt + 1) + HALB[nst])
    if abs(nalter) > 2:
        raise ValueError('Transposition unmoeglich')
    return (nst, nalter, nokt)


def name(p):
    if p is None:
        return 'r'
    st, alter, okt = p
    return 'CDEFGAB'[st] + ('#' * alter if alter > 0 else 'b' * (-alter)) + str(okt)


def silben(text):
    """\\addlyrics-Text -> Liste von Silben ('Stil-' = Wort geht weiter, '_' = Ton ohne Silbe)."""
    text = re.sub(r'\\set\s+stanza\s*=\s*"[^"]*"', ' ', text)
    text = re.sub(r'\\[A-Za-z]+', ' ', text)
    text = text.replace('{', ' ').replace('}', ' ').replace('|', ' ')
    roh = text.split()
    out = []
    for t in roh:
        if t == '--':
            if out:
                out[-1] = out[-1] + '-'
            continue
        if t == '__':
            continue
        t = t.replace('\\"', '').replace('"', '')
        t = t.replace('_', ' ').strip() if t != '_' else '_'
        if not t:
            continue
        out.append(t)
    return out


if __name__ == '__main__':
    import sys
    t = open(sys.argv[1], encoding='utf-8').read()
    for n in ly_noten(t, sys.argv[2] if len(sys.argv) > 2 else "c'"):
        print(name(n['p']), n['d'], '~' if n['tie'] else '', 'mel' if n['melisma'] else '')
