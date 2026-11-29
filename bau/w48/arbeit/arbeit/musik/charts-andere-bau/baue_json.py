import json, re, sys, os, glob, urllib.parse, collections
os.chdir(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, '.')
from infobox import finde_vorlage, felder, klar
from fakten import alle_daten, alb_info
from hand import H
ZIEL = '../daten/charts-andere.json'
MONATE = ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember']
def lade(m):
    r = {}
    for p in sorted(glob.glob(m)): r.update(json.load(open(p)))
    return r
EN = lade('art/en*.json'); DE = lade('art/de*.json')
tab = json.load(open('tabelle.json'))
TX = {}
for fn in sorted(glob.glob('texte/hg_[A-Z].txt')):
    for z in open(fn, encoding='utf-8'):
        if '|' in z:
            k, v = z.rstrip('\n').split('|', 1); TX[k.strip().replace('’', "'")] = v.strip()
def text_fuer(r):
    t = r['titel'].replace('’', "'")
    return TX.get(f"{t}@{r['jahr']}") or TX.get(t)
def such(term):
    term = term.replace('’', "'").replace('…', ' ').replace('‘', "'")
    return 'https://music.apple.com/de/search?term=' + urllib.parse.quote(re.sub(r'\s+', ' ', term).strip())
def yt(term):
    term = term.replace('’', "'").replace('…', ' ')
    return 'https://www.youtube.com/results?search_query=' + urllib.parse.quote_plus(re.sub(r'\s+', ' ', term).strip())
def haupt_t(t): return re.sub(r'\s*\((?:[^()]*Remix|[^()]*Mix|Laxed[^()]*|\d{4})\)', '', t).strip()
def haupt_i(i):
    i = re.split(r' feat\. | featuring | presents | vs\. ', i)[0]
    return re.sub(r'\s*\(.*?\)', '', i).strip()
def label_klar(s):
    if not s: return None
    s = s.replace('*', ' ').replace('|', ' / ')
    teile = [t.strip(' ,') for t in re.split(r' / |,', s) if t.strip(' ,')]
    teile = [t for t in teile if not re.fullmatch(r'\(.*\)', t)]
    return ' / '.join(dict.fromkeys(teile[:3])) or None
def album_klar(s):
    if not s or s.strip() in ('–', '-', '—'): return None
    return s.strip()
def album_jahr(r, lang_links):
    for lang, link in lang_links:
        if not link: continue
        a = (EN if lang == 'en' else DE).get(link)
        if not a or a.get('fehlt') or not a.get('wikitext'): continue
        i = alb_info(a['wikitext'], lang)
        j, d = alle_daten(i.get('released'))
        if j: return j, a.get('url'), d
        if lang == 'de' and a.get('ll'):
            b = EN.get(a['ll'])
            if b and b.get('wikitext'):
                j, d = alle_daten(alb_info(b['wikitext'], 'en').get('released'))
                if j: return j, b.get('url'), d
    return None, None, None
def de_liste_url(j): return 'https://de.wikipedia.org/wiki/' + urllib.parse.quote(f'Liste der Nummer-eins-Hits in Deutschland ({j})'.replace(' ', '_'))
def bb_url(j):
    if j == 2026: return 'https://en.wikipedia.org/wiki/List_of_Billboard_Hot_100_number_ones_of_2026'
    return 'https://en.wikipedia.org/wiki/' + urllib.parse.quote(f'Billboard Year-End Hot 100 singles of {j}'.replace(' ', '_'))
