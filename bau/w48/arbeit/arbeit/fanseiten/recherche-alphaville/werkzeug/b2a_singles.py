# Baustein 2a: Singles Alphaville (von Hand aus de/en-Wikipedia) -> teil-singles.json
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from hilfe import *
YT = lade('roh/youtube-belegt.json')
GLL = 'Marian Gold, Bernhard Lloyd, Frank Mertens'
GLE = 'Marian Gold, Bernhard Lloyd, Ricky Echolette'
S = []
def s(titel, datum, album, label, chart_de, autoren, produzenten, b_seite=None, regie=None, yt_key=None, wpt=None, hinweis=None, art='Single', kuenstler='Alphaville', extra_q=()):
    e = {'titel': titel, 'kuenstler': kuenstler, 'art': art, 'datum': datum, 'jahr': int(datum[:4]), 'album': album, 'label': label,
         'chart_de': chart_de, 'autoren': autoren, 'produzenten': produzenten}
    if b_seite: e['b_seite'] = b_seite
    if regie: e['video_regie'] = regie
    such = titel.split(' (')[0]
    e['apple_music_suchlink'] = apple(such)
    y = {'suchlink': yt_suche(such)}
    if yt_key and yt_key in YT:
        y['offiziell_url'] = yt(YT[yt_key]['id']); y['beleg'] = YT[yt_key]['beleg']
    else:
        y['offiziell_url'] = None; y['beleg'] = 'kein offizieller Video-Link belegt – nur Suchlink'
    e['youtube'] = y
    e['songtext_link'] = songtext(such)
    q = [WP_DISKO_DE, WP_DISKO_EN]
    if wpt:
        for lang, t in wpt: q.insert(0, wp(lang, t))
    q += list(extra_q)
    e['quellen'] = q
    if hinweis: e['hinweis'] = hinweis
    S.append(e)
FY = 'Forever Young'; AU = 'Afternoons in Utopia'; BB = 'The Breathtaking Blue'
s('Big in Japan', '1984-01-12', FY, 'WEA', 1, GLL, '„Orlando“ (laut en-Wikipedia Pseudonym von Wolfgang Loos; laut de-Wikipedia von Andreas Budde, Wolfgang Loos und Colin Pearson)', 'Seeds', 'Dieter Meier', 'Big in Japan',
  [('en', 'Big in Japan (Alphaville song)'), ('de', 'Big in Japan (Lied)')], 'DE Gold; Platz 1 auch in der Schweiz, Schweden und den US-Dance-Charts; UK Platz 8.')
s('Sounds Like a Melody', '1984-05-14', FY, 'WEA', 3, GLL, 'Andreas Budde; Wolfgang Loos (auf manchen Ausgaben als „Orlando“)', 'The Nelson Highrise (Sector One: The Elevator)', 'Rolf Spinrads', 'Sounds Like a Melody',
  [('en', 'Sounds Like a Melody'), ('de', 'Sounds Like a Melody')], 'Streicher am Ende: Ensemble der Deutschen Oper Berlin unter Wolfgang Loos (de-Wikipedia). Nr. 1 in Schweden.')
s('Forever Young', '1984-09-03', FY, 'WEA', 4, GLL + ' (Text: Marian Gold)', 'Colin Pearson, Wolfgang Loos, Andreas Budde', 'Welcome to the Sun', 'Brian Ward', 'Forever Young',
  [('en', 'Forever Young (Alphaville song)'), ('de', 'Forever Young (Alphaville-Lied)')], 'Datum: de-Wikipedia 03.09.1984, en-Infobox 20.09.1984. Erfolgreichstes Lied der Band (über 3,7 Mio. Einheiten laut de-Diskografie); Video gedreht im Holloway Sanatorium (Surrey).',
  extra_q=[web('Liedtext + Übersetzung (Musixmatch, verlinkt von de-Wikipedia)', 'https://www.musixmatch.com/lyrics/Alphaville/Forever-Young/translation/german')])
s('Jet Set', '1985-02-28', FY, 'Atlantic / WEA', 11, GLL, 'Colin Pearson, Wolfgang Loos', 'Golden Feeling (Titelsong zum Kinofilm „Der Bulle und das Mädchen“; Autoren laut en-Infobox Gold, Lloyd, Echolette)', 'Karl-Heinz Danguillier', None,
  [('en', 'Jet Set (Alphaville song)'), ('de', 'Jet Set (Lied)')], 'Albumfassung heißt „The Jet Set“; 12"-Remix von Jellybean (John Benitez). Datum en-Infobox: 01.03.1985.')
s('Dance with Me', '1986-03-27', AU, 'Atlantic / WEA', 11, GLE, 'Steve Thompson, Michael Barbiero', 'The Nelson Highrise (Sector Two: The Mirror)', 'Karl-Heinz Danguillier, Marian Gold', 'Dance with Me',
  [('en', 'Dance with Me (Alphaville song)')])
