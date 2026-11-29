# Baustein 3: h16–h28 (Werbung stoppen, sparsam in Netzen, Mythen, Finger weg) -> teil3.json
import json, os
H = os.path.dirname(os.path.abspath(__file__))

def k(**kw):
    base = dict(kaufen=[], sicherheitshinweis=None, mythos=False, bild=None, beleg="geprüft", beste_wahl=False)
    base.update(kw)
    return base

K = []

K.append(k(
    id="h16", unterthema="werbung",
    titel="Werbeanruf melden",
    ziel="Unerlaubte Werbeanrufe nicht nur ertragen, sondern so melden, dass Bußgelder folgen können.",
    ueblicher_weg="Genervt auflegen – und eine Woche später ruft dieselbe Firma wieder an.",
    kniff="Bei Werbeanrufen ohne eigene Einwilligung kurz die Eckdaten notieren und online bei der Bundesnetzagentur melden. Das Formular dauert wenige Minuten und braucht keine Unterlagen.",
    schritte=[
        "Während oder direkt nach dem Anruf notieren: Datum, Uhrzeit, angezeigte Nummer, Firmen- und Anrufername, worum es ging.",
        "Am Telefon nichts bestätigen, keine Daten nennen und klar sagen: „Ich widerspreche jeder Werbung und widerrufe jede Einwilligung.“",
        "Das Beschwerdeformular unter bundesnetzagentur.de/telefonwerbung-beschwerde ausfüllen.",
        "Wurde am Telefon ein Vertrag untergeschoben: schriftlich widerrufen und die Verbraucherzentrale fragen."
    ],
    warum="Werbeanrufe bei Verbrauchern sind nur mit vorheriger ausdrücklicher Einwilligung erlaubt (§ 7 UWG). Die Bundesnetzagentur kann Bußgelder bis 300.000 € verhängen, ebenso für Werbeanrufe mit unterdrückter oder gefälschter Nummer. 2025 gingen dort 39.842 schriftliche Beschwerden ein, die Bußgelder lagen bei über 1 Mio. €. Je genauer die Angaben, desto eher lässt sich ein Anrufer überführen.",
    kosten=dict(ueblich_eur=None, kniff_eur=0, hinweis="Die Beschwerde ist kostenlos."),
    zeit=dict(ueblich_min=None, kniff_min=5),
    grenzen="Über den Ausgang wird man in der Regel nicht benachrichtigt. Die Behörde kann nur bei Anrufen an Verbraucher Bußgelder verhängen; Anrufer aus dem Ausland sind schwer zu fassen. Eine Beschwerde stoppt nicht sofort weitere Anrufe.",
    gefahr="keine",
    quellen=[
        dict(titel="Bundesnetzagentur: Unerlaubte Telefonwerbung", url="https://www.bundesnetzagentur.de/UnerlaubteTelefonwerbung"),
        dict(titel="Bundesnetzagentur: Erneuter Anstieg der Beschwerdezahlen (Jan. 2026)", url="https://www.bundesnetzagentur.de/SharedDocs/Pressemitteilungen/DE/2026/20260126_UEW.html"),
        dict(titel="Verbraucherzentrale: Ungewollte Werbeanrufe – Hilfe gegen Telefonwerbung", url="https://www.verbraucherzentrale.de/wissen/vertraege-reklamation/werbung/ungewollte-werbeanrufe-hilfe-gegen-telefonwerbung-13857")
    ]
))

