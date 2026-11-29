# Setzt extra_css in themen/alf.json: kompakter Kopf wie früher, quer flacher, Fernseher-Szene als Motiv-Karte.
import json, os, sys
p = os.path.join(os.path.abspath(sys.argv[1]), 'themen', 'alf.json')
roh = open(p).read()
T = json.loads(roh)
assert json.dumps(T, ensure_ascii=False, indent=1) == roh.rstrip('\n'), 'Format weicht ab'
# Quelle immer der Stand vor dieser Korrektur (idempotent): scratchpad/arbeit/alf-kopf/vorher/alf.json
alt = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'vorher', 'alf.json')))['extra_css']
sterne = alt[:alt.index('.buehne{')]
assert sterne.startswith('body{background-image:') and sterne.endswith('}')
start = alt.index('.alf-szene .fu{')
ani = alt[start:]
# .motiv .fu muss VOR den gestaffelten .alf-szene .fu2/.fu3 stehen, sonst laufen alle Sterne im Gleichtakt
ani = ani.replace('.motiv .fu{animation:alf-fu 3s ease-in-out infinite alternate}', '')
ani = '.motiv .fu{animation:alf-fu 3s ease-in-out infinite alternate}' + ani
kopf = ('.buehne h1{letter-spacing:2px}'
        '@media (max-height:500px){.buehne{min-height:0;padding:18px 22px}.motiv svg.alf-tv{max-width:380px}'
        '.buehne-text{display:grid;grid-template-columns:auto 1fr;column-gap:20px;align-items:center}'
        '.buehne h1{grid-row:span 2;font-size:50px;line-height:1.05}.buehne p{margin:0;align-self:end}.buehne .chips{margin-top:6px;align-self:start}'
        '.buehne svg.hero{left:auto;width:56%;-webkit-mask-image:linear-gradient(90deg,transparent,#000 40%);mask-image:linear-gradient(90deg,transparent,#000 40%)}}')
tv = '.motiv svg.alf-tv{max-width:560px;margin:0 auto;padding:12px 12px 0}'
T['extra_css'] = sterne + tv + kopf + ani
open(p, 'w').write(json.dumps(T, ensure_ascii=False, indent=1) + ('\n' if roh.endswith('\n') else ''))
print(len(alt), '->', len(T['extra_css']))
for w in ('tv-rahmen', 'tv-knoepfe', 'clamp(330px'):
    assert w not in T['extra_css'], w
