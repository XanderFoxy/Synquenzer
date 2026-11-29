# Teil 1 der Kategorien fuer apps.json (Notizen bis Sicherheitsschluessel)
def L(shop, url):
    return {"shop": shop, "url": url}

def Q(titel, url, art):
    return {"titel": titel, "url": url, "art": art}

def AZ(suche):
    return L("Amazon.de (Suche)", "https://www.amazon.de/s?k=" + suche.replace(" ", "+"))

KAT1 = [
 {
  "id": "notizen",
  "name": "Notizen & zweites Gehirn",
  "warum_wichtig": "Hier landet alles, was man nicht vergessen will – wer früh ein offenes System wählt, muss nie wieder mühsam umziehen.",
  "gral": {
   "produkt": "Obsidian",
   "hersteller": "Dynalist Inc. (Obsidian)",
   "preis_ca_eur": 0,
   "preis_hinweis": "ca., Stand Nov 2026: Programm gratis, seit 20.02.2025 auch für die Arbeit ohne Lizenzpflicht; optional Obsidian Sync ca. 4 $/Monat bei Jahreszahlung (rund 42 €/Jahr), Publish ca. 8 $/Monat.",
   "warum": "Jede Notiz ist eine normale Markdown-Textdatei in einem Ordner auf dem eigenen Gerät – lesbar mit jedem Editor, auch wenn es die Firma irgendwann nicht mehr gibt. Notizen verlinkt man mit [[Doppelklammern]], sieht die Zusammenhänge als Graph und erweitert das Programm mit Tausenden Community-Plugins. Läuft offline, startet schnell, gibt es für Windows, Mac, Linux, iPhone und Android. Testberichte 2026 nennen es durchweg die stärkste Wahl für reine Notizen und persönliche Wissensdatenbanken.",
   "einzigartig": {
    "was_nur_er_kann": "Eine voll verknüpfte Wissensdatenbank mit riesigem Plugin-Ökosystem, die trotzdem nur aus gewöhnlichen Markdown-Dateien in einem eigenen Ordner besteht – keine Datenbank, kein Zwang zur Cloud.",
    "gegenueber": "Notion, Evernote und OneNote speichern in eigenen Formaten auf eigenen Servern; Joplin und Logseq nutzen zwar Markdown, haben aber ein deutlich kleineres Erweiterungs-Angebot (aus_wissen).",
    "beleg": "Obsidian-Preisseite und Blog „Obsidian is now free for work“ (Feb 2025); Vergleichstests 2026 (tech-insider, dev.to) heben Local-first-Speicherung und Anpassbarkeit hervor."
   },
   "links": [L("Hersteller", "https://obsidian.md"), L("Preise", "https://obsidian.md/pricing")]
  },
  "preis_leistung": {
   "produkt": "Joplin",
   "hersteller": "Joplin (Open Source, Laurent Cozic)",
   "preis_ca_eur": 0,
   "preis_hinweis": "ca., Stand Nov 2026: komplett gratis; optional bezahltes Joplin Cloud (aus_wissen).",
   "warum": "Open Source, für alle Plattformen, mit Web-Clipper. Der Clou: Synchronisierung über einen Speicher, den man ohnehin hat (Nextcloud, Dropbox, OneDrive, WebDAV) – Ende-zu-Ende-verschlüsselt und ohne Aufpreis. Damit bekommt man das, wofür andere ein Sync-Abo verlangen, für 0 €.",
   "links": [L("Hersteller", "https://joplinapp.org")]
  },
  "geheimtipp": {
   "produkt": "Anytype",
   "hersteller": "Any Association (Anytype)",
   "preis_ca_eur": 0,
   "preis_hinweis": "ca., Stand Nov 2026: lokale Nutzung gratis inkl. Gerät-zu-Gerät-Sync; bezahlte Stufen für mehr Online-Backup-Speicher, Preise je nach Quelle unterschiedlich – auf anytype.io prüfen.",
   "warum": "Bietet die Datenbanken, Tabellen, Kanban-Boards und verknüpften „Objekte“, für die man Notion liebt – aber alles liegt zuerst verschlüsselt auf dem eigenen Gerät. Synchronisiert wird Ende-zu-Ende-verschlüsselt über Backup-Knoten in der EU, im lokalen WLAN direkt von Gerät zu Gerät oder über einen eigenen Server. Für 0 € also Notion-Komfort mit Obsidian-Datenhoheit.",
   "einzigartig": {
    "was_nur_er_kann": "Notion-artige Datenbanken mit Beziehungen und Ansichten, komplett lokal gespeichert und Ende-zu-Ende-verschlüsselt, mit Peer-to-Peer-Sync im eigenen Netz auch ohne Internet.",
    "gegenueber": "Notion: Daten unverschlüsselt auf Notion-Servern; Obsidian: Tabellenansichten (Bases) und Plugins, aber kein Objekt-/Beziehungsmodell; Joplin: gar keine Datenbanken (aus_wissen).",
    "beleg": "Reviews 2026 (makerstack, aisotools, fabric.so): Local-first, verschlüsselte lokale Datenbank, P2P- und EU-Backup-Sync; kein Web-Client."
   },
   "worauf_die_leute_schwoeren": "In PKM-Foren gilt Anytype sinngemäß als „das Notion für Leute, die ihre Daten nicht hergeben wollen“; gelobt werden Offline-Fähigkeit und Verschlüsselung, kritisiert die Lernkurve und der fehlende Web-Zugang (aus_wissen).",
   "links": [L("Hersteller", "https://anytype.io")]
  },
  "alternativen": [
   {"produkt": "Notion", "wofuer": "Team-Wikis, Projektdatenbanken, Zusammenarbeit online", "preis_ca_eur": 0},
   {"produkt": "Apple Notizen", "wofuer": "schnelles Festhalten auf iPhone/Mac, gratis vorinstalliert", "preis_ca_eur": 0},
   {"produkt": "Google Keep", "wofuer": "Zettel, Einkaufslisten, Erinnerungen auf Android", "preis_ca_eur": 0},
   {"produkt": "Logseq", "wofuer": "Gliederungs-/Tagebuch-Notizen, Open Source", "preis_ca_eur": 0},
   {"produkt": "Microsoft OneNote", "wofuer": "handschriftliche Notizen mit Stift, Schule/Uni", "preis_ca_eur": 0}
  ],
  "worauf_achten": [
   "Offenes Format bzw. vollständiger Export (Markdown), damit man nie festsitzt",
   "Funktioniert offline und auf allen eigenen Geräten",
   "Verschlüsselung beim Sync, wenn private Inhalte drin sind",
   "Schnelle Suche und Verknüpfungen zwischen Notizen",
   "Kosten für Sync über Jahre gerechnet"
  ],
  "vermeiden": [
   "Evernote: Gratisversion stark beschnitten (1 Notizbuch, 50 Notizen) und mehrere Preiserhöhungen seit der Übernahme 2023 (aus_wissen)",
   "Sensible Tagebücher oder Gesundheitsdaten in Cloud-Notizen ohne Ende-zu-Ende-Verschlüsselung",
   "Apps ohne vernünftigen Export – der Umzug nach Jahren wird sonst zur Qual"
  ],
  "quellen": [
   Q("Obsidian – Preise", "https://obsidian.md/pricing", "hersteller"),
   Q("Obsidian ist jetzt kostenlos für die Arbeit", "https://obsidian.md/blog/free-for-work/", "hersteller"),
   Q("Best Note-Taking Apps 2026: Tested and Ranked", "https://tech-insider.org/ca/best-note-taking-apps/", "test"),
   Q("Obsidian Review 2026 nach 3 Jahren", "https://dev.to/onsen/obsidian-review-2026-honest-opinion-after-3-years-1pif", "presse"),
   Q("Joplin vs. Obsidian 2026", "https://clickup.com/blog/joplin-vs-obsidian/", "presse"),
   Q("Anytype Review 2026", "https://makerstack.co/reviews/anytype-review/", "test")
  ],
  "sicherheit": "teilweise",
  "neu_pruefen": "2027-06 (Sync-Preise von Obsidian und Anytype)"
 },
 {
  "id": "aufgaben",
  "name": "Aufgaben & To-do",
  "warum_wichtig": "Ein Kopf, der sich nichts merken muss, ist frei – aber nur, wenn man der Liste wirklich vertraut und sie überall dabei hat.",
  "gral": {
   "produkt": "Todoist (Pro)",
   "hersteller": "Doist",
   "preis_ca_eur": 55,
   "preis_hinweis": "ca., Stand Nov 2026: Pro seit 10.12.2025 60 $/Jahr bzw. 7 $/Monat; brauchbare Gratisversion vorhanden.",
   "warum": "Die beste Schnelleingabe: Man tippt „Müll rausbringen jeden 2. Dienstag 19 Uhr #Haushalt“ und Todoist erkennt Datum, Wiederholung und Projekt. Läuft auf allen Plattformen inklusive Web, Uhr und Browser-Erweiterung, hat starke Filter und eine offene Schnittstelle. Neu ist „Ramble“: frei ins Handy sprechen, die App macht daraus einzelne Aufgaben – laut Testbericht in 38 Sprachen.",
   "einzigartig": {
    "was_nur_er_kann": "Ramble: Man redet einfach drauflos („morgen Zahnarzt anrufen, Freitag Geschenk für Mama, nächste Woche Reifen wechseln“), und Todoist zerlegt das in mehrere getrennte Aufgaben mit Datum und Projekt.",
    "gegenueber": "TickTick, Microsoft To Do und Things 3 nehmen per Diktat nur eine Aufgabe pro Eingabe auf; eine KI-Zerlegung in mehrere Aufgaben gibt es dort nicht in dieser Form (aus_wissen).",
    "beleg": "Todoist-Hilfe zur Preisänderung 2025; morgen.so-Preisübersicht 2026 zu Ramble (38 Sprachen, auf Google Gemini aufgebaut)."
   },
   "links": [L("Hersteller", "https://www.todoist.com"), L("Preise", "https://www.todoist.com/pricing")]
  },
  "preis_leistung": {
   "produkt": "Microsoft To Do",
   "hersteller": "Microsoft",
   "preis_ca_eur": 0,
   "preis_hinweis": "ca., Stand Nov 2026: komplett gratis mit Microsoft-Konto (aus_wissen).",
   "warum": "Ohne Werbung, ohne Abo, auf Windows, Mac, iPhone, Android und im Web. „Mein Tag“ baut jeden Morgen eine frische Tagesliste, Listen lassen sich mit Familie teilen, und die Aufgaben tauchen auch in Outlook auf. Für die meisten privaten Listen reicht das völlig (aus_wissen).",
   "links": [L("Hersteller", "https://to-do.office.com")]
  },
  "geheimtipp": {
   "produkt": "TickTick (Premium)",
   "hersteller": "Appest Inc. (TickTick)",
   "preis_ca_eur": 32,
   "preis_hinweis": "ca., Stand Nov 2026: Premium ca. 35,99 $/Jahr; Gratisversion vorhanden.",
   "warum": "Kostet weniger als Todoist Pro, packt aber Kalenderansicht, Pomodoro-Timer mit Zeiterfassung, Gewohnheits-Tracker und Eisenhower-Matrix in eine einzige App. Wer sonst drei Apps (Aufgaben, Fokus-Timer, Habit-Tracker) bräuchte, spart sich zwei Abos.",
   "einzigartig": {
    "was_nur_er_kann": "Aufgabenliste, Kalender, Pomodoro-Fokus-Timer und Gewohnheits-Tracker in einer App mit gemeinsamer Statistik.",
    "gegenueber": "Todoist hat weder Pomodoro-Timer noch Gewohnheits-Tracker; Things 3 und Microsoft To Do ebenfalls nicht.",
    "beleg": "Testbericht 2026 (dev.to/onsen): TickTick hat eingebaute Zeiterfassung und Pomodoro, die Todoist fehlen; toolfinder: r/productivity tendiert zu TickTick für mehr Funktionen ohne Aufpreis."
   },
   "worauf_die_leute_schwoeren": "In r/productivity sinngemäß: „Todoist ist eleganter, aber TickTick kann mehr für weniger Geld“ – vor allem der Kalender und der Pomodoro-Timer werden gelobt.",
   "links": [L("Hersteller", "https://ticktick.com")]
  },
  "alternativen": [
   {"produkt": "Things 3", "wofuer": "schönste To-do-App, nur Apple, Einmalkauf (Mac ca. 50 €, iPhone ca. 10 €)", "preis_ca_eur": 60},
   {"produkt": "Apple Erinnerungen", "wofuer": "gratis, mit Siri und geteilten Einkaufslisten", "preis_ca_eur": 0},
   {"produkt": "Google Tasks", "wofuer": "gratis, eingebaut in Gmail und Google Kalender", "preis_ca_eur": 0},
   {"produkt": "Sunsama / Akiflow", "wofuer": "Tagesplanung mit Zeitblöcken für Vielbeschäftigte (teuer)", "preis_ca_eur": 200}
  ],
  "worauf_achten": [
   "Läuft auf allen Geräten, die man nutzt (auch Web/PC)",
   "Schnelle Eingabe mit Datums-Erkennung",
   "Wiederkehrende Aufgaben und Erinnerungen, die zuverlässig klingeln",
   "Geteilte Listen für Familie oder WG",
   "Export, falls man später wechselt"
  ],
  "vermeiden": [
   "Große Projektmanagement-Tools (ClickUp, Asana) für private Listen – man pflegt dann mehr das System als die Aufgaben",
   "Kleine Ein-Personen-Apps ohne Export: Wird die App eingestellt, sind die Listen weg",
   "Mehrere Aufgaben-Apps parallel – Vertrauen entsteht nur mit einer einzigen Liste"
  ],
  "quellen": [
   Q("Todoist Pro pricing update 2025", "https://www.todoist.com/help/articles/todoist-pro-pricing-update-in-2025-bxBvHZuJZ", "hersteller"),
   Q("Todoist Pricing 2026 (morgen.so)", "https://morgen.so/blog-posts/todoist-pricing", "presse"),
   Q("Todoist vs. TickTick 2026 (Asian Efficiency)", "https://www.asianefficiency.com/task-management/todoist-vs-ticktick/", "test"),
   Q("Todoist Review 2026 nach täglicher Nutzung", "https://dev.to/onsen/todoist-review-2026-honest-opinion-after-daily-use-moe", "presse"),
   Q("Best Todoist Alternatives 2026 (Reddit-Tendenz)", "https://toolfinder.com/alternatives/todoist", "reddit")
  ],
  "sicherheit": "teilweise",
  "neu_pruefen": "2027-03 (Preise, KI-Funktionen)"
 },
 {
  "id": "passwort-manager",
  "name": "Passwort-Manager",
  "warum_wichtig": "Das wichtigste Sicherheitswerkzeug überhaupt: ein langes, einzigartiges Passwort pro Konto – ohne dass man sich ein einziges davon merken muss.",
  "gral": {
   "produkt": "1Password (Einzelperson)",
   "hersteller": "AgileBits Inc.",
   "preis_ca_eur": 42,
   "preis_hinweis": "ca., Stand Nov 2026: seit 27.03.2026 47,88 $/Jahr (vorher 35,88 $), Familie 71,88 $/Jahr für 5 Personen; in der EU wird das Abo gekündigt, wenn man der Preiserhöhung nicht zustimmt.",
   "warum": "Gilt in fast allen Vergleichen als das ausgereifteste Paket: sehr gute Apps auf allen Systemen, zuverlässiges Ausfüllen, Passkeys, und „Watchtower“ warnt vor geleakten, schwachen oder doppelten Passwörtern. Zusätzlich zum Master-Passwort schützt ein geheimer 34-stelliger Schlüssel den Tresor – ein gestohlener Datensatz ist damit praktisch nicht knackbar (aus_wissen). Kein Gratis-Tarif.",
   "einzigartig": {
    "was_nur_er_kann": "Reisemodus: Vor einer Grenzkontrolle schaltet man ihn ein, und alle Tresore, die nicht als „reisesicher“ markiert sind, werden vom Gerät entfernt – als hätte es sie nie gegeben; danach mit einem Klick zurück.",
    "gegenueber": "Bitwarden, Proton Pass, KeePassXC und Apple Passwörter haben keine vergleichbare Funktion (aus_wissen).",
    "beleg": "1Password-Funktionsbeschreibung Travel Mode (aus_wissen); Vergleich tech-insider 2026: 1Password gewinnt bei Feinschliff und Ökosystem."
   },
   "links": [L("Hersteller", "https://1password.com")]
  },
  "preis_leistung": {
   "produkt": "Bitwarden (Gratis bzw. Premium)",
   "hersteller": "Bitwarden Inc.",
   "preis_ca_eur": 17,
   "preis_hinweis": "ca., Stand Nov 2026: Gratisversion unbegrenzt; Premium seit Jan 2026 19,80 $/Jahr (vorher 10 $) inkl. 5 GB Speicher, Familie 47,88 $/Jahr.",
   "warum": "Schon die Gratisversion erlaubt unbegrenzt viele Passwörter auf unbegrenzt vielen Geräten – das bietet kaum jemand. Open Source, regelmäßig extern geprüft, Passkeys, und wer will, kann den Server sogar selbst betreiben. Stiftung Warentest nennt Bitwarden unter den sicheren quelloffenen Passwort-Managern.",
   "links": [L("Hersteller", "https://bitwarden.com"), L("Preise", "https://bitwarden.com/pricing/")]
  },
  "geheimtipp": {
   "produkt": "Proton Pass (Plus)",
   "hersteller": "Proton AG (Schweiz)",
   "preis_ca_eur": 24,
   "preis_hinweis": "ca., Stand Nov 2026: Plus nach Preissenkung 1,99 $/Monat bei Jahreszahlung (23,88 $/Jahr); Gratisversion mit 10 E-Mail-Aliasen.",
   "warum": "Etwa die Hälfte von 1Password, aber mit eingebautem 2FA-Code-Generator und unbegrenzt vielen Wegwerf-E-Mail-Adressen: Bei jeder neuen Anmeldung erzeugt man eine eigene Adresse, die an das echte Postfach weiterleitet. Gibt es ein Datenleck oder Spam, schaltet man genau diese eine Adresse ab. Open Source, extern geprüft, Schweizer Firma.",
   "einzigartig": {
    "was_nur_er_kann": "Wegwerf-E-Mail-Aliase direkt im Anmeldeformular jeder Webseite anlegen – unbegrenzt und ohne zusätzlichen Dienst oder Konto.",
    "gegenueber": "Bitwarden und 1Password können Aliase nur über einen externen Dienst (SimpleLogin, addy.io, Fastmail) erzeugen; KeePassXC gar nicht.",
    "beleg": "Proton-Ankündigung der Preissenkung (Neowin, BGR); allaboutcookies-Vergleich Proton Pass vs. Bitwarden 2026; Free: 10 Aliase, Plus: unbegrenzt."
   },
   "worauf_die_leute_schwoeren": "Auf Reddit sinngemäß: „Bitwarden ist der vernünftige Standard – Proton Pass, wenn man ohnehin Proton nutzt oder die Aliase will“; 1Password gilt als die bequemste, aber teuerste Wahl (aus_wissen).",
   "links": [L("Hersteller", "https://proton.me/pass"), L("Preise", "https://proton.me/pass/pricing")]
  },
  "alternativen": [
   {"produkt": "KeePassXC", "wofuer": "komplett offline, Tresor als eigene Datei, gratis und Open Source", "preis_ca_eur": 0},
   {"produkt": "Apple Passwörter", "wofuer": "gratis, wer nur Apple-Geräte nutzt", "preis_ca_eur": 0},
   {"produkt": "Google Passwortmanager", "wofuer": "gratis in Chrome und Android", "preis_ca_eur": 0},
   {"produkt": "Bitwarden Familie", "wofuer": "bis zu 6 Personen für ca. 41 €/Jahr", "preis_ca_eur": 41}
  ],
  "worauf_achten": [
   "Zero-Knowledge-Verschlüsselung: Der Anbieter kann den Tresor nicht lesen",
   "Externe Sicherheitsprüfungen bzw. offener Quellcode",
   "Passkey-Unterstützung und gutes automatisches Ausfüllen auf dem Handy",
   "Notfallzugang für Angehörige und vollständiger Export",
   "Verlängerungspreis, nicht nur der Lockpreis im ersten Jahr"
  ],
  "vermeiden": [
   "LastPass: Einbruch 2022, bei dem verschlüsselte Kundentresore gestohlen wurden; später wurden Krypto-Diebstähle damit in Verbindung gebracht (aus_wissen)",
   "Passwörter nur im Browser ohne Gerätesperre speichern",
   "Das Master-Passwort irgendwo digital notieren – auf Papier an einem sicheren Ort ist besser"
  ],
  "quellen": [
   Q("Bitwarden erhöht Preise für Premium und Families (Jan 2026)", "https://alternativeto.net/news/2026/1/bitwarden-enhances-premium-and-families-plans-with-more-security-features-and-raises-prices", "presse"),
   Q("1Password Getting More Expensive Starting in March", "https://www.macrumors.com/2026/02/24/1password-march-price-increase/", "presse"),
   Q("Proton Pass Plus Is Getting Cheaper", "https://bgr.com/tech/proton-pass-plus-is-getting-cheaper/", "presse"),
   Q("Stiftung Warentest: Diese Passwortmanager sind sicher", "https://www.test.de/Schutz-im-Netz-Diese-Passwortmanager-sind-sicher-6279000-0/", "test"),
   Q("Proton Pass vs Bitwarden vs 1Password 2026", "https://tech-insider.org/proton-pass-vs-bitwarden-vs-1password-2026/", "test"),
   Q("Password managers by Reddit (Cybernews)", "https://cybernews.com/best-password-managers/password-managers-by-reddit/", "reddit")
  ],
  "sicherheit": "teilweise",
  "neu_pruefen": "2027-03 (Preisrunden 2026 bei allen drei Anbietern)"
 },
 {
  "id": "vpn",
  "name": "VPN",
  "warum_wichtig": "Schützt im fremden WLAN und verbirgt den Surfverlauf vor Provider und Webseiten – aber nur, wenn der VPN-Anbieter selbst vertrauenswürdig ist.",
  "gral": {
   "produkt": "Mullvad VPN",
   "hersteller": "Mullvad VPN AB (Schweden)",
   "preis_ca_eur": 60,
   "preis_hinweis": "ca., Stand Nov 2026: fest 5 €/Monat (60 €/Jahr) inkl. MwSt., keine Rabatt-Tricks, keine automatische Verlängerung; 5 Geräte.",
   "warum": "rtings.com nennt Mullvad das beste VPN, das sie getestet haben. Man bekommt keine E-Mail-Anmeldung, sondern nur eine zufällige Kontonummer; bezahlen kann man sogar mit Bargeld im Briefumschlag. Seit Januar 2026 nur noch WireGuard mit eigener Rust-Umsetzung (GotaTun). Schwächen: Streaming-Dienste lassen sich kaum entsperren, und eine verlorene Kontonummer kann niemand wiederherstellen.",
   "einzigartig": {
    "was_nur_er_kann": "Ein Konto ganz ohne persönliche Daten: keine E-Mail, kein Name – nur eine zufällige Nummer, bezahlbar mit Bargeld per Post, zum seit Jahren gleichen Festpreis.",
    "gegenueber": "NordVPN, Surfshark, ExpressVPN und Proton VPN verlangen eine E-Mail-Adresse; nur wenige kleine Anbieter wie IVPN arbeiten ähnlich (aus_wissen).",
    "beleg": "rtings.com „Best VPN“ (Update April 2026); Preis- und Kontomodell laut Preisprüfung 22.10.2026 (costbench) und mullvad.net/pricing; Gizmodo-Test 2026 zum WireGuard-Umstieg."
   },
   "links": [L("Hersteller", "https://mullvad.net"), L("Preise", "https://mullvad.net/pricing")]
  },
  "preis_leistung": {
   "produkt": "Proton VPN Free",
   "hersteller": "Proton AG (Schweiz)",
   "preis_ca_eur": 0,
   "preis_hinweis": "ca., Stand Nov 2026: dauerhaft gratis; bezahlte Plus-Stufe mit Streaming und Secure Core.",
   "warum": "Eines der ganz wenigen seriösen Gratis-VPNs ohne Datenlimit und ohne Werbung, von einer Firma, die mit Abos Geld verdient statt mit Nutzerdaten. rtings empfiehlt es ausdrücklich, wenn man kein Datenlimit will. Einschränkungen: 1 Gerät, Server werden zugeteilt, je nach Quelle 5–10 Länder.",
   "links": [L("Hersteller", "https://protonvpn.com/free-vpn")]
  },
  "geheimtipp": {
   "produkt": "Windscribe (Pro oder Build-a-Plan)",
   "hersteller": "Windscribe Limited (Kanada)",
   "preis_ca_eur": 60,
   "preis_hinweis": "ca., Stand Nov 2026: Pro ca. 69 $/Jahr; Build-a-Plan 1 $ pro Standort und Monat, mind. ca. 3 $; Gratis 10 GB/Monat (mit E-Mail-Bestätigung, ohne nur 2 GB).",
   "warum": "Für ungefähr den Mullvad-Preis darf man unbegrenzt viele Geräte gleichzeitig verbinden (Mullvad: 5) und bekommt mit „R.O.B.E.R.T.“ einen einstellbaren Werbe- und Tracker-Blocker. Die Gratisversion mit 10 GB im Monat ist laut rtings die beste kostenlose VPN-Lösung. Wer nur ein, zwei Länder braucht, stellt sich sein Abo für ein paar Dollar selbst zusammen.",
   "einzigartig": {
    "was_nur_er_kann": "Build-a-Plan: Das VPN-Abo aus einzelnen Ländern selbst zusammenbauen (z. B. nur Deutschland und USA) und mitten im Monat ohne Aufpreis ändern.",
    "gegenueber": "Mullvad, Proton VPN, NordVPN und Surfshark verkaufen nur Komplettpakete.",
    "beleg": "Windscribe-Hilfe „What is the difference between Build-a-Plan and Pro“; rtings: Windscribe Free als beste Gratis-VPN; security.org 07/2026: 10 GB und unbegrenzte Geräte."
   },
   "worauf_die_leute_schwoeren": "Sinngemäß in VPN-Foren: „Mullvad für maximale Anonymität, Windscribe, wenn die ganze Familie mit vielen Geräten dran soll – und Windscribe Free statt dubioser Gratis-VPNs“ (aus_wissen).",
   "links": [L("Hersteller", "https://windscribe.com")]
  },
  "alternativen": [
   {"produkt": "Proton VPN Plus", "wofuer": "Streaming, Secure Core (Umweg über sichere Länder), 10 Geräte", "preis_ca_eur": 60},
   {"produkt": "IVPN", "wofuer": "Datenschutz-Anbieter ähnlich Mullvad, auch ohne E-Mail", "preis_ca_eur": 70},
   {"produkt": "NordVPN", "wofuer": "Mainstream, gutes Streaming – auf Verlängerungspreise achten", "preis_ca_eur": 60},
   {"produkt": "Tailscale", "wofuer": "unterwegs sicher ins eigene Heimnetz, privat gratis", "preis_ca_eur": 0}
  ],
  "worauf_achten": [
   "Unabhängig geprüfte No-Log-Politik (Audits)",
   "Verlängerungspreis statt Lockangebot für 2–3 Jahre",
   "WireGuard-Protokoll und Kill-Switch",
   "Wie viele Geräte gleichzeitig erlaubt sind",
   "Streaming nur, wenn man es wirklich braucht"
  ],
  "vermeiden": [
   "Gratis-VPNs unbekannter Herkunft – sie verdienen oft mit Nutzerdaten; 2026 wurden Daten von rund 21 Mio. Nutzern dreier Android-VPNs zum Verkauf angeboten (Cybernews)",
   "Mehrjahres-Lockangebote, die danach deutlich teurer verlängern",
   "Ein VPN als Virenschutz oder Anonymitäts-Garantie missverstehen – es verschiebt nur, wem man vertraut"
  ],
  "quellen": [
   Q("rtings.com – The Best VPN Services", "https://rtings.com/vpn/reviews/best/vpn", "test"),
   Q("rtings.com – Mullvad VPN Review", "https://rtings.com/vpn/reviews/mullvad/mullvad", "test"),
   Q("Mullvad – Preise", "https://mullvad.net/pricing", "hersteller"),
   Q("Gizmodo – Mullvad VPN Test 2026", "https://gizmodo.com/best-vpn/mullvad-vpn", "test"),
   Q("rtings.com – Proton VPN Free Review", "https://www.rtings.com/vpn/reviews/proton/vpn-free", "test"),
   Q("Windscribe – Build-a-Plan vs. Pro", "https://windscribe.com/knowledge-base/articles/what-is-the-difference-between-the-build-a-plan-and-regular-pro-plan", "hersteller"),
   Q("security.org – Windscribe Review 2026", "https://www.security.org/vpn/windscribe", "test")
  ],
  "sicherheit": "belegt",
  "neu_pruefen": "2027-04 (nächstes rtings-Update, Preise)"
 },
 {
  "id": "zwei-faktor-app",
  "name": "Zwei-Faktor-App (Authenticator)",
  "warum_wichtig": "Selbst wenn ein Passwort geklaut wird, kommt ohne den Code vom Handy niemand ins Konto – vorausgesetzt, die Codes sind sauber gesichert.",
  "gral": {
   "produkt": "Ente Auth",
   "hersteller": "Ente Technologies",
   "preis_ca_eur": 0,
   "preis_hinweis": "ca., Stand Nov 2026: laut Hersteller gratis „für immer“.",
   "warum": "Kostenlos und Open Source, mit Ende-zu-Ende-verschlüsseltem Cloud-Backup: Geht das Handy verloren, sind die Codes nicht weg. Läuft auf iPhone, Android, Windows, macOS und Linux; die Codes kann man zusätzlich im Browser ansehen. Der Code wurde laut Hersteller von Cure53, Symbolic Software und Fallible extern geprüft; wer will, nutzt die App ganz offline.",
   "einzigartig": {
    "was_nur_er_kann": "Gratis-Authenticator mit Ende-zu-Ende-verschlüsseltem Sync auf allen großen Plattformen – inklusive Linux-Desktop und Web-Ansicht – und veröffentlichten externen Prüfungen.",
    "gegenueber": "Aegis: nur Android, kein Sync; Google Authenticator: Sync ohne Ende-zu-Ende-Verschlüsselung (aus_wissen); 2FAS: keine Desktop-App (aus_wissen); Authy: Desktop-App 2024 eingestellt (aus_wissen).",
    "beleg": "Help Net Security Produktvorstellung 16.04.2026; GitHub-Repository ente-io/ente (README: frei, Audits)."
   },
   "links": [L("Hersteller", "https://ente.io/auth/")]
  },
  "preis_leistung": {
   "produkt": "Aegis Authenticator (Android)",
   "hersteller": "Beem Development (Open Source)",
   "preis_ca_eur": 0,
   "preis_hinweis": "ca., Stand Nov 2026: gratis, Open Source (aus_wissen).",
   "warum": "Für Android-Nutzer der Datenschutz-Klassiker: alles lokal in einem verschlüsselten Tresor, automatische verschlüsselte Backups in einen selbst gewählten Ordner, Import aus fast jeder anderen App. Keine Cloud, kein Konto (aus_wissen).",
   "links": [L("Hersteller", "https://getaegis.app")]
  },
  "geheimtipp": {
   "produkt": "2FAS Auth",
   "hersteller": "2FAS",
   "preis_ca_eur": 0,
   "preis_hinweis": "ca., Stand Nov 2026: gratis, Open Source (aus_wissen).",
   "warum": "Gratis für iPhone und Android, mit Backup über iCloud/Google Drive – und einer Browser-Erweiterung, die das Abtippen erspart: Am PC fordert man den Code an, bestätigt am Handy, und er landet direkt im Anmeldefeld.",
   "einzigartig": {
    "was_nur_er_kann": "Browser-Erweiterung, die den 2FA-Code nach Bestätigung am Handy automatisch in das Anmeldefeld am PC einträgt.",
    "gegenueber": "Ente Auth, Aegis und Google Authenticator haben keine solche Kopplung mit dem Browser (aus_wissen).",
    "beleg": "iTechGuides: starke Importe, Backups und Browser-Abdeckung; tech-insider 2026: in r/2fas_com als „Best 2FA App of the Year“ gefeiert."
   },
   "worauf_die_leute_schwoeren": "In r/privacy sinngemäß: „Die beste 2FA-App ist die, mit der du nach einem Handyverlust wieder reinkommst“ – deshalb Apps mit verschlüsseltem Backup statt reiner Lokal-Apps ohne Export.",
   "links": [L("Hersteller", "https://2fas.com")]
  },
  "alternativen": [
   {"produkt": "2FA im Passwort-Manager (Proton Pass, 1Password, Bitwarden Premium)", "wofuer": "Codes werden mit ausgefüllt – bequem, aber alles an einem Ort", "preis_ca_eur": 0},
   {"produkt": "Microsoft Authenticator", "wofuer": "Push-Bestätigung für Microsoft-Konten", "preis_ca_eur": 0},
   {"produkt": "Google Authenticator", "wofuer": "einfach und bekannt, Sync über Google-Konto", "preis_ca_eur": 0}
  ],
  "worauf_achten": [
   "Verschlüsseltes Backup oder Export – sonst droht bei Handyverlust die Aussperrung",
   "App-Sperre mit PIN oder Fingerabdruck",
   "Open Source bzw. geprüfter Code",
   "Import aus der bisherigen App (z. B. Google Authenticator)",
   "Läuft auf allen Geräten, die man braucht"
  ],
  "vermeiden": [
   "SMS als einzigen zweiten Faktor (SIM-Tausch-Betrug)",
   "Authy: Desktop-App eingestellt, 2024 wurden rund 33 Mio. Telefonnummern abgegriffen (aus_wissen)",
   "Wiederherstellungscodes der Konten nicht ausdrucken – sie sind der Notausgang"
  ],
  "quellen": [
   Q("Help Net Security: Ente Auth encrypts, backs up, and syncs 2FA", "https://www.helpnetsecurity.com/2026/04/16/product-showcase-ente-auth-authenticator-app/", "presse"),
   Q("GitHub ente-io/ente", "https://github.com/ente-io/ente", "hersteller"),
   Q("Best authenticator app 2026 (tech-insider)", "https://tech-insider.org/best-authenticator-app-2026/", "test"),
   Q("The Best Authenticator Apps in 2026 (iTechGuides)", "https://www.itechguides.com/directory/authenticator-apps/", "presse"),
   Q("privacytools.io – 2FA", "https://www.privacytools.io/2fa", "presse")
  ],
  "sicherheit": "teilweise",
  "neu_pruefen": "2027-06"
 },
 {
  "id": "sicherheitsschluessel",
  "name": "Sicherheitsschlüssel (Hardware-Passkey)",
  "warum_wichtig": "Der einzige zweite Faktor, den kein Phishing-Trick abgreifen kann – für E-Mail, Passwort-Manager und Bankzugänge die stärkste Absicherung.",
  "gral": {
   "produkt": "YubiKey 5C NFC",
   "hersteller": "Yubico (Schweden)",
   "preis_ca_eur": 62,
   "preis_hinweis": "ca., Stand Nov 2026: Hersteller 58 $; in Deutschland inkl. MwSt. meist um 60–65 €.",
   "warum": "Der Standard, auf den Sicherheitsleute schwören: USB-C plus NFC zum Antippen ans Handy, robust und ohne Akku. Ab Firmware 5.7 speichert er 100 Passkeys (vorher 25). Neben FIDO2/Passkeys spricht er auch Smartcard (PIV), OpenPGP, Einmalpasswörter und TOTP-Codes. Die Firmware lässt sich nicht nachträglich ändern – das ist Absicht, man sollte aber ein aktuelles Modell kaufen.",
   "einzigartig": {
    "was_nur_er_kann": "Ein Schlüssel für praktisch jedes Verfahren: FIDO2/Passkeys, U2F, PIV-Smartcard, OpenPGP, Yubico OTP und OATH-Codes – plus NFC.",
    "gegenueber": "Google Titan und der blaue Yubico Security Key können nur FIDO/U2F; Token2-Schlüssel decken viel ab, aber kein Yubico OTP.",
    "beleg": "Yubico: YubiKey 5 Übersicht; Vergleich journalarta 15.11.2026 und Corbado-Ratgeber (100 Passkeys ab Firmware 5.7)."
   },
   "links": [L("Hersteller", "https://www.yubico.com/products/yubikey-5-overview/"), AZ("YubiKey 5C NFC")]
  },
  "preis_leistung": {
   "produkt": "Yubico Security Key C NFC",
   "hersteller": "Yubico",
   "preis_ca_eur": 30,
   "preis_hinweis": "ca., Stand Nov 2026: Hersteller 29 $.",
   "warum": "Kann „nur“ FIDO2/Passkeys und U2F – genau das, was Google, Microsoft, Apple, Bitwarden, 1Password und die meisten Webseiten brauchen. Gleiche Bauqualität wie der YubiKey 5, halber Preis; zwei Stück kosten so viel wie einer der großen.",
   "links": [L("Hersteller", "https://www.yubico.com"), AZ("Yubico Security Key C NFC")]
  },
  "geheimtipp": {
   "produkt": "Token2 PIN+ (Release 3)",
   "hersteller": "Token2 Sàrl (Schweiz)",
   "preis_ca_eur": 27,
   "preis_hinweis": "ca., Stand Nov 2026: Hersteller ca. 24 $ zzgl. Versand/MwSt.",
   "warum": "Speichert bis zu 300 Passkeys – dreimal so viele wie ein YubiKey 5 – und kostet weniger als die Hälfte. FIDO-L2-zertifiziert, je nach Modell auch TOTP, PIV und OpenPGP. Wer viele Konten auf Passkeys umstellt, stößt beim YubiKey irgendwann an die Grenze, beim Token2 so schnell nicht.",
   "einzigartig": {
    "was_nur_er_kann": "Bis zu 300 gespeicherte Passkeys auf einem Schlüssel für rund 25 €.",
    "gegenueber": "YubiKey 5 (Firmware 5.7+): 100 Passkeys; Google Titan: rund 250 (aus_wissen); ältere YubiKeys nur 25.",
    "beleg": "Token2-Produktvergleich FIDO-Schlüssel; Vergleich guptadeepak 2026 (PIN+ bis 300); Erfahrungsberichte im GrapheneOS-Forum."
   },
   "worauf_die_leute_schwoeren": "In Sicherheitsforen sinngemäß: „Kauf immer zwei Schlüssel – YubiKey, wenn man alles will, Token2, wenn es günstig sein soll und viele Passkeys draufmüssen.“",
   "links": [L("Hersteller", "https://token2.com/site/page/product-comparison-fido-security-keys"), AZ("Token2 PIN+ FIDO2")]
  },
  "alternativen": [
   {"produkt": "Google Titan Security Key", "wofuer": "FIDO2 mit vielen Passkey-Plätzen", "preis_ca_eur": 35},
   {"produkt": "Nitrokey 3", "wofuer": "Open-Source-Firmware, aus Deutschland", "preis_ca_eur": 50},
   {"produkt": "Passkeys im Handy/Passwort-Manager", "wofuer": "gratis, phishing-sicher, aber nicht vom Gerät getrennt", "preis_ca_eur": 0}
  ],
  "worauf_achten": [
   "Passender Anschluss (USB-C, USB-A, NFC fürs Handy)",
   "Anzahl der Passkey-Speicherplätze",
   "FIDO2-Zertifizierung",
   "Immer zwei Schlüssel einrichten – einer bleibt als Ersatz zu Hause",
   "Bei YubiKey die Firmware-Version prüfen (nicht nachrüstbar)"
  ],
  "vermeiden": [
   "Nur einen einzigen Schlüssel registrieren – geht er verloren, ist man ausgesperrt",
   "No-Name-Schlüssel ohne FIDO-Zertifizierung",
   "Kauf bei unbekannten Marktplatz-Händlern statt beim Hersteller oder autorisierten Händlern (Fälschungsrisiko, aus_wissen)"
  ],
  "quellen": [
   Q("Yubico – YubiKey 5 Übersicht", "https://yubico.com/products/yubikey-5-overview", "hersteller"),
   Q("Token2 – Produktvergleich FIDO-Schlüssel", "https://token2.com/site/page/product-comparison-fido-security-keys", "hersteller"),
   Q("Corbado – Best FIDO2 Hardware Security Keys", "https://www.corbado.com/blog/best-fido2-hardware-security-keys", "test"),
   Q("YubiKey vs Titan vs Token2 (2026)", "https://journalarta.com/en/2026/11/15/yubikey-vs-titan-vs-token2-business-security-keys-2026/", "presse"),
   Q("GrapheneOS-Forum: Token2-Erfahrungen", "https://discuss.grapheneos.org/d/13051-hardware-fido-keys-from-token2-anyone-tried-them", "reddit")
  ],
  "sicherheit": "teilweise",
  "neu_pruefen": "2027-06 (YubiKey-Firmware 5.8, neue Token2-Modelle)"
 }
]
