#!/usr/bin/env python3
# Synquenzer 4.99.0: MS 2000 Rest-Bedienung (Step-Arp-LEDs, TIMBRE beide/Solo auf der Platte) und eigene Speicherwellen (MK10 Abschnitt 1).
# Eingang 4.98.0 (md5 2260b8b9f43f4649852bf557344c91be), Ausgang 4.99.0.
import sys, hashlib, os
D = os.path.dirname(os.path.abspath(__file__))
src, dst = sys.argv[1], sys.argv[2]
b = open(src, 'rb').read()
md5 = hashlib.md5(b).hexdigest()
if md5 != '2260b8b9f43f4649852bf557344c91be':
    sys.exit('Eingang ist nicht 4.98.0: ' + md5)
s = b.decode('utf-8')
EW = open(os.path.join(D, 'ew.js'), encoding='utf-8').read()
REC = open(os.path.join(D, 'rec.js'), encoding='utf-8').read()
CSS = open(os.path.join(D, 'ew.css'), encoding='utf-8').read()
assert '`' not in CSS and '${' not in CSS
for t in (EW, REC):
    assert '</script' not in t.lower()
assert '`' not in EW

def rep(a, b_, cnt=1):
    global s
    n = s.count(a)
    if n != cnt:
        sys.exit('Anker %dx statt %dx: %r' % (n, cnt, a[:100]))
    s = s.replace(a, b_)

# ---------- A  MKTAB: eigene Wellen als Oktav-Tabellen ----------
rep("let D=null;\nfunction b64(s){", "let D=null,OW=null;const own=n=>(OW&&OW[n])||null;\nfunction b64(s){")
rep("if(!isOct(n)||oct==null)return[0,10];\nconst r=data()[n].r,", "if(!(isOct(n)||own(n))||oct==null)return[0,10];\nconst r=own(n)?own(n).r:data()[n].r,")
rep("const n=spec.n|0,oct=isOct(n)&&spec.oct!=null?spec.oct:null,f=isOct(n)?(spec.f||(oct!=null?OCTF[oct]:HZ)):0;",
    "const n=spec.n|0,ow=own(n),oct=(isOct(n)||ow)&&spec.oct!=null?spec.oct:null,f=ow?OCTF[oct!=null?oct:3]:isOct(n)?(spec.f||(oct!=null?OCTF[oct]:HZ)):0;")
rep("if(L<0){H=harm(n,f);L=lo;return false;}", "if(L<0){H=ow?{A:ow.a[oct!=null?oct:3],P:ow.p}:harm(n,f);if(ow)g=1;L=lo;return false;}")
rep("if(!isOct(n))return{n,r:data()[n]?data()[n].r:1,o:0,d:mkTables({n})[0].buffer,R:[[0,10]]};",
    "if(!isOct(n)&&!own(n))return{n,r:data()[n]?data()[n].r:1,o:0,d:mkTables({n})[0].buffer,R:[[0,10]]};")
rep("return{n,r:data()[n].r,o:1,d:d.buffer,R,e:envMsg(n)};", "return{n,r:own(n)?own(n).r:data()[n].r,o:1,d:d.buffer,R,e:own(n)?null:envMsg(n)};")
rep("isOct,env,envA,envMsg,r:n=>(data()[n]?data()[n].r:1),",
    "isOct,env,envA,envMsg,own,setOwn:m=>{OW=m||null;},r:n=>(own(n)?own(n).r:data()[n]?data()[n].r:1),")
# Wellen-Bau und Versand
rep("const oc=MKTAB.isOct(n),ns=oc?8:1;", "const ow=MKTAB.own(n),oc=MKTAB.isOct(n)||!!ow,ns=oc?8:1;")
rep("WV.part.delete(n);WV.built.set(n,{n,r:MKTAB.r(n),o:oc?1:0,d:P.d.buffer,L:MKTAB.NL,R:P.R,e:oc?MKTAB.envMsg(n):null});return true;",
    "WV.part.delete(n);WV.built.set(n,{n,r:MKTAB.r(n),o:oc?1:0,d:P.d.buffer,L:MKTAB.NL,R:P.R,e:oc&&!ow?MKTAB.envMsg(n):null});return true;")
