# Hilfsfunktionen für die Lieblinge-Bausteine
import json, sys
from urllib.parse import quote_plus
def such(q): return "https://www.google.com/search?q=" + quote_plus(q)
def preis(q): return "https://www.idealo.de/preisvergleich/MainSearchProductCategory.html?q=" + quote_plus(q)
def kauf(was, wo, q=None, geraet=False):
    q = q or was
    return {"was": was, "wo": wo, "link": preis(q) if geraet else such(q)}
def Q(*paare): return [{"titel": t, "url": u} for t, u in paare]
FELDER = ["id","titel","ziel","ueblicher_weg","kniff","schritte","warum","kosten","zeit","kaufen","grenzen","gefahr","sicherheitshinweis","mythos","bild","quellen","beleg","beste_wahl"]
def K(id, titel, ziel, ueblicher_weg, kniff, schritte, warum, kosten, zeit, kaufen, grenzen, gefahr, sicherheitshinweis, mythos, bild, quellen, beleg, beste_wahl=False):
    ue, kn, hw = kosten; zu, zk = zeit
    return {"id": id, "titel": titel, "ziel": ziel, "ueblicher_weg": ueblicher_weg, "kniff": kniff,
            "schritte": schritte, "warum": warum,
            "kosten": {"ueblich_eur": ue, "kniff_eur": kn, "hinweis": hw},
            "zeit": {"ueblich_min": zu, "kniff_min": zk}, "kaufen": kaufen, "grenzen": grenzen,
            "gefahr": gefahr, "sicherheitshinweis": sicherheitshinweis, "mythos": mythos, "bild": bild,
            "quellen": quellen, "beleg": beleg, "beste_wahl": beste_wahl}
def raus(name, liste):
    open(name, "w").write(json.dumps(liste, ensure_ascii=False, indent=1))
    print(name, len(liste))
# Häufige Quellen
BFR_GEFL = ("BfR: Verbrauchertipps zum Schutz vor Campylobacter (Geflügel)", "https://www.bfr.bund.de/cm/350/verbrauchertipps-schutz-vor-lebensmittelbedingten-infektionen-mit-campylobacter.pdf")
LGL_ACRYL = ("LGL Bayern: Fragen und Antworten zu Acrylamid", "https://www.lgl.bayern.de/lebensmittel/chemie/toxische_reaktionsprodukte/acrylamid/faqs_acrylamid.htm")
BFR_TEIG = ("BfR: E. coli in Mehl und Teig – was ist wichtig?", "https://www.bfr.bund.de/fragen-und-antworten/thema/escherichia-coli-in-mehl-und-teig-was-ist-wichtig-fuer-einen-genuss-ohne-reue")
BFR_OEL = ("BfR: Selbst hergestellte Kräuteröle und in Öl eingelegtes Gemüse", "https://www.bfr.bund.de/cm/343/selbst-hergestellte-kraeuteroele-und-in-oel-eingelegte-gemuese-bergen-gesundheitliche-risiken.pdf")
MAILLARD = ("Wikipedia: Maillard-Reaktion", "https://de.wikipedia.org/wiki/Maillard-Reaktion")
