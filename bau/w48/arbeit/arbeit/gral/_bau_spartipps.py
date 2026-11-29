# Baut daten/spartipps.json fuer die App "Heiliger Gral" (Bereich Spartipps & Lebenshacks DE 2026)
import json, os

ZIEL = os.path.join(os.path.dirname(os.path.abspath(__file__)), "daten", "spartipps.json")
PH = "ca., Stand Nov 2026"
PH_W = "ca., Stand Nov 2026 – aus Wissen, nicht live geprüft"

def L(*paare):
    return [{"shop": s, "url": u} for s, u in paare]

def Q(*tripel):
    return [{"titel": t, "url": u, "art": a} for t, u, a in tripel]

K = []

# 1 Geburtstag
K.append({
 "id": "geburtstag-gratis",
 "name": "Geburtstags-Gratisangebote (ehrlich: was es in DE wirklich gibt)",
 "warum_wichtig": "In Deutschland gibt es keine riesigen Geburtstags-Freebies wie in den USA – aber ein paar Apps, Clubs und Freizeitparks schenken am Geburtstag echten Gegenwert, wenn man sich rechtzeitig anmeldet.",
 "gral": {
  "produkt": "Freier Eintritt am Geburtstag in Freizeitparks, Zoos und Thermen",
  "hersteller": "einzelne Betreiber (Übersicht: ADAC, mydealz, kindaling)",
  "preis_ca_eur": 0, "preis_hinweis": PH + " – Gegenwert je nach Park ca. 20–45 €",
  "warum": "Das ist mit Abstand der größte Gegenwert, den es in Deutschland zum Geburtstag gratis gibt: Ein Tagesticket kostet schnell 30–45 €. Beispiel: Das Freizeit-Land Geiselwind lässt Geburtstagskinder bis 16 Jahre bis zu 7 Tage nach dem Geburtstag frei rein (Normalpreis 43,50 €). Der ADAC listet 16 solcher Ziele zwischen Nordsee und München. Fast immer muss man einen Ausweis zeigen, und oft gilt es nur für Kinder oder genau am Tag selbst.",
  "einzigartig": {
   "was_nur_er_kann": "Ein einziges Gratis-Angebot im Wert eines ganzen Tagesausflugs. Kein App-Coupon und keine Kundenkarte kommt auch nur in die Nähe dieses Gegenwerts.",
   "gegenueber": "Händler-Apps (Lidl Plus, Starbucks, Douglas): Gratis-Gebäck, ein Getränk oder 5 € ab Mindestbestellwert – im Wert von 1–6 €.",
   "beleg": "ADAC-Übersicht „Freier Eintritt am Geburtstag“ (16 Ziele); Angabe Freizeit-Land Geiselwind laut kindaling/mydealz (Suchauszug, Nov 2026)."
  },
  "links": L(("ADAC – Freier Eintritt am Geburtstag", "https://www.adac.de/reise-freizeit/reiseplanung/inspirationen/deutschland/freier-eintritt-geburtstag/"),
             ("kindaling – Freier Eintritt am Geburtstag", "https://www.kindaling.de/magazin/freier-eintritt-geburtstag"))
 },
 "preis_leistung": {
  "produkt": "Lidl Plus App – Geburtstags-Coupon",
  "preis_ca_eur": 0, "preis_hinweis": PH,
  "warum": "Kostenlose App, die man ohnehin für die Wochen-Coupons nutzt. Laut Lidl (zitiert in der Regionalpresse) bekommen alle registrierten Nutzer zum Geburtstag einen Coupon für ein Gratis-Produkt aus der Backstation, etwa einen Berliner oder Donut. Klein, aber ohne Mindesteinkauf und ohne extra Anmeldung.",
  "links": L(("Lidl Plus", "https://www.lidl.de/c/lidl-plus/s10007388"))
 },
 "geheimtipp": {
  "produkt": "Starbucks Rewards (Gold-Stufe) + eigene Spar-E-Mail für Clubs",
  "preis_ca_eur": 0, "preis_hinweis": PH,
  "warum": "Wer ohnehin Kaffee kauft, bekommt bei Starbucks auf der Gold-Stufe ein Gratis-Getränk zum Geburtstag (Gutschein verfällt laut Deal-Portalen 30 Tage nach dem Geburtstag). Der eigentliche Trick: 4–6 Wochen vor dem Geburtstag mit einer eigenen Spar-E-Mail-Adresse in Händler-Clubs und Newsletter eintragen (z. B. Douglas: laut mydealz-Liste Punkte oder 5 € ab 30 € Einkauf) – viele Programme verlangen, dass man schon vor dem Geburtstag Mitglied ist.",
  "worauf_die_leute_schwoeren": "Sinngemäß in mydealz-Sammelthreads: Rechtzeitig anmelden, eine Wegwerf-Adresse benutzen, die Liste jedes Jahr neu prüfen – und keine Erwartungen wie in den USA haben. Finanztip warnt: Gratis ist es nicht ganz, man bezahlt mit seinen Daten.",
  "einzigartig": {
   "was_nur_er_kann": "Das Starbucks-Geburtstagsgetränk ist eines der wenigen Freebies ohne Mindestbestellwert, das Erwachsene bekommen.",
   "gegenueber": "Douglas, Händler-Newsletter: meist Rabatt nur mit Mindestbestellwert; Kinderprogramme (dm Glückskind, Rossmann babywelt): nur für Kinder.",
   "beleg": "mydealz und monsterdealz (Gold-Stufe, 30 Tage gültig); offizielle Starbucks-Rewards-Seite nennt das Geburtstagsgetränk im Suchauszug nicht – darum „teilweise“."
  },
  "links": L(("Starbucks Rewards", "https://www.starbucks.de/en/rewards"),
             ("mydealz – Geburtstag gratis essen", "https://www.mydealz.de/magazin/zum-geburtstag-kostenlos-essen-die-besten-gratis-aktionen-fuer-echte-foodies-46342"))
 },
 "alternativen": [
  {"produkt": "dm Glückskind / Rossmann babywelt", "wofuer": "Geschenke zum 1. und 2. Kindergeburtstag (Abholung in der Filiale bzw. App-Coupon)", "preis_ca_eur": 0},
  {"produkt": "Restaurant-Clubs (z. B. Subway-Cookie, mömax-Torte, XXXLutz-Gericht laut mydealz-Liste)", "wofuer": "kleines Gratis-Essen mit Club-Anmeldung", "preis_ca_eur": 0},
  {"produkt": "Douglas Newsletter/Beauty Card", "wofuer": "Geburtstags-Gutschein, meist mit Mindestbestellwert", "preis_ca_eur": 0}
 ],
 "worauf_achten": ["Muss man schon vor dem Geburtstag Mitglied sein?", "Gilt es nur am Tag selbst oder in einem Zeitraum (z. B. 7 oder 30 Tage)?", "Altersgrenze (viele Parks nur für Kinder)", "Ausweis mitnehmen", "Mindestbestellwert – sonst ist es Werbung, kein Geschenk"],
 "vermeiden": ["Alte Listen aus 2019–2021 glauben – Bedingungen ändern sich jedes Jahr", "Gutscheine mit Mindestbestellwert, für die man extra einkauft", "Die Haupt-E-Mail-Adresse überall angeben (Werbeflut)"],
 "quellen": Q(("ADAC – Freier Eintritt am Geburtstag", "https://www.adac.de/reise-freizeit/reiseplanung/inspirationen/deutschland/freier-eintritt-geburtstag/", "presse"),
              ("Finanztip – 4 Dinge, die es an deinem Geburtstag gratis gibt", "https://www.finanztip.de/daily/4-dinge-die-es-an-deinem-geburtstag-gratis-gibt/", "presse"),
              ("heidelberg24 – Lidl-Kunden bekommen einmal im Jahr ein Geschenk", "https://www.heidelberg24.de/verbraucher/lidl-kunde-geschenk-gratis-geburtstag-einkauf-angebot-trick-donut-rabatt-tipp-berliner-berliner-zr-92064058.html", "presse"),
              ("mydealz – Zum Geburtstag kostenlos essen", "https://www.mydealz.de/magazin/zum-geburtstag-kostenlos-essen-die-besten-gratis-aktionen-fuer-echte-foodies-46342", "presse"),
              ("mydealz – Freier Eintritt am Geburtstag", "https://www.mydealz.de/magazin/freier-eintritt-am-geburtstag-kostenlos-in-freizeitparks-zoos-museen-thermen-schwimmbaeder-8451", "presse")),
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-01 (Listen werden zum Jahresbeginn erneuert)"
})

