const {open,sleep,chromium}=require('./blib.cjs');
(async()=>{const b=await chromium.launch();const {ctx,p,errs,T}=await open(b,'www',428,926);const L=s=>console.log(s);
 const ti=await p.evaluate(()=>{const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');openEditor();return i;});
 for(let k=0;k<40;k++){await sleep(250);if(await p.evaluate(()=>!!MKUI.panelInfo()))break;}await sleep(800);
 // Speicherwelle
 await p.evaluate(i=>{SYNQUENZER.mkSet(i,'t.0.o1.w',5);SYNQUENZER.mkSet(i,'t.0.o1.c2',12);},ti);await sleep(1500);
 L('mkInfo nach Speicherwelle: '+JSON.stringify(await p.evaluate(()=>SYNQUENZER.mkInfo())));
 await p.evaluate(()=>MKUI.view({modus:'edit',seite:'05',cursor:2}));await sleep(400);L('LCD 05C: '+JSON.stringify((await p.evaluate(()=>SYNQUENZER.mkPanel())).lcd)+' Kopf: '+await p.evaluate(()=>ED.lcd?ED.lcd.textContent:''));
 const wl=await p.evaluate(()=>{const out=[];for(const n of [1,12,35,60,64]){const d=MKUI.defOf?null:null;}return MKUI.fmtv?typeof MKUI.fmtv:'-';});
 // zweite Spur: 0 Byte Tabellen
 const ti2=await p.evaluate(()=>S.tracks.findIndex((t,k)=>t.kind==='synth'&&k!==R.selT));if(ti2>=0){const pre=await p.evaluate(()=>SYNQUENZER.mkInfo().posts);await p.evaluate(i=>{setEngine(i,'mk');SYNQUENZER.mkSet(i,'t.0.o1.w',5);SYNQUENZER.mkSet(i,'t.0.o1.c2',12);},ti2);await sleep(1200);L('zweite MS-Spur: posts vorher '+pre+', nachher '+(await p.evaluate(()=>SYNQUENZER.mkInfo().posts)));}
 // Timbre-Werkzeuge
 await p.evaluate(i=>{SYNQUENZER.mkSet(i,'mode',1);SYNQUENZER.mkSet(i,'t.1.f.cut',33);},ti);const u0=await p.evaluate(()=>UNDO.length);
 const g=()=>p.evaluate(i=>SYNQUENZER.mkGet(i),ti);const a=await g();
 await p.evaluate(()=>{MKUI.timSwap(R.selT);});await sleep(100);const s1=await g();await p.evaluate(()=>{MKUI.timSwap(R.selT);});await sleep(100);const s2=await g();
 L('Tauschen: T1.cut nach 1x '+s1.t[0].f.cut+' (T2 war 33), 2x = Ausgang '+(JSON.stringify(s2)===JSON.stringify(a))+', Undo-Schritte '+((await p.evaluate(()=>UNDO.length))-u0));
 await p.evaluate(()=>{MKUI.timInit(R.selT);});await sleep(100);const s3=await g();L('Timbre neu (gewaehltes Timbre '+(await p.evaluate(()=>SYNQUENZER.mkPanel().timbre))+'): T1 = INIT '+(JSON.stringify(s3.t[0])===JSON.stringify(SQMK_init_t0=await p.evaluate(()=>JSON.stringify(window.SQMK?SQMK.init().t[0]:null))))+' / T2 = INIT? cut '+s3.t[1].f.cut);
 // Split arm
 await p.evaluate(i=>SYNQUENZER.mkSet(i,'mode',2),ti);await p.evaluate(()=>MKUI.view({modus:'edit',seite:'01',cursor:2}));await sleep(300);L('LCD 01C: '+JSON.stringify((await p.evaluate(()=>SYNQUENZER.mkPanel())).lcd));
 // EIGENE
 await p.evaluate(i=>SYNQUENZER.mkSet(i,'scale',9),ti);await p.evaluate(()=>MKUI.view({modus:'edit',seite:'01',cursor:5}));await sleep(300);L('LCD 01F: '+JSON.stringify((await p.evaluate(()=>SYNQUENZER.mkPanel())).lcd));
 await p.evaluate(()=>MKUI.lcdTap&&MKUI.lcdTap());await sleep(500);const v=await p.evaluate(()=>{const x=SYNQUENZER.mkPanel();return{view:x.view,ansicht:x.ansicht};});L('Tipp auf Anzeige bei EIGENE: '+JSON.stringify(v));
 const sl=await p.evaluate(()=>[...document.querySelectorAll('#synthSheet .mkxv input, #synthSheet .mkxv .knob, #synthSheet [data-usc], #synthSheet .mkeig *')].length);L('EIGENE-Elemente: '+sl);
 await p.screenshot({path:'ui4-eigene.png'});
 // ECO-Hinweis/Badge pruefen? forceNative
 L('Konsolenfehler: '+(errs.length?errs.join(' | '):'keine'));await b.close();})().catch(e=>{console.error('ABBRUCH',e);process.exit(1);});
