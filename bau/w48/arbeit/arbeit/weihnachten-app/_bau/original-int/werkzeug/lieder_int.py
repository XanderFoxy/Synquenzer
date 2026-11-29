#!/usr/bin/env python3
"""Liederdaten (international) fuer daten/noten/original/.
SATB-Saetze: Stimmen woertlich aus Wikipedia-Notensaetzen (quellen.py), auf zwei Klaviersysteme verteilt.
Melodiefassungen: Melodie + eigene leichte linke Hand (klavier_bau.py der Nachbaraufgabe).
"""
import re
from quellen import score, block

WIKI_EN = 'https://en.wikipedia.org/wiki/'
WIKI_DE = 'https://de.wikipedia.org/wiki/'
BEARB_SATB = 'Vierstimmiger Satz unverändert auf zwei Klaviersysteme verteilt (rechte Hand Sopran+Alt, linke Hand Tenor+Bass)'
BEARB_LEICHT = 'Eigener leichter Klaviersatz (rechte Hand Melodie, linke Hand Grundton + Akkord), Weihnachts-App 2026'

SATB = []
MELODIE = []


def stimmen_aus(datei, namen, sprache='nederlands', anhang=None):
    """namen: [(Anzeigename, Blockname, System, Stimme)]; anhang: Blockname -> zusaetzlicher LilyPond-Text."""
    sc = score(datei)
    out = []
    for anzeige, bname, system, st in namen:
        inh, ref = block(sc, bname)
        if anhang and bname in anhang:
            inh = inh + ' ' + anhang[bname](inh)
        out.append({'name': anzeige, 'system': system, 'stimme': st, 'ly': inh,
                    'modus': 'relative' if ref else 'absolute', 'bezug': ref or "c'", 'sprache': sprache})
    return out


# ───────────────────────── Joy to the World – Original (Mason 1839) ─────────────────────────
SATB.append(dict(
    id='joy-to-the-world-original',
    titel='Joy to the World – Lowell Masons Satz von 1839',
    untertitel='Melodie „Antioch“, vierstimmig wie in „The Modern Psalmist“, Nr. 144',
    komponist='Lowell Mason (1792–1872)',
    textdichter='Isaac Watts (1719)',
    jahr='1839',
    fassung='Älteste hier zugängliche Fassung: Lowell Masons vierstimmiger Satz aus „The Modern Psalmist“ (1839), D-Dur, 2/4 – laut Wikipedia schon sehr nah an der heutigen Form (heute meist nach Masons Ausgabe von 1848)',
    quelle='Lowell Mason, „The Modern Psalmist“ (Boston 1839), Nr. 144 – Notensatz in Wikipedia (en) „Joy to the World“ '
           '(LilyPond, Quelle dort: archive.org/details/modernpsalmistco00maso/page/143); Wikipedia-Notensatz CC BY-SA 4.0',
    bearbeitung=BEARB_SATB,
    lizenz='Komposition gemeinfrei (Mason † 1872); Notensatz nach Wikipedia-Vorlage (CC BY-SA 4.0, Autoren: Wikipedia-Bearbeiter) – Weitergabe mit Namensnennung und unter gleicher Lizenz',
    unsicher='Masons allererste Veröffentlichung (1836, „Occasional Psalm and Hymn Tunes“, andere Harmonisierung) war hier nicht zugänglich. '
             'Liedtext bewusst nicht unterlegt: die Silbenverteilung im Schlussteil ist in der Vorlage nicht eindeutig. '
             'Nicht am Faksimile von 1839 nachgeprüft (archive.org hier nicht erreichbar).',
    quinten=2, takt=(2, 4), auftakt=0, tempo=100, metronom=('quarter', False, 100),
    stimmen=stimmen_aus('en__Joy_to_the_World.wiki', [('S', 'soprano', 1, 1), ('A', 'alto', 1, 2), ('T', 'tenor', 2, 5), ('B', 'bass', 2, 6)]),
    hinweise=[(9, 'Bass: Orgelpunkt D'), (13, 'Tenor und Bass setzen ein')],
))


