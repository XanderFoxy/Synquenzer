#!/usr/bin/env python3
# Synquenzer 4.99.0: MS 2000 Rest-Bedienung (Step-Arp, TIMBRE beide/Solo auf der Platte) und eigene Speicherwellen (MK10 Abschnitt 1).
# Eingang 4.98.0 (md5 2260b8b9f43f4649852bf557344c91be), Ausgang 4.99.0.
import sys, hashlib, os
D = os.path.dirname(os.path.abspath(__file__))
src, dst = sys.argv[1], sys.argv[2]
b = open(src, 'rb').read()
md5 = hashlib.md5(b).hexdigest()
if md5 != '2260b8b9f43f4649852bf557344c91be':
    sys.exit('Eingang ist nicht 4.98.0: ' + md5)
s = b.decode('utf-8')
rd = lambda n: open(os.path.join(D, n), encoding='utf-8').read().rstrip('\n')
OWN, MKUI, REC, CSS = rd('own.js'), rd('mkui.js'), rd('rec.js'), rd('mk.css')
for t in (OWN, MKUI, REC, CSS):
    assert '</script' not in t.lower()
assert '`' not in CSS and '${' not in CSS and '`' not in OWN and '`' not in MKUI

def rep(a, b_, cnt=1):
    global s
    n = s.count(a)
    if n != cnt:
        sys.exit('Anker %dx statt %dx: %r' % (n, cnt, a[:90]))
    s = s.replace(a, b_)

# ---- Block sq-mk-src ----
# 1 eigene Wellen: Speicher und Tabellen-Bau (vor der Oberflaeche)
rep("return out;\n}\n(function(){\n'use strict';\nconst W=()=>SQMK.W();",
    "return out;\n}\n" + OWN + "\n(function(){\n'use strict';\nconst W=()=>SQMK.W();")
# 2 Oberflaeche: Step-Arp-Ansicht, TIMBRE beide/Solo, Lauf-Schritt, Wellen-Hook
rep("function viewClose(){P.view=null;P.xv=null;if(P.pg&&P.pg.isConnected)build(P.pg,P.i);if(P.tab==='orig')lcdShow('ORIGINAL','zurück zum Bedienfeld');else lcdShow('GERÄT','zurück zur Platte');}\n",
    "function viewClose(){P.view=null;P.xv=null;if(P.pg&&P.pg.isConnected)build(P.pg,P.i);if(P.tab==='orig')lcdShow('ORIGINAL','zurück zum Bedienfeld');else lcdShow('GERÄT','zurück zur Platte');}\n" + MKUI + "\n")
rep("function setv(d,v,live){\nconst i=P.i,s_=snd();if(!d||!d.p||!s_)return;",
    "function setv0(d,v,live){\nconst i=P.i,s_=snd();if(!d||!d.p||!s_)return;")
rep("if(!(m===1||m===2))P.tim=1;if((was===3)!==(m===3))",
    "if(!(m===1||m===2)){P.tim=1;OG.sync=false;oSoloOff();}if((was===3)!==(m===3))")
rep("case'tim':if(voc())break;if(!dualOn()){P.tim=1;lcdShow('TIMBRE SELECT','T2 gibt es bei DUAL oder SPLIT (01 COMMON → MODUS)');break;}\nP.tim=P.tim===1?2:1;P.lastKnob=null;haptic('tick');lcdShow('TIMBRE SELECT','die Regler bearbeiten Timbre '+P.tim);break;",
    "case'tim':timPress();break;")
rep("setLed('tim.led.0',!vc&&ti()===0?'on':'');setLed('tim.led.1',!vc&&ti()===1?'on':'');",
    "setLed('tim.led.0',timLed(0));setLed('tim.led.1',timLed(1));")
rep("const st=id==='tim'?(!voc()&&ti()===0?'on':''):src?src._s||'':'';", "const st=id==='tim'?timLed(0):src?src._s||'':'';")
rep("if(t2){const st=!voc()&&ti()===1?'on':'';", "if(t2){const st=timLed(1);")
rep("b.dataset.k=id;row.appendChild(b);S_.keys[id]=b;onTap(b,()=>press(id));return b;};",
    "b.dataset.k=id;row.appendChild(b);S_.keys[id]=b;onTap(b,()=>press(id));if(id==='tim')timLong(b);return b;};")
