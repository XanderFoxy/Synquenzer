# Bedienfeld-Teil von MK12/MK13 (Block sq-mk-src, Kopf, Hilfe, Leistungs-Probe); wird von apply_main.py ausgefuehrt

# --- Listen
rep("o1w:[['Säge','Puls','Dreieck','Sinus×','Stimmwelle','Speicherwelle','Rauschen','Eingang'],['SAG','PUL','trI','SIn','StI','SPE','rAU','InP']],",
    "o1w:[['Säge','Puls','Dreieck','Sinus×','Stimmwelle','Speicherwelle','Rauschen','Eingang','Formant'],['SAG','PUL','trI','SIn','StI','SPE','rAU','InP','FOr']],")
rep("egs:[['EG 1'],['EG1']],", "egs:[['EG 1','EG 3'],['EG1','EG3']],")
rep("psrc:[['EG 1','EG 2','LFO 1','LFO 2','ANSCHLAG','KEYTRACK','BEND','MOD-RAD'],['EG1','EG2','LF1','LF2','UEL','trc','bnd','nod']],",
    "psrc:[['EG 1','EG 2','LFO 1','LFO 2','ANSCHLAG','KEYTRACK','BEND','MOD-RAD','EG 3'],['EG1','EG2','LF1','LF2','UEL','trc','bnd','nod','EG3']],\n"
    "vsrc:[['EG 1','EG 2','LFO 1','LFO 2','ANSCHLAG','KEYTRACK','BEND','MOD-RAD'],['EG1','EG2','LF1','LF2','UEL','trc','bnd','nod']],")
rep("vmsrc:K('QUELLE','voc.msrc',{L:'psrc'})", "vmsrc:K('QUELLE','voc.msrc',{L:'vsrc'})")
rep("'FILTER 2 CUTOFF','FILTER 2 RESONANZ','FILTER 2 HK-INT','FILTER 2 KEYTRACK','DRIVE','F-BALANCE'],",
    "'FILTER 2 CUTOFF','FILTER 2 RESONANZ','FILTER 2 HK-INT','FILTER 2 KEYTRACK','DRIVE','F-BALANCE','HK 3 ATTACK','HK 3 DECAY','HK 3 SUSTAIN','HK 3 RELEASE'],")
rep("'L1F','L2F','P1I','P2I','P3I','P4I','C2t','r2S','E2I','t2c','drU','FbL']],", "'L1F','L2F','P1I','P2I','P3I','P4I','C2t','r2S','E2I','t2c','drU','FbL','3-A','3-d','3-S','3-r']],")
rep("'F2-CUT','F2-RESO','F2-HKI','F2-KTR','DRIVE','F-BAL']],", "'F2-CUT','F2-RESO','F2-HKI','F2-KTR','DRIVE','F-BAL','3-ATT.','3-DEC.','3-SUS.','3-REL.']],")
rep("const O1C=[['FORM','WFM'],['BREITE','PWM'],['FORM','WFM'],['X-MOD','X-LFO'],['FORM','WFM'],['–','WELLE'],['CUTOFF','RESO.'],['BALANCE','BAL-LFO']];",
    "const O1C=[['FORM','WFM'],['BREITE','PWM'],['FORM','WFM'],['X-MOD','X-LFO'],['FORM','WFM'],['–','WELLE'],['CUTOFF','RESO.'],['BALANCE','BAL-LFO'],['VOKAL','V-LFO']];")
rep("O1C[clamp(ct().o1.w,0,7)]", "O1C[clamp(Math.round(evp('o1.w')),0,8)]")
rep("d.p==='t.0.o1.w'&&k===5?'<small>64 nachgezeichnete Wellen</small>':",
    "d.p==='t.0.o1.w'&&k===5?'<small>64 nachgezeichnete Wellen</small>':d.p==='t.0.o1.w'&&k===8?'<small>Vokale a–e–i–o–u, STEUER 1 formt den Mund</small>':")

