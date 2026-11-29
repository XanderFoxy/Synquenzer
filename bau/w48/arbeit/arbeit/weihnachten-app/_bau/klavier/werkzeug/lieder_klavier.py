#!/usr/bin/env python3
"""Liederdaten fuer die eigenen Klavierfassungen (Melodie als LilyPond-relative, Akkorde je Takt, Text je Ton).
Akkorde: je Takt durch | getrennt; 'G:8' = G fuer 8 Sechzehntel; ohne Zahl = Rest des Takts gleich verteilt; '-' = Pause.
Text: LilyPond-Art ('Stil -- le' = Silbentrennung, '_' = Ton ohne neue Silbe).
"""

WIKI_DE = 'https://de.wikipedia.org/wiki/'
WIKI_EN = 'https://en.wikipedia.org/wiki/'

LIEDER = []


def L(**k):
    LIEDER.append(k)


L(id='stille-nacht', titel='Stille Nacht, heilige Nacht (leichte Klavierfassung)',
  urheber=[('composer', 'Franz Xaver Gruber (1818)'), ('lyricist', 'Joseph Mohr (1816)')],
  rechte='gemeinfrei (Gruber † 1863, Mohr † 1848) – eigener Satz, frei verwendbar',
  quelle='Melodie: heute übliche Fassung, Notenbeispiel „Contemporary“ in Wikipedia (en) „Silent Night“ (dort in C notiert und nach D transponiert); hier in C-Dur belassen. Text: 1. Strophe in heute üblicher Form.',
  melodie_url=WIKI_EN + 'Silent_Night',
  quinten=0, takt=(6, 8), metronom=('quarter', True, 50), tempo_viertel=75, schwierigkeit='mittel',
  bezug="c''",
  ly="g8. a16 g8 e4. | g8. a16 g8 e4. | d'4 d8 b4. | c4 c8 g4. | a4 a8 c8. b16 a8 | g8. a16 g8 e4. | "
     "a4 a8 c8. b16 a8 | g8. a16 g8 e4. | d'4 d8 f8. d16 b8 | c4. e4 r8 | c8. g16 e8 g8. f16 d8 | c4.~ c4 r8",
  text='Stil -- _ le Nacht, hei -- li -- ge Nacht! Al -- les schläft, ein -- sam wacht nur das trau -- te hoch -- hei -- li -- ge Paar. '
       'Hol -- der Kna -- be im lo -- cki -- gen Haar, schlaf in himm -- li -- scher Ruh! _ Schlaf _ in himm -- li -- scher Ruh!',
  akkorde='C | C | G7 | C | F | C | F | C | G7 | C | C:6 G7:6 | C')

L(id='o-tannenbaum', titel='O Tannenbaum (leichte Klavierfassung)',
  urheber=[('composer', 'Volksweise (Melodie „Lauriger Horatius“)'), ('lyricist', 'Ernst Anschütz (1824), nach August Zarnack (1819)')],
  rechte='gemeinfrei (Volksweise; Anschütz † 1861) – eigener Satz, frei verwendbar',
  quelle='Melodie und Akkordfolge nach dem Notenbeispiel in Wikipedia (de) „O Tannenbaum“ (G-Dur, 3/4, Auftakt; Da capo hier ausgeschrieben). Text: 1. Strophe nach Anschütz 1824.',
  melodie_url=WIKI_DE + 'O_Tannenbaum',
  quinten=1, takt=(3, 4), metronom=('quarter', False, 92), tempo_viertel=92, auftakt=2, schwierigkeit='mittel',
  bezug="c'",
  ly="d8 g8. g16 g4 a b8. b16 b4. b8 a b c4 fis, a g r8 d'8 d b e4. d8 d c c4. c8 c a d4. c8 c b b4 r8 "
     "d,8 g8. g16 g4 a b8. b16 b4. b8 a b c4 fis, a g r8",
  text='O Tan -- nen -- baum, o Tan -- nen -- baum, wie treu sind dei -- ne Blät -- ter! Du grünst nicht nur zur Som -- mer -- zeit, '
       'nein, auch im Win -- ter, wenn es schneit. O Tan -- nen -- baum, o Tan -- nen -- baum, wie treu sind dei -- ne Blät -- ter!',
  akkorde='- | G:8 D:4 | G | Am:8 D7:4 | D7:4 G:8 | G7:4 C:8 | D7 | D7 | G | G:8 D:4 | G | Am:8 D7:4 | D7:4 G:6')

