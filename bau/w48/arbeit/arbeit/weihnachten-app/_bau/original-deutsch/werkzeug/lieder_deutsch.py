# -*- coding: utf-8 -*-
"""Notensatz-Daten: 8 gemeinfreie deutsche Weihnachtslieder, je Originalfassung (so weit belegt) + heutige Fassung.
Noten in LilyPond-Teilmenge (siehe satz.py). System 1 = rechte Hand, System 2 = linke Hand.
Melodien: aus den Notenbeispielen der Wikipedia-Artikel übernommen (Quelle je Lied), Klaviersätze: eigener Satz.
"""

WP = 'Wikipedia-Notenbeispiel (LilyPond) im Artikel '
CCBYSA = ('Werk gemeinfrei. Notenübertragung nach Wikipedia (Lizenz CC BY-SA 4.0, Autorinnen und Autoren: Wikipedia-Mitwirkende). '
          'Diese Datei (Satz und Begleitung: Weihnachts-App) steht ebenfalls unter CC BY-SA 4.0.')
CCBYSA_KURZ = 'gemeinfrei · Noten nach Wikipedia (CC BY-SA 4.0) · Satz: Weihnachts-App · CC BY-SA 4.0'


def kopf(titel, fassung, komponist, jahr, quelle, begleitung, anders, unsicher):
    return [
        f'Titel: {titel}',
        f'Fassung: {fassung}',
        f'Komponist/Melodie: {komponist}',
        f'Jahr: {jahr}',
        f'Quelle der Fassung: {quelle}',
        f'Begleitung: {begleitung}',
        f'Unterschied zu heute: {anders}',
        f'Unsicher: {unsicher}',
        'Lizenz: ' + CCBYSA,
    ]


def felder(fassung, jahr, quelle, begleitung, anders, unsicher, schwierigkeit):
    return {'fassung': fassung, 'jahr': jahr, 'quelle': quelle, 'begleitung': begleitung,
            'unterschied-zu-heute': anders, 'unsicher': unsicher, 'lizenz': CCBYSA, 'schwierigkeit': schwierigkeit}


def lied(id_, titel, untertitel, komponist, texter, jahr, fassung, quelle, begleitung, anders, unsicher,
         tonart, takt, auftakt, tempo, stimmen, schwierigkeit='leicht', zeilen=(), sprache='deutsch', alla_breve=False):
    return {
        'id': id_, 'titel': titel, 'untertitel': untertitel, 'komponist': komponist, 'texter': texter,
        'bearbeiter': 'Klaviersatz: Weihnachts-App (eigener Satz)', 'lizenz': CCBYSA_KURZ,
        'quelle': quelle, 'kopf': kopf(titel, fassung, komponist, jahr, quelle, begleitung, anders, unsicher),
        'felder': felder(fassung, jahr, quelle, begleitung, anders, unsicher, schwierigkeit),
        'tonart': tonart, 'takt': takt, 'auftakt': auftakt, 'tempo': tempo, 'stimmen': stimmen,
        'zeilen': list(zeilen), 'sprache': sprache, 'alla_breve': alla_breve, 'datum': '2026-11-29',
    }


def S(system, stimme, noten, rel=None, text=None, sprache=None):
    d = {'system': system, 'stimme': stimme, 'noten': noten, 'rel': rel, 'text': text}
    if sprache:
        d['sprache'] = sprache
    return d


LIEDER = []

# ═════════════════════════ 1. Stille Nacht ═════════════════════════
SN_ANDERS = ('Original: zwei Singstimmen und Gitarre, D-Dur, 6/8; Melodie verziert (Wechselnoten bei „Alles schläft“ und '
             '„einsam wacht“, Doppelschlag bei „Stille“, „traute“, „Knab’“), Pause nach jedem „Nacht“ statt langem Ton, die Steigerung '
             '„Schlafe in himmlischer Ruh“ liegt eine Terz tiefer (cis–cis–cis–e–d–cis statt e–e–g–e–cis). '
             'Text: „Nur das traute heilige Paar“, „Holder Knab’ im lockigten Haar“, „Schlafe“. '
             'Heute: eine Stimme, schlichterer Rhythmus, „hochheilige Paar“, „Holder Knabe im lockigen Haar“, „Schlaf“; Tonart in Liederbüchern meist C-, B- oder D-Dur.')
SN_QUELLE_O = (WP + '„Stille Nacht, heilige Nacht“ (de.wikipedia.org, Abschnitt „Originalmelodie“; gleich im englischen Artikel „Silent Night“, Abschnitt „Original melody“). '
               'Laut Artikel ist Grubers Urschrift vom 24. 12. 1818 verschollen; das älteste erhaltene Autograph schrieb Joseph Mohr um 1820/25 '
               '(D-Dur, 6/8, 2 Stimmen, Gitarre; Salzburg Museum).')
