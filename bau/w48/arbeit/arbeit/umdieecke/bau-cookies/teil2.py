# Baustein 2: ck10-ck17 (zustimmen, bestellen)
import json, os

def Q(t, u):
    return {"titel": t, "url": u}

K = []

K.append({
 "id": "ck10", "unterthema": "zustimmen",
 "titel": "Cashback: erst zustimmen, dann kaufen",
 "ziel": "Bei einem Cashback-Portal das versprochene Geld wirklich gutgeschrieben bekommen.",
 "ueblicher_weg": "Über das Portal zum Shop springen, dort wie immer „Nur notwendige“ tippen und den Werbeblocker anlassen – und sich wundern, dass kein Cashback ankommt.",
 "kniff": "Hier ist Zustimmen ausnahmsweise richtig. Cashback-Portale (z. B. Shoop, TopCashback) werden vom Shop über ein Partnerprogramm bezahlt – und das erkennt den Kauf nur über ein Marketing- bzw. Partner-Cookie. Also: über das Portal zum Shop, im Shop-Banner zustimmen, Werbeblocker für Portal und Shop aus, in einem Rutsch kaufen.",
 "schritte": [
  "Leeren Warenkorb im Shop: alte Artikel vorher entfernen.",
  "Im Cashback-Portal angemeldet sein und den Shop über den Link des Portals öffnen.",
  "Im Cookie-Banner des Portals und des Shops „Alle akzeptieren“ wählen (mindestens Marketing/Partner).",
  "Werbeblocker und Tracking-Schutz-Erweiterungen für Portal und Shop ausschalten, Seite neu laden.",
  "Ohne Umweg über andere Seiten kaufen; keine Gutscheincodes von fremden Gutschein-Seiten eingeben, wenn das Portal sie ausschließt.",
  "Bestellbestätigung und Bestellnummer als Bildschirmfoto sichern – damit kann man eine Nachbuchung beantragen, falls nichts erfasst wird."
 ],
 "warum": "Das Portal bekommt vom Shop eine Provision und gibt einen Teil davon an den Käufer weiter. Wer den Kauf vermittelt hat, erkennt der Shop über ein Cookie, das beim Klick aus dem Portal gesetzt wird. Lehnt man im Banner ab oder blockiert der Werbeblocker das Partner-Skript, fehlt diese Spur, und rechtlich darf der Shop sie ohne Einwilligung gar nicht setzen. Die Hilfeseiten der Portale nennen deshalb ausdrücklich: Cookies akzeptieren und Werbeblocker auf Portal- und Shopseite deaktivieren.",
 "kosten": {"ueblich_eur": None, "kniff_eur": None, "hinweis": "Das Cashback hängt vom Shop ab (oft wenige Prozent). Ohne Zustimmung ist es meist komplett weg."},
 "zeit": {"ueblich_min": None, "kniff_min": 3},
 "kaufen": [],
 "grenzen": "Auch richtig gemacht wird nicht jeder Kauf erfasst; Nutzer berichten von Ausfällen und abgelehnten Gutschriften. Cashback kommt oft erst nach Wochen, und bei Rücksendung entfällt es. Die Zustimmung gilt für den ganzen Shop, also auch für dessen Werbung – daher am besten in einem eigenen Einkaufsprofil (nächster Kniff).",
 "gefahr": "keine",
 "sicherheitshinweis": "Nur das echte Portal nutzen, Adresse selbst eintippen oder die offizielle App nehmen. Cashback ist ein Rabatt auf Ausgaben, kein Grund für einen Kauf.",
 "mythos": False, "bild": None,
 "quellen": [
  Q("GIGA: Shoop-Nachbuchungsanfrage – Cookies bei Shoop und Ziel-Shop akzeptieren, kein Adblocker", "https://www.giga.de/tipp/shoop-nachbuchungsanfrage-so-gehts/"),
  Q("TopCashback-Hilfe (UK): So stellen Sie sicher, dass Sie Ihr Cashback erhalten", "https://www.topcashback.co.uk/help/how-can-i-make-sure-i-receive-my-cashback/"),
  Q("TopCashback-Hilfe (UK): Wie Werbeblocker das Cashback-Tracking beeinflussen", "https://topcashback.co.uk/help/how-do-ad-blockers-affect-cashback-tracking"),
  Q("mydealz: Erfahrungen mit Erfassungsproblemen bei Cashback (2026)", "https://www.mydealz.de/diskussion/shoop-cashback-aktuell-erfassungsprobleme-2823809")
 ],
 "beleg": "geprüft",
 "beleg_hinweis": "Portal-Hinweise teils aus der britischen Hilfe von TopCashback und aus einem Ratgeber zu Shoop; die deutschen Bedingungen der Portale vor dem Kauf prüfen. „Warenkorb leeren“ aus Forenerfahrungen.",
 "beste_wahl": True
})

