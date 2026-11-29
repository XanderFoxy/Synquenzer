const {render,load,sqmk}=require('./nrender.cjs');const A=require('./ana.cjs');
const W=load(process.argv[2]);const M=sqmk(W.html);const sr=48000;
const base=f=>{const p=M.init();const T=p.t[0];f&&f(T,p);return M.normMk(p);};
const med=a=>{const b=a.slice().sort((x,y)=>x-y);return b[b.length>>1];};
function ein(x,i0){const rw=a=>A.rms(x,a,a+480),mp=[],mq=[];for(let a=i0-14400;a<i0-960;a+=240)mp.push(rw(a));for(let a=i0+9600;a<i0+24000;a+=240)mq.push(rw(a));
 const quiet=Math.min(med(mp),med(mq));let mn=1e9,at=0;for(let a=i0-240;a<i0+4800;a+=120){const r=rw(a);if(r<mn){mn=r;at=a;}}return[A.db(mn/quiet),(at-i0)/48];}
const six=[48,52,55,59,62,65],e6=six.map(n=>[0,'on',n,.8]).concat(six.map(n=>[1.6,'off',n]));
const cases=[['tv',{asg:1},{'t.0.asg':2},'Poly->Unison'],['tv',{asg:1},{'t.0.prio':1},'Prio Last->Low'],['tv',{asg:1},{'mode':1},'Single->Dual']];
if(process.argv[3])cases.push(['v',{vmax:8},{vmax:4},'vmax 8->4'],['v',{vmax:4},{vmax:8},'vmax 4->8']);
for(const [k,init,set,name] of cases){const x=render(W,{mk:base((T,p)=>{if(init.vmax)p.vmax=init.vmax;}),ev:e6,sec:1.8,seed:1,at:[[.8,{mkSet:set}]]});
 const i0=Math.round(.8*sr/128)*128;const [e,ms]=ein(x.l,i0);console.log(name,'M-EINBRUCH',e.toFixed(1),'dB bei',ms.toFixed(1),'ms');}
