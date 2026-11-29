# Stellt die Rohdaten der Musik-Fanseiten aus den Recherche-Dateien zusammen (nur Zusammenführen, nichts geändert).
# Aufruf: python3 -I bau-werkzeug/musik_daten.py <fanseiten-ordner>
import json, os, sys
F = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
rb = os.path.join(F, 'recherche-bohlen')
solo = json.load(open(os.path.join(rb, 'ld-teil-bohlen-solo-de.json')))
bohlen = {
    'leben_diskografie': json.load(open(os.path.join(rb, 'bohlen-leben-diskografie.json'))),
    # Solo-Teil der de-Wikipedia-Diskografie (Zwischenstand der Recherche); die Chartliste für andere steckt schon in den Produktionen
    'solo': {k: solo[k] for k in ('Studioalben', 'Soundtracks', 'Singles', 'Als Gastmusiker')},
    'produktionen': json.load(open(os.path.join(rb, 'bohlen-produktionen.json'))),
    'auftritte': json.load(open(os.path.join(rb, 'bohlen-auftritte.json'))),
}
json.dump(bohlen, open(os.path.join(F, 'daten', 'bohlen.json'), 'w'), ensure_ascii=False)
ra = os.path.join(F, 'recherche-alphaville')
json.dump(json.load(open(os.path.join(ra, 'alphaville.json'))), open(os.path.join(F, 'daten', 'alphaville.json'), 'w'), ensure_ascii=False)
print('daten/bohlen.json + daten/alphaville.json geschrieben')