rep("else if(st.kind==='key'){const b=keyNode(e.id);if(b)b.classList.add('dn');if(e.id==='edit')P.editHeld++;}",
    "else if(st.kind==='key'){const b=keyNode(e.id);if(b)b.classList.add('dn');if(e.id==='edit')P.editHeld++;"
    "if(e.id==='tim')st.lt=setTimeout(()=>{if(PT.get(st.id)===st&&!st.moved){st.long=1;const b2=keyNode('tim');if(b2)b2.classList.remove('dn');timSolo();}},600);}")
rep("if(st.kind==='key'){const b=keyNode(st.e.id);if(b)b.classList.remove('dn');if(st.e.id==='edit')P.editHeld=Math.max(0,P.editHeld-1);if(!cancel&&!st.moved)press(st.e.id);return;}",
    "if(st.kind==='key'){const b=keyNode(st.e.id);if(b)b.classList.remove('dn');if(st.e.id==='edit')P.editHeld=Math.max(0,P.editHeld-1);clearTimeout(st.lt);if(!cancel&&!st.moved&&!st.long)press(st.e.id);return;}")
# Solo und "beide" gelten jetzt in GERAET, SPIEL und ORIGINAL (enden mit TIMBRE, Programm-Laden, Spur verlassen)
rep("OG.ui=null;if(P.tab!=='orig')oSoloOff();", "OG.ui=null;")
rep("tim:'TIMBRE SELECT: Timbre 1 ↔ 2 (bei DUAL und SPLIT)'",
    "tim:'TIMBRE SELECT: Tipp T1 → T2 → beide → T1 (bei DUAL und SPLIT) · lange halten = Solo'")
rep("let left=sq||(md+(dualOn()&&P.tim===2?' T2':''))", "let left=sq||(md+(dualOn()?(OG.sync?' T1+2':P.tim===2?' T2':''):''))")
rep("t2=dualOn()&&P.tim===2?' T2':''", "t2=dualOn()?(OG.sync?' T1+2':P.tim===2?' T2':''):''")
rep("(P.mode==='edit'&&dualOn()&&P.tim===2?' T2':'')", "(P.mode==='edit'&&dualOn()?(OG.sync?' T1+2':P.tim===2?' T2':''):'')")
rep("else if(P.view==='baender')buildBands(box,U.fw,U.fh,land);\nelse buildOwn(box,U.fw,U.fh,land);",
    "else if(P.view==='baender')buildBands(box,U.fw,U.fh,land);\nelse if(P.view==='arpst')buildArpSt(box,U.fw,U.fh,land);\nelse buildOwn(box,U.fw,U.fh,land);")
rep("if(P.xv){if(P.xv.steps)stepsPaint(true);else if(P.xv.bands)bandsDraw();else if(P.xv.own)ownPaint();}",
    "if(P.xv){if(P.xv.steps)stepsPaint(true);else if(P.xv.bands)bandsDraw();else if(P.xv.arpst)arpStPaint();else if(P.xv.own)ownPaint();}")
# Wellen: eigene Aufnahme statt Nachzeichnung (das ≈ entfaellt fuer eigene Wellen)
rep("if(d.wv){const n=clamp(Math.round(v),1,64);return'W'+n+(n===60?'≈':'');}", "if(d.wv){const n=clamp(Math.round(v),1,64);return'W'+n+(n===60&&!MKOWN.has(n)?'≈':'');}")
rep("const wvM=n=>(n===60?' ≈':'');", "const wvM=n=>(MKOWN.has(n)?' · eigen':n===60?' ≈':'');")
rep("return[z3(n),wvName(n)+wvM(n)+' · nachgezeichnet'];", "return[z3(n),wvName(n)+(MKOWN.has(n)?' · eigene Aufnahme':wvM(n)+' · nachgezeichnet')];")
rep("hint('wave','SPEICHERWELLE','64 nachgezeichnete Wellen (≈ = Nr. 60, nur grob). Tipp auf die Anzeige = Liste');",
    "hint('wave','SPEICHERWELLE',wvTxt()+'. Tipp auf die Anzeige = Liste');")
