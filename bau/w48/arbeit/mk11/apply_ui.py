# Bedienfeld-Teil von MK11 (Block sq-mk-src und Hilfe-Zeilen); wird von apply_main.py ausgefuehrt

# Listen
rep("ft:[['24LPF','12LPF','12BPF','12HPF'],['24L','12L','12b','12H']],",
    "ft:[['24LPF','12LPF','12BPF','12HPF'],['24L','12L','12b','12H']],\n"
    "ft2:[['aus','24LPF','12LPF','12BPF','12HPF'],['OFF','24L','12L','12b','12H']],\n"
    "fr:[['einzeln','seriell','parallel','individuell'],['SGL','SEr','PAr','Ind']],\n"
    "drv:[['aus','weich','hart','Falter'],['OFF','SOF','HAr','FLd']],\n"
    "egs:[['EG 1'],['EG1']],")
rep("pdst:[['TONHÖHE','OSZ 2 TONH.','OSZ 1 STEUER 1','RAUSCHEN','CUTOFF','AMP','PAN','LFO 2 FREQ'],['PIt','O2P','O1C','nOI','CUt','AnP','PAn','L2F']],",
    "pdst:[['TONHÖHE','OSZ 2 TONH.','OSZ 1 STEUER 1','RAUSCHEN','CUTOFF','AMP','PAN','LFO 2 FREQ','CUTOFF 2','VERZERRER'],['PIt','O2P','O1C','nOI','CUt','AnP','PAn','L2F','CU2','drU']],")
rep("'LFO 1 FREQ','LFO 2 FREQ','PATCH 1 INTENS.','PATCH 2 INTENS.','PATCH 3 INTENS.','PATCH 4 INTENS.'],",
    "'LFO 1 FREQ','LFO 2 FREQ','PATCH 1 INTENS.','PATCH 2 INTENS.','PATCH 3 INTENS.','PATCH 4 INTENS.','FILTER 2 CUTOFF','FILTER 2 RESONANZ','FILTER 2 HK-INT','FILTER 2 KEYTRACK','DRIVE','F-BALANCE'],")
rep("'L1F','L2F','P1I','P2I','P3I','P4I']],", "'L1F','L2F','P1I','P2I','P3I','P4I','C2t','r2S','E2I','t2c','drU','FbL']],")
rep("'LFO1 F','LFO2 F','P1 INT','P2 INT','P3 INT','P4 INT']],", "'LFO1 F','LFO2 F','P1 INT','P2 INT','P3 INT','P4 INT','F2-CUT','F2-RESO','F2-HKI','F2-KTR','DRIVE','F-BAL']],")

