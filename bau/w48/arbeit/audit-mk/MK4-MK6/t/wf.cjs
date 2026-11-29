const {launch,open,sleep}=require('./lib.cjs');
(async()=>{const b=await launch();const {ctx,p,errs}=await open(b,926,428);
const out=await p.evaluate(async()=>{const SR=48000;
const base=()=>JSON.parse(JSON.stringify(INIT_SYNTH.find(x=>x.id==='f-init-am')));const withMk=f=>{const s=base();f(s.p.mk,s.p.mk.t[0]);return s;};
function fft(re,im){const n=re.length;for(let i=1,j=0;i<n;i++){let bit=n>>1;for(;j&bit;bit>>=1)j^=bit;j^=bit;if(i<j){[re[i],re[j]]=[re[j],re[i]];[im[i],im[j]]=[im[j],im[i]];}}
for(let len=2;len<=n;len<<=1){const ang=-2*Math.PI/len,wr=Math.cos(ang),wi=Math.sin(ang);for(let i=0;i<n;i+=len){let ur=1,ui=0;for(let j=0;j<len/2;j++){const a=i+j,b2=a+len/2,tr=re[b2]*ur-im[b2]*ui,ti=re[b2]*ui+im[b2]*ur;re[b2]=re[a]-tr;im[b2]=im[a]-ti;re[a]+=tr;im[a]+=ti;const t=ur*wr-ui*wi;ui=ur*wi+ui*wr;ur=t;}}}}
const spec=(x,s,N)=>{const re=new Float64Array(N),im=new Float64Array(N);for(let i=0;i<N;i++){const w=.5-.5*Math.cos(2*Math.PI*i/N);re[i]=(x[s+i]||0)*w;}fft(re,im);const m=new Float64Array(N/2);for(let i=0;i<N/2;i++)m[i]=Math.log10(1e-9+Math.hypot(re[i],im[i]));return m;};
const corr=(a,b)=>{let ma=0,mb=0;for(let i=0;i<a.length;i++){ma+=a[i];mb+=b[i];}ma/=a.length;mb/=b.length;let x=0,y=0,z=0;for(let i=0;i<a.length;i++){x+=(a[i]-ma)*(b[i]-mb);y+=(a[i]-ma)**2;z+=(b[i]-mb)**2;}return x/Math.sqrt(y*z);};
const vals=[0,20,40,60,80,100,0,0,0,0,0,0,0,0,0,0];const ev=[[0.1,'on',48,.8],[1.7,'off',48]];
const s=withMk((m,T)=>{T.o1.w=5;T.o1.c2=0;T.f.cut=127;T.e2.s=127;T.seq.on=1;T.seq.res=6;T.seq.q[0].k=5;T.seq.q[0].m=1;T.seq.q[0].v=vals;});
const r=await SYNQUENZER.mkRender(s,ev,{sec:1.8,bpm:120});const N=4096;const out={};
for(const k of[4,5]){const st=Math.round((0.1+k*.25+.1)*SR),a=spec(r.l,st,N);const best=[];for(let c=60;c<=110;c+=2){const one=withMk((m,T)=>{T.o1.w=5;T.o1.c2=c;T.f.cut=127;T.e2.s=127;});const r1=await SYNQUENZER.mkRender(one,ev,{sec:1.8,bpm:120});best.push([c,Math.floor(c/2)+1,+corr(a,spec(r1.l,st,N)).toFixed(3)]);}
best.sort((x,y)=>y[2]-x[2]);out['Schritt '+(k+1)]=best.slice(0,4);}
// Doppel-Render gleicher Einzelklang: deterministisch?
const one=withMk((m,T)=>{T.o1.w=5;T.o1.c2=80;T.f.cut=127;T.e2.s=127;});const x1=await SYNQUENZER.mkRender(one,ev,{sec:1.8,bpm:120}),x2=await SYNQUENZER.mkRender(one,ev,{sec:1.8,bpm:120});let d=0;for(let i=0;i<x1.l.length;i++)d=Math.max(d,Math.abs(x1.l[i]-x2.l[i]));out.det=d;
return out;});console.log(JSON.stringify(out));console.log(errs);await ctx.close();await b.close();})();