# --- STIMMEN-ZAHL (MK13): oberste Ebene des Sounds, kein 't.0.'
rep("const K=(l,p,o)=>Object.assign({l,p:p&&!/^(mode|mode4|tv|split|mw|bpm|vol|scale|skey|kbOct|jump|trim[12]|in\\.e[12]|seqstep)$/.test(p)",
    "const K=(l,p,o)=>Object.assign({l,p:p&&!/^(mode|mode4|tv|split|vmax|mw|bpm|vol|scale|skey|kbOct|jump|trim[12]|in\\.e[12]|seqstep)$/.test(p)")
rep("switch(d.p){case'mw':case'vol':case'trim1':case'trim2':return[0,127];case'bpm':return[40,240];case'kbOct':return[-3,3];}",
    "switch(d.p){case'mw':case'vol':case'trim1':case'trim2':return[0,127];case'bpm':return[40,240];case'kbOct':return[-3,3];case'vmax':return[4,8];}")
rep("case'jump':P.jump=Math.round(v)?1:0;return;",
    "case'jump':P.jump=Math.round(v)?1:0;return;\ncase't.0.f2.egs':{const c=get(d);mkSetP(i,tp(d.p),v<c-.25?1:v>c+.25?3:c,live);return;}\ncase'vmax':{const n=v>=6?8:4;if(n!==(get(d)>=6?8:4)){mkSetP(i,'vmax',n,false);try{mkVbPaint(i);}catch(e){}}return;}")
rep("if(d.p==='arp.range')return String(Math.round(v));", "if(d.p==='arp.range')return String(Math.round(v));\nif(d.p==='vmax')return v>=6?'8St':'4St';\nif(d.p==='t.0.f2.egs')return v>=2?'EG3':'EG1';")

# --- Regler: EG 3, F2-HK, STEUER 1 als Vokal, STIMMEN-ZAHL, Teilung je nach Stimmenzahl
rep("f2V:K('F2-ANSCHL.','f2.vel',{f:v=>[z3(v),ft(v/63*24,1)+' HT']}),f2H:K('F2-HK','f2.egs',{L:'egs'})});",
    "f2V:K('F2-ANSCHL.','f2.vel',{f:v=>[z3(v),ft(v/63*24,1)+' HT']}),f2H:K('F2-HK','f2.egs',{f:v=>{const k=v>=2?1:0;return[L_.egs[1][k],L_.egs[0][k]+(k?' · Hüllkurve 3 (Seite 10 ab 10F)':' · Filter-Hüllkurve')];}})});\n"
    "KN.f2E.f=v=>[z3(v),ft(W().egHt(v),1)+' HT ('+(evp('f2.egs')>=2?'EG 3':'EG 1')+')'];\n"
    "const VOWN='aeiou',vowTxt=v=>{const x=4*clamp(v,0,127)/127,j=Math.min(3,Math.floor(x)),u=x-j;return'VOKAL '+(u<.08?VOWN[j]:u>.92?VOWN[j+1]:VOWN[j]+'→'+VOWN[j+1]);};\n"
    "KN.c1.f=v=>Math.round(evp('o1.w'))===8?[z3(v),vowTxt(v)]:[z3(v),String(Math.round(v))];\n"
    "Object.assign(KN,{e3a:K('ATTACK','e3.a',{f:v=>fTime('a',v)}),e3d:K('DECAY','e3.d',{f:v=>fTime('d',v)}),e3s:K('SUSTAIN','e3.s',{f:v=>[z3(v),Math.round(v/127*100)+' %']}),\n"
    "e3r:K('RELEASE','e3.r',{f:v=>fTime('r',v)}),e3x:K('NEUSTART','e3.rst',{L:'onoff'}),\n"
    "vmx:K('STIMMEN-ZAHL','vmax',{step:4,f:v=>{const n=v>=6?8:4,lim=n===8&&typeof mkVbTxt==='function'?mkVbTxt(P.i):null;return[String(n),n===8?(lim&&lim[2]?'8 · '+lim[1]:'8 Stimmen je Spur'+(dualOn()?' · Teilung '+L_.tv[0][mk().tv]:'')):'4 Stimmen (wie das Original)'];}})});\n"
    "{const TV4=L_.tv,TV8=[['2+6','4+4','6+2'],['2-6','4-4','6-2']];Object.defineProperty(L_,'tv',{configurable:true,enumerable:true,get:()=>{try{return mk().vmax===8?TV8:TV4;}catch(e){return TV4;}}});}")

