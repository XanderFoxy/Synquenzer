const {render,load,sqmk}=require('./nrender.cjs');const A=require('./ana.cjs');
const W=load(process.argv[2]);const M=sqmk(W.html);
const base=f=>{const p=M.init();const T=p.t[0];f&&f(T,p);return M.normMk(p);};
const cnt=n=>{let c=0;for(const tm of n.mk.tm)for(const v of tm.V)if(v.on&&!v.ghost)c++;return c;};
// Vocoder mit vmax 8: 8 Tasten
{const ev=[];for(let k=0;k<8;k++)ev.push([0,'on',48+k*3,.8]);
 let n8=0;render(W,{mk:base((T,p)=>{p.mode=3;p.vmax=8;p.voc.hold=Array(16).fill(100);}),ev,sec:.5,probe:(node,f)=>{if(f===19200)n8=cnt(node);}});
 let n4=0;render(W,{mk:base((T,p)=>{p.mode=3;p.vmax=4;p.voc.hold=Array(16).fill(100);}),ev,sec:.5,probe:(node,f)=>{if(f===19200)n4=cnt(node);}});
 console.log('Vocoder vmax 8: 8 Tasten ->',n8,'Stimmen; vmax 4 ->',n4);}
// Begrenzer Stufe 2 mit vmax 8
{const ev=[];for(let k=0;k<8;k++)ev.push([0.1,'on',48+k*2,.8]);let n=0;
 render(W,{mk:base((T,p)=>{p.vmax=8;}),ev,sec:.6,at:[[0,{mkLim:2}]],probe:(node,f)=>{if(f===24000)n=cnt(node);}});console.log('Begrenzer Stufe 2, vmax 8, 8 Tasten ->',n,'Stimmen');}
// MK11-04 Balance 127: F1-Anteil >= 40 dB unten (F2 zu, F1 offen)
{const ev=[[0,'on',48,.8],[0.9,'off',48]];
 const a=render(W,{mk:base(T=>{T.f.cut=100;}),ev,sec:1,seed:2});
 const b=render(W,{mk:base(T=>{T.f.cut=100;T.f2.type=1;T.f2.cut=0;T.fr=2;T.fbal=127;}),ev,sec:1,seed:2});
 const c=render(W,{mk:base(T=>{T.f.cut=0;T.f2.type=1;T.f2.cut=100;T.fr=2;T.fbal=0;}),ev,sec:1,seed:2});
 const ra=A.rms(a.l,4800,40000);console.log('Balance 127 mit F2 zu: F1-Rest',A.db(A.rms(b.l,4800,40000)/ra).toFixed(1),'dB; Balance 0 mit F1 zu: F2-Rest',A.db(A.rms(c.l,4800,40000)/ra).toFixed(1),'dB');}