# ───────────────────────── Tochter Zion – Erstdruck (Ranke nach Händel) ─────────────────────────
def _a_teil(inh):
    """Erster Teil (bis \\volta 2) zum Ausschreiben der Form A–B–A; Bezugston wie am Anfang."""
    return inh.split('\\volta 2')[0]


_TZ_TEXT_A = 'Toch -- ter Zi -- on, freu -- e dich, jauch -- ze laut, Je -- ru -- sa -- lem! '
SATB.append(dict(
    id='tochter-zion-original',
    titel='Tochter Zion, freue dich – Erstdruck (Ranke nach Händel)',
    untertitel='Vierstimmig, G-Dur, wie in Louise Reichardts „Christliche liebliche Lieder“ (Hamburg, Cranz)',
    komponist='Georg Friedrich Händel (Chor „See, the conqu’ring hero comes“, 1747)',
    textdichter='Friedrich Heinrich Ranke (um 1820/1826)',
    jahr='1747 (Musik) / 1826 (Lied, Erstdruck)',
    fassung='Erstdruck des Liedes: Händels vierstimmiger Chorsatz (T. 57–72) in G-Dur mit Rankes Text; Form A–B–A ausgeschrieben',
    quelle='Notensatz in Wikipedia (de) „Tochter Zion, freue dich“ (LilyPond, nach L. Reichardt, Christliche liebliche Lieder, Nr. 12 '
           '„Am Palmsonntage“, Ausgabe Hamburg: Cranz 1847, Digitalisat Münchener Digitalisierungszentrum); Wikipedia-Notensatz CC BY-SA 4.0',
    bearbeitung=BEARB_SATB,
    lizenz='Musik und Text gemeinfrei (Händel † 1759, Ranke † 1876); Notensatz nach Wikipedia-Vorlage (CC BY-SA 4.0) – Namensnennung, gleiche Lizenz',
    unsicher='Laut Wikipedia übernimmt der Erstdruck Händels Alt/Tenor/Bass aus T. 57–72, ändert aber T. 13–14 (Bass oktaviert) '
             'und nimmt für T. 5–8 Sopranvarianten aus anderen Strophen Händels. Die Wikipedia-Vorlage folgt der Ausgabe von 1847; '
             'nicht am Druck von 1826 geprüft.',
    sprache='deutsch',
    quinten=1, takt=(4, 4), auftakt=0, tempo=100, metronom=('quarter', False, 100),
    stimmen=stimmen_aus('de__Tochter_Zion,_freue_dich.wiki',
                        [('S', 'soprano', 1, 1), ('A', 'alto', 1, 2), ('T', 'tenor', 2, 5), ('B', 'bass', 2, 6)], 'deutsch',
                        anhang={'soprano': lambda i: "\\bezug c'' " + _a_teil(i), 'alto': lambda i: "\\bezug c'' " + _a_teil(i),
                                'tenor': lambda i: "\\bezug c' " + _a_teil(i), 'bass': lambda i: "\\bezug c' " + _a_teil(i)}),
    text=_TZ_TEXT_A + 'Sieh, dein Kö -- nig kömmt zu dir, ja, er kömmt, der Frie -- de -- fürst. ' + _TZ_TEXT_A,
    hinweise=[(9, 'Mittelteil'), (17, 'Anfang wiederholt (ausgeschrieben)')],
    doppelstrich=[8, 16],
))


# ───────────────────────── Tochter Zion – heutige Gesangbuchfassung (F-Dur) ─────────────────────────
def _tz_en(inn, out):
    sc = score('en__Tochter_Zion,_freue_dich.wiki')
    a, _ = block(sc, inn)
    b, _ = block(sc, out)
    return a + ' ' + b + ' ' + a