K.append(k(
    id="h17", unterthema="werbung",
    titel="Werbung abbestellen per Musterbrief",
    ziel="Einer Firma, die einen anruft, anschreibt oder mailt, die Werbung dauerhaft verbieten – und erfahren, woher sie die Daten hat.",
    ueblicher_weg="Werbung wegwerfen und hoffen, dass sie irgendwann aufhört.",
    kniff="Einen kurzen Werbewiderspruch nach Artikel 21 DSGVO schicken und gleich nach der Herkunft der Daten fragen (Artikel 15). Die Verbraucherzentralen haben fertige Vorlagen; Mail genügt.",
    schritte=[
        "Musterbrief „Werbung widersprechen“ der Verbraucherzentrale öffnen.",
        "Eigenen Namen, Adresse bzw. Nummer und die Firma eintragen; die Frage nach der Herkunft der Daten dazunehmen.",
        "Per Mail an die Datenschutz-Adresse der Firma schicken (steht in deren Datenschutzerklärung), Frist 14 Tage, Kopie aufheben.",
        "Kommt trotzdem Werbung oder keine Antwort: Beschwerde bei der Datenschutz-Aufsichtsbehörde des Bundeslands."
    ],
    warum="Gegen Direktwerbung darf man jederzeit und ohne Begründung widersprechen; danach dürfen die Daten nicht mehr für Werbung verwendet werden. Eine einmal gegebene Einwilligung in Telefonwerbung lässt sich ebenso jederzeit formlos widerrufen – und Firmen müssen Einwilligungen fünf Jahre lang belegen können (§ 7a UWG). Mit der Auskunft erfährt man, welcher Adresshändler die Daten weitergegeben hat, und kann dort ebenfalls widersprechen.",
    kosten=dict(ueblich_eur=None, kniff_eur=0, hinweis="Kostenlos, Vorlagen der Verbraucherzentralen gratis."),
    zeit=dict(ueblich_min=None, kniff_min=10),
    grenzen="Bereits gedruckte oder verschickte Werbung kann noch eine kurze Zeit kommen. Gegen Firmen ohne erreichbare Adresse (oft Betrugsanrufe aus dem Ausland) hilft der Brief nicht – dort Meldung an die Bundesnetzagentur.",
    gefahr="keine",
    quellen=[
        dict(titel="Verbraucherzentrale Hamburg: Musterbrief Werbewiderspruch", url="https://www.vzhh.de/themen/musterbriefe/musterbrief-werbung-widersprechen-werbewiderspruch"),
        dict(titel="Verbraucherzentrale: Gespeicherte Daten erfragen, korrigieren oder löschen – Briefvorlagen", url="https://www.verbraucherzentrale.de/node/35853"),
        dict(titel="Gesetze im Internet: § 7a UWG – Einwilligung in Telefonwerbung", url="https://www.gesetze-im-internet.de/uwg_2004/__7a.html"),
        dict(titel="Landesdatenschutz Baden-Württemberg: Was Sie gegen unerwünschte Werbung tun können", url="https://www.baden-wuerttemberg.datenschutz.de/wp-content/uploads/2020/01/Merkblatt-LfDI-Was-Sie-gegen-unerwünschte-Werbung-tun-können-3-Aufl-Januar-2020.pdf")
    ]
))

K.append(k(
    id="h18", unterthema="werbung",
    titel="Briefkasten ohne Werbung",
    ziel="Weniger Prospekte und adressierte Werbebriefe im Briefkasten.",
    ueblicher_weg="Jede Woche einen Stapel Prospekte ins Altpapier tragen.",
    kniff="Zwei Dinge kombinieren: ein Aufkleber „Bitte keine Werbung“ gegen Wurfsendungen und der kostenlose Eintrag in die Robinsonliste des Dialogmarketing-Verbands gegen adressierte Werbebriefe.",
    schritte=[
        "Aufkleber „Bitte keine Werbung“ gut sichtbar auf den Briefkasten kleben; wer auch Gratis-Anzeigenblätter nicht will, das ausdrücklich dazuschreiben.",
        "Auf ddv-robinsonliste.de kostenlos eintragen (auch per Post möglich).",
        "Nach fünf Jahren den Eintrag erneuern – Kalender-Erinnerung setzen.",
        "Kommt von einer Firma trotzdem adressierte Werbung: dort widersprechen (siehe „Werbung abbestellen per Musterbrief“)."
    ],
    warum="Verteiler von Wurfsendungen müssen einen sichtbaren Aufkleber beachten. Die Mitglieder des Verbands gleichen ihre Adresslisten mit der Robinsonliste ab und streichen eingetragene Personen. Beides zusammen deckt die zwei Wege ab, auf denen Werbung in den Briefkasten kommt.",
    kosten=dict(ueblich_eur=None, kniff_eur=0, hinweis="Eintrag kostenlos; Aufkleber kosten wenig, bei manchen Verbraucherzentralen gab es sie gratis."),
    zeit=dict(ueblich_min=None, kniff_min=10),
    kaufen=[dict(was="Aufkleber „Bitte keine Werbung“", wo="Schreibwaren, Baumarkt oder Drogerie", link="https://www.idealo.de/preisvergleich/MainSearchProductCategory.html?q=aufkleber+keine+werbung")],
    grenzen="Die Robinsonliste wirkt nur bei adressierter Post und nur bei Firmen, die dem Verband angehören; sie gilt fünf Jahre. Ein Aufkleber wirkt nicht gegen persönlich adressierte Briefe.",
    gefahr="keine",
    quellen=[
        dict(titel="Verbraucherzentrale Hamburg: Schluss mit Werbepost", url="https://www.vzhh.de/themen/einkauf-reise-freizeit/abos-werbung/schluss-werbepost"),
        dict(titel="Verbraucherzentrale Niedersachsen: Unerwünschte Werbung per Post oder E-Mail", url="https://www.verbraucherzentrale-niedersachsen.de/node/119836"),
        dict(titel="Stiftung Warentest: Robinsonliste im Internet eintragen", url="https://www.test.de/Robinsonliste-Im-Internet-eintragen-4107530-0/")
    ],
    beleg_hinweis="Der Zusatz gegen Anzeigenblätter beruht auf allgemeinem Wissen, nicht auf einer der Quellen."
))

