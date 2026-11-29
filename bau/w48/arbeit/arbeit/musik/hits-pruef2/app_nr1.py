# Nachbau von finde() aus entdecken.js (e2-kalender.js) auf den GEBAUTEN App-Daten hits/daten/nr1-<jz>.json
import json, datetime, os, sys
HD = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'hits', 'daten')
_c = {}
def lade(jz):
    if jz not in _c: _c[jz] = json.load(open(os.path.join(HD, 'nr1-%d.json' % jz)))
    return _c[jz]
def tagplus(ds, n):
    return (datetime.date.fromisoformat(ds) + datetime.timedelta(days=n)).isoformat()
def jz(ds):
    return max(1950, min(2020, int(ds[:4]) // 10 * 10))
def finde(ds, land='de'):
    dat = lade(jz(ds)); L = dat.get(land) or []
    i = -1; lo, hi = 0, len(L) - 1
    while lo <= hi:
        m = (lo + hi) >> 1
        if L[m][0] <= ds: i = m; lo = m + 1
        else: hi = m - 1
    if i < 0: return None
    r = L[i]; ex = r[6] if len(r) > 6 and r[6] else {}
    bis = ex.get('b') or (tagplus(L[i + 1][0], -1) if i + 1 < len(L) else None)
    if not bis or ds > bis: return None
    lied = dat['l'][r[1]]
    return {'ab': r[0], 'bis': bis, 'titel': lied[0], 'interpret': lied[1], 'flags': r[2], 'n': r[3], 'L': r[4], 'G': r[5], 'ex': ex}
if __name__ == '__main__':
    for d in sys.argv[1:]: print(d, finde(d))