rep('<p class="small">64 nachgezeichnete Wellen · ≈ = Nr. 60, nur grob nachgezeichnet.</p><div class="plist mkl mkwv">',
    '<p class="small">${esc(wvTxt())}.</p><button class="mbtn rb mkrecb" data-rec="1">Eigene Wellen aufnehmen ▸</button><div class="plist mkl mkwv">')
rep("onTap(p,b=>{closePop();const v=+b.dataset.v;soundEdit(P.i,MK_LABEL+' Speicherwelle',()=>setv(d,v,false));P.lastKnob=d;renderSoon();lcdOf(d);dispShow(fmtv(d,get(d))[0]);},'button[data-v]');",
    "onTap(p,b=>{closePop();const v=+b.dataset.v;soundEdit(P.i,MK_LABEL+' Speicherwelle',()=>setv(d,v,false));P.lastKnob=d;renderSoon();lcdOf(d);dispShow(fmtv(d,get(d))[0]);},'button[data-v]');"
    "onTap(p,()=>{closePop();mkRecOpen();},'button[data-rec]');")
rep("function wvStep(n){\nif(WV.built.has(n))return true;\nconst oc=MKTAB.isOct(n),ns=oc?8:1;\nlet P=WV.part.get(n);if(!P){P={d:new Float32Array(MKTAB.SET*ns),j:0,B:null,R:[]};WV.part.set(n,P);}\nif(!P.B)P.B=MKTAB.builder(oc?{n,oct:P.j}:{n});",
    "function wvStep(n){\nif(WV.built.has(n))return true;\nlet P=WV.part.get(n);if(!P){const ow=MKOWN.own(n),o_=ow?true:MKTAB.isOct(n);P={d:new Float32Array(MKTAB.SET*(o_?8:1)),j:0,B:null,R:[],ow,oc:o_};WV.part.set(n,P);}\nconst oc=P.oc,ns=oc?8:1;\nif(!P.B)P.B=P.ow?P.ow.builder(P.j):MKTAB.builder(oc?{n,oct:P.j}:{n});")
rep("WV.part.delete(n);WV.built.set(n,{n,r:MKTAB.r(n),o:oc?1:0,d:P.d.buffer,L:MKTAB.NL,R:P.R,e:oc?MKTAB.envMsg(n):null});return true;",
    "WV.part.delete(n);WV.built.set(n,{n,r:P.ow?P.ow.r:MKTAB.r(n),o:oc?1:0,d:P.d.buffer,L:MKTAB.NL,R:P.R,e:P.ow?null:oc?MKTAB.envMsg(n):null});return true;")
rep("if(!WV.built.has(n)&&!MKTAB.isOct(n)){try{tickAhead(.3);}catch(e){}while(!wvStep(n));}",
    "if(!WV.built.has(n)&&!MKTAB.isOct(n)&&!MKOWN.has(n)){try{tickAhead(.3);}catch(e){}while(!wvStep(n));}")
rep("for(let k=1;k<=64;k++)if(!MKTAB.isOct(k)&&!WV.built.has(k))WV.q.push(k);wvKick();",
    "for(let k=1;k<=64;k++)if(!MKTAB.isOct(k)&&!MKOWN.has(k)&&!WV.built.has(k))WV.q.push(k);wvKick();")
rep("all(){for(let k=1;k<=64;k++)if(!WV.built.has(k)&&!WV.q.includes(k))WV.q.push(k);wvKick();},",
    "all(){for(let k=1;k<=64;k++)if(!MKOWN.has(k)&&!WV.built.has(k)&&!WV.q.includes(k))WV.q.push(k);wvKick();},")
# Step-Arp: laufender Schritt (≤ 30 Hz), Pause blinkt 1 Hz
rep("setLed('arp.led',led?'on':'');if(OG.ui)oTempo(led);", "setLed('arp.led',led?'on':'');if(OG.ui)oTempo(led);arpRun(tA);")
rep("if(sm){st=k>a.last?'':(a.steps>>(k-1))&1?'on':'amb';}", "if(sm){st=k>a.last?'':((a.steps>>(k-1))&1?'on':'amb bl1')+(P.arun===k?' run':'');}")
rep("lcdShow('ARP · SCHRITT '+n,on?'Pause (LED aus)':'spielt (LED an)');", "lcdShow('ARP · SCHRITT '+n,on?'Pause (LED blinkt)':'spielt (LED an)');")
rep("\n`;\nfunction ensureCss(){if(document.getElementById('mk-css'))return;", "\n" + CSS + "\n`;\nfunction ensureCss(){if(document.getElementById('mk-css'))return;")
# ---- neuer Block sq-mkrec-src (bei Bedarf geladen) ----
rep('<script type="text/plain" id="sq-bm-src">',
    '<script type="text/plain" id="sq-mkrec-src">\n' + REC + '\n</script>\n<script type="text/plain" id="sq-bm-src">')
