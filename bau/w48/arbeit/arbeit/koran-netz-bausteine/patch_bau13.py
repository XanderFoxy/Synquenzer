# Baut Fassung 1.3 in werkzeug/bau.py ein (idempotent: läuft auf bau-1.2.py als Ausgang)
from pathlib import Path
B = Path(__file__).resolve().parent
ZIEL = B.parent / 'koran' / 'werkzeug' / 'bau.py'
t = (B / 'bau-1.2.py').read_text()
netz = (B / 'netz_teil.py').read_text()


def ers(alt, neu, n=1):
    global t
    assert t.count(alt) == n, (t.count(alt), alt[:80])
    t = t.replace(alt, neu)


ers("FASSUNG = '1.2'", "FASSUNG = '1.3'")
ers("""  ar-meta.json          Juzʾ, Ḥizb/Rubʿ, Seiten (Medina-Mushaf), Sajda, arabische Surennamen, Zähl-/Lizenzhinweise
""", """  ar-meta.json          Juzʾ, Ḥizb/Rubʿ, Seiten (Medina-Mushaf), Sajda, arabische Surennamen, Zähl-/Lizenzhinweise
  netz/001.json … 114   Widerspruchs-Netz je Sure (ab 1.3): Aufhebung, Widerspruch, Gegenstimme, Bezug, Themen-Gruppen –
                        nur aus Versangaben, die in Notizen, Dossiers und Thesen-Prüfungen schon stehen (erst bei Bedarf geladen)
""")
ers("""Danach: Prüfungen (6236 Verse mit ar+de, alle Notiz-Verweise gültig, JSON gültig),""",
    """Leit-Art (ab 1.3): Jede Notiz, jeder Vers mit Notizen und jede Sure bekommt eine Leit-Art (Feld „l“) für Rahmen, Zeichen
und Kurz-Etikett in der App – Widerspruch, Wissenschaft, Psychologie, Geschichte/Überlieferung, Gewalt, Ethik & Recht, Sprache.

Danach: Prüfungen (6236 Verse mit ar+de, alle Notiz-Verweise gültig, JSON gültig),""")
# Ausgabe leeren: auch netz/
ers("        for sub in ('s', 'themen', 'u'):", "        for sub in ('s', 'themen', 'u', 'netz'):")
# Leit-Arten: Basis vor der Suren-Schleife
ers("""    # --- Suren-Dateien
    index_suren = []""", """    # --- Leit-Arten (1.3): Notiz = meiste Kategorien; Sure = was im Verhältnis zum ganzen Koran hervortritt
    leit_basis = Counter()
    for e in notizen:
        e['l'] = leit_von_kat(e['kat'])
        for k in e['kat']:
            if LEIT_VON.get(k):
                leit_basis[LEIT_VON[k]] += 1
    vers_leit = {}                 # '2:62' -> Leit-Art (für Suchtreffer)

    # --- Suren-Dateien
    index_suren = []""")
ers("""            ns.append({k: e[k] for k in ('id', 'ref', 'kat', 'titel', 'text', 'psy', 'wiss', 'vgl', 'status',
                                          'quellen', 'qv', 'frage', 'th') if e.get(k) or k in ('id', 'ref', 'titel', 'status')})""",
    """            ns.append({k: e[k] for k in ('id', 'ref', 'kat', 'l', 'titel', 'text', 'psy', 'wiss', 'vgl', 'status',
                                          'quellen', 'qv', 'frage', 'th') if e.get(k) or k in ('id', 'ref', 'titel', 'status')})
        vl = {}
        for a, js in sorted(anker.items()):
            lx = leit_von_kat([k for j in js for k in drin[j]['kat']])
            if lx:
                vl[str(a)] = lx
                vers_leit[f'{nr}:{a}'] = lx
        for v, j in sorted(bereich.items()):
            if f'{nr}:{v}' not in vers_leit and drin[j].get('l'):
                vers_leit[f'{nr}:{v}'] = drin[j]['l']""")
