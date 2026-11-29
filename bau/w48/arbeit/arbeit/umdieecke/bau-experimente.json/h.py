import json, os, urllib.parse
H = os.path.dirname(os.path.abspath(__file__))
def wp(t, lang="de"):
    return {"titel": f"Wikipedia ({lang}): {t}", "url": f"https://{lang}.wikipedia.org/wiki/" + urllib.parse.quote(t.replace(" ", "_"))}
def q(titel, url): return {"titel": titel, "url": url}
def idealo(s): return "https://www.idealo.de/preisvergleich/MainSearchProductCategory.html?q=" + urllib.parse.quote_plus(s)
def amazon(s): return "https://www.amazon.de/s?k=" + urllib.parse.quote_plus(s)
def kauf(was, wo, such, amz=False): return {"was": was, "wo": wo, "link": amazon(such) if amz else idealo(such)}
def K(id, ut, titel, ziel, ueblich, kniff, schritte, warum, kosten, zeit, kaufen, grenzen, gefahr, hinweis, quellen,
      beleg="geprüft", beste=False, mythos=False, was_stimmt=None, alternative=None, beleg_hinweis=None, erwachsene=False):
    k = {"id": id, "unterthema": ut, "titel": titel, "ziel": ziel, "ueblicher_weg": ueblich, "kniff": kniff,
         "schritte": schritte, "warum": warum,
         "kosten": {"ueblich_eur": kosten[0], "kniff_eur": kosten[1], "hinweis": kosten[2]},
         "zeit": {"ueblich_min": zeit[0], "kniff_min": zeit[1]}, "kaufen": kaufen, "grenzen": grenzen,
         "gefahr": gefahr, "sicherheitshinweis": hinweis, "mythos": mythos, "bild": None, "quellen": quellen,
         "beleg": beleg, "beste_wahl": beste, "mit_erwachsenen": erwachsene}
    if was_stimmt: k["was_stimmt"] = was_stimmt
    if alternative: k["sichere_alternative"] = alternative
    if beleg_hinweis: k["beleg_hinweis"] = beleg_hinweis
    return k
def speichern(name, unterthema, kniffe):
    p = os.path.join(H, name + ".json")
    json.dump({"unterthema": unterthema, "kniffe": kniffe}, open(p, "w"), ensure_ascii=False, indent=1)
    print("OK", p, len(kniffe))
# wiederkehrende Quellen
Q_NATRON_DM = q("dm: Natron 5 × 50 g (Preis)", "https://www.dm.de/p/d/1012533/")
Q_H2O2_APONEO = q("aponeo: Wasserstoffperoxid-Lösung 3 %, 100 ml (Preis)", "https://www.aponeo.de/04652515-wasserstoffperoxid-loesung-3.html")
Q_H2O2_DOCM = q("DocMorris: Wasserstoffperoxid-Lösung 3 %, 100 ml (Preis)", "https://www.docmorris.de/wasserstoffperoxid-loesung-3-caelo-hvpa/07582643")
RICHTWERT = "Richtwert aus allgemeinem Preiswissen, nicht eigens belegt"