rep("function wvSlice(){\nWV.run=false;try{tickAhead(.3);}catch(e){}", "function wvSlice(){\nWV.run=false;if(EW.pend)return;try{tickAhead(.3);}catch(e){}")
rep("if(!WV.built.has(n)&&!MKTAB.isOct(n)){try{tickAhead(.3);}catch(e){}while(!wvStep(n));}",
    "if(!WV.built.has(n)&&!MKTAB.isOct(n)&&!MKTAB.own(n)&&!EW.pend){try{tickAhead(.3);}catch(e){}while(!wvStep(n));}")
rep("for(let k=1;k<=64;k++)if(!MKTAB.isOct(k)&&!WV.built.has(k))WV.q.push(k);wvKick();}",
    "for(let k=1;k<=64;k++)if(!MKTAB.isOct(k)&&!MKTAB.own(k)&&!WV.built.has(k))WV.q.push(k);wvKick();}")
rep("const wvM=n=>(n===60?' ≈':'');", "const wvM=n=>(n===60&&!MKTAB.own(n)?' ≈':'');")
rep("return[z3(n),wvName(n)+wvM(n)+' · nachgezeichnet'];", "return[z3(n),wvName(n)+wvM(n)+(MKTAB.own(n)?' · eigene Aufnahme':' · nachgezeichnet')];")

# ---------- B  TIMBRE beide/Solo auf der Platte ----------
rep("function setv(d,v,live){\nconst i=P.i,s_=snd();if(!d||!d.p||!s_)return;", "function setv0(d,v,live){\nconst i=P.i,s_=snd();if(!d||!d.p||!s_)return;")
rep("if(!(m===1||m===2))P.tim=1;if((was===3)!==(m===3))", "if(!(m===1||m===2)){P.tim=1;OG.sync=false;oSoloOff();}if((was===3)!==(m===3))")
rep("case'tim':if(voc())break;if(!dualOn()){P.tim=1;lcdShow('TIMBRE SELECT','T2 gibt es bei DUAL oder SPLIT (01 COMMON → MODUS)');break;}\nP.tim=P.tim===1?2:1;P.lastKnob=null;haptic('tick');lcdShow('TIMBRE SELECT','die Regler bearbeiten Timbre '+P.tim);break;",
    "case'tim':timTap();break;")
rep("setLed('tim.led.0',!vc&&ti()===0?'on':'');setLed('tim.led.1',!vc&&ti()===1?'on':'');", "setLed('tim.led.0',timLed(0));setLed('tim.led.1',timLed(1));")
rep("const st=id==='tim'?(!voc()&&ti()===0?'on':''):src?src._s||'':'';", "const st=id==='tim'?timLed(0):src?src._s||'':'';")
rep("const t2=S_.keys.tim&&S_.keys.tim.querySelector('.l2');if(t2){const st=!voc()&&ti()===1?'on':'';",
    "const t2=S_.keys.tim&&S_.keys.tim.querySelector('.l2');if(t2){const st=timLed(1);")
rep("b.dataset.k=id;row.appendChild(b);S_.keys[id]=b;onTap(b,()=>press(id));return b;};",
    "b.dataset.k=id;row.appendChild(b);S_.keys[id]=b;onTap(b,()=>{if(id==='tim'&&timLpStop())return;press(id);});\nif(id==='tim'){b.addEventListener('pointerdown',ev=>{if(ev.button>0)return;timLpStart();});b.addEventListener('pointercancel',()=>timLpStop());b.addEventListener('pointerup',()=>{clearTimeout(TLP.t);TLP.t=0;});}return b;};")
# lange Druecken auf der Platte
rep("else if(st.kind==='key'){const b=keyNode(e.id);if(b)b.classList.add('dn');if(e.id==='edit')P.editHeld++;}",
    "else if(st.kind==='key'){const b=keyNode(e.id);if(b)b.classList.add('dn');if(e.id==='edit')P.editHeld++;if(e.id==='tim')timLpStart();}")
rep("st.moved=true;if(st.kind==='key'){const b=keyNode(st.e.id);if(b)b.classList.remove('dn');}",
    "st.moved=true;if(st.kind==='key'){const b=keyNode(st.e.id);if(b)b.classList.remove('dn');if(st.e.id==='tim')timLpStop();}")