# Regler-Definitionen
rep("KN.c2w=K('STEUER 2','o1.c2',{wv:1});",
    "KN.c2w=K('STEUER 2','o1.c2',{wv:1});\n"
    "const FR_T=['nur Filter 1','Filter 1 → Filter 2','Mixer → Filter 1 und Filter 2 (F-BALANCE)','OSZ 1 → Filter 1, OSZ 2 und Rauschen → Filter 2'];\n"
    "const evp=x=>get({p:'t.0.'+x});\n"
    "const drvTxt=v=>{const t=Math.round(evp('drv.typ'));return t?L_.drv[0][t]+' · '+(t===3?(v<=64?'faltet '+Math.round(v/64*100)+' %':'ganz gefaltet, Klemme ×'+W().foldK(v).toFixed(1).replace('.',',')):'Verstärkung ×'+(1+15*v/127).toFixed(1).replace('.',','))+' · Pegel bleibt':'wirkt erst mit DRIVE-TYP (07D)';};\n"
    "Object.assign(KN,{\n"
    "drvT:K('DRIVE-TYP','drv.typ',{L:'drv'}),drvA:K('DRIVE','drv.amt',{f:v=>[z3(v),drvTxt(v)]}),\n"
    "fr:K('ROUTING','fr',{L:'fr',f:v=>{const k=clamp(Math.round(v),0,3);return[L_.fr[1][k],L_.fr[0][k]+' · '+FR_T[k]];}}),\n"
    "fbal:K('F-BALANCE','fbal',{f:v=>[z3(v),'F1 '+Math.round((1-v/127)*100)+' % · F2 '+Math.round(v/127*100)+' %'+(Math.round(evp('fr'))===2?'':' · wirkt bei ROUTING parallel')]}),\n"
    "f2T:K('F2-TYP','f2.type',{L:'ft2'}),f2C:K('F2-CUTOFF','f2.cut',{f:v=>[z3(v),hz(W().cutHz(v))]}),\n"
    "f2R:K('F2-RESO.','f2.res',{f:v=>[z3(v),Math.round(v/127*100)+' %'+(v>=116?' · pfeift':'')]}),\n"
    "f2E:K('F2-HK-INT','f2.eg',{f:v=>[z3(v),ft(W().egHt(v),1)+' HT (EG 1)']}),f2K:K('F2-KEYTR.','f2.kbd',{f:v=>[z3(v),ft(v/48*100,1)+' %']}),\n"
    "f2V:K('F2-ANSCHL.','f2.vel',{f:v=>[z3(v),ft(v/63*24,1)+' HT']}),f2H:K('F2-HK','f2.egs',{L:'egs'})});")

# Seiten 07 MIXER und 08 FILTER: die neuen Werte als Ebene 2 bzw. 3 der Sektion
rep("['07','MIXER',0,['m1','m2','mn']],['08','FILTER',6,['ftp','cut','res','feg','fvel','fkb']]",
    "['07','MIXER',0,['m1','m2','mn','drvT','drvA','fr','fbal']],['08','FILTER',6,['ftp','cut','res','feg','fvel','fkb','f2T','f2C','f2R','f2E','f2K','f2V','f2H']]")
rep("const l1=pad16(pg[0]+(L.length>1?letter:'')+' '+pg[1]+(P.mode==='edit'&&dualOn()&&P.tim===2?' T2':''));",
    "const eb=ebOf(pg,P.cur);let l1s=pg[0]+(L.length>1?letter:'')+' '+(eb?eb+' ':'')+pg[1]+(P.mode==='edit'&&dualOn()&&P.tim===2?' T2':'');if(l1s.length>16)l1s=l1s.replace(' FILTER',' FILT').replace(' MIXER',' MIX');const l1=pad16(l1s);")
rep("const LCDS={a:'',b:''};",
    "function ebOf(pg,j){if(!pg||P.mode!=='edit'||voc())return'';if(pg[0]==='07'&&pg[1]==='MIXER')return j>=3?'EB2':'';if(pg[0]==='08'&&pg[1]==='FILTER')return j>=10?'EB3':j>=6?'EB2':'';return'';}\nconst LCDS={a:'',b:''};")

# Anzeige-Zeilen und erste Hinweise
rep("else if(d.p==='scale'&&mk().scale===9)extra='EIGENE ▸ auf derselben Seite';",
    "else if(d.p==='scale'&&mk().scale===9)extra='EIGENE ▸ auf derselben Seite';\n"
    "else if(d.p==='t.0.f2.type'&&P.f2auto){extra='ROUTING → seriell (07F)';P.f2auto=0;}\n"
    "else if(d.p==='t.0.f2.egs')extra='Hüllkurve 3 kommt mit einem späteren Paket';\n"
    "else if(/^t\\.0\\.f2\\./.test(d.p)&&!Math.round(evp('f2.type')))extra='Filter 2 ist aus – erst F2-TYP (08G)';\n"
    "else if(/^t\\.0\\.f2\\./.test(d.p)&&!Math.round(evp('fr')))extra='Filter 2 klingt erst mit ROUTING seriell, parallel oder individuell (07F)';\n"
    "else if(d.p==='t.0.fr'&&!Math.round(evp('f2.type')))extra='wirkt erst mit F2-TYP (08G)';")