# --- Seiten: 03 VOICE Ebene 2 = STIMMEN-ZAHL (Synth und Vocoder), 10 EG 1 Ebene 2 = HK 3
rep("['03','VOICE',2,['asg','prio','trig','udet']]", "['03','VOICE',2,['asg','prio','trig','udet','vmx']]", 2)
rep("['10','EG 1',8,['e1a','e1d','e1s','e1r','e1x']],['11','EG 2',0,['e2a','e2d','e2s','e2r','e2x']],\n['12','LFO 1',9,['l1w','l1k','l1s','l1f*']],['13','LFO 2',0,['l2w','l2k','l2s','l2f*']],\n['14','PATCH 1'",
    "['10','EG 1',8,['e1a','e1d','e1s','e1r','e1x','e3a','e3d','e3s','e3r','e3x']],['11','EG 2',0,['e2a','e2d','e2s','e2r','e2x']],\n['12','LFO 1',9,['l1w','l1k','l1s','l1f*']],['13','LFO 2',0,['l2w','l2k','l2s','l2f*']],\n['14','PATCH 1'")
rep("function ebOf(pg,j){if(!pg||P.mode!=='edit'||voc())return'';",
    "function ebOf(pg,j){if(!pg||P.mode!=='edit')return'';if(pg[0]==='03'&&pg[1]==='VOICE')return j>=4?'EB2':'';if(voc())return'';if(pg[0]==='10'&&pg[1]==='EG 1')return j>=5?'EB2':'';")
rep("const eb=ebOf(pg,P.cur);let l1s=pg[0]+(L.length>1?letter:'')+' '+(eb?eb+' ':'')+pg[1]+",
    "const eb=ebOf(pg,P.cur);let l1s=pg[0]+(L.length>1?letter:'')+' '+(eb?eb+' ':'')+(eb&&pg[0]==='10'?'EG 3':pg[1])+")

# --- Anzeige-Zeilen und erste Hinweise
rep("else if(d.p==='t.0.f2.egs')extra='Hüllkurve 3 kommt mit einem späteren Paket';",
    "else if(d.p==='t.0.f2.egs'&&evp('f2.egs')>=2&&!Math.round(evp('f2.eg')))extra='wirkt mit F2-HK-INT (08J)';\n"
    "else if(/^t\\.0\\.e3\\./.test(d.p)&&!e3Used())extra='wirkt, sobald ein PATCH die Quelle EG 3 hat oder F2-HK = EG 3';\n"
    "else if(d.p==='t.0.o1.c2'&&Math.round(evp('o1.w'))===8)extra='LFO 1 bewegt den Vokal';\n"
    "else if(d.p==='vmax'&&mk().vmax===8&&dualOn())extra='Teilung 01 COMMON → STIMMEN: '+L_.tv[0][mk().tv];")
rep("if(d.wv||d.p==='t.0.o1.w'&&ct().o1.w===5)hint('wave',",
    "if(/^t\\.0\\.e3\\./.test(d.p)||d.p==='t.0.f2.egs')hint('hk3','HK 3','dritte Hüllkurve (10F–10J): Quelle EG 3 im PATCH (Seiten 14–17) oder F2-HK = EG 3 (08M)');\n"
    "if((d.p==='t.0.o1.w'||d.p==='t.0.o1.c1')&&Math.round(evp('o1.w'))===8)hint('fmt','FORMANT','Vokal-Oszillator: STEUER 1 = Mundform a → e → i → o → u, STEUER 2 = LFO 1 bewegt den Vokal');\n"
    "if(d.p==='vmax')hint('v8','STIMMEN-ZAHL','4 wie das Original oder 8 je Spur · bei viel Rechenlast spielen neue Noten wieder mit 4');\n"
    "if(d.wv||d.p==='t.0.o1.w'&&ct().o1.w===5)hint('wave',")
