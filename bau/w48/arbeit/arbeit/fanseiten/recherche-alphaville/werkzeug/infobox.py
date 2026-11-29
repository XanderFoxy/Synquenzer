# Zieht Infobox-Felder, YouTube-IDs und Titellisten aus en/de-Wikitext. Ausgabe: roh/infobox.json
import json, re, sys
def felder(t):
    out = {}
    for key in ['name','released','label','writer','writers','producer','producers','B-side','format','recorded','studio','length','type','artist','genre']:
        m = re.search(r'\n\s*\|\s*' + re.escape(key) + r'\s*=\s*(.*?)(?=\n\s*\||\n\}\})', t, re.S)
        if m:
            v = m.group(1).strip()
            if v: out[key] = v
    return out
def youtube(t):
    ids = re.findall(r'\{\{\s*(?:YouTube|External music video|Extra music video)[^}]*?(?:id\s*=\s*|\|)([A-Za-z0-9_-]{11})', t, re.I)
    ids += re.findall(r'youtube\.com/watch\?v=([A-Za-z0-9_-]{11})', t)
    ids += re.findall(r'youtu\.be/([A-Za-z0-9_-]{11})', t)
    return list(dict.fromkeys(ids))
def ext_video_blocks(t):
    return re.findall(r'\{\{\s*(?:External music video|Extra music video|External media)[^{}]*(?:\{\{[^{}]*\}\}[^{}]*)*\}\}', t, re.I)
def tracks(t):
    res = []
    for blk in re.findall(r'\{\{\s*Track ?list(?:ing)?(.*?)\n\}\}', t, re.S|re.I):
        hd = re.search(r'\|\s*headline\s*=\s*(.*)', blk)
        rows = {}
        for m in re.finditer(r'\|\s*(title|writer|music|lyrics|note|length|extra)(\d+)\s*=\s*([^\n|]*(?:\[\[[^\]]*\]\][^\n|]*)*)', blk):
            rows.setdefault(int(m.group(2)), {})[m.group(1)] = m.group(3).strip()
        aw = re.search(r'\|\s*all_writing\s*=\s*(.*)', blk)
        al = re.search(r'\|\s*all_lyrics\s*=\s*(.*)', blk)
        am = re.search(r'\|\s*all_music\s*=\s*(.*)', blk)
        res.append({'headline': hd.group(1).strip() if hd and not hd.group(1).strip().startswith('|') else '', 'all_writing': aw.group(1).strip() if aw else '', 'all_lyrics': al.group(1).strip() if al else '', 'all_music': am.group(1).strip() if am else '', 'rows': [rows[k] for k in sorted(rows)]})
    return res
if __name__ == '__main__':
    out = {}
    for f in sys.argv[1:]:
        d = json.load(open(f, encoding='utf-8'))
        for k, t in d.items():
            if not t: continue
            out[f.split('/')[-1][:2] + ':' + k] = {'felder': felder(t), 'youtube': youtube(t), 'extvideo': ext_video_blocks(t), 'tracks': tracks(t)}
    json.dump(out, open('roh/infobox.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(len(out))
