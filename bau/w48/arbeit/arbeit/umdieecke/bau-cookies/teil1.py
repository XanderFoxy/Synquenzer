# Baustein 1: ck01-ck09 (regeln, schnell, automatisch)
import json, os

def Q(t, u):
    return {"titel": t, "url": u}

K = []

K.append({
 "id": "ck01", "unterthema": "regeln",
 "titel": "Ablehnen muss so leicht sein wie Annehmen",
 "ziel": "Wissen, wann ein Cookie-Banner gegen die Regeln verstößt – und dann nicht nachgeben.",
 "ueblicher_weg": "Auf den großen bunten Knopf tippen, weil „Ablehnen“ nirgends zu sehen ist.",
 "kniff": "Steht auf der ersten Ansicht „Alle akzeptieren“, muss dort auch ein gleich gut sichtbares „Alle ablehnen“ stehen. Fehlt es, ist das Banner nach mehreren deutschen Urteilen unzulässig – dann über „Einstellungen“ alles abwählen, speichern und das Banner der Verbraucherzentrale melden.",
 "schritte": [
  "Auf der ersten Ansicht nach „Ablehnen“, „Alle ablehnen“ oder „Nur notwendige“ suchen.",
  "Fehlt so ein Knopf: auf „Einstellungen“ oder „Anpassen“ tippen, alle Schalter außer „notwendig“ ausschalten und „Auswahl speichern“ wählen.",
  "Bildschirmfoto vom Banner machen.",
  "Das Banner über das Beschwerde-Formular der Verbraucherzentrale melden (dauert zwei Minuten)."
 ],
 "warum": "Für Cookies und ähnliche Speicher auf dem Gerät gilt in Deutschland § 25 TDDDG (bis Mai 2024 hieß das Gesetz TTDSG): Alles, was nicht unbedingt nötig ist, braucht eine Einwilligung nach den Regeln der DSGVO – freiwillig, informiert, eindeutig. Gerichte prüfen deshalb, ob Nein-Sagen genauso leicht ist wie Ja-Sagen. Das Oberlandesgericht Köln hat 2024 ein Banner gekippt, bei dem man erst auf der zweiten Ebene ablehnen konnte. Das Verwaltungsgericht Hannover hat 2025 entschieden: Gibt es auf der ersten Ebene „Alle akzeptieren“, muss dort auch „Alles ablehnen“ angeboten werden. Schon 2022 hatte das Landgericht München I ein Banner beanstandet, bei dem „Alle ablehnen“ nur blass in einer Ecke stand.",
 "kosten": {"ueblich_eur": None, "kniff_eur": 0, "hinweis": "Kostet nichts. Ersparnis: weniger Werbeprofil und Datenweitergabe."},
 "zeit": {"ueblich_min": None, "kniff_min": 1},
 "kaufen": [],
 "grenzen": "Die Urteile betreffen einzelne Seiten; einige sind laut den Berichten nicht rechtskräftig. Seiten aus dem Ausland halten sich oft nicht daran. Wer beanstandet, kann nicht selbst Geld verlangen – Abmahnen und Klagen können Verbraucherverbände und Aufsichtsbehörden.",
 "gefahr": "keine", "sicherheitshinweis": None, "mythos": False, "bild": None,
 "quellen": [
  Q("Gesetz: § 25 TDDDG (Einwilligung für Cookies)", "https://www.gesetze-im-internet.de/ttdsg/__25.html"),
  Q("Verbraucherzentrale NRW: OLG Köln, rechtswidriges Cookie-Banner (6 U 80/23)", "https://www.verbraucherzentrale.nrw/urteile/olg-koeln-rechtswidriges-cookiebanner-auf-wetteronlinede-91476"),
  Q("IHK Hannover: VG Hannover – „Alles ablehnen“-Schaltfläche ist Pflicht", "https://www.ihk.de/hannover/hauptnavigation/recht/aktuell3/-alles-ablehnen-schaltflaeche-ist-pflicht-6562568"),
  Q("vzbv: Tracking-Cookies auf focus.de waren rechtswidrig (LG München I)", "https://www.vzbv.de/urteile/einsatz-von-tracking-cookies-auf-focusde-war-rechtswidrig"),
  Q("Verbraucherzentrale: Manipulative Cookie-Banner erkennen und melden", "https://www.verbraucherzentrale.de/manipulative-cookie-banner")
 ],
 "beleg": "geprüft",
 "beleg_hinweis": "Urteilsinhalte aus Verbands- und Kanzleimeldungen, nicht aus dem Volltext; VG Hannover: Urteil vom 19.03.2025, Az. 10 A 5385/22; OLG Köln: 19.01.2024, Az. 6 U 80/23; LG München I: 29.11.2022, Az. 33 O 14776/19.",
 "beste_wahl": True
})

