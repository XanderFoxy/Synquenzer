# Baut daten/produkte.json  (Quelle: kabel/produkte.md, kabel/ergebnis.md, daten/roh/belege_suche.md)
import json, sys, urllib.parse
OUT = sys.argv[1]

def L(asin):
    return f"https://www.amazon.de/dp/{asin}"

def such(q):
    return "https://www.amazon.de/s?k=" + urllib.parse.quote_plus(q)

def P(asin, titel, marke, art, ausgang, passt_zu, passt_nicht, bewertung, quelle,
      herkunft, stueck=1, preis=None, hinweis=None, eingang=None):
    return dict(asin=asin, link=L(asin), titel=titel, marke=marke, art=art, herkunft=herkunft,
                stueck=stueck, eingang=eingang, ausgang=ausgang, passt_zu=passt_zu,
                passt_nicht=passt_nicht, bewertung_hinweis=bewertung, preis_hinweis=preis,
                hinweis=hinweis, quelle=quelle)

def A(v=None, a=None, pol=None, stecker=None, laenge_m=None, pol_sicherheit=None):
    return dict(spannung_v=v, strom_a=a, polaritaet=pol, polaritaet_sicherheit=pol_sicherheit,
                stecker=stecker, laenge_m=laenge_m)

def Z(g, b):  # passt_zu
    return {"geraet": g, "bedingung": b}

def N(g, grund):  # passt_nicht
    return {"geraet": g, "grund": grund}

Q_AMZ = "amazon.de-Produktseite, abgerufen 28.11.2026"
STEP12_MINUS_NEIN = "falsche Polarität (Gerät braucht Mitte +), Schaden möglich"

