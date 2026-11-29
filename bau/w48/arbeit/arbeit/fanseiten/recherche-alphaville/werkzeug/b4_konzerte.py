# Baustein 4: Konzert-Chronologie + aktuelle/künftige Termine (Stand 29.11.2026) -> teil-konzerte.json
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from hilfe import *
SETLIST_KUENSTLER = 'https://www.setlist.fm/setlists/alphaville-53d6ffb1.html'
C = []
def c(datum, ort, anlass, *q, status='stattgefunden', hinweis=None, setlist_suche=None):
    e = {'datum': datum, 'ort': ort, 'anlass': anlass, 'status': status,
         'setlist_fm': setlist(setlist_suche or ('Alphaville ' + ort.split(',')[0] + ' ' + datum[:4])), 'quellen': list(q)}
    if hinweis: e['hinweis'] = hinweis
    C.append(e)
c('1981-12', 'Münster (?)', 'Erster Auftritt der Nelson Community', WP_BAND_DE, hinweis='Ort nicht eindeutig belegt.')
c('1982-12-31', 'Enger, Forum', 'Erstes Konzert (noch als „Forever Young“) – danach zehn Jahre kein Konzert', WP_BAND_DE, WP_BAND_EN, setlist_suche='Alphaville Enger')
c('1984-02-01', 'ZDF „Flashlights“ (TV)', 'Erster Fernsehauftritt mit „Big in Japan“', WP_BAND_DE, web('YouTube (Alphaville official)', yt('HcsYb3OoM8c')), status='TV-Auftritt')
c('1986-07', 'Burglengenfeld (Bayern), 5. Anti-WAAhnsinns-Festival', 'Marian Gold tritt ohne Gage auf (Festival gegen die WAA Wackersdorf, rund 100.000 Besucher)', WP_GOLD_DE, wp('de', 'Anti-WAAhnsinns-Festival'), setlist_suche='Anti-WAAhnsinns-Festival 1986')
c('1993 (Sommer)', 'Beirut, Libanon', 'Erstes Konzert seit 1982, auf Einladung der deutschen Botschaft', WP_BAND_DE)
c('1995', 'Tournee „Peace on Earth“', 'Erste Tour der Bandgeschichte', WP_BAND_DE, setlist_suche='Alphaville 1995')
c('1999-07-17', 'Salt Lake City, USA', 'Erste US-Konzerte; Mitschnitt „Little America“ (DVD 2001)', WP_BAND_DE, WP_BAND_EN)
c('2002', 'Deutschland-Tour „Night of the Proms“', 'Gastauftritte mit „Big in Japan“ und „Forever Young“', WP_BAND_EN, WP_GOLD_DE, setlist_suche='Alphaville Night of the Proms 2002')
c('2002-05-03', '„Miracle Healing Tour 2002“', 'Tour, auf der die Promo-Single „Moongirl“ verkauft wurde', WP_DISKO_DE, setlist_suche='Alphaville 2002')
c('2009', 'Münster, Eurocityfest', 'Kostenloses Konzert in der Gründungsstadt', WP_BAND_DE)
c('2009-12', 'Prag, Žofín-Palast', '25-jähriges Bandjubiläum', WP_BAND_DE)
c('2010-11-18', 'Berlin, Quasimodo', 'Release-Party „Catching Rays on Giant“ (kurzes Unplugged-Set)', WP_BAND_EN)
c('2011-03', 'Deutschland-Tour', 'Tour zum Album „Catching Rays on Giant“', WP_BAND_EN, setlist_suche='Alphaville 2011')
c('2014-09', 'Paris, Divan du Monde', '30-jähriges Bandjubiläum', WP_BAND_DE)
c('2017-08', 'USA: Houston, New York, Chicago, San José, Burbank', 'US-Tour zu „Strange Attractor“', WP_BAND_EN, setlist_suche='Alphaville 2017')
c('2018-05-25', 'Los Angeles, Whisky a Go Go', '35 Jahre Alphaville – zwei Abende (25./26.05.), live gestreamt; Box 2019', WP_BAND_EN)
c('2019', '„Forever Young Tour 2019“ (8 deutsche Städte)', 'Tour zur Neuauflage „Forever Young“', web('alphaville.earth: Alphaville Live – Forever Young Tour 2019 (über Suchindex)', 'https://www.alphaville.earth/alphaville-live-forever-young-tour-2019/'), setlist_suche='Alphaville 2019')
c('2023-04', '„Symphonic Tour 2023“ (u. a. Essen Philharmonie, Düsseldorf Tonhalle)', 'Orchester-Tour zu „Eternally Yours“ – von 15 auf über 40 Termine erweitert', web('alphaville.earth: 2023 live auf Jubiläumstour mit Orchester', 'https://www.alphaville.earth/2023-live-auf-jubilaeumstour-mit-orchester/'), web('alphaville.earth: Symphonic Tour 2023', 'https://www.alphaville.earth/symphonic-tour-2023-new-dates/'), setlist_suche='Alphaville 2023')
c('2023-06-12', 'Berlin, Philharmonie', 'Konzert der Symphonic Tour, im Oktober 2023 als DVD erschienen', web('alphaville.earth (über Suchindex)', 'https://www.alphaville.earth/'))
c('2023-12-08', 'Hamburg, Elbphilharmonie', 'Symphonic Tour', web('alphaville.earth: Live in der Elbphilharmonie Hamburg am 08.12.2023', 'https://www.alphaville.earth/live-in-der-elbphilharmonie-hamburg-am-08-12-2023/'))
c('2024-11-02', 'Deutschland: „Forever! Best of 40 Years“-Tour (27 Termine)', 'Tourstart zur Best-of', web('alphaville.earth (über Suchindex)', 'https://www.alphaville.earth/'), setlist_suche='Alphaville 2024')
c('2025-11-29', 'Warschau, EXPO XXI', '40 Jahre „Forever Young“', web('JamBase', 'https://www.jambase.com/show/alphaville-expo-xxi-20251129'))
c('2025-12-10', 'Łódź, Atlas Arena', '40 Jahre „Forever Young“', web('Atlas Arena', 'https://atlasarena.pl/en/alphaville-w-atlas-arenie-40-lecie-hitu-forever-young/'))
c('2026-07-12', 'Istanbul, Cemil Topuzlu Harbiye Açıkhava', 'Open Air (Datum je nach Quelle 12. oder 13.07.)', web('Habertürk', 'https://www.haberturk.com/kultur-sanat/forever-young-efsanesi-istanbul-da-yeniden-hayat-buluyor-alphaville-harbiye-acikhava-ya-geliyor-3895384'))
c('2026-07 (Freitag vor 25.07.)', 'Wien, „Forever Young Festival“', 'Kurzfristig abgesagt (laut Band gesundheitlich bedingt)', web('vienna.at', 'https://www.vienna.at/alphaville-sagt-wien-auftritt-kurzfristig-ab/10349417'), status='abgesagt')
c('2026-07-25', 'Gelsenkirchen, „Die 80er Live“', 'Kurzfristig abgesagt (laut Band gesundheitlich bedingt)', web('heidelberg24 (dpa)', 'https://www.heidelberg24.de/deutschland/80er-festival-schalke-alphaville-faellt-wegen-rippenbruch-aus-zr-94414661.html'), status='abgesagt')
c('2026-07-31', 'Bremen, Seebühne', 'Open Air', web('eventworld (Ticketportal)', 'https://www.eventworld.com/alphaville-bremen-tickets-31-07-2026/event/424739'), status='angekündigt (Durchführung nicht geprüft)')
c('2026-08-01', 'Weimar, Weimarhallenpark', 'Open Air', web('Hypebot Concerts (Aggregator)', 'https://concerts.hypebot.com/artist/a/32978-alphaville'), status='angekündigt (Durchführung nicht geprüft)')
c('2026-09-02', 'Münster, Halle Münsterland', 'Gast bei den Toten Hosen („Für immer Punk“-Mash-up, „Forever Young“)', wp('de', 'Forever Young (Alphaville-Lied)'), web('Rolling Stone', 'https://www.rollingstone.de/campino-alphaville-gluecksgefuehle-festival-streit-3185651/'), status='Gastauftritt', setlist_suche='Die Toten Hosen Münster 2026')
c('2026-09 (3.–6.09.)', 'Hockenheimring, Glücksgefühle-Festival', 'Ausgeladen (Streit um politische Ansagen); nach Wiedereinladung verzichtet die Band', WP_BAND_DE, web('ZDFheute', 'https://www.zdfheute.de/panorama/alphaville-einladung-absage-festival-hockenheimring-100.html'), status='nicht gespielt')
c('2026-09-12', 'Tønsberg, Norwegen', 'Konzert', web('Hypebot Concerts (Aggregator)', 'https://concerts.hypebot.com/artist/a/32978-alphaville'), status='angekündigt (Durchführung nicht geprüft)')
c('2026-10-23', 'Poznań, Polen', '„Forever Young“-Tour Polen', web('eBilet (Ticketportal)', 'https://www.ebilet.pl/en/artysta/alphaville'), status='angekündigt (Durchführung nicht geprüft)')
c('2026-11-28', 'Lublin, Targi Lublin', '„Forever Young“-Tour Polen (Veranstalter AZ-ART)', web('eBilet (Ticketportal)', 'https://www.ebilet.pl/muzyka/pop/alphaville?city=Lublin'), web('alphaville.earth (Startseite laut Suchindex)', 'https://www.alphaville.earth/'), status='gestern (Durchführung nicht geprüft)')

