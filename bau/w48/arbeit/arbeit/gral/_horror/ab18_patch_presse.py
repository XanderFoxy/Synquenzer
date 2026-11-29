# Teil B (1): Werte aus Presseberichten als „laut Presse“ kennzeichnen (mit Quelle) + quellen.art setzen. Idempotent.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ab18_hilfe import lade, speichere, kat, ersetze, art_fuer

LAUT_PRESSE = ('„Laut Presse“ heißt: Der Test- oder Erfahrungswert stammt aus einem Pressebericht, einer Review- oder Vergleichsseite '
               '(z. B. Testix UK, T3, MEL Magazine, Journal du Geek) und wurde hier nicht selbst gemessen. Die Quelle steht dahinter in '
               'Klammern und mit Link in den Quellen der Kategorie. Werte der Stiftung Warentest stammen aus deren Pressemitteilung und '
               'Presseberichten zum Test, weil test.de in der Recherche nicht geöffnet werden konnte.')

log = []

# ---------------- Männer-Geräte ----------------
d, e = lade('ab18-maenner-geraete.json')
R = [
    (['warentest_kurz', 'was'], 'Stiftung Warentest test 11/2025 prüfte',
     'Laut Pressemitteilung der Stiftung Warentest und Presseberichten zum Test (Test-Achats, VKI via vienna.at): Stiftung Warentest test 11/2025 prüfte'),
    (['allgemein_sicherheit_hygiene_material', 4], 'Warentest 11/2025 fand bei drei Geräten übertragene intime Nutzungsdaten.',
     'Laut Pressemitteilung der Stiftung Warentest (11/2025) übertrugen drei Geräte intime Nutzungsdaten.'),
]
for p, a, n in R:
    ersetze(d, p, a, n, log)

