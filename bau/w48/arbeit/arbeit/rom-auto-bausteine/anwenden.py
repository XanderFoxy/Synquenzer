# Baut die Auto-Weiter-Bausteine in rom/app.js und rom/stil.css ein (idempotent: bricht ab, wenn schon drin).
import sys, os
B = os.path.dirname(os.path.abspath(__file__))
R = os.path.join(B, '..', 'rom')
lies = lambda p: open(p, encoding='utf-8').read()
app = lies(os.path.join(R, 'app.js'))
if 'const AUTO = {' in app:
    print('schon eingebaut'); sys.exit(0)
# 1) Quiz
a = app.index('  async function vQuiz(stufe) {')
b = app.index('  async function vZeitreise() {')
app = app[:a] + lies(os.path.join(B, 'quiz.js')) + app[b:]
# 2) Zeitreise
a = app.index('  async function vZeitreise() {')
b = app.index('  // Ziehen per Griff')
app = app[:a] + lies(os.path.join(B, 'zeitreise.js')) + app[b:]
# 3) Karteikarten: nach-Teil bis Funktionsende
k = app.index('  async function vKarten(deck) {')
a = app.index("      nach: () => {\n        const box = $('#kk');", k)
ende = "        zeige();\n      },\n    };\n  }\n"
b = app.index(ende, a) + len(ende)
app = app[:a] + lies(os.path.join(B, 'karten-nach.js')) + app[b:]
# 4) Symbol „Pause“
alt = "    pfeil: '<path d=\"M5 12h14M13 6l6 6-6 6\"/>',\n"
assert alt in app
app = app.replace(alt, alt + "    pause: '<path d=\"M9 5.5v13M15 5.5v13\"/>',\n", 1)
open(os.path.join(R, 'app.js'), 'w', encoding='utf-8').write(app)
# CSS: vor den Block für reduzierte Bewegung, dort Countdown-Dauer erhalten
css = lies(os.path.join(R, 'stil.css'))
m = '@media (prefers-reduced-motion: reduce) {\n  *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }\n'
assert m in css
css = css.replace(m, lies(os.path.join(B, 'auto.css')).lstrip('\n') + '\n' + m +
  '  /* Der Countdown ist eine Zeitanzeige, keine Zier-Bewegung: er läuft auch hier in echter Länge */\n'
  '  .auto-leiste.laeuft i { animation-duration: var(--ms, 2s) !important; }\n', 1)
open(os.path.join(R, 'stil.css'), 'w', encoding='utf-8').write(css)
print('eingebaut')
