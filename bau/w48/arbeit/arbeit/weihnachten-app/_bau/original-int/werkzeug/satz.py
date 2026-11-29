#!/usr/bin/env python3
"""Schreibt mehrstimmige Klaviersaetze (2 Systeme, je bis zu 2 Stimmen) als MusicXML 4.0.

baue(lied) -> (xml, bericht)
lied = {
  id, titel, untertitel, komponist, textdichter, bearbeitung, jahr, quelle, fassung, lizenz, unsicher,
  quinten, takt=(beats, type), auftakt (16tel, 0 = keiner), tempo (Viertel/min), metronom=(unit, dot, bpm),
  stimmen = [ {name, system 1|2, stimme 1|2|5|6, ly, modus, bezug, sprache} ... ],
  text (LilyPond-Liedtext fuer die Stimme 'text_stimme', Standard Sopran),
}
Dauern intern in 16teln (divisions = 4).
"""
import os
import sys
from xml.sax.saxutils import escape

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ly2 import stimme as ly_stimme, silben, midi  # noqa: E402

STEP = 'CDEFGAB'
TYP = {16: ('whole', 0), 12: ('half', 1), 8: ('half', 0), 6: ('quarter', 1), 4: ('quarter', 0),
       3: ('eighth', 1), 2: ('eighth', 0), 1: ('16th', 0), 14: ('half', 2), 7: ('quarter', 2)}
VOLL = {(4, 4): 16, (3, 4): 12, (2, 4): 8, (2, 2): 16, (6, 8): 12}
SCHLAG = {(4, 4): 4, (3, 4): 4, (2, 4): 4, (2, 2): 8, (6, 8): 6}


def zerlege(pos, d, schlag, voll):
    """Dauer ab Position pos in darstellbare Stuecke; lange Werte nur auf Schlaganfang."""
    out = []
    while d > 0:
        for k in (16, 12, 8, 6, 4, 3, 2, 1):
            if k > d:
                continue
            # Werte >= Schlag nur, wenn sie auf einem Schlag beginnen (Lesbarkeit)
            if k >= schlag and pos % schlag != 0 and k != d:
                continue
            # halbe Noten in 4/4 nicht ueber die Taktmitte (Schlag 2 -> 3) ziehen, ausser ganze Dauer passt
            if voll == 16 and schlag == 4 and k in (8, 12) and pos % 8 != 0 and k != d:
                continue
            out.append(k)
            d -= k
            pos += k
            break
    return out


def in_takte(ereignisse, voll, auftakt, schlag):
    """-> Liste von Takten; je Takt Liste {p, d, ts(tie start), te(tie stop), neu(Silbe), mel}."""
    takte, akt = [], []
    rest = auftakt or voll
    pos = 0  # Position im Takt
    tie_offen = False
    for e in ereignisse:
        d = e['d']
        erstes = True
        while d > 0:
            teil = min(d, rest)
            stuecke = zerlege(pos, teil, schlag, voll)
            for j, s in enumerate(stuecke):
                letzter = (d - teil == 0) and (j == len(stuecke) - 1)
                if not e['p']:
                    akt.append({'p': [], 'd': s, 'ts': False, 'te': False, 'neu': False})
                else:
                    akt.append({'p': e['p'], 'd': s, 'neu': erstes and not tie_offen and not e['mel'],
                                'te': (not erstes) or tie_offen, 'ts': (not letzter) or e['tie']})
                erstes = False
                tie_offen = False
                pos += s
            d -= teil
            rest -= teil
            if rest == 0:
                takte.append(akt)
                akt, rest, pos = [], voll, 0
        tie_offen = e['tie'] and bool(e['p'])
    if akt:
        takte.append(akt)
    return takte


def pitch_xml(p):
    st, alter, okt = p
    s = f'<pitch><step>{STEP[st]}</step>'
    if alter:
        s += f'<alter>{alter}</alter>'
    return s + f'<octave>{okt}</octave></pitch>'


def note_xml(p, d, staff, voice, stem=None, akkord=False, ts=False, te=False, lyric=None, accidental=None):
    typ, punkte = TYP[d]
    x = '<note>' + ('<chord/>' if akkord else '')
    x += '<rest/>' if p is None else pitch_xml(p)
    x += f'<duration>{d}</duration>'
    if p is not None:
        if te:
            x += '<tie type="stop"/>'
        if ts:
            x += '<tie type="start"/>'
    x += f'<voice>{voice}</voice><type>{typ}</type>' + '<dot/>' * punkte
    if accidental:
        x += f'<accidental>{accidental}</accidental>'
    if stem and p is not None:
        x += f'<stem>{stem}</stem>'
    x += f'<staff>{staff}</staff>'
    if p is not None and (ts or te):
        x += '<notations>' + ('<tied type="stop"/>' if te else '') + ('<tied type="start"/>' if ts else '') + '</notations>'
    if lyric:
        syl, text = lyric
        x += f'<lyric number="1"><syllabic>{syl}</syllabic><text>{escape(text)}</text></lyric>'
    return x + '</note>'