K.append({
 "id": "ck11", "unterthema": "zustimmen",
 "titel": "Ein eigenes Einkaufsprofil",
 "ziel": "Für Cashback zustimmen, ohne im Alltag überall getrackt zu werden.",
 "ueblicher_weg": "Für jeden Cashback-Kauf den Werbeblocker aus- und danach wieder einschalten – und es oft vergessen.",
 "kniff": "Zwei getrennte Browser-Bereiche nutzen: ein Alltagsprofil mit Blocker und „Alle ablehnen“, und ein Einkaufsprofil ohne Blocker, in dem man für Cashback zustimmt. Auf dem iPhone geht das mit Safari-Profilen (ab iOS 17), am Rechner mit einem zweiten Browserprofil.",
 "schritte": [
  "iPhone: Einstellungen > (Apps >) Safari > Profil hinzufügen, z. B. „Einkaufen“ – mit eigener Farbe.",
  "Im Profil „Einkaufen“ keine Blocker-Erweiterungen einschalten (Erweiterungen sind je Profil wählbar).",
  "Zum Wechseln in Safari auf das Tabs-Symbol tippen, dann auf das Profil-Symbol.",
  "Am Rechner: im Browser ein neues Profil anlegen und dort nur Cashback-Portal und Shops öffnen.",
  "Ab und zu im Einkaufsprofil die Website-Daten löschen – das empfehlen Portale ohnehin vor einer neuen Sitzung."
 ],
 "warum": "Ein Profil hat eigenen Verlauf, eigene Cookies, eigene Erweiterungen und eigene Tab-Gruppen. Die Zustimmungen und Partner-Cookies aus dem Einkaufsprofil gelangen deshalb nicht ins Alltagsprofil. So bekommt man das Cashback, ohne den eigenen Alltag freizugeben – und muss nicht ständig Schalter umlegen.",
 "kosten": {"ueblich_eur": None, "kniff_eur": 0, "hinweis": "Kostet nichts."},
 "zeit": {"ueblich_min": 10, "kniff_min": 1},
 "kaufen": [],
 "grenzen": "Einmalig etwa fünf Minuten Einrichtung (in ueblich_min steht der wiederkehrende Aufwand fürs ständige Umschalten, grob geschätzt). Logins müssen im Einkaufsprofil neu gemacht werden. Bei manchen Shops erfasst das Portal trotzdem nichts. Ob sich der Safari-Schutz „Websiteübergreifendes Tracking verhindern“ je Profil getrennt einstellen lässt, war nicht sicher zu belegen.",
 "gefahr": "keine", "sicherheitshinweis": None, "mythos": False, "bild": None,
 "quellen": [
  Q("Apple: Safari-Profile auf dem iPhone verwenden", "https://support.apple.com/guide/iphone/use-safari-profiles-iphd27a9ff22/17.0/ios"),
  Q("gHacks: Safari-Profile – getrennte Verläufe, Erweiterungen, Cookies", "https://www.ghacks.net/2023/06/26/how-to-create-new-safari-profiles-ios17/"),
  Q("GIGA: Shoop-Nachbuchungsanfrage (Cookies vor dem Einkauf löschen)", "https://www.giga.de/tipp/shoop-nachbuchungsanfrage-so-gehts/")
 ],
 "beleg": "geprüft",
 "beleg_hinweis": "Die Kombination „Einkaufsprofil für Cashback“ ist eine eigene Empfehlung (in Foren ähnlich als „separater Browser nur für Cashback“ beschrieben), keine Angabe der Portale.",
 "beste_wahl": False
})

