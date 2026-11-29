#!/usr/bin/env python3
"""satz.py – kleiner Notensatz-Baukasten: LilyPond-Teilmenge -> MusicXML 4.0 (Klavier, 2 Systeme).

Eingabe je Stimme: LilyPond-Noten (relativ oder absolut, Sprache "deutsch" oder "nederlands"):
  Töne c d e f g a h/b, fis/es/as …, Oktavzeichen ' , ; Dauern 1 2 4 8 16 32 mit Punkten;
  Akkorde <c e g>4, q (Akkord wiederholen), Pausen r, unsichtbare Pausen s, Ton\\rest (Pause mit Lage),
  ~ (Haltebogen), ( ) (Bindebogen), \\fermata. Taktstriche | werden geprüft, sonst ignoriert.
Liedtext: LilyPond-Art "Stil -- le Nacht", "_" = Ton ohne eigene Silbe.
"""
import re
import math
import datetime
import xml.etree.ElementTree as ET
from xml.sax.saxutils import escape

STUFE = {'c': 0, 'd': 1, 'e': 2, 'f': 3, 'g': 4, 'a': 5, 'b': 6, 'h': 6}
HALB = [0, 2, 4, 5, 7, 9, 11]
TPQ = 8  # Ticks je Viertel (32tel = 1)
SCHRITT = 'CDEFGAB'


# ───────────────────────── Tonnamen ─────────────────────────
def name_lesen(n, sprache):
    if sprache == 'deutsch':
        tab = {'h': (6, 0), 'b': (6, -1), 'his': (6, 1), 'hisis': (6, 2), 'heses': (6, -2)}
        if n in tab:
            return tab[n]
        if n.startswith('b') or n.startswith('h'):
            raise ValueError('Tonname (deutsch) unbekannt: ' + n)
    if n in ('es', 'ees'):
        return 2, -1
    if n in ('as', 'aes'):
        return 5, -1
    if n == 'eses':
        return 2, -2
    if n == 'ases':
        return 5, -2
    if n[0] not in 'cdefgab':
        raise ValueError('Tonname unbekannt: ' + n)
    st, rest, alt = STUFE[n[0]], n[1:], 0
    while rest:
        if rest.startswith('is'):
            alt += 1
            rest = rest[2:]
        elif rest.startswith('es'):
            alt -= 1
            rest = rest[2:]
        else:
            raise ValueError('Tonname unbekannt: ' + n)
    return st, alt


def midi(p):
    st, alt, okt = p
    return 12 * (okt + 1) + HALB[st] + alt


def tonname(p):
    st, alt, okt = p
    return SCHRITT[st] + ('#' * alt if alt > 0 else 'b' * (-alt)) + str(okt)


def bezug(s, sprache):
    m = re.fullmatch(r"([a-h][a-z]*)([',]*)", s)
    st, alt = name_lesen(m.group(1), sprache)
    return (st, alt, 3 + m.group(2).count("'") - m.group(2).count(','))


def dauer(zahl, punkte):
    basis = TPQ * 4 // zahl
    d, add = basis, basis
    for _ in range(punkte):
        add //= 2
        d += add
    return d


TOKEN = re.compile(r'''%[^\n]*|\\[A-Za-z]+|"(?:[^"\\]|\\.)*"|<<|>>|<|>|[a-hqrs][a-z]*[',]*(?:\d+\.*)?|\d+\.*|~|\(|\)|\[|\]|\||\S''')
NOTE = re.compile(r"([a-h][a-z]*)([',]*)(\d+)?(\.*)$")


