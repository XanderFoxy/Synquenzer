import re, glob, sys
for f in sorted(glob.glob(sys.argv[1] + '/*.wiki')):
    t = open(f, encoding='utf-8').read()
    out = []
    for m in re.findall(r'\{\{\s*(IMSLP2?|Commonscat|Commons|Commons category|CPDL|ChoralWiki|Mutopia|Hymnary|Wikisource)\s*\|([^{}]*)\}\}', t, re.I):
        out.append('TPL ' + m[0] + ' | ' + m[1][:200])
    for m in re.findall(r'\[\[(?:Datei|File|Bild|Image):([^|\]]+)', t):
        out.append('FILE ' + m.strip())
    for m in re.findall(r'https?://[^\s|\]}<]*(?:cpdl|hymnary|archive\.org/(?:details|stream))[^\s|\]}<]*', t):
        out.append('URL ' + m)
    if out:
        print('=====', f)
        for o in dict.fromkeys(out): print('  ' + o)