K = {
    'einweg-eier': [
        (['gral', 'warum'], 'In Fachpresse und Community der übliche Einstieg.', 'Laut Presse (Greatist, T3) und Community der übliche Einstieg.'),
        (['geheimtipp', 'quelle_konsens'], 'Reviews loben Eier für null Aufwand und Vielfalt, nennen sie aber pro Nutzung nicht billig (Field-Report-Blog, Greatist).',
         'Laut Presse und einem Erfahrungsblog (Greatist, Field-Report-Blog): null Aufwand und viel Vielfalt, pro Nutzung aber nicht billig.'),
        (['weitere', 0, 'fuer_wen'], 'T3 hat sie getestet, das Urteil ist gemischt.', 'Urteil laut Presse (T3-Test): gemischt.'),
    ],
    'huellen-wiederverwendbar': [
        (['gral', 'warum'], 'In Fachpresse und Community seit Jahren der Premium-Klassiker.',
         'Laut Presse und Community seit Jahren der Premium-Klassiker (Presse-Quellen im Erotik-Bereich, Kategorie Masturbatoren).'),
        (['preis_leistung', 'warum'], 'Greatist nennt ihn den besten Masturbator für Männer, ein US-Vergleichstest (CT Examiner) sah den Spinner Tetra als stärkstes Gerät im Feld.',
         'Laut Presse: Greatist nennt ihn den besten Masturbator für Männer, ein US-Vergleich (CT Examiner) sah den Spinner Tetra als stärkstes Gerät im Feld.'),
        (['geheimtipp', 'quelle_konsens'], 'T3-Review und Community loben Silikon und Anpassbarkeit.',
         'Laut Presse (T3-Review) und Community überzeugen Silikon und Anpassbarkeit.'),
        (['weitere', 0, 'fuer_wen'], 'Testsieger bei Warentest (Note 1,6), in der Drogerie erhältlich.',
         'Testsieger bei Stiftung Warentest 11/2025 (Note 1,6, laut Presseberichten zum Test), in der Drogerie erhältlich.'),
        (['weitere', 1, 'fuer_wen'], 'T3 und Lifehacker finden die Saugwirkung aber eher schwach.',
         'Laut Presse (T3, Lifehacker Australien) ist die Saugwirkung aber eher schwach.'),
        (['weitere', 2, 'fuer_wen'], '(MEL Magazine)', '(laut Presse: MEL Magazine)'),
        (['worauf_achten', 2], 'Spinner laut Erfahrungsbericht ca. 10 Minuten', 'Spinner laut Presse-Erfahrungsbericht (VICE) ca. 10 Minuten'),
        (['sicherheit', 2], 'Im belgischen Partnertest fiel', 'Laut Test-Achats (belgischer Partnertest der Stiftung Warentest, 2025) fiel'),
    ],
    'vibrierende-masturbatoren': [
        (['gral', 'warum'], 'In Fachpresse (MEL Magazine, Instinct) als bester Premium-Stroker mit Vibration genannt.',
         'Laut Presse (MEL Magazine, Instinct Magazine) der beste Premium-Stroker mit Vibration.'),
        (['geheimtipp', 'quelle_konsens'], 'Fachpresse (T3, Journal du Geek) lobt die Technik.', 'Laut Presse (T3, Journal du Geek) überzeugt die Technik.'),
        (['geheimtipp', 'quelle_konsens'], 'bekam im Warentest-Partnertest eine schlechte Note wegen Sicherheitsmängeln.',
         'bekam laut Test-Achats (Partnertest der Stiftung Warentest) eine schlechte Note wegen Sicherheitsmängeln.'),
        (['weitere', 0, 'fuer_wen'], 'Laut Instinct Magazine für', 'Laut Presse (Instinct Magazine) für'),
        (['sicherheit', 1], 'Warentest fand bei drei App-Toys übertragene Nutzungsdaten',
         'Laut Pressemitteilung der Stiftung Warentest (11/2025) übertrugen drei App-Toys Nutzungsdaten'),
    ],
    'penis-vibratoren-oszillation': [
        (['geheimtipp', 'quelle_konsens'], 'Reviews (VICE, Joan Price) loben die Wirkung ohne Erektion.',
         'Laut Presse und Erfahrungsbericht (VICE; Gast-Review bei der Sexualpädagogin Joan Price) wirkt es auch ohne Erektion.'),
    ],
    'wand-und-aufsaetze': [
        (['gral', 'warum'], 'Reviews loben die feinere Steuerung.', 'Laut Presse (Nylon-Review) ist die Steuerung feiner.'),
        (['geheimtipp', 'quelle_konsens'], 'MEL Magazine und Hypebae empfehlen Wand plus Aufsatz.', 'Laut Presse (MEL Magazine, Hypebae) taugt Wand plus Aufsatz gut.'),
        (['leiseste', 'db_angabe_oder_hinweis'], 'gilt in Reviews als laut.', 'gilt laut Presse-Reviews als laut (kein Messwert).'),
        (['weitere', 2, 'fuer_wen'], '(Marie Claire)', '(laut Presse: Marie Claire UK)'),
    ],
    'automatische-stroker': [
        (['gral', 'warum'], 'In mehreren Langzeit-Reviews der beste Hub-Stroker:',
         'Laut Presse- und Blog-Reviews (Dapper & Groomed, Langzeittest mit Leihgerät; T3) der beste Hub-Stroker:'),
        (['geheimtipp', 'warum'], 'laut Taiwan-Review sehr leise', 'laut einem taiwanischen Erfahrungsbericht sehr leise (kein Messwert)'),
        (['geheimtipp', 'quelle_konsens'], 'Uncrate und ein taiwanisches Review sind positiv,', 'laut Presse (Uncrate) und einem taiwanischen Review positiv,'),
        (['leiseste', 'db_angabe_oder_hinweis'], 'das Autoblow AI Ultra liegt bei ca. 62 dB (Vergleichsreview).',
         'das Autoblow AI Ultra liegt laut einem Vergleichsreview bei ca. 62 dB (Messmethode unbekannt).'),
        (['leiseste', 'db_angabe_oder_hinweis'], 'Orctan laut Review „sehr leise“', 'Orctan laut einem Erfahrungsbericht „sehr leise“'),
        (['weitere', 0, 'fuer_wen'], 'Es gibt Berichte über defekte Geräte.', 'Kundenberichte (Trustpilot) nennen defekte Geräte.'),
        (['weitere', 1, 'preis_hinweis'], 'laut Journal du Geek', 'laut Presse (Journal du Geek)'),
        (['weitere', 2, 'fuer_wen'], 'Testix nennt ihn den realistischsten, Yahoo fand ihn schnell „robotisch“.',
         'Laut Presse: Testix UK nennt ihn den realistischsten, Yahoo fand ihn schnell „robotisch“.'),
    ],
    'luftdruck-saugen': [
        (['preis_leistung', 'warum'], 'Bei Testix UK (2026) Platz 1 der vibrierenden Masturbatoren.',
         'Laut Presse (Vergleichsseite Testix UK, 2026) Platz 1 der vibrierenden Masturbatoren.'),
        (['geheimtipp', 'warum'], 'bekam im Warentest-Partnertest wegen Sicherheitsmängeln eine schlechte Note.',
         'bekam laut Test-Achats (Partnertest der Stiftung Warentest) wegen Sicherheitsmängeln eine schlechte Note.'),
        (['leiseste', 'db_angabe_oder_hinweis'], '60 dB (Angabe bei Testix).', '60 dB (laut Presse: Angabe bei Testix UK, Messmethode unbekannt).'),
        (['leiseste', 'db_angabe_oder_hinweis'], 'ist laut Journal du Geek „etwas zu laut“', 'ist laut Presse (Journal du Geek) „etwas zu laut“'),
        (['weitere', 0, 'fuer_wen'], 'Laut Journal du Geek laut,', 'Laut Presse (Journal du Geek) laut,'),
        (['weitere', 1, 'fuer_wen'], 'Testix-Testsieger bei Saug-Masturbatoren', 'Laut Presse (Testix UK) Sieger bei Saug-Masturbatoren'),
        (['weitere', 2, 'fuer_wen'], 'schlechte Note wegen Sicherheitsmängeln im Partnertest 2025.',
         'schlechte Note wegen Sicherheitsmängeln laut Test-Achats (Partnertest 2025).'),
    ],
    'prostata': [
        (['gral', 'warum'], "Men's Health UK nennt ihn das beste Premium-Gerät.", "Laut Presse (Men's Health UK) das beste Premium-Gerät."),
        (['preis_leistung', 'warum'], 'Testix nennt ihn das beste Gerät ohne Vibration.', 'Laut Presse (Testix UK) das beste Gerät ohne Vibration.'),
        (['geheimtipp', 'preis_hinweis'], '(Testix)', '(laut Presse: Testix UK)'),
        (['geheimtipp', 'warum'], 'Bei Testix UK (März 2026) auf Platz 1.', 'Laut Presse (Vergleichsseite Testix UK, März 2026) auf Platz 1.'),
        (['geheimtipp', 'quelle_konsens'], 'Testix 2026 und Fachpresse.', 'Laut Presse (Testix UK 2026).'),
        (['weitere', 0, 'fuer_wen'], 'Bei Innerbody (Jan. 2025) auf Platz 1,', 'Laut Presse (Vergleichsseite Innerbody, Jan. 2025) auf Platz 1,'),
        (['weitere', 1, 'fuer_wen'], "Men's Health UK: bester Allrounder,", "Laut Presse (Men's Health UK) bester Allrounder,"),
    ],
}
for kid, liste in K.items():
    k = kat(d, kid)
    for p, a, n in liste:
        ersetze(k, p, a, n, log)