rep("if(st.kind==='key'){const b=keyNode(st.e.id);if(b)b.classList.remove('dn');if(st.e.id==='edit')P.editHeld=Math.max(0,P.editHeld-1);if(!cancel&&!st.moved)press(st.e.id);return;}",
    "if(st.kind==='key'){const b=keyNode(st.e.id);if(b)b.classList.remove('dn');if(st.e.id==='edit')P.editHeld=Math.max(0,P.editHeld-1);const lp=st.e.id==='tim'&&timLpStop();if(!cancel&&!st.moved&&!lp)press(st.e.id);return;}")
# LCD-Kennung T2 / T1+2
rep("let left=sq||(md+(dualOn()&&P.tim===2?' T2':'')),t='♩='+S.bpm;", "let left=sq||(md+tsTag()),t='♩='+S.bpm;")
rep("const sh={EINZELN:'EINZ.',VOCODER:'VOC.'},t2=dualOn()&&P.tim===2?' T2':'';", "const sh={EINZELN:'EINZ.',VOCODER:'VOC.'},t2=tsTag();")
rep("(eb&&pg[0]==='10'?'EG 3':pg[1])+(P.mode==='edit'&&dualOn()&&P.tim===2?' T2':'');", "(eb&&pg[0]==='10'?'EG 3':pg[1])+(P.mode==='edit'?tsTag():'');")
# Wechsel von Klang/Modus beendet beide und Solo
rep("const okey=s_.origin+'|'+s_.name;if(P.origKey&&P.origKey!==okey){P.mode='spiel';P.tim=1;}\nif(!dualOn())P.tim=1;",
    "const okey=s_.origin+'|'+s_.name;if(P.origKey&&P.origKey!==okey){P.mode='spiel';P.tim=1;OG.sync=false;oSoloOff();}\nif(!dualOn()){P.tim=1;OG.sync=false;}")
rep("pg.classList.add('mkpg');pg.innerHTML='';OG.ui=null;if(P.tab!=='orig')oSoloOff();", "pg.classList.add('mkpg');pg.innerHTML='';OG.ui=null;")
# ORIGINAL: gleiches Delta ueber setv, Mehrfach-Regler wie bisher
rep("if(OG.sync&&dualOn()&&oTim(d)){const t0=P.tim;P.tim=2;try{oSetT(d,v,live,G);}finally{P.tim=t0;}}",
    "if(OG.sync&&dualOn()&&d.multi&&oTim(d)){const t0=P.tim;P.tim=2;try{oSetT(d,v,live,G);}finally{P.tim=t0;}}")
rep("lcdShow('TIMBRE',OG.sync?'beide: jeder Regler stellt T1 und T2 gleich (Anzeige zeigt T1)':'die Regler bearbeiten Timbre '+P.tim);",
    "lcdShow('TIMBRE',OG.sync?'beide: ein Zug verschiebt T1 und T2 um denselben Betrag (Anzeige zeigt T1)':'die Regler bearbeiten Timbre '+P.tim);")
# Mehrfinger-Undo: auch das T2-Blatt zuruecksetzen
rep("const last=ks[ks.length-1];if(a&&b&&typeof a==='object'&&typeof b==='object'&&last in a)b[last]=a[last];}catch(_){}",
    "const last=ks[ks.length-1];if(a&&b&&typeof a==='object'&&typeof b==='object'&&last in a)b[last]=a[last];\nif(OG.sync&&/^t\\.0\\./.test(g.path)){let a2=sb,b2=sc;const k2=gestLeaf('t.1.'+g.path.slice(4));for(let k=0;k<k2.length-1&&a2&&b2;k++){a2=a2[k2[k]];b2=b2[k2[k]];}const l2=k2[k2.length-1];if(a2&&b2&&typeof a2==='object'&&typeof b2==='object'&&l2 in a2)b2[l2]=a2[l2];}}catch(_){}")