K.append(k(
    id="h19", unterthema="werbung",
    titel="Widerspruch beim Bürgeramt",
    ziel="Verhindern, dass das Melderegister die eigene Adresse an Parteien, Adressbuch-Verlage oder für Jubiläums-Glückwünsche herausgibt.",
    ueblicher_weg="Sich vor jeder Wahl über persönlich adressierte Wahlwerbung wundern.",
    kniff="Beim Bürgeramt der eigenen Gemeinde kostenlos Widerspruch gegen diese Datenübermittlungen einlegen – formlos, ohne Begründung, vielerorts auch online.",
    schritte=[
        "Auf der Seite der eigenen Stadt nach „Übermittlungssperre“ oder „Widerspruch nach dem Bundesmeldegesetz“ suchen.",
        "Formular ausfüllen und ankreuzen: Parteien und Wählergruppen, Adressbuchverlage, Jubiläen (Alter, Ehe) für Presse und Mandatsträger.",
        "Online, per Post oder vor Ort abgeben – die Sperre ist kostenlos.",
        "Nach einem Umzug in eine andere Gemeinde den Widerspruch dort neu einlegen."
    ],
    warum="Nach § 50 Bundesmeldegesetz dürfen Meldebehörden in diesen Fällen Namen und Adressen herausgeben, solange man nicht widerspricht. Mit dem Widerspruch wird eine Übermittlungssperre eingetragen, die bis zum eigenen Widerruf gilt.",
    kosten=dict(ueblich_eur=None, kniff_eur=0, hinweis="Kostenlos."),
    zeit=dict(ueblich_min=None, kniff_min=10),
    grenzen="Die Sperre gilt nur in der Gemeinde, in der man widersprochen hat, und nur für die genannten Fälle. Einfache Auskünfte an Personen mit berechtigtem Anliegen verhindert sie nicht; dafür braucht es eine Auskunftssperre mit wichtigem Grund.",
    gefahr="keine",
    quellen=[
        dict(titel="Gesetze im Internet: § 50 BMG – Melderegisterauskünfte in besonderen Fällen", url="https://www.gesetze-im-internet.de/bmg/__50.html"),
        dict(titel="Service Bremen: Widerspruchsrecht gegen Datenübermittlungen nach dem BMG", url="https://www.service.bremen.de/dienstleistungen/widerspruchsrecht-gegen-datenuebermittlungen-nach-dem-bundesmeldegesetz-bmg-119254"),
        dict(titel="Hessischer Datenschutzbeauftragter: Rechte der Betroffenen bei Meldebehörden (Jan. 2026)", url="https://datenschutz.hessen.de/sites/datenschutz.hessen.de/files/2026-01/handreichung_rechte_der_betroffenen_bei_meldebehoerden_.pdf")
    ],
    beleg_hinweis="Der Hinweis zur Auskunftssperre stammt aus allgemeinem Wissen."
))

K.append(k(
    id="h20", unterthema="werbung",
    titel="Raus aus Telefonbuch und Rückwärtssuche",
    ziel="Verhindern, dass Fremde zur eigenen Nummer den Namen und die Adresse finden.",
    ueblicher_weg="Nicht wissen, dass die Nummer seit Jahren in einem Telefonverzeichnis steht.",
    kniff="Beim eigenen Telefon- oder Mobilfunkanbieter den Eintrag in Telefonverzeichnissen löschen lassen und der Rückwärtssuche widersprechen. Das geht auch nachträglich.",
    schritte=[
        "Die eigene Nummer in die Rückwärtssuche eines großen Online-Telefonbuchs tippen und nachsehen, was erscheint.",
        "Im Kundenbereich des Anbieters nach „Telefonbuch-Eintrag“ oder „Verzeichniseintrag“ suchen.",
        "Eintrag löschen und der Rückwärtssuche (Inverssuche) ausdrücklich widersprechen; sonst formlos per Mail.",
        "Nach einigen Wochen erneut prüfen."
    ],
    warum="Die Verbraucherzentrale warnt: Wer in einem öffentlichen Verzeichnis steht, muss mit Telefonmarketing rechnen. Bei der Rückwärtssuche zeigt ein Dienst zu einer Nummer den Namen – bei Festnetzanschlüssen galt dafür lange: freigeschaltet, solange man nicht widerspricht. Ein Widerspruch beim Anbieter wird an die Verzeichnisse weitergegeben.",
    kosten=dict(ueblich_eur=None, kniff_eur=0, hinweis="Kostenlos."),
    zeit=dict(ueblich_min=None, kniff_min=10),
    grenzen="Gedruckte Telefonbücher lassen sich nicht zurückholen; ältere Daten können noch eine Weile in Online-Verzeichnissen stehen. Daten aus anderen Quellen (Firmenwebseiten, soziale Netze) bleiben davon unberührt.",
    gefahr="keine",
    quellen=[
        dict(titel="Verbraucherzentrale: Ungewollte Werbeanrufe – Hilfe gegen Telefonwerbung", url="https://www.verbraucherzentrale.de/wissen/vertraege-reklamation/werbung/ungewollte-werbeanrufe-hilfe-gegen-telefonwerbung-13857"),
        dict(titel="Rechtslupe: Telefonnummer-Inverssuche und Widerspruch", url="https://www.rechtslupe.de/stichworte/telefonnummer-inverssuche"),
        dict(titel="Online-Telefonbuch: Rückwärtssuche", url="https://www.dastelefonbuch.de/R%C3%BCckw%C3%A4rts-Suche")
    ],
    beleg_hinweis="Rechtliche Belege stammen aus der Zeit des alten Telekommunikationsgesetzes (2004); die heutigen Paragrafen wurden nicht geprüft."
))

