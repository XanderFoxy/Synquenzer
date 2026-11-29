# Baustein 3: ck18-ck27 (abo, app, mythen, sicherheit)
import json, os

def Q(t, u):
    return {"titel": t, "url": u}

K = []

K.append({
 "id": "ck18", "unterthema": "abo",
 "titel": "Probeabo: Erinnerung sofort stellen",
 "ziel": "Gratis-Testzeiten nutzen, ohne danach ungewollt zu zahlen.",
 "ueblicher_weg": "Probemonat starten, vergessen – und monatelang zahlen.",
 "kniff": "Gleich beim Abschließen eine Erinnerung zwei Tage vor Ende der Testzeit stellen, mit dem Weg zum Kündigen im Text. Bei Abos über den App Store sieht man das genaue Ende unter Einstellungen > [eigener Name] > Abos. Vorsicht: Kündigt man dort schon während der Testzeit, kann der Zugriff laut Apple sofort enden – darum lieber per Erinnerung kurz vor Schluss kündigen.",
 "schritte": [
  "Beim Abschluss das Enddatum und den späteren Preis notieren (steht im Bestätigungsfenster oder in der Mail).",
  "In „Erinnerungen“ oder im Kalender einen Termin zwei Tage vorher anlegen, z. B. „Probeabo X kündigen – Einstellungen > Name > Abos“.",
  "Am Erinnerungstag entscheiden: behalten oder kündigen.",
  "Nach dem Kündigen das Bildschirmfoto der Bestätigung aufheben."
 ],
 "warum": "Probeabos sind so gebaut, dass sie automatisch in ein bezahltes Abo übergehen – das Geschäftsmodell rechnet mit dem Vergessen. Eine Erinnerung mit genauem Weg macht aus der Falle eine echte Probe. Gut zu wissen: Neue Verträge dürfen sich seit 1. März 2022 nach der Mindestlaufzeit nicht mehr automatisch um ein ganzes Jahr verlängern; danach sind sie mit höchstens einem Monat Frist kündbar.",
 "kosten": {"ueblich_eur": None, "kniff_eur": 0, "hinweis": "Ersparnis = die Monatsbeiträge, die man sonst aus Vergesslichkeit zahlt."},
 "zeit": {"ueblich_min": None, "kniff_min": 2},
 "kaufen": [],
 "grenzen": "Testzeiten gibt es meist nur einmal je Konto. Manche Probeabos verlangen eine Zahlungsart vorab. Ob die Testzeit nach dem Kündigen weiterläuft, hängt vom Anbieter ab – im Kündigungsfenster steht es meist dabei.",
 "gefahr": "keine", "sicherheitshinweis": None, "mythos": False, "bild": None,
 "quellen": [
  Q("Apple Support: Ein Abonnement bei Apple kündigen", "https://support.apple.com/de-de/118428"),
  Q("Bundesregierung: Faire Verbraucherverträge (Laufzeit und Verlängerung)", "https://www.bundesregierung.de/breg-de/themen/buerokratieabbau/faire-verbrauchervertraege-1829172"),
  Q("schieb.de: Abonnements bei iOS beenden", "https://www.schieb.de/779185/abonnements-bei-ios-beenden"),
  Q("Apple Community: Testphase endet beim Kündigen sofort (Erfahrungsbericht)", "https://communities.apple.com/de/thread/256178319")
 ],
 "beleg": "geprüft",
 "beleg_hinweis": "Dass der Zugriff beim Kündigen in der Testzeit sofort enden kann, aus Nutzerberichten und dem Apple-Hinweis, den wir nicht im Wortlaut abrufen konnten.",
 "beste_wahl": True
})

