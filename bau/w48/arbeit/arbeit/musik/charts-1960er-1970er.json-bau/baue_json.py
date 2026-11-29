import json, os, re, sys, urllib.parse, unicodedata
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from alben import datum
# baue_json.py -> ../daten/charts-1960er-1970er.json
ZIEL = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'daten', 'charts-1960er-1970er.json')
L = json.load(open('lieder_verkn.json')); F = json.load(open('fakten.json'))
A = json.load(open('alb_fakten.json')) if os.path.exists('alb_fakten.json') else {}
HAND = json.load(open('hand.json')) if os.path.exists('hand.json') else {}
DISK = json.load(open('disko.json')) if os.path.exists('disko.json') else {}
MONAT = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember']
def jahr(s):
    m = re.search(r'\b(19[4-9]\d)\b', str(s or '')); return int(m.group(1)) if m else None
def de_liste_url(y): return 'https://de.wikipedia.org/wiki/' + urllib.parse.quote(f'Liste_der_Nummer-eins-Hits_in_Deutschland_({y})')
def bb_url(y): return 'https://en.wikipedia.org/wiki/' + urllib.parse.quote(f'Billboard_Year-End_Hot_100_singles_of_{y}')
UN1 = json.load(open('us_nr1.json')) if os.path.exists('us_nr1.json') else []
USH = json.load(open('us_peak_hand.json')) if os.path.exists('us_peak_hand.json') else {}
def nr1_url(y): return 'https://en.wikipedia.org/wiki/' + urllib.parse.quote(f'List_of_Billboard_Hot_100_number_ones_of_{y}')
def _tn(s, kurz=False):
    if kurz: s = re.split(r'\s*[\(–—-]\s*', s)[0]
    s = unicodedata.normalize('NFKD', s.replace('’', "'")).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', '', s)
def _wn(s):
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode().lower()
    return {w for w in re.findall(r'[a-z0-9]+', s) if w not in ('the', 'and', 'his', 'her', 'orchestra', 'with', 'feat', 'band')}
def us_nr1(titel, interpret, jahr_, ohne_interpret_ok):
    # Hot-100-Nummer-1 laut en.wikipedia-Liste: Titel gleich, Jahr ±1, Interpret mit gemeinsamem Namenswort
    for kurz in (False, True):
        tr = [o for o in UN1 if abs(o['jahr'] - jahr_) <= 1 and _tn(o['titel'], kurz) == _tn(titel, kurz) and _tn(titel, kurz)
              and ((o['interpret'] and _wn(o['interpret']) & _wn(interpret)) or (not o['interpret'] and ohne_interpret_ok))]
        if tr: return sum(o['wochen_im_jahr'] for o in tr), sorted({o['jahr'] for o in tr})
    return None, []
def am(term): return 'https://music.apple.com/de/search?term=' + urllib.parse.quote(re.sub(r'\s+', ' ', term).strip())
def yt(term): return 'https://www.youtube.com/results?search_query=' + urllib.parse.quote(re.sub(r'\s+', ' ', term).strip())
def sauber_interpret(i):
    return re.sub(r'\s+', ' ', i).strip()
def such_interpret(i):
    i = re.sub(r'\(.*?\)', '', i); i = i.replace(' starring ', ' ').replace(' feat. ', ' ')
    return re.sub(r'\s+', ' ', i).strip()
def such_titel(t):
    t = re.sub(r'\s*\(.*?\)\s*', ' ', t) if len(re.sub(r'\(.*?\)', '', t).strip()) > 3 else t
    return re.sub(r'\s+', ' ', t).strip()
