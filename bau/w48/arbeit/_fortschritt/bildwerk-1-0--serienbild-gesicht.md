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
## Recherche erledigt (06:15)
- face_landmarker.task float16/1: HEAD 3 758 596 B, last-modified 2023-05-03, md5 sOcnSQehZEQE/vZrKN1thQ==. Inhalt (zip): face_detector.tflite 229 746, face_landmarks_detector.tflite 2 553 590, geometry_pipeline_metadata 19 376, face_blendshapes.tflite 955 312 -> Blendshapes schon im Bündel (eyeBlinkLeft/Right, eyeLook*, eyeSquint*, eyeWide*, mouthSmile* vorhanden).
- @mediapipe/tasks-vision 1.2.3 (latest, Apache-2.0): vision.d.ts hat outputFaceBlendshapes, outputFacialTransformationMatrixes, faceBlendshapes, facialTransformationMatrixes.
- Modellkarten (storage.googleapis.com/mediapipe-assets): Face Mesh V2 + Blendshape V2 + BlazeFace short: Apache-2.0; BlazeFace short out-of-scope: Personen weiter als 2 m, weggedreht; Face Mesh: nicht >80° weggedreht, <50 % sichtbar, zu weit weg. -> Gruppenfotos: YuNet (MIT, im Katalog) zum Finden, dann Landmarker auf Gesichts-Ausschnitt.
- Best Take (Pixel 8+): Serie innerhalb Sekunden (Berichte: ca. 10 s), Auto Best Take Pixel 10 bis 150 Bilder (Bericht). Quellen tomsguide/androidcentral/Google Store.
- iOS: EXIF beim Hochladen oft entfernt (WebKit Bug 207088), HEIC->JPEG -> Zeitstempel nur optional.
- Hosts ai.google.dev, developers.google.com, blog.google, cdn.jsdelivr.net hier gesperrt (egal für Plan).
## Nächster Schritt
- PLAN-GESICHT.md schreiben (foto/).
## FERTIG (06:25)
- Geschrieben: arbeit/foto/PLAN-GESICHT.md (Bausteine B1–B8, WebGL-Entscheidung 5.6, Schutz 6, Leistung 7, Testkriterien 8, Bau-Reihenfolge T1–T6, Offenes 10, Quellen).
- Downloads nur zur Prüfung: dl-facetask/, dl-tasksvision/, dl-modelcards/, dl-yunet/ (können weg).
- Kein Code geändert, kein git.
## Nächster Schritt
- keiner (Bericht an Hauptsitzung).
