#!/usr/bin/env python3
"""Baut einfache MusicXML-Melodien (gemeinfreie Weihnachtslieder) fuer die Klavier-App.
Notation je Ton: "Tonhoehe:Dauer[~]:Silbe"  (Dauer in Sechzehnteln, divisions=4 je Viertel)
  Tonhoehe: C4, F#4, Bb3, r = Pause.  "~" = Haltebogen zum naechsten Ton.
  Silbe: "Stil-" (Wort geht weiter), "le", "_" = keine Silbe (Melisma).
Stimmen: Takt als Liste von Stimmen (jede Stimme eine Liste von Toenen) -> 2 Stimmen in einem System.
"""
import os, sys
from xml.sax.saxutils import escape

TYP = {1: ('16th', 0), 2: ('eighth', 0), 3: ('eighth', 1), 4: ('quarter', 0), 6: ('quarter', 1),
       8: ('half', 0), 12: ('half', 1), 16: ('whole', 0)}


def ton(tok):
    teile = tok.split(':')
    p, d = teile[0], teile[1]
    silbe = teile[2] if len(teile) > 2 else '_'
    tie = d.endswith('~')
    d = int(d.rstrip('~'))
    return p, d, tie, silbe


def pitch_xml(p):
    step = p[0]
    rest = p[1:]
    alter = 0
    while rest and rest[0] in '#b':
        alter += 1 if rest[0] == '#' else -1
        rest = rest[1:]
    s = f'<pitch><step>{step}</step>'
    if alter:
        s += f'<alter>{alter}</alter>'
    s += f'<octave>{int(rest)}</octave></pitch>'
    return s


def noten_xml(stimme, nr, zustand):
    out = []
    tie_offen = zustand.setdefault(('tie', nr), False)
    for tok in stimme:
        p, d, tie, silbe = ton(tok)
        if d not in TYP:
            raise ValueError(f'Dauer {d} nicht darstellbar: {tok}')
        typ, punkt = TYP[d]
        x = '<note>'
        if p == 'r':
            x += '<rest/>'
        else:
            x += pitch_xml(p)
        x += f'<duration>{d}</duration>'
        if p != 'r':
            if tie_offen:
                x += '<tie type="stop"/>'
            if tie:
                x += '<tie type="start"/>'
        x += f'<voice>{nr}</voice><type>{typ}</type>' + ('<dot/>' * punkt)
        x += '<staff>1</staff>'
        if p != 'r' and (tie or tie_offen):
            x += '<notations>'
            if tie_offen:
                x += '<tied type="stop"/>'
            if tie:
                x += '<tied type="start"/>'
            x += '</notations>'
        if p != 'r' and silbe != '_' and nr == 1 and not zustand.get('ohne_text'):
            weiter = silbe.endswith('-')
            text = silbe.rstrip('-')
            vorher = zustand.get('silbe_offen', False)
            if vorher and weiter:
                syl = 'middle'
            elif vorher:
                syl = 'end'
            elif weiter:
                syl = 'begin'
            else:
                syl = 'single'
            zustand['silbe_offen'] = weiter
            x += f'<lyric number="1"><syllabic>{syl}</syllabic><text>{escape(text)}</text></lyric>'
        x += '</note>'
        out.append(x)
        tie_offen = tie if p != 'r' else False
    zustand[('tie', nr)] = tie_offen
    return out, sum(ton(t)[1] for t in stimme)


