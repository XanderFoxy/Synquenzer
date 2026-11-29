// MK10-02 (vereinfacht): Die Engine spielt die eigene Welle – Neu-Synthese C4 (Filter offen) gegen das wahre Spektrum der synthetischen Aufnahme, Teiltöne 1–16
const {open,sleep,chromium}=require('./lib.cjs');const path=require('path');const W=f=>path.join(__dirname,'wav',f);
(async()=>{const b=await chromium.launch();const {ctx,p,errs}=await open(b,'neu',428,926);let fails=0;const ok=(c,t)=>{console.log((c?'ok ':'FEHLER ')+t);if(!c)fails++;};
await p.evaluate(()=>SYNQUENZER.newProject({init:true}));await sleep(800);
await p.evaluate(()=>{const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');});await sleep(1200);
await p.evaluate(()=>SYNQUENZER.mkRecOpen());await sleep(800);
await p.evaluate(()=>{document.querySelector('#mkRec input[type=file]')._test=false;});
await p.setInputFiles('#mkRec input[type=file]',[W('ref-saege.aif'),W('sw-01.wav'),W('sw-02.aiff')]);
await p.waitForFunction(()=>{const f=SYNQUENZER.mkRecInfo().files;return f&&!f.run&&f.done===3;},null,{timeout:120000});await sleep(500);
const r=await p.evaluate(async()=>{
const sr=48000,an=(x,f0,K)=>{const a=Math.round(.4*sr),N=Math.round(.5*sr),out=[0];for(let k=1;k<=K;k++){let re=0,im=0;const w=2*Math.PI*k*f0/sr;for(let n=0;n<N;n++){const h=.5-.5*Math.cos(2*Math.PI*n/N);re+=h*x[a+n]*Math.cos(w*n);im+=h*x[a+n]*Math.sin(w*n);}out.push(Math.hypot(re,im)*4/N);}return out;};
const tru=k=>Math.pow(k,-1.2-.15)*(1+.5*Math.sin(k*.7));
const s=JSON.parse(JSON.stringify(sndOf(R.selT))),m=s.p.mk,t=m.t[0];t.o1.w=5;t.o1.c2=0;t.f.cut=127;t.f.res=0;t.f.eg=0;t.f.kbd=0;t.mix.o1=127;t.mix.o2=0;t.a.lvl=127;t.e2.a=0;t.e2.s=127;m.mfx.dep=0;m.dly.dep=0;
s.p.mk=SQMK.normMk(m);const ev=[[0,'on',60,100],[1,'off',60,0]];
const own=await SYNQUENZER.mkRender(s,ev,{sec:1.2,sr,seed:1});const A=an(own.l,261.6256,16);
await MKUI.ew.setOn(false);const ph=await SYNQUENZER.mkRender(s,ev,{sec:1.2,sr,seed:1});const B=an(ph.l,261.6256,16);await MKUI.ew.setOn(true);
let e0=0,e1=0;for(let k=1;k<=16;k++){e0+=A[k]*A[k];e1+=tru(k)**2;}const g=Math.sqrt(e0/e1),d=[];for(let k=1;k<=16;k++)d.push(20*Math.log10(A[k]/(tru(k)*g)));
let dp=0;for(let k=1;k<=16;k++)dp=Math.max(dp,Math.abs(20*Math.log10((B[k]+1e-9)/(A[k]+1e-9))));
return{d,dp,info:SYNQUENZER.mkInfo().waves};});
const mx=Math.max(...r.d.map(Math.abs)),md=r.d.map(Math.abs).sort((a,b)=>a-b)[8];
ok(mx<=2&&md<=1,'Neu-Synthese mit eigener Welle 1 (C4): Teiltöne 1–16 max '+mx.toFixed(2)+' dB, Median '+md.toFixed(2)+' dB gegen das wahre Spektrum');
ok(r.dp>3,'Platzhalter klingt anders (größte Abweichung '+r.dp.toFixed(1)+' dB) · Zustand danach: '+r.info);
ok(errs.length===0,'keine Konsolenfehler'+(errs.length?': '+errs.join(' | '):''));
await b.close();process.exit(fails?1:0);})();