K.append({
 "id": "ck12", "unterthema": "zustimmen",
 "titel": "Zahlen oder zustimmen?",
 "ziel": "Bei Nachrichtenseiten, die nur „Akzeptieren“ oder „Abo“ anbieten, die passende Wahl treffen.",
 "ueblicher_weg": "Genervt „Akzeptieren“ tippen, weil man nicht zahlen will.",
 "kniff": "Solche „Pur-Abo“-Banner sind in Deutschland grundsätzlich erlaubt. Es gibt drei ehrliche Wege: (1) Zustimmen und später wieder widerrufen, (2) für die Seiten, die man täglich liest, das werbefreie Abo nehmen, (3) die Seite schließen und dieselbe Meldung woanders lesen. Wer nur gelegentlich vorbeischaut, fährt mit (3) oft am besten.",
 "schritte": [
  "Überlegen: Lese ich diese Seite oft? Dann lohnt das Abo eher (Preis mit anderen Abos vergleichen).",
  "Selten: Banner schließen und die Schlagzeile in einer Suchmaschine oder Nachrichten-App bei einem anderen Anbieter suchen.",
  "Doch zugestimmt: über „Datenschutz-Einstellungen“ im Seitenfuß später widerrufen (siehe „Ja zurücknehmen“)."
 ],
 "warum": "Die Datenschutzkonferenz der Aufsichtsbehörden hat 2023 beschlossen: Ein Pur-Abo ist grundsätzlich zulässig, wenn es eine im Wesentlichen gleichwertige Alternative zu einem marktüblichen Preis ist; für die Variante mit Tracking muss die Einwilligung trotzdem alle DSGVO-Regeln erfüllen. Eine Auswertung nennt Preise von meist etwa 2 bis 5 € im Monat. Der Europäische Datenschutzausschuss hat sich 2024 für große Plattformen strenger geäußert.",
 "kosten": {"ueblich_eur": None, "kniff_eur": None, "hinweis": "Pur-Abos kosten laut einer Auswertung meist etwa 2–5 € pro Monat und Seite."},
 "zeit": {"ueblich_min": None, "kniff_min": 1},
 "kaufen": [],
 "grenzen": "Pur-Abos gelten meist nur für eine Seite oder einen Verlag. Die Rechtslage ist nicht in allen Punkten geklärt (zum Beispiel, was „marktüblich“ ist).",
 "gefahr": "keine", "sicherheitshinweis": None, "mythos": False, "bild": None,
 "quellen": [
  Q("Datenschutzkonferenz: Beschluss zur Bewertung von Pur-Abo-Modellen (22.03.2023)", "https://www.datenschutzkonferenz-online.de/media/pm/DSK_Beschluss_Bewertung_von_Pur-Abo-Modellen_auf_Websites.pdf"),
  Q("Dr. Datenschutz: Tracking oder bezahlen – DSK-Beschluss zum Pur-Abo-Modell", "https://www.dr-datenschutz.de/tracking-oder-bezahlen-dsk-beschluss-zum-pur-abo-modell/"),
  Q("netzpolitik.org: Datenschutzbehörden geben Pur-Abos ihren Segen", "https://netzpolitik.org/2023/alternative-zu-tracking-datenschutzbehoerden-geben-pur-abos-ihren-segen/")
 ],
 "beleg": "geprüft",
 "beste_wahl": False
})

