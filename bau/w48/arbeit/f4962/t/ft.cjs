// Falter alt/neu: Abstand der Renders, Pegel und Helligkeit in 1er-Schritten, gefaltete Energie, Klicks bei Spruengen, NaN/Denormale
const {render,load,sqmk}=require('./nrender.cjs');const A=require('./ana.cjs');
const WA=load(process.argv[2]),WB=load(process.argv[3]);const MA=sqmk(WA.html),MB=sqmk(WB.html);const sr=48000,out={};
const mk=(M,f)=>{const p=M.init(),T=p.t[0];f(T,p);return M.normMk(p);};
const both=(f,o)=>[render(WA,Object.assign({mk:mk(MA,f)},o)),render(WB,Object.assign({mk:mk(MB,f)},o))];
const dist=(a,b)=>{let d=0,e=0,r=0;for(let i=0;i<a.l.length;i++){const x=a.l[i]-b.l[i],y=a.r[i]-b.r[i];d=Math.max(d,Math.abs(x),Math.abs(y));e+=x*x+y*y;r+=a.l[i]*a.l[i]+a.r[i]*a.r[i];}return{max:d,db:10*Math.log10(e/r+1e-300)};};
// 1) Abstand bei typischen Klaengen
{let wm=0,wd=-999;const L=[];for(const amt of[0,16,32,48,64,80,96,112,127])for(const w of[0,1,3]){const ev=[[0,'on',48,.9],[0,'on',55,.7],[0,'on',64,.8],[1,'off',48],[1,'off',55],[1,'off',64]];
 const [a,b]=both(T=>{T.o1.w=w;T.mix.o2=80;T.o2.w=1;T.f.cut=100;T.drv.typ=3;T.drv.amt=amt;},{ev,sec:1.4,seed:2});const d=dist(a,b);wm=Math.max(wm,d.max);wd=Math.max(wd,d.db);}
 out.abstand='max |d| '+wm.toExponential(2)+', Abstand hoechstens '+wd.toFixed(1)+' dB (27 Klaenge, DRIVE 0-127, Saege/Rechteck/Sinus + OSZ2)';}
// 2) Pegel und Schwerpunkt Sinus C4 in 1er-Schritten
{const ev=[[0,'on',60,.8],[1.15,'off',60]],N=1<<15,a0=9600;const s=(M,W,typ,amt)=>render(W,{mk:mk(M,T=>{T.o1.w=3;T.o1.c1=0;T.mix.o1=127;T.drv.typ=typ;T.drv.amt=amt;}),ev,sec:1.2,seed:1});
 const offA=A.rms(s(MA,WA,0,0).l,a0,a0+N),offB=A.rms(s(MB,WB,0,0).l,a0,a0+N);let pA=0,pB=0,mA=true,mB=true,lv=0,dc=0;const cA=[],cB=[];
 for(let amt=0;amt<=127;amt++){const ra=s(MA,WA,3,amt),rb=s(MB,WB,3,amt),ca=A.centroid(ra.l,a0,N,sr),cb=A.centroid(rb.l,a0,N,sr);
  if(ca<pA)mA=false;if(cb<pB)mB=false;pA=ca;pB=cb;cA.push(ca);cB.push(cb);lv=Math.max(lv,Math.abs(A.db(A.rms(rb.l,a0,a0+N)/offB)));dc=Math.max(dc,Math.abs(cb/ca-1));}
 out.hell='Schwerpunkt in 1er-Schritten 0..127: alt '+(mA?'monoton':'NICHT monoton')+', neu '+(mB?'monoton':'NICHT monoton')+' ('+Math.round(cB[0])+' -> '+Math.round(cB[64])+' -> '+Math.round(cB[127])+' Hz), Abweichung neu/alt hoechstens '+(dc*100).toFixed(3)+' %; Pegel neu gegen aus hoechstens '+lv.toFixed(2)+' dB';}
// 3) gefaltete Energie Saege C5 (B.6 Nr. 12) und Saege C6
{const L=[];for(const note of[72,84])for(const amt of[32,64,96,127]){const f0=440*Math.pow(2,(note-69)/12),ev=[[0,'on',note,.8],[1.55,'off',note]];const [a,b]=both(T=>{T.o1.w=0;T.mix.o1=127;T.drv.typ=3;T.drv.amt=amt;},{ev,sec:1.6,seed:1});
 L.push((note===72?'C5':'C6')+'/'+amt+': '+A.alias(a.l,f0,sr,9600).toFixed(1)+' -> '+A.alias(b.l,f0,sr,9600).toFixed(1));}out.alias=L.join(' · ')+' dB (alt -> neu)';}
