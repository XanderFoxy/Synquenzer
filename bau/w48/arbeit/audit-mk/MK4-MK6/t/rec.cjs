const {launch,open,sleep}=require('./lib.cjs');
(async()=>{const b=await launch();const {ctx,p,errs,T}=await open(b,428,926);await T.tap(214,300);await sleep(300);
const out=await p.evaluate(async()=>{const Q={};const sl=ms=>new Promise(r=>setTimeout(r,ms));try{await AU.ctx.resume();}catch(e){}
for(const [ti,arp] of [[3,0],[5,1]]){selectTrack(ti);setEngine(ti,'mk');await sl(1500);
SYNQUENZER.mkSet(ti,'arp.on',arp);SYNQUENZER.mkSet(ti,'arp.res',1);
SYNQUENZER.setRecOptions({length:1,countIn:0,quantize:'off'});R.selS=0;selectTrack(ti);const st=[];
SYNQUENZER.arpClear(ti);SYNQUENZER.play();await sl(300);SYNQUENZER.rec();await sl(100);st.push(rec.state);
for(const n of[60,64,67])SYNQUENZER.keyOn(n,.8,'r'+n);await sl(300);st.push(rec.state+' temp'+(rec.temp?rec.temp.length:'-')+' open'+(rec.open?rec.open.size:'-'));await sl(900);for(const n of[60,64,67])SYNQUENZER.keyOff(n,'r'+n);
await sl(60/S.bpm*4*1000+600);st.push(rec.state);if(rec.state!=='off')SYNQUENZER.rec();await sl(800);st.push(rec.state);SYNQUENZER.stop();await sl(300);
const cl=SYNQUENZER.getClip(ti,0);Q['arp '+arp]={states:st,clip:cl?cl.notes.map(n=>n.n+'@'+n.t.toFixed(2)).join(' '):null,arpLive:SYNQUENZER.arpLog(ti).length,undo:SYNQUENZER.undoInfo?JSON.stringify(SYNQUENZER.undoInfo()).slice(0,200):null};}
return Q;});
console.log(JSON.stringify(out,null,1));console.log('errs',errs);await ctx.close();await b.close();})().catch(e=>{console.error(e);process.exit(1);});
