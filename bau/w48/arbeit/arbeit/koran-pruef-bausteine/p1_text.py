# Prüfung 1: Uthmani-Text in arbeit/koran/daten/u gegen Tanzil-Quelle (txt 1.1) + zweiten Spiegel (sqlite) + Versgrenzen
import json, re, sqlite3, sys, random, hashlib, unicodedata
from pathlib import Path
S = Path(sys.argv[1]); A = S/'arbeit/koran'; Q = S/'religion/v2/arabisch/quellen'
src = (Q/'tanzil/quran-uthmani-1.1.txt').read_text(encoding='utf-8').split('\n')
zeilen = src[:6236]
assert all(not z.startswith('#') and z.strip() for z in zeilen), 'Kopf/Leerzeile in Versteil'
assert src[6236] == '' and src[6238].startswith('# PLEASE'), 'Blockgrenze'
xml = (Q/'tanzil/quran-data.xml').read_text(encoding='utf-8')
suren = [(int(m.group(1)), int(m.group(2)), int(m.group(3))) for m in re.finditer(r'<sura index="(\d+)" ayas="(\d+)" start="(\d+)"', xml)]
assert len(suren) == 114 and sum(a for _, a, _ in suren) == 6236
BAS = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ'
fehler = []; bas_form = {}
db = sqlite3.connect(str(next((Q/'rashad').glob('*.sqlite'))))
tabs = [r[0] for r in db.execute("select name from sqlite_master where type='table'")]
idx = json.loads((A/'daten/index.json').read_text())
idx_s = {s['nr']: s for s in idx['suren']} if isinstance(idx.get('suren'), list) else None
leer_doppelt = 0
alle = []
for nr, ayas, start in suren:
    u = json.loads((A/f'daten/u/{nr:03d}.json').read_text(encoding='utf-8'))
    if u['s'] != nr: fehler.append(f'{nr}: s-Feld {u["s"]}')
    if len(u['v']) != ayas: fehler.append(f'{nr}: {len(u["v"])} Verse statt {ayas}')
    for a in range(1, ayas + 1):
        q = zeilen[start + a - 1]
        v = u['v'][a - 1]
        if a == 1 and nr not in (1, 9):
            b = u.get('bas')
            if not b: fehler.append(f'{nr}: bas fehlt'); continue
            bas_form[b] = bas_form.get(b, 0) + 1
            if b + ' ' + v != q: fehler.append(f'{nr}:{a} bas+v != Quelle')
        elif v != q:
            fehler.append(f'{nr}:{a} Text != Quelle')
        if '  ' in v or v != v.strip(): leer_doppelt += 1
        alle.append((nr, a, v))
    if nr in (1, 9) and u.get('bas'): fehler.append(f'{nr}: bas gesetzt')
    if idx_s and idx_s.get(nr, {}).get('v') not in (None, ayas): fehler.append(f'{nr}: index.json v={idx_s[nr]["v"]} != {ayas}')
    de = json.loads((A/f'daten/s/{nr:03d}.json').read_text(encoding='utf-8'))
    if len(de['v']) != ayas: fehler.append(f'{nr}: deutsche Datei {len(de["v"])} Verse != {ayas}')
# zweiter Spiegel
print('sqlite-Tabellen:', tabs)
print('Fehler:', len(fehler)); [print(' ', f) for f in fehler[:30]]
print('Basmala-Formen:', {k: n for k, n in bas_form.items()})
print('Verse mit Doppel-/Randleerzeichen:', leer_doppelt)
print('Verse geprüft:', len(alle))
random.seed(20261129)
probe = random.sample(alle, 50)
json.dump([[s, a] for s, a, _ in probe], open(Path(__file__).parent/'probe50.json', 'w'))
print('Stichprobe 50 gespeichert (probe50.json):', ' '.join(f'{s}:{a}' for s, a, _ in probe[:12]), '…')
# Zeichenvorrat (unerwartete Zeichen? Steuerzeichen?)
zv = {}
for _, _, v in alle:
    for c in v: zv[c] = zv.get(c, 0) + 1
selten = sorted(((n, f'U+{ord(c):04X} {unicodedata.name(c, "?")}') for c, n in zv.items()), reverse=False)[:12]
print('seltenste Zeichen:', selten)
print('Steuer-/Formatzeichen:', [f'U+{ord(c):04X}' for c in zv if unicodedata.category(c) in ('Cc', 'Cf')])
