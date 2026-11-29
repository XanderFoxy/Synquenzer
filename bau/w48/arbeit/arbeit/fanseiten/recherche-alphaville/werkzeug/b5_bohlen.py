# Baustein 5: Gab es eine Verbindung zu Dieter Bohlen? -> teil-bohlen.json
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from hilfe import *
B = {
 'ergebnis': 'nicht belegt',
 'aussage': 'Es gibt keinen Beleg für eine Zusammenarbeit von Dieter Bohlen mit Alphaville oder Marian Gold – weder als Autor, Produzent, Remixer noch als Gast.',
 'geprueft': [
  {'was': 'Wikipedia-Artikel Alphaville (de/en), Alphaville-Diskografie (de/en), Marian Gold (de/en), Bernhard Lloyd, Frank Mertens, Ricky Echolette, Rainer Bloss, 13 Single- und 14 Albumartikel', 'treffer_bohlen': 0,
   'quellen': [WP_BAND_DE, WP_BAND_EN, WP_DISKO_DE, WP_DISKO_EN, WP_GOLD_DE, WP_GOLD_EN]},
  {'was': 'Credits aller Studioalben und Singles (Autoren/Produzenten): Colin Pearson, Wolfgang Loos, Andreas Budde, Peter Walsh, Steve Thompson, Michael Barbiero, Klaus Schulze, Andy Richards, Jochen Schmalbach, Thorsten Brötzmann, Andreas Schwarz-Ruszczynski, Christian Lohr, Max Knoth', 'treffer_bohlen': 0,
   'quellen': [wp('en', 'Forever Young (Alphaville album)'), wp('en', 'Afternoons in Utopia'), wp('en', 'Salvation (Alphaville album)')]},
  {'was': 'Gegenprobe: Wikipedia-Liste der von Dieter Bohlen geschriebenen/produzierten Lieder (über 1000 Werke, Schwester-Recherche recherche-bohlen/bohlen-produktionen.json)', 'treffer_alphaville': 0,
   'quellen': [wp('de', 'Liste der von Dieter Bohlen geschriebenen oder produzierten Lieder', 'Wikipedia (de): Liste der Bohlen-Lieder (Titel laut Schwester-Recherche)')]},
  {'was': 'Websuche „Dieter Bohlen Alphaville Marian Gold Zusammenarbeit“ (29.11.2026)', 'treffer_bohlen': 0, 'quellen': []}],
 'nur_beruehrungspunkte': [
  {'text': 'Gemeinsame Bühnen-Abende mit Thomas Anders (Sänger von Modern Talking, nicht Bohlen): „Star Night“ Stockholm am 05.02.2027 und „80s Super Show“ Hannover am 13.03.2027 – das ist nur ein gemeinsames Programm, keine Zusammenarbeit.',
   'quellen': [web('Avicii Arena – Star Night', 'https://aviciiarena.se/en/events/music-show/star-night/'), web('hannover.de – 80s Super Show 2027', 'https://www.hannover.de/Veranstaltungskalender/Konzerte/Konzert-Highlights-in-Hannover/80s-Super-Show-2027-in-Hannover')]},
  {'text': 'Der seit 2026 bei Alphaville spielende Schlagzeuger Patrick Metzger stand laut Wikipedia früher u. a. mit Thomas Anders auf der Bühne.', 'quellen': [wp('de', 'Patrick Metzger')]}],
 'verwechslungsgefahr': 'Der Name „Gold“ in Bohlens Liederliste gehört zu Tommy Gold (anderer Sänger), nicht zu Marian Gold (laut Schwester-Recherche).'
}
speichere('teil-bohlen.json', B)