L(id='o-du-froehliche', titel='O du fröhliche (leichte Klavierfassung)',
  urheber=[('composer', 'Melodie „O sanctissima“ (gedruckt 1792)'), ('lyricist', 'Johannes Daniel Falk (1816)')],
  rechte='gemeinfrei (Melodie 18. Jh.; Falk † 1826) – eigener Satz, frei verwendbar',
  quelle='Melodie nach dem Notenbeispiel in Wikipedia (de) „O du fröhliche“ (C-Dur, 2/2). Text: 1. Strophe (Falk).',
  melodie_url=WIKI_DE + 'O_du_fröhliche',
  quinten=0, takt=(2, 2), metronom=('half', False, 60), tempo_viertel=120, schwierigkeit='leicht',
  bezug="c''", sprache='deutsch',
  ly="g2 a g4. f8 e4 f g2 a g4. f8 e4 f g2 g a h4 c h2 a g1 d4. e8 d4 e f4. g8 f2 e4. f8 e4 f g4. a8 g2 "
     "c4 h a g c a g f e2 d c1",
  text='O du fröh -- li -- che, _ o du se -- li -- ge, _ gna -- den -- brin -- gen -- de Weih -- nachts -- zeit! '
       'Welt _ ging ver -- lo -- _ ren, Christ _ ist ge -- bo -- _ ren: Freu -- _ e, _ freu -- e dich, o Chris -- ten -- heit!',
  akkorde='C:8 F:8 | G7:8 C:8 | C:8 F:8 | G7:8 C:8 | C | F:8 G:8 | G:8 F:8 | C | G | G7 | C | C | C:8 F:8 | F:8 G7:8 | C:8 G7:8 | C')

L(id='leise-rieselt-der-schnee', titel='Leise rieselt der Schnee (leichte Klavierfassung)',
  urheber=[('composer', 'Melodie: Volksweise bzw. Eduard Ebel zugeschrieben (unbelegt)'), ('lyricist', 'Eduard Ebel (1895)')],
  rechte='gemeinfrei (Text: Ebel † 1905; Melodie um 1900 verbreitet, Urheber unbelegt) – eigener Satz, frei verwendbar',
  quelle='Melodie nach dem Notenbeispiel in Wikipedia (de) „Leise rieselt der Schnee“ (G-Dur, 6/8). Text: 1. Strophe nach Ebels „Weihnachtsgruß“ (1895).',
  melodie_url=WIKI_DE + 'Leise_rieselt_der_Schnee',
  quinten=1, takt=(6, 8), metronom=('quarter', True, 54), tempo_viertel=81, schwierigkeit='leicht',
  bezug="c''",
  ly="b4 b8 a b a g4.~ g4 r8 g4 e8 g fis e d4.~ d4 r8 a'8 gis a c b a g4.~ g4 r8 a8. e16 e8 fis e fis g4.~ g4 r8",
  text='Lei -- se rie -- selt der Schnee, still und starr liegt der See, weih -- nacht -- lich glän -- zet der Wald: '
       'Freu -- e dich, Christ -- kind kommt bald!',
  akkorde='G | G | C | G | D7 | G | Am:6 D7:6 | G')

L(id='alle-jahre-wieder', titel='Alle Jahre wieder (leichte Klavierfassung)',
  urheber=[('composer', 'Friedrich Silcher (1842)'), ('lyricist', 'Wilhelm Hey (1837)')],
  rechte='gemeinfrei (Silcher † 1860, Hey † 1854) – eigener Satz, frei verwendbar',
  quelle='Melodie nach dem Notenbeispiel in Wikipedia (de) „Alle Jahre wieder“ (dort D-Dur), hier nach C-Dur transponiert. Text: 1. Strophe (Hey).',
  melodie_url=WIKI_DE + 'Alle_Jahre_wieder',
  quinten=0, takt=(4, 4), metronom=('quarter', False, 92), tempo_viertel=92, schwierigkeit='leicht',
  bezug="a'", sprache='deutsch', trans=(-1, -2),
  ly="a4. h8 a4 g fis2 e d4 e8 fis g4 fis e2. r4 fis4 a h a d2 cis4 h a g8 fis8 g4 a fis2. r4",
  text='Al -- le Jah -- re wie -- der kommt das _ Chris -- tus -- kind auf die Er -- de nie -- der, _ wo wir _ Men -- schen sind.',
  akkorde='C:8 G7:8 | C:8 G:8 | C:8 F:4 C:4 | G7 | C:8 F:4 C:4 | F:8 G:8 | C:8 G7:8 | C')