# 2 Cashback
K.append({
 "id": "cashback",
 "name": "Cashback-Portale",
 "warum_wichtig": "Wer online ohnehin kauft, bekommt über ein Cashback-Portal einige Prozent zurück – ohne Mehrkosten, nur durch einen Klick vorher.",
 "gral": {
  "produkt": "Shoop", "hersteller": "Shoop GmbH (Deutschland)",
  "preis_ca_eur": 0, "preis_hinweis": PH,
  "warum": "In mehreren deutschen Rankings auf Platz 1: 5.de bewertet Shoop im Juli 2026 mit Note 1,3, eine Kundenbefragung bei Techbook sieht es ebenfalls vorn. Laut mydealz über 2.200 Partnershops, Auszahlung per SEPA oder PayPal (Mindestbetrag je nach Quelle 1 € oder 10 € – vorher prüfen). Stark bei deutschen Shops, Versicherungen und Verträgen.",
  "einzigartig": {
   "was_nur_er_kann": "Die breiteste Abdeckung deutscher Shops bei einem deutschen Anbieter mit Auszahlung direkt auf PayPal – in den Rankings der Allrounder ohne große Schwäche.",
   "gegenueber": "iGraal (Mindestauszahlung 20 €, Kundenranking nur Platz 5), TopCashback (eher internationale Shops).",
   "beleg": "5.de Bonusprogramme 7/2026 (Shoop 1,3; TopCashback 1,5); techbook Cashback-Vergleich; mydealz Top-5-Cashback-Portale."
  },
  "links": L(("Shoop", "https://www.shoop.de/"))
 },
 "preis_leistung": {
  "produkt": "TopCashback", "preis_ca_eur": 0, "preis_hinweis": PH,
  "warum": "Note 1,5 bei 5.de, Auszahlung laut 5.de schon ab 1 Cent – man sitzt nie auf Kleinbeträgen fest. Gut bei Technik- und Reise-Shops mit internationalen Programmen.",
  "links": L(("TopCashback", "https://www.topcashback.de/"))
 },
 "geheimtipp": {
  "produkt": "Cashback früh auszahlen + Gutschein-Erweiterungen (z. B. Honey) abschalten",
  "preis_ca_eur": 0, "preis_hinweis": PH,
  "warum": "Zwei Regeln bringen mehr als das Portal-Hopping: Erstens laut test.de Guthaben früh auszahlen, weil ein Portal pleitegehen kann. Zweitens Browser-Erweiterungen wie Honey beim Kauf deaktivieren – sie überschreiben laut Walletgrower die Zuordnung des Klicks, und das Cashback geht verloren.",
  "worauf_die_leute_schwoeren": "Sinngemäß in Spar-Foren: Vor jedem größeren Online-Kauf (Laptop, Reise, Vertrag) einmal Shoop und TopCashback vergleichen; Cashback erst als „verdient“ zählen, wenn es ausbezahlt ist. (teilweise aus_wissen)",
  "einzigartig": {
   "was_nur_er_kann": "Schützt das Cashback, das man schon verdient hat – die häufigsten Verluste entstehen durch überschriebene Klicks und eingefrorene Guthaben.",
   "gegenueber": "Wer nur das Portal mit der höchsten Quote sucht, übersieht genau diese beiden Fallen.",
   "beleg": "test.de Cashback-Seiten (Pleite-Risiko); Walletgrower (Honey überschreibt Attribution, Seite legt Affiliate-Einnahmen offen)."
  },
  "links": L(("test.de – Cashback-Seiten", "https://www.test.de/Cashback-Seiten-Von-CA-bis-Zooplus-diese-Rabatte-sind-drin-5319051-0/"))
 },
 "alternativen": [
  {"produkt": "iGraal", "wofuer": "Gamification, Boni; Mindestauszahlung 20 €", "preis_ca_eur": 0},
  {"produkt": "Payback (Online-Shopping über Payback)", "wofuer": "wer ohnehin Payback-Punkte sammelt, auch offline", "preis_ca_eur": 0}
 ],
 "worauf_achten": ["Mindestauszahlung und Auszahlungswege (PayPal, SEPA)", "Wartezeit bis „bestätigt“ (oft Wochen bis Monate)", "Cookies/Tracking im Browser zulassen", "Gutscheincode vom Shop kann Cashback ungültig machen – Bedingungen lesen", "Portal-Quote vorher mit zweitem Portal vergleichen"],
 "vermeiden": ["Guthaben jahrelang liegen lassen (Pleite-Risiko)", "Honey & Co. parallel aktiv lassen", "Kaufen, nur weil es Cashback gibt"],
 "quellen": Q(("5.de – Bonusprogramme 7/2026", "https://www.5.de/cashback/", "presse"),
              ("test.de – Cashback-Seiten: diese Rabatte sind drin", "https://www.test.de/Cashback-Seiten-Von-CA-bis-Zooplus-diese-Rabatte-sind-drin-5319051-0/", "test"),
              ("techbook – Cashback-Portale im Vergleich", "https://www.techbook.de/shop-pay/cashback-portale-vergleich", "presse"),
              ("mydealz – Top 5 Cashback-Portale", "https://www.mydealz.de/magazin/top-5-cashback-portale-die-besten-seiten-fuer-geld-zurueck-aktionen-2854", "presse"),
              ("Walletgrower – Cashback", "https://walletgrower.com/de/earn/cashback", "presse")),
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-07 (nächstes 5.de-Ranking)"
})

# 3 Refurbished
K.append({
 "id": "refurbished",
 "name": "Refurbished kaufen (generalüberholte Handys, Laptops, Tablets)",
 "warum_wichtig": "Ein generalüberholtes Gerät kostet oft ein Drittel weniger als neu – aber die Shops unterscheiden sich stark, wie viele Geräte mit Mängeln ankommen.",
 "gral": {
  "produkt": "Back Market", "hersteller": "Back Market (Frankreich, Marktplatz)",
  "preis_ca_eur": 0, "preis_hinweis": PH + " – Plattform kostenlos, Gerätepreise je nach Modell",
  "warum": "Testsieger bei den Marktplätzen in Stiftung Warentest 3/2023 mit „gut“ (1,8), vor allem wegen der Qualität der gelieferten Smartphones. Riesige Auswahl, weil viele Aufbereiter dort verkaufen; mindestens 12 Monate Garantie zusätzlich zur gesetzlichen Gewährleistung (aus_wissen).",
  "einzigartig": {
   "was_nur_er_kann": "Bestnote im großen Shop-Test bei gleichzeitig der größten Auswahl, weil viele Aufbereiter um den Preis konkurrieren.",
   "gegenueber": "refurbed („befriedigend“ 2,6), Amazon Renewed („befriedigend“ 2,8), BuyZoxs (3,1).",
   "beleg": "Stiftung Warentest 3/2023, 9 Shops, 45 bestellte Smartphones (9 davon mit Fehlern)."
  },
  "links": L(("Back Market", "https://www.backmarket.de/"))
 },
 "preis_leistung": {
  "produkt": "rebuy", "preis_ca_eur": 0, "preis_hinweis": PH,
  "warum": "Bester Onlinehändler im selben Test („gut“ 2,2). Anders als ein Marktplatz prüft und verkauft rebuy selbst – einheitliche Zustandsklassen, ein Ansprechpartner, und man kann Altgeräte direkt dort verkaufen.",
  "links": L(("rebuy", "https://www.rebuy.de/"))
 },
 "geheimtipp": {
  "produkt": "Apple Certified Refurbished (Apple Store online)",
  "preis_ca_eur": 0, "preis_hinweis": PH + " – meist teurer als Back Market, aber billiger als neu",
  "warum": "Für etwas mehr Geld als bei Drittanbietern bekommt man praktisch ein neues Gerät: Apple setzt bei refurbished iPhones einen neuen Akku und ein neues Gehäuse ein, liefert in neuer Verpackung mit Kabel und gibt ein Jahr Herstellergarantie – zusätzlich zu zwei Jahren gesetzlicher Gewährleistung.",
  "worauf_die_leute_schwoeren": "Sinngemäß (Macwelt nennt es „Geheimtipp“): Wer bei refurbished Angst vor Kratzern und schwachem Akku hat, kauft direkt bei Apple – kein Lotteriespiel beim Zustand.",
  "einzigartig": {
   "was_nur_er_kann": "Neuer Akku UND neues Gehäuse bei jedem Gerät – der Zustand ist nicht „sehr gut“ oder „gut“, sondern neuwertig.",
   "gegenueber": "Back Market, rebuy, refurbed: Akku nur mit Mindestkapazität, Gehäuse mit Gebrauchsspuren je nach Zustandsklasse.",
   "beleg": "t3n, Notebookcheck (2023), Macwelt, PCGH: neuer Akku + neues Gehäuse, 12 Monate Garantie."
  },
  "links": L(("Apple – Zertifizierte refurbished Produkte", "https://www.apple.com/de/shop/refurbished"))
 },
 "alternativen": [
  {"produkt": "eBay Refurbished", "wofuer": "im Test „gut“ (2,1), oft günstige Auktionen/Festpreise", "preis_ca_eur": 0},
  {"produkt": "refurbed", "wofuer": "Baum-Pflanz-Versprechen, aber im Test nur 2,6", "preis_ca_eur": 0}
 ],
 "worauf_achten": ["Akku-Mindestkapazität (z. B. ≥ 80 % oder neu)", "Zustandsklasse und Fotos", "Garantie zusätzlich zur gesetzlichen Gewährleistung", "Rückgaberecht/Testzeitraum", "Software-Updates: wie lange bekommt das Modell noch Updates?"],
 "vermeiden": ["Amazon Renewed – im Test nur „befriedigend“ (2,8)", "Uralte Modelle ohne Sicherheits-Updates, nur weil sie billig sind", "Gerät nicht sofort prüfen (Akku, Kamera, Face ID, Mikrofon) – Mängel binnen Rückgabefrist melden"],
 "quellen": Q(("Stiftung Warentest – Shops für refurbished Handys im Test", "https://www.test.de/Onlineshops-fuer-refurbished-Smartphones-im-Test-5086377-0/", "test"),
              ("Stiftung Warentest – Pressemitteilung: Sechs von neun Shops gut", "https://www.test.de/presse/pressemitteilungen/Generalueberholte-Handys-Sechs-von-neun-getesteten-Onlineshops-sind-gut-5973195-0/", "test"),
              ("inside digital – Amazon fällt bei Warentest durch", "https://www.inside-digital.de/news/gebrauchtes-handy-kaufen-amazon-faellt-bei-stiftung-warentest-durch", "presse"),
              ("t3n – Refurbished iPhones von Apple", "https://t3n.de/news/generalueberholt-refurbished-iphones-deutschland-1451487/", "presse"),
              ("Macwelt – Refurbished iPhones von Apple selbst ein Geheimtipp", "https://www.macwelt.de/article/986938/refurbished-iphones-von-apple-selbst-ein-geheimtipp.html", "presse")),
 "sicherheit": "belegt",
 "neu_pruefen": "2027-03 (Warentest-Daten von 2023 – neuer Test fällig)"
})

