# Baustein 2: h07–h15 (Guthaben legal, Zweitnummer, E-Mail-Alias) -> teil2.json
import json, os
H = os.path.dirname(os.path.abspath(__file__))

def k(**kw):
    base = dict(kaufen=[], sicherheitshinweis=None, mythos=False, bild=None, beleg="geprüft", beste_wahl=False)
    base.update(kw)
    return base

K = []

K.append(k(
    id="h07", unterthema="guthaben",
    titel="Nummer mitnehmen, Bonus kassieren",
    ziel="Beim Wechsel die alte Nummer behalten und dafür noch Guthaben geschenkt bekommen.",
    ueblicher_weg="Beim Wechsel eine neue Nummer nehmen – oder glauben, die Mitnahme koste Geld.",
    kniff="Die Rufnummernmitnahme ist gesetzlich kostenlos. Viele Prepaid-Anbieter geben neuen Kunden, die ihre Nummer mitbringen, zusätzlich Bonus-Guthaben – üblich sind 10 €, in Aktionswochen mehr.",
    schritte=[
        "Beim neuen Anbieter nachsehen, ob es einen Wechselbonus gibt und wie lange die Aktion läuft.",
        "Neue SIM oder eSIM aktivieren und im Kundenbereich die Rufnummernmitnahme beantragen (bei manchen erst nachträglich möglich).",
        "Bei Prepaid beendet die Portierung meist auch die alte Karte: Restguthaben vorher verbrauchen oder danach auszahlen lassen (siehe „Restguthaben zurückholen“). Bei einem Laufzeitvertrag die Kündigung nicht vergessen.",
        "Bonus-Gutschrift nach der Portierung im Kundenbereich prüfen. Wer einen Freundes-Code von Bekannten bekommt, vorher die Bedingungen lesen."
    ],
    warum="Seit dem 1. Dezember 2021 dürfen Anbieter Endkunden für die Mitnahme keine direkten Entgelte berechnen (§ 59 TKG); vorher waren bis zu 30 € üblich, später höchstens 6,82 €. Für neue Anbieter ist die mitgebrachte Nummer viel wert, weil man so eher bleibt – deshalb der Bonus. Beispiel: ein Discounter im o2-Netz gibt üblicherweise 10 € Guthaben, in einer Aktion im Februar 2026 waren es 30 €.",
    kosten=dict(ueblich_eur=None, kniff_eur=None, hinweis="Mitnahme 0 €; Bonus meist 10 € Guthaben, in Aktionen mehr. Bonusguthaben wird in der Regel nicht ausgezahlt, nur vertelefoniert."),
    zeit=dict(ueblich_min=None, kniff_min=20),
    grenzen="Die Mitnahme kann bis einen Monat nach Vertragsende beantragt werden, vertraglich oft länger (z. B. 90 Tage). Boni sind Aktionen und können jederzeit enden. Programme „Freunde werben“ schließen Prepaid oft aus.",
    gefahr="keine",
    quellen=[
        dict(titel="Gesetze im Internet: § 59 TKG – Rufnummernmitnahme", url="https://www.gesetze-im-internet.de/tkg_2021/__59.html"),
        dict(titel="Bundesnetzagentur: Anbieterwechsel und Umzug", url="https://bundesnetzagentur.de/tk-anbieterwechsel"),
        dict(titel="tariffuxx: Wechselbonus bei einem Discounter im o2-Netz", url="https://www.tariffuxx.de/handytarife/aldi-talk/aldi-talk-wechselbonus"),
        dict(titel="Bundesnetzagentur: Entgelte für die Rufnummernmitnahme (2020)", url="https://www.bundesnetzagentur.de/SharedDocs/Pressemitteilungen/DE/2020/20200420_Portierungsentgelte.html"),
        dict(titel="PC-WELT: Freunde-Programm eines Anbieters ohne Prepaid (Sept. 2026)", url="https://www.pcwelt.de/?p=3225467")
    ],
    beste_wahl=True
))

