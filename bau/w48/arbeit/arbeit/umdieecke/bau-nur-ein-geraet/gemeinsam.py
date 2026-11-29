# Gemeinsame Bausteine: Quellen-Kürzel und Hilfsfunktion für Kniffe.
Q = {
    "tchibo_wk": ("Bedienungsanleitung Wasserkocher (Hersteller-PDF A): nur für Wasser – Milch und Suppen zerstören das Gerät", "https://www.tchibo.de/newmedia/document/545f9f87eac79e5/wasserkocher.pdf"),
    "zwilling_wk": ("Bedienungsanleitung Wasserkocher (Hersteller-PDF B): nur kaltes Trinkwasser ohne Kohlensäure", "https://www.zwilling.com/on/demandware.static/-/Library-Sites-ZwillingSharedLibrary/default/dwbc363f78/images/PCM-pdf/8001272.pdf"),
    "severin_wk": ("Bedienungsanleitung Wasserkocher (Hersteller-PDF C): nicht für Milch, Tee oder Lebensmittel", "https://severin.com/wp-content/uploads/2026/07/3472_009387_WK_Manual.pdf"),
    "spektrum_nudelwasser": ("Spektrum: Die Thermodynamik überkochenden Nudelwassers", "https://www.spektrum.de/kolumne/schlichting-die-thermodynamik-ueberkochenden-nudelwassers/2307496"),
    "hd24_wk_nudeln": ("Heidelberg24: Nudeln im Wasserkocher (Nudeln kleben an der Heizspirale)", "https://www.heidelberg24.de/ratgeber/essen-nudeln-rezept-kochplatte-topfersatz-spaghetti-nudelwasser-wasserkocher-zr-92119727.html"),
    "vz_entkalken": ("Verbraucherzentrale NRW: Umweltbewusst entkalken", "https://www.verbraucherzentrale.nrw/wissen/umwelt-haushalt/nachhaltigkeit/umweltbewusst-entkalken-105079"),
    "oeko_entkalken": ("Öko-Test: Wasserkocher entkalken – und sofort Energie sparen", "https://www.oekotest.de/bauen-wohnen/Wasserkocher-entkalken--und-sofort-Energie-sparen-So-gehts_13389_1.html"),
    "zdf_zitrone": ("ZDFheute: Zitronensäure im Haushalt – Anwendung und Risiken", "https://www.zdfheute.de/ratgeber/zitronensaeure-putzen-hausmittel-anwendung-kalk-risiken-100.html"),
    "lidl_entkalken": ("Ratgeber eines Discounters: Wasserkocher kalt entkalken", "https://www.lidl.de/c/wasserkocher-schnell-und-gruendlich-entkalken/s10005424"),
    "lfb_toaster": ("London Fire Brigade: Brand im Studentenwohnheim durch quer gelegten Toaster (Feb. 2023)", "https://london-fire.gov.uk/incidents/2023/february/fire-at-student-accommodation-avery-hill"),
    "itv_toaster": ("ITV News: Warnung vor Käsetoast im Toaster (Feb. 2023)", "https://itv.com/news/london/2023-02-15/warning-about-making-cheese-on-toast-in-a-toaster"),
    "takeout_tuete": ("The Takeout: Warum der Papiertüten-Popcorn-Trick riskant ist (USDA rät ab)", "https://www.thetakeout.com/2148184/paper-bag-popcorn-hack-dangerous/"),
    "cpsc_tuete": ("CPSC: Rückruf von Popcorn in Papiertüten wegen Brandgefahr (2020)", "https://www.cpsc.gov/Recalls/2020/Fully-Popped-Recalls-Poppin-Cobs-10-Pack-Microwave-Popcorn-Due-to-Fire-and-Burn-Hazards-Sold-Exclusively-at-Uncommon-Good-Stores"),
    "lidl_popcorn_mw": ("Ratgeber eines Discounters: Popcorn aus der Mikrowelle (Zeiten nach Watt)", "https://www.lidl.de/c/lecker-wie-im-kino-popcorn-aus-der-mikrowelle/s10005706"),
    "uniwien_popcorn": ("Universität Wien, Chemiedidaktik: Experiment des Monats Januar 2023 (Popcorn)", "https://chemiedidaktik.univie.ac.at/fileadmin/user_upload/i_chemiedidaktik/Experiment-des-Monats/EXPERIMENT_DES_MONATS__Jan23.pdf"),
    "rewe_popcorn": ("REWE: Popcorn selber machen", "https://www.rewe.de/ernaehrung/popcorn/"),
    "virot_popcorn": ("Virot & Ponomarenko (2015): Popcorn – critical temperature, jump and sound, J. R. Soc. Interface", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4345489"),
    "fdl_passiv": ("Fine Dining Lovers: Passives Nudelkochen – Spitzenkoch gegen Nobelpreisträger", "https://www.finedininglovers.com/explore/articles/can-passive-pasta-reduce-energy-bills-italian-chef-vs-nobel-laureate"),
    "unione_passiv": ("L'Unione Sarda: Nudeln kochen ohne Flamme", "https://www.unionesarda.it/en/cooking-pasta-without-fire-the-new-fashion-to-save-gas-w0vv124e"),
    "utopia_passiv": ("Utopia: Nudeln passiv kochen", "https://utopia.de/ratgeber/nudeln-passiv-kochen-so-einfach-kannst-du-energie-sparen/"),
    "oeko_couscous": ("Öko-Test: Couscous zubereiten", "https://www.oekotest.de/essen-trinken/Couscous-zubereiten-So-leicht-kochen-Sie-den-Koernchenklassiker_13736_1.html"),
    "utopia_couscous": ("Utopia: Couscous zubereiten – ohne Kochen", "https://utopia.de/ratgeber/couscous-zubereiten-schnell-und-einfach-ohne-kochen"),
    "utopia_bulgur": ("Utopia: Bulgur kochen", "https://utopia.de/ratgeber/bulgur-kochen-so-kannst-du-den-weizengries-zubereiten/"),
    "rewe_couscous": ("REWE Lexikon: Couscous", "https://www.rewe.de/lexikon/couscous/"),
    "utopia_glasnudeln": ("Utopia: Glasnudeln kochen", "https://utopia.de/ratgeber/glasnudeln-kochen-so-gehts/"),
    "utopia_reisnudeln": ("Utopia: Reisnudeln kochen", "https://utopia.de/ratgeber/reisnudeln-kochen-so-gehts/"),
    "utopia_1min": ("Utopia: Nudeln in nur einer Minute kochen (Einweich-Trick)", "https://utopia.de/ratgeber/nudeln-kochen-in-nur-einer-minute-trick-spart-energie-und-zeit"),
    "bfr_65": ("BfR: Die Warmhaltetemperatur von Speisen sollte über 65 °C liegen", "https://www.bfr.bund.de/cm/349/the_temperature_at_which_food_is_kept_warm_should_be_higher_than_65_c.pdf"),
    "bfr_heisshalten": ("BfR: Schutz vor lebensmittelbedingten Erkrankungen beim Heißhalten von Speisen", "https://www.bfr.bund.de/cm/343/schutz-vor-lebensmittelbedingten-erkrankungen-beim-heisshalten-von-speisen.pdf"),
    "oeko_reis": ("Öko-Test: Reis aufwärmen – Regeln schon beim Kochen", "https://www.oekotest.de/essen-trinken/Reis-aufwaermen-Bereits-beim-Kochen-sind-einige-Regeln-wichtig_12017_1.html"),
    "utopia_siede": ("Utopia: Wasser in der Mikrowelle kochen – warum du es lassen solltest", "https://utopia.de/ratgeber/wasser-in-der-mikrowelle-kochen-warum-du-es-nicht-tun-solltest_915226/"),
    "bosch_siede": ("Gebrauchsanleitung eines Geräteherstellers: Hinweis zum Siedeverzug", "https://media3.bosch-home.com/Documents/9001430325/de-DE/140965771.html"),
    "au_mw": ("Apotheken Umschau: FAQ zur Mikrowelle", "https://www.apotheken-umschau.de/gesund-bleiben/ernaehrung/faq-zur-mikrowelle-1002279.html"),
    "utopia_backpapier": ("Utopia: Backpapier im Airfryer – was im schlimmsten Fall passiert", "https://utopia.de/ratgeber/backpapier-im-airfryer-das-kann-im-schlimmsten-fall-passieren_877213/"),
    "netzwelt_backpapier": ("Netzwelt: Backpapier im Airfryer – was Hersteller empfehlen", "https://www.netzwelt.de/news/259784-backpapier-airfryer-beliebte-trick-gefaehrlich-hersteller-stattdessen-empfehlen.html"),
    "tonline_airfryer": ("t-online: Diese Gerichte dürfen nicht in den Airfryer", "https://www.t-online.de/leben/essen-und-trinken/id_100272672/tabu-diese-gerichte-duerfen-auf-keinen-fall-in-den-airfryer.html"),
    "kurier_airfryer": ("Berliner Kurier: Diese Lebensmittel gehören nicht in die Heißluftfritteuse", "https://www.berliner-kurier.de/verbraucher/airfryer-diese-lebensmittel-duerfen-nicht-in-die-heissluftfritteuse-li.2291518"),
    "lp_airfryer": ("Lebensmittelpraxis: Wie die Heißluftfritteuse funktioniert", "https://lebensmittelpraxis.de/warenkunden/47544-produktwissen-kleiner-garraum-grosse-wirkung-wie-die-heissluftfritteuse-funktioniert.html"),
    "utopia_spuel": ("Utopia: Kochen im Geschirrspüler (mit Kritik der Verbraucherzentrale Schleswig-Holstein)", "https://utopia.de/ratgeber/kochen-geschirrspueler-spuelmaschine"),
    "vz_hygiene": ("Verbraucherzentrale: Hygiene in der Küche – Lebensmittel sicher zubereiten", "https://www.verbraucherzentrale.de/wissen/lebensmittel/lebensmittelproduktion/hygiene-in-der-kueche-lebensmittel-sicher-zubereiten-8338"),
    "delonghi_toaster": ("Hersteller-FAQ: Toaster reinigen (Stecker ziehen, abkühlen lassen)", "https://www.delonghi.com/de-de/faqs/Wie-kann-ich-meinen-Toaster-reinigen/a/1645"),
    "lidl_toaster": ("Ratgeber eines Discounters: Toaster reinigen (Krümel und Brandgefahr)", "https://www.lidl.de/c/tschuess-kruemel-tipps-zum-reinigen-des-toasters/s10005345"),
    "utopia_kochkiste": ("Utopia: Lifehack aus Omas Zeiten – Kochkiste", "https://utopia.de/ratgeber/lifehack-beim-kochen-energie-sparen_632299/"),
    "bund_kochkiste": ("BUND Naturschutz Kreisgruppe Altötting: Die Kochkiste (PDF)", "https://altoetting.bund-naturschutz.de/fileadmin/kreisgruppen/altoetting/pdf/Themen/Energie/Kochkiste.pdf"),
    "oeko_sparsam": ("Öko-Test: Sparsam kochen – welche Speisen wie effizient", "https://www.oekotest.de/freizeit-technik/sparsam-kochen-wie-man-welche-speisen-effizient-zubereitet_14455_1.html"),
    "blockhuette": ("Rezeptheft eines Thermobehälter-Herstellers (PDF)", "https://cdn.shopify.com/s/files/1/0434/6422/9017/files/Rezepte_1x1_-_Blockhutte_Thermobehaelter_1.pdf"),
    "tchibo_reis": ("Bedienungsanleitung Reiskocher (Hersteller-PDF A): keine Milch, Dampfventil frei halten", "https://www.tchibo.de/newmedia/document/4eb5278a1c257c8e/anleitung.pdf"),
    "gastroback_reis": ("Bedienungsanleitung Reiskocher (Hersteller-PDF B) mit Programmen für Haferbrei und Milchreis", "https://www.gastroback.de/media/pdf/3b/e8/06/42519_-_IM_ger-eng_-_20250930_-_OnlyView.pdf"),
    "test_reis": ("Stiftung Warentest: Reiskocher – bei drei drohen Verbrennungen", "https://www.test.de/presse/pressemitteilungen/Reiskocher-Sechs-ueberzeugen-bei-drei-drohen-Verbrennungen-6298975-0/"),
    "tuev_reis": ("TÜV SÜD: Der Reis ist heiß (Jan. 2026)", "https://www.tuvsud.com/de-de/presse-und-medien/2026/januar/der-reis-ist-heiss"),
    "tt_iron": ("Tasting Table: Käsetoast mit dem Bügeleisen auf Reisen", "https://www.tastingtable.com/2023935/grilled-cheese-hack-iron/"),
    "foodie_iron": ("Foodie: Käsetoast im Hotelzimmer mit dem Bügeleisen", "https://www.foodie.com/2174005/hotel-room-grilled-cheese-iron-hack/"),
    "popsci_hotel": ("Popular Science: Einfache Mahlzeiten im Hotelzimmer", "https://www.popsci.com/how-to-cook-in-a-hotel-room/"),
    "delonghi_grill": ("Bedienungsanleitung Kontaktgrill (Hersteller-PDF A)", "https://dls.delonghigroup.com/files/docs/5/DE-1791013IDL.pdf"),
    "severin_grill": ("Bedienungsanleitung Kontaktgrill (Hersteller-PDF B)", "https://severin.com/wp-content/uploads/2026/03/severin-kg2389-bedienungsanleitung-manual.pdf"),
    "atk_kalt": ("America's Test Kitchen: Nudeln in kaltem Wasser starten", "https://www.americastestkitchen.com/cooksillustrated/articles/7181-start-pasta-in-cold-water"),
    "food52_pasta": ("Food52: Der beste Weg, Nudeln zu kochen – nach vielen Tests", "https://food52.com/blog/25118"),
    "sne_pasta": ("Science News Explores: Wie viel Wasser brauchen Nudeln wirklich?", "https://www.snexplores.org/article/how-much-water-cook-pasta"),
    "oeko_ueberkochen": ("Öko-Test: Nudelwasser kocht über – hilft der Kochlöffel?", "https://www.oekotest.de/essen-trinken/Nudelwasser-kocht-ueber-Hilft-der-Kochloeffel-auf-dem-Topf-Trick_13364_1.html"),
    "stz_pfannenpizza": ("Stuttgarter Zeitung: Pizza in der Pfanne zubereiten", "https://www.stuttgarter-zeitung.de/wissen/pizza-in-der-pfanne-zubereiten-mhsd-78928277"),
    "tonline_pizza": ("t-online: So schmeckt aufgewärmte Pizza wieder (Pfanne)", "https://www.t-online.de/leben/essen-und-trinken/id_81525128/mit-diesem-trick-schmeckt-aufgewaermte-pizza-richtig-lecker.html"),
    "utopia_kartoffel": ("Utopia: Kartoffeln in der Mikrowelle garen", "https://utopia.de/ratgeber/kartoffeln-in-der-mikrowelle-garen-schnell-und-einfach/"),
    "lecker_kartoffel": ("Lecker: Kartoffeln in der Mikrowelle garen", "https://www.lecker.de/kartoffeln-der-mikrowelle-garen-so-gehts-79118.html"),
    "vattenfall_eier": ("Ratgeber eines Energieversorgers: Eier energiesparend kochen", "https://www.vattenfall.de/infowelt-energie/energie-sparen/eier-energiesparend-kochen-diese-methode-ist-die-beste"),
    "oeko_eier": ("Öko-Test: So lange müssen harte und weiche Eier kochen", "https://www.oekotest.de/essen-trinken/Eier-kochen-So-lange-muessen-harte-und-weiche-Eier-kochen_600957_1.html"),
    "utopia_ogi": ("Utopia: Eier kochen mit der Restwärme-Methode", "https://utopia.de/ratgeber/eier-kochen-mit-der-ogi-methode-energiesparend-zum-perfekten-fruehstuecksei/"),
}

IDEALO = "https://www.idealo.de/preisvergleich/MainSearchProductCategory.html?q="


def quellen(*keys):
    return [{"titel": Q[k][0], "url": Q[k][1]} for k in keys]


def kauf(was, wo, suche):
    return {"was": was, "wo": wo, "link": IDEALO + suche.replace(" ", "+")}


def K(id, unterthema, titel, ziel, ueblicher_weg, kniff, schritte, warum,
      kosten, zeit, kaufen, grenzen, gefahr, sicherheitshinweis, quellen,
      beleg, beleg_hinweis=None, beste_wahl=False, mythos=False, was_stimmt=None):
    d = {
        "id": id, "unterthema": unterthema, "titel": titel, "ziel": ziel,
        "ueblicher_weg": ueblicher_weg, "kniff": kniff, "schritte": schritte,
        "warum": warum, "kosten": kosten, "zeit": zeit, "kaufen": kaufen,
        "grenzen": grenzen, "gefahr": gefahr, "sicherheitshinweis": sicherheitshinweis,
        "mythos": mythos, "bild": None, "quellen": quellen, "beleg": beleg,
    }
    if mythos:
        d["was_stimmt"] = was_stimmt
    if beleg_hinweis:
        d["beleg_hinweis"] = beleg_hinweis
    d["beste_wahl"] = beste_wahl
    return d


def kosten(ueblich=None, kniff=None, hinweis=None):
    return {"ueblich_eur": ueblich, "kniff_eur": kniff, "hinweis": hinweis}


def zeit(ueblich=None, kniff=None, hinweis=None):
    z = {"ueblich_min": ueblich, "kniff_min": kniff}
    if hinweis:
        z["hinweis"] = hinweis
    return z
