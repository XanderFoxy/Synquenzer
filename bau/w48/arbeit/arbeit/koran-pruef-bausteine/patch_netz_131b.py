# Nachbesserung zu patch_netz_131.py: Paar/Anker/Bezug nach der Lücke zwischen den beiden Stellen; „siehe“ = Verweis;
# „Aufgehobenen“ (Lehre) ist keine Aussage. Idempotent (Marker „# 1.3.1b-Netz“).
import sys
p = sys.argv[1]
t = open(p, encoding='utf-8').read()
if '# 1.3.1b-Netz' in t:
    print('schon gepatcht'); sys.exit(0)
def ers(alt, neu):
    global t
    if t.count(alt) != 1:
        sys.exit(f'Stelle nicht eindeutig ({t.count(alt)}x): {alt[:70]}')
    t = t.replace(alt, neu)
ers("""NETZ_A = re.compile(r'aufgehoben|abrogiert|""", """NETZ_A = re.compile(r'\\baufgehoben\\b|abrogiert|""")
ers("""fast wörtlich|vgl\\.|parallel|auch in|\\(wie|\\bwie in)'""", """fast wörtlich|vgl\\.|parallel|auch in|\\(wie|\\bwie in|\\bsiehe(?: Notiz| auch)?)'""")
ers("""                if not zum_anker and len(fremd) == 2:   # 1.3.1: „zu 17:15 und 17:31“ ist eine Aufzählung, kein Paar
                    e0 = fremd[0][3] + len(netz_ref_text(satz, fremd[0][3]))
                    if not (netz_satzanfang(satz, fremd[0][3]) and netz_satzanfang(satz, fremd[1][3], e0)):
                        zum_anker = True""",
"""                paar_ok = True
                if not zum_anker and len(fremd) == 2:   # 1.3.1b-Netz: wer mit wem? – nach der Lücke zwischen den Stellen
                    e0 = fremd[0][3] + len(netz_ref_text(satz, fremd[0][3]))
                    luecke = satz[e0:fremd[1][3]]
                    if NETZ_LISTE.fullmatch(luecke):
                        zum_anker = True            # „zu 17:15 und 17:31“, „(9:5, 9:29)“: gleiche Rolle, Beziehung zum Vers der Notiz
                    elif not (NETZ_PAARWORT.search(luecke) or (netz_satzanfang(satz, fremd[0][3])
                                                                and netz_satzanfang(satz, fremd[1][3], e0))):
                        paar_ok = False             # unklar: nur „Bezug“, nichts behaupten""")
ers("""                        if len(fremd) == 2:
                            y = fremd[1] if z4 is fremd[0] else fremd[0]""",
"""                        if len(fremd) == 2 and paar_ok:
                            y = fremd[1] if z4 is fremd[0] else fremd[0]""")
ers("""NETZ_ZITAT = re.compile(""", """NETZ_LISTE = re.compile(r'\\s*[)“”]?\\s*(?:[,;]|und|sowie|oder|bzw\\.)\\s*(?:(?:in|zu|auf|nach)\\s+)?[(„]?\\s*')
NETZ_PAARWORT = re.compile(r'\\bdurch\\b|\\bhabe\\b|\\bhätten?\\b|\\bhob\\b|\\baufgehoben\\b|\\baufhob|überholt|\\bdagegen\\b|\\baber\\b|'
                           r'\\bsondern\\b|\\bwährend\\b|\\bgegenüber\\b|\\bwiderspr')
NETZ_ZITAT = re.compile(""")
open(p, 'w', encoding='utf-8').write(t)
print('gepatcht')