SATB.append(dict(
    id='tochter-zion-standard',
    titel='Tochter Zion, freue dich – heute übliche Fassung',
    untertitel='Vierstimmiger Gesangbuchsatz in F-Dur (2/2), Form A–B–A ausgeschrieben',
    komponist='Georg Friedrich Händel (1747)',
    textdichter='Friedrich Heinrich Ranke',
    jahr='1747 / 1826 (heutige Gesangbuch-Tonart F-Dur)',
    fassung='Heute übliche Fassung: vierstimmig in F-Dur, alla breve, Text in heutiger Rechtschreibung („kommt“)',
    quelle='Notensatz in Wikipedia (en) „Tochter Zion, freue dich“ (LilyPond, vierstimmig, F-Dur 2/2); Wikipedia-Notensatz CC BY-SA 4.0. '
           'Vgl. EG 13 / GL 228 (beide vierstimmig; nicht gegen diese Ausgaben geprüft)',
    bearbeitung=BEARB_SATB,
    lizenz='Musik und Text gemeinfrei (Händel † 1759, Ranke † 1876); Notensatz nach Wikipedia-Vorlage (CC BY-SA 4.0) – Namensnennung, gleiche Lizenz',
    unsicher='Ob die Mittelstimmen Note für Note mit EG 13 bzw. GL 228 übereinstimmen, ist nicht geprüft (Gesangbücher hier nicht einsehbar). '
             'Die Vorlage notiert zusätzlich eine Wiederholung des A-Teils; hier wie gesungen A–B–A.',
    quinten=-1, takt=(2, 2), auftakt=0, tempo=120, metronom=('half', False, 60),
    stimmen=[
        {'name': 'S', 'system': 1, 'stimme': 1, 'ly': _tz_en('SopIn', 'SopOut'), 'modus': 'absolute'},
        {'name': 'A', 'system': 1, 'stimme': 2, 'ly': _tz_en('AltIn', 'AltOut'), 'modus': 'absolute'},
        {'name': 'T', 'system': 2, 'stimme': 5, 'ly': _tz_en('TenIn', 'TenOut'), 'modus': 'absolute'},
        {'name': 'B', 'system': 2, 'stimme': 6, 'ly': _tz_en('BasIn', 'BasOut'), 'modus': 'absolute'},
    ],
    text=_TZ_TEXT_A + 'Sieh, dein Kö -- nig kommt zu dir, ja, er kommt, der Frie -- de -- fürst. ' + _TZ_TEXT_A,
    hinweise=[(9, 'Mittelteil'), (17, 'Anfang wiederholt (ausgeschrieben)')],
    doppelstrich=[8, 16],
))


# ───────────────────────── Hark! – heutiger vierstimmiger Satz ─────────────────────────
def _hark_text():
    sc = score('en__Hark!_The_Herald_Angels_Sing.wiki')
    t, _ = block(sc, 'verseOne')
    return t


SATB.append(dict(
    id='hark-the-herald-angels-sing-standard',
    titel='Hark! The Herald Angels Sing – heute üblicher vierstimmiger Satz',
    untertitel='Melodie nach Mendelssohns Festgesang (1840), für den Liedtext eingerichtet von W. H. Cummings (1855)',
    komponist='Felix Mendelssohn Bartholdy (1840), eingerichtet von William Hayman Cummings (1855)',
    textdichter='Charles Wesley (1739), bearbeitet von George Whitefield (1753)',
    jahr='1840 / 1855',
    fassung='Heute übliche Fassung: vierstimmiger Gesangbuchsatz in F-Dur, 4/4, 1. Strophe',
    quelle='Notensatz in Wikipedia (en) „Hark! The Herald Angels Sing“ (LilyPond, dort nach IMSLP-Datei PMLP576994 „Hark the Herald Angels Sing – Full Score“); '
           'Melodie gegengeprüft mit Mutopia „Mendelssohn (hymntune)“ (identisch); Wikipedia-Notensatz CC BY-SA 4.0',
    bearbeitung=BEARB_SATB,
    lizenz='Musik und Text gemeinfrei (Mendelssohn † 1847, Cummings † 1915, Wesley † 1788); Notensatz nach Wikipedia-Vorlage (CC BY-SA 4.0) – Namensnennung, gleiche Lizenz',
    unsicher='Melodie in zwei unabhängigen Abschriften gleich; Alt/Tenor/Bass weichen zwischen den Abschriften an einzelnen Stellen ab '
             '(z. B. T. 7–8, 14, 16–20). Hier die Fassung der IMSLP-Ausgabe.',
    quinten=-1, takt=(4, 4), auftakt=0, tempo=100, metronom=('quarter', False, 100),
    stimmen=stimmen_aus('en__Hark!_The_Herald_Angels_Sing.wiki', [('S', 'soprano', 1, 1), ('A', 'alto', 1, 2), ('T', 'tenor', 2, 5), ('B', 'bass', 2, 6)]),
    text=_hark_text(),
))


