// Node-Test der Analyse: synthetische "Aufnahmen" (bekannte Wellen, eigener Filter-Abfall, Rauschen) -> Teiltoene, r, Bezugs-Korrektur
const fs=require('fs'),path=require('path'),vm=require('vm');
const D=path.join(__dirname,'..');
const ctx={console,Math,Float32Array,Float64Array,Int16Array,Uint16Array,Uint8Array,DataView,ArrayBuffer,Map,Set,JSON,Date,String,Number,Array,Object,Promise,setTimeout,performance,btoa:s=>Buffer.from(s,'binary').toString('base64'),TextEncoder};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(D,'rec.js'),'utf8')+';this.MKREC=MKREC;',ctx);
// EW-Funktionen aus ew.js mit kleinen Stubs
const MKT={group:n=>['x',1,-9],OCTF:[...Array(8)].map((_,j)=>440*Math.pow(2,(24+12*j-69)/12)),harm:()=>({A:new Float64Array(513)}),norm:()=>1};
const ewSrc=fs.readFileSync(path.join(D,'ew.js'),'utf8').split('/*}EW*/')[0];
vm.runInContext('var MKTAB=this.MKT;'+ewSrc.replace(/^const /mg,'var ')+';this.ewCompose=ewCompose;this.ewH=ewH;',Object.assign(ctx,{MKT,localStorage:null,window:{}}));
const M=ctx.MKREC,sr=48000;
let seed=12345;const rnd=()=>{seed=(seed*1103515245+12345)>>>0;return seed/4294967296-.5;};
function chain(x){ // Aufnahmekette: Hochpass 25 Hz + sanfter Tiefpass 9 kHz (1-pol) + Pegel 0.5
  let hp=0,px=0,lp=0;const a=Math.exp(-2*Math.PI*25/sr),b=Math.exp(-2*Math.PI*9000/sr);
  for(let i=0;i<x.length;i++){const v=x[i];hp=a*(hp+v-px);px=v;lp=(1-b)*hp+b*lp;x[i]=lp*.5+rnd()*2e-5;}return x;}
function render(A,P,r,notes){ // A,P: Tabellen-Teiltoene (Index k), r: Wiederholung in Notenperioden
  const seg=[];for(let j=0;j<7;j++){const f0=440*Math.pow(2,(24+12*j-69)/12),ft=f0/r,n=Math.round(2*sr);const y=new Float32Array(n);
    for(let k=1;k<A.length;k++){if(!A[k]||k*ft>.45*sr)continue;const w=2*Math.PI*k*ft/sr;for(let i=0;i<n;i++)y[i]+=A[k]*Math.sin(w*i+P[k]);}
    for(let i=0;i<240;i++){y[i]*=i/240;y[n-1-i]*=i/240;}
    seg.push(y,new Float32Array(Math.round((j===3?1.6:1)*sr)));}
  const L=seg.reduce((a,b)=>a+b.length,0)+sr,x=new Float32Array(L);let o=Math.round(.5*sr);for(const s of seg){x.set(s,o);o+=s.length;}return chain(x);}