LIEDER.append(lied(
    'stille-nacht-original', 'Stille Nacht! Heilige Nacht!', 'Originalmelodie für zwei Stimmen und Gitarre (Klavierübertragung)',
    'Franz Xaver Gruber (1818)', 'Joseph Mohr (1816)', '1818 (Urschrift verschollen); älteste erhaltene Handschrift um 1820/25',
    'Originalfassung, so weit überliefert: beide Singstimmen wie im Wikipedia-Notenbeispiel „Originalmelodie“',
    SN_QUELLE_O,
    'Rechte Hand: beide Singstimmen notengetreu. Linke Hand: ersetzt die Gitarre im Gitarrenstil (Bass – Akkord – Akkord) mit den Harmonien D, A7, G – '
    'eigener Satz, die Gitarrenstimme des Autographs lag nicht vor.',
    SN_ANDERS,
    'Welche Handschrift das Wikipedia-Notenbeispiel genau wiedergibt, nennt der Artikel nicht. Gitarrenstimme nicht originalgetreu (eigener Satz). '
    'Bindebögen über den Doppelnoten ergänzt (im Notenbeispiel als Balken notiert). Tempoangabe redaktionell.',
    2, (6, 8), 0, ('Ruhig, wiegend', 'quarter', True, 44, 66), [
        S(1, 1, "a8.( h16) a8 fis4 h8\\rest | a8. h16 a8 fis4 h8\\rest | e8.( dis16) e8 cis4 h8\\rest | d8.( cis16) d8 a4 h8\\rest | "
                "h4 h8 d8.( cis16) h8 | a8. h16 a8 fis4 h8\\rest | h4 h8 d8.( cis16) h8 | a8. h16 a8 fis4 h8\\rest | "
                "cis8. cis16 cis8 e8. d16 cis8 | d4.( fis4) h,8\\rest | d8. a16 fis8 a8. g16 e8 | d4.~ d4 h'8\\rest", rel="c''",
          text="Stil -- _ le Nacht! Hei -- li -- ge Nacht! Al -- _ les schläft; ein -- _ sam wacht "
               "Nur das trau -- _ te hei -- li -- ge Paar. Hol -- der Knab’ _ im lo -- ckig -- ten Haar, "
               "Schla -- fe in himm -- li -- scher Ruh! _ Schla -- fe in himm -- li -- scher Ruh!"),
        S(1, 2, "fis8.( g16) fis8 d4 s8 | fis8. g16 fis8 d4 s8 | g8.( fis16) g8 e4 s8 | fis8.( e16) fis8 fis4 s8 | "
                "g4 g8 h8.( a16) g8 | fis8. g16 fis8 d4 s8 | g4 g8 h8.( a16) g8 | fis8. g16 fis8 d4 s8 | "
                "e8. e16 e8 g8. fis16 e8 | fis4.( a4) s8 | fis8. fis16 d8 fis8. e16 cis8 | d4.~ d4 s8", rel="c'"),
        S(2, 5, "d8 <fis a> q a,8 <fis a> q | d8 <fis a> q a,8 <fis a> q | a,8 <e g> q e,8 <e g> q | d8 <fis a> q a,8 <fis a> q | "
                "g,8 <g h> q d8 <g h> q | d8 <fis a> q a,8 <fis a> q | g,8 <g h> q d8 <g h> q | d8 <fis a> q a,8 <fis a> q | "
                "a,8 <e g> q e,8 <e g> q | d8 <fis a> q a,8 <fis a> q | d8 <fis a> q a,8 <e g> q | d8 <fis a> q <d, d>4 r8"),
    ], schwierigkeit='mittel', zeilen=(4, 8)))

LIEDER.append(lied(
    'stille-nacht-standard', 'Stille Nacht, heilige Nacht', 'heute übliche Fassung (Klavier)',
    'Franz Xaver Gruber (1818)', 'Joseph Mohr (1816)', 'heutige Form (seit dem 19. Jh. verbreitet)',
    'Heute übliche Melodie- und Textfassung, D-Dur, 6/8',
    WP + '„Silent Night“ (en.wikipedia.org), Notenbeispiel „Contemporary“ (dort in C notiert und nach D-Dur transponiert dargestellt); '
    'Text der 1. Strophe in heute üblicher Form.',
    'Rechte Hand Melodie, linke Hand Bass + Akkord je halber Takt (eigener Satz).',
    SN_ANDERS, 'Tonart in Liederbüchern unterschiedlich (oft C- oder B-Dur); hier D-Dur wie das Original, damit man vergleichen kann. Tempoangabe redaktionell.',
    2, (6, 8), 0, ('Ruhig', 'quarter', True, 46, 69), [
        S(1, 1, "a8.( h16) a8 fis4. | a8. h16 a8 fis4. | e'4 e8 cis4. | d4 d8 a4. | h4 h8 d8. cis16 h8 | a8. h16 a8 fis4. | "
                "h4 h8 d8. cis16 h8 | a8. h16 a8 fis4. | e'4 e8 g8. e16 cis8 | d4.( fis4) r8 | d8.( a16) fis8 a8. g16 e8 | d4.~ d4 r8", rel="c''",
          text="Stil -- _ le Nacht, hei -- li -- ge Nacht! Al -- les schläft, ein -- sam wacht "
               "nur das trau -- te hoch -- hei -- li -- ge Paar. Hol -- der Kna -- be im lo -- cki -- gen Haar, "
               "schlaf in himm -- li -- scher Ruh, _ schlaf _ in himm -- li -- scher Ruh!"),
        S(2, 5, "d4. <fis a>4. | d4. <fis a>4. | a,4. <g cis'>4. | d4. <fis a>4. | g,4. <g h>4. | d4. <fis a>4. | "
                "g,4. <g h>4. | d4. <fis a>4. | a,4. <g cis'>4. | d4. <fis a>4. | d4. <e g cis'>4. | <d, a, d>4.~ q4 r8"),
    ], zeilen=(4, 8)))

