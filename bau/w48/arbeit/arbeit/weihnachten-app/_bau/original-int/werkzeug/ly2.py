#!/usr/bin/env python3
"""Kleiner LilyPond-Leser fuer Stimmen aus Wikipedia-<score>-Notensaetzen (nur das Noetige).

stimme(text, modus='relative', bezug="c'", sprache='nederlands') -> Liste von Ereignissen
  {'p': [(stufe, alter, oktave), ...] oder [] (Pause), 'd': Dauer in 16teln, 'tie': bool, 'mel': bool}
Unterstuetzt: Tonnamen (nederlands/deutsch), Oktavzeichen, Dauern 1 2 4 8 16 mit Punkten,
Akkorde <...>, q (Akkord wiederholen), Pausen r/s, R2*4 (Ganztaktpausen), ~, ( ), \( \),
\repeat unfold|volta N { ... } (wird ausgeschrieben). Befehle, Strings, Artikulationen werden uebersprungen.
Oktave: c' = C4 (MusicXML-Oktave 4).
"""
import re

STUFE = {'c': 0, 'd': 1, 'e': 2, 'f': 3, 'g': 4, 'a': 5, 'b': 6, 'h': 6}
HALB = [0, 2, 4, 5, 7, 9, 11]


def name_lesen(n, sprache):
    if sprache == 'deutsch':
        sonder = {'h': (6, 0), 'b': (6, -1), 'heses': (6, -2), 'his': (6, 1), 'hisis': (6, 2)}
        if n in sonder:
            return sonder[n]
    if n in ('es', 'ees'):
        return 2, -1
    if n in ('as', 'aes'):
        return 5, -1
    if n == 'eses':
        return 2, -2
    if n == 'ases':
        return 5, -2
    st = STUFE[n[0]]
    rest, alter = n[1:], 0
    while rest:
        if rest.startswith('is'):
            alter += 1
            rest = rest[2:]
        elif rest.startswith('es'):
            alter -= 1
            rest = rest[2:]
        elif rest.startswith('s'):
            alter -= 1
            rest = rest[1:]
        else:
            raise ValueError('Unbekannter Tonname: ' + n)
    return st, alter


def gueltig(sprache):
    s = set()
    for b in 'cdefgab':
        s |= {b, b + 'is', b + 'isis', b + 'es', b + 'eses'}
    s |= {'es', 'eses', 'as', 'ases'}
    if sprache == 'deutsch':
        s |= {'h', 'his', 'hisis', 'heses'}
    return s


def dauer16(zahl, punkte):
    basis = {1: 16, 2: 8, 4: 4, 8: 2, 16: 1}[zahl]
    d, add = basis, basis
    for _ in range(punkte):
        add //= 2
        d += add
    return d


TOKEN = re.compile(r'''\\bezug\s+[a-h][a-z]*[',]*|\\repeat\s+(?:unfold|volta)\s+\d+|\\[A-Za-z]+|"(?:[^"\\]|\\.)*"|\\\(|\\\)|<<|>>|<|>(?:\d+\.*)?|'''
                   r'''[a-h][a-z]*[',]*!?\d*\.*|q\d*\.*|[rsR]\d*\.*(?:\*\d+)?|~|\(|\)|\[|\]|\||\{|\}|-\.|-[>^_!+]|\^|_|\d+|\S''')
NOTE = re.compile(r"([a-h][a-z]*)([',]*)!?(\d+)?(\.*)$")


def _klammer_ende(toks, i):
    """Index der zu toks[i]=='{' passenden '}'."""
    tiefe = 0
    for j in range(i, len(toks)):
        if toks[j] == '{':
            tiefe += 1
        elif toks[j] == '}':
            tiefe -= 1
            if tiefe == 0:
                return j
    raise ValueError('Klammer nicht geschlossen')