# 4 Preisalarm
K.append({
 "id": "preisalarm",
 "name": "Preisvergleich, Preisverlauf und Preisalarm",
 "warum_wichtig": "Viele „Angebote“ sind nur gegen eine erfundene UVP günstig – erst der Preisverlauf zeigt, ob jetzt wirklich ein guter Zeitpunkt ist.",
 "gral": {
  "produkt": "Geizhals.de", "hersteller": "Preisvergleich Internet Services AG (Österreich)",
  "preis_ca_eur": 0, "preis_hinweis": PH,
  "warum": "Laut Finanztip neben idealo der Preisvergleich mit den meisten Bestpreisen – knapp hinter idealo, aber mit den besten Filtern. Man filtert nach technischen Daten (z. B. Anschlüsse, Lautstärke, Gewicht), sieht den Preisverlauf über alle Shops und stellt einen Preisalarm per Mail oder App.",
  "einzigartig": {
   "was_nur_er_kann": "Filter bis ins letzte technische Detail plus Preisverlauf über viele Shops – man findet damit das passende Produkt UND den richtigen Zeitpunkt in einem Werkzeug.",
   "gegenueber": "idealo (weniger feine Filter), Keepa/CamelCamelCamel (nur Amazon).",
   "beleg": "Finanztip-Test Preissuchmaschinen (über zdf/heise/teltarif zitiert); Technik-Communities nennen Geizhals als Standard (aus_wissen, Reddit nicht live gelesen)."
  },
  "links": L(("Geizhals", "https://geizhals.de/"))
 },
 "preis_leistung": {
  "produkt": "idealo (App mit Preisalarm)", "preis_ca_eur": 0, "preis_hinweis": PH,
  "warum": "Fand in der Finanztip-Stichprobe am häufigsten den besten Preis, zeigt Preis pro Stück und schickt Preisalarme aufs Handy. Für Haushalt, Drogerie und Mode breiter als Geizhals.",
  "links": L(("idealo", "https://www.idealo.de/"))
 },
 "geheimtipp": {
  "produkt": "Keepa (Browser-Erweiterung & App für Amazon)", "preis_ca_eur": 0, "preis_hinweis": PH + " – Grundfunktionen gratis, Datenzugang kostenpflichtig",
  "warum": "Zeigt direkt auf jeder Amazon-Produktseite den Preisverlauf – getrennt nach Amazon selbst, Marketplace-Händlern, Gebraucht und Amazon Warehouse. Preisalarme kommen per Web-Push, Mail, Telegram oder RSS, und man kann sie auf „nur von Amazon verkauft“ oder „nur neu“ eingrenzen.",
  "worauf_die_leute_schwoeren": "Sinngemäß in Deal-Foren: Vor jedem Prime-Day- oder Black-Friday-Kauf erst die Keepa-Kurve ansehen – viele „Rabatte“ lagen vorher schon niedriger.",
  "einzigartig": {
   "was_nur_er_kann": "Preisalarm getrennt für Amazon Warehouse (B-Ware) und Gebraucht – so erwischt man Rückläufer zum Bruchteil des Neupreises.",
   "gegenueber": "CamelCamelCamel (einfacher, weniger Daten), Geizhals/idealo (keine Warehouse-Verläufe).",
   "beleg": "GIGA, heise, schieb.de: Warehouse/Gebraucht/Buy-Box umschaltbar, Alarm per Telegram/RSS."
  },
  "links": L(("Keepa", "https://keepa.com/"), ("CamelCamelCamel", "https://de.camelcamelcamel.com/"))
 },
 "alternativen": [
  {"produkt": "CamelCamelCamel", "wofuer": "einfacher Amazon-Preisverlauf mit Alarm", "preis_ca_eur": 0},
  {"produkt": "mydealz-Preisalarm (Stichwort-Alarm)", "wofuer": "Benachrichtigung, wenn die Community ein Angebot postet", "preis_ca_eur": 0}
 ],
 "worauf_achten": ["Preisverlauf über mindestens 3–6 Monate ansehen", "Versandkosten und Händlerbewertung mitrechnen", "Gutscheine/Cashback stehen oft nicht im Vergleich", "Wunschpreis realistisch setzen (Tiefstwert der letzten Monate)", "Beachten: Portale lassen sich teils für bessere Plätze bezahlen"],
 "vermeiden": ["UVP-Rabatte glauben („-60 %“)", "Nur den ersten Treffer im Vergleich nehmen", "Unbekannte Shops nur wegen 2 € Preisvorteil"],
 "quellen": Q(("ZDF heute – Preisvergleichs-Apps mit Preisalarm", "https://www.zdfheute.de/ratgeber/preisvergleich-app-preise-vergleichen-preisalarm-100.html", "presse"),
              ("heise – Amazon-Preisverlauf nachvollziehen", "https://www.heise.de/tipps-tricks/Amazon-Preisverlauf-nachvollziehen-hier-geht-s-6059025.html", "presse"),
              ("GIGA – Amazon-Preisverlauf: Fake-Rabatte entlarven", "https://www.giga.de/tech/amazon-preisverlauf-so-entlarvt-ihr-jeden-fake-rabatt-in-sekunden--01M0FJDRV9HACWTCQ6YEJ8MJ4D", "presse"),
              ("PCGH – Rabattlüge UVP? Mit diesen Tools überprüft man Preise", "https://www.pcgameshardware.de/Internet-Thema-34041/Specials/Mit-diesen-Tools-ueberprueft-man-Preise-1550415/", "presse"),
              ("teltarif – Preisvergleichs-Portale", "https://www.teltarif.de/internet/preisvergleich.html", "presse")),
 "sicherheit": "belegt",
 "neu_pruefen": "2027-11 (vor Black Friday)"
})

# 5 Kündigen
K.append({
 "id": "vertraege-kuendigen",
 "name": "Verträge und Abos kündigen",
 "warum_wichtig": "Vergessene Abos und automatisch verlängerte Verträge sind die stillsten Geldfresser – eine Kündigung mit Nachweis spart oft mehr als jeder Rabatt.",
 "gral": {
  "produkt": "Kündigungsbutton (gesetzlich, § 312k BGB)", "hersteller": "gilt für alle Anbieter mit online abschließbaren Dauerverträgen",
  "preis_ca_eur": 0, "preis_hinweis": PH,
  "warum": "Seit Juli 2022 muss jeder Anbieter, bei dem man online einen Dauervertrag abschließen kann (Streaming, Fitnessstudio, Handy, Zeitung), einen gut sichtbaren Kündigungsbutton anbieten. Ein Klick führt zu einer Bestätigungsseite, danach muss der Anbieter den Eingang sofort bestätigen. Kostenlos, ohne Dritte, ohne Datenweitergabe.",
  "einzigartig": {
   "was_nur_er_kann": "Rechtlich verbindliche Kündigung in zwei Klicks mit Pflicht-Eingangsbestätigung – kostenlos und ohne einen Dritten, der die Daten sieht.",
   "gegenueber": "Kündigungsdienste (Aboalarm, Volders): brauchen Name, Adresse und Vertragsdaten; Nachweis per Fax/Einschreiben teils kostenpflichtig. Achtung: Für Versicherungen und Finanzdienstleistungen gilt der Button nicht.",
   "beleg": "Verbraucherzentrale – „Kündigungsbutton nicht gefunden? So muss die Online-Kündigung aussehen“."
  },
  "links": L(("Verbraucherzentrale – Kündigungsbutton", "https://www.verbraucherzentrale.de/vertraege-reklamation/kuendigungsbutton-nicht-gefunden-so-muss-die-onlinekuendigung-aussehen-78472"))
 },
 "preis_leistung": {
  "produkt": "Volders (App/Web)", "preis_ca_eur": 0, "preis_hinweis": PH + " – Basis kostenlos, Zusatzversand teils kostenpflichtig (aus_wissen)",
  "warum": "Bei Stiftung Warentest einer von nur zwei Kündigungsdiensten, die in allen Prüfpunkten mindestens „gut“ waren. Die App merkt sich Verträge und erinnert rechtzeitig vor Ablauf der Kündigungsfrist – das verhindert die automatische Verlängerung.",
  "links": L(("Volders", "https://www.volders.de/"))
 },
 "geheimtipp": {
  "produkt": "Aboalarm (bei Verträgen ohne Kündigungsbutton, z. B. Versicherung)", "preis_ca_eur": 0, "preis_hinweis": PH + " – Kündigungsschreiben gratis, Versand mit Nachweis gegen Gebühr (aus_wissen)",
  "warum": "Die größte Anbieter-Datenbank (laut App-Store über 25.000 Anbieter) mit anwaltlich geprüften Kündigungsschreiben. Stark genau dort, wo der Kündigungsbutton nicht greift: Versicherungen, alte Verträge, Anbieter ohne Online-Abschluss. Gehört seit der Übernahme zu Verivox.",
  "worauf_die_leute_schwoeren": "Sinngemäß: Immer mit Nachweis kündigen (Fax-Sendebericht oder Einschreiben) und den Nachweis aufbewahren – bei Streit zählt nur, was man beweisen kann. (aus_wissen)",
  "einzigartig": {
   "was_nur_er_kann": "Fertige Kündigungsvorlage für über 25.000 Anbieter inklusive Adresse und Fax des richtigen Empfängers.",
   "gegenueber": "Volders (kleinere Datenbank laut netzwelt), Kündigungsbutton (gilt nicht für Versicherungen).",
   "beleg": "Stiftung Warentest Online-Kündigung (Aboalarm + Volders in allen Punkten mind. gut); netzwelt (größte Datenbank, schwächerer Kundenservice); App-Store-Beschreibung."
  },
  "links": L(("Aboalarm", "https://www.aboalarm.de/"))
 },
 "alternativen": [
  {"produkt": "Finanzguru", "wofuer": "findet laufende Verträge über die Kontoanbindung (kündigt nicht selbst laut Quellen)", "preis_ca_eur": 0},
  {"produkt": "Umsatzanalyse der eigenen Bank-App", "wofuer": "Daueraufträge und Lastschriften durchsehen, ohne Daten an Dritte", "preis_ca_eur": 0}
 ],
 "worauf_achten": ["Kündigungsfrist und Verlängerung (neue Verträge seit 2022: nach Mindestlaufzeit monatlich kündbar)", "Eingangsbestätigung speichern (Screenshot/PDF)", "Bei Versicherungen schriftlich mit Nachweis kündigen", "Lastschrift erst nach bestätigtem Vertragsende stoppen", "Welche Daten gibt man einem Kündigungsdienst?"],
 "vermeiden": ["Nur per Telefon kündigen (kein Nachweis)", "Rückhalte-Angebote ungeprüft annehmen – oft neue Mindestlaufzeit", "Kündigungsdienste mit Abo-Falle (nur seriöse, getestete nutzen)"],
 "quellen": Q(("Stiftung Warentest – Online-Kündigung: Sieben Helfer im Test", "https://www.test.de/Online-Kuendigung-Dienste-im-Test-5758077-0/", "test"),
              ("Verbraucherzentrale – Kündigungsbutton", "https://www.verbraucherzentrale.de/vertraege-reklamation/kuendigungsbutton-nicht-gefunden-so-muss-die-onlinekuendigung-aussehen-78472", "presse"),
              ("netzwelt – Kündigungsdienste im Test", "https://www.netzwelt.de/vergleich/kuendigungsdienste-test-volders-aboalarm-co-vergleich.html", "test"),
              ("netzwelt – Verivox schluckt Aboalarm", "https://www.netzwelt.de/news/162753-aboalarm-verivox-schluckt-kuendigungsdienst.html", "presse"),
              ("Finanztip – Kündigungsdienste", "https://www.finanztip.de/kuendigungsdienste/", "presse")),
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-06 (Warentest-Daten älter, neuer Test fällig)"
})

