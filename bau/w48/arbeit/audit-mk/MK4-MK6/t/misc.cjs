// MK4-14 Puffer (Spur ohne Clip), MK5-14 ● REC mit Arp, Leistungs-Probe +FX/+Arp/+Seq
const {launch,open,sleep}=require('./lib.cjs');
(async()=>{const b=await launch();const {ctx,p,errs,T}=await open(b,428,926);await T.tap(214,300);await sleep(300);
const out=await p.evaluate(async()=>{const Q={};const sl=ms=>new Promise(r=>setTimeout(r,ms));try{await AU.ctx.resume();}catch(e){}
const i=3;selectTrack(i);setEngine(i,'mk');await sl(1500);
Q['MK4-14 fxBytes vor dly.dep']=SYNQUENZER.mkInfo().fxBytes;SYNQUENZER.mkSet(i,'dly.dep',40);await sl(800);Q['MK4-14 fxBytes nach dly.dep 40']=SYNQUENZER.mkInfo().fxBytes;
// MK5-14 Aufnahme mit Arp
SYNQUENZER.mkSet(i,'arp.on',1);SYNQUENZER.mkSet(i,'arp.res',1);SYNQUENZER.mkSet(i,'arp.ks',1);
SYNQUENZER.setRecOptions({length:1,countIn:0,quantize:'off'});R.selS=0;Q.recState0=rec.state;selectTrack(i);
SYNQUENZER.arpClear(i);SYNQUENZER.play();await sl(300);SYNQUENZER.rec();await sl(200);Q.recState1=rec.state;
for(const n of[60,64,67])SYNQUENZER.keyOn(n,.8,'r'+n);await sl(1200);for(const n of[60,64,67])SYNQUENZER.keyOff(n,'r'+n);
await sl(60/S.bpm*4*1000+800);const live=SYNQUENZER.arpLog(i).map(e=>e.note);
if(typeof rec!=='undefined'&&rec.state!=='off')SYNQUENZER.rec();await sl(600);SYNQUENZER.stop();await sl(300);
const cl=SYNQUENZER.getClip(i,0);Q['MK5-14 Clip-Noten nach ● REC']=cl?cl.notes.map(n=>n.n+'@'+n.t.toFixed(2)+'/'+n.d.toFixed(2)).join(' '):null;Q['MK5-14 Arp-Noten live']=live.length;
// Abspielen: Arp entsteht neu
SYNQUENZER.arpClear(i);if(cl){launchClip(i,0);SYNQUENZER.play();await sl(60/S.bpm*4*1000*2+300);SYNQUENZER.stop();await sl(300);Q['MK5-14 Arp-Noten beim Abspielen']=SYNQUENZER.arpLog(i).slice(0,10).map(e=>e.note).join(',');}
// Leistungs-Probe

return Q;});
console.log(JSON.stringify(out,null,1));console.log('errs',errs);await ctx.close();await b.close();})().catch(e=>{console.error(e);process.exit(1);});