def _ausschreiben(toks):
    out, i = [], 0
    while i < len(toks):
        t = toks[i]
        m = re.fullmatch(r'\\repeat\s+(?:unfold|volta)\s+(\d+)', t)
        if m:
            n = int(m.group(1))
            j = i + 1
            if toks[j] != '{':
                raise ValueError('\\repeat ohne {')
            k = _klammer_ende(toks, j)
            inner = _ausschreiben(toks[j + 1:k])
            out += inner * n
            i = k + 1
            continue
        out.append(t)
        i += 1
    return out


def stimme(text, modus='relative', bezug="c'", sprache='nederlands'):
    text = re.sub(r'%.*', '', text)
    for muster in (r'\\key\s+[a-z]+\s+\\(?:major|minor)', r'\\time\s+\d+/\d+', r'\\clef\s+"?\w+"?', r'\\partial\s+\d+\.*',
                   r'\\tempo\s+\d+\s*=\s*\d+', r'\\set\s+[\w.]+\s*=\s*\S+', r'\\override\s+\S+\s*=?\s*\S+',
                   r'\\bar\s+"[^"]*"', r'\\tweak\s+\S+\s+\S+', r'\\volta\s+\d+', r'\\language\s+"\w+"', r"\\relative\s+[a-h][a-z]*[',]*", r'\\new\s+\w+', r'\\repeat\s+segno\s+\d+'):
        text = re.sub(muster, ' ', text)
    toks = TOKEN.findall(text)
    namen = gueltig(sprache)

    def okt_lesen(zeichen):
        return zeichen.count("'") - zeichen.count(',')

    m = re.fullmatch(r"([a-h][a-z]*)([',]*)", bezug)
    st0, a0 = name_lesen(m.group(1), sprache)
    letzte = (st0, a0, 3 + okt_lesen(m.group(2)))
    dauer = 4
    out, slur = [], False
    letzter_akkord = None
    i = 0
    stapel = []  # je '{': None oder (Startindex in out, Anzahl)
    wdh_wartet = None

    def relativ(st, alter, zeichen, ref):
        lst, _, lokt = ref
        kand = sorted((abs((o * 7 + st) - (lokt * 7 + lst)), o) for o in (lokt - 1, lokt, lokt + 1))
        return (st, alter, kand[0][1] + okt_lesen(zeichen))

    def ton(tok, ref):
        mm = NOTE.fullmatch(tok)
        st, alter = name_lesen(mm.group(1), sprache)
        if modus == 'relative':
            p = relativ(st, alter, mm.group(2), ref)
        else:
            p = (st, alter, 3 + okt_lesen(mm.group(2)))
        return p, mm.group(3), len(mm.group(4))

    def neu(pitches, d):
        mel = bool(slur and out and out[-1]['p'])
        out.append({'p': pitches, 'd': d, 'tie': False, 'mel': mel})

    while i < len(toks):
        tok = toks[i]
        i += 1
        mw = re.fullmatch(r'\\repeat\s+(?:unfold|volta)\s+(\d+)', tok)
        if mw:
            wdh_wartet = int(mw.group(1))
            continue
        if tok == '{':
            stapel.append((len(out), wdh_wartet) if wdh_wartet else None)
            wdh_wartet = None
            continue
        if tok == '}':
            eintrag = stapel.pop() if stapel else None
            if eintrag:
                start, anzahl = eintrag
                koerper = out[start:]
                for _ in range(anzahl - 1):
                    out.extend(dict(e, p=list(e['p'])) for e in koerper)
            continue
        mb = re.fullmatch(r"\\bezug\s+([a-h][a-z]*)([',]*)", tok)
        if mb:  # relative Bezugstonhoehe neu setzen (fuer ausgeschriebene Wiederholungen)
            sb, ab = name_lesen(mb.group(1), sprache)
            letzte = (sb, ab, 3 + okt_lesen(mb.group(2)))
            continue
        if tok.startswith('\\') and tok not in ('\\(', '\\)'):
            continue
        if tok.startswith('"') or tok in ('[', ']', '|', '{', '}', '<<', '>>', '-.', '^', '_') or re.fullmatch(r'-[>^_!+]', tok):
            continue
        if tok == '~':
            if out:
                out[-1]['tie'] = True
            continue
        if tok in ('(', '\\('):
            slur = True
            continue
        if tok in (')', '\\)'):
            slur = False
            continue
        if tok == '<':  # Akkord
            pitches, ref = [], letzte
            while not toks[i].startswith('>'):
                t = toks[i]
                i += 1
                mm = NOTE.fullmatch(t)
                if mm and mm.group(1) in namen:
                    p, _, _ = ton(t, ref)
                    if not pitches:
                        letzte = p
                    pitches.append(p)
                    ref = p
            schluss = toks[i]
            i += 1
            mm = re.fullmatch(r'>(\d+)?(\.*)', schluss)
            if mm.group(1):
                dauer = dauer16(int(mm.group(1)), len(mm.group(2)))
            letzter_akkord = pitches
            neu(list(pitches), dauer)
            continue
        mm = re.fullmatch(r'q(\d+)?(\.*)', tok)
        if mm:
            if mm.group(1):
                dauer = dauer16(int(mm.group(1)), len(mm.group(2)))
            neu(list(letzter_akkord), dauer)
            continue
        mm = re.fullmatch(r'R(\d+)(\.*)(?:\*(\d+))?', tok)
        if mm:
            d = dauer16(int(mm.group(1)), len(mm.group(2)))
            for _ in range(int(mm.group(3) or 1)):
                out.append({'p': [], 'd': d, 'tie': False, 'mel': False})
            continue
        mm = re.fullmatch(r'[rs](\d+)?(\.*)', tok)
        if mm:
            if mm.group(1):
                dauer = dauer16(int(mm.group(1)), len(mm.group(2)))
            out.append({'p': [], 'd': dauer, 'tie': False, 'mel': False})
            continue
        mm = NOTE.fullmatch(tok)
        if mm and mm.group(1) in namen:
            p, z, punkte = ton(tok, letzte)
            if z:
                dauer = dauer16(int(z), punkte)
            letzte = p
            neu([p], dauer)
            continue
        # alles andere (Fingersaetze, Zahlen nach Befehlen, Zeichen) ueberspringen
    # Ton nach Haltebogen: keine neue Silbe
    for k in range(1, len(out)):
        if out[k - 1]['tie'] and out[k]['p']:
            out[k]['mel'] = True
    return out