# 6 Versicherungen
K.append({
 "id": "versicherungen",
 "name": "Versicherungen prüfen (Privathaftpflicht zuerst)",
 "warum_wichtig": "Die wichtigste Versicherung ist zugleich eine der billigsten – während viele für unnötige Kleinpolicen zahlen.",
 "gral": {
  "produkt": "Privathaftpflicht – ein „sehr gut“-Tarif aus Finanztest 06/2026", "hersteller": "verschiedene Versicherer (Liste bei test.de)",
  "preis_ca_eur": 48, "preis_hinweis": PH + " – Spitzentarife ab ca. 48 €/Jahr laut test.de",
  "warum": "Finanztest hat in Ausgabe 06/2026 401 Privathaftpflicht-Tarife untersucht; die Top-Tarife gibt es laut test.de ab etwa 48 € im Jahr. Die Haftpflicht schützt vor Schäden, die einen finanziell ruinieren können (Personenschäden), und kostet weniger als ein Streaming-Abo. Die Tabelle ist kostenpflichtig, lohnt sich aber einmal.",
  "einzigartig": {
   "was_nur_er_kann": "Der einzige unabhängige Test, der praktisch den ganzen Markt (401 Tarife) mit festen Leistungskriterien bewertet – ohne Provision.",
   "gegenueber": "Vergleichsportale (provisionsfinanziert, zeigen nur Partner), Kundenzufriedenheits-Studien (messen keine Leistung).",
   "beleg": "test.de – Privathaftpflichtversicherung im Test 06/2026: 401 Tarife, Top ab 48 €/Jahr."
  },
  "links": L(("test.de – Privathaftpflicht im Test", "https://www.test.de/Privathaftpflichtversicherung-im-Test-062026-Alle-Testergebnisse-im-Ueberblick-5228350-0/"))
 },
 "preis_leistung": {
  "produkt": "Finanztip-Haftpflicht-Analyse (kostenlos lesbar)", "preis_ca_eur": 0, "preis_hinweis": PH,
  "warum": "Kostenlose Empfehlungen mit klaren Mindestleistungen. Wichtig: Die frühere Empfehlung „Neodigital“ ist hinfällig – Neodigital ist seit Juni 2026 kein Versicherer mehr. Vor dem Abschluss also das Datum der Empfehlung prüfen.",
  "links": L(("Finanztip – Haftpflicht-Test", "https://www.finanztip.de/haftpflichtversicherung/haftpflicht-test/"))
 },
 "geheimtipp": {
  "produkt": "Versicherungs-Check der Verbraucherzentrale: Kleinpolicen kündigen", "preis_ca_eur": 0, "preis_hinweis": PH,
  "warum": "Mehr als jeder Tarifwechsel bringt oft das Streichen unnötiger Policen. Die Verbraucherzentrale nennt Glasbruch-, Reisegepäck-, Insassenunfall- und Geräteversicherungen (z. B. fürs Smartphone) sowie Sterbegeld- und private Arbeitslosenversicherungen als überflüssig oder zu teuer. Unverzichtbar sind dagegen Privathaftpflicht, Krankenversicherung und Berufsunfähigkeitsschutz. Ihr kostenloser Online-Check gibt eine erste Einschätzung; alle zwei bis drei Jahre wiederholen.",
  "worauf_die_leute_schwoeren": "Sinngemäß in Spar-Foren: Einmal im Jahr alle Lastschriften durchgehen; Handy- und Garantieversicherungen an der Kasse ablehnen. (Foren-Konsens aus_wissen, Inhalt durch Verbraucherzentrale gedeckt)",
  "einzigartig": {
   "was_nur_er_kann": "Spart sofort und dauerhaft, ohne dass ein wichtiger Schutz fehlt.",
   "gegenueber": "Tarif-Vergleich: spart nur die Differenz innerhalb derselben (vielleicht unnötigen) Versicherung.",
   "beleg": "Verbraucherzentrale – „Welche Versicherung brauche ich?“ und „Check: Welche Versicherungen brauche ich?“."
  },
  "links": L(("Verbraucherzentrale – Versicherungs-Check", "https://www.verbraucherzentrale.de/wissen/geld-versicherungen/weitere-versicherungen/check-welche-versicherungen-brauche-ich-113573"))
 },
 "alternativen": [
  {"produkt": "Vergleichsportale (Check24, Verivox)", "wofuer": "schneller Preisüberblick – Leistungen selbst prüfen", "preis_ca_eur": 0},
  {"produkt": "Versicherungsberatung der Verbraucherzentrale", "wofuer": "unabhängige Beratung gegen kleine Gebühr", "preis_ca_eur": 0}
 ],
 "worauf_achten": ["Deckungssumme mind. 10 Mio. € für Personen-, Sach- und Vermögensschäden (Verbraucherzentrale)", "Forderungsausfalldeckung", "Schlüsselverlust und Mietsachschäden", "Deliktunfähige Kinder mitversichert", "Jährlich kündbar, keine Mehrjahresbindung"],
 "vermeiden": ["Alte Empfehlungen ohne Datum (z. B. Neodigital)", "Garantieverlängerung/Handyversicherung an der Kasse", "Doppelte Policen (z. B. Haftpflicht schon über Partner versichert)"],
 "quellen": Q(("test.de – Privathaftpflichtversicherung im Test 06/2026", "https://www.test.de/Privathaftpflichtversicherung-im-Test-062026-Alle-Testergebnisse-im-Ueberblick-5228350-0/", "test"),
              ("Finanztip – Haftpflicht-Test", "https://www.finanztip.de/haftpflichtversicherung/haftpflicht-test/", "test"),
              ("Verbraucherzentrale – Welche Versicherung brauche ich?", "https://www.verbraucherzentrale.de/wissen/geld-versicherungen/weitere-versicherungen/welche-versicherung-brauche-ich-12605", "presse"),
              ("Versicherungsbote – Privathaftpflicht: beste Produktqualität (Kundensicht)", "https://www.versicherungsbote.de/id/4949836/Privathaftpflicht-Die-beste-Produktqualitaet-aus-Kundensicht/", "presse")),
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-06 (nächster Finanztest-Haftpflichttest)"
})