rep("if(d.wv||d.p==='t.0.o1.w'&&ct().o1.w===5)hint('wave',",
    "if(/^t\\.0\\.(f2\\.|fr$|fbal$)/.test(d.p))hint('f2','FILTER 2','zweites Filter je Timbre (08G–08M) · ROUTING 07F, F-BALANCE 07G · auf der Anzeige senkrecht ziehen = Wert');\n"
    "if(/^t\\.0\\.drv\\./.test(d.p))hint('drv','DRIVE','Verzerrer vor Filter 1: weich, hart oder Falter (07D) · Stärke 07E · der Pegel bleibt etwa gleich');\n"
    "if(d.wv||d.p==='t.0.o1.w'&&ct().o1.w===5)hint('wave',")

# F2-TYP ein, ROUTING noch einzeln: im selben Schritt auf seriell (sonst hoerte man Filter 2 nicht)
rep("if(d.sst!=null){const R_=stR(d.sqs);mkSetP(i,tp(d.p),clamp(Math.round(v),-R_,R_),false);return;}",
    "if(d.sst!=null){const R_=stR(d.sqs);mkSetP(i,tp(d.p),clamp(Math.round(v),-R_,R_),false);return;}\n"
    "if(d.p==='t.0.f2.type'&&Math.round(v)>0&&!Math.round(evp('f2.type'))&&!Math.round(evp('fr'))){mkSetP(i,tp('t.0.fr'),1,false);P.f2auto=1;}")

# Anzeige senkrecht ziehen = Wert des Cursors (EDIT/GLOBAL), wie ein Regler
rep("if((st.kind==='key'||st.kind==='free'||st.kind==='lcd')&&!st.moved&&Math.hypot(dx,dy)>8){",
    "if(st.kind==='lcd'&&!st.moved&&Math.abs(dy)>8&&Math.abs(dy)>Math.abs(dx)&&lcdDrag(st,ev))return;\n"
    "if((st.kind==='key'||st.kind==='free'||st.kind==='lcd')&&!st.moved&&Math.hypot(dx,dy)>8){")
rep("function frUp(ev,cancel){",
    "function lcdDrag(st,ev){if(P.mode==='spiel')return false;const d=curItem();if(!d||!d.p||d.act||d.view||d.src)return false;\n"
    "st.kind='knob';st.lcdK=1;st.e=Object.assign({},st.e,{id:'lcd'});knobStart(st,ev);if(!st.d)return false;st.st='drag';st.y=ev.clientY;return true;}\n"
    "function frUp(ev,cancel){")
rep("const d=defOf(st.e.id);st.d=d;firstHint(st.e.id);if(!d)return;",
    "const d=st.lcdK?curItem():defOf(st.e.id);st.d=d;firstHint(st.e.id);if(!d)return;")
rep("P.lastKnob=d;paintKnob(st.e.id);lcdSoon(d);showVal(d);paintOrig();",
    "P.lastKnob=d;if(!st.lcdK)paintKnob(st.e.id);lcdSoon(d);showVal(d);paintOrig();")
rep("lcd:'Anzeige: EDIT zeigt Seite und Wert; Tipp = Liste des Werts bzw. ▸ Zusatz-Ansicht',",
    "lcd:'Anzeige: EDIT zeigt Seite und Wert; senkrecht ziehen = Wert; Tipp = Liste des Werts bzw. ▸ Zusatz-Ansicht',")
rep("lcdShow(lcdNm(d),'−/NO +/YES oder einen Regler der Platte drehen');",
    "lcdShow(lcdNm(d),'auf der Anzeige senkrecht ziehen, −/NO +/YES oder einen Regler der Platte drehen');")