K.append({
 "id": "ck19", "unterthema": "abo",
 "titel": "Kein Kündigungsknopf? Dann sofort raus",
 "ziel": "Ein Online-Abo beenden, wenn der Anbieter das Kündigen erschwert.",
 "ueblicher_weg": "Ewig nach einem Kündigungsweg suchen, sich von „Pause statt Kündigung“-Angeboten umstimmen lassen und weiterzahlen.",
 "kniff": "Wer Verträge online abschließen lässt, muss einen Kündigungsknopf anbieten, der direkt zur Kündigung führt – ohne Halte-Angebote dazwischen. Fehlt der Knopf oder ist er falsch umgesetzt, darf man den Vertrag jederzeit ohne Frist kündigen (per Mail oder Brief, mit Hinweis auf § 312k Abs. 6 BGB).",
 "schritte": [
  "Auf der Anbieter-Seite nach „Verträge hier kündigen“ suchen (oft im Seitenfuß).",
  "Gibt es keinen, oder kommen statt der Kündigung erst Rabatt-, Pause- oder Wechselangebote: Bildschirmfotos machen.",
  "Per Mail kündigen: „Ich kündige meinen Vertrag [Kundennummer] fristlos nach § 312k Abs. 6 BGB, da keine gesetzeskonforme Kündigungsschaltfläche bereitsteht.“",
  "Eingangsbestätigung verlangen und aufheben; bei Streit die Verbraucherzentrale fragen."
 ],
 "warum": "§ 312k BGB schreibt seit 1. Juli 2022 den Kündigungsknopf vor. Absatz 6 regelt die Folge, wenn er fehlt oder nicht richtig funktioniert: Der Verbraucher kann jederzeit ohne Frist kündigen. Der Bundesgerichtshof hat 2025 entschieden, dass der Knopf unmittelbar erreichbar sein muss und auch bei Abos mit Einmalzahlung Pflicht ist. Im Juli 2026 stellte er auf Klage des vzbv klar: Auf der Bestätigungsseite dürfen keine Halte-Angebote oder Alternativen wie eine Vertragspause stehen.",
 "kosten": {"ueblich_eur": None, "kniff_eur": 0, "hinweis": "Ersparnis = die restliche Laufzeit, die man sonst noch zahlen müsste."},
 "zeit": {"ueblich_min": 30, "kniff_min": 5},
 "kaufen": [],
 "grenzen": "Gilt für Verträge, die man auf einer Website oder in einer App abschließen kann. Ob vor dem Knopf ein Login verlangt werden darf, ist laut Berichten höchstrichterlich offen. Für Telefon- und Internetverträge gelten zusätzlich Regeln aus dem Telekommunikationsgesetz.",
 "gefahr": "keine", "sicherheitshinweis": None, "mythos": False, "bild": None,
 "quellen": [
  Q("Verbraucherzentrale: Kündigungsbutton nicht gefunden? So muss die Online-Kündigung aussehen", "https://www.verbraucherzentrale.de/kuendigungsbutton"),
  Q("Gesetz: § 312k BGB (Kündigung über Schaltfläche)", "https://www.gesetze-im-internet.de/bgb/__312k.html"),
  Q("vzbv: BGH – Kündigungsbutton auch bei Laufzeitverträgen mit Einmalzahlung (I ZR 161/24)", "https://www.vzbv.de/urteile/bundesgerichtshof-kuendigungsbutton-ist-auch-bei-laufzeitvertraegen-mit-einmalzahlung"),
  Q("beck-aktuell: BGH – Bestätigungsseite muss ablenkungsfrei bleiben (I ZR 200/25)", "https://www.beck-aktuell.de/heute-im-recht/rechtsprechung/bgh-IZR200/25-kuendigung-online-button-fitx-2026-07-16"),
  Q("vzbv: Kündigen ohne Tricks", "https://www.vzbv.de/urteile/kuendigen-ohne-tricks")
 ],
 "beleg": "geprüft",
 "beleg_hinweis": "BGH-Urteile vom 22.05.2025 (I ZR 161/24) und 16.07.2026 (I ZR 200/25) nach Verbands- und Fachmeldungen, nicht im Volltext gelesen.",
 "beste_wahl": False
})

