p='s3_fakten.py'; s=open(p).read()
def rep(a,b):
    global s
    assert a in s, a[:70]; s=s.replace(a,b)
rep("""        zwei = ' '.join(re.split(r'(?<=[.!?])\\s+', le)[:2])
        if re.search(r'Eurovision[^.]{0,120}(gewann|gewonnen|Sieg)|(gewann|gewonnen|Sieg)[^.]{0,120}(Eurovision|Grand Prix)', zwei): kx[l['id']] = 'esc_sieg'""","""        zwei = ' '.join(re.split(r'(?<=[.!?])\\s+', le)[:3])
        if re.search(r'Eurovision[^.]{0,120}(gewann|gewonnen|Sieger)|(gewann|gewonnen|Sieger)[^.]{0,120}(Eurovision|Grand Prix)', le): kx[l['id']] = 'esc_sieg'""")
open(p,'w').write(s)

p='s4_baue.py'; s=open(p).read()
rep("""def liste(s):
    s = re.sub(r'\\[\\d+\\]', '', s or '')""","""def liste(s):
    s = re.sub(r'\\[\\d+\\]', '', s or '')
    s = re.sub(r'(?i)rock (and|&|’n’|\\'n\\'|n) roll', 'Rock ’n’ Roll', s); s = re.sub(r'(?i)rhythm (and|&) blues', 'Rhythm and Blues', s)
    s = s.replace('Rhythm and Blues', 'Rhythm-and-Blues')""")
rep("""def genre_de(g):
    g = g.strip().strip('.')
    if not g: return None
    k = g.lower()""","""def genre_de(g):
    g = g.strip().strip('.').replace('Rhythm-and-Blues', 'Rhythm and Blues')
    if not g: return None
    k = g.lower()
    k = {'popmusik': 'pop', 'rockmusik': 'rock', 'schlagermusik': 'schlager', 'folk-pop': 'folk pop', 'soulmusik': 'soul', 'beatmusik': 'beat',
         'discomusik': 'disco', 'countrymusik': 'country', 'rock ’n’ roll': "rock 'n' roll"}.get(k, k)
    if k == 'folk pop': return 'Folk-Pop'""")
rep("""        'Cuba': 'Kuba',""","""        'Munich': 'München', 'Cologne': 'Köln', 'Vienna': 'Wien', 'Copenhagen': 'Kopenhagen', 'Rome': 'Rom', 'Milan': 'Mailand', 'Naples': 'Neapel',
        'Athens': 'Athen', 'Brussels': 'Brüssel', 'The Hague': 'Den Haag', 'Zurich': 'Zürich', 'Belgrade': 'Belgrad', 'Warsaw': 'Warschau', 'Prague': 'Prag',
        'Lisbon': 'Lissabon', 'Moscow': 'Moskau', 'Nuremberg': 'Nürnberg', 'Hanover': 'Hannover', 'Lucerne': 'Luzern', 'Geneva': 'Genf', 'Venice': 'Venedig',
        'Florence': 'Florenz', 'Gothenburg': 'Göteborg', 'Bavaria': 'Bayern', 'Lower Saxony': 'Niedersachsen', 'North Rhine-Westphalia': 'Nordrhein-Westfalen',
        'Hesse': 'Hessen', 'Rhineland-Palatinate': 'Rheinland-Pfalz', 'Saxony': 'Sachsen', 'Thuringia': 'Thüringen', 'Styria': 'Steiermark', 'Carinthia': 'Kärnten',
        'Tyrol': 'Tirol', 'Corfu': 'Korfu', 'Crete': 'Kreta', 'Sicily': 'Sizilien', 'Sardinia': 'Sardinien', 'Bucharest': 'Bukarest', 'Alexandria': 'Alexandria',
        'Cairo': 'Kairo', 'Hamburg': 'Hamburg', 'Berlin': 'Berlin', 'Frankfurt': 'Frankfurt am Main', 'Antwerp': 'Antwerpen', 'Flanders': 'Flandern',
        'Wallonia': 'Wallonien', 'Catalonia': 'Katalonien', 'Andalusia': 'Andalusien', 'Lombardy': 'Lombardei', 'Tuscany': 'Toskana', 'Piedmont': 'Piemont',
        'Bohemia': 'Böhmen', 'Silesia': 'Schlesien', 'Prussia': 'Preußen', 'East Prussia': 'Ostpreußen', 'Pomerania': 'Pommern', 'Szczecin': 'Stettin',
        'Gdańsk': 'Danzig', 'Wrocław': 'Breslau', 'Zagreb': 'Zagreb', 'Ljubljana': 'Ljubljana', 'Strasbourg': 'Straßburg', 'Brittany': 'Bretagne', 'Normandy': 'Normandie',
        'Cuba': 'Kuba',""")
