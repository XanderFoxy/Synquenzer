const {open,launch,sleep}=require('./lib.cjs');
(async()=>{const b=await launch();const {p,errs}=await open(b,428,926);
await p.evaluate(()=>{mkLoad();});
const res=await p.evaluate(async()=>{
const SR=48000,R=[39,50,65,80,125,185,270,350,430,530,630,780,950,1150,1380,1680,2070,2780,3800,5000,6400,8100,10510,12600];
function fft(re,im){const n=re.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){let x=re[i];re[i]=re[j];re[j]=x;x=im[i];im[i]=im[j];im[j]=x;}}
for(let len=2;len<=n;len<<=1){const h=len>>1,a=-2*Math.PI/len;const cw=Math.cos(a),sw=Math.sin(a);for(let i=0;i<n;i+=len){let c=1,s=0;for(let j=0;j<h;j++){const k=i+j,l=k+h,tr=re[l]*c-im[l]*s,ti=re[l]*s+im[l]*c;re[l]=re[k]-tr;im[l]=im[k]-ti;re[k]+=tr;im[k]+=ti;const c2=c*cw-s*sw;s=c*sw+s*cw;c=c2;}}}}
function welch(x,a,b,N){N=N||8192;const P=new Float64Array(N/2);let m=0;const re=new Float64Array(N),im=new Float64Array(N);
for(let s=a;s+N<=b;s+=N/2){for(let i=0;i<N;i++){const w=.5-.5*Math.cos(2*Math.PI*i/(N-1));re[i]=x[s+i]*w;im[i]=0;}fft(re,im);for(let k=0;k<N/2;k++)P[k]+=re[k]*re[k]+im[k]*im[k];m++;}
for(let k=0;k<N/2;k++)P[k]/=m;return P;}
const N=8192,bin=SR/N;
const bandE=(P,k)=>{const c=R[k+3],lo=Math.sqrt(R[k+2]*c),hi=Math.sqrt(c*R[k+4]);let e=0;for(let i=Math.ceil(lo/bin);i<=Math.floor(hi/bin);i++)e+=P[i];return e;};
const db=x=>10*Math.log10(x+1e-30);
const rms=(x,a,b)=>{let e=0;for(let i=a;i<b;i++)e+=x[i]*x[i];return Math.sqrt(e/(b-a));};
const base=f=>{const s=factorySound(INIT_IDS.mk);const m=s.p.mk;f(m,m.t[0]);s.p.mk=SQMK.normMk(m);return s;};
const sine=(f,sec,amp)=>{const n=Math.round(sec*SR),x=new Float32Array(n);for(let i=0;i<n;i++)x[i]=(amp||.5)*Math.sin(2*Math.PI*f*i/SR);return x;};
const noise=(sec,amp)=>{let s=12345;const n=Math.round(sec*SR),x=new Float32Array(n);for(let i=0;i<n;i++){s=(s*1103515245+12345)>>>0;x[i]=(amp||.3)*((s/4294967296)*2-1);}return x;};
const out={};
// MK7-01
out.m01=[];
for(const k of [1,3,6,9,12,14,16]){
 const snd=base((m,T)=>{m.mode=3;T.mix={o1:0,o2:0,n:127};m.voc.fs=0;m.voc.cut=0;m.voc.res=64;});
 const r=await SYNQUENZER.mkRender(snd,[[0,'on',60,.8],[2.9,'off',60]],{sec:3,inputs:{e2:sine(R[k+3],3,.3)}});
 const P=welch(r.l,SR*1,SR*2.8,N),e=j=>j>=1&&j<=16?bandE(P,j-1):null;
 const ek=db(e(k));out.m01.push({k,f:R[k+3],dk:+ek.toFixed(1),d1:[k-1,k+1].filter(j=>j>=1&&j<=16).map(j=>+(ek-db(e(j))).toFixed(1)),d3:[k-3,k+3].filter(j=>j>=1&&j<=16).map(j=>+(ek-db(e(j))).toFixed(1))});
}
// MK7-02 peaks via hold single band
const peak=(P,lo,hi)=>{let bi=0,bv=-1;for(let i=Math.ceil(lo/bin);i<=hi/bin;i++)if(P[i]>bv){bv=P[i];bi=i;}return bi*bin;};
out.m02=[];
for(const [k,fs,cut] of [[5,0,0],[8,0,0],[12,0,0],[8,1,0],[8,-2,0],[8,0,63],[8,0,32]]){
 const h=new Array(16).fill(0);h[k-1]=127;
 const snd=base((m,T)=>{m.mode=3;T.mix={o1:0,o2:0,n:127};m.voc.fs=fs;m.voc.cut=cut;m.voc.res=127;m.voc.efs=127;m.voc.hold=h;});
 const r=await SYNQUENZER.mkRender(snd,[[0,'on',60,.8],[2.9,'off',60]],{sec:3});
 const P=welch(r.l,SR*.5,SR*2.8,N);const exp=R[k+3+fs+(cut===63?2:cut===32?1:0)];
 const pk=peak(P,30,15000);out.m02.push({k,fs,cut,peak:+pk.toFixed(0),exp,err:+((pk/exp-1)*100).toFixed(1),lvl:+db(P.reduce((a,b)=>a+b,0)).toFixed(1)});
}
// MK7-03 hold via efs127: modulator 1 s then silence
{const mod=new Float32Array(SR*7);mod.set(noise(1,.3));
 const snd=base((m,T)=>{m.mode=3;T.mix={o1:0,o2:0,n:127};m.voc.efs=127;});
 const r=await SYNQUENZER.mkRender(snd,[[0,'on',60,.8],[6.9,'off',60]],{sec:7,inputs:{e2:mod}});
 const L=[];for(let s=1.5;s<6.5;s+=.5)L.push(+(20*Math.log10(rms(r.l,Math.round(s*SR),Math.round((s+.5)*SR))+1e-12)).toFixed(2));out.m03hold=L;
 const snd2=base((m,T)=>{m.mode=3;T.mix={o1:0,o2:0,n:127};m.voc.efs=64;});
 const r2=await SYNQUENZER.mkRender(snd2,[[0,'on',60,.8],[6.9,'off',60]],{sec:7,inputs:{e2:mod}});
 const L2=[];for(let s=.5;s<3;s+=.25)L2.push(+(20*Math.log10(rms(r2.l,Math.round(s*SR),Math.round((s+.25)*SR))+1e-12)).toFixed(1));out.m03efs64=L2;}
// MK7-04 gate
{const snd=base((m,T)=>{m.mode=3;T.mix={o1:0,o2:0,n:127};m.voc.th=64;m.voc.gs=20;});
 const r=await SYNQUENZER.mkRender(snd,[[0,'on',60,.8],[2.9,'off',60]],{sec:3,inputs:{e2:sine(1000,3,.0003)}});
 const snd0=base((m,T)=>{m.mode=3;T.mix={o1:0,o2:0,n:127};m.voc.th=0;});
 const r0=await SYNQUENZER.mkRender(snd0,[[0,'on',60,.8],[2.9,'off',60]],{sec:3,inputs:{e2:sine(1000,3,.0003)}});
 out.m04={gated:+(20*Math.log10(rms(r.l,SR,SR*2.5)+1e-12)).toFixed(1),open:+(20*Math.log10(rms(r0.l,SR,SR*2.5)+1e-12)).toFixed(1)};}
// MK7-05 HPF
{const hf=sine(9000,3,.3);const mk=(hpl,hpg,on)=>base((m,T)=>{m.mode=3;T.mix={o1:0,o2:0,n:0};m.voc.hpl=hpl;m.voc.hpg=hpg;});
 const ev=[[0,'on',60,.8],[2.9,'off',60]];
 const a=await SYNQUENZER.mkRender(mk(127,1),ev,{sec:3,inputs:{e2:hf}}),a0=await SYNQUENZER.mkRender(mk(127,1),[],{sec:3,inputs:{e2:hf}}),d=await SYNQUENZER.mkRender(mk(127,0),[],{sec:3,inputs:{e2:hf}}),z=await SYNQUENZER.mkRender(mk(0,0),ev,{sec:3,inputs:{e2:hf}});
 const L=r=>+(20*Math.log10(rms(r.l,SR,SR*2.5)/(.3/Math.SQRT2)+1e-12)).toFixed(1);
 out.m05={ena_voice:L(a),ena_novoice:L(a0),dis_novoice:L(d),hpl0:L(z)};}
// MK7-06 direct
{const nz=noise(3,.3);const snd=base((m,T)=>{m.mode=3;m.voc.dir=127;});const r=await SYNQUENZER.mkRender(snd,[],{sec:3,inputs:{e2:nz}});
 let best=0;for(let lag=0;lag<400;lag++){let sxy=0,sxx=0,syy=0;for(let i=SR;i<2*SR;i++){const x=nz[i-lag],y=r.l[i];sxy+=x*y;sxx+=x*x;syy+=y*y;}const c=sxy/Math.sqrt(sxx*syy+1e-30);if(c>best)best=c;}
 const snd0=base((m,T)=>{m.mode=3;m.voc.dir=0;});const r0=await SYNQUENZER.mkRender(snd0,[],{sec:3,inputs:{e2:nz}});
 out.m06={corr:+best.toFixed(3),dir0:+(20*Math.log10(rms(r0.l,SR,2*SR)+1e-12)).toFixed(1)};}
// MK7-07 channels
{const k=8;const h=new Array(16).fill(100);const mkS=f=>base((m,T)=>{m.mode=3;T.mix={o1:0,o2:0,n:127};m.voc.hold=h.slice();m.voc.efs=127;f(m);});
 const ev=[[0,'on',60,.8],[2.9,'off',60]];
 const r1=await SYNQUENZER.mkRender(mkS(m=>{}),ev,{sec:3}),r2=await SYNQUENZER.mkRender(mkS(m=>{m.voc.chl[k-1]=0;}),ev,{sec:3}),r3=await SYNQUENZER.mkRender(mkS(m=>{for(let j=0;j<16;j++)m.voc.chp[j]=-63;}),ev,{sec:3});
 const P1=welch(r1.l,SR*.5,SR*2.8,N),P2=welch(r2.l,SR*.5,SR*2.8,N);
 out.m07={bandOffDb:+(db(bandE(P2,k-1))-db(bandE(P1,k-1))).toFixed(1),rightAtL63:+(20*Math.log10(rms(r3.r,SR,2*SR)/rms(r3.l,SR,2*SR)+1e-12)).toFixed(1)};}
// MK7-08 chord 4 pitches, saw carrier
{const snd=base((m,T)=>{m.mode=3;T.o1.w=0;T.mix={o1:127,o2:0,n:0};m.voc.hold=new Array(16).fill(110);m.voc.efs=127;});
 const ev=[[0,'on',60,.8],[0,'on',64,.8],[0,'on',67,.8],[0,'on',71,.8],[2.9,'off',60],[2.9,'off',64],[2.9,'off',67],[2.9,'off',71]];
 const r=await SYNQUENZER.mkRender(snd,ev,{sec:3});const N2=32768,P=welch(r.l,SR*.5,SR*2.9,N2),b2=SR/N2;
 const f=[60,64,67,71].map(n=>440*Math.pow(2,(n-69)/12));const pk=f.map(x=>{const i=Math.round(x/b2);let m=0;for(let j=i-3;j<=i+3;j++)m=Math.max(m,P[j]);let bg=0,c=0;for(let j=i-40;j<i-10;j++){bg+=P[j];c++;}return +(db(m)-db(bg/c)).toFixed(1);});
 out.m08chord=pk;
 // waves audible as carrier
 out.m08waves={};for(const w of [0,1,2,3,4,5,6,7]){const s=base((m,T)=>{m.mode=3;T.o1.w=w;T.o1.c2=w===5?20:0;T.mix={o1:127,o2:0,n:0};m.voc.hold=new Array(16).fill(110);m.voc.efs=127;});
  const rr=await SYNQUENZER.mkRender(s,[[0,'on',60,.8],[1.9,'off',60]],{sec:2,inputs:w===7?{e1:noise(2,.3)}:undefined});out.m08waves[w]=+(20*Math.log10(rms(rr.l,SR*.5,SR*1.8)+1e-12)).toFixed(1);}
 // mixer EINGANG 1 (ins)
 const si=base((m,T)=>{m.mode=3;T.mix={o1:0,o2:0,n:0};m.voc.ins=127;m.voc.hold=new Array(16).fill(110);m.voc.efs=127;});
 const ri=await SYNQUENZER.mkRender(si,[[0,'on',60,.8],[1.9,'off',60]],{sec:2,inputs:{e1:noise(2,.3)}});out.m08ins=+(20*Math.log10(rms(ri.l,SR*.5,SR*1.8)+1e-12)).toFixed(1);
}
// MK7-09 wave Eingang synth
{const mk=c1=>base((m,T)=>{m.mode=0;T.o1={w:7,c1,c2:0};T.mix={o1:127,o2:0,n:0};});
 const e1=sine(440,2,.3),e2=sine(1000,2,.3);const ev=[[0,'on',60,.8],[1.9,'off',60]];
 const r0=await SYNQUENZER.mkRender(mk(0),ev,{sec:2,inputs:{e1,e2}}),r1=await SYNQUENZER.mkRender(mk(127),ev,{sec:2,inputs:{e1,e2}});
 const P0=welch(r0.l,SR*.5,SR*1.8,N),P1=welch(r1.l,SR*.5,SR*1.8,N);const at=(P,f)=>{const i=Math.round(f/bin);let m=0;for(let j=i-3;j<=i+3;j++)m+=P[j];return m;};
 out.m09={b0_sep:+(db(at(P0,440))-db(at(P0,1000))).toFixed(1),b127_sep:+(db(at(P1,1000))-db(at(P1,440))).toFixed(1)};
 const lp=base((m,T)=>{m.mode=0;T.o1={w:7,c1:0,c2:0};T.mix={o1:127,o2:0,n:0};T.f.cut=40;});const rl=await SYNQUENZER.mkRender(lp,ev,{sec:2,inputs:{e1}});
 out.m09lp=+(20*Math.log10(rms(rl.l,SR*.5,SR*1.8)/rms(r0.l,SR*.5,SR*1.8)+1e-12)).toFixed(1);
 const tr=base((m,T)=>{m.mode=0;T.o1={w:7,c1:0,c2:0};T.mix={o1:127,o2:0,n:0};T.trans=12;T.tune=30;});const rt=await SYNQUENZER.mkRender(tr,ev,{sec:2,inputs:{e1}});
 let mx=0;for(let i=SR/2;i<SR*1.8;i++)mx=Math.max(mx,Math.abs(rt.l[i]-r0.l[i]));out.m09transDiff=+(20*Math.log10(mx+1e-12)).toFixed(1);}
return out;});
console.log(JSON.stringify(res,null,1));console.log('errs',errs.slice(0,5));await b.close();})();