K.append({
 "id": "ck20", "unterthema": "abo",
 "titel": "Abofallen übers Handy sperren",
 "ziel": "Verhindern, dass ein Fehl-Tipp auf Werbung ein Abo über die Handyrechnung abschließt.",
 "ueblicher_weg": "Nichts tun und sich über „Dienste Dritter“ auf der Mobilfunkrechnung wundern.",
 "kniff": "Beim Mobilfunkanbieter kostenlos eine Drittanbietersperre einrichten lassen. Danach können fremde Firmen nichts mehr über die Handyrechnung abbuchen. Eine kurze formlose Nachricht mit der Rufnummer reicht; die Verbraucherzentrale hat dafür einen Musterbrief.",
 "schritte": [
  "Im Kundenkonto oder in der App des Mobilfunkanbieters nach „Drittanbietersperre“ suchen und einschalten.",
  "Oder formlos schreiben: „Bitte richten Sie für meine Rufnummer [Nummer] eine vollständige Drittanbietersperre ein.“",
  "Bestätigung abwarten und aufheben.",
  "Auch für die Handys von Kindern einrichten."
 ],
 "warum": "Bei der Abrechnung über die Handyrechnung erkennt der Dienst die Rufnummer im Hintergrund, und die Zahlung läuft direkt über den Mobilfunkanbieter. Laut Verbraucherzentrale wurden Nutzer schon von normalen Internetseiten auf fremde Seiten umgeleitet und landeten in Abos mit bis zu 9,99 € pro Woche. Die Sperre kappt genau diesen Zahlungsweg; Mobilfunkanbieter müssen sie kostenlos anbieten.",
 "kosten": {"ueblich_eur": 9.99, "kniff_eur": 0, "hinweis": "Pro Woche: so teuer waren laut Verbraucherzentrale manche ungewollten Handy-Abos. Die Sperre selbst ist kostenlos; je nach Weg können einmalige Kosten entstehen, und das spätere Aufheben kann etwas kosten."},
 "zeit": {"ueblich_min": None, "kniff_min": 5},
 "kaufen": [],
 "grenzen": "Die Sperre betrifft nur Abbuchungen über die Handyrechnung, nicht Kreditkarte, Lastschrift oder Rechnung. Dienste des eigenen Mobilfunkanbieters selbst können weiter berechnet werden. Wer Fahrkarten oder Spenden per Handyrechnung zahlt, braucht eventuell eine Teilsperre.",
 "gefahr": "keine", "sicherheitshinweis": None, "mythos": False, "bild": None,
 "quellen": [
  Q("Verbraucherzentrale: Drittanbietersperre – Schutz vor ungewollten Abos", "https://www.verbraucherzentrale.de/wissen/digitale-welt/mobilfunk-und-festnetz/drittanbietersperre-schutz-vor-ungewollten-abos-12613"),
  Q("Verbraucherzentrale: Musterbrief Drittanbietersperre", "https://www.verbraucherzentrale.de/musterbriefe/digitale-welt/ungewollte-abos/drittanbietersperre-40730"),
  Q("Finanztip: Drittanbietersperre einrichten", "https://www.finanztip.de/drittanbietersperre/")
 ],
 "beleg": "geprüft",
 "beleg_hinweis": "Teilsperre (z. B. für Fahrkarten) aus allgemeinem Wissen; nicht jeder Anbieter bietet sie an.",
 "beste_wahl": False
})

