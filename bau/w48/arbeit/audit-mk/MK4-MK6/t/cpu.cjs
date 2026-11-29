// CPU Node-Offline: VA-Stimme, MS 2000 4 Stimmen ohne/mit FX, mit 3 Seq Key Sync Stimme
const {render,load,sqmk}=require('./nrender.cjs');
const W=load(process.argv[2]);const M=sqmk(W.html);const cfg=process.argv[3],runs=+(process.argv[4]||3);
const ch4=[48,55,60,64];
const evOf=ch=>{const e=[];for(let t=0;t<10;t+=.5)for(const n of ch){e.push([t,'on',n,.8]);e.push([t+.45,'off',n]);}return e;};
const pm=f=>{const p=M.init(),T=p.t[0];T.f.cut=80;T.f.res=60;T.mix.o2=90;T.o2.w=1;f&&f(T,p);return M.normMk(p);};
const V=(a,b)=>Array.from({length:16},(_,i)=>Math.round(a+(b-a)*i/15));
const C={kern:()=>pm(),
fx:()=>pm((T,p)=>{p.mfx={type:2,spd:40,dep:100};p.dly={type:0,sync:1,time:64,note:5,dep:64};p.eq={lf:200,lg:6,hf:8000,hg:-4};}),
ens:()=>pm((T,p)=>{p.mfx={type:1,spd:40,dep:100};p.dly={type:0,sync:1,time:64,note:5,dep:64};p.eq={lf:200,lg:6,hf:8000,hg:-4};}),
seq:()=>pm((T,p)=>{T.seq={on:1,last:16,type:2,run:1,ks:2,res:3,q:[{k:11,m:0,v:V(-40,40)},{k:1,m:1,v:V(-12,12)},{k:16,m:0,v:V(30,-30)}]};})};
const med=a=>a.slice().sort((x,y)=>x-y)[Math.floor(a.length/2)];
if(cfg==='va'){render(W,{eng:0,ev:[[0,'on',60,.8],[1,'off',60]],sec:1});const r=[];for(let i=0;i<runs;i++)r.push(render(W,{eng:0,ev:[[0,'on',60,.8],[9.9,'off',60]],sec:10}).cpu-render(W,{eng:0,ev:[],sec:10}).cpu);console.log(med(r).toFixed(1));}
else{const mk=C[cfg]();const ev=evOf(ch4);render(W,{mk,ev:ev.slice(0,40),sec:1.5});const r=[];for(let i=0;i<runs;i++){const a=render(W,{mk,ev,sec:10}).cpu,b=render(W,{mk,ev:[],sec:10}).cpu;r.push(a-b);}console.log(med(r).toFixed(1));}