K.append(k(
    id="h08", unterthema="guthaben",
    titel="Starter-Set nur in Aktionswochen",
    ziel="Eine neue Prepaid-Karte holen und dabei fast nichts zahlen.",
    ueblicher_weg="Das Starter-Set zum Normalpreis an der Kasse mitnehmen.",
    kniff="Discounter und Supermärkte senken den Preis ihrer Starter-Sets mehrmals im Jahr stark – das enthaltene Startguthaben bleibt gleich. Wer nicht sofort eine Karte braucht, wartet auf die nächste Aktionswoche.",
    schritte=[
        "Auf Prospekte oder Schnäppchen-Seiten achten (Stichwort „Starter-Set Aktion“).",
        "Prüfen, dass das Startguthaben in voller Höhe enthalten ist.",
        "Karte kaufen und innerhalb der Frist aktivieren und registrieren.",
        "Paket erst buchen, wenn man es braucht – das Startguthaben bleibt so lange erhalten."
    ],
    warum="Die Anbieter verdienen nicht am Starter-Set, sondern an späteren Paketen und Aufladungen. Mit Aktionspreisen holen sie neue Kunden, deshalb gibt es oft mehr Guthaben, als das Set kostet. Beispiel: ein Set im o2-Netz kostete vom 2. bis 22. November 2026 2,99 € statt 9,99 € – mit 10 € Startguthaben.",
    kosten=dict(ueblich_eur=9.99, kniff_eur=2.99, hinweis="Pro Starter-Set, Beispiel November 2026; beide Male mit 10 € Startguthaben. Andere Discounter hatten 2026 Aktionen für 1,99 €."),
    zeit=dict(ueblich_min=None, kniff_min=5),
    kaufen=[dict(was="Prepaid-Starter-Set in einer Aktionswoche", wo="Discounter oder Supermarkt", link="https://www.mydealz.de/search?q=starter-set")],
    grenzen="Pro Person ist die Zahl der Prepaid-Karten begrenzt. Jede Karte muss mit Ausweis registriert werden. Startguthaben ist oft nicht auszahlbar. Nicht auf Vorrat kaufen: Manche Sets müssen innerhalb einer Frist aktiviert werden.",
    gefahr="keine",
    quellen=[
        dict(titel="mobiFlip: Discounter reduziert Starter-Set mit 10 € Guthaben (Nov. 2026)", url="https://www.mobiflip.de/?p=494179"),
        dict(titel="tariffuxx: Starterpaket-Aktionen eines Discounters im Telekom-Netz", url="https://www.tariffuxx.de/handytarife/penny-mobil/penny-mobil-starterpaket"),
        dict(titel="tariffuxx: Starterpaket-Aktion eines Discounters im Vodafone-Netz", url="https://www.tariffuxx.de/handytarife/lidl-connect/lidl-connect-starterpaket")
    ]
))