K.append({
 "id": "ck21", "unterthema": "app",
 "titel": "Tracking-Anfragen von Apps ganz abschalten",
 "ziel": "Apps auf dem iPhone daran hindern, einen über andere Apps und Websites hinweg zu verfolgen – ohne ständige Nachfragen.",
 "ueblicher_weg": "Bei jeder neuen App das Fenster „Darf … dich tracken?“ beantworten und manchmal aus Versehen „Erlauben“ tippen.",
 "kniff": "Einmal den Hauptschalter ausschalten: Einstellungen > Datenschutz & Sicherheit > Tracking > „Apps erlauben, Tracking anzufordern“ aus. Dann fragen Apps nicht mehr, und jede Anfrage gilt automatisch als abgelehnt.",
 "schritte": [
  "Einstellungen > Datenschutz & Sicherheit > Tracking öffnen.",
  "„Apps erlauben, Tracking anzufordern“ ausschalten.",
  "Unten in der Liste prüfen, dass keine App mehr eingeschaltet ist.",
  "Zusätzlich unter Datenschutz & Sicherheit > Apple-Werbung „Personalisierte Werbung“ ausschalten."
 ],
 "warum": "Apps müssen auf dem iPhone fragen, bevor sie einen über Apps und Websites anderer Firmen hinweg verfolgen dürfen. Mit dem ausgeschalteten Hauptschalter wird jede künftige Anfrage abgelehnt, ohne dass ein Fenster erscheint. Das spart Tipps und verhindert versehentliches Erlauben.",
 "kosten": {"ueblich_eur": None, "kniff_eur": 0, "hinweis": "Kostet nichts."},
 "zeit": {"ueblich_min": None, "kniff_min": 1},
 "kaufen": [],
 "grenzen": "Ehrlich: Der Schutz ist begrenzt. Stiftung Warentest fand, dass Apps trotzdem Daten senden können; Daten, die eine App für sich selbst sammelt, sind nicht erfasst. Der Schalter für personalisierte Apple-Werbung steht je nach iOS-Version an anderer Stelle.",
 "gefahr": "keine", "sicherheitshinweis": None, "mythos": False, "bild": None,
 "quellen": [
  Q("Apple Support: Wenn eine App fragt, ob sie deine Aktivitäten tracken darf", "https://support.apple.com/de-de/102420"),
  Q("Stiftung Warentest: iPhone-Tracking – was der Schutz bringt", "https://www.test.de/iphone-tracking-datenschutz-att-5778429-0/"),
  Q("Apfelpatient: App-Berechtigungen auf dem iPhone prüfen und einschränken", "https://www.apfelpatient.de/tipps-tricks/app-berechtigungen-iphone-pruefen-einschraenken")
 ],
 "beleg": "geprüft",
 "beleg_hinweis": "Pfad zu „Personalisierte Werbung“ aus allgemeinem Wissen.",
 "beste_wahl": True
})

K.append({
 "id": "ck22", "unterthema": "app",
 "titel": "Nur so viel Zugriff wie nötig",
 "ziel": "Apps nur die Rechte geben, die sie für ihre Aufgabe brauchen.",
 "ueblicher_weg": "Jede Frage nach Standort, Fotos oder Kontakten mit „Erlauben“ beantworten.",
 "kniff": "Für jede Berechtigung die kleinste passende Stufe wählen: Standort nur „Beim Verwenden der App“ oder „Einmal“, „Genauer Standort“ aus, wo die Stadt reicht (Wetter, Nachrichten). Fotos nur „Ausgewählte“ bzw. „Eingeschränkter Zugriff“ statt alle. Einmal im Vierteljahr die Liste durchsehen.",
 "schritte": [
  "Einstellungen > Datenschutz & Sicherheit > Ortungsdienste: jede App durchgehen, „Immer“ nur lassen, wo es wirklich nötig ist (z. B. Navigation, Familien-Ortung).",
  "Bei Wetter-, Shopping- und Nachrichten-Apps „Genauer Standort“ ausschalten.",
  "Unter Fotos, Kontakte, Mikrofon, Kamera, Bluetooth und Lokales Netzwerk Apps ohne erkennbaren Grund ausschalten.",
  "App danach kurz testen – fehlt etwas, fragt sie meist von selbst erneut."
 ],
 "warum": "Das BSI rät: Berechtigungen müssen zur Funktion der App passen, und nach Updates sollte man erneut prüfen, weil Updates Rechte erweitern können. Standortdaten sind besonders aussagekräftig (Wohnort, Arbeitsplatz, Arztbesuche); über Apps gesammelte Standortdaten wurden in der Vergangenheit auch weiterverkauft. Ohne „Genauer Standort“ erhält die App nur eine ungefähre Position.",
 "kosten": {"ueblich_eur": None, "kniff_eur": 0, "hinweis": "Kostet nichts."},
 "zeit": {"ueblich_min": None, "kniff_min": 10},
 "kaufen": [],
 "grenzen": "Manche Funktionen gehen ohne Rechte nicht (z. B. Navigation ohne genauen Standort). Die Bezeichnungen der Foto- und Kontakt-Stufen unterscheiden sich je nach iOS-Version.",
 "gefahr": "keine", "sicherheitshinweis": None, "mythos": False, "bild": None,
 "quellen": [
  Q("BSI: Tipps zu App-Berechtigungen auf dem Smartphone", "https://www.bsi.bund.de/dok/6684714"),
  Q("Verbraucherzentrale: Apps und Datenschutz – so schützen Sie Ihre Daten", "https://www.verbraucherzentrale.de/node/6431"),
  Q("Sir Apfelot: Genauer Standort – welche Apps Zugriff haben und wie man ihn abschaltet", "https://www.sir-apfelot.de/genauer-standort-welche-iphone-apps-haben-zugriff-und-wie-schaltet-man-ihn-ab-47334/"),
  Q("iphone-ticker: Verkauf von Standortdaten in der Kritik", "https://www.iphone-ticker.de/verkauf-von-standortdaten-wetter-online-und-focus-online-in-der-kritik-249203")
 ],
 "beleg": "geprüft",
 "beleg_hinweis": "Foto- und Kontakt-Stufen („Ausgewählte“, „Eingeschränkter Zugriff“) aus allgemeinem Wissen; Vierteljahres-Rhythmus ist eine Faustregel.",
 "beste_wahl": False
})