L(id='ihr-kinderlein-kommet', titel='Ihr Kinderlein, kommet (leichte Klavierfassung)',
  urheber=[('composer', 'Johann Abraham Peter Schulz (1794)'), ('lyricist', 'Christoph von Schmid (um 1808/10)')],
  rechte='gemeinfrei (Schulz † 1800, von Schmid † 1854) – eigener Satz, frei verwendbar',
  quelle='Melodie nach dem Notenbeispiel in Wikipedia (de) „Ihr Kinderlein, kommet“ (dort D-Dur, 2/4, Auftakt), hier nach C-Dur transponiert. Text: 1. Strophe (von Schmid).',
  melodie_url=WIKI_DE + 'Ihr_Kinderlein,_kommet',
  quinten=0, takt=(2, 4), metronom=('quarter', False, 80), tempo_viertel=80, auftakt=2, schwierigkeit='leicht',
  bezug="a'", trans=(-1, -2),
  ly="a8 a4 fis8 a a4 fis8 a g4 e8 g fis4 r8 a8 a4 fis8 a a4 fis8 a g4 e8 g fis4 r8 "
     "fis e4 e8 e g4 g8 g fis4 fis8 fis b4 r8 b a4 a8 a8 d4 a8 fis g4 e8 cis d4.",
  text='Ihr Kin -- der -- lein, kom -- met, o kom -- met doch all! Zur Krip -- pe her kom -- met in Beth -- le -- hems Stall '
       'und seht, was in die -- ser hoch -- hei -- li -- gen Nacht der Va -- ter im Him -- mel für Freu -- de uns macht!',
  akkorde='- | C | C | G7 | C | C | C | G7 | C | G7 | G7 | C | F | C | C | G7 | C:6')

L(id='kling-gloeckchen', titel='Kling, Glöckchen, klingelingeling (leichte Klavierfassung)',
  urheber=[('composer', 'Melodie: Urheber unbekannt (ohne Komponist gedruckt 1862)'), ('lyricist', 'Karl Enslin (gedruckt 1854)')],
  rechte='gemeinfrei (Volksweise; Enslin † 1875) – eigener Satz, frei verwendbar',
  quelle='Melodie nach dem Notenbeispiel in Wikipedia (de) „Kling, Glöckchen, klingelingeling“ (F-Dur, 2/4). Text: 1. Strophe (Enslin).',
  melodie_url=WIKI_DE + 'Kling,_Glöckchen,_klingelingeling',
  quinten=-1, takt=(2, 4), metronom=('quarter', False, 80), tempo_viertel=80, schwierigkeit='mittel',
  bezug="c''", sprache='deutsch',
  ly="c4 a8 b c16 d c d c4 b4 g8 c8 a2 g8 g a f a4 g b8 b c g b4 a g8 g a h c4 g a8 d c h d4 c "
     "c4 a8 b c16 d c d c4 b4 g8 c8 a2",
  text='Kling, Glöck -- chen, klin -- ge -- lin -- ge -- ling, kling, Glöck -- chen, kling! Lasst mich ein, ihr Kin -- der, '
       'ist so kalt der Win -- ter, öff -- net mir die Tü -- ren, lasst mich nicht er -- frie -- ren! '
       'Kling, Glöck -- chen, klin -- ge -- lin -- ge -- ling, kling, Glöck -- chen, kling!',
  akkorde='F | F | C7 | F | C:4 F:4 | F:4 C:4 | C7 | C7:4 F:4 | C | C | Dm:4 G7:4 | G7:4 C:4 | F | F | C7 | F')