(async()=>{
  let fails=0;const ok=(c,t)=>{console.log((c?'ok ':'FEHLER ')+t);if(!c)fails++;};
  // Bezugs-Saege = AM-Saege (2/pi)/k
  const K=128,As=new Float64Array(K+1),Ps=new Float64Array(K+1);for(let k=1;k<=K;k++){As[k]=2/Math.PI/k;Ps[k]=Math.PI;}
  const xs=render(As,Ps,1);const T=M.tonesOf(xs,sr);ok(T.tones.length===7,'Säge: 7 Töne erkannt ('+T.tones.length+')');
  const ref=await M.analyze(M.STEPS[1],xs,sr);ok(ref.st!=='bad','Säge analysiert: '+ref.st+' '+ref.why.join(';')+' · '+ref.ms+' ms');
  // Wellen: r=1 (Orgel-artig), r=2 (Unteroktave), r=1.49831
  const cases=[[1,'r1'],[2,'r2'],[1.49831,'rq']];const rows={ref};
  for(const [r,nm] of cases){
    const A=new Float64Array(K+1),P=new Float64Array(K+1);for(let k=1;k<=K;k++){A[k]=(k%3===0?.4:.15)/Math.sqrt(k)*(r===2&&k%2?0.3:1);P[k]=(k*k*.37)%(2*Math.PI);}
    const x=render(A,P,r);const t0=Date.now();const w=await M.analyze(M.STEPS[2+10],x,sr);const ms=Date.now()-t0;
    ok(w.st!=='bad'&&Math.abs(w.r-r)<1e-3,nm+': r '+w.r+' (soll '+r+'), Status '+w.st+' '+w.why.join(';')+', '+ms+' ms, Stabilität '+w.stab+' dB');
    rows['sw11']=w;const C=ctx.ewCompose(rows);const m=C.map[11];
    // Vergleich je Oktave: Teiltoene 1..16 (Notentoene * r) gegen A
    let worst=0,med=[];for(const j of[0,1,2,3,4,5,6]){const f0=440*Math.pow(2,(24+12*j-69)/12),ft=f0/r;for(let k=1;k<=Math.min(16*Math.round(r),w.oct[j].K);k++){if(A[k]<1e-4||k*ft>20000||k*ft<30)continue;const d=Math.abs(20*Math.log10(m.a[j][k]/A[k]));med.push(d);if(d>worst)worst=d;}}
    med.sort((a,b)=>a-b);ok(worst<=2&&med[med.length>>1]<=1,nm+': Teiltöne nach Korrektur max '+worst.toFixed(2)+' dB, Median '+med[med.length>>1].toFixed(3)+' dB');
    rows.sw11=undefined;
  }
  // Bezug nach Korrektur bei 1/n (Teiltoene 1-20)
  const Cs=ctx.ewCompose({ref,sw1:Object.assign({},ref,{n:1,st:'ok',p:new Float32Array(K+1)})}),ms=Cs.map[1];let wr=0;
  for(const j of[0,1,2,3,4]){for(let k=1;k<=20;k++){const d=Math.abs(20*Math.log10(ms.a[j][k]/(2/Math.PI/k)));if(d>wr)wr=d;}}
  ok(wr<=.5,'Bezug nach Korrektur: max '+wr.toFixed(3)+' dB von 1/n (C1–C5, Teiltöne 1–20)');
  // Fehlerpfade: 6 Toene, Clipping, zu leise
  const x6=render(As,Ps,1);x6.fill(0,Math.round(.5*sr),Math.round(3.5*sr));const w6=await M.analyze(M.STEPS[5],x6,sr);ok(w6.st==='bad'&&/6 Töne/.test(w6.why.join()),'6 Töne: '+w6.why.join(';'));
  const xc=render(As,Ps,1);for(let i=0;i<xc.length;i++)xc[i]=Math.max(-.2,Math.min(.2,xc[i]*8))*5;const wc=await M.analyze(M.STEPS[5],xc,sr);ok(wc.st==='bad'&&/übersteuert/.test(wc.why.join()),'Clipping: '+wc.why.join(';'));
  const xq=render(As,Ps,1);for(let i=0;i<xq.length;i++)xq[i]*=.01;const wq=await M.analyze(M.STEPS[5],xq,sr);ok(wq.st==='bad'&&/leise/.test(wq.why.join()),'zu leise: '+wq.why.join(';'));
  // Einsatz-Genauigkeit
  const on=[];let o=Math.round(.5*sr);for(let j=0;j<7;j++){on.push(o);o+=2*sr+Math.round((j===3?1.6:1)*sr);}
  const dt=T.tones.map((t,j)=>(t.s-on[j])/sr*1000);ok(dt.every(d=>Math.abs(d)<=10),'Einsätze ± 10 ms: '+dt.map(d=>d.toFixed(1)).join(' '));
  // WAV/AIFF lesen
  const mkWav=(x,bits,fl,ch)=>{const nf=x.length,bps=bits/8,b=Buffer.alloc(44+nf*bps*ch);b.write('RIFF',0);b.writeUInt32LE(36+nf*bps*ch,4);b.write('WAVE',8);b.write('fmt ',12);b.writeUInt32LE(16,16);b.writeUInt16LE(fl?3:1,20);b.writeUInt16LE(ch,22);b.writeUInt32LE(44100,24);b.writeUInt32LE(44100*bps*ch,28);b.writeUInt16LE(bps*ch,32);b.writeUInt16LE(bits,34);b.write('data',36);b.writeUInt32LE(nf*bps*ch,40);
    for(let i=0;i<nf;i++)for(let c=0;c<ch;c++){const v=c===ch-1?x[i]:0,p=44+(i*ch+c)*bps;if(fl)b.writeFloatLE(v,p);else if(bits===16)b.writeInt16LE(Math.round(v*32767),p);else b.writeIntLE(Math.round(v*8388607),p,3);}return b.buffer.slice(b.byteOffset,b.byteOffset+b.length);};
  const sig=new Float32Array(4410);for(let i=0;i<sig.length;i++)sig[i]=.5*Math.sin(i*.1);
  for(const [bits,fl,ch] of [[16,false,1],[24,false,2],[32,true,2]]){const A_=await M.readAudio(mkWav(sig,bits,fl,ch));const k=A_.C.length-1;let e=0;for(let i=0;i<sig.length;i++)e=Math.max(e,Math.abs(A_.C[k][i]-sig[i]));ok(A_.sr===44100&&A_.C.length===ch&&e<1e-3,'WAV '+bits+(fl?' Float':' Bit')+' '+ch+' Kanal: Fehler '+e.toExponential(1));}
  const mkAif=(x)=>{const nf=x.length,b=Buffer.alloc(54+nf*2);b.write('FORM',0);b.writeUInt32BE(46+nf*2,4);b.write('AIFF',8);b.write('COMM',12);b.writeUInt32BE(18,16);b.writeUInt16BE(1,20);b.writeUInt32BE(nf,22);b.writeUInt16BE(16,26);
    b.writeUInt16BE(0x400E,28);b.writeUInt32BE(0xBB800000,30);b.writeUInt32BE(0,34);b.write('SSND',38);b.writeUInt32BE(8+nf*2,42);b.writeUInt32BE(0,46);b.writeUInt32BE(0,50);for(let i=0;i<nf;i++)b.writeInt16BE(Math.round(x[i]*32767),54+i*2);return b.buffer.slice(b.byteOffset,b.byteOffset+b.length);};
  const Af=await M.readAudio(mkAif(sig));ok(Af.sr===48000&&Math.abs(Af.C[0][100]-sig[100])<1e-3,'AIFF 16 Bit, sr '+Af.sr);
  let err='';try{const b=Buffer.alloc(64);b.write('ftypM4A ',4);await M.readAudio(b.buffer.slice(b.byteOffset,b.byteOffset+64));}catch(e){err=e.message;}ok(err==='FMT','M4A erkannt → klare Meldung');
  ok(JSON.stringify(['test.wav','ref-saege.aif','sw-07.wav','sw-09-16.aiff','stille.wav','Aufnahme 3.m4a'].map(M.nameOf))==='[{"k":"test"},{"k":"ref"},{"k":"sw7"},{"k":"sam","a":9},{"k":"stille"},null]','Dateinamen-Zuordnung');
  console.log(fails?fails+' FEHLER':'alles OK');process.exit(fails?1:0);
})();
