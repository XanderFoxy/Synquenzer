import json, sys, collections, re
d = json.load(open(sys.argv[1], encoding="utf-8"))
assert d["stand"] == "2026-11-29"
ids, hues = set(), set()
cnt = collections.Counter(); pos = collections.Counter(); fehler = []
verboten = re.compile(r"Cubasis|iPhone|Spotify|Supabase|GitHub|microKORG|DX7|Perform|And One|Tangerine|Kaninchenbau|Xander|Betz|Lernerin|\.md|`|Jobcenter|Konto|Wohnort", re.I)
for b in d["bereiche"]:
    assert 0 <= b["farbe_hue"] <= 359 and b["farbe_hue"] not in hues, b["id"]; hues.add(b["farbe_hue"])
    for f in b["fragen"]:
        assert f["id"] not in ids, f["id"]; ids.add(f["id"])
        cnt[f["art"]] += 1
        ks = [o["k"] for o in f["optionen"]]
        alltext = f["text"] + " ".join(o["text"] for o in f["optionen"]) + f.get("erklaerung", "")
        if verboten.search(alltext): fehler.append(("verboten", f["id"], verboten.search(alltext).group()))
        if f["art"] == "wissen":
            assert ks[-1] == "w" and f["optionen"][-1]["text"] == "weiß ich nicht", f["id"]
            assert ks.count("w") == 1 and f["richtig"] in ks and f["richtig"] != "w", f["id"]
            n = len(re.findall(r"(?<!\d)(?<!Chr)(?<! B)(?<! v)[.!?](?=\s+[A-ZÄÖÜ„]|$)", f["erklaerung"]))
            if not 1 <= n <= 2: fehler.append(("saetze", f["id"], n))
            assert all(k in ks for k in f["stufen"]), f["id"]
            pos[f["richtig"]] += 1
        else:
            assert "richtig" not in f and "erklaerung" not in f, f["id"]
            if f["art"] == "offen": assert ks == [], f["id"]
            if f["art"] == "selbst": assert ks and "w" not in ks and all(k in ks for k in f["stufen"]), f["id"]
        assert re.match(r"^\d+\.(\d+|L)$", f["quelle_nr"]), f["id"]
print("Bereiche:", len(d["bereiche"]), "Fragen:", sum(cnt.values()), dict(cnt))
print("richtig-Position:", dict(sorted(pos.items())))
print("Fehler:", fehler)
