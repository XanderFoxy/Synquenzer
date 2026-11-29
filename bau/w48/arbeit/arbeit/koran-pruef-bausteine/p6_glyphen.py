import json, glob, unicodedata, sys
from fontTools.ttLib import TTFont
f=TTFont(sys.argv[1]+'/schrift/amiri-quran-arabic.woff2'); cmap=f.getBestCmap()
cps=set()
for p in glob.glob(sys.argv[1]+'/daten/u/*.json'):
    d=json.load(open(p))
    for v in d['v']+([d['bas']] if d.get('bas') else []): cps|=set(v)
cps|=set('۝۩٠١٢٣٤٥٦٧٨٩')
fehlt=[c for c in sorted(cps) if ord(c) not in cmap and c!=' ']
print(len(cps),'Zeichen im Mushaf-Text + Zeichen; fehlen im Font:',[(hex(ord(c)),unicodedata.name(c,'?')) for c in fehlt])
