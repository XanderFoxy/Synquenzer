import json,sys
G={g['gericht_id']:g for g in json.load(open('gerichte.json'))}
for i in sys.argv[1:]:
    g=G[i]; print(i,'|',g['urrezept'][:400]); print()
