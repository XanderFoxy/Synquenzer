# Baustein 1: h01–h06 (Nummer behalten, Tarif ehrlich wählen) -> teil1.json
import json, os
H = os.path.dirname(os.path.abspath(__file__))

def k(**kw):
    base = dict(kaufen=[], sicherheitshinweis=None, mythos=False, bild=None, beleg="geprüft", beste_wahl=False)
    base.update(kw)
    return base

K = []

K.append(k(
    id="h01", unterthema="nummer",
    titel="Nummer parken ohne Grundgebühr",
    ziel="Eine Handynummer behalten, die man kaum nutzt (Zweitnummer, altes Handy, Notfall-Handy) – ohne jeden Monat zu zahlen.",
    ueblicher_weg="Die Nummer in einem Monatsvertrag oder Prepaid-Paket weiterlaufen lassen und jeden Monat 5–10 € zahlen, obwohl kaum jemand anruft.",
    kniff="Die Nummer in einen Prepaid-Tarif ohne Grundgebühr mitnehmen oder dort neu holen. Bezahlt wird nur, was man wirklich nutzt; erreichbar bleibt man trotzdem. Beispiele 2026: Basistarif eines Discounters im o2-Netz oder Prepaid-Grundtarif eines Netzbetreibers mit kostenloser SIM.",
    schritte=[
        "Prepaid-Tarif suchen, bei dem ausdrücklich „keine Grundgebühr“ und „kein Mindestumsatz“ steht.",
        "Keine Pakete oder Flats dazubuchen – genau die kosten jeden Monat oder alle 4 Wochen.",
        "Beim alten Anbieter die Rufnummernmitnahme beantragen (kostenlos), beim neuen Anbieter die Nummer eintragen.",
        "Nach dem Wechsel nachsehen, wie lange die Karte ohne Aufladen aktiv bleibt, und sich dafür eine Erinnerung stellen (siehe „Aktiv-Frist im Kalender“)."
    ],
    warum="Bei Prepaid zahlt man vorher ein und der Anbieter bucht nur ab, was man verbraucht. Ein Tarif ohne Grundgebühr hat keine festen Kosten – das Ankommen von Anrufen und SMS in Deutschland ist kostenlos. Teltarif empfiehlt für eine Zweitnummer, die dauerhaft erreichbar sein soll, genau so eine Karte. Für den Anbieter lohnt sich das trotzdem, weil man ab und zu telefoniert oder auflädt.",
    kosten=dict(ueblich_eur=120, kniff_eur=15, hinweis="Pro Jahr, Überschlag: 12 × 10 € für einen Monatstarif gegen eine Aufladung von 15 €, die bei einem Anbieter laut Ratgebern die Karte 12 Monate aktiv hält. Die 15 € sind Guthaben und bleiben nutzbar. Beispiel-Preise 2026: Basistarif im o2-Netz 11 Cent je Minute/SMS, Grundtarif im Vodafone-Netz 9 Cent je Minute/SMS, SIM dort kostenlos."),
    zeit=dict(ueblich_min=None, kniff_min=20),
    grenzen="Surfen ohne Paket ist teuer (oft 3–24 Cent pro MB) – fürs Internet ist so ein Tarif nicht gedacht. Einen Anspruch, dass der Anbieter eine nie genutzte Karte ewig weiterführt, gibt es nicht; er darf mit Frist kündigen, muss dann aber das Guthaben auszahlen. Bedingungen ändern sich – vor dem Wechsel die Preisliste lesen.",
    gefahr="keine",
    quellen=[
        dict(titel="teltarif: Kostenlose SIM-Karten und eSIMs 2026", url="https://www.teltarif.de/mobilfunk/kostenlose-sim-karte.html"),
        dict(titel="teltarif: Basistarif eines Discounters (Stand März 2026)", url="https://www.teltarif.de/a/alditalk/basistarif-03-2026.html"),
        dict(titel="Vodafone: Prepaid-Grundtarif ohne Grundgebühr", url="https://www.vodafone.de/prepaid/callya-classic.html"),
        dict(titel="Verbraucherzentrale Niedersachsen: Anbieter kündigt ungenutzten Prepaid-Vertrag", url="https://www.verbraucherzentrale-niedersachsen.de/node/121219")
    ],
    beleg_hinweis="Die 12-Monats-Regel stammt aus Ratgebern, nicht aus einer offiziellen Preisliste.",
    beste_wahl=True
))

