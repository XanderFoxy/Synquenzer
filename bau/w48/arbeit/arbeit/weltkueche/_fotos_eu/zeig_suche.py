import json, sys, urllib.parse
sys.argv_save = sys.argv; sys.argv = ['x']
from uebersicht import meta, kats, frei
I = json.load(open('bildinfo.json')); ex = json.load(open('extra.json'))
G = {g['gericht_id']: g for g in json.load(open('gerichte.json'))}
ids = sys.argv_save[1:]
mx = int(__import__("os").environ.get("MX","7"))
for gid in ids:
    g = G[gid]
    print(f'## {gid} | {g["gericht"]} | {g["kurz"][:100]}')
    n = 0
    for f in ex.get(gid, []):
        v = I.get(f)
        if not v or v['fehlt'] or not v['ii'] or not frei(v['ii']):
            continue
        ii = v['ii']
        name = urllib.parse.unquote(ii['descriptionurl'].rsplit('/File:', 1)[-1])
        print(f'  - {name[:75]} [{meta(ii,"LicenseShortName")}, {ii["width"]}x{ii["height"]}] D: {meta(ii,"ImageDescription")[:140]} | K: {kats(ii)[:120]}')
        n += 1
        if n >= mx: break
    if n == 0: print('  (keine freien Treffer)')
