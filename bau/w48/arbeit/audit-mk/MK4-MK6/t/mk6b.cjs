// MK6 live: Typen (seqStep), Key Sync Stimme, Bewegung aufnehmen (knobSim), Werkzeuge mit Undo
const {launch,open,sleep}=require('./lib.cjs');
(async()=>{
const b=await launch();const {ctx,p,errs,T}=await open(b,428,926);
await T.tap(214,300);await sleep(300);
const out=await p.evaluate(async()=>{
const R={};const sl=ms=>new Promise(r=>setTimeout(r,ms));
try{if(AU.ctx&&AU.ctx.state!=='running')await AU.ctx.resume();}catch(e){}
const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');openEditor();await sl(2000);
const set=(path,v)=>{if(Array.isArray(v)){v.forEach((x,k)=>SYNQUENZER.mkSet(i,path+'.'+k,x));return;}SYNQUENZER.mkSet(i,path,v);};const get=()=>SYNQUENZER.mkGet(i);
const on=n=>SYNQUENZER.keyOn(n,.8,'k'+n),off=n=>SYNQUENZER.keyOff(n,'k'+n);
set('t.0.seq.on',1);set('t.0.seq.res',1);set('t.0.seq.ks',1);set('t.0.seq.q.0.k',11);
// MK6-03 Typen
const ty={};for(const [t,n] of[[0,'Vorwärts'],[1,'Rückwärts'],[2,'Wechsel 1'],[3,'Wechsel 2']]){set('t.0.seq.type',t);set('t.0.seq.last',16);await sl(100);
on(60);const H=[];const t0=performance.now();while(performance.now()-t0<3600){const s=SYNQUENZER.mkScope(i);if(s&&s.voices&&s.voices[0])H.push(...s.voices[0].seqStep);await sl(20);}off(60);await sl(300);
const seq=[];for(const x of H)if(!seq.length||seq[seq.length-1]!==x)seq.push(x);ty[n]=seq.slice(0,34).join(',');}
R['MK6-03 Schrittfolgen']=ty;
set('t.0.seq.type',0);set('t.0.seq.last',5);await sl(100);{on(60);const H=[];const t0=performance.now();while(performance.now()-t0<1500){const s=SYNQUENZER.mkScope(i);if(s&&s.voices&&s.voices[0])H.push(...s.voices[0].seqStep);await sl(20);}off(60);await sl(300);const seq=[];for(const x of H)if(!seq.length||seq[seq.length-1]!==x)seq.push(x);R['MK6-03 LÄNGE 5']=seq.slice(0,14).join(',');}
set('t.0.seq.last',16);
// MK6-05 Key Sync Stimme: zwei Noten 0,3 s versetzt
set('t.0.seq.ks',2);set('t.0.seq.res',3);await sl(100);on(60);await sl(300);on(64);await sl(250);
{const s=SYNQUENZER.mkScope(i);R['MK6-05 Stimme: Schritt je Stimme']=s&&s.voices?s.voices.map(v=>v.note+':'+v.seqStep.slice(-1)[0]):null;}
off(60);off(64);await sl(300);
// Timbre: zweite Note in derselben Phase
set('t.0.seq.ks',1);await sl(100);on(60);await sl(300);on(64);await sl(250);
{const s=SYNQUENZER.mkScope(i);R['MK6-05 Timbre: Schritt je Stimme']=s&&s.voices?s.voices.map(v=>v.note+':'+v.seqStep.slice(-1)[0]):null;}
off(60);off(64);await sl(300);
// MK6-09 Bewegung aufnehmen
{set('t.0.seq.q.0.k',0);set('t.0.seq.q.0.v',Array(16).fill(0));set('t.0.seq.last',8);set('t.0.seq.res',3);set('t.0.seq.type',1);set('t.0.seq.run',0);await sl(100);
const u0=SYNQUENZER.undoInfo?JSON.stringify(SYNQUENZER.undoInfo()).length:0;const before=JSON.stringify(get());
on(60);await sl(260);
MKUI.recArm(0);await sl(50);
const vals=[];for(let k=0;k<40;k++)vals.push(30+k*2);
// Reglerzug in Schritten über ~1,2 s (Test-API simuliert)
const path='t.0.f.cut';let r1=null;
for(let k=0;k<12;k++){r1=MKUI.knobSim(path,[40+k*6]);await sl(100);}
await sl(400);off(60);await sl(400);
const m=get();R['MK6-09 nach Aufnahme: SEQ1 Ziel, Werte, SEQ an']=[m.t[0].seq.q[0].k,m.t[0].seq.q[0].v.join(','),m.t[0].seq.on,'Cutoff jetzt '+m.t[0].f.cut];
R['MK6-09 knobSim letzte Rückgabe']=r1;
SYNQUENZER.undo();await sl(200);R['MK6-09 ein Undo stellt her']=JSON.stringify(get())===before;
// Effekt-Regler nimmt nicht auf
MKUI.recArm(1);await sl(50);on(60);await sl(200);const rr=MKUI.knobSim('mfx.dep',[10,20,30]);await sl(300);off(60);await sl(200);const m2=get();R['MK6-09 Effekt-Regler: SEQ2 Ziel, Rückgabe']=[m2.t[0].seq.q[1].k,rr];MKUI.recCancel&&MKUI.recCancel('');SYNQUENZER.undo();await sl(200);}
// MK6-13 Werkzeuge
{set('t.0.seq.q.0.k',11);set('t.0.seq.q.0.v',Array(16).fill(0).map((x,k)=>k));set('t.0.seq.q.1.k',15);set('t.0.seq.q.1.v',Array(16).fill(-5));await sl(100);
const b0=JSON.stringify(get());const q0=JSON.stringify(get().t[0].seq.q[0]),q1=JSON.stringify(get().t[0].seq.q[1]);
MKUI.seqSwap(i,0,1);await sl(100);const s=get().t[0].seq.q;R['MK6-13 Tauschen deep-equal']=JSON.stringify(s[0])===q1&&JSON.stringify(s[1])===q0;SYNQUENZER.undo();await sl(100);R['MK6-13 Tauschen Undo']=JSON.stringify(get())===b0;
MKUI.seqInit(i,0);await sl(100);R['MK6-13 Neu SEQ1 = INIT']=JSON.stringify(get().t[0].seq.q[0])===JSON.stringify(SQMK.init().t[0].seq.q[0]);SYNQUENZER.undo();await sl(100);R['MK6-13 Neu Undo']=JSON.stringify(get())===b0;
const cur=sndOf(i);MKUI.seqCopy(i,JSON.parse(JSON.stringify(cur)),0,1,2);await sl(100);R['MK6-13 Kopieren SEQ2 → SEQ3']=JSON.stringify(get().t[0].seq.q[2])===q1;SYNQUENZER.undo();await sl(100);R['MK6-13 Kopieren Undo']=JSON.stringify(get())===b0;}
return R;});
console.log(JSON.stringify(out,null,1));console.log('Konsolenfehler:',errs.length?errs:'keine');
await ctx.close();await b.close();
})().catch(e=>{console.error(e);process.exit(1);});