K.append({
 "id": "ck02", "unterthema": "regeln",
 "titel": "Ja zurücknehmen",
 "ziel": "Eine früher gegebene Zustimmung wieder loswerden, ohne die Seite zu meiden.",
 "ueblicher_weg": "Denken, einmal „Akzeptieren“ getippt gilt für immer.",
 "kniff": "Eine Einwilligung darf man jederzeit widerrufen – und das muss so einfach sein wie das Zustimmen. Fast jede Seite hat dafür unten im Seitenfuß einen Link wie „Cookie-Einstellungen“ oder „Datenschutz-Einstellungen“, manchmal ein kleines schwebendes Symbol am Rand.",
 "schritte": [
  "Auf der Seite ganz nach unten scrollen.",
  "Auf „Cookie-Einstellungen“, „Privatsphäre“ oder „Datenschutz-Einstellungen“ tippen (oder auf das kleine Symbol am Rand).",
  "„Alle ablehnen“ wählen oder alle Schalter außer „notwendig“ ausschalten, dann speichern.",
  "Zur Sicherheit die gespeicherten Daten dieser Seite löschen: iPhone – Einstellungen > (Apps >) Safari > Erweitert > Website-Daten > Seite suchen > löschen."
 ],
 "warum": "Die DSGVO sagt in Art. 7 Abs. 3 ausdrücklich: Der Widerruf einer Einwilligung muss so einfach sein wie ihre Erteilung. Ein Banner, das mit einem Tipp „Ja“ einsammelt, darf das „Nein“ danach nicht hinter Formularen verstecken. Bis zum Widerruf Gesammeltes bleibt zwar rechtmäßig, ab dann darf aber nicht weiter getrackt werden. Das Löschen der Website-Daten entfernt zusätzlich die schon gesetzten Kennungen.",
 "kosten": {"ueblich_eur": None, "kniff_eur": 0, "hinweis": "Kostet nichts."},
 "zeit": {"ueblich_min": None, "kniff_min": 2},
 "kaufen": [],
 "grenzen": "Nach dem Löschen der Website-Daten ist man auf dieser Seite abgemeldet und das Banner erscheint neu. Was schon an Werbepartner weitergegeben wurde, holt der Widerruf nicht zurück – dafür gibt es das Auskunfts- und Löschrecht nach der DSGVO.",
 "gefahr": "keine", "sicherheitshinweis": None, "mythos": False, "bild": None,
 "quellen": [
  Q("DSGVO Art. 7 – Bedingungen für die Einwilligung (Widerruf so einfach wie Erteilung)", "https://dsgvo-gesetz.de/art-7-dsgvo/"),
  Q("Verbraucherzentrale: Nervensäge Cookie-Banner – was Sie beachten sollten", "https://www.verbraucherzentrale.de/wissen/digitale-welt/onlinedienste/nervensaege-cookiebanner-was-sie-beachten-sollten-64926")
 ],
 "beleg": "geprüft",
 "beleg_hinweis": "Menüpfad in Safari aus allgemeinem Wissen; Bezeichnung kann je nach iOS-Version leicht abweichen.",
 "beste_wahl": False
})