def baue(lied):
    zeilen = ['<?xml version="1.0" encoding="UTF-8"?>',
              '<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 4.0 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">',
              f'<!-- {escape(lied["quelle"])} -->',
              '<score-partwise version="4.0">',
              f'  <work><work-title>{escape(lied["titel"])}</work-title></work>',
              '  <identification>']
    for typ, name in lied['urheber']:
        zeilen.append(f'    <creator type="{typ}">{escape(name)}</creator>')
    zeilen.append(f'    <rights>{escape(lied["rechte"])}</rights>')
    zeilen.append('    <encoding><software>eigener Satz (noten_bau.py)</software><encoding-date>2026-11-29</encoding-date></encoding>')
    zeilen.append(f'    <miscellaneous><miscellaneous-field name="quelle">{escape(lied["quelle"])}</miscellaneous-field></miscellaneous>')
    zeilen.append('  </identification>')
    zeilen.append('  <part-list><score-part id="P1"><part-name>Melodie</part-name></score-part></part-list>')
    zeilen.append('  <part id="P1">')
    beats, btype = lied['takt']
    voll = beats * 16 // btype
    zustand = {'ohne_text': lied.get('ohne_text', False)}
    takte = lied['takte']
    for i, takt in enumerate(takte):
        stimmen = takt if isinstance(takt[0], list) else [takt]
        auftakt = (i == 0 and lied.get('auftakt'))
        nummer = 0 if auftakt else (i if lied.get('auftakt') else i + 1)
        attr = ' implicit="yes"' if auftakt else ''
        zeilen.append(f'    <measure number="{nummer}"{attr}>')
        if i == 0:
            zeilen.append(f'      <attributes><divisions>4</divisions><key><fifths>{lied["quinten"]}</fifths><mode>major</mode></key>'
                          f'<time><beats>{beats}</beats><beat-type>{btype}</beat-type></time><clef><sign>G</sign><line>2</line></clef></attributes>')
            bu, bdot, bpm = lied['metronom']
            zeilen.append(f'      <direction placement="above"><direction-type><metronome><beat-unit>{bu}</beat-unit>' +
                          ('<beat-unit-dot/>' if bdot else '') + f'<per-minute>{bpm}</per-minute></metronome></direction-type>'
                          f'<sound tempo="{lied["tempo_viertel"]}"/></direction>')
        laengen = []
        for nr, st in enumerate(stimmen, start=1):
            xs, laenge = noten_xml(st, nr, zustand)
            laengen.append(laenge)
            if nr > 1:
                zeilen.append(f'      <backup><duration>{laengen[0]}</duration></backup>')
            zeilen.extend('      ' + x for x in xs)
        if len(set(laengen)) != 1:
            raise ValueError(f'{lied["titel"]}: Takt {nummer} Stimmen ungleich lang {laengen}')
        erwartet = voll
        if not (auftakt or i == len(takte) - 1) and laengen[0] != erwartet:
            raise ValueError(f'{lied["titel"]}: Takt {nummer} hat {laengen[0]} statt {erwartet} Sechzehntel')
        if laengen[0] > erwartet:
            raise ValueError(f'{lied["titel"]}: Takt {nummer} zu lang')
        if i == len(takte) - 1:
            zeilen.append('      <barline location="right"><bar-style>light-heavy</bar-style></barline>')
        zeilen.append('    </measure>')
    zeilen.append('  </part>')
    zeilen.append('</score-partwise>')
    return '\n'.join(zeilen) + '\n'


def T(s):
    return s.split()


LIEDER = {}

# ---------- Stille Nacht – heute uebliche Fassung (D-Dur, 6/8) ----------
LIEDER['stille-nacht'] = dict(
    titel='Stille Nacht, heilige Nacht (heute übliche Melodiefassung)',
    urheber=[('composer', 'Franz Xaver Gruber (1818)'), ('lyricist', 'Joseph Mohr (1816)')],
    rechte='gemeinfrei (Gruber † 1863, Mohr † 1848) – eigener Satz, frei verwendbar',
    quelle='Eigener Satz der heute üblichen Melodie; abgeglichen mit dem Notenbeispiel „Contemporary“ in Wikipedia (en) „Silent Night“ (nach C→D transponiert). Tonart D-Dur wie bei Gruber.',
    quinten=2, takt=(6, 8), metronom=('quarter', True, 50), tempo_viertel=75,
    takte=[
        T('A4:3:Stil- B4:1:_ A4:2:le F#4:6:Nacht,'),
        T('A4:3:hei- B4:1:li- A4:2:ge F#4:6:Nacht!'),
        T('E5:4:Al- E5:2:les C#5:6:schläft,'),
        T('D5:4:ein- D5:2:sam A4:6:wacht'),
        T('B4:4:nur B4:2:das D5:3:trau- C#5:1:te B4:2:hoch-'),
        T('A4:3:hei- B4:1:li- A4:2:ge F#4:6:Paar.'),
        T('B4:4:Hol- B4:2:der D5:3:Kna- C#5:1:be B4:2:im'),
        T('A4:3:lo- B4:1:cki- A4:2:gen F#4:6:Haar,'),
        T('E5:4:schlaf E5:2:in G5:3:himm- E5:1:li- C#5:2:scher'),
        T('D5:6:Ruh! F#5:4:_ r:2'),
        T('D5:3:Schlaf A4:1:in F#4:2:himm- A4:3:li- G4:1:scher E4:2:Ruh!'),
        T('D4:6~:_ D4:4:_ r:2'),
    ])

