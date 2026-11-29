const {render,load,sqmk}=require('./nrender.cjs');const A=require('./ana.cjs');
const W=load(process.argv[2]);const M=sqmk(W.html);
const base=f=>{const p=M.init();const T=p.t[0];f&&f(T,p);return M.normMk(p);};
for(const hv of [[90,100,110,120,124,127,124,118,110,104,98,90,84,78,70,60],[60,70,80,90,94,97,94,88,80,74,68,60,54,48,40,30]])
for(const w of [0,4,8]){const mk=base((T,p)=>{T.o1.w=w;T.o1.c1=40;p.mode=3;p.voc.hold=hv;p.voc.efs=127;});
 const r=render(W,{mk,ev:[[0,'on',48,.8],[1.9,'off',48]],sec:2,seed:1});console.log('hold',hv[0],'Welle',w,'Pegel',A.db(A.rms(r.l,24000,72000)).toFixed(1),'dBFS, Spitze',A.bad(r).pk.toFixed(2));}