# ---------- C  Step-Arp: LÄNGE und Schritt-Tasten ----------
rep("['25','ARPEGGIO',15,['arpOn','arpLat','arpTyp','arpOct','arpGate','arpTgt','arpKs','arpRes','arpSw']],",
    "['25','ARPEGGIO',15,['arpOn','arpLat','arpTyp','arpOct','arpGate','arpTgt','arpKs','arpRes','arpSw','arpLen']],")
rep("['19','ARPEGGIO',15,['arpOn','arpLat','arpTyp','arpOct','arpGate','arpTgt','arpKs','arpRes','arpSw']],",
    "['19','ARPEGGIO',15,['arpOn','arpLat','arpTyp','arpOct','arpGate','arpTgt','arpKs','arpRes','arpSw','arpLen']],")
rep("return[L_.atgt[1][k],L_.atgt[0][k]+(dualOn()?(k?' · das andere Timbre hält den Akkord':''):' · wirkt bei SCHICHT bzw. SPLIT')];}}),\n});",
    "return[L_.atgt[1][k],L_.atgt[0][k]+(dualOn()?(k?' · das andere Timbre hält den Akkord':''):' · wirkt bei SCHICHT bzw. SPLIT')];}}),\n"
    "arpLen:K('LÄNGE','arp.last',{stp:1,f:v=>{const n=clamp(Math.round(v),1,8);return[String(n),n+(n===1?' Schritt':' Schritte')+' · Tasten 1–8 auf dieser Seite = Schritte an/aus'];}}),\n});")
rep("function stepKey(n){\nif(P.mode==='spiel'){mkPanelProg('select',n);return;}",
    "function stepKey(n){\nif(P.mode==='spiel'){mkPanelProg('select',n);return;}\nif(n<=8&&arpPg()){arpStepKey(n);return;}")
rep("const pg=curPage();lcdShow('EDIT · '+pg[0]+' '+pg[1],curItems().map(x=>{const d=itemDef(x);return d?lcdNm(d):'';}).join(' · '));",
    "const pg=curPage();lcdShow('EDIT · '+pg[0]+' '+pg[1],pg[1]==='ARPEGGIO'?'Tasten 1–8 = Schritte an/aus (an │ blinkt = Pause │ dunkel = hinter LÄNGE) · Tasten 9–16 = Seiten':curItems().map(x=>{const d=itemDef(x);return d?lcdNm(d):'';}).join(' · '));")
rep("const lit=P.run?0:litOf();for(let k=1;k<=16;k++)setLed('s'+k,P.run?(P.run===k?'on run':''):stepBase(k,lit));\nfor(const id of['o2.wave'",
    "stepLeds();\nfor(const id of['o2.wave'")
rep("if(k!==P.run){P.run=k;P.runN=(P.runN||0)+1;const lit=k?0:litOf();if(PL.ui)for(let j=1;j<=16;j++)setLed('s'+j,k?(k===j?'on run':''):stepBase(j,lit));spielPaint();}\nma1Frame();",
    "if(k!==P.run){P.run=k;P.runN=(P.runN||0)+1;stepLeds();spielPaint();}\narpFrame(tA);\nma1Frame();")
# ORIGINAL: Pause blinkt, dunkel hinter LÄNGE, laufender Schritt hell
rep("if(sm){st=k>a.last?'':(a.steps>>(k-1))&1?'on':'amb';}", "if(sm){st=arpLedSt(k);}")
rep("lcdShow('ARP · SCHRITT '+n,on?'Pause (LED aus)':'spielt (LED an)');oDispTxt", "lcdShow('ARP · SCHRITT '+n,on?'Pause (LED blinkt)':'spielt (LED an)');oDispTxt")
# Test-API der Platte: laufender Arp-Schritt
rep("lauf:P.run||undefined,runN:P.runN||0,", "lauf:P.run||undefined,runN:P.runN||0,arpLauf:P.arpRun>=0?P.arpRun+1:undefined,arpLaufN:P.arpRunN||0,sync:OG.sync&&dualOn()||undefined,solo:OG.solo||undefined,")

