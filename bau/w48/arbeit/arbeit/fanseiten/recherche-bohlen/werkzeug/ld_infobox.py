import json, re, sys
sys.path.insert(0, sys.argv[0].rsplit('/',1)[0])
from ld_parse import strip_refs, clean
d = json.load(open(sys.argv[1], encoding='utf-8'))
out = {}
for t, txt in d.items():
    if not txt: continue
    if txt.lstrip().startswith('<'): out[t] = {'fehler': 'html'}; continue
    s = strip_refs(txt)
    info = {}
    for key in ['name','artist','album','A-side','B-side','released','recorded','studio','genre','length','label','writer','composer','lyricist','producer','format','prev_title','next_title','type']:
        m = re.search(r'\n\s*\|\s*' + re.escape(key) + r'\s*=\s*(.*?)(?=\n\s*\||\n\}\})', s, re.S)
        if m:
            v = m.group(1)
            v = re.sub(r'\{\{(?:hlist|flatlist|plainlist|ubl|unbulleted list)\s*\|', '', v, flags=re.I)
            v = re.sub(r'\{\{nowrap\|([^}]*)\}\}', r'\1', v, flags=re.I)
            v = re.sub(r'\{\{(?:start date|Start date)\|(\d+)\|(\d+)\|(\d+)[^}]*\}\}', r'\1-\2-\3', v)
            v = v.replace('}}','').replace('{{','')
            v = clean(v.replace('\n',' ; '))
            if v: info[key] = v
    # Tracklisten-Hinweise
    w = re.findall(r'(?:all_writing|writing_credits|all_lyrics|all_music|All (?:songs|tracks)[^\n]{0,120})', s)
    aw = re.search(r'\|\s*all_writing\s*=\s*([^\n]*)', s)
    if aw: info['all_writing'] = clean(aw.group(1))
    m2 = re.search(r'All (?:songs|tracks)[^\n]{0,160}', s)
    if m2: info['hinweis_tracks'] = clean(m2.group(0))
    out[t] = info
json.dump(out, open(sys.argv[2],'w',encoding='utf-8'), ensure_ascii=False, indent=1)
for t,i in out.items():
    print('##', t); print('  ', {k:v[:160] for k,v in i.items() if k in ('released','label','writer','producer','B-side','all_writing','hinweis_tracks','format','fehler')})