# ---- Hauptskript ----
rep("function mkLoaded(){return MKL.loaded&&typeof MKUI!=='undefined';}",
    "function mkLoaded(){return MKL.loaded&&typeof MKUI!=='undefined';}\n"
    "const MKRL={loaded:false,ms:0,err:null};\n"
    "function mkRecLoad(){if(typeof MKREC!=='undefined')return MKREC;if(!mkLoad())return null;const t0=performance.now(),src=document.getElementById('sq-mkrec-src');"
    "try{if(!src)throw new Error('sq-mkrec-src fehlt');const sc=document.createElement('script');sc.textContent=src.textContent;document.head.appendChild(sc);sc.remove();if(typeof MKREC==='undefined')throw new Error('MKREC nicht geladen');MKRL.loaded=true;}"
    "catch(e){MKRL.err=String(e&&e.message||e);logErr(e);}MKRL.ms=performance.now()-t0;return typeof MKREC!=='undefined'?MKREC:null;}\n"
    "function mkRecOpen(o){const M=mkRecLoad();if(!M){toast('Wellen-Seite konnte nicht geladen werden');return false;}return M.open(o);}\n"
    "function mkRecInfo(){return typeof MKREC!=='undefined'?Object.assign(MKREC.info(),{loaded:true,blockMs:+MKRL.ms.toFixed(2)}):{loaded:false,err:MKRL.err,own:typeof MKOWN!=='undefined'?MKOWN.info():null};}")
rep("waves:'platzhalter',err:MKL.err,fxBytes:fxB};}",
    "waves:typeof MKOWN!=='undefined'&&MKOWN.n()?(MKOWN.n()>=64?'eigene':'gemischt'):'platzhalter',own:typeof MKOWN!=='undefined'?MKOWN.n():0,err:MKL.err,fxBytes:fxB};}")
rep("const bPanic=btn('Alle Töne aus');on(bPanic,'click',()=>{panic();toast('Alle Töne aus');});\nrow(s5,null,bPanic);",
    "const bPanic=btn('Alle Töne aus');on(bPanic,'click',()=>{panic();toast('Alle Töne aus');});\nrow(s5,null,bPanic);\n"
    "const bMkw=btn('Eigene Speicherwellen ▸');bMkw.classList.add('mmkw');on(bMkw,'click',()=>{closeMenu();mkRecOpen();});row(s5,null,bMkw).appendChild(el('span','small','für '+MK_LABEL+': Wellen deines Geräts aufnehmen oder als Dateien laden – bleibt nur auf diesem Gerät'));")
rep("mkRender:(sound,ev,o)=>mkRender(sound,ev,o),mkScope:t=>mkScopeOf(t),mkInfo:()=>mkInfo(),",
    "mkRender:(sound,ev,o)=>mkRender(sound,ev,o),mkScope:t=>mkScopeOf(t),mkInfo:()=>mkInfo(),mkRecInfo:()=>mkRecInfo(),mkRec:()=>(mkRecLoad()?MKREC.api:null),")
# Offline-Render (Test-API): eigene Wellen sind 8 Oktav-Saetze gross – etwas laenger warten, bis das Worklet sie hat (ohne eigene Wellen unveraendert 20 ms)
rep("E.flush();\nawait new Promise(r=>setTimeout(r,20));\nconst b=await oc.startRendering();",
    "E.flush();\nawait new Promise(r=>setTimeout(r,typeof MKOWN!=='undefined'&&MKOWN.n()?120:20));\nconst b=await oc.startRendering();")
rep("const VERSION = '4.98.0';", "const VERSION = '4.99.0';")
open(dst, 'wb').write(s.encode('utf-8'))
print('geschrieben', dst, len(s.encode('utf-8')), hashlib.md5(s.encode('utf-8')).hexdigest())
