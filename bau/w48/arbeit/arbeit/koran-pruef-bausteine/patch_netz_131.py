# Patch bau.py (Fassung 1.3 -> 1.3.1): Netz-Arten strenger, keine erfundenen Paare, Auszug zeigt die Zielstelle.
# Idempotent: prüft Marker „# 1.3.1-Netz“.
import sys, re
p = sys.argv[1]
t = open(p, encoding='utf-8').read()
if '# 1.3.1-Netz' in t:
    print('schon gepatcht'); sys.exit(0)
def ers(alt, neu, n=1):
    global t
    if t.count(alt) != n:
        sys.exit(f'Stelle nicht eindeutig ({t.count(alt)}x): {alt[:70]}')
    t = t.replace(alt, neu)

# 1. Aufhebung nur bei ausdrücklicher Aussage („X sei durch Y aufgehoben“, „Y hob X auf“) – nicht bei Lehre/Zitat/„hebt sie auf den Thron“
ers("""NETZ_A = re.compile(r'aufgehoben|aufheb|\\bhebt\\b[^.;]{0,60}\\bauf\\b|\\bheben\\b[^.;]{0,60}\\bauf\\b|Aufhebung|abrogier|Abrogation|'
                    r'naskh|nāsi[ḫch]|mansū[ḫch]', re.I)""",
"""# 1.3.1-Netz: nur ausdrückliche Aussagen („X sei durch Y aufgehoben“, „Y hob X auf“, „Aufhebung (X durch Y)“). Die Lehre
# selbst („Gott hebt Verse auf“, „Lehre von der Aufhebung“), Zitate („Was Wir an Versen aufheben …“) und „hebt sie auf den
# Thron“ sind keine Aufhebung zwischen zwei Stellen.
NETZ_A = re.compile(r'aufgehoben|abrogiert|\\bheb(?:t|e|en)\\b[^.;]{0,60}\\bauf(?=\\s*[.,;:)–—]|\\s*$)|'
                    r'\\bhob(?:en)?\\b[^.;]{0,60}\\bauf(?=\\s*[.,;:)–—]|\\s*$)|\\baufhob(?:en)?\\b|'
                    r'Aufhebung[^.;]{0,14}\\d+:\\d+[^.;]{0,24}\\bdurch\\b|nāsi[ḫch]|mansū[ḫch]', re.I)""")
# 2. Widerspruch: ohne „umgekehrt“, „ohne Widerspruch“, bloßes „im Gegensatz zu den …“, „widerspricht X nur, wenn …“
ers("""NETZ_W = re.compile(r'Spannung|Widerspruch|Widersprüch|widerspricht|widersprochen|widersprüchlich|Gegensatz|gegensätzlich|'""",
"""NETZ_W = re.compile(r'Spannung|(?<!ohne )Widerspruch|Widersprüch|widerspricht(?![^.;]{0,30}\\bnur,? wenn\\b)|widersprochen|'
                    r'widersprüchlich|\\bsteh(?:t|en)\\b[^.;]{0,30}\\bim Gegensatz\\b|Gegensatz zu \\d|'""")
ers("""                    r'nicht vereinbar|beißt sich|\\bumgekehrt\\b|\\bhingegen\\b|\\bim Gegenteil\\b|'""",
"""                    r'nicht vereinbar|beißt sich|\\bhingegen\\b|\\bim Gegenteil\\b|'""")
# 3. „wie in 2:219“, „(wie 2:24)“ sind Parallelen
ers("""NETZ_AEHNLICH = re.compile(r'(?:ähnlich|ebenso|fast gleich|wortgleich|gleichlautend|fast wörtlich|vgl\\.|parallel|auch in)'""",
"""NETZ_AEHNLICH = re.compile(r'(?:ähnlich|ebenso|fast gleich|wortgleich|gleichlautend|fast wörtlich|vgl\\.|parallel|auch in|\\(wie|\\bwie in)'""")
# 4. Zeigewörter: „Die/Eine (zweite) Spannung“, „Es“ am Anfang; „hier“, „dieser Vers“ auch mitten im Satz
ers("""NETZ_DEIXIS = re.compile(r'^\\s*(?:Das|Dies|Diese[rs]?|Der Vers|Die Verse|Die Stelle|Hier|Er|Sie|Damit|Dazu|Darin|'""",
"""NETZ_DEIXIS_MITTE = re.compile(r'\\b(?:die(?:se)? Stelle|der Vers|dieser Vers|die Verse hier|hier)\\b')
NETZ_DEIXIS = re.compile(r'^\\s*(?:Das|Dies|Diese[rs]?|Der Vers|Die Verse|Die Stelle|Hier|Er|Es|Sie|Damit|Dazu|Darin|'
                         r'(?:Die|Eine|Diese)(?: \\w+)? Spannung|'""")