def monat(d): return f"{MONATE[int(d[5:7])-1]} {d[:4]}"
pruef = []; lieder = []; album_zuerst = []
for r in tab:
    n = r['nr']; h = H.get(n, {})
    if h: assert h['t'] == r['titel'], (n, h['t'], r['titel'])
    hat_artikel = bool(r['de_lied'] or r['en_lied'])
    # --- Chart ---
    weitere = []
    if r['liste'] == 'DE':
        laeufe = r.get('laeufe') or []
        chart = dict(land='DE', platz=1, wochen=r.get('wochen_nr1'), wochen_art='Wochen auf Platz 1',
                     liste='Offizielle Deutsche Charts (Media Control, ab 2014 GfK Entertainment)', erstmals_platz_1=r['erst_nr1'])
        jahre = sorted({int(l[0][:4]) for l in laeufe} | {int(l[1][:4]) for l in laeufe if int(l[1][:4]) - int(l[0][:4]) == 0})
        if len({int(l[0][:4]) for l in laeufe}) > 1:
            chart['hinweis'] = 'Mehrmals an der Spitze, zuerst ' + monat(r['erst_nr1']) + '; Wochenzahl über alle Läufe bis Ende November 2026: ' + ', '.join(f"{l[0]} bis {l[1]}" for l in laeufe) + '.'
        dc = r.get('de_charts')
        if dc and dc.get('platz') == 1 and dc.get('wochen'): chart['chartwochen_gesamt'] = dc['wochen']
        if r.get('nr1_anzahl_jahr', 0) > 10:
            auswahl = f"DE Nr. 1 (eines von {r['nr1_anzahl_jahr']} Nummer-eins-Liedern {r['jahr']}; Auswahl: die 10 mit den meisten Wochen auf Platz 1" + (', von Hand nach Bekanntheit getauscht' if r.get('handtausch') else '') + ')'
        else: auswahl = 'DE Nr. 1'
        if r['titel'] in ('All I Want for Christmas Is You', 'Last Christmas'): auswahl += ' – Weihnachtsklassiker, der erst im Streaming-Zeitalter Platz 1 erreichte'
    else:
        if r['jahr'] == 2026:
            chart = dict(land='US', platz=1, wochen=r.get('us_wochen_nr1'), wochen_art='Wochen auf Platz 1 (Stand Ende November 2026)', liste='Billboard Hot 100',
                         hinweis='Die US-Jahresliste 2026 ist noch nicht erschienen; Auswahl nach Wochen auf Platz 1.')
            auswahl = f"International: US-Nummer-1 2026 ({r.get('us_wochen_nr1')} Wochen)"
        else:
            chart = dict(land='US', platz=r.get('us_peak'), wochen=None, liste='Billboard Hot 100 (Jahresliste)', jahresplatz=r.get('us_jahresplatz'), jahr=r['jahr'])
            if not chart['platz']: chart['hinweis'] = 'Höchstplatz nicht ausgelesen – sicher ist der Platz in der Jahresliste.'
            auswahl = f"International: US-Jahresliste {r['jahr']} Platz {r.get('us_jahresplatz')}"
        if r.get('de_nr1_auch'):
            weitere.append(dict(land='DE', platz=1, wochen=r['de_nr1_auch']['wochen_nr1'], wochen_art='Wochen auf Platz 1', erstmals_platz_1=r['de_nr1_auch']['erst_nr1']))
        elif r.get('de_peak_en'):
            weitere.append(dict(land='DE', platz=r['de_peak_en'], quelle='Charttabelle im englischen Wikipedia-Artikel'))
    # --- Erstveröffentlichung ---
    typ = (r.get('en_type') or '').lower()
    art = h.get('art') or ('A' if typ in ('song', 'promotional single') and (r.get('en_album')) else 'S')
    alb_txt = h['album'] if 'album' in h else album_klar(r.get('en_album') or r.get('de_album'))
    if h.get('kein_album'): alb_txt = None
    ep_txt = album_klar(r.get('en_ep') or r.get('de_ep')) if not alb_txt and not h.get('kein_album') else None
    jahr_e = h['jahr'] if 'jahr' in h else r.get('rel_jahr')
    datum = h['datum'] if 'datum' in h else r.get('rel_datum')
    if 'jahr' in h and 'datum' not in h and datum and jahr_e and not datum.startswith(str(jahr_e)): datum = None
    label = h['label'] if 'label' in h else label_klar(r.get('en_label') or r.get('de_label'))
    erst_titel = h.get('erst') or (alb_txt if art == 'A' else (ep_txt if art == 'E' else r['titel']))
    if art == 'E' and h.get('erst'): erst_titel = h['erst']
    erst = dict(art={'S': 'Single', 'A': 'Album', 'E': 'EP'}[art], titel=erst_titel, jahr=jahr_e, label=label)
    if datum: erst['datum'] = datum
    ehinw = []
    if jahr_e is None:
        ehinw.append('Erscheinungsjahr nicht geprüft.')
    if not label: ehinw.append('Label nicht geprüft.')
    if ehinw: erst['hinweis'] = ' '.join(ehinw)
    # --- Album ---
    album = None
    if alb_txt:
        aj = h.get('album_jahr')
        aj2, aurl, adatum = album_jahr(r, [('en', r.get('en_alb')), ('de', r.get('de_alb'))]) if 'album' not in h else (None, None, None)
        album = dict(titel=alb_txt, jahr=aj or aj2)
        if adatum and len(adatum) == 10: album['datum'] = adatum
        # Album vor der Single erschienen -> Erstveroeffentlichung = Album
        if art == 'S' and 'art' not in h and adatum and datum and len(adatum) == 10 and len(datum) == 10 and adatum < datum:
            art = 'A'; erst_titel = alb_txt; einzel = (jahr_e, datum); jahr_e = aj2; erst.update(art='Album', titel=alb_txt, jahr=aj2, datum=adatum)
            erst['hinweis'] = (erst.get('hinweis', '') + f' Das Album erschien vor der Single (Single: {einzel[1]}).').strip()
            album_zuerst.append((n, r['titel'], adatum, datum))
        elif art == 'S' and 'art' not in h and aj2 and jahr_e and aj2 < jahr_e and not (adatum and len(adatum) == 10):
            art = 'A'; erst_titel = alb_txt; einzel = (jahr_e, datum); jahr_e = aj2; erst.update(art='Album', titel=alb_txt, jahr=aj2); erst.pop('datum', None)
            erst['hinweis'] = (erst.get('hinweis', '') + f' Das Album erschien vor der Single (Single: {einzel[0]}).').strip()
            album_zuerst.append((n, r['titel'], aj2, jahr_e))
        if not album['jahr']: album['hinweis'] = 'Erscheinungsjahr des Albums nicht geprüft.'
        if h.get('album_hinweis'): album['hinweis'] = (album.get('hinweis', '') + ' ' + h['album_hinweis'][0].upper() + h['album_hinweis'][1:] + '.').strip()
        if re.search(r'soundtrack|motion picture|original-soundtrack|fifa world cup', alb_txt, re.I):
            album['hinweis'] = (album.get('hinweis', '') + ' Filmsoundtrack/Begleitalbum, kein reguläres Studioalbum des Interpreten.').strip()
    elif ep_txt:
        album = dict(titel=ep_txt, jahr=None, art='EP', hinweis='EP, kein reguläres Album; Jahr nicht geprüft.')
    if r['liste'] == 'DE' and jahr_e and r['jahr'] - jahr_e > 2 and 'vorlage' not in h and n not in H:
        pruef.append((n, r['titel'], 'alt', jahr_e, r['jahr']))
    # --- Kaufen ---
    ip = haupt_i(r['interpret']); tt = haupt_t(r['titel'])
    kaufen = []
    if art == 'S':
        k = dict(shop='iTunes/Apple Music', art='original', link=such(f'{ip} {tt}'),
                 hinweis=f"Erstveröffentlichung: Single „{erst_titel}“" + (f" ({jahr_e})" if jahr_e else '') + '. Die Original-Single bzw. Original-Fassung wählen – keine Neuaufnahme, keinen späteren Remix, keine Live-Fassung.')
        kaufen.append(k)
        if album:
            at = re.sub(r' \(.*?\)$', '', album['titel'])
            kaufen.append(dict(shop='iTunes/Apple Music', art='naechstes_original', link=such(f"{ip} {at}"),
                               hinweis=f"{'Ursprüngliche EP' if album.get('art') == 'EP' else 'Ursprüngliches Album'} „{album['titel']}“" + (f" ({album['jahr']})" if album.get('jahr') else '') + ' – falls die Single digital fehlt. Die Ausgabe aus dem Erscheinungsjahr wählen, nicht Best-of oder Sampler.'))
    else:
        kaufen.append(dict(shop='iTunes/Apple Music', art='original', link=such(f"{ip} {erst_titel}"),
                           hinweis=f"Erstveröffentlichung: {erst['art']} „{erst_titel}“" + (f" ({jahr_e})" if jahr_e else '') + ' – das Lied erschien zuerst nicht als eigene Single. Die Ausgabe aus dem Erscheinungsjahr wählen.'))
        kaufen.append(dict(shop='iTunes/Apple Music', art='naechstes_original', link=such(f'{ip} {tt}'),
                           hinweis='Die spätere Single bzw. der Einzeltitel – dieselbe Aufnahme wählen, keinen Remix.'))
    kaufen.append(dict(shop='iTunes/Apple Music', art='compilation', link=such(f'{tt} {ip}'),
                       hinweis='Nur als letzter Ausweg: Sampler oder Compilation (z. B. Chart-Sampler). Dann auf die Original-Aufnahme achten (keine Neuaufnahme, kein Remix).'))
    if h.get('kauf'): kaufen[0]['hinweis'] += ' ' + h['kauf']
    kaufen[0]['hinweis'] += ' Hinweis: Suchlink – ob die Originalausgabe digital angeboten wird, konnte von hier aus nicht geprüft werden (Shop-Schnittstelle in der Recherche gesperrt).'
    # --- Video ---
    if r.get('video'):
        video = dict(offiziell_url=r['video'], suchlink=yt(f'{ip} {tt} official video'),
                     hinweis='Offizielles Musikvideo laut englischem Wikipedia-Artikel (Link von dort übernommen, Abruf von hier aus nicht prüfbar).')
    else:
        video = dict(suchlink=yt(f'{ip} {tt} official video'), hinweis='Suchlink – auf den offiziellen Kanal des Interpreten oder Labels achten.')
    # --- Hintergrund ---
    if r['liste'] == 'DE':
        w = r.get('wochen_nr1') or 0
        satz = f"Ab {monat(r['erst_nr1'])} {w} {'Woche' if w == 1 else 'Wochen'} auf Platz 1 in Deutschland."
    elif r['jahr'] == 2026:
        satz = f"2026 {r.get('us_wochen_nr1')} {'Woche' if r.get('us_wochen_nr1') == 1 else 'Wochen'} auf Platz 1 der US-Charts (Stand Ende November)."
    else:
        satz = f"Platz {r.get('us_jahresplatz')} der US-Jahresliste {r['jahr']}."
        if r.get('de_nr1_auch'): satz += ' In Deutschland ebenfalls Nummer 1.'
        elif r.get('de_peak_en'): satz += f" In Deutschland höchstens Platz {r['de_peak_en']}."
    tx = text_fuer(r)
    if not tx: pruef.append((n, r['titel'], 'KEIN TEXT'))
    hintergrund = (satz + ' ' + (tx or '')).strip()
    # --- Quellen ---
    q = []
    if r['liste'] == 'DE': q.append(de_liste_url(r['jahr']))
    else:
        q.append(bb_url(r['jahr']))
        if r.get('de_nr1_auch'): q.append(de_liste_url(int(r['de_nr1_auch']['erst_nr1'][:4])))
    for u in (r.get('de_url'), r.get('en_url')):
        if u: q.append(u)
    if album and 'album' not in h:
        _, aurl, _ = album_jahr(r, [('en', r.get('en_alb')), ('de', r.get('de_alb'))])
        if aurl: q.append(aurl)
    q = list(dict.fromkeys(q))
    if 'sicher' in h: sicher = 'geprüft' if (h['sicher'] == 'g' and hat_artikel) else 'aus_wissen'
    else: sicher = 'geprüft' if (hat_artikel and jahr_e) else 'aus_wissen'
    e = dict(id=f'n{r["jahr"]}-{n:03d}', titel=r['titel'], interpret=r['interpret'], jahr=r['jahr'], chart=chart)
    if weitere: e['weitere_charts'] = weitere
    e.update(erstveroeffentlichung=erst, original_album=album, kaufen=kaufen, video=video, hintergrund=hintergrund, quellen=q, sicherheit=sicher, auswahl=auswahl)
    if h.get('vorlage'):
        v = h['vorlage']; e['vorlage'] = dict(interpret=v[0], jahr=v[1], hinweis=v[2])
    lieder.append(e)