K.append({
 "id": "ck13", "unterthema": "bestellen",
 "titel": "Vorangekreuzte Häkchen zählen nicht",
 "ziel": "Beim Bestellen keine Zusatzkosten, Versicherungen oder Werbe-Einwilligungen untergeschoben bekommen.",
 "ueblicher_weg": "Durch die Bestellung klicken, ohne die schon gesetzten Häkchen anzusehen.",
 "kniff": "Vor dem letzten Knopf jedes Häkchen ansehen und alles abwählen, was man nicht will. Und wichtig: Ein Häkchen, das schon gesetzt war, ist rechtlich keine Zustimmung – weder zu Cookies noch zu Zusatzkosten. Wurde so etwas trotzdem berechnet, kann man es zurückverlangen.",
 "schritte": [
  "Auf der letzten Seite vor dem Bestellknopf alle Kästchen und Schalter durchsehen (Versicherung, Premium-Versand, Newsletter, Spende).",
  "Ungewolltes abwählen.",
  "Steht trotzdem eine Zusatzposition auf der Rechnung, die vorangekreuzt war: dem Händler schreiben und die Erstattung verlangen.",
  "Hilft das nicht: Verbraucherzentrale fragen."
 ],
 "warum": "Der Europäische Gerichtshof hat 2019 im Fall Planet49 entschieden: Ein voreingestelltes Ankreuzkästchen, das man abwählen müsste, ist keine wirksame Einwilligung – Einwilligen verlangt ein aktives Tun. Für Geld gilt im Online-Handel § 312a Abs. 3 BGB: Eine Zahlung über den Hauptpreis hinaus wird nicht Vertragsbestandteil, wenn der Händler sie per Voreinstellung herbeiführt. Der eigentliche Kauf bleibt gültig, die Zusatzkosten schuldet man nicht.",
 "kosten": {"ueblich_eur": None, "kniff_eur": None, "hinweis": "Ersparnis = die untergeschobene Zusatzposition (z. B. Versicherung oder Premium-Option)."},
 "zeit": {"ueblich_min": None, "kniff_min": 1},
 "kaufen": [],
 "grenzen": "Hat man ein Häkchen selbst gesetzt, gilt es. Nicht jede Rückforderung klappt ohne Streit; Belege (Bildschirmfotos) helfen.",
 "gefahr": "keine", "sicherheitshinweis": None, "mythos": False, "bild": None,
 "quellen": [
  Q("EuGH-Pressemitteilung 125/19: Planet49 – Cookies erfordern aktive Einwilligung (C-673/17)", "https://curia.europa.eu/jcms/upload/docs/application/pdf/2019-10/cp190125de.pdf"),
  Q("vzbv: Cookie-Urteil stärkt digitale Privatsphäre", "https://www.vzbv.de/pressemitteilung/cookie-urteil-staerkt-digitale-privatsphaere"),
  Q("Gesetz: § 312a BGB (Zusatzzahlungen nicht per Voreinstellung)", "https://www.gesetze-im-internet.de/bgb/__312a.html"),
  Q("vzbv: Opodo-Urteil – über Reiseversicherung frei entscheiden", "https://www.vzbv.de/urteile/opodo-urteil-verbraucher-muessen-ueber-reiseversicherung-frei-entscheiden-koennen")
 ],
 "beleg": "geprüft",
 "beleg_hinweis": "Wortlaut von § 312a Abs. 3 BGB über Kommentar- und Ratgeber-Auszüge abgeglichen, nicht direkt im Gesetzestext.",
 "beste_wahl": True
})

