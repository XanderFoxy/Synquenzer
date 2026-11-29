const {render,load,sqmk}=require('./nrender.cjs');const A=require('./ana.cjs');
const W=load(process.argv[2]);const M=sqmk(W.html);const sr=48000;
const base=f=>{const p=M.init();const T=p.t[0];f&&f(T,p);return M.normMk(p);};
const hp=x=>{const y=Float64Array.from(x);for(let st=0;st<2;st++){const g=Math.tan(Math.PI*4000/sr),k=Math.SQRT2,a1=1/(1+g*(g+k)),a2=g*a1,a3=g*a2;let i1=0,i2=0;for(let i=0;i<y.length;i++){const v0=y[i],v3=v0-i2,v1=a1*i1+a2*v3,v2=i2+a2*i1+a3*v3;i1=2*v1-i1;i2=2*v2-i2;y[i]=v0-k*v1-v2;}}return y;};
const wE=(h,a,n)=>{let e=0;for(let i=a;i<a+n;i++)e+=h[i]*h[i];return 10*Math.log10(e/n+1e-30);};
const note=+(process.argv[3]||48);
const at=[];for(let i=0;i<=375;i++)at.push([.5+i*128/sr,{mkSet:{'t.0.o1.c1':Math.min(127,i*127/375)}}]);
const r=render(W,{mk:base(T=>{T.o1.w=8;T.o1.c1=0;}),ev:[[0,'on',note,.8],[2.4,'off',note]],sec:2.5,seed:1,at});const h=hp(r.l);
// statische Referenzen: max 2-ms-HF-Energie je Morph-Stelle
const ref=[];for(let c=0;c<=127;c+=8){const s=render(W,{mk:base(T=>{T.o1.w=8;T.o1.c1=c;}),ev:[[0,'on',note,.8],[.9,'off',note]],sec:1,seed:1}),hs=hp(s.l);let m=-1e9;for(let a=9600;a<38400;a+=48)m=Math.max(m,wE(hs,a,96));ref.push([c,m]);}
let worst=-1e9,wt=0;for(let a=24000;a<72000;a+=48){const t=(a-24000)/48000,c=Math.min(127,t*127);const lo=ref.filter(x=>Math.abs(x[0]-c)<=8).map(x=>x[1]);const R=Math.max(...lo);const e=wE(h,a,96)-R;if(e>worst){worst=e;wt=t;}}
console.log('Note',note,'Zug: groesste 2-ms-HF-Energie ueber der statischen Spitze der Nachbar-Vokale',worst.toFixed(1),'dB bei t=',wt.toFixed(3),'s');
