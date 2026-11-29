# Motive für die selbst gezeichneten SVG-Illustrationen (bilder.js zeichnet sie).
# Burger: Schichten von UNTEN nach OBEN. Kürzel siehe bilder.js (SCHICHT).
# Andere Vorlagen: t = Vorlage, dazu Farben/Extras.
MOTIV = {
    # Burger und Sandwiches
    'cheeseburger': {'t': 'burger', 'l': ['bu', 'pa', 'ch', 'ke', 'gu', 'zw', 'bt']},
    'hamburger': {'t': 'burger', 'l': ['bu', 'pa', 'ke', 'gu', 'zw', 'bt']},
    'doppel_cheeseburger': {'t': 'burger', 'l': ['bu', 'pa', 'ch', 'pa', 'ch', 'gu', 'zw', 'bt']},
    'doppeldecker_spezialsauce': {'t': 'burger', 'l': ['bu', 'sp', 'sa', 'ch', 'pa', 'bm', 'sp', 'sa', 'gu', 'zw', 'pa', 'bts']},
    'viertelpfuender_kaese': {'t': 'burger', 'l': ['bu', 'pad', 'ch', 'ch', 'gu', 'zr', 'ke', 'bts']},
    'big_tasty_bacon': {'t': 'burger', 'l': ['bu', 'pad', 'ch', 'ba', 'to', 'sal', 'zr', 'rs', 'bts'], 'gross': 1},
    'chickenburger': {'t': 'burger', 'l': ['bu', 'hh', 'sa', 'sc', 'bt']},
    'mcchicken_classic': {'t': 'burger', 'l': ['bu', 'hhl', 'sa', 'my', 'bts']},
    'fisch_burger': {'t': 'burger', 'l': ['bu', 'chh', 'fi', 'tar', 'bt'], 'weich': 1},
    'veggie_burger': {'t': 'burger', 'l': ['bu', 'veg', 'sal', 'to', 'my', 'bts']},
    'muffin_bacon_ei': {'t': 'burger', 'l': ['mu', 'ei', 'ch', 'ba', 'mut'], 'flach': 1},
    'muffin_wurst_ei': {'t': 'burger', 'l': ['mu', 'wu', 'ei', 'ch', 'mut'], 'flach': 1},
    'wrap_huhn': {'t': 'wrap'},
    # Beilagen
    'pommes': {'t': 'pommes'},
    'hash_brown': {'t': 'roesti'},
    'nuggets': {'t': 'nuggets', 'c': '#d98a2b'},
    'mini_pancakes': {'t': 'pfannkuchen'},
    # Saucen (Farbe der Sauce, Beigaben)
    'spezialsauce': {'t': 'dip', 'c': '#ee9a6a', 'x': ['gurke', 'senf']},
    'suess_sauer': {'t': 'dip', 'c': '#e8892b', 'x': ['aprikose']},
    'barbecue_sauce': {'t': 'dip', 'c': '#6e2b1d', 'x': ['tomate', 'rauch']},
    'sweet_chili_sauce': {'t': 'dip', 'c': '#d8432f', 'x': ['chili'], 'flocken': 1},
    'cocktail_dip': {'t': 'dip', 'c': '#f2b8a4', 'x': ['tomate', 'joghurt']},
    'curry_sauce': {'t': 'dip', 'c': '#e1a524', 'x': ['curry', 'mango']},
    # Eis und Desserts
    'eisbecher-stueckchen': {'t': 'becher', 'stueck': ['#3b2a22', '#e23d3d', '#2f7fd6', '#f2c12e']},
    'softeis-tuete': {'t': 'tuete'},
    'sundae-karamell': {'t': 'becher', 'sauce': '#c9822c'},
    'sundae-schoko': {'t': 'becher', 'sauce': '#4a2618'},
    'apfeltasche': {'t': 'tasche'},
    'muffin-schoko': {'t': 'muffin', 'c': '#5a3322', 'p': '#2a160f'},
    'muffin-heidelbeer': {'t': 'muffin', 'c': '#e6c38a', 'p': '#4a4fa3', 'kruste': 1},
    'muffin-apfel-salzkaramell': {'t': 'muffin', 'c': '#dcae6c', 'p': '#f4e6b8', 'kern': 1},
    # Shakes
    'shake-vanille': {'t': 'shake', 'c': '#f6ecd2'},
    'shake-erdbeer': {'t': 'shake', 'c': '#f3b2bf', 'x': 'erdbeere'},
    'shake-schoko': {'t': 'shake', 'c': '#a8724f'},
    # Getränke
    'kaffee-cappuccino': {'t': 'tasse', 'schaum': 'hoch'},
    'kaffee-latte-macchiato': {'t': 'glas'},
    'kaffee-flat-white': {'t': 'tasse', 'schaum': 'herz', 'klein': 1},
    'kaffee-iced-latte': {'t': 'kalt', 'c': '#c99a6b', 'wolke': 1},
    'kaffee-frappe-vanille': {'t': 'kalt', 'c': '#caa27a', 'sahne': 1, 'dick': 1},
    'kaffee-gewuerz-latte': {'t': 'tasse', 'schaum': 'stern', 'zimt': 1},
    'limo-drachenfrucht': {'t': 'kalt', 'c': '#e2549b', 'x': 'drachenfrucht'},
    'limo-sauerkirsch': {'t': 'kalt', 'c': '#a3192f', 'x': 'kirsche'},
    'energy-waldmeister': {'t': 'kalt', 'c': '#5fc24b', 'x': 'blatt'},
    'refresher-erdbeer-melone': {'t': 'kalt', 'c': '#ef6a6a', 'x': 'melone'},
    'cola-zapfhahn': {'t': 'kalt', 'c': '#3a1f14', 'blasen': 1, 'frost': 1},
    # Grundrezepte / Techniken
    'gl-softeis-mix': {'t': 'tuete'},
    'gl-shake-mix': {'t': 'shake', 'c': '#f6ecd2'},
}
