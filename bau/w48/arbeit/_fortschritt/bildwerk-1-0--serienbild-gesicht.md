# Fortschritt: Bildwerk – Plan „Bestes Gesicht aus der Serie" (nur Recherche + Plan)
Ziel: foto/PLAN-GESICHT.md schreiben. Kein Bau, kein git.
## Erledigt
- Fortschrittsdatei angelegt.
- Gelesen: README.md, modelle.js, personen.js, hoch.js (Gesicht-Teil), entfernen.js (Flicken-Stufe, einblenden), wk-ki.js (gesichter), typen.js.
## Befunde aus dem Code (wiederverwendbar)
- Modelle schon im Katalog: gesicht-landmarken (face_landmarker.task float16/1, 3 758 596 B, Apache-2.0), merkmal SFace int8 (9 896 933 B, Apache-2.0), yunet (232 589 B, MIT), klassen (16 MB). -> KEIN neues Modell nötig.
- wk-ki.js gesichter(): FaceLandmarker detect() auf <=1280 px, gibt 478 Punkte + punkte5; Blendshapes NICHT eingeschaltet (outputFaceBlendshapes fehlt) -> in modelle.js erzeuge() Option ergänzen.
- hoch.js: aehnlichkeit() (Ähnlichkeitstransf.), delaunay(), verforme() (stückweise affin), randPunkte(), REGION (oval, augeL/R, lippen), regionsKarte(), gesichtsRechteck(), gesichtsMerkmal(), pruefeReferenzen(), Identitätsschwellen IDENTITAET (0.363/0.45/0.30, mindestAugenPx 32), frischeAuf() = Vorlage für Ablauf mit Nachprüfung.
- entfernen.js: einblenden() = Randdifferenz glatt ins Loch (Membran ~ Poisson) + Korn-Angleich; flickenStufe(arten) = Flicken-RGBA in Stufe RETUSCHE -> neue Art 'serie' kann mitlaufen.
- app.js liest exif (typen.js quelle.exif) -> prüfen, ob DateTimeOriginal drin ist.
## Nächster Schritt
- Web-Recherche: Face Landmarker Blendshapes/Lizenz/Größe, Best-Take-Lösungen, Poisson/Laplace in WebGL, EXIF auf iOS.