def album_info(f):
    # bevorzugt en-Album, dann de-Album
    for quelle, box in [('en', f.get('en_box')), ('de', f.get('de_box'))]:
        if not box or not box.get('passt'): continue
        lk = box.get('album_link'); titel = box.get('album') or ''
        if titel in ('–', '-', 'none', 'None', 'Non-album single', 'non-album single'): titel = ''
        a = A.get(f'{quelle}:{lk}') if lk else None
        if a or titel:
            return dict(titel=(a['titel'] if a else titel).strip(), datum=a['datum'] if a else None, jahr=(a['datum'][0] if a and a['datum'] else None), typ=(a['typ'] if a else ''),
                        label=a['label'] if a else '', url=a['url'] if a else None, quelle=quelle)
    return None
def ist_compilation(typ, titel):
    s = (typ + ' ' + titel).lower()
    return any(x in s for x in ['compilation', 'greatest hits', 'best of', 'kompilation', 'hits of', 'golden hits', 'the very best', 'collection'])
def kurzlabel(s):
    s = re.sub(r'\s*[/|]\s*', ', ', s or '').strip(' ,*')
    return s[:120] or None
out = []
stats = {'geprueft': 0, 'aus_wissen': 0}
for l in L:
    k = str(l['nr']); f = F.get(k, {}); h = HAND.get(k, {})
    titel = h.get('titel', l['titel']); interpret = sauber_interpret(h.get('interpret', l['interpret']))
    en = f.get('en_box') if f.get('en_box') and f['en_box'].get('passt') else None
    de = f.get('de_box') if f.get('de_box') and f['de_box'].get('passt') else None
    if de and not de.get('interpret'):
        # Infobox ohne Interpret: nur nehmen, wenn das Jahr zum Chartjahr passt (sonst beschreibt sie eine ältere Fassung)
        jd = jahr(de.get('veröffentlichung'))
        if not jd or abs(jd - l['jahr_chart']) > 1: de = None
    quellen = []
    # ---- Chart
    weitere = []
    if l['de_nr1']:
        n = l['de_nr1']; erst = n['erst']; liste = 'Media Control' if erst >= '1977-09-01' else 'Musikmarkt'
        chart = dict(land='DE', platz=1, wochen=n['wochen'], liste=liste, erstmals_platz_1=erst)
        chart['wochen_bedeutung'] = 'Wochen auf Platz 1'
        if erst < '1971-01-01':
            chart['hinweis'] = 'Musikmarkt-Charts erschienen bis 1964 monatlich, 1965–1970 halbmonatlich; Wochenzahl aus dem Zeitraum umgerechnet.'
        quellen.append(de_liste_url(int(erst[:4]) if erst >= '1960' else 1960))
        if int(erst[:4]) < 1960: quellen.append(de_liste_url(1959))
    elif l['de_jahr']:
        j = l['de_jahr'][0]; dc = (f.get('de_charts') or {}) if de else {}
        dk0 = DISK.get(k, {})
        pl = dc.get('platz') or (f.get('en_charts') or {}).get('DE') or dk0.get('de_platz')
        if not dc and dk0.get('de_dauer'): dc = {'dauer': dk0['de_dauer']}
        wo = int(dc['dauer']) if dc.get('dauer') and re.fullmatch(r'\d+', dc['dauer']) else None
        chart = dict(land='DE', platz=pl, wochen=wo, liste='Jahreshitparade (Musikmarkt' + (', ab Sept. 1977 Media Control' if j['jahr'] >= 1977 else '') + ')', jahresplatz=j['platz'], jahr=j['jahr'])
        if wo: chart['wochen_bedeutung'] = 'Wochen in der Hitparade'
        if dc.get('dauer') and not wo: chart['dauer'] = dc['dauer'].replace('Mt.', 'Monate')
        if not pl: chart['hinweis'] = 'Höchstplatz nicht belegt – sicher ist der Platz in der Jahreshitparade.'
        quellen.append(de_liste_url(j['jahr']))
    elif l.get('quelle_liste') == 'ergaenzung':
        ch = l.get('chart_hand'); dc = (f.get('de_charts') or {}) if de else {}; ec = f.get('en_charts') or {}
        if ch:
            chart = dict(land=ch['land'], platz=ch['platz'], wochen=ch.get('wochen'), liste='Wikipedia-Artikel (Fließtext)', beleg=ch['beleg'])
            if ch.get('hinweis'): chart['hinweis'] = ch['hinweis']
        elif dc.get('platz') or ec.get('DE'):
            pl = dc.get('platz') or ec.get('DE')
            wo = int(dc['dauer']) if dc.get('dauer') and re.fullmatch(r'\d+', dc['dauer']) else None
            chart = dict(land='DE', platz=pl, wochen=wo, liste='Offizielle deutsche Charts (Höchstplatz laut Wikipedia)')
        else:
            chart = dict(land='US', platz=ec.get('US'), wochen=None, liste='Billboard Hot 100 (Höchstplatz laut Wikipedia)')
        if chart.get('wochen'): chart['wochen_bedeutung'] = 'Wochen in der Hitparade' if chart['land'] == 'DE' else 'Wochen in den Hot 100'
        if chart['land'] == 'DE' and ec.get('US'): weitere.append(dict(land='US', platz=ec['US']))
    else:
        u = l['us_jahr']; dcu = f.get('de_charts_us') or {}
        pl = (f.get('en_charts') or {}).get('US') or dcu.get('platz')
        wo = int(dcu['dauer']) if dcu.get('dauer') and re.fullmatch(r'\d+', dcu['dauer']) else None
        w1, j1 = us_nr1(l['titel'], l['interpret'], u['jahr'], True)
        if w1 and pl not in (None, 1): w1 = None  # Widerspruch zur Charttabelle -> nicht übernehmen
        if w1: pl = 1
        uh = USH.get(f"h{l['jahr_chart']}-{l['nr']:03d}") if not pl else None
        if uh:
            pl = uh['platz']; wo = wo or uh.get('wochen')
        chart = dict(land='US', platz=pl, wochen=wo, liste='Billboard Hot 100 (Jahresliste)', jahresplatz=u['platz'], jahr=u['jahr'])
        if wo: chart['wochen_bedeutung'] = 'Wochen in den Hot 100'
        if w1: chart['wochen_platz_1'] = w1
        if not pl: chart['hinweis'] = 'Höchstplatz nicht belegt – sicher ist der Platz in der Billboard-Jahresliste.'
        quellen.append(bb_url(u['jahr']))
        for y in j1: quellen.append(nr1_url(y))
        p1 = (f.get('de_charts') or {}).get('platz') if de else None; p2 = (f.get('en_charts') or {}).get('DE')
        de_pl = p1 if (p1 and (not p2 or p1 == p2)) else (p2 if (p2 and not p1) else None)
        if de_pl: weitere.append(dict(land='DE', platz=de_pl))
    if l['de_nr1'] and l['de_jahr']: weitere.append(dict(land='DE', liste='Jahreshitparade', jahr=l['de_jahr'][0]['jahr'], jahresplatz=l['de_jahr'][0]['platz']))
    if l['de_nr1'] or l['de_jahr']:
        if l['us_jahr']: weitere.append(dict(land='US', liste='Billboard Hot 100 (Jahresliste)', jahr=l['us_jahr']['jahr'], jahresplatz=l['us_jahr']['platz'])); quellen.append(bb_url(l['us_jahr']['jahr']))
        us_pl = (f.get('en_charts') or {}).get('US') or (f.get('de_charts_us') or {}).get('platz')
        w1, j1 = us_nr1(l['titel'], l['interpret'], l['jahr_chart'], False)
        if w1 and us_pl not in (None, 1): w1 = None
        if w1:
            weitere.append(dict(land='US', platz=1, wochen_platz_1=w1))
            for y in j1: quellen.append(nr1_url(y))
        elif us_pl and not l['us_jahr']: weitere.append(dict(land='US', platz=us_pl))
        elif us_pl and l['us_jahr']: weitere[-1]['platz'] = us_pl
    if l['de_nr1'] and l['de_jahr'] and de_liste_url(l['de_jahr'][0]['jahr']) not in quellen: quellen.append(de_liste_url(l['de_jahr'][0]['jahr']))
    # ---- Veröffentlichung
    def single_datum(s):
        # "13. Mai 1977 (Album) / 12. Juni 1977 (Single)" -> nur die Nicht-Album-Teile zählen für das Single-Datum
        teile = [x for x in re.split(r'\s*/\s*|<br\s*/?>|\s\*', s or '') if x.strip()]
        ohne = [x for x in teile if not re.search(r'(?i)album|LP\b', x)]
        ds = [d for d in (datum(x) for x in (ohne if ohne and len(ohne) < len(teile) else [s])) if d]
        return min(ds, key=lambda x: (x[0], x[1] or 13, x[2] or 32)) if ds else None
    kand_d = [x for x in [single_datum(en['released']) if en and en.get('released') else None, single_datum(de['veröffentlichung']) if de and de.get('veröffentlichung') else None] if x]
    s_datum = min(kand_d, key=lambda x: (x[0], x[1] or 13, x[2] or 32)) if kand_d else None
    konflikt = None
    if s_datum and s_datum[0] > l['jahr_chart']:
        konflikt = s_datum[0]; s_datum = None
    s_label = kurzlabel(en.get('label')) if en and en.get('label') else (kurzlabel(de.get('label')) if de and de.get('label') else (f.get('de_label_text') if de else None))
    alb = album_info(f)
    if alb and ist_compilation(alb['typ'], alb['titel']): alb_comp = alb; alb = None
    else: alb_comp = None
    typ = (en.get('type') or '').lower() if en else ''
    reihenfolge_unsicher = False
    geprueft = bool(s_datum or (alb and alb.get('jahr')))
    _ad = tuple(x or 0 for x in alb['datum']) if alb and alb.get('datum') else None; _sd = tuple(x or 0 for x in s_datum) if s_datum else None
    # Album nur dann "vorher", wenn es sicher früher ist: früheres Jahr oder beide Monate bekannt (Monat 0 = unbekannt zählt nicht als früher)
    _sicher_vor = bool(_ad and _sd and _ad <= _sd and (_ad[0] < _sd[0] or _ad == _sd or (_ad[1] and _sd[1])))
    if alb and alb.get('datum') and alb['datum'][0] <= l['jahr_chart'] and ((typ == 'song' and (not s_datum or _ad <= _sd)) or (typ == '' and (not s_datum or _sicher_vor)) or (s_datum and tuple(x or 0 for x in alb['datum']) < tuple(x or 0 for x in s_datum) and (alb['datum'][1] and s_datum[1]))):
        ev = dict(art='Album', titel=alb['titel'], jahr=alb['jahr'], label=kurzlabel(alb['label']) or s_label)
        if typ in ('song', '') and (not s_datum or tuple(x or 0 for x in alb['datum']) == tuple(x or 0 for x in s_datum)):
            ev['hinweis'] = 'Zuerst als Albumtitel erschienen; eine Single gab es erst später bzw. nur in einzelnen Ländern.'
        elif s_datum: ev['hinweis'] = f'Das Album erschien vor der Single ({s_datum[0]}' + (f'-{s_datum[1]:02d}' if s_datum[1] else '') + ').'
    elif s_datum:
        ev = dict(art='EP' if (en and 'ep' in (en.get('format') or '').lower().split()) else 'Single', titel=titel, jahr=s_datum[0], label=s_label)
        if s_datum and s_datum[1]: ev['datum'] = f'{s_datum[0]}-{s_datum[1]:02d}' + (f'-{s_datum[2]:02d}' if s_datum[2] else '')
        if en and en.get('b-side'): ev['b_seite'] = en['b-side'][:80]
        if alb and alb.get('datum') and s_datum and alb['datum'][0] == s_datum[0] and not (alb['datum'][1] and s_datum[1]):
            ev['hinweis'] = 'Single und Album im selben Jahr – Reihenfolge laut Quellen nicht eindeutig.'; reihenfolge_unsicher = True
    elif k in DISK:
        dk = DISK[k]; ev = dict(art='Single', titel=titel, jahr=dk.get('jahr'), label=dk.get('label') or s_label); geprueft = bool(dk.get('jahr'))
        if dk.get('monat'): ev['datum'] = f'{dk["jahr"]}-{dk["monat"]:02d}'
        ev['hinweis'] = 'Erscheinungsdatum aus der Wikipedia-Diskografie' + (' (Erstveröffentlichung laut Anmerkung).' if dk.get('erst_text') else '.') + ('' if ev['label'] else ' Label dort nicht angegeben.')
        if dk.get('url'): quellen.append(dk['url'])
        if dk.get('album') and not alb and not ist_compilation('', dk['album']) and not re.search(r'(?i)version 20|singles album|biggest hits|featuring', dk['album']):
            alb = dict(titel=dk['album'], jahr=dk.get('album_jahr'), datum=None, typ='', label='', url=None)
    else:
        cj = (f.get('de_box') or {}).get('cover_jahr')
        ev = dict(art='Single', titel=titel, jahr=cj or l['jahr_chart'], label=None)
        ev['hinweis'] = 'Erscheinungsjahr aus der Coverversions-Liste des Wikipedia-Artikels.' if cj else 'Erscheinungsjahr aus dem Chartjahr abgeleitet; Label nicht belegt.'
        if konflikt and not cj:
            ev['hinweis'] = f'Wikipedia nennt {konflikt} – das ist vermutlich eine spätere (z. B. US-)Ausgabe; weil das Lied {l["jahr_chart"]} schon in der deutschen Hitparade war, erschien es spätestens {l["jahr_chart"]}.'
        geprueft = bool(cj)
    if h.get('erstveroeffentlichung'): ev = h['erstveroeffentlichung']; geprueft = h.get('geprueft', geprueft)
    original_album = dict(titel=alb['titel'], jahr=alb['jahr']) if alb and alb.get('titel') else None
    if original_album and alb.get('typ'): original_album['typ'] = alb['typ']
    if h.get('original_album', 'x') != 'x': original_album = h['original_album']
    # ---- Kaufen
    si, st = such_interpret(interpret), such_titel(titel)
    if si.lower() == st.lower(): si = ''
    hinw_shop = 'Suchlink – ob die Originalausgabe digital angeboten wird, wurde nicht geprüft (Shop-Schnittstelle in der Recherche gesperrt).'
    kaufen = []
    if ev['art'] == 'Album':
        kaufen.append(dict(shop='iTunes/Apple Music', art='original', link=am(f'{si} {ev["titel"]}'), hinweis=f'Erstveröffentlichung: Album „{ev["titel"]}“ ({ev["jahr"]}). Im Suchergebnis dieses Album wählen, nicht „Best of“/„Greatest Hits“. ' + hinw_shop))
        kaufen.append(dict(shop='iTunes/Apple Music', art='naechstes_original', link=am(f'{si} {st}'), hinweis='Einzeltitel bzw. Single-Fassung, falls das Album nicht erhältlich ist.'))
    else:
        if original_album:
            kaufen.append(dict(shop='iTunes/Apple Music', art='original', link=am(f'{si} {st}'), hinweis=f'Erstveröffentlichung als {ev["art"]} ({ev["jahr"]}). Liegt die Original-Single digital nicht vor, ist das Album der nächste Original-Weg. ' + hinw_shop))
            kaufen.append(dict(shop='iTunes/Apple Music', art='naechstes_original', link=am(f'{si} {original_album["titel"]}'), hinweis=f'Ursprüngliches Album „{original_album["titel"]}“' + (f' ({original_album["jahr"]})' if original_album.get('jahr') else '') + '.' + (' ' + original_album['hinweis'] if original_album.get('hinweis') else '')))
        else:
            kaufen.append(dict(shop='iTunes/Apple Music', art='original', link=am(f'{si} {st}'), hinweis=f'Erschien als {ev["art"]} ({ev["jahr"]}); ein reguläres Album mit dem Lied ist nicht belegt. Digital oft nur auf späteren Sammlungen – dann ist das eine Compilation (Notlösung), möglichst eine Ausgabe des Interpreten selbst wählen. ' + hinw_shop))
    if alb_comp:
        kaufen.append(dict(shop='iTunes/Apple Music', art='compilation', link=am(f'{si} {alb_comp["titel"]}'), hinweis=f'„{alb_comp["titel"]}“ ist eine Sammlung – nur als letzter Ausweg.'))
    for x in h.get('kaufen_extra', []):
        kaufen.append(dict(shop='iTunes/Apple Music', art=x['art'], link=am(x['term']), hinweis=x['hinweis']))
    kaufen.sort(key=lambda x: ['original', 'naechstes_original', 'compilation'].index(x['art']))
    # ---- Video
    if f.get('video'):
        video = dict(offiziell_url='https://www.youtube.com/watch?v=' + f['video'], hinweis='Als offizielles Video/Promofilm im englischen Wikipedia-Artikel verlinkt.')
    else:
        dek = int(str(ev.get('jahr') or l['jahr_chart'])[:4]) if (ev.get('jahr') or l['jahr_chart']) else 1970
        video = dict(suchlink=yt(f'{si} {st}'), hinweis=('Für die 60er gibt es selten offizielle Videos; oft Fernsehauftritte. ' if dek < 1970 else '') + 'Suchlink – Kanal des Künstlers oder der Plattenfirma bevorzugen.')
    # ---- Hintergrund (eigene Worte aus belegten Fakten)
    satz = []
    vorl = None
    for b in ('de_box', 'en_box'):
        bx = f.get(b)
        if bx and not bx.get('passt') and bx.get('vorlage'):
            v = bx['vorlage']; vi = v.get('interpret') or v.get('artist'); vt = v.get('titel') or v.get('name')
            if vi and vt: vorl = dict(titel=vt, interpret=vi, jahr=jahr(v.get('veröffentlichung') or v.get('released'))); break
    if h.get('vorlage', 'x') != 'x': vorl = h['vorlage']
    if vorl:
        satz.append(f'Coverversion: Das Lied stammt ursprünglich von {vorl["interpret"]} („{vorl["titel"]}“' + (f', {vorl["jahr"]}' if vorl.get('jahr') else '') + f'); bekannt gemacht hat es hier {interpret}.')
    if l['de_nr1']:
        n = l['de_nr1']; d0 = n['erst']; mon = MONAT[int(d0[5:7]) - 1]
        satz.append(f'Ab {mon} {d0[:4]} Nummer 1 in Deutschland, insgesamt etwa {n["wochen"]} Wochen an der Spitze.' if d0 < '1971' else f'Ab {mon} {d0[:4]} Nummer 1 in Deutschland, insgesamt {n["wochen"]} Woche{"n" if n["wochen"] != 1 else ""} an der Spitze.')
        if l['weitere_fassungen']:
            satz.append('Die damalige Hitparade wertete mehrere Aufnahmen gemeinsam; neben dieser Fassung zählten auch ' + ', '.join(x.strip() for w in l['weitere_fassungen'] for x in w.split(' // ')) + '.')
    elif l['de_jahr']:
        j = l['de_jahr'][0]; satz.append(f'Platz {j["platz"]} der deutschen Jahreshitparade {j["jahr"]}' + (f', Höchstplatz {chart["platz"]}.' if chart.get('platz') else '.'))
    elif l.get('quelle_liste') == 'ergaenzung':
        wort = 'Disco-Klassiker' if l['ergaenzung'] == 'Disco' else 'Schlager-Klassiker'
        if chart.get('platz'):
            satz.append(f'{wort}, der in keiner der Listen oben steht: ' + ('in Deutschland' if chart['land'] == 'DE' else 'in den USA') + f' bis Platz {chart["platz"]}' + (f' ({chart["wochen"]} Wochen in der Hitparade)' if chart.get('wochen') and chart['land'] == 'DE' else '') + '.')
        else:
            satz.append(f'{wort}, der in keiner der Listen oben steht; ein offizieller Chartplatz ist im Wikipedia-Artikel nicht genannt.')
        upl = next((w['platz'] for w in weitere if w['land'] == 'US' and w.get('platz')), None)
        if upl: satz.append(f'In den USA erreichte es Platz {upl} der Hot 100.')
    else:
        u = l['us_jahr']; satz.append(f'Platz {u["platz"]} der US-Jahresbestenliste {u["jahr"]}' + (f' (Höchstplatz {chart["platz"]} der Hot 100)' if chart.get('platz') else '') + '.')
        dpl = next((w['platz'] for w in weitere if w['land'] == 'DE' and w.get('platz')), None)
        if dpl: satz.append(f'In Deutschland erreichte es Platz {dpl}.')
    if ev['art'] == 'Album' and len(satz) < 3: satz.append(f'Zuerst erschien es auf dem Album „{ev["titel"]}“ ({ev["jahr"]}).')
    elif original_album and 'soundtrack' in (original_album.get('typ') or '').lower() and len(satz) < 3:
        satz.append(f'Teil des Soundtracks „{original_album["titel"]}“.')
    if h.get('hintergrund_zusatz'): satz.insert(1, h['hintergrund_zusatz'])
    # Autoren (aus Infobox bzw. Nummer-eins-Liste)
    autor = ''
    if en and en.get('writer'): autor = en['writer']
    elif de and (de.get('autor') or de.get('musik')): autor = de.get('autor') or ' / '.join(x for x in [de.get('musik'), de.get('text')] if x)
    elif l.get('autor'): autor = l['autor']
    autor = re.sub(r'\s*/\s*', ', ', autor).strip(' ,')
    m_mt = re.match(r'Musik:\s*(.+?);\s*(?:deutscher\s+)?Text:\s*(.+)$', autor)
    if m_mt: autor = f'{m_mt.group(1)} (Musik), {m_mt.group(2)} (Text)'
    autor = re.sub(r'^(Musik|Text):\s*', '', autor)
    if autor.lower().startswith('traditional'): autor = ''
    # englische Reste aus der en-Infobox eindeutschen
    if '(A-side)' in autor: autor = autor.split('(A-side)')[0]
    autor = re.sub(r'\s*\|\s*', ', ', autor).strip(' ,')
    autor = autor.lstrip('* ').strip()
    for a, b in [('(English lyrics)', '(englischer Text)'), ('(music)', '(Musik)'), ('(lyrics)', '(Text)'), ('(words)', '(Text)'), ('(arrangement)', '(Bearbeitung)'), ('(as ', '(als ')]:
        autor = autor.replace(a, b)
    autor = re.sub(r'\s+and\s+', ' und ', autor)
    if autor and len(autor) < 110 and len(satz) < 3 and not vorl:
        satz.append(f'Geschrieben von {autor}.')
    if h.get('hintergrund'): satz = [h['hintergrund']]
    hintergrund = ' '.join(satz[:3])
    # ---- Quellen
    for u in [f.get('de_url'), f.get('en_url'), (alb or {}).get('url')]:
        if u and u not in quellen: quellen.append(u)
    quellen += [q for q in h.get('quellen', []) if q not in quellen]
    sicher = 'geprüft' if geprueft and (f.get('de_url') or f.get('en_url') or k in DISK or h.get('geprueft')) else 'aus_wissen'
    stats['geprueft' if sicher == 'geprüft' else 'aus_wissen'] += 1
    e = dict(id=f'h{l["jahr_chart"]}-{l["nr"]:03d}', titel=titel, interpret=interpret, jahr=l['jahr_chart'], chart=chart)
    if weitere: e['weitere_charts'] = weitere
    if l['weitere_fassungen']: e['weitere_fassungen_in_der_hitparade'] = [x.strip() for w in l['weitere_fassungen'] for x in w.split(' // ')]
    if vorl: e['vorlage'] = vorl
    e.update(erstveroeffentlichung=ev, original_album=original_album, kaufen=kaufen, video=video, hintergrund=hintergrund, quellen=quellen, sicherheit=sicher)
    e['auswahl'] = 'DE Nr. 1' if l['de_nr1'] else ('DE Jahres-Top-10' if l['de_jahr'] else ('US Jahres-Top-10' if l.get('us_jahr') else 'Ergänzung ' + l['ergaenzung']))
    out.append(e)
