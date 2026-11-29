const H=require('./h.cjs');const {mk,note,partials,dB,ok,mf,A,sr,strongest,al:AL,render,W,M}=H;
const W01=v=>20*Math.pow(1000,v/127);
const psd=(r)=>A.welch(r.l,9600,r.l.length-7200,8192);
const band=(P,a,b)=>{const bin=sr/8192;let e=0,n=0;for(let k=Math.ceil(a/bin);k<=Math.floor(b/bin);k++){e+=P[k];n++;}return 10*Math.log10(e/n);};
const nz=(fn)=>mk((p,T)=>{T.a.gate=1;T.mix.o1=0;T.mix.n=127;fn(p,T);});
const ref=psd(note(nz((p,T)=>{T.f.type=0;T.f.cut=127;}),60,{sec:4,seed:5}));
const resp=(P,f)=>band(P,f*.97,f*1.03)-band(ref,f*.97,f*1.03);
// MK1-11 Steilheit + -6/-12 dB
const names=['24LPF','12LPF','12BPF','12HPF'];
for(let ty=0;ty<4;ty++){const P=psd(note(nz((p,T)=>{T.f.type=ty;T.f.cut=64;}),60,{sec:4,seed:5}));const fc=W01(64);
 if(ty<2){const s=resp(P,4*fc)-resp(P,8*fc);ok('MK1-11a '+names[ty],ty===0?(s>=22&&s<=26):(s>=11&&s<=13),'Steilheit 4x..8x '+s.toFixed(1)+' dB/Okt');}
 else if(ty===3){const s=resp(P,fc/4)-resp(P,fc/8);ok('MK1-11a '+names[ty],s>=11&&s<=13,'Steilheit 1/4..1/8 '+s.toFixed(1)+' dB/Okt');}
 else {const s1=resp(P,4*fc)-resp(P,8*fc),s2=resp(P,fc/4)-resp(P,fc/8);ok('MK1-11a 12BPF',s1>=5&&s1<=7&&s2>=5&&s2<=7,'Steilheit oben '+s1.toFixed(1)+' unten '+s2.toFixed(1));}
 if(ty!==2){const want=ty===0?-12:-6;let worst=0;const vals=[];for(const c of [32,64,96]){const Q=c===64?P:psd(note(nz((p,T)=>{T.f.type=ty;T.f.cut=c;}),60,{sec:4,seed:5}));const v=resp(Q,W01(c));vals.push(v.toFixed(2));worst=Math.max(worst,Math.abs(v-want));}
  ok('MK1-11b '+names[ty],worst<=.5,'an W-01 bei 32/64/96: '+vals.join(' / ')+' dB (soll '+want+')');}}
{const P=psd(note(nz((p,T)=>{T.f.type=0;T.f.cut=64;T.f.res=127;}),60,{sec:4,seed:5}));const fc=W01(64);const pk=resp(P,fc),pass=resp(P,fc/8);ok('MK1-11c',pk-pass>=18,'Reso 127 Spitze '+(pk-pass).toFixed(1)+' dB ueber Durchlass');}
// Selbstoszillation
{const p=mk((p,T)=>{T.a.gate=1;T.mix.o1=0;T.mix.o2=0;T.mix.n=0;T.f.type=0;T.f.cut=64;T.f.res=127;});const r=note(p,60,{sec:3});
 const s=strongest(r.l,null,1<<16,50,10000);const lvl=dB(A.rms(r.l,r.l.length-30000,r.l.length-8000)*Math.SQRT2);
 // onset
 let on=-1;for(let i=0;i<r.l.length;i+=480){if(dB(A.rms(r.l,i,i+480)*Math.SQRT2)>=-30){on=i/sr;break;}}
 ok('MK1-11d',Math.abs(s.f/W01(64)-1)<=.05&&lvl>=-30&&on>=0&&on<=.2,'Selbstoszillation f '+s.f.toFixed(1)+' (W-01 '+W01(64).toFixed(1)+'), Spitze '+lvl.toFixed(1)+' dBFS, Einsatz '+on.toFixed(3)+' s');
 const fq=[];for(const n of [48,60,72]){const q=note(mk((p,T)=>{T.a.gate=1;T.mix.o1=0;T.mix.n=0;T.f.type=0;T.f.cut=64;T.f.res=127;T.f.kbd=48;}),n,{sec:3});fq.push(strongest(q.l,null,1<<16,50,10000).f);}
 const c1=1200*Math.log2(fq[1]/fq[0])-1200,c2=1200*Math.log2(fq[2]/fq[1])-1200;ok('MK1-11e',Math.abs(c1)<=10&&Math.abs(c2)<=10,'Keytrack +48 Selbstosz. C3->C4 '+c1.toFixed(1)+' ct, C4->C5 '+c2.toFixed(1)+' ct');
 const r20=note(p,60,{sec:20});const b=A.bad(r20);ok('MK1-11f',b.nan===0&&b.pk<=1,'20 s Selbstosz.: NaN '+b.nan+', Spitze '+b.pk.toFixed(3));}
