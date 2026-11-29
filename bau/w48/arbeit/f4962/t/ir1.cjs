// eine Konfiguration rendern (fuer Befehlszaehlung mit valgrind): argv html konfig sek
const {render,load,sqmk}=require('./nrender.cjs');
const W=load(process.argv[2]);const M=sqmk(W.html);const cfg=process.argv[3],SEC=+(process.argv[4]||4);
const ev4=[];for(let t=0;t<SEC;t+=.5)for(const n of[48,55,60,64]){ev4.push([t,'on',n,.8]);ev4.push([t+.45,'off',n]);}
const pm=f=>{const p=M.init(),T=p.t[0];T.f.cut=80;T.f.res=60;T.mix.o2=90;T.o2.w=1;f&&f(T);return M.normMk(p);};
const C={kern:pm(),hart:pm(T=>{T.drv.typ=2;T.drv.amt=64;}),weich:pm(T=>{T.drv.typ=1;T.drv.amt=64;}),falter:pm(T=>{T.drv.typ=3;T.drv.amt=64;}),falter127:pm(T=>{T.drv.typ=3;T.drv.amt=127;})};
render(W,{mk:C.kern,ev:ev4.slice(0,8),sec:.5});
if(cfg==='leer')render(W,{mk:C.kern,ev:[],sec:SEC});else render(W,{mk:C[cfg],ev:ev4,sec:SEC});
