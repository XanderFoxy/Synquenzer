import json, sys, glob, os, importlib.util
basis = os.path.dirname(os.path.abspath(__file__))
laender = []
for t in ["teil1", "teil2", "teil3"]:
    spec = importlib.util.spec_from_file_location(t, os.path.join(basis, t + ".py"))
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    laender += m.LAENDER
reihe = ["CN","JP","KP","KR","TW","VN","TH","ID","PH","MY","SG","MM","KH","LA","BN","TL"]
laender.sort(key=lambda l: reihe.index(l["iso2"]))
daten = {"region": "Ost- und Südostasien", "laender": laender}
ziel = sys.argv[1]
with open(ziel, "w", encoding="utf-8") as f:
    json.dump(daten, f, ensure_ascii=False, indent=1)
print("geschrieben", ziel)
