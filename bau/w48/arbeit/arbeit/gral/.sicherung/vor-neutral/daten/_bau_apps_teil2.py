# Teil 2 der Kategorien fuer apps.json (Virenschutz bis Krypto-Tracker)
def L(shop, url):
    return {"shop": shop, "url": url}

def Q(titel, url, art):
    return {"titel": titel, "url": url, "art": art}

def AZ(suche):
    return L("Amazon.de (Suche)", "https://www.amazon.de/s?k=" + suche.replace(" ", "+"))

KAT2 = [
 {
  "id": "virenschutz",
  "name": "Virenschutz (PC & Handy)",
  "warum_wichtig": "Ein guter Schutz läuft unsichtbar im Hintergrund – ein schlechter bremst, nervt mit Werbung oder verkauft sogar die eigenen Daten.",
  "gral": {
   "produkt": "Bitdefender Total Security",
   "hersteller": "Bitdefender (Rumänien)",
   "preis_ca_eur": 45,
   "preis_hinweis": "ca., Stand Nov 2026: erstes Jahr oft stark rabattiert, Verlängerung teurer (aus_wissen); Lizenz für mehrere Geräte inkl. Mac/Android/iOS.",
   "warum": "Seit Jahren in der Spitzengruppe der Testlabore: bei AV-Test 2026 in den Durchgängen Mai/Juni und Juli/August jeweils die volle Punktzahl von 18, bei AV-Comparatives im September 2026 99,98 % von 10.000 Schadprogrammen blockiert – und das bei geringer Systembremse. Das Paket deckt PC, Mac und Handy ab.",
   "einzigartig": {
    "was_nur_er_kann": "„Scam Copilot“: Man wirft verdächtige Nachrichten, Links oder Screenshots in einen Chat und bekommt eine Einschätzung, ob es Betrug ist – zusätzlich zu Spitzenwerten bei Schutz und Leistung (aus_wissen).",
    "gegenueber": "Microsoft Defender hat keinen solchen Betrugs-Chat; Norton bietet mit „Genie“ etwas Ähnliches, liegt im Test aber nicht durchgehend gleichauf (aus_wissen).",
    "beleg": "PC-Welt und PCGH zu AV-Test 2026 (18 Punkte); PC-Welt zu AV-Comparatives Malware Protection Test Sep 2026 (99,98 %)."
   },
   "links": [L("Hersteller", "https://www.bitdefender.de"), AZ("Bitdefender Total Security")]
  },
  "preis_leistung": {
   "produkt": "Microsoft Defender (in Windows eingebaut)",
   "hersteller": "Microsoft",
   "preis_ca_eur": 0,
   "preis_hinweis": "ca., Stand Nov 2026: in Windows 10/11 enthalten.",
   "warum": "Kostet nichts, ist schon da und erreicht bei AV-Test 2026 in der Schutzwirkung 6 von 6 Punkten; im Real-World-Test wurde Zero-Day-Schadsoftware vollständig blockiert. Gesamtpunkte 17,5–18 – der kleine Abzug betrifft die Systemlast, nicht den Schutz. Für die meisten Privatnutzer reicht er völlig.",
   "links": [L("Hersteller", "https://www.microsoft.com/de-de/windows/comprehensive-security")]
  },
  "geheimtipp": {
   "produkt": "Malwarebytes Free (als Zweitscanner neben Defender)",
   "hersteller": "Malwarebytes",
   "preis_ca_eur": 0,
   "preis_hinweis": "ca., Stand Nov 2026: Scanner gratis, Echtzeitschutz kostet extra (aus_wissen).",
   "warum": "Läuft nicht dauerhaft mit, sondern wird bei Verdacht gestartet – und findet gerade das, was klassische Virenscanner oft durchwinken: Adware, Browser-Entführer, „PC-Optimierer“ und andere unerwünschte Programme. Zusammen mit dem Gratis-Defender ergibt das für 0 € ein Duo, das viele Bezahlpakete übertrifft (aus_wissen).",
   "einzigartig": {
    "was_nur_er_kann": "Ein Gratis-Scanner, der sich problemlos neben einem anderen Virenschutz betreiben lässt und sich auf Adware und unerwünschte Programme spezialisiert (aus_wissen).",
    "gegenueber": "Die meisten Virenschutz-Pakete lassen sich nicht parallel zu einem zweiten Echtzeitschutz betreiben und behandeln unerwünschte Programme weniger streng (aus_wissen).",
    "beleg": "Langjähriger Konsens in r/antivirus und r/techsupport (aus_wissen); keine eigene Testlabor-Quelle 2026 gefunden."
   },
   "worauf_die_leute_schwoeren": "In r/antivirus sinngemäß seit Jahren: „Defender + uBlock Origin + gesunder Menschenverstand reicht – und Malwarebytes Free für eine Zweitmeinung, wenn etwas komisch ist.“",
   "links": [L("Hersteller", "https://www.malwarebytes.com")]
  },
  "alternativen": [
   {"produkt": "ESET Home Security", "wofuer": "sehr leichtgewichtig, wenig Fehlalarme", "preis_ca_eur": 40},
   {"produkt": "Norton 360", "wofuer": "Komplettpaket mit VPN und Darknet-Überwachung (Verlängerung teuer)", "preis_ca_eur": 50},
   {"produkt": "Bitdefender Mobile Security", "wofuer": "Android-Schutz vor Betrugs-Links und Schad-Apps", "preis_ca_eur": 15}
  ],
  "worauf_achten": [
   "Aktuelle Ergebnisse unabhängiger Labore (AV-Test, AV-Comparatives)",
   "Verlängerungspreis nach dem Rabattjahr",
   "Systembelastung und Fehlalarme",
   "Datenschutz des Herstellers",
   "Nur EIN Echtzeit-Schutz gleichzeitig"
  ],
  "vermeiden": [
   "Avast/AVG Gratis: Die US-Handelsbehörde FTC verhängte 2024 16,5 Mio. $ Strafe, weil Avast Browserdaten über die Tochter Jumpshot verkauft hatte",
   "Kaspersky: BSI-Warnung seit März 2022, Verkaufsverbot in den USA 2024 (aus_wissen)",
   "„Cleaner“-, „Booster“- und „Akku-Spar“-Apps auf Android – meist Werbeschleudern",
   "Zwei Echtzeit-Virenscanner parallel (bremst und stört sich gegenseitig)"
  ],
  "quellen": [
   Q("AV-TEST – Antivirus für Windows (Privatanwender)", "https://www.av-test.org/en/antivirus/home-windows/", "test"),
   Q("PCGH – Antivirusprogramm-Test 2026", "https://www.pcgameshardware.de/Sicherheit-Thema-229955/Specials/Antivirusprogramm-Test-2026-Virenschutz-Windows-11-1553421/", "test"),
   Q("PC-Welt – Virenschutz-Test (AV-Test/AV-Comparatives 2026)", "https://www.pcwelt.de/article/2255713", "presse"),
   Q("FTC finalizes order with Avast (Juni 2024)", "https://www.ftc.gov/news-events/news/press-releases/2024/06/ftc-finalizes-order-avast-banning-it-selling-or-licensing-web-browsing-data-advertising-requiring-it", "presse"),
   Q("Stiftung Warentest – Antivirenprogramme im Test", "https://www.test.de/Antivirenprogramme-im-Test-4993310-detail/SW18056-3!SW18056-2503-20/", "test")
  ],
  "sicherheit": "teilweise",
  "neu_pruefen": "2027-02 (nächste AV-Test-Runde)"
 },
 {
  "id": "werbeblocker",
  "name": "Werbe- & Trackerblocker",
  "warum_wichtig": "Weniger Werbung heißt schnellere Seiten, weniger Datensammelei und deutlich weniger Betrugsanzeigen – eine der wirksamsten Gratis-Schutzmaßnahmen.",
  "gral": {
   "produkt": "uBlock Origin (in Firefox)",
   "hersteller": "Raymond Hill (Open Source)",
   "preis_ca_eur": 0,
   "preis_hinweis": "ca., Stand Nov 2026: gratis, keine bezahlten Ausnahmen.",
   "warum": "Der Blocker, auf den das Netz schwört: blockiert Werbung, Tracker und Schadseiten, braucht wenig Speicher und lässt keine „akzeptable Werbung“ gegen Geld durch. In einem Test im April 2026 erreichte er im AdBlock Tester 100 von 100 Punkten. Wichtig: Die volle Version läuft nur noch in Firefox – Google hat bis 31.08.2026 alle Manifest-V2-Erweiterungen aus dem Chrome Web Store entfernt; Mozilla hat zugesagt, uBlock Origin weiter zu unterstützen.",
   "einzigartig": {
    "was_nur_er_kann": "Die volle, unbeschnittene Filter-Engine mit dynamischen Regeln, Skript-Filtern und Element-Auswahl, gratis und ohne Werbe-Ausnahmen.",
    "gegenueber": "uBlock Origin Lite und alle Chrome-Blocker unter Manifest V3 dürfen nicht mehr so tief eingreifen; Adblock Plus lässt in der Grundeinstellung „akzeptable Werbung“ durch (aus_wissen).",
    "beleg": "PCWorld: „Firefox is now the last major browser that still supports uBlock Origin“; uBlock-README auf GitHub (Chrome-Store-Entfernung 31.08.2026); allaboutcookies-Test 04/2026 (100/100)."
   },
   "links": [L("Firefox-Erweiterung", "https://addons.mozilla.org/de/firefox/addon/ublock-origin/"), L("Projektseite", "https://github.com/gorhill/uBlock")]
  },
  "preis_leistung": {
   "produkt": "Brave Browser",
   "hersteller": "Brave Software",
   "preis_ca_eur": 0,
   "preis_hinweis": "ca., Stand Nov 2026: gratis.",
   "warum": "Wer bei Chrome-Technik bleiben will: Brave hat den Werbe- und Trackerblocker („Shields“) fest eingebaut – also unabhängig von Googles Erweiterungsregeln – und das auch auf Android und iPhone, wo Erweiterungen sonst kaum gehen.",
   "links": [L("Hersteller", "https://brave.com")]
  },
  "geheimtipp": {
   "produkt": "NextDNS",
   "hersteller": "NextDNS Inc.",
   "preis_ca_eur": 0,
   "preis_hinweis": "ca., Stand Nov 2026: gratis bis 300.000 Anfragen/Monat (danach nur noch normales DNS ohne Filter bis Monatsende); Pro 1,99 $/Monat bzw. 19,90 $/Jahr unbegrenzt.",
   "warum": "Filtert nicht im Browser, sondern im Namensdienst: Einmal als „Privates DNS“ im Handy eingetragen (oder im Router), verschwinden Werbung und Tracker auch in Apps, Spielen und auf dem Smart-TV – ohne zusätzliche App. Unbegrenzt viele Geräte, alle Funktionen schon gratis, inklusive Protokoll, was blockiert wurde.",
   "einzigartig": {
    "was_nur_er_kann": "Werbe- und Trackerschutz für das ganze Gerät und alle Apps, ohne etwas zu installieren – per Privatem DNS (Android) bzw. Profil (iPhone) –, mit Statistik pro Gerät.",
    "gegenueber": "uBlock Origin und Brave wirken nur im Browser; Pi-hole kann Ähnliches, braucht aber eigene Hardware zu Hause und hilft unterwegs nicht.",
    "beleg": "NextDNS-Hilfeforum (300.000 Anfragen, Verhalten danach); Preisübersichten 2026 (Pro 19,90 $/Jahr)."
   },
   "worauf_die_leute_schwoeren": "In r/privacy und r/pihole sinngemäß: „NextDNS als privates DNS ins Handy – Werbung in Apps ist weg, und für 20 Dollar im Jahr ist das Limit egal.“ (aus_wissen)",
   "links": [L("Hersteller", "https://nextdns.io")]
  },
  "alternativen": [
   {"produkt": "uBlock Origin Lite", "wofuer": "Chrome/Edge – abgespeckt, aber gratis und offiziell", "preis_ca_eur": 0},
   {"produkt": "AdGuard", "wofuer": "systemweiter Blocker als App für Windows/Mac/Android", "preis_ca_eur": 30},
   {"produkt": "Pi-hole", "wofuer": "Werbefilter fürs ganze Heimnetz auf einem Raspberry Pi", "preis_ca_eur": 0}
  ],
  "worauf_achten": [
   "Browser-Wahl: volle Filterleistung nur noch in Firefox",
   "Keine bezahlten Ausnahmen („akzeptable Werbung“)",
   "Seriöser Anbieter – ein Blocker sieht alles, was man aufruft",
   "Filterlisten regelmäßig aktualisiert",
   "Ausnahmen für Seiten, die man unterstützen will"
  ],
  "vermeiden": [
   "Nachgemachte Blocker mit ähnlichem Namen im Chrome Web Store (teils Datenschleudern, aus_wissen)",
   "Mehrere Blocker gleichzeitig – verursacht Fehler auf Webseiten",
   "Darauf hoffen, dass die alte uBlock-Origin-Version in Chrome weiterläuft – sie ist dort abgeschaltet"
  ],
  "quellen": [
   Q("PCWorld: Firefox ist der letzte große Browser mit uBlock Origin", "https://pcworld.com/article/3212428/firefox-is-now-the-last-major-browser-that-still-supports-ublock-origin.html", "presse"),
   Q("uBlock Origin README (GitHub)", "https://raw.githubusercontent.com/gorhill/uBlock/HEAD/README.md", "hersteller"),
   Q("uBlock Origin Review (allaboutcookies)", "https://allaboutcookies.org/ublock-origin-review", "test"),
   Q("NextDNS-Hilfe: kostenlose Nutzung", "https://help.nextdns.io/t/35y8bqa/nextdns-free-usage", "hersteller"),
   Q("PC Gamer: Firefox – uBlock Origin isn't going anywhere", "https://pcgamer.com/software/browsers/firefox-stunts-on-edge-as-microsoft-gears-up-to-neuter-adblockers-ublock-origin-isnt-going-anywhere?hl=en-GB", "presse")
  ],
  "sicherheit": "belegt",
  "neu_pruefen": "2027-03 (Firefox-Zusage zu Manifest V2)"
 },
 {
  "id": "foto-mobil",
  "name": "Fotobearbeitung am Handy",
  "warum_wichtig": "Die Kamera hat man immer dabei – mit der richtigen App wird aus einem guten Handyfoto eines, das wie von einer großen Kamera aussieht.",
  "gral": {
   "produkt": "Adobe Lightroom (Mobil)",
   "hersteller": "Adobe",
   "preis_ca_eur": 60,
   "preis_hinweis": "ca., Stand Nov 2026: Grundfunktionen gratis mit Adobe-Konto; Mobil-Abo ca. 4,99 $/Monat (Europa ähnlich); der große 1-TB-Lightroom-Tarif kostet seit 20.03.2026 14,99 $/Monat bei Jahresbindung.",
   "warum": "Das Werkzeug der Profis im Taschenformat: RAW- und ProRAW-Bearbeitung, KI-Masken für Himmel, Motiv und einzelne Personen, Presets, und alles synchronisiert mit dem PC. Das generative Entfernen störender Dinge wurde bei Wirecutter 2026 als bestes im Test bewertet. Nachteil: Abo und Adobe-Konto auch für die Gratisnutzung.",
   "einzigartig": {
    "was_nur_er_kann": "Automatische KI-Masken, die Himmel, Hintergrund, einzelne Personen und sogar Gesichtsteile getrennt auswählen – kombiniert mit dem laut Wirecutter besten generativen Entfernen am Handy.",
    "gegenueber": "Snapseed und Darkroom haben keine so feinen automatischen Personen-Masken; generatives Entfernen in dieser Qualität fehlt dort (aus_wissen).",
    "beleg": "Lovable-Ratgeber 2026 mit Verweis auf Wirecutter (generatives Entfernen = bestes im Test); Adobe-FAQ zur Preisänderung vom 20.03.2026."
   },
   "links": [L("Hersteller", "https://www.adobe.com/de/products/photoshop-lightroom.html")]
  },
  "preis_leistung": {
   "produkt": "Snapseed",
   "hersteller": "Google",
   "preis_ca_eur": 0,
   "preis_hinweis": "ca., Stand Nov 2026: gratis, ohne Werbung, Abo oder In-App-Käufe.",
   "warum": "Nach Jahren Stillstand komplett erneuert: Version 3.0 (iPhone, Juni 2025) und 4.0 (Android, Mai 2026) mit neuer Oberfläche, Film-Looks nach Kodak, Fujifilm und Polaroid, Pinsel, Reparatur-Werkzeug und einer eingebauten Kamera mit Profi-Modus (ISO, Belichtungszeit, Fokus). Mehr braucht man für Alltagsfotos kaum.",
   "links": [L("Google Play", "https://play.google.com/store/apps/details?id=com.niksoftware.snapseed"), L("App Store", "https://apps.apple.com/de/app/snapseed/id439438619")]
  },
  "geheimtipp": {
   "produkt": "Darkroom (iPhone/iPad)",
   "hersteller": "Bergen Co. (Darkroom)",
   "preis_ca_eur": 35,
   "preis_hinweis": "ca., Stand Nov 2026: Jahresabo je nach App-Store-Land ca. 33–50 $, alternativ „Unlock Everything Forever“ ca. 100–130 $ einmalig.",
   "warum": "Arbeitet direkt in der iCloud-Fotomediathek – kein Import, kein Doppelspeichern. Kann RAW/ProRAW, Farbkurven und Farbkorrektur und vor allem viele Fotos auf einmal bearbeiten. Mit der Einmalkauf-Option entkommt man dem Abo-Zwang, den Lightroom hat.",
   "einzigartig": {
    "was_nur_er_kann": "Stapelbearbeitung vieler Fotos direkt am iPhone, ohne die Bilder vorher aus der Fotomediathek zu importieren – plus Kauf auf Lebenszeit statt Abo.",
    "gegenueber": "Snapseed kann gar keine Stapelbearbeitung; Lightroom kann Einstellungen auf mehrere Fotos übertragen, aber nur nach Import in die eigene Bibliothek und nur im Abo (aus_wissen).",
    "beleg": "App-Store-Rezensionen (einziger Editor mit so vielen Werkzeugen, der mobil Batch-Bearbeitung erlaubt); The Verge laut Store-Eintrag: umfangreiche RAW-/ProRAW-Unterstützung."
   },
   "worauf_die_leute_schwoeren": "Unter iPhone-Fotografen sinngemäß: „Lightroom, wenn man auch am PC arbeitet – Darkroom, wenn man alles am iPhone macht und kein Abo will“ (aus_wissen).",
   "links": [L("Hersteller", "https://darkroom.co"), L("App Store", "https://apps.apple.com/de/app/id953286746")]
  },
  "alternativen": [
   {"produkt": "VSCO", "wofuer": "Film-Looks und Foto-Community", "preis_ca_eur": 30},
   {"produkt": "Photoshop (Mobil)", "wofuer": "Ebenen, Montagen, generatives Füllen", "preis_ca_eur": 0},
   {"produkt": "Apple Fotos / Google Fotos", "wofuer": "eingebaut, schnelle Korrekturen, Radierer", "preis_ca_eur": 0},
   {"produkt": "Picsart", "wofuer": "Collagen, Sticker, Social-Media-Spielereien", "preis_ca_eur": 0}
  ],
  "worauf_achten": [
   "RAW-Unterstützung, wenn das Handy RAW kann",
   "Lokale Anpassungen (Masken, Pinsel) statt nur Filter",
   "Abo oder Einmalkauf – über drei Jahre gerechnet",
   "Export in voller Auflösung ohne Wasserzeichen",
   "Verfügbar auf iPhone und Android?"
  ],
  "vermeiden": [
   "Filter-Apps mit „Gratis-Test“, der automatisch in ein teures Wochenabo übergeht (aus_wissen)",
   "Apps, die private Fotos zur KI-Bearbeitung in unbekannte Clouds hochladen",
   "Darkroom auf Android suchen – gibt es nur für Apple"
  ],
  "quellen": [
   Q("Best photo editing apps iPhone/Android 2026 (Lovable, mit Wirecutter-Verweis)", "https://lovable.dev/guides/best-photo-editing-apps-iphone-android-2026", "test"),
   Q("Fstoppers – Best Mobile Apps for Photographers 2026", "https://fstoppers.com/guide/best-mobile-apps-photographers-2026", "presse"),
   Q("PetaPixel – Neuer Snapseed endlich auf Android (05/2026)", "https://petapixel.com/2026/05/11/after-years-of-waiting-a-new-snapseed-finally-arrived-on-android/", "presse"),
   Q("9to5Google – Snapseed 3.0 für iPhone", "https://9to5google.com/2025/06/12/snapseed-3-0-update-iphone/", "presse"),
   Q("Adobe – Lightroom-Preisänderung FAQ", "https://helpx.adobe.com/lightroom/desktop/kb/lightroom-1tb-plan-faq.html", "hersteller"),
   Q("Darkroom im App Store", "https://apps.apple.com/app/id953286746", "hersteller")
  ],
  "sicherheit": "teilweise",
  "neu_pruefen": "2027-05 (Snapseed-Updates, Adobe-Preise)"
 },
 {
  "id": "video-mobil",
  "name": "Videoschnitt am Handy/Tablet",
  "warum_wichtig": "Reels, Urlaubsfilme, Erklärvideos – wer am Handy schneiden kann, braucht keinen PC mehr, solange die App nicht heimlich Rechte oder Qualität abzwackt.",
  "gral": {
   "produkt": "LumaFusion",
   "hersteller": "LumaTouch",
   "preis_ca_eur": 33,
   "preis_hinweis": "ca., Stand Nov 2026: Einmalkauf ca. 29,99 $ (Euro-Store ähnlich); Zusatzpakete je ca. 19,99 $ einmalig; optional Creator Pass 9,99 $/Monat.",
   "warum": "Das Schnittprogramm, das sich am Handy wie eine echte PC-Software verhält: 6 Video- und 6 Audiospuren (per Zusatzkauf 12), Keyframes, Farbkorrektur, Tonmischung, Anschluss externer Monitore – auf iPhone, iPad, Android und ChromeOS. Kein Abo-Zwang, keine Wasserzeichen.",
   "einzigartig": {
    "was_nur_er_kann": "Eine echte Mehrspur-Schnitt-Timeline wie am PC (6+6 Spuren, erweiterbar) als Einmalkauf auf iPhone, iPad, Android und ChromeOS.",
    "gegenueber": "CapCut setzt 2026 immer mehr auf Abos; Edits ist auf Kurzvideos ausgelegt; DaVinci Resolve gibt es nur für das iPad, nicht für Handys.",
    "beleg": "TechRepublic 2026 (Android-Version 29,99 $ einmalig, 6+6 Spuren); PetaPixel zu LumaFusion 5.2."
   },
   "links": [L("Hersteller", "https://luma-touch.com"), L("App Store", "https://apps.apple.com/de/app/lumafusion/id1062022008")]
  },
  "preis_leistung": {
   "produkt": "Edits (von Instagram)",
   "hersteller": "Meta",
   "preis_ca_eur": 0,
   "preis_hinweis": "ca., Stand Nov 2026: gratis; Meta schließt spätere Bezahlfunktionen nicht aus.",
   "warum": "Kostenlos, ohne Wasserzeichen, mit 4K-Export, Hintergrund-Austausch per Tipp, automatischen Untertiteln und eigener Kamera mit Greenscreen. Für Reels, Shorts und TikToks das, wofür man bei CapCut inzwischen zahlen soll.",
   "links": [L("Hersteller (Ankündigung)", "https://about.fb.com/news/2025/04/introducing-edits-streamlined-video-creation-app/")]
  },
  "geheimtipp": {
   "produkt": "DaVinci Resolve für iPad",
   "hersteller": "Blackmagic Design (Australien)",
   "preis_ca_eur": 0,
   "preis_hinweis": "ca., Stand Nov 2026: gratis; Studio-Upgrade einmalig ca. 95 $ (aus Tests); volle Funktionen ab iPad mit M1-Chip.",
   "warum": "Dieselbe Software, mit der Kinofilme farbkorrigiert werden, kostenlos auf dem iPad: Schnitt- und Farbseite, Bedienung mit Finger und Apple Pencil. Projekte lassen sich direkt mit der Desktop-Version austauschen – man fängt im Zug an und macht am PC weiter.",
   "einzigartig": {
    "was_nur_er_kann": "Hollywood-Farbkorrektur kostenlos auf dem iPad, mit Projektdateien, die direkt in der Profi-Desktop-Version weiterbearbeitet werden können.",
    "gegenueber": "LumaFusion, CapCut und Edits haben keine Farbkorrektur dieser Klasse und kein Projektformat, das ein Profi-Schnittprogramm am PC direkt öffnet.",
    "beleg": "TechRadar-Test DaVinci Resolve für iPad; App-Store-Eintrag (gratis, Studio als In-App-Kauf); CineD First Look."
   },
   "worauf_die_leute_schwoeren": "Unter Hobby-Filmern sinngemäß: „Wer ein iPad mit M-Chip hat, braucht nichts anderes – Resolve ist gratis und besser als fast alles, was Geld kostet“ (aus_wissen).",
   "links": [L("Hersteller", "https://www.blackmagicdesign.com/de/products/davinciresolve"), L("App Store", "https://apps.apple.com/de/app/davinci-resolve-for-ipad/id1581363826")]
  },
  "alternativen": [
   {"produkt": "CapCut", "wofuer": "Kurzvideos mit Vorlagen und KI-Schnitt – 2026 vieles hinter Bezahlschranke", "preis_ca_eur": 0},
   {"produkt": "VN Video Editor", "wofuer": "gratis ohne Wasserzeichen, Mehrspur", "preis_ca_eur": 0},
   {"produkt": "InShot", "wofuer": "einfachster Einstieg für schnelle Clips", "preis_ca_eur": 0},
   {"produkt": "iMovie", "wofuer": "gratis auf iPhone/iPad, ganz simpel", "preis_ca_eur": 0}
  ],
  "worauf_achten": [
   "Export ohne Wasserzeichen in 1080p/4K",
   "Mehrere Spuren und Keyframes, wenn man mehr als Reels macht",
   "Abo oder Einmalkauf",
   "Nutzungsbedingungen: Welche Rechte bekommt der Anbieter an meinen Videos?",
   "Leistung des eigenen Geräts (Tablet mit viel Speicher hilft)"
  ],
  "vermeiden": [
   "CapCut: 2026 wurden Funktionen wie Export über 1080p teils kostenpflichtig, und die Bedingungen vom 15.04.2026 räumen laut Berichten eine sehr weitreichende Lizenz an eigenen Inhalten ein",
   "Adobe Premiere Rush: wird zum 30.09.2026 eingestellt",
   "Apps, die das fertige Video nur mit Wasserzeichen exportieren"
  ],
  "quellen": [
   Q("TechRepublic – Best Video Editing Apps for Android 2026", "https://www.techrepublic.com/article/news-best-video-editing-apps-android-2026/", "test"),
   Q("Pixflow – CapCut, VN, InShot, LumaFusion im Vergleich 2026", "https://pixflow.net/blog/best-mobile-video-editing-apps/", "test"),
   Q("CapCut-Hilfe: Preisänderung", "https://www.capcut.com/help/pricing-change", "hersteller"),
   Q("async.com: CapCut-Nutzungsbedingungen und Preise 2026", "https://async.com/blog/capcut-terms-of-service/", "presse"),
   Q("Meta: Introducing Edits", "https://about.fb.com/news/2025/04/introducing-edits-streamlined-video-creation-app/", "hersteller"),
   Q("TechRadar – DaVinci Resolve for iPad review", "https://www.techradar.com/pro/software-services/davinci-resolve-for-ipad-review", "test")
  ],
  "sicherheit": "teilweise",
  "neu_pruefen": "2027-04 (CapCut-Bedingungen, Edits-Funktionen)"
 },
 {
  "id": "sprachen-lernen",
  "name": "Sprachen lernen",
  "warum_wichtig": "Eine neue Sprache öffnet Länder, Menschen und Jobs – aber nur Apps, die echtes Behalten und echte Inhalte fördern, bringen einen über das Anfängerniveau hinaus.",
  "gral": {
   "produkt": "Anki (mit FSRS)",
   "hersteller": "Ankitects (Damien Elmes); AnkiDroid von Freiwilligen",
   "preis_ca_eur": 0,
   "preis_hinweis": "ca., Stand Nov 2026: PC/Mac/Linux und AnkiDroid gratis; AnkiMobile fürs iPhone einmalig ca. 24,99 $ (finanziert die Entwicklung).",
   "warum": "Das Werkzeug, auf das Sprachlerner auf Reddit am meisten schwören – für Vokabeln und Sätze, nicht als Kurs. Karteikarten kommen genau dann wieder, wenn man sie fast vergessen hätte. Der eingebaute FSRS-Algorithmus lernt aus der eigenen Lerngeschichte und spart gegenüber starren Plänen viele Wiederholungen. Tausende fertige Decks, eigene Karten mit Ton und Bild.",
   "einzigartig": {
    "was_nur_er_kann": "Man stellt die gewünschte Behaltensquote ein (z. B. 90 %), und FSRS berechnet für jede einzelne Karte aus der eigenen Lerngeschichte den besten Wiederholungstag.",
    "gegenueber": "Duolingo, Babbel und Busuu legen die Wiederholungen selbst fest; die Behaltensquote kann man dort nicht steuern und eigene Karten kaum anlegen.",
    "beleg": "FSRS-Wiki „The optimal retention“; AnkiMobile-Eintrag im App Store (gleiche SM-2/FSRS-Planung wie Desktop); italki-Auswertung von Reddit-Empfehlungen."
   },
   "links": [L("Hersteller", "https://apps.ankiweb.net"), L("AnkiDroid (Google Play)", "https://play.google.com/store/apps/details?id=com.ichi2.anki"), L("AnkiMobile (App Store)", "https://apps.apple.com/de/app/ankimobile-flashcards/id373493387")]
  },
  "preis_leistung": {
   "produkt": "Duolingo (Gratisversion)",
   "hersteller": "Duolingo Inc.",
   "preis_ca_eur": 0,
   "preis_hinweis": "ca., Stand Nov 2026: gratis mit Werbung; Super/Max kosten extra.",
   "warum": "Unschlagbar darin, eine tägliche Gewohnheit aufzubauen: kurze Lektionen, Spielmechanik, Dutzende Sprachen, gratis. Auf Reddit gilt es als guter Begleiter für den Einstieg – nicht als Kurs, der allein flüssig macht.",
   "links": [L("Hersteller", "https://www.duolingo.com")]
  },
  "geheimtipp": {
   "produkt": "Language Reactor",
   "hersteller": "Language Reactor",
   "preis_ca_eur": 0,
   "preis_hinweis": "ca., Stand Nov 2026: Grundfunktionen gratis; Pro ca. 5 $/Monat; eigenes Netflix-Abo nötig; nur als Erweiterung für Chrome am Computer.",
   "warum": "Macht Netflix und YouTube zum Sprachkurs: Original- und Übersetzungsuntertitel gleichzeitig, Wort anklicken für die Bedeutung, nach jedem Satz automatisch anhalten und wiederholen, Wörter direkt nach Anki schicken. So lernt man mit echten Serien statt künstlicher Übungssätze – genau das, was in Sprachforen als „verständlicher Input“ empfohlen wird.",
   "einzigartig": {
    "was_nur_er_kann": "Doppelte Untertitel bei Netflix und YouTube plus Satz-für-Satz-Steuerung und Export ins eigene Anki-Deck.",
    "gegenueber": "Duolingo, Babbel und Busuu arbeiten mit eigenen Übungssätzen; Netflix selbst zeigt nur eine Untertitelspur.",
    "beleg": "Chrome-Web-Store-Eintrag Language Reactor; Vergleiche 2026 (Trancy – Konkurrent, daher nicht neutral; Lingopie-Review)."
   },
   "worauf_die_leute_schwoeren": "In r/languagelearning sinngemäß: „Anki für Wörter, Serien mit Language Reactor für das Hörverstehen, und dann so früh wie möglich mit echten Menschen sprechen.“",
   "links": [L("Hersteller", "https://www.languagereactor.com"), L("Chrome Web Store", "https://chromewebstore.google.com/detail/language-reactor/hoombieeljmmljlkjmnheibnpciblicm")]
  },
  "alternativen": [
   {"produkt": "Babbel", "wofuer": "strukturierter Kurs mit Grammatik, gut für Deutschsprachige", "preis_ca_eur": 80},
   {"produkt": "Busuu", "wofuer": "Kurs plus Korrekturen durch Muttersprachler", "preis_ca_eur": 70},
   {"produkt": "italki", "wofuer": "Online-Stunden mit echten Lehrern, Sprechen üben", "preis_ca_eur": 0},
   {"produkt": "Pimsleur", "wofuer": "Hören und Sprechen unterwegs, z. B. im Auto", "preis_ca_eur": 200}
  ],
  "worauf_achten": [
   "Wird wirklich gesprochen und gehört, nicht nur getippt?",
   "Gutes Wiederholungssystem für Vokabeln",
   "Echte Inhalte (Serien, Texte) ab dem mittleren Niveau",
   "Grammatik-Erklärungen auf Deutsch",
   "Abo-Preis gegenüber einem echten Lehrer"
  ],
  "vermeiden": [
   "Nur die Duolingo-Serie (Streak) jagen, ohne echte Inhalte – häufigste Reddit-Kritik",
   "„Lebenslang“-Angebote unbekannter Sprach-Apps",
   "Die Erwartung, mit einer einzigen App fließend zu werden"
  ],
  "quellen": [
   Q("italki: Best language learning apps according to Reddit", "https://www.italki.com/en/blog/best-language-learning-apps-reddit", "reddit"),
   Q("FSRS – The optimal retention", "https://github.com/open-spaced-repetition/fsrs4anki/wiki/The-optimal-retention", "hersteller"),
   Q("AnkiMobile im App Store", "https://apps.apple.com/app/id373493387", "hersteller"),
   Q("Anki-Doku: Warum AnkiMobile mehr kostet", "https://docs.ankiweb.net/faqs/why-does-ankimobile-cost-more-than-a-typical-mobile-app", "hersteller"),
   Q("Stiftung Warentest: Englisch-Vokabeltrainer (nur einer gut)", "https://www.test.de/Handy-Nur-ein-Englisch-Vokabeltrainer-ist-gut-4244518-0/", "test"),
   Q("Language Reactor im Chrome Web Store", "https://chromewebstore.google.com/detail/language-reactor/hoombieeljmmljlkjmnheibnpciblicm", "hersteller")
  ],
  "sicherheit": "teilweise",
  "neu_pruefen": "2027-06"
 },
 {
  "id": "rhetorik",
  "name": "Rhetorik & frei sprechen",
  "warum_wichtig": "Wer klar und ruhig spricht, überzeugt im Job, im Vorstellungsgespräch und im Streit – und man kann es trainieren wie einen Muskel.",
  "gral": {
   "produkt": "Yoodli",
   "hersteller": "Yoodli Inc. (USA)",
   "preis_ca_eur": 85,
   "preis_hinweis": "ca., Stand Nov 2026: Starter gratis (5 Sitzungen insgesamt, nicht pro Monat); Pro ca. 8 $/Monat bei Jahreszahlung (11 $ monatlich), Advanced ca. 20 $/Monat – Preise laut mehreren Übersichten, auf yoodli.ai prüfen.",
   "warum": "Ein KI-Trainer mit Gegenüber: Man übt Vorstellungsgespräche, Verkaufsgespräche, Gehaltsverhandlungen oder schwierige Feedback-Gespräche mit einer KI-Person, die antwortet und nachhakt. Danach gibt es Auswertungen zu Füllwörtern, Tempo, Pausen und Wirkung. Deutsch wird unterstützt – Transkript, KI-Stimme und Rückmeldung laufen dann auf Deutsch.",
   "einzigartig": {
    "was_nur_er_kann": "Live-Rollenspiel mit einer KI, die zurückredet (z. B. kritischer Chef, Kunde, Prüfer) – auch auf Deutsch – mit anschließender Auswertung von Füllwörtern und Sprechtempo.",
    "gegenueber": "Orai und Speeko werten nur vorbereitete Reden aus und antworten nicht im Gespräch.",
    "beleg": "Yoodli-Hilfeseite „Language localization“ (Deutsch als Übungssprache); Vergleich gadgetreview/preply: Orai reagiert nicht im Gespräch, Yoodli am besten für realistische Rollenspiele."
   },
   "links": [L("Hersteller", "https://yoodli.ai"), L("Preise", "https://yoodli.ai/pricing")]
  },
  "preis_leistung": {
   "produkt": "Orai",
   "hersteller": "Orai",
   "preis_ca_eur": 45,
   "preis_hinweis": "ca., Stand Nov 2026: Jahresabo je nach Quelle/Land ca. 40–60 $, Lebenslang ca. 100–120 $.",
   "warum": "Ein günstiger Trainer für vorbereitete Reden und Präsentationen: man nimmt sich auf, die App zählt Füllwörter, misst Tempo, Energie und Klarheit und führt durch kurze Lektionen. Für Referate und Vorträge reicht das oft. Achtung: ausgerichtet auf Englisch (aus_wissen).",
   "links": [L("Hersteller", "https://orai.com"), L("App Store", "https://apps.apple.com/de/app/orai-improve-public-speaking/id1203178170")]
  },
  "geheimtipp": {
   "produkt": "VirtualSpeech (VR, Meta Quest)",
   "hersteller": "VirtualSpeech Ltd. (Großbritannien)",
   "preis_ca_eur": 0,
   "preis_hinweis": "ca., Stand Nov 2026: App im Meta-Store gratis mit Zusatzkäufen (ältere Herstellerangabe ca. 5–8 $/Monat); VR-Brille nötig.",
   "warum": "Gegen Lampenfieber hilft nur Üben vor Publikum – hier steht man in der VR-Brille wirklich in einem Saal, Konferenzraum oder Interview, mit eigenen Folien und Notizen. Die App bewertet Blickkontakt, Tempo und Füllwörter. Bewertungen sind gemischt (Store ca. 3,4–3,7 Sterne), aber kein Handy-Trainer erzeugt dieses „Ich stehe da vorne“-Gefühl.",
   "einzigartig": {
    "was_nur_er_kann": "Üben vor einem räumlichen virtuellen Publikum mit eigenen Folien und Blickkontakt-Bewertung.",
    "gegenueber": "Yoodli, Orai und Speeko laufen nur am Handy oder Computer, ohne Publikum im Raum.",
    "beleg": "Meta-Store-Eintrag VirtualSpeech; Steam-Rezension („beste Public-Speaking-App in VR“); Quest Store DB (Kritik an Bedienung und Preis)."
   },
   "worauf_die_leute_schwoeren": "Unter VR-Nutzern sinngemäß: „Komisch am Anfang, aber nach ein paar Runden vor dem virtuellen Saal ist das echte Meeting entspannter.“ (aus_wissen)",
   "links": [L("Meta Quest Store", "https://www.meta.com/experiences/virtualspeech/3973230756042512/"), L("Hersteller", "https://virtualspeech.com")]
  },
  "alternativen": [
   {"produkt": "Toastmasters-Club vor Ort", "wofuer": "echtes Publikum, Feedback, auch deutschsprachige Clubs (kein App)", "preis_ca_eur": 120},
   {"produkt": "Speeko", "wofuer": "Kurse und Auswertung am iPhone (Englisch)", "preis_ca_eur": 65},
   {"produkt": "Ummo", "wofuer": "gezielt Füllwörter abtrainieren", "preis_ca_eur": 0},
   {"produkt": "Vocal Image", "wofuer": "Stimmtraining: Klang, Tiefe, Ausdruck", "preis_ca_eur": 60}
  ],
  "worauf_achten": [
   "Funktioniert die Auswertung auf Deutsch?",
   "Rollenspiel mit Gegenüber oder nur Rede-Analyse?",
   "Messwerte für Füllwörter, Tempo und Pausen",
   "Datenschutz: Wo landen Audio- und Videoaufnahmen?",
   "Zahl der Gratis-Sitzungen vor dem Abo"
  ],
  "vermeiden": [
   "Apps, die nur Englisch auswerten, wenn man auf Deutsch üben will",
   "„Lebenslang“-Deals über Rabattseiten ohne Update-Zusage",
   "Nur aufnehmen und nie vor echten Menschen sprechen – die App ersetzt die Bühne nicht"
  ],
  "quellen": [
   Q("Yoodli – Language Localization Overview", "https://support.yoodli.ai/en/articles/15346192-yoodli-language-localization-overview", "hersteller"),
   Q("Yoodli – Preise", "https://yoodli.ai/pricing", "hersteller"),
   Q("Yoodli Pricing 2026 (aitoolsbakery)", "https://aitoolsbakery.com/blog/yoodli-pricing-2026/", "presse"),
   Q("The Best Apps for Becoming a Better Public Speaker", "https://www.gadgetreview.com/?p=383963", "test"),
   Q("Preply – Best public speaking apps", "https://preply.com/en/blog/best-public-speaking-apps/", "presse"),
   Q("VirtualSpeech im Meta Quest Store", "https://www.meta.com/experiences/virtualspeech/3973230756042512/", "hersteller")
  ],
  "sicherheit": "teilweise",
  "neu_pruefen": "2027-06 (Preise der KI-Trainer ändern sich schnell)"
 },
 {
  "id": "finanzen-haushaltsbuch",
  "name": "Finanzen & Haushaltsbuch",
  "warum_wichtig": "Wer sieht, wohin das Geld fließt, findet vergessene Abos und spart oft hunderte Euro im Jahr – ohne auf etwas Wichtiges zu verzichten.",
  "gral": {
   "produkt": "Finanzguru",
   "hersteller": "dwins GmbH (Frankfurt)",
   "preis_ca_eur": 0,
   "preis_hinweis": "ca., Stand Nov 2026: Basis dauerhaft gratis; Plus je nach Angebot ca. 2,99 €/Monat oder 0,99 €/Woche (Anbieter testet unterschiedliche Preise – vor Abschluss genau prüfen).",
   "warum": "Verbindet alle deutschen Konten und Karten in einer App, sortiert die Ausgaben automatisch und erkennt Verträge und Abos aus den Kontobewegungen. Kündigen geht direkt aus der App – schon in der Gratisversion. Finanztest (11/2023) prüfte 13 Haushaltsbuch-Apps: Apps mit Kontoverknüpfung schnitten besser ab; ein Ratgeber nennt Finanzguru den Testsieger (Ergebnis auf test.de hinter Bezahlschranke, daher nicht selbst bestätigt). Plus bringt Budgets, Prognosen und die ganze Buchungshistorie (gratis: 3 Monate).",
   "einzigartig": {
    "was_nur_er_kann": "Erkennt Verträge und Abos automatisch aus den Kontobewegungen und kündigt sie mit wenigen Klicks direkt aus der App – kostenlos.",
    "gegenueber": "YNAB, MoneyMoney, Banking4 und Actual Budget haben keinen eingebauten Kündigungsservice.",
    "beleg": "test.de Haushaltsbuch-Apps (11/2023, Kontoverknüpfung besser); Tests von neuebanken.de und giga.de zu Gratisumfang (Multibanking, Vertragserkennung, Kündigungsservice, 1 Budget)."
   },
   "links": [L("Hersteller", "https://finanzguru.de"), L("App Store", "https://apps.apple.com/de/app/id1214803607")]
  },
  "preis_leistung": {
   "produkt": "Banking4 Home",
   "hersteller": "Subsembly GmbH",
   "preis_ca_eur": 10,
   "preis_hinweis": "ca., Stand Nov 2026: Einmalkauf ca. 9,99 € (Android/iOS) bzw. ca. 40 € (Windows) laut konto.org (Stand April 2026); Business/Professional im Abo.",
   "warum": "Ein Einmalkauf statt Abo: Banking4 spricht per FinTS direkt mit der eigenen Bank, ohne dass die Kontodaten über die Server eines Start-ups laufen (aus_wissen). Kategorien, Budgets, Kassenbuch und Überweisungen auf Android, iPhone, Mac und Windows. Für Leute, die Kontrolle ohne Monatskosten wollen.",
   "links": [L("Hersteller", "https://subsembly.com"), L("App Store", "https://apps.apple.com/de/app/id508439497")]
  },
  "geheimtipp": {
   "produkt": "Actual Budget",
   "hersteller": "Actual Budget (Open-Source-Projekt)",
   "preis_ca_eur": 0,
   "preis_hinweis": "ca., Stand Nov 2026: gratis und Open Source; für Sync ein eigener kleiner Server oder ein günstiger Hoster nötig.",
   "warum": "Bietet die Umschlag-Methode, für die YNAB berühmt ist („jedem Euro eine Aufgabe geben“), für 0 € statt rund 102 € im Jahr. Die Daten bleiben bei einem selbst. Seit Version 26.6 gibt es (noch als experimentell markiert) automatischen Abruf europäischer Bankkonten über Enable Banking; Version 26.11 erwähnt automatisches Bank-Syncen.",
   "einzigartig": {
    "was_nur_er_kann": "Die YNAB-Budgetmethode als kostenlose Open-Source-Software, die man selbst betreibt – mit EU-Bankanbindung über Enable Banking.",
    "gegenueber": "YNAB kostet ca. 102 €/Jahr und bindet deutsche Banken nur teilweise an; Finanzguru und MoneyMoney haben keine echte Umschlag-Budgetierung.",
    "beleg": "Actual-Doku „Enable Banking“ und Release 26.6.0; YNAB-Preis im App Store (EU ca. 101,99 €/Jahr) und YNAB-Supportseite „Direct Import in Europe“."
   },
   "worauf_die_leute_schwoeren": "In r/ynab und r/selfhosted sinngemäß: „Actual ist das, was YNAB früher war – nur kostenlos und mit eigenen Daten“ (aus_wissen).",
   "links": [L("Hersteller", "https://actualbudget.org")]
  },
  "alternativen": [
   {"produkt": "YNAB", "wofuer": "die Budget-Methode mit Kursen und Community; deutsche Banken nur teilweise", "preis_ca_eur": 102},
   {"produkt": "MoneyMoney (Mac)", "wofuer": "Mac-Banking-Klassiker, seit 09/2026 79,99 € einmalig; Entwicklung 2026 zeitweise ins Stocken geraten", "preis_ca_eur": 80},
   {"produkt": "Outbank", "wofuer": "Multibanking im Abo", "preis_ca_eur": 50},
   {"produkt": "Tabellenkalkulation", "wofuer": "volle Kontrolle, null Kosten, aber Handarbeit", "preis_ca_eur": 0}
  ],
  "worauf_achten": [
   "Verbindung zu deutschen Banken (FinTS/PSD2) zuverlässig?",
   "Wo liegen die Daten, wer verdient woran?",
   "Automatische Kategorien und Vertragserkennung",
   "Einmalkauf oder Abo – über Jahre gerechnet",
   "Export als CSV, falls man wechselt"
  ],
  "vermeiden": [
   "Apps, die Daten an Dritte weitergeben – Finanztest bemängelte das z. B. bei Money Manager (Note 3,1)",
   "Plus-Abos abschließen, ohne den angezeigten Preis zu prüfen (Finanzguru testet verschiedene Preise)",
   "Bank-PIN oder TAN in Apps unbekannter Herkunft eingeben"
  ],
  "quellen": [
   Q("test.de – Haushaltsbuch per App (13 Apps)", "https://www.test.de/Haushaltsbuch-App-Test-5600647-0/", "test"),
   Q("test.de Presse – Budgetplaner mit Kontoverknüpfung besser", "https://www.test.de/presse/pressemitteilungen/Haushaltsbuch-per-App-Budgetplaner-mit-Kontoverknuepfung-besser-6053771-0/", "test"),
   Q("neuebanken.de – Finanzguru Test", "https://www.neuebanken.de/finanzguru-test/", "test"),
   Q("konto.org – Banking 4", "https://www.konto.org/software/banking-4/", "presse"),
   Q("ifun.de – MoneyMoney verdoppelt Preis", "https://www.ifun.de/moneymoney-verdoppelt-preis-support-weiter-unter-druck-287998/", "presse"),
   Q("Actual Budget – Enable Banking", "https://actualbudget.org/docs/advanced/bank-sync/enable-banking", "hersteller"),
   Q("YNAB – Direct Import in Europe", "https://support.ynab.com/en_us/direct-import-in-europe-Syae1z_A9.md", "hersteller")
  ],
  "sicherheit": "teilweise",
  "neu_pruefen": "2027-01 (neuer Finanztest möglich, MoneyMoney-Entwicklung)"
 },
 {
  "id": "krypto-wallet",
  "name": "Krypto-Hardware-Wallet (allgemein, keine Anlageberatung)",
  "warum_wichtig": "Wer Kryptowährungen besitzt, sollte die Schlüssel selbst halten – ein Hardware-Wallet hält sie offline und damit außer Reichweite von Schadsoftware und Börsenpleiten.",
  "gral": {
   "produkt": "Trezor Safe 5",
   "hersteller": "SatoshiLabs / Trezor (Tschechien)",
   "preis_ca_eur": 169,
   "preis_hinweis": "ca., Stand Nov 2026: offizieller Preis ca. 169 € (Händler Juli 2026); auch als Bitcoin-only-Version.",
   "warum": "Kombiniert, was in Krypto-Foren am meisten zählt: vollständig quelloffene Firmware, ein zertifizierter Sicherheitschip (EAL6+), Farb-Touchscreen mit Vibrations-Rückmeldung und eine einfache App. Mehrere Vergleiche 2026 nennen ihn die beste Wahl für die meisten – gleiche Grundsicherheit wie das teurere Safe 7.",
   "einzigartig": {
    "was_nur_er_kann": "Mehrteiliges Backup (Shamir/„Multi-share“): Die Wiederherstellung wird z. B. auf 3 Zettel verteilt, von denen 2 reichen – ein einzelner gefundener Zettel nützt einem Dieb nichts.",
    "gegenueber": "Ledger und BitBox sichern nur über eine einzelne Wörterliste; Ledger bietet stattdessen den bezahlten Cloud-Dienst „Recover“ (aus_wissen).",
    "beleg": "BTC-ECHO-Test Trezor Safe 5 (169 €); Händler-/Verzeichniseinträge mit „Shamir-Backup“ bzw. „multi-share backup“; Cointelegraph-Vergleich 2026."
   },
   "links": [L("Hersteller", "https://trezor.io/trezor-safe-5"), AZ("Trezor Safe 5")]
  },
  "preis_leistung": {
   "produkt": "Trezor Safe 3",
   "hersteller": "SatoshiLabs / Trezor",
   "preis_ca_eur": 79,
   "preis_hinweis": "ca., Stand Nov 2026: rund 79 € (Test 2026, nur eine Quelle).",
   "warum": "Gleiche quelloffene Trezor-Software und ebenfalls ein Sicherheitschip (aus_wissen), aber mit kleinem Display und Tasten statt Touchscreen. Für weniger als die Hälfte des Safe 5 bekommt man den Kern dessen, worauf es ankommt: Schlüssel offline, Bestätigung am Gerät.",
   "links": [L("Hersteller", "https://trezor.io/trezor-safe-3"), AZ("Trezor Safe 3")]
  },
  "geheimtipp": {
   "produkt": "BitBox02 Nova",
   "hersteller": "BitBox Swiss (Schweiz)",
   "preis_ca_eur": 175,
   "preis_hinweis": "ca., Stand Nov 2026: ca. 175 € (Multi- und Bitcoin-only-Edition gleich teuer); erste Generation ca. 149 €.",
   "warum": "Kaum teurer als das Safe 5, aber mit einem zusätzlichen verschlüsselten Backup auf microSD-Karte, Bluetooth und iPhone-Unterstützung, kratzfestem Glas-OLED und in der Schweiz entwickelt. Die Bitcoin-only-Version hat weniger Code und damit weniger Angriffsfläche. Die 24 Wörter auf Papier oder Stahl sollte man trotzdem zusätzlich aufbewahren.",
   "einzigartig": {
    "was_nur_er_kann": "Backup und Wiederherstellung über eine verschlüsselte microSD-Karte direkt im Gerät – zusätzlich zur Wörterliste.",
    "gegenueber": "Trezor und Ledger sichern nur über Wörterlisten (Ledger zusätzlich über den kostenpflichtigen Cloud-Dienst Recover).",
    "beleg": "Cointelegraph-Review BitBox02; Freenance-Review 2026; niederländischer Test mit Herstellerpreis 175 € (Stand 01.11.2026)."
   },
   "worauf_die_leute_schwoeren": "In r/Bitcoin sinngemäß: „BitBox02 Bitcoin-only ist die schlichte, sichere Wahl – Trezor, wenn man Open Source plus viele Coins will.“ (aus_wissen)",
   "links": [L("Hersteller", "https://bitbox.swiss"), AZ("BitBox02 Nova")]
  },
  "alternativen": [
   {"produkt": "Trezor Safe 7", "wofuer": "prüfbarer Sicherheitschip TROPIC01, Post-Quanten-Signaturen für Firmware", "preis_ca_eur": 249},
   {"produkt": "Ledger Nano X / Flex", "wofuer": "sehr viele Coins, Bluetooth – Firmware nicht quelloffen", "preis_ca_eur": 130},
   {"produkt": "Coldcard", "wofuer": "Bitcoin-only für Fortgeschrittene, komplett offline nutzbar", "preis_ca_eur": 180}
  ],
  "worauf_achten": [
   "Nur direkt beim Hersteller oder autorisierten Händlern kaufen",
   "Quelloffene Firmware und Sicherheitschip",
   "Wörterliste auf Papier oder Stahl, niemals als Foto oder in der Cloud",
   "Unterstützt das Gerät die Coins, die man wirklich hat?",
   "Gute Begleit-App ohne Zwang zu Konto oder Cloud"
  ],
  "vermeiden": [
   "Gebrauchte Geräte oder Geräte mit beiliegender „vorausgefüllter“ Wörterliste – klassischer Betrug",
   "Wörter digital speichern (Foto, Notiz-App, Mail)",
   "Gefälschte Wallet-Apps und Support-„Mitarbeiter“, die nach den Wörtern fragen",
   "Nach dem Ledger-Kundendatenleck 2020 kursieren bis heute Phishing-Briefe und -Mails (aus_wissen)"
  ],
  "quellen": [
   Q("Cointelegraph – Crypto hardware wallets compared for 2026", "https://cointelegraph.com/news/crypto-hardware-wallets-compared-for-2026", "test"),
   Q("BTC-ECHO – Trezor Safe 5 Test und Erfahrungen", "https://www.btc-echo.de/reviews/erfahrungen/trezor-safe-5-test-und-erfahrungen/", "test"),
   Q("BTC-ECHO – Bitcoin-Wallet-Vergleich 2026", "https://www.btc-echo.de/news/bitcoin-wallet-vergleich-2026-223535/", "presse"),
   Q("Trezor – Safe 7 (TROPIC01, Post-Quanten)", "https://trezor.io/trezor-safe-7", "hersteller"),
   Q("Cointelegraph – BitBox02 Review", "https://cointelegraph.com/learn/articles/bitbox02-review", "test"),
   Q("Freenance – BitBox02 Review 2026", "https://freenance.io/products/bitbox02-review-2026-swiss-hardware-wallet-bitcoin-only-multi-asset/", "presse")
  ],
  "sicherheit": "teilweise",
  "neu_pruefen": "2027-03 (neue Modelle, Preise)"
 },
 {
  "id": "krypto-tracker-steuer",
  "name": "Krypto-Portfolio-Tracker & Steuer (allgemein, keine Anlage- oder Steuerberatung)",
  "warum_wichtig": "Seit 1.1.2026 melden Krypto-Anbieter Kundendaten nach DAC8 an die Steuerbehörden – die eigenen Aufzeichnungen müssen also zu dem passen, was das Finanzamt ohnehin sieht.",
  "gral": {
   "produkt": "Blockpit",
   "hersteller": "Blockpit AG (Österreich)",
   "preis_ca_eur": 0,
   "preis_hinweis": "ca., Stand Nov 2026: Portfolio-Tracking gratis; Steuerreport je nach Anzahl der Transaktionen ca. 49–549 € pro Steuerjahr.",
   "warum": "Auf das deutsche und österreichische Steuerrecht zugeschnitten: zeigt, welche Bestände schon länger als ein Jahr gehalten werden (in Deutschland nach § 23 EStG dann in der Regel steuerfrei), füllt die Anlage SO vor und exportiert für WISO Steuer. Deutsche Oberfläche. Beim BTC-ECHO Community Award vorne mit 4,6 von 5 Sternen.",
   "einzigartig": {
    "was_nur_er_kann": "Haltefrist-Ansicht, die für jeden Bestand zeigt, ab welchem Tag ein Verkauf nach deutscher Ein-Jahres-Regel steuerfrei wäre – plus vorausgefüllte Anlage SO und WISO-Export.",
    "gegenueber": "Internationale Tracker wie CoinStats, Delta oder CoinGecko kennen die deutsche Haltefrist nicht; Koinly kann deutsche Berichte, ist aber weniger auf DACH ausgerichtet (aus_wissen).",
    "beleg": "Tangem-Ratgeber und KoinX zu Krypto-Steuertools in Deutschland 2026; BTC-ECHO Community Award; CoinTracker-Steuerleitfaden Deutschland 2026 (DAC8)."
   },
   "links": [L("Hersteller", "https://www.blockpit.io")]
  },
  "preis_leistung": {
   "produkt": "CoinGecko (App)",
   "hersteller": "CoinGecko",
   "preis_ca_eur": 0,
   "preis_hinweis": "ca., Stand Nov 2026: Portfolio-Funktion gratis (aus_wissen).",
   "warum": "Wer nur sehen will, was die eigenen Bestände wert sind, trägt sie in der kostenlosen CoinGecko-App von Hand ein – ganz ohne Börsen-Schlüssel oder Wallet-Verknüpfung. Unabhängige Kursdaten zu Tausenden Coins, Preisalarme (aus_wissen).",
   "links": [L("Hersteller", "https://www.coingecko.com")]
  },
  "geheimtipp": {
   "produkt": "rotki",
   "hersteller": "Rotki Solutions GmbH (Open Source)",
   "preis_ca_eur": 0,
   "preis_hinweis": "ca., Stand Nov 2026: Kern gratis (AGPL-3.0); Premium mit Sync und mehr Grenzen je nach Quelle ab ca. 9 €/Monat.",
   "warum": "Läuft auf dem eigenen Computer, die Datenbank ist mit AES-256 verschlüsselt, und Wallet-Adressen, Kontostände und Handelsdaten landen nie auf einem fremden Server. Trotzdem: Börsen, Wallets, DeFi und Staking, mit einstellbarer Gewinn-/Verlust-Rechnung für Steuer-Exporte.",
   "einzigartig": {
    "was_nur_er_kann": "Komplette Portfolio- und Steuerauswertung, ohne dass Adressen und Bestände je beim Anbieter gespeichert werden – quelloffen und lokal.",
    "gegenueber": "Blockpit, CoinTracking, Koinly und CoinStats verarbeiten alle Daten in ihrer eigenen Cloud.",
    "beleg": "rotki-Doku Premium; stateofsurveillance-Eintrag (SQLCipher, AES-256, AGPL-3.0); Gate-Wiki rotki Review."
   },
   "worauf_die_leute_schwoeren": "In datenschutzbewussten Krypto-Foren sinngemäß: „Wer seine ganze Wallet-Historie keinem Start-up geben will, nimmt rotki“ (aus_wissen).",
   "links": [L("Hersteller", "https://rotki.com")]
  },
  "alternativen": [
   {"produkt": "CoinTracking", "wofuer": "Finanzwissen-Testsieger 2026 (92 %), viele Börsen, ab ca. 39 €/Jahr", "preis_ca_eur": 39},
   {"produkt": "Koinly", "wofuer": "international, viele Länder", "preis_ca_eur": 50},
   {"produkt": "Divly", "wofuer": "schnellster Weg zum deutschen Steuerbericht", "preis_ca_eur": 50},
   {"produkt": "CoinStats", "wofuer": "Tracking mit sehr vielen DeFi-Protokollen", "preis_ca_eur": 0}
  ],
  "worauf_achten": [
   "Deutsche Steuerlogik: Haltefrist, FIFO, Anlage SO",
   "Importe für die eigenen Börsen und Wallets",
   "Preis nach Zahl der Transaktionen im Steuerjahr",
   "Börsen-Schlüssel nur mit Leserechten anlegen",
   "Export für Steuerberater"
  ],
  "vermeiden": [
   "Börsen-API-Schlüssel mit Handels- oder Auszahlungsrechten in einen Tracker eintragen",
   "Unbekannte Tracker-Apps aus Werbeanzeigen (Phishing-Gefahr)",
   "Den Steuerbericht ungeprüft übernehmen – Fehler bei Importen sind häufig"
  ],
  "quellen": [
   Q("Tangem – Top 10 Crypto Tax Reporting Tools in Germany (2026)", "https://tangem.com/en/blog/post/crypto-tax-tools-germany/", "presse"),
   Q("CoinTracker – Germany Crypto Tax Guide 2026", "https://cointracker.io/blog/germany-crypto-tax-guide", "presse"),
   Q("Finanzwissen – Krypto-Steuer-Tools im Vergleich", "https://finanzwissen.de/vergleich/krypto-steuer-tools/", "test"),
   Q("BTC-ECHO – Community Award Krypto-Steuer-Tools", "https://www.btc-echo.de/news/btc-echo-community-award-die-besten-krypto-steuer-tools-165400/", "presse"),
   Q("rotki – Premium-Doku", "https://docs.rotki.com/premium/", "hersteller"),
   Q("stateofsurveillance – rotki", "https://stateofsurveillance.org/resources/rotki/", "presse")
  ],
  "sicherheit": "teilweise",
  "neu_pruefen": "2027-02 (Steuersaison, Preise, DAC8-Praxis)"
 }
]