K.append(k(
    id="h02", unterthema="nummer",
    titel="Aktiv-Frist im Kalender",
    ziel="Verhindern, dass eine selten genutzte Prepaid-Nummer still abgeschaltet und später neu vergeben wird.",
    ueblicher_weg="Die Karte in der Schublade vergessen – bis die Nummer weg ist und alle Konten, die per SMS-Code daran hängen, nicht mehr erreichbar sind.",
    kniff="Jeder Prepaid-Anbieter hat eine eigene Aktiv-Frist. Diese einmal nachlesen und eine Kalender-Erinnerung einen Monat vor Ablauf stellen. Dann reicht eine kleine Aufladung oder ein kurzer bezahlter Anruf.",
    schritte=[
        "In der App oder im Kundenbereich des Anbieters nachsehen, bis wann die Karte aktiv ist (oft „Aktivitätszeitraum“ oder „Gültigkeit“ genannt).",
        "Im Kalender eine Erinnerung einen Monat vor diesem Datum anlegen, mit Wiederholung.",
        "Zum Termin die kleinste Aufladung machen, die die Frist verlängert, oder – je nach Anbieter – eine kostenpflichtige SMS schicken.",
        "Erinnerungs-SMS des Anbieters nie ignorieren: Danach bleibt meist nur noch eine kurze Nachfrist."
    ],
    warum="Rufnummern sind knapp; Anbieter holen ungenutzte Nummern zurück und vergeben sie später neu. Beispiele aus Ratgebern: Bei einem Discounter im Vodafone-Netz gilt die Karte ein Jahr ab Aktivierung, eine Aufladung ab 5 € verlängert um 6 Monate, ab 15 € um 12 Monate; danach kommt eine Erinnerungs-SMS und noch drei Monate Zeit. Bei einem Discounter im o2-Netz läuft ein Aktivitätsfenster ab der letzten Aufladung, das man in der App sieht. Bei anderen zählt statt Aufladen eine bezahlte Nutzung in einem festen Abstand.",
    kosten=dict(ueblich_eur=None, kniff_eur=5, hinweis="Kleinste Aufladung, die bei einem Beispiel-Anbieter 6 Monate verlängert. Das Geld bleibt als Guthaben erhalten."),
    zeit=dict(ueblich_min=None, kniff_min=3),
    grenzen="Die Fristen unterscheiden sich stark und ändern sich – die Zahlen hier sind Beispiele, maßgeblich ist die Preisliste des eigenen Anbieters. Foren nennen bei manchen Netzbetreibern Fristen von rund 90 Tagen für eine bezahlte Nutzung; offiziell bestätigt ist das nicht.",
    gefahr="keine",
    sicherheitshinweis="Hängen Bank-, Mail- oder Behörden-Konten per SMS-Code an der Nummer, ist der Verlust besonders ärgerlich: Dort rechtzeitig eine zweite Anmeldemöglichkeit einrichten.",
    quellen=[
        dict(titel="GIGA: Guthaben abfragen und Gültigkeit bei einem Discounter im Vodafone-Netz", url="https://www.giga.de/tech/lidl-connect-guthaben-abfragen-so-prueft-ihr-euren-aktuellen-kontostand--01K4WCZW0A4V7RPYAX97VMMMH2"),
        dict(titel="handyhase: Prepaid-Karte läuft ab? So verhinderst Du die Sperrung", url="https://www.handyhase.de/magazin/prepaid-karte-laeuft-ab/"),
        dict(titel="teltarif: Prepaid-Tipps zu Kauf, Freischaltung und Aufladung", url="https://www.teltarif.de/mobilfunk/prepaid/tipps.html"),
        dict(titel="Vodafone-Community: Wie bleibt eine Prepaid-Karte aktiv?", url="https://forum.vodafone.de/t5/Ohne-Vertrag-Prepaid-Tarife/CallYa-Classic-Prepaid-Tarif/td-p/3151098")
    ],
    beleg_hinweis="Fristen nur aus Ratgebern und Foren; offizielle Preislisten konnten nicht direkt abgerufen werden."
))

