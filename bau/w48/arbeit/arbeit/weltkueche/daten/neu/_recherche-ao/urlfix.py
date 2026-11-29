#!/usr/bin/env python3
"""URL-Korrekturen nach Prüfung (29.11., urls.txt). Idempotent."""
import os
B = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'bau-amerika-ozeanien.json')
FIX = {
 'US.json': [('"Apple Pie – Wikipedia|https://de.wikipedia.org/wiki/Apple_Pie"', '"Apfelkuchen – Wikipedia|https://de.wikipedia.org/wiki/Apfelkuchen"')],
 'AR.json': [(', "Milanesa – Wikipedia|https://de.wikipedia.org/wiki/Milanesa"', '')],
 'MX.json': [('https://es.wikipedia.org/wiki/Chiles_en_nogada', 'https://es.wikipedia.org/wiki/Chile_en_nogada'),
             ('https://ich.unesco.org/en/RL/traditional-mexican-cuisine-ancestral-ongoing-community-culture-the-michoacan-paradigm-00400', 'https://ich.unesco.org/RL/00400')],
 'BR.json': [('https://pt.wikipedia.org/wiki/Brigadeiro"', 'https://pt.wikipedia.org/wiki/Brigadeiro_(doce)"')],
 'PA.json': [('https://en.wikipedia.org/wiki/Cariman%C3%B1ola', 'https://en.wikipedia.org/wiki/Carima%C3%B1ola')],
 'CR.json': [(', "Chifrijo – Wikipedia (englisch)|https://en.wikipedia.org/wiki/Chifrijo"', '')],
 'PE.json': [('peruvian-traditional-cuisine-01929', 'peruvian-traditional-cuisine-01952')],
 'VU.json': [('"The Magic Taste of Simboro – Ministerium für Bildung Vanuatu (Kinderbuch, PDF)|https://moet.gov.vu/docs/library/books/The%20Magic%20Taste%20of%20Simboro_2026.pdf"',
              '"Vanuatuan cuisine – Wikipedia (englisch)|https://en.wikipedia.org/wiki/Vanuatuan_cuisine"'),
             ('; das Bildungsministerium Vanuatus hat sogar ein Kinderbuch über Simboro veröffentlicht', '')],
}
for f, subs in FIX.items():
    p = os.path.join(B, f); s = open(p, encoding='utf-8').read()
    for a, b in subs:
        if a in s: s = s.replace(a, b); print('ersetzt', f, a[:60])
        elif b and b in s: print('schon', f, b[:60])
        else: print('NICHT GEFUNDEN', f, a[:60])
    open(p, 'w', encoding='utf-8').write(s)
