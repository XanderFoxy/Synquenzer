const {render,load,sqmk}=require('./nrender.cjs');const A=require('./ana.cjs');
const W=load(process.argv[2]);const M=sqmk(W.html);const sr=48000;
const base=f=>{const p=M.init();f(p.t[0]);return M.normMk(p);};
const hp=x=>{const y=Float64Array.from(x);for(let st=0;st<2;st++){const g=Math.tan(Math.PI*4000/sr),k=Math.SQRT2,a1=1/(1+g*(g+k)),a2=g*a1,a3=g*a2;let i1=0,i2=0;for(let i=0;i<y.length;i++){const v0=y[i],v3=v0-i2,v1=a1*i1+a2*v3,v2=i2+a2*i1+a3*v3;i1=2*v1-i1;i2=2*v2-i2;y[i]=v0-k*v1-v2;}}return y;};
const path=process.argv[3]||'fr',v1=+(process.argv[4]||3);
const mk=base(T=>{T.mix.o2=60;T.o2.w=1;T.f.cut=80;T.f2.type=1;T.f2.cut=70;T.fr=1;T.drv.amt=60;});
const r=render(W,{mk,ev:[[0,'on',48,.8],[1.35,'off',48]],sec:1.4,seed:6,at:[[.6,{mkSet:{['t.0.'+path]:v1}}]]});
const i0=Math.round(.6*sr/128)*128,h=hp(r.l);let s='';
for(let a=i0-960;a<i0+3000;a+=96){let e=0;for(let i=a;i<a+96;i++)e+=h[i]*h[i];s+=((a-i0)/48).toFixed(0)+'ms:'+(10*Math.log10(e/96)).toFixed(0)+' ';}
console.log(s);
let mx=0,at=0;for(let i=i0-480;i<i0+3000;i++){const d=Math.abs(r.l[i]-r.l[i-1]);if(d>mx){mx=d;at=i;}}console.log('max Sprung',mx.toFixed(5),'bei',((at-i0)/48).toFixed(2),'ms; typisch',(()=>{let m=0;for(let i=i0-9600;i<i0-480;i++)m=Math.max(m,Math.abs(r.l[i]-r.l[i-1]));return m.toFixed(5);})());