K.append(k(
    id="h21", unterthema="sozial",
    titel="Nummer in sozialen Netzen verstecken",
    ziel="Verhindern, dass Fremde einen über die Handynummer finden oder die Nummer bei einem Datenleck mit dem Profil verknüpft wird.",
    ueblicher_weg="Die Nummer beim Anmelden angeben und alle Standard-Einstellungen lassen.",
    kniff="In jedem sozialen Netz und Messenger drei Schalter prüfen: Wer sieht die Nummer, wer findet mich über die Nummer, werden meine Kontakte hochgeladen. Alles auf die kleinste Gruppe stellen und hochgeladene Kontakte löschen.",
    schritte=[
        "Privatsphäre-Einstellungen öffnen: „Wer kann dich über deine Telefonnummer finden?“ auf „Nur ich“ oder die kleinste Gruppe.",
        "Telefonnummer im Profil auf „Nur ich“ stellen oder ganz entfernen, wenn sie nicht nötig ist.",
        "Kontakte-Synchronisierung ausschalten und bereits hochgeladene Kontakte löschen.",
        "Bei einem großen Netzwerk gibt es ein Formular, mit dem auch Nicht-Mitglieder ihre Nummer aus fremden hochgeladenen Adressbüchern löschen und sperren lassen."
    ],
    warum="2021 wurden laut Verbraucherzentrale Daten von über 500 Millionen Nutzern eines großen sozialen Netzwerks veröffentlicht – mit Telefonnummern, Namen und Wohnorten. Die Suche über die Nummer war standardmäßig eingeschaltet. Wer die Nummer nicht verknüpft, taucht in solchen Listen nicht mit Profil auf. Ob die eigene Nummer betroffen ist, lässt sich auf Prüfseiten mit der Nummer im Format +49… nachsehen.",
    kosten=dict(ueblich_eur=None, kniff_eur=0, hinweis="Kostenlos."),
    zeit=dict(ueblich_min=None, kniff_min=15),
    grenzen="Menünamen ändern sich häufig. Messenger, die mit der Nummer arbeiten, brauchen sie weiterhin – dort hilft eine Zweitnummer (siehe „Zweitnummer als eSIM“). Was einmal geleakt ist, lässt sich nicht zurückholen.",
    gefahr="keine",
    quellen=[
        dict(titel="Verbraucherzentrale: Datenlecks bei Facebook – so prüfen Sie, ob Sie betroffen sind", url="https://www.verbraucherzentrale.de/wissen/digitale-welt/datenschutz/datenlecks-bei-facebook-so-pruefen-sie-ob-sie-betroffen-sind-25013"),
        dict(titel="mobiFlip: Rufnummer für zwei soziale Netze löschen und blockieren", url="https://www.mobiflip.de/shortnews/so-loeschst-und-blockierst-du-deine-rufnummer-fuer-facebook-und-instagram/"),
        dict(titel="Stiftung Warentest: Daten wider Willen gespeichert?", url="https://www.test.de/Facebook-und-Instagram-Hat-Meta-Ihre-Daten-wider-Willen-gespeichert-6287542-0/")
    ],
    beste_wahl=True
))

