# Fortschritt: Um die Ecke – Recherche MacGyver-Küche & Kombinator
Start: 29.11.2026
Ziel: arbeit/umdieecke/daten/macgyver-kombinator.json (~34 Kniffe + verzeichnis{prinzipien, ersatz, werkzeug} + kombinator >=60)
Bausteine: arbeit/umdieecke/bau-macgyver/ (quellen.md, teil1..teil4.json, verzeichnis.json, kombinator.json, bau.py)
Format (selbst festgelegt, daten/ war leer): gefahr="keine|gering|mittel|hoch"; beleg="studie|fachquelle|ratgeber|aus_wissen"; beste_wahl=bool; bild=SVG-Motiv-Schlüssel; quellen=[{titel,url}]; Zusatzfeld rubrik (lieblinge|selbst_statt_kaufen|alltag). In Teilen steht kaufen[].suche -> bau.py macht daraus link (duckduckgo-Suchlink).
## Erledigt
- Recherche FERTIG -> bau-macgyver/quellen.md (Buttermilch, Backpulver, Kondensmilch, Butter, Dulce, rohes Mehl, Ei-Ersatz, Deckel/Wasserkocher, Eier dämpfen, Geflügel, Paneer, Labneh, Puderzucker, Popcorn, Pommes, Sodabrot, Preise, Waffeln, Eischnee, Kühlakku, Mayo, Karamell, No-churn)
- de.wikipedia API antwortete diesmal nicht (leer) -> egal
## Kniff-Plan (ids)
teil1: mg-eierwaffeln mg-grundteig mg-french-toast mg-burgersosse mg-pfannenpizza mg-hash-browns mg-ofen-pommes mg-knusper-nuggets
teil2: mg-milchshake mg-frozen-yogurt mg-fior-di-latte mg-tassenkuchen mg-popcorn mg-tortilla mg-soda-brot mg-mayo
teil3: mg-buttermilch mg-backpulver mg-puderzucker mg-paniermehl mg-kondensmilch mg-butter-schuetteln mg-labneh mg-paneer mg-karamell
teil4: mg-dulce-de-leche mg-kakao-mix mg-sirup-limo mg-restebruehe mg-ohne-ei mg-topfdeckel mg-eischnee-gabel mg-kuehlakku mg-ohne-geraet
## Nächster Schritt
- FERTIG gebaut: daten/macgyver-kombinator.json (34 Kniffe, 78 Kombinator, 64 Zutaten, 15 Prinzipien, 17 Ersatz, 23 Werkzeug, 130 KB) via bau-macgyver/bau.py. Weiter: Endkontrolle + Bericht