# 7 Strom
K.append({
 "id": "stromanbieter",
 "name": "Stromanbieter wechseln",
 "warum_wichtig": "Wer noch in der Grundversorgung ist, zahlt laut Finanztip rund 9 Cent pro kWh mehr – bei 2.500 kWh über 200 € im Jahr.",
 "gral": {
  "produkt": "Finanztip-Stromvergleich (fair voreingestellt)", "hersteller": "Finanztip (gemeinnützig)",
  "preis_ca_eur": 0, "preis_hinweis": PH,
  "warum": "Im Test der Vergleichsportale bei Stiftung Warentest schnitt Finanztip mit seinen Voreinstellungen am besten ab: keine Bonus-Tarife oben, unseriöse Anbieter auf einer Sperrliste. Preisniveau laut Finanztip (dpa, 22.07.2026): Grundversorgung ca. 40,62 ct/kWh, gute Tarife mit 12 Monaten Preisgarantie und ohne Neukundenbonus ca. 31,42 ct/kWh.",
  "einzigartig": {
   "was_nur_er_kann": "Fair voreingestellt ab Werk – man muss keine Filter umstellen, um nicht in die Bonus-Falle zu tappen.",
   "gegenueber": "Check24, Verivox: Voreinstellungen laut Verbraucherzentrale teils nicht zum Vorteil der Kunden (Bonus eingerechnet, „direkte Wechselmöglichkeit“ aktiv).",
   "beleg": "test.de – Vergleichsportale für Strom und Gas; Finanztip Stromanbieter wechseln (Preise dpa 22.07.2026)."
  },
  "links": L(("Finanztip – Stromanbieter wechseln", "https://www.finanztip.de/stromanbieter-wechseln/"))
 },
 "preis_leistung": {
  "produkt": "Check24 oder Verivox – mit umgestellten Filtern", "preis_ca_eur": 0, "preis_hinweis": PH,
  "warum": "Größte Tarifauswahl, aber erst nach zwei Klicks fair: Boni nicht in die Jahreskosten einrechnen lassen und „direkte Wechselmöglichkeit“ abschalten (Rat der Verbraucherzentrale). Dann 12 Monate Preisgarantie und höchstens 12 Monate Laufzeit wählen. Bei Check24 kann man den eigenen Preis eingeben und die echte Ersparnis sehen.",
  "links": L(("Check24 Strom", "https://www.check24.de/strom/"), ("Verivox Strom", "https://www.verivox.de/strom/"))
 },
 "geheimtipp": {
  "produkt": "Dynamischer Stromtarif (z. B. Tibber, Octopus) – nur mit E-Auto oder Wärmepumpe", "preis_ca_eur": 0, "preis_hinweis": PH + " – Grundgebühr je Anbieter, z. B. Octopus ca. 14,73 €/Monat laut Home&Smart",
  "warum": "Der Preis folgt der Strombörse Stunde für Stunde (mit Smart Meter sogar viertelstündlich). Wer das E-Auto nachts oder mittags bei viel Wind- und Sonnenstrom lädt, zahlt deutlich weniger. Stiftung Warentest verglich 20 dynamische Tarife – zwischen teuerstem und günstigstem lagen für einen Musterhaushalt fast 460 € im Jahr.",
  "worauf_die_leute_schwoeren": "Sinngemäß (Akkudoktor-Forum, Finanztip): Mit Wärmepumpe/E-Auto und Automatik lohnt es sich klar; ohne verschiebbaren Verbrauch überwiegt das Risiko teurer Abendstunden.",
  "einzigartig": {
   "was_nur_er_kann": "Belohnt das Verschieben von Verbrauch in billige Stunden – bis hin zu negativen Börsenpreisen.",
   "gegenueber": "Feste Tarife: gleicher Preis rund um die Uhr, egal wann man lädt.",
   "beleg": "test.de – Dynamische Stromtarife im Vergleich (20 Tarife, ~460 € Spanne); Finanztip – wann sich ein dynamischer Tarif lohnt; housecontrollers (Tibber-Pulse-Regel ab 30.06.2026)."
  },
  "links": L(("Tibber", "https://tibber.com/de"), ("Octopus Energy", "https://octopusenergy.de/"))
 },
 "alternativen": [
  {"produkt": "Wechselservice (automatischer jährlicher Wechsel)", "wofuer": "wer sich nie wieder selbst kümmern will – kostet meist einen Anteil der Ersparnis (aus_wissen)", "preis_ca_eur": 0},
  {"produkt": "Verbraucherzentrale Energieberatung", "wofuer": "Hilfe bei Nachzahlungen und Abschlägen", "preis_ca_eur": 0}
 ],
 "worauf_achten": ["Neukundenbonus nicht einrechnen", "Preisgarantie 12 Monate (am besten eingeschränkte Preisgarantie)", "Laufzeit max. 12 Monate, Kündigungsfrist max. 1 Monat", "Keine Vorkasse oder Paketpreise", "Nach einem Jahr wieder vergleichen (Bonus-Trick im 2. Jahr)"],
 "vermeiden": ["In der Grundversorgung bleiben", "Bonus-Tarife ohne Erinnerung zum Jahresende", "Dynamischen Tarif ohne verschiebbaren Verbrauch"],
 "quellen": Q(("Verbraucherzentrale – So finden Sie den passenden Strom- oder Gastarif", "https://www.verbraucherzentrale.de/wissen/energie/preise-tarife-anbieterwechsel/so-finden-sie-den-passenden-strom-oder-gastarif-6436", "presse"),
              ("Finanztip – Stromanbieter wechseln", "https://www.finanztip.de/stromanbieter-wechseln/", "presse"),
              ("Finanztip – Bonus-Trick: das verflixte zweite Jahr", "https://www.finanztip.de/blog/der-bonus-trick-der-stromanbieter-das-verflixte-zweite-jahr/", "presse"),
              ("Stiftung Warentest – Vergleichsportale für Strom und Gas", "https://www.test.de/Gastarifrechner-im-Test-So-wechseln-Sie-richtig-und-sparen-dabei-4756061-0/", "test"),
              ("Stiftung Warentest – Dynamische Stromtarife im Vergleich", "https://www.test.de/Dynamische-Stromtarife-6071801-0/", "test"),
              ("Finanztip – Dynamischer Stromtarif", "https://finanztip.de/stromtarife/dynamischer-stromtarif/", "presse")),
 "sicherheit": "belegt",
 "neu_pruefen": "2027-01 (neue Netzentgelte und Preise zum Jahreswechsel)"
})

# 8 Handy
K.append({
 "id": "handyvertrag",
 "name": "Handyvertrag / SIM-Tarif",
 "warum_wichtig": "Viele zahlen 30–50 € im Monat bei den großen Marken, obwohl es im selben Netz für 10 € genug Daten gibt.",
 "gral": {
  "produkt": "fraenk (App-Tarif im Telekom-Netz)", "hersteller": "congstar GmbH (Tochter der Telekom Deutschland)",
  "preis_ca_eur": 10, "preis_hinweis": PH + " – pro Monat",
  "warum": "Seit 1. Juni 2026 25 GB für 10 € im Monat, im besten Netz Deutschlands (connect 2026: Telekom 975 von 1.000 Punkten), monatlich kündbar, bis 50 Mbit/s. Laut Vergleichsseite der günstigste monatlich kündbare Tarif mit mindestens 25 GB im Telekom-Netz. Die Aufstockung gab es auch für Bestandskunden automatisch.",
  "einzigartig": {
   "was_nur_er_kann": "Telekom-Netz, monatlich kündbar UND regelmäßige Daten-Upgrades für Bestandskunden zum gleichen Preis – man muss nicht wechseln, um vom besseren Angebot zu profitieren.",
   "gegenueber": "Telekom/Vodafone-Markentarife (pro Datenstufe meist ca. 10 € mehr), viele Discounter (bessere Konditionen nur für Neukunden).",
   "beleg": "mobiflip/inside digital/tariffuxx: +5 GB dauerhaft ab 01.06.2026 auch für Bestandskunden; connect-Netztest 2026 laut monsterdealz."
  },
  "links": L(("fraenk", "https://fraenk.de/"))
 },
 "preis_leistung": {
  "produkt": "Discounter-Allnet im O2-Netz (Liste bei teltarif)", "preis_ca_eur": 4, "preis_hinweis": PH + " – z. B. Ø 3,95 €/Monat für 10 GB bei 24 Monaten laut teltarif",
  "warum": "Wer vor allem in Städten unterwegs ist, bekommt im O2-Netz am meisten Daten pro Euro. Finanztip: Tarife im O2- und 1&1-Netz sind meist günstiger als bei Telekom und Vodafone. Achtung Laufzeit: Die ganz billigen Angebote binden oft 24 Monate.",
  "links": L(("teltarif – Allnet-Flat Discounter", "https://www.teltarif.de/mobilfunk/allnet-flat-discounter.html"))
 },
 "geheimtipp": {
  "produkt": "Tarife im 1&1-Netz", "preis_ca_eur": 10, "preis_hinweis": PH_W,
  "warum": "Das jüngste Netz hat im Chip-Netztest (Januar 2026) mit Note 1,4 schon vor O2 (1,5) gelegen; wo das eigene Netz fehlt, nutzt 1&1 Vodafone-Antennen. Gleichzeitig verlangt 1&1 laut Quelle für größere Datenstufen wenig oder keinen Aufpreis – viel Daten für O2-Preise bei besserer Testnote.",
  "worauf_die_leute_schwoeren": "Sinngemäß: Erst die Netzkarte für Zuhause und Arbeit prüfen, dann den billigsten Anbieter im passenden Netz nehmen – das Netz ist wichtiger als die Marke. (aus_wissen)",
  "einzigartig": {
   "was_nur_er_kann": "Bessere Netztest-Note als O2 bei ähnlich niedrigen Preisen für große Datenmengen.",
   "gegenueber": "O2-Discounter (schlechtere Chip-Note 1,5), Telekom/Vodafone (teurere Datenstufen).",
   "beleg": "Chip-Netztest Januar 2026 (Telekom 1,2; Vodafone 1,3; 1&1 1,4; O2 1,5) laut Finanztip/zdfheute; Aufpreis-Angabe laut inside digital."
  },
  "links": L(("1&1", "https://www.1und1.de/mobilfunk"))
 },
 "alternativen": [
  {"produkt": "congstar Prepaid", "wofuer": "Telekom-Netz ohne Vertrag", "preis_ca_eur": 10},
  {"produkt": "ja! mobil Smart (Rewe/Penny)", "wofuer": "Prepaid im Telekom-Netz, Finanztip-Empfehlung", "preis_ca_eur": 10},
  {"produkt": "Finanztip Handytarif-Rechner", "wofuer": "neutraler Rechner mit kurzer Laufzeit als Standard", "preis_ca_eur": 0}
 ],
 "worauf_achten": ["Netzabdeckung am Wohn- und Arbeitsort", "Laufzeit (monatlich kündbar vs. 24 Monate)", "Echtes Datenvolumen statt „Aktions-GB“", "Geschwindigkeit (z. B. 50 Mbit/s reicht fast allen)", "Rufnummernmitnahme (gesetzlich, Gutschrift beim neuen Anbieter prüfen)"],
 "vermeiden": ["Handy im Vertrag „für 1 €“ – das Gerät wird über die Grundgebühr teuer bezahlt", "Mehr GB buchen als man nutzt (Verbrauch der letzten Monate prüfen)", "Lockangebote, die nach 12 Monaten teurer werden"],
 "quellen": Q(("Finanztip – Die besten Handytarife", "https://www.finanztip.de/handytarife/", "presse"),
              ("Finanztip – Handynetze im Vergleich", "https://finanztip.de/handynetze/", "test"),
              ("mobiflip – fraenk: mehr Daten fürs gleiche Geld", "https://www.mobiflip.de/mehr-daten-fuers-gleiche-geld-fraenk-dreht-am-tarif-auch-fuer-bestandskunden/", "presse"),
              ("tariffuxx – fraenk +5 GB seit 1.6.2026", "https://www.tariffuxx.de/handytarife/fraenk/fraenk-verbesserung-5-gb", "presse"),
              ("teltarif – Allnet-Flat Discounter", "https://www.teltarif.de/mobilfunk/allnet-flat-discounter.html", "presse"),
              ("zdfheute – CHIP testet Mobilfunknetze", "https://www.zdfheute.de/ratgeber/mobilfunk-handynetz-handyvertrag-vergleich-100.html", "test")),
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-01 (neue Netztests von Chip/connect)"
})