# ═════════════════════════ 2. O Tannenbaum ═════════════════════════
OT_MEL = ("d8 | g8. g16 g4 a | h8. h16 h4. h8 | a h c4 fis, | a g r8 d'8 | d h e4. d8 | d c c4. c8 | c a d4. c8 | c h h4 r8 "
          "d,8 | g8. g16 g4 a | h8. h16 h4. h8 | a h c4 fis, | a g r8")
OT_ANDERS = ('Anschütz 1824 (Erstdruck): „Wie treu sind deine Blätter“ (aus Zarnacks Liebeslied 1819, Treue des Baums gegen Untreue der Geliebten); '
             'heute meist „Wie grün sind deine Blätter“ (im 20. Jh. durchgesetzt). Die Melodie ist eine ältere Volksweise.')
OT_QUELLE = (WP + '„O Tannenbaum“ (de.wikipedia.org, Abschnitt „Melodie“; Text nach dem Erstdruck 1824 laut Artikel). '
             'Laut Artikel unterlegten Zarnack und Anschütz ihre Texte einer Volksweise aus dem Mildheimischen Liederbuch (1799, „Es lebe hoch der Zimmermannsgeselle“); '
             'später setzte sich die Melodie des Studentenlieds „Lauriger Horatius“ durch.')
LIEDER.append(lied(
    'o-tannenbaum-original', 'O Tannenbaum', 'Text nach dem Erstdruck 1824 („Wie treu sind deine Blätter“)',
    'Volksweise', 'August Zarnack (1819) / Ernst Anschütz (1824)', '1824',
    'Text der 1. Strophe nach Anschütz’ Erstdruck 1824; Melodie in der überlieferten Form, schlichter Satz (Melodie mit gehaltenen Akkorden)',
    OT_QUELLE,
    'Rechte Hand Melodie, linke Hand gehaltene Akkorde (eigener Satz; zum Erstdruck ist keine Begleitung überliefert, die hier vorlag).',
    OT_ANDERS,
    'Ob Anschütz 1824 genau diese Melodiefassung druckte, ist nicht geprüft: Wikipedia nennt die Volksweise von 1799 und sagt, später habe sich die '
    '„Lauriger Horatius“-Melodie durchgesetzt; das Notenbeispiel zeigt die heutige Melodie. Form A–B–A ausgeschrieben (statt Da capo). Tempoangabe redaktionell.',
    1, (3, 4), 4, ('Gemächlich', 'quarter', False, 92, 92), [
        S(1, 1, OT_MEL, rel="c'",
          text="O Tan -- nen -- baum, o Tan -- nen -- baum! Wie treu sind dei -- ne Blät -- ter; "
               "du grünst nicht nur zur Som -- mer -- zeit, nein, auch im Win -- ter, wenn es schneit. "
               "O Tan -- nen -- baum, o Tan -- nen -- baum, wie treu sind dei -- ne Blät -- ter."),
        S(2, 5, "r8 | <g, d>2 <fis, d>4 | <g, d>2. | <a, e>2 <fis, c>4~ | q4 <g, d>4 r4 | <g, f>4 <c e>2 | <d a c'>2. | <d fis c'>2. | <g, d>2 r4 | "
                "<g, d>2 <fis, d>4 | <g, d>2. | <a, e>2 <fis, c>4~ | q4 <g, d>4 r8"),
    ], zeilen=(5, 9)))

LIEDER.append(lied(
    'o-tannenbaum-standard', 'O Tannenbaum', 'heute übliche Fassung („Wie grün sind deine Blätter“)',
    'Volksweise', 'August Zarnack (1819) / Ernst Anschütz (1824), heutige Textform', 'heutige Form',
    'Heute übliche Melodie- und Textfassung, G-Dur, 3/4',
    OT_QUELLE + ' Text der 1. Strophe in heute üblicher Form („grün“).',
    'Rechte Hand Melodie, linke Hand Walzer-Begleitung Bass – Akkord – Akkord (eigener Satz).',
    OT_ANDERS, 'Tempoangabe redaktionell.',
    1, (3, 4), 4, ('Gemächlich', 'quarter', False, 96, 96), [
        S(1, 1, OT_MEL, rel="c'",
          text="O Tan -- nen -- baum, o Tan -- nen -- baum, wie grün sind dei -- ne Blät -- ter! "
               "Du grünst nicht nur zur Som -- mer -- zeit, nein, auch im Win -- ter, wenn es schneit. "
               "O Tan -- nen -- baum, o Tan -- nen -- baum, wie grün sind dei -- ne Blät -- ter!"),
        S(2, 5, "r8 | g,4 <h, d>4 <a, d fis>4 | g,4 <h, d>4 q4 | a,4 <c e>4 <fis, c d>4 | <d fis c'>4 <g, d>4 r4 | "
                "<g, f>4 <c e g>4 q4 | d4 <fis c'>4 q4 | a,4 <fis c'>4 q4 | g,4 <h, d>4 r4 | "
                "g,4 <h, d>4 <a, d fis>4 | g,4 <h, d>4 q4 | a,4 <c e>4 <fis, c d>4 | <d fis c'>4 <g, d>4 r8"),
    ], zeilen=(5, 9)))

# ═════════════════════════ 3. O du fröhliche ═════════════════════════
ODF_MEL_O = ("g2 a | g4. f8 e4( f) | g2 a | g4. f8 e4( f) | g2 g | a h4 c | h2 a | g1 | "
             "d4.( e8) d4 e | f4.( g8) f2 | e4.( f8) e4 f | g4.( a8) g2 | c4( h) a( g) | c a g( f) | e2 d | c1")