k = kat(d, 'die-leisesten')
for i, a, n in [(3, 'Angabe bei Testix', 'laut Presse (Testix UK), Messmethode unbekannt'),
                (4, 'Vergleichsreview, keine Messmethode genannt', 'laut einem Vergleichsreview, keine Messmethode genannt'),
                (9, 'laut Review „sehr leise“, kein Messwert', 'laut einem Erfahrungsbericht „sehr leise“, kein Messwert'),
                (10, 'laut Journal du Geek „etwas zu laut“', 'laut Presse (Journal du Geek) „etwas zu laut“'),
                (11, 'gilt in Reviews als laut', 'gilt laut Presse-Reviews als laut')]:
    ersetze(k, ['rangliste', i, 'hinweis'], a, n, log)
if LAUT_PRESSE not in d['hinweis']:
    d['hinweis'] = d['hinweis'].rstrip() + ' ' + LAUT_PRESSE
for kk in d['kategorien']:
    for q in kk.get('quellen', []):
        q.setdefault('art', art_fuer(q.get('url'), q.get('titel')))
for q in d.get('warentest_kurz', {}).get('quellen', []):
    q.setdefault('art', art_fuer(q.get('url'), q.get('titel')))
speichere('ab18-maenner-geraete.json', d, e)

# ---------------- Reizstrom/Vibration ----------------
d, e = lade('ab18-reizstrom-vibration.json')
K = {
    'wand-extrem-stark': [
        (['gral', 'warum'], 'Im Kraft-Ranking eines Vergleichsportals liegt die Doxy Die Cast vorn,',
         'Laut einem Vergleichsportal (einzelnes Kraft-Ranking, Herkunft unklar) liegt die Doxy Die Cast vorn,'),
        (['gral', 'warum'], 'Die Akku-Version 3R hat laut Review dieselbe Kraft', 'Die Akku-Version 3R hat laut einem Test-Review (Enhance the UK) dieselbe Kraft'),
        (['preis_leistung', 'warum'], 'In Fachpresse-Tests gilt sie seit Jahren als Maßstab für Kraft. Vice schreibt,',
         'Laut Presse (Reviewed, Vice) seit Jahren der Maßstab für Kraft; Vice schreibt,'),
        (['geheimtipp', 'quelle_konsens'], 'Hinweise in der Fachpresse,', 'Hinweise laut Presse (mindbodygreen, Vice),'),
        (['leiseste', 'db_angabe_oder_hinweis'], 'In einem Vergleich wirkte die Magic Wand', 'Laut einem Review-Vergleich (subjektiv, ohne Messung) wirkte die Magic Wand'),
        (['leiseste', 'db_angabe_oder_hinweis'], 'Die Doxy gilt als die lauteste.', 'Die Doxy gilt laut Presse-Reviews als die lauteste.'),
        (['weitere', 2, 'fuer_wen'], 'im Mumsnet-Test „beste insgesamt“', 'laut Presse (Mumsnet-Vergleich) „beste insgesamt“'),
    ],
    'oszillation-penis': [
        (['gral', 'warum'], 'Ein Reviewer schreibt, es führe schnell zur vollen Erektion.',
         'Laut einem Erfahrungsbericht (Gast-Review bei Joan Price) führt es schnell zur vollen Erektion.'),
        (['geheimtipp', 'warum'], 'Nutzer loben, wie sich die Oszillation anfühlt und wie gut es sitzt.',
         'Laut Kundenstimmen (Trustpilot) fühlt sich die Oszillation gut an und das Gerät sitzt gut.'),
        (['weitere', 1, 'fuer_wen'], 'Laut einem Bericht gibt der Hersteller 15 Jahre Garantie.', 'Laut Presse (ID.nl) gibt der Hersteller 15 Jahre Garantie.'),
    ],
}
for kid, liste in K.items():
    k = kat(d, kid)
    for p, a, n in liste:
        ersetze(k, p, a, n, log)