# 9 Bahn
K.append({
 "id": "bahn-tickets",
 "name": "Bahn-Tickets",
 "warum_wichtig": "Mit dem richtigen Ticket kostet dieselbe Fahrt oft nur die Hälfte – und im Nahverkehr gibt es eine Flatrate für ganz Deutschland.",
 "gral": {
  "produkt": "Deutschlandticket", "hersteller": "Verkehrsverbünde/Deutsche Bahn",
  "preis_ca_eur": 63, "preis_hinweis": PH + " – pro Monat; ab 01.01.2027: 66,80 €",
  "warum": "Für 63 € im Monat (2026) alle Busse, Straßenbahnen, U-, S- und Regionalbahnen in ganz Deutschland. Nur im Abo, aber monatlich kündbar. Ab Januar 2027 kostet es 66,80 € – erstmals nach einem Kostenindex berechnet. Wer mehr als zweimal im Monat eine Regionalfahrt macht, ist meist schon drin.",
  "einzigartig": {
   "was_nur_er_kann": "Bundesweite Flatrate für den gesamten Nahverkehr zu einem Festpreis – kein anderes Ticket gilt in allen Verbünden.",
   "gegenueber": "Monatskarten der Verbünde (nur regional, oft teurer), BahnCard (nur Rabatt, keine Flatrate).",
   "beleg": "bahn.de FAQ (63 € ab 01.01.2026); mobiflip/ADAC/Bayerisches Verkehrsministerium (66,80 € ab 01.01.2027)."
  },
  "links": L(("bahn.de – Deutschland-Ticket", "https://www.bahn.de/angebot/regio/deutschland-ticket"), ("bahn.de – FAQ Deutschland-Ticket Kauf", "https://www.bahn.de/faq/gk/angebot/zeitkarten/deutschland-ticket/kauf"))
 },
 "preis_leistung": {
  "produkt": "BahnCard 25 (2. Klasse)", "preis_ca_eur": 63, "preis_hinweis": PH + " – 62,90 €/Jahr laut bahn.de",
  "warum": "25 % auf Flex- und Sparpreise im Fernverkehr. Rechnung: Sie lohnt sich ab gut 250 € Ticketkosten im Jahr – oft schon mit zwei bis drei längeren Fahrten. Läuft als Abo und muss rechtzeitig gekündigt werden.",
  "links": L(("bahn.de – BahnCard 25", "https://www.bahn.de/angebot/bahncard/bahncard25"))
 },
 "geheimtipp": {
  "produkt": "Probe-BahnCard 25 vor einer großen Reise + Bestpreis-Kalender", "preis_ca_eur": 20, "preis_hinweis": PH + " – ab 19,90 € für 3 Monate laut bahn.de",
  "warum": "Für ab 19,90 € gibt es die BahnCard 25 drei Monate zum Testen. Wer eine teure Reise plant (z. B. Familienbesuch für 150 €), spart damit schon mehr, als die Karte kostet. Dazu im Bestpreis-Kalender (Bestpreissuche auf bahn.de oder Apps wie Bahnsparer/Sparpreisguru) den billigsten Tag wählen. Wichtig: Die Probe-BahnCard geht ohne Kündigung in ein Jahresabo über – sofort nach dem Kauf Kündigung vormerken.",
  "worauf_die_leute_schwoeren": "Sinngemäß in Deal-Foren: Flexibel beim Tag sein bringt mehr als Ticket-Splitting. Stiftung Warentest bestätigt: Splitting sparte auf zehn Strecken im Schnitt nur ca. 7 €.",
  "einzigartig": {
   "was_nur_er_kann": "Ein voller BahnCard-Rabatt für einen Bruchteil des Jahrespreises – passend für eine einzelne teure Reise.",
   "gegenueber": "Ticket-Splitting-Tools (Better Bahn): laut test.de meist nur wenige Euro, teils sogar teurer.",
   "beleg": "bahn.de Probe-BahnCard 25 (ab 19,90 €, 3 Monate, geht in Abo über); test.de „Ticket-Splitting lohnt sich nicht“."
  },
  "links": L(("bahn.de – Probe-BahnCard 25", "https://www.bahn.de/angebot/bahncard/bahncard25/probebahncard25"))
 },
 "alternativen": [
  {"produkt": "Super Sparpreis / Sparpreis", "wofuer": "früh buchen, zuggebunden", "preis_ca_eur": 18},
  {"produkt": "Bahnsparer (App)", "wofuer": "Preisalarm und Spartricks für DB-Tickets", "preis_ca_eur": 0},
  {"produkt": "Fernbus (z. B. FlixBus)", "wofuer": "wenn Zeit egal ist", "preis_ca_eur": 10}
 ],
 "worauf_achten": ["Zugbindung bei Sparpreisen (bei Verspätung aufgehoben)", "Abo-Kündigungsfristen (Deutschlandticket, BahnCard)", "BahnCard-Rabatt gilt nicht für das City-Ticket", "Früh buchen (Sparpreise steigen mit der Nachfrage)", "Bei Verspätung Entschädigung beantragen (siehe Kategorie Entschädigung)"],
 "vermeiden": ["Probe-BahnCard vergessen zu kündigen", "Splitting-Apps mit Versprechen wie „bis 84 %“ blind glauben", "Flexpreis ohne BahnCard für planbare Fahrten"],
 "quellen": Q(("bahn.de – FAQ Deutschland-Ticket", "https://www.bahn.de/bahnbusiness/faq/gk/angebot/zeitkarten/deutschland-ticket", "hersteller"),
              ("mobiflip – Deutschlandticket kostet ab Januar 2027 genau 66,80 €", "https://www.mobiflip.de/?p=491441", "presse"),
              ("bahn.de – BahnCard 25", "https://www.bahn.de/angebot/bahncard/bahncard25", "hersteller"),
              ("bahn.de – Probe-BahnCard 25", "https://www.bahn.de/angebot/bahncard/bahncard25/probebahncard25", "hersteller"),
              ("Stiftung Warentest – Ticket-Splitting lohnt sich nicht", "https://www.test.de/Bahnfahren-Ticket-Splitting-lohnt-sich-nicht-6249182-0/", "test")),
 "sicherheit": "belegt",
 "neu_pruefen": "2026-12 (Fahrplanwechsel Mitte Dezember, neue Preise 2027)"
})

# 10 Entschädigung
K.append({
 "id": "entschaedigung-verspaetung",
 "name": "Entschädigung bei Flug- und Bahnverspätung",
 "warum_wichtig": "Bis zu 600 € pro Person bei Flügen und 25–50 % des Bahnpreises stehen einem zu – viele beantragen es nie oder geben 20–30 % an Portale ab.",
 "gral": {
  "produkt": "Selbst fordern + Schlichtungsstelle Reise & Verkehr (söp)", "hersteller": "söp – Schlichtungsstelle für den öffentlichen Personenverkehr",
  "preis_ca_eur": 0, "preis_hinweis": PH + " – für Fahrgäste kostenlos",
  "warum": "Erst selbst bei der Airline fordern; zahlt sie nicht, kann man laut Finanztip nach zwei Monaten die Schlichtungsstelle einschalten – für Verbraucher kostenlos, und man behält 100 % der Entschädigung. Die Ansprüche verjähren in Deutschland nach drei Jahren zum Jahresende (Flüge aus 2023: nur noch bis Ende 2026).",
  "einzigartig": {
   "was_nur_er_kann": "Neutrale Stelle, die die Airline zur Stellungnahme bringt – ohne Provision und ohne Prozesskostenrisiko.",
   "gegenueber": "Fluggasthelfer (Flightright & Co.): behalten bei Erfolg ca. 20–30 % plus Mehrwertsteuer, bei Klage teils bis ca. 50 %.",
   "beleg": "Finanztip Fluggasthelfer-Vergleich 04/2026; Europäisches Verbraucherzentrum (EVZ); biallo."
  },
  "links": L(("söp – Schlichtungsstelle", "https://soep-online.de/"))
 },
 "preis_leistung": {
  "produkt": "Bahn-Entschädigung im DB Navigator / bahn.de-Konto", "preis_ca_eur": 0, "preis_hinweis": PH,
  "warum": "Ab 60 Minuten Verspätung am Ziel gibt es 25 %, ab 120 Minuten 50 % des Fahrpreises – online in wenigen Minuten beantragt, wenn das Ticket digital gekauft wurde. Ausgezahlt wird ab über 4 €; bei Zeitkarten gibt es Pauschalen. Antrag innerhalb von drei Monaten stellen.",
  "links": L(("bahn.de – Fahrgastrechte", "https://www.bahn.de/service/informationen-buchung/fahrgastrechte"), ("bahn.de – Wie beantrage ich Entschädigung?", "https://www.bahn.de/faq/wie-kann-ich-meine-entschaedigung-beantragen"))
 },
 "geheimtipp": {
  "produkt": "Online-Klageportal des Bundesjustizministeriums für Fluggastrechte", "preis_ca_eur": 0, "preis_hinweis": PH + " – Prüfung gratis; bei Klage Gerichtskostenvorschuss",
  "warum": "Unter service.justiz.de/fluggastrechte gibt man die Flugdaten ein, bekommt eine automatische Prüfung und kann direkt online klagen – ohne Anwalt und ohne Provision. Gestartet am 27.03.2025 als Pilot mit sieben Gerichten an den großen Flughäfen (u. a. Frankfurt, München, Berlin, Düsseldorf). Man braucht ein „Mein Justizpostfach“ (Online-Ausweis/BundID).",
  "worauf_die_leute_schwoeren": "Sinngemäß in Deal-Foren: Bei klaren Fällen nie 30 % an Portale abgeben – erst selbst fordern, dann Schlichtung, dann das Justizportal.",
  "einzigartig": {
   "was_nur_er_kann": "Die volle Entschädigung (bis 600 €) gerichtlich durchsetzen, ohne Anwalt und ohne dass ein Portal mitverdient.",
   "gegenueber": "Flightright, EUclaim & Co. (Provision); söp (Schlichtung, kein Urteil).",
   "beleg": "beck-aktuell, haufe, aerotelegraph: BMJ-Portal, Start 27.03.2025, 7 Pilotgerichte; Gerichtskostenvorschuss und Kostenrisiko trägt der Kläger."
  },
  "links": L(("Justizportal – Fluggastrechte", "https://service.justiz.de/fluggastrechte"))
 },
 "alternativen": [
  {"produkt": "Flightright / Fluggasthelfer", "wofuer": "wenn man keinen Aufwand will – ca. 20–30 % Provision", "preis_ca_eur": 0},
  {"produkt": "Europäisches Verbraucherzentrum (EVZ)", "wofuer": "kostenlose Hilfe bei ausländischen Airlines", "preis_ca_eur": 0}
 ],
 "worauf_achten": ["Verspätung am ENDziel zählt", "Belege sichern (Bordkarte, Screenshot der Anzeige)", "Fristen: Bahn 3 Monate, Flug 3 Jahre zum Jahresende", "Außergewöhnliche Umstände (Unwetter, Streik Dritter) können Anspruch ausschließen", "Gutschein statt Geld nicht annehmen, wenn man Geld will"],
 "vermeiden": ["Bei klaren Fällen sofort ein Portal beauftragen", "Erstattung und Entschädigung verwechseln (beides kann zustehen)", "Fristen verpassen"],
 "quellen": Q(("Finanztip – Fluggasthelfer-Vergleich 04/2026", "https://finanztip.de/fluggasthelfer/", "test"),
              ("EVZ – Fluggastrechte einfach erklärt", "https://www.evz.de/reisen-verkehr/reiserecht/flugzeug/fluggastrechte.html", "presse"),
              ("beck-aktuell – BMJ testet Online-Klagetool für Fluggastrechte", "https://www.beck-aktuell.de/daily/meldung/detail/bmj-test-online-klagetool-fluggastrechte", "presse"),
              ("haufe – BMJ startet Online-Tool für Fluggastrechte", "https://www.haufe.de/recht/bmj-startet-eigenes-online-tool-fuer-fluggastrechte_226_645916.html", "presse"),
              ("Verbraucherzentrale Niedersachsen – Rechte bei Zugausfällen", "https://www.verbraucherzentrale-niedersachsen.de/themen/freizeit-reise/bahnstreik-ihre-rechte-bei-zugausfaellen-verspaetungen", "presse"),
              ("bahn.de – Fahrgastrechte", "https://www.bahn.de/service/informationen-buchung/fahrgastrechte", "hersteller"),
              ("Stiftung Warentest – Fahrgastrechte Bahn", "https://www.test.de/Zugverspaetung-Entschaedigung-online-beantragen-so-gehts-5385235-0/", "test")),
 "sicherheit": "belegt",
 "neu_pruefen": "2027-06 (EU-Reform der Fluggastrechte in Beratung; Status des Justizportals prüfen)"
})