T = []
def t(datum, uhrzeit, ort, halle, anlass, art, *q, hinweis=None):
    e = {'datum': datum, 'uhrzeit': uhrzeit, 'ort': ort, 'halle': halle, 'anlass': anlass, 'beleg_art': art, 'quellen': list(q)}
    if hinweis: e['hinweis'] = hinweis
    T.append(e)
OFF_IDX = web('alphaville.earth – Startseite (Terminliste laut Suchindex; Seite selbst hier nicht abrufbar)', 'https://www.alphaville.earth/')
t('2026-12-04', '20:00 (Einlass 19:00)', 'Monheim am Rhein', 'Kulturraffinerie K714, Großer Saal', 'Alphaville – Live in Concert', 'Veranstalter/Ticketportal + offizielle Liste', OFF_IDX,
  web('regioactive', 'https://www.regioactive.de/konzert/alphaville-live-in-concert-monheim-am-rhein-kulturraffinerie-k714-2026-12-04-tickets-rz54dmSv9G'), web('MVP (Tickets)', 'https://www.mvp.de/nordrhein-westfalen/veranstaltungen/alphaville-live-in-concert-kulturraffinerie-k714-grosser-saal-monheim-am-rhein/'))
t('2027-01-16', '19:00', 'Ankara, Türkei', 'Congresium', 'Konzert', 'Ticket-Aggregator + offizielle Liste', OFF_IDX, web('eventworld', 'https://www.eventworld.com/alphaville-ankara-tickets-16-01-2027/event/424740'))
t('2027-01-30', '19:00', 'Prag, Tschechien', 'O2 arena', '„Three legends, one night“: Alphaville, Tublatanka, Argema – je ein volles Konzert', 'Halle (offizielle Ankündigung)', OFF_IDX,
  web('O2 arena Prag', 'https://www.o2arena.cz/three-legends-one-night-alphaville-tublatanka-and-argema-will-celebrate-45-years-at-the-o2-arena'), hinweis='Ein Portal meldet „ausverkauft“, ein anderes freie Karten.')
