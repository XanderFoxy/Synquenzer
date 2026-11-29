# Patch 2: Flammen als eigene Ebenen (GPU) statt Animation im Kranz-SVG
import os
APP = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def ersetze(datei, paare):
    p = os.path.join(APP, datei); s = open(p, encoding='utf-8').read()
    for a, b in paare:
        if a not in s:
            if b in s: continue
            raise SystemExit('nicht gefunden in ' + datei + ': ' + a[:70])
        s = s.replace(a, b)
    open(p, 'w', encoding='utf-8').write(s)

ersetze('style.css', [
    ("body.pausiert .flocke, body.pausiert .flamme, body.pausiert .schein { animation-play-state: paused; }",
     "body.pausiert .flocke, body.pausiert .fl-teil { animation-play-state: paused; }"),
    (".kranz-bild svg { width: 100%; height: 100%; overflow: visible; }",
     ".kranz-bild > svg { width: 100%; height: 100%; overflow: visible; }\n"
     "/* Flammen-Ebene: eigene kleine Schichten über dem ruhenden Kranz (nur transform/opacity) */\n"
     ".flammen, .fl-k { position: absolute; inset: 0; pointer-events: none; }\n"
     ".fl-teil { position: absolute; display: block; overflow: visible; will-change: transform, opacity; }\n"
     ".fl-k .fl-teil { transition: opacity .8s ease; }\n"
     ".fl-k:not(.brennt) .fl-teil { opacity: 0 !important; animation: none; }\n"
     ".fl-schein { border-radius: 50%; background: radial-gradient(closest-side, rgba(255,217,138,.7), rgba(255,179,71,.25) 35%, rgba(255,154,46,0)); animation: pulsieren 3.4s ease-in-out infinite; }\n"
     ".fl-flamme { transform-origin: 50% 97%; animation: flackern 2.8s ease-in-out infinite; }\n"
     ".fl-kern { transform-origin: 50% 97%; animation: flackern2 1.9s ease-in-out infinite; }\n"
     ".fl-heiss { opacity: 0; transform-origin: 50% 97%; }\n"
     ".fl-funke { opacity: 0; border-radius: 50%; background: #ffe7a0; box-shadow: 0 0 4px #ffcf7a; }\n"
     ".fl-k.glimmt .fl-heiss { animation: heiss 1.3s ease-out; }\n"
     ".fl-k.glimmt .fl-funke { animation: funke 1.3s ease-out; }\n"
     ".fl-k.glimmt .fl-funke:nth-of-type(3) { animation-delay: .08s; } .fl-k.glimmt .fl-funke:nth-of-type(4) { animation-delay: .18s; } .fl-k.glimmt .fl-funke:nth-of-type(5) { animation-delay: .26s; }"),
    ("  .kranz-bild { max-width: none; max-height: calc(100dvh - var(--tab-h) - var(--sa-u) - 30px); width: auto; height: calc(100dvh - var(--tab-h) - var(--sa-u) - 40px); }",
     "  .kranz-bild { max-width: none; width: min(100%, calc((100vh - var(--tab-h) - var(--sa-u) - 40px) * 1.2766)); height: auto; }"),
    ("  .flamme, .flamme-innen, .schein, .stern-schein { animation: none !important; }",
     "  .fl-schein, .fl-flamme, .fl-kern { animation: none !important; }\n  .fl-k.glimmt .fl-heiss { animation: none; opacity: .6; }\n  .fl-k.glimmt .fl-funke { animation: none; }"),
])
print('patch2 ok')
