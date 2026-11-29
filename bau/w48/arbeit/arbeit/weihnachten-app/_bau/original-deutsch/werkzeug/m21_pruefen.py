"""Zweiter Prüflauf mit music21: Datei lesen, Takte voll (je Stimme), Takt-/Tonart, Liedtext vorhanden."""
import sys, json, glob, os
from music21 import converter, stream, meter, key, note, chord
W = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
ber = json.load(open(os.path.join(W, 'bau-bericht.json')))
erg = {}
fehl = 0
for id_, b in ber.items():
    s = converter.parse(b['datei'])
    probleme = []
    parts = s.parts
    ts = s.recurse().getElementsByClass(meter.TimeSignature).first()
    ks = s.recurse().getElementsByClass(key.KeySignature).first()
    for p in parts:
        ms = list(p.getElementsByClass(stream.Measure))
        for i, m in enumerate(ms):
            soll = m.barDuration.quarterLength
            voices = m.voices
            konts = voices if voices else [m]
            for v in konts:
                ist = sum(x.quarterLength for x in v.notesAndRests)
                pick = (i == 0 or i == len(ms) - 1) and m.paddingLeft + m.paddingRight >= 0
                if abs(ist - soll) > 1e-6 and not (i in (0, len(ms) - 1)):
                    probleme.append(f'{p.id} T{m.number} Stimme {getattr(v, "id", "-")}: {ist} statt {soll}')
    lyr = [n.lyric for n in s.recurse().notes if n.lyric]
    nnoten = len(list(s.recurse().notes))
    erg[id_] = {'teile': len(parts), 'takt': ts.ratioString if ts else None, 'vorzeichen': ks.sharps if ks else None,
                'noten': nnoten, 'silben': len(lyr), 'laenge_viertel': float(s.highestTime), 'probleme': probleme}
    fehl += len(probleme)
    print(('OK ' if not probleme else 'FEHLER ') + id_, erg[id_]['takt'], 'Vorz', erg[id_]['vorzeichen'], 'Noten', nnoten, 'Silben', len(lyr),
          'Länge', float(s.highestTime), '|', ' '.join(lyr[:6]))
    for x in probleme[:5]: print('   ', x)
json.dump(erg, open(os.path.join(W, 'm21-pruefung.json'), 'w'), ensure_ascii=False, indent=1)
print('Probleme:', fehl)