rep("function hint(k,a,b){if(P.hint[k])return;P.hint[k]=1;lcdShow(a,b);}",
    "function hint(k,a,b){if(P.hint[k])return;P.hint[k]=1;lcdShow(a,b);}\n"
    "function e3Used(){const T=ct();return T.p.some(x=>x.s===8&&x.i!==0)||(T.f2.egs>=2&&T.f2.eg!==0&&T.f2.type>0&&T.fr>0)||[0,1,2].some(k=>T.seq.on&&T.seq.q[k].k>=37&&T.seq.q[k].k<=40);}")

# --- VIRTUAL PATCH: Quelle EG 3 laesst die EG-1-LED blinken (die Platte hat keine eigene LED)
rep("setLed('vp.src.'+k,(vc?m.voc.msrc===k:pp.s===k)?'on':'');",
    "setLed('vp.src.'+k,(vc?m.voc.msrc===k:pp.s===k||(pp.s===8&&k===0))?(!vc&&pp.s===8?'on bl':'on'):'');")

# --- Leistungs-Probe: Fall "8 Stimmen" (4 Spuren x 8) und Regel MK13-05 je Geraet
rep("if(fall==='voc')SN.forEach(snd=>{const t=snd.p.mk.t[0];",
    "if(fall==='v8')SN.forEach(snd=>{snd.p.mk.vmax=8;snd.p.mk=SQMK.normMk(snd.p.mk);});\n"
    "if(fall==='voc')SN.forEach(snd=>{const t=snd.p.mk.t[0];")
rep("const ch=chord[k++%4],tt=c.currentTime+.05;", "const ch=(fall==='v8'?CH8:chord)[k++%4],tt=c.currentTime+.05;")
rep("const chord=[[48,55,60,64],[45,52,57,60],[41,48,53,57],[43,50,55,59]];",
    "const chord=[[48,55,60,64],[45,52,57,60],[41,48,53,57],[43,50,55,59]],CH8=[[36,43,48,52,55,60,64,67],[33,40,45,48,52,57,60,64],[29,36,41,45,48,53,57,60],[31,38,43,47,50,55,59,62]];")
rep("const r={fall,voices:4,", "const r={fall,voices:fall==='v8'?8:4,")
rep("if(PS_){PS_.stop();r.panel=PS_.res;}",
    "if(PS_){PS_.stop();r.panel=PS_.res;}\n"
    "if(fall==='v8'&&!PROBE.stop){const bad=!(r.load_med<=.40&&r.frames_ok);try{if(bad)localStorage.setItem('sq-mk8cap','2');else localStorage.removeItem('sq-mk8cap');}catch(e){}\n"
    "r.regel_mk13_05=bad?'aktiv: auf diesem Gerät klingen 8 Stimmen nur auf höchstens 2 '+MK_LABEL+'-Spuren gleichzeitig, weitere spielen 4':'aus: 8 Stimmen auf allen Spuren';try{mk8Apply(true);}catch(e){}}")
rep("const r=await probe(['kern','fx','arp','seq','voc','f2','panel','north']", "const r=await probe(['kern','fx','arp','seq','voc','f2','v8','panel','north']")
rep("Math.round((Math.min(1,x)+ci)/8*100)", "Math.round((Math.min(1,x)+ci)/9*100)")
rep("„+Filter 2/Drive“ (Filter 2 seriell bzw. parallel, Verzerrer weich bzw. hart),",
    "„+Filter 2/Drive“ (Filter 2 seriell bzw. parallel, Verzerrer weich bzw. hart), „8 Stimmen“ (STIMMEN-ZAHL 8, Akkorde mit 8 Tönen),")