K.append({
 "id": "ck23", "unterthema": "mythen",
 "titel": "Mythos: Ohne Ja geht die Seite nicht",
 "ziel": "Ohne Zustimmung einkaufen, lesen und sich anmelden.",
 "ueblicher_weg": "Zustimmen, weil man glaubt, sonst funktionieren Warenkorb oder Login nicht.",
 "kniff": "Ruhig ablehnen. Alles, was für den gewünschten Dienst unbedingt nötig ist – Warenkorb, Login, Spracheinstellung, die Speicherung der Ablehnung selbst – darf die Seite ohne Einwilligung speichern. Zustimmung braucht es nur für Werbung, Profile und Reichweitenmessung.",
 "schritte": [
  "Im Banner ablehnen.",
  "Ganz normal weitersurfen, in den Warenkorb legen, anmelden.",
  "Klappt etwas wirklich nicht: erst Blocker für diese Seite prüfen, nicht gleich zustimmen."
 ],
 "warum": "§ 25 Abs. 2 TDDDG nimmt Speichern und Auslesen aus, wenn es unbedingt erforderlich ist, damit der Anbieter einen ausdrücklich gewünschten Dienst bereitstellen kann. Dazu zählen technische Grundfunktionen. Außerdem soll eine Einwilligung nach der DSGVO freiwillig sein – einen Dienst von einer unnötigen Einwilligung abhängig zu machen, sieht die DSGVO kritisch (Art. 7 Abs. 4).",
 "was_stimmt": "Falsch ist: „Wenn ich ablehne, funktioniert die Seite nicht.“ Richtig ist: Notwendige Funktionen dürfen ohne Einwilligung laufen. Ausnahmen: Pur-Abo-Seiten bieten nur Zustimmen oder Bezahlen an, und eingebettete Videos oder Karten fremder Anbieter laden oft erst nach Zustimmung.",
 "kosten": {"ueblich_eur": None, "kniff_eur": 0, "hinweis": "Kostet nichts."},
 "zeit": {"ueblich_min": None, "kniff_min": None},
 "kaufen": [],
 "grenzen": "Gesperrte Videos, Karten oder Chat-Fenster lassen sich meist einzeln per Klick freigeben, ohne alles zu erlauben. Für Cashback ist Zustimmen nötig (siehe dort).",
 "gefahr": "keine", "sicherheitshinweis": None, "mythos": True, "bild": None,
 "quellen": [
  Q("Gesetz: § 25 TDDDG (Ausnahme „unbedingt erforderlich“)", "https://www.buzer.de/25_TDDDG.htm"),
  Q("DSGVO Art. 7 – Bedingungen für die Einwilligung (Abs. 4 Freiwilligkeit)", "https://dsgvo-gesetz.de/art-7-dsgvo/"),
  Q("Verbraucherzentrale: Nervensäge Cookie-Banner", "https://www.verbraucherzentrale.de/wissen/digitale-welt/onlinedienste/nervensaege-cookiebanner-was-sie-beachten-sollten-64926")
 ],
 "beleg": "geprüft",
 "beste_wahl": True
})