K.append(k(
    id="h22", unterthema="sozial",
    titel="Sicherheitscode per App statt SMS",
    ziel="Konten mit zweitem Faktor schützen, ohne dafür überall die Handynummer zu hinterlegen.",
    ueblicher_weg="Für jedes Konto „Code per SMS“ einschalten und damit die Nummer bei jedem Dienst abgeben.",
    kniff="Wo angeboten, eine Authentifizierungs-App oder einen Passkey als zweiten Faktor wählen. Die Handynummer wird dann nicht gebraucht und kann oft wieder entfernt werden.",
    schritte=[
        "In den Sicherheits-Einstellungen des Kontos „Zwei-Faktor“ öffnen.",
        "„Authentifizierungs-App“ oder „Passkey“ wählen; im iPhone kann das der eingebaute Passwort-Manager übernehmen.",
        "Wiederherstellungs-Codes ausdrucken und sicher aufbewahren.",
        "Danach prüfen, ob sich die Telefonnummer aus dem Konto löschen lässt."
    ],
    warum="Ein großes soziales Netzwerk hat für die Sicherheit hinterlegte Telefonnummern auch für Werbung genutzt. Codes aus einer App entstehen auf dem eigenen Gerät; die Nummer muss gar nicht erst herausgegeben werden. Außerdem können Betrüger SMS-Codes abfangen, wenn sie beim Mobilfunkanbieter eine Ersatz-SIM erschleichen.",
    kosten=dict(ueblich_eur=None, kniff_eur=0, hinweis="Kostenlos; viele Authentifizierungs-Apps sind gratis, Passkeys sind im System enthalten."),
    zeit=dict(ueblich_min=None, kniff_min=10),
    grenzen="Manche Dienste (z. B. Banken) verlangen trotzdem eine Nummer. Geht das Handy verloren, braucht man die Wiederherstellungs-Codes – ohne sie kann man sich aussperren.",
    gefahr="vorsicht",
    sicherheitshinweis="Wiederherstellungs-Codes nie als Foto in einer Cloud ohne Schutz ablegen und niemandem am Telefon nennen.",
    quellen=[
        dict(titel="Macwelt: Netzwerk nutzte Zwei-Faktor-Telefonnummern für Werbung", url="https://www.macwelt.de/article/973360/facebook-missbraucht-2fa-telefonnummer-fuer-werbung.html"),
        dict(titel="Verbraucherzentrale: Zwei-Faktor-Authentisierung – so schützen Sie Ihre Accounts", url="https://www.verbraucherzentrale.de/wissen/digitale-welt/datenschutz/zweifaktorauthentisierung-so-schuetzen-sie-ihre-accounts-85173"),
        dict(titel="Stiftung Warentest: Authentifizierungs-Apps im Test", url="https://www.test.de/zwei-faktor-authentifizierungs-app-test-6160887-0/")
    ],
    beleg_hinweis="Der Teil zu Ersatz-SIM-Betrug stammt aus allgemeinem Wissen. Laut Verbraucherzentrale sind SMS-Codes nicht mehr die sicherste Variante."
))

K.append(k(
    id="h23", unterthema="mythen", mythos=True,
    titel="Mythos: Prepaid-Guthaben verfällt",
    ziel="Wissen, ob Geld auf einer alten Prepaid-Karte verloren ist.",
    ueblicher_weg="Glauben, dass Guthaben nach einem Jahr oder mit der Abschaltung der Karte weg ist.",
    kniff="Guthaben nicht abschreiben: Bei einer abgeschalteten oder gekündigten Karte die Auszahlung verlangen (siehe „Restguthaben zurückholen“).",
    schritte=[
        "Letzten Guthabenstand aus App, SMS oder Kundenbereich heraussuchen.",
        "Mit der Briefvorlage der Verbraucherzentrale die Auszahlung verlangen.",
        "Frist im Blick behalten: drei Jahre zum Jahresende."
    ],
    warum="Der Bundesgerichtshof hat Klauseln, nach denen Prepaid-Guthaben verfällt, schon 2011 für unwirksam erklärt (III ZR 157/10). Was tatsächlich ablaufen kann, ist die Aktiv-Frist der Karte – dann endet der Vertrag, das Geld gehört aber weiter dem Kunden.",
    was_stimmt="Falsch ist: „Unverbrauchtes Guthaben ist irgendwann weg.“ Richtig ist: Verfallklauseln sind unwirksam, und nach Vertragsende muss selbst eingezahltes Guthaben ohne Gebühr erstattet werden. Nur der Anspruch verjährt nach drei Jahren.",
    kosten=dict(ueblich_eur=None, kniff_eur=None, hinweis="Erstattet wird der tatsächliche Restbetrag."),
    zeit=dict(ueblich_min=None, kniff_min=10),
    grenzen="Bonus- und Startguthaben sind rechtlich nicht eindeutig geklärt.",
    gefahr="keine",
    quellen=[
        dict(titel="Verbraucherzentrale: Prepaid-Restguthaben nach Vertragsende auszahlen lassen", url="https://www.verbraucherzentrale.de/wissen/digitale-welt/mobilfunk-und-festnetz/prepaidrestguthaben-nach-vertragsende-auszahlen-lassen-so-gehts-23828"),
        dict(titel="teltarif: Prepaid-Guthaben auszahlen lassen", url="https://www.teltarif.de/prepaid/guthaben/auszahlen.html")
    ],
    beste_wahl=True
))