K.append({
 "id": "ck03", "unterthema": "schnell",
 "titel": "Die Nein-Wörter kennen",
 "ziel": "In zwei Sekunden den richtigen Knopf finden, egal wie das Banner aussieht.",
 "ueblicher_weg": "Jedes Banner lesen – oder genervt auf das Erstbeste tippen.",
 "kniff": "Nicht nach „Ablehnen“ allein suchen. Gleichbedeutend sind: „Alle ablehnen“, „Nur notwendige“, „Nur erforderliche“, „Nicht einwilligen“, „Ohne Zustimmung fortfahren“, „Weiter ohne Einwilligung“. Oft ist es kein Knopf, sondern ein grauer Link – oben rechts, unten links oder als Textzeile im Banner.",
 "schritte": [
  "Augen zuerst auf die Ränder und die kleinste Schrift im Banner richten, nicht auf den bunten Knopf.",
  "Eines der Nein-Wörter suchen und antippen.",
  "Gibt es keins: „Einstellungen“ öffnen, dort steht es fast immer („Alle ablehnen“ oder Schalter aus + „Auswahl speichern“)."
 ],
 "warum": "Banner sind so gestaltet, dass der Zustimmen-Knopf auffällt: große Fläche, kräftige Farbe, mittig. Die Ablehnung steht oft gleichwertig im Text, nur unauffälliger. Die Verbraucherzentralen nennen „nur erforderliche“ und „nur notwendige“ ausdrücklich als Ablehnen-Variante. Wer die Wörter kennt, sieht sie sofort – auch in ungewohnter Gestaltung.",
 "kosten": {"ueblich_eur": None, "kniff_eur": 0, "hinweis": "Kostet nichts."},
 "zeit": {"ueblich_min": None, "kniff_min": 1},
 "kaufen": [],
 "grenzen": "„Speichern“ oder „Auswahl bestätigen“ ist nur dann ein Nein, wenn vorher alle Schalter wirklich aus sind – oft sind Statistik oder Marketing schon vorangekreuzt.",
 "gefahr": "keine", "sicherheitshinweis": None, "mythos": False, "bild": None,
 "quellen": [
  Q("Verbraucherzentrale: Nervensäge Cookie-Banner", "https://www.verbraucherzentrale.de/wissen/digitale-welt/onlinedienste/nervensaege-cookiebanner-was-sie-beachten-sollten-64926"),
  Q("Verbraucherzentrale: Manipulative Cookie-Banner erkennen", "https://www.verbraucherzentrale.de/manipulative-cookie-banner")
 ],
 "beleg": "geprüft",
 "beleg_hinweis": "Wortliste teils aus eigener Beobachtung üblicher Banner zusammengestellt.",
 "beste_wahl": True
})

K.append({
 "id": "ck04", "unterthema": "schnell",
 "titel": "Die Tricks im Banner erkennen",
 "ziel": "Nicht aus Versehen zustimmen, weil das Banner einen in die Irre führt.",
 "ueblicher_weg": "Schnell irgendwo tippen, damit das Fenster verschwindet.",
 "kniff": "Vier Muster kommen immer wieder: (1) Ja ist ein bunter Knopf, Nein ein blasser Link. (2) Unter „Einstellungen“ sind Statistik und Marketing schon eingeschaltet, „Speichern“ heißt dann Ja. (3) Ein Knopf heißt „Akzeptieren und schließen“ oder trägt ein X. (4) Nein gibt es erst nach mehreren Klicks. Wer die Muster kennt, tippt bewusst.",
 "schritte": [
  "Vor dem Tippen kurz prüfen: Welcher Knopf ist das Nein? (Siehe Nein-Wörter.)",
  "In den Einstellungen jeden Schalter ansehen – vorangekreuzte Kategorien selbst ausschalten.",
  "Bei einem X oder „Schließen“ das kleine Wort daneben lesen.",
  "Nicht wegklicken, solange man nicht weiß, was der Knopf tut."
 ],
 "warum": "Solche Gestaltungen nennt man „Dark Patterns“. Die Verbraucherzentralen warnen ausdrücklich davor, Banner zu schnell wegzuklicken, weil man dabei ungewollt zustimmen kann; vorangekreuzte Kästchen und irreführende Beschriftungen wie „Speichern“ statt „Ablehnen“ zählen zu den typischen Tricks. Das OLG Köln hat 2024 einen Knopf „Akzeptieren & Schließen X“ als unzulässig bewertet. Bei einer Untersuchung von 949 Seiten fanden die Verbraucherzentralen 2021 jedes zehnte Banner klar rechtswidrig.",
 "kosten": {"ueblich_eur": None, "kniff_eur": 0, "hinweis": "Kostet nichts."},
 "zeit": {"ueblich_min": None, "kniff_min": 1},
 "kaufen": [],
 "grenzen": "Neue Tricks kommen dazu; die vier Muster decken die häufigsten ab, nicht alle.",
 "gefahr": "keine", "sicherheitshinweis": None, "mythos": False, "bild": None,
 "quellen": [
  Q("Verbraucherzentrale: Manipulative Cookie-Banner erkennen", "https://www.verbraucherzentrale.de/manipulative-cookie-banner"),
  Q("vzbv: Jedes zehnte Cookie-Banner ist klar rechtswidrig (2021)", "https://www.vzbv.de/pressemitteilungen/jedes-zehnte-cookie-banner-ist-klar-rechtswidrig"),
  Q("ra-plutte: OLG Köln – Buttons im Cookie-Banner müssen gleichwertig sein", "https://www.ra-plutte.de/olg-koeln-cookie-banner-buttons-muessen-gleichwertig-sein")
 ],
 "beleg": "geprüft",
 "beste_wahl": False
})