K.append({
 "id": "ck24", "unterthema": "mythen",
 "titel": "Mythos: Das X lehnt immer ab",
 "ziel": "Ein Banner schließen, ohne aus Versehen zuzustimmen.",
 "ueblicher_weg": "Oben rechts auf das X tippen in dem Glauben, damit sei alles abgelehnt.",
 "kniff": "Vor dem X das Wort daneben lesen. Steht dort „Akzeptieren und schließen“ oder Ähnliches, ist das X ein Ja. Sicherer ist immer der Knopf, auf dem ausdrücklich „Ablehnen“ oder „Nur notwendige“ steht.",
 "schritte": [
  "Auf das X noch nicht tippen.",
  "Text am X und ringsum lesen.",
  "Im Zweifel den ausdrücklichen Ablehnen-Knopf nehmen."
 ],
 "warum": "Bei einer großen Wetterseite war genau so ein Knopf „Akzeptieren & Schließen X“ beschriftet. Das OLG Köln hat 2024 auch diese Gestaltung als Verstoß gegen Transparenz und Freiwilligkeit der Einwilligung gewertet. Ein bloßes Schließen ohne Entscheidung ist zwar keine Einwilligung – aber nur, wenn das X wirklich nur schließt.",
 "was_stimmt": "Falsch ist: „Das X heißt immer Nein.“ Richtig ist: Was das X bedeutet, steht in der Beschriftung. Manche X sind als Zustimmung beschriftet – das ist unzulässig, kommt aber vor.",
 "kosten": {"ueblich_eur": None, "kniff_eur": 0, "hinweis": "Kostet nichts."},
 "zeit": {"ueblich_min": None, "kniff_min": None},
 "kaufen": [],
 "grenzen": "Ohne Beschriftung lässt sich nicht erkennen, wie die Seite ein X wertet. Dann ist der Ablehnen-Knopf der einzige sichere Weg.",
 "gefahr": "keine", "sicherheitshinweis": None, "mythos": True, "bild": None,
 "quellen": [
  Q("Verbraucherzentrale NRW: Cookie-Banner auf wetteronline.de rechtswidrig gestaltet", "https://www.verbraucherzentrale.nrw/pressemitteilungen/cookiebanner-auf-wetteronlinede-rechtswidrig-gestaltet-91845"),
  Q("Verbraucherzentrale NRW: OLG Köln-Urteil (PDF, geschwärzt)", "https://www.verbraucherzentrale.nrw/sites/default/files/2024-01/olg-koln-vom-19.01.2024_6-u-80_23_geschwarzt.pdf")
 ],
 "beleg": "geprüft",
 "beleg_hinweis": "„Schließen ohne Entscheidung ist keine Einwilligung“ folgt aus dem Grundsatz der aktiven Einwilligung (Planet49), nicht aus diesem Urteil.",
 "beste_wahl": False
})