produkte = [
 # ---------- aus den Einkaufslinks ----------
 P("B0GXBBQSCZ", "Asobilor USB zu 12V Kabel, Innenpol negativ, 5V auf 12V Step-Up, 5,5x2,1 mm, 1,5 m, 800 mA",
   "Asobilor", "step_up_usb_a",
   A(12, 0.8, "mitte_minus", "5,5 x 2,1 mm", 1.5, "wahrscheinlich"),
   [],
   [N("tc-helicon-perform-vk", "Polarität passt, aber 0,8 A < 1 A; eine Rezension meldet „extrem heiß“"),
    N("tc-helicon-voicelive-play", "Polarität passt, aber 0,8 A < 1 A"),
    N("yamaha-reface-dx", STEP12_MINUS_NEIN), N("kodamo-essencefm", STEP12_MINUS_NEIN + "; dazu 2 A nötig"),
    N("yamaha-psr-e373", STEP12_MINUS_NEIN), N("arturia-minifreak", STEP12_MINUS_NEIN),
    N("arturia-microfreak", STEP12_MINUS_NEIN), N("behringer-model-d", STEP12_MINUS_NEIN),
    N("korg-microarranger", "Polarität am Gerät unklar, 0,8 A knapp")],
   "3,0 von 5 (3 Bewertungen); 1 Stern: „extrem heiß“ an einer USB-Dose", Q_AMZ, "einkaufskorb",
   preis="offen (Vine-Rezension nennt knapp 12 €, unsicher)", eingang="USB-A 5 V (braucht ca. 2 A)",
   hinweis="Gleiche Marke mit Innenpol plus: B0GX1BKMT5."),
 P("B0GX91K8FJ", "Asobilor USB zu 9V Step-Up Kabel, Innenpol negativ, 5,5x2,1 mm, 1,5 m, 800 mA",
   "Asobilor", "step_up_usb_a",
   A(9, 0.8, "mitte_minus", "5,5 x 2,1 mm", 1.5, "wahrscheinlich"),
   [Z("roland-gaia-sh01", "braucht 0,6 A – passt; USB-Port ≥ 1,5–2 A"),
    Z("korg-microkorg-2002", "braucht ≈ 0,71 A – kaum Reserve; Polarität vorher prüfen"),
    Z("boss-ds-1", "Boss-Pedale sind Mitte −"), Z("boss-gt-1", "ca. 0,2 A"),
    Z("boss-ve-500", "0,21–0,31 A"), Z("boss-rc-500", "0,24–0,33 A"),
    Z("zoom-g1-four", "AD-16 ist Mitte −, 0,5 A"), Z("ehx-nano", "9 V statt 9,6 V, wie mit Batterie")],
   [N("line6-hx-stomp", "braucht 3 A"), N("korg-volca", "falsche Polarität (Mitte +) und anderer Stecker (4,8 x 1,7 mm)"),
    N("korg-minilogue", "falsche Polarität (Mitte +)"), N("korg-microkorg-2", "falsche Polarität (Mitte +)"),
    N("novation-bass-station-2", "Polarität unbelegt – erst messen")],
   "5,0 von 5 (2 Bewertungen)", Q_AMZ, "einkaufskorb", preis="offen",
   eingang="USB-A 5 V (braucht ca. 1,5 A)",
   hinweis="1 Stück reicht nur für ein Gerät. Variante mit Innenpol plus: B0GX1BKMT6."),
 P("B09LCJPZ1P", "Anker 100W USB C auf USB C Kabel PD 3.0, 2 Stück, 1,8 m",
   "Anker", "kabel",
   A(20, 5.0, "usb", "USB-C ↔ USB-C", 1.8, "sicher"),
   [Z("rodecaster-pro-2", "Kabel vom PD-Netzteil/Powerbank zum Gerät"),
    Z("roland-sp-404mk2", "USB-C-Strom"), Z("roland-gaia-2", "USB-C-Strom (≥ 1,8 A)"),
    Z("yamaha-seqtrak", "Laden"), Z("yamaha-ag06-mk2", "Strom"),
    Z("tc-helicon-perform-vk", "als Zuleitung zum myVolts-Tip (B0GRPKZG9T)"),
    Z("korg-microarranger", "als Zuleitung zum myVolts-Tip")],
   [], "4,7 von 5 (70.787 Bewertungen)", Q_AMZ, "einkaufskorb", stueck=2, preis="offen",
   hinweis="Reines Kabel, wandelt keine Spannung. Laut Tabelle USB 2.0 (480 Mbit/s); „100 mA“ in der Tabelle ist ein Tippfehler (100 W = 5 A)."),
 P("B0C58PXB4H", "DSD TECH SH-CP12B USB Typ C PD zu DC Stromkabel 5,5x2,1 mm, 12 V",
   "DSD TECH", "pd_trigger",
   A(12, 3.0, "mitte_plus", "5,5 x 2,1 mm", 1.2, "unsicher"),
   [Z("kodamo-essencefm", "erst messen: innen + 12 V; Ladegerät mit 12 V ≥ 2 A"),
    Z("yamaha-reface-dx", "erst messen: innen +; Ladegerät mit 12-V-Stufe"),
    Z("yamaha-reface-cs-yc-cp", "erst messen: innen +"), Z("yamaha-psr-e373", "erst messen: innen +"),
    Z("arturia-minifreak", "erst messen: innen +"), Z("arturia-microfreak", "erst messen: innen +"),
    Z("behringer-model-d", "erst messen: innen +"),
    Z("korg-microarranger", "nur wenn Gerät/Original-Netzteil Mitte + zeigt UND die Messung innen + ergibt")],
   [N("tc-helicon-perform-vk", "braucht Mitte −"), N("tc-helicon-voicelive-play", "braucht Mitte −"),
    N("elektron-digitakt-2", "Buchse 5,5 x 2,5 mm – 2,1-mm-Stecker sitzt locker")],
   "4,3 von 5 (162 Bewertungen)", Q_AMZ, "einkaufskorb", preis="offen",
   eingang="USB-C PD (Ladegerät muss 12 V anbieten)",
   hinweis="Polarität steht nicht im Text; eine Rezension zitiert die Herstellerseite mit innen +. Liefert nur 12 V, wenn das Ladegerät 12 V kann."),
 P("B0GFFV3452", "QUARKZMAN 36W PD Trigger Kabel 12V 3A, 5,5x2,1 mm, gewinkelt, 0,4 m",
   "QUARKZMAN", "pd_trigger",
   A(12, 3.0, None, "5,5 x 2,1 mm, 90° gewinkelt", 0.4, "unsicher"),
   [Z("kodamo-essencefm", "nur wenn die Messung innen + ergibt; kurz (40 cm)"),
    Z("yamaha-reface-dx", "nur wenn die Messung innen + ergibt"),
    Z("arturia-minifreak", "nur wenn die Messung innen + ergibt"),
    Z("tc-helicon-perform-vk", "nur wenn die Messung innen − ergibt")],
   [N("korg-volca", "anderer Stecker (4,8 x 1,7 mm) und 9 V")],
   "5,0 von 5 (1 Bewertung)", Q_AMZ, "einkaufskorb", preis="offen",
   eingang="USB-C PD (sonst nur 5 V)", hinweis="Polarität nirgends angegeben – vor dem ersten Einsatz messen."),
 P("B0CZ98XX7G", "QUARKZMAN 5 Stück DC-Winkelstecker 5,5x2,1 mm Buchse auf 5,5x2,1 mm Stecker",
   "QUARKZMAN", "adapter",
   A(None, None, "unverändert (1:1)", "5,5 x 2,1 → 5,5 x 2,1 mm, 90°", None, "sicher"),
   [Z("yamaha-reface-dx", "als Winkelstück; ändert keine Spannung/Polarität"),
    Z("kodamo-essencefm", "als Winkelstück"), Z("tc-helicon-perform-vk", "als Winkelstück"),
    Z("roland-gaia-sh01", "als Winkelstück")],
   [N("elektron-digitakt-2", "Gerät hat 5,5 x 2,5 mm"), N("korg-volca", "Gerät hat wahrscheinlich 4,8 x 1,7 mm")],
   "4,4 von 5 (98 Bewertungen); eine Rezension: Bohrung eng", Q_AMZ, "einkaufskorb", stueck=5, preis="offen",
   hinweis="Keine Stromquelle, nur ein Winkel."),
 P("B07HVQVPYS", "TOP CHARGEUR Netzteil 12V für Ersatz Korg DSA-42D-12",
   "TopChargeur", "netzteil",
   A(12, None, "mitte_plus", "nicht angegeben", 1.1, "unsicher"),
   [Z("korg-microarranger", "nur wenn das Original DSA-042D-12 bzw. die Buchse Mitte + zeigt; Stromstärke nicht angegeben (Original 3,5 A, Bedarf 9 W)")],
   [N("tc-helicon-perform-vk", "braucht Mitte −"),
    N("korg-volca", "12 V statt 9 V")],
   "3,8 von 5 (4 Bewertungen); Rezension: Stecker passt nicht in Korg VT-20X",
   "amazon.de-Produktseite, abgerufen 29.11.2026 (Auszug über Websuche)", "einkaufskorb",
   preis="nicht angezeigt", eingang="230 V Steckdose (100–240 V AC)",
   hinweis="Normales Steckernetzteil, nicht autark. Versand aus Frankreich. Nur Händlerangabe „+ in der Mitte“."),
 # ---------- Empfehlungen ----------
 P("B0CLP18FDS", "UGREEN 65W USB-C Ladegerät, 3 Port, PPS (CD275)",
   "UGREEN", "ladegeraet",
   A("5/9/12/15/20", 3.0, "usb", "2x USB-C, 1x USB-A", None, "sicher"),
   [Z("rodecaster-pro-2", "15 V / 3 A an USB-C1/C2"),
    Z("kodamo-essencefm", "mit 12-V-Trigger: 12 V / 3 A"), Z("yamaha-reface-dx", "mit 12-V-Trigger"),
    Z("tc-helicon-perform-vk", "mit myVolts PDT12N1"), Z("korg-microarranger", "mit passendem 12-V-Tip"),
    Z("roland-gaia-sh01", "mit 9-V-Tip"), Z("korg-microkorg-2002", "mit 9-V-Tip")],
   [], "4,5 von 5 (6.656 Bewertungen)", "amazon.de-Produktseite, abgerufen 28.11.2026", "empfehlung", preis="nicht angezeigt",
   eingang="230 V Steckdose",
   hinweis="Netzteil für zu Hause/Proberaum. Mehrport-Ladegeräte schalten beim Einstecken oft kurz ab (für dieses Modell nicht geprüft) – ein Gerät pro Port, nichts umstecken während des Spielens."),
 P("B0GRPKZG9T", "myVolts Step-Up USB-C to 12V DC Power Tip, centre negative (PDT12N1)",
   "myVolts", "pd_trigger",
   A(12, 3.0, "mitte_minus", "5,5 x 2,1/2,5 mm (federnd)", None, "sicher"),
   [Z("tc-helicon-perform-vk", "Thomann führt den Perform-VK bei diesem Tip; dazu USB-C-Kabel 3 A und 12-V-Ladegerät ≥ 1 A"),
    Z("tc-helicon-voicelive-play", "12 V Mitte −"),
    Z("korg-microarranger", "nur wenn das Gerät Mitte − zeigt")],
   [N("yamaha-reface-dx", "braucht Mitte +"), N("kodamo-essencefm", "braucht Mitte +")],
   "Polarität ausdrücklich vom Hersteller angegeben", "amazon.de-Angebot von myVolts (Auszug über Websuche, 28.11.2026)", "empfehlung",
   preis="ca. 18,99 € (Suchauszug)", eingang="USB-C PD 3.0 / QC 3.0 (12-V-Stufe nötig)",
   hinweis="Nur ein Aufsteck-Adapter: USB-C-Kabel (z. B. B09LCJPZ1P) extra."),
 P("B0F7M4BCVW", "myVolts Step-Up USB-C to 12V DC Power Tip, centre positive (PDT12P1)",
   "myVolts", "pd_trigger",
   A(12, 3.0, "mitte_plus", "5,5 x 2,1/2,5 mm (federnd)", None, "sicher"),
   [Z("korg-microarranger", "nur wenn das Gerät Mitte + zeigt"),
    Z("yamaha-reface-dx", "12 V Mitte +"), Z("kodamo-essencefm", "3 A ≥ 2 A"),
    Z("arturia-minifreak", "12 V Mitte +"), Z("arturia-microfreak", "12 V Mitte +"),
    Z("yamaha-psr-e373", "12 V Mitte +"), Z("behringer-model-d", "12 V Mitte +"),
    Z("elektron-digitakt-2", "federnder Stift passt auch 2,5 mm; Polarität vorher messen")],
   [N("tc-helicon-perform-vk", "braucht Mitte −")],
   "Polarität ausdrücklich vom Hersteller angegeben", "amazon.de-Angebot von myVolts (Auszug über Websuche, 28.11.2026)", "empfehlung",
   preis="18,99 € (Suchauszug)", eingang="USB-C PD 3.0 / QC 3.0 (12-V-Stufe nötig)",
   hinweis="Nur ein Aufsteck-Adapter: USB-C-Kabel extra."),
 P("B0F7M2WD6Z", "myVolts Step-Up USB-C to 9V DC Power Tip, centre negative (PDT09N1)",
   "myVolts", "pd_trigger",
   A(9, 3.0, "mitte_minus", "5,5 x 2,1/2,5 mm (federnd)", None, "sicher"),
   [Z("roland-gaia-sh01", "9 V Mitte −"), Z("korg-microkorg-2002", "9 V Mitte −, viel Reserve"),
    Z("boss-ve-500", "9 V Mitte −"), Z("boss-rc-500", "9 V Mitte −"), Z("boss-gt-1", "9 V Mitte −"),
    Z("zoom-g1-four", "9 V Mitte −"), Z("nux-mg-30", "laut myVolts kompatibel"),
    Z("line6-pocket-pod-express", "laut myVolts kompatibel"),
    Z("line6-hx-stomp", "nur mit Ladegerät 9 V / 3 A – an der Grenze (27 W)")],
   [N("korg-volca", "braucht Mitte + und 4,8 x 1,7 mm"), N("korg-minilogue", "braucht Mitte +")],
   "Polarität ausdrücklich vom Hersteller angegeben", "amazon.de-Angebot von myVolts (Auszug über Websuche, 28.11.2026)", "empfehlung",
   preis="nicht sichtbar", eingang="USB-C PD 3.0 / QC 3.0 (9 V hat fast jedes PD-Ladegerät)",
   hinweis="Nur ein Aufsteck-Adapter: USB-C-Kabel extra."),
 P("B0GX1BKMT5", "Asobilor USB zu 12V Step-Up Kabel, Innenpol positiv, 5,5x2,1 mm, 1,5 m, 800 mA",
   "Asobilor", "step_up_usb_a",
   A(12, 0.8, "mitte_plus", "5,5 x 2,1 mm", 1.5, "wahrscheinlich"),
   [Z("yamaha-reface-dx", "6 W ≈ 0,5 A – passt; USB-Port ≥ 2 A"), Z("yamaha-reface-cs-yc-cp", "wie reface DX"),
    Z("yamaha-psr-e373", "5 W – passt")],
   [N("kodamo-essencefm", "braucht 2 A"), N("arturia-minifreak", "braucht 1 A"), N("tc-helicon-perform-vk", "braucht Mitte −")],
   "keine Angabe geprüft", "amazon.de-Produktseite der Variante, abgerufen 28.11.2026", "variante", preis="offen",
   eingang="USB-A 5 V (braucht ca. 2 A)", hinweis="Plus-Variante des Kabels aus dem Einkaufskorb."),
 P("B0GX1BKMT6", "Asobilor USB zu 9V Step-Up Kabel, Innenpol positiv, 5,5x2,1 mm, 800 mA",
   "Asobilor", "step_up_usb_a",
   A(9, 0.8, "mitte_plus", "5,5 x 2,1 mm", 1.5, "wahrscheinlich"),
   [Z("korg-minilogue", "nur mit Stecker-Adapter, falls Buchse 4,8 x 1,7 mm"),
    Z("korg-microkorg-2", "Polarität und Stecker vorher prüfen")],
   [N("korg-microkorg-2002", "braucht Mitte −"), N("roland-gaia-sh01", "braucht Mitte −"), N("boss-ds-1", "braucht Mitte −")],
   "keine Angabe geprüft", "amazon.de-Produktseite der Variante, abgerufen 28.11.2026", "variante", preis="offen",
   eingang="USB-A 5 V (braucht ca. 1,5 A)", hinweis="Plus-Variante des 9-V-Kabels aus dem Einkaufskorb."),
]

