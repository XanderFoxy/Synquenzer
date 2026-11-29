// eine Konfiguration in frischem Prozess: Aufwaermen, dann 10 s mit 4 Stimmen; Ausgabe ms je Stimme (ohne Leerlauf)
const {render,load,sqmk}=require('./nrender.cjs');
const W=load(process.argv[2]);const M=sqmk(W.html);const cfg=process.argv[3],runs=+(process.argv[4]||3);
const chord=[48,55,60,64];const ev4=[];for(let t=0;t<10;t+=.5)for(const n of chord){ev4.push([t,'on',n,.8]);ev4.push([t+.45,'off',n]);}
const pm=f=>{const p=M.init(),T=p.t[0];T.f.cut=80;T.f.res=60;T.mix.o2=90;T.o2.w=1;f&&f(T);return M.normMk(p);};
const C={kern:pm(),f2ser:pm(T=>{T.f2.type=1;T.f2.cut=70;T.fr=1;}),f2par:pm(T=>{T.f2.type=4;T.f2.cut=70;T.fr=2;}),f2ind:pm(T=>{T.f2.type=3;T.f2.cut=70;T.fr=3;}),
 weich:pm(T=>{T.drv.typ=1;T.drv.amt=64;}),hart:pm(T=>{T.drv.typ=2;T.drv.amt=64;}),falter:pm(T=>{T.drv.typ=3;T.drv.amt=64;}),falter127:pm(T=>{T.drv.typ=3;T.drv.amt=127;}),falter32:pm(T=>{T.drv.typ=3;T.drv.amt=32;}),drvaus:pm(T=>{T.drv.typ=3;T.drv.amt=0;}),
 beides:pm(T=>{T.f2.type=1;T.f2.cut=70;T.fr=1;T.drv.typ=1;T.drv.amt=64;})};
const med=a=>Math.min(...a);
if(cfg==='va'){render(W,{eng:0,ev:[[0,'on',60,.8],[1,'off',60]],sec:1});const r=[];for(let i=0;i<runs;i++)r.push(render(W,{eng:0,ev:[[0,'on',60,.8],[9.9,'off',60]],sec:10}).cpu-render(W,{eng:0,ev:[],sec:10}).cpu);console.log(med(r).toFixed(2));}
else{render(W,{mk:C[cfg],ev:ev4.slice(0,40),sec:1.5});const r=[];for(let i=0;i<runs;i++){const a=render(W,{mk:C[cfg],ev:ev4,sec:10}).cpu,b=render(W,{mk:C[cfg],ev:[],sec:10}).cpu;r.push((a-b)/4);}console.log(med(r).toFixed(2));}