K.append({
 "id": "ck25", "unterthema": "mythen",
 "titel": "Mythos: Banner weg heißt abgelehnt",
 "ziel": "Wissen, was eine Banner-Erweiterung wirklich tut.",
 "ueblicher_weg": "Irgendeine Erweiterung installieren, die Banner verschwinden lässt, und annehmen, damit sei alles abgelehnt.",
 "kniff": "Drei Arten unterscheiden: (1) Ablehner klicken wirklich „Nein“ (z. B. die Erweiterung der Uni Aarhus). (2) Ausblender verstecken das Banner nur – das Banner bleibt unbeantwortet, also gibt es keine Einwilligung. (3) Manche Ausblender stimmen im Zweifel zu, wenn eine Seite sonst nicht funktioniert. Darum in der Beschreibung nachlesen, was die Erweiterung macht.",
 "schritte": [
  "In der Store-Beschreibung nach „ablehnen“, „ausblenden“ oder „akzeptieren“ suchen.",
  "Eine Erweiterung bevorzugen, die ausdrücklich ablehnt.",
  "Stichprobe: auf einer Seite die Cookie-Einstellungen im Seitenfuß öffnen und nachsehen, was gespeichert ist."
 ],
 "warum": "Ein ausgeblendetes Banner bleibt unbeantwortet – eine rechtstreue Seite setzt dann nur notwendige Cookies. Seiten, die sich nicht an die Regeln halten, laden Tracker aber womöglich schon vor der Antwort; dagegen hilft nur ein Inhaltsblocker. Die bekannte Erweiterung „I don't care about cookies“ schreibt in ihrer Beschreibung, dass sie auf Seiten, die nur nach Zustimmung funktionieren, die Zustimmung auch erteilen kann.",
 "was_stimmt": "Falsch ist: „Wenn das Banner weg ist, habe ich abgelehnt.“ Richtig ist: Es kommt auf die Erweiterung an – ablehnen, nur ausblenden oder im Zweifel zustimmen.",
 "kosten": {"ueblich_eur": None, "kniff_eur": 0, "hinweis": "Kostet nichts."},
 "zeit": {"ueblich_min": None, "kniff_min": 3},
 "kaufen": [],
 "grenzen": "Wie eine Erweiterung im Einzelfall entscheidet, lässt sich von außen nicht immer erkennen; Beschreibungen ändern sich mit Updates.",
 "gefahr": "keine", "sicherheitshinweis": None, "mythos": True, "bild": None,
 "quellen": [
  Q("Chrome Web Store: I don't care about cookies (Beschreibung)", "https://chromewebstore.google.com/detail/fihnjjcciajhdojfnbdddfaoknhalnja"),
  Q("Verbraucherzentrale: Nervenschoner blendet aus und klickt nicht immer „Ablehnen“", "https://www.verbraucherzentrale.de/nervenschoner"),
  Q("App Store: Consent-O-Matic (beantwortet Banner automatisch)", "https://apps.apple.com/app/consent-o-matic/id1606897889")
 ],
 "beleg": "geprüft",
 "beleg_hinweis": "Die Zustimmungs-Ausnahme stammt aus der Store-Beschreibung, nicht aus einer technischen Prüfung.",
 "beste_wahl": False
})

K.append({
 "id": "ck26", "unterthema": "sicherheit",
 "titel": "Bezahlte Kündigungsdienste",
 "ziel": "Einen Vertrag loswerden, ohne extra zu zahlen.",
 "ueblicher_weg": "„Vertrag kündigen“ in die Suchmaschine tippen, auf die erste Anzeige klicken und für ein Online-Formular bezahlen.",
 "kniff": "Finger weg von Seiten, die fürs Kündigen Geld verlangen. Kündigen ist selbst kostenlos: über den Kündigungsknopf des Anbieters, per Mail oder mit einem kostenlosen Musterbrief der Verbraucherzentrale.",
 "schritte": [],
 "warum": "Zwischen-Portale tauchen in Suchergebnissen oft als Anzeige ganz oben auf und sehen wie offizielle Formulare aus. Die Verbraucherzentrale Niedersachsen nannte einen Dienst, der 29,95 € für eine Kündigung verlangte, und rät, Kündigungen selbst zu erledigen; manche dieser Angebote sind sogar selbst Abofallen. Das Europäische Verbraucherzentrum warnt allgemein vor teuren Zwischenportalen für einfache Online-Anträge.",
 "kosten": {"ueblich_eur": 29.95, "kniff_eur": 0, "hinweis": "Pro Kündigung: Beispielpreis eines bezahlten Dienstes laut Verbraucherzentrale Niedersachsen; selbst kündigen kostet nichts."},
 "zeit": {"ueblich_min": None, "kniff_min": None},
 "kaufen": [],
 "grenzen": "Seriöse kostenlose Kündigungshilfen gibt es auch – entscheidend ist, dass man nichts zahlt und kein Abo abschließt.",
 "gefahr": "finger_weg",
 "sicherheitshinweis": "Anzeigen in Suchergebnissen sind mit „Anzeige“ oder „Gesponsert“ markiert – sie überspringen. Nie für ein Formular zahlen, das der Anbieter selbst kostenlos anbietet.",
 "sichere_alternative": "Kündigungsknopf auf der Anbieter-Seite („Verträge hier kündigen“), formlose Mail mit Kundennummer oder kostenloser Musterbrief der Verbraucherzentrale.",
 "mythos": False, "bild": None,
 "quellen": [
  Q("Verbraucherzentrale Niedersachsen: Kündigung selbst in die Hand nehmen, statt teure Dienste beauftragen", "https://www.verbraucherzentrale-niedersachsen.de/node/126595"),
  Q("Verbraucherzentrale Niedersachsen: Unnötiger, kostenpflichtiger Kündigungs-Service", "https://www.verbraucherzentrale-niedersachsen.de/themen/kaufen-reklamieren/produkte-kaufen/unsubbycom-unnoetiger-kostenpflichtiger-online-service"),
  Q("Europäisches Verbraucherzentrum: Warnung vor Zwischenportalen", "https://www.evz.de/aktuelles/presse-archiv/zwischenportale/")
 ],
 "beleg": "geprüft",
 "beste_wahl": False
})