K.append({
 "id": "ck14", "unterthema": "bestellen",
 "titel": "Der Knopf verrät, ob es Geld kostet",
 "ziel": "Abofallen erkennen und unberechtigte Rechnungen nicht bezahlen.",
 "ueblicher_weg": "Auf „Weiter“ oder „Jetzt starten“ tippen und später eine Rechnung oder Mahnung bekommen.",
 "kniff": "Ein kostenpflichtiger Online-Vertrag braucht einen Knopf mit „zahlungspflichtig bestellen“ oder einer genauso eindeutigen Aufschrift (z. B. „kaufen“, „kostenpflichtig abonnieren“). Steht dort nur „Weiter“, „Anmelden“ oder „Jetzt testen“, ist nach dem Gesetz kein Vertrag zustande gekommen – man muss nicht zahlen.",
 "schritte": [
  "Vor dem Tippen den Text auf dem letzten Knopf lesen – steht dort, dass es Geld kostet?",
  "Kommt eine Rechnung für etwas, bei dem der Knopf das nicht sagte: nicht zahlen, sondern schriftlich widersprechen (Musterbriefe gibt es bei den Verbraucherzentralen).",
  "Bildschirmfoto der Bestellseite aufheben, falls vorhanden.",
  "Bei Inkasso-Drohungen: ruhig bleiben, Verbraucherzentrale fragen."
 ],
 "warum": "Die sogenannte Button-Lösung steht in § 312j Abs. 3 BGB: Bei Online-Bestellungen muss die Schaltfläche gut lesbar und eindeutig darauf hinweisen, dass man eine Zahlung verspricht. Fehlt das, kommt der Vertrag nach Abs. 4 nicht zustande. Gerichte sind dabei streng: „Bestellen“ oder „Anmelden“ allein reicht laut Verbraucherzentrale NRW nicht. Die Regel wurde gerade gegen Abofallen eingeführt.",
 "kosten": {"ueblich_eur": None, "kniff_eur": 0, "hinweis": "Ersparnis = die unberechtigte Forderung."},
 "zeit": {"ueblich_min": None, "kniff_min": 10},
 "kaufen": [],
 "grenzen": "Im Einzelfall entscheiden Gerichte unterschiedlich, welche Aufschrift „genauso eindeutig“ ist. Wer bewusst bestellt und die Ware behalten will, sollte nicht auf die Regel setzen, um nicht zu zahlen.",
 "gefahr": "keine",
 "sicherheitshinweis": "Rechnungen nicht ignorieren, sondern widersprechen – ein gerichtlicher Mahnbescheid muss innerhalb von zwei Wochen beantwortet werden.",
 "mythos": False, "bild": None,
 "quellen": [
  Q("Verbraucherzentrale NRW: Wie der Kaufen-Button vor ungewollten Abos schützen soll", "https://www.verbraucherzentrale.nrw/node/102009"),
  Q("Gesetz: § 312j BGB (Bestell-Schaltfläche)", "https://www.gesetze-im-internet.de/bgb/__312j.html"),
  Q("CMS: Online-Bestellbutton – Gerichte legen strenge Maßstäbe an", "https://cms.law/de/deu/legal-updates/online-bestellbutton-gerichte-legen-strenge-massstaebe-an")
 ],
 "beleg": "geprüft",
 "beleg_hinweis": "Zwei-Wochen-Frist beim Mahnbescheid aus allgemeinem Wissen.",
 "beste_wahl": False
})

K.append({
 "id": "ck15", "unterthema": "bestellen",
 "titel": "Rabatt ja, Dauerpost nein",
 "ziel": "Den Newsletter-Rabatt mitnehmen oder Werbemails nach dem Kauf schnell loswerden.",
 "ueblicher_weg": "Beim Kauf das Newsletter-Häkchen übersehen und danach jahrelang Werbung löschen.",
 "kniff": "Das Newsletter-Häkchen ist nie Pflicht für den Kauf – einfach frei lassen. Will man den Anmelde-Rabatt: anmelden, Code einlösen, im ersten Newsletter unten auf „Abmelden“. Und: Kauft man ohne Newsletter, darf der Shop trotzdem Werbung für ähnliche Produkte schicken – dem kann man jederzeit formlos widersprechen.",
 "schritte": [
  "Im Bestellformular das Newsletter-Häkchen frei lassen.",
  "Für einen Rabatt: anmelden, die Bestätigungs-Mail anklicken, Code nutzen.",
  "Im nächsten Newsletter ganz unten „Abmelden“ antippen.",
  "Kommt danach weiter Werbung: per Antwort-Mail „Ich widerspreche der Nutzung meiner E-Mail-Adresse für Werbung“ schreiben."
 ],
 "warum": "Werbe-E-Mails brauchen nach § 7 UWG grundsätzlich eine ausdrückliche Einwilligung. Eine Ausnahme gilt für Bestandskunden: Wer gekauft hat, darf Werbung für ähnliche Waren bekommen – aber nur, wenn der Shop bei der Erhebung der Adresse und in jeder Mail klar auf das Widerspruchsrecht hinweist. Gerichte haben entschieden, dass der Widerspruch formlos geht, etwa per einfacher Mail.",
 "kosten": {"ueblich_eur": None, "kniff_eur": None, "hinweis": "Anmelde-Rabatte liegen oft bei 5–10 % (Erfahrungswert, je Shop verschieden)."},
 "zeit": {"ueblich_min": None, "kniff_min": 2},
 "kaufen": [],
 "grenzen": "Der Rabatt-Code hat oft einen Mindestbestellwert und gilt nicht für reduzierte Ware. Nach dem Abmelden kann es ein paar Tage dauern, bis keine Mails mehr kommen.",
 "gefahr": "keine",
 "sicherheitshinweis": "Bei verdächtigen Mails (Absender unbekannt, Drohung, Gewinn) nicht auf „Abmelden“ tippen, sondern löschen – der Link kann zu Betrügern führen.",
 "mythos": False, "bild": None,
 "quellen": [
  Q("IT-Recht Kanzlei: Werbung per E-Mail ohne Einwilligung (§ 7 Abs. 3 UWG)", "https://www.it-recht-kanzlei.de/werbung-mit-e-mails-ohne-einwilligung.html"),
  Q("ra-plutte: Übersicht zu rechtskonformer E-Mail-Werbung", "https://www.ra-plutte.de/uebersicht-zu-rechtskonformer-emailwerbung-und-die-ansprueche-bei-spam/"),
  Q("IT-Recht Kanzlei: OLG München – Werbung per E-Mail ohne Einwilligung", "https://www.it-recht-kanzlei.de/olg-muenchen-werbung-e-mail-ohne-einwilligung.html")
 ],
 "beleg": "geprüft",
 "beleg_hinweis": "Rabatt-Spanne und Tipp „nicht bei Spam abmelden“ aus allgemeinem Wissen.",
 "beste_wahl": False
})

