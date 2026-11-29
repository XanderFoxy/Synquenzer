// CPU je Stimme im selben Prozess, Konfigurationen abwechselnd (gegen Drift der Maschine); Aufschlag je Runde gegen "kern" derselben Runde
// argv: html runden sek konfig...   Ausgabe: je Konfiguration Median und Minimum (ms/10 s je Stimme) und Aufschlag (Median, Minimum der Runden)
const {render,load,sqmk}=require('./nrender.cjs');
const W=load(process.argv[2]);const M=sqmk(W.html);const R=+process.argv[3]||15,SEC=+process.argv[4]||4,cfgs=process.argv.slice(5);
const ev4=[];for(let t=0;t<SEC;t+=.5)for(const n of[48,55,60,64]){ev4.push([t,'on',n,.8]);ev4.push([t+.45,'off',n]);}
const pm=f=>{const p=M.init(),T=p.t[0];T.f.cut=80;T.f.res=60;T.mix.o2=90;T.o2.w=1;f&&f(T);return M.normMk(p);};
const C={kern:pm(),weich:pm(T=>{T.drv.typ=1;T.drv.amt=64;}),hart:pm(T=>{T.drv.typ=2;T.drv.amt=64;}),falter:pm(T=>{T.drv.typ=3;T.drv.amt=64;}),
 falter0:pm(T=>{T.drv.typ=3;T.drv.amt=0;}),falter32:pm(T=>{T.drv.typ=3;T.drv.amt=32;}),falter96:pm(T=>{T.drv.typ=3;T.drv.amt=96;}),falter127:pm(T=>{T.drv.typ=3;T.drv.amt=127;}),
 f2ser:pm(T=>{T.f2.type=1;T.f2.cut=70;T.fr=1;}),beides:pm(T=>{T.f2.type=1;T.f2.cut=70;T.fr=1;T.drv.typ=3;T.drv.amt=64;})};
const all=['leer',...cfgs];const TM=process.env.WAND==='1'?'ms':'cpu';const one=c=>c==='leer'?render(W,{mk:C.kern,ev:[],sec:SEC})[TM]:render(W,{mk:C[c],ev:ev4,sec:SEC})[TM];
for(const c of all)one(c);for(const c of all)one(c);
const V={};for(const c of all)V[c]=[];
for(let r=0;r<R;r++){const ord=all.slice(r%all.length).concat(all.slice(0,r%all.length));const m={};for(const c of ord)m[c]=one(c);
 for(const c of cfgs)V[c].push((m[c]-m.leer)/4*10/SEC);}
const med=a=>{const b=a.slice().sort((x,y)=>x-y),n=b.length;return n%2?b[n>>1]:(b[n/2-1]+b[n/2])/2;};
const out={};for(const c of cfgs){const q=V[c].map((x,i)=>x/V.kern[i]-1);out[c]={med:med(V[c]),min:Math.min(...V[c]),aMed:med(q)*100,aMin:Math.min(...q)*100,aMax:Math.max(...q)*100};
 console.log(c.padEnd(10),'med',out[c].med.toFixed(1).padStart(6),'min',out[c].min.toFixed(1).padStart(6),'ms/10s je Stimme',c==='kern'?'':' Aufschlag je Runde: Median '+out[c].aMed.toFixed(1)+' %, Minimum '+out[c].aMin.toFixed(1)+' %, Maximum '+out[c].aMax.toFixed(1)+' %');}
if(process.env.JSON)require('fs').writeFileSync(process.env.JSON,JSON.stringify(out));