K.append({
 "id": "ck27", "unterthema": "sicherheit",
 "titel": "Banner-Blocker aus unbekannter Quelle",
 "ziel": "Cookie-Banner automatisch loswerden, ohne sich dabei einen Datensammler einzufangen.",
 "ueblicher_weg": "Die erstbeste Erweiterung „Cookie-Banner weg!“ installieren und ihr Zugriff auf alle Websites geben.",
 "kniff": "Finger weg von Erweiterungen unbekannter Herkunft, die Zugriff auf alle Websites wollen. Nur Erweiterungen von bekannten Herausgebern mit nachvollziehbarer Herkunft nehmen – etwa aus Universitäten, von Verbraucherschützern oder seit Jahren bewährten offenen Projekten.",
 "schritte": [],
 "warum": "Eine Erweiterung mit Zugriff auf alle Websites kann Seiteninhalte lesen und verändern – also auch Eingaben in Formularen sehen. Safari warnt beim Freischalten genau davor. Beliebte Erweiterungen wechseln außerdem manchmal den Besitzer, und mit einem Update kann sich ändern, was sie tun. Ausgerechnet ein Werkzeug gegen Tracking wird so zum Risiko.",
 "kosten": {"ueblich_eur": None, "kniff_eur": None, "hinweis": "Kein Geldwert – es geht um den Schutz von Passwörtern und Daten."},
 "zeit": {"ueblich_min": None, "kniff_min": None},
 "kaufen": [],
 "grenzen": "Auch seriöse Erweiterungen brauchen weitreichende Rechte, sonst können sie nicht arbeiten. Entscheidend ist, wem man sie gibt.",
 "gefahr": "finger_weg",
 "sicherheitshinweis": "Vor dem Installieren prüfen: Herausgeber, Zahl der Bewertungen, letzte Aktualisierung, Datenschutzangaben im Store. Nicht mehr genutzte Erweiterungen löschen.",
 "sichere_alternative": "Erweiterung der Universität Aarhus (iPhone und Rechner), der Nervenschoner der Verbraucherzentrale Bayern (Firefox) oder ein Browser mit eingebautem Banner-Schutz.",
 "mythos": False, "bild": None,
 "quellen": [
  Q("BSI: Tipps zu App-Berechtigungen (nur plausible Rechte vergeben)", "https://www.bsi.bund.de/dok/6684714"),
  Q("App Store: Consent-O-Matic (Aarhus University)", "https://apps.apple.com/app/consent-o-matic/id1606897889"),
  Q("Verbraucherzentrale: Browser-Plugin „Nervenschoner“", "https://www.verbraucherzentrale.de/nervenschoner")
 ],
 "beleg": "aus_wissen",
 "beleg_hinweis": "Risiko von Vollzugriff und Besitzerwechseln aus allgemeinem Fachwissen; die Quellen belegen die genannten sicheren Alternativen.",
 "beste_wahl": False
})

out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "teil3.json")
json.dump(K, open(out, "w"), ensure_ascii=False, indent=1)
print("teil3", len(K), [k["id"] for k in K])
