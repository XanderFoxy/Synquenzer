// Einzelfall Formant: Fensterverlauf
const path=require('path');
process.argv[3]='none';
const src=require('fs').readFileSync(path.join(__dirname,'fpdsp.cjs'),'utf8').replace("const mode=process.argv[3]||'all';","const mode='none';module.exports={run,base,mute,S};");
const m=new module.constructor();m.paths=module.paths;m._compile(src,path.join(__dirname,'fpdsp_x.cjs'));
const {run,base,mute,S}=m.exports;
const cfg={
 fmt:T=>{S(T);T.o1.w=8;T.o1.c1=64;T.o1.c2=127;T.l1.f=127;},
 fmt0:T=>{S(T);T.o1.w=8;T.o1.c1=64;},
 saw:T=>{S(T);},
 hart:T=>{S(T);T.drv.typ=2;T.drv.amt=127;},
 bpf:T=>{S(T);T.f2.type=3;T.f2.res=127;T.f2.cut=80;T.fr=3;},
};
for(const k of (process.argv[4]||'fmt,fmt0,saw').split(',')){
 const rs=[];for(let i=0;i<3;i++)rs.push(run(base(cfg[k]),{notes:[36,48,60,72],sec:63,at:[[2,{mkSet:mute}]]}));
 const w=rs[0].win.map((_,j)=>Math.min(...rs.map(r=>r.win[j])));
 const ref=w[3],rat=[];for(let j=4;j<62;j++)rat.push(w[j]/ref);
 console.log(k,'ref',ref.toFixed(1),'max',Math.max(...rat).toFixed(2),'med',rat.slice().sort((a,b)=>a-b)[29].toFixed(2),'w0-3',Array.from(w.slice(0,4)).map(x=>x.toFixed(0)).join(' '),'w10,30,60',[w[10],w[30],w[60]].map(x=>x.toFixed(0)).join(' '),'den',rs[0].den);
}