# Fall 2 nur, wenn der erste Hit selbst Top 10 war
rep("""    elif erster and top10 and gleich(top10[1], erster['titel']):""","""    elif erster and top10 and gleich(top10[1], erster['titel']) and ((erster.get('hoechster_platz') or 99) <= 10 or (not erster.get('hoechster_platz') and (erster.get('jahreshitparade_platz') or 99) <= 10)):""")
rep("""        durch = f"Der erste deutsche Chart-Eintrag war {erster['jahr']} „{erster['titel']}“ ({erster_pt}); den Sprung in die Top 10 brachte {top10[0]} „{top10[1]}“ ({pt(top10[2], top10[3])}).\"""","""        if gleich(top10[1], erster['titel']):
            durch = f"Der erste deutsche Chart-Eintrag war {erster['jahr']} „{erster['titel']}“ ({erster_pt}); in die Top 10 kam das Lied {top10[0]} ({pt(top10[2], top10[3])})."
        else:
            durch = f"Der erste deutsche Chart-Eintrag war {erster['jahr']} „{erster['titel']}“ ({erster_pt}); den Sprung in die Top 10 brachte {top10[0]} „{top10[1]}“ ({pt(top10[2], top10[3])}).\"""")
rep("""            if tt and f'„{tt}“' in durch and gleich(tt, top10[1]):
                durch = durch.replace(f'„{tt}“', f'„{tt}“ ({eu})', 1); break""","""            if tt and f'„{tt}“' in durch and gleich(tt, top10[1]):
                m_ = re.search(re.escape(f'„{tt}“') + r' \\((\\d{4})\\)', durch)
                if m_: durch = durch.replace(m_.group(0), f'„{tt}“ ({m_.group(1)}, {eu})', 1)
                else: durch = durch.replace(f'„{tt}“', f'„{tt}“ ({eu})', 1)
                break""")
rep("""    alias = [a.strip() for a in re.split(r'\\s+/\\s+', ei.get('alias') or ei.get('also_known_as') or '') if a.strip()]""","""    alias = []
    for a in re.split(r'\\s+/\\s+', ei.get('alias') or ei.get('also_known_as') or ''):
        alias += [a.strip()] if '&' in a else [t.strip() for t in a.split(', ')]""")
rep("""    if alias: vorher['andere_namen'] = alias[:5]""","""    alias = [a for i_, a in enumerate(alias) if a and a not in alias[:i_] and n(a) != n(name)]
    if alias: vorher['andere_namen'] = alias[:5]""")
# Titel mit ' / ' auf Archivtitel kürzen
rep("""    if erster:
        erster.setdefault('datum_einstieg', None)""","""    def kurz_titel(t_):
        if ' / ' in t_:
            l_ = lied_zu(x, t_.split(' / ')[0])
            if l_: return l_['titel']
        return t_
    if erster: erster['titel'] = kurz_titel(erster['titel'])
    if erster:
        erster.setdefault('datum_einstieg', None)""")
open(p,'w').write(s)
import json
h=json.load(open('hand.json')); h.setdefault('Middle of the Road',{}).setdefault('vorher',{})['andere_namen']=[]
json.dump(h,open('hand.json','w'),ensure_ascii=False,indent=1)