# Vorzeichen-Logik: Tonart -> Standardvorzeichen je Stufe
QUINTEN_REIHE = [3, 0, 4, 1, 5, 2, 6]  # F C G D A E B


def tonart_vorz(quinten):
    v = [0] * 7
    if quinten > 0:
        for st in QUINTEN_REIHE[:quinten]:
            v[st] = 1
    elif quinten < 0:
        for st in list(reversed(QUINTEN_REIHE))[:-quinten]:
            v[st] = -1
    return v


ACC = {-2: 'flat-flat', -1: 'flat', 0: 'natural', 1: 'sharp', 2: 'double-sharp'}


def baue(lied):
    beats, btype = lied['takt']
    voll = VOLL[(beats, btype)]
    schlag = SCHLAG[(beats, btype)]
    auftakt = lied.get('auftakt', 0)
    stimmen = []
    for s in lied['stimmen']:
        ev = ly_stimme(s['ly'], s.get('modus', 'relative'), s.get('bezug', "c'"), s.get('sprache', lied.get('sprache', 'nederlands')))
        takte = in_takte(ev, voll, auftakt, schlag)
        stimmen.append((s, takte))
    n = len(stimmen[0][1])
    laengen = [sum(x['d'] for x in t) for t in stimmen[0][1]]
    for s, takte in stimmen:
        L = [sum(x['d'] for x in t) for t in takte]
        if L != laengen:
            # genaue Stelle melden
            for i, (a, b) in enumerate(zip(L, laengen)):
                if a != b:
                    raise ValueError(f'{lied["id"]}: Stimme {s["name"]} Takt-Index {i}: {a} statt {b} (Laengen {len(L)} vs {len(laengen)})')
            raise ValueError(f'{lied["id"]}: Stimme {s["name"]} hat {len(L)} Takte statt {len(laengen)}')
    for i, L in enumerate(laengen):
        soll = auftakt if (i == 0 and auftakt) else voll
        if i == n - 1 and auftakt:
            soll = voll - auftakt
        if L != soll and not (i == n - 1 and L == voll):
            raise ValueError(f'{lied["id"]}: Takt-Index {i} hat {L} statt {soll}')

    # Liedtext
    text_name = lied.get('text_stimme', 'S')
    sil = silben(lied['text']) if lied.get('text') else None
    if sil is not None:
        ts_takte = [t for s, t in stimmen if s['name'] == text_name][0]
        neu = sum(1 for t in ts_takte for x in t if x.get('neu'))
        if neu != len(sil):
            raise ValueError(f'{lied["id"]}: {neu} Silbentoene, aber {len(sil)} Silben')
    si, offen = 0, False

    z = ['<?xml version="1.0" encoding="UTF-8"?>',
         '<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 4.0 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">',
         '<!--',
         f'  Titel:      {escape(lied["titel"])}',
         f'  Komponist:  {escape(lied["komponist"])}',
         f'  Text:       {escape(lied.get("textdichter", "–"))}',
         f'  Jahr:       {escape(lied["jahr"])}',
         f'  Fassung:    {escape(lied["fassung"])}',
         f'  Quelle:     {escape(lied["quelle"])}',
         f'  Klaviersatz:{escape(" " + lied["bearbeitung"])}',
         f'  Lizenz:     {escape(lied["lizenz"])}']
    if lied.get('unsicher'):
        z.append(f'  Unsicher:   {escape(lied["unsicher"])}')
    z += ['-->',
          '<score-partwise version="4.0">',
          f'  <work><work-title>{escape(lied["titel"])}</work-title></work>',
          f'  <movement-title>{escape(lied["titel"])}</movement-title>',
          '  <identification>',
          f'    <creator type="composer">{escape(lied["komponist"])}</creator>']
    if lied.get('textdichter'):
        z.append(f'    <creator type="lyricist">{escape(lied["textdichter"])}</creator>')
    z.append(f'    <creator type="arranger">{escape(lied["bearbeitung"])}</creator>')
    z.append(f'    <rights>{escape(lied["lizenz"])}</rights>')
    z.append('    <encoding><software>Weihnachts-App Notensatz (satz.py)</software><encoding-date>2026-11-29</encoding-date>'
             '<supports element="accidental" type="yes"/><supports element="stem" type="yes"/></encoding>')
    z.append('    <source>' + escape(lied['quelle']) + '</source>')
    z.append('    <miscellaneous>')
    for k in ('fassung', 'jahr', 'unsicher'):
        if lied.get(k):
            z.append(f'      <miscellaneous-field name="{k}">{escape(lied[k])}</miscellaneous-field>')
    z.append('    </miscellaneous>')
    z.append('  </identification>')
    z.append(f'  <credit page="1"><credit-type>title</credit-type><credit-words justify="center" valign="top" font-size="18">{escape(lied["titel"])}</credit-words></credit>')
    if lied.get('untertitel'):
        z.append(f'  <credit page="1"><credit-type>subtitle</credit-type><credit-words justify="center" valign="top" font-size="11">{escape(lied["untertitel"])}</credit-words></credit>')
    z.append(f'  <credit page="1"><credit-type>composer</credit-type><credit-words justify="right" valign="top" font-size="9">{escape(lied["komponist"])}</credit-words></credit>')
    if lied.get('textdichter'):
        z.append(f'  <credit page="1"><credit-type>lyricist</credit-type><credit-words justify="left" valign="top" font-size="9">Text: {escape(lied["textdichter"])}</credit-words></credit>')
    z.append('  <part-list><score-part id="P1"><part-name>Klavier</part-name></score-part></part-list>')
    z.append('  <part id="P1">')

    tvorz = tonart_vorz(lied['quinten'])
    bericht = {'takte': n, 'noten': {}, 'silben': len(sil) if sil else 0}
    for s, _ in stimmen:
        bericht['noten'][s['name']] = 0
    for i in range(n):
        ist_auftakt = i == 0 and auftakt
        nummer = 0 if (auftakt and i == 0) else (i if auftakt else i + 1)
        L = laengen[i]
        z.append(f'    <measure number="{nummer}"' + (' implicit="yes"' if ist_auftakt else '') + '>')
        if i == 0:
            z.append(f'      <attributes><divisions>4</divisions><key><fifths>{lied["quinten"]}</fifths><mode>major</mode></key>'
                     f'<time><beats>{beats}</beats><beat-type>{btype}</beat-type></time><staves>2</staves>'
                     '<clef number="1"><sign>G</sign><line>2</line></clef><clef number="2"><sign>F</sign><line>4</line></clef></attributes>')
            bu, dot, bpm = lied['metronom']
            z.append(f'      <direction placement="above"><direction-type><metronome><beat-unit>{bu}</beat-unit>' +
                     ('<beat-unit-dot/>' if dot else '') + f'<per-minute>{bpm}</per-minute></metronome></direction-type>'
                     f'<staff>1</staff><sound tempo="{lied["tempo"]}"/></direction>')
            if lied.get('vortrag'):
                z.append(f'      <direction placement="above"><direction-type><words font-style="italic">{escape(lied["vortrag"])}</words></direction-type><staff>1</staff></direction>')
        # Hinweise (Taktnummer -> Text)
        for (tn, txt) in lied.get('hinweise', []):
            if tn == nummer:
                z.append(f'      <direction placement="above"><direction-type><words font-size="8">{escape(txt)}</words></direction-type><staff>1</staff></direction>')
        erste = True
        # Vorzeichen je System/Oktave/Stufe innerhalb des Takts merken
        for staff in (1, 2):
            for s, takte in stimmen:
                if s['system'] != staff:
                    continue
                if not erste:
                    z.append(f'      <backup><duration>{L}</duration></backup>')
                erste = False
                zwei = sum(1 for x, _ in stimmen if x['system'] == staff) > 1
                stem = ('up' if s['stimme'] in (1, 5) else 'down') if zwei else None
                for x in takte[i]:
                    if not x['p']:
                        z.append('      ' + note_xml(None, x['d'], staff, s['stimme']))
                        continue
                    ly = None
                    if s['name'] == text_name and sil is not None and x.get('neu'):
                        t = sil[si]
                        si += 1
                        if t != '_':
                            weiter = t.endswith('-')
                            text = t[:-1] if weiter else t
                            syl = ('middle' if weiter else 'end') if offen else ('begin' if weiter else 'single')
                            offen = weiter
                            ly = (syl, text)
                    for k, p in enumerate(x['p']):
                        z.append('      ' + note_xml(p, x['d'], staff, s['stimme'], stem=stem, akkord=k > 0,
                                                     ts=x['ts'], te=x['te'], lyric=ly if k == 0 else None))
                        bericht['noten'][s['name']] += 1
        if i == n - 1:
            z.append('      <barline location="right"><bar-style>light-heavy</bar-style></barline>')
        elif nummer in lied.get('doppelstrich', []):
            z.append('      <barline location="right"><bar-style>light-light</bar-style></barline>')
        z.append('    </measure>')
    z.append('  </part>')
    z.append('</score-partwise>')
    if sil is not None and si != len(sil):
        raise ValueError(f'{lied["id"]}: {len(sil) - si} Silben uebrig')
    return '\n'.join(z) + '\n', bericht


def melodie_zeigen(lied, name='S'):
    """Zur Kontrolle: Melodie mit Silben als Text."""
    s = [x for x in lied['stimmen'] if x['name'] == name][0]
    ev = ly_stimme(s['ly'], s.get('modus', 'relative'), s.get('bezug', "c'"), s.get('sprache', lied.get('sprache', 'nederlands')))
    sil = silben(lied['text']) if lied.get('text') else []
    out, k = [], 0
    from ly2 import name as nm
    for e in ev:
        if e['p'] and not e['mel'] and k < len(sil):
            out.append(f'{nm(e["p"][0])}/{e["d"]}:{sil[k]}')
            k += 1
        else:
            out.append(('+'.join(nm(p) for p in e['p']) or 'r') + f'/{e["d"]}')
    return ' '.join(out)