K.append(k(
    id="h03", unterthema="nummer",
    titel="Zweitnummer als eSIM",
    ziel="Eine zweite Nummer für Kleinanzeigen, Gewinnspiele, Anmeldungen und Lieferdienste haben – ohne zweites Handy.",
    ueblicher_weg="Überall die eigene Hauptnummer angeben und danach Werbeanrufe und Spam-SMS auf dem wichtigsten Telefon bekommen.",
    kniff="Neuere iPhones und viele Android-Handys können zwei Nummern gleichzeitig: eine SIM-Karte plus eine eSIM. Eine günstige Prepaid-eSIM ohne Grundgebühr als „Zweitnummer“ einrichten und nur diese herausgeben.",
    schritte=[
        "Prüfen, ob das Handy Dual-SIM mit eSIM kann (iPhone: ab XS/XR; zwei eSIMs gleichzeitig erst ab iPhone 13).",
        "Prepaid-Starterpaket kaufen, bei dem die eSIM kostenlos ist, und mit Ausweis registrieren.",
        "eSIM per QR-Code einrichten und in den Mobilfunk-Einstellungen „Zweitnummer“ nennen; als Standard für Daten und Anrufe die Hauptnummer lassen.",
        "Nur noch die Zweitnummer in Formulare, Kleinanzeigen und bei Paketdiensten eintragen."
    ],
    warum="Die eSIM ist eine fest eingebaute, beschreibbare SIM; ein Anbieter überträgt das Profil per QR-Code. Weil das Handy beide Nummern gleichzeitig im Netz hält, klingeln Anrufe auf beiden. Wird die Zweitnummer später zugespammt, gibt man sie einfach auf – die Hauptnummer bleibt sauber.",
    kosten=dict(ueblich_eur=None, kniff_eur=9.99, hinweis="Einmalig: reguläres Starter-Set eines Discounters inkl. 10 € Startguthaben; in Aktionswochen oft 1,99–2,99 €. Der Tausch auf eSIM ist dort laut Ratgebern kostenlos. Danach keine Grundgebühr."),
    zeit=dict(ueblich_min=None, kniff_min=30),
    kaufen=[dict(was="Prepaid-Starterpaket mit kostenloser eSIM", wo="Discounter, Supermarkt oder online beim Anbieter", link="https://www.mydealz.de/search?q=prepaid+starter-set")],
    grenzen="Auch die Zweitnummer ist mit Ausweis registriert – sie schützt vor Fremden und Werbung, ist aber nicht anonym. Ältere Handys ohne eSIM brauchen ein zweites Gerät. Bei manchen Anbietern wird die eSIM erst nach Aktivierung einer Plastik-SIM getauscht. Gesperrte (gebrandete) Handys erlauben oft keine zweite Nummer eines anderen Anbieters.",
    gefahr="keine",
    quellen=[
        dict(titel="Apple Support: Dual-SIM mit eSIM verwenden", url="https://support.apple.com/109317"),
        dict(titel="inside digital: eSIM – Anbieter, Tarife, Kosten", url="https://www.inside-digital.de/ratgeber/esim-anbieter-tarife-kosten-geraete/amp"),
        dict(titel="smartweb: eSIM bei einem Discounter im o2-Netz", url="https://www.smartweb.de/aldi-talk-esim"),
        dict(titel="Saily-Blog: eSIM eines Prepaid-Anbieters seit 2025 für alle Tarife", url="https://saily.com/de/blog/lebara-esim-deutschland/")
    ]
))