L(id='lasst-uns-froh-und-munter-sein', titel='Lasst uns froh und munter sein (leichte Klavierfassung)',
  urheber=[('composer', 'Volksweise (19. Jh., möglicherweise aus dem Hunsrück)'), ('lyricist', 'Volksgut (19. Jh.)')],
  rechte='gemeinfrei (Volkslied) – eigener Satz, frei verwendbar',
  quelle='Melodie nach dem Notenbeispiel in Wikipedia (de) „Lasst uns froh und munter sein“ (C-Dur, 4/4; Balken = eine Silbe). Text: 1. Strophe mit Kehrreim.',
  melodie_url=WIKI_DE + 'Lasst_uns_froh_und_munter_sein',
  quinten=0, takt=(4, 4), metronom=('quarter', False, 120), tempo_viertel=120, schwierigkeit='leicht',
  bezug="g'",
  ly="g4 g g8 a g f e4 e e r f f f8 g f e d4 d d r c d e f g8 a g a g4 r c4 g g8 a g f e4 d g r c4 g g8 a g f e4 d c r",
  text='Lasst uns froh _ und _ mun -- ter sein und uns recht _ von _ Her -- zen freun! Lus -- tig, lus -- tig, tra -- le -- ra -- le -- ra! '
       'Bald ist Ni -- ko -- laus -- _ a -- bend da, bald ist Ni -- ko -- laus -- _ a -- bend da!',
  akkorde='C | C | G7 | G7 | C | C | C:8 G7:8 | C:4 G7:4 C:8 | C:8 G7:8 | C:4 G7:4 C:8')

L(id='morgen-kommt-der-weihnachtsmann', titel='Morgen kommt der Weihnachtsmann (sehr leichte Klavierfassung)',
  urheber=[('composer', 'Französische Volksweise „Ah! vous dirai-je, maman“ (18. Jh.)'), ('lyricist', 'August Heinrich Hoffmann von Fallersleben (1835)')],
  rechte='gemeinfrei (Volksweise; Hoffmann von Fallersleben † 1874) – eigener Satz, frei verwendbar',
  quelle='Melodie und Akkordfolge nach dem Notenbeispiel in Wikipedia (de) „Morgen kommt der Weihnachtsmann“ (dort D-Dur, Wiederholung hier ausgeschrieben), nach C-Dur transponiert. Ohne Liedtext.',
  melodie_url=WIKI_DE + 'Morgen_kommt_der_Weihnachtsmann',
  quinten=0, takt=(4, 4), metronom=('quarter', False, 100), tempo_viertel=100, schwierigkeit='sehr leicht', muster='akkord',
  bezug="c'", trans=(-1, -2),
  ly="d4 d a' a b b a2 g4 g fis fis e2 d a'4 a g g fis fis e2 a4 a g g fis fis e2 d4 d a' a b b a2 g4 g fis fis e2 d",
  text=None,
  akkorde='C | F:8 C:8 | F:8 C:8 | G:8 C:8 | C:8 F:8 | C:8 G:8 | C:8 F:8 | C:8 G:8 | C | F:8 C:8 | F:8 C:8 | G:8 C:8')

L(id='joy-to-the-world', titel='Joy to the World (leichte Klavierfassung)',
  urheber=[('composer', 'Lowell Mason (Melodie „Antioch“, 1839)'), ('lyricist', 'Isaac Watts (1719)')],
  rechte='gemeinfrei (Mason † 1872, Watts † 1748) – eigener Satz, frei verwendbar',
  quelle='Melodie nach dem Notenbeispiel in Wikipedia (en) „Joy to the World“, dort nach Lowell Mason, „The Modern Psalmist“ (1839), Nr. 144 (D-Dur, 2/4); hier nach C-Dur transponiert. Text: 1. Strophe (Watts).',
  melodie_url=WIKI_EN + 'Joy_to_the_World',
  quinten=0, takt=(2, 4), metronom=('quarter', False, 100), tempo_viertel=100, schwierigkeit='mittel',
  bezug="c''", trans=(-1, -2),
  ly="d4 cis8. b16 a4. g8 fis4 e d4. a'8 b4. b8 cis4. cis8 d2~ d4. d8 d8 cis b a a8. g16 fis8 d'8 "
     "d8 cis b a a8. g16 fis8 fis8 fis8 fis fis fis16 g a4. g16 fis e8 e e e16 fis g4. fis16 e "
     "fis8 d'4 b8 a8. g16 fis8 g fis4 e d2",
  text="Joy to the world, the Lord is come! Let earth re -- ceive her King; Let ev -- 'ry heart pre -- pare Him room, "
       "And heav'n _ and _ na -- ture sing, And heav'n and na -- ture _ sing, And _ heav'n and na -- ture _ sing, "
       "And _ heav -- _ en, and heav -- en, and na -- ture sing.",
  akkorde='C | C | C:4 G7:4 | C | F | G | C | C | C | C | C | C | C | C | G | G7 | C:4 F:4 | C | C:4 G7:4 | C')