ODF_MEL = ("g2 a | g4. f8 e4( f) | g2 a | g4. f8 e4( f) | g2 g | a h4 c | h2 a | g1 | "
           "d4.( e8) d4 e | f4.( g8) f2 | e4.( f8) e4 f | g4.( a8) g2 | c4( h) a( g) | c a g f | e2 d | c1")
ODF_ANDERS = ('Falks Urfassung (spätestens 1816) war ein „Allerdreifeiertagslied“: je eine Strophe für Weihnachten, Ostern und Pfingsten. '
              'Strophe 1 im Druck: „O du fröliche …“ und am Schluss „Freue, freue dich, Christenheit!“ (ohne „o“). '
              'Heute: drei Weihnachtsstrophen (Strophen 2 und 3 von Heinrich Holzschuher, 1826), Schluss „Freue, freue dich, o Christenheit!“. '
              'Die Melodie ist das Marienlied „O sanctissima“, ältester bekannter Druck 1792 (London, „Sicilian mariner’s hymn“, zwei Stimmen mit Bass).')
ODF_QUELLE = (WP + '„O du fröhliche“ (de.wikipedia.org, Abschnitt „Melodie“); Text der Urfassung nach dem dort wiedergegebenen Druck (Falk). '
              'Erstdruck des Textes laut Artikel im „Zweiten Bericht“ der „Gesellschaft der Freunde in der Noth“ (abgeschlossen 30. 1. 1817).')
LIEDER.append(lied(
    'o-du-froehliche-original', 'O du fröhliche', 'Urfassung: Johannes Daniel Falks „Allerdreifeiertagslied“, 1. Strophe (im Druck „O du fröliche“)',
    'Melodie: „O sanctissima“ (Druck 1792)', 'Johannes Daniel Falk (1816)', '1816 (Text); Melodiedruck 1792',
    'Urfassung des Textes (1. Strophe, Schreibung des Drucks), Melodie mit Generalbass-artiger Basslinie',
    ODF_QUELLE,
    'Rechte Hand Melodie, linke Hand eine einfache Basslinie (eigener Satz; der Druck von 1792 hatte laut einer Repertoire-Notiz (London Gallery Quire) zwei Singstimmen und Bass – diese lagen hier nicht vor).',
    ODF_ANDERS,
    'Tonart und Taktart des Drucks von 1792 nicht geprüft (hier C-Dur, 2/2 wie im Wikipedia-Notenbeispiel). '
    'Verteilung von „dich“ auf zwei Töne in der letzten Zeile ist angenommen (dem Urtext fehlt das „o“). Tempoangabe redaktionell.',
    0, (2, 2), 0, ('Feierlich', 'half', False, 60, 120), [
        S(1, 1, ODF_MEL_O, rel="c''",
          text="O du frö -- li -- che, _ o du se -- li -- ge, _ gna -- den -- brin -- gen -- de Weih -- nachts -- zeit! "
               "Welt _ ging ver -- lo -- _ ren, Christ _ ist ge -- bo -- _ ren: Freu -- _ e, _ freu -- e dich, _ Chri -- sten -- heit!"),
        S(2, 5, "c2 f, | c2 e | c2 f, | e2 g, | c2 e | f2 g | h,2 d | g,1 | g,2 h, | d2 g, | c1 | e2 c | e2 f | a,2 g, | c2 g, | c1"),
    ], zeilen=(4, 8, 12), alla_breve=True))

LIEDER.append(lied(
    'o-du-froehliche-standard', 'O du fröhliche', 'heute übliche Fassung (Klavier)',
    'Melodie: „O sanctissima“ (Druck 1792)', 'Johannes Daniel Falk (1816), heutige Textform', 'heutige Form (seit Holzschuher 1826/29)',
    'Heute übliche Melodie- und Textfassung, C-Dur, 2/2',
    ODF_QUELLE + ' Text der 1. Strophe in heutiger Form.',
    'Rechte Hand Melodie, linke Hand Akkorde in halben Noten (eigener Satz).',
    ODF_ANDERS, 'Tonart in Gesangbüchern unterschiedlich; hier C-Dur wie im Wikipedia-Notenbeispiel. Tempoangabe redaktionell.',
    0, (2, 2), 0, ('Feierlich', 'half', False, 60, 120), [
        S(1, 1, ODF_MEL, rel="c''",
          text="O du fröh -- li -- che, _ o du se -- li -- ge, _ gna -- den -- brin -- gen -- de Weih -- nachts -- zeit! "
               "Welt _ ging ver -- lo -- _ ren, Christ _ ist ge -- bo -- _ ren: Freu -- _ e, _ freu -- e dich, o Chri -- sten -- heit!"),
        S(2, 5, "<c e g>2 <c f a> | <c e g>1 | <c e g>2 <c f a> | <c e g>2 <h, f g> | <c e g>1 | <c f a>2 <h, d g> | <h, d g>2 <c d fis> | <h, d g>1 | "
                "<h, f g>1 | <g, h, f>1 | <c e g>1 | <c e g>2 <e g c'> | <e g c'>2 <f a c'> | <f a c'>2 <g, h, f> | <c e g>2 <h, f g> | <c, c g>1"),
    ], zeilen=(4, 8, 12), alla_breve=True))