K.append(k(
    id="h09", unterthema="guthaben",
    titel="Restguthaben zurückholen",
    ziel="Geld, das auf einer alten Prepaid-Karte liegt, wieder aufs Konto bekommen.",
    ueblicher_weg="Die alte Karte wegwerfen und das Guthaben vergessen.",
    kniff="Nach dem Ende eines Prepaid-Vertrags muss der Anbieter selbst eingezahltes Restguthaben auf Anfrage erstatten – ohne Gebühr. Ein kurzer Brief oder eine Mail mit der Vorlage der Verbraucherzentrale reicht.",
    schritte=[
        "Guthaben vor der Kündigung oder Portierung in der App ablesen und ein Bildschirmfoto machen.",
        "Briefvorlage der Verbraucherzentrale öffnen, Rufnummer, Betrag und IBAN eintragen.",
        "An den alten Anbieter schicken und eine Frist von 14 Tagen setzen.",
        "Kommt nichts: Verbraucherzentrale oder Schlichtungsstelle der Bundesnetzagentur einschalten."
    ],
    warum="Laut Telekommunikationsgesetz (§ 64 Abs. 4 TKG) ist Restguthaben nach Vertragsende auf Anfrage zu erstatten. Gerichte haben Gebühren für die Auszahlung für unzulässig erklärt, und Klauseln über einen Verfall des Guthabens hat der Bundesgerichtshof schon 2011 gekippt. Der Anbieter darf die Erstattung auch nicht von der Rücksendung der SIM oder einer Ausweiskopie abhängig machen.",
    kosten=dict(ueblich_eur=None, kniff_eur=0, hinweis="Erstattet wird das gesamte selbst eingezahlte Restguthaben; die Auszahlung darf nichts kosten."),
    zeit=dict(ueblich_min=None, kniff_min=10),
    grenzen="Ob auch Start- oder Bonusguthaben erstattet werden muss, ist laut Verbraucherzentrale nicht geklärt. Der Anspruch verjährt drei Jahre nach Ende des Jahres der Kündigung.",
    gefahr="keine",
    quellen=[
        dict(titel="Verbraucherzentrale: Prepaid-Restguthaben nach Vertragsende auszahlen lassen", url="https://www.verbraucherzentrale.de/wissen/digitale-welt/mobilfunk-und-festnetz/prepaidrestguthaben-nach-vertragsende-auszahlen-lassen-so-gehts-23828"),
        dict(titel="Verbraucherzentrale: Briefvorlage Prepaid-Guthaben", url="https://www.verbraucherzentrale.de/musterbriefe/digitale-welt/prepaidguthaben-40733"),
        dict(titel="Verbraucherzentrale Urteilsdatenbank: Auszahlungsgebühr unzulässig", url="https://www.verbraucherzentrale.de/urteilsdatenbank/digitale-welt/gebuehr-fuer-die-auszahlung-von-guthaben-bei-prepaidvertraegen-unzulaessig-13976")
    ],
    beste_wahl=False
))

K.append(k(
    id="h10", unterthema="guthaben",
    titel="Sperre gegen Abo-Fallen",
    ziel="Verhindern, dass ein Tipp auf eine Werbung das Guthaben leert oder ein Abo auf der Handyrechnung landet.",
    ueblicher_weg="Nichts tun – bis ein unbekanntes „Abo“ für einige Euro pro Woche auftaucht.",
    kniff="Beim eigenen Anbieter eine kostenlose Drittanbietersperre einrichten. Dann kann kein fremdes Unternehmen mehr über die Handyrechnung oder das Prepaid-Guthaben abbuchen.",
    schritte=[
        "Im Kundenbereich oder in der App des Anbieters nach „Drittanbietersperre“ suchen und einschalten.",
        "Gibt es dort keinen Schalter: formlos per Mail oder Brief beantragen, mit der Briefvorlage der Verbraucherzentrale.",
        "Fragen, ob Teilbereiche (z. B. nur Spiele) offen bleiben sollen – sonst alles sperren.",
        "Bei Kindern zusätzlich Käufe im App-Store einschränken, denn die sind von der Sperre nicht erfasst."
    ],
    warum="Bei der Abrechnung über die Handyrechnung reicht oft ein Tipp auf eine Werbefläche, damit ein Drittanbieter seinen Betrag über den Mobilfunkanbieter einzieht. Die Sperre schließt genau diesen Zahlweg. Jeder Mobilfunkanbieter muss sie kostenlos einrichten; die Verbraucherzentrale bietet eine Vorlage dafür.",
    kosten=dict(ueblich_eur=None, kniff_eur=0, hinweis="Einrichten ist kostenlos; das spätere Aufheben kann bei manchen Anbietern etwas kosten."),
    zeit=dict(ueblich_min=None, kniff_min=5),
    grenzen="Die Sperre wirkt nur auf Zahlungen über die Mobilfunkrechnung, nicht auf Kreditkarte, Lastschrift oder Käufe im App-Store. Wer bewusst z. B. Parktickets über die Handyrechnung zahlt, verliert diese Möglichkeit.",
    gefahr="keine",
    quellen=[
        dict(titel="Verbraucherzentrale: Drittanbietersperre – Briefvorlage", url="https://www.verbraucherzentrale.de/musterbriefe/digitale-welt/ungewollte-abos/drittanbietersperre-40730"),
        dict(titel="Verbraucherzentrale: Drittanbietersperre – Schutz vor ungewollten Abos", url="https://www.verbraucherzentrale.de/wissen/digitale-welt/mobilfunk-und-festnetz/drittanbietersperre-schutz-vor-ungewollten-abos-12613"),
        dict(titel="Finanztip: Drittanbietersperre einrichten", url="https://www.finanztip.de/drittanbietersperre/")
    ]
))