def ly(text, rel=None, sprache='deutsch'):
    """-> Liste von Ereignissen {k:'n'|'r'|'s', p:[(stufe,alter,okt)], d:Ticks, tie, sl_an, sl_aus, fermate, takt_strich_vor}"""
    toks = [t for t in TOKEN.findall(text) if not t.startswith('%')]
    ref = bezug(rel, sprache) if rel else None
    d = TPQ
    ev = []
    letzt_akk = None
    strich = False

    def ton(tok, ref_):
        m = NOTE.fullmatch(tok)
        st, alt = name_lesen(m.group(1), sprache)
        marks = m.group(2)
        if ref_ is None:
            okt = 3
        else:
            lst, _, lokt = ref_
            kand = sorted((abs((o * 7 + st) - (lokt * 7 + lst)), o) for o in (lokt - 1, lokt, lokt + 1))
            okt = kand[0][1]
        okt += marks.count("'") - marks.count(',')
        return (st, alt, okt), m

    i = 0
    while i < len(toks):
        t = toks[i]
        if t == '|':
            strich = True
            i += 1
            continue
        if t in ('[', ']') or t.startswith('"'):
            i += 1
            continue
        if t == '~':
            ev[-1]['tie'] = True
            i += 1
            continue
        if t == '(':
            ev[-1]['sl_an'] = True
            i += 1
            continue
        if t == ')':
            ev[-1]['sl_aus'] = True
            i += 1
            continue
        if t == '\\fermata':
            ev[-1]['fermate'] = True
            i += 1
            continue
        if t == '\\rest':
            e = ev[-1]
            e['k'] = 'r'
            i += 1
            continue
        if t.startswith('\\'):
            raise ValueError('Befehl nicht unterstützt: ' + t)
        e = None
        if t == '<':
            ps = []
            cref = ref
            i += 1
            while toks[i] != '>':
                p, _ = ton(toks[i], cref)
                ps.append(p)
                cref = p if rel else None
                i += 1
            i += 1
            if i < len(toks) and re.fullmatch(r'\d+\.*', toks[i]):
                m = re.fullmatch(r'(\d+)(\.*)', toks[i])
                d = dauer(int(m.group(1)), len(m.group(2)))
                i += 1
            if rel:
                ref = ps[0]
            letzt_akk = ps
            e = {'k': 'n', 'p': ps, 'd': d}
        else:
            m = re.fullmatch(r'([qrs])(\d+)?(\.*)', t)
            if m:
                if m.group(2):
                    d = dauer(int(m.group(2)), len(m.group(3)))
                if m.group(1) == 'q':
                    e = {'k': 'n', 'p': list(letzt_akk), 'd': d}
                else:
                    e = {'k': m.group(1), 'p': [], 'd': d}
                i += 1
            else:
                p, m = ton(t, ref)
                if m.group(3):
                    d = dauer(int(m.group(3)), len(m.group(4)))
                if rel:
                    ref = p
                letzt_akk = [p]
                e = {'k': 'n', 'p': [p], 'd': d}
                i += 1
        e.update({'tie': False, 'sl_an': False, 'sl_aus': False, 'fermate': False, 'strich': strich})
        strich = False
        ev.append(e)
    for e in ev:
        if e['k'] != 'n':
            e['p'] = []
            e['tie'] = False
    return ev


def silben(text):
    """LilyPond-Liedtext -> Liste [(text|None, syllabic)]"""
    roh = text.split()
    out = []  # [text, vor, nach]
    for t in roh:
        if t == '--':
            for k in range(len(out) - 1, -1, -1):
                if out[k][0] is not None:
                    out[k][2] = True
                    break
            continue
        if t == '__':
            continue
        if t == '_':
            out.append([None, False, False])
            continue
        vor = False
        for k in range(len(out) - 1, -1, -1):
            if out[k][0] is not None:
                vor = out[k][2]
                break
        out.append([t.replace('~', ' '), vor, False])
    res = []
    for txt, vor, nach in out:
        if txt is None:
            res.append((None, None))
        else:
            res.append((txt, 'middle' if vor and nach else 'begin' if nach else 'end' if vor else 'single'))
    return res


# ───────────────────────── Takte ─────────────────────────
DARSTELLBAR = {}
for _z in (1, 2, 4, 8, 16, 32):
    for _p in (0, 1):
        try:
            _d = dauer(_z, _p)
        except ZeroDivisionError:
            continue
        if _d >= 1 and (_p == 0 or dauer(_z, 0) % 2 == 0):
            DARSTELLBAR[_d] = ({1: 'whole', 2: 'half', 4: 'quarter', 8: 'eighth', 16: '16th', 32: '32nd'}[_z], _p)