L(id='o-come-all-ye-faithful', titel='O Come, All Ye Faithful – Adeste fideles (leichte Klavierfassung)',
  urheber=[('composer', 'John Francis Wade zugeschrieben (um 1743/1751)'), ('lyricist', 'lat. Text (18. Jh.), engl. Frederick Oakeley (1841)')],
  rechte='gemeinfrei (18. Jh.; Oakeley † 1880) – eigener Satz, frei verwendbar',
  quelle='Melodie nach dem Notenbeispiel in Wikipedia (en) „O Come, All Ye Faithful“ (G-Dur, 4/4, Auftakt; Sopranstimme). Text: 1. Strophe (Oakeley).',
  melodie_url=WIKI_EN + 'O_Come,_All_Ye_Faithful',
  quinten=1, takt=(4, 4), metronom=('quarter', False, 90), tempo_viertel=90, auftakt=4, schwierigkeit='mittel',
  bezug="c''",
  ly="g4 g2 d4 g a2 d, b'4 a b c b2 a4 g4 g2 fis4 e fis4 g a b fis2 e4. d8 d1 d'2 c4 b c2 b a4 b g a fis2 d4 g4 "
     "g fis g a g2 d4 b' b a b c b2 a4 b c b a g fis2 g4 c b2 a4. g8 g1",
  text='O come, all ye faith -- ful, joy -- ful and tri -- um -- phant, O come ye, O come _ ye to Beth -- _ le -- hem; '
       'Come and be -- hold Him, born the King of an -- gels: O come, let us a -- dore Him, O come, let us a -- dore Him, '
       'O come, let us a -- dore Him, _ Christ _ the Lord.',
  akkorde='- | G | Am:8 D:8 | G:12 C:4 | G:8 D:4 G:4 | Em:8 D:4 A:4 | D:12 G:4 | D:8 A7:8 | D | G:8 D7:4 G:4 | C:8 G:8 | '
          'D:4 G:8 D:4 | D:12 G:4 | G | G | G:12 C:4 | G:8 D:4 G:4 | Am:4 G:4 D:4 Em:4 | D:8 C:8 | G:8 D7:8 | G')

L(id='hark-the-herald-angels-sing', titel='Hark! The Herald Angels Sing (leichte Klavierfassung)',
  urheber=[('composer', 'Felix Mendelssohn Bartholdy (1840), Bearbeitung William H. Cummings (1855)'), ('lyricist', 'Charles Wesley (1739), bearbeitet von George Whitefield (1753)')],
  rechte='gemeinfrei (Mendelssohn † 1847, Cummings † 1915, Wesley † 1788) – eigener Satz, frei verwendbar',
  quelle='Melodie nach dem Notenbeispiel in Wikipedia (en) „Hark! The Herald Angels Sing“ (F-Dur, 4/4), dort nach einer IMSLP-Ausgabe gesetzt. Text: 1. Strophe.',
  melodie_url=WIKI_EN + 'Hark!_The_Herald_Angels_Sing',
  quinten=-1, takt=(4, 4), metronom=('quarter', False, 100), tempo_viertel=100, schwierigkeit='mittel',
  bezug="c'",
  ly="c4 f f4. e8 f4 a a g c c c4. bes8 a4 g a2 c,4 f f4. e8 f4 a a g c4 g g4. e8 e4 d c2 "
     "c'4 c c f, bes a a g c4 c c f, bes a a g d'4 d d c bes a bes2 g4 a8 bes c4. f,8 f4 g a2 "
     "d4. d8 d4 c bes a bes2 g4 a8 bes c4. f,8 f4 g f2",
  text="Hark! the her -- ald an -- gels sing, _ Glo -- ry to the new -- born King; peace on earth, and mer -- cy mild, _ "
       "God and sin -- ners rec -- on -- ciled! Joy -- ful, all ye na -- tions rise, _ join the tri -- umph of the skies; _ "
       "with th'an -- gel -- ic host pro -- claim, Christ is _ born in Beth -- le -- hem! "
       "Hark! the her -- ald an -- gels sing, Glo -- ry _ to the new -- born King!",
  akkorde='F | F:12 C:4 | F:8 C7:8 | F:4 C:4 F:8 | F | Dm:12 G7:4 | C | C:4 G7:4 C:8 | C:12 F:4 | C7:4 F:8 C:4 | '
          'C:12 F:4 | C7:4 F:8 C:4 | Bb:12 F:4 | Bb:4 F:4 Bb:8 | C7:8 F:8 | F:4 C:4 F:8 | Bb:12 F:4 | Bb:4 F:4 Gm:8 | C7:8 F:8 | F:4 C7:4 F:8')