K.append(k(
    id="h11", unterthema="zweitnummer",
    titel="Zweitnummer per App",
    ziel="Eine zusätzliche Handynummer bekommen, ohne eine zweite SIM zu kaufen.",
    ueblicher_weg="Eine zweite SIM-Karte samt Vertrag oder ein zweites Handy anschaffen.",
    kniff="Es gibt Telefon-Apps, die eine eigene deutsche Handynummer übers Internet vergeben. Beispiel: die App „satellite“ eines deutschen Telefonanbieters – laut App-Store kostenlos, mit kostenpflichtigen Zusatzoptionen. Die Nummer funktioniert über WLAN oder mobile Daten.",
    schritte=[
        "Die App aus dem App-Store laden und die aktuellen Bedingungen (Freiminuten, Preise, Laufzeit) in der App lesen.",
        "Registrieren und die verlangte Identitätsprüfung durchführen (laut einem Bericht einmalig per Post).",
        "In den App-Einstellungen festlegen, wann sie klingeln darf.",
        "Die App-Nummer nur dort angeben, wo man sie später ohne Schaden aufgeben kann."
    ],
    warum="Die Nummer wird nicht über das Funknetz, sondern über das Internet (VoIP) zugestellt; dafür braucht es keine SIM. Ältere Berichte nennen bis zu 100 Freiminuten im Monat und eine Flatrate-Option für rund 5 € monatlich. Weil die Nummer von der SIM unabhängig ist, bleibt sie auch beim Wechsel des Mobilfunkanbieters gleich.",
    kosten=dict(ueblich_eur=None, kniff_eur=0, hinweis="Grundfunktion laut App-Store kostenlos; Freiminuten und Optionspreise stammen aus Berichten von 2019–2023 und sind für 2026 nicht bestätigt."),
    zeit=dict(ueblich_min=None, kniff_min=15),
    grenzen="Ohne Internet keine Anrufe. SMS-Empfang und Notrufe funktionieren über solche Apps nicht immer zuverlässig, und Banken lehnen App-Nummern für Sicherheitscodes oft ab. Dienste können ihre Bedingungen ändern oder ausfallen (im September 2026 gab es einen mehrstündigen Ausfall).",
    gefahr="vorsicht",
    sicherheitshinweis="Für Notrufe immer die echte SIM-Nummer bzw. die normale Telefon-App nutzen.",
    quellen=[
        dict(titel="App Store: satellite – Mobil telefonieren", url="https://apps.apple.com/DE/app/id1322354195"),
        dict(titel="mobiFlip: App macht Handynummer unabhängig vom Netzbetreiber", url="https://www.mobiflip.de/satellite-app/"),
        dict(titel="iphone-ticker: Preise der App-Option unverändert", url="https://www.iphone-ticker.de/sipgate-hoehere-preise-in-allen-tarifen-satellite-unveraendert-205297/"),
        dict(titel="isdown: Störung der App am 2. September 2026", url="https://isdown.app/status/sipgate/incidents/647869-die-satellite-app-ist-nicht-erreichbar")
    ],
    beleg_hinweis="Aktuelle Freiminuten und Preise 2026 nicht offiziell bestätigt – in der App prüfen. Hinweise zu Notruf und Banken aus allgemeinem Wissen."
))

