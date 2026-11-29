// MK12-03 (Hauptmessung): Huelle des Formant-Filters = Teiltonpegel des Ausgangs / Teiltonpegel der Glottis-Quelle (Rosenberg, oq wie im Worklet),
// Spitze je Formant: lokales Maximum der Teiltoene nahe F, parabolisch interpoliert (dB ueber log f)
const {render,load,sqmk}=require('./nrender.cjs');const A=require('./ana.cjs');const {env,peaks}=require('./lpc.cjs');
const W=load(process.argv[2]);const M=sqmk(W.html);const sr=48000;
const VOW={a:[730,1090,2440,3400],e:[530,1840,2480,3500],i:[270,2290,3010,3700],o:[570,840,2410,3300],u:[300,870,2240,3300]};
const mk=c1=>{const p=M.init();const T=p.t[0];T.o1.w=8;T.o1.c1=c1;return M.normMk(p);};
function src(f0,H){const oq=.6*Math.min(1,f0/261.6256),tp=.714*oq,tn=.286*oq,N=4096,y=[];for(let i=0;i<N;i++){const t=(i+.5)/N;y.push(t<tp?.5-.5*Math.cos(Math.PI*t/tp):t<oq?Math.cos(.5*Math.PI*(t-tp)/tn):0);}
 const P=[0];for(let h=1;h<=H;h++){let re=0,im=0;for(let i=0;i<N;i++){const a=2*Math.PI*h*i/N;re+=y[i]*Math.cos(a);im-=y[i]*Math.sin(a);}P.push(10*Math.log10(re*re+im*im));}return P;}
let worst=[0,0,0],ok=true;const out=[];const lp=[0,0,0];
for(const note of [36,48]){const f0=440*Math.pow(2,(note-69)/12),H=Math.floor(4200/f0),S=src(f0,H);
for(const [v,c1] of [['a',0],['e',31.75],['i',63.5],['o',95.25],['u',127]]){
 const r=render(W,{mk:mk(c1),ev:[[0,'on',note,.8],[1.9,'off',note]],sec:2,seed:1});
 const N=1<<15,P=A.spec(r.l,40000,N,'bh');
 const E=[];for(let h=1;h<=H;h++)E.push([Math.log(h*f0),10*Math.log10(A.harm(P,f0,h,sr,N)+1e-30)-S[h]]);
 const pk=[];for(let i=0;i<E.length;i++){const l=i?E[i-1][1]:-1e9,rr=i<E.length-1?E[i+1][1]:-1e9;if(E[i][1]>=l&&E[i][1]>=rr){
   if(i===0||i===E.length-1){pk.push(Math.exp(E[i][0]));continue;}
   const x0=E[i-1][0],x1=E[i][0],x2=E[i+1][0],y0=E[i-1][1],y1=E[i][1],y2=E[i+1][1],d=(x0-x1)*(x0-x2)*(x1-x2),a=(x2*(y1-y0)+x1*(y0-y2)+x0*(y2-y1))/d,b=(x2*x2*(y0-y1)+x1*x1*(y2-y0)+x0*x0*(y1-y2))/d;
   pk.push(Math.exp(a<0?Math.min(x2,Math.max(x0,-b/(2*a))):x1));}}
 const res=[];
 for(let k=0;k<3;k++){const F=VOW[v][k];let best=null;for(const f of pk)if(!best||Math.abs(f/F-1)<Math.abs(best/F-1))best=f;
  const e=best?Math.abs(best/F-1):1;res.push(Math.round(best)+' ('+(e*100).toFixed(1)+' %)');if(e>(k<2?.07:.10))ok=false;worst[k]=Math.max(worst[k],e);}
 const EL=env(r.l,24000,48000,48000,10,Math.exp(-2*Math.PI*50/9600),9600),PL=peaks(EL,150,4700,2);
 for(let k=0;k<3;k++){const F=VOW[v][k];const b=PL.reduce((a,f)=>Math.abs(f-F)<Math.abs(a-F)?f:a,1e9);lp[k]=Math.max(lp[k],Math.abs(b/F-1));}
 out.push((note===36?'C2 ':'C3 ')+v+': '+res.join(' / ')+'   Soll '+VOW[v].slice(0,3).join('/'));
}}
console.log(out.join('\n'));
console.log('MK12-03',ok?'OK':'FEHLER','groesste Abweichung F1 '+(worst[0]*100).toFixed(1)+' %, F2 '+(worst[1]*100).toFixed(1)+' %, F3 '+(worst[2]*100).toFixed(1)+' % · zum Vergleich LPC (10 Pole, 9,6 kHz, Vorbetonung ab 50 Hz): F1 '+(lp[0]*100).toFixed(1)+' %, F2 '+(lp[1]*100).toFixed(1)+' %, F3 '+(lp[2]*100).toFixed(1)+' %');