K.append(k(
    id="h24", unterthema="mythen", mythos=True,
    titel="Mythos: Nummer mitnehmen kostet",
    ziel="Ohne Angst vor Gebühren zu einem günstigeren Anbieter wechseln.",
    ueblicher_weg="Beim teuren Vertrag bleiben, weil man die Nummer nicht verlieren und keine Wechselgebühr zahlen will.",
    kniff="Wechseln und die Nummer mitnehmen – das kostet nichts. Verlangt ein Anbieter trotzdem Geld, die Bundesnetzagentur einschalten.",
    schritte=[
        "Beim neuen Anbieter die Mitnahme beantragen.",
        "Taucht auf der Schlussrechnung des alten Anbieters eine Portierungsgebühr auf: widersprechen und auf § 59 TKG verweisen.",
        "Hilft das nicht: Beschwerde bei der Bundesnetzagentur."
    ],
    warum="Bis 2020 waren rund 30 € üblich, dann deckelte die Bundesnetzagentur auf 6,82 €. Seit dem 1. Dezember 2021 dürfen Endkunden für die Mitnahme gar keine direkten Entgelte mehr berechnet werden.",
    was_stimmt="Falsch ist: „Die Nummer mitzunehmen kostet eine Gebühr.“ Richtig ist: Seit Dezember 2021 ist die Mitnahme für Endkunden kostenlos – egal ob Vertrag oder Prepaid.",
    kosten=dict(ueblich_eur=6.82, kniff_eur=0, hinweis="Früherer Höchstpreis 2020/2021 gegen heute 0 €."),
    zeit=dict(ueblich_min=None, kniff_min=5),
    grenzen="Wechselt man nur intern zu einer anderen Marke desselben Konzerns, waren sich Fachportale nicht ganz einig, ob das immer gratis ist.",
    gefahr="keine",
    quellen=[
        dict(titel="Gesetze im Internet: § 59 TKG", url="https://www.gesetze-im-internet.de/tkg_2021/__59.html"),
        dict(titel="Bundesnetzagentur: Entgelte für die Rufnummernmitnahme (2020)", url="https://www.bundesnetzagentur.de/SharedDocs/Pressemitteilungen/DE/2020/20200420_Portierungsentgelte.html"),
        dict(titel="teltarif: Interne Portierung und Marken-Wechsel", url="https://www.teltarif.de/mobilfunk/portierung-intern.html")
    ]
))

K.append(k(
    id="h25", unterthema="mythen", mythos=True,
    titel="Mythos: Gratis-SIM mit Gratis-Daten gegen Werbung",
    ziel="Nicht nach einem Angebot suchen, das es so nicht mehr gibt.",
    ueblicher_weg="Nach der werbefinanzierten SIM mit kostenlosem Datenvolumen suchen, die früher überall empfohlen wurde.",
    kniff="Statt Gratis-Daten eine kostenlose SIM ohne Grundgebühr nehmen (für Erreichbarkeit) und Daten nur dann buchen, wenn man sie braucht – oder WLAN nutzen.",
    schritte=[
        "Für reine Erreichbarkeit: Prepaid ohne Grundgebühr (siehe „Nummer parken ohne Grundgebühr“).",
        "Für Daten: kleinstes passendes Paket oder ein Monats-Abo (siehe „Ohne Grundgebühr nur für Wenignutzer“).",
        "Aktuelle Liste kostenloser SIM-Angebote bei einem Fachportal nachsehen, statt alten Tipps zu folgen."
    ],
    warum="Der bekannteste Anbieter dieser Art im o2-Netz hat Neubestellungen am 27. Januar 2025 eingestellt; seit dem 11. Februar 2025 lassen sich auch bestellte Karten nicht mehr aktivieren. Viele alte Ratgeber-Seiten empfehlen ihn noch.",
    was_stimmt="Falsch ist: „Es gibt noch dauerhaft Gratis-Datenvolumen gegen ein paar Werbe-SMS.“ Richtig ist: Dieses bekannte Modell wurde 2025 eingestellt. Kostenlose SIM-Karten ohne Grundgebühr gibt es weiterhin, Daten kosten dort aber pro Megabyte.",
    kosten=dict(ueblich_eur=None, kniff_eur=0, hinweis="Kostenlose SIM ohne Grundgebühr; bezahlt wird nur die Nutzung."),
    zeit=dict(ueblich_min=None, kniff_min=5),
    grenzen="Gelegentlich gibt es befristete Test- oder Aktionskarten mit Gratis-Daten – sie laufen aber nach kurzer Zeit aus.",
    gefahr="keine",
    quellen=[
        dict(titel="tariffuxx: Gratis-SIM mit 200 MB – zum 27.1.2025 beendet", url="https://www.tariffuxx.de/handytarife/netzclub"),
        dict(titel="handyhase: Erfahrungen und Ende des werbefinanzierten Tarifs", url="https://www.handyhase.de/magazin/netzclub-erfahrungen/"),
        dict(titel="teltarif: Kostenlose SIM-Karten und eSIMs 2026", url="https://www.teltarif.de/mobilfunk/kostenlose-sim-karte.html")
    ]
))