s('Universal Daddy', '1986-06-27', AU, 'Atlantic / WEA', 36, GLE, 'Peter Walsh', 'Next Generation', None, None, [('en', 'Universal Daddy')])
s('Jerusalem', '1986-12-05', AU, 'Atlantic / WEA', 57, GLE, 'Wolfgang Loos', 'Vingt Mille Lieues Sous Les Mers (inkl. The Nelson Highrise Sector 3: The Garage)', None, None, [('en', 'Jerusalem (Alphaville song)')], 'Nur in Deutschland als Single; en-Infobox: November 1986.')
s('Sensations', '1986-12', AU, 'WEA', None, GLE, 'Peter Walsh (laut Album-Credits: alle Titel Walsh, außer vermerkt)', 'Vingt Mille Lieues Sous Les Mers', None, None, [('en', 'Afternoons in Utopia')], 'Single für Österreich, Frankreich, Niederlande, Schweiz.')
s('Red Rose', '1987-04-16', AU, 'Atlantic / WEA', None, GLE, 'Peter Walsh', 'Big Yellow Sun (Europa) / Next Generation (USA)', 'Gulyas Buda', None, [('en', 'Red Rose (Alphaville song)')])
s('Romeos', '1989-03-10', BB, 'WEA / Atlantic', 45, GLE, 'Klaus Schulze und Alphaville', 'Headlines', 'Ian Pringle', None, [('en', 'Romeos (song)')])
s('Summer Rain', '1989-06-23', BB, 'WEA', None, GLE, 'Klaus Schulze und Alphaville', 'Sister Sun', 'Susanne Bier', None, [('en', 'The Breathtaking Blue')])
s('Mysteries of Love', '1990-01-12', BB, 'WEA', None, GLE, 'Klaus Schulze und Alphaville', 'Like Thunder', 'Alex Proyas', None, [('en', 'The Breathtaking Blue')])
s('Big in Japan 1992 A.D.', '1992', 'First Harvest 1984–92', 'WEA', None, GLL, None, None, None, None, [('en', 'Big in Japan (Alphaville song)')], 'Neuauflage; Finnland Platz 3, Schweden Platz 15 (en-Diskografie). Produzent nicht geprüft.')
s('Fools', '1994-07-08', 'Prostitute', 'WEA', 70, GLE, 'Alphaville', None, 'Scott Kennedy', 'Fools', [('en', 'Fools (Alphaville song)')])
s('The Impossible Dream', '1994-11-18', 'Prostitute', 'WEA', None, 'Musik: Marian Gold, Bernhard Lloyd, Rainer Bloss; Text: Gold, Lloyd, Ricky Echolette, Eric Sooter', 'Alphaville', None, None, None, [('en', 'Prostitute (Alphaville album)')], 'Eigenkomposition – nicht das gleichnamige Musical-Lied.')
s('Wishful Thinking', '1997-06-13', 'Salvation', 'WEA', None, 'Musik: Bernhard Lloyd, Marian Gold, Ricky Echolette; Text: Marian Gold', 'Andy Richards', None, None, None, [('en', 'Salvation (Alphaville album)')], 'Datum: de-Diskografie 13.06.1997; en-Albumartikel nennt Februar 1997.')
s('Flame', '1999-01-24', 'Salvation', 'WEA', None, 'Musik: Bernhard Lloyd, Marian Gold, Ricky Echolette; Text: Marian Gold', 'Andy Richards', None, None, None, [('en', 'Salvation (Alphaville album)')], 'Jahr widersprüchlich: de-Diskografie 24.01.1999, en-Diskografie 1997 (Juni 1997).')
s('Monkey in the Moon', '1998', 'Salvation', 'Metropolis (USA)', None, 'Musik: Bernhard Lloyd, Marian Gold, Ricky Echolette; Text: Marian Gold', 'Andy Richards', None, None, None, [], 'Nur in der en-Diskografie geführt.')
s('Soul Messiah', '1999-10', 'Salvation', 'Metropolis (USA)', None, 'Musik: Bernhard Lloyd, Marian Gold, Ricky Echolette; Text: Marian Gold', 'Andy Richards', None, 'Nicholas Buchholz', None, [], 'Laut en-Diskografie nur in den USA erschienen.')
s('Dance with Me 2001 (Paul van Dyk Remix)', '2001', 'Forever Pop', 'Warner', None, GLE, 'Remix: Paul van Dyk', None, None, None, [('en', 'Dance with Me (Alphaville song)')], art='Remix-Single')
s('Forever Young 2001', '2001', 'Forever Pop', 'Warner', None, GLL, None, None, 'Nicholas Buchholz (de-Diskografie) – en nennt für das 2001er Video Cartoon Saloon', None, [], 'Limitierte Fan-Ausgabe.', art='Remix-Single')
s('Moongirl', '2002-05-03', 'CrazyShow', 'Alphaville (Eigenvertrieb)', None, None, None, None, None, None, [], 'Promo-Single, verkauft auf der „Miracle Healing Tour 2002“. Autoren nicht geprüft.', art='Promo-Single')
s('Elegy', '2003-01-29', '– (Beilage zu CrazyShow)', 'Alphaville (Eigenvertrieb)', None, None, None, None, None, None, [], 'Limitiert auf 700 Stück. Autoren nicht geprüft.', art='Promo-Single')
s('Criminal Girl', '2005', None, None, None, None, None, None, None, None, [], 'Nur in der en-Diskografie geführt; Label/Autoren nicht geprüft.')
s('Forever Young (Bill Hamel Remix)', '2006', None, None, None, GLL, 'Remix: Bill Hamel', None, None, None, [('en', 'Forever Young (Alphaville song)')], 'Nur in Australien.', art='Remix-Single')
s('I Die for You Today', '2010-10-22', 'Catching Rays on Giant', 'We Love Music (Universal)', 15, 'Marian Gold, Martin Lister, The Outsider', 'Jochen Schmalbach, Thorsten Brötzmann (Titel 1); David Goodes, Martin Lister (Titel 2)', None, 'Sandra Marschner', None,
  [('en', 'I Die for You Today')], 'Download ab 08.10.2010, CD 22.10.2010 (en-Wikipedia); en-Infobox nennt abweichend 22.08.2010.')