# 11 Gutscheine
K.append({
 "id": "gutscheine",
 "name": "Gutschein-Tricks",
 "warum_wichtig": "Die meisten Gutscheinseiten listen abgelaufene Codes – wer weiß, wo funktionierende Codes wirklich herkommen, spart ohne Zeitverlust.",
 "gral": {
  "produkt": "mydealz (Community-Dealportal)", "hersteller": "mydealz / Pepper Media",
  "preis_ca_eur": 0, "preis_hinweis": PH,
  "warum": "Angebote und Codes werden von der Community gepostet, bewertet („heiß/kalt“) und in den Kommentaren geprüft – abgelaufene Deals werden markiert. In einem Vergleich fand mydealz Codes, die andere Portale nicht hatten. Dazu Stichwort-Alarme für gewünschte Produkte.",
  "einzigartig": {
   "was_nur_er_kann": "Menschen prüfen die Codes in Echtzeit und schreiben, ob sie funktionieren – statt automatisch gesammelter Listen.",
   "gegenueber": "Klassische Gutscheinportale: laut wissen.de oft schlecht gepflegt, automatisch gesammelt, mit abgelaufenen Codes.",
   "beleg": "wissen.de „Warum viele Gutscheincodes scheitern“; notebookcheck/Warenvergleich (2017): mydealz mit Codes, die anderen fehlten."
  },
  "links": L(("mydealz", "https://www.mydealz.de/"))
 },
 "preis_leistung": {
  "produkt": "Newsletter-/Neukundenrabatt direkt beim Shop", "preis_ca_eur": 0, "preis_hinweis": PH,
  "warum": "Viele Shops geben für die Newsletter-Anmeldung oder das erste Konto einen Rabatt (häufig 5–15 %, aus_wissen). Eine Umfrage der Verbraucherzentrale NRW bei 110 Firmen zeigte: Manche Codes sind nur über Gutscheinportale bekannt, funktionierten aber an der Kasse – nachfragen lohnt sich.",
  "links": L(("Verbraucherzentrale Berlin – Rabatte", "https://verbraucherzentrale-berlin.de/node/53653"))
 },
 "geheimtipp": {
  "produkt": "Warenkorb-liegen-lassen-Trick", "preis_ca_eur": 0, "preis_hinweis": PH,
  "warum": "Eingeloggt Waren in den Warenkorb legen und nicht kaufen: Manche Shops schicken nach Stunden oder Tagen eine Erinnerung mit Rabattcode, um den Kauf doch noch zu retten. Funktioniert nicht überall, kostet aber nur Geduld.",
  "worauf_die_leute_schwoeren": "Sinngemäß in Spar-Communitys: Bei Mode-, Möbel- und Technikshops klappt es oft; bei Amazon nicht. (teilweise aus_wissen)",
  "einzigartig": {
   "was_nur_er_kann": "Erzeugt einen persönlichen Code, der auf keiner Gutscheinseite steht.",
   "gegenueber": "Öffentliche Codes (oft abgelaufen oder ausgeschlossen).",
   "beleg": "PC-Welt – „Warenkorb öffnen und dann warten“."
  },
  "links": L(("PC-Welt – Warenkorb öffnen und warten", "https://www.pcwelt.de/article/2548990/so-sparen-sie-beim-online-shopping-warenkorb-oeffnen-und-dann-warten.html"))
 },
 "alternativen": [
  {"produkt": "Cashback-Portal statt Code", "wofuer": "wenn kein Code klappt (siehe Kategorie Cashback)", "preis_ca_eur": 0},
  {"produkt": "Shop-Apps mit App-Coupons", "wofuer": "Rabatte nur in der App (Lidl Plus, Händler-Apps)", "preis_ca_eur": 0}
 ],
 "worauf_achten": ["Bedingungen: Mindestbestellwert, Zeitraum, Ausschlüsse", "Groß-/Kleinschreibung beim Code", "Einmal- oder Mehrfachcode", "Code kann Cashback ungültig machen", "Preis mit Code trotzdem im Preisvergleich prüfen"],
 "vermeiden": ["Gutscheinseiten mit Pop-ups und „Code anzeigen“-Weiterleitungen", "Browser-Erweiterungen, die Cashback überschreiben", "Für einen Code mehr kaufen als geplant"],
 "quellen": Q(("wissen.de – Warum viele Gutscheincodes scheitern", "https://www.wissen.de/warum-viele-gutscheincodes-im-internet-scheitern", "presse"),
              ("test.de – Rabattgutscheine im Internet: gute Deals erkennen", "https://www.test.de/Rabattgutscheine-im-Internet-Gute-Deals-erkennen-4212011-0/", "test"),
              ("PC-Welt – Warenkorb öffnen und dann warten", "https://www.pcwelt.de/article/2548990/so-sparen-sie-beim-online-shopping-warenkorb-oeffnen-und-dann-warten.html", "presse"),
              ("notebookcheck – Gutscheinseiten: Bei diesen Portalen gibt es die besten Rabatte", "https://www.notebookcheck.com/Gutscheinseiten-Bei-diesen-Portalen-gibt-es-die-besten-Rabatte.264390.0.html", "test")),
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-11 (vor Black Friday)"
})

