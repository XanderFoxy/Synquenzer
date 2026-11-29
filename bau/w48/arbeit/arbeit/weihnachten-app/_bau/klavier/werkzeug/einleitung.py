import re, sys, glob
def sauber(t):
    t = re.sub(r'<ref[^>]*/>', '', t)
    t = re.sub(r'<ref[^>]*>.*?</ref>', '', t, flags=re.S)
    t = re.sub(r'<!--.*?-->', '', t, flags=re.S)
    for _ in range(4):
        t = re.sub(r'\{\{[^{}]*\}\}', '', t)
    t = re.sub(r'\[\[(?:Datei|File|Bild|Image):[^\]]*(\[\[[^\]]*\]\][^\]]*)*\]\]', '', t)
    t = re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]', r'\1', t)
    t = re.sub(r"'''?", '', t)
    t = re.sub(r'<score.*?</score>', '', t, flags=re.S)
    t = re.sub(r'<[^>]+>', '', t)
    return t
for f in sys.argv[2:]:
    t = sauber(open(f, encoding='utf-8').read())
    t = re.sub(r'\n{2,}', '\n', t).strip()
    print('=====', f.split('/')[-1]); print(t[:int(sys.argv[1])])