# ═════════════════════════ 4. Leise rieselt der Schnee ═════════════════════════
LR_MEL = "h4 h8 a h a | g4.~ g4 r8 | g4 e8 g fis e | d4.~ d4 r8 | a'8 gis a c h a | g4.~ g4 r8 | a8. e16 e8 fis e fis | g4.~ g4 r8"
LR_ANDERS = ('Ebels „Weihnachtsgruß“ (Gesammelte Gedichte, 1895) hat „Still und starr liegt der See“ und „Freue Dich“; '
             'heute meist „still und starr ruht der See“. Ebels eigene Veröffentlichung enthält nur den Text, keine Noten.')
LR_QUELLE = (WP + '„Leise rieselt der Schnee“ (de.wikipedia.org, Abschnitt „Melodie“; gleich im englischen Artikel). '
             'Text der Urfassung nach Ebels „Gesammelten Gedichten“ (1895), wie im Artikel wiedergegeben.')
LIEDER.append(lied(
    'leise-rieselt-der-schnee-original', 'Leise rieselt der Schnee', 'Text nach Eduard Ebels „Weihnachtsgruß“ (1895)',
    'Melodie: überliefert (Ebel zugeschrieben, unbelegt)', 'Eduard Ebel (1895)', '1895 (Text)',
    'Urtext der 1. Strophe (Ebel 1895) mit der überlieferten Melodie, schlichter Satz',
    LR_QUELLE,
    'Rechte Hand Melodie, linke Hand gehaltene Akkorde (eigener Satz).',
    LR_ANDERS,
    'Wer die Melodie schrieb und wann sie zuerst gedruckt wurde, ist unbelegt (Ebels Buch enthält nur den Text). '
    'Die Melodie ist daher die heute überlieferte, keine belegte Erstfassung. Tempoangabe redaktionell.',
    1, (6, 8), 0, ('Ruhig', 'quarter', True, 44, 66), [
        S(1, 1, LR_MEL, rel="c''",
          text="Lei -- se rie -- selt der Schnee, Still und starr liegt der See, weih -- nacht -- lich glän -- zet der Wald: "
               "Freu -- e Dich, Christ -- kind kommt bald."),
        S(2, 5, "<g, d>2. | <g, h, d>2. | <c e>4. <a, e>4. | <g, d>2. | <d fis c'>2. | <g, h, d>2. | <a, e>4. <d fis c'>4. | <g, d g>2."),
    ], zeilen=(4,)))

LIEDER.append(lied(
    'leise-rieselt-der-schnee-standard', 'Leise rieselt der Schnee', 'heute übliche Fassung (Klavier)',
    'Melodie: überliefert (Ebel zugeschrieben, unbelegt)', 'Eduard Ebel (1895), heutige Textform', 'heutige Form',
    'Heute übliche Melodie- und Textfassung, G-Dur, 6/8',
    LR_QUELLE + ' Text der 1. Strophe in heute üblicher Form („ruht der See“).',
    'Rechte Hand Melodie, linke Hand Bass + Akkord je halber Takt (eigener Satz).',
    LR_ANDERS, 'Tempoangabe redaktionell.',
    1, (6, 8), 0, ('Ruhig', 'quarter', True, 46, 69), [
        S(1, 1, LR_MEL, rel="c''",
          text="Lei -- se rie -- selt der Schnee, still und starr ruht der See, weih -- nacht -- lich glän -- zet der Wald: "
               "Freu -- e dich, Christ -- kind kommt bald!"),
        S(2, 5, "g,4. <h, d g>4. | g,4. <h, d g>4. | <c e g>4. <a, c e>4. | g,4. <h, d g>4. | d4. <fis a c'>4. | g,4. <h, d g>4. | "
                "<a, c e>4. <d fis c'>4. | <g, d g>2."),
    ], zeilen=(4,)))

# ═════════════════════════ 5. Es ist ein Ros entsprungen ═════════════════════════
ROS_S = ("c2 | c4 c d c | c2 a | bes a4 g~ | g f2 e4 | f2 c'2 | c4 c d c | c2 a | bes a4 g~ | g f2 e4 | "
         "f2 r4 a | g e f d | c2 r4 c' | c c d c | c2 a | bes a4 g~ | g f2 e4 | f2")
ROS_A = ("a2 | a4 f f f | e2 d | d c4 c | d4.( a8) c2 | c a'2 | a4 f f f | e2 d | d c4 c | d4.( a8) c2 | "
         "c r4 f | d c c b | c8( d e4) r e | g f f f | e2 d | d f4 d | e( f g) c, | c2")
ROS_T = ("c2 | c4 a bes a | g2 f | f a4 c | bes( a2) g4 | a2 c2 | c4 a bes a | g2 f | f a4 c | bes( a2) g4 | "
         "a2 r4 c | bes a a g | g2 r4 g | g a bes a | g2 fis | g c4 bes | a2 g | a2")
ROS_B = ("f2 | f4 f bes f | c2 d | bes f'4 e | d2 c | f, f'2 | f4 f bes f | c2 d | bes f'4 e | d2 c | "
         "f, r4 f' | g a f g | c,2 r4 c | e f bes, f' | c2 d | g, a4 bes | c2 c | f,2")
ROS_ANDERS = ('Praetorius 1609 (Musae Sioniae VI, Nr. 53): vierstimmiger Chorsatz, ohne Taktstriche gedruckt; Text „als uns die Alten sungen, '
              'aus Jesse kam die Art“. Heute (Gesangbücher): „wie uns die Alten sungen, von Jesse kam die Art“; '
              'meist wird derselbe Praetorius-Satz gesungen. Die Melodie selbst ist älter (Speyerer Gebetbuch 1599).')
