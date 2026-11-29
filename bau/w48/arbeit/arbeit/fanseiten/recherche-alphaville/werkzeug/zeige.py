import json, re, sys
d = json.load(open(sys.argv[1], encoding='utf-8'))
def clean(t):
    t = re.sub(r'<ref[^>/]*/>', '', t); t = re.sub(r'<ref[^>]*>.*?</ref>', '', t, flags=re.S)
    t = re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]', r'\1', t)
    t = re.sub(r'\n+', '\n', t)
    return t
for k in sys.argv[2:]:
    print('=====', k); print(clean(d.get(k) or '')[:int(9000)])
