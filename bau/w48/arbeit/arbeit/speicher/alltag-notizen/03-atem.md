# Atem (push/atem, VERSION 0.2.4 app.js:11; sw.js SCHALE atem-schale-v12 + V '0.2.4') – Notizen
CSP index.html: connect-src 'self' https://ntfy.sh -> DB-Host muss hinein.
Einziger Speicher-Baustein speicher.js (Präfix atem.v1., lies/schreib Z.4-5). Ausnahmen: layout.js:41/51 (atem.v1.neu, atem.v1.thema direkt), musik.js:138 IDB.
## localStorage atem.v1.*
- einst (STANDARD_EINST + laengen{}, letzte, med_laenge, stimme_sprache, signale …) < 1 KB; bei jeder Einstellung (app.js:204 Schieber oninput! -> viele Schreibvorgänge beim Ziehen)
- sicherheit {erst, lang_gesehen{}, sperre_bis, kraft_zuletzt, med_erst} < 1 KB; Sicherheitslogik (Sperre nach Warnzeichen) -> wichtig
- protokoll [<=3000 Einträge {t, technik, plan_s, ist_s, ende, tabelle?, anstrengung?, zeichen? …}] je ~150-600 B -> typ. 10-100 KB, max ~1,5 MB; je Sitzungsende (app.js:284 eintrag, meditation-seite.js:179, summ-mikro.js:114) – UNVERZICHTBAR
- messwerte {id:[w]} unbegrenzt, klein; app.js:260 – UNVERZICHTBAR
- training (8-Wochen-Plan) app.js:287/296/309/335-338/438 – UNVERZICHTBAR
- singen4w – Teilplan
- ziel, selbst [<=2000], zielwahl, zvor (ziele.js:21-32), erinnerung {thema(ntfy, privat), zeiten} (erinnerung.js:11-12), health {an} (health.js:26/34), klang (klang.js:147-148)
- neu (Hinweis-Punkte), thema (hell/dunkel) – Bequemlichkeit
## IndexedDB atem.v1.musik v1, Store stueck, Schlüssel 'aktuell': {meta, pcm: Int16 22050 Hz, <=300 s} -> bis 13 MB Audio! (musik.js:138-150)
  -> NICHT in die Datenbank; Nutzer hat Originaldatei; ehrlich sagen „Eigene Musik bitte auf der neuen Adresse neu wählen“ (nur meta/musikName sichern)
## Cache API: atem-schale-v12 (Schale), atem-stimme-v1 (Stimm-MP3, neu ladbar) – keine Nutzerdaten
## Export/Import: speicher.export(VERSION) {app:'atem',format:1,version,erstellt,daten{alle atem.v1.*}} (speicher.js:18-26), app.js:447-452 Datei/Teilen; Import app.js:439 ersetzt alles.
## Einhängepunkte
- Start: app.js:490 rahmen(); route(); – vorher/parallel Cloud holen (Format = export-Objekt), bei Neuerem speicher.import() und route() neu.
- Schreiben: speicher.js schreib() Z.5 ist die einzige Schreibstelle (außer layout.js neu/thema) -> dort Cloud-Spiegel entprellt (Schieber!).
- Übernahme: speicher.export() liefert schon alles -> 1:1 hochladen.
- allesLoeschen (speicher.js:27-31, app.js:453-460) muss Cloud mitlöschen. persist() app.js:288.
## Gefahren: Gesundheitsnahe Daten (Atemanhalte-Zeiten, Warnzeichen, Anstrengung) – privat. Schreib-Ehrlichkeit: app.js:1 „nichts wird gesendet“, ziele.js:2, app.js:241 Texte anpassen. Mehrere Geräte: protokoll per t zusammenführen (Vereinigung), training/sicherheit neuester gewinnt (sperre_bis: das spätere!).
Aufwand: klein (ein Baustein, Export-Format fertig).