typen = [
 {"typ": "PD-Trigger 9 V, Mitte −", "art": "pd_trigger", "fuer": "Boss/Zoom-Pedale, GAIA SH-01, microKORG (2002)",
  "suche": such("USB C PD Trigger Kabel 9V 5,5x2,1 center negative"), "hinweis": "Ladegerät muss 9 V liefern (fast alle PD-Geräte)."},
 {"typ": "PD-Trigger 9 V, Mitte +", "art": "pd_trigger", "fuer": "Korg volca/minilogue (Stecker prüfen)",
  "suche": such("USB C PD Trigger Kabel 9V center positive"), "hinweis": "Bei Korg oft 4,8 x 1,7 mm."},
 {"typ": "PD-Trigger 12 V, Mitte +", "art": "pd_trigger", "fuer": "reface, EssenceFM, MiniFreak, Model D",
  "suche": such("USB C PD Trigger Kabel 12V 5,5x2,1 innen plus"), "hinweis": "Ladegerät/Powerbank muss die 12-V-Stufe ausdrücklich haben."},
 {"typ": "PD-Trigger 12 V, Mitte −", "art": "pd_trigger", "fuer": "TC-Helicon Perform-VK, VoiceLive Play",
  "suche": such("USB C 12V center negative step up tip"), "hinweis": "Selten; meist als myVolts-Tip."},
 {"typ": "PD-Trigger 15 V", "art": "pd_trigger", "fuer": "nur Geräte mit 15-V-Buchse (selten)",
  "suche": such("USB C PD Trigger Kabel 15V 5,5x2,1"), "hinweis": "Nie an 9- oder 12-V-Geräte stecken."},
 {"typ": "Step-up USB-A 5 V → 9 V, Mitte −", "art": "step_up_usb_a", "fuer": "Pedale und kleine 9-V-Geräte bis ca. 0,6 A",
  "suche": such("USB 5V auf 9V Step Up Kabel 5,5x2,1 innen minus"), "hinweis": "Braucht einen USB-Port mit ≥ 1,5–2 A."},
 {"typ": "Step-up USB-A 5 V → 12 V, Mitte +", "art": "step_up_usb_a", "fuer": "12-V-Geräte bis ca. 0,5 A (z. B. reface)",
  "suche": such("USB 5V auf 12V Step Up Kabel 5,5x2,1 innen plus"), "hinweis": "Angebote mit „12 V 2 A aus USB-A“ sind unrealistisch."},
 {"typ": "Polaritäts-Umkehradapter", "art": "adapter", "fuer": "Notfall, wenn nur ein Kabel mit falscher Polarität da ist",
  "suche": such("Polaritätswandler Adapter 5,5x2,1 Hohlstecker"), "hinweis": "Klar beschriften – Verwechslung zerstört Geräte."},
 {"typ": "Stecker-Adapter 5,5x2,1 Buchse → 5,5x2,5 Stecker", "art": "adapter", "fuer": "Geräte mit 2,5-mm-Buchse (z. B. Elektron)",
  "suche": such("Adapter 5,5x2,1 Buchse auf 5,5x2,5 Stecker"), "hinweis": "Polarität bleibt gleich."},
 {"typ": "Stecker-Adapter 5,5x2,1 Buchse → 3,5x1,35 Stecker", "art": "adapter", "fuer": "kleine Geräte mit 3,5-mm-Buchse",
  "suche": such("Adapter 5,5x2,1 Buchse auf 3,5x1,35 Stecker"), "hinweis": "Nur für geringe Ströme."},
 {"typ": "Stecker-Adapter 5,5x2,1 Buchse → 4,8x1,7 Stecker", "art": "adapter", "fuer": "Korg volca/minilogue (laut Händler 4,8 x 1,7 mm)",
  "suche": such("Adapter 5,5x2,1 Buchse auf 4,8x1,7 Stecker"), "hinweis": "Vorher am Original-Netzteil nachmessen."},
 {"typ": "USB-C-Kabel 3 A / 60 W (C auf C)", "art": "kabel", "fuer": "Zuleitung zu PD-Tips, RØDECaster, SP-404MKII",
  "suche": such("USB C auf USB C Kabel 60W 3A"), "hinweis": "Billige Ladekabel schaffen oft nur 2 A."},
 {"typ": "Ground-Loop-Isolator 3,5 mm", "art": "adapter", "fuer": "Brummen bei gemeinsamer Powerbank",
  "suche": such("Ground Loop Isolator 3,5mm Klinke"), "hinweis": "In die Audioleitung, nicht in die Stromleitung."},
]