ROS_QUELLE = (WP + '„Es ist ein Ros entsprungen“ (de.wikipedia.org; vierstimmiger Satz von Michael Praetorius, gleich im englischen Artikel). '
              'Text 1609 nach der im Artikel wiedergegebenen wissenschaftlichen Transkription (Historisch-kritisches Liederlexikon), Schreibung modernisiert.')
LIEDER.append(lied(
    'es-ist-ein-ros-entsprungen-original', 'Es ist ein Ros entsprungen', 'Satz: Michael Praetorius, Musae Sioniae VI (1609), vierstimmig',
    'Satz: Michael Praetorius (1609); Melodie: Speyer 1599', 'Speyerer Gebetbuch (1599) / Praetorius (1609)', '1609',
    'Vierstimmiger Originalsatz von Praetorius in moderner Notation (Violin-/Bassschlüssel, Taktstriche, F-Dur)',
    ROS_QUELLE,
    'Rechte Hand Sopran + Alt, linke Hand Tenor + Bass – alle vier Stimmen notengetreu nach dem Notenbeispiel; Wiederholung ausgeschrieben. Takt 3–4 und 8–9: Alt und Tenor singen kurz denselben Ton (c1 bzw. a) – am Klavier die Taste nur einmal anschlagen.',
    ROS_ANDERS,
    'Alt Takt 3 und 8: deutsches Notenbeispiel „d c4 c“, englisches „d c2“ – hier die deutsche Lesart. Originalnotation (Schlüssel, Notenwerte, '
    'Taktstriche) von 1609 nicht selbst eingesehen; modern übertragen wie im Notenbeispiel (4/4 mit Überbindungen). Tempoangabe redaktionell.',
    -1, (4, 4), 16, ('Ruhig fließend', 'half', False, 50, 100), [
        S(1, 1, ROS_S, rel="c''", sprache='nederlands',
          text="Es ist ein Ros ent -- sprun -- gen aus ei -- ner Wur -- zel zart, als uns die Al -- ten sun -- gen, aus Jes -- se kam die Art, "
               "und hat ein Blüm -- lein bracht mit -- ten im kal -- ten Win -- ter, wohl zu der hal -- ben Nacht."),
        S(1, 2, ROS_A, rel="c''", sprache='nederlands'),
        S(2, 5, ROS_T, rel="c'", sprache='nederlands'),
        S(2, 6, ROS_B, rel="c", sprache='nederlands'),
    ], schwierigkeit='mittel', zeilen=(5, 10, 14)))

LIEDER.append(lied(
    'es-ist-ein-ros-entsprungen-standard', 'Es ist ein Ros entsprungen', 'heute übliche Fassung (Klavier, nach Praetorius)',
    'Satz: Michael Praetorius (1609); Melodie: Speyer 1599', 'Speyerer Gebetbuch (1599), heutige Textform', 'heutige Form',
    'Heute übliche Text- und Melodiefassung mit Praetorius’ Harmonien, leichter: ohne Tenor',
    ROS_QUELLE + ' Text der 1. Strophe in heutiger Form.',
    'Rechte Hand Melodie + Alt, linke Hand Bass (Praetorius’ Stimmen, Tenor weggelassen – leichter spielbar).',
    ROS_ANDERS, 'Tempoangabe redaktionell.',
    -1, (4, 4), 16, ('Ruhig fließend', 'half', False, 50, 100), [
        S(1, 1, ROS_S, rel="c''", sprache='nederlands',
          text="Es ist ein Ros ent -- sprun -- gen aus ei -- ner Wur -- zel zart, wie uns die Al -- ten sun -- gen, von Jes -- se kam die Art "
               "und hat ein Blüm -- lein bracht mit -- ten im kal -- ten Win -- ter wohl zu der hal -- ben Nacht."),
        S(1, 2, ROS_A, rel="c''", sprache='nederlands'),
        S(2, 5, ROS_B, rel="c", sprache='nederlands'),
    ], schwierigkeit='mittel', zeilen=(5, 10, 14)))

# ═════════════════════════ 6. Ihr Kinderlein, kommet ═════════════════════════
IK_MEL = ("a8 | a4 fis8 a | a4 fis8 a | g4 e8 g | fis4 r8 a | a4 fis8 a | a4 fis8 a | g4 e8 g | fis4 r8 fis | "
          "e4 e8 e | g4 g8 g | fis4 fis8 fis | h4 r8 h | a4 a8 a | d4 a8 fis | g4 e8 cis | d4.")
IK_TEXT = ("Ihr Kin -- der -- lein, kom -- met, o kom -- met doch all! Zur Krip -- pe her kom -- met in Beth -- le -- hems Stall "
           "und seht, was in die -- ser hoch -- hei -- li -- gen Nacht der Va -- ter im Him -- mel für Freu -- de uns macht!")
IK_ANDERS = ('Text: Christoph von Schmid, „Die Kinder bey der Krippe“ (um 1808/10, Erstdruck 1811), ursprünglich acht Strophen. '
             'Melodie: Johann Abraham Peter Schulz 1794 für Beckers Frühlingslied „Wie reizend, wie wonnig“. Friedrich Hermann Eickhoff legte 1829 '
             'Schmids Text auf diese Melodie und veränderte beim Druck 1832 die Schlusswendung; so steht sie im Evangelischen Gesangbuch (EG 43). '
             'Das Gotteslob (GL 248) nimmt die Fassung von 1794 mit dem unveränderten Schluss.')
