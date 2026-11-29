// MK12-03: Spitzen der Spektralhuelle (LPC) je Vokal bei C2 und C3
const {render,load,sqmk}=require('./nrender.cjs');const {env,peaks}=require('./lpc.cjs');
const W=load(process.argv[2]);const M=sqmk(W.html);
const VOW={a:[730,1090,2440,3400],e:[530,1840,2480,3500],i:[270,2290,3010,3700],o:[570,840,2410,3300],u:[300,870,2240,3300]};
const mk=c1=>{const p=M.init();const T=p.t[0];T.o1.w=8;T.o1.c1=c1;return M.normMk(p);};
let worst=[0,0,0],ok=true;const out=[];
for(const note of [36,48])for(const [v,c1] of [['a',0],['e',31.75],['i',63.5],['o',95.25],['u',127]]){
 const r=render(W,{mk:mk(c1),ev:[[0,'on',note,.8],[1.9,'off',note]],sec:2,seed:1});
 const E=env(r.l,24000,48000,48000,10,Math.exp(-2*Math.PI*50/9600),9600),P=peaks(E,150,4700,2),res=[];
 for(let k=0;k<3;k++){const F=VOW[v][k];let best=null;for(const f of P)if(!best||Math.abs(f/F-1)<Math.abs(best/F-1))best=f;
  const e=best?Math.abs(best/F-1):1;res.push(best?Math.round(best)+' ('+(e*100).toFixed(1)+' %)':'-');if(e>(k<2?.07:.10))ok=false;worst[k]=Math.max(worst[k],e);}
 out.push((note===36?'C2 ':'C3 ')+v+': '+res.join(' / ')+'   Soll '+VOW[v].slice(0,3).join('/'));
}
console.log(out.join('\n'));console.log('MK12-03',ok?'OK':'FEHLER','groesste Abweichung F1 '+(worst[0]*100).toFixed(1)+' %, F2 '+(worst[1]*100).toFixed(1)+' %, F3 '+(worst[2]*100).toFixed(1)+' %');
