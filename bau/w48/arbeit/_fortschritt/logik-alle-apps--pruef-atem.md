# Gegenprüfung Atem (Fortschritt)
Stand: Start 29.11. UTC
- [x] Sicherung Bauer-Stand: .sicherung/atem-vor-logik/atem-vor-pruef.tar; alter Stand entpackt nach atem-pruef/alt
- Hinweis: push/ HEAD enthält schon 0.2.4 (Commit ba42620c); Vergleich daher gegen atem.tar (vor Logik)
Nächster Schritt: Diff lesen (summ-mikro.js zuerst), dann Fehlerfälle nachspielen
- Gegentest atem-pruef/gegen-summ.js (A–D) geschrieben. Befunde: (A) Unterbrechung beim Raum-Messen → Weiter: startT war 0 → wird Pausendauer → Restzeit = dauer − performance.now() → auf echtem Handy sofort „Fertig“ + falsche Zeit im Protokoll; zudem keine Raum-Messung. (B) Kontext lässt sich nach Pause nicht wecken (WebKit resume hängt) → App zählt Stille, meldet „Kein Summen erkannt“ (= Xanders Fehlerbild). C, D ok.
Nächster Schritt: summ-mikro.js fixen (weiter: startT nur wenn gesetzt, ungeeicht → kalib; nicht laufender Kontext → neuer Kontext im Tipp; Wächter: Kontext >1,5 s nicht laufend → Pause)
