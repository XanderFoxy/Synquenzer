# Baut daten/geraete.json aus geraete_teil1.py + geraete_teil2.py + roh/bilder.json
# Aufruf: python3 -I geraete_bau.py <daten-ordner>
import json, os, re, sys
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HIER)
import geraete_teil1 as t1
ns = {"G": t1.G}
exec(open(os.path.join(HIER, "geraete_teil2.py"), encoding="utf-8").read(), ns)

DATEN = sys.argv[1]
geraete = t1.T1 + ns["T2"]

# fehlende Herstellerlinks: nur allgemeine, sicher existierende Seiten
LINK_ERSATZ = {
    "yamaha-psr-8000": "https://usa.yamaha.com/support/manuals/index.html",
}

# Bilder, die zwar frei sind, aber das Gerät nicht allein zeigen -> weglassen
BILD_WEG = {"arturia-keystep-37": "Sammelfoto mit mehreren anderen Geräten"}
# Bilder, die nur ein Modell einer Reihe zeigen
BILD_ZEIGT = {"korg-volca": "zeigt volca fm2", "yamaha-reface-cs-yc-cp": "zeigt reface CP und YC"}

# Bilder (nur frei lizenziert, vorher über en.wikipedia.org/w/api.php geprüft)
bilder = {}
pfad = os.path.join(DATEN, "roh", "bilder.json")
if os.path.exists(pfad):
    bilder = json.load(open(pfad, encoding="utf-8"))

ARTEN = {"synthesizer", "groovebox", "effektgeraet", "gesangseffekt", "mischpult",
         "audio_interface", "keyboard", "recorder", "lautsprecher"}
POL = {"mitte_plus", "mitte_minus", "usb", "intern", None}
SICH = {"sicher", "wahrscheinlich", "unsicher"}
USB = {"ja", "mit_pd_trigger", "mit_step_up", "nein"}

fehler = []
ids = set()
for g in geraete:
    gid = g["id"]
    if gid in ids: fehler.append("doppelt " + gid)
    ids.add(gid)
    if not re.fullmatch(r"[a-z0-9-]+", gid): fehler.append("id " + gid)
    if g["art"] not in ARTEN: fehler.append(gid + " art " + str(g["art"]))
    if g["polaritaet"] not in POL: fehler.append(gid + " pol")
    if g["polaritaet_sicherheit"] not in SICH: fehler.append(gid + " sicherheit")
    if g["polaritaet"] is None and g["polaritaet_sicherheit"] != "unsicher": fehler.append(gid + " pol None aber nicht unsicher")
    if g["usb_versorgbar"] not in USB: fehler.append(gid + " usb")
    if g["polaritaet"] == "usb" and g["usb_versorgbar"] != "ja": fehler.append(gid + " usb-pol aber nicht ja")
    if not g.get("polaritaet_beleg"): fehler.append(gid + " ohne Beleg")
    if not g.get("usb_weg"): fehler.append(gid + " ohne Weg")
    if not g.get("quellen"): fehler.append(gid + " ohne Quellen")
    for k in ("spannung_v", "strom_a", "leistung_w"):
        if g[k] is not None and not isinstance(g[k], (int, float)): fehler.append(gid + " " + k)
    if not g.get("hersteller_link") and gid in LINK_ERSATZ:
        g["hersteller_link"] = LINK_ERSATZ[gid]
    if g.get("hersteller_link") and not g["hersteller_link"].startswith("https://"):
        fehler.append(gid + " link")
    q = []
    for x in g["quellen"]:
        if re.match(r"^(kabel|daten|roh)/", x):
            x = "eigene Kabel-Prüfung (28.11.2026)"
        if x not in q: q.append(x)
    g["quellen"] = q
    b = bilder.get(gid)
    if gid in BILD_WEG:
        b = None
    if b and b.get("vorschau_url") and b.get("lizenz"):
        g["bild"] = {"datei": b["datei"], "vorschau_url": b["vorschau_url"].split("?utm_")[0],
                     "seite": b.get("beschreibung_url"), "urheber": b.get("urheber"),
                     "lizenz": b["lizenz"], "lizenz_url": b.get("lizenz_url"),
                     "zeigt": BILD_ZEIGT.get(gid),
                     "geprueft": "en.wikipedia.org/w/api.php (imageinfo, extmetadata), 29.11.2026"}
    else:
        g["bild"] = None

if fehler:
    print("FEHLER:", *fehler, sep="\n  ")
    sys.exit(1)

out = {
    "stand": "2026-11-29",
    "hinweis": ("Polarität nie raten: Nur „sicher“ ist vom Hersteller belegt; „wahrscheinlich“ = mehrere Händler "
                "übereinstimmend; „unsicher“ = nicht belegt oder widersprüchlich – vor dem ersten Einstecken messen. "
                "polaritaet null = nicht belegt. Zahlen ohne Beleg stehen als null."),
    "felder": {
        "polaritaet": "mitte_plus | mitte_minus | usb (USB-Buchse, keine Hohlbuchse) | intern (Netzteil im Gerät, Netzkabel) | null (nicht belegt)",
        "polaritaet_sicherheit": "sicher | wahrscheinlich | unsicher; Begründung in polaritaet_beleg",
        "usb_versorgbar": "ja (direkt per USB) | mit_pd_trigger (empfohlen: USB-C-PD-Ladegerät mit passender Stufe + Trigger-Kabel; ein Step-up nur, wo usb_weg ihn als Notlösung nennt) | mit_step_up (ein Step-up-Kabel an USB-A genügt) | nein (nicht per USB); genauer Weg in usb_weg",
        "spannung_v / strom_a / leistung_w": "Netzteil-Nennwerte bzw. Verbrauch laut Quelle; null = nicht belegt",
        "bild": "nur frei lizenzierte Bilder (über en.wikipedia.org/w/api.php geprüft), sonst null",
    },
    "anzahl": len(geraete),
    "geraete": geraete,
}
json.dump(out, open(os.path.join(DATEN, "geraete.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(len(geraete), "Geräte,", sum(1 for g in geraete if g["bild"]), "mit Bild")