# --- Hilfe (Menue -> Hilfe), immer geladen
rep("MK_LABEL+' · DRIVE (07D, 07E): Verzerrer zwischen Mixer und Filter 1 – weich, hart oder Falter; DRIVE ist die Stärke, der Pegel bleibt etwa gleich. Die DISTORTION-Taste im AMP bleibt wie bisher.',",
    "MK_LABEL+' · DRIVE (07D, 07E): Verzerrer zwischen Mixer und Filter 1 – weich, hart oder Falter; DRIVE ist die Stärke, der Pegel bleibt etwa gleich. Die DISTORTION-Taste im AMP bleibt wie bisher.',\n"
    "MK_LABEL+' · HK 3 (Seite 10 ab 10F): eine dritte Hüllkurve je Timbre mit ATTACK, DECAY, SUSTAIN, RELEASE und NEUSTART. Sie bewegt, was man ihr zuweist: im VIRTUAL PATCH als Quelle „EG 3“ (die EG-1-LED blinkt) oder als Hüllkurve von Filter 2 (08M F2-HK = EG 3). Auch ein Ziel des Mod-Sequenzers.',\n"
    "MK_LABEL+' · FORMANT (05 OSC 1 → WELLE Formant): ein Vokal-Oszillator. STEUER 1 formt den Mund stufenlos von a über e, i, o bis u; STEUER 2 lässt LFO 1 den Vokal bewegen. Der Klang bleibt in allen Lagen etwa gleich laut; sehr hohe Töne werden offener. Er geht auch als Träger im Vocoder.',\n"
    "MK_LABEL+' · STIMMEN-ZAHL (03 VOICE, 03E): 4 Stimmen wie das Original oder 8 je Spur; bei 8 teilt 01 COMMON → STIMMEN in 2+6, 4+4 oder 6+2. Bei viel Rechenlast spielen neue Noten wieder mit 4 (im Kopf „4 St (Begrenzer)“). Die Leistungs-Probe misst den Fall „8 Stimmen“.',")
rep("(Tonhöhe, OSZ 2, CONTROL 1, Rauschen, Cutoff, Amp, Pan, LFO 2, Cutoff 2, Verzerrer)", "(Tonhöhe, OSZ 2, CONTROL 1, Rauschen, Cutoff, Amp, Pan, LFO 2, Cutoff 2, Verzerrer; Quelle auch EG 3)")

# --- Kopf-Anzeige (L9) und Regel MK13-05 im Hauptfaden
rep("F.r1.insertBefore(eco,engSeg.nextSibling);ED.eco=eco;",
    "F.r1.insertBefore(eco,engSeg.nextSibling);ED.eco=eco;\n"
    "const mkvb=el('span','ecob mkvb','');mkvb.hidden=true;mkvb.setAttribute('role','note');onTap(mkvb,()=>{const x=mkVbTxt(i);lcdShow(MK_LABEL+' · STIMMEN',x[1]);});F.r1.insertBefore(mkvb,eco.nextSibling);ED.mkvb=mkvb;mkVbPaint(i);")
rep("function limHint(){",
    "function mkVmaxOf(i){const tr=S.tracks[i],m=tr&&tr.kind==='synth'&&tr.sound&&tr.sound.engine==='mk'&&tr.sound.p.mk;if(!m)return 0;let v=m.vmax;\n"
    "try{const st=R.v6aCur&&R.v6aCur[i]?v6aCurSt(i):null;if(st&&st.p&&typeof st.p['mk.vmax']==='number')v=st.p['mk.vmax'];}catch(e){}return v>=6?8:4;}\n"
    "function mk8Off(snd){let n=0;try{if(localStorage.getItem('sq-mk8cap')!=='2')return 0;}catch(e){return 0;}\n"
    "for(let i=0;i<S.tracks.length;i++){if(mkVmaxOf(i)!==8)continue;n++;if(S.tracks[i].sound===snd)return n>2?1:0;}return 0;}\n"
    "function mk8Apply(force){for(const i of synthTracks()){const E=AU.synth[i],tr=S.tracks[i];if(!E||!tr||tr.sound.engine!=='mk')continue;const x=mk8Off(tr.sound);if(force||E.mk8o!==x){E.mk8o=x;E.set({mk8off:x});}}if(ED.mkvb&&ED.mkvb.isConnected)mkVbPaint(R.selT);}\n"
    "function mkVbTxt(i){const tr=S.tracks[i];if(mkVmaxOf(i)!==8)return['','',false];\n"
    "if(LIM.level>=1)return['4 St (Begrenzer)','viel Rechenlast: neue Noten spielen mit 4 Stimmen, bis die Last sinkt',true];\n"
    "if(mk8Off(tr.sound))return['4 St (Regel)','auf diesem Gerät klingen 8 Stimmen nur auf 2 Spuren gleichzeitig (Leistungs-Probe) – diese Spur spielt 4',true];\n"
    "return['8 St','8 Stimmen je Spur',false];}\n"
    "function mkVbPaint(i){const b=ED.mkvb;if(!b||!b.isConnected)return;const x=mkVbTxt(i);b.hidden=!x[0];if(b.textContent!==x[0])b.textContent=x[0];b.classList.toggle('lim',!!x[2]);b.title=x[1];}\n"
    "function limHint(){")
