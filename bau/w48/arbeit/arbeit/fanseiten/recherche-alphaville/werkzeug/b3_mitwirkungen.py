# Baustein 3: Mitwirkungen bei anderen (Gastauftritte, Produktionen, Benefiz, Oper, TV) -> teil-mitwirkungen.json
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from hilfe import *
M = []
def m(jahr, wer, projekt, rolle, *q, titel=None, chart_de=None, hinweis=None, apple_k=None):
    e = {'jahr': jahr, 'wer': wer, 'projekt': projekt, 'rolle': rolle}
    if titel: e['titel'] = titel
    if chart_de: e['chart_de'] = chart_de
    if titel and apple_k: e['apple_music_suchlink'] = apple(titel, apple_k); e['youtube'] = {'offiziell_url': None, 'suchlink': yt_suche(titel, apple_k)}
    e['quellen'] = list(q)
    if hinweis: e['hinweis'] = hinweis
    M.append(e)
m(1985, 'Alphaville', 'Band für Afrika (Benefiz für die Hungersnot in Äthiopien)', 'Mitsänger', wp('de', 'Nackt im Wind'), wp('de', 'Band für Afrika'), WP_DISKO_DE, titel='Nackt im Wind', chart_de=3, hinweis='VÖ 21./23.01.1985; Musik Herbert Grönemeyer, Text Wolfgang Niedecken.', apple_k='Band für Afrika')
m(1985, 'Alphaville', 'Kinofilm „Der Bulle und das Mädchen“', 'Titelsong', WP_BAND_DE, wp('de', 'Jet Set (Lied)'), titel='Golden Feeling', hinweis='B-Seite von „Jet Set“.', apple_k='Alphaville')
m(1986, 'Marian Gold', 'Die Goldenen Zitronen – „Für immer Punk“ (Parodie auf „Forever Young“)', 'singt den letzten Refrain', wp('de', 'Forever Young (Alphaville-Lied)'), web('viertausendhertz.de: Interview Marian Gold (2019, Min. 46; Archiv)', 'https://web.archive.org/web/20210105141613/https://viertausendhertz.de/rf01/'), titel='Für immer Punk', apple_k='Die Goldenen Zitronen')
m(1986, 'Marian Gold', 'Wolf Maahn & Unterstützung (Benefiz gegen Atomkraft)', 'Begleitgesang im Chor', wp('de', 'Tschernobyl (Das letzte Signal)'), titel='Tschernobyl (Das letzte Signal)', chart_de=24, apple_k='Wolf Maahn')
m(1986, 'Marian Gold', 'Anti-WAAhnsinns-Festival (gegen die WAA Wackersdorf)', 'Auftritt ohne Gage', WP_GOLD_DE)
m('1988/89', 'Alphaville + Klaus Schulze', 'Album „The Breathtaking Blue“', 'Koproduktion (Schulze als Produzent)', wp('de', 'Klaus Schulze'), wp('en', 'The Breathtaking Blue'))
m(1991, 'Alphaville', 'Projekt „Love Is the Answer“', 'Gastbeitrag', WP_DISKO_DE, titel='Love Is the Answer', hinweis='Einzelheiten nicht geprüft.')
m(2001, 'Marian Gold', 'Band Sputnik Roadhouse im TV-Film „Klassentreffen – Mordfall unter Freunden“ (Sat.1)', 'Auftritt', WP_GOLD_DE)
m(2001, 'Bernhard Lloyd + Max Holler', 'Atlantic Popes (Album „Atlantic Popes“)', 'Marian Gold singt Begleitgesang auf „Games“', wp('en', 'Atlantic Popes'), wp('de', 'Atlantic Popes'), titel='Games', apple_k='Atlantic Popes')
m(2002, 'Alphaville / Marian Gold', 'Night of the Proms (Tour durch Deutschland)', 'Auftritte mit „Big in Japan“, „Forever Young“; Gold beim gemeinsamen „Let It Be“', WP_BAND_EN, WP_GOLD_DE)
m(2003, 'Marian Gold', 'Oper „L’invenzione degli angeli / Die Erfindung der Engel“ (Klaus Schulze, Hermann Schneider)', 'Gesangsrolle „Der Gesandte“', WP_GOLD_DE)
m(2005, 'Marian Gold', 'DJ Kai Hawaii', 'Duett', WP_GOLD_DE, titel='Für Dich', hinweis='Im Online-Spiel „Dark Age of Camelot“ enthalten.', apple_k='Kai Hawaii')
m(2008, 'Alphaville', 'Stefano Prada feat. Alphaville', 'Gast (Neufassung)', WP_DISKO_DE, titel="Forever Young '08", apple_k='Stefano Prada')
m(2014, 'Alphaville', 'Karel Gott feat. Alphaville (live)', 'Gast', WP_DISKO_DE, titel='Forever Young – Být stále mlád (Live)', apple_k='Karel Gott')
m(2017, 'Alphaville', 'Gregor Meyle – „Meylensteine, Vol. 2“', 'Duette', WP_DISKO_DE, titel='Forever Young / Sounds Like a Melody', apple_k='Gregor Meyle')
m(2018, 'Marian Gold', 'TV-Show „Sing meinen Song – Das Tauschkonzert“ (Staffel 5)', 'Teilnehmer; u. a. „Love Will Find a Way“ auf dem Weihnachtskonzert-Album', WP_GOLD_DE, WP_DISKO_DE, wp('de', 'Jet Set (Lied)'))
m(2020, 'Bernhard Lloyd', 'Blank & Jones', 'Remix „Sounds Like a Melody“ zum Record Store Day', wp('de', 'Bernhard Lloyd'))
m(2020, 'Marian Gold', 'Renard (Markus Reinhardt, Ex-Wolfsheim)', 'Leadgesang', web('alphaville.info: Renard feat. Marian Gold', 'https://www.alphaville.info/renard-feat-marian-gold/'),
  web('post-punk.com: Renard veröffentlicht „Hotel“ mit Marian Gold', 'https://post-punk.com/wolfsheims-markus-reinhardt-aka-renard-releases-the-melancholy-hotel-with-alphavilles-marian-gold/'),
  titel='Hotel / Damn Happy', hinweis='Beide auf Renards Album „Waking Up in a Different World“ (Metropolis Records).', apple_k='Renard Marian Gold')