K.append({
 "id": "ck05", "unterthema": "schnell",
 "titel": "Auch den zweiten Reiter ausschalten",
 "ziel": "Bei Bannern mit hunderten „Partnern“ wirklich alles ablehnen.",
 "ueblicher_weg": "In den Einstellungen die Zustimmung abwählen, speichern – und glauben, damit sei alles aus.",
 "kniff": "Viele große Banner haben zwei Reiter: „Einwilligung“ und „Berechtigtes Interesse“. Im zweiten sind die Schalter oft an, selbst wenn man im ersten alles abgelehnt hat. Dort auf „Allen widersprechen“ tippen (oder die Schalter einzeln ausschalten) und erst dann speichern.",
 "schritte": [
  "Im Banner „Einstellungen“, „Optionen verwalten“ oder „Partner“ öffnen.",
  "Den Reiter oder Abschnitt „Berechtigtes Interesse“ suchen.",
  "„Allen widersprechen“ oder „Alle ablehnen“ antippen.",
  "Erst dann „Auswahl speichern“ oder „Bestätigen“."
 ],
 "warum": "Werbe-Banner mit langen Partnerlisten unterscheiden zwischen Einwilligung und „berechtigtem Interesse“. Für das zweite fragen die Anbieter nicht um Erlaubnis, sondern verarbeiten, bis man widerspricht – daher die voreingestellten Schalter. Im Verfahren gegen den Betreiber von focus.de ging es laut Klage genau darum, dass trotz Ablehnen auf der ersten Ebene vieles über das berechtigte Interesse weiterlief. Der Widerspruch ist nach der DSGVO jederzeit möglich.",
 "kosten": {"ueblich_eur": None, "kniff_eur": 0, "hinweis": "Kostet nichts."},
 "zeit": {"ueblich_min": None, "kniff_min": 1},
 "kaufen": [],
 "grenzen": "Nicht jedes Banner hat diesen Reiter. Manche Banner setzen die Schalter beim nächsten Besuch zurück – dann hilft eine automatische Erweiterung (siehe „Automatisch ablehnen“).",
 "gefahr": "keine", "sicherheitshinweis": None, "mythos": False, "bild": None,
 "quellen": [
  Q("vzbv: Tracking-Cookies auf focus.de waren rechtswidrig", "https://www.vzbv.de/urteile/einsatz-von-tracking-cookies-auf-focusde-war-rechtswidrig"),
  Q("IT-Recht Kanzlei: LG München – Ablehnungsmöglichkeit erst auf zweiter Ebene", "https://www.it-recht-kanzlei.de/lg-muenchen-cookie-banner-ablehnungsmoeglichkeit-auf-zweiter-ebene.html"),
  Q("Stiftung Warentest: Cookie-Banner im Test – zwei Klicks für mehr Privatsphäre", "https://www.test.de/Cookie-Banner-Zwei-Klicks-fuer-mehr-Privatshpaere-5675311-0")
 ],
 "beleg": "geprüft",
 "beleg_hinweis": "Aufbau der Banner (zwei Reiter) aus eigener Beobachtung und Nutzerberichten; die Aussage zum focus.de-Verfahren beruht auf der Klage-Darstellung, nicht auf den Urteilsgründen.",
 "beste_wahl": False
})