# ───────────────────────── Melodiefassungen (heute üblich) ─────────────────────────
def M(**k):
    MELODIE.append(k)


M(id='joy-to-the-world-standard', titel='Joy to the World – heute übliche Fassung (leichter Klaviersatz)',
  urheber=[('composer', 'Lowell Mason (Melodie „Antioch“, 1839)'), ('lyricist', 'Isaac Watts (1719)')],
  komponist='Lowell Mason (1839)', jahr='1839 (heutige Form)',
  fassung='Heute übliche Melodie, D-Dur, 2/4, 19 Takte (das „King“ wird kürzer gehalten als bei Mason 1839)',
  rechte='gemeinfrei (Mason † 1872, Watts † 1748) – eigener Satz, frei verwendbar',
  quelle='Melodie: Masons Sopran (Wikipedia en „Joy to the World“, nach The Modern Psalmist 1839) in der heute gesungenen Form (heute meist nach Masons Ausgabe 1848, „The National Psalmist“); '
         'die kürzere Note auf „King“ wie in der Mutopia-Abschrift „Antioch (hymntune)“ (nach cyberhymnal.org).',
  unsicher='Begleitung ist ein eigener leichter Satz, nicht aus einem Gesangbuch. Liedtext nicht unterlegt (Silbenverteilung im Schluss uneinheitlich überliefert).',
  quinten=2, takt=(2, 4), metronom=('quarter', False, 100), tempo_viertel=100, schwierigkeit='mittel',
  bezug="c''",
  ly="d4 cis8. b16 a4. g8 fis4 e d4. a'8 b4. b8 cis4. cis8 d4. d8 d8 cis b a a8. g16 fis8 d'8 "
     "d8 cis b a a8. g16 fis8 fis8 fis8 fis fis fis16 g a4. g16 fis e8 e e e16 fis g4. fis16 e "
     "fis8 d'4 b8 a8. g16 fis8 g fis4 e d2",
  akkorde='D:4 A:4 | D | D:4 A7:4 | D | G | A | D | D | D | D | D | D | D | A7 | A7 | D:6 G:2 | D:6 A7:2 | D:4 A7:4 | D')

M(id='jingle-bells-standard', titel='Jingle Bells – Refrain, heute übliche Fassung (leichter Klaviersatz)',
  urheber=[('composer', 'James Lord Pierpont (1857)'), ('lyricist', 'James Lord Pierpont (1857), heutiger Wortlaut')],
  komponist='James Lord Pierpont (1857)', jahr='1857 (Refrain in heutiger Form spätestens 1898 belegt)',
  fassung='Heute übliche Refrain-Melodie, G-Dur, 4/4 (nur Refrain)',
  rechte='gemeinfrei (Pierpont † 1893) – eigener Satz, frei verwendbar',
  quelle='Allgemein bekannte heutige Refrain-Melodie (aus dem Gedächtnis gesetzt; keine Notenvorlage erreichbar). '
         'Laut Wikipedia (en) „Jingle Bells“ ist die heutige Refrain-Melodie spätestens seit der Edison-Aufnahme von 1898 belegt.',
  unsicher='Nicht gegen eine gedruckte Ausgabe geprüft. Strophe („Dashing through the snow“) nicht gesetzt, weil keine Notenvorlage erreichbar war.',
  quinten=1, takt=(4, 4), metronom=('quarter', False, 120), tempo_viertel=120, schwierigkeit='leicht',
  bezug="c''",
  ly="b4 b b2 b4 b b2 b4 d g,4. a8 b1 c4 c c4. c8 c4 b b b8 b b4 a a b a2 d "
     "b4 b b2 b4 b b2 b4 d g,4. a8 b1 c4 c c4. c8 c4 b b b8 b d4 d c a g1",
  text='Jin -- gle bells, jin -- gle bells, jin -- gle all the way! Oh what fun it is to ride in a one -- horse o -- pen sleigh, hey! '
       'Jin -- gle bells, jin -- gle bells, jin -- gle all the way! Oh what fun it is to ride in a one -- horse o -- pen sleigh!',
  akkorde='G | G | G | G | C | C:4 G:12 | A7 | D7 | G | G | G | G | C | C:4 G:12 | D7 | G')

