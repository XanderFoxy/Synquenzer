const {render,load,sqmk}=require('./nrender.cjs');
const W=load(process.argv[2]);const M=sqmk(W.html);const cfg=process.argv[3];
const ev4=[];for(let t=0;t<10;t+=.5)for(const n of[48,55,60,64]){ev4.push([t,'on',n,.8]);ev4.push([t+.45,'off',n]);}
const pm=f=>{const p=M.init(),T=p.t[0];T.f.cut=80;T.f.res=60;T.mix.o2=90;T.o2.w=1;f&&f(T);return M.normMk(p);};
const C={kern:pm(),falter:pm(T=>{T.drv.typ=3;T.drv.amt=64;}),hart:pm(T=>{T.drv.typ=2;T.drv.amt=64;})};
let t=0;for(let i=0;i<4;i++){const r=render(W,{mk:C[cfg],ev:ev4,sec:10});if(i)t+=r.ms;}console.log(cfg,'ms je 10 s Render (4 Stimmen-Muster):',(t/3).toFixed(1));
