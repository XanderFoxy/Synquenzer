const {render,load,sqmk}=require('./nrender.cjs');const A=require('./ana.cjs');
const W=load(process.argv[2]);const M=sqmk(W.html);
const mk=(c1,w)=>{const p=M.init();const T=p.t[0];T.o1.w=w==null?8:w;T.o1.c1=c1;return M.normMk(p);};
for(const note of [36,48,60,72,84,96]){
 const s=render(W,{mk:mk(0,0),ev:[[0,'on',note,.8],[1.9,'off',note]],sec:2,seed:1}),ls=A.rms(s.l,24000,72000);
 const row=[];for(const c1 of [0,32,64,95,127]){const r=render(W,{mk:mk(c1),ev:[[0,'on',note,.8],[1.9,'off',note]],sec:2,seed:1});row.push(A.db(A.rms(r.l,24000,72000)/ls).toFixed(1));}
 const f0=440*Math.pow(2,(note-69)/12);const al=[0,64,127].map(c1=>{const r=render(W,{mk:mk(c1),ev:[[0,'on',note,.8],[1.9,'off',note]],sec:2,seed:1});return A.alias(r.l,f0,48000,40000).toFixed(1);});
 console.log('Note',note,'Pegel a e i o u gg. Saege',row.join(' '),'| gefaltet a/i/u',al.join(' '));
}
