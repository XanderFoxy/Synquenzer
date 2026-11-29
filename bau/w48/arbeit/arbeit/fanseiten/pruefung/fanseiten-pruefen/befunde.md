# Befunde Prüfung Bohlen/Alphaville (29.11.2026)
Quellen erreichbar: Wikipedia (WebFetch) + roh-Cache; Discogs, germancharts.de, offiziellecharts.de NICHT erreichbar (Netzsperre).
## Stichproben 1-14 Bohlen-Diskografie
- 01-08 Singles: Datum, DE-Platz, Wochen, Autoren, Produzenten = de-WP-Diskografie bzw. en-WP-Infobox (alle gleich). OK
## Produktionen (automatisch, vergleich_prod.py)
- 118/120 Chartlieder: Platz = de-WP Bohlen/Diskografie (alle gleich). 2 nur wegen Schreibweise nicht automatisch gefunden (’Cause You Are Young, Sag ihm…/Here I Go Again) -> manuell OK (43, 13.10.1986).
- FEHLER Jahr (8): Single erschien ein Jahr später als angegeben (Liste nennt Aufnahme-/Albumjahr):
  l0195 C. C. Catch Nothing But a Heartache 1988->1989 (13.03.1989); l0266 P. Alexander Auf die Liebe kommt es an 1991->1992;
  l0284 Roy Black Rosenzeit 1991->1992; l0293 Bonnie Tyler Call Me 1992->1993; l0301 Errol Brown Emmalene 1992->1993;
  l0384 Touché I’ll Give You My Heart 1997->1998; l0403 Touché Kids in America 1998->1999; l0814 B. Egli Irgendwann 2013->2014
- UNSICHER: l0403 Touché „Kids in America“ als „Original“, Bohlen (Joseph Cooley) Autor – gleichnamiger Kim-Wilde-Hit (1981, Ricky/Marty Wilde); Cover-Status ohne Discogs nicht belegbar -> markieren.
## Bohlen eigene Diskografie (vergleich_disko.py, 124 Posten ohne Albumtitel)
- 81 direkt gleich; Rest = Posten ohne Charteintrag in de-WP (Promo, Remix, Pseudonym) oder Fehlzuordnung des Skripts (Album vs. Single gleichen Namens: Déjà vu 12 = Single OK, Body to Body OK). Keine echte Abweichung bei Platz/Datum.
- Unabhängig bestätigt (offiziellecharts-Auszug per Suche): Cheri Cheri Lady 2024 (Twenty4tim) Platz 2, 1 Woche; You’re My Heart… 2022 (Krasavice/Lombardi) Platz 2; Glücksmoment (Prince Damien) Nr. 1 (Liste der Nr.-1-Hits 2016).
- Kleinigkeit: mt-v3 „30“ (Videoalbum) Anmerkung „* siehe Kompilation“ = Wiki-Rest -> in Lesersprache.
## Leben/Zeitleiste Bohlen (WebFetch de-WP live)
- Geburt 7.2.1954 Berne, Ehen 1983/1996/31.12.2025, Vater 1928–2025, Sportschau 1987, Rivalen der Rennbahn Platz 2, Mit 17 Platz 3: alles bestätigt.
- Zeitleiste-Charts (Halé Hey Louise 14, I Can Lose My Heart Tonight 13, Midnight Lady 1, In 100 Years 9.11.1987, Sorry Little Sarah 19.10.1987, Love Will Drive Me Crazy 12.1.1998, TV Makes the Superstar 3.3.2003, Final Album 23.6.2003): gleich de-WP.
- FEHLER: Bühnencomeback Zitadelle Spandau war am 31.08.2019 (Presse, Auftritte-Liste), Zeitleiste sagt „im September 2019“ (de-WP ungenau) -> berichtigen + Quelle Morgenpost.
## Alphaville (Stichproben 31-40)
- Big in Japan, Sounds Like a Melody, Heartbreak City, Soul Messiah, Romeos, Dance with Me 2001 (van Dyk, Forever Pop), To Germany with Love (Titel 4), Symphonic-Singles, Gold „Today“ (Promo 1992): gleich de/en-WP. Geburt Gold 26.05.1954 Herford (Hartwig Schierbaum), Nelson Community 1981, Forum Enger: gleich.
## UI
- pruefe.js alle 6 Seiten, 3 Formate: ALLES OK, 0 FEHLER (pruef-lauf.txt), Bilder in F/prueffotos-pruefen
