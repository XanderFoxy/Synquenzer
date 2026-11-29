const {render,load,sqmk}=require('./nrender.cjs');
const W=load(process.argv[2]);const M=sqmk(W.html);
const base=f=>{const p=M.init();const T=p.t[0];f&&f(T,p);return M.normMk(p);};
for(const L of [0,1,2]){let n=0;const ev=[48,50,52,53,55,57,59,60].map((x,i)=>[.1+i*.01,'on',x,.8]);
 render(W,{mk:base((T,p)=>{p.vmax=8;}),patch:{mkLim:L},ev,sec:.5,seed:1,probe:(node,f)=>{if(f===19200)n=node.mk.tm[0].count();}});
 let d=0;render(W,{mk:base((T,p)=>{p.vmax=8;p.mode=1;}),patch:{mkLim:L},ev,sec:.5,seed:1,probe:(node,f)=>{if(f===19200)d=node.mk.tm[0].count()+'+'+node.mk.tm[1].count();}});
 console.log('mkLim',L,'Einzeln vmax 8:',n,'Stimmen; Dual:',d);}
