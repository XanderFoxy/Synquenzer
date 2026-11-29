# Fortschritt: hits-pruefen (adversariale Prüfung Hit-Archiv)
Start: 2026-11-29
## Erledigt
- Stichprobe 40: arbeit/musik/hits-pruef/stichprobe.py -> stichprobe.json (seed 20261129)
- Wiki-Helfer: arbeit/musik/hits-pruef/hole.py (Cache hits-pruef/wiki/, 429 -> sleep 3)
- Linkprüfung: arbeit/musik/hits-pruef/linkpruef.py
- Stichprobe geprüft OK (Wiki): Like a Prayer DE2, My Heart Goes Boom DE1, Downtown DE1, Bridge DE3, Polonäse w1=9, Hello w1=11, MHWGO w1=13, Get Lucky 2, Tik Tok 6, Mamma Mia 1, No Milk Today DE2, Aquarius DE2, Hey Paula US-Jahr 6, Boom Boom Boom DE1
## Befunde (zu berichtigen) – NOCH NICHT umgesetzt
- Careless Whisper (charts-1980er idx244): DE Platz 3 fehlt; k2 Album Make It Big ist von Wham!
- Boombastic (charts-1990er idx225): DE Platz 2 fehlt
- Living in a Ghost Town (2000er idx377): Hackney Diamonds nur jap. Ausgabe
- Aquarius: vorlage Musical Hair (1967) fehlt
- Loco-Motion Grand Funk (charts-andere idx203): DE3 gehört Kylie 1988! entfernen; 'Höchstplatz 3 der Hot 100' falsch -> 1
- vorlage fehlt: How Do You Do Windows (Mouth & MacNeal 1971), American Pie Madonna (Don McLean 1971), Lady Marmalade 2001 (Labelle 1974), Haiducii (O-Zone 2003), Band Aid 30 Germany (Band Aid 1984), Loco-Motion GFR (Little Eva 1962), Wooden Heart Joe Dowell (Elvis 1960), Cotton Eye Joe (Volkslied)
- bau.py: 13 Videosuch-Links mit rohem & kaputt (Simon+&+Garfunkel) -> alle Such-Links neu kodieren; 1 http-Quelle; TikTok -> Kurzvideo-Plattform; Remix-k3-Hinweis 'kein Remix' widersprüchlich
- app.js: weitere.slice(0,2) versteckt Stufe 3 bei [1,2,2,3] -> je Stufe ein Knopf
## Nächster Schritt
- systematisch: DE-Platz in charts-andere aus falscher Fassung? dann Fixes umsetzen
