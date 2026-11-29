# Quellen-Kürzel und Hilfsfunktionen für das Kapitel "Zweckentfremden, Basteln, Reparieren".
# Titel ohne Marken-/Herstellernamen, wo es um Hersteller- oder Händlerseiten geht; der Link führt zum Original.
from urllib.parse import quote_plus

Q = {
    # SIM / Handy
    "heise_sim": ("heise: iPhone-SIM-Karte einlegen (Büroklammer als Notlösung, vorsichtig)", "https://www.heise.de/tipps-tricks/iPhone-SIM-Karte-einlegen-4514130.html"),
    "blau_sim": ("Ratgeber eines Mobilfunkanbieters: SIM-Karte im Handy wechseln", "https://www.blau.de/guide/tipps/iphone-sim-karte-wechseln/"),
    "recharge_sim": ("Ratgeber: SIM-Karte wechseln – keine Nähnadeln oder Reißzwecken", "https://www.recharge.com/blog/de-ch/ch/anleitung-sim-karte-im-iphone-wechseln-iphone-8-17"),
    "macwelt_reis": ("Macwelt: Hersteller warnt – keinen Reis zum Trocknen des Handys verwenden", "https://www.macwelt.de/article/2241565/apple-warnt-keinen-reis-zum-iphone-trocknen-verwenden.html"),
    "nbc_reis": ("Notebookcheck: Warnung vor Reis, empfohlene Alternative", "https://www.notebookcheck.com/Apple-warnt-davor-feuchte-iPhones-in-Reis-zu-legen-empfiehlt-Alternative.804897.0.html"),
    "netzwelt_zahnpasta": ("Netzwelt: Display-Kratzer entfernen – Herstellervideo zeigt, warum Zahnpasta schadet", "https://www.netzwelt.de/news/211570-kratzer-display-entfernen-xiaomi-zeigt-euch-geht.html"),
    "vodafone_mythen": ("Ratgeber eines Mobilfunkanbieters: Smartphone-Mythen und Hausrezepte", "https://www.vodafone.de/featured/article/smartphone-mythen-und-hausrezepte-fuer-den-ernstfall-welche-tipps-und-tricks-helfen-wirklich-170057"),
    "euronics_kratzer": ("Ratgeber eines Elektronikhändlers: Kratzer vom Handydisplay entfernen – funktioniert das?", "https://trendblog.euronics.de/mobile-web/kratzer-vom-handydisplay-entfernen-funktioniert-das-wirklich-104487/"),
    # Silber / Alufolie / Schere
    "sachsen_silber": ("Sächsischer Bildungsserver: Silber-Reinigung (Unterrichtsmaterial, PDF)", "https://cms.sachsen.schule/fileadmin/_special/gruppen/807/Silber-Reinigung.pdf"),
    "oeko_silber": ("Öko-Test: Silber reinigen – so wird Besteck und Schmuck mit Hausmitteln sauber", "https://www.oekotest.de/freizeit-technik/Silber-reinigen-So-wird-Besteck-und-Schmuck-mit-Hausmitteln-sauber_10715_1.html"),
    "chemie_silber": ("chemie.de Lexikon: Silberpflege", "https://www.chemie.de/lexikon/Silberpflege.html"),
    "zdf_silber": ("ZDFheute: Silber richtig reinigen", "https://www.zdfheute.de/ratgeber/silber-silberschmuck-reinigen-hausmittel-glanz-100.html"),
    "wp_tarnish": ("Wikipedia (en): Tarnish", "https://en.wikipedia.org/wiki/Tarnish"),
    "lecker_schere": ("lecker.de: So einfach kann man Scheren zu Hause schleifen", "https://www.lecker.de/schere-schaerfen-84890.html"),
    "antwort_schere": ("antwort.net: Schärft das Schneiden von Alufolie stumpfe Scheren?", "https://www.antwort.net/a/antwort.net/stimmt-es-dass-man-stumpfe-scheren-wieder-schaerfen-kann-indem-man-mehrmals-durch-ein-stueck-alufolie-schneidet.html"),
    "hd_schere": ("House Digest: Can aluminum really sharpen your dull scissors?", "https://www.housedigest.com/1900917/sharpen-scissors-aluminum-foil-hack-budget-friendly-kitchen-diy/"),
    "pcwelt_aaa": ("PC-Welt: Trick – kleine Batterie in große verwandeln (keine Dauerlösung)", "https://www.pcwelt.de/article/1998347/trick-kleine-batterie-im-grosse-batterie-verwandeln.html"),
    "popsci_aaa": ("Popular Science: How to turn AAA batteries into AAs", "https://www.popsci.com/diy/aluminum-foil-battery-trick/"),
    # Kleinteile
    "rs_kabelbinder": ("RS: Kabelbinder-Leitfaden (Aufbau, Sperrzunge, lösbare Typen)", "https://at.rs-online.com/web/content/discovery-portal/produktratgeber/kabelbinder-leitfaden"),
    "viox_kabelbinder": ("Wie funktionieren Kabelbinder? Verriegelungsmechanismus und Typen", "https://viox.com/de/how-do-cable-ties-work/"),
    "wp_kabelbinder": ("Wikipedia: Kabelbinder", "https://de.wikipedia.org/wiki/Kabelbinder"),
    "bergzeit_zipper": ("Bergzeit Magazin: Reißverschluss reparieren – die gängigsten Defekte", "https://www.bergzeit.de/magazin/reissverschluss-reparieren-so-behebst-du-die-gangigsten-defekte/"),
    "gs_bueroklammer": ("Gelbe Seiten Ratgeber: Büroklammer-Tricks", "https://www.gelbeseiten.de/ratgeber/hg/bueroklammer-tricks-kleine-helfer-fuer-zu-hause-und-unterwegs"),
    "wp_bueroklammer": ("Wikipedia: Büroklammer", "https://de.wikipedia.org/wiki/B%C3%BCroklammer"),
    "gs_kabel": ("Gelbe Seiten Ratgeber: Kabelsalat vermeiden (Foldback-Klammern)", "https://www.gelbeseiten.de/ratgeber/hg/kabelsalat-vermeiden-diese-4-tipps-sind-stylish-und-praktisch"),
    "enbw_kabel": ("Blog eines Energieversorgers: Ordnung im Home-Office – Wege aus dem Kabelsalat", "https://www.enbw.com/blog/wohnen/smart-home/in-reih-und-glied-wege-aus-dem-kabelsalat/"),
    "galaxus_foldback": ("Galaxus: Auf Foldback-Klammern möchte ich nie mehr verzichten", "https://www.galaxus.at/de/page/auf-foldback-klammern-moechte-ich-nie-mehr-verzichten-40169"),
    "gs_waescheklammer": ("Gelbe Seiten Ratgeber: Wäscheklammern aus Holz – 5 Verwendungen", "https://www.gelbeseiten.de/ratgeber/hg/waescheklammern-aus-holz-5-geniale-verwendungen-fuer-die-alleskoenner"),
    "fuersie_waescheklammer": ("fuersie.de: 7 Haushaltstricks mit Wäscheklammern", "https://www.fuersie.de/lifestyle/7-clevere-haushaltstricks-mit-waescheklammern-8818.html"),
    "bauhaus_nagel": ("Ratgeber eines Baumarkts: Nagelkunde (Nagel mit Pappe oder Zange halten)", "https://www.bauhaus.at/beratung/tipps-ideen/nagelkunde"),
    "tonline_gummi": ("t-online: Kaputte Schrauben lösen – so funktioniert der Gummi-Trick", "https://www.t-online.de/heim-garten/bauen/id_47526530/kaputte-schrauben-loesen-so-funktioniert-der-gummi-trick.html"),
    "hausjournal_schraube": ("Hausjournal: Schraube rundgedreht – was tun?", "https://www.hausjournal.net/schraube-rund-was-tun"),
    "toom_schraube": ("Ratgeber eines Baumarkts: Schrauben-Tipps (Schraubenausdreher)", "https://toom.de/selbermachen/werkstatt-maschinen/heimwerkerpraxis/schrauben-tipps/"),
    # Haushalt
    "rewe_torte": ("REWE: Torte schneiden – so gelingt es (Zahnseide ohne Menthol)", "https://www.rewe.de/ernaehrung/torte-schneiden"),
    "hd24_zahnseide": ("Heidelberg24: Torte, Zimtschnecken und Mozzarella mit Zahnseide schneiden", "https://www.heidelberg24.de/ratgeber/kuechen-hack-tipp-torte-schneiden-zimtschnecken-gebaeck-zahnseide-zr-92311385.html"),
    "lecker_torte": ("lecker.de: Torten schneiden – einfach und gleichmäßig", "https://www.lecker.de/torten-schneiden-83268.html"),
    "oeko_urlaub": ("Öko-Test: Pflanzen bewässern im Urlaub – 4 Tricks", "https://www.oekotest.de/bauen-wohnen/pflanzen-bewaessern-im-urlaub-4-tricks-damit-ihre-pflanzen-ueberleben_11917_1.html"),
    "zdf_urlaub": ("ZDFheute: Bewässerung für Pflanzen – diese Systeme helfen im Urlaub", "https://www.zdfheute.de/ratgeber/garten-urlaub-pflanzen-giessen-waessern-100.html"),
    "utopia_urlaub": ("Utopia: Pflanzen bewässern im Urlaub – DIY-Ideen", "https://utopia.de/ratgeber/pflanzen-bewaessern-im-urlaub-diy-bewaesserungsideen"),
    "gj_pet": ("Gartenjournal: Bewässerung mit PET-Flaschen", "https://www.gartenjournal.net/bewaesserung-mit-pet-flaschen"),
    "hornbach_tonkegel": ("Baumarkt-Angebot: Tonkegel für Wein- und PET-Flaschen (4 Stück, Preisbeispiel)", "https://www.hornbach.de/p/topfpflanzenbewaesserung-hydro-wine-4-stk-tonkegel-fuer-wein-pet-flaschen/12421685/"),
    "ticker_becher": ("iphone-ticker: Passive Klangverstärker – Pappbecher im Test (59 auf 72 dB, Einzeltest 2012)", "https://www.iphone-ticker.de/passive-iphone-klangverstarker-gute-noten-fur-den-pappbecher-33730/"),
    "techbook_rolle": ("Techbook: Handy-Lautsprecher aus einer Klopapierrolle basteln", "https://www.techbook.de/mobile-lifestyle/sound-to-go/wie-man-aus-einer-klopapier-rolle-einen-handy-lautsprecher-bastelt"),
    "radiomuseum_trichter": ("Radiomuseum: Lautsprecher (Trichter passt Schall an, statt ihn zu verstärken; PDF)", "https://www.radiomuseum.org/forumdata/users/133/PDF/Lautsprecher.pdf"),
    "rossmann_daunen": ("Ratgeber einer Drogeriekette: Daunenjacke waschen (Tennisbälle im Trockner)", "https://www.rossmann.de/de/haushalt/ratgeber/waschen/daunenjacke-waschen"),
    "atomic_daunen": ("Waschanleitung eines Sportartikelherstellers für Daunenjacken (PDF)", "https://www.atomic.com/sites/default/files/care-instructions/DAUNENJACKEN_Waschanleitung_DE.pdf"),
    "vaude_daunen": ("Outdoor-Hersteller: Daunenjacke und Daunenschlafsack richtig waschen und trocknen", "https://www.vaude.com/be/en/blog/post/how-do-i-wash-and-dry-my-down-jacket-and-down-sleeping-bag-correctly.html"),
    "lidl_daunen": ("Ratgeber eines Discounters: Daunenjacke waschen oder reinigen (max. 60 °C, max. 1 h am Stück)", "https://www.lidl.de/c/daunenjacke-waschen-oder-reinigen/s10005515"),
    "vz_silica": ("Verbraucherzentrale NRW: Sind Päckchen mit Silica-Gel giftig?", "https://www.verbraucherzentrale.nrw/wissen/projekt-schadstoffberatung/schadstoffberatung-kleidung-schuhe-accessoires/sind-paeckchen-mit-silicagel-giftig-76001"),
    "oeko_silica": ("Öko-Test: Silica-Gel nicht wegwerfen – wofür man die Tütchen nutzen kann", "https://www.oekotest.de/bauen-wohnen/Silica-Gel-nicht-wegwerfen-Wofuer-Sie-die-Tuetchen-noch-verwenden-koennen_11467_1.html"),
    "hd24_silica": ("Heidelberg24: Kieselgel-Beutel – Haushaltstricks (max. 80 °C im Beutel)", "https://www.heidelberg24.de/ratgeber/kieselgel-beutel-diese-haushalt-tricks-sollten-sie-kennen-silica-tipps-tricks-zr-94401096.html"),
    "wp_kieselgel": ("Wikipedia: Kieselgel", "https://de.wikipedia.org/wiki/Kieselgel"),
    # Reparieren
    "weicon_loch": ("Blog eines Klebstoffherstellers: Schrank-Scharnier reparieren (Holzleim und Dübel/Zahnstocher)", "https://blog.weicon.de/index.php/schrank-scharnier-reparieren"),
    "woodworker_loch": ("Woodworker-Forum: Ausgerissenes Schraubloch – Streichholz mit Leim (Erfahrungsbericht)", "https://www.woodworker.de/forum/posts/1292433/"),
    "heimwerker_holz": ("heimwerker.de: Holz ausbessern und reparieren (Delle mit Bügeleisen, Wollstufe)", "https://www.heimwerker.de/holz-ausbessern-und-reparieren/"),
    "utopia_holz": ("Utopia: Holz ausbessern und reparieren", "https://utopia.de/ratgeber/holz-ausbessern-und-reparieren-so-einfach-gehts_360370/"),
    "bauhaus_holz": ("Ratgeber eines Baumarkts: Schäden im Holz ausbessern", "https://www.bauhaus.at/ratgeber/renovieren-modernisieren/schaeden-im-holz-ausbessern"),
    "tonline_parkett": ("t-online: Dellen und matte Stellen im Parkett entfernen", "https://www.t-online.de/heim-garten/haushaltstipps/id_87546344/so-entfernen-sie-dellen-und-matte-stellen-im-parkett.html"),
    "selbst_walnuss": ("selbst.de: Praxis-Tipp – Walnüsse gegen Kratzer", "https://www.selbst.de/praxis-tipp-walnuesse-gegen-kratzer-32528.html"),
    "immowelt_walnuss": ("immowelt Ratgeber: Kratzer im Holz – Möbel mit einem einfachen Trick aufpolieren", "https://www.immowelt.de/ratgeber/news/kratzer-im-holz-wie-du-deine-moebel-mit-einem-einfachen-trick-aufpolierst"),
    "muenster_moebel": ("Stadt Münster, Umwelttipps: Möbelpflege (PDF)", "https://www.stadt-muenster.de/fileadmin//user_upload/stadt-muenster/67_umwelt/pdf/tipps/tipp_moebelpflege.pdf"),
    "blick_bleistift": ("Blick: Bleistift-Trick für klemmende Reißverschlüsse", "https://www.blick.ch/life/mode/bleistift-trick-so-reparierst-du-klemmende-reissverschluesse-id22000464.html"),
    "gs_reissverschluss": ("Gelbe Seiten Ratgeber: Reißverschluss klemmt – 4 Tricks", "https://www.gelbeseiten.de/ratgeber/hg/sos-reißverschluss-klemmt-4-tricks-fuer-schnelle-hilfe"),
    "hausjournal_wachs": ("Hausjournal: Reißverschluss mit Kerzenwachs gängig machen", "https://www.hausjournal.net/reissverschluss-kerzenwachs"),
    "pcwelt_knick": ("PC-Welt: Kabel vor dem Knicken schützen (Kugelschreiberfeder)", "https://www.pcwelt.de/article/1166702/kabel-vor-knicken-schuetzen.html"),
    "techbook_knick": ("Techbook: Ständig Kabelbruch? Der Kugelschreiber-Trick", "https://www.techbook.de/mobile-lifestyle/staendig-kabelbruch-probier-den-kugelschreiber-trick"),
    "heise_batterie": ("heise: Batterie ausgelaufen – was tun?", "https://www.heise.de/tipps-tricks/Batterie-ausgelaufen-was-tun-7138622.html"),
    "stz_batterie": ("Stuttgarter Zeitung: Batterie ausgelaufen – Reinigung und Entsorgung", "https://www.stuttgarter-zeitung.de/wissen/batterie-ausgelaufen-mhsd-78889041.html"),
    "wp_leakage": ("Wikipedia (en): Battery leakage (Kaliumhydroxid in Alkalibatterien)", "https://en.wikipedia.org/wiki/Battery_leakage"),
    "uba_batterie": ("Umweltbundesamt: Batterien und Akkus – Umwelttipps", "https://www.umweltbundesamt.de/umwelttipps-fuer-den-alltag/elektrogeraete/batterien-akkus"),
    "ifixit_start": ("iFixit: Anleitungen und Grundregeln für Reparaturen (Startseite)", "https://de.ifixit.com/"),
    # Handy als Messkoffer
    "niosh_blog": ("NIOSH (US-Arbeitsschutzinstitut): So how accurate are these smartphone sound measurement apps? (2014)", "https://www.cdc.gov/niosh/blogs/2014/sound-app.html"),
    "niosh_mine": ("Sun et al.: Prüfung einer Schallpegel-App im Labor und Bergwerk (±1 dBA mit externem Mikrofon)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC9345572"),
    "phyphox": ("Projektseite der kostenlosen Physik-App der RWTH Aachen", "https://phyphox.org/"),
    "saar_phyphox": ("Universität des Saarlandes: Anleitung Smartphone-Sensoren mit der Physik-App der RWTH (PDF)", "https://www.uni-saarland.de/fileadmin/upload/fakultaet-nt/gp-physik/Anleitungen_GP-Ia/PhyPhox.pdf"),
    "heimwerker_slm": ("heimwerker.de: Schallpegelmessgerät-Test (Klasse 2: ±1,5–2 dB, 100–200 €)", "https://www.heimwerker.de/schallpegelmessgeraet-test/"),
    "macwelt_massband": ("Macwelt: Objekte mit dem AR-Maßband messen (Genauigkeit hängt an den gesetzten Punkten)", "https://www.macwelt.de/article/968734/ios-14-objekte-mit-augmented-reality-massband-messen.html"),
    "appgefahren_lidar": ("appgefahren: Pro-Modelle mit Tiefensensor messen Personengröße", "https://www.appgefahren.de/?p=288160"),
    "giga_wasserwaage": ("GIGA: Handy als Wasserwaage verwenden und für die Kamera aktivieren", "https://www.giga.de/tech/iphone-als-wasserwaage-verwenden-und-sie-fuer-die-kamera-aktivieren--01JH5TYFJAN74WDD8PH2PXY6MB"),
    "netzwelt_werkzeug": ("Netzwelt: Lineal, Wasserwaage, Lupe – das Smartphone ersetzt die halbe Werkzeugkiste", "https://www.netzwelt.de/news/257466-lineal-wasserwaage-lupe-smartphone-ersetzt-halbe-werkzeugkisteso-findet-versteckten-tools.html"),
    "ticker_wasserwaage": ("iphone-ticker: Maßband-App ersetzt die Wasserwaage – überraschend genau", "https://www.iphone-ticker.de/ios-12-apples-ar-massband-app-ersetzt-die-wasserwaage-131434/"),
    "philips_ir": ("Support eines TV-Herstellers: Fernseher reagiert nicht – IR-Test mit Kamera (bei manchen Handys wegen IR-Filter nicht möglich)", "https://www.philips.de/c-f/XC000014135/was-soll-ich-tun-wenn-der-fernseher-nicht-auf-die-infrarot-fernbedienung-reagiert"),
    "samsung_ir": ("Support eines TV-Herstellers: IR-Signal der Fernbedienung prüfen", "https://www.samsung.com/de/support/problembehebung-tv-fernbedienung/samsung-fernbedienung-ir-signal-pruefen"),
    "spektrum_ir": ("Spektrum der Wissenschaft: Arbeitsblatt Infrarot mit dem Handy sichtbar machen (PDF)", "https://www.spektrum.de/sixcms/media.php/1308/Arbeitsblatt-IR-Handy.pdf"),
    # Basteln
    "wp_bristlebot": ("Wikipedia (en): Bristlebot", "https://en.wikipedia.org/wiki/Bristlebot"),
    "basf_bristlebot": ("MINT-Arbeitsblatt eines Chemiekonzerns: Rasender Roboter (Bürstenroboter, PDF)", "https://www.basf.com/global/de/documents/about-us/Sites/Schwarzheide/engagement/forschen-und-experimentieren/BASF%20MINT%20Arbeitsbl%C3%A4tter%20RasenderRoborter%20D.pdf.assetdownload.pdf"),
    "bfr_knopfzelle": ("BfR: Gefährliche Verätzungen im Hals – Fragen und Antworten zu Knopfzellen", "https://www.bfr.bund.de/fragen-und-antworten/thema/gefaehrliche-veraetzungen-im-hals-fragen-und-antworten-zu-knopfzellen/"),
    "au_knopfzelle": ("Apotheken Umschau: Knopfzelle, Magnet oder Gelperle verschluckt – ein Notfall", "https://apotheken-umschau.de/therapie/erste-hilfe/bei-kindern/bei-verschluckten-magneten-zum-arzt-917751.html"),
    "explo_scribble": ("Exploratorium: Scribbling Machines (Kritzelmaschinen, PDF)", "https://annex.exploratorium.edu/pie/downloads/Scribbling_Machines.pdf"),
    "make_scribble": ("Make: Scribble Machine", "https://makezine.com/projects/scribble-machine/"),
    "robotshop_vib": ("Elektronik-Versand: Mini-Vibrationsmotor 3 V (Preisbeispiel)", "https://eu.robotshop.com/de/products/seeedstudio-mini-vibrationsmotor"),
    "koeln_3d": ("Stadtbibliothek Köln: 3D-Drucker und 3D-Scanner (kostenlos nach Einführung, ab 16)", "https://www.stadt-koeln.de/leben-in-koeln/stadtbibliothek/mint/3-d-drucker-und-3-d-scanner"),
    "berlin_3d": ("Stadtbibliothek Reinickendorf (Berlin): 3D-Druck nach Einweisung", "https://www.berlin.de/stadtbibliothek-reinickendorf/aktuelles/veranstaltungen/artikel.1259630.php"),
    "cc_lizenzen": ("Creative Commons: Die Lizenzen im Überblick", "https://creativecommons.org/licenses/?lang=de"),
    # Finger weg
    "sanier_kabelbruch": ("sanier.de: Kabelbruch – was tun? (Isolierband reicht nicht)", "https://www.sanier.de/elektroinstallation/kabelbruch-was-tun"),
    "sanier_isolieren": ("sanier.de: Kabel richtig isolieren", "https://www.sanier.de/elektroinstallation/kabel-richtig-isolieren"),
    "sbz_sicherung": ("SBZ Monteur: Sicherungen flicken mit Draht oder Alufolie ist verboten (PDF)", "https://www.sbz-monteur.de/sites/default/files/sbzm_pdf/file_163150.pdf"),
    "electrosuisse": ("Electrosuisse: Gefährliche Elektroinstallationen im Altbau – Merkblatt (PDF)", "https://www.schibli.com/wp-content/uploads/2021/01/Electrosuisse_Gefaehrliche-Elektroinstallationen-im-Altbau_Merkblatt-fuer-Hauseigentuemer.pdf"),
    "dsh_strom": ("Aktion Das sichere Haus: Strom und Kinder (Flyer, PDF)", "https://das-sichere-haus.de/fileadmin/user_data/Broschueren/Haushalt/aktion-dsh-flyer-strom-2016.pdf"),
    "hausjournal_mw": ("Hausjournal: Die Mikrowelle funktioniert nicht mehr (Kondensator hält Spannung auch ausgesteckt)", "https://www.hausjournal.net/mikrowelle-reparieren"),
    "uba_lithium": ("Umweltbundesamt: Lithium-Batterien und -Akkus", "https://www.umweltbundesamt.de/umwelttipps-fuer-den-alltag/elektrogeraete/lithium-batterien-akkus"),
    "vz_rueckgabe": ("Verbraucherzentrale: Rückgabepflicht für Batterien und Akkus", "https://www.verbraucherzentrale.de/wissen/umwelt-haushalt/abfall/nach-gebrauch-zurueck-rueckgabepflicht-fuer-batterien-und-akkus-10411"),
    "grs_lithium": ("Stiftung Gemeinsames Rücknahmesystem: Factsheet Lithiumbatterien und Akkus (PDF)", "https://www.batterie-zurueck.de/assets/Mediathek/Factsheet/231024_Factsheet_Lithiumbatterien-und-Akkus.pdf"),
}