M(id='deck-the-halls-standard', titel='Deck the Halls – heute übliche Fassung (leichter Klaviersatz)',
  urheber=[('composer', 'Walisische Weise „Nos Galan“ (gedruckt 1784/1794)'), ('lyricist', 'nach Thomas Oliphant (1862), heutiger englischer Wortlaut')],
  komponist='Walisische Volksweise „Nos Galan“', jahr='Melodie 18. Jh.; englischer Text 1862',
  fassung='Heute übliche Fassung, F-Dur, 4/4, Form A A B A, 1. Strophe',
  rechte='gemeinfrei (Volksweise; Oliphant † 1873; heutiger Wortlaut 19. Jh.) – eigener Satz, frei verwendbar',
  quelle='Melodie: allgemein bekannte heutige Form; gegengeprüft mit „Nos Galan“ aus der Nottingham Music Database '
         '(ABC, github.com/jukedeck/nottingham-dataset, Datei xmas.abc: gleiche Töne in F-Dur, A- und B-Teil). '
         'Schluss-Fa-la des letzten A-Teils in der heute üblichen Form (D–D–D–D–C–B–A–G–F).',
  unsicher='Schlusszeile (T. 15) nicht in der ABC-Vorlage enthalten, nach der heute üblichen Form gesetzt.',
  quinten=-1, takt=(4, 4), metronom=('quarter', False, 112), tempo_viertel=112, schwierigkeit='leicht',
  bezug="c''",
  ly="c4. bes8 a4 g f g a f g8 a bes g a4. g8 f4 e f2 "
     "c'4. bes8 a4 g f g a f g8 a bes g a4. g8 f4 e f2 "
     "g4. a8 bes4 g a4. bes8 c4 g a8 bes c4 d8 e f4 e4 d c2 "
     "c4. bes8 a4 g f g a f d'8 d d d c4. bes8 a4 g f2",
  text="Deck the halls with boughs of hol -- ly, fa la la la la, la la la la. "
       "'Tis the sea -- son to be jol -- ly, fa la la la la, la la la la. "
       "Don we now our gay ap -- par -- el, fa la la, la la la, la la la. "
       "Troll the an -- cient Yule -- tide car -- ol, fa la la la la, la la la la.",
  akkorde='F:12 C7:4 | F:4 C7:4 F:8 | C7:8 F:8 | F:4 C7:4 F:8 | F:12 C7:4 | F:4 C7:4 F:8 | C7:8 F:8 | F:4 C7:4 F:8 | '
          'C7 | F:8 C7:8 | F:8 Bb:8 | C:4 G7:4 C:8 | F:12 C7:4 | F:4 C7:4 F:8 | Bb:8 F:8 | F:4 C7:4 F:8')

