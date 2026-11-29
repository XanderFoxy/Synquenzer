// 4.99.0 MK10: Analyse mit synthetischen Aufnahmen (bekannte Wellen, eigene Kette, Rauschen) – Genauigkeit, r, Korrektur, Tabellen, Klang
const {open,sleep,chromium}=require('./lib.cjs');
(async()=>{
const b=await chromium.launch();let fails=0;const ok=(c,t)=>{console.log((c?'ok ':'FEHLER ')+t);if(!c)fails++;};
const {p,errs}=await open(b,'neu',428,926);
await p.evaluate(()=>{window.__api=SYNQUENZER.mkRec();});
const rs=await p.evaluate(()=>{const o={};for(let n=1;n<=64;n++){const r=MKTAB.r(n);if(r!==1)o[n]=r;}return o;});
console.log('MK2-r ≠ 1:',JSON.stringify(rs));
// Generator im Browser: 7 Töne C1…C7 (2 s an, 1 s Pause), Kette H(f), Pegel g, Rauschen
await p.evaluate(()=>{
window.__gen=function(kind,n,o){o=o||{};const sr=o.sr||48000,g=o.g||.35,on=2,pa=1,lead=.5,len=Math.round((lead+7*(on+pa))*sr),x=new Float32Array(len);
const H=f=>(1/Math.sqrt(1+Math.pow(f/9000,2)))*((f/10)/Math.sqrt(1+Math.pow(f/10,2)))*(1+.15*Math.sin(Math.log2(f)*1.7));
const tones=kind==='test'?[60]:[24,36,48,60,72,84,96];
tones.forEach((m,j)=>{const f=440*Math.pow(2,(m-69)/12),t0=Math.round((lead+j*(on+pa))*sr),N=Math.round(on*sr);
let r=1,A,P;if(kind==='saw'||kind==='test'){A=[0];P=[0];for(let k=1;k<=200;k++){A.push(2/(Math.PI*k));P.push(0);}}
else{r=MKTAB.r(n);const hh=MKTAB.harm(n,MKTAB.OCTF[j]),gg=MKTAB.norm(n,MKTAB.OCTF[j]);A=Array.from(hh.A,v=>v*gg);P=Array.from(hh.P);}
const ft=f/r;
for(let k=1;k<A.length;k++){const fk=k*ft;if(fk>.47*sr)break;const a=A[k]*g*H(fk);if(a<1e-7)continue;const om=2*Math.PI*fk/sr,c=Math.cos(om),s=Math.sin(om);let cr=Math.cos(P[k]),ci=Math.sin(P[k]);
for(let i=0;i<N;i++){const e=i<96?i/96:i>N-480?(N-i)/480:1;x[t0+i]+=a*ci*e;const t=cr*c-ci*s;ci=cr*s+ci*c;cr=t;}}
});
let z=12345;for(let i=0;i<len;i++){z=(z*1103515245+12345)>>>0;x[i]+=(z/4294967296-.5)*2e-4;}
return x;};
window.__sil=function(){const x=new Float32Array(10.2*48000);let z=7;for(let i=0;i<x.length;i++){z=(z*1103515245+12345)>>>0;x[i]=(z/4294967296-.5)*2e-4;}return x;};
});
const t0=Date.now();
const put=(k,kind,n)=>p.evaluate(([k,kind,n])=>{const x=kind==='sil'?__sil():__gen(kind,n);const t=performance.now();return __api.put(k,x,48000).then(r=>Object.assign(r,{ms:Math.round(performance.now()-t)}));},[k,kind,n]);
let r=await put(1,'test');ok(r.st!=='err','Pegel-Test: '+r.st+' '+r.why.join(' · '));
r=await put(2,'saw');ok(r.st==='ok','Bezug Säge: '+r.st+' '+r.why.join(' · ')+' ('+r.ms+' ms)');
r=await put(67,'sil');ok(r.st==='ok','Stille: '+r.st+' '+r.why.join(' · '));
const W=[1,5,3,24,28,34,35,60,61];
for(const n of W){r=await put(n+2,'wave',n);ok(r.st!=='err','Welle '+n+': '+r.st+' '+r.why.join(' · ')+' ('+r.ms+' ms)');}
const inf=await p.evaluate(()=>SYNQUENZER.mkRecInfo());
ok(JSON.stringify(inf.own.list)===JSON.stringify(W.slice().sort((a,b)=>a-b)),'eigene Wellen aktiv: '+inf.own.list.join(','));
for(const n of W)ok(Math.abs((inf.steps[n+2].r)-(rs[n]||1))<.01,'r W'+n+' = '+inf.steps[n+2].r+' (MK2 '+(rs[n]||1)+')');
// Genauigkeit: korrigierte eigene Teiltöne gegen die bekannte Welle (Teiltöne 1–16 relativ, und absolut)
const acc=await p.evaluate(W=>{const out=[];for(const n of W){const t=MKREC.Q.tabs.get(n);for(let j=0;j<7;j++){const o=t.oct[j];if(!o)continue;const hh=MKTAB.harm(n,MKTAB.OCTF[j]),g=MKTAB.norm(n,MKTAB.OCTF[j]);
let mx=0,md=[];const K=Math.min(16*Math.round(t.r>1.2?t.r:1),o.A.length-1);const top=Math.max(...Array.from(hh.A).slice(1,K+1).map(v=>v*g));
for(let k=1;k<=K;k++){const a=hh.A[k]*g;if(a<top*Math.pow(10,-40/20))continue;const d=Math.abs(20*Math.log10(o.A[k]/a));md.push(d);if(d>mx)mx=d;}
md.sort((a,b)=>a-b);out.push({n,j,mx:+mx.toFixed(3),med:+(md[md.length>>1]||0).toFixed(3),cnt:md.length});}}return out;},W);
const worst=acc.reduce((a,b)=>b.mx>a.mx?b:a);const med=acc.map(x=>x.med).sort((a,b)=>a-b)[acc.length>>1];
ok(worst.mx<=2&&med<=1,'Teiltöne 1–16 (≥ −40 dB): größte Abw. '+worst.mx+' dB (W'+worst.n+' '+['C1','C2','C3','C4','C5','C6','C7'][worst.j]+'), Median '+med+' dB');
console.log('je Oktave max:',acc.map(x=>'W'+x.n+'/'+x.j+':'+x.mx).join(' '));
// Bezug nach Korrektur: Säge = 1/n ± 0,5 dB (Teiltöne 1–20)
const sw=await p.evaluate(()=>{const st=MKREC.Q.steps[2],H=MKREC.Q.H;let mx=0;for(const t of st.res.tones){for(let k=1;k<=Math.min(20,t.A.length-1);k++){const a=t.A[k]/Math.pow(10,H(k*t.ft)/20),d=Math.abs(20*Math.log10(a/(2/(Math.PI*k))));if(d>mx)mx=d;}}return mx;});
ok(sw<=.5,'Bezug nach Korrektur: Säge = 2/(πn) ± '+sw.toFixed(3)+' dB (Teiltöne 1–20, alle Oktaven)');
// Klang: Speicherwelle mit eigener Tabelle gegen Platzhalter (gleiche Teiltöne → fast gleicher Klang); Platzhalter-Schalter bitgleich
const snd=await p.evaluate(async()=>{
const mkS=n=>{const s=factorySound(INIT_IDS.mk);const t=s.p.mk.t[0];t.o1.w=5;t.o1.c2=2*(n-1);t.f.cut=127;t.f.res=0;s.p.mk=SQMK.normMk(s.p.mk);return s;};
const ev=[[0,'on',48,.8],[1.2,'off',48],[0,'on',72,.8],[1.2,'off',72]];
const spec=x=>{const N=16384,o=Math.round(.3*48000),re=new Float64Array(N),im=new Float64Array(N);for(let i=0;i<N;i++)re[i]=x[o+i]*(.5-.5*Math.cos(2*Math.PI*i/N));
const T=(re,im)=>{for(let i=1,j=0;i<N;i++){let b=N>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){let t=re[i];re[i]=re[j];re[j]=t;t=im[i];im[i]=im[j];im[j]=t;}}for(let len=2;len<=N;len<<=1){const h=len>>1;for(let i=0;i<N;i+=len)for(let j=0;j<h;j++){const a=-2*Math.PI*j/len,c=Math.cos(a),s=Math.sin(a),k=i+j,l=k+h,tr=re[l]*c-im[l]*s,ti=re[l]*s+im[l]*c;re[l]=re[k]-tr;im[l]=im[k]-ti;re[k]+=tr;im[k]+=ti;}}};T(re,im);
const B=[];for(let f=63;f<16000;f*=Math.pow(2,1/3)){let e=0;const k0=Math.round(f/Math.pow(2,1/6)/48000*N),k1=Math.round(f*Math.pow(2,1/6)/48000*N);for(let k=k0;k<k1;k++)e+=re[k]*re[k]+im[k]*im[k];B.push(10*Math.log10(e+1e-30));}return B;};
const rms=(a,b)=>{const A=spec(a),Bb=spec(b),top=Math.max(...A);let m=0;for(let i=0;i<A.length;i++)if(A[i]>top-50)m=Math.max(m,Math.abs(A[i]-Bb[i]));return m;};
const out={};
for(const n of[5,61]){const A=await SYNQUENZER.mkRender(mkS(n),ev,{sec:1.5});MKOWN.setUse(false);await new Promise(r=>setTimeout(r,50));const B=await SYNQUENZER.mkRender(mkS(n),ev,{sec:1.5});MKOWN.setUse(true);await new Promise(r=>setTimeout(r,50));
let mx=0;for(let i=0;i<A.l.length;i++)mx=Math.max(mx,Math.abs(A.l[i]));out[n]={diffDb:+rms(B.l,A.l).toFixed(1),peak:+mx.toFixed(3)};}
const info=SYNQUENZER.mkInfo();out.waves=info.waves;out.own=info.own;return out;});
console.log('Klang eigen vs Platzhalter:',JSON.stringify(snd));
ok(snd[5].diffDb<=.5&&snd[61].diffDb<=1,'eigene Tabelle klingt wie die bekannte Welle: Terzbänder 63 Hz–16 kHz größte Abw. W5 '+snd[5].diffDb+' dB, W61 '+snd[61].diffDb+' dB');
ok(snd.waves==='gemischt'&&snd.own===W.length,'mkInfo().waves = '+snd.waves+' · own '+snd.own);
// Paket
const pk=await p.evaluate(async()=>{const r=await __api.pack();const o=JSON.parse(r.txt);const sum=o.pruefsumme;delete o.pruefsumme;const t=JSON.stringify(o);const h=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));const hex=[...new Uint8Array(h)].map(b=>b.toString(16).padStart(2,'0')).join('');
return{bytes:r.bytes,sumOk:hex===sum.wert,keys:Object.keys(o),n:o.wellen.length,raw:/"(x|samples|audio|pcm)"/.test(r.txt),w0:Object.keys(o.wellen[0]),ok0:Object.keys(o.wellen[0].okt.find(Boolean))};});
ok(pk.sumOk&&pk.bytes<=200000&&!pk.raw,'Wellen-Paket: '+pk.bytes+' B, Prüfsumme stimmt, '+pk.n+' Wellen, Felder '+pk.keys.join(',')+' / '+pk.w0.join(',')+' / '+pk.ok0.join(','));
// Neu laden: Fortschritt bleibt, eigene Wellen klingen nach dem Start wieder
await p.reload();await p.waitForFunction(()=>window.SYNQUENZER&&typeof S!=='undefined'&&S.tracks,null,{timeout:90000});await sleep(1500);
const re=await p.evaluate(async()=>{mkLoad();await MKOWN.boot();const a=MKOWN.info();const api=SYNQUENZER.mkRec();await api.reload();const i=SYNQUENZER.mkRecInfo();return{own:a.list,steps:Object.keys(i.steps).length,step:i.step};});
ok(re.own.length===W.length&&re.steps===W.length+3,'nach Neuladen: '+re.own.length+' eigene Wellen aktiv, '+re.steps+' Schritte gespeichert, weiter bei Schritt '+re.step);
console.log('Zeit',Date.now()-t0,'ms');
ok(errs.length===0,'keine Konsolenfehler '+errs.join(' | '));
await b.close();console.log(fails?'FEHLER: '+fails:'ALLE OK');process.exit(fails?1:0);
})().catch(e=>{console.error(e);process.exit(2);});