K.append({
 "id": "ck06", "unterthema": "automatisch",
 "titel": "Am Handy: Banner automatisch beantworten",
 "ziel": "Auf dem iPhone in Safari Cookie-Banner gar nicht mehr selbst wegtippen müssen.",
 "ueblicher_weg": "Auf jeder neuen Seite das Banner von Hand beantworten.",
 "kniff": "Eine kostenlose Safari-Erweiterung installieren, die Banner selbst ausfüllt – und zwar mit der sparsamsten Wahl. Ein seriöses Beispiel ist „Consent-O-Matic“ von der Universität Aarhus (Dänemark): Sie klickt auf bekannten Bannern „ablehnen“ bzw. schaltet die Kategorien ab.",
 "schritte": [
  "Die Erweiterung im App Store laden (ab iOS 15) und einmal öffnen.",
  "Einstellungen > (Apps >) Safari > Erweiterungen > die Erweiterung einschalten und „Alle Websites“ erlauben.",
  "In der App nachsehen, dass alle Kategorien außer den notwendigen ausgeschaltet sind.",
  "Eine Seite mit Banner testen: Das Banner sollte kurz aufblitzen und verschwinden."
 ],
 "warum": "Die Erweiterung kennt den Aufbau der verbreiteten Banner-Systeme und klickt dort genau die Schalter, die ein Mensch klicken würde – nur schneller. Weil sie wirklich ablehnt (statt nur auszublenden), merkt sich die Seite die Ablehnung. Sie stammt aus einem Forschungsprojekt einer Universität und ist kostenlos; das spricht gegen versteckte Geschäftsinteressen.",
 "kosten": {"ueblich_eur": None, "kniff_eur": 0, "hinweis": "Kostenlos im App Store."},
 "zeit": {"ueblich_min": None, "kniff_min": 5},
 "kaufen": [],
 "grenzen": "Funktioniert nur bei Bannern, die sie kennt; auf manchen Seiten bleibt das Banner stehen. Nutzer berichten unterschiedlich gute Erfahrungen. Erweiterungen wirken nicht in den eingebauten Browsern anderer Apps.",
 "gefahr": "keine",
 "sicherheitshinweis": "Eine Erweiterung mit Zugriff auf „Alle Websites“ kann Seiten lesen und ändern. Nur Erweiterungen von bekannten, seriösen Herausgebern so freischalten.",
 "mythos": False, "bild": None,
 "quellen": [
  Q("App Store: Consent-O-Matic (Aarhus University)", "https://apps.apple.com/app/consent-o-matic/id1606897889"),
  Q("iphone-ticker: Uni-Projekt verwaltet Cookie-Banner in Safari", "https://www.iphone-ticker.de/consent-o-matic-fuer-safari-uni-projekt-verwaltet-cookie-banner-210881/")
 ],
 "beleg": "geprüft",
 "beleg_hinweis": "Wirksamkeit je nach Seite unterschiedlich (Nutzerberichte); Einstellungen-Pfad aus allgemeinem Wissen.",
 "beste_wahl": True
})

