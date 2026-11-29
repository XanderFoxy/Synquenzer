const {render,load,sqmk}=require('./nrender.cjs');const vm=require('vm');
const W=load(process.argv[2]);const M=sqmk(W.html);
const ev4=[];for(let t=0;t<2;t+=.5)for(const n of[48,55,60,64]){ev4.push([t,'on',n,.8]);ev4.push([t+.45,'off',n]);}
const pm=f=>{const p=M.init(),T=p.t[0];T.f.cut=80;T.f.res=60;T.mix.o2=90;T.o2.w=1;f&&f(T);return M.normMk(p);};
const C={kern:pm(),weich:pm(T=>{T.drv.typ=1;T.drv.amt=64;}),hart:pm(T=>{T.drv.typ=2;T.drv.amt=64;}),falter:pm(T=>{T.drv.typ=3;T.drv.amt=64;}),falter127:pm(T=>{T.drv.typ=3;T.drv.amt=127;})};
const G=vm.runInContext('TGN',W.ctx);
for(const c in C){G[0]=0;G[1]=0;render(W,{mk:C[c],ev:ev4,sec:2});console.log(c.padEnd(10),'tg-Aufrufe',G[0]+G[1],'davon mit Wurzel',G[1],(G[1]/(G[0]+G[1])*100).toFixed(1)+' %');}
