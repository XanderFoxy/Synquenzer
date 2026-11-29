const {open,launch,sleep}=require('./lib.cjs');
(async()=>{const b=await launch();const {p,errs}=await open(b,428,926);
await p.evaluate(()=>{mkLoad();});
const res=await p.evaluate(async()=>{
const SR=48000;const rms=(x,a,b)=>{let e=0;for(let i=a;i<b;i++)e+=x[i]*x[i];return Math.sqrt(e/(b-a));};
const base=f=>{const s=factorySound(INIT_IDS.mk);const m=s.p.mk;f(m,m.t[0]);s.p.mk=SQMK.normMk(m);return s;};
const out=[];const ev=[[0,'on',60,.8],[2.9,'off',60]];
for(const k of [2,8,15]){
 const mk=(c)=>base((m,T)=>{m.mode=3;T.mix={o1:0,o2:0,n:127};const h=new Array(16).fill(0);h[k-1]=110;m.voc.hold=h;m.voc.efs=127;m.voc.chl[k-1]=c;});
 const a=await SYNQUENZER.mkRender(mk(127),ev,{sec:3}),z=await SYNQUENZER.mkRender(mk(0),ev,{sec:3}),h=await SYNQUENZER.mkRender(mk(64),ev,{sec:3});
 const s0=base((m,T)=>{m.mode=3;T.mix={o1:0,o2:0,n:127};const h=new Array(16).fill(0);h[k-1]=110;m.voc.hold=h;m.voc.efs=127;});
 out.push({k,norm:s0.p.mk.voc.chl.slice(0,4),lvl127:+(20*Math.log10(rms(a.l,SR,2.5*SR))).toFixed(1),lvl0rel:+(20*Math.log10(rms(z.l,SR,2.5*SR)/rms(a.l,SR,2.5*SR)+1e-12)).toFixed(1),lvl64rel:+(20*Math.log10(rms(h.l,SR,2.5*SR)/rms(a.l,SR,2.5*SR)+1e-12)).toFixed(1)});
}
const m=base((m)=>{m.mode=3;m.voc.chl[3]=0;});out.push({normChl:m.p.mk.voc.chl});
return out;});
console.log(JSON.stringify(res));console.log('errs',errs.slice(0,5));await b.close();})();