K.append(k(
    id="h12", unterthema="zweitnummer",
    titel="Eigene Nummer beim Anrufen verbergen",
    ziel="Bei Hotlines, Inseraten oder Kleinanzeigen anrufen, ohne die eigene Nummer zu verraten.",
    ueblicher_weg="Mit sichtbarer Nummer anrufen – und danach Rückrufe und Werbe-SMS bekommen.",
    kniff="Die Rufnummernanzeige für einzelne Anrufe oder dauerhaft abschalten. Auf dem iPhone: Einstellungen › Apps › Telefon › „Meine Anrufer-ID senden“. Bei Dual-SIM lässt sich das für jede Nummer getrennt einstellen.",
    schritte=[
        "Einstellungen öffnen, Telefon wählen, „Meine Anrufer-ID senden“ antippen.",
        "Schalter aus: Die Nummer wird nicht mehr mitgeschickt.",
        "Für ein einzelnes Gespräch mit sichtbarer Nummer laut einer Anleitung *31# vor die Nummer setzen.",
        "Wird der Schalter grau angezeigt: Beim Anbieter fragen – manche steuern das nur im Netz oder im Kundenbereich."
    ],
    warum="Das Handynetz überträgt die Rufnummer nur, wenn der Anrufer das zulässt. Das ist ein Standard-Merkmal der Mobilfunknetze und kostet nichts.",
    kosten=dict(ueblich_eur=None, kniff_eur=0, hinweis="Kostenlos."),
    zeit=dict(ueblich_min=None, kniff_min=1),
    grenzen="Viele Menschen und manche Praxen nehmen unterdrückte Anrufe nicht an; Rückrufe sind dann nicht möglich. Notrufe sehen die Nummer trotzdem. Werbefirmen dürfen umgekehrt ihre Nummer nicht unterdrücken – das ist verboten.",
    gefahr="keine",
    quellen=[
        dict(titel="GIGA: Eigene Rufnummer am iPhone unterdrücken", url="https://www.giga.de/tipp/iphone-eigene-rufnummer-unterdruecken-so-gehts/"),
        dict(titel="Sir Apfelot: Rufnummer unterdrücken am iPhone – Tipps", url="https://www.sir-apfelot.de/iphone-rufnummer-unterdruecken-40858/"),
        dict(titel="Bundesnetzagentur: Unerlaubte Telefonwerbung (Rufnummernunterdrückung)", url="https://www.bundesnetzagentur.de/UnerlaubteTelefonwerbung")
    ],
    beleg_hinweis="Der Code *31# ist nur in einer Anleitung belegt und kann je nach Netz abweichen. Dass Notrufzentralen die Nummer trotzdem sehen, stammt aus allgemeinem Wissen."
))