rep("try{MDX.setLim(LIM.level);}catch(e){}\nUI.dirty.top=true;",
    "try{MDX.setLim(LIM.level);}catch(e){}\ntry{if(ED.mkvb&&ED.mkvb.isConnected)mkVbPaint(R.selT);}catch(e){logErr(e);}\nUI.dirty.top=true;")
rep("try{cpuHeavyCheck();}catch(e){logErr(e);}\ntry{mkInRoute();}catch(e){logErr(e);}", "try{cpuHeavyCheck();}catch(e){logErr(e);}\ntry{mkInRoute();}catch(e){logErr(e);}\ntry{mk8Apply(false);}catch(e){logErr(e);}")
rep("Object.assign(o,limited(snd.p));if(o.eng===3){o.mkLim=LIM.level;o.mkLimS=limS();}",
    "Object.assign(o,limited(snd.p));if(o.eng===3){o.mkLim=LIM.level;o.mkLimS=limS();o.mk8off=mk8Off(snd);}")
rep("const V6A_NO=new Set(['mode','poly','polyH','mkLim','mkLimS','xfLite']);", "const V6A_NO=new Set(['mode','poly','polyH','mkLim','mkLimS','mk8off','xfLite']);")
rep(".ecob[hidden]{display:none}", ".ecob[hidden]{display:none}\n.ecob.mkvb.lim{color:var(--warn,#e8a33a);border-color:currentColor}")

# --- SPIEL-Anzeige des Bedienfelds: Stimmenzahl (8St bzw. 4St! bei Begrenzer/Regel), weil der Kopf auf dem iPhone keinen Platz hat
rep("const left=sq||(md+(dualOn()&&P.tim===2?' T2':'')),t='♩='+S.bpm;l2=left.length+1+t.length<=16?left+' '.repeat(16-left.length-t.length)+t:left;}",
    "let left=sq||(md+(dualOn()&&P.tim===2?' T2':'')),t='♩='+S.bpm;const vb=typeof mkVbTxt==='function'?mkVbTxt(P.i):null,vt=vb&&vb[0]?(vb[2]?'4St!':'8St'):'';\n"
    "if(vt&&!sq){const sh={EINZELN:'EINZ.',VOCODER:'VOC.'},t2=dualOn()&&P.tim===2?' T2':'';let l=left+' '+vt;if(l.length+1+t.length>16)l=(sh[md]||md)+t2+' '+vt;if(l.length+1+t.length>16)t=String(S.bpm);left=l;}\n"
    "l2=left.length+1+t.length<=16?left+' '.repeat(16-left.length-t.length)+t:left;}")
rep("try{if(ED.mkvb&&ED.mkvb.isConnected)mkVbPaint(R.selT);}catch(e){logErr(e);}\nUI.dirty.top=true;",
    "try{if(ED.mkvb&&ED.mkvb.isConnected)mkVbPaint(R.selT);if(typeof MKUI!=='undefined'&&MKUI&&MKUI.renderSoon)MKUI.renderSoon();}catch(e){logErr(e);}\nUI.dirty.top=true;")

# --- Wuerfel: auch der Formant-Oszillator kann kommen
rep("t.o1.w=pick([0,0,1,1,2,3,4,5,5,6]);", "t.o1.w=pick([0,0,1,1,2,3,4,5,5,6,8]);")
