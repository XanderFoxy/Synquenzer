import json, os, re
# s6_pruefe.py: Auffälligkeiten in steckbriefe_roh.json listen
HIER = os.path.dirname(os.path.abspath(__file__)); os.chdir(HIER)
R = json.load(open('steckbriefe_roh.json'))
for e in R:
    p = []
    eh = e.get('erster_hit_de')
    if not e.get('herkunft'): p.append('herkunft fehlt')
    if not e.get('aktiv_seit'): p.append('aktiv_seit fehlt')
    if not e.get('art'): p.append('art fehlt')
    if not e.get('stil'): p.append('stil fehlt')
    if not eh: p.append('kein DE-Hit')
    if eh and e.get('aktiv_seit') and e['aktiv_seit'] > eh['jahr']: p.append(f"aktiv_seit {e['aktiv_seit']} > Hitjahr {eh['jahr']}")
    if eh and eh['jahr'] < 1954: p.append(f"Hitjahr {eh['jahr']} vor Chartbeginn")
    if eh and eh['jahr'] > e['erster_titel_im_archiv']['jahr'] + 1 and 'Archiv' not in eh['beleg']: p.append(f"DE-Hit {eh['jahr']} nach Archivtitel {e['erster_titel_im_archiv']['jahr']}")
    if e.get('herkunft') and re.search(r'[A-Z][a-z]+ (Republic|Kingdom|Empire|State)', e['herkunft']): p.append('Herkunft englisch: ' + e['herkunft'])
    fn = (e.get('vorher') or {}).get('fruehere_namen') or []
    if p or fn:
        print(e['name'], '|', '; '.join(p), '|', e.get('herkunft'), '|', e.get('aktiv_seit'), '|', (eh or {}).get('titel'), (eh or {}).get('jahr'), (eh or {}).get('hoechster_platz'), '|', fn)