K.append({
 "id": "ck07", "unterthema": "automatisch",
 "titel": "Ein Browser, der Banner selbst erledigt",
 "ziel": "Ohne Erweiterung einrichten zu müssen weniger Banner sehen – auf dem Handy und am Rechner.",
 "ueblicher_weg": "Den vorinstallierten Browser nehmen und jedes Banner selbst beantworten.",
 "kniff": "Einige Browser haben einen Banner-Schutz schon eingebaut. Beispiele: Der DuckDuckGo-Browser hat die Option „Cookie-Pop-ups verwalten“ – er wählt die privateste Einstellung und blendet das Banner aus. Brave blockiert Cookie-Hinweise standardmäßig über seine Schutzschilde. Beide gibt es für iPhone und Rechner kostenlos.",
 "schritte": [
  "Einen solchen Browser kostenlos laden.",
  "In den Einstellungen prüfen, dass der Banner-Schutz an ist (z. B. „Cookie-Pop-ups verwalten“ bzw. „Cookie-Hinweise blockieren“).",
  "Auf dem iPhone optional: Einstellungen > (Apps >) Standard-Browser-App ändern.",
  "Klappt eine Seite nicht (Warenkorb, Login): für diese Seite den Schutz kurz ausschalten."
 ],
 "warum": "Der Browser erkennt Banner beim Laden der Seite und beantwortet sie oder versteckt sie, bevor man sie sieht. DuckDuckGo beschreibt, dass dabei die privateste verfügbare Option gewählt wird. Brave versteckt Banner über eine Filterliste und erkennt neue Banner mit einem eigenen Verfahren auf seinen Servern.",
 "kosten": {"ueblich_eur": None, "kniff_eur": 0, "hinweis": "Die Browser sind kostenlos."},
 "zeit": {"ueblich_min": None, "kniff_min": 5},
 "kaufen": [],
 "grenzen": "Nicht jedes Banner wird erkannt, besonders auf weniger bekannten Seiten. Ausblenden ist nicht dasselbe wie Ablehnen (siehe Mythen). Wer Lesezeichen, Passwörter und Verlauf im gewohnten Browser hat, muss sie umziehen oder zwei Browser nutzen.",
 "gefahr": "keine", "sicherheitshinweis": None, "mythos": False, "bild": None,
 "quellen": [
  Q("DuckDuckGo-Hilfe: Web-Tracking-Schutz inkl. Cookie-Pop-up-Schutz", "https://duckduckgo.com/duckduckgo-help-pages/privacy/web-tracking-protections"),
  Q("iphone-ticker: DuckDuckGo blendet auf dem iPhone Cookie-Banner aus", "https://www.iphone-ticker.de/duckduckgo-blendet-auf-dem-iphone-cookie-banner-aus-207207/"),
  Q("Brave: Blockieren von Cookie-Zustimmungsbannern", "https://brave.com/de/privacy-updates/21-blocking-cookie-notices/"),
  Q("heise: Brave blockiert Cookie-Banner – und alles funktioniert noch", "https://heise.de/-10364304")
 ],
 "beleg": "geprüft",
 "beste_wahl": False
})

K.append({
 "id": "ck08", "unterthema": "automatisch",
 "titel": "Am Rechner: Inhaltsblocker mit Cookie-Liste",
 "ziel": "Am Laptop oder PC Banner und Tracker in einem Schritt loswerden.",
 "ueblicher_weg": "Für jede Seite das Banner von Hand beantworten.",
 "kniff": "Einen bewährten Inhaltsblocker (z. B. uBlock Origin) installieren und in seinen Filterlisten unter „Belästigungen“ die Liste für Cookie-Hinweise einschalten. Für Firefox gibt es von der Verbraucherzentrale Bayern den „Nervenschoner“, der auf demselben Blocker aufbaut und Banner von vornherein ausblendet.",
 "schritte": [
  "Inhaltsblocker aus dem offiziellen Erweiterungs-Shop des Browsers installieren.",
  "Im Dashboard der Erweiterung die Filterlisten öffnen.",
  "Unter „Belästigungen“ die Liste für Cookie-Hinweise anhaken und anwenden.",
  "Für Kauf-Seiten mit Cashback den Blocker gezielt ausschalten (siehe „Wann Zustimmen sinnvoll ist“)."
 ],
 "warum": "Ein Inhaltsblocker lädt Tracker und Werbung gar nicht erst. Die Cookie-Liste versteckt zusätzlich die Banner. Unbeantwortet heißt: keine Einwilligung – eine rechtstreue Seite darf dann nur notwendige Cookies setzen, und die meisten Tracker sind ohnehin geblockt. Mozilla hat den früher in Firefox eingebauten Banner-Blocker eingestellt und empfiehlt genau diesen Weg als Ersatz.",
 "kosten": {"ueblich_eur": None, "kniff_eur": 0, "hinweis": "Kostenlos."},
 "zeit": {"ueblich_min": None, "kniff_min": 5},
 "kaufen": [],
 "grenzen": "Der Nervenschoner läuft laut Verbraucherzentrale nur in Firefox am Rechner, nicht auf dem Handy; er klickt nicht „Ablehnen“, sondern blendet aus. Für Safari auf dem iPhone gibt es seit 2025 eine Lite-Fassung des Blockers (ab iOS 18); ob sie Cookie-Hinweise ausblendet, war nicht sicher zu belegen. Manche Seiten sperren das Scrollen, wenn das Banner fehlt.",
 "gefahr": "keine", "sicherheitshinweis": None, "mythos": False, "bild": None,
 "quellen": [
  Q("Mozilla-Hilfe: Cookie-Banner in Firefox blockieren (Hinweis auf Ersatz)", "https://support.mozilla.org/kb/cookie-banner-reduction"),
  Q("Verbraucherzentrale: Browser-Plugin „Nervenschoner“", "https://www.verbraucherzentrale.de/nervenschoner"),
  Q("Firefox-Add-ons: Nervenschoner (Verbraucherzentrale Bayern)", "https://addons.mozilla.org/de/firefox/addon/nervenschoner"),
  Q("heise: uBlock Origin als Lite-Version erstmals für Safari", "https://heise.de/-10511422")
 ],
 "beleg": "geprüft",
 "beleg_hinweis": "Name der Filterliste je nach Version leicht unterschiedlich.",
 "beste_wahl": False
})