L(id='jingle-bells', titel='Jingle Bells – Refrain (leichte Klavierfassung)',
  urheber=[('composer', 'James Lord Pierpont (1857)'), ('lyricist', 'James Lord Pierpont (1857)')],
  rechte='gemeinfrei (Pierpont † 1893) – eigener Satz, frei verwendbar',
  quelle='Melodie: allgemein bekannte heutige Refrain-Fassung wie in jingle-bells.musicxml der App (aus dem Gedächtnis gesetzt, NICHT gegen einen gedruckten Erstdruck geprüft; der Original-Refrain von 1857 klang anders). Text: Refrain.',
  melodie_url=WIKI_EN + 'Jingle_Bells',
  quinten=1, takt=(4, 4), metronom=('quarter', False, 120), tempo_viertel=120, schwierigkeit='leicht',
  bezug="c''",
  ly="b4 b b2 b4 b b2 b4 d g,4. a8 b1 c4 c c4. c8 c4 b b b8 b b4 a a b a2 d "
     "b4 b b2 b4 b b2 b4 d g,4. a8 b1 c4 c c4. c8 c4 b b b8 b d4 d c a g1",
  text='Jin -- gle bells, jin -- gle bells, jin -- gle all the way! Oh what fun it is to ride in a one -- horse o -- pen sleigh, hey! '
       'Jin -- gle bells, jin -- gle bells, jin -- gle all the way! Oh what fun it is to ride in a one -- horse o -- pen sleigh!',
  akkorde='G | G | G | G | C | C:4 G:12 | A7 | D7 | G | G | G | G | C | C:4 G:12 | D7 | G')

L(id='stille-nacht-original', titel='Stille Nacht – Originalmelodie, zweistimmig (Klavierfassung, D-Dur)',
  urheber=[('composer', 'Franz Xaver Gruber (1818)'), ('lyricist', 'Joseph Mohr (1816)')],
  rechte='gemeinfrei (Gruber † 1863, Mohr † 1848) – eigener Satz, frei verwendbar',
  quelle='Beide Singstimmen nach dem als „Originalmelodie“ bezeichneten Notenbeispiel in Wikipedia (de) „Stille Nacht, heilige Nacht“ (zwei Stimmen, D-Dur 6/8, wie im Autograph Mohrs um 1820/25 mit Gitarre). Rechte Hand spielt beide Stimmen; linke Hand ersetzt die Gitarre. Welche Handschrift genau zugrunde liegt, nennt die Seite nicht.',
  melodie_url=WIKI_DE + 'Stille_Nacht,_heilige_Nacht',
  quinten=2, takt=(6, 8), metronom=('quarter', True, 44), tempo_viertel=66, schwierigkeit='mittel',
  bezug="c''", sprache='deutsch',
  ly="a8. h16 a8 fis4 r8 a8. h16 a8 fis4 r8 e'8. dis16 e8 cis4 r8 d8. cis16 d8 a4 r8 h4 h8 d8. cis16 h8 "
     "a8. h16 a8 fis4 r8 h4 h8 d8. cis16 h8 a8. h16 a8 fis4 r8 cis'8. cis16 cis8 e8. d16 cis8 d4. fis4 r8 "
     "d8. a16 fis8 a8. g16 e8 d4.~ d4 r8",
  bezug2="c'",
  ly2="fis8. g16 fis8 d4 r8 fis8. g16 fis8 d4 r8 g8. fis16 g8 e4 r8 fis8. e16 fis8 fis4 r8 g4 g8 h8. a16 g8 "
      "fis8. g16 fis8 d4 r8 g4 g8 h8. a16 g8 fis8. g16 fis8 d4 r8 e8. e16 e8 g8. fis16 e8 fis4. a4 r8 "
      "fis8. fis16 d8 fis8. e16 cis8 d4.~ d4 r8",
  text='Stil -- _ le Nacht! Hei -- li -- ge Nacht! Al -- _ les schläft; ein -- _ sam wacht nur das trau -- _ te hei -- li -- ge Paar. '
       'Hol -- der Knab _ im lo -- ckig -- ten Haar, schla -- fe in himm -- li -- scher Ruh! _ Schla -- fe in himm -- li -- scher Ruh!',
  akkorde='D | D | A7 | D | G | D | G | D | A7 | D | D:6 A7:6 | D')