# ---------- D  Code, CSS, Export ----------
rep("window.MKUI={k1:{jump:k1JumpPath},", EW + "\ntry{ewBoot();}catch(e){}\nwindow.MKUI={ew:{info:ewInfo,load:ewLoad,boot:ewBoot,setOn:ewSetOn,put:ewPut,del:ewDel,all:ewAll,compose:ewCompose,H:ewH,active:ewActive,EW},timTap,timSolo,stepLeds,arpRun,k1:{jump:k1JumpPath},")
rep(".pop.mkomx .orw .wd{display:inline-block;width:7px;height:7px;border-radius:50%;background:#ffb36b;vertical-align:middle}\n`;",
    ".pop.mkomx .orw .wd{display:inline-block;width:7px;height:7px;border-radius:50%;background:#ffb36b;vertical-align:middle}\n" + CSS + "`;")

# ---------- E  Hauptskript ----------
rep("waves:'platzhalter',err:MKL.err,fxBytes:fxB};}", "waves:mkLoaded()&&MKUI.ew&&MKUI.ew.active()?'lokal':'platzhalter',err:MKL.err,fxBytes:fxB};}\n"
    "const MKRL={loaded:false,ms:0,err:null};\n"
    "function mkRecLoad(){if(typeof MKREC!=='undefined')return MKREC;const M=mkLoad();if(!M)return null;const t0=performance.now(),el=document.getElementById('sq-mkrec-src');"
    "try{if(!el)throw new Error('sq-mkrec-src fehlt');const sc=document.createElement('script');sc.textContent=el.textContent;document.head.appendChild(sc);sc.remove();if(typeof MKREC==='undefined')throw new Error('MKREC nicht geladen');MKRL.loaded=true;}"
    "catch(e){MKRL.err=String(e&&e.message||e);logErr(e);}MKRL.ms=performance.now()-t0;return typeof MKREC!=='undefined'?MKREC:null;}\n"
    "function mkRecOpen(){const M=mkRecLoad();if(!M){toast('Wellen-Seite konnte nicht geladen werden');return false;}return M.open();}")
rep("row(s5,null,bPanic);", "row(s5,null,bPanic);\n{const bW=btn('Wellen aufnehmen');bW.classList.add('mkwrec');on(bW,'click',()=>{closeMenu();mkRecOpen();});row(s5,null,bW).appendChild(el('span','small',MK_LABEL+': eigene Speicherwellen vom Gerät aufnehmen – sie bleiben auf diesem Gerät'));}")
rep("mkInfo:()=>mkInfo(),", "mkInfo:()=>mkInfo(),mkRecInfo:()=>(typeof MKREC!=='undefined'?MKREC.info():null),mkRecOpen:()=>mkRecOpen(),")
rep("const VERSION = '4.98.0';", "const VERSION = '4.99.0';")
rep("SHIFT + TIMBRE = Solo. Hochkant mit wenig Platz: LINKS │ RECHTS.',\n",
    "SHIFT + TIMBRE = Solo. Hochkant mit wenig Platz: LINKS │ RECHTS.',\n"
    "MK_LABEL+' · TIMBRE auf der Platte: Tipp T1 → T2 → beide (ein Zug verschiebt beide um denselben Betrag) → T1; lang drücken = Solo (LED blinkt), Tipp = Solo aus. Seite 25 ARPEGGIO: LÄNGE ist der letzte Schritt, die Tasten 1–8 schalten Schritte (an │ blinkt = Pause │ dunkel = hinter LÄNGE), der laufende Schritt leuchtet hell.',\n"
    "MK_LABEL+' · WELLEN AUFNEHMEN (Menü → Klang): die 64 Speicherwellen deines Geräts Schritt für Schritt aufnehmen (oder als WAV/AIFF-Dateien laden). Die App rechnet daraus die Wellen; sie klingen sofort, aber nur auf diesem Gerät. „Platzhalter“ schaltet zurück, „Wellen an den Bau geben“ teilt nur die gerechneten Wellen, keine Aufnahme.',\n")
# Block sq-mkrec-src (nur bei Bedarf geladen)
rep('<script type="text/plain" id="sq-bm-src">', '<script type="text/plain" id="sq-mkrec-src">\n' + REC + '\n</script>\n<script type="text/plain" id="sq-bm-src">')
open(dst, 'wb').write(s.encode('utf-8'))
print('geschrieben', dst, len(s.encode('utf-8')), hashlib.md5(s.encode('utf-8')).hexdigest())
