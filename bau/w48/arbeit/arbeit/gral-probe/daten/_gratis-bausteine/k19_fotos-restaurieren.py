K = {
 "id": "fotos-restaurieren",
 "name": "Alte Fotos restaurieren (Kratzer, Unschärfe, Farbe)",
 "warum_wichtig": "Verblasste Bilder der Großeltern, Knicke, Flecken, unscharfe Gesichter: KI kann alte Fotos erstaunlich wiederbeleben und sogar einfärben. Wichtig zu wissen: Sie „erfindet“ dabei Details – das Ergebnis ist eine Interpretation, kein Original.",
 "gral": {
  "produkt": "CodeFormer (offizielle Online-Demo)",
  "hersteller": "S-Lab, Nanyang Technological University (Forschungsprojekt)",
  "preis_ca_eur": 0,
  "preis_hinweis": "gratis, nicht kommerzielle Lizenz, Stand Nov 2026",
  "warum": "Foto hochladen, Regler „Treue“ einstellen, starten: CodeFormer schärft verschwommene und verrauschte Gesichter, verbessert auf Wunsch auch den Hintergrund und vergrößert gleich mit. Die Demo läuft ohne Konto im Browser. Tipp aus der Praxis: Bei echten Personen den Treue-Regler eher hoch (0,5–0,7) stellen, sonst sehen Gesichter fremd aus.",
  "einzigartig": {
   "was_nur_er_kann": "Gesichter in sehr schlechten Fotos rekonstruieren, mit einem Regler zwischen „originaltreu“ und „schön“ – gratis, ohne Konto.",
   "gegenueber": "Handy-Apps wie Remini verlangen Abo oder zeigen Werbung; MyHeritage braucht ein Konto.",
   "beleg": "upsampler-Vergleich Gesichtsrestaurierung, localaimaster (CodeFormer gratis, S-Lab-1.0-Lizenz nicht kommerziell, Treue 0,5–0,7 für echte Personen)."
  },
  "login_noetig": "nein",
  "kostenlos_umfang": "gratis, geteilte Rechenleistung mit Warteschlange (Grenze nicht veröffentlicht)",
  "wasserzeichen": "nein",
  "werbung": "nein",
  "datenschutz_hinweis": "Fotos gehen an Hugging Face (USA). Bilder lebender Personen nur mit deren Einverständnis hochladen; Kinderfotos nicht.",
  "plattform": "Browser",
  "link": "https://huggingface.co/spaces/sczhou/CodeFormer",
  "zuletzt_geprueft": "2026-11-29",
  "sicherheit": "teilweise",
  "links": [{"shop": "Online-Demo", "url": "https://huggingface.co/spaces/sczhou/CodeFormer"}, {"shop": "Projekt", "url": "https://github.com/sczhou/CodeFormer"}]
 },
 "preis_leistung": {
  "produkt": "Google Fotos / Gemini mit „Nano Banana“",
  "hersteller": "Google",
  "preis_ca_eur": 0,
  "preis_hinweis": "gratis mit Google-Konto, Stand Nov 2026; mehr Nutzungen im Google-AI-Abo",
  "warum": "In Google Fotos (Android und iPhone) ein Bild öffnen, „Hilf mir beim Bearbeiten“ antippen und schreiben: „Restauriere dieses alte Foto“ oder „Färbe es ein“. Das Bildmodell entfernt Risse und Flecken, schärft und koloriert in einem Schritt – für ganze Bilder oft besser als reine Gesichts-KIs. Dasselbe geht im Gemini-Chat mit hochgeladenem Foto.",
  "einzigartig": {
   "was_nur_er_kann": "Restaurieren und Einfärben per Satz, ganzes Bild statt nur Gesichter, direkt in der Foto-App.",
   "gegenueber": "CodeFormer konzentriert sich auf Gesichter und färbt nicht ein.",
   "beleg": "Google-Blog (Nano Banana in Google Fotos, Beispiel „restore this old photo“); Android Authority (Restaurieren/Kolorieren mit Gemini, Feb 2026). Gratis-Grenzen und Verfügbarkeit je Land nicht belegt."
  },
  "login_noetig": "ja",
  "kostenlos_umfang": "einige Bearbeitungen pro Tag (Grenze nicht veröffentlicht; Pro-Modell nur wenige)",
  "wasserzeichen": "ja (sichtbares bzw. unsichtbares SynthID-Kennzeichen bei KI-Bearbeitung, aus_wissen)",
  "werbung": "nein",
  "datenschutz_hinweis": "Fotos liegen bei Google. Familienfotos sind Daten anderer Personen – sorgsam sein.",
  "plattform": "App (Android, iPhone), Browser (Gemini)",
  "link": "https://www.google.com/photos/about/",
  "zuletzt_geprueft": "2026-11-29",
  "sicherheit": "teilweise",
  "links": [{"shop": "Google Fotos", "url": "https://www.google.com/photos/about/"}, {"shop": "Gemini", "url": "https://gemini.google.com"}]
 },
 "geheimtipp": {
  "produkt": "Erst richtig digitalisieren: PhotoScan von Google",
  "hersteller": "Google",
  "preis_ca_eur": 0,
  "preis_hinweis": "gratis, Stand Nov 2026",
  "warum": "Die halbe Restaurierung passiert beim Abfotografieren: PhotoScan nimmt ein Papierfoto aus mehreren Winkeln auf und rechnet Spiegelungen und Glanz heraus, schneidet gerade zu und korrigiert die Perspektive. Ein sauberer Scan ohne Lichtreflex bringt bei jeder KI danach deutlich bessere Ergebnisse.",
  "einzigartig": {
   "was_nur_er_kann": "Entfernt Glanz und Reflexe von Hochglanzfotos und Alben ohne Scanner.",
   "gegenueber": "Normales Abfotografieren mit der Kamera-App hat Spiegelungen, schräge Ränder und Verzerrung.",
   "beleg": "aus_wissen (App seit 2016, nicht live geprüft, ob 2026 noch aktiv gepflegt)"
  },
  "login_noetig": "nein",
  "kostenlos_umfang": "unbegrenzt",
  "wasserzeichen": "nein",
  "werbung": "nein",
  "datenschutz_hinweis": "Scans werden auf dem Gerät gespeichert; Google-Fotos-Sicherung ist optional.",
  "plattform": "iPhone, Android",
  "link": "https://www.google.com/photos/scan/",
  "zuletzt_geprueft": "2026-11-29",
  "sicherheit": "aus_wissen",
  "links": [{"shop": "Offizielle Seite", "url": "https://www.google.com/photos/scan/"}]
 },
 "alternativen": [
  {"produkt": "GFPGAN", "wofuer": "offenes Gesichts-Restaurierungsmodell (Apache-2.0), auch kommerziell nutzbar, lokal oder als Demo", "preis_ca_eur": 0,
   "login_noetig": "nein", "kostenlos_umfang": "lokal unbegrenzt", "wasserzeichen": "nein", "werbung": "nein",
   "datenschutz_hinweis": "lokal möglich (z. B. über Upscayl-ähnliche Oberflächen oder ComfyUI).", "plattform": "Windows, Linux, Mac (technisch)",
   "link": "https://github.com/TencentARC/GFPGAN", "zuletzt_geprueft": "2026-11-29", "sicherheit": "teilweise"},
  {"produkt": "Upscayl (danach vergrößern)", "wofuer": "restauriertes Bild für den Ausdruck vergrößern, offline", "preis_ca_eur": 0,
   "login_noetig": "nein", "kostenlos_umfang": "unbegrenzt", "wasserzeichen": "nein", "werbung": "nein",
   "datenschutz_hinweis": "offline.", "plattform": "Windows, Mac, Linux",
   "link": "https://upscayl.org", "zuletzt_geprueft": "2026-11-29", "sicherheit": "belegt"}
 ],
 "worauf_achten": [
  "Original immer aufbewahren – KI-Fassung als Kopie speichern.",
  "Ehrlich bleiben: KI erfindet Gesichtszüge, Augenfarbe und Muster. Für Familienforschung das Ergebnis als „KI-bearbeitet“ kennzeichnen.",
  "Reihenfolge: gut scannen → restaurieren → ggf. einfärben → zuletzt vergrößern."
 ],
 "vermeiden": [
  "Abo-Apps („Fotos in 3 Sekunden restaurieren“), die nach dem ersten Bild 7,99 € pro Woche abbuchen.",
  "Fremde Fotos (z. B. aus Archiven) restauriert veröffentlichen, ohne die Rechte zu klären."
 ],
 "quellen": [
  {"titel": "AI face restoration models comparison (upsampler)", "url": "https://upsampler.com/blog/ai-face-restoration-models-comparison", "art": "test"},
  {"titel": "Restore old photos locally (localaimaster)", "url": "https://localaimaster.com/blog/restore-old-photos-locally", "art": "test"},
  {"titel": "6 new things you can do with AI in Google Photos (Google-Blog)", "url": "https://blog.google/products/photos/nano-banana-ai-templates-ask-photos/", "art": "hersteller"},
  {"titel": "Edit images in Google Photos by simply asking (Google-Blog)", "url": "https://blog.google/products/photos/ai-photo-editing-google-photos", "art": "hersteller"},
  {"titel": "Useful ways to use Gemini Nano Banana to edit images (Android Authority)", "url": "https://www.androidauthority.com/useful-ways-use-gemini-nano-banana-edit-images-3639004/", "art": "presse"}
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-03 (Verfügbarkeit „Hilf mir beim Bearbeiten“ in Deutschland, PhotoScan noch gepflegt?)"
}