def zerlege(d):
    """Dauer -> Liste darstellbarer Dauern (größte zuerst)."""
    out = []
    while d > 0:
        for k in sorted(DARSTELLBAR, reverse=True):
            if k <= d:
                out.append(k)
                d -= k
                break
    return out


def takte_bilden(ev, taktlaenge, auftakt):
    """Ereignisse -> Liste von Takten, je Liste von Stücken {k,p,d,pos,tie_an,tie_aus,ev_index,erstes}"""
    grenzen = []
    pos = 0
    erste = auftakt if auftakt else taktlaenge
    total = sum(e['d'] for e in ev)
    g = erste
    grenzen.append((0, erste))
    while g < total:
        grenzen.append((g, g + taktlaenge))
        g += taktlaenge
    takte = [[] for _ in grenzen]
    starts = {a for a, b in grenzen}
    warn = []
    vorher_tie = False
    for idx, e in enumerate(ev):
        start, ende = pos, pos + e['d']
        if e.get('strich') and start not in starts:
            warn.append(f'Taktstrich passt nicht: Ereignis {idx} beginnt bei {start / TPQ:.2f} Vierteln')
        stuecke = []
        s = start
        while s < ende:
            ti = next(k for k, (a, b) in enumerate(grenzen) if a <= s < b)
            b = min(ende, grenzen[ti][1])
            # innerhalb des Taktes in darstellbare Werte zerlegen
            for dd in zerlege(b - s):
                stuecke.append((ti, s - grenzen[ti][0], dd))
                s += dd
        n = len(stuecke)
        for j, (ti, p, dd) in enumerate(stuecke):
            st = {'k': e['k'], 'p': e['p'], 'd': dd, 'pos': p, 'ev': idx, 'erstes': j == 0,
                  'tie_aus': (vorher_tie if j == 0 else True) and e['k'] == 'n',
                  'tie_an': (j < n - 1 or e['tie']) and e['k'] == 'n',
                  'sl_an': e['sl_an'] and j == 0, 'sl_aus': e['sl_aus'] and j == n - 1,
                  'fermate': e['fermate'] and j == n - 1}
            takte[ti].append(st)
        vorher_tie = e['tie']
        pos = ende
    return takte, grenzen, warn


# ───────────────────────── MusicXML ─────────────────────────
VORZ_KREUZ = [3, 0, 4, 1, 5, 2, 6]
VORZ_B = [6, 2, 5, 1, 4, 0, 3]


def tonart_alter(quinten):
    a = [0] * 7
    if quinten > 0:
        for s in VORZ_KREUZ[:quinten]:
            a[s] = 1
    else:
        for s in VORZ_B[:-quinten]:
            a[s] = -1
    return a


ACC = {2: 'double-sharp', 1: 'sharp', 0: 'natural', -1: 'flat', -2: 'flat-flat'}


def balken_gruppen(takt_z, takt_n):
    if takt_n == 8 and takt_z % 3 == 0:
        return TPQ * 3 // 2
    if takt_n == 2:
        return TPQ  # 2/2: Achtel je Viertel balken
    return TPQ * 4 // takt_n if takt_n <= 4 else TPQ


