# Cloud-Speicher: Client-Baustein + Übersicht
## Erledigt
- Schritt 0: gelesen (BACKEND.md, plan-*.md, backend/speicher/index.ts, push/uebersicht).
- Arbeitskopie Übersicht: arbeit/speicher/uebersicht-neu/ (Kopie von push/uebersicht, 29.11.).
## Entscheidungen (Entwurf)
- speicher.js: IIFE, window.Speicher; IDB `speicher-v1` (werte, schlange, dateien, meta), Merker LS `speicher-code` + IDB meta.
- Anfragen als text/plain (kein CORS-Preflight), keepalive bei pagehide.
- geaendert = max(jetzt, bekannt+1) gegen Uhr-Versatz; abgelehnt mit gleicher Zeit = eigener Stand.
- spiegel:[LS-Schlüssel/Präfix*] fängt localStorage.setItem/removeItem ab; Cloud-Wert = derselbe Text.
- Konflikt: verlierender Stand als `~alt/<geraet>/<name>` (nie verlieren).
- Übersicht: #sync nur für angeschlossene Apps (SPEICHER-Liste an:true) – Code bliebe sonst in der Adresszeile fremder Apps.
## Nächster Schritt
- speicher.js schreiben -> arbeit/speicher/speicher.js
## Neustart 2 (Container-Neustart erkannt)
- Gefunden: arbeit/speicher/speicher.js (526 Zeilen, 40 KB, node --check OK, 06:38) – vor Neustart geschrieben, Fortschritt nicht nachgetragen. Wird geprüft statt neu geschrieben.