K.append(k(
    id="h04", unterthema="tarif",
    titel="Ohne Grundgebühr nur für Wenignutzer",
    ziel="Ehrlich entscheiden, ob „ohne Grundgebühr“ oder ein günstiges Monats-Abo billiger ist.",
    ueblicher_weg="Den Tarif ohne Grundgebühr nehmen, weil „0 € im Monat“ günstig klingt – und dann unterwegs surfen.",
    kniff="Ohne Grundgebühr lohnt sich nur, wer fast nie surft und wenig telefoniert. Wer täglich mobil im Netz ist, fährt mit einem monatlich kündbaren Abo oder Prepaid-Paket viel günstiger. Beispiel 2026: 25 GB mit Allnet-Flat für 10 € im Monat im Telekom-Netz, monatlich kündbar, nur per App.",
    schritte=[
        "Im Handy unter Mobilfunk nachsehen, wie viel Datenvolumen man im Monat wirklich verbraucht.",
        "Unter etwa 50 MB im Monat und wenigen Gesprächen: Tarif ohne Grundgebühr.",
        "Darüber: monatlich kündbares Paket mit passendem Volumen wählen – nicht das größte.",
        "Beim Abo auf „monatlich“ statt „alle 4 Wochen“ achten und eine Kündigungsfrist von höchstens einem Monat."
    ],
    warum="Ohne Paket wird jedes Megabyte einzeln berechnet; ein Discounter-Basistarif nennt 24 Cent pro MB. Schon ein einziges Gigabyte (1024 MB) würde damit rund 245 € kosten, im Paket sind 25 GB für 10 € drin. Umgekehrt zahlt man beim Abo jeden Monat, auch wenn man es kaum nutzt. Wer ehrlich seinen Verbrauch kennt, wählt automatisch richtig.",
    kosten=dict(ueblich_eur=245.76, kniff_eur=10, hinweis="Rechenbeispiel für 1 GB in einem Monat: 1024 MB × 24 Cent im Basistarif ohne Paket gegen ein Monats-Abo mit 25 GB für 10 € (Preis seit Juni 2026 laut Anbieter-Mitteilung)."),
    zeit=dict(ueblich_min=None, kniff_min=10),
    grenzen="App-Tarife haben meist keinen Laden und keine Hotline wie ein Netzbetreiber. Preise und Volumen ändern sich häufig. Gleiches Netz zum kleineren Preis: siehe Kapitel „Digitales günstiger“, Kniff „Selbes Netz, kleiner Preis“.",
    gefahr="vorsicht",
    sicherheitshinweis="Bei Tarifen ohne Grundgebühr mobile Daten ausschalten, wenn kein Paket gebucht ist – sonst kann eine einzige App im Hintergrund das Guthaben leeren.",
    quellen=[
        dict(titel="mobiFlip: Discounter-Starterset und Basistarif-Preise", url="https://www.mobiflip.de/?p=494179"),
        dict(titel="Anbieter-Pressemitteilung: 5 GB mehr zum gleichen Preis (Juni 2026)", url="https://fraenk.de/presse/fraenk-wertet-Tarif-dauerhaft-auf-+-5-GB-mehr-Gleicher-Preis.pdf"),
        dict(titel="mobiFlip: Mehr Daten fürs gleiche Geld – auch für Bestandskunden", url="https://www.mobiflip.de/mehr-daten-fuers-gleiche-geld-fraenk-dreht-am-tarif-auch-fuer-bestandskunden/"),
        dict(titel="Finanztip: Prepaid-Tarife vergleichen", url="https://finanztip.de/handytarife/prepaidtarife/")
    ],
    beleg_hinweis="Die 50-MB-Schwelle ist ein grober eigener Richtwert, keine Quellenangabe."
))

K.append(k(
    id="h05", unterthema="tarif",
    titel="Jahrespaket statt 13 Rechnungen",
    ziel="Für ein ganzes Jahr Handy weniger zahlen als mit einem 4-Wochen-Paket.",
    ueblicher_weg="Ein Prepaid-Paket „pro Monat“ buchen, das in Wahrheit alle 28 Tage abbucht.",
    kniff="Bei Prepaid auf den Takt achten: „4 Wochen“ heißt 13 Zahlungen im Jahr. Wer sein Volumen kennt, nimmt ein Jahrespaket – einmal zahlen, 365 Tage Ruhe, oft mit großem Datenvolumen, das nicht monatlich verfällt.",
    schritte=[
        "Beim aktuellen Paket nachsehen: Steht da „28 Tage“ oder „4 Wochen“? Dann den Preis mal 13 nehmen.",
        "Jahrespakete der Anbieter vergleichen (Volumen fürs ganze Jahr, Preis, Netz).",
        "Am besten in einer Aktionswoche kaufen; Jahrespakete gibt es oft rund um Black Friday günstiger.",
        "Einen Kalender-Eintrag elf Monate später setzen, um rechtzeitig neu zu vergleichen."
    ],
    warum="Ein Jahr hat 52 Wochen, also 13 Abschnitte à 4 Wochen. Die Verbraucherzentrale weist darauf hin, dass dadurch eine Zahlung mehr anfällt als bei echten Monatstarifen. Jahrespakete rechnen einmal für 365 Tage ab; bei einem Beispiel im Telekom-Netz sind 365 GB fürs ganze Jahr enthalten, die man frei verteilen kann.",
    kosten=dict(ueblich_eur=130, kniff_eur=100, hinweis="Pro Jahr, Rechenbeispiel: 13 × 10 € (4-Wochen-Paket) gegen ein Jahrespaket mit 365 GB für regulär 100 € (Aktion Nov. 2026: 90 €)."),
    zeit=dict(ueblich_min=None, kniff_min=15),
    grenzen="Wer mitten im Jahr wechseln will, hat das Geld schon bezahlt. Bei manchen Jahrespaketen gibt es kein Nachbuchen oder nur teures Nachbuchen. Nicht jedes Jahrespaket ist günstiger – mit dem echten Verbrauch rechnen.",
    gefahr="keine",
    quellen=[
        dict(titel="Verbraucherzentrale: Feiner Unterschied zwischen 4 Wochen und 1 Monat", url="https://www.verbraucherzentrale.de/node/24776"),
        dict(titel="teltarif: Prepaid-Jahrespakete im Vergleich", url="https://www.teltarif.de/prepaid/jahrespakete/"),
        dict(titel="mydealz: Jahrespaket 365 GB im Telekom-Netz (Black Friday 2026)", url="https://www.mydealz.de/deals/telekom-netz-congstar-prepaid-black-friday-jahrespaket-365gb-fur-90eur-allnet-m-33gb-10eur28t-5g-telsms-flat-1eur-ap-20eur-guthaben-2858051"),
        dict(titel="tariffuxx: Prepaid-Jahrestarife im Vergleich", url="https://www.tariffuxx.de/handytarife/jahrestarife")
    ]
))