t('2027-02-05', '19:00', 'Stockholm, Schweden', 'Avicii Arena', '„Star Night“ (80er-Gala, ab 18) mit u. a. Thomas Anders, Sandra, Samantha Fox, Katrina, Johnny Logan, Ivana Spagna, Baccara, Lasse Holm', 'Halle (offizielle Ankündigung)', OFF_IDX,
  web('Avicii Arena', 'https://aviciiarena.se/en/events/music-show/star-night/'))
t('2027-02-13', None, 'München', 'Olympiahalle', '80s Super Show 2027', 'Veranstalter + offizielle Liste', OFF_IDX, web('80s Super Show – Termine', 'https://80s-supershow.com/events'))
t('2027-02-19', None, 'Opole, Polen', None, '„Forever Young“-Tour Polen', 'Ticketportal', web('eBilet', 'https://www.ebilet.pl/en/artysta/alphaville'))
t('2027-03-06', None, 'Leipzig', 'Quarterback Immobilien Arena', '80s Super Show 2027', 'Veranstalter + offizielle Liste', OFF_IDX, web('80s Super Show – Termine', 'https://80s-supershow.com/events'))
t('2027-03-13', None, 'Hannover', 'ZAG Arena', '80s Super Show 2027 (u. a. mit Thomas Anders und Sandra)', 'Veranstalter + offizielle Liste', OFF_IDX, web('80s Super Show – Termine', 'https://80s-supershow.com/events'),
  web('hannover.de', 'https://www.hannover.de/Veranstaltungskalender/Konzerte/Konzert-Highlights-in-Hannover/80s-Super-Show-2027-in-Hannover'))
t('2027-04-29', None, 'Straßburg, Frankreich', None, '„Forever! Best of 40 Years“', 'Ticketportal', web('regioactive', 'https://www.regioactive.de/alphaville/tour-termine-tickets'), hinweis='Halle nicht genannt.')
t('2027-06-15', '19:00', 'Mainz', 'Zitadelle', 'Alphaville – Live 2027 (Veranstalter MSK Events)', 'Ticketportal', web('MVP (Tickets)', 'https://www.mvp.de/mainz/veranstaltungen/alphaville-live-2027/'))
t('2027-07-04', '19:00', 'Königstein (Sächsische Schweiz)', 'Festung Königstein', 'Festung Königstein Open Air', 'Ticketportal', web('regioactive', 'https://www.regioactive.de/alphaville/tour-termine-tickets'))
t('2027-08-20', '20:00', 'Walbeck', None, 'Konzert', 'Ticketportal', web('regioactive', 'https://www.regioactive.de/alphaville/tour-termine-tickets'), hinweis='Halle nicht genannt.')
K = {'stand': '2026-11-29',
     'hinweis': 'Die offizielle Seite alphaville.earth, setlist.fm und Ticketseiten ließen sich aus dieser Umgebung nicht direkt öffnen. Termine stammen aus dem Suchindex der offiziellen Startseite sowie aus Hallen-, Veranstalter- und Ticketseiten (je Termin angegeben). Vor dem Kauf auf der offiziellen Seite prüfen.',
     'offizielle_seite': 'https://www.alphaville.earth/', 'setlist_fm_kuenstlerseite': SETLIST_KUENSTLER, 'setlist_fm_beleg': 'Adresse aus Suchergebnis, nicht geöffnet',
     'chronologie': C, 'kommende_termine': T,
     'nie_in_grossbritannien': {'text': 'Laut en-Wikipedia ist Alphaville trotz der UK-Erfolge nie im Vereinigten Königreich aufgetreten.', 'quellen': [WP_BAND_EN]}}
speichere('teil-konzerte.json', K)
print(len(C), 'Chronologie,', len(T), 'kommende Termine')