# ---------- Stille Nacht – Originalmelodie fuer zwei Stimmen ----------
LIEDER['stille-nacht-original'] = dict(
    titel='Stille Nacht – Originalmelodie für zwei Stimmen (D-Dur, 6/8)',
    urheber=[('composer', 'Franz Xaver Gruber (1818)'), ('lyricist', 'Joseph Mohr (1816)')],
    rechte='gemeinfrei (Gruber † 1863, Mohr † 1848) – eigener Satz, frei verwendbar',
    quelle='Eigener Satz nach dem als „Originalmelodie“ bezeichneten Notenbeispiel in Wikipedia (de) „Stille Nacht, heilige Nacht“ (zwei gleichwertige Stimmen, D-Dur 6/8). Welche Handschrift genau zugrunde liegt, nennt die Seite nicht.',
    quinten=2, takt=(6, 8), metronom=('quarter', True, 40), tempo_viertel=60, ohne_text=True,
    takte=[
        [T('A4:3:Stil- B4:1:_ A4:2:le F#4:4:Nacht! r:2'), T('F#4:3 G4:1 F#4:2 D4:4 r:2')],
        [T('A4:3:Hei- B4:1:li- A4:2:ge F#4:4:Nacht! r:2'), T('F#4:3 G4:1 F#4:2 D4:4 r:2')],
        [T('E5:3:Al- D#5:1:_ E5:2:les C#5:4:schläft; r:2'), T('G4:3 F#4:1 G4:2 E4:4 r:2')],
        [T('D5:3:ein- C#5:1:_ D5:2:sam A4:4:wacht r:2'), T('F#4:3 E4:1 F#4:2 F#4:4 r:2')],
        [T('B4:4:nur B4:2:das D5:3:trau- C#5:1:te B4:2:hoch-'), T('G4:4 G4:2 B4:3 A4:1 G4:2')],
        [T('A4:3:hei- B4:1:li- A4:2:ge F#4:4:Paar. r:2'), T('F#4:3 G4:1 F#4:2 D4:4 r:2')],
        [T('B4:4:Hol- B4:2:der D5:3:Kna- C#5:1:be B4:2:im'), T('G4:4 G4:2 B4:3 A4:1 G4:2')],
        [T('A4:3:lo- B4:1:cki- A4:2:gen F#4:4:Haar, r:2'), T('F#4:3 G4:1 F#4:2 D4:4 r:2')],
        [T('C#5:3:schlaf C#5:1:in C#5:2:himm- E5:3:li- D5:1:scher C#5:2:_'), T('E4:3 E4:1 E4:2 G4:3 F#4:1 E4:2')],
        [T('D5:6:Ruh! F#5:4:_ r:2'), T('F#4:6 A4:4 r:2')],
        [T('D5:3:Schlaf A4:1:in F#4:2:himm- A4:3:li- G4:1:scher E4:2:_'), T('F#4:3 F#4:1 D4:2 F#4:3 E4:1 C#4:2')],
        [T('D4:6~:Ruh! D4:4:_ r:2'), T('D4:6~ D4:4 r:2')],
    ])