K.append(k(
    id="h06", unterthema="tarif",
    titel="Flugmodus auf Schiff und Flieger",
    ziel="Im Urlaub keine Handyrechnung über Hunderte oder Tausende Euro bekommen.",
    ueblicher_weg="Auf der Fähre, dem Kreuzfahrtschiff oder im Flugzeug das Handy normal anlassen – „in der EU ist Roaming ja kostenlos“.",
    kniff="An Bord von Schiffen und Flugzeugen immer Flugmodus einschalten und nur ins WLAN des Schiffs oder Fliegers gehen, wenn man dessen Preis kennt. In Grenznähe zur Schweiz das deutsche oder EU-Netz von Hand wählen.",
    schritte=[
        "Vor dem Ablegen oder Abheben: Flugmodus an, WLAN bei Bedarf wieder einschalten.",
        "Vor einer Kreuzfahrt beim Reiseanbieter nach dem Bordnetz und seinen Preisen fragen.",
        "In Grenznähe zur Schweiz: in den Mobilfunk-Einstellungen die automatische Netzwahl aus und ein EU-Netz wählen.",
        "In der Schweiz, Türkei oder anderen Nicht-EU-Ländern vorher beim Anbieter eine Auslandsoption buchen oder nur WLAN nutzen."
    ],
    warum="Die EU-Regel „Roaming wie zu Hause“ gilt nur in Mobilfunknetzen an Land in EU und EWR (seit Januar 2026 auch Moldau und Ukraine). Schiffe und Flugzeuge nutzen eigene Satellitennetze, die nicht unter diese Regel fallen; die Verbraucherzentrale nennt bis zu 30 € pro Megabyte und eine Familie mit rund 12.000 € Rechnung. Die Schweiz ist nicht in der EU – grenznahe Handys buchen sich dort leicht unbemerkt ein.",
    kosten=dict(ueblich_eur=30, kniff_eur=0, hinweis="Pro Megabyte im Satellitennetz an Bord: bis zu 30 € laut Verbraucherzentrale – gegen 0 € im Flugmodus."),
    zeit=dict(ueblich_min=None, kniff_min=1),
    grenzen="Bei Daten im Ausland gibt es eine automatische Kostenbremse (Standard 59,50 €), ob sie bei Bord-Netzen immer greift, ist laut Verbraucherzentrale nicht sicher. Anrufe und SMS fallen nicht unter diese Bremse.",
    gefahr="vorsicht",
    sicherheitshinweis="Bei Kindern und Jugendlichen auf Reisen die mobilen Daten fürs Ausland vorher ganz abschalten.",
    quellen=[
        dict(titel="Verbraucherzentrale: Telefonieren und Surfen auf Schiffen", url="https://www.verbraucherzentrale.de/wissen/digitale-welt/mobilfunk-und-festnetz/telefonieren-und-surfen-auf-schiffen-7851"),
        dict(titel="Verbraucherzentrale: Internationales Roaming – Kostenfallen vermeiden", url="https://www.verbraucherzentrale.de/wissen/digitale-welt/mobilfunk-und-festnetz/internationales-roaming-bei-wlan-und-mobilfunk-kostenfallen-vermeiden-27954"),
        dict(titel="Verbraucherzentrale: Gebührenfreies Roaming in der EU – Fragen und Antworten", url="https://www.verbraucherzentrale.de/wissen/digitale-welt/mobilfunk-und-festnetz/gebuehrenfreies-roaming-in-der-eu-wichtige-fragen-und-antworten-13742")
    ]
))

json.dump(K, open(os.path.join(H, "teil1.json"), "w"), ensure_ascii=False, indent=1)
print("teil1:", len(K))