M(id='we-wish-you-a-merry-christmas-standard', titel='We Wish You a Merry Christmas – heute übliche Fassung (leichter Klaviersatz)',
  urheber=[('composer', 'Volksweise aus dem Westen Englands'), ('lyricist', 'Volkslied (heutige Form durch A. Warrell, 1935, verbreitet)')],
  komponist='Volksweise (West Country, England)', jahr='Volkslied; heutige Form seit 1935 verbreitet',
  fassung='Heute übliche Melodie, G-Dur, 3/4, Strophe + Kehrreim („Good tidings…“)',
  rechte='gemeinfrei (Volksweise) – eigener Satz, frei verwendbar; Warrells Chorsatz von 1935 ist NICHT übernommen',
  quelle='Allgemein bekannte Melodie (aus dem Gedächtnis gesetzt; keine Notenvorlage erreichbar). Herkunft laut Wikipedia (en) und Univ. Bristol: '
         'erste belegte Bearbeitung in heutiger Form von Arthur Warrell (1883–1939), aufgeführt am 6.12.1935, gedruckt bei Oxford University Press 1935.',
  unsicher='Nicht gegen eine gedruckte Ausgabe geprüft.',
  quinten=1, takt=(3, 4), metronom=('quarter', False, 132), tempo_viertel=132, auftakt=4, schwierigkeit='leicht',
  bezug="c'",
  ly="d4 g4 g8 a g fis e4 c e a4 a8 b a g fis4 d d b'4 b8 c b a g4 e d8 d e4 a fis g2 "
     "d4 g4 g g fis2 fis4 g4 fis e d2 a'4 b4 a g d'4 d, d8 d e4 a fis g2",
  text='We wish you a mer -- ry Christ -- mas, we wish you a mer -- ry Christ -- mas, '
       'we wish you a mer -- ry Christ -- mas and a hap -- py New Year! '
       'Good ti -- dings we bring to you and your kin; good ti -- dings for Christ -- mas and a hap -- py New Year!',
  akkorde='- | G | C | A7 | D | B7 | Em | C:4 D7:8 | G:8 D7:4 | G | D | G:4 D:4 C:4 | G:8 D:4 | G:4 D:4 G:4 | G | C:4 D7:8 | G')

M(id='the-first-noel-standard', titel='The First Noel – heute übliche Melodie (leichter Klaviersatz)',
  urheber=[('composer', 'Englische Volksweise (gedruckt 1823/1833)'), ('lyricist', 'Englisches Volkslied')],
  komponist='Englische Volksweise (Cornwall)', jahr='gedruckt 1823 (Gilbert) / 1833 (Sandys); heutige Gesangbuchform Stainer 1871',
  fassung='Heute übliche Melodie, D-Dur, 3/4: zwei gleiche Strophenzeilen + Kehrreim „Noel, Noel“',
  rechte='gemeinfrei (Volksweise) – eigener Satz, frei verwendbar; Stainers vierstimmiger Satz ist NICHT übernommen',
  quelle='Allgemein bekannte Melodie (aus dem Gedächtnis gesetzt; keine Notenvorlage erreichbar).',
  unsicher='Nicht gegen Stainers Druck von 1871 geprüft. Liedtext nicht unterlegt (Silbenverteilung nicht gegen eine Vorlage prüfbar).',
  quinten=2, takt=(3, 4), metronom=('quarter', False, 104), tempo_viertel=104, auftakt=4, schwierigkeit='leicht',
  bezug="c'",
  ly="fis8 e d4. e8 fis g a2 b8 cis d4 cis b a2 b8 cis d4 cis b a b cis d a g fis2 fis8 e "
     "d4. e8 fis g a2 b8 cis d4 cis b a2 b8 cis d4 cis b a b cis d a g fis2 fis8 e "
     "d4. e8 fis g a2 d8 cis b2 b4 a2. d4 cis b a b cis d a g fis2",
  akkorde='- | D | D:8 G:4 | D:4 A:4 G:4 | D:8 G:4 | Bm:4 A:4 G:4 | D:4 G:4 A:4 | Bm:4 D:4 A7:4 | D | '
          'D | D:8 G:4 | D:4 A:4 G:4 | D:8 G:4 | Bm:4 A:4 G:4 | D:4 G:4 A:4 | Bm:4 D:4 A7:4 | D | '
          'D | D | G | D | Bm:4 A:4 G:4 | D:4 G:4 A:4 | Bm:4 D:4 A7:4 | D')