def quellen(*keys):
    out = []
    for k in keys:
        t, u = Q[k]
        out.append({"titel": t, "url": u})
    return out


def idealo(q):
    return "https://www.idealo.de/preisvergleich/MainSearchProductCategory.html?q=" + quote_plus(q)


def amazon(q):
    return "https://www.amazon.de/s?k=" + quote_plus(q)


def kauf(was, wo, suchwort, art="idealo"):
    return {"was": was, "wo": wo, "link": idealo(suchwort) if art == "idealo" else amazon(suchwort)}


def K(id, unterthema, titel, ziel, ueblicher_weg, kniff, schritte, warum, kosten, zeit, kaufen, grenzen,
      gefahr="keine", sicherheitshinweis=None, mythos=False, was_stimmt=None, q=(), beleg="geprüft",
      beleg_hinweis=None, beste_wahl=False):
    k = {
        "id": id, "unterthema": unterthema, "titel": titel, "ziel": ziel, "ueblicher_weg": ueblicher_weg,
        "kniff": kniff, "schritte": schritte, "warum": warum,
        "kosten": {"ueblich_eur": kosten[0], "kniff_eur": kosten[1], "hinweis": kosten[2]},
        "zeit": {"ueblich_min": zeit[0], "kniff_min": zeit[1]},
        "kaufen": kaufen, "grenzen": grenzen, "gefahr": gefahr, "sicherheitshinweis": sicherheitshinweis,
        "mythos": mythos,
    }
    if len(zeit) > 2 and zeit[2]:
        k["zeit"]["hinweis"] = zeit[2]
    if mythos:
        k["was_stimmt"] = was_stimmt
    k.update({"bild": None, "quellen": quellen(*q), "beleg": beleg})
    if beleg_hinweis:
        k["beleg_hinweis"] = beleg_hinweis
    k["beste_wahl"] = beste_wahl
    return k

Q.update({
    "wp_pet": ("Wikipedia: Polyethylenterephthalat (Glasübergang ca. 80 °C)", "https://de.wikipedia.org/wiki/Polyethylenterephthalat"),
    "wp_pla": ("Wikipedia: Polylactide (wird bei etwa 50–60 °C weich)", "https://de.wikipedia.org/wiki/Polylactide"),
    "wp_alkaline": ("Wikipedia (en): Alkaline battery (Stahlbecher ist der Pluspol-Anschluss)", "https://en.wikipedia.org/wiki/Alkaline_battery"),
    "wp_graphite": ("Wikipedia (en): Graphite (Schichten gleiten aneinander ab)", "https://en.wikipedia.org/wiki/Graphite"),
})
