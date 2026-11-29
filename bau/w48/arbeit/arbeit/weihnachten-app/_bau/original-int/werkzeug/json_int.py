#!/usr/bin/env python3
"""Schreibt daten/noten/original/international.json (prueft, dass genannte Dateien existieren)."""
import json
import os

HIER = os.path.dirname(os.path.abspath(__file__))
APP = os.path.normpath(os.path.join(HIER, '..', '..', '..'))
D = 'daten/noten/original/'
CC = 'Wikipedia-Notensätze: CC BY-SA 4.0 (Wikipedia-Autorinnen und -Autoren) – bei Weitergabe Namensnennung und gleiche Lizenz.'

LIEDER = [
    dict(
        id='jingle-bells', titel='Jingle Bells (The One Horse Open Sleigh)', komponist='James Lord Pierpont (1822–1893)',
        texter='James Lord Pierpont', jahr=1857,
        original=dict(
            datei=None, art='nicht_gesetzt',
            etikett='Original 1857 – Noten hier nicht gesetzt',
            grund='Die Erstausgabe (Boston: Oliver Ditson, 1857, Plattennummer 18200) war nur als Scan zugänglich, und der Scan-Server war aus dieser Umgebung nicht erreichbar. '
                  'Der Original-Refrain ist aus keiner abrufbaren Quelle Note für Note belegt – deshalb keine Datei statt einer erfundenen.',
            quelle='Erstausgabe als Scan: https://imslp.org/wiki/The_One_Horse_Open_Sleigh_(Pierpont,_James) ; Beschreibung: Wikipedia (en) „Jingle Bells“, Abschnitte „Original lyrics“ und „Melody“.',
            tonart='As-Dur (laut Wikipedia, Akkordfolge des Original-Refrains)',
            was_anders_als_heute='1857 als „The One Horse Open Sleigh“ veröffentlicht (Copyright 16.9.1857), 1859 neu als „Jingle Bells; or, The One Horse Open Sleigh“. '
                                 'Der Refrain klang 1857 deutlich anders: absteigende Akkordfolge As – Es/G – f-Moll – C – Des – As/Es – Es7 – As (ähnlich wie im Kanon von Pachelbel). '
                                 'Die Strophe ist heute weitgehend gleich, nur leicht vereinfacht. Text 1857: „O’er the hills“ (heute „fields“), „Oh what sport to ride and sing“ (heute „What fun it is“), '
                                 'im Refrain „Oh what joy it is to ride“ (heute „fun“). Der heutige, einfachere Refrain ist spätestens seit der Edison-Aufnahme von 1898 belegt; wer ihn geändert hat, ist unbekannt.'),
        standard=dict(
            datei=D + 'jingle-bells-standard.musicxml', etikett='Heute übliche Fassung – Refrain',
            tonart='G-Dur', takt='4/4', takte=16, begleitung='Eigener leichter Satz: rechte Hand Melodie, linke Hand Grundton + Akkord',
            quelle='Allgemein bekannte heutige Refrain-Melodie, aus dem Gedächtnis gesetzt (keine Notenvorlage abrufbar).'),
        lizenz_hinweise='Musik und Text gemeinfrei (Pierpont † 1893). Klaviersatz eigen, frei verwendbar.',
        unsicher='Standard: nur Refrain; Melodie nicht gegen eine gedruckte Ausgabe geprüft; Strophe fehlt. Original: nicht gesetzt (siehe grund).'),
    dict(
        id='o-holy-night', titel='O Holy Night (Cantique de Noël / Minuit, chrétiens)', komponist='Adolphe Adam (1803–1856)',
        texter='Placide Cappeau (französisch, 1847); englisch John Sullivan Dwight (1855)', jahr=1847,
        original=dict(
            datei=None, art='nicht_gesetzt', etikett='Original 1847 – Noten hier nicht gesetzt',
            grund='Keine Notenvorlage (Erstausgabe oder frühe Ausgabe) aus dieser Umgebung abrufbar; das Stück ist zu lang und rhythmisch zu fein, um es verlässlich aus dem Gedächtnis zu setzen.',
            quelle='Frühe Ausgaben als Scan (u. a. Paris: Léon Grus, um 1852): https://imslp.org/wiki/Cantique_de_Noël_(Adam,_Adolphe) ; Beschreibung: Wikipedia (en) „O Holy Night“.',
            tonart='Es-Dur (laut IMSLP-Katalogeintrag; „Andante maestoso“)',
            was_anders_als_heute='Original französisch („Minuit, chrétiens“, Text Placide Cappeau, 1847), uraufgeführt in der Christmette 1847 in Roquemaure. '
                                 'Laut IMSLP-Katalog in Es-Dur; heute meist in C-Dur (mittlere Stimme) oder D-Dur (hohe Stimme) gesungen. '
                                 'Der bekannte englische Text von John Sullivan Dwight (1855) ist keine Übersetzung, sondern eine freie Nachdichtung. '
                                 'Auch der französische Text der ersten Strophe wurde früh geändert (laut Wikipedia).'),
        standard=dict(
            datei=None, etikett='Heute übliche Fassung – Noten hier nicht gesetzt',
            grund='Ohne Notenvorlage nicht verlässlich setzbar (siehe oben).',
            quelle='https://imslp.org/wiki/Cantique_de_Noël_(Adam,_Adolphe) (dort auch Ausgaben in C-Dur und D-Dur)'),
        lizenz_hinweise='Musik und Text gemeinfrei (Adam † 1856, Cappeau † 1877, Dwight † 1893). Moderne Bearbeitungen können geschützt sein.',
        unsicher='Beide Dateien fehlen bewusst. Tonart des Originals nur aus dem IMSLP-Katalog, nicht am Notenbild geprüft.'),
    dict(
        id='hark-the-herald-angels-sing', titel='Hark! The Herald Angels Sing', komponist='Felix Mendelssohn Bartholdy (1809–1847), eingerichtet von William H. Cummings (1831–1915)',
        texter='Charles Wesley (1739), bearbeitet von George Whitefield (1753)', jahr=1840,
        original=dict(
            datei=None, art='nicht_gesetzt', etikett='Original (Mendelssohn 1840 / Cummings 1855) – Noten hier nicht gesetzt',
            grund='Weder Mendelssohns Festgesang (1840) noch Cummings’ Erstdruck waren als Noten abrufbar. Zwei heutige Abschriften des vierstimmigen Satzes stimmen in der Melodie überein, '
                  'weichen aber in den Mittelstimmen ab – welche Cummings’ Original entspricht, ist so nicht belegbar.',
            quelle='Festgesang: Wikipedia (de) „Festgesang zum Gutenbergfest“, (en) „Festgesang“; Cummings: https://imslp.org/wiki/Hark!_The_Herald_Angels_Sing_(Cummings,_William_Hayman)',
            was_anders_als_heute='Die Musik stammt aus dem 2. Lied („Vaterland, in deinen Gauen“, Text Adolf Eduard Proelss) von Mendelssohns „Festgesang zum Gutenbergfest“ (Leipzig 1840) – '
                                 'für Männerchor mit zwei Blechbläser-Orchestern und Pauken, zur 400-Jahr-Feier des Buchdrucks. 1855 legte W. H. Cummings Wesleys Text darunter. '
                                 'Wesley selbst hatte die Melodie seines Osterlieds „Christ the Lord Is Risen Today“ vorgesehen. In Großbritannien wird heute meist David Willcocks’ Satz (1961) gesungen: '
                                 'Strophe 1–2 mit Cummings’ Harmonisierung, Strophe 3 mit Oberstimme (Descant) und eigenem Orgelsatz.'),
        standard=dict(
            datei=D + 'hark-the-herald-angels-sing-standard.musicxml', etikett='Heute übliche Fassung – vierstimmiger Satz',
            tonart='F-Dur', takt='4/4', takte=20, begleitung='Vierstimmiger Satz auf zwei Systeme verteilt (rechts Sopran+Alt, links Tenor+Bass); 1. Strophe unterlegt',
            quelle='Wikipedia (en) „Hark! The Herald Angels Sing“, Notensatz nach IMSLP-Datei PMLP576994 („Hark the Herald Angels Sing – Full Score“); Melodie gegengeprüft mit Mutopia „Mendelssohn (hymntune)“ (Steve Dunlop, nach cyberhymnal.org) – identisch.'),
        lizenz_hinweise='Musik und Text gemeinfrei (Mendelssohn † 1847, Cummings † 1915, Wesley † 1788). ' + CC,
        unsicher='Mittelstimmen (Alt/Tenor/Bass) unterscheiden sich zwischen zwei heutigen Abschriften an einzelnen Stellen (z. B. T. 7–8, 14, 16–20); gesetzt ist die IMSLP-Ausgabe.'),
    dict(
        id='joy-to-the-world', titel='Joy to the World', komponist='Lowell Mason (1792–1872), Melodie „Antioch“ („From Handel“)',
        texter='Isaac Watts (1719)', jahr=1839,
        original=dict(
            datei=D + 'joy-to-the-world-original.musicxml', art='fruehe_fassung',
            etikett='Masons vierstimmiger Satz von 1839 („The Modern Psalmist“, Nr. 144)', als_erstfassung_belegt=False,
            tonart='D-Dur', takt='2/4', takte=20,
            begleitung='Masons vierstimmiger Satz Note für Note auf zwei Systeme verteilt (rechts Sopran+Alt, links Tenor+Bass)',
            quelle='Wikipedia (en) „Joy to the World“, Notensatz nach Lowell Mason, „The Modern Psalmist“ (Boston 1839), Nr. 144 – Faksimile: https://archive.org/details/modernpsalmistco00maso/page/143/mode/1up',
            was_anders_als_heute='Masons allererste Fassung erschien 1836 („Occasional Psalm and Hymn Tunes“, andere Harmonisierung, hier nicht zugänglich); 1839 kommt der heutigen Form schon sehr nahe, '
                                 'heute wird meist Masons Ausgabe von 1848 („The National Psalmist“) gesungen. Im Satz von 1839 wird „King“ einen ganzen Takt länger gehalten (20 statt 19 Takte); '
                                 'bei „And heav’n and nature sing“ schweigt der Tenor, der Bass hält einen Orgelpunkt auf D, dann setzen Tenor und Bass mit dem Echo ein. '
                                 'Mason schrieb „From Handel“; Händel-Forscher halten die Anklänge an den „Messiah“ heute für zufällig.'),
        standard=dict(
            datei=D + 'joy-to-the-world-standard.musicxml', etikett='Heute übliche Fassung – leichter Klaviersatz',
            tonart='D-Dur', takt='2/4', takte=19, begleitung='Eigener leichter Satz: rechte Hand Melodie, linke Hand Grundton + Akkord (Harmonien an Masons Satz angelehnt)',
            quelle='Melodie = Masons Sopran mit der heute üblichen kürzeren Note auf „King“ (wie in der Mutopia-Abschrift „Antioch (hymntune)“, nach cyberhymnal.org).'),
        lizenz_hinweise='Musik und Text gemeinfrei (Mason † 1872, Watts † 1748). Original-Datei nach Wikipedia-Notensatz: ' + CC + ' Standard-Datei: eigener Satz, frei verwendbar.',
        unsicher='Kein Liedtext unterlegt (Silbenverteilung im Schlussteil in den Vorlagen widersprüchlich). Original nicht am Faksimile 1839 geprüft. '
                 'Die kürzere „King“-Note der heutigen Fassung stützt sich auf eine Abschrift (cyberhymnal), nicht auf ein Gesangbuch.'),
    dict(
        id='deck-the-halls', titel='Deck the Halls', komponist='Walisische Weise „Nos Galan“',
        texter='Thomas Oliphant (1862); heutiger Wortlaut 19. Jh.', jahr=1862,
        original=dict(
            datei=None, art='nicht_gesetzt', etikett='Original (Nos Galan 1794 / Oliphant 1862) – Noten hier nicht gesetzt',
            grund='Die frühen Drucke (Edward Jones 1794; John Thomas, „Welsh Melodies“ Bd. 2, 1862) liegen nur als Bilder vor; die Bildserver waren aus dieser Umgebung nicht erreichbar.',
            quelle='Wikipedia (en) „Deck the Halls“ (mit Abbildungen beider Drucke); Ausgaben: https://imslp.org/wiki/Deck_the_Halls_(Welsh_Folk_Music)',
            was_anders_als_heute='Melodie: walisisches Neujahrslied „Nos Galan“, ältester bekannter Druck 1794 (Harfenist Edward Jones; manche Quellen nennen 1784), deutlich älter. '
                                 'Im Walisischen ist die dritte „Fa-la“-Zeile ein Instrumental-Zwischenspiel (Harfe), die vierte mehr gebrochen-akkordisch – die englische Fassung singt beide anders. '
                                 'Englischer Text 1862 von Thomas Oliphant (neben walisischem Text von Talhaiarn): „Deck the hall“ (Einzahl, bis etwa 1892), '
                                 '„Fill the meadcup, drain the barrel“ (heute „Don we now our gay apparel“), „Troll the ancient Christmas carol“ (heute „Yuletide carol“).'),
        standard=dict(
            datei=D + 'deck-the-halls-standard.musicxml', etikett='Heute übliche Fassung – leichter Klaviersatz',
            tonart='F-Dur', takt='4/4', takte=16, begleitung='Eigener leichter Satz: rechte Hand Melodie, linke Hand Grundton + Akkord; 1. Strophe unterlegt',
            quelle='Heute übliche Melodie; gegengeprüft mit „Nos Galan“ der Nottingham Music Database (ABC: https://raw.githubusercontent.com/jukedeck/nottingham-dataset/master/ABC_cleaned/xmas.abc) – gleiche Töne im A- und B-Teil.'),
        lizenz_hinweise='Melodie und Text gemeinfrei (Volksweise; Oliphant † 1873; heutiger Wortlaut 19. Jh.). Klaviersatz eigen, frei verwendbar.',
        unsicher='Schlusszeile („D–D–D–D–C–B–A–G–F“) nicht in der ABC-Vorlage, nach der heute üblichen Form gesetzt.'),
    dict(
        id='we-wish-you-a-merry-christmas', titel='We Wish You a Merry Christmas', komponist='Volksweise (West Country, England)',
        texter='Volkslied', jahr=1935,
        original=dict(
            datei=None, art='nicht_gesetzt', etikett='Erste belegte Fassung (Arthur Warrell 1935) – Noten hier nicht gesetzt',
            grund='Warrells vierstimmiger Satz („A Merry Christmas: West Country traditional song“, Oxford University Press 1935) war nicht abrufbar. '
                  'Hinweis: Warrell starb 1939 – in der EU ist der Satz gemeinfrei, in den USA kann der Druck von 1935 noch geschützt sein.',
            quelle='https://imslp.org/wiki/We_Wish_You_a_Merry_Christmas_(Warrell,_Arthur_Sydney) ; Wikipedia (en) „We Wish You a Merry Christmas“',
            was_anders_als_heute='Die heute bekannte Form wurde erst durch Arthur Warrell (1883–1939, Bristol) bekannt: vierstimmiger Chorsatz, aufgeführt am 6.12.1935, gedruckt 1935. '
                                 'Bei Warrell heißt es „I wish you a merry Christmas“ statt „We wish you“. Ältere Volksfassungen haben andere Melodien; '
                                 'manche enden mit „Good tidings for Christmas and a happy New Year“.'),
        standard=dict(
            datei=D + 'we-wish-you-a-merry-christmas-standard.musicxml', etikett='Heute übliche Fassung – leichter Klaviersatz',
            tonart='G-Dur', takt='3/4', takte=17, begleitung='Eigener leichter Satz: rechte Hand Melodie, linke Hand Grundton + Akkord; Strophe + Kehrreim unterlegt',
            quelle='Allgemein bekannte Melodie, aus dem Gedächtnis gesetzt (keine Notenvorlage abrufbar). Warrells Satz ist nicht übernommen.'),
        lizenz_hinweise='Melodie und Text: Volksgut, gemeinfrei. Klaviersatz eigen, frei verwendbar. Warrells Satz von 1935 NICHT verwendet.',
        unsicher='Melodie nicht gegen eine gedruckte Ausgabe geprüft.'),
    dict(
        id='the-first-noel', titel='The First Noel (The First Nowell)', komponist='Englische Volksweise (Cornwall)',
        texter='Englisches Volkslied', jahr=1823,
        original=dict(
            datei=None, art='nicht_gesetzt', etikett='Erste Drucke (1823 / 1833) – Noten hier nicht gesetzt',
            grund='Die ersten Drucke (1823; Sandys 1833) und Stainers Satz (1871) waren nur als Scan zugänglich; Scan-Server hier nicht erreichbar.',
            quelle='Stainer 1871: https://imslp.org/wiki/The_First_Nowell_(Stainer,_John) ; Wikipedia (en) „The First Noel“ (Abbildung aus „Carols, New and Old“)',
            was_anders_als_heute='Herkunft Cornwall; heutige Form zuerst gedruckt 1823 und 1833 (Sammlungen von Davies Gilbert und William Sandys – die Angaben dazu sind uneinheitlich); laut Anne Gilchrist (1915) vorher nicht aufgezeichnet – '
                                 'sie vermutete, die Melodie sei ursprünglich eine Oberstimme zu einem anderen Lied gewesen. '
                                 'Heute wird meist John Stainers vierstimmiger Satz aus „Carols, New and Old“ (1871) gesungen. Der Liedtext schwankt zwischen den Liederbüchern.'),
        standard=dict(
            datei=D + 'the-first-noel-standard.musicxml', etikett='Heute übliche Melodie – leichter Klaviersatz',
            tonart='D-Dur', takt='3/4', takte=25, begleitung='Eigener leichter Satz: rechte Hand Melodie, linke Hand Grundton + Akkord (Stainers Satz nicht übernommen)',
            quelle='Allgemein bekannte Melodie, aus dem Gedächtnis gesetzt (keine Notenvorlage abrufbar). Form wie bei Wikipedia beschrieben: eine Phrase zweimal, dann Kehrreim als Abwandlung, alle enden auf der Terz.'),
        lizenz_hinweise='Melodie und Text: Volksgut, gemeinfrei (Stainer † 1901 – auch sein Satz wäre gemeinfrei, ist hier aber nicht enthalten). Klaviersatz eigen.',
        unsicher='Melodie nicht gegen Stainer 1871 geprüft; kein Liedtext unterlegt (Silbenverteilung nicht prüfbar).'),
    dict(
        id='tochter-zion', titel='Tochter Zion, freue dich', komponist='Georg Friedrich Händel (1685–1759)',
        texter='Friedrich Heinrich Ranke (1798–1876)', jahr=1747,
        original=dict(
            datei=D + 'tochter-zion-original.musicxml', art='erstdruck',
            etikett='Erstdruck des Liedes (Ranke nach Händel), vierstimmig in G-Dur', als_erstfassung_belegt=True,
            tonart='G-Dur', takt='4/4', takte=24,
            begleitung='Vierstimmiger Satz Note für Note auf zwei Systeme verteilt; Form A–B–A ausgeschrieben; 1. Strophe in alter Schreibung („kömmt“)',
            quelle='Wikipedia (de) „Tochter Zion, freue dich“, Notensatz nach Louise Reichardt, „Christliche liebliche Lieder“, Nr. 12 „Am Palmsonntage“ (Hamburg: Cranz; Digitalisat der Ausgabe 1847: '
                   'https://daten.digitale-sammlungen.de/0006/bsb00067137/images/index.html?id=00067137&no=12&seite=14). Händels Chor: https://imslp.org/wiki/Judas_Maccabaeus,_HWV_63_(Handel,_George_Frideric)',
            was_anders_als_heute='Händels Chor „See, the conqu’ring hero comes“ (1747 für „Joshua“, 1751 in „Judas Maccabaeus“) steht in G-Dur und hat drei Durchgänge: dreistimmiger Jünglingschor mit Hörnern und Orgel, '
                                 'zweistimmiger Jungfrauenchor mit Flöten, dann vierstimmiger Chor mit Orchester. Ranke nahm nur den vierstimmigen Teil (T. 57–72): Alt/Tenor/Bass gleich, '
                                 'außer T. 13–14 (Bass oktaviert, Tenor auf dem Grundton); im Sopran T. 5–8 Varianten aus anderen Händel-Durchgängen. '
                                 'Heute: F-Dur, alla breve (EG 13, GL 228), Text „kommt“ statt „kömmt“.'),
        standard=dict(
            datei=D + 'tochter-zion-standard.musicxml', etikett='Heute übliche Fassung – vierstimmiger Gesangbuchsatz in F-Dur',
            tonart='F-Dur', takt='2/2', takte=24, begleitung='Vierstimmiger Satz auf zwei Systeme verteilt; Form A–B–A ausgeschrieben; 1. Strophe unterlegt',
            quelle='Wikipedia (en) „Tochter Zion, freue dich“, vierstimmiger Notensatz in F-Dur (2/2). Vgl. EG 13 und GL 228 (nicht gegen diese Bücher geprüft).'),
        lizenz_hinweise='Musik und Text gemeinfrei (Händel † 1759, Ranke † 1876). ' + CC,
        unsicher='Original nach der Ausgabe 1847 (Wikipedia-Vorlage), nicht am Druck von 1826 geprüft. Standard: Mittelstimmen nicht gegen EG 13/GL 228 geprüft.'),
]

fehlt = []
for l in LIEDER:
    for teil in ('original', 'standard'):
        d = l[teil].get('datei')
        if d and not os.path.exists(os.path.join(APP, d)):
            fehlt.append(d)
if fehlt:
    raise SystemExit('Dateien fehlen: ' + ', '.join(fehlt))
ziel = os.path.join(APP, D, 'international.json')
json.dump(LIEDER, open(ziel, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('geschrieben:', ziel, len(LIEDER), 'Lieder,',
      sum(1 for l in LIEDER for t in ('original', 'standard') if l[t].get('datei')), 'Dateien')