# ---------- O Tannenbaum (G-Dur, 3/4, Auftakt Achtel) ----------
LIEDER['o-tannenbaum'] = dict(
    titel='O Tannenbaum',
    urheber=[('composer', 'Volksweise (Melodie „Lauriger Horatius“)'), ('lyricist', 'Ernst Anschütz (1824), nach August Zarnack (1819)')],
    rechte='gemeinfrei (Volksweise; Anschütz † 1861) – eigener Satz, frei verwendbar',
    quelle='Eigener Satz nach dem Notenbeispiel in Wikipedia (de) „O Tannenbaum“ (G-Dur, 3/4, Auftakt; Da-capo ausgeschrieben). Text: 1. Strophe nach Anschütz 1824.',
    quinten=1, takt=(3, 4), metronom=('quarter', False, 100), tempo_viertel=100, auftakt=True,
    takte=[
        T('D4:2:O'),
        T('G4:3:Tan- G4:1:nen- G4:4:baum, A4:4:o'),
        T('B4:3:Tan- B4:1:nen- B4:6:baum, B4:2:wie'),
        T('A4:2:treu B4:2:sind C5:4:dei- F#4:4:ne'),
        T('A4:4:Blät- G4:4:ter! r:2 D5:2:Du'),
        T('D5:2:grünst B4:2:nicht E5:6:nur D5:2:zur'),
        T('D5:2:Som- C5:2:mer- C5:6:zeit, C5:2:nein'),
        T('C5:2:auch A4:2:im D5:6:Win- C5:2:ter,'),
        T('C5:2:wenn B4:2:es B4:4:schneit. r:2 D4:2:O'),
        T('G4:3:Tan- G4:1:nen- G4:4:baum, A4:4:o'),
        T('B4:3:Tan- B4:1:nen- B4:6:baum, B4:2:wie'),
        T('A4:2:treu B4:2:sind C5:4:dei- F#4:4:ne'),
        T('A4:4:Blät- G4:4:ter! r:2'),
    ])

# ---------- Leise rieselt der Schnee (G-Dur, 6/8) ----------
LIEDER['leise-rieselt-der-schnee'] = dict(
    titel='Leise rieselt der Schnee',
    urheber=[('composer', 'Melodie: Eduard Ebel zugeschrieben (unbelegt) bzw. Volksweise'), ('lyricist', 'Eduard Ebel (1895)')],
    rechte='Text gemeinfrei (Ebel † 1905); Melodie um 1900 verbreitet, Urheber unbelegt – nach heutigem Stand gemeinfrei. Eigener Satz.',
    quelle='Eigener Satz nach dem Notenbeispiel in Wikipedia (de) „Leise rieselt der Schnee“ (G-Dur, 6/8). Text: 1. Strophe nach Ebels „Weihnachtsgruß“ (1895).',
    quinten=1, takt=(6, 8), metronom=('quarter', True, 54), tempo_viertel=81,
    takte=[
        T('B4:4:Lei- B4:2:se A4:2:rie- B4:2:selt A4:2:der'),
        T('G4:6~:Schnee, G4:4:_ r:2'),
        T('G4:4:still E4:2:und G4:2:starr F#4:2:ruht E4:2:der'),
        T('D4:6~:See, D4:4:_ r:2'),
        T('A4:2:weih- G#4:2:nacht- A4:2:lich C5:2:glän- B4:2:zet A4:2:der'),
        T('G4:6~:Wald: G4:4:_ r:2'),
        T('A4:3:Freu- E4:1:e E4:2:dich, F#4:2:Christ- E4:2:kind F#4:2:kommt'),
        T('G4:6~:bald! G4:4:_ r:2'),
    ])