K.append(k(
    id="h13", unterthema="zweitnummer",
    titel="Unbekannte Anrufer vorfiltern",
    ziel="Keine Werbe- und Betrugsanrufe mehr annehmen müssen, ohne wichtige Anrufe zu verpassen.",
    ueblicher_weg="Bei jeder unbekannten Nummer rangehen oder sie wegdrücken und hoffen, dass es nichts Wichtiges war.",
    kniff="Seit iOS 26 kann das iPhone unbekannte Anrufer erst nach ihrem Anliegen fragen. Einstellungen › Apps › Telefon › „Unbekannte Anrufer screenen“ › „Grund des Anrufs erfragen“. Das Handy klingelt erst, wenn der Anrufer etwas gesagt hat, und zeigt den Text an.",
    schritte=[
        "Einstellungen › Apps › Telefon öffnen.",
        "„Unbekannte Anrufer screenen“ wählen und „Grund des Anrufs erfragen“ antippen.",
        "Erwartete Anrufe (Arzt, Handwerker, Lieferdienst) vorher als Kontakt speichern.",
        "Lästige Nummern im Anrufverlauf über das i-Symbol blockieren."
    ],
    warum="Werbe-Roboter legen meist auf, wenn sie erst eine Frage beantworten sollen; echte Menschen nennen kurz ihren Namen. Die Option „Stummschalten“ schickt Unbekannte gleich auf die Mailbox, und sie stehen trotzdem in der Anrufliste.",
    kosten=dict(ueblich_eur=None, kniff_eur=0, hinweis="Kostenlos, im System enthalten."),
    zeit=dict(ueblich_min=None, kniff_min=2),
    grenzen="Wichtige Anrufe von unbekannten Nummern (Klinik, Paketbote, Behörde) können hängen bleiben – Nutzer berichten davon. Android-Handys haben je nach Hersteller ähnliche, aber anders benannte Funktionen. Die Menünamen können je nach iOS-Version leicht abweichen.",
    gefahr="vorsicht",
    quellen=[
        dict(titel="Macwelt: Anruf-Screening in iOS 26", url="https://www.macwelt.de/article/2952607/call-screening-funktion-ios-26.html"),
        dict(titel="netzwelt: Neue iPhone-Funktion blockiert wichtige Anrufe", url="https://www.netzwelt.de/news/248005-ios-26-nervt-neue-iphone-funktion-blockiert-wichtige-anrufe0511.html"),
        dict(titel="borncity: Spam-Anrufer müssen erst ihr Anliegen nennen", url="https://borncity.com/news/iphone-spam-anrufer-muessen-bei-ios-26-erst-ihr-anliegen-nennen/")
    ]
))

K.append(k(
    id="h14", unterthema="mail",
    titel="Weiterleitungsadresse beim Anmelden",
    ziel="Sich bei Shops und Apps anmelden, ohne die echte E-Mail-Adresse herzugeben.",
    ueblicher_weg="Überall die Haupt-Adresse eintippen – und dann Werbung, Weitergabe und Datenlecks abbekommen.",
    kniff="Beim Anmelden „Mit Apple anmelden“ wählen und „E-Mail-Adresse verbergen“ antippen. Die App bekommt nur eine zufällige Weiterleitungsadresse; Mails kommen trotzdem im eigenen Postfach an. Mit iCloud+ lassen sich solche Adressen auch für jede andere Webseite erzeugen.",
    schritte=[
        "Auf der Anmeldeseite den Knopf „Mit Apple anmelden“ antippen.",
        "„E-Mail-Adresse verbergen“ auswählen und bestätigen.",
        "Nervt der Dienst später: In den Einstellungen unter dem eigenen Namen bei „Mit Apple anmelden“ die App wählen und die Weiterleitung abschalten.",
        "Mit iCloud+-Abo: dort auch Adressen für beliebige Formulare erzeugen."
    ],
    warum="Die Weiterleitungsadresse ist für jede App anders. Wird sie weiterverkauft oder geleakt, weiß man sofort, von wem – und schaltet nur diese eine ab. Apple hatte 2026 einen Domain-Wechsel geplant, der solche Adressen leichter blockierbar gemacht hätte, und hat ihn nach Kritik für „E-Mail-Adresse verbergen“ zurückgenommen.",
    kosten=dict(ueblich_eur=None, kniff_eur=0, hinweis="„Mit Apple anmelden“ ist kostenlos; eigene Adressen für beliebige Seiten erfordern ein iCloud+-Abo."),
    zeit=dict(ueblich_min=None, kniff_min=1),
    grenzen="Funktioniert nur bei Diensten, die „Mit Apple anmelden“ anbieten. Wird eine Adresse gelöscht (nicht nur deaktiviert), lässt sie sich nicht wiederherstellen – dann kommen auch Passwort-Mails nicht mehr an. Neue Adressen bei „Mit Apple anmelden“ sollen künftig auf einer eigenen Domain enden.",
    gefahr="keine",
    quellen=[
        dict(titel="Apple Support: E-Mail-Adresse verbergen (iCloud-Handbuch)", url="https://support.apple.com/de-de/guide/icloud/mm9d9012c9e8/icloud"),
        dict(titel="iphone-ticker: Apple verwirft geplante Änderung", url="https://www.iphone-ticker.de/e-mail-adresse-verbergen-apple-verwirft-geplante-aenderung-284025/"),
        dict(titel="MacRumors: Domain bleibt nach Kritik (Aug. 2026)", url="https://www.macrumors.com/2026/08/24/apple-hide-my-email-domain/")
    ],
    beleg_hinweis="Menüwege können je nach iOS-Version leicht abweichen.",
    beste_wahl=True
))