# 12 Lebensmittel
K.append({
 "id": "lebensmittel-retten",
 "name": "Lebensmittel günstig retten",
 "warum_wichtig": "Bäckereien, Restaurants und Supermärkte geben Ware vom Tag zum Bruchteil ab – gut für den Geldbeutel und gegen Verschwendung.",
 "gral": {
  "produkt": "Too Good To Go (App)", "hersteller": "Too Good To Go (Dänemark)",
  "preis_ca_eur": 4, "preis_hinweis": PH + " – Überraschungstüte meist ca. 3,50–5 €",
  "warum": "Überraschungstüten von Bäckern, Restaurants, Supermärkten und sogar Baumärkten, meist für 3,50–5 €; der Warenwert soll laut Anbieter mindestens das Dreifache betragen. Laut Too Good To Go über 19 Millionen Nutzer und rund 26.000 Partnerbetriebe in Deutschland – fast überall in Reichweite.",
  "einzigartig": {
   "was_nur_er_kann": "Das mit Abstand dichteste Netz an Abholstellen in Deutschland – ein Rettungs-Angebot ist fast in jeder Straße.",
   "gegenueber": "Kleinere Rettungs-Apps und lokale Initiativen: deutlich weniger Partner (aus_wissen).",
   "beleg": "Too Good To Go Presse (19 Mio. Nutzer, ~26.000 Partner); monsterdealz (3,50–5 €, Warenwert laut Anbieter ≥ 3×)."
  },
  "links": L(("Too Good To Go", "https://www.toogoodtogo.com/de"))
 },
 "preis_leistung": {
  "produkt": "foodsharing (Fairteiler und Abholungen)", "preis_ca_eur": 0, "preis_hinweis": PH_W,
  "warum": "Komplett kostenlos: Ehrenamtliche holen übrige Lebensmittel bei Betrieben ab und verteilen sie; öffentliche „Fairteiler“-Regale kann jeder nutzen. Weniger planbar, aber gratis.",
  "links": L(("foodsharing", "https://foodsharing.de/"))
 },
 "geheimtipp": {
  "produkt": "Too Good To Go – auf gut bewertete Betriebe filtern + Pakete", "preis_ca_eur": 4, "preis_hinweis": PH,
  "warum": "Der Unterschied zwischen einer enttäuschenden und einer großartigen Tüte ist fast immer der Betrieb. Wer nur Betriebe mit sehr guter Bewertung abonniert und als Favorit markiert, bekommt Benachrichtigungen, sobald neue Tüten online sind. Zusätzlich gibt es reduzierte Pakete mit Überhängen aus dem Handel.",
  "worauf_die_leute_schwoeren": "Sinngemäß: Bäckereien kurz vor Ladenschluss und Hotel-Frühstücksbuffets sind die besten Tüten; große Supermarktketten schwanken stark. (aus_wissen)",
  "einzigartig": {
   "was_nur_er_kann": "Favoriten-Benachrichtigung – man ist schneller als andere, wenn die beliebten Tüten freigeschaltet werden.",
   "gegenueber": "Spontan irgendeine Tüte kaufen (keine Garantie auf Qualität oder Warenwert).",
   "beleg": "monsterdealz (Bewertungen zeigen verlässliche Betriebe, keine Garantie für Warenwert); Too Good To Go (Pakete reduziert)."
  },
  "links": L(("Too Good To Go – Überraschungstüte", "https://www.toogoodtogo.com/de/blog/tgtg-ueberraschungstuete"))
 },
 "alternativen": [
  {"produkt": "Reduziert-Aufkleber im Supermarkt (abends, MHD-nah)", "wofuer": "30–50 % auf Ware kurz vor Ablauf (aus_wissen)", "preis_ca_eur": 0},
  {"produkt": "Rettermärkte / Online-Retter-Shops", "wofuer": "Überhänge und Ware mit nahem MHD", "preis_ca_eur": 0}
 ],
 "worauf_achten": ["Bewertung des Betriebs", "Abholzeitfenster", "Allergien (Inhalt ist eine Überraschung)", "Eigene Tasche mitnehmen", "Nicht mehr kaufen, als man essen kann"],
 "vermeiden": ["Tüten nur wegen des Preises kaufen und dann wegwerfen", "Betriebe mit vielen schlechten Bewertungen"],
 "quellen": Q(("Too Good To Go – Presse", "https://www.toogoodtogo.com/de/press/1-5-millionen-gerettete-lebensmittel-pakete-too-good-to-go-eroeffnet-neues-lager-in-deutschland", "hersteller"),
              ("monsterdealz – Too Good To Go 2026", "https://www.monsterdealz.de/magazin/too-good-to-go", "presse"),
              ("Öko-Test – Too Good To Go: Lebensmittel per App retten", "https://www.oekotest.de/essen-trinken/Too-Good-To-Go-Lebensmittel-lassen-sich-per-App-retten_14777_1.html", "test")),
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-06"
})

# 13 Rückgabe/Gewährleistung
K.append({
 "id": "rueckgabe-gewaehrleistung",
 "name": "Rückgaberecht, Widerruf und Gewährleistung",
 "warum_wichtig": "Wer seine Rechte kennt, bekommt kaputte Ware kostenlos repariert oder ersetzt – statt neu zu kaufen oder teure Garantien abzuschließen.",
 "gral": {
  "produkt": "Gesetzliche Gewährleistung: 2 Jahre + 12 Monate Beweislastumkehr", "hersteller": "gesetzlich (BGB), gegenüber dem Verkäufer",
  "preis_ca_eur": 0, "preis_hinweis": PH,
  "warum": "Zwei Jahre ab Übergabe muss der Verkäufer für Mängel geradestehen – egal ob online oder im Laden gekauft. Seit 2022 gilt: Tritt ein Fehler in den ersten 12 Monaten auf, wird vermutet, dass er schon beim Kauf da war; der Händler muss das Gegenteil beweisen. Das ersetzt die meisten bezahlten Garantieverlängerungen.",
  "einzigartig": {
   "was_nur_er_kann": "Kostenlos, automatisch bei jedem Verbraucherkauf und im ersten Jahr mit Beweislast beim Händler.",
   "gegenueber": "Herstellergarantie (freiwillig, Bedingungen frei wählbar), bezahlte Garantieverlängerung an der Kasse.",
   "beleg": "Verbraucherzentrale (Stand Juli 2026) und Verbraucherzentrale Niedersachsen: Beweislastumkehr 12 Monate seit 2022, Gewährleistung 2 Jahre."
  },
  "links": L(("Verbraucherzentrale – Beweislast in den ersten Monaten", "https://www.verbraucherzentrale.de/wissen/vertraege-reklamation/kundenrechte/ursache-eines-mangels-muss-in-den-ersten-monaten-der-haendler-beweisen-13160"))
 },
 "preis_leistung": {
  "produkt": "14 Tage Widerrufsrecht bei Online-Käufen", "preis_ca_eur": 0, "preis_hinweis": PH_W,
  "warum": "Online gekaufte Ware darf man ohne Begründung innerhalb von 14 Tagen widerrufen (Frist startet mit Erhalt). Wichtig: Im Laden gibt es kein gesetzliches Umtauschrecht – dort gilt nur, was der Händler freiwillig anbietet (aus_wissen).",
  "links": L(("Verbraucherzentrale – Verträge & Reklamation", "https://www.verbraucherzentrale.de/vertraege-reklamation"))
 },
 "geheimtipp": {
  "produkt": "Reparatur wählen: ab 31.07.2026 verlängert sie die Gewährleistung um 12 Monate (EU-Recht auf Reparatur)", "preis_ca_eur": 0, "preis_hinweis": PH,
  "warum": "Laut Händlerbund gilt für Käufe ab dem 31.07.2026: Wählt man bei einem Mangel die Reparatur statt eines neuen Geräts, verlängert sich die Gewährleistung einmalig um 12 Monate, und Händler müssen darauf hinweisen. Das passt zur EU-Richtlinie zum Recht auf Reparatur (aus_wissen); vor dem Berufen darauf den aktuellen Stand bei der Verbraucherzentrale prüfen.",
  "worauf_die_leute_schwoeren": "Sinngemäß: Mängel immer schriftlich beim Händler (nicht beim Hersteller) melden, Frist setzen und Kaufbeleg fotografieren. (aus_wissen)",
  "einzigartig": {
   "was_nur_er_kann": "Verlängert den kostenlosen Schutz auf bis zu drei Jahre – ohne eine bezahlte Garantie.",
   "gegenueber": "Ersatzgerät wählen (Gewährleistung läuft normal weiter), Garantieverlängerung kaufen.",
   "beleg": "Händlerbund – Gewährleistungsrecht (Käufe ab 31.07.2026); EU-Richtlinie Recht auf Reparatur (aus_wissen, nicht live gegen das Gesetzblatt geprüft)."
  },
  "links": L(("Händlerbund – Gewährleistung", "https://www.haendlerbund.de/de/ratgeber/recht/3750-gewaehrleistung"))
 },
 "alternativen": [
  {"produkt": "Musterbriefe der Verbraucherzentrale", "wofuer": "Mängelanzeige und Fristsetzung", "preis_ca_eur": 0},
  {"produkt": "Universalschlichtungsstelle des Bundes", "wofuer": "kostenlose Schlichtung bei Streit mit Händlern (aus_wissen)", "preis_ca_eur": 0}
 ],
 "worauf_achten": ["Kaufbeleg aufbewahren (Foto genügt meist)", "Mangel beim Verkäufer melden, nicht beim Hersteller", "Schriftlich mit Frist", "Widerrufsfrist (14 Tage) und Rücksendekosten-Regel des Shops", "Garantie und Gewährleistung nicht verwechseln"],
 "vermeiden": ["Garantieverlängerung an der Kasse kaufen", "Im Laden auf ein Umtauschrecht pochen, das es gesetzlich nicht gibt", "Sich vom Händler an den Hersteller abschieben lassen"],
 "quellen": Q(("Verbraucherzentrale Niedersachsen – Irrtümer zu Gewährleistung und Garantie", "https://www.verbraucherzentrale-niedersachsen.de/themen/kaufen-reklamieren/produkte-kaufen/typische-irrtuemer-zu-gewaehrleistung-garantie-diese-fehler-koennen-sie-vermeiden", "presse"),
              ("Verbraucherzentrale – Ursache eines Mangels muss der Händler beweisen", "https://www.verbraucherzentrale.de/wissen/vertraege-reklamation/kundenrechte/ursache-eines-mangels-muss-in-den-ersten-monaten-der-haendler-beweisen-13160", "presse"),
              ("Händlerbund – Gewährleistungsrecht", "https://www.haendlerbund.de/de/ratgeber/recht/3750-gewaehrleistung", "presse"),
              ("IT-Recht Kanzlei – Gewährleistung: wer muss den Mangel beweisen", "https://www.it-recht-kanzlei.de/gewaehrleistung-wer-muss-mangel-beweisen.html", "presse")),
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-01 (Umsetzung Recht auf Reparatur prüfen)"
})

DATEN = {
 "bereich": "Spartipps und Lebenshacks in Deutschland 2026",
 "stand": "Nov 2026",
 "hinweise": [
  "Preise sind ca.-Werte, Stand Nov 2026; Tarife und Aktionen ändern sich oft – vor dem Abschluss beim Anbieter prüfen.",
  "Recherche über Websuche (Auszüge); finanztip.de, adac.de und mydealz.de konnten in dieser Umgebung nicht direkt geöffnet werden. Reddit-Threads wurden nicht live gelesen – „worauf_die_leute_schwoeren“ fasst Deal-Foren und Fachpresse sinngemäß zusammen, Unbelegtes ist als aus_wissen markiert.",
  "Links ohne Affiliate. Bei Diensten und Rechten (Tarife, Gesetze, Apps) gibt es keinen sinnvollen Amazon-Link, darum dort nur Hersteller-/Behördenseiten.",
  "Keine Bilder: keine passend frei lizenzierten Bilder geprüft."
 ],
 "kategorien": K
}

os.makedirs(os.path.dirname(ZIEL), exist_ok=True)
with open(ZIEL, "w", encoding="utf-8") as f:
    json.dump(DATEN, f, ensure_ascii=False, indent=1)
print(ZIEL, len(K), "Kategorien")