// MK1-13 Verstaerker
{const base=(fn)=>mk((p,T)=>{T.a.gate=1;fn&&fn(p,T);});
 const r0=note(base((p,T)=>{T.a.lvl=0;}),60);ok('MK1-13a',dB(Math.max(...r0.l.map(Math.abs)))<=-90,'Pegel 0: '+dB(Math.max(...r0.l.map(Math.abs))).toFixed(1)+' dBFS');
 const rL=note(base((p,T)=>{T.a.pan=-63;}),60);const rr=dB(A.rms(rL.r,24000,72000)/A.rms(rL.l,24000,72000));ok('MK1-13b',rr<=-40,'Pan L63: R '+rr.toFixed(1)+' dB');
 const rM=note(base(),60);const lr=dB(A.rms(rM.l,24000,72000)/A.rms(rM.r,24000,72000));ok('MK1-13c',Math.abs(lr)<=.1,'Pan Mitte L/R '+lr.toFixed(3)+' dB');
 // Gate attack/decay
 const rg=render(W,{mk:base(),ev:[[0.1,'on',60,.8],[1,'off',60]],sec:1.3});const env=x=>{const e=[];for(let i=0;i<x.length;i+=48)e.push(A.rms(x,i,i+48));return e;};const E=env(rg.l);const top=Math.max(...E);
 let a10=-1,a90=-1;for(let k=0;k<E.length;k++){if(a10<0&&E[k]>=.1*top)a10=k;if(a90<0&&E[k]>=.9*top){a90=k;break;}}let d90=-1,d10=-1;for(let k=Math.round(1*1000);k<E.length;k++){if(d90<0&&E[k]<=.9*top)d90=k;if(d10<0&&E[k]<=.1*top){d10=k;break;}}
 ok('MK1-13d',(a90-a10)<=2&&(d10-d90)<=5,'GATE Anstieg '+(a90-a10)+' ms, Abfall '+(d10-d90)+' ms (1-ms-Raster)');
 // distortion
 const tri=(mx,dist)=>mk((p,T)=>{T.a.gate=1;T.o1.w=2;T.mix.o1=mx;T.f.type=0;T.f.cut=56;T.a.dist=dist;});
 const P0=partials(note(tri(127,0),48).l,mf(48),3),P1=partials(note(tri(127,1),48).l,mf(48),3),P32=partials(note(tri(32,1),48).l,mf(48),3);
 ok('MK1-13e',dB(P0[2]/P0[0])<=-40&&dB(P1[2]/P1[0])>=-25&&dB(P32[2]/P32[0])<dB(P1[2]/P1[0]),'Verzerr.: 3.TT ohne '+dB(P0[2]/P0[0]).toFixed(1)+' / mit '+dB(P1[2]/P1[0]).toFixed(1)+' / Mixer 32 '+dB(P32[2]/P32[0]).toFixed(1)+' dB');
 const rd=note(mk((p,T)=>{T.a.gate=1;T.a.dist=1;}),72);ok('MK1-13f',AL(rd.l,mf(72))<=-35,'Verzerr. Saege C5 gefaltete Energie '+AL(rd.l,mf(72)).toFixed(1)+' dB');
 const v1=A.rms(note(base((p,T)=>{T.a.vel=63;}),60,{vel:1}).l,24000,72000),v5=A.rms(note(base((p,T)=>{T.a.vel=63;}),60,{vel:.5}).l,24000,72000);ok('MK1-13g',Math.abs(dB(v5/v1)+12)<=1,'Anschlag +63: vel .5 '+dB(v5/v1).toFixed(2)+' dB');
 const k4=A.rms(note(base((p,T)=>{T.a.kbd=63;}),60).l,24000,72000),k5=A.rms(note(base((p,T)=>{T.a.kbd=63;}),72).l,24000,72000);ok('MK1-13h',Math.abs(dB(k5/k4)-3.6)<=.3,'Keytrack +63 C5/C4 '+dB(k5/k4).toFixed(2)+' dB');}
console.log('FEHLER',H.fails);