m(2021, 'Alphaville', 'Schiller x Alphaville', 'Neufassung + Gesang', wp('en', 'Summer in Berlin (album)'), web('alphaville.info: New Single! Schiller x Alphaville', 'https://www.alphaville.info/new-single-schiller-x-alphaville/'), titel='Summer in Berlin', apple_k='Schiller Alphaville')
m(2024, 'Alphaville', 'David Guetta & Ava Max', 'Neufassung „Forever Young“', wp('de', 'Forever Young (Alphaville-Lied)'), titel='Forever Young', chart_de=10, apple_k='David Guetta Ava Max Alphaville')
m(2026, 'Marian Gold / Alphaville', 'Die Toten Hosen (Konzert Halle Münsterland, 02.09.2026)', 'Gast: „Für immer Punk“-Mash-up und „Forever Young“', wp('de', 'Forever Young (Alphaville-Lied)'),
  web('Rolling Stone: Toten Hosen reagieren auf Alphaville-Streit', 'https://www.rollingstone.de/campino-alphaville-gluecksgefuehle-festival-streit-3185651/'), hinweis='Nach der Ausladung vom Glücksgefühle-Festival.')
ANDERE = {'hinweis': 'Coverversionen anderer (Laura Branigan 1984, Interactive 1994, Youth Group 2005/06, Jay-Z „Young Forever“ 2009, Bushido & Karel Gott „Für immer jung“ 2008, Cash Cash 2010, Guano Apes „Big in Japan“ 2000 u. v. m.) sind keine Mitwirkungen von Alphaville; Liste bei Wikipedia.',
          'quellen': [wp('de', 'Forever Young (Alphaville-Lied)'), wp('en', 'Forever Young (Alphaville song)'), wp('en', 'Big in Japan (Alphaville song)'), web('coverinfo.de: Forever Young', 'https://cover.info/de/song/Alphaville-Forever-Young')]}
speichere('teil-mitwirkungen.json', {'eintraege': M, 'coverversionen_anderer': ANDERE})
print(len(M), 'Mitwirkungen')