K.append(k(
    id="h15", unterthema="mail",
    titel="Gratis-Alias für jede Anmeldung",
    ziel="Auch ohne Apple-Gerät für jeden Shop eine eigene Adresse haben, die man jederzeit abschalten kann.",
    ueblicher_weg="Eine zweite „Spam-Adresse“ anlegen, die man dann doch nie liest – oder ein Wegwerf-Postfach, das nach einer Stunde weg ist.",
    kniff="Einen kostenlosen Alias-Dienst nutzen, der Mails an das echte Postfach weiterleitet. Beispiele: der Mail-Schutz einer datensparsamen Suchmaschine (unbegrenzt viele Adressen, entfernt Tracker) oder die Masken eines Browser-Herstellers (gratis 5 Adressen).",
    schritte=[
        "Einen Alias-Dienst wählen und mit der echten Adresse verknüpfen.",
        "Browser-Erweiterung oder App installieren – sie schlägt im Formular eine neue Adresse vor.",
        "Für jeden Shop, Newsletter und jedes Gewinnspiel eine eigene Adresse nehmen.",
        "Kommt Spam: genau diese Adresse im Dienst abschalten."
    ],
    warum="Ein Alias ist nur eine Weiterleitung: Man behält Zugriff auf das Konto, weil Passwort-Mails weiter ankommen. Viele Dienste entfernen dabei versteckte Zählpixel aus den Mails. Ein echtes Wegwerf-Postfach dagegen verschwindet – dann ist auch der Zugang zum Konto weg, und viele Shops sperren solche Adressen ohnehin.",
    kosten=dict(ueblich_eur=None, kniff_eur=0, hinweis="Gratis-Stufen; Bezahlstufen bieten mehr Adressen oder eigene Domains."),
    zeit=dict(ueblich_min=None, kniff_min=10),
    grenzen="Hört ein Alias-Dienst auf, hängen alle Konten daran – deshalb für Bank, Behörden und wichtige Verträge die echte Adresse nehmen. Wegwerf-Postfächer nur für einmalige Downloads ohne Konto verwenden.",
    gefahr="keine",
    quellen=[
        dict(titel="PC-WELT: Wegwerfadressen und Alias-Dienste im Überblick", url="https://www.pcwelt.de/article/1161241/wegwerfadressen-relay-duckduckgo-trashmail-gmail.html"),
        dict(titel="monsterdealz: Wegwerf-E-Mail 2026 – Anbieter, Grenzen", url="https://www.monsterdealz.de/magazin/wegwerf-email"),
        dict(titel="netzwelt: Masken-Funktion eines Browsers schützt die Privatsphäre", url="https://www.netzwelt.de/news/196660-firefox-neue-funktion-schuetzt-privatsphaere-netz.html")
    ]
))

json.dump(K, open(os.path.join(H, "teil2.json"), "w"), ensure_ascii=False, indent=1)
print("teil2:", len(K))
