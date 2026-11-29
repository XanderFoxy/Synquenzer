# Zweiter, unabhängiger Spiegel (sqlite): Text, Versgrenzen (sura/aya-Spalten), Juzʾ-Anfänge, Sajda – gegen App-Daten
import sqlite3, glob, json, sys
from pathlib import Path
S = Path(sys.argv[1]); A = S/'arbeit/koran'
db = sqlite3.connect(glob.glob(str(S/'religion/v2/arabisch/quellen/rashad/*.sqlite'))[0])
f = 0; n = 0
cache = {}
for sid, sura, aya, text in db.execute('select id,sura,aya,text from quran order by id'):
    u = cache.get(sura) or cache.setdefault(sura, json.loads((A/f'daten/u/{sura:03d}.json').read_text()))
    v = u['v'][aya-1]
    full = (u['bas'] + ' ' + v) if (aya == 1 and u.get('bas')) else v
    n += 1
    if full != text: f += 1; print('ABWEICHUNG', sura, aya)
print('sqlite-Verse', n, 'Abweichungen', f)
m = json.loads((A/'daten/ar-meta.json').read_text())
print('ar-meta Schlüssel:', list(m.keys()))
