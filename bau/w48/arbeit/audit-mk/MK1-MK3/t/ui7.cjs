const {open,sleep,chromium}=require('./blib.cjs');
(async()=>{const b=await chromium.launch();const {ctx,p,errs,T}=await open(b,'www',428,926);const L=s=>console.log(s);
 await p.evaluate(()=>SYNQUENZER.newProject({init:true}));await sleep(1500);
 const ti=await p.evaluate(()=>{const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');openEditor();return i;});
 for(let k=0;k<40;k++){await sleep(250);if(await p.evaluate(()=>!!MKUI.panelInfo()))break;}await sleep(800);
 L(await p.evaluate(i=>{const r=[];r.push('v6a '+!!(R.v6aCur&&R.v6aCur[i]));const u0=UNDO.length;SYNQUENZER.mkSet(i,'mode',1);SYNQUENZER.mkSet(i,'t.1.f.cut',33);SYNQUENZER.mkSet(i,'t.1.o1.w',1);const a=JSON.stringify(SYNQUENZER.mkGet(i));r.push('T2.cut '+SYNQUENZER.mkGet(i).t[1].f.cut);
  let u=UNDO.length;MKUI.timSwap(i);let g=SYNQUENZER.mkGet(i);r.push('Tauschen: T1.cut '+g.t[0].f.cut+' T2.cut '+g.t[1].f.cut+', +'+(UNDO.length-u)+' Undo');MKUI.timSwap(i);r.push('2x = Ausgang '+(JSON.stringify(SYNQUENZER.mkGet(i))===a));
  // Bearbeitung mit T2 laesst T1 unveraendert (ueber press tim + Regler)
  MKUI.press('tim');const t1=JSON.stringify(SYNQUENZER.mkGet(i).t[0]);r.push('gewaehlt '+SYNQUENZER.mkPanel().timbre);
  u=UNDO.length;MKUI.timInit(i);g=SYNQUENZER.mkGet(i);r.push('Timbre neu auf T2: T2 INIT '+(JSON.stringify(g.t[1])===JSON.stringify(SQMK.init().t[0]))+', T1 unveraendert '+(JSON.stringify(g.t[0])===t1)+', +'+(UNDO.length-u)+' Undo');
  // Kopieren aus anderem Sound (dieser Sound T1 -> T2)
  const src=deep(sndOf(i));src.p.mk.t[0].f.res=99;u=UNDO.length;MKUI.timCopy(i,src,0);g=SYNQUENZER.mkGet(i);r.push('Kopieren T1(Quelle) -> T2: deep-equal '+(JSON.stringify(g.t[1])===JSON.stringify(SQMK.normMk(src.p.mk).t[0]))+', +'+(UNDO.length-u)+' Undo');
  // Single: T2 gesperrt
  SYNQUENZER.mkSet(i,'mode',0);MKUI.press('tim');r.push('Single: Timbre nach Tipp '+SYNQUENZER.mkPanel().timbre+', LCD '+JSON.stringify(SYNQUENZER.mkPanel().lcd));
  return r.join('\n');},ti));
 // Split <- naechste Note ueber Anzeige
 await p.evaluate(i=>SYNQUENZER.mkSet(i,'mode',2),ti);await p.evaluate(()=>MKUI.view({modus:'edit',seite:'01',cursor:2}));await sleep(300);
 await p.evaluate(()=>MKUI.lcdTap&&MKUI.lcdTap());await sleep(200);L('nach Tipp auf Anzeige (SPLIT): LCD '+JSON.stringify((await p.evaluate(()=>SYNQUENZER.mkPanel())).lcd)+' armed '+await p.evaluate(()=>MKUI.P.splitArm));
 const u0=await p.evaluate(()=>UNDO.length);await p.evaluate(()=>{if(UI.mkSplitArm)UI.mkSplitArm(53);});await sleep(200);L('nach Taste F3 (53): split '+await p.evaluate(i=>SYNQUENZER.mkGet(i).split,ti)+', +'+((await p.evaluate(()=>UNDO.length))-u0)+' Undo');
 // EIGENE
 await p.evaluate(i=>SYNQUENZER.mkSet(i,'scale',9),ti);await p.evaluate(()=>MKUI.view({modus:'edit',seite:'01',cursor:5}));await sleep(300);await p.evaluate(()=>MKUI.lcdTap&&MKUI.lcdTap());await sleep(600);
 const I=await p.evaluate(()=>{const x=SYNQUENZER.mkPanel();return{view:x.view,ansicht:x.ansicht,lcd:x.lcd};});L('EIGENE: '+JSON.stringify(I));await p.screenshot({path:'ui7-eigene.png'});
 L('Konsolenfehler: '+(errs.length?errs.join(' | '):'keine'));await b.close();})().catch(e=>{console.error('ABBRUCH',e);process.exit(1);});
