#!/usr/bin/env python3
"""Baut den Bereich „Dein Speicher-Code“ in eine Kopie der Übersicht ein.
Aufruf: python3 uebersicht_einbauen.py QUELLE/index.html ZIEL/index.html
Bausteine daneben: sp-stil.css (Stil), sp-block.js (Skript). Jede Ersetzung muss genau einmal passen, sonst Abbruch."""
import sys, pathlib

hier = pathlib.Path(__file__).parent
quelle, ziel = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
s = quelle.read_text(encoding='utf-8')
if 'id="sp-knopf"' in s:
    sys.exit('Schon eingebaut – bitte von der unveränderten Übersicht ausgehen.')

def ersetze(alt, neu):
    global s
    n = s.count(alt)
    if n != 1:
        sys.exit(f'FEHLER: Stelle {n}× statt 1× gefunden: {alt[:90]!r}')
    s = s.replace(alt, neu)

WOLKE = 'M7.4 19h9.8a4.4 4.4 0 0 0 .7-8.75A6 6 0 0 0 6.4 9.3 4.9 4.9 0 0 0 7.4 19z'

# 1) Stil vor dem Block für weniger Bewegung
ersetze('@media (prefers-reduced-motion: reduce) {\n  *, *::before',
        (hier / 'sp-stil.css').read_text(encoding='utf-8').strip() + '\n\n@media (prefers-reduced-motion: reduce) {\n  *, *::before')

# 2) Knopf oben (vor Hell/Dunkel) und Zeile „Speicher einrichten“ (nur ohne Code und wenn Apps angeschlossen sind)
ersetze('    <button id="thema" class="rund"',
        f'    <button id="sp-knopf" class="rund sp-knopf" type="button" aria-label="Speicher-Code"><svg class="sym" viewBox="0 0 24 24" aria-hidden="true"><path d="{WOLKE}"/></svg><span class="sp-punkt aus"></span></button>\n'
        '    <button id="thema" class="rund"')
ersetze('<div class="leiste">\n',
        '<div class="leiste">\n'
        f'<a class="sp-zeile" id="sp-zeile" href="#speicher" hidden><svg class="sym" viewBox="0 0 24 24" aria-hidden="true"><path d="{WOLKE}"/><path d="M12 16.5v-5M9.6 13.8 12 11.4l2.4 2.4"/></svg>'
        '<span class="b-text"><strong>Speicher einrichten</strong><small>Ein Code für alle Apps – nichts geht verloren</small></span>'
        '<svg class="sym pf" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></a>\n')

# 3) Symbole
ersetze("  idee: '<path d=\"M9 18h6M10 21h4\"/>",
        f"  wolke: '<path d=\"{WOLKE}\"/>',\n  idee: '<path d=\"M9 18h6M10 21h4\"/>")
ersetze("  dunkel: '<path d=\"M20 14.6A8.5 8.5 0 1 1 9.4 4a7 7 0 0 0 10.6 10.6z\"/>'\n};",
        "  dunkel: '<path d=\"M20 14.6A8.5 8.5 0 1 1 9.4 4a7 7 0 0 0 10.6 10.6z\"/>',\n"
        "  schluessel: '<circle cx=\"8\" cy=\"15.5\" r=\"4\"/><path d=\"M10.9 12.6 19 4.5M15.5 8l2.6 2.6M13.4 10.1l2 2\"/>',\n"
        "  person: '<circle cx=\"12\" cy=\"8\" r=\"3.6\"/><path d=\"M5 20a7 7 0 0 1 14 0\"/><path d=\"M4 4l16 16\"/>',\n"
        "  geraete: '<rect x=\"2.5\" y=\"5\" width=\"13\" height=\"9.5\" rx=\"1.5\"/><path d=\"M1.5 18h15\"/><rect x=\"17.5\" y=\"8\" width=\"5\" height=\"11\" rx=\"1.3\"/>',\n"
        "  plus: '<path d=\"M12 5v14M5 12h14\"/>',\n"
        "  schloss: '<rect x=\"5\" y=\"10.5\" width=\"14\" height=\"10\" rx=\"2\"/><path d=\"M8 10.5V8a4 4 0 0 1 8 0v2.5\"/>',\n"
        "  laden: '<path d=\"M20 12a8 8 0 1 1-2.34-5.66\"/><path d=\"M20 4v4.5h-4.5\"/>'\n};")

# 4) Links: angeschlossene Apps bekommen #sync=CODE (Kachel, Öffnen-Knopf, Enter in der Suche) – „Kopieren“ bleibt ohne Code
ersetze('<a class="k-link" href="${esc(a.link)}"', '<a class="k-link" href="${esc(linkVon(a))}"')
ersetze('<a class="oeffnen" href="${esc(a.link)}"', '<a class="oeffnen" href="${esc(linkVon(a))}"')
ersetze("if (ersterTreffer) location.href = ersterTreffer.link;", "if (ersterTreffer) location.href = linkVon(ersterTreffer);")

# 5) Adresse #speicher öffnet das Blatt
ersetze("  if (h === 'brauche' && offen.length) return { art: 'brauche' };",
        "  if (h === 'brauche' && offen.length) return { art: 'brauche' };\n  if (h === 'speicher') return { art: 'speicher' };")
ersetze("  else if (z.art === 'woche') blattWoche(z.key);\n  else blattBrauche();",
        "  else if (z.art === 'woche') blattWoche(z.key);\n  else if (z.art === 'speicher') blattSpeicher();\n  else blattBrauche();")

# 6) Skript-Baustein vor „Einmal aufbauen“
ersetze('/* ---------- Einmal aufbauen:',
        (hier / 'sp-block.js').read_text(encoding='utf-8').strip() + '\n\n/* ---------- Einmal aufbauen:')

ziel.write_text(s, encoding='utf-8')
print('eingebaut ->', ziel, len(s.encode('utf-8')), 'Bytes')