K.append(k(
    id="h26", unterthema="mythen", mythos=True,
    titel="Mythos: Prepaid kann nie ins Minus",
    ziel="Wissen, ob man mit einer Prepaid-Karte wirklich nie mehr zahlt als eingezahlt.",
    ueblicher_weg="Kindern oder Älteren eine Prepaid-Karte geben und sich auf „mehr als das Guthaben geht nicht“ verlassen.",
    kniff="Prepaid ist ein guter Schutz, aber kein absoluter: Zusätzlich Drittanbietersperre einrichten, Auslandsdaten abschalten und auf „echtes“ Prepaid achten.",
    schritte=[
        "In der Preisliste prüfen, ob der Tarif wirklich nur vom Guthaben abbucht.",
        "Drittanbietersperre einrichten (siehe „Sperre gegen Abo-Fallen“).",
        "Bei Reisen außerhalb der EU mobile Daten ausschalten."
    ],
    warum="Landgerichte haben 2013 Klauseln gekippt, nach denen Prepaid-Kunden ein Minus nachzahlen müssen, weil ein Minus dem Wesen von Prepaid widerspricht. Der Bundesgerichtshof hat 2014 (III ZR 33/14) aber entschieden, dass Kunden unter Umständen doch ins Minus rutschen und nachzahlen müssen – laut einem Kanzlei-Bericht vor allem, wenn Leistungen technisch nicht sofort vom Guthaben abgebucht werden können, etwa verspätet gemeldete Auslandsverbindungen. Verbraucherschützer warnen außerdem vor „unechten“ Prepaid-Tarifen, die nachträglich abrechnen.",
    was_stimmt="Falsch ist: „Mit Prepaid kann ich nie mehr zahlen als mein Guthaben.“ Richtig ist: Meist stimmt das, aber nicht immer – bei verzögert abgerechneten Leistungen oder Tarifen mit nachträglicher Abrechnung kann ein Minus entstehen.",
    kosten=dict(ueblich_eur=None, kniff_eur=None, hinweis="Kein fester Betrag; das Risiko betrifft vor allem Auslands- und Sonderdienste."),
    zeit=dict(ueblich_min=None, kniff_min=5),
    grenzen="Die Rechtslage ist nicht ganz einheitlich; im Streitfall die Verbraucherzentrale fragen.",
    gefahr="vorsicht",
    quellen=[
        dict(titel="Verbraucherzentrale Urteilsdatenbank: Prepaid-Kunden können unter Umständen ins Minus rutschen (BGH 2014)", url="https://www.verbraucherzentrale.de/urteilsdatenbank/digitale-welt/bei-prepaidmobilfunkvertraegen-koennen-kunden-unter-umstaenden-ins-minus-rutschen-und-zu-nachzahlungen-verpflichtet-sein-14041"),
        dict(titel="teltarif: Landgericht – Minus auf Prepaid-Konto muss nicht bezahlt werden (2013)", url="https://www.teltarif.de/arch/2013/kw10/s50253.html"),
        dict(titel="netzwelt: Vorsicht vor unechten Prepaid-Tarifen", url="https://www.netzwelt.de/news/244518-vorsicht-unechten-prepaid-tarifen-so-verhindert-viel-zahlt.html"),
        dict(titel="Ferner Alsdorf: BGH – Prepaid-Verträge dürfen ins Minus rutschen", url="https://www.ferner-alsdorf.de/bgh-prepaid-vertraege-duerfen-ins-minus-rutschen/")
    ],
    beleg_hinweis="Die Begründung des BGH-Urteils stammt aus einem Kanzlei-Bericht; das Urteil selbst wurde nicht gelesen."
))

