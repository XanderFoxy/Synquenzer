# Baustein f2: drei Kurz-Fallbeispiele (gleichrangig zum Hauptfall)
# Oberflächentexte ohne Marken-/Produktnamen; Modellnamen nur in "suchbegriffe".
import json, os

def F(text, status, quellen=(), **kw):
    d = {"text": text, "status": status, "quellen": list(quellen)}
    d.update(kw)
    return d

FAELLE = [
 {
  "id": "synth-display-dunkel",
  "umfang": "kurz",
  "titel": "Synthesizer der frühen 90er: Display fast unlesbar dunkel",
  "kurz": "Die Anzeige ist da, aber kaum zu erkennen; manchmal fiept es leise. Meist ist nicht das LCD kaputt, sondern das gealterte Leuchtfolien-Licht.",
  "geraet": {
   "art": "Workstation-Synthesizer, 61 Tasten",
   "zeit": "frühe 90er",
   "suchbegriffe": {"_hinweis": "Nur für Suche, nicht als Oberflächentext anzeigen.", "modell": "Korg 01/W", "verwandt": ["Korg T1/T2/T3", "Korg Wavestation", "Korg M1"]},
   "baujahr": F("1991", "belegt", ["wiki-01w"], wert="1991"),
   "display": F("Grafik-LCD 240 x 64 Punkte mit Leuchtfolie (EL), versorgt über einen Inverter am 5-V-Regler.", "teilweise", ["indra-01disp", "indra-01power"], hinweis="Angaben einer Fan-Technikseite.")
  },
  "symptom": "Bild sehr dunkel, wird mit der Betriebszeit noch dunkler; oft leises Fiepen.",
  "ursachen": [
   F("Leuchtfolie gealtert: das LCD selbst ist meist in Ordnung.", "belegt", ["indra-01disp"]),
   F("Kontrast verstellt oder Kontrastspannung zu niedrig.", "unbelegt-typisch", [], verweis="baum:display"),
   F("Inverter für die Folie defekt (Folie bleibt ganz dunkel).", "unbelegt-typisch", [], verweis="fehler:hintergrundlicht")
  ],
  "plan": [
   {"nr": 1, "titel": "Kontrast prüfen", "tun": ["Kontrastregler ganz durchdrehen. Wird das Bild klar, war es nur der Kontrast."], "verweise": ["baum:display"]},
   {"nr": 2, "titel": "Licht oder LCD?", "tun": ["Im Dunkeln mit einer Taschenlampe schräg auf das Display leuchten. Ist das Bild dann lesbar, ist nur das Licht schwach."], "verweise": ["fehler:hintergrundlicht"]},
   {"nr": 3, "titel": "Öffnen", "tun": ["Netzstecker ziehen. Zum Display muss das Gerät laut Händlerhinweis fast ganz zerlegt werden; eine Zerlege-Anleitung gibt es auf einer Fan-Technikseite."], "gefahr": "netz", "verweise": ["sicherheit:netz-aus", "sicherheit:dokumentieren"], "quellen": ["indra-01disasm", "reverb-01w-led"]},
   {"nr": 4, "titel": "Ersatz wählen", "tun": ["Weg A: neue Leuchtfolie im passenden Maß (Bezugsquellen in einem Musikerforum).", "Weg B: fertiges LCD mit LED-Licht und Kabelsatz von einem Händler."], "quellen": ["ymf-elfolie", "reverb-01w-led", "korgf-01w-bl"]},
   {"nr": 5, "titel": "Bei LED: Inverter abklemmen", "tun": ["Laut Händler die alte Licht-Versorgung abklemmen (zwei Bauteile) und einen SMD-Widerstand auf der Hauptplatine ändern; nur für Geübte.", "Eine Umbauanleitung für eine verwandte Gerätereihe warnt: Ohne Anpassung kann das LED-Licht oder der Inverter Schaden nehmen."], "gefahr": "hochspannung", "verweise": ["sicherheit:hochspannung-licht"], "quellen": ["reverb-01w-led", "afz-tled"]},
   {"nr": 6, "titel": "Testen", "tun": ["Helligkeit, Kontrast und alle Bildbereiche prüfen; Fiepen sollte nach LED-Umbau weg sein."]}
  ],
  "ersatz": [
   F("Der Hersteller lieferte das Licht laut einem Bericht von 1998 schon damals nur zusammen mit dem ganzen LCD-Modul.", "belegt", ["indra-01disp"]),
   F("LED-LCDs mit Kabelsatz werden für dieses und verwandte Geräte angeboten (Händlerangaben, nicht unabhängig geprüft).", "teilweise", ["reverb-01w-led"]),
   F("Für ein verwandtes Gerät gibt es in der Community eines Display-Herstellers einen Bericht über einen LCD-Ersatz.", "teilweise", ["nhd-ws"])
  ],
  "offene_fragen": ["Genaue Typnummer des Original-Moduls.", "Wie viel Strom das LED-Licht des Ersatzmoduls braucht."],
  "verweise": ["fehler:hintergrundlicht", "baum:display", "nachbau:display-nachruestung"]
 },
 {
  "id": "kassettendeck-ohne-ton",
  "umfang": "kurz",
  "titel": "Kassettendeck der 80er: kein Ton oder ein Kanal fehlt",
  "kurz": "Das Deck spielt nicht, leiert oder gibt nur auf einer Seite Ton. Meist sind es Riemen, Schmutz oder Kontakte, seltener die Elektronik.",
  "geraet": {
   "art": "Kassettendeck (Stereo, ggf. mit Auto-Reverse)",
   "zeit": "80er und 90er",
   "suchbegriffe": {"_hinweis": "Kein bestimmtes Modell; nach Modellnummer plus Service Manual suchen."},
   "baujahr": F("Allgemeiner Fall, kein bestimmtes Gerät.", "unbelegt-typisch", [])
  },
  "symptom": "Kein Ton, nur ein Kanal, dumpfer Klang oder das Band läuft nicht oder leiert.",
  "ursachen": [
   F("Cinch-Kabel lose oder falscher Eingang am Verstärker.", "unbelegt-typisch", []),
   F("Tonköpfe verschmutzt oder magnetisiert.", "belegt", ["fixit-cass"]),
   F("Antriebsriemen ausgeleiert oder zu klebriger Masse zerfallen.", "belegt", ["mc-riemen"]),
   F("Andruckrolle verhärtet.", "belegt", ["ew-tapedeck"]),
   F("Ein Kanal: kalte Lötstelle, defekter Elko oder fehlende Versorgung einer Kanalhälfte.", "teilweise", ["ak-onech", "sn-onech"], hinweis="Zuordnung der Einzelaussagen zu den Threads aus Suchauszug."),
   F("Schmutzige Umschalter (Wiedergabe/Aufnahme, Bandsorte).", "unbelegt-typisch", [], verweis="fehler:potis-schalter")
  ],
  "plan": [
   {"nr": 1, "titel": "Außen prüfen", "tun": ["Andere Kassette, andere Kabel, anderer Verstärker-Eingang, Kopfhörer am Deck."], "verweise": ["baum:ton"]},
   {"nr": 2, "titel": "Läuft das Band?", "tun": ["Nein oder leiert: Riemen prüfen. Zerfallene Riemen-Reste mit Isopropanol entfernen, Riemenscheiben reinigen, neuen Riemen im passenden Maß einsetzen."], "gefahr": "netz", "verweise": ["baum:laufwerk", "sicherheit:netz-aus"], "quellen": ["mc-riemen", "ym-fdd"]},
   {"nr": 3, "titel": "Reinigen", "tun": ["Tonköpfe, Tonwelle und Andruckrolle mit Wattestäbchen und Isopropanol reinigen.", "Spiritus kann manche Andruckrollen angreifen; verhärtete Rollen ersetzen."], "quellen": ["ew-tapedeck", "fixit-cass"]},
   {"nr": 4, "titel": "Entmagnetisieren", "tun": ["Köpfe mit einer Entmagnetisierdrossel behandeln (Gerät aus, Kassetten weit weg)."], "quellen": ["fixit-cass"]},
   {"nr": 5, "titel": "Ein Kanal fehlt", "tun": ["Bei Auto-Reverse in beide Richtungen testen: Fehlt der Kanal in beiden, liegt es eher an der Elektronik als am Kopf.", "Kopfkabel, Lötstellen und Elkos des fehlenden Kanals prüfen, Versorgungsspannung beider Kanäle vergleichen."], "verweise": ["fehler:kalte-loetstelle", "fehler:elkos"], "quellen": ["ak-onech", "sn-onech", "sam-audio"]},
   {"nr": 6, "titel": "Einstellen und testen", "tun": ["Nach Arbeiten am Kopf kann der Azimut verstellt sein; mit bekannter Kassette Klang beider Kanäle vergleichen."]}
  ],
  "ersatz": [
   F("Riemensätze und Andruckrollen gibt es für viele Modelle im Handel; Maß des alten Riemens oder Modellnummer angeben.", "teilweise", ["ew-tapedeck"])
  ],
  "offene_fragen": [],
  "verweise": ["baum:ton", "baum:laufwerk", "fehler:kalte-loetstelle", "fehler:elkos"]
 },
 {
  "id": "konsole-wackelkontakt",
  "umfang": "kurz",
  "titel": "Spielkonsole der 80er: Wackelkontakt am Modulschacht",
  "kurz": "Die Betriebslampe blinkt, das Bild flackert oder kommt nur, wenn man auf das Modul drückt. Ursache ist meist der ausgeleierte oder verschmutzte Steckverbinder im Schacht.",
  "geraet": {
   "art": "Heimkonsole mit Steckmodulen",
   "zeit": "Mitte der 80er",
   "suchbegriffe": {"_hinweis": "Nur für Suche, nicht als Oberflächentext anzeigen.", "modell": "Nintendo Entertainment System (NES)", "teil": "72-Pin-Verbinder"},
   "baujahr": F("USA 1985, Europa 1986", "belegt", ["wiki-nes"], wert="1985")
  },
  "symptom": "Lampe blinkt, Bild an und aus, Spiel startet nur mit Druck auf das Modul.",
  "ursachen": [
   F("Kontaktfedern im 72-poligen Verbinder ausgeleiert, verschmutzt oder korrodiert.", "belegt", ["ifixit-nes-ts", "ifixit-nes-blink"]),
   F("Kontakte des Spielmoduls verschmutzt; Pusten hilft nicht.", "belegt", ["ifixit-nes-blink"])
  ],
  "plan": [
   {"nr": 1, "titel": "Modul reinigen", "tun": ["Kontakte des Spielmoduls mit Wattestäbchen und Isopropanol reinigen und trocknen lassen."], "quellen": ["ifixit-nes-blink"]},
   {"nr": 2, "titel": "Verbinder ausbauen und reinigen", "tun": ["Netzteil abziehen, Gehäuse öffnen, Verbinder abziehen und reinigen."], "verweise": ["baum:wackelkontakt", "sicherheit:dokumentieren"], "quellen": ["ifixit-nes-ts"]},
   {"nr": 3, "titel": "Federn nachbiegen", "tun": ["Kontaktfedern vorsichtig nachbiegen, damit sie wieder fest greifen. Umstritten: Federn können brechen."], "quellen": ["ifixit-nes-blink"]},
   {"nr": 4, "titel": "Verbinder ersetzen", "tun": ["Hilft Reinigen nicht: neuen Verbinder einsetzen; es gibt auch einen offenen Nachbau."], "quellen": ["ifixit-nes-ts", "hackster-slot"]},
   {"nr": 5, "titel": "Testen", "tun": ["Mit mehreren sauberen Original-Modulen testen.", "Startet die Konsole nach dem Tausch gar nicht mehr: Sitz des Verbinders und mögliche Kurzschlüsse prüfen."], "quellen": ["ifixit-nes-new"]}
  ],
  "ersatz": [
   F("Neue Verbinder sind günstig als Nachbau erhältlich; ein Nutzer nennt etwa 7 US-Dollar.", "teilweise", ["ifixit-nes-blink"], schaetzung=True),
   F("Ein quelloffener Nachbau des Verbinders wurde vorgestellt.", "belegt", ["hackster-slot"])
  ],
  "offene_fragen": [],
  "verweise": ["baum:wackelkontakt"]
 }
]

if __name__ == "__main__":
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "_f2_kurzfaelle.json")
    with open(out, "w", encoding="utf-8") as f:
        json.dump(FAELLE, f, ensure_ascii=False, indent=1)
    print("kurzfaelle", len(FAELLE), "->", os.path.normpath(out))