# 5. Hilfen: Zitate ausblenden, Bibel-Vergleich, Satzanfang einer Versangabe, Auszug um die Zielstelle
ers("""def netz_auszug(satz, n=230):
    satz = re.sub(r'\\s+', ' ', satz).strip()
    return satz if len(satz) <= n else satz[:n].rsplit(' ', 1)[0] + ' …'""",
"""def netz_auszug(satz, n=230, ref=None):
    \"\"\"Kurzfassung des Satzes; steht die Zielstelle (ref) hinter dem Schnitt, ein Ausschnitt um sie herum (1.3.1).\"\"\"
    satz = re.sub(r'\\s+', ' ', satz).strip()
    if len(satz) <= n:
        return satz
    p = satz.find(ref) if ref else -1
    if p < 0 or p + len(ref) <= n - 12:
        return satz[:n].rsplit(' ', 1)[0] + ' …'
    a = max(0, p - n // 2)
    if a > 0:
        a = satz.find(' ', a) + 1
    s = satz[a:a + n]
    if a + n < len(satz):
        s = s.rsplit(' ', 1)[0] + ' …'
    return ('… ' if a > 0 else '') + s


NETZ_ZITAT = re.compile(r'„[^“”„]*[“”]|‚[^‘’‚]*[‘’]|"[^"]*"')
NETZ_BIBELWORT = re.compile(r'Bibel|\\bTora\\b|Evangeli|Talmud|Midrasch|Targum')


def netz_ref_text(satz, pos):
    m = NETZ_REF.match(satz, pos)
    return satz[pos:m.end()] if m else ''


def netz_satzanfang(satz, pos, nach_ende=None):
    \"\"\"Beginnt die Versangabe einen Satzteil („Spannung: 4:12 gibt …, 4:176 …“)? Nicht bei „zu 17:15 und 17:31“,
    „(9:5, 9:29)“ oder „gestützt auf 7:157 und 29:48“ – das sind Aufzählungen, kein Gegeneinander.\"\"\"
    v = satz[:pos].rstrip()
    if v == '' or v[-1] in ':;,–—':
        return True
    return nach_ende is not None and v.endswith(' und') and pos - nach_ende > 12""")
ers("""    a = satz.rfind(';', 0, pos) + 1
    e = satz.find(';', pos)
    teil = satz[a:e if e >= 0 else len(satz)]
    if NETZ_G.search(teil):
        return 'g'
    if NETZ_AEHNLICH.search(satz[max(a, pos - 30):pos]):
        return 'b'
    for t in ((teil, satz) if teil != satz else (teil,)):
        if NETZ_A.search(t):
            return 'a'
        if NETZ_W.search(t):
            return 'w'
    return 'b'""",
"""    a = satz.rfind(';', 0, pos) + 1
    e = satz.find(';', pos)
    teil = satz[a:e if e >= 0 else len(satz)]
    if NETZ_G.search(teil):
        return 'g'
    if NETZ_AEHNLICH.search(satz[max(a, pos - 30):pos]):
        return 'b'
    oz = NETZ_ZITAT.sub('„“', satz)          # 1.3.1: Wörter in Zitaten („viel Widerspruch“) zählen nicht
    for t in ((teil, satz) if teil != satz else (teil,)):
        t = NETZ_ZITAT.sub('„“', t)
        if NETZ_A.search(t):
            return 'a'
        if NETZ_W.search(t):
            # Bibel gegen Koran („weil die Bibel … dem Koran widerspricht“) ist keine Spannung zwischen zwei Koranstellen
            if NETZ_BIBELWORT.search(oz) and 'Spannung' not in oz:
                return 'b'
            return 'w'
    return 'b'""")
# 6. Paarbildung nur, wenn beide Stellen einen Satzteil beginnen; sonst gilt die Beziehung zum Vers der Notiz
ers("""                zum_anker = (len(fremd) < len(refs) and any(im_anker(z) for z in refs)) or len(fremd) == 1 or NETZ_DEIXIS.match(satz)""",
"""                zum_anker = ((len(fremd) < len(refs) and any(im_anker(z) for z in refs)) or len(fremd) == 1
                             or NETZ_DEIXIS.match(satz) or NETZ_DEIXIS_MITTE.search(satz))
                if not zum_anker and len(fremd) == 2:   # 1.3.1: „zu 17:15 und 17:31“ ist eine Aufzählung, kein Paar
                    e0 = fremd[0][3] + len(netz_ref_text(satz, fremd[0][3]))
                    if not (netz_satzanfang(satz, fremd[0][3]) and netz_satzanfang(satz, fremd[1][3], e0)):
                        zum_anker = True""")
ers("""                    x = netz_auszug(satz) if art != 'b' else ''""",
"""                    x = netz_auszug(satz, ref=netz_ref_text(satz, z4[3])) if art != 'b' else ''""")
# 7. Notiz über zwei getrennte Stellen: ohne Satz kein Widerspruch/keine Aufhebung behaupten
ers("""            art = 'a' if 'abrogation' in e['kat'] else 'w' if 'widerspruch' in e['kat'] else 'b'
            for x in e['teile']:""",
"""            art = 'b'                    # 1.3.1: ohne Satz keine Art behaupten (die Kategorie der Notiz sagt nicht, wer mit wem)
            for x in e['teile']:""")
# 8. Dossier-Paare: Auszug um die zweite Stelle
ers("""                kante((x[0], x[1], x[1]), y, qi, art, netz_auszug(satz))
                kante((y[0], y[1], y[1]), x, qi, art, netz_auszug(satz))""",
"""                rx = netz_ref_text(satz, [r for r in netz_refs(satz, vz)][1][3])
                kante((x[0], x[1], x[1]), y, qi, art, netz_auszug(satz, ref=rx))
                kante((y[0], y[1], y[1]), x, qi, art, netz_auszug(satz, ref=rx))""")
open(p, 'w', encoding='utf-8').write(t)
print('gepatcht')