K.append(k(
    id="h27", unterthema="sicherheit",
    titel="Lockanrufe zurückrufen",
    ziel="Bei einem verpassten Anruf von einer unbekannten Auslandsnummer nicht in eine teure Falle tappen.",
    ueblicher_weg="Das Handy klingelt einmal kurz, eine fremde Nummer mit Ländervorwahl erscheint – und man ruft neugierig zurück.",
    kniff="Finger weg – solche „Ping-Anrufe“ sollen nur zum Rückruf auf eine teure Nummer verleiten. Nicht zurückrufen, Nummer blockieren und bei der Bundesnetzagentur melden.",
    schritte=[],
    warum="Der Anruf wird absichtlich nach einem Klingeln beendet. Beim Rückruf landet man bei einer Nummer, deren hohe Minutenpreise zum Teil an die Betrüger fließen. Die Bundesnetzagentur erhält dazu regelmäßig Beschwerden, auch zu Satelliten-Vorwahlen wie +88. Für bestimmte Länder hat sie eine kostenlose Preisansage angeordnet (befristet bis 1. März 2027): Wer währenddessen auflegt, zahlt nichts.",
    kosten=dict(ueblich_eur=None, kniff_eur=0, hinweis="Ein Rückruf kann je nach Zielnummer mehrere Euro pro Minute kosten; bereits gezahltes Geld bekommt man nur schwer zurück."),
    zeit=dict(ueblich_min=None, kniff_min=None),
    grenzen="Nicht jede Auslandsnummer ist Betrug – wer Bekannte im Ausland hat, speichert deren Nummern als Kontakt.",
    gefahr="finger_weg",
    sicherheitshinweis="Statt Rückruf: Nummer blockieren, in der Maßnahmenliste der Bundesnetzagentur nachsehen und dort melden. Auf der Rechnung auffällige Posten sofort beim Anbieter beanstanden.",
    quellen=[
        dict(titel="Bundesnetzagentur: Ping-Anrufe", url="https://www.bundesnetzagentur.de/PingAnruf.html"),
        dict(titel="Verbraucherzentrale: Anruf in Abwesenheit – wann Sie nicht zurückrufen sollten", url="https://www.verbraucherzentrale.de/wissen/digitale-welt/mobilfunk-und-festnetz/anruf-in-abwesenheit-nicht-zurueckrufen-18689"),
        dict(titel="TECHBOOK: Anrufe von +88 – nicht zurückrufen", url="https://www.techbook.de/easylife/anrufe-bundesnetzagentur-rueckrufen-0088")
    ]
))

K.append(k(
    id="h28", unterthema="sicherheit",
    titel="Fertig freigeschaltete Karte von Fremden",
    ziel="Eine Handynummer haben, die nicht auf den eigenen Namen läuft.",
    ueblicher_weg="Kleinanzeigen und Online-Marktplätze bieten bereits registrierte Prepaid-Karten an, „ohne Ausweis“.",
    kniff="Finger weg – solche Karten laufen auf eine andere Person, umgehen die gesetzliche Identitätsprüfung und können jederzeit gesperrt werden. Für Privatsphäre reichen legale Wege: eigene Zweitnummer, Nummer verbergen, Alias-Adressen.",
    schritte=[],
    warum="Seit 1. Juli 2017 müssen Anbieter bei Prepaid-Karten Name, Anschrift und Geburtsdatum prüfen (heute § 172 TKG). Wer eine fremd registrierte Karte nutzt, hat keinerlei Rechte daran: Der eingetragene Inhaber oder der Anbieter kann sie sperren, die Nummer mitnehmen kann nur der Inhaber, Restguthaben gehört ihm. Zudem ist unklar, mit wessen Ausweis die Karte registriert wurde – im schlimmsten Fall mit gestohlenen Daten.",
    kosten=dict(ueblich_eur=None, kniff_eur=None, hinweis="Kein Spar-Vorteil: Eine eigene Karte gibt es in Aktionen schon für 1,99–2,99 € mit Startguthaben."),
    zeit=dict(ueblich_min=None, kniff_min=None),
    grenzen="Privatsphäre gegenüber Firmen und Fremden ist legal erreichbar; Anonymität gegenüber Behörden sieht das Gesetz bei Mobilfunk nicht vor.",
    gefahr="finger_weg",
    sicherheitshinweis="Keine fremden Karten kaufen und die eigene Karte nie für andere registrieren oder weitergeben. Legale Alternativen: „Zweitnummer als eSIM“, „Zweitnummer per App“, „Eigene Nummer beim Anrufen verbergen“.",
    quellen=[
        dict(titel="Gesetze im Internet: § 172 TKG – Daten für Auskunftsersuchen", url="https://www.gesetze-im-internet.de/tkg_2021/__172.html"),
        dict(titel="Bundesnetzagentur: Identverfahren für Prepaid-Mobilfunkdienste", url="https://www.bundesnetzagentur.de/tkg-identverfahren.html"),
        dict(titel="GIGA: Prepaid-Karte ohne Ausweis – geht das noch?", url="https://www.giga.de/ratgeber/specials/prepaid-karte-ohne-ausweis-anonym-kaufen-geht-das-noch/")
    ],
    beleg_hinweis="Folgen für den Nutzer aus allgemeinem Wissen abgeleitet; eine Strafbarkeit wird bewusst nicht behauptet."
))

json.dump(K, open(os.path.join(H, "teil3.json"), "w"), ensure_ascii=False, indent=1)
print("teil3:", len(K))
