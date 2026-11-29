#!/usr/bin/env python3
# Synquenzer 4.98.0: Ansicht ORIGINAL (Bedienfeld nach B.3) als zusaetzlicher Reiter. Eingang 4.97.0 (md5 d9ab3569...), Ausgang 4.98.0.
import sys, hashlib, os
D = os.path.dirname(os.path.abspath(__file__))
src, dst = sys.argv[1], sys.argv[2]
b = open(src, 'rb').read()
md5 = hashlib.md5(b).hexdigest()
if md5 != 'd9ab356908557a5d57743b7ec099edbe':
    sys.exit('Eingang ist nicht 4.97.0: ' + md5)
s = b.decode('utf-8')
JS = open(os.path.join(D, 'orig.js'), encoding='utf-8').read()
CSS = open(os.path.join(D, 'orig.css'), encoding='utf-8').read()
assert '`' not in CSS and '${' not in CSS and '</script' not in JS.lower()

def rep(a, b_, cnt=1):
    global s
    n = s.count(a)
    if n != cnt:
        sys.exit('Anker %dx statt %dx: %r' % (n, cnt, a[:90]))
    s = s.replace(a, b_)

# 1 Reiter ORIGINAL (zwischen SPIEL und FX), Platte bleibt Standard
rep("if(mkE){mkLoad();if(!['geraet','spiel','fx'].includes(ED.tab))ED.tab='geraet';}",
    "if(mkE){mkLoad();if(!['geraet','spiel','orig','fx'].includes(ED.tab))ED.tab='geraet';}")
rep("mkE?[['geraet','GERÄT'],['spiel','SPIEL'],['fx','FX']]",
    "mkE?[['geraet','GERÄT'],['spiel','SPIEL'],['orig','ORIGINAL'],['fx','FX']]")
# 2 build(): Ansicht waehlen
rep("P.tab=ED.tab==='spiel'?'spiel':'geraet';P.land=window.innerWidth>window.innerHeight;\npg.classList.add('mkpg');pg.innerHTML='';",
    "P.tab=ED.tab==='spiel'?'spiel':ED.tab==='orig'?'orig':'geraet';P.land=window.innerWidth>window.innerHeight;\npg.classList.add('mkpg');pg.innerHTML='';OG.ui=null;if(P.tab!=='orig')oSoloOff();")
rep("if(P.view){hull.hidden=true;xvOpen();}\nelse if(P.tab==='spiel'){hull.hidden=true;buildSpiel();}",
    "if(P.view){hull.hidden=true;xvOpen();}\nelse if(P.tab==='spiel'){hull.hidden=true;buildSpiel();}\nelse if(P.tab==='orig'){hull.hidden=true;oBuild();}")
rep("if(!P.seen){P.seen=true;lcdShow(MK_LABEL,wholeMode()?",
    "if(!P.seen&&P.tab!=='orig'){P.seen=true;lcdShow(MK_LABEL,wholeMode()?")
# 3 render(): verborgene Platte in ORIGINAL nicht malen, ORIGINAL malen
rep("if(PL.ui){for(const id in PL.ui.knob)paintKnob(id);leds();paintOrig();wiaPaint();}\nlcdPaint();spielPaint();navPaint();\n}",
    "if(PL.ui&&P.tab!=='orig'){for(const id in PL.ui.knob)paintKnob(id);leds();paintOrig();wiaPaint();}\nlcdPaint();spielPaint();navPaint();if(OG.ui)oPaint();\n}")
# 4 quer: Tastatur und Raeder unter dem Koerper frei
rep("if(!(ED.tab==='spiel'&&q)){if(EL.app.classList.contains('mkqkb'))",
    "if(!((ED.tab==='spiel'||ED.tab==='orig')&&q)){if(EL.app.classList.contains('mkqkb'))")
# 4b Reiter muessen passen: in ORIGINAL weicht bei Platzmangel die Karte der Platte (◀ Karte ▶)
rep("if(!q){tabs.appendChild(nav);return false;}", "if(!q){tabs.appendChild(nav);oNavFit(tabs,tabs,nav);return false;}")
rep("hd.classList.toggle('nar',sh.getBoundingClientRect().width<800);\nreturn true;", "hd.classList.toggle('nar',sh.getBoundingClientRect().width<800);oNavFit(hd,tabs,nav);\nreturn true;")
# 5 Tempo-LED, Eingangs-LEDs, Raeder in der Anzeige
rep("setLed('arp.led',led?'on':'');", "setLed('arp.led',led?'on':'');if(OG.ui)oTempo(led);")
rep("function paintEin(m){\nif(P.xv&&P.xv.bands&&m&&m.b)bandsLive(m.b);",
    "function paintEin(m){\nif(P.xv&&P.xv.bands&&m&&m.b)bandsLive(m.b);\nif(OG.ui)oEin(m);")
rep("const x=mkWheelVal(R.selT,w);if(ED.lcd)lcdShow(w==='bend'?'PITCH-RAD':'MOD-RAD',w==='bend'?ft(Math.round(x*63),1):String(Math.round(x*127)));",
    "const x=mkWheelVal(R.selT,w);if(ED.lcd)lcdShow(w==='bend'?'PITCH-RAD':'MOD-RAD',w==='bend'?ft(Math.round(x*63),1):String(Math.round(x*127)));if(OG.ui)origWheel(w,x);")