ers("""            'bereich': {str(v): j for v, j in sorted(bereich.items())},
        }""", """            'bereich': {str(v): j for v, j in sorted(bereich.items())},
            'vl': vl,
        }""")
ers("""            'z': len(drin), 'k': {k: kz[k] for k in KATEGORIEN if kz.get(k)}, 'kurz': kurz,""",
    """            'z': len(drin), 'k': {k: kz[k] for k in KATEGORIEN if kz.get(k)}, 'kurz': kurz,
            **({'l': leit_sure(kz, leit_basis)} if drin else {}),""")
# Kategorien: Leit-Art als 4. Feld
ers("""        'notiz': {e['id']: [e['ref'], e['titel'], e['status']] for e in notizen},""",
    """        'notiz': {e['id']: [e['ref'], e['titel'], e['status'], e.get('l', '')] for e in notizen},""")
# Suche: Leit-Art je Notiz + je Vers
ers("""        'n': [[e['id'], e['ref'], e['titel'], kurztext(e['text'], 260)] for e in notizen],
    })""", """        'n': [[e['id'], e['ref'], e['titel'], kurztext(e['text'], 260), e.get('l', '')] for e in notizen],
        'l': vers_leit,
    })""")
# Netz nach den Thesen
ers("""    schreib(AUS / 'thesen.json', thesen)
""", """    schreib(AUS / 'thesen.json', thesen)

    # --- Widerspruchs-Netz (1.3)
    netz_kanten, netz_gruppen = netz_bauen(notizen, themen_obj, thesen_vers, vz)
""")
# Index: Leit-Arten mit Namen
ers("""        'kat': [{'k': k, 'n': v[0], 't': v[1], 'z': len(kat_liste[k])} for k, v in KATEGORIEN.items()],
        'einleitung': EINLEITUNG,""", """        'kat': [{'k': k, 'n': v[0], 't': v[1], 'z': len(kat_liste[k])} for k, v in KATEGORIEN.items()],
        'leit': [{'k': g, 'n': n, 'kat': ks, 'z': leit_basis[g]} for g, (n, ks) in LEIT.items()],
        'einleitung': EINLEITUNG,""")
# Prüfung
ers("""    pruefen(vz, notizen, nach_id, themen_obj)
""", """    pruefen(vz, notizen, nach_id, themen_obj)
    netz_pruefen(vz, nach_id, themen_obj)
""")
# Netz-Baustein + Prüfung vor dem Service Worker
ers("""# ---------------------------------------------------------------- Service Worker
""", netz + '''

def netz_pruefen(vz, nach_id, themen_obj):
    n = 0
    for nr in range(1, 115):
        d = lies(AUS / 'netz' / f'{nr:03d}.json')
        for a, ks in d['v'].items():
            if not 1 <= int(a) <= vz[nr]:
                fehler(f'Netz {nr}: Vers {a} gibt es nicht')
            for k in ks:
                su, rest = k[1].split(':')
                v = int(rest.split('-')[0])
                if k[0] not in NETZ_RANG or int(su) not in vz or not 1 <= v <= vz[int(su)] or k[2] >= len(d['q']):
                    fehler(f'Netz {nr}:{a}: ungültige Verknüpfung {k[:3]}')
                n += 1
        for q in d['q']:
            if 'n' in q and q['n'] not in nach_id:
                fehler(f'Netz {nr}: Notiz {q["n"]} fehlt')
            if 'd' in q and q['d'] not in themen_obj:
                fehler(f'Netz {nr}: Thema {q["d"]} fehlt')
        for a, gs in d['vg'].items():
            if any(g >= len(d['g']) for g in gs):
                fehler(f'Netz {nr}:{a}: Gruppe fehlt')
    print(f'Prüfung: Netz – {n} Verknüpfungen, alle Ziele, Notizen und Themen gültig ✓')


# ---------------------------------------------------------------- Service Worker
''')
ZIEL.write_text(t)
print('bau.py 1.3 geschrieben', len(t))