typen.insert(7, {"typ": "Step-up USB-A 5 V → 12 V, Mitte −", "art": "step_up_usb_a",
  "fuer": "12-V-Geräte mit Mitte − und kleinem Strom (bis ca. 0,5 A)",
  "suche": such("USB 5V auf 12V Step Up Kabel 5,5x2,1 innen minus"),
  "hinweis": "Für 1-A-Geräte wie Perform-VK zu schwach; dort PD-Tip 12 V Mitte − nehmen."})
import re as _re
for _t in typen:
    _t.setdefault("id", _re.sub(r"-+", "-", _re.sub(r"[^a-z0-9]+", "-", _t["typ"].lower()
        .replace("→", "auf").replace("ä", "ae").replace("−", "minus").replace("+", "plus").replace(",", ""))).strip("-"))
for _p in produkte:  # Mehrstufen-Ladegeräte: Stufen als Zahlenliste
    _a = _p["ausgang"]
    if isinstance(_a.get("spannung_v"), str):
        _a["stufen_v"] = [int(x) if float(x).is_integer() else float(x) for x in _a["spannung_v"].split("/")]
        _a["spannung_v"] = None
out = {"stand": "2026-11-29",
       "hinweis": "Links ohne Partner-Parameter. Preise und Polaritäten der Händler vor dem Kauf auf der Seite prüfen. herkunft: einkaufskorb = vom Nutzer genannt, empfehlung = aus der Recherche, variante = gleiche Ware mit anderer Polarität.",
       "produkte": produkte, "typen": typen}
json.dump(out, open(OUT, "w"), ensure_ascii=False, indent=1)
print(len(produkte), len(typen))