K.append({
 "id": "ck09", "unterthema": "automatisch",
 "titel": "Das Nicht-weitergeben-Signal einschalten",
 "ziel": "Jeder Seite automatisch mitteilen, dass man keine Weitergabe der eigenen Daten möchte.",
 "ueblicher_weg": "Nichts einstellen – der Browser schweigt.",
 "kniff": "In Firefox unter Einstellungen > Datenschutz & Sicherheit den Haken bei „Websites anweisen, meine Daten nicht zu verkaufen oder weiterzugeben“ setzen. Das sendet bei jedem Aufruf ein Datenschutz-Signal (Global Privacy Control). Einige Browser wie Brave und DuckDuckGo senden es von sich aus.",
 "schritte": [
  "Firefox: Einstellungen > Datenschutz & Sicherheit öffnen.",
  "Den Haken bei „Websites anweisen, meine Daten nicht zu verkaufen oder weiterzugeben“ setzen.",
  "Bei anderen Browsern in den Datenschutz-Einstellungen nach „Global Privacy Control“ schauen."
 ],
 "warum": "Das Signal ist ein maschinenlesbares Nein. Das Landgericht Berlin hat 2023 auf eine Klage des vzbv entschieden, dass ein solches automatisches Browser-Signal (damals „Do Not Track“) ein wirksamer Widerspruch nach der DSGVO sein kann – ein Netzwerk durfte nicht behaupten, es ignorieren zu dürfen. Firefox hat das alte „Do Not Track“-Häkchen 2025 entfernt und setzt seither auf das neuere Signal.",
 "kosten": {"ueblich_eur": None, "kniff_eur": 0, "hinweis": "Kostet nichts."},
 "zeit": {"ueblich_min": None, "kniff_min": 1},
 "kaufen": [],
 "grenzen": "Ehrlich: Viele Seiten beachten das Signal (noch) nicht, und wie weit sie es in Deutschland müssen, ist nicht abschließend geklärt; das Berliner Urteil war laut vzbv nicht rechtskräftig. Safari auf dem iPhone bietet nach unserem Wissen keinen solchen Schalter. Das Signal ersetzt das Ablehnen im Banner nicht.",
 "gefahr": "keine", "sicherheitshinweis": None, "mythos": False, "bild": None,
 "quellen": [
  Q("vzbv: Gericht untersagt Datenschutzverstöße von LinkedIn (LG Berlin, 16 O 420/19)", "https://www.vzbv.de/urteile/gericht-untersagt-datenschutzverstoesse-von-linkedin"),
  Q("beck-aktuell: LG Berlin – Do-Not-Track-Signal ist wirksamer Widerspruch", "https://www.beck-aktuell.de/heute-im-recht/rechtsprechung/lg-berlin-do-not-track-signal-ist-wirksamer-widerspruch-gegen-nachverfolgung-2023-10-30"),
  Q("Mozilla-Hilfe: Do Not Track (entfernt ab Firefox 135)", "https://support.mozilla.org/kb/how-do-i-turn-do-not-track-feature"),
  Q("t3n: Firefox entfernt Do-Not-Track-Funktion", "https://t3n.de/news/firefox-do-not-track-funktion-entfernt-1662811/")
 ],
 "beleg": "geprüft",
 "beleg_hinweis": "Dass Brave und DuckDuckGo das Signal standardmäßig senden und Safari keinen Schalter hat, stammt aus allgemeinem Wissen, nicht aus eigener Quellenprüfung.",
 "beste_wahl": False
})

out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "teil1.json")
json.dump(K, open(out, "w"), ensure_ascii=False, indent=1)
print("teil1", len(K), [k["id"] for k in K])