# --- 60er/70er ---
alt = json.load(open('teil6070.json'))
for e in alt:
    e.setdefault('original_album', None)
alle = alt + lieder
alle.sort(key=lambda e: (e['jahr'], 0 if e['auswahl'].startswith('DE') else 1, e['chart'].get('erstmals_platz_1') or '', e['chart'].get('jahresplatz') or 0))
z = collections.Counter(e['sicherheit'] for e in alle)
daten = dict(
    bereich='Chartsongs der 1960er, 1970er, 2000er, 2010er und 2020er (bis November 2026): je Jahr die deutschen Nummer-eins-Singles (bei mehr als 10 die 10 mit den meisten Wochen auf Platz 1, einzelne bekannte Klassiker von Hand getauscht) plus 5 international prägende Hits je Jahr (US-Jahresliste Billboard Hot 100; 2026: US-Nummer-1 nach Wochen).',
    stand='Nov 2026',
    hinweise=[
        'Original-Finder: zuerst die früheste Veröffentlichung des Interpreten, der das Lied bekannt gemacht hat (Single oder ursprüngliches Album), dann das nächstliegende Original, Sampler/Compilations nur als letzter Ausweg (kaufen.art = compilation).',
        '„interpret“ ist die Fassung, die in der Hitparade stand. Bei Coverversionen, Remixen und Samples steht die Ur-Fassung unter „vorlage“; der Kauf-Tipp zielt auf die Hit-Fassung.',
        'Kauf- und Videolinks: Der Shop und die Videoplattform waren von der Recherche-Umgebung aus nicht erreichbar. Kauf-Links sind deshalb Suchlinks; ob die Originalausgabe digital erhältlich ist, ist nicht geprüft. Offizielle Video-Links stammen aus den Wikipedia-Artikeln.',
        'chart.wochen bei DE-Einträgen = Wochen auf Platz 1 (Stand Ende November 2026). Bei Einträgen aus den 60ern sind Wochen aus Monats-/Halbmonatslisten umgerechnet (Näherung).',
        'sicherheit „geprüft“: Erscheinungsjahr/-art aus der Infobox des Wikipedia-Artikels zum Lied (de oder en) bzw. für die 60er/70er aus der dortigen Recherche. „aus_wissen“: kein passender Artikel oder Angaben von Hand aus Wissen ergänzt – bitte als unsicher behandeln.',
        'Einträge 1960–1979 übernommen aus charts-1960er-1970er.json (gleiche Struktur, eigene ids h…); neu recherchiert: 2000–2026 (ids n…).',
        'Keine Songtexte; Hintergrundtexte sind eigene Zusammenfassungen. Angaben zu 2025/2026 stammen aus sehr jungen Wikipedia-Einträgen und können sich noch ändern.'],
    zahlen=dict(lieder=len(alle), geprueft=z['geprüft'], aus_wissen=z['aus_wissen'],
                je_jahrzehnt={f'{k}er': v for k, v in sorted(collections.Counter(e['jahr'] // 10 * 10 for e in alle).items())}),
    lieder=alle)
json.dump(daten, open(ZIEL, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
json.dump(pruef + [('ALBUM_ZUERST',) + x for x in album_zuerst], open('pruef.json', 'w'), ensure_ascii=False, indent=0)
print('geschrieben', len(alle), dict(z), 'zu pruefen', len(pruef))
