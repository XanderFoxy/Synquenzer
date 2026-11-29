const {render,load,sqmk}=require('./nrender.cjs');
const W=load(process.argv[2]);const M=sqmk(W.html);
const chord=[48,55,60,64];const ev=[];for(let t=0;t<10;t+=.5)for(const n of chord){ev.push([t,'on',n,.8]);ev.push([t+.45,'off',n]);}
function med(a){a=a.slice().sort((x,y)=>x-y);return a[a.length>>1];}
const pm=M.init();pm.t[0].f.cut=80;pm.t[0].f.res=60;pm.t[0].mix.o2=90;pm.t[0].o2.w=1;
const run=(o,n)=>{const r=[];for(let i=0;i<n;i++)r.push(render(W,o).ms);return med(r);};
// 1 VA-Stimme: eine Note gehalten
const ev1=[[0,'on',60,.8],[9.9,'off',60]];
const va=run({eng:0,ev:ev1,sec:10},5),mk1=run({mk:M.normMk(pm),ev:ev1,sec:10},5),mk4=run({mk:M.normMk(pm),ev,sec:10},5);
console.log('VA 1 Stimme',va.toFixed(1),'ms; MK 1 Stimme',mk1.toFixed(1),'ms =',(mk1/va).toFixed(2),'x; MK 4 Stimmen',mk4.toFixed(1),'ms =',(mk4/va).toFixed(2),'x VA');
