import json, os
# erg_anhaengen.py : hängt die Ergänzungs-Kandidaten (Disco/Schlager) hinten an lieder_verkn.json an (idempotent)
K = json.load(open('erg_kandidaten.json'))
DE = {}; [DE.update(json.load(open(f))) for f in ('art/erg_de.json', 'art/erg_de2.json')]
EN = json.load(open('art/erg_en.json'))
def gut(db, t): return t if t and t in db and not db[t]['fehlt'] and db[t]['wikitext'] and 'Begriffsklärung' not in db[t]['wikitext'] else None
DE_FIX = {'I Feel Love': 'I Feel Love (Donna-Summer-Lied)', 'Disco Inferno': 'Disco Inferno (The-Trammps-Lied)', 'Ein Festival der Liebe': 'Ein Festival der Liebe (Lied)'}
L = json.load(open('lieder_verkn.vor_erg.json'))
n0 = len(L)
K = [k for k in K if not k.get('weglassen')]
for i, k in enumerate(K):
    de_t = gut(DE, DE_FIX.get(k['de'], k['de'])); en_t = gut(EN, k['en'])
    if k['titel'] == 'Tanze Samba mit mir': de_t = None  # de-Artikel behandelt das italienische Original (Raffaella Carrà), nicht Tony Holidays Fassung
    L.append(dict(titel=k['titel'], interpret=k['interpret'], jahr_chart=k['jahr'], quelle_liste='ergaenzung', ergaenzung=k['art'], de_nr1=None,
                  weitere_fassungen=[], titel_alle=[k['titel']], de_link=de_t, autor='', de_jahr=[], us_jahr=None, interpret_links=[], interpret_links_en=[],
                  en_link=en_t, nr=n0 + i, de_t=de_t, en_t=en_t, chart_hand=k.get('chart_hand')))
json.dump(L, open('lieder_verkn.json', 'w'), ensure_ascii=False)
print('angehängt', len(K), 'ab nr', n0, [(x['titel'], bool(x['de_t']), bool(x['en_t'])) for x in L[n0:]])