def baue(lied):
    """lied: dict (siehe lieder_deutsch.py) -> (xml_text, bericht)"""
    sprache = lied.get('sprache', 'deutsch')
    z, n = lied['takt']
    L = TPQ * 4 * z // n
    auft = lied.get('auftakt', 0)
    stimmen = []
    for sd in lied['stimmen']:
        ev = ly(sd['noten'], sd.get('rel'), sd.get('sprache', sprache))
        tk, grenzen, warn = takte_bilden(ev, L, auft)
        if warn:
            raise ValueError(f"{lied['id']} System {sd['system']} Stimme {sd['stimme']}: " + '; '.join(warn[:3]))
        stimmen.append({'def': sd, 'ev': ev, 'takte': tk, 'grenzen': grenzen})
    anz = max(len(s['takte']) for s in stimmen)
    for s in stimmen:
        if len(s['takte']) < anz:
            s['takte'] += [[] for _ in range(anz - len(s['takte']))]
    # Taktlängen
    total = max(sum(e['d'] for e in s['ev']) for s in stimmen)
    laengen = []
    for ti in range(anz):
        a = 0 if ti == 0 else (auft if auft else L) + (ti - 1) * L
        b = min(a + (auft if (auft and ti == 0) else L), total)
        laengen.append(b - a)
    # Liedtext zuordnen
    for s in stimmen:
        txt = s['def'].get('text')
        s['silben'] = {}
        if not txt:
            continue
        sil = silben(txt)
        k = 0
        prev_tie = False
        for idx, e in enumerate(s['ev']):
            if e['k'] != 'n':
                prev_tie = False
                continue
            if prev_tie:
                prev_tie = e['tie']
                continue
            if k >= len(sil):
                raise ValueError(f"{lied['id']}: zu wenig Silben (Ton {idx} {tonname(e['p'][0])})")
            if sil[k][0] is not None:
                s['silben'][idx] = sil[k]
            k += 1
            prev_tie = e['tie']
        if k != len(sil):
            raise ValueError(f"{lied['id']}: {len(sil) - k} Silben übrig (Silben {len(sil)}, Töne {k})")
    # Divisions
    alle = [st['d'] for s in stimmen for t in s['takte'] for st in t] + [L, auft or L] + [x for x in laengen]
    g = 0
    for x in alle:
        g = math.gcd(g, x)
    g = math.gcd(g, TPQ)
    div = TPQ // g

    def du(x):
        return x // g

    key_alt = tonart_alter(lied['tonart'])
    out = []
    w = out.append
    titel = lied['titel']
    w('<?xml version="1.0" encoding="UTF-8"?>')
    w('<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 4.0 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">')
    kopfkommentar = '\n'.join('  ' + zl for zl in lied['kopf'])
    w('<!--\n' + kopfkommentar.replace('--', '–') + '\n-->')
    w('<score-partwise version="4.0">')
    w(f'  <work><work-title>{escape(titel)}</work-title></work>')
    if lied.get('untertitel'):
        w(f'  <movement-title>{escape(titel)} – {escape(lied["untertitel"])}</movement-title>')
    w('  <identification>')
    w(f'    <creator type="composer">{escape(lied["komponist"])}</creator>')
    if lied.get('texter'):
        w(f'    <creator type="lyricist">{escape(lied["texter"])}</creator>')
    if lied.get('bearbeiter'):
        w(f'    <creator type="arranger">{escape(lied["bearbeiter"])}</creator>')
    w(f'    <rights>{escape(lied["lizenz"])}</rights>')
    w('    <encoding>')
    w(f'      <encoding-date>{lied.get("datum", datetime.date.today().isoformat())}</encoding-date>')
    w('      <software>eigener Notensatz (satz.py, Weihnachts-App)</software>')
    w('      <supports element="accidental" type="yes"/>')
    w('      <supports element="beam" type="yes"/>')
    w('      <supports element="stem" type="yes"/>')
    w('    </encoding>')
    w(f'    <source>{escape(lied["quelle"])}</source>')
    w('    <miscellaneous>')
    for k, v in lied.get('felder', {}).items():
        w(f'      <miscellaneous-field name="{escape(k)}">{escape(v)}</miscellaneous-field>')
    w('    </miscellaneous>')
    w('  </identification>')
    w('  <defaults><scaling><millimeters>7</millimeters><tenths>40</tenths></scaling>'
      '<page-layout><page-height>1697</page-height><page-width>1200</page-width>'
      '<page-margins type="both"><left-margin>80</left-margin><right-margin>80</right-margin><top-margin>80</top-margin><bottom-margin>80</bottom-margin></page-margins>'
      '</page-layout></defaults>')
    w(f'  <credit page="1"><credit-type>title</credit-type><credit-words default-x="600" default-y="1610" justify="center" valign="top" font-size="22">{escape(titel)}</credit-words></credit>')
    if lied.get('untertitel'):
        w(f'  <credit page="1"><credit-type>subtitle</credit-type><credit-words default-x="600" default-y="1560" justify="center" valign="top" font-size="12">{escape(lied["untertitel"])}</credit-words></credit>')
    w(f'  <credit page="1"><credit-type>composer</credit-type><credit-words default-x="1120" default-y="1510" justify="right" valign="top" font-size="10">{escape(lied["komponist"])}</credit-words></credit>')
    if lied.get('texter'):
        w(f'  <credit page="1"><credit-type>lyricist</credit-type><credit-words default-x="80" default-y="1510" justify="left" valign="top" font-size="10">{escape("Text: " + lied["texter"])}</credit-words></credit>')
    w(f'  <credit page="1"><credit-type>rights</credit-type><credit-words default-x="600" default-y="60" justify="center" valign="bottom" font-size="8">{escape(lied["lizenz"])}</credit-words></credit>')
    w('  <part-list><score-part id="P1"><part-name>Klavier</part-name><part-abbreviation>Klav.</part-abbreviation>'
      '<score-instrument id="P1-I1"><instrument-name>Klavier</instrument-name></score-instrument>'
      '<midi-instrument id="P1-I1"><midi-channel>1</midi-channel><midi-program>1</midi-program></midi-instrument></score-part></part-list>')
    w('  <part id="P1">')
    bericht = {'takte': anz, 'noten_oben': 0, 'noten_unten': 0, 'divisions': div}
    zeilen = set(lied.get('zeilen', []))
    for ti in range(anz):
        nr = ti if auft else ti + 1
        attr = ' implicit="yes"' if (auft and ti == 0) else ''
        w(f'    <measure number="{nr}"{attr}>')
        if ti in zeilen and ti > 0:
            w('      <print new-system="yes"/>')
        if ti == 0:
            w('      <attributes>')
            w(f'        <divisions>{div}</divisions>')
            w(f'        <key><fifths>{lied["tonart"]}</fifths><mode>{lied.get("modus", "major")}</mode></key>')
            sym = ' symbol="cut"' if lied.get('alla_breve') else ''
            w(f'        <time{sym}><beats>{z}</beats><beat-type>{n}</beat-type></time>')
            w('        <staves>2</staves>')
            w('        <clef number="1"><sign>G</sign><line>2</line></clef>')
            w('        <clef number="2"><sign>F</sign><line>4</line></clef>')
            w('      </attributes>')
            tp = lied['tempo']  # (wort, beat_unit, punkt, zahl, viertel_je_minute)
            punkt = '<beat-unit-dot/>' if tp[2] else ''
            w('      <direction placement="above"><direction-type><words font-weight="bold">'
              f'{escape(tp[0])}</words></direction-type><direction-type><metronome><beat-unit>{tp[1]}</beat-unit>{punkt}'
              f'<per-minute>{tp[3]}</per-minute></metronome></direction-type><staff>1</staff><sound tempo="{tp[4]}"/></direction>')
        mlen = laengen[ti]
        offset_virtuell = (L - mlen) if (auft and ti == 0) else 0
        erster = True
        # Vorzeichen-Zustand je System
        zustand = {1: {}, 2: {}}
        # Stimmen je System zählen (für Halsrichtung)
        pro_system = {}
        for s in stimmen:
            if s['takte'][ti] and any(st['k'] == 'n' for st in s['takte'][ti]):
                pro_system.setdefault(s['def']['system'], []).append(s['def']['stimme'])
        # Reihenfolge: System 1 vor 2, Stimmen aufsteigend; Vorzeichen zeitlich korrekt: wir sortieren je System nach Zeit
        # (Vorzeichen gelten je Tonhöhe ab Zeitpunkt – wir berechnen sie vorab je System über alle Stimmen)
        acc_druck = {}
        for sysnr in (1, 2):
            ereig = []
            for si, s in enumerate(stimmen):
                if s['def']['system'] != sysnr:
                    continue
                for k, st in enumerate(s['takte'][ti]):
                    if st['k'] != 'n':
                        continue
                    for p in st['p']:
                        ereig.append((st['pos'], si, k, p, st))
            ereig.sort(key=lambda x: (x[0], x[1]))
            zst = {}
            for pos_, si, k, p, st in ereig:
                stp, alt, okt = p
                aktuell = zst.get((stp, okt), key_alt[stp])
                if st['tie_aus'] and st['pos'] == 0:
                    acc_druck[(si, k, p)] = None  # übergebundener Ton: kein Vorzeichen
                    continue
                if alt != aktuell:
                    acc_druck[(si, k, p)] = ACC[alt]
                    zst[(stp, okt)] = alt
                else:
                    acc_druck[(si, k, p)] = None
        for si, s in enumerate(stimmen):
            tk = s['takte'][ti]
            if not tk:
                continue
            if not erster:
                w(f'      <backup><duration>{du(mlen)}</duration></backup>')
            erster = False
            sysnr = s['def']['system']
            vnr = s['def']['stimme']
            mehrst = len(pro_system.get(sysnr, [])) > 1
            hals = None
            if mehrst:
                hals = 'up' if vnr == min(pro_system[sysnr]) else 'down'
            # Balken
            gl = balken_gruppen(z, n)
            balken = {}
            gruppen = {}
            for k, st in enumerate(tk):
                if st['k'] == 'n' and st['d'] < TPQ:
                    gid = (st['pos'] + offset_virtuell) // gl
                    endpos = st['pos'] + offset_virtuell + st['d']
                    if (endpos - 1) // gl != gid:
                        continue
                    gruppen.setdefault(gid, []).append(k)
                else:
                    gruppen.setdefault(('x', k), [])
            for gid, ks in gruppen.items():
                # nur zusammenhängende Folgen (keine Pause dazwischen)
                folgen = []
                for k in ks:
                    if folgen and folgen[-1][-1] == k - 1:
                        folgen[-1].append(k)
                    else:
                        folgen.append([k])
                for f in folgen:
                    if len(f) < 2:
                        continue
                    for j, k in enumerate(f):
                        b1 = 'begin' if j == 0 else 'end' if j == len(f) - 1 else 'continue'
                        bl = [b1]
                        if tk[k]['d'] < TPQ // 2:
                            # zweiter Balken für 16tel
                            pv = j > 0 and tk[f[j - 1]]['d'] in (1, 2, 3)
                            nx = j < len(f) - 1 and tk[f[j + 1]]['d'] in (1, 2, 3)
                            if pv and nx:
                                bl.append('continue')
                            elif nx:
                                bl.append('begin')
                            elif pv:
                                bl.append('end')
                            else:
                                bl.append('backward hook' if j > 0 else 'forward hook')
                        balken[k] = bl
            for k, st in enumerate(tk):
                typ, punkte = DARSTELLBAR[st['d']]
                lyr = s['silben'].get(st['ev']) if st['erstes'] else None
                if st['k'] in ('r', 's'):
                    unsichtbar = ' print-object="no"' if st['k'] == 's' else ''
                    ganz = st['d'] == mlen and st['k'] == 'r' and mlen == L
                    rest = '<rest measure="yes"/>' if ganz else '<rest/>'
                    typ_xml = '' if ganz else f'<type>{typ}</type>' + '<dot/>' * punkte
                    w(f'      <note{unsichtbar}>{rest}<duration>{du(st["d"])}</duration><voice>{vnr}</voice>{typ_xml}<staff>{sysnr}</staff></note>')
                    continue
                ps = sorted(st['p'], key=midi)
                for j, p in enumerate(ps):
                    stp, alt, okt = p
                    teile = ['      <note>']
                    if j > 0:
                        teile.append('<chord/>')
                    a = f'<alter>{alt}</alter>' if alt else ''
                    teile.append(f'<pitch><step>{SCHRITT[stp]}</step>{a}<octave>{okt}</octave></pitch>')
                    teile.append(f'<duration>{du(st["d"])}</duration>')
                    if st['tie_aus']:
                        teile.append('<tie type="stop"/>')
                    if st['tie_an']:
                        teile.append('<tie type="start"/>')
                    teile.append(f'<voice>{vnr}</voice><type>{typ}</type>' + '<dot/>' * punkte)
                    acc = acc_druck.get((si, k, p))
                    if acc:
                        teile.append(f'<accidental>{acc}</accidental>')
                    if hals:
                        teile.append(f'<stem>{hals}</stem>')
                    teile.append(f'<staff>{sysnr}</staff>')
                    if j == 0 and k in balken:
                        for lv, bv in enumerate(balken[k], 1):
                            teile.append(f'<beam number="{lv}">{bv}</beam>')
                    nots = []
                    if st['tie_aus']:
                        nots.append('<tied type="stop"/>')
                    if st['tie_an']:
                        nots.append('<tied type="start"/>')
                    if j == 0 and st['sl_an']:
                        nots.append('<slur type="start" number="1"/>')
                    if j == 0 and st['sl_aus']:
                        nots.append('<slur type="stop" number="1"/>')
                    if j == 0 and st['fermate']:
                        nots.append('<fermata type="upright"/>')
                    if nots:
                        teile.append('<notations>' + ''.join(nots) + '</notations>')
                    if j == 0 and lyr:
                        teile.append(f'<lyric number="1"><syllabic>{lyr[1]}</syllabic><text>{escape(lyr[0])}</text></lyric>')
                    teile.append('</note>')
                    w(''.join(teile))
                    if sysnr == 1:
                        bericht['noten_oben'] += 1
                    else:
                        bericht['noten_unten'] += 1
        if ti == anz - 1:
            w('      <barline location="right"><bar-style>light-heavy</bar-style></barline>')
        w('    </measure>')
    w('  </part>')
    w('</score-partwise>')
    xml = '\n'.join(out) + '\n'
    bericht['stimmen'] = stimmen
    bericht['laengen'] = laengen
    bericht['L'] = L
    return xml, bericht