IK_QUELLE = WP + '„Ihr Kinderlein, kommet“ (de.wikipedia.org, Abschnitt „Melodie und Liedtext“; gleich im englischen Artikel).'
LIEDER.append(lied(
    'ihr-kinderlein-kommet-original', 'Ihr Kinderlein, kommet', '„Die Kinder bey der Krippe“ – Melodie von J. A. P. Schulz, schlichter Satz',
    'Johann Abraham Peter Schulz (1794)', 'Christoph von Schmid (um 1808/10)', '1794 (Melodie), 1811 (Erstdruck Text)',
    'Älteste hier erreichbare Notenfassung (nicht die belegte Erstfassung), schlichter zweistimmiger Satz (Melodie + Bass)',
    IK_QUELLE,
    'Rechte Hand Melodie, linke Hand einfache Basslinie in Vierteln (eigener Satz, im Stil der „Lieder im Volkston“ – keine Originalbegleitung).',
    IK_ANDERS,
    'Die Schlusswendung von 1794 (GL 248) lag hier nicht vor; das Wikipedia-Notenbeispiel sagt nicht, ob es die Fassung 1794 oder 1832 zeigt. '
    'Diese Datei ist daher NICHT nachweislich die Erstfassung – Melodie wie im Notenbeispiel. Tempoangabe redaktionell.',
    2, (2, 4), 4, ('Freudig', 'quarter', False, 80, 80), [
        S(1, 1, IK_MEL, rel="a'", text=IK_TEXT),
        S(2, 5, "r8 | d4 a, | d4 fis | a,4 cis | d4 r4 | d4 a, | d4 fis | a,4 cis | d4 r4 | a,4 cis | a,4 e | d4 fis | g,4 h, | "
                "fis,4 a, | d4 fis | a,4 cis | d4."),
    ], zeilen=(5, 9, 13)))

LIEDER.append(lied(
    'ihr-kinderlein-kommet-standard', 'Ihr Kinderlein, kommet', 'heute übliche Fassung (Klavier)',
    'Johann Abraham Peter Schulz (1794)', 'Christoph von Schmid (um 1808/10)', 'heutige Form',
    'Heute übliche Melodie- und Textfassung, D-Dur, 2/4',
    IK_QUELLE,
    'Rechte Hand Melodie, linke Hand Bass + Akkord (eigener Satz).',
    IK_ANDERS, 'Ob die Schlusswendung der EG- (1832) oder der GL-Fassung (1794) entspricht, nennt die Quelle nicht. Tempoangabe redaktionell.',
    2, (2, 4), 4, ('Freudig', 'quarter', False, 84, 84), [
        S(1, 1, IK_MEL, rel="a'", text=IK_TEXT),
        S(2, 5, "r8 | d4 <fis a> | d4 <fis a> | a,4 <g cis'> | d4 <fis a> | d4 <fis a> | d4 <fis a> | a,4 <g cis'> | d4 <fis a> | "
                "a,4 <g cis'> | a,4 <g cis'> | d4 <fis a> | g,4 <g h> | d4 <fis a> | fis,4 <a d'> | a,4 <e g> | <d, d>4."),
    ], zeilen=(5, 9, 13)))

# ═════════════════════════ 7. Alle Jahre wieder ═════════════════════════
AJ_MEL = "a4. h8 a4 g | fis2 e | d4 e8( fis) g4 fis | e2. r4 | fis4 a h a | d2 cis4( h) | a g8( fis) g4 a | fis2. r4"
AJ_TEXT = "Al -- le Jah -- re wie -- der kommt das _ Chri -- stus -- kind auf die Er -- de nie -- der, _ wo wir _ Men -- schen sind."
AJ_ANDERS = ('Text: Wilhelm Hey 1837 („Noch funfzig Fabeln für Kinder“), Melodie: Friedrich Silcher 1842 (Zwölf Kinderlieder aus dem Anhange des '
             'Speckter’schen Fabelbuches). Die 1. Strophe lautet damals wie heute gleich. Es gibt weitere Melodien (Ernst Anschütz; Christian Heinrich Rinck 1827).')
AJ_QUELLE = WP + '„Alle Jahre wieder“ (de.wikipedia.org, Abschnitt „Text und Melodie“; gleich im englischen Artikel).'
LIEDER.append(lied(
    'alle-jahre-wieder-original', 'Alle Jahre wieder', 'Melodie Friedrich Silcher (1842), schlichter Satz',
    'Friedrich Silcher (1842)', 'Wilhelm Hey (1837)', '1842 (Melodie), 1837 (Text)',
    'Älteste hier erreichbare Notenfassung (nicht der eingesehene Erstdruck), schlichter zweistimmiger Satz (Melodie + Bass)',
    AJ_QUELLE,
    'Rechte Hand Melodie, linke Hand einfache Basslinie (eigener Satz, keine Originalbegleitung).',
    AJ_ANDERS,
    'Silchers Erstdruck 1842 (Tonart, Begleitung, Einzelheiten) lag hier nicht vor; Melodie wie im Wikipedia-Notenbeispiel. Tempoangabe redaktionell.',
    2, (4, 4), 0, ('Ruhig', 'quarter', False, 88, 88), [
        S(1, 1, AJ_MEL, rel="a'", text=AJ_TEXT),
        S(2, 5, "d2 a, | d2 cis | h,2 g,4 a, | a,2. r4 | d2 g,4 fis, | h,2 a, | fis,4 g, a,2 | d2. r4"),
    ], zeilen=(4,)))