K.append({
 "id": "ck16", "unterthema": "bestellen",
 "titel": "Das Häkchen, das den Widerruf kostet",
 "ziel": "Bei Downloads, Spielen und E-Books bewusst entscheiden, ob man sein Rückgaberecht abgibt.",
 "ueblicher_weg": "Das Häkchen „Ich stimme der sofortigen Ausführung zu …“ antippen, ohne es zu lesen.",
 "kniff": "Beim Kauf digitaler Inhalte steht oft ein Kästchen sinngemäß: „Ich stimme zu, dass die Lieferung sofort beginnt, und weiß, dass ich damit mein Widerrufsrecht verliere.“ Wer es setzt, kann nach dem Download nicht mehr widerrufen. Wer unsicher ist, ob der Inhalt passt, kauft erst, wenn er ihn wirklich braucht – oder testet vorher eine Probe.",
 "schritte": [
  "Vor dem Kauf eines Downloads den Text an jedem Häkchen lesen.",
  "Unsicher, ob es gefällt? Erst Leseprobe, Demo oder Bewertungen ansehen.",
  "Fehlt das Häkchen oder war es nicht ausdrücklich: Das Widerrufsrecht kann noch bestehen – innerhalb von 14 Tagen widerrufen."
 ],
 "warum": "Bei digitalen Inhalten ohne Datenträger erlischt das Widerrufsrecht nach § 356 Abs. 5 BGB nur, wenn der Verbraucher ausdrücklich der sofortigen Ausführung zugestimmt und bestätigt hat, dass er dadurch sein Widerrufsrecht verliert – und der Händler eine Bestätigung schickt. Ohne diesen vollständigen Ablauf bleibt das Recht bestehen. Das Landgericht Köln hat 2019 auf Klage der Verbraucherzentrale NRW einen App-Store-Hinweis beanstandet, der die Zustimmung zu den Nutzungsbedingungen mit dem Verzicht verknüpfte.",
 "kosten": {"ueblich_eur": None, "kniff_eur": None, "hinweis": "Ersparnis = der Kaufpreis eines Fehlkaufs, den man noch widerrufen kann."},
 "zeit": {"ueblich_min": None, "kniff_min": 1},
 "kaufen": [],
 "grenzen": "Bei digitalen Dienstleistungen (z. B. Streaming-Abo) gelten eigene Regeln; nach vollständiger Erbringung erlischt das Recht ebenfalls. Viele Shops bieten freiwillig Rückerstattungen an, das ist aber Kulanz.",
 "gefahr": "keine", "sicherheitshinweis": None, "mythos": False, "bild": None,
 "quellen": [
  Q("Gesetz: § 356 BGB (Widerrufsrecht, Erlöschen bei digitalen Inhalten)", "https://www.gesetze-im-internet.de/bgb/__356.html"),
  Q("e-recht24: Widerrufsrecht für digitale Inhalte", "https://www.e-recht24.de/ecommerce/13530-widerrufsrecht-fuer-digitale-inhalte.html"),
  Q("IT-Recht Kanzlei: LG Köln – Verzicht auf Widerrufsrecht bei digitalen Inhalten", "https://www.it-recht-kanzlei.de/lg-koeln-widerrufsrecht-verzicht-digitale-inhalte.html")
 ],
 "beleg": "geprüft",
 "beleg_hinweis": "LG Köln, Urteil vom 21.05.2019, Az. 31 O 372/17 – laut Kanzlei-Darstellung.",
 "beste_wahl": False
})

