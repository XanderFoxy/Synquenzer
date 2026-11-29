// MK12-03 dicht: Huelle des Formant-Filters (Ausgang/Glottis) aus mehreren Grundtoenen um C2 bzw. C3 (+-2 HT, Fein +-50 ct) -> dichte Stuetzstellen
const {render,load,sqmk}=require('./nrender.cjs');const A=require('./ana.cjs');
const W=load(process.argv[2]);const M=sqmk(W.html);const sr=48000;
const VOW={a:[730,1090,2440,3400],e:[530,1840,2480,3500],i:[270,2290,3010,3700],o:[570,840,2410,3300],u:[300,870,2240,3300]};
const mk=(c1,tune)=>{const p=M.init();const T=p.t[0];T.o1.w=8;T.o1.c1=c1;T.tune=tune;return M.normMk(p);};
const SC={};function src(f0,H){const oq=.6*Math.min(1,f0/261.6256),tp=.714*oq,tn=.286*oq,N=2048,y=[];for(let i=0;i<N;i++){const t=(i+.5)/N;y.push(t<tp?.5-.5*Math.cos(Math.PI*t/tp):t<oq?Math.cos(.5*Math.PI*(t-tp)/tn):0);}
 const P=[0];for(let h=1;h<=H;h++){let re=0,im=0;const c=Math.cos(2*Math.PI*h/N),s=-Math.sin(2*Math.PI*h/N);let pr=1,pi=0;for(let i=0;i<N;i++){re+=y[i]*pr;im+=y[i]*pi;const w=pr*c-pi*s;pi=pr*s+pi*c;pr=w;}P.push(10*Math.log10(re*re+im*im));}return P;}
let worst=[0,0,0],ok=true;const out=[];
for(const base of [36,48])for(const [v,c1] of [['a',0],['e',31.75],['i',63.5],['o',95.25],['u',127]]){
 const pts=[];
 for(let dn=-2;dn<=1;dn++)for(const tu of[-50,-25,0,25]){const note=base+dn,f0=440*Math.pow(2,(note+tu/100-69)/12),H=Math.floor(4200/f0),S=src(f0,H);
  const r=render(W,{mk:mk(c1,tu),ev:[[0,'on',note,.8],[1,'off',note]],sec:1.05,seed:1}),N=1<<15,P=A.spec(r.l,12000,N,'bh');
  for(let h=1;h<=H;h++)pts.push([h*f0,10*Math.log10(A.harm(P,f0,h,sr,N)+1e-30)-S[h]]);}
 pts.sort((a,b)=>a[0]-b[0]);
 // Glaetten: gleitender Median ueber 3 Punkte, dann lokale Maxima mit Parabel
 const E=pts.map((p,i)=>{const w=pts.slice(Math.max(0,i-1),i+2).map(x=>x[1]).sort((a,b)=>a-b);return[Math.log(p[0]),w[w.length>>1]];});
 const pk=[];for(let i=2;i<E.length-2;i++){if(E[i][1]>=E[i-1][1]&&E[i][1]>=E[i+1][1]&&E[i][1]>=E[i-2][1]&&E[i][1]>=E[i+2][1]){
   const x0=E[i-1][0],x1=E[i][0],x2=E[i+1][0],y0=E[i-1][1],y1=E[i][1],y2=E[i+1][1],d=(x0-x1)*(x0-x2)*(x1-x2);let xm=x1;
   if(Math.abs(d)>1e-12){const a=(x2*(y1-y0)+x1*(y0-y2)+x0*(y2-y1))/d,b=(x2*x2*(y0-y1)+x1*x1*(y2-y0)+x0*x0*(y1-y2))/d;if(a<0)xm=Math.min(x2,Math.max(x0,-b/(2*a)));}pk.push(Math.exp(xm));}}
 const res=[];for(let k=0;k<3;k++){const F=VOW[v][k];let best=null;for(const f of pk)if(!best||Math.abs(f/F-1)<Math.abs(best/F-1))best=f;
  const e=best?Math.abs(best/F-1):1;res.push(Math.round(best)+' ('+(e*100).toFixed(1)+' %)');if(e>(k<2?.07:.10))ok=false;worst[k]=Math.max(worst[k],e);}
 out.push((base===36?'um C2 ':'um C3 ')+v+': '+res.join(' / ')+'   Soll '+VOW[v].slice(0,3).join('/'));
}
console.log(out.join('\n'));console.log('MK12-03',ok?'OK':'FEHLER','groesste Abweichung F1 '+(worst[0]*100).toFixed(1)+' %, F2 '+(worst[1]*100).toFixed(1)+' %, F3 '+(worst[2]*100).toFixed(1)+' %');
