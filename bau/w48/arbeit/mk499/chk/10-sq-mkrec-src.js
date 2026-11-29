
/* 4.99.0 Wellen aufnehmen (MK10 Abschnitt 1): Aufnahme-Seite, Ersatzweg ueber Dateien, Analyse, Wellen-Paket. Alles bleibt im Geraet. */
const MKREC=(function(){
'use strict';
const PLAY='OCTAVE SHIFT −2: C1 · C2 · C3 · C4 – dann OCTAVE SHIFT +1: C5 · C6 · C7 · jeden Ton 2 s halten, 1 s Pause';
const STEPS=[{k:'pegel',t:'Pegel-Test',n:1,h:['C4 halten (2 s)','am Mischpult den GAIN-Regler von Kanal 1 drehen, bis die Anzeige grün ist']},
{k:'ref',t:'Bezug: Säge',n:7,h:['OSC1 WAVE: 1. Stellung (Säge)','OSC1 CONTROL 1 = 0 · CONTROL 2 = 0']}];
for(let w=1;w<=64;w++)STEPS.push({k:'sw'+w,t:'Speicherwelle '+w,n:7,w,h:['OSC1 WAVE: 6. Stellung (Speicherwellen)','OSC1 CONTROL 2 auf '+w]});
STEPS.push({k:'stille',t:'Stille',n:0,sec:10,h:['10 s keine Taste drücken','das ist das Grundrauschen der Aufnahme']});
const NS=STEPS.length,RS=[1,1.49831,2],CF=j=>440*Math.pow(2,(24+12*j-69)/12),CN=j=>'C'+(j+1);
const db=v=>v>1e-12?20*Math.log10(v):-240,dbs=v=>(v<=-150?'–∞':(v>0?'+':'')+v.toFixed(1).replace('.',','));
const Z={open:false,el:null,u:null,cur:0,rows:{},st:null,inp:{label:'',ec:false,ns:false,agc:false,ch:0,sr:0},warn:false,gum:0,err:null,
c:null,src:null,cap:null,sink:null,live:false,rec:null,lv:{pk:-240,rms:-240,ch:0,hist:[]},res:null,busy:false,mt:[],mute:false,persist:null,fl:null,notes:0,trim:null,stopAt:0,t0:0};
let YT=0;const yld=async()=>{if(performance.now()-YT>6){await new Promise(r=>setTimeout(r,0));YT=performance.now();}};
/* ---------- Analyse ---------- */
function Det(sr){return{sr,hop:Math.max(1,Math.round(sr*.01)),acc:0,cnt:0,h:[],n:0,on:false,up:0,dn:0,s:0,tones:[],noise:null,pk:0};}
function detPush(D,x){for(let i=0;i<x.length;i++){const v=x[i];D.acc+=v*v;if(++D.cnt===D.hop){detHop(D,D.acc/D.hop);D.acc=0;D.cnt=0;}}}
function detHop(D,ms){
const k=D.n++,h=D.h;h.push(ms);const L=h.length,m=(h[L-1]+(L>1?h[L-2]:0)+(L>2?h[L-3]:0)+(L>3?h[L-4]:0))/Math.min(4,L),d=10*Math.log10(m+1e-16);
if(L>3&&(D.noise==null||d<D.noise))D.noise=Math.max(-140,d);
const thr=Math.max((D.noise==null?-90:D.noise)+20,-60);
if(!D.on){if(d>=thr){if(++D.up>=3){D.on=true;D.s=Math.max(0,k-D.up-2);D.dn=0;}}else D.up=0;}
else if(d<thr-6){if(++D.dn>=8){D.on=false;const e=k-D.dn+1;if((e-D.s)*D.hop>=.3*D.sr)D.tones.push([D.s*D.hop,e*D.hop]);D.up=0;}}else D.dn=0;
}
function detEnd(D){if(D.on){const e=D.n;if((e-D.s)*D.hop>=.3*D.sr)D.tones.push([D.s*D.hop,e*D.hop]);D.on=false;}return D.tones;}
function tonesOf(x,sr){return tonesFin(x,sr,(()=>{const D=Det(sr);detPush(D,x);return D;})());}
async function tonesOfA(x,sr){const D=Det(sr),C=1<<16;for(let i=0;i<x.length;i+=C){detPush(D,x.subarray(i,Math.min(x.length,i+C)));await yld();}return tonesFin(x,sr,D);}
function tonesFin(x,sr,D){const T=detEnd(D),out=[];
for(const[s0,e0]of T){
const a=Math.max(0,s0-3*D.hop),b=Math.min(x.length,e0+6*D.hop);let pk=0;for(let n=a;n<b;n++){const v=Math.abs(x[n]);if(v>pk)pk=v;}
const th=.1*pk;let s=a,e=b-1;while(s<b&&Math.abs(x[s])<th)s++;while(e>s&&Math.abs(x[e])<th)e--;
out.push({s,e:e+1,pk});}
return{tones:out,noise:D.noise==null?-140:D.noise};
}
function corrAt(x,a,W,L){const i=Math.floor(L),f=L-i;let s=0,e1=0,e2=0;for(let n=0;n<W;n++){const u=x[a+n],q=a+n+i,v=x[q]+(x[q+1]-x[q])*f;s+=u*v;e1+=u*u;e2+=v*v;}return s/Math.sqrt(e1*e2+1e-30);}
function peakLag(x,a,W,L0,sp){
let bl=-1,bv=-2;const c=new Map();
for(let l=Math.max(2,Math.floor(L0-sp));l<=Math.ceil(L0+sp);l++){const v=corrAt(x,a,W,l);c.set(l,v);if(v>bv){bv=v;bl=l;}}
if(c.has(bl-1)&&c.has(bl+1)){const y0=c.get(bl-1),y1=bv,y2=c.get(bl+1),d=y0-2*y1+y2;if(d<0){const o=.5*(y0-y2)/d;return[bl+o,y1-.25*(y0-y2)*o];}}
return[bl,bv];
}
async function dft(x,a,N,L,K){
const y=new Float64Array(N);let sw=0;for(let n=0;n<N;n++){const w=.5-.5*Math.cos(2*Math.PI*(n+.5)/N);sw+=w;y[n]=w*x[a+n];}
const re=new Float64Array(K+1),im=new Float64Array(K+1);
for(let k=1;k<=K;k++){const th=-2*Math.PI*k/L,c=Math.cos(th),s=Math.sin(th);let zr=1,zi=0,ar=0,ai=0;
for(let n=0;n<N;n++){const v=y[n];ar+=v*zr;ai+=v*zi;const t=zr*c-zi*s;zi=zr*s+zi*c;zr=t;}
re[k]=ar*2/sw;im[k]=ai*2/sw;await yld();}
return{re,im};
}
/* ein Ton: Periode messen, Wiederholung r pruefen, Teiltoene ueber zwei Haelften (Stabilitaet) */
function toneProbe(x,t,sr,j){
const why=[];let clip=0;for(let n=t.s;n<t.e;n++)if(Math.abs(x[n])>=.999)clip++;
const len=t.e-t.s,a=t.s+Math.round(.45*sr),b=Math.min(t.s+Math.round(1.55*sr),t.e-Math.round(.1*sr));
const o={j,pk:db(t.pk),clip,len:len/sr,a,b,ok:true,why};
if(b-a<Math.round(.45*sr)){o.ok=false;why.push('Ton zu kurz');return o;}
let e=0;for(let n=a;n<b;n++)e+=x[n]*x[n];o.rms=db(Math.sqrt(e/(b-a)));
const T0=sr/CF(j),W=Math.min(Math.round(.1*sr),Math.max(64,b-a-Math.ceil(2.2*T0)-4));
const[T1,c1]=peakLag(x,a,W,T0,Math.max(2,T0*.06));o.T=T1;o.c1=c1;o.cent=1200*Math.log2(T0/T1);
o.cl=RS.map(r=>{const L=r*T1;if(a+L+W+2>=b+Math.round(.1*sr))return[0,-1];return peakLag(x,a,W,L,1.5);});o.cr=o.cl.map(z=>z[1]);
return o;
}
async function toneSpec(x,o,sr,r){
const W=Math.min(Math.round(.1*sr),Math.max(64,o.b-o.a-Math.ceil(2.2*o.T*r)-4)),q=RS.indexOf(r),z=q>=0&&o.cl?o.cl[q]:null;let L=z&&z[0]>0?z[0]:r*o.T;const Mx=Math.max(1,Math.floor((o.b-o.a-W-8)/L));
for(let M=1;;M=Math.min(Mx,M*4)){const[Lm]=peakLag(x,o.a,W,M*L,2.5);if(Lm>0)L=Lm/M;if(M>=Mx)break;}
const J=Math.floor((o.b-o.a)/L),h=J>>1;
const K=Math.max(1,Math.min(Math.round(64*r),Math.floor(.47*L))),N1=Math.floor(h*L),a2=o.a+Math.round(h*L),N2=Math.min(Math.floor(h*L),o.b-a2);
const X1=await dft(x,o.a,N1,L,K),X2=await dft(x,a2,N2,L,K),am=new Float32Array(K+1),ph=new Float32Array(K+1);let ed=0,es=0;
/* Rest-Drift der Periode aus dem Phasenversatz der Haelften schaetzen (gewichtete Gerade durch 0, schrittweise ueber k) */
const rot=(k,dl)=>{const w=-2*Math.PI*k*(a2-o.a)/L-k*dl;return[Math.cos(w),Math.sin(w)];};let dl=0;
for(const kk of[2,4,8,16,32,64,128]){let sn=0,sd=0;for(let k=1;k<=Math.min(K,kk);k++){const[c,s]=rot(k,dl),r2=X2.re[k]*c-X2.im[k]*s,i2=X2.re[k]*s+X2.im[k]*c,ph_=Math.atan2(X1.im[k]*r2-X1.re[k]*i2,X1.re[k]*r2+X1.im[k]*i2),w=Math.hypot(X1.re[k],X1.im[k])*Math.hypot(r2,i2)*k*k;sn+=w*(-ph_)/k;sd+=w;}if(sd>0)dl+=sn/sd;if(kk>=K)break;}
o.drift=dl;
for(let k=1;k<=K;k++){const[c,s]=rot(k,dl),r2=X2.re[k]*c-X2.im[k]*s,i2=X2.re[k]*s+X2.im[k]*c;
const re=(X1.re[k]+r2)/2,im=(X1.im[k]+i2)/2;am[k]=Math.hypot(re,im);ph[k]=Math.atan2(im,re)+Math.PI/2;
ed+=(X1.re[k]-r2)**2+(X1.im[k]-i2)**2;es+=X1.re[k]**2+X1.im[k]**2+r2*r2+i2*i2;}
o.L=L;o.f0=r*sr/L*(1-o.drift/(2*Math.PI*(a2-o.a)/L));o.cent=1200*Math.log2(o.f0/CF(o.j));o.K=K;o.a_=am;o.p_=ph;o.stab=10*Math.log10(ed/Math.max(1e-30,es)+1e-12);
}
const wrap=v=>{v=(v+Math.PI)%(2*Math.PI);if(v<0)v+=2*Math.PI;return v-Math.PI;};
/* ganze Wellen-Aufnahme (7 Toene) -> Ergebnis-Zeile ohne Roh-Audio */
async function waveRow(x,sr,st,T,noise){
const why=[],n=st.w||0,row={n,v:1,sr,at:Date.now(),why,st:'ok'};
if(T.length!==7){row.st='bad';why.push(T.length<7?'nur '+T.length+' Töne erkannt':T.length+' Töne erkannt (7 erwartet)');row.tones=T.length;return row;}
const O=T.map((t,j)=>toneProbe(x,t,sr,j));row.tones=7;
const pk=Math.max(...O.map(o=>o.pk));row.pk=pk;
if(O.some(o=>o.clip>2)){row.st='bad';why.push('übersteuert – bitte neu aufnehmen (AMP LEVEL senken)');}
if(pk<-30){row.st='bad';why.push('zu leise');}
for(const o of O){if(!o.ok){row.st='bad';why.push(CN(o.j)+': '+o.why.join(', '));}else if(Math.abs(o.cent)>50||o.c1<.3&&Math.max(...o.cr)<.9){row.st='bad';why.push(CN(o.j)+': kein '+CN(o.j)+' erkannt (Oktave?)');}}
if(row.st==='bad')return row;
let r=1,cl=1;
if(st.k!=='ref'){const md=RS.map((_,q)=>{const v=O.filter(o=>o.j>=1&&o.j<=4).map(o=>o.cr[q]).filter(c=>c>-1).sort((a,b)=>a-b);return v.length?v[v.length>>1]:-1;});
const best=Math.max(...md);cl=best;const q=md.findIndex(c=>c>=best-.002);r=best<.98?1:RS[q];
if(best<.98){why.push('keine klare Wiederholung – über die Notenperiode gemittelt');row.st='warn';}}
row.r=r;row.c=+cl.toFixed(5);
for(const o of O){await toneSpec(x,o,sr,r);if(Z.fl&&Z.fl.abort)throw new Error('abgebrochen');}
const pj=[2,3,1,4,0,5,6].find(j=>O[j]&&O[j].a_)||0,po=O[pj];let ks=1,mx=0;for(let k=1;k<=po.K;k++)if(po.a_[k]>mx){mx=po.a_[k];ks=k;}
const th=po.p_[ks]/ks,P=new Float32Array(po.K+1);for(let k=1;k<=po.K;k++)P[k]=wrap(po.p_[k]-k*th);
row.pj=pj;row.p=P;
row.oct=O.map(o=>({j:o.j,f0:+o.f0.toFixed(4),cent:+o.cent.toFixed(2),K:o.K,a:o.a_,stab:+o.stab.toFixed(1),rms:+o.rms.toFixed(2),pk:+o.pk.toFixed(2),clip:o.clip,snr:noise!=null?+(o.rms-noise).toFixed(1):null}));
const sb=Math.max(...O.map(o=>o.stab));row.stab=+sb.toFixed(1);
if(sb>-30){row.st='warn';why.push('Periode schwankt ('+dbs(sb)+' dB)');}
if(noise!=null&&Math.min(...O.map(o=>o.rms-noise))<40){row.st='warn';why.push('Rauschabstand unter 40 dB');}
if(n&&typeof MKUI!=='undefined'&&MKUI.MKTAB){const r0=MKUI.MKTAB.data()[n];if(r0&&Math.abs(r0.r-r)>1e-3){if(row.st==='ok')row.st='warn';why.push('Wiederholung nach '+String(r).replace('.',',')+' Perioden (Nachzeichnung: '+String(r0.r).replace('.',',')+')');}}
return row;
}
function noiseOf(){const s=Z.rows.stille;return s&&typeof s.rms==='number'?s.rms:null;}
async function analyze(st,x,sr){
YT=performance.now();const t0=performance.now();
let row;
if(st.sec){let e=0,pk=0;const a=Math.round(.3*sr),b=Math.max(a+1,x.length-Math.round(.3*sr));for(let n=a;n<b;n++){e+=x[n]*x[n];const v=Math.abs(x[n]);if(v>pk)pk=v;}
const rms=db(Math.sqrt(e/(b-a)));row={v:1,sr,at:Date.now(),rms:+rms.toFixed(2),pk:+db(pk).toFixed(2),sec:+(x.length/sr).toFixed(3),why:[],st:'ok'};
if(rms>-50){row.st='warn';row.why.push('nicht still ('+dbs(rms)+' dBFS)');}if(rms<-200){row.st='warn';row.why.push('digitale Stille – Eingang richtig?');}
Z.trim=[0,x.length];}
else{
const T=await tonesOfA(x,sr);Z.notes=T.tones.length;
Z.trim=T.tones.length?[Math.max(0,T.tones[0].s-Math.round(.04*sr)),Math.min(x.length,T.tones[T.tones.length-1].e+Math.round(.04*sr))]:[0,x.length];
if(st.k==='pegel'){const t=T.tones[0],pk=t?db(t.pk):-240;row={v:1,sr,at:Date.now(),pk:+pk.toFixed(2),tones:T.tones.length,why:[],st:'ok'};
if(!t){row.st='bad';row.why.push('kein Ton erkannt');}else if(pk>=-1){row.st='bad';row.why.push('übersteuert – GAIN zurückdrehen');}else if(pk<-30){row.st='bad';row.why.push('zu leise – GAIN aufdrehen');}
else if(pk<-12||pk>-6){row.st='warn';row.why.push(pk<-12?'etwas leise (Ziel −12 … −6 dBFS)':'etwas laut (Ziel −12 … −6 dBFS)');}}
else row=await waveRow(x,sr,st,T.tones,noiseOf());}
row.ms=Math.round(performance.now()-t0);return row;
}
/* ---------- Dateien lesen (WAV, AIFF/AIFC) ---------- */
function ext80(v,o){const e=((v.getUint8(o)&127)<<8)|v.getUint8(o+1),hi=v.getUint32(o+2),lo=v.getUint32(o+6);if(!e&&!hi&&!lo)return 0;return(hi*4294967296+lo)*Math.pow(2,e-16383-63);}
async function pcm(v,off,nf,ch,bits,le,fl){
const C=[];for(let c=0;c<Math.min(2,ch);c++)C.push(new Float32Array(nf));const bps=bits/8,fs=bps*ch;
for(let i=0;i<nf;i++){if(!(i&65535))await yld();for(let c=0;c<C.length;c++){const p=off+i*fs+c*bps;let s;
if(fl)s=bits===64?v.getFloat64(p,le):v.getFloat32(p,le);
else if(bits===16)s=v.getInt16(p,le)/32768;
else if(bits===24){const b0=v.getUint8(p),b1=v.getUint8(p+1),b2=v.getUint8(p+2);let q=le?(b2<<16)|(b1<<8)|b0:(b0<<16)|(b1<<8)|b2;if(q&0x800000)q-=0x1000000;s=q/8388608;}
else if(bits===32)s=v.getInt32(p,le)/2147483648;else if(bits===8)s=le?(v.getUint8(p)-128)/128:v.getInt8(p)/128;else s=0;
C[c][i]=s;}}
return C;
}
async function readAudio(buf){
const v=new DataView(buf),t=o=>String.fromCharCode(v.getUint8(o),v.getUint8(o+1),v.getUint8(o+2),v.getUint8(o+3));
if(buf.byteLength<12)throw new Error('Datei zu kurz');
const id=t(0);
if(id==='RIFF'&&t(8)==='WAVE'){let o=12,fmt=null,data=null;
while(o+8<=buf.byteLength){const c=t(o),n=v.getUint32(o+4,true);if(c==='fmt ')fmt={f:v.getUint16(o+8,true),ch:v.getUint16(o+10,true),sr:v.getUint32(o+12,true),bits:v.getUint16(o+22,true),sub:n>=40?v.getUint16(o+32,true):0};
else if(c==='data')data={o:o+8,n:Math.min(n,buf.byteLength-o-8)};o+=8+n+(n&1);}
if(!fmt||!data)throw new Error('WAV ohne Daten');const f=fmt.f===65534?fmt.sub:fmt.f;
if(f!==1&&f!==3)throw new Error('WAV-Format '+f+' wird nicht gelesen (nur PCM oder Float)');
const nf=Math.floor(data.n/(fmt.bits/8*fmt.ch));return{sr:fmt.sr,ch:fmt.ch,bits:fmt.bits,fl:f===3,C:await pcm(v,data.o,nf,fmt.ch,fmt.bits,true,f===3),fmt:'WAV'};}
if(id==='FORM'&&(t(8)==='AIFF'||t(8)==='AIFC')){let o=12,cm=null,sd=null;const ac=t(8)==='AIFC';
while(o+8<=buf.byteLength){const c=t(o),n=v.getUint32(o+4);if(c==='COMM')cm={ch:v.getUint16(o+8),nf:v.getUint32(o+10),bits:v.getUint16(o+14),sr:ext80(v,o+16),ct:ac&&n>=22?t(o+26):'NONE'};
else if(c==='SSND')sd={o:o+16+v.getUint32(o+8)};o+=8+n+(n&1);}
if(!cm||!sd)throw new Error('AIFF ohne Daten');const ct=cm.ct.toLowerCase();
const fl=ct==='fl32'||ct==='fl64',le=ct==='sowt';if(!(ct==='none'||le||fl))throw new Error('AIFF-Kompression „'+cm.ct+'“ wird nicht gelesen');
const bits=fl?(ct==='fl64'?64:32):cm.bits,nf=Math.min(cm.nf,Math.floor((buf.byteLength-sd.o)/(bits/8*cm.ch)));
return{sr:Math.round(cm.sr),ch:cm.ch,bits,fl,C:await pcm(v,sd.o,nf,cm.ch,bits,le,fl),fmt:ac?'AIFC':'AIFF'};}
if(t(4)==='ftyp'||id==='caff'||id.startsWith('ID3')||(v.getUint8(0)===255&&(v.getUint8(1)&224)===224))throw new Error('FMT');
throw new Error('FMT');
}
async function pickCh(C){if(C.length<2)return{x:C[0],ch:0,n:1};await yld();const r=C.map(x=>{let e=0;for(let i=0;i<x.length;i+=3)e+=x[i]*x[i];return e;});const k=r[1]>r[0]?1:0;return{x:C[k],ch:k,n:2,other:db(Math.sqrt(r[1-k]/Math.max(1,C[1-k].length/3)))};}
function nameOf(fn){
const b=String(fn||'').toLowerCase().replace(/\.(wav|wave|aif|aiff|aifc)$/,'').trim();let m;
if(/^test\b/.test(b))return{k:'test'};if(/^ref[-_ ]?s(ae|ä)ge\b/.test(b))return{k:'ref'};if(/^stille\b/.test(b))return{k:'stille'};
if((m=/^sw[-_ ]?(\d{1,2})[-_ ](\d{1,2})\b/.exec(b))){const a=+m[1],z=+m[2];if(a>=1&&z<=64&&z-a===7&&a%8===1)return{k:'sam',a};}
if((m=/^sw[-_ ]?(\d{1,2})\b/.exec(b))&&+m[1]>=1&&+m[1]<=64)return{k:'sw'+(+m[1])};
return null;
}
function splitSam(T,sr){
if(T.length===56){const G=[];for(let g=0;g<8;g++)G.push(T.slice(g*7,g*7+7));return G;}
const G=[[]];for(let i=0;i<T.length;i++){if(i&&T[i].s-T[i-1].e>=2.6*sr)G.push([]);G[G.length-1].push(T[i]);}return G;
}
const FMTMSG='Format nicht lesbar – bitte als WAV oder AIFF sichern (in der Aufnahme-App: Teilen → Song → AIFF, nicht AAC/M4A → In Dateien sichern)';
async function fileAn(f,as){
let A;try{A=await readAudio(await f.arrayBuffer());}catch(e){return{err:e.message==='FMT'?FMTMSG:e.message};}
const P_=await pickCh(A.C),x=P_.x,sr=A.sr,info=A.fmt+' · '+(A.fl?A.bits+'-Bit-Float':A.bits+' Bit')+' · '+(sr/1000).toString().replace('.',',')+' kHz · '+(P_.n===2?'Stereo, Kanal '+(P_.ch+1)+' genutzt':'Mono')+' · '+(x.length/sr).toFixed(1).replace('.',',')+' s';
if(as.k==='test'){let pk=0,e=0;for(let i=0;i<x.length;i++){const v=Math.abs(x[i]);if(v>pk)pk=v;e+=v*v;}const p=db(pk),r=db(Math.sqrt(e/Math.max(1,x.length)));
const m=r<-70||p<-60?'stille Datei':p>=-1?'übersteuert (Spitze '+dbs(p)+' dBFS) – GAIN zurückdrehen':p<-30?'zu leise (Spitze '+dbs(p)+' dBFS)':'Pegel gut (Spitze '+dbs(p)+' dBFS)';
return{test:true,ok:r>=-70&&p>=-30&&p<-1,msg:m+' · '+info};}
const out=[];
if(as.k==='sam'){const T=(await tonesOfA(x,sr)).tones,G=splitSam(T,sr);if(G.length!==8)return{err:'Sammel-Datei: '+G.length+' Gruppen statt 8 erkannt (zwischen zwei Wellen mindestens 3 s Stille)',info};
for(let g=0;g<8;g++){const w=as.a+g;out.push({k:'sw'+w,row:await waveRow(x,sr,STEPS[w+1],G[g],noiseOf())});if(Z.fl&&Z.fl.abort)break;}}
else{const st=STEPS.find(s=>s.k===as.k);out.push({k:as.k,row:await analyze(st,x,sr)});}
for(const o of out){o.row.src='datei';o.row.file=String(f.name).slice(0,60);}
return{out,info};
}
/* ---------- Speicher ---------- */
const EWX=()=>(typeof MKUI!=='undefined'&&MKUI.ew)||null;
async function loadRows(){const E=EWX();if(!E)return;try{const o=await E.all();Z.rows=o.r||{};}catch(e){Z.err=e;Z.rows={};}}
async function saveRow(k,row){const E=EWX();if(!E)throw new Error('Speicher fehlt');await E.put(k,row);Z.rows[k]=row;
if(Z.persist==null){try{Z.persist=navigator.storage&&navigator.storage.persist?await navigator.storage.persist():false;}catch(e){Z.persist=false;}}}
const okOf=k=>{const r=Z.rows[k];return!!r&&r.st!=='bad';};
const nextOpen=from=>{for(let i=from;i<NS;i++)if(!okOf(STEPS[i].k))return i;for(let i=0;i<from;i++)if(!okOf(STEPS[i].k))return i;return Math.min(NS-1,from);};
/* ---------- Eingang ---------- */
async function micStart(){
if(Z.live)return true;if(!micAvail())return false;
Z.err=null;paint();
const c=ensureAudio();if(!c){Z.err={name:'Audio'};paint();return false;}muteOut();
for(const u of[...MICTAP.users])if(u!=='rec'){Z.mt.push(u);micTapPut(u);}
const ask=id=>navigator.mediaDevices.getUserMedia({audio:Object.assign({},MIC_ASK,{channelCount:2},id?{deviceId:{exact:id}}:{})});
try{micSess(stSessType());}catch(e){}
let st=null;
try{
Z.gum++;let L=await micInList(),pk=micInPick(L);
try{st=await ask(pk&&pk.id);}catch(e){if(!pk)throw e;Z.gum++;st=await ask(null);}
if(!pk){L=await micInList();pk=micInPick(L);const t=st.getAudioTracks()[0],g=t&&t.getSettings?t.getSettings():{};if(pk&&pk.id!==g.deviceId){st.getTracks().forEach(x=>x.stop());Z.gum++;st=await ask(pk.id);}}
}catch(e){Z.err=e;try{if(st)st.getTracks().forEach(x=>x.stop());}catch(_){}paint();return false;}
try{stSessAfter();}catch(e){}
const tr=st.getAudioTracks()[0];let g={};try{g=(tr&&tr.getSettings&&tr.getSettings())||{};}catch(e){}
Z.st=st;Z.inp={label:String((tr&&tr.label)||'Eingang'),ec:!!g.echoCancellation,ns:!!g.noiseSuppression,agc:!!g.autoGainControl,ch:g.channelCount||0,sr:g.sampleRate||c.sampleRate,ctx:c.sampleRate};
Z.warn=Z.inp.ec||Z.inp.ns||Z.inp.agc;
if(tr)tr.addEventListener('ended',()=>{if(Z.st===st){micStop();Z.err={name:'TrackEnded'};paint();}});
try{
Z.src=c.createMediaStreamSource(st);Z.sink=c.createGain();Z.sink.gain.value=0;Z.sink.connect(c.destination);
const ok=await micWorklet(c).catch(()=>false);
if(ok){Z.cap=new AudioWorkletNode(c,'synq-miccap',{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1],channelCount:2,channelCountMode:'explicit',channelInterpretation:'discrete'});Z.cap.port.onmessage=e=>block(e.data);}
else{Z.cap=c.createScriptProcessor(2048,2,1);Z.cap.channelCountMode='explicit';Z.cap.channelInterpretation='discrete';Z.cap.onaudioprocess=e=>{const ib=e.inputBuffer;block({a:ib.getChannelData(0).slice(),b:ib.numberOfChannels>1?ib.getChannelData(1).slice():new Float32Array(ib.length)});};}
Z.src.connect(Z.cap);Z.cap.connect(Z.sink);
try{const p=c.resume();if(p&&p.catch)p.catch(()=>{});}catch(e){}
}catch(e){Z.err=e;micStop();paint();return false;}
Z.c=c;Z.live=true;paint();return true;
}
function micStop(){
if(Z.rec)recAbort();
try{if(Z.cap){if(Z.cap.port){Z.cap.port.postMessage({stop:true});Z.cap.port.onmessage=null;}Z.cap.disconnect();}}catch(e){}
try{if(Z.src)Z.src.disconnect();}catch(e){}try{if(Z.sink)Z.sink.disconnect();}catch(e){}
if(Z.st)Z.st.getTracks().forEach(t=>{try{t.stop();}catch(e){}});
Z.cap=Z.src=Z.sink=Z.st=null;Z.live=false;
const mt=Z.mt.splice(0);for(const u of mt){try{micTapGet(u,true);}catch(e){}}
if(!mt.length&&!MICTAP.users.size){try{micSess('playback');}catch(e){}}
}
function block(m){
if(!m||!m.a)return;const a=m.a,b=m.b||a;let ea=0,eb=0,pa=0,pb=0;
for(let i=0;i<a.length;i++){const x=a[i],y=b[i];ea+=x*x;eb+=y*y;const ax=x<0?-x:x,ay=y<0?-y:y;if(ax>pa)pa=ax;if(ay>pb)pb=ay;}
const k=eb>ea*1.0001?1:0,H=Z.lv.hist;H.push([k?pb:pa,(k?eb:ea)/a.length]);while(H.length>7)H.shift();
let p=0,e=0;for(const h of H){if(h[0]>p)p=h[0];e+=h[1];}Z.lv.pk=db(p);Z.lv.rms=db(Math.sqrt(e/H.length));Z.lv.ch=k;
const G=Z.rec;if(G&&!G.stop){G.A.push(a);G.B.push(b);G.n+=a.length;G.ea+=ea;G.eb+=eb;
const wc=G.eb>G.ea*2?1:G.ea>G.eb*2?0:G.ch;if(wc!==G.ch){G.ch=wc;G.D=Det(G.sr);for(const z of(wc?G.B:G.A))detPush(G.D,z);}else detPush(G.D,wc?b:a);
const st=STEPS[Z.cur],sr=G.sr;Z.notes=G.D.tones.length+(G.D.on?1:0);
if(st.sec){if(G.n>=st.sec*sr)recStop(true);}
else if(G.D.tones.length>=st.n&&!G.D.on){const e=G.D.tones[st.n-1][1];if(G.n-e>=sr)recStop(true);}
else if(G.n>=(st.n>1?90:20)*sr)recStop(true);}
mPaint();
}
function recStart(){
if(!Z.live||Z.warn||Z.busy)return;
Z.res=null;Z.notes=0;
Z.rec={A:[],B:[],n:0,ea:0,eb:0,ch:0,sr:Z.c.sampleRate,D:Det(Z.c.sampleRate),t0:performance.now(),stop:false};haptic('tick');paint();
}
function recAbort(){Z.rec=null;}
async function recStop(auto){
const G=Z.rec;if(!G||G.stop)return;G.stop=true;Z.rec=null;
const st=STEPS[Z.cur],k=G.ch,L=G.n,x=new Float32Array(L);let o=0;for(const z of(k?G.B:G.A)){x.set(z,o);o+=z.length;}
const y=st.sec?x.subarray(0,Math.min(L,Math.round(st.sec*G.sr))):x;
Z.busy=true;Z.res={busy:true};paint();
let row;try{row=await analyze(st,y,G.sr);row.src='aufnahme';row.ch=k+1;row.auto=!!auto;}catch(e){row={st:'bad',why:[String(e&&e.message||e)]};}
Z.res=row;Z.busy=false;
if(row.st!=='bad'){try{await saveRow(st.k,row);const E=EWX();if(E)await E.load();}catch(e){row.why.push('nicht gespeichert: '+String(e&&e.message||e));row.st='bad';}}
haptic(row.st==='bad'?'snap':'tick');paint();
}
/* ---------- Bericht und Paket ---------- */
function repRow(n){
const x=Z.rows['sw'+n],o={n,st:x?x.st:'fehlt',why:x?x.why.slice():['nicht aufgenommen']};if(!x||x.st==='bad')return o;
o.r=x.r;o.stab=x.stab;o.snr=x.oct?Math.min(...x.oct.map(q=>q.snr==null?999:q.snr)):null;if(o.snr===999)o.snr=null;
try{const T=MKUI.MKTAB,E=EWX(),C=E.compose({['sw'+n]:x,ref:Z.rows.ref}),m=C.map[n];
if(m){const f=T.OCTF[3],h=T.harm(n,f),g=T.norm(n,f),A=m.a[3];let e0=0,e1=0;for(let k=1;k<=64;k++){e0+=(h.A[k]*g)**2;e1+=A[k]*A[k];}
o.lv=+(10*Math.log10(e1/Math.max(1e-30,e0))).toFixed(1);
let s0=0,s1=0;for(let k=1;k<=16;k++){s0+=(h.A[k]*g)**2;s1+=A[k]*A[k];}const nm=Math.sqrt(s0/Math.max(1e-30,s1)),D=[];
for(let k=1;k<=16;k++){const p=h.A[k]*g;if(p>1e-3*Math.sqrt(s0))D.push(Math.abs(20*Math.log10(Math.max(1e-9,A[k]*nm)/p)));}
D.sort((a,b)=>a-b);o.d16={med:D.length?+D[D.length>>1].toFixed(1):null,max:D.length?+D[D.length-1].toFixed(1):null};
o.r0=T.data()[n]?T.data()[n].r:1;if(!C.ref&&!o.why.includes('ohne Bezug – Pegel geschätzt'))o.why.push('ohne Bezug – Pegel geschätzt');}}catch(e){}
return o;
}
const b64=u=>{let s='';const B=new Uint8Array(u.buffer,u.byteOffset,u.byteLength);for(let i=0;i<B.length;i+=8192)s+=String.fromCharCode.apply(null,B.subarray(i,i+8192));return btoa(s);};
function encA(a){const q=new Int16Array(a.length-1);for(let k=1;k<a.length;k++)q[k-1]=Math.max(-32768,Math.min(32767,Math.round(db(a[k])*100)));return b64(q);}
function encP(p){const q=new Uint16Array(p.length-1);for(let k=1;k<p.length;k++)q[k-1]=Math.round(((wrap(p[k])+Math.PI)/(2*Math.PI))*65535);return b64(q);}
function fnv(s){let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0;}return('0000000'+h.toString(16)).slice(-8);}
function oct2(o){return{j:o.j,f0:o.f0,cent:o.cent,K:o.K,a:encA(o.a),stab:o.stab,rms:o.rms,pk:o.pk,clip:o.clip,snr:o.snr};}
function paket(){
const W=[],rep=[];for(let n=1;n<=64;n++){const x=Z.rows['sw'+n];rep.push(repRow(n));if(!x||x.st==='bad')continue;W.push({n,r:x.r,c:x.c,pj:x.pj,p:encP(x.p),st:x.st,why:x.why,oct:x.oct.map(oct2)});}
const rf=Z.rows.ref,body={format:'synq-mkwaves-paket',v:1,app:typeof VERSION!=='undefined'?VERSION:'',date:new Date().toISOString(),kodierung:'a = Int16 (dB × 100) je Teilton ab 1, p = Uint16 (Phase 0…2π) je Teilton ab 1, Base64',
ref:rf&&rf.st!=='bad'?{c:rf.c,oct:rf.oct.map(oct2)}:null,stille:Z.rows.stille?{rms:Z.rows.stille.rms,sec:Z.rows.stille.sec}:null,pegel:Z.rows.pegel?{pk:Z.rows.pegel.pk}:null,waves:W,bericht:rep,
fehlt:STEPS.filter(s=>!okOf(s.k)).map(s=>s.k)};
const s=JSON.stringify(body);body.sum='fnv1a32:'+fnv(s);return body;
}
async function share(){
const B=paket(),txt=JSON.stringify(B),bytes=new TextEncoder().encode(txt);Z.pk={bytes:bytes.length,sum:B.sum,waves:B.waves.length};
let file=null;try{file=new File([bytes],'mkwaves-paket.json',{type:'application/json'});}catch(e){}
try{if(file&&navigator.canShare&&navigator.share&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:'mkwaves-paket.json'});Z.pk.how='share';paint();return'share';}}
catch(e){if(e&&e.name==='AbortError'){Z.pk.how='abgebrochen';paint();return'aborted';}}
const r=await deliverNow('mkwaves-paket',bytes,'json','Wellen-Paket');Z.pk.how=r;paint();return r;
}
/* ---------- Oberflaeche ---------- */
const CSS=`#mkRec{position:fixed;left:0;right:0;bottom:0;top:52px;z-index:45;display:none;flex-direction:column;background:var(--bg);border-top:1px solid var(--line);padding:0 env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);overflow:hidden}
#mkRec.open{display:flex}#mkRec .cl-h .sh-x{width:44px;height:44px}
#mkRec .mr-c{display:flex;flex-direction:column;gap:8px;padding:10px;border-radius:12px;background:linear-gradient(180deg,rgba(255,255,255,.045),rgba(255,255,255,.02));border:1px solid var(--line);min-width:0}
#mkRec .mr-t{font:700 11px/1 var(--font-ui);letter-spacing:.14em;text-transform:uppercase;color:var(--text-dim)}
#mkRec .mr-r{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
#mkRec .mr-r .mbtn{min-height:44px;min-width:44px;padding:0 12px;font:700 14px/1 var(--font-ui)}
#mkRec .mr-rec{min-width:120px!important;background:linear-gradient(#c8361f,#9c2412)!important;color:#fff!important;border-color:#e0573e!important}
#mkRec .mr-rec.on{background:linear-gradient(#3a3d44,#2a2c31)!important;border-color:var(--line)!important}
#mkRec .mr-big{font:700 18px/1.3 var(--font-ui);white-space:normal;overflow-wrap:anywhere;color:var(--text)}
#mkRec .mr-sm{font:500 13px/1.35 var(--font-ui);color:var(--text-dim);white-space:normal;overflow-wrap:anywhere}
#mkRec .mr-hd{display:flex;align-items:baseline;gap:8px;min-width:0}#mkRec .mr-hd b{font:800 20px/1.1 var(--font-ui);min-width:0;overflow-wrap:anywhere}
#mkRec .mr-hd span{flex:none;font:700 12px/1 var(--font-num,var(--font-ui));color:var(--text-dim)}
#mkRec .mr-dots{display:flex;gap:8px;align-items:center;min-height:16px}#mkRec .mr-dots i{width:14px;height:14px;border-radius:50%;background:rgba(255,255,255,.1);box-shadow:inset 0 0 0 1px rgba(255,255,255,.15);transition:transform .15s,opacity .15s}
#mkRec .mr-dots i.on{background:#3fd36b;transform:scale(1.12)}
#mkRec canvas.mr-m{width:100%;height:40px;border-radius:8px;background:#0e1013;display:block}
#mkRec .mr-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(44px,1fr));gap:4px}
#mkRec .mr-g button{min-height:44px;min-width:44px;padding:0;border-radius:8px;border:1px solid var(--line);background:rgba(255,255,255,.04);color:var(--text-dim);font:700 12px/1 var(--font-num,var(--font-ui));position:relative}
#mkRec .mr-g button.ok{background:rgba(63,211,107,.16);color:#9cf0b5;border-color:rgba(63,211,107,.45)}
#mkRec .mr-g button.warn{background:rgba(255,184,77,.14);color:#ffd08a;border-color:rgba(255,184,77,.45)}
#mkRec .mr-g button.bad{background:rgba(255,80,60,.14);color:#ff9d8f;border-color:rgba(255,80,60,.5)}
#mkRec .mr-g button.cur{box-shadow:0 0 0 2px var(--text) inset}
#mkRec .mr-pb{height:8px;border-radius:4px;background:rgba(255,255,255,.08);overflow:hidden}#mkRec .mr-pb i{display:block;height:100%;width:100%;background:#3fd36b;transform-origin:0 50%;transform:scaleX(0);transition:transform .2s}
#mkRec .seg.mr-sg{display:flex}#mkRec .seg.mr-sg button{flex:1 1 0;min-height:44px}
#mkRec .mr-rep{width:100%;border-collapse:collapse;font:500 12px/1.3 var(--font-ui)}#mkRec .mr-rep td{padding:5px 4px;border-top:1px solid var(--line);vertical-align:top;overflow-wrap:anywhere}
#mkRec .mr-rep i{display:inline-block;width:10px;height:10px;border-radius:50%;background:var(--text-faint)}#mkRec .mr-rep i.ok{background:#3fd36b}#mkRec .mr-rep i.warn{background:#ffb84d}#mkRec .mr-rep i.bad{background:#ff503c}
#mkRec .mr-map{display:flex;flex-direction:column;gap:6px}#mkRec .mr-map label{display:flex;gap:6px;align-items:center;font:500 12px/1.2 var(--font-ui);min-width:0}#mkRec .mr-map label span{flex:1 1 auto;min-width:0;overflow-wrap:anywhere}
#mkRec .mr-map select{min-height:44px;max-width:55%;background:var(--panel,#1b1d22);color:var(--text);border:1px solid var(--line);border-radius:8px}
@media (prefers-reduced-motion:reduce){#mkRec .mr-dots i,#mkRec .mr-pb i{transition:none}}`;
function css(){if(document.getElementById('mkrec-css'))return;const s=document.createElement('style');s.id='mkrec-css';s.textContent=CSS;document.head.appendChild(s);}
const lab=st=>st.k==='pegel'?'P':st.k==='ref'?'B':st.k==='stille'?'S':String(st.w);
function place(){const d=Z.el;if(!d)return;try{d.style.top=Math.round(EL.top.getBoundingClientRect().bottom)+'px';}catch(e){}}
function open(){
if(EL.menu&&EL.menu.classList.contains('open'))closeMenu();
try{closePop();}catch(e){}
css();
let d=document.getElementById('mkRec');if(!d){d=el('div','');d.id='mkRec';d.setAttribute('role','dialog');d.setAttribute('aria-label','Wellen aufnehmen');document.body.appendChild(d);window.addEventListener('resize',()=>{if(Z.open){place();build();}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&Z.rec){recAbort();Z.res={st:'bad',why:['unterbrochen (App im Hintergrund) – Nochmal']};paint();}});}
Z.el=d;Z.open=true;d.classList.add('open');place();
try{if(R.playing)stop();}catch(e){}try{panic();}catch(e){}
muteOut();
build();
loadRows().then(()=>{Z.cur=nextOpen(0);paint();});
return true;
}
function muteOut(){try{if(AU.M&&!Z.mute){AU.M.set(Object.assign({},S.fxBus.master,{vol:0}));Z.mute=true;}}catch(e){}}
function close(){
if(Z.fl)Z.fl.abort=true;micStop();Z.open=false;Z.u=null;
const d=Z.el;if(d){d.classList.remove('open');d.innerHTML='';}
if(Z.mute){Z.mute=false;try{applyMaster();}catch(e){}}
try{shieldTap();}catch(e){}UI.dirty.all=true;
}
function btn(t,cls,a){const b=el('button','mbtn rb'+(cls?' '+cls:''),t);if(a)b.dataset.a=a;return b;}
function build(){
const d=Z.el;if(!d||!Z.open)return;d.innerHTML='';
const h=el('div','cl-h'),tt=el('b');tt.textContent='Wellen aufnehmen';h.appendChild(tt);const x=el('button','sh-x rb','✕');x.setAttribute('aria-label','Wellen aufnehmen schließen');x.dataset.a='close';h.appendChild(x);
const two=window.innerWidth>window.innerHeight&&window.innerWidth>=700,b=el('div','cl-b'+(two?' two':''));d.append(h,b);
const colL=two?el('div','cl-col l'):b,colR=two?el('div','cl-col r'):b;if(two){colL.style.flex='0 0 clamp(300px,46%,520px)';b.append(colL,colR);}
const U=Z.u={};
const c1=el('div','mr-c');c1.innerHTML='<div class="mr-t">Eingang</div>';U.in=el('div','cl-line');U.fil=el('div','cl-line');U.fil.hidden=true;
U.mt=el('canvas','mr-m');U.db=el('div','mr-sm');const r1=el('div','mr-r');U.mic=btn('Mikrofon starten','go','mic');r1.appendChild(U.mic);
c1.append(U.in,U.fil,U.mt,U.db,r1);
if(!micAvail()){U.mic.hidden=true;U.mt.hidden=true;U.db.hidden=true;}
const c2=el('div','mr-c');U.hd=el('div','mr-hd');U.hint=el('div','');U.play=el('div','mr-sm');U.dots=el('div','mr-dots');
const r2=el('div','mr-r');U.rec=btn('● Aufnehmen','mr-rec','rec');U.again=btn('Nochmal','','again');U.next=btn('Weiter ▸','','next');r2.append(U.rec,U.again,U.next);
U.res=el('div','cl-line');U.res.hidden=true;U.pr=el('div','mr-pb','<i></i>');U.prt=el('div','mr-sm');
c2.append(U.hd,U.hint,U.play,U.dots,r2,U.res,U.pr,U.prt);
const c3=el('div','mr-c');c3.innerHTML='<div class="mr-t">Alle Schritte</div>';U.g=el('div','mr-g');
STEPS.forEach((st,i)=>{const q=el('button','',lab(st));q.dataset.a='go';q.dataset.i=i;q.setAttribute('aria-label','Schritt '+(i+1)+': '+st.t);U.g.appendChild(q);});c3.appendChild(U.g);
const c4=el('div','mr-c');c4.innerHTML='<div class="mr-t">Ersatzweg: Dateien</div><div class="mr-sm">Aufnahmen als WAV oder AIFF aus „Dateien“ laden. Namen: test, ref-saege, sw-01 … sw-64 (oder je 8 Wellen sw-01-08 … sw-57-64 mit 3 s Stille dazwischen), stille. Zuerst die Testdatei prüfen.</div>';
const r4=el('div','mr-r');U.ft=btn('Testdatei prüfen','','ftest');U.fl=btn('Dateien laden','','fload');U.fx=btn('Abbrechen','','fstop');U.fx.hidden=true;r4.append(U.ft,U.fl,U.fx);
U.fi=document.createElement('input');U.fi.type='file';U.fi.multiple=true;U.fi.hidden=true;U.fs=el('div','mr-sm');U.fmap=el('div','mr-map');c4.append(r4,U.fs,U.fmap,U.fi);
const c5=el('div','mr-c');c5.innerHTML='<div class="mr-t">Klang und Abgabe</div>';
U.sg=el('div','seg mr-sg');U.sg.innerHTML='<button class="rb" data-a="own">Eigene Wellen</button><button class="rb" data-a="ph">Platzhalter</button>';
U.sto=el('div','mr-sm');const r5=el('div','mr-r');U.pk=btn('Wellen an den Bau geben','go','pak');U.rp=btn('Güte-Bericht ▾','','rep');U.del=btn('Aufnahmen löschen','','del');r5.append(U.pk,U.rp,U.del);
U.pks=el('div','mr-sm');U.rep=el('div','');U.rep.hidden=true;c5.append(U.sg,U.sto,r5,U.pks,U.rep);
colL.append(c1,c2);colR.append(c3,c4,c5);
guardTouch(d);onTap(d,tap,'button[data-a]');
U.fi.addEventListener('change',()=>{const F=[...U.fi.files];U.fi.value='';if(F.length)files(F,U.fi._test);});
paint();mPaint(true);
}
function tap(bt){
const a=bt.dataset.a;
if(a==='close'){close();return;}
if(a==='mic'){micStart();return;}
if(a==='micoff'){micStop();paint();return;}
if(a==='rec'){if(Z.rec){recStop(false);return;}if(!Z.live){micStart().then(ok=>{if(ok&&!Z.warn)recStart();});return;}recStart();return;}
if(a==='again'){if(Z.rec)return;Z.res=null;if(Z.live&&!Z.warn)recStart();else paint();return;}
if(a==='next'){if(Z.rec)return;Z.res=null;Z.cur=nextOpen(Math.min(NS-1,Z.cur+1));paint();return;}
if(a==='go'){if(Z.rec)return;Z.cur=+bt.dataset.i;Z.res=null;haptic('tick');paint();return;}
if(a==='ftest'||a==='fload'){if(Z.fl&&Z.fl.run)return;Z.u.fi._test=a==='ftest';Z.u.fi.click();return;}
if(a==='fstop'){if(Z.fl)Z.fl.abort=true;return;}
if(a==='own'||a==='ph'){const E=EWX();if(E)E.setOn(a==='own').then(()=>paint());return;}
if(a==='pak'){share();return;}
if(a==='rep'){Z.u.rep.hidden=!Z.u.rep.hidden;if(!Z.u.rep.hidden)repPaint();bt.textContent=Z.u.rep.hidden?'Güte-Bericht ▾':'Güte-Bericht ▴';return;}
if(a==='del'){if(!bt._arm){bt._arm=1;bt.textContent='Wirklich alles löschen?';setTimeout(()=>{bt._arm=0;if(bt.isConnected)bt.textContent='Aufnahmen löschen';},4000);return;}
bt._arm=0;delAll();return;}
if(a==='map'){mapGo();return;}
}
async function delAll(){const E=EWX();if(!E)return;try{for(const k of Object.keys(Z.rows))await E.del(k);Z.rows={};await E.load();}catch(e){logErr(e);}Z.cur=0;Z.res=null;toast('Eigene Wellen gelöscht – die Platzhalter klingen wieder');paint();}
/* Dateien */
async function files(F,test){
if(test){const f=F[0];Z.u.fs.textContent='prüfe „'+f.name+'“ …';const r=await fileAn(f,{k:'test'});Z.u.fs.textContent=r.err?'✗ „'+f.name+'“: '+r.err:(r.ok?'✓ ':'✗ ')+r.msg;return;}
const Q=[],un=[],er=[];for(const f of F){let id='';try{const v=new Uint8Array(await f.slice(0,12).arrayBuffer());id=String.fromCharCode(...v.subarray(0,4))+String.fromCharCode(...v.subarray(8,12));}catch(e){}
if(!/^(RIFFWAVE|FORMAIF[FC])$/.test(id)){er.push('„'+f.name+'“: '+FMTMSG);continue;}const m=nameOf(f.name);if(m&&m.k!=='test')Q.push({f,m});else if(!m)un.push(f);}
Z.fl={q:Q,un,abort:false,run:false,done:0,err:er};if(er.length&&!Q.length&&!un.length){Z.u.fs.textContent='✗ '+er.join(' · ');return;}
if(un.length){mapShow(un);if(!Q.length)return;}
await fileRun();
}
function mapShow(un){
const M=Z.u.fmap;M.innerHTML='<div class="mr-sm">Unbekannte Namen – bitte zuordnen:</div>';
const opt=['<option value="">überspringen</option>','<option value="ref">Bezug (Säge)</option>','<option value="stille">Stille</option>'];
for(let a=1;a<=57;a+=8)opt.push('<option value="sam'+a+'">Wellen '+a+'–'+(a+7)+' (Sammel-Datei)</option>');for(let w=1;w<=64;w++)opt.push('<option value="sw'+w+'">Welle '+w+'</option>');
un.forEach((f,i)=>{const l=el('label','');const s=el('span','');s.textContent=f.name;const se=document.createElement('select');se.innerHTML=opt.join('');se.dataset.i=i;l.append(s,se);M.appendChild(l);});
const g=btn('Zuordnung übernehmen','go','map');M.appendChild(g);
}
async function mapGo(){
const M=Z.u.fmap,F=Z.fl;if(!F)return;
M.querySelectorAll('select').forEach(se=>{const v=se.value,f=F.un[+se.dataset.i];if(!v||!f)return;F.q.push({f,m:v.startsWith('sam')?{k:'sam',a:+v.slice(3)}:{k:v}});});
M.innerHTML='';F.un=[];if(F.q.length&&!F.run)await fileRun();
}
async function fileRun(){
const F=Z.fl;if(!F||F.run)return;F.run=true;F.done=0;Z.u.fx.hidden=false;const t0=performance.now();
const ord=x=>x.m.k==='ref'?0:x.m.k==='stille'?1:2;F.q.sort((a,b)=>ord(a)-ord(b));
for(const it of F.q){if(F.abort)break;Z.u.fs.textContent='werte „'+it.f.name+'“ aus … ('+(F.done+1)+' von '+F.q.length+')';fPaint();
let r;try{r=await fileAn(it.f,it.m);}catch(e){r={err:String(e&&e.message||e)};}
if(r.err){F.err.push('„'+it.f.name+'“: '+r.err);}
else for(const o of r.out){if(F.abort&&o!==r.out[0])break;if(o.row.st==='bad')F.err.push('„'+it.f.name+'“ ('+o.k+'): '+o.row.why.join(', '));else{try{await saveRow(o.k,o.row);}catch(e){F.err.push(String(e&&e.message||e));}}}
F.done++;fPaint();}
const E=EWX();if(E)try{await E.load();}catch(e){}
F.run=false;F.ms=Math.round(performance.now()-t0);Z.u.fx.hidden=true;
Z.u.fs.textContent=(F.abort?'abgebrochen · ':'')+F.done+' Datei(en) ausgewertet in '+(F.ms/1000).toFixed(1).replace('.',',')+' s'+(F.err.length?' · '+F.err.length+' Fehler: '+F.err.join(' · '):' · alles in Ordnung');
Z.cur=nextOpen(0);paint();
}
function fPaint(){const F=Z.fl,U=Z.u;if(!F||!U)return;U.pr.firstChild.style.transform='scaleX('+(F.q.length?F.done/F.q.length:0)+')';}
/* Zeichnen */
function mPaint(force){
const U=Z.u;if(!U||!U.mt||U.mt.hidden)return;const now=performance.now();if(!force&&now-(U.mt._t||0)<33)return;U.mt._t=now;
const cv=U.mt,w=Math.max(10,cv.clientWidth),hh=40,dpr=Math.min(2,window.devicePixelRatio||1);if(cv.width!==Math.round(w*dpr)){cv.width=Math.round(w*dpr);cv.height=Math.round(hh*dpr);}
const g=cv.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,hh);
const X=v=>Math.max(0,Math.min(1,(v+60)/60))*w;g.fillStyle='rgba(63,211,107,.18)';g.fillRect(X(-12),0,X(-6)-X(-12),hh);g.fillStyle='rgba(255,80,60,.22)';g.fillRect(X(-1),0,w-X(-1),hh);
const p=Z.live?Z.lv.pk:-240,r=Z.live?Z.lv.rms:-240,col=p>=-1?'#ff503c':p>=-12&&p<=-6?'#3fd36b':'#e7e3d8';
g.fillStyle='rgba(231,227,216,.35)';g.fillRect(0,12,X(r),16);g.fillStyle=col;g.fillRect(Math.max(0,X(p)-3),4,4,32);
g.fillStyle='rgba(255,255,255,.35)';for(const t of[-48,-36,-24,-12,-6,-1])g.fillRect(X(t),hh-6,1,6);
U.db.textContent=Z.live?'Spitze '+dbs(p)+' dBFS · RMS '+dbs(r)+' dBFS · Kanal '+(Z.lv.ch+1)+(p>=-1?' · zu laut':p>=-12&&p<=-6?' · im Ziel':''):'Pegel: Mikrofon noch nicht gestartet';
const st=STEPS[Z.cur];if(U.dots&&st.n>1){const n=Z.rec?Z.notes:Z.res&&Z.res.tones!=null?Z.res.tones:0;[...U.dots.children].forEach((d,i)=>d.classList.toggle('on',i<n));}
if(Z.rec&&U.prt&&st.sec)U.prt.textContent='noch '+Math.max(0,st.sec-Z.rec.n/Z.rec.sr).toFixed(1).replace('.',',')+' s';
}
function paint(){
const U=Z.u;if(!U)return;const st=STEPS[Z.cur],I=Z.inp;
const ec=Z.err;
if(!micAvail()){U.in.dataset.c='warn';U.in.textContent='Hier ist kein Mikrofon verfügbar (zum Beispiel in einer eingebetteten Ansicht) – die App direkt im Browser öffnen oder den Ersatzweg über Dateien nehmen';}
else if(ec){U.in.dataset.c='err';U.in.textContent='Mikrofon: '+(typeof micErrText==='function'&&ec.name?micErrText(ec)||ec.name:String(ec.message||ec));}
else if(Z.live){U.in.dataset.c='ok';U.in.textContent='Eingang: '+(micInShort?micInShort(I.label):I.label)+' · '+(I.ch||'?')+(I.ch===1?' Kanal':' Kanäle')+' · '+String(Math.round(I.sr/100)/10).replace('.',',')+' kHz';}
else{U.in.dataset.c='';U.in.textContent='Mikrofon aus – erst nach deinem Tipp wird es geöffnet. Nichts wird hochgeladen.';}
U.fil.hidden=!Z.live;if(Z.live){U.fil.dataset.c=Z.warn?'err':'ok';U.fil.textContent=Z.warn?'Sprach-Filter aktiv – so nicht aufnehmen ('+[I.ec&&'Echo',I.ns&&'Rauschen',I.agc&&'Pegel-Automatik'].filter(Boolean).join(', ')+')':'Sprach-Filter aus (Echo, Rauschen, Pegel-Automatik)';}
U.mic.textContent=Z.live?'Mikrofon aus':'Mikrofon starten';U.mic.dataset.a=Z.live?'micoff':'mic';
U.hd.innerHTML='';const hb=el('b');hb.textContent=st.t;const hs=el('span');hs.textContent='SCHRITT '+(Z.cur+1)+' / '+NS;U.hd.append(hb,hs);
U.hint.innerHTML='';for(const t of st.h){const q=el('div','mr-big');q.textContent=t;U.hint.appendChild(q);}
U.play.textContent=st.n===7?PLAY:st.k==='pegel'?'danach Pegel und AMP LEVEL nicht mehr ändern':'';U.play.hidden=!U.play.textContent;
if(U.dots.childElementCount!==(st.n>1?st.n:0)){U.dots.innerHTML='';for(let i=0;i<(st.n>1?st.n:0);i++)U.dots.appendChild(el('i',''));}
const can=micAvail()&&!Z.warn&&!Z.busy;
U.rec.textContent=Z.rec?'■ Stopp':'● Aufnehmen';U.rec.classList.toggle('on',!!Z.rec);U.rec.disabled=!can;
U.again.hidden=!Z.res||Z.busy||!!Z.rec;U.next.disabled=!!Z.rec||Z.busy;U.next.classList.toggle('go',!Z.rec&&okOf(st.k));
const rs=Z.res||(!Z.rec&&Z.rows[st.k])||null;
U.res.hidden=!rs;if(rs){if(rs.busy){U.res.dataset.c='busy';U.res.textContent='wird ausgewertet …';}
else{U.res.dataset.c=rs.st==='bad'?'err':rs.st==='warn'?'warn':'ok';const ok=rs.st!=='bad';
U.res.textContent=(ok?'✓ ':'✗ ')+(st.sec?'Grundrauschen '+dbs(rs.rms)+' dBFS':st.k==='pegel'?(ok?'Spitze '+dbs(rs.pk)+' dBFS':''):ok?'7 Töne · Wiederholung nach '+String(rs.r).replace('.',',')+(rs.r===1?' Periode':' Perioden')+' · Periode '+(rs.stab<=-50?'sehr stabil':rs.stab<=-30?'stabil':'schwankt')+' ('+dbs(rs.stab)+' dB)':'')+(rs.why&&rs.why.length?(ok?' · ':'')+rs.why.join(' · '):'')+(Z.res===rs&&!rs.busy&&rs.st!=='bad'?' · gespeichert':'');}}
const nok=STEPS.filter(s=>okOf(s.k)).length;U.pr.firstChild.style.transform='scaleX('+nok/NS+')';
if(!Z.rec)U.prt.textContent=nok+' von '+NS+' Schritten fertig'+(Z.rec?'':'');
[...U.g.children].forEach((q,i)=>{const r=Z.rows[STEPS[i].k];q.className=(r?r.st==='bad'?'bad':r.st==='warn'?'warn':'ok':'')+(i===Z.cur?' cur':'');});
const E=EWX(),inf=E?E.info():{on:true,n:0};
[...U.sg.children].forEach(q=>{const on=q.dataset.a==='own'?inf.on:!inf.on;q.classList.toggle('on',on);q.setAttribute('aria-pressed',String(on));});
U.sto.textContent=(inf.n?inf.n+' eigene Welle'+(inf.n===1?'':'n')+(inf.on?' klingen jetzt in der App – nur auf diesem Gerät':' gespeichert, es klingen die Platzhalter'):'Noch keine eigenen Wellen – es klingen die Platzhalter (≈)')+(inf.n&&!inf.ref?' · ohne Bezug: Pegel geschätzt':'')+
' · Speicher: '+(Z.persist==null?'noch nicht angefragt':Z.persist?'dauerhaft':'nicht dauerhaft (der Browser darf ihn bei Platzmangel löschen)');
U.pk.disabled=!inf.n;U.pks.textContent=Z.pk?'Paket: '+Z.pk.waves+' Wellen · '+(Z.pk.bytes/1024).toFixed(0)+' KB · Prüfsumme '+Z.pk.sum+' · '+({share:'Teilen-Blatt geöffnet',download:'als Datei gesichert',claude:'gesichert',aborted:'abgebrochen',abgebrochen:'abgebrochen'}[Z.pk.how]||Z.pk.how||''):'Das Paket enthält nur die gerechneten Wellen und den Güte-Bericht, keine Aufnahme.';
if(!U.rep.hidden)repPaint();
mPaint(true);
}
function repPaint(){
const U=Z.u;if(!U)return;const t=el('table','mr-rep');let h='<tr><td></td><td>Welle</td><td>Wdh.</td><td>Pegel zum Platzhalter</td><td>Teiltöne 1–16</td><td>Hinweis</td></tr>';
for(let n=1;n<=64;n++){const o=repRow(n),c=o.st==='ok'?'ok':o.st==='warn'?'warn':o.st==='bad'?'bad':'';
h+='<tr><td><i class="'+c+'"></i></td><td>'+n+'</td><td>'+(o.r!=null?String(o.r).replace('.',','):'–')+(o.r0!=null&&o.r!=null&&Math.abs(o.r0-o.r)>1e-3?' ('+String(o.r0).replace('.',',')+')':'')+'</td><td>'+(o.lv!=null?dbs(o.lv)+' dB':'–')+'</td><td>'+(o.d16&&o.d16.med!=null?'Median '+String(o.d16.med).replace('.',',')+' · max '+String(o.d16.max).replace('.',',')+' dB':'–')+'</td><td>'+esc(o.why.join(' · '))+'</td></tr>';}
t.innerHTML=h;U.rep.innerHTML='';U.rep.appendChild(t);
}
function info(){
const ok=STEPS.map(s=>okOf(s.k));return{step:Z.cur+1,steps:NS,key:STEPS[Z.cur].k,open:Z.open,live:Z.live,rec:!!Z.rec,busy:Z.busy,warn:Z.warn,gum:Z.gum,
input:{label:Z.inp.label,ec:Z.inp.ec,ns:Z.inp.ns,agc:Z.inp.agc,ch:Z.inp.ch,sr:Z.inp.sr},peakDb:+Z.lv.pk.toFixed(2),rmsDb:+Z.lv.rms.toFixed(2),notes:Z.notes,ok,
res:Z.res?JSON.parse(JSON.stringify(Z.res,(k,v)=>v instanceof Float32Array?v.length:v)):null,trim:Z.trim,files:Z.fl?{n:Z.fl.q.length,done:Z.fl.done,run:Z.fl.run,err:Z.fl.err.slice(),ms:Z.fl.ms}:null,pk:Z.pk||null,persist:Z.persist,mute:Z.mute};
}
return{open,close,info,STEPS,analyze,readAudio,tonesOf,tonesOfA,nameOf,paket,share,Z,files,micStart,micStop,recStart,recStop};
})();

