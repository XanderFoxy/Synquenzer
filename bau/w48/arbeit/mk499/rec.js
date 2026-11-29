const MKREC=(function(){
'use strict';
const NS=67,RS=[1,1.49831,2],CN=['C1','C2','C3','C4','C5','C6','C7'];
const kindOf=k=>k===1?'test':k===2?'ref':k===NS?'stille':'welle';
const db20=x=>x>1e-12?20*Math.log10(x):-240;
const fx=(v,d)=>(v==null||!isFinite(v)?'–':(+v).toFixed(d==null?1:d).replace('.',',').replace('-','−'));
const Q={open:false,tab:'rec',k:1,steps:{},tabs:new Map(),q:{},mic:null,micP:null,gum:0,dev:'',set:null,warn:false,err:null,rec:null,ana:false,lv:{pk:-120,rms:-120,hold:-120,t:0},
files:[],busy:null,persist:null,cut:null,last:null,ui:null,back:[],outOff:false,loaded:false,H:null};
// Schritte und Hinweise (eigene Sätze, keine Geräte- oder Markennamen)
const PLAY=['OCTAVE SHIFT −2: C1 · C2 · C3 · C4','dann OCTAVE SHIFT +1: C5 · C6 · C7','jeden Ton 2 s halten, 1 s Pause'];
function stepTxt(k){
if(k===1)return{t:'Pegel-Test',l:['Am Gerät das vorbereitete Aufnahme-Programm wählen.','C4 2 s halten.','Am Mischpult GAIN von Kanal 1 drehen, bis die Anzeige grün ist. Danach am Pegel nichts mehr ändern.']};
if(k===2)return{t:'Bezug: Säge',l:['OSC1 WAVE: 1. Stellung (Säge)','OSC1 CONTROL 1 auf 0 · CONTROL 2 auf 0'].concat(PLAY)};
if(k===NS)return{t:'Stille',l:['10 s keine Taste drücken – die App misst das Grundrauschen.']};
return{t:'Speicherwelle '+(k-2),l:['OSC1 WAVE: 6. Stellung (Speicherwellen)','OSC1 CONTROL 2 auf '+(k-2)].concat(PLAY)};
}
// ---------- Analyse (in Häppchen ≤ 8 ms) ----------
function sliced(g,ctl){return new Promise((res,rej)=>{const go=()=>{const t0=performance.now();try{for(;;){if(ctl&&ctl.cancel){res(null);return;}const r=g.next();if(r.done){res(r.value);return;}if(performance.now()-t0>7)break;}}catch(e){rej(e);return;}setTimeout(go,0);};go();});}
function*envG(x,hop,o){const n=Math.floor(x.length/hop),E=new Float32Array(n);for(let i=0;i<n;i++){let s=0;const a=i*hop,b=Math.min(x.length,a+2*hop);for(let j=a;j<b;j++){const v=x[j];s+=v*v;}E[i]=10*Math.log10(s/Math.max(1,b-a)+1e-14);if((i&4095)===4095)yield;}o.E=E;}
function envOf(x,hop){const n=Math.floor(x.length/hop),E=new Float32Array(n);for(let i=0;i<n;i++){let s=0;const a=i*hop,b=Math.min(x.length,a+2*hop);for(let j=a;j<b;j++){const v=x[j];s+=v*v;}E[i]=10*Math.log10(s/Math.max(1,b-a)+1e-14);}return E;}
function tonesOf(x,sr,E0){
const hop=Math.max(1,Math.round(sr*.004)),E=E0||envOf(x,hop);if(E.length<20)return{T:[],fl:-140,pk:-140};
const s=Float32Array.from(E).sort(),fl=s[Math.floor(s.length*.08)],pk=s[Math.min(s.length-1,Math.floor(s.length*.995))];
if(pk-fl<18||pk<-75)return{T:[],fl,pk};
const on=fl+Math.max(12,.35*(pk-fl)),off=on-4,gap=Math.round(.12*sr/hop),T=[];let st=-1,low=0;
let skip=E[0]>on||E[1]>on;
for(let i=0;i<E.length;i++){if(st<0){if(E[i]>on){st=i;low=0;}continue;}
if(E[i]<off){if(++low>=gap){const e=i-low+1;if(skip)skip=false;else if((e-st)*hop>=.25*sr)T.push([st*hop,Math.min(x.length,(e+1)*hop)]);st=-1;low=0;}}else low=0;}
if(st>=0&&!skip&&(E.length-st)*hop>=.25*sr)T.push([st*hop,x.length,1]);
return{T,fl,pk};
}
function nacI(x,a,M,L){let s=0,e0=0,e1=0;for(let n=a,m=a+L,z=a+M;n<z;n++,m++){const u=x[n],v=x[m];s+=u*v;e0+=u*u;e1+=v*v;}return s/Math.sqrt(e0*e1+1e-30);}
function*scanG(x,a,M,L0,o){
const lo=Math.max(2,Math.floor(L0*.97)),hi=Math.ceil(L0*1.03),v=[];let b=-2,bi=lo;
for(let L=lo;L<=hi;L++){const c=nacI(x,a,M,L);v.push(c);if(c>b){b=c;bi=L;}if(((L-lo)&7)===7)yield;}
const j=bi-lo,y0=j>0?v[j-1]:b,y2=j<v.length-1?v[j+1]:b,dn=y0-2*b+y2;
o.L=bi+(dn<0?Math.max(-.5,Math.min(.5,.5*(y0-y2)/dn)):0);o.c=b;
}
function ph1(x,a,N,f,sr){let re=0,im=0;const om=2*Math.PI*f/sr;for(let n=0;n<N;n++){const v=x[a+n]*(.5-.5*Math.cos(2*Math.PI*(n+.5)/N));re+=v*Math.cos(om*n);im-=v*Math.sin(om*n);}return[Math.atan2(im,re),Math.hypot(re,im)];}
function refF(x,a,N,ft,sr,h){const B=Math.max(16,Math.round(3*sr/ft)),nb=Math.floor(N/B);if(nb<3)return ft;const om=2*Math.PI*h*ft/sr,T=[],Ph=[];let pv=null,acc=0;
for(let b=0;b<nb;b++){let re=0,im=0;const s0=b*B;for(let n=0;n<B;n++){const v=x[a+s0+n]*(.5-.5*Math.cos(2*Math.PI*(n+.5)/B)),q=om*(s0+n);re+=v*Math.cos(q);im-=v*Math.sin(q);}
const p=Math.atan2(im,re);if(pv!=null){let d=p-pv;d-=2*Math.PI*Math.round(d/(2*Math.PI));acc+=d;}pv=p;T.push((s0+B/2)/sr);Ph.push(acc);}
let mt=0,mp=0;for(let i=0;i<nb;i++){mt+=T[i];mp+=Ph[i];}mt/=nb;mp/=nb;let sxy=0,sxx=0;for(let i=0;i<nb;i++){sxy+=(T[i]-mt)*(Ph[i]-mp);sxx+=(T[i]-mt)*(T[i]-mt);}
return sxx>0?ft+sxy/sxx/(2*Math.PI*h):ft;}
function*hdftG(x,a,N,ft,sr,K,o){
const y=new Float64Array(N);let sw=0,sw2=0,et=0,mu=0;for(let n=0;n<N;n++)mu+=x[a+n];mu/=N;
for(let n=0;n<N;n++){const w=.5-.5*Math.cos(2*Math.PI*(n+.5)/N),v=(x[a+n]-mu)*w;sw+=w;sw2+=w*w;y[n]=v;et+=v*v;}
const A=new Float32Array(K+1),P=new Float32Array(K+1);let eh=0;
for(let k=1;k<=K;k++){const om=2*Math.PI*k*ft/sr,c=Math.cos(om),s=Math.sin(om);let cr=1,ci=0,re=0,im=0;
for(let n=0;n<N;n++){const v=y[n];re+=v*cr;im-=v*ci;const t=cr*c-ci*s;ci=cr*s+ci*c;cr=t;}
const am=2*Math.hypot(re,im)/sw;A[k]=am;P[k]=Math.atan2(im,re)+Math.PI/2;eh+=am*am/2*sw2;if((k&3)===3)yield;}
o.A=A;o.P=P;o.res=db20(Math.sqrt(Math.max(1e-12,1-eh/Math.max(1e-30,et))));
}
function*toneG(x,sr,on,off,m,rs,o){
const T0=sr/(440*Math.pow(2,(m-69)/12)),a=Math.round(on+.5*sr),e=Math.round(off-.05*sr),N=Math.min(Math.round(.5*sr),e-a);
let pk=0,clip=0;for(let n=on;n<off;n++){const v=Math.abs(x[n]);if(v>pk)pk=v;if(v>=.999)clip++;}
Object.assign(o,{m,pk:db20(pk),clip,a,N,on,off});
if(N<Math.round(.3*sr)){o.err='kurz';return;}
let s=0;for(let n=a;n<a+N;n++)s+=x[n]*x[n];o.rms=db20(Math.sqrt(s/N));
const M=Math.min(Math.round(.2*sr),N-Math.ceil(2.1*T0)-2);if(M<Math.round(.04*sr)){o.err='kurz';return;}
o.C=[];for(const r of rs){const c={r};yield*scanG(x,a,M,r*T0,c);o.C.push(c);}
}
function pickR(T){const v=new Map();for(const t of T){if(!t.C||t.m>60)continue;const cm=Math.max(...t.C.map(z=>z.c)),p=t.C.find(z=>z.c>=Math.max(.97,cm-.01))||t.C.reduce((u,w)=>w.c>u.c?w:u);v.set(p.r,(v.get(p.r)||0)+1);}
let b=1,bn=-1;for(const[r,n]of v)if(n>bn){bn=n;b=r;}return b;}
function*finG(x,sr,t,r){
const c=t.C.find(z=>z.r===r)||t.C[0];t.c=c.c;let ft=sr/c.L;
const H=Math.max(1,Math.min(3,Math.floor(.4*sr/ft)));let h=1,ha=-1;for(let k=1;k<=H;k++){const q=ph1(x,t.a,t.N,k*ft,sr)[1];if(q>ha){ha=q;h=k;}}yield;
ft=refF(x,t.a,t.N,ft,sr,h);yield;ft=refF(x,t.a,t.N,ft,sr,h);yield;
t.ft=ft;t.f0=ft*r;t.ct=1200*Math.log2(t.f0/(440*Math.pow(2,(t.m-69)/12)));
const K=Math.max(1,Math.min(Math.floor(64*r),Math.floor(.47*sr/ft)));yield*hdftG(x,t.a,t.N,ft,sr,K,t);
}
function*stepG(k,x,sr,T){
const kd=kindOf(k),o={k,st:'ok',why:[],at:Date.now()};
let pk=0,s=0;for(let n=0;n<x.length;n++){const v=x[n];s+=v*v;if(v>pk)pk=v;else if(-v>pk)pk=-v;}
const PK=db20(pk),RMS=db20(Math.sqrt(s/Math.max(1,x.length)));
if(kd==='stille'){o.res={pk:PK,rms:RMS,sec:x.length/sr};if(x.length<9.5*sr){o.st='err';o.why.push('zu kurz ('+fx(x.length/sr)+' s, 10 s nötig)');}else if(PK>-40){o.st='warn';o.why.push('lautes Grundrauschen ('+fx(PK)+' dBFS Spitze)');}return o;}
if(kd==='test'){
o.res={pk:PK,rms:RMS,tones:T.length};
if(PK<-60){o.st='err';o.why.push('stille Datei – kein Signal');}
else if(PK>=-1){o.st='err';o.why.push('übersteuert ('+fx(PK)+' dBFS) – GAIN zurückdrehen');}
else if(PK<-30){o.st='err';o.why.push('zu leise ('+fx(PK)+' dBFS) – GAIN aufdrehen');}
else if(!T.length){o.st='err';o.why.push('kein Ton erkannt');}
else if(PK>-6){o.st='warn';o.why.push('etwas laut ('+fx(PK)+' dBFS, Ziel −12 … −6)');}
else if(PK<-12){o.st='warn';o.why.push('etwas leise ('+fx(PK)+' dBFS, Ziel −12 … −6)');}
return o;}
if(PK<-60){o.st='err';o.why.push('stille Aufnahme – kein Signal');return o;}
if(T.length!==7){o.st='err';o.why.push(T.length<7?'nur '+T.length+' Töne erkannt':T.length+' Töne erkannt (7 erwartet)');return o;}
const rs=kd==='ref'?[1]:RS,tones=[];
for(let j=0;j<7;j++){const t={};yield*toneG(x,sr,T[j][0],T[j][1],24+12*j,rs,t);tones.push(t);}
const kz=tones.filter(t=>t.err).map(t=>CN[(t.m-24)/12]);if(kz.length){o.st='err';o.why.push('Ton zu kurz ('+kz.join(', ')+')');return o;}
if(tones.some(t=>t.clip>0)||PK>=-.1){o.st='err';o.why.push('übersteuert – bitte neu aufnehmen (AMP LEVEL einmal für alles senken)');}
if(PK<-30){o.st='err';o.why.push('zu leise ('+fx(PK)+' dBFS)');}
const r=pickR(tones);for(const t of tones)yield*finG(x,sr,t,r);
const bad=tones.filter(t=>Math.abs(t.ct)>45);if(bad.length){o.st='err';o.why.push('Tonhöhe passt nicht: '+bad.map(t=>CN[(t.m-24)/12]+' '+(t.ct>0?'+':'')+Math.round(t.ct)+' ct').join(', ')+' (OCTAVE SHIFT prüfen)');}
if(o.st!=='err'){
if(tones.some(t=>t.m<=60&&t.c<.97)){o.st='warn';o.why.push('keine klare Wiederholung (gemittelt über die Notenperiode)');}
if(kd==='welle'){const r0=MKTAB.r(k-2);if(Math.abs(r0-r)>.01){o.st='warn';o.why.push('Wiederholung nach '+fx(r,2)+' Perioden (bisher '+fx(r0,2)+')');}}
}
o.res={r,tones:tones.map(t=>({m:t.m,ft:t.ft,f0:t.f0,ct:t.ct,c:t.c,pk:t.pk,rms:t.rms,res:t.res,on:t.on/sr,off:t.off/sr,A:t.A,P:t.P}))};
return o;
}
// ---------- Dateien lesen (WAV, AIFF) ----------
function ext80(v,o){const e=v.getUint16(o)&32767,s=v.getUint16(o)&32768?-1:1,hi=v.getUint32(o+2),lo=v.getUint32(o+6);if(!e&&!hi&&!lo)return 0;return s*(hi*4294967296+lo)*Math.pow(2,e-16383-63);}
function*pcmG(v,off,len,ch,bits,fl,le,sr,o){const r=pcm(v,off,len,ch,bits,fl,le,sr,1);if(r.err){o.r=r;return;}const fr=r.fr;for(let i0=0;i0<fr;i0+=65536){pcmFill(v,r,i0,Math.min(fr,i0+65536));yield;}o.r={sr,ch:r.ch};}
function pcmFill(v,r,i0,i1){const{off,ch,bps,bits,fl,le}=r.m,out=r.ch;for(let i=i0,p=off+i0*ch*bps;i<i1;i++)for(let c=0;c<ch;c++,p+=bps){let x;
if(fl)x=bits===64?v.getFloat64(p,le):v.getFloat32(p,le);else if(bits===16)x=v.getInt16(p,le)/32768;
else if(bits===24){const b0=v.getUint8(p),b1=v.getUint8(p+1),b2=v.getUint8(p+2);let u=le?b0|b1<<8|b2<<16:b2|b1<<8|b0<<16;if(u&8388608)u-=16777216;x=u/8388608;}
else if(bits===32)x=v.getInt32(p,le)/2147483648;else x=le?(v.getUint8(p)-128)/128:v.getInt8(p)/128;out[c][i]=x;}}
function pcm(v,off,len,ch,bits,fl,le,sr,lazy){
const bps=bits>>3,fr=Math.floor(len/(ch*bps)),out=[];if(!fr||!ch||!bps)return{err:'leer'};if(!(bits===8||bits===16||bits===24||bits===32||fl&&bits===64))return{err:'fmt',why:bits+' Bit'};
for(let c=0;c<ch;c++)out.push(new Float32Array(fr));if(lazy)return{fr,ch:out,m:{off,ch,bps,bits,fl,le}};
for(let i=0,p=off;i<fr;i++)for(let c=0;c<ch;c++,p+=bps){let x;
if(fl)x=bits===64?v.getFloat64(p,le):v.getFloat32(p,le);
else if(bits===16)x=v.getInt16(p,le)/32768;
else if(bits===24){const b0=v.getUint8(p),b1=v.getUint8(p+1),b2=v.getUint8(p+2);let u=le?b0|b1<<8|b2<<16:b2|b1<<8|b0<<16;if(u&8388608)u-=16777216;x=u/8388608;}
else if(bits===32)x=v.getInt32(p,le)/2147483648;
else if(bits===8)x=le?(v.getUint8(p)-128)/128:v.getInt8(p)/128;
else return{err:'fmt',why:bits+' Bit'};
out[c][i]=x;}
return{sr,ch:out};
}
function readAudio(b){
const v=new DataView(b),L=b.byteLength,t=o=>o+4<=L?String.fromCharCode(v.getUint8(o),v.getUint8(o+1),v.getUint8(o+2),v.getUint8(o+3)):'';
if(L<12)return{err:'fmt'};const id=t(0),ty=t(8);
if(id==='RIFF'&&ty==='WAVE'){let o=12,f=null,d=null;
while(o+8<=L){const c=t(o),n=v.getUint32(o+4,true);if(c==='fmt '){let ff=v.getUint16(o+8,true);if(ff===65534&&n>=40)ff=v.getUint16(o+32,true);f={ff,ch:v.getUint16(o+10,true),sr:v.getUint32(o+12,true),bits:v.getUint16(o+22,true)};}else if(c==='data')d=[o+8,Math.min(n,L-o-8)];o+=8+n+(n&1);}
if(!f||!d)return{err:'leer'};if(f.ff!==1&&f.ff!==3)return{err:'fmt',why:'WAV-Kodierung '+f.ff};return pcm(v,d[0],d[1],f.ch,f.bits,f.ff===3,true,f.sr);}
if(id==='FORM'&&(ty==='AIFF'||ty==='AIFC')){let o=12,c0=null,d=null;
while(o+8<=L){const c=t(o),n=v.getUint32(o+4);if(c==='COMM')c0={ch:v.getUint16(o+8),bits:v.getUint16(o+14),sr:ext80(v,o+16),cp:ty==='AIFC'&&n>=22?t(o+26).toLowerCase():'none'};else if(c==='SSND'){const of=v.getUint32(o+8);d=[o+16+of,Math.min(n-8-of,L-o-16-of)];}o+=8+n+(n&1);}
if(!c0||!d)return{err:'leer'};const cp=c0.cp;
if(cp==='none'||cp==='twos')return pcm(v,d[0],d[1],c0.ch,c0.bits,false,false,c0.sr);
if(cp==='sowt')return pcm(v,d[0],d[1],c0.ch,c0.bits,false,true,c0.sr);
if(cp==='fl32'||cp==='fl64')return pcm(v,d[0],d[1],c0.ch,cp==='fl32'?32:64,true,false,c0.sr);
return{err:'fmt',why:'AIFC „'+cp+'“'};}
const sn=t(4)==='ftyp'?'M4A/AAC':id==='caff'?'CAF':id==='OggS'?'OGG':id.slice(0,3)==='ID3'||(v.getUint8(0)===255&&(v.getUint8(1)&224)===224)?'MP3':id==='fLaC'?'FLAC':'';
return{err:'fmt',why:sn};
}
const FMT_MSG=w=>'Dieses Format'+(w?' ('+w+')':'')+' kann die App nicht lesen. Bitte als AIFF oder WAV sichern: in der Aufnahme-App beim Teilen „Song“ → Format AIFF (nicht AAC/M4A) → „In Dateien sichern“.';
function mapName(nm){
const s=String(nm||'').toLowerCase().replace(/\.(wav|wave|aif|aiff|aifc)$/,'').replace(/ä/g,'ae').replace(/[_\s]+/g,'-').trim();
if(s==='test')return{k:1};if(/^(ref|ref-?saege|saege|ref-?saw)$/.test(s))return{k:2};if(/^(stille|silence)$/.test(s))return{k:NS};
let m=/^sw-?0*(\d{1,2})-0*(\d{1,2})$/.exec(s);if(m){const a=+m[1],b=+m[2];if(a>=1&&b===a+7&&b<=64&&(a-1)%8===0)return{g:a};}
m=/^sw-?0*(\d{1,2})$/.exec(s);if(m&&+m[1]>=1&&+m[1]<=64)return{k:+m[1]+2};
return null;
}
const mapTxt=m=>!m?'– zuordnen –':m.g?'Sammel '+m.g+'–'+(m.g+7):m.k===1?'Test':m.k===2?'Bezug (Säge)':m.k===NS?'Stille':'Welle '+(m.k-2);
function chanOf(a){if(a.ch.length<2)return{x:a.ch[0],c:1,n:1};const e=a.ch.map(x=>{let s=0;for(let i=0;i<x.length;i+=4)s+=x[i]*x[i];return s;});const c=e[1]>e[0]?1:0;return{x:a.ch[c],c:c+1,n:a.ch.length,quiet:e[1-c]<e[c]*1e-4};}
// ---------- Speicher, Korrektur, Tabellen ----------
function hcurve(ref){
const pts=[];for(const t of ref.res.tones)for(let n=1;n<t.A.length;n++){const a=t.A[n];if(a>1e-7)pts.push([Math.log2(n*t.ft),db20(a*n*Math.PI/2),a]);}
const X0=4,DX=1/12,NB=Math.ceil((14.6-X0)/DX)+1,B=new Float64Array(NB),ok=new Uint8Array(NB);
for(let b=0;b<NB;b++){const x=X0+b*DX;let s=0,ws=0;for(const p of pts){const d=Math.abs(p[0]-x);if(d<1/6){const w=(1-6*d)*p[2];s+=w*p[1];ws+=w;}}if(ws>0){B[b]=s/ws;ok[b]=1;}}
let f=-1;for(let b=0;b<NB;b++)if(ok[b]){f=b;break;}if(f<0)return null;
for(let b=0;b<f;b++)B[b]=B[f];for(let b=f+1;b<NB;b++)if(!ok[b])B[b]=B[b-1];
const H=hz=>{const x=(Math.log2(Math.max(16,hz))-X0)/DX,i=Math.min(NB-2,Math.max(0,Math.floor(x))),u=Math.min(1,Math.max(0,x-i));return B[i]+(B[i+1]-B[i])*u;};H.B=B;H.X0=X0;H.DX=DX;return H;
}
function tabOf(n,st,H){
const oct=[null,null,null,null,null,null,null,null];
st.res.tones.forEach((t,j)=>{if(!t.A)return;const K=t.A.length-1,A=new Float32Array(K+1);for(let k=1;k<=K;k++)A[k]=t.A[k]/Math.pow(10,H(k*t.ft)/20);oct[j]={j,ft:t.ft,A,P:Float32Array.from(t.P)};});
const ref=oct[3]||oct.find(Boolean);
if(ref)for(const o of oct){if(!o||o===ref)continue;const K=Math.min(16,o.A.length-1,ref.A.length-1);let bt=0,bv=-Infinity;
for(let s=0;s<512;s++){const tau=2*Math.PI*s/512;let v=0;for(let k=1;k<=K;k++)v+=ref.A[k]*o.A[k]*Math.cos(o.P[k]+k*tau-ref.P[k]);if(v>bv){bv=v;bt=tau;}}
for(let k=1;k<o.P.length;k++)o.P[k]=(o.P[k]+k*bt)%(2*Math.PI);}
return{n,r:st.res.r,oct,at:Date.now()};
}
function qual(n){
const st=Q.steps[n+2],tb=Q.tabs.get(n);if(!st)return null;
const q={st:st.st,why:st.why.slice(),r:st.res&&st.res.r};if(!tb||!st.res)return q;
const T=st.res.tones,sil=Q.steps[NS],t4=T[3]||T[0],o4=tb.oct[3]||tb.oct.find(Boolean);
q.ac=Math.min(...T.filter(t=>t.m<=60).map(t=>t.c));q.res=Math.max(...T.map(t=>t.res));q.pk=Math.max(...T.map(t=>t.pk));
q.snr=sil&&sil.res&&t4?t4.rms-sil.res.rms:null;q.r0=MKTAB.r(n);
q.okt=tb.oct.slice(0,7).map(Boolean);
try{const f=MKTAB.OCTF[3],H=MKTAB.harm(n,f),g=MKTAB.norm(n,f),K=Math.min(o4.A.length-1,Math.floor(64*q.r));let eo=0,ep=0;
for(let k=1;k<=K;k++){eo+=o4.A[k]*o4.A[k]/2;ep+=Math.pow(H.A[k]*g,2)/2;}
q.pegel=10*Math.log10(eo/Math.max(1e-30,ep));
const D=[],lo=10*Math.log10(eo),lp=10*Math.log10(ep);for(let k=1;k<=Math.min(16,K);k++){const a=db20(o4.A[k])-lo,b=db20(H.A[k]*g)-lp;if(a>-60||b>-60)D.push(Math.abs(Math.max(a,-60)-Math.max(b,-60)));}
D.sort((a,b)=>a-b);q.nzMed=D.length?D[D.length>>1]:null;q.nzMax=D.length?D[D.length-1]:null;
const band=(A,gg)=>[[1,1],[2,2],[3,4],[5,8],[9,16]].map(([a,b])=>{let e=0;for(let k=a;k<=Math.min(b,K);k++)e+=Math.pow(A[k]*gg,2);return 10*Math.log10(e+1e-30);});
const bo=band(o4.A,1),bp=band(H.A,g);q.band=Math.max(...bo.map((v,i)=>Math.abs((v-lo)-(bp[i]-lp))));}catch(e){}
if(q.snr!=null&&q.snr<40&&q.st==='ok')q.st='warn';
if(q.okt.some(x=>!x))q.why.push('fehlende Oktave nimmt den Nachbarn');
return q;
}
async function loadAll(){
try{const S_=await MKOWN.all('steps');Q.steps={};for(const[k,v]of S_)if(v)Q.steps[+k]=v;
const T=await MKOWN.all('tab');Q.tabs=new Map();for(const[k,v]of T)if(v&&v.oct)Q.tabs.set(+k,v);
const m=await MKOWN.get('meta','state');Q.meta=m||{};Q.loaded=true;}catch(e){Q.err=e;Q.loaded=true;}
Q.k=nextOpen(1);
}
const done_=k=>{const s=Q.steps[k];return!!s&&s.st!=='err';};
function nextOpen(from){for(let k=from;k<=NS;k++)if(!done_(k))return k;for(let k=1;k<from;k++)if(!done_(k))return k;return Math.min(NS,from);}
async function saveStep(o){
Q.steps[o.k]=o;await MKOWN.put('steps',o.k,o);
await MKOWN.put('meta','state',Object.assign(Q.meta||{},{k:Q.k,at:Date.now(),use:MKOWN.S.use}));
const kd=kindOf(o.k);
if(kd==='ref')await rebuild(null);else if(kd==='welle')await rebuild([o.k-2]);
}
async function rebuild(list){
const ref=Q.steps[2];Q.H=ref&&ref.st!=='err'&&ref.res?hcurve(ref):null;
const L=list||Array.from({length:64},(_,i)=>i+1);
for(const n of L){const st=Q.steps[n+2];let t=null;if(Q.H&&st&&st.st!=='err'&&st.res&&st.res.tones)t=tabOf(n,st,Q.H);
if(t)Q.tabs.set(n,t);else Q.tabs.delete(n);await MKOWN.put('tab',n,t);}
MKOWN.set(new Map(Q.tabs));
}
// ---------- Seite ----------
const CSS=`#mkRec{position:fixed;inset:0;z-index:300;display:flex;flex-direction:column;background:radial-gradient(120% 80% at 20% 0%,#16303a 0,#0d1418 60%,#0a0e11 100%);color:#e8f1f2;font:14px/1.35 var(--font-ui,system-ui);padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);box-sizing:border-box}
#mkRec *{box-sizing:border-box}#mkRec button{font:inherit;color:inherit;touch-action:manipulation}
.mkr-h{flex:none;display:flex;align-items:center;gap:8px;height:48px;padding:0 0 0 12px}.mkr-h b{font-size:16px;letter-spacing:.02em;flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.mkr-own{flex:none;font-size:11px;padding:3px 8px;border-radius:10px;background:#2a3b40;color:#9fd6d0;white-space:nowrap}.mkr-own.on{background:#1f5f4f;color:#d9fff2}
.mkr-x{width:48px;height:48px;border:0;background:none;font-size:20px}
.mkr-tabs{flex:none;display:flex;gap:4px;padding:0 8px 6px}.mkr-tabs button{flex:1 1 0;min-height:44px;border-radius:10px;border:1px solid #2c4248;background:#132126;font-weight:700;letter-spacing:.03em}.mkr-tabs button.on{background:#e7b65a;color:#1d1304;border-color:#e7b65a}
.mkr-b{flex:1 1 auto;min-height:0;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;padding:4px 10px 12px;overscroll-behavior:contain}
.mkr-p[hidden]{display:none}.mkr-c{background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.08);border-radius:14px;padding:10px;margin:0 0 10px}
.mkr-c h4{margin:0 0 6px;font-size:11px;letter-spacing:.08em;color:#8fb3b8;font-weight:700;text-transform:uppercase}
.mkr-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.mkr-btn{min-height:44px;min-width:44px;padding:0 14px;border-radius:11px;border:1px solid #35545b;background:#18292e;font-weight:700}
.mkr-btn.go{background:#e7b65a;color:#1d1304;border-color:#e7b65a}.mkr-btn.rec{min-width:132px;background:#c8372d;border-color:#ff6a5c;color:#fff}.mkr-btn.rec.on{background:#3a1512;border-color:#c8372d}.mkr-btn:disabled{opacity:.4}
.mkr-dev{font-size:13px;color:#cfe3e5;overflow-wrap:anywhere}.mkr-warn{margin-top:6px;padding:8px 10px;border-radius:10px;background:#5a1210;color:#ffd6d1;font-weight:700}.mkr-warn[hidden]{display:none}
.mkr-m{display:block;width:100%;height:40px;border-radius:8px;background:#071013}.mkr-mv{font:600 12px/1.3 var(--font-num,ui-monospace,monospace);color:#bcd3d6;margin-top:4px}
.mkr-n{font-size:12px;color:#8fb3b8;font-weight:700;letter-spacing:.05em}.mkr-t{font-size:22px;font-weight:800;margin:2px 0 6px}
.mkr-l{margin:0 0 8px;padding:0;list-style:none}.mkr-l li{font-size:17px;font-weight:650;line-height:1.3;padding:3px 0;overflow-wrap:anywhere;color:#f4fafa}.mkr-l li:first-child{color:#ffd27a}
.mkr-s{min-height:22px;margin:6px 0;font-weight:700}.mkr-s.ok{color:#7ef0b0}.mkr-s.warn{color:#ffd27a}.mkr-s.err{color:#ff8a80}
.mkr-list{display:flex;gap:4px;overflow-x:auto;overflow-y:hidden;padding-bottom:4px;touch-action:pan-x;overscroll-behavior:contain}
.mkr-list button{flex:none;width:44px;height:44px;border-radius:9px;border:1px solid #2c4248;background:#122024;font:700 12px/1 var(--font-num,ui-monospace,monospace)}
.mkr-list button.ok{background:#174a39;border-color:#2f8f6c}.mkr-list button.warn{background:#4a3a12;border-color:#a8822c}.mkr-list button.err{background:#4b1714;border-color:#a8382d}.mkr-list button.cur{outline:2px solid #e7b65a;outline-offset:1px}
.mkr-p p{margin:0 0 8px;color:#cfe3e5;overflow-wrap:anywhere}.mkr-small{font-size:12px;color:#8fb3b8}
.mkr-bar{height:8px;border-radius:4px;background:#071013;overflow:hidden;margin:8px 0 4px}.mkr-bar i{display:block;height:100%;width:100%;background:#e7b65a;transform-origin:0 50%;transform:scaleX(0)}
.mkr-fl{display:flex;flex-direction:column;gap:4px}.mkr-fr{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:6px 0;border-top:1px solid rgba(255,255,255,.06)}.mkr-fr b{flex:1 1 140px;min-width:0;overflow-wrap:anywhere;font-size:13px}
.mkr-fr select{min-height:44px;max-width:100%;border-radius:10px;background:#18292e;color:#e8f1f2;border:1px solid #35545b;padding:0 8px;font:inherit}.mkr-fr span{font-size:12px;width:100%;overflow-wrap:anywhere}
.mkr-fr span.ok{color:#7ef0b0}.mkr-fr span.warn{color:#ffd27a}.mkr-fr span.err{color:#ff8a80}
.mkr-rp{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px}.mkr-q{border-radius:10px;padding:6px 8px;background:#122024;border-left:4px solid #3a5258;font-size:11.5px;line-height:1.35;overflow-wrap:anywhere;min-width:0}
.mkr-q b{font-size:13px}.mkr-q.ok{border-left-color:#2fbf86}.mkr-q.warn{border-left-color:#e2b13c}.mkr-q.err{border-left-color:#e0473a}.mkr-q i{font-style:normal;letter-spacing:2px;color:#7ef0b0}
.mkr-f{flex:none;display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:6px 10px 8px;border-top:1px solid rgba(255,255,255,.08);background:rgba(0,0,0,.25)}
.mkr-seg{display:flex;border-radius:11px;overflow:hidden;border:1px solid #35545b}.mkr-seg button{min-height:44px;padding:0 12px;border:0;background:#18292e;font-weight:700}.mkr-seg button.on{background:#2fbf86;color:#05241a}
@media (min-width:700px) and (orientation:landscape){.mkr-p[data-p="rec"]{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:0 10px;align-items:start}.mkr-p[data-p="rec"] .mkr-wide{grid-column:1/-1}}`;
function css(){if(document.getElementById('mkr-css'))return;const s=document.createElement('style');s.id='mkr-css';s.textContent=CSS;document.head.appendChild(s);}
function open(o){
o=o||{};
if(Q.open){if(o.tab)tabTo(o.tab);return true;}
try{if(EL.menu&&EL.menu.classList.contains('open'))closeMenu();}catch(e){}
try{closePop();}catch(e){}
css();Q.open=true;Q.tab=o.tab||(micAvail()?'rec':'dat');
quiet();
const d=el('div','');d.id='mkRec';d.setAttribute('role','dialog');d.setAttribute('aria-label','Eigene Speicherwellen');document.body.appendChild(d);
build(d);
const fin=()=>{Q.k=Math.min(NS,Math.max(1,Q.k));render();};
(Q.loaded?Promise.resolve():loadAll()).then(fin,fin);
persist();
return true;
}
function quiet(){try{if(R.playing)stop();}catch(e){logErr(e);}try{panic();}catch(e){}outCut();}
function close(){
if(!Q.open)return;
if(Q.rec)recStop(false);
micOff();
const d=document.getElementById('mkRec');if(d)d.remove();
Q.open=false;Q.ui=null;outBack();
try{shieldTap();}catch(e){}
}
function outCut(){
const c=AU.ctx,M=AU.M;if(!c||!M||!M.ceil||Q.outOff)return;
try{M.ceil.disconnect(c.destination);Q.outOff={M,c};}catch(e){Q.outOff=false;}
}
function outBack(){const o=Q.outOff;Q.outOff=false;if(!o||!o.M)return;try{if(AU.M===o.M&&AU.ctx===o.c)o.M.ceil.connect(o.c.destination);}catch(e){logErr(e);}}
function tabTo(t){if(t==='rec'&&!micAvail())t='dat';Q.tab=t;render();}
function build(d){
const H=el('div','mkr-h','<b>Eigene Speicherwellen</b><span class="mkr-own"></span>'),x=el('button','mkr-x rb','✕');x.setAttribute('aria-label','Schließen');on(x,'click',close);H.appendChild(x);
const tabs=el('div','mkr-tabs');for(const[t,l]of[['rec','Aufnehmen'],['dat','Dateien'],['ber','Bericht']]){if(t==='rec'&&!micAvail())continue;const b=el('button','',l);b.dataset.t=t;on(b,'click',()=>tabTo(t));tabs.appendChild(b);}
const B=el('div','mkr-b');
// Aufnehmen
const pr=el('section','mkr-p');pr.dataset.p='rec';
const cIn=el('div','mkr-c','<h4>Eingang</h4>'),dev=el('div','mkr-dev'),warn=el('div','mkr-warn','Sprach-Filter aktiv – so nicht aufnehmen'),rIn=el('div','mkr-row'),bMic=el('button','mkr-btn go','Mikrofon starten');
warn.hidden=true;rIn.style.marginTop='8px';rIn.appendChild(bMic);on(bMic,'click',()=>{if(Q.mic)micOff();else micOn();});
const cv=document.createElement('canvas');cv.className='mkr-m';const mv=el('div','mkr-mv');
cIn.append(dev,warn,rIn);
const cM=el('div','mkr-c','<h4>Pegel</h4>');cM.append(cv,mv);
const cS=el('div','mkr-c'),sN=el('div','mkr-n'),sT=el('div','mkr-t'),sL=el('ul','mkr-l'),sS=el('div','mkr-s'),sR=el('div','mkr-row');
const bPrev=el('button','mkr-btn mkr-prev','◂'),bRec=el('button','mkr-btn rec','● Aufnehmen'),bNext=el('button','mkr-btn mkr-next','Weiter ▸');bPrev.setAttribute('aria-label','Schritt zurück');
on(bPrev,'click',()=>goStep(Q.k-1));on(bNext,'click',()=>goStep(Q.k+1));on(bRec,'click',()=>{if(Q.rec)recStop(true);else recStart();});
sR.append(bPrev,bRec,bNext);cS.append(sN,sT,sL,sS,sR);
const cL=el('div','mkr-c mkr-wide','<h4>Alle 67 Schritte</h4>'),list=el('div','mkr-list');cL.appendChild(list);
for(let k=1;k<=NS;k++){const b=el('button','',k===1?'P':k===2?'S':k===NS?'∅':String(k-2));b.dataset.k=k;b.setAttribute('aria-label','Schritt '+k+' '+stepTxt(k).t);on(b,'click',()=>goStep(k));list.appendChild(b);}
const colA=el('div',''),colB=el('div','');colA.append(cIn,cM);colB.append(cS);pr.append(colA,colB,cL);
// Dateien
const pd=el('section','mkr-p');pd.dataset.p='dat';
const cD=el('div','mkr-c','<h4>Ersatzweg: Dateien</h4><p>WAV oder AIFF aus „Dateien“. Namen: <b>test</b>, <b>ref-saege</b>, <b>sw-01</b> … <b>sw-64</b> (oder je 8 Wellen <b>sw-01-08</b> … <b>sw-57-64</b> mit ≥ 3 s Stille dazwischen), <b>stille</b>. Zuerst die Testdatei prüfen.</p>');
const rD=el('div','mkr-row'),bTest=el('button','mkr-btn mkr-test','Testdatei prüfen'),bFiles=el('button','mkr-btn go mkr-files','Dateien laden'),bAna=el('button','mkr-btn mkr-ana','Auswerten'),bStop=el('button','mkr-btn mkr-stop','Abbrechen');
const inT=document.createElement('input'),inF=document.createElement('input');for(const i of[inT,inF]){i.type='file';i.hidden=true;i.className='mkr-in';}inF.multiple=true;inT.dataset.k='test';inF.dataset.k='files';
on(bTest,'click',()=>{inT.value='';inT.click();});on(bFiles,'click',()=>{inF.value='';inF.click();});
on(inT,'change',()=>filesIn(inT.files,true));on(inF,'change',()=>filesIn(inF.files,false));on(bAna,'click',()=>filesRun());on(bStop,'click',()=>{if(Q.busy)Q.busy.cancel=true;});
rD.append(bTest,bFiles,bAna,bStop,inT,inF);
const tRes=el('div','mkr-s'),bar=el('div','mkr-bar','<i></i>'),bT=el('div','mkr-small'),fl=el('div','mkr-fl');
cD.append(rD,tRes,bar,bT,fl);if(!micAvail())pd.appendChild(el('div','mkr-c','<p>Aufnehmen geht nur, wenn die App direkt im Browser-Fenster offen ist (nicht eingebettet in einer anderen App). Hier geht nur der Weg über Dateien.</p>'));pd.appendChild(cD);
// Bericht
const pb=el('section','mkr-p');pb.dataset.p='ber';
const cB=el('div','mkr-c','<h4>Güte je Welle</h4>'),bSum=el('p',''),rp=el('div','mkr-rp'),bLeg=el('p','mkr-small','r = Wiederholung nach r Notenperioden (gelb: anders als bisher) · Pegel = Abstand zur bisherigen Nachzeichnung · Teiltöne 1–16: mittlere und größte Abweichung der Form · Bänder: größte Abweichung in den Oktav-Bändern bis Teilton 16 · Abstand = Rauschabstand zur Stille-Aufnahme · ●●●●●●● = Oktaven C1 … C7'),bSto=el('p','mkr-small');
cB.append(bSum,rp,bLeg,bSto);pb.appendChild(cB);
B.append(pr,pd,pb);
// Fuß
const F=el('div','mkr-f'),seg=el('div','mkr-seg'),sOwn=el('button','','Eigene Wellen'),sPh=el('button','','Platzhalter benutzen');seg.append(sOwn,sPh);
on(sOwn,'click',()=>{MKOWN.setUse(true);render();});on(sPh,'click',()=>{MKOWN.setUse(false);render();});
const bPack=el('button','mkr-btn go','Wellen an den Bau geben');on(bPack,'click',()=>pack(true).catch(e=>{logErr(e);toast('Wellen-Paket fehlgeschlagen');}));
F.append(seg,bPack);
d.append(H,tabs,B,F);
Q.ui={d,own:H.querySelector('.mkr-own'),tabs,B,pr,pd,pb,dev,warn,bMic,cv,mv,sN,sT,sL,sS,bPrev,bRec,bNext,list,bTest,bFiles,bAna,bStop,inT,inF,tRes,bar:bar.firstChild,bT,fl,bSum,rp,bSto,sOwn,sPh,bPack};
}
function goStep(k){if(Q.rec)return;Q.k=clamp(k,1,NS);Q.last=null;render();const b=Q.ui&&Q.ui.list.querySelector('button[data-k="'+Q.k+'"]');if(b)try{b.scrollIntoView({block:'nearest',inline:'center'});}catch(e){}}
function txtSt(s){return!s?'':s.st==='ok'?'✓ '+(s.why.length?s.why.join(' · '):'gut'):(s.st==='warn'?'△ ':'✗ ')+s.why.join(' · ');}
function render(){
const u=Q.ui;if(!u||!u.d.isConnected)return;
for(const b of u.tabs.children)b.classList.toggle('on',b.dataset.t===Q.tab);
u.pr.hidden=Q.tab!=='rec';u.pd.hidden=Q.tab!=='dat';u.pb.hidden=Q.tab!=='ber';
const n=MKOWN.n(),tot=Q.tabs.size;u.own.textContent=tot?(MKOWN.S.use?n+' eigene Wellen klingen':'Platzhalter klingen'):'noch keine eigenen';u.own.classList.toggle('on',!!n);
u.sOwn.classList.toggle('on',MKOWN.S.use);u.sPh.classList.toggle('on',!MKOWN.S.use);u.sOwn.disabled=!tot;u.bPack.disabled=!tot||!!Q.busy;
// Eingang
if(Q.mic){const s=Q.set||{};u.dev.textContent='Eingang: '+(Q.dev||'Standard-Eingang')+' · '+(s.channelCount||'?')+(s.channelCount===1?' Kanal':' Kanäle')+(s.sampleRate?' · '+Math.round(s.sampleRate/100)/10+' kHz':'')+' · Sprach-Filter '+(Q.warn?'AN':'aus ✓')+(Q.ch?' · Signal auf Kanal '+Q.ch:'');}
else u.dev.textContent=Q.err?'Mikrofon: '+errTxt(Q.err):Q.micP?'Mikrofon wird geöffnet … (Erlaubnis geben)':'Mikrofon aus · USB-Mischpult am iPhone anschließen, dann „Mikrofon starten“.';
u.warn.hidden=!Q.warn;u.bMic.textContent=Q.mic?'Mikrofon aus':'Mikrofon starten';u.bMic.disabled=!!Q.micP||!!Q.rec;
// Schritt
const st=stepTxt(Q.k),s=Q.steps[Q.k];
u.sN.textContent='SCHRITT '+Q.k+' / '+NS;u.sT.textContent=st.t;
u.sL.innerHTML=st.l.map(x=>'<li>'+esc(x)+'</li>').join('');
let t='',cl='';
if(Q.rec){const kd=kindOf(Q.k);t=kd==='stille'?'Aufnahme läuft … '+fx(Q.rec.n/AU.ctx.sampleRate,1)+' / 10 s':'Aufnahme läuft … Töne: '+Q.rec.T+' / '+(kd==='test'?1:7);cl='';}
else if(Q.ana){t='wird ausgewertet …';}
else if(s){t=txtSt(s);cl=s.st;}
else t=Q.mic?'bereit':'';
u.sS.textContent=t;u.sS.className='mkr-s'+(cl?' '+cl:'');
u.bRec.textContent=Q.rec?'■ Stopp':s?'● Nochmal':'● Aufnehmen';u.bRec.classList.toggle('on',!!Q.rec);
u.bRec.disabled=!Q.mic||Q.warn||Q.ana||!!Q.micP;u.bPrev.disabled=!!Q.rec||Q.k<=1;u.bNext.disabled=!!Q.rec||Q.k>=NS;
for(const b of u.list.children){const k=+b.dataset.k,x=Q.steps[k];b.className=(x?x.st:'')+(k===Q.k?' cur':'');}
// Dateien
const F=Q.files,busy=!!Q.busy;u.bAna.hidden=!F.some(f=>f.m&&!f.done&&!f.err);u.bStop.hidden=!busy;u.bTest.disabled=busy;u.bFiles.disabled=busy;u.bAna.disabled=busy;
u.bar.parentNode.hidden=!busy&&!Q.prog;u.bar.style.transform='scaleX('+(Q.prog||0).toFixed(3)+')';u.bT.textContent=Q.progT||'';
filesPaint();
if(Q.tab==='ber')report();
}
function errTxt(e){return({NotAllowedError:'nicht erlaubt (Einstellungen → Website → Mikrofon → Erlauben)',NotFoundError:'kein Eingang gefunden',NotReadableError:'Eingang belegt (Telefonat oder andere App?)',OverconstrainedError:'Einstellung nicht möglich',SecurityError:'auf dieser Seite nicht erlaubt',AbortError:'Start abgebrochen'})[e&&e.name]||(e&&e.message)||'Fehler';}
function persist(){const sm=navigator.storage;if(!sm||!sm.persist){Q.persist='nicht verfügbar';return;}
sm.persist().then(v=>{Q.persist=v?'ja – der Browser hebt die Daten dauerhaft auf':'nein – der Browser darf die Daten bei Platzmangel löschen';render();},()=>{Q.persist='unbekannt';});}
// ---------- Mikrofon ----------
async function micOn(){
if(!micAvail()||Q.mic||Q.micP)return;
Q.err=null;Q.gum++;const c=ensureAudio();try{const p=c.resume();if(p&&p.catch)p.catch(()=>{});}catch(e){}
quiet();
Q.back=[...MICTAP.users];for(const u_ of Q.back)try{micTapPut(u_);}catch(e){}
try{micSess('play-and-record');}catch(e){}
const C={echoCancellation:false,noiseSuppression:false,autoGainControl:false,channelCount:2};
const gum=id=>navigator.mediaDevices.getUserMedia({audio:Object.assign({},C,id?{deviceId:{exact:id}}:{})});
const halt=st=>st.getTracks().forEach(t=>{try{t.stop();}catch(e){}});
Q.micP=(async()=>{
let st=await gum(null);
try{const L=await micInList(),p2=micInPick(L),t0=st.getAudioTracks()[0],g=t0&&t0.getSettings?t0.getSettings():{};if(p2&&p2.id!==g.deviceId&&p2.label!==(t0&&t0.label)){halt(st);try{st=await gum(p2.id);}catch(e){st=await gum(null);}}}catch(e){}
return st;})();
render();
let st;try{st=await Q.micP;}catch(e){Q.micP=null;Q.err=e;micSess('playback');restore();render();return;}
Q.micP=null;if(!Q.open){halt(st);micSess('playback');restore();return;}
const tr=st.getAudioTracks()[0];let g={};try{g=(tr&&tr.getSettings&&tr.getSettings())||{};}catch(e){}
Q.dev=tr?String(tr.label||''):'';Q.set={channelCount:g.channelCount,sampleRate:g.sampleRate||c.sampleRate,echoCancellation:g.echoCancellation,noiseSuppression:g.noiseSuppression,autoGainControl:g.autoGainControl,deviceId:g.deviceId?'…':''};
Q.warn=g.echoCancellation===true||g.noiseSuppression===true||g.autoGainControl===true;
const src=c.createMediaStreamSource(st),sink=c.createGain();sink.gain.value=0;
const ok=await micWorklet(c).catch(()=>false);let cap;
if(ok){cap=new AudioWorkletNode(c,'synq-miccap',{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1],channelCount:2,channelCountMode:'explicit',channelInterpretation:'discrete'});cap.port.onmessage=e=>block(e.data);}
else{cap=c.createScriptProcessor(2048,2,1);cap.channelCountMode='explicit';cap.channelInterpretation='discrete';cap.onaudioprocess=e=>{const ib=e.inputBuffer;block({a:ib.getChannelData(0).slice(),b:ib.getChannelData(1).slice()});};}
src.connect(cap);cap.connect(sink);sink.connect(c.destination);
Q.mic={st,src,cap,sink,c,how:ok?'worklet':'script'};
if(tr)tr.addEventListener('ended',()=>{if(Q.mic&&Q.mic.st===st){if(Q.rec)recStop(false);micOff();Q.err={name:'',message:'Eingang beendet – noch mal starten'};render();}});
meterLoop();render();
}
function micOff(){
const m=Q.mic;Q.mic=null;if(m){try{m.cap.port&&m.cap.port.postMessage({stop:1});}catch(e){}for(const x of[m.src,m.cap,m.sink])try{x.disconnect();}catch(e){}m.st.getTracks().forEach(t=>{try{t.stop();}catch(e){}});try{micSess('playback');}catch(e){}}
restore();if(Q.open)render();
}
function restore(){const b=Q.back;Q.back=[];for(const u_ of b)try{micTapGet(u_);}catch(e){}if(b.length)try{mkInRoute();}catch(e){}}
function block(m){
if(!m||!m.a)return;const a=m.a,b=m.b||m.a;let pa=0,pb=0,ea=0,eb=0;
for(let i=0;i<a.length;i++){const x=a[i],y=b[i];ea+=x*x;eb+=y*y;if(x>pa)pa=x;else if(-x>pa)pa=-x;if(y>pb)pb=y;else if(-y>pb)pb=-y;}
const L=Q.lv,useB=eb>ea,pk=db20(useB?pb:pa),rms=db20(Math.sqrt((useB?eb:ea)/a.length));
L.pk=pk;L.rms=rms;L.hold=Math.max(pk,L.hold-.4);if(!(pk<=L.max))L.max=pk;
if(ea>1e-9||eb>1e-9)Q.ch=useB?2:1;
const r=Q.rec;if(!r)return;
r.A.push(a);r.B.push(b);r.n+=a.length;r.ea+=ea;r.eb+=eb;
const now=performance.now();if(now-r.chk>=250){r.chk=now;recCheck();}
}
function meterLoop(){
const go=()=>{if(!Q.mic||!Q.open)return;requestAnimationFrame(go);const now=performance.now();if(now-Q.lv.t<33)return;Q.lv.t=now;meterDraw();};requestAnimationFrame(go);
}
function meterDraw(){
const u=Q.ui;if(!u)return;const cv=u.cv,dpr=Math.min(2,window.devicePixelRatio||1),w=Math.max(1,Math.round(cv.clientWidth*dpr)),h=Math.max(1,Math.round(cv.clientHeight*dpr));
if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}
const g=cv.getContext('2d'),X=db=>Math.max(0,Math.min(1,(db+60)/60))*w,L=Q.lv;
g.clearRect(0,0,w,h);g.fillStyle='#0b1a1e';g.fillRect(0,0,w,h);
g.fillStyle='rgba(47,191,134,.28)';g.fillRect(X(-12),0,X(-6)-X(-12),h);g.fillStyle='rgba(224,71,58,.3)';g.fillRect(X(-1),0,w-X(-1),h);
const ok=L.pk>=-12&&L.pk<-6,red=L.pk>=-1;
g.fillStyle=red?'#ff5a4c':ok?'#3fe08f':'#6fb6c2';g.fillRect(0,h*.22,X(L.rms),h*.56);
g.fillStyle='#fff';g.fillRect(X(L.pk)-1*dpr,0,2*dpr,h);g.fillStyle='#ffd27a';g.fillRect(X(L.hold)-1*dpr,0,2*dpr,h);
u.mv.textContent='Spitze '+fx(L.pk)+' dBFS · RMS '+fx(L.rms)+' dBFS · Ziel −12 … −6 (grün)'+(red?' · ÜBERSTEUERT':'');
}
function recStart(){
if(!Q.mic||Q.warn||Q.ana||Q.rec)return;Q.last=null;
Q.rec={k:Q.k,A:[],B:[],n:0,ea:0,eb:0,chk:performance.now(),T:0,t0:performance.now()};haptic('tick');render();
}
function joined(r,useB){const X=useB?r.B:r.A,x=new Float32Array(r.n);let o=0;for(const b of X){x.set(b.subarray(0,Math.min(b.length,r.n-o)),o);o+=b.length;if(o>=r.n)break;}return x;}
function recCheck(){
const r=Q.rec;if(!r||!AU.ctx)return;const sr=AU.ctx.sampleRate,kd=kindOf(r.k);
if(kd==='stille'){if(r.n>=10*sr)recStop(true);else render();return;}
if(r.n>=90*sr){recStop(true);return;}
const D=tonesOf(joined(r,r.eb>r.ea),sr);r.T=D.T.length;const need=kd==='test'?1:7,t=D.T[need-1];
if(D.T.length>=need&&t&&!t[2]&&r.n-t[1]>=sr)recStop(true);else render();
}
async function recStop(go){
const r=Q.rec;if(!r)return;Q.rec=null;if(!go||!AU.ctx){render();return;}
const sr=AU.ctx.sampleRate,kd=kindOf(r.k);let x=joined(r,r.eb>r.ea);const ch=r.eb>r.ea?2:1;
if(kd==='stille')x=x.subarray(0,Math.min(x.length,Math.round(10*sr)));
Q.ana=true;render();
const t0=performance.now();
try{
let T=kd==='stille'?[]:tonesOf(x,sr).T;
if(T.length&&kd!=='stille'){const a=Math.max(0,T[0][0]-Math.round(.04*sr)),b=Math.min(x.length,T[T.length-1][1]+Math.round(.04*sr));x=x.slice(a,b);T=T.map(q=>[q[0]-a,q[1]-a]);Q.cut={pre:T[0][0]/sr,post:(x.length-T[T.length-1][1])/sr,sec:x.length/sr};}
const o=await sliced(stepG(r.k,x,sr,T));o.src='mic';o.ch=ch;o.ms=Math.round(performance.now()-t0);o.on=T.map(q=>+(q[0]/sr).toFixed(4));
Q.last={k:r.k,ms:o.ms,tones:T.length,st:o.st};
await saveStep(o);haptic(o.st==='err'?'tick':'snap');
}catch(e){logErr(e);Q.last={k:r.k,err:String(e&&e.message||e)};}
Q.ana=false;render();
}
// ---------- Dateien ----------
async function filesIn(list,test){
const L=[...(list||[])];if(!L.length)return;
if(test){const f=L[0];const it={name:f.name,f,m:{k:1},test:true};Q.files=[it].concat(Q.files.filter(x=>!x.test));Q.filesV=(Q.filesV||0)+1;await filesRun([it]);return;}
Q.files=L.map(f=>({name:f.name,f,m:mapName(f.name)}));Q.filesV=(Q.filesV||0)+1;Q.prog=0;Q.progT=Q.files.length+' Dateien · '+Q.files.filter(x=>x.m).length+' zugeordnet';render();
if(Q.files.every(x=>x.m))filesRun();
}
function filesPaint(){
const u=Q.ui;if(!u)return;const box=u.fl;
if(box._v!==Q.filesV){box._v=Q.filesV;box.innerHTML='';
Q.files.forEach((it,i)=>{const row=el('div','mkr-fr'),b=el('b','',esc(it.name)),sel=document.createElement('select');sel.setAttribute('aria-label','Zuordnung für '+it.name);
const opts=[['','– zuordnen –'],['k1','Test'],['k2','Bezug (Säge)']];for(let n=1;n<=64;n++)opts.push(['k'+(n+2),'Welle '+n]);for(let g=1;g<=57;g+=8)opts.push(['g'+g,'Sammel '+g+'–'+(g+7)]);opts.push(['k'+NS,'Stille']);
sel.innerHTML=opts.map(([v,l])=>'<option value="'+v+'">'+esc(l)+'</option>').join('');
on(sel,'change',()=>{const v=sel.value;it.m=!v?null:v[0]==='g'?{g:+v.slice(1)}:{k:+v.slice(1)};it.done=false;it.err=null;it.msg='';render();});
const s=el('span','');row.append(b,sel,s);box.appendChild(row);it.row={sel,s};});}
for(const it of Q.files){if(!it.row)continue;const v=!it.m?'':it.m.g?'g'+it.m.g:'k'+it.m.k;if(it.row.sel.value!==v)it.row.sel.value=v;it.row.sel.disabled=!!Q.busy;
it.row.s.textContent=it.msg||(it.m?'':'Name nicht erkannt – bitte von Hand zuordnen');it.row.s.className=it.cls||'';}
}
async function filesRun(only){
if(Q.busy)return;const L=(only||Q.files).filter(x=>x.m&&!x.done);if(!L.length)return;
const ctl=Q.busy={cancel:false,net0:netN()};Q.prog=0;let i=0;const t0=performance.now();render();
for(const it of L){
if(ctl.cancel)break;Q.progT='Datei '+(i+1)+' / '+L.length+': '+it.name;render();
try{
const buf=await it.f.arrayBuffer(),a=readAudio(buf);
if(a.err){it.err=1;it.cls='err';it.msg=a.err==='fmt'?FMT_MSG(a.why):'Datei ohne Ton-Daten';if(it.test){Q.ui.tRes.textContent='✗ '+it.msg;Q.ui.tRes.className='mkr-s err';}i++;Q.prog=i/L.length;render();continue;}
const C=chanOf(a),sr=a.sr;await new Promise(r=>setTimeout(r,0));
const D=tonesOf(C.x,sr);const chTxt=C.n>1?' · Signal auf Kanal '+C.c+(C.quiet?' (der andere ist still)':''):'';
if(it.m.g){
const G=[];let g=[];for(const t of D.T){if(g.length&&t[0]-g[g.length-1][1]>2.5*sr){G.push(g);g=[];}g.push(t);}if(g.length)G.push(g);
if(G.length!==8){it.err=1;it.cls='err';it.msg='✗ '+G.length+' Abschnitte erkannt (8 Wellen mit je ≥ 3 s Stille erwartet)';}
else{const ok=[];for(let j=0;j<8&&!ctl.cancel;j++){const a0=Math.max(0,G[j][0][0]-Math.round(.04*sr)),b0=Math.min(C.x.length,G[j][6][1]+Math.round(.04*sr)),x=C.x.slice(a0,b0),T=G[j].map(q=>[q[0]-a0,q[1]-a0]);
const o=await sliced(stepG(it.m.g+j+2,x,sr,T),ctl);if(!o)break;o.src='datei';o.name=it.name;o.ch=C.c;await saveStep(o);ok.push(o.st);}
if(!ctl.cancel){it.done=true;const ne=ok.filter(x=>x==='err').length;it.cls=ne?'err':ok.includes('warn')?'warn':'ok';it.msg=(ne?'✗ ':'✓ ')+'8 Wellen: '+(8-ne)+' gut'+(ne?', '+ne+' mit Fehler (Bericht)':'')+chTxt;}}
}else{
const k=it.m.k,kd=kindOf(k);let x=C.x,T=D.T;
if(kd==='stille'){const n0=Math.min(x.length,Math.round(10*sr));x=x.subarray(0,n0);T=[];}
const o=await sliced(stepG(k,x,sr,T),ctl);
if(o){o.src='datei';o.name=it.name;o.ch=C.c;o.sr=sr;await saveStep(o);it.done=true;it.cls=o.st;it.msg=txtSt(o)+(sr!==48000?' · '+fx(sr/1000,1)+' kHz':'')+chTxt;
if(it.test){Q.ui.tRes.textContent=(o.st==='ok'?'✓ Testdatei gut: ':o.st==='warn'?'△ Testdatei: ':'✗ Testdatei: ')+(o.why.join(' · ')||'Pegel '+fx(o.res.pk)+' dBFS')+chTxt;Q.ui.tRes.className='mkr-s '+o.st;}}
}
}catch(e){logErr(e);it.err=1;it.cls='err';it.msg='✗ '+String(e&&e.message||e);}
i++;Q.prog=i/L.length;render();
}
const ms=Math.round(performance.now()-t0);Q.busy=null;Q.lastFiles={n:i,ms,cancel:ctl.cancel,net:netN()-ctl.net0};Q.progT=(ctl.cancel?'abgebrochen nach ':'fertig: ')+i+' Dateien in '+fx(ms/1000,1)+' s';Q.prog=ctl.cancel?Q.prog:1;render();
}
function netN(){try{return performance.getEntriesByType('resource').length;}catch(e){return 0;}}
// ---------- Bericht und Paket ----------
function report(){
const u=Q.ui;if(!u)return;let ok=0,wa=0,er=0;const H=[];
for(let n=1;n<=64;n++){const q=qual(n);if(!q){H.push('<div class="mkr-q"><b>W'+n+'</b> · fehlt</div>');continue;}
const st=q.st;if(st==='ok')ok++;else if(st==='warn')wa++;else er++;
const L=['<b>W'+n+'</b> '+(st==='ok'?'✓':st==='warn'?'△':'✗')];
if(q.r!=null)L.push('r '+fx(q.r,2)+(q.r0!=null&&Math.abs(q.r-q.r0)>.01?' (bisher '+fx(q.r0,2)+')':''));
if(q.pegel!=null)L.push('Pegel '+(q.pegel>=0?'+':'')+fx(q.pegel)+' dB');
if(q.nzMed!=null)L.push('Teiltöne 1–16: '+fx(q.nzMed)+' / '+fx(q.nzMax)+' dB');if(q.band!=null)L.push('Bänder '+fx(q.band)+' dB');
if(q.snr!=null)L.push('Abstand '+fx(q.snr,0)+' dB');if(q.ac!=null)L.push('Wiederholung '+fx(q.ac,3)+' · Rest '+fx(q.res,0)+' dB');
if(q.okt)L.push('<i>'+q.okt.map(x=>x?'●':'○').join('')+'</i>');if(q.why.length)L.push(esc(q.why.join(' · ')));
H.push('<div class="mkr-q '+st+'">'+L.join('<br>')+'</div>');}
const ref=Q.steps[2],sil=Q.steps[NS],tst=Q.steps[1];
u.bSum.innerHTML='Pegel-Test '+(tst?txtSt(tst):'–')+'<br>Bezug '+(ref?txtSt(ref):'fehlt – ohne Bezug klingt noch keine eigene Welle')+'<br>Stille '+(sil?txtSt(sil)+' · '+fx(sil.res&&sil.res.rms)+' dBFS':'fehlt')+'<br><b>'+ok+' gut · '+wa+' gelb · '+er+' rot · '+(64-ok-wa-er)+' fehlen</b>';
if(u.rp._h!==H.join('')){u.rp._h=H.join('');u.rp.innerHTML=u.rp._h;}
u.bSto.textContent='Gespeichert nur auf diesem Gerät (eigene Datenbank „'+MKOWN.DBN+'“, nie hochgeladen). Dauerhaft: '+(Q.persist||'…')+'.';
}
function b64(u){let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s);}
async function sha(txt){try{const h=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(txt));return{alg:'SHA-256',hex:[...new Uint8Array(h)].map(b=>b.toString(16).padStart(2,'0')).join('')};}
catch(e){let h=0x811c9dc5;for(let i=0;i<txt.length;i++){h^=txt.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0;}return{alg:'FNV-1a-32',hex:h.toString(16).padStart(8,'0')};}}
async function pack(share){
const T=[...Q.tabs.values()].sort((a,b)=>a.n-b.n);if(!T.length){toast('Noch keine eigenen Wellen');return null;}
const e16=A=>{const u=new Int16Array(A.length);for(let i=1;i<A.length;i++)u[i]=Math.max(-32768,Math.min(32767,Math.round(db20(A[i])*100)));return b64(new Uint8Array(u.buffer));};
const e8=P=>{const u=new Uint8Array(P.length);for(let i=1;i<P.length;i++){let x=P[i]/(2*Math.PI);x-=Math.floor(x);u[i]=Math.round(x*256)&255;}return b64(u);};
const H=Q.H,q={};for(const t of T){const x=qual(t.n);q[t.n]=x?{st:x.st,r:x.r,ac:x.ac!=null?+x.ac.toFixed(4):null,rest:x.res!=null?+x.res.toFixed(1):null,snr:x.snr!=null?+x.snr.toFixed(1):null,pegel:x.pegel!=null?+x.pegel.toFixed(2):null,teil16:x.nzMed!=null?[+x.nzMed.toFixed(2),+x.nzMax.toFixed(2)]:null,baender:x.band!=null?+x.band.toFixed(2):null,hinweis:x.why}:null;}
const body={schema:'synq-mkwaves-paket/1',app:VERSION,datum:new Date().toISOString(),inhalt:'nur gerechnete Teiltöne je Welle und Oktave, keine Aufnahme',
kodierung:{a:'Int16 LE je Teilton k (Index 0 leer): Pegel in dB × 100, Säge ±1 = 2/(πk)',p:'Uint8 je Teilton: Phase × 256 / 2π (Sinus-Phase)',okt:'C1 … C7 (Index 0 … 6), null = nicht aufgenommen'},
bezug:H?{hz0:16,schritt:'1/12 Oktave',db:Array.from(H.B,v=>+v.toFixed(2))}:null,
stille:Q.steps[NS]&&Q.steps[NS].res?{rms:+Q.steps[NS].res.rms.toFixed(1)}:null,
wellen:T.map(t=>({n:t.n,r:t.r,guete:q[t.n],okt:t.oct.slice(0,7).map(o=>o?{ft:+o.ft.toFixed(5),k:o.A.length-1,a:e16(o.A),p:e8(o.P)}:null)}))};
const txt=JSON.stringify(body),sum=await sha(txt),full=JSON.stringify(Object.assign({pruefsumme:{alg:sum.alg,wert:sum.hex,ueber:'JSON ohne das Feld pruefsumme'}},body));
const bytes=new TextEncoder().encode(full);Q.pack={bytes:bytes.length,sum:sum.hex,alg:sum.alg,n:T.length};
if(share){const how=await deliver('mkwaves-paket',bytes,'json','Wellen-Paket');Q.pack.how=how;}
return{txt:full,bytes:bytes.length,sum:sum.hex};
}
function info(){
const st={};for(const k in Q.steps){const s=Q.steps[k];st[k]={st:s.st,why:s.why.slice(),src:s.src,r:s.res&&s.res.r,ch:s.ch,on:s.on};}
return{open:Q.open,tab:Q.tab,step:Q.k,steps:st,done:Object.values(Q.steps).filter(s=>s.st!=='err').length,gum:Q.gum,mic:!!Q.mic,how:Q.mic&&Q.mic.how,dev:Q.dev,settings:Q.set,warn:Q.warn,ch:Q.ch,
rec:Q.rec?{k:Q.rec.k,tones:Q.rec.T,sec:AU.ctx?Q.rec.n/AU.ctx.sampleRate:0}:null,ana:Q.ana,last:Q.last,cut:Q.cut,level:{pk:Q.lv.pk,rms:Q.lv.rms,max:Q.lv.max},persist:Q.persist,
outCut:!!Q.outOff,files:Q.files.map(f=>({name:f.name,m:f.m,done:!!f.done,err:!!f.err,msg:f.msg||''})),lastFiles:Q.lastFiles||null,pack:Q.pack||null,
own:MKOWN.info(),tabs:[...Q.tabs.keys()].sort((a,b)=>a-b),micAvail:micAvail(),db:MKOWN.DBN};
}
const api={open,close,info,tab:tabTo,step:goStep,pack:()=>pack(false),readAudio,mapName,tonesOf,
analyse:(k,x,sr)=>sliced(stepG(k,x,sr,kindOf(k)==='stille'?[]:tonesOf(x,sr).T)),
put:async(k,x,sr)=>{const o=await sliced(stepG(k,x,sr,kindOf(k)==='stille'?[]:tonesOf(x,sr).T));o.src='test';await saveStep(o);render();return{st:o.st,why:o.why};},
qual,reload:async()=>{Q.loaded=false;await loadAll();render();}};
return{open,close,info,api,Q};
})();