# VIRTUAL PATCH: Ziel CUTOFF 2 laesst die CUTOFF-LED blinken
rep("setLed('vp.dst.'+k,!vc&&pp.d===k?'on':'');",
    "setLed('vp.dst.'+k,!vc&&(pp.d===k||(pp.d===8&&k===4))?(pp.d===8?'on bl':'on'):'');")

# Leistungs-Probe: Fall +Filter 2/Drive
rep("if(fall==='voc')SN.forEach(snd=>{",
    "if(fall==='f2')SN.forEach((snd,k)=>{const t=snd.p.mk.t[0];t.f2={type:k?4:1,cut:70,res:40,eg:20,vel:0,kbd:24,egs:1};t.fr=k?2:1;t.fbal=64;t.drv={typ:k?2:1,amt:64};snd.p.mk=SQMK.normMk(snd.p.mk);});\n"
    "if(fall==='voc')SN.forEach(snd=>{")
rep("const r=await probe(['kern','fx','arp','seq','voc','panel','north']", "const r=await probe(['kern','fx','arp','seq','voc','f2','panel','north']")
rep("Math.round((Math.min(1,x)+ci)/7*100)", "Math.round((Math.min(1,x)+ci)/8*100)")
rep("„+Seq“ (dazu drei Sequenzen je Stimme), „Vocoder“,", "„+Seq“ (dazu drei Sequenzen je Stimme), „Vocoder“, „+Filter 2/Drive“ (Filter 2 seriell bzw. parallel, Verzerrer weich bzw. hart),")

# Hilfe (Menue -> Hilfe), immer geladen
rep("(Tonhöhe, OSZ 2, CONTROL 1, Rauschen, Cutoff, Amp, Pan, LFO 2)", "(Tonhöhe, OSZ 2, CONTROL 1, Rauschen, Cutoff, Amp, Pan, LFO 2, Cutoff 2, Verzerrer)")
rep("um die Intensität am Regler 13–16 (−63…+63, Mitte = aus).',",
    "um die Intensität am Regler 13–16 (−63…+63, Mitte = aus).',\n"
    "MK_LABEL+' · FILTER 2 (Seite 08 ab 08G): ein zweites Filter je Timbre (24LPF, 12LPF, 12BPF, 12HPF) mit CUTOFF, RESONANZ, EG 1 INT, KEYTRACK und ANSCHLAG. ROUTING (07F): einzeln (nur Filter 1), seriell (Filter 1 → Filter 2), parallel (beide aus dem Mixer, F-BALANCE 07G mischt) oder individuell (OSZ 1 → Filter 1, OSZ 2 und Rauschen → Filter 2). Auf der Anzeige senkrecht ziehen ändert den Wert.',\n"
    "MK_LABEL+' · DRIVE (07D, 07E): Verzerrer zwischen Mixer und Filter 1 – weich, hart oder Falter; DRIVE ist die Stärke, der Pegel bleibt etwa gleich. Die DISTORTION-Taste im AMP bleibt wie bisher.',")
rep("CURSOR ◀ ▶ wählt den Wert, −/NO +/YES ändern ihn.", "CURSOR ◀ ▶ wählt den Wert, −/NO +/YES oder senkrecht ziehen auf der Anzeige ändern ihn.")

# Werks-Programme sind als Abweichung von INIT in Blatt-Reihenfolge kodiert: die neuen Felder gehoeren nicht dazu (sonst verschoebe sich jede Stelle)
rep("const walk=(o,pre)=>{for(const k of Object.keys(o)){if(!pre&&(k==='v'||k==='usc'||k==='vmax'))continue;const v=o[k],p=pre?pre+'.'+k:k;if(p==='voc.hold')continue;",
    "const walk=(o,pre)=>{for(const k of Object.keys(o)){if(!pre&&(k==='v'||k==='usc'||k==='vmax'))continue;const v=o[k],p=pre?pre+'.'+k:k;if(p==='voc.hold')continue;if(/^t\\.\\d\\.(f2|fr|fbal|drv)(\\.|$)/.test(p))continue;")
