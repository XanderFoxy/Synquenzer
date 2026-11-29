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
 const P=welch(r.l,SR*1,SR*2.8,N),e=j=>j>=1&&j<=16?bandE(P,j):null;
 const ek=db(e(k));out.m01.push({k,f:R[k+3],dk:+ek.toFixed(1),d1:[k-1,k+1].filter(j=>j>=1&&j<=16).map(j=>+(ek-db(e(j))).toFixed(1)),d3:[k-3,k+3].filter(j=>j>=1&&j<=16).map(j=>+(ek-db(e(j))).toFixed(1))});
}
// MK7-07 channels
{const out7=[];for(const k of [2,8,15]){const h=new Array(16).fill(100);const mkS=f=>base((m,T)=>{m.mode=3;T.mix={o1:0,o2:0,n:127};m.voc.hold=h.slice();m.voc.efs=127;f(m);});
 const ev=[[0,'on',60,.8],[2.9,'off',60]];
 const r1=await SYNQUENZER.mkRender(mkS(m=>{}),ev,{sec:3}),r2=await SYNQUENZER.mkRender(mkS(m=>{m.voc.chl[k-1]=0;}),ev,{sec:3}),r3=await SYNQUENZER.mkRender(mkS(m=>{for(let j=0;j<16;j++)m.voc.chp[j]=-63;}),ev,{sec:3});
 const P1=welch(r1.l,SR*.5,SR*2.8,N),P2=welch(r2.l,SR*.5,SR*2.8,N);
 out.m07={bandOffDb:+(db(bandE(P2,k))-db(bandE(P1,k))).toFixed(1),rightAtL63:+(20*Math.log10(rms(r3.r,SR,2*SR)/rms(r3.l,SR,2*SR)+1e-12)).toFixed(1)};out7.push(Object.assign({k},out.m07));}out.m07=out7;}
return out;});
console.log(JSON.stringify(res,null,1));console.log('errs',errs.slice(0,5));await b.close();})();
