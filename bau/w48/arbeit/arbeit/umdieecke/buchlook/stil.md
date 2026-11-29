# Buchlook: Stil der Notfall-Anleitungsbücher (Hommage, keine Kopie)

Stand 29.11.2026. Grundlage: `vergleich.json`. Kein Cover und keine Innenseite selbst gesehen (Open Library und
Händlerseiten waren gesperrt). Belegt sind nur: illustrierte Schritt-für-Schritt-Anleitungen (Verlagstext), das gelbe
Cover mit schwarz-roter Schrift und Warnschild der englischen Neuausgabe (Händlertext), handliches Taschenbuch-Hochformat
von etwa 18 cm, ein fast quadratischer Best-of-Band (etwa 18,5 × 15 cm). Alles Weitere beschreibt den Stil dieser
Buchgattung allgemein und muss am echten Buch nachgeprüft werden.

## 1. Der typische Stil, in eigenen Worten

- **Raster:** Eine Notlage pro Seite oder Doppelseite. Oben steht der Titel als Aufgabe („Wie man …“), darunter die
  nummerierten Schritte, daneben oder darunter ein Bild. Eine schmale Randspalte oder ein Kasten bringt Zusatzwissen.
  Viel Weißraum, nichts Verspieltes – es soll aussehen wie eine Bedienungsanleitung, die zufällig lustig ist.
- **Typografie:** Kräftige, schmale Groteskschrift für Titel, oft in Großbuchstaben. Riesige, fette Schrittnummern.
  Der Fließtext ist klein, nüchtern und kurz: Befehlsform, ein Gedanke pro Satz.
- **Figuren:** Glatte, gesichtslose Menschen wie auf Sicherheitskarten im Flugzeug oder Hinweisschildern: runder Kopf
  ohne Gesicht, gleich dicke Linien, keine Kleidung im Detail, kein Geschlecht, kein Alter. Gefühl entsteht nur durch
  die Haltung und durch Bewegungslinien.
- **Schrittbilder:** Bildfolgen 1–2–3 wie ein Comicstreifen ohne Sprechblasen. Pfeile zeigen Richtung und Kraft,
  ein Kreis vergrößert die entscheidende Stelle wie eine Lupe.
- **Signalfarben:** Wenige Farben, hart gesetzt: Signalgelb oder Orange mit Schwarz, Rot nur für Gefahr. Innen
  meist einfarbig oder zweifarbig auf gebrochen weißem Papier.
- **Warnsymbole:** Dreieck oder Raute mit Ausrufezeichen, roter Kreis mit Balken für „nicht tun“, Haken für
  „so ist es richtig“. Sparsam eingesetzt, damit sie wirken.
- **Kapitel-Reiter:** Farbige Randmarken, an denen man das Kapitel beim Durchblättern erkennt; große Kapitelnummer.

## 2. Gestaltungsregeln für die App

### Farben (Tokens, hell und dunkel)
| Token | Hell | Dunkel | Zweck |
|---|---|---|---|
| `--papier` | `#F6F1E4` | `#1B1A17` | Seitengrund, gebrochenes Weiß statt Reinweiß |
| `--tinte` | `#1A1A1A` | `#F2EDE0` | Text, Linien, Figuren |
| `--signal` | `#FFC400` | `#FFC400` | Hauptakzent (Gelb), Schwarz darauf |
| `--orange` | `#FF7A00` | `#FF8A1F` | zweiter Akzent, Kapitel und Auszeichnungen |
| `--gefahr` | `#D7261E` | `#FF5A4E` | nur Warnungen und „nicht tun“ |
| `--gut` | `#1E7F4F` | `#4CC38A` | nur der Haken „richtig“ |
Regel: Auf jeder Karte höchstens zwei Akzentfarben. Schwarz auf Gelb für Schaltflächen (sehr guter Kontrast).
Weiß auf Gelb nie.

### Seitenaufbau (eine Karte = eine Buchseite)
1. Oben links der **Kapitel-Reiter**: Farbfeld mit Kapitelnummer (z. B. „04“), daneben das Kapitel klein in
   Großbuchstaben.
2. **Titel** als Aufgabe, fett, schmal, groß (Systemschrift, Gewicht 800, leicht enger Buchstabenabstand;
   keine zusätzliche Webschrift, damit die Seite schnell lädt).
3. **Schritte**: schwarze Kreise mit großer Ziffer (mindestens 44 px), je Schritt ein Satz und ein kleines SVG-Bild.
4. **Kasten „Gut zu wissen“** mit dünnem schwarzem Rahmen, ganz unten oder rechts (quer).
5. Ein **Warnkasten** nur dann, wenn es wirklich gefährlich wird: gelbe Raute mit Ausrufezeichen und rotem Text.

Quer (926 × 428) und auf dem aufgeklappten Faltgerät (760 × 1000) wie eine aufgeschlagene Doppelseite: links das
Bild bzw. die Schrittbilder, rechts der Text. Hochkant (428 × 926) untereinander.

### Eigene Piktogramm-Figur (selbst gezeichnet, als SVG)
- Raster 24 × 24, Kopf als Kreis (r = 3), Körper, Arme und Beine als Linien mit 2,5 px, runde Enden, ohne Gesicht,
  ohne Hände, ohne Kleidung.
- Sechs Grundhaltungen als wiederverwendbare `<symbol>`: stehen, gehen, bücken, greifen, zeigen, liegen. Dazu
  Pfeil, Bewegungslinien, Lupenkreis, Tropfen, Funke.
- Alles auf `currentColor`, damit die Figur im hellen und dunklen Modus und auf jedem Reiter passt.
- Nie eine Figur, ein Warnschild oder eine Seite aus den Büchern nachzeichnen; eigene Posen, eigene Proportionen.

### Kapitel-Reiter (Bedienung)
- Hochkant: Reiterleiste oben, waagrecht wischbar; quer und gefaltet: senkrecht am rechten Rand wie Daumenregister.
- Jede Kategorie bekommt einen festen Farbton aus Gelb, Orange und einem dritten Ton; Reiter mindestens 44 × 44 px.

### Das Beste hervorheben (statt „Heiliger Gral“)
Die Reihe hatte selbst einen Best-of-Band mit den beliebtesten Notlagen aus elf Bänden. Daran angelehnt, als
Vorschläge für die Hauptsitzung:
- Namen: **„Das Beste aus allen Bänden“**, **„Erste Wahl“**, **„Die Besten“** oder **„Best-of“**.
- Kennzeichnung: runder Stempel mit Rangziffer (1, 2, 3) oben rechts, schräg gesetzt; die drei wichtigsten
  Vertreter als breitere Karte (doppelte Spalte), dickerer schwarzer Rand und gelbes Feld; der Rest normal.
  Rangfolge nach allgemeinem Nutzen, nicht nach einzelnen Lieblingen.

### Taschenmesser-Gefühl
- Werkzeuge als „ausklappbare Klingen“: eine Leiste mit Symbolen, ein Tipp klappt das Werkzeug unter der Karte auf
  (nur `transform` und `opacity`, 150–200 ms).
- Blättern wie im Buch: kurzes Schieben plus leichte Drehung (höchstens 2 Grad), kein echtes 3D-Umblättern, kein WebGL.

### Was nicht übernommen wird
- Keine Reihennamen, Logos, Coverbilder, Seitenaufbauten 1:1, Figuren oder Schriften der Bücher.
- Keine Bilddateien als Papier-Struktur (Ladezeit); höchstens ein feines Punktraster per CSS-Verlauf in Kästen.
- Keine Emoji; alle Zeichen als SVG.
