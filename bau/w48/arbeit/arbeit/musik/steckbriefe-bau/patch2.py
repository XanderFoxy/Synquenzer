p='s3_fakten.py'; s=open(p).read()
a=s.index('def frueher_name(texte):'); b=s.index('def textstellen(')
new = r'''Q = r"(?:„([^“\n]{2,40})“|\"([^\"\n]{2,40})\"|''([^'\n]{2,40})'')"
def frueher_name(texte):
    out = []
    pats = [r"(?:originally|initially|formerly|first) (?:called|named|known as|performing as|billed as) " + Q,
            r"(?:originally|initially|formerly|first) (?:called|named|known as|performing as|billed as) (?:the )?([A-Z][\w'&.\-]*(?:\s+(?:[A-Z&][\w'&.\-]*|and|of))*)",
            r"(?:zunächst|ursprünglich|anfangs|zuerst|früher|vorher) (?:unter dem Namen|namens|als) " + Q,
            r"(?:zunächst|ursprünglich|anfangs|zuerst|früher|vorher) unter dem Namen ([A-ZÄÖÜ][\w'&.\-]*(?:\s+(?:[A-ZÄÖÜ&][\w'&.\-]*|and|of|und))*)"]
    for t in texte:
        for p in pats:
            for m in re.finditer(p, t or ''):
                g = [x for x in m.groups() if x]
                if not g: continue
                s = klar(g[0]).strip(' “”"\',.')
                if s and len(s) > 1 and s not in out and len(out) < 4: out.append(s)
    return out

'''
s = s[:a] + new + s[b:]
s = s.replace("""    texte = []
    if en: texte.append(textstellen(en['wikitext'], 25000))
    if de: texte.append(textstellen(de['wikitext'], 25000))""", """    texte = []
    if en: texte.append(ohne_refs(en['wikitext'][:25000]))
    if de: texte.append(ohne_refs(de['wikitext'][:25000]))
    # deutsche Chartplätze aus en-Liedartikeln (Chart-Tabellen)
    eld = []
    for l in x['lieder']:
        v = LIED_EN.get(l.get('en_t') or '')
        if not v: continue
        m = re.findall(r'(?i)\\{\\{\\s*single ?chart\\s*\\|\\s*(?:West )?Germany\\d?\\s*\\|\\s*(\\d+)', v.get('wikitext') or '')
        if m: eld.append({'id': l['id'], 'titel': l['titel'], 'jahr': l['jahr'], 'platz': min(int(z) for z in m), 'url': v.get('url')})
    f['en_lied_de'] = eld""")
s = s.replace("NUR_CACHE = '--cache' in sys.argv", """NUR_CACHE = '--cache' in sys.argv
LIED_EN = {}
for _f in ['en', 'en2', 'en3', 'en4', 'erg_en']:
    try: LIED_EN.update(json.load(open(B + f'art/{_f}.json')))
    except Exception: pass""")
open(p,'w').write(s)

p='s4_baue.py'; s=open(p).read()
s = s.replace("""        herkunft, hq = genauer(pd.get('geburtsort'), ei.get('birth_place') or ei.get('origin'))""","""        herkunft, hq = genauer(pd.get('geburtsort'), ei.get('birth_place'))
        if not herkunft: herkunft, hq = genauer(None, ei.get('origin'))""")
s = s.replace("""        'Cuba': 'Kuba',""","""        'French Third Republic': 'Frankreich', 'Weimar Republic': 'Deutschland', 'Nazi Germany': 'Deutschland', 'Kingdom of Italy': 'Italien',
        'Kingdom of Greece': 'Griechenland', 'Empire of Japan': 'Japan', 'Second Polish Republic': 'Polen', 'Federal Republic of Germany': 'Deutschland',
        'Allied-occupied Germany': 'Deutschland', 'Irish Free State': 'Irland', 'Socialist Federal Republic of Yugoslavia': 'Jugoslawien',
        'Francoist Spain': 'Spanien', 'Spanish State': 'Spanien', 'Second Spanish Republic': 'Spanien', 'Kingdom of Hungary': 'Ungarn',
        'Czechoslovak Republic': 'Tschechoslowakei', 'British Hong Kong': 'Hongkong', 'British India': 'Indien', 'Mandatory Palestine': 'Palästina (Mandatsgebiet)',
        'Kingdom of Romania': 'Rumänien', 'Romania': 'Rumänien', 'Bulgaria': 'Bulgarien', 'Kingdom of Bulgaria': 'Bulgarien', 'Belgian Congo': 'Belgisch-Kongo',
        'Dominion of Canada': 'Kanada', 'Territory of Hawaii': 'Hawaii', 'Free State of Prussia': 'Preußen', 'Danzig': 'Danzig', 'Free City of Danzig': 'Danzig',
        'Cuba': 'Kuba',""")
# Stil-Fallback aus Kurzbeschreibung / Einleitung
s = s.replace("""    stil = [s for s in stil if s][:6]""","""    if not stil:
        kb = ' '.join([pd.get('kurzbeschreibung') or '', (f.get('de_lead') or '')[:400]])
        for muster, g in [(r'Schlager', 'Schlager'), (r'Popsänger|Popmusiker|Popgruppe|Popband|Pop-', 'Pop'), (r'Rocksänger|Rockmusiker|Rockband|Rockgruppe', 'Rock'),
                          (r'Jazz', 'Jazz'), (r'Country', 'Country'), (r'Chanson', 'Chanson'), (r'Soul', 'Soul'), (r'Liedermacher', 'Liedermacher'),
                          (r'Volksmusik|volkstümlich', 'Volkstümliche Musik'), (r'Disco', 'Disco'), (r'Operette|Opernsänger', 'Operette/Oper'),
                          (r'Gospel', 'Gospel'), (r'Blues', 'Blues'), (r'Beat', 'Beat'), (r'Folk', 'Folk'), (r'Trompeter', 'Instrumental (Trompete)'),
                          (r'Orchesterleiter|Bandleader|Dirigent', 'Orchestermusik'), (r'Filmkomponist|Filmmusik', 'Filmmusik'), (r'Rock ’n’ Roll|Rock ’n’ Roll|Rock-’n’-Roll|Rock’n’Roll', 'Rock ’n’ Roll')]:
            if re.search(muster, kb) and g not in stil: stil.append(g)
        if stil: stil_q = 'de-Kurzbeschreibung/Einleitung'
    stil = [s for s in stil if s][:6]""")
s = s.replace("""    stil = []
    if db.get('genre')""","""    stil = []; stil_q = None
    if db.get('genre')""")
# andere Namen sauber trennen
s = s.replace("""    alias = [a for a in liste(ei.get('alias') or ei.get('also_known_as') or '') if a] + [a for a in liste(pd.get('alternativnamen') or '') if a]""","""    def umdrehen(a):
        m = re.match(r'^([^,()]+),\\s*([^()]+?)\\s*(\\(.*\\))?$', a.strip())
        return (m.group(2) + ' ' + m.group(1) + (' ' + m.group(3) if m.group(3) else '')).strip() if m else a.strip()
    alias = [a.strip() for a in re.split(r'\\s+/\\s+', ei.get('alias') or ei.get('also_known_as') or '') if a.strip()]
    alias += [umdrehen(a) for a in re.split(r'\\s*;\\s*', pd.get('alternativnamen') or '') if a.strip()]""")
open(p,'w').write(s)