// 4) Klicks: DRIVE-Spruenge, Patch-LFO auf Verzerrer, Typwechsel Falter<->hart, bei klingendem Akkord
{const hp=x=>{const y=Float64Array.from(x);for(let st=0;st<2;st++){const g=Math.tan(Math.PI*4000/sr),k=Math.SQRT2,a1=1/(1+g*(g+k)),a2=g*a1,a3=g*a2;let i1=0,i2=0;for(let i=0;i<y.length;i++){const v0=y[i],v3=v0-i2,v1=a1*i1+a2*v3,v2=i2+a2*i1+a3*v3;i1=2*v1-i1;i2=2*v2-i2;y[i]=v0-k*v1-v2;}}return y;};
 const med=a=>{const b=a.slice().sort((x,y)=>x-y);return b[b.length>>1];};
 const kl=(W,M,path,v1,v0)=>{const r=render(W,{mk:mk(M,T=>{T.mix.o2=60;T.o2.w=1;T.f.cut=110;T.drv.typ=path==='drv.typ'&&v1===3?2:3;T.drv.amt=v0==null?40:v0;}),ev:[[0,'on',74,.8],[0,'on',79,.8],[1.35,'off',74],[1.35,'off',79]],sec:1.4,seed:6,at:[[.6,{mkSet:{['t.0.'+path]:v1}}]]});
  const h=hp(r.l),i0=Math.round(.6*sr/128)*128,wE=(a,n)=>{let e=0;for(let i=a;i<a+n;i++)e+=h[i]*h[i];return 10*Math.log10(e/n+1e-30);};const pre=[],post=[];for(let a=i0-14400;a<i0-480;a+=96)pre.push(wE(a,96));for(let a=i0+4800;a<i0+19200;a+=96)post.push(wE(a,96));
  let w=-1e9;for(let a=i0-96;a<i0+2400;a+=48)w=Math.max(w,wE(a,96));const b=A.bad(r);return{k:w-Math.max(med(pre),med(post)),nan:b.nan,den:b.den};};
 const C=[['drv.amt',127,0],['drv.amt',0,127],['drv.amt',100,40],['drv.amt',127,64],['drv.typ',2,40],['drv.typ',3,40],['drv.typ',0,40]];const L=[];let wa=-99,wb=-99;
 for(const[p,v1,v0]of C){const a=kl(WA,MA,p,v1,v0),b=kl(WB,MB,p,v1,v0);wa=Math.max(wa,a.k);wb=Math.max(wb,b.k);L.push((p==='drv.typ'?'TYP '+(v1===3?'hart->Falter':v1===2?'Falter->hart':'Falter->aus'):'DRIVE '+v0+'->'+v1)+': '+a.k.toFixed(1)+'/'+b.k.toFixed(1));}
 out.klick='M-KLICK alt/neu (dB): '+L.join(', ')+'; schlechtester alt '+wa.toFixed(1)+', neu '+wb.toFixed(1);}
// 5) LFO -> Verzerrer (Patch) und Seq -> DRIVE: Abstand alt/neu
{const L=[];for(const f of[T=>{T.drv.typ=3;T.drv.amt=64;T.p[0]={s:4,d:9,i:63};T.l1.f=90;},T=>{T.drv.typ=3;T.drv.amt=50;T.seq.on=1;T.seq.q[0]={k:35,m:0,v:Array.from({length:16},(x,i)=>i*5-30)};}]){
 const [a,b]=both(f,{ev:[[0,'on',48,.8],[0,'on',60,.8],[1.9,'off',48],[1.9,'off',60]],sec:2,seed:5});const d=dist(a,b);L.push(d.max.toExponential(1)+' / '+d.db.toFixed(1)+' dB');}
 out.mod='Patch LFO1 -> VERZERRER, Seq -> DRIVE: max |d| / Abstand '+L.join(' · ');}
// 6) Sauberkeit: laute Eingaenge, Reso, Rauschen, alle Routings, DRIVE 0/64/127
{let nan=0,den=0,pk=0,c=0;for(const amt of[0,64,127])for(const fr of[0,1,2,3])for(const w of[0,2,5]){const r=render(WB,{mk:mk(MB,T=>{T.o1.w=w;T.mix.o1=127;T.mix.o2=127;T.mix.n=127;T.o2.w=2;T.f.res=127;T.f2.type=fr?1:0;T.f2.res=127;T.fr=fr;T.drv.typ=3;T.drv.amt=amt;}),ev:[[0,'on',24,1],[0,'on',96,1],[0,'on',60,1],[.4,'off',24],[.4,'off',96],[.4,'off',60]],sec:2,seed:8});
 const b=A.bad(r);nan+=b.nan;den+=b.den;pk=Math.max(pk,b.pk);c++;for(const v of r.node.mk.tm[0].V){for(const k of['du','dv','dc'])if(v[k]!==0&&Math.abs(v[k])<1e-30)den++;for(const x of v.dd)if(x!==0&&Math.abs(x)<1e-30)den++;if(!isFinite(v.du)||!isFinite(v.dv))nan++;}}
 out.sauber=c+' Kombinationen (alle Pegel 127, Rauschen 127, Reso 127, alle Routings, DRIVE 0/64/127): NaN '+nan+', Denormale '+den+', Spitze '+pk.toFixed(2);}
for(const k in out)console.log(k.padEnd(8),out[k]);require('fs').writeFileSync('ft.json',JSON.stringify(out,null,1));