LIEDER.append(lied(
    'alle-jahre-wieder-standard', 'Alle Jahre wieder', 'heute übliche Fassung (Klavier)',
    'Friedrich Silcher (1842)', 'Wilhelm Hey (1837)', 'heutige Form',
    'Heute übliche Melodie- und Textfassung, D-Dur, 4/4',
    AJ_QUELLE,
    'Rechte Hand Melodie, linke Hand Bass + Akkord (eigener Satz).',
    AJ_ANDERS, 'Tempoangabe redaktionell.',
    2, (4, 4), 0, ('Ruhig', 'quarter', False, 92, 92), [
        S(1, 1, AJ_MEL, rel="a'", text=AJ_TEXT),
        S(2, 5, "d4 <fis a> a, <g cis'> | d4 <fis a> a, <a cis'> | d4 <fis a> g, <fis a> | a,4 <a cis'> e <a cis'> | "
                "d4 <fis a> g, <fis a> | d4 <fis a d'> a, <g cis'> | d4 <fis a> a, <g cis'> | d4 <fis a> <d, d>2"),
    ], zeilen=(4,)))

# ═════════════════════════ 8. Kling, Glöckchen ═════════════════════════
KG_MEL = ("c4 a8 b | c16 d c d c4 | b4 g8 c8 | a2 | g8 g a f | a4 g | b8 b c g | b4 a | "
          "g8 g a h | c4 g | a8 d c h | d4 c | c4 a8 b | c16 d c d c4 | b4 g8 c8 | a2")
KG_TEXT = ("Kling, Glöck -- chen, klin -- ge -- lin -- ge -- ling, kling, Glöck -- chen, kling! "
           "Lasst mich ein, ihr Kin -- der, ist so kalt der Win -- ter, öff -- net mir die Tü -- ren, lasst mich nicht er -- frie -- ren! "
           "Kling, Glöck -- chen, klin -- ge -- lin -- ge -- ling, kling, Glöck -- chen, kling!")
KG_ANDERS = ('Text: Karl Enslin, „Christkindchens Einlass“, Erstdruck 1854 (Benedikt Widmanns „Liederquelle“, Heft 2). Die Melodie dieser Erstausgabe '
             'schrieb Wilhelm Speyer – sie ist NICHT die heute gesungene. Die heutige Melodie ist anonym und ab 1862 belegt (Sammlung Heinrich Oberhoffer, '
             '„mit wenigen Abweichungen“); die Zuschreibung an Benedikt Widmann beruht offenbar auf einer Verwechslung.')
KG_QUELLE = WP + '„Kling, Glöckchen, klingelingeling“ (de.wikipedia.org, Abschnitt „Melodie“).'
LIEDER.append(lied(
    'kling-gloeckchen-original', 'Kling, Glöckchen, klingelingeling', 'überlieferte Volksweise, schlichter Satz (Erstfassung 1854 nicht verfügbar)',
    'Volksweise (Komponist unbekannt, belegt ab 1862)', 'Karl Enslin (1854)', '1854 (Text), Melodie ab 1862 belegt',
    'Heute überlieferte Melodie in schlichtem zweistimmigem Satz – NICHT die Erstfassung von 1854 (Melodie von Wilhelm Speyer, hier nicht vorhanden)',
    KG_QUELLE,
    'Rechte Hand Melodie, linke Hand einfache Basslinie (eigener Satz).',
    KG_ANDERS,
    'Speyers Melodie von 1854 und die Fassung von 1862 lagen hier nicht vor; die Datei zeigt die heute überlieferte Melodie. Tempoangabe redaktionell.',
    -1, (2, 4), 0, ('Heiter', 'quarter', False, 84, 84), [
        S(1, 1, KG_MEL, rel="c''", text=KG_TEXT),
        S(2, 5, "f2 | a,2 | c4 e | f2 | e4 f | f4 c | e2 | c4 f | e4 d | c2 | fis4 g | g,4 c | f2 | a,2 | c4 e | f,2"),
    ], zeilen=(4, 8, 12)))

LIEDER.append(lied(
    'kling-gloeckchen-standard', 'Kling, Glöckchen, klingelingeling', 'heute übliche Fassung (Klavier)',
    'Volksweise (Komponist unbekannt, belegt ab 1862)', 'Karl Enslin (1854)', 'heutige Form',
    'Heute übliche Melodie- und Textfassung, F-Dur, 2/4',
    KG_QUELLE,
    'Rechte Hand Melodie, linke Hand Bass + Akkord (eigener Satz).',
    KG_ANDERS, 'Tempoangabe redaktionell.',
    -1, (2, 4), 0, ('Heiter', 'quarter', False, 92, 92), [
        S(1, 1, KG_MEL, rel="c''", text=KG_TEXT),
        S(2, 5, "f4 <a c'> | c4 <a c'> | c4 <g b> | f4 <a c'> | c4 <f a> | f4 <e g> | c4 <e g b> | c4 <f a c'> | "
                "c4 <f g h> | c4 <e g c'> | <d fis c'>4 <f g h> | g,4 <e g c'> | f4 <a c'> | c4 <a c'> | c4 <g b> | <f, c f>2"),
    ], zeilen=(4, 8, 12)))