def midi(p):
    st, alter, okt = p
    return 12 * (okt + 1) + HALB[st] + alter


def name(p):
    st, alter, okt = p
    return 'CDEFGAB'[st] + ('#' * alter if alter > 0 else 'b' * (-alter)) + str(okt)


def silben(text):
    """LilyPond-Liedtext -> Silbenliste ('Stil-' = Wort geht weiter, '_' = Ton ohne Silbe)."""
    text = re.sub(r'\\set\s+stanza\s*=\s*"[^"]*"', ' ', text)
    text = re.sub(r'\\[A-Za-z]+', ' ', text)
    for z in '{}|':
        text = text.replace(z, ' ')
    out = []
    for t in text.split():
        if t == '--':
            if out:
                out[-1] += '-'
            continue
        if t == '__':
            continue
        t = t.replace('\\"', '"')
        if t.startswith('"') and t.endswith('"') and len(t) > 1:
            t = t[1:-1]
        t = t if t == '_' else t.replace('_', ' ')
        if t:
            out.append(t)
    return out


if __name__ == '__main__':
    import sys
    for e in stimme(open(sys.argv[1]).read(), *(sys.argv[2:])):
        print('+'.join(name(p) for p in e['p']) or 'r', e['d'], '~' if e['tie'] else '', 'mel' if e['mel'] else '')