if LAUT_PRESSE not in d['hinweis']:
    d['hinweis'] = d['hinweis'].rstrip() + ' ' + LAUT_PRESSE
for kk in d['kategorien']:
    for q in kk.get('quellen', []):
        q.setdefault('art', art_fuer(q.get('url'), q.get('titel')))
speichere('ab18-reizstrom-vibration.json', d, e)

# ---------------- Puppen ----------------
d, e = lade('ab18-puppen.json')
K = {
    'ganzkoerper-tpe': [
        (['gral', 'warum'], 'Das Vergleichsportal Innerbody nennt WM Doll seine Lieblingsmarke „für die meisten Menschen“,',
         'Laut Presse (Vergleichsportal Innerbody) ist WM Doll die Lieblingsmarke „für die meisten Menschen“,'),
    ],
    'torso-leicht': [
        (['gral', 'preis_hinweis'], 'laut Testberichten', 'laut Presse-Testberichten (HonestBrandReviews, gesponsert)'),
        (['preis_leistung', 'preis_hinweis'], 'laut einem mit dem Hersteller kooperierenden Testbericht',
         'laut Presse-Testbericht (HonestBrandReviews, mit dem Hersteller kooperierend)'),
        (['geheimtipp', 'preis_hinweis'], '(21,99 US-$ laut Testbericht)', '(21,99 US-$ laut gesponsertem Presse-Testbericht, HonestBrandReviews)'),
    ],
    'ganzkoerper-silikon': [
        (['weitere', 1, 'fuer_wen'], '2021 gab es öffentliche Vorwürfe,', '2021 gab es laut Presse (Inverse) öffentliche Vorwürfe,'),
    ],
    'ausstattung': [
        (['weitere', 3, 'fuer_wen'], 'Eine Analyse fand keinen Beleg', 'Laut einer Analyse (Macmyths) gibt es keinen Beleg'),
    ],
}
for kid, liste in K.items():
    k = kat(d, kid)
    for p, a, n in liste:
        ersetze(k, p, a, n, log)
if LAUT_PRESSE not in d['hinweis']:
    d['hinweis'] = d['hinweis'].rstrip() + ' ' + LAUT_PRESSE
for kk in d['kategorien']:
    for q in kk.get('quellen', []):
        q.setdefault('art', art_fuer(q.get('url'), q.get('titel')))
speichere('ab18-puppen.json', d, e)

print('\n'.join(x for x in log if not x.startswith('ok')) or 'alle Ersetzungen ok')
print(sum(1 for x in log if x.startswith('ok')), 'Ersetzungen')