# ---------- O du froehliche (C-Dur, 2/2) ----------
LIEDER['o-du-froehliche'] = dict(
    titel='O du fröhliche',
    urheber=[('composer', 'Melodie „O sanctissima“ (gedruckt 1792)'), ('lyricist', 'Johannes Daniel Falk (1816) / Heinrich Holzschuher (1829)')],
    rechte='gemeinfrei (Melodie 18. Jh.; Falk † 1826, Holzschuher † 1847) – eigener Satz, frei verwendbar',
    quelle='Eigener Satz nach dem Notenbeispiel in Wikipedia (de) „O du fröhliche“ (C-Dur, 2/2). Text: 1. Strophe (Falk).',
    quinten=0, takt=(2, 2), metronom=('half', False, 60), tempo_viertel=120,
    takte=[
        T('G4:8:O A4:8:du'),
        T('G4:6:fröh- F4:2:li- E4:4:che, F4:4:_'),
        T('G4:8:o A4:8:du'),
        T('G4:6:se- F4:2:li- E4:4:ge, F4:4:_'),
        T('G4:8:gna- G4:8:den-'),
        T('A4:8:brin- B4:4:gen- C5:4:de'),
        T('B4:8:Weih- A4:8:nachts-'),
        T('G4:16:zeit!'),
        T('D4:6:Welt E4:2:_ D4:4:ging E4:4:ver-'),
        T('F4:6:lo- G4:2:_ F4:8:ren,'),
        T('E4:6:Christ F4:2:_ E4:4:ist F4:4:ge-'),
        T('G4:6:bo- A4:2:_ G4:8:ren:'),
        T('C5:4:Freu- B4:4:_ A4:4:e, G4:4:_'),
        T('C5:4:freu- A4:4:e G4:4:dich, F4:4:o'),
        T('E4:8:Chris- D4:8:ten-'),
        T('C4:16:heit!'),
    ])

# ---------- Jingle Bells – Refrain (G-Dur, 4/4) ----------
LIEDER['jingle-bells'] = dict(
    titel='Jingle Bells – Refrain (heute übliche Fassung)',
    urheber=[('composer', 'James Lord Pierpont (1857)'), ('lyricist', 'James Lord Pierpont (1857)')],
    rechte='gemeinfrei (Pierpont † 1893; heutiger Refrain spätestens 1898 belegt) – eigener Satz, frei verwendbar',
    quelle='Eigener Satz der allgemein bekannten Refrain-Melodie aus dem Gedächtnis (keine Notenvorlage abrufbar; nicht gegen eine gedruckte Quelle geprüft). Der Original-Refrain von 1857 klang anders.',
    quinten=1, takt=(4, 4), metronom=('quarter', False, 120), tempo_viertel=120,
    takte=[
        T('B4:4:Jin- B4:4:gle B4:8:bells,'),
        T('B4:4:jin- B4:4:gle B4:8:bells,'),
        T('B4:4:jin- D5:4:gle G4:6:all A4:2:the'),
        T('B4:16:way!'),
        T('C5:4:Oh C5:4:what C5:6:fun C5:2:it'),
        T('C5:4:is B4:4:to B4:4:ride B4:2:in B4:2:a'),
        T('B4:4:one A4:4:horse A4:4:o- B4:4:pen'),
        T('A4:8:sleigh, D5:8:hey!'),
        T('B4:4:Jin- B4:4:gle B4:8:bells,'),
        T('B4:4:jin- B4:4:gle B4:8:bells,'),
        T('B4:4:jin- D5:4:gle G4:6:all A4:2:the'),
        T('B4:16:way!'),
        T('C5:4:Oh C5:4:what C5:6:fun C5:2:it'),
        T('C5:4:is B4:4:to B4:4:ride B4:2:in B4:2:a'),
        T('D5:4:one D5:4:horse C5:4:o- A4:4:pen'),
        T('G4:16:sleigh!'),
    ])


if __name__ == '__main__':
    ziel = sys.argv[1]
    os.makedirs(ziel, exist_ok=True)
    for name, lied in LIEDER.items():
        xml = baue(lied)
        with open(os.path.join(ziel, name + '.musicxml'), 'w', encoding='utf-8') as f:
            f.write(xml)
        print(name, len(lied['takte']), 'Takte')