s('Song for No One', '2011-03-04', 'Catching Rays on Giant', 'We Love Music (Universal)', 50, 'Marian Gold, Martin Lister, David Goodes', 'Jochen Schmalbach, Thorsten Brötzmann', 'Unplugged Medley', 'Frank Sennholz', None, [('en', 'Song for No One')], 'Download 01.03.2011, CD 04.03.2011.')
s('Heartbreak City', '2017-03-10', 'Strange Attractor', 'Polydor (Universal)', None, 'Musik: Marian Gold, Andreas Schwarz-Ruszczynski, Martin Lister; Text: Marian Gold', 'Alphaville, Andreas Schwarz-Ruszczynski', None, 'Bettina Ehrhardt, Marian Gold', None, [('en', 'Strange Attractor (album)')])
s('Love Will Find a Way', '2018-11-23', 'Sing meinen Song – Das Weihnachtskonzert, Vol. 5', None, None, None, None, None, None, None, [], 'Aus der TV-Reihe „Sing meinen Song“. Autoren/Original nicht geprüft.')
s('Summer in Berlin (Schiller x Alphaville)', '2021-02-05', 'Summer in Berlin (Schiller)', 'Sony Music Artist Concepts', None, 'Original: Text Marian Gold, Musik Bernhard Lloyd, Frank Mertens', 'Christopher von Deylen (Schiller)', None, 'Marcus Sternberg', 'Summer in Berlin (Schiller x Alphaville)', [('en', 'Summer in Berlin (album)')], 'Neue Fassung des Liedes vom Album „Forever Young“ (1984).', kuenstler='Schiller x Alphaville')
s('Big in Japan (Symphonic Version)', '2022-04-29', 'Eternally Yours', 'Neue Meister (Edel)', None, GLL, 'Marian Gold, Christian Lohr, Max Knoth', None, 'Jürgen Schindler', 'Big in Japan (Symphonic Version 2022)', [('de', 'Eternally Yours (Alphaville-Album)')], 'Mit dem Deutschen Filmorchester Babelsberg.')
s('Sounds Like a Melody (Symphonic Version)', '2022-06-11', 'Eternally Yours', 'Neue Meister (Edel)', None, GLL, 'Marian Gold, Christian Lohr, Max Knoth', None, 'Alex Schroer', None, [('de', 'Eternally Yours (Alphaville-Album)')], 'Datum laut en-Wikipedia (Community-Beitrag des Kanals); de: Juni 2022.')
s('Forever Young (Symphonic Version)', '2022-08', 'Eternally Yours', 'Neue Meister (Edel)', None, GLL, 'Marian Gold, Christian Lohr, Max Knoth', None, 'Jürgen Schindler', None, [('de', 'Eternally Yours (Alphaville-Album)')], 'Dritte Single laut de-Wikipedia; en-Wikipedia nennt „Dance With Me“ als drittes vorgestelltes Lied (Podcast 27.07.2022).')
s('Forever Young (mit David Guetta & Ava Max)', '2024-10-18', '–', 'Warner (Katalog 5021732519450 laut de-Wikipedia)', 10, GLL + ' (Original)', 'nicht geprüft', None, 'Gemma Yin', 'Forever Young (mit David Guetta & Ava Max)', [('de', 'Forever Young (Alphaville-Lied)')], 'Erster Top-10-Hit seit fast 40 Jahren; US Platz 90 (en) bzw. Einstieg 99.', kuenstler='Alphaville, David Guetta & Ava Max')
speichere('teil-singles.json', S)
print(len(S), 'Singles;', sum(1 for x in S if x['youtube']['offiziell_url']), 'mit belegtem Video')
