const {open,sleep,chromium}=require('./blib.cjs');
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const {ctx,p,errs}=await open(b,'www',428,926);const L=s=>console.log(s);
 await p.evaluate(()=>SYNQUENZER.newProject({init:true}));await sleep(1000);await p.mouse.click(214,400);await sleep(300);
 await p.evaluate(()=>{ensureAudio&&ensureAudio();});await sleep(500);
 const lt=[];await p.evaluate(()=>{window.__lt=[];try{new PerformanceObserver(l=>{for(const e of l.getEntries())window.__lt.push(e.duration);}).observe({entryTypes:['longtask']});}catch(e){}});
 const ti=await p.evaluate(()=>{const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');return i;});await sleep(800);
 await p.evaluate(i=>{SYNQUENZER.mkSet(i,'t.0.o1.w',5);SYNQUENZER.mkSet(i,'t.0.o1.c2',12);},ti);await sleep(1500);
 L('ctx '+await p.evaluate(()=>AU.ctx&&AU.ctx.state)+' · mkInfo nach Welle 12: '+JSON.stringify(await p.evaluate(()=>SYNQUENZER.mkInfo())));
 // alle 64 laden
 await p.evaluate(()=>{const M=MKUI.wv;if(M&&M.all)M.all();});await sleep(4000);
 L('nach wv.all(): '+JSON.stringify(await p.evaluate(()=>SYNQUENZER.mkInfo()))+' · longtasks > 50 ms: '+JSON.stringify(await p.evaluate(()=>window.__lt.filter(d=>d>50).map(d=>Math.round(d)))));
 const ti2=await p.evaluate(()=>S.tracks.findIndex((t,k)=>t.kind==='synth'&&k!==R.selT));const pre=await p.evaluate(()=>SYNQUENZER.mkInfo().posts);
 if(ti2>=0){await p.evaluate(i=>{setEngine(i,'mk');SYNQUENZER.mkSet(i,'t.0.o1.w',5);SYNQUENZER.mkSet(i,'t.0.o1.c2',12);},ti2);await sleep(1500);L('zweite MS-Spur: posts '+pre+' -> '+(await p.evaluate(()=>SYNQUENZER.mkInfo().posts))+' · '+JSON.stringify(await p.evaluate(()=>SYNQUENZER.mkInfo())));}else L('keine zweite Synth-Spur');
 L('Konsolenfehler: '+(errs.length?errs.join(' | '):'keine'));await b.close();})().catch(e=>{console.error('ABBRUCH',e);process.exit(1);});
