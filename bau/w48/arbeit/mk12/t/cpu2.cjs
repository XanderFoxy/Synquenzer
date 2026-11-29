// eine Konfiguration in frischem Prozess: Aufwaermen, dann 10 s; Ausgabe ms Rechenzeit (ohne Leerlauf)
const {render,load,sqmk}=require('./nrender.cjs');
const W=load(process.argv[2]);const M=sqmk(W.html);const cfg=process.argv[3],runs=+(process.argv[4]||3);
const ch4=[48,55,60,64],ch8=[36,43,48,52,55,60,64,67];
const evOf=ch=>{const e=[];for(let t=0;t<10;t+=.5)for(const n of ch){e.push([t,'on',n,.8]);e.push([t+.45,'off',n]);}return e;};
const pm=f=>{const p=M.init(),T=p.t[0];T.f.cut=80;T.f.res=60;T.mix.o2=90;T.o2.w=1;f&&f(T,p);return M.normMk(p);};
const C={kern:()=>[pm(),ch4],fmt:()=>[pm(T=>{T.o1.w=8;T.o1.c1=64;}),ch4],stimm:()=>[pm(T=>{T.o1.w=4;T.o1.c1=64;}),ch4],eg3:()=>[pm(T=>{T.p[0]={s:8,d:4,i:30};T.e3.d=60;}),ch4],
 k8:()=>[pm((T,p)=>{p.vmax=8;}),ch8],k4of8:()=>[pm(),ch8]};
const med=a=>Math.min(...a);const [mk,ch]=C[cfg]();const ev=evOf(ch);
render(W,{mk,ev:ev.slice(0,80),sec:1.5});const r=[];
for(let i=0;i<runs;i++){const a=render(W,{mk,ev,sec:10}).cpu,b=render(W,{mk,ev:[],sec:10}).cpu;r.push(a-b);}
console.log(med(r).toFixed(1));