K.append({
 "id": "ck17", "unterthema": "bestellen",
 "titel": "14 Tage Bedenkzeit – mit eigenem Knopf",
 "ziel": "Einen Online-Kauf ohne Begründung rückgängig machen, ohne Formular-Suche.",
 "ueblicher_weg": "Eine Widerrufs-Adresse suchen, Brief schreiben oder in der Hotline warten.",
 "kniff": "Online-Käufe darf man in der Regel 14 Tage lang ohne Grund widerrufen. Seit 19. Juni 2026 müssen Online-Shops und Apps dafür eine eigene Widerrufs-Funktion anbieten – im Kundenkonto oder neben der Bestellung danach suchen. Frist im Kalender eintragen: Sie beginnt meist mit dem Tag, an dem die Ware ankommt.",
 "schritte": [
  "Am Liefertag eine Erinnerung für Tag 12 stellen („Widerruf?“).",
  "Zum Widerrufen im Kundenkonto oder in der Bestellbestätigung den Widerrufs-Knopf nutzen.",
  "Die Bestätigung (Mail oder Bildschirmfoto) aufheben.",
  "Ware innerhalb von 14 Tagen nach dem Widerruf zurückschicken; Einlieferungsbeleg behalten."
 ],
 "warum": "Das Widerrufsrecht für Fernabsatz-Verträge ist EU-weit geregelt. Eine EU-Richtlinie (2023/2673) verlangt, dass Widerrufen künftig so leicht ist wie Bestellen – daher der neue Widerrufs-Knopf, den deutsche Shops seit 19. Juni 2026 anbieten müssen. Hat der Händler nicht richtig über das Widerrufsrecht belehrt, verlängert sich die Frist nach § 356 Abs. 3 BGB auf bis zu zwölf Monate und 14 Tage.",
 "kosten": {"ueblich_eur": None, "kniff_eur": None, "hinweis": "Ersparnis = der Kaufpreis eines Fehlkaufs; Rücksendekosten können anfallen, wenn der Händler das vorher gesagt hat."},
 "zeit": {"ueblich_min": 20, "kniff_min": 3},
 "kaufen": [],
 "grenzen": "Gilt nicht im Laden und nicht für alles: z. B. Maßanfertigungen, schnell verderbliche Ware, entsiegelte Hygieneartikel. Zwischen Unternehmen gilt es nicht. Ware nur so prüfen wie im Laden, sonst kann Wertersatz verlangt werden.",
 "gefahr": "keine", "sicherheitshinweis": None, "mythos": False, "bild": None,
 "quellen": [
  Q("Europäisches Verbraucherzentrum: Der Widerrufsbutton kommt", "https://www.evz.de/?p=7223"),
  Q("beck-aktuell: Widerrufen muss so leicht sein wie Bestellen", "https://www.beck-aktuell.de/heute-im-recht/rechtspolitik-gesetzgebung/onlinehandel-widerrufsbutton-2026-06-18"),
  Q("Stiftung Warentest: Online-Käufe widerrufen leicht gemacht", "https://www.test.de/Online-Kaeufe-Widerrufen-leicht-gemacht-6304832-0/"),
  Q("Gesetz: § 356 BGB (Fristbeginn, Höchstfrist)", "https://www.gesetze-im-internet.de/bgb/__356.html")
 ],
 "beleg": "geprüft",
 "beleg_hinweis": "Höchstfrist 12 Monate + 14 Tage und Ausnahmen aus allgemeinem Rechtswissen; Ausgestaltung des Widerrufs-Knopfs je Shop unterschiedlich.",
 "beste_wahl": False
})

out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "teil2.json")
json.dump(K, open(out, "w"), ensure_ascii=False, indent=1)
print("teil2", len(K), [k["id"] for k in K])
