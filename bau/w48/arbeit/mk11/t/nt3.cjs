// MK11-09 CPU (Node-Offline): je Stimme gegen MS 2000 ohne Filter 2/Drive und gegen 1 VA-Stimme aus demselben Lauf
const {render,load,sqmk}=require('./nrender.cjs');
const W=load(process.argv[2]);const M=sqmk(W.html);
const chord=[48,55,60,64];const ev4=[];for(let t=0;t<10;t+=.5)for(const n of chord){ev4.push([t,'on',n,.8]);ev4.push([t+.45,'off',n]);}
const med=a=>{a=a.slice().sort((x,y)=>x-y);return a[a.length>>1];};
const pm=f=>{const p=M.init(),T=p.t[0];T.f.cut=80;T.f.res=60;T.mix.o2=90;T.o2.w=1;f&&f(T);return M.normMk(p);};
const C={kern:pm(),f2ser:pm(T=>{T.f2.type=1;T.f2.cut=70;T.fr=1;}),f2par:pm(T=>{T.f2.type=4;T.f2.cut=70;T.fr=2;}),f2ind:pm(T=>{T.f2.type=3;T.f2.cut=70;T.fr=3;}),
 weich:pm(T=>{T.drv.typ=1;T.drv.amt=64;}),hart:pm(T=>{T.drv.typ=2;T.drv.amt=64;}),falter:pm(T=>{T.drv.typ=3;T.drv.amt=64;}),
 beides:pm(T=>{T.f2.type=1;T.f2.cut=70;T.fr=1;T.drv.typ=1;T.drv.amt=64;})};
const R={};const runs=+(process.argv[3]||5);
for(let r=0;r<runs;r++){
  (R.va=R.va||[]).push(render(W,{eng:0,ev:[[0,'on',60,.8],[9.9,'off',60]],sec:10}).ms);
  (R.leer=R.leer||[]).push(render(W,{mk:C.kern,ev:[],sec:10}).ms);
  for(const k in C)(R[k]=R[k]||[]).push(render(W,{mk:C[k],ev:ev4,sec:10}).ms);
}
const m={};for(const k in R)m[k]=med(R[k]);
const per=k=>(m[k]-m.leer)/4,base=per('kern'),va=m.va-m.leer;
console.log('VA 1 Stimme',va.toFixed(1),'ms/10s; MS 2000 je Stimme',base.toFixed(1),'ms =',(base/va).toFixed(2),'x VA');
for(const k in C){if(k==='kern')continue;console.log(k.padEnd(7),'je Stimme',per(k).toFixed(1),'ms  +'+((per(k)/base-1)*100).toFixed(1)+' % gegen ohne;',(per(k)/va).toFixed(2),'x VA');}
require('fs').writeFileSync('nt3.json',JSON.stringify({m,va,base},null,1));