# ───────────────────────── Prüfungen ─────────────────────────
NOTE_REIHENFOLGE = ['grace', 'cue', 'chord', 'pitch', 'unpitched', 'rest', 'duration', 'tie', 'instrument', 'footnote', 'level',
                    'voice', 'type', 'dot', 'accidental', 'time-modification', 'stem', 'notehead', 'notehead-text', 'staff',
                    'beam', 'notations', 'lyric', 'play', 'listen']
TYP_DAUER = {'whole': 4.0, 'half': 2.0, 'quarter': 1.0, 'eighth': 0.5, '16th': 0.25, '32nd': 0.125}


def pruefe_xml(text, auftakt_erwartet=True):
    """Eigene Prüfung: Wohlgeformtheit, Reihenfolge, Takte voll je Stimme, Bögen gepaart, Typ passt zu Dauer."""
    fehler = []
    root = ET.fromstring(text.encode('utf-8'))
    if root.tag != 'score-partwise' or root.get('version') != '4.0':
        fehler.append('Wurzel/Version falsch')
    teil = root.find('part')
    takte = teil.findall('measure')
    a = takte[0].find('attributes')
    div = int(a.findtext('divisions'))
    beats = int(a.find('time').findtext('beats'))
    btype = int(a.find('time').findtext('beat-type'))
    if a.find('key/fifths') is None:
        fehler.append('Tonart fehlt')
    L = div * 4 * beats // btype
    laengen = []
    offene_ties = {}
    for ti, m in enumerate(takte):
        pos = 0
        stimmen = {}
        maxpos = 0
        letzte_dauer = 0
        for el in m:
            if el.tag == 'backup':
                pos -= int(el.findtext('duration'))
            elif el.tag == 'forward':
                pos += int(el.findtext('duration'))
            elif el.tag == 'note':
                kinder = [c.tag for c in el]
                idx = [NOTE_REIHENFOLGE.index(c) for c in kinder]
                if idx != sorted(idx):
                    fehler.append(f'Takt {m.get("number")}: Reihenfolge in <note> falsch: {kinder}')
                d = int(el.findtext('duration'))
                v = el.findtext('voice')
                akk = el.find('chord') is not None
                if akk:
                    start = pos - letzte_dauer
                else:
                    start = pos
                    pos += d
                    letzte_dauer = d
                    stimmen.setdefault(v, []).append((start, d))
                typ = el.findtext('type')
                if typ:
                    erwart = TYP_DAUER[typ] * (1.5 if el.find('dot') is not None else 1.0)
                    if abs(erwart * div - d) > 1e-9:
                        fehler.append(f'Takt {m.get("number")}: Typ {typ} passt nicht zu Dauer {d}')
                elif el.find('rest') is None or el.find('rest').get('measure') != 'yes':
                    fehler.append(f'Takt {m.get("number")}: Note ohne Typ')
                p = el.find('pitch')
                if p is not None:
                    key = (v, p.findtext('step'), p.findtext('alter') or '0', p.findtext('octave'))
                    ts = [t.get('type') for t in el.findall('tie')]
                    if 'stop' in ts:
                        if key not in offene_ties:
                            fehler.append(f'Takt {m.get("number")}: Haltebogen-Ende ohne Anfang {key}')
                        else:
                            del offene_ties[key]
                    if 'start' in ts:
                        offene_ties[key] = m.get('number')
            maxpos = max(maxpos, pos)
        # je Stimme lückenlos und gleich lang
        for v, liste in stimmen.items():
            liste.sort()
            t = 0
            for s, d in liste:
                if s != t:
                    fehler.append(f'Takt {m.get("number")} Stimme {v}: Lücke/Überlappung bei {s} (erwartet {t})')
                t = s + d
            stimmen[v] = t
        werte = set(stimmen.values())
        if len(werte) > 1:
            fehler.append(f'Takt {m.get("number")}: Stimmen ungleich lang {stimmen}')
        laengen.append(max(werte) if werte else 0)
    if offene_ties:
        fehler.append(f'offene Haltebögen: {offene_ties}')
    # Taktlängen: alle voll, außer Auftakt + Schlusstakt (zusammen ein Takt)
    implizit = takte[0].get('implicit') == 'yes'
    for ti, l in enumerate(laengen):
        if ti == 0 and implizit:
            continue
        if ti == len(laengen) - 1 and implizit:
            if l + laengen[0] != L:
                fehler.append(f'Auftakt ({laengen[0]}) + Schlusstakt ({l}) ergeben keinen vollen Takt ({L})')
            continue
        if l != L:
            fehler.append(f'Takt {takte[ti].get("number")}: Länge {l} statt {L}')
    return fehler, {'takte': len(takte), 'div': div, 'L': L, 'laengen': laengen}


def harmonie_check(bericht, akkorde=None):
    """Zusammenklänge: gleiche Taste in beiden Händen gleichzeitig (Kollision) melden; Lage RH/LH."""
    meld = []
    tlist = {1: [], 2: []}
    for s in bericht['stimmen']:
        sysnr = s['def']['system']
        t = 0
        for e in s['ev']:
            if e['k'] == 'n':
                for p in e['p']:
                    tlist[sysnr].append((t, t + e['d'], midi(p), tonname(p)))
            t += e['d']
    for a in tlist[1]:
        for b in tlist[2]:
            if a[2] == b[2] and a[0] < b[1] and b[0] < a[1]:
                meld.append(f'Kollision {a[3]} bei {a[0] / TPQ:.2f}/{b[0] / TPQ:.2f} Viertel')
    unten_max = max((b[2] for b in tlist[2]), default=0)
    oben_min = min((a[2] for a in tlist[1]), default=127)
    return meld, {'oben_min': oben_min, 'unten_max': unten_max}