# 6 leave(): Solo aus
rep("function leave(){\ncoverOff();", "function leave(){\ncoverOff();oSoloOff();OG.sync=false;OG.ui=null;")
# 7 LCD: Sektionsname und Seitenbezuege der Platte in ORIGINAL
rep("function secName(){const pg=curPage();", "function secName(){if(P.tab==='orig'&&OG.sec)return OG.sec;const pg=curPage();")
rep("lcdShow(tl+sec_+' · '+lcdName(d)+unit,t+(extra?' · '+extra:''));",
    "lcdShow(tl+sec_+' · '+lcdName(d)+unit,oRef(t+(extra?' · '+extra:'')));")
rep("function hint(k,a,b){if(P.hint[k])return;P.hint[k]=1;lcdShow(a,b);}",
    "function hint(k,a,b){if(P.tab==='orig')return;if(P.hint[k])return;P.hint[k]=1;lcdShow(a,b);}")
# 8 Mod-Boegen nur auf der sichtbaren Platte rechnen
rep("if(PL.ui&&P.tab!=='spiel'&&!P.view&&!voc()){", "if(PL.ui&&P.tab==='geraet'&&!P.view&&!voc()){")
# 9 Zusatz-Ansichten: Ruecksprung beschriften
rep("ui.back=place(mkx('back','mkb mback','<span class=\"mkey\">◂ GERÄT</span>'),0,0,96,44);",
    "ui.back=place(mkx('back','mkb mback','<span class=\"mkey\">'+(P.tab==='orig'?'◂ ZURÜCK':'◂ GERÄT')+'</span>'),0,0,96,44);")
rep("ui.back=place(mkEl('back','mkb mback','<span class=\"mkey\">◂ GERÄT</span>'),0,0,bw,44);",
    "ui.back=place(mkEl('back','mkb mback','<span class=\"mkey\">'+(P.tab==='orig'?'◂ ZURÜCK':'◂ GERÄT')+'</span>'),0,0,bw,44);")
rep("let x=0;ui.back=key('back','◂ GERÄT',x,64);x+=64+4;", "let x=0;ui.back=key('back',P.tab==='orig'?'◂ ZURÜCK':'◂ GERÄT',x,64);x+=64+4;")
rep("function viewClose(){P.view=null;P.xv=null;if(P.pg&&P.pg.isConnected)build(P.pg,P.i);lcdShow('GERÄT','zurück zur Platte');}",
    "function viewClose(){P.view=null;P.xv=null;if(P.pg&&P.pg.isConnected)build(P.pg,P.i);if(P.tab==='orig')lcdShow('ORIGINAL','zurück zum Bedienfeld');else lcdShow('GERÄT','zurück zur Platte');}")
# 10 Test-API: mkPanel() traegt in ORIGINAL fmt, half, sel, shift, timbre, solo, zones (B.7)
rep("function panelInfo(){\nconst U=P.el;if(!U||!U.fr||!U.fr.isConnected||!U.T)return null;",
    "function panelInfo(){const r=panelInfo0();if(r&&OG.ui&&OG.ui.body.isConnected)Object.assign(r,oApi());return r;}\nfunction panelInfo0(){\nconst U=P.el;if(!U||!U.fr||!U.fr.isConnected||!U.T)return null;")
rep("if(o.ansicht==='spiel'||o.ansicht==='fx'){if(ED.tab!==o.ansicht)tabTo(o.ansicht);return;}",
    "if(o.ansicht==='spiel'||o.ansicht==='fx'||o.ansicht==='orig'){if(ED.tab!==o.ansicht)tabTo(o.ansicht);return;}")
rep("window.MKUI={k1:{jump:k1JumpPath},mkVowel,build,",
    "window.MKUI={k1:{jump:k1JumpPath},orig:{set:oSet_,info:oApi,keys:oKeys,press:oPress,OG},mkVowel,build,")
# 11 Code und CSS
rep("if(t.e2.s<20&&t.e2.d<50)t.e2.d=I(50,100);\ns_.p.mk=SQMK.normMk(s_.p.mk);UI.ab=null;applySound(i,s_);\n}\nconst css=`\n",
    "if(t.e2.s<20&&t.e2.d<50)t.e2.d=I(50,100);\ns_.p.mk=SQMK.normMk(s_.p.mk);UI.ab=null;applySound(i,s_);\n}\n" + JS + "\nconst css=`\n")
rep("\n`;\nfunction ensureCss(){if(document.getElementById('mk-css'))return;",
    "\n" + CSS + "`;\nfunction ensureCss(){if(document.getElementById('mk-css'))return;")
# 12 Hilfe-Zeile
rep("Die kleine Karte oben = wieder die ganze Platte.',\n",
    "Die kleine Karte oben = wieder die ganze Platte.',\n"
    "MK_LABEL+' · Reiter ORIGINAL: dasselbe Gerät als Bedienfeld wie das Original – BANK (8 Genres), SEITE A/B und die Nummerntasten 1–8 laden ein Programm (Anzeige „A.24“). EDIT-WAHL 1 und 2 drehen oder antippen wählt eine Sektion; die Regler 1–5 bearbeiten, was in ihrer Matrix-Zeile steht (sonst Spiel-Belegung CUTOFF … TEMPO). SHIFT = Ebene 2 (zweimal: Ebene 3 bei FILTER) und die Tasten-Funktionen (SHIFT + 3 = Init). TIMBRE: T1 → T2 → beide; SHIFT + TIMBRE = Solo. Hochkant mit wenig Platz: LINKS │ RECHTS.',\n")
# 13 Version
rep("const VERSION = '4.97.0';", "const VERSION = '4.98.0';")
open(dst, 'wb').write(s.encode('utf-8'))
print('geschrieben', dst, len(s.encode('utf-8')), hashlib.md5(s.encode('utf-8')).hexdigest())
