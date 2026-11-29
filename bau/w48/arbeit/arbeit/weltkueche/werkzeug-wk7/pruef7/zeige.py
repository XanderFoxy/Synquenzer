import json, sys
ids=sys.argv[1:] or json.load(open('werkzeug-wk7/pruef7/stichprobe_ids.json'))
cache={}
for gid in ids:
    iso=gid.split('-')[0]
    if iso not in cache: cache[iso]=json.load(open(f'daten/app/l-{iso}.json'))
    L=cache[iso]; g=L['g'][gid]
    print('='*20,gid, g['land'], 'REF' if g.get('referenz') else '', 'WELT' if g.get('weltberuehmt') else '')
    print('NAME:',g['name'],'| ORIG:',g.get('original'))
    print('KURZ:',g.get('kurz'))
    if g.get('weltberuehmt'): print('WGRUND:',g.get('weltberuehmt_grund'))
    if g.get('referenz'): print('WARUM:',L['land'].get('warum')[:600]); print('LQ:',[q['url'] for q in L['land'].get('quelle',[])])
    print('HERK:',g.get('herkunft','')[:500])
    print('PORT:',g.get('portionen'),'ZEIT:',g.get('zeit_min'),g.get('schwierigkeit'))
    print('ZUT:','; '.join(f"{z.get('menge')} {z.get('einheit')} {z.get('zutat')}" for z in g.get('zutaten',[])))
    print('SCHR:',' || '.join(s[:160] for s in g.get('schritte',[])))
    print('Q:',[q['url'] for q in g.get('quellen',[])])
