// MK6: Wellenfolge (offline), Key Sync Stimme/Aus (live), SCHRITTE-Anzeige mit laufendem Song (rAF, longtask); MK4-07/08 M-KLICK grob
const {launch,open,sleep}=require('./lib.cjs');
(async()=>{const b=await launch();const [w,h]=[926,428];const {ctx,p,errs,T}=await open(b,w,h);await T.tap(w/2,h/3);await sleep(300);
const out=await p.evaluate(async()=>{
const R={};const SR=48000;const sl=ms=>new Promise(r=>setTimeout(r,ms));try{await AU.ctx.resume();}catch(e){}
const base=()=>JSON.parse(JSON.stringify(INIT_SYNTH.find(x=>x.id==='f-init-am')));
const withMk=f=>{const s=base();f(s.p.mk,s.p.mk.t[0]);return s;};
function fft(re,im){const n=re.length;for(let i=1,j=0;i<n;i++){let bit=n>>1;for(;j&bit;bit>>=1)j^=bit;j^=bit;if(i<j){[re[i],re[j]]=[re[j],re[i]];[im[i],im[j]]=[im[j],im[i]];}}
for(let len=2;len<=n;len<<=1){const ang=-2*Math.PI/len,wr=Math.cos(ang),wi=Math.sin(ang);for(let i=0;i<n;i+=len){let ur=1,ui=0;for(let j=0;j<len/2;j++){const a=i+j,b2=a+len/2,tr=re[b2]*ur-im[b2]*ui,ti=re[b2]*ui+im[b2]*ur;re[b2]=re[a]-tr;im[b2]=im[a]-ti;re[a]+=tr;im[a]+=ti;const t=ur*wr-ui*wi;ui=ur*wi+ui*wr;ur=t;}}}}
const spec=(x,s,N)=>{const re=new Float64Array(N),im=new Float64Array(N);for(let i=0;i<N;i++){const w=.5-.5*Math.cos(2*Math.PI*i/N);re[i]=(x[s+i]||0)*w;}fft(re,im);const m=new Float64Array(N/2);for(let i=0;i<N/2;i++)m[i]=Math.log10(1e-9+Math.hypot(re[i],im[i]));return m;};
const corr=(a,b)=>{let ma=0,mb=0;for(let i=0;i<a.length;i++){ma+=a[i];mb+=b[i];}ma/=a.length;mb/=b.length;let x=0,y=0,z=0;for(let i=0;i<a.length;i++){x+=(a[i]-ma)*(b[i]-mb);y+=(a[i]-ma)**2;z+=(b[i]-mb)**2;}return x/Math.sqrt(y*z);};
// MK6-08 Wellenfolge: Speicherwelle, SEQ1 → STEUER 2, Stufe, 1/8 (Schritt 0,25 s bei 120)
{const vals=[0,20,40,60,80,100,0,0,0,0,0,0,0,0,0,0];
const s=withMk((m,T)=>{T.o1.w=5;T.o1.c2=0;T.f.cut=127;T.e2.s=127;T.seq.on=1;T.seq.res=6;T.seq.q[0].k=5;T.seq.q[0].m=1;T.seq.q[0].v=vals;});
const ev=[[0.1,'on',48,.8],[1.7,'off',48]];const r=await SYNQUENZER.mkRender(s,ev,{sec:1.8,bpm:120});
const res=[];for(let k=0;k<6;k++){const one=withMk((m,T)=>{T.o1.w=5;T.o1.c2=vals[k];T.f.cut=127;T.e2.s=127;});const r1=await SYNQUENZER.mkRender(one,ev,{sec:1.8,bpm:120});
const N=4096,st=Math.round((0.1+k*.25+.1)*SR);const a=spec(r.l,st,N),b1=spec(r1.l,st,N);
// Gegenprobe: Welle des Nachbarschritts
const one2=withMk((m,T)=>{T.o1.w=5;T.o1.c2=vals[(k+1)%6];T.f.cut=127;T.e2.s=127;});const r2=await SYNQUENZER.mkRender(one2,ev,{sec:1.8,bpm:120});const b2=spec(r2.l,st,N);
res.push({schritt:k+1,welle:Math.floor(vals[k]/2)+1,korrEigen:+corr(a,b1).toFixed(3),korrNachbar:+corr(a,b2).toFixed(3)});}
R['MK6-08 Wellenfolge']=res;}
// MK4-07 / MK4-08 grob: HF-Energie (Hochpass ~4 kHz, 2-ms-Fenster) um den Wechsel gegen ruhige Fenster
{const n=SR*3;const sine=new Float32Array(n);for(let i=0;i<n;i++)sine[i]=.3*Math.sin(2*Math.PI*220*i/SR);
const hf=x=>{const y=new Float32Array(x.length);let a=0,b=0;const c=Math.exp(-2*Math.PI*4000/SR);for(let i=0;i<x.length;i++){a=c*a+(1-c)*x[i];y[i]=x[i]-a;}return y;};
const win=(y,s)=>{let e=0;for(let i=s;i<s+96;i++)e+=y[i]*y[i];return e;};
const test=async(s,at)=>{const r=await SYNQUENZER.mkRender(s,[],{sec:3,bpm:120,fxIn:{l:sine,r:sine},at});const y=hf(r.l);const tc=Math.round(1.5*SR);
let ref=0;for(let s0=Math.round(.9*SR);s0<Math.round(1.4*SR);s0+=96)ref=Math.max(ref,win(y,s0));let mx=0;for(let s0=tc-480;s0<tc+Math.round(.2*SR);s0+=48)mx=Math.max(mx,win(y,s0));return +(10*Math.log10(mx/ref)).toFixed(1);};
const sTime=withMk(m=>{m.dly.type=0;m.dly.sync=0;m.dly.time=64;m.dly.dep=90;});
R['MK4-07 ZEIT 64→90 bei laufendem Echo: HF-Anstieg dB']=await test(sTime,[[1.5,{mkSet:{'dly.time':90}}]]);
const sT=withMk(m=>{m.dly.type=0;m.dly.sync=1;m.dly.note=5;m.dly.dep=90;});
R['MK4-08 Tempo 120→90 bei laufendem Echo: HF-Anstieg dB']=await test(sT,[[1.5,{tempo:{bpm:90,start:null}}]]);
R['MK4-14 Tempo 120→40 (1/1): HF-Anstieg dB']=await test(withMk(m=>{m.dly.type=0;m.dly.sync=1;m.dly.note=14;m.dly.dep=90;}),[[1.5,{tempo:{bpm:40,start:null}}]]);
R['Referenz: ohne Wechsel dB']=await test(sT,[]);}
// Live: Key Sync Stimme / Aus
const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');await sl(1500);
for(const [k,v] of[['t.0.seq.on',1],['t.0.seq.res',3],['t.0.seq.q.0.k',11],['t.0.seq.ks',2],['t.0.seq.last',16]])SYNQUENZER.mkSet(i,k,v);
{const last={};SYNQUENZER.keyOn(60,.8,'a');await sl(300);SYNQUENZER.keyOn(67,.8,'b');for(let k=0;k<12;k++){const s=SYNQUENZER.mkScope(i);if(s&&s.voices)for(const v of s.voices)if(v.seqStep.length)last[v.note]=v.seqStep[v.seqStep.length-1];await sl(25);}
SYNQUENZER.keyOff(60,'a');SYNQUENZER.keyOff(67,'b');await sl(300);R['MK6-05 Stimme: letzter Schritt je Note (0,3 s versetzt)']=last;}
{SYNQUENZER.mkSet(i,'t.0.seq.ks',0);SYNQUENZER.play();await sl(1200);const res=[];
for(let r=0;r<2;r++){SYNQUENZER.keyOn(60,.8,'c');await sl(150+r*370);const s=SYNQUENZER.mkScope(i);const now=AU.ctx.currentTime;const beat=t2b(now-(AU.outLat||0));const st=s&&s.seq?s.seq[0].step:null;
res.push({beat:+beat.toFixed(2),schritt:st,erwartet:Math.floor(((beat%4)+4)%4/.25)+1});SYNQUENZER.keyOff(60,'c');await sl(400);}
SYNQUENZER.stop();R['MK6-05 Aus: Schritt gegen Song-Schlag']=res;}
return R;});
console.log(JSON.stringify(out,null,1));
// SCHRITTE-Anzeige mit laufendem Song
await p.evaluate(()=>{openEditor();});await sleep(1500);
const perf=await p.evaluate(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));MKUI.viewOpen('schritte');await sl(500);const lt=[];try{new PerformanceObserver(l=>{for(const e of l.getEntries())lt.push(e.duration);}).observe({entryTypes:['longtask']});}catch(e){}
SYNQUENZER.play();SYNQUENZER.keyOn(60,.8,'d');await sl(300);const fr=[];let last=performance.now(),go=true;const raf=()=>{const n=performance.now();fr.push(n-last);last=n;if(go)requestAnimationFrame(raf);};requestAnimationFrame(raf);await sl(5000);go=false;SYNQUENZER.keyOff(60,'d');SYNQUENZER.stop();
const fs=fr.slice(2).sort((a,b)=>a-b);return{fpsMed:+(1000/fs[Math.floor(fs.length/2)]).toFixed(1),fps5:+(1000/fs[Math.floor(fs.length*.95)]).toFixed(1),longtasks:lt.length,view:MKUI.panelInfo().view};});
console.log('MK6-12 SCHRITTE-Anzeige',JSON.stringify(perf));
console.log('errs',errs);await ctx.close();await b.close();})().catch(e=>{console.error(e);process.exit(1);});
