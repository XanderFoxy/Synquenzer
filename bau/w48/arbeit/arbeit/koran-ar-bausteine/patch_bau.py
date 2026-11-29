# Baustein 1: bau.py für Fassung 1.2 (arabische Leser) – idempotent
import re, sys
from pathlib import Path
p = Path(sys.argv[1])
t = p.read_text(encoding='utf-8')
def ers(alt, neu, n=1):
    global t
    if neu in t: return
    assert t.count(alt) == n, ('nicht gefunden/mehrdeutig', alt[:80], t.count(alt))
    t = t.replace(alt, neu)

ers("FASSUNG = '1.1'", "FASSUNG = '1.2'")
ers("""  thesen.json           Thesen Xander aus den Dossiers + Bewertungen an einzelnen Versen
""", """  thesen.json           Thesen Xander aus den Dossiers + Bewertungen an einzelnen Versen
  u/001.json … 114.json Mushaf-Text (Tanzil Uthmani 1.1, unverändert) – aus religion/v2/arabisch/app (bau_arabisch.py)
  ar-meta.json          Juzʾ, Ḥizb/Rubʿ, Seiten (Medina-Mushaf), Sajda, arabische Surennamen, Zähl-/Lizenzhinweise
  dazu im App-Ordner:   orient.js, schrift/amiri-quran-arabic.woff2 + OFL.txt, lizenz-tanzil.txt (alle erst bei Bedarf geladen)
""")
ers("""        for sub in ('s', 'themen'):""", """        for sub in ('s', 'themen', 'u'):""")
# Arabisch einlesen, bevor die Suren-Dateien entstehen (Index braucht arn/ou)
ers("""    # --- Suren-Dateien
    index_suren = []
""", """    # --- Arabische Leser (Fassung 1.2): Mushaf-Text, Orientierung, Schrift – unverändert übernehmen
    AR = arabisch_kopieren(Q, vz)

    # --- Suren-Dateien
    index_suren = []
""")
ers("""            'z': len(drin), 'k': {k: kz[k] for k in KATEGORIEN if kz.get(k)}, 'kurz': kurz,
        })
""", """            'z': len(drin), 'k': {k: kz[k] for k in KATEGORIEN if kz.get(k)}, 'kurz': kurz,
            **({'arn': AR['suren'][nr - 1][0]} if AR else {}),
            # Ort umstritten: Forschung (App) und Medina-Mushaf/Tanzil sagen Verschiedenes (heute nur Sure 55)
            **({'ou': AR['suren'][nr - 1][3]} if AR and AR['suren'][nr - 1][3] != o else {}),
        })
""")
# Kopierfunktion vor dem Service-Worker-Abschnitt einfügen
ers("""# ---------------------------------------------------------------- Service Worker
""", """# ---------------------------------------------------------------- Arabische Leser (Fassung 1.2)
# Fertige Daten aus religion/v2/arabisch/app (gebaut und geprüft von bau_arabisch.py, siehe PLAN-ARABISCH.md).
# Der Mushaf-Text wird Byte für Byte kopiert (Tanzil-Lizenz: nur unverändert weitergeben).
AR_EXTRA = ['./orient.js', './schrift/amiri-quran-arabic.woff2', './schrift/OFL.txt', './lizenz-tanzil.txt']


def arabisch_kopieren(Q, vz):
    qa = Q / 'arabisch' / 'app'
    if not (qa / 'meta.json').exists():
        warn('arabisch/app fehlt – Mushaf-Schrift und arabische Orientierung nicht eingebaut')
        return None
    meta = lies(qa / 'meta.json')
    (AUS / 'u').mkdir(parents=True, exist_ok=True)
    gz = 0
    for nr in range(1, 115):
        q = qa / 'u' / f'{nr:03d}.json'
        d = lies(q)
        if d.get('s') != nr or len(d.get('v', [])) != vz[nr]:
            fehler(f'arabisch u/{nr:03d}.json: {len(d.get("v", []))} Verse statt {vz[nr]}')
        if 'Tanzil' not in d.get('q', '') or 'tanzil.net' not in d.get('q', ''):
            fehler(f'arabisch u/{nr:03d}.json: Tanzil-Hinweis (q) fehlt')
        shutil.copyfile(q, AUS / 'u' / f'{nr:03d}.json')
    shutil.copyfile(qa / 'meta.json', AUS / 'ar-meta.json')
    shutil.copyfile(qa / 'orient.js', APP / 'orient.js')
    shutil.copyfile(qa / 'lizenz-tanzil.txt', APP / 'lizenz-tanzil.txt')
    (APP / 'schrift').mkdir(exist_ok=True)
    for f in ('amiri-quran-arabic.woff2', 'OFL.txt'):
        shutil.copyfile(qa / 'schrift' / f, APP / 'schrift' / f)
    if len(meta.get('suren', [])) != 114 or [x[2] for x in meta['suren']] != [vz[n] for n in range(1, 115)]:
        fehler('ar-meta.json: Verszahlen passen nicht zur App')
    for k, n in (('juz', 30), ('viertel', 240), ('seite', 604)):
        if len(meta.get(k, [])) != n:
            fehler(f'ar-meta.json: {k} hat {len(meta.get(k, []))} statt {n} Einträge')
    import gzip
    gz = sum(len(gzip.compress((AUS / 'u' / f'{n:03d}.json').read_bytes())) for n in range(1, 115))
    print(f'Arabisch: 114 Mushaf-Suren (gz {gz / 1e3:.0f} kB gesamt), ar-meta.json, orient.js, Schrift '
          f'{(APP / "schrift" / "amiri-quran-arabic.woff2").stat().st_size / 1e3:.1f} kB – alles erst bei Bedarf geladen')
    if not meta.get('text', {}).get('pausenzeichen'):
        print('  Hinweis: Mushaf-Text noch ohne Pausenzeichen (Tanzil-Fassung mit Pausenzeichen siehe PLAN-ARABISCH.md)')
    return meta


# ---------------------------------------------------------------- Service Worker
""")
# SW: Zusatzdateien lazy mit Prüfsumme
ers("""             for p in sorted(AUS.rglob('*.json')) if p.name != 'index.json' or p.parent != AUS}
""", """             for p in sorted(AUS.rglob('*.json')) if p.name != 'index.json' or p.parent != AUS}
    for d in AR_EXTRA:                      # erst bei Bedarf geladen, offline nach dem ersten Öffnen
        if (APP / d[2:]).exists():
            daten[d] = summe(APP / d[2:])
""")
# Privatsphäre-Prüfung auch über orient.js
ers("""    app_dateien += [APP / 'sw.js']
""", """    app_dateien += [APP / 'sw.js', APP / 'orient.js']
""")
p.write_text(t, encoding='utf-8')
print('bau.py gepatcht')
