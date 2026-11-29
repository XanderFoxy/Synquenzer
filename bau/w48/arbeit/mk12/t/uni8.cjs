const {render,load,sqmk}=require('./nrender.cjs');const A=require('./ana.cjs');
const W=load(process.argv[2]);const M=sqmk(W.html);const sr=48000;
const base=f=>{const p=M.init();const T=p.t[0];f&&f(T,p);return M.normMk(p);};
const hp=x=>{const y=Float64Array.from(x);for(let st=0;st<2;st++){const g=Math.tan(Math.PI*4000/sr),k=Math.SQRT2,a1=1/(1+g*(g+k)),a2=g*a1,a3=g*a2;let i1=0,i2=0;for(let i=0;i<y.length;i++){const v0=y[i],v3=v0-i2,v1=a1*i1+a2*v3,v2=i2+a2*i1+a3*v3;i1=2*v1-i1;i2=2*v2-i2;y[i]=v0-k*v1-v2;}}return y;};
for(const [vm,rel] of [[4,40],[8,40],[8,90]]){
 const ev=[];for(let k=0;k<8;k++){ev.push([.1+k*.15,'on',k%2?55:48,.8]);ev.push([.1+k*.15+.1,'off',k%2?55:48]);}
 const kills=[];const r=render(W,{mk:base((T,p)=>{p.vmax=vm;T.asg=2;T.udet=30;T.e2.r=rel;T.f.cut=70;}),ev,sec:1.6,seed:2,probe:(n)=>{let c=0;for(const v of n.mk.tm[0].V)if(v.on)c++;kills.push(c);}});
 const h=hp(r.l);const wE=(a)=>{let e=0;for(let i=a;i<a+96;i++)e+=h[i]*h[i];return 10*Math.log10(e/96+1e-30);};
 // Vergleich: hoechste 2-ms-HF-Energie an den Anschlaegen gegen die hoechste im gehaltenen Teil
 let on=-1e9,hold=-1e9;for(let k=0;k<8;k++){const i0=Math.round((.1+k*.15)*sr);for(let a=i0-96;a<i0+1440;a+=48)on=Math.max(on,wE(a));for(let a=i0+2400;a<i0+4000;a+=48)hold=Math.max(hold,wE(a));}
 console.log('vmax',vm,'Unison, Release',rel,': max Stimmen im Pool',Math.max(...kills),' Anschlag-HF gegen gehalten',(on-hold).toFixed(1),'dB');}