out.sort(key=lambda e: (e['jahr'], e['chart'].get('erstmals_platz_1') or '9', e['chart'].get('jahresplatz') or 99))
doc = dict(bereich='Chart-Hits 1960–1979: alle deutschen Nummer-eins-Singles (Musikmarkt, ab Sept. 1977 Media Control), die übrigen Titel der deutschen Jahreshitparade (Top 10) und die Top 10 der US-Jahresliste (Billboard Hot 100) je Jahr – mit Schlager-Klassikern und Disco; dazu eine kleine Ergänzung bekannter Disco- und Schlager-Klassiker ohne Platz in diesen Listen.',
           stand='Nov 2026',
           hinweise=['Auswahl: Feld „auswahl“ sagt, warum ein Lied drin ist. „interpret“ ist die Fassung, die das Lied in der jeweiligen Liste bekannt gemacht hat; die Ur-Fassung steht bei Coverversionen unter „vorlage“.',
                     'Kauf-Links sind Suchlinks: Die Shop-Schnittstelle war in der Recherche gesperrt, darum ist nicht geprüft, ob die Originalausgabe digital erhältlich ist. Reihenfolge: Original-Single bzw. Original-Album, dann nächstes Original, Sammlungen nur als letzter Ausweg (art = compilation).',
                     'sicherheit „geprüft“: Erscheinungsjahr/-art aus Wikipedia (Infobox des Lied- bzw. Albumartikels oder Diskografie). „aus_wissen“: kein passender Artikel – Jahr aus dem Chartjahr abgeleitet, Label meist offen.',
                     'Chartwochen der 60er sind aus Monats-/Halbmonatslisten umgerechnet und daher Näherungswerte.',
                     'Keine Songtexte; Hintergrundtexte sind eigene Zusammenfassungen belegter Fakten.',
                     'Feld chart.wochen: siehe chart.wochen_bedeutung („Wochen auf Platz 1“ bei deutschen Nummer-eins-Hits, sonst Wochen in der Hitparade). Bei US-Nummer-eins-Hits steht die Zahl der Wochen an der Spitze zusätzlich in chart.wochen_platz_1 (aus den Wikipedia-Listen der Hot-100-Nummer-eins-Hits).',
                     'auswahl „Ergänzung Disco/Schlager“: bekannte Klassiker, die weder Nummer 1 noch in einer Jahres-Top-10 waren; Chartplatz laut Wikipedia-Artikel.'],
           zahlen=dict(lieder=len(out), **stats), lieder=out)
import html as _html
def putz(x):
    if isinstance(x, str): return re.sub(r'[ \u00a0]+', ' ', _html.unescape(x.replace('&nbsp;', ' '))).strip()
    if isinstance(x, list): return [putz(y) for y in x]
    if isinstance(x, dict): return {k: (putz(v) if k not in ('link', 'suchlink', 'offiziell_url', 'quellen') else v) for k, v in x.items()}
    return x
doc['lieder'] = [putz(e) for e in doc['lieder']]
json.dump(doc, open(ZIEL, 'w'), ensure_ascii=False, indent=1)
print('geschrieben', ZIEL, len(out), stats)
