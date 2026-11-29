// MK4 Effekte: Abnahmen MK4-01 … MK4-14 per mkRender (OfflineAudioContext + App-Worklet), nur lesen
const {launch,open,sleep}=require('./lib.cjs');
(async()=>{
const b=await launch();const {ctx,p,errs}=await open(b,428,926);
const out=await p.evaluate(async()=>{
const R={};const SR=48000;
const base=()=>JSON.parse(JSON.stringify(INIT_SYNTH.find(x=>x.id==='f-init-am')));
const withMk=(f)=>{const s=base();f(s.p.mk);return s;};
const imp=(n,at)=>{const a=new Float32Array(n);a[at||0]=1;return a;};
let seed=12345;const rnd=()=>{seed=(seed*1103515245+12345)>>>0;return seed/4294967296*2-1;};
const noise=n=>{const a=new Float32Array(n);for(let i=0;i<n;i++)a[i]=rnd()*.25;return a;};
const rms=(a,s,e)=>{let x=0;for(let i=s;i<e;i++)x+=a[i]*a[i];return Math.sqrt(x/(e-s));};
const db=x=>20*Math.log10(Math.max(1e-12,x));
// FFT (radix 2)
function fft(re,im){const n=re.length;for(let i=1,j=0;i<n;i++){let bit=n>>1;for(;j&bit;bit>>=1)j^=bit;j^=bit;if(i<j){[re[i],re[j]]=[re[j],re[i]];[im[i],im[j]]=[im[j],im[i]];}}
for(let len=2;len<=n;len<<=1){const ang=-2*Math.PI/len,wr=Math.cos(ang),wi=Math.sin(ang);for(let i=0;i<n;i+=len){let ur=1,ui=0;for(let j=0;j<len/2;j++){const a=i+j,b2=a+len/2,tr=re[b2]*ur-im[b2]*ui,ti=re[b2]*ui+im[b2]*ur;re[b2]=re[a]-tr;im[b2]=im[a]-ti;re[a]+=tr;im[a]+=ti;const t=ur*wr-ui*wi;ui=ur*wi+ui*wr;ur=t;}}}}
const mag=(x,N)=>{const re=new Float64Array(N),im=new Float64Array(N);for(let i=0;i<Math.min(N,x.length);i++)re[i]=x[i];fft(re,im);const m=new Float64Array(N/2);for(let i=0;i<N/2;i++)m[i]=Math.hypot(re[i],im[i]);return m;};
const fxR=async(s,inp,o)=>SYNQUENZER.mkRender(s,[],Object.assign({sec:(o&&o.sec)||1,fxIn:inp},o||{}));
// MK4-01: dep 0 = trocken bitgleich (Impuls + Note)
{const ev=[[0.05,'on',48,.8],[0.6,'off',48]];
const ref=await SYNQUENZER.mkRender(base(),ev,{sec:1});
const res=[];
for(const t of[0,1,2]){const s=withMk(m=>{m.mfx.type=t;m.mfx.dep=0;m.mfx.spd=90;m.dly.dep=0;m.dly.type=t;m.eq.lg=0;m.eq.hg=0;m.eq.lf=100;m.eq.hf=8000;});
const r=await SYNQUENZER.mkRender(s,ev,{sec:1});let mx=0;for(let i=0;i<r.l.length;i++){mx=Math.max(mx,Math.abs(r.l[i]-ref.l[i]),Math.abs(r.r[i]-ref.r[i]));}res.push(mx);}
R['MK4-01 dep0 max|Δ| je Typ']=res;}
// MK4-02 Cho/Flg: eingefrorener LFO, Impulsantwort
{const N=8192;const out={};
for(const dep of[40,100]){const ds=[];for(const ph of[0,.25,.5]){const s=withMk(m=>{m.mfx.type=0;m.mfx.dep=dep;});
const r=await fxR(s,{l:imp(N),r:imp(N)},{fxFrz:ph,sec:.3});const M=mag(r.l,N);
let mx=0,mn=1e9;for(let k=Math.round(300/SR*N);k<Math.round(12000/SR*N);k++){mx=Math.max(mx,M[k]);mn=Math.min(mn,M[k]);}
// erster Kerbabstand: erstes Minimum
let fmin=0,m0=1e9;for(let k=1;k<Math.round(12000/SR*N);k++){if(M[k]<m0){m0=M[k];fmin=k*SR/N;}}
ds.push({ph,depth:+db(mx/mn).toFixed(2),firstMinHz:Math.round(fmin)});}
out[dep]=ds;}
R['MK4-02 Cho/Flg Kerbtiefe (dB) je LFO-Phase']=out;}
// MK4-03 Ensemble: Kreuzkorrelation nass L/R, Pegel
{const n=48000;const x=noise(n);const s=withMk(m=>{m.mfx.type=1;m.mfx.dep=127;});
const r=await fxR(s,{l:x,r:x},{sec:1});const w=.5;
const wl=new Float32Array(n),wr=new Float32Array(n);for(let i=0;i<n;i++){wl[i]=(r.l[i]-(1-w)*x[i])/w;wr[i]=(r.r[i]-(1-w)*x[i])/w;}
let sxy=0,sx=0,sy=0;for(let i=4800;i<n;i++){sxy+=wl[i]*wr[i];sx+=wl[i]*wl[i];sy+=wr[i]*wr[i];}
R['MK4-03 Ensemble Korrelation nass L/R']=+(sxy/Math.sqrt(sx*sy)).toFixed(3);
R['MK4-03 Ensemble Pegel L/R gegen trocken dB']=[+db(rms(r.l,4800,n)/rms(x,4800,n)).toFixed(2),+db(rms(r.r,4800,n)/rms(x,4800,n)).toFixed(2)];}
// MK4-04 Phaser: Kerben, Wanderung
{const N=16384;const res=[];for(const ph of[0,.125,.25,.375,.5,.625,.75,.875]){const s=withMk(m=>{m.mfx.type=2;m.mfx.dep=127;});
const r=await fxR(s,{l:imp(N),r:imp(N)},{fxFrz:ph,sec:.4});const M=mag(r.l,N);
let mx=0;for(let k=Math.round(50/SR*N);k<Math.round(16000/SR*N);k++)mx=Math.max(mx,M[k]);
const notches=[];for(let k=Math.round(40/SR*N);k<Math.round(16000/SR*N);k++){if(M[k]<M[k-1]&&M[k]<=M[k+1]){const d=db(mx/M[k]);if(d>=12)notches.push([Math.round(k*SR/N),+d.toFixed(1)]);}}
let deep=null;for(const x of notches)if(!deep||x[1]>deep[1])deep=x;
res.push({ph,n12:notches.length,notches:notches.slice(0,6),deep});}
R['MK4-04 Phaser']=res;}
// MK4-05 Stereo-Delay 1/8 bei 120 BPM
{const n=48000*3;const res={};
for(const dep of[64,127]){const s=withMk(m=>{m.dly.type=0;m.dly.sync=1;m.dly.note=5;m.dly.dep=dep;});
const r=await fxR(s,{l:imp(n,0),r:imp(n,0)},{sec:3,bpm:120});
const pk=(a,c)=>{let i=0,v=0;for(let k=c-200;k<c+200;k++)if(Math.abs(a[k])>v){v=Math.abs(a[k]);i=k;}return[i,v];};
const e=[];for(let q=1;q<=8;q++){const [i,v]=pk(r.l,q*12000);const [ir,vr]=pk(r.r,q*12000);e.push({i,ir,db:+db(v).toFixed(2)});}
let mx=0;for(let k=0;k<n;k++)mx=Math.max(mx,Math.abs(r.l[k]),Math.abs(r.r[k]));
res[dep]={echos:e,peak:+mx.toFixed(4)};}
R['MK4-05 Stereo-Delay']=res;}
// MK4-06 Cross (Impuls nur links) und L/R (mono)
{const n=48000*2;const res={};
for(const [t,nm,mono] of[[1,'Cross',false],[2,'L/R',true]]){const s=withMk(m=>{m.dly.type=t;m.dly.sync=1;m.dly.note=5;m.dly.dep=100;});
const r=await fxR(s,{l:imp(n,0),r:mono?imp(n,0):new Float32Array(n)},{sec:2,bpm:120});
const seq=[];for(let q=1;q<=5;q++){const c=q*12000;let el=0,er=0;for(let k=c-50;k<c+50;k++){el+=r.l[k]*r.l[k];er+=r.r[k]*r.r[k];}seq.push((el>er?'L':'R')+' '+(db(Math.sqrt(Math.max(el,er)))-db(Math.sqrt(Math.max(1e-24,Math.min(el,er))))).toFixed(0)+'dB');}
res[nm]=seq;}
R['MK4-06']=res;}
// MK4-07 Zeit ohne Sync 0/64/127
{const res=[];for(const tm of[0,64,127]){const s=withMk(m=>{m.dly.type=0;m.dly.sync=0;m.dly.time=tm;m.dly.dep=64;});
const n=Math.round(48000*2);const r=await fxR(s,{l:imp(n,0),r:imp(n,0)},{sec:2});
const exp=.001*Math.pow(2,10.45*tm/127)*SR;let i=-1,v=0;for(let k=1;k<n;k++){if(Math.abs(r.l[k])>v){v=Math.abs(r.l[k]);i=k;}}
// erstes Echo: Max nach Index 1
res.push({tm,expMs:+(exp/48).toFixed(2),gotMs:+(i/48).toFixed(2),errPct:+(100*(i-exp)/exp).toFixed(2)});}
R['MK4-07 Zeit']=res;}
// MK4-14 lange Sync-Noten
{const res=[];for(const [bpm,note,beats] of[[120,14,4],[120,13,3],[60,14,4],[60,13,3],[40,14,4],[40,13,3]]){
const s=withMk(m=>{m.dly.type=0;m.dly.sync=1;m.dly.note=note;m.dly.dep=64;});const sec=beats*60/bpm;const n=Math.round((sec+.3)*SR);
const r=await fxR(s,{l:imp(n,0),r:imp(n,0)},{sec:sec+.3,bpm});const exp=Math.round(sec*SR);let i=-1,v=0;for(let k=exp-500;k<Math.min(n,exp+500);k++){if(Math.abs(r.l[k])>v){v=Math.abs(r.l[k]);i=k;}}
res.push({bpm,note:note===14?'1/1':'3/4',expS:+sec.toFixed(3),err:i-exp,db:+db(v).toFixed(2)});}
R['MK4-14 lange Noten (Fehler in Samples)']=res;}
// MK4-09 EQ
{const N=65536;const res={};
const sL=withMk(m=>{m.eq.lf=100;m.eq.lg=12;});const rL=await fxR(sL,{l:imp(N),r:imp(N)},{sec:1.4});const ML=mag(rL.l,N);
const g=(M,f)=>+db(M[Math.round(f/SR*N)]).toFixed(2);
res.low={'25Hz':g(ML,25),'100Hz':g(ML,100),'400Hz':g(ML,400),'1kHz':g(ML,1000)};
const sH=withMk(m=>{m.eq.hf=8000;m.eq.hg=-12;});const rH=await fxR(sH,{l:imp(N),r:imp(N)},{sec:1.4});const MH=mag(rH.l,N);
res.high={'16kHz':g(MH,16000),'8kHz':g(MH,8000),'2kHz':g(MH,2000)};
R['MK4-09 EQ dB']=res;}
// MK4-14 Puffer: 0 Byte vor erstem dep>0 (Live-Engine)
{const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');await new Promise(r=>setTimeout(r,1500));
const b0=SYNQUENZER.mkInfo().fxBytes;SYNQUENZER.mkSet(i,'dly.dep',40);await new Promise(r=>setTimeout(r,800));const b1=SYNQUENZER.mkInfo().fxBytes;
R['MK4-14 Puffer vorher/nachher Bytes']=[b0,b1];}
return R;});
console.log(JSON.stringify(out,null,1));console.log('Konsolenfehler:',errs.length?errs:'keine');
await ctx.close();await b.close();
})().catch(e=>{console.error(e);process.exit(1);});
