import json, os
# p1: Handkorrekturen der Artikelzuordnung in titel.json übernehmen
os.chdir(os.path.dirname(os.path.abspath(__file__)))
T = json.load(open('titel.json')); H = json.load(open('titel_hand.json'))
for k, v in H.items():
    T[k].update(v)
json.dump(T, open('titel.json', 'w'), ensure_ascii=False, indent=0)
print('ok', len(H))
