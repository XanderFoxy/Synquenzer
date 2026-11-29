const H=require('./h.cjs');const {mk,note,partials,dB,ok,mf,A,sr,strongest,render,W}=H;
const scopeR=(p,ev,sec,at)=>{const r=render(W,{mk:p,ev,sec,at:[[0,{mkScope:1}]].concat(at||[])});r.sc=r.msgs.filter(m=>m.mkScope).map(m=>m.mkScope);return r;};
// instantaneous frequency from zero crossings (sine)
function zc(x,a,b){const t=[];for(let i=a+1;i<b;i++)if(x[i-1]<0&&x[i]>=0)t.push(i-1+(-x[i-1])/(x[i]-x[i-1]));const f=[];for(let k=1;k<t.length;k++)f.push([t[k]/sr,sr/(t[k]-t[k-1])]);return f;}
// MK1-12 Cutoff-Modulation via Scope
{const cut=(fn,n,vel)=>{const r=scopeR(mk((p,T)=>{T.f.cut=64;fn(p,T);}),[[0,'on',n,vel||.8],[.9,'off',n]],1);const s=r.sc.filter(q=>q.voices&&q.voices.length);return s;};
 const last=s=>{const v=s[s.length-1].voices[0];return v.cutHz;};
 const c2=last(cut((p,T)=>{T.f.kbd=48;},36)),c5=last(cut((p,T)=>{T.f.kbd=48;},72));ok('MK1-12a',Math.abs(Math.log2(c5/c2)-3)<=.09,'Keytrack +48 C2->C5: '+Math.log2(c5/c2).toFixed(3)+' Okt');
 const z2=last(cut(()=>{},36)),z5=last(cut(()=>{},72));ok('MK1-12b',Math.abs(z5/z2-1)<=.01,'Keytrack 0: '+(z5/z2).toFixed(4));
 const m2=last(cut((p,T)=>{T.f.kbd=-48;},36)),m5=last(cut((p,T)=>{T.f.kbd=-48;},72));ok('MK1-12c',Math.abs(Math.log2(m5/m2)+3)<=.09,'Keytrack -48: '+Math.log2(m5/m2).toFixed(3)+' Okt');
 const se=cut((p,T)=>{T.f.eg=63;T.e1.a=0;T.e1.d=64;T.e1.s=0;},60);let mx=0;for(const q of se)for(const v of q.voices)mx=Math.max(mx,v.cutMax||v.cutHz);const base=20*Math.pow(1000,64/127);ok('MK1-12d',Math.abs(12*Math.log2(mx/base)-60)<=1,'HK-INT +63 Spitze +'+(12*Math.log2(mx/base)).toFixed(2)+' HT');
 const v1=last(cut((p,T)=>{T.f.vel=63;},60,1)),v5=last(cut((p,T)=>{T.f.vel=63;},60,.5));ok('MK1-12e',Math.abs(12*Math.log2(v1/v5)-24)<=1,'ANSCHLAG +63 vel1 vs .5: '+(12*Math.log2(v1/v5)).toFixed(2)+' HT');
 const t0=last(cut((p,T)=>{T.f.kbd=48;},60)),t12=last(cut((p,T)=>{T.f.kbd=48;T.trans=12;},60));ok('MK1-12f',Math.abs(12*Math.log2(t12/t0)-12)<=.12,'TRANSP +12 mit KEYTR +48: +'+(12*Math.log2(t12/t0)).toFixed(3)+' HT');}
// MK1-14 Huellkurven (Amp EG2, Sinus C6)
{const W06A=v=>.5e-3*Math.pow(2,15*v/127),W06D=v=>2e-3*Math.pow(2,13*v/127);const envOf=(x)=>{const e=[];for(let i=0;i+48<=x.length;i+=48){let m=0;for(let j=i;j<i+48;j++)m=Math.max(m,Math.abs(x[j]));e.push(m);}return e;};
 const res=[];let worst=0;for(const v of [32,64,96]){
  const ra=render(W,{mk:mk((p,T)=>{T.o1.w=3;T.e2.a=v;T.e2.d=0;T.e2.s=127;T.e2.r=0;}),ev:[[0.01,'on',84,.8],[W06A(v)*3+.3,'off',84]],sec:W06A(v)*3+.4});const E=envOf(ra.l);const pk=Math.max(...E);let t90=-1;for(let k=0;k<E.length;k++)if(E[k]>=.9*pk){t90=k*1e-3-0.01;break;}
  const ea=(t90/W06A(v)-1);res.push('A'+v+' '+(t90*1000).toFixed(1)+'/'+(W06A(v)*1000).toFixed(1)+'ms');worst=Math.max(worst,Math.abs(ea));
  const rd=render(W,{mk:mk((p,T)=>{T.o1.w=3;T.e2.a=0;T.e2.d=v;T.e2.s=0;T.e2.r=0;}),ev:[[0.01,'on',84,.8],[W06D(v)*3+.3,'off',84]],sec:W06D(v)*3+.4});const F=envOf(rd.l);let ip=0;for(let k=0;k<F.length;k++)if(F[k]>F[ip])ip=k;let td=-1;for(let k=ip;k<F.length;k++)if(F[k]<=.1*F[ip]){td=(k-ip)*1e-3;break;}
  res.push('D'+v+' '+(td*1000).toFixed(1)+'/'+(W06D(v)*1000).toFixed(1));worst=Math.max(worst,Math.abs(td/W06D(v)-1));
  const rr=render(W,{mk:mk((p,T)=>{T.o1.w=3;T.e2.a=0;T.e2.d=0;T.e2.s=127;T.e2.r=v;}),ev:[[0.01,'on',84,.8],[.3,'off',84]],sec:.3+W06D(v)*1.5+.1});const R=envOf(rr.l);const lr=R[295];let tr=-1;for(let k=300;k<R.length;k++)if(R[k]<=lr*.1){tr=(k-300)*1e-3;break;}
  res.push('R'+v+' '+(tr*1000).toFixed(1)+'/'+(W06D(v)*1000).toFixed(1));worst=Math.max(worst,Math.abs(tr/W06D(v)-1));}
 ok('MK1-14a',worst<=.1,'Stufenzeiten (gemessen/W-06): '+res.join(' · ')+' · schlechteste Abw '+(worst*100).toFixed(1)+' %');
 // NEUSTART an/aus (Poly? use Mono Multi: same key retrigger)
 for(const rst of [1,0]){const r=render(W,{mk:mk((p,T)=>{T.o1.w=3;T.asg=0;T.trig=1;T.e2.a=40;T.e2.d=64;T.e2.s=64;T.e2.r=20;T.e2.rst=rst;}),ev:[[0,'on',72,.8],[.4,'off',72],[.45,'on',72,.8],[.9,'off',72]],sec:1});
  const i0=Math.round(.45*sr);const pre=A.rms(r.l,i0-240,i0),post=A.rms(r.l,i0,i0+48);ok('MK1-14'+(rst?'b':'c'),rst?dB(post/pre)<=-40:Math.abs(dB(post/pre))<=1,'NEUSTART '+(rst?'an':'aus')+': erste 1 ms '+dB(post/pre).toFixed(1)+' dB gegen vorher');}}
// MK1-16 Tonhoehe
{const pitch=(fn,n,o)=>{const r=note(mk((p,T)=>{T.o1.w=3;fn(p,T);}),n,Object.assign({sec:3.5},o||{}));return strongest(r.l,null,1<<17,20,10000).f;};
 const b=pitch(()=>{},60),t12=pitch((p,T)=>{T.trans=12;},60),t50=pitch((p,T)=>{T.tune=50;},60);ok('MK1-16a',Math.abs(1200*Math.log2(t12/b)-1200)<=1&&Math.abs(1200*Math.log2(t50/b)-50)<=.5,'Transp +12: '+(1200*Math.log2(t12/b)).toFixed(2)+' ct, Fein +50: '+(1200*Math.log2(t50/b)).toFixed(2)+' ct');
 // Vibrato
 for(const mw of [1,0]){const r=render(W,{mk:mk((p,T)=>{T.o1.w=3;T.vib=63;}),ev:[[0,'on',69,.8],[3.9,'off',69]],sec:4,mw0:mw});const f=zc(r.l,sr,Math.round(3.8*sr)).map(q=>1200*Math.log2(q[1]/440));const mx=Math.max(...f),mn=Math.min(...f);
  ok('MK1-16b mod '+mw,mw?Math.abs(mx-200)<=10&&Math.abs(mn+200)<=10:Math.max(Math.abs(mx),Math.abs(mn))<=1,'VIBRATO +63 Mod-Rad '+mw+': '+mn.toFixed(1)+' .. +'+mx.toFixed(1)+' ct');}
 // Portamento
 {const r=render(W,{mk:mk((p,T)=>{T.o1.w=3;T.asg=0;T.trig=1;T.porta=64;}),ev:[[0,'on',48,.8],[.5,'on',60,.8],[.5,'off',48],[2,'off',60]],sec:2.1});const f=zc(r.l,Math.round(.5*sr),Math.round(2*sr));const f0=mf(48),f1=mf(60);let t90=-1;for(const [t,fr] of f){const prog=Math.log2(fr/f0);if(prog>=.9){t90=t-.5;break;}}
  const tau=2e-3*Math.pow(2,12*64/127);ok('MK1-16c',Math.abs(t90/tau-1)<=.1||Math.abs(t90/(tau*Math.log(10))-1)<=.1,'Portamento 64: 90 % nach '+(t90*1000).toFixed(0)+' ms (W-13 tau '+(tau*1000).toFixed(0)+' ms, 2,3 tau '+(tau*Math.log(10)*1000).toFixed(0)+' ms)');
  const r2=render(W,{mk:mk((p,T)=>{T.o1.w=3;T.asg=0;T.trig=0;T.porta=64;}),ev:[[0,'on',48,.8],[.2,'off',48],[.5,'on',60,.8],[1.5,'off',60]],sec:1.6});const g=zc(r2.l,Math.round(.52*sr),Math.round(.6*sr));const c=1200*Math.log2(g[0][1]/f1);ok('MK1-16d',Math.abs(c)<=5,'Mono+Single erste Note nach Pause gleitet nicht: '+c.toFixed(1)+' ct');}
 // Bend
 {const r=render(W,{mk:mk((p,T)=>{T.o1.w=3;T.bend=2;}),ev:[[0,'on',69,.8],[2.9,'off',69]],sec:3,at:[[.5,{mkWheel:{bend:1}}],[1.5,{mkWheel:{bend:0,ret:.08}}]]});const f=zc(r.l,0,r.l.length);const at=t=>{let b=f[0];for(const q of f)if(Math.abs(q[0]-t)<Math.abs(b[0]-t))b=q;return 1200*Math.log2(b[1]/440);};
  let back=-1;for(const [t,fr] of f)if(t>1.5&&Math.abs(1200*Math.log2(fr/440))<=1){back=t-1.5;break;}
  ok('MK1-16e',Math.abs(at(1.2)-200)<=2&&Math.abs(at(.3))<=1&&back>=0&&back<=.1,'BEND 2 Rad oben: '+at(1.2).toFixed(2)+' ct, Ruhe '+at(.3).toFixed(2)+' ct, zurueck nach '+(back*1000).toFixed(0)+' ms');}}
// MK1-17 Stimmen
{const keys=[48,52,55,59,62];const cnt=(fn,order)=>{const ev=order.map((n,k)=>[k*.05,'on',n,.8]);const r=scopeR(mk((p,T)=>{T.o1.w=3;fn(p,T);}),ev,.8);const s=r.sc[r.sc.length-1];return s.voices.filter(v=>v.eg2==null||v.eg2>.01).map(v=>v.note).sort((a,b)=>a-b);};
 const pl=cnt((p,T)=>{T.prio=0;},keys);ok('MK1-17a',pl.length===4&&!pl.includes(48),'Poly Last 5 Tasten: '+JSON.stringify(pl));
 const lo=cnt((p,T)=>{T.prio=1;},[52,55,59,62,48]);ok('MK1-17b',JSON.stringify(lo)==='[48,52,55,59]','Poly Low (tiefste zuletzt): '+JSON.stringify(lo));
 const hi=cnt((p,T)=>{T.prio=2;},[48,52,55,59,62]);ok('MK1-17c',JSON.stringify(hi)==='[52,55,59,62]','Poly High (hoechste zuletzt): '+JSON.stringify(hi));
 // Rueckgabe
 {const ev=keys.map((n,k)=>[k*.05,'on',n,.8]).concat([[.4,'off',62]]);const r=scopeR(mk((p,T)=>{T.o1.w=3;T.prio=0;}),ev,.8);const s=r.sc[r.sc.length-1].voices.filter(v=>v.eg2==null||v.eg2>.01).map(v=>v.note).sort((a,b)=>a-b);ok('MK1-17d',JSON.stringify(s)==='[48,52,55,59]','Last: klingende Taste los -> zurueckgestellte bekommt Stimme: '+JSON.stringify(s));}
 // Unison
 {const r=note(mk((p,T)=>{T.o1.w=3;T.asg=2;T.udet=20;}),96,{sec:4});const P=H.bhSpec(r.l,r.l.length-(1<<17)-7200,1<<17);const f0=mf(96),bin=sr/(1<<17);const pk=[];for(let k=Math.round(f0*.98/bin);k<f0*1.02/bin;k++)if(P[k]>P[k-1]&&P[k]>P[k+1]&&P[k]>1e-3*Math.max(...P.slice(Math.round(f0*.98/bin),Math.round(f0*1.02/bin))))pk.push(H.peakNear(P,k*bin,1<<17,1).f);
  const ct=pk.map(f=>1200*Math.log2(f/f0));const want=[-10,-3.333,3.333,10];ok('MK1-17e',ct.length===4&&ct.every((c,k)=>Math.abs(c-want[k])<=.5),'Unison Verst. 20, C7: '+ct.map(c=>c.toFixed(2)).join(', ')+' ct');}
 // Single trigger legato
 for(const trig of [0,1]){const r=render(W,{mk:mk((p,T)=>{T.o1.w=3;T.asg=0;T.trig=trig;T.e2.a=64;T.e2.d=64;T.e2.s=127;T.e2.r=10;}),ev:[[0,'on',60,.8],[.6,'on',64,.8],[1.2,'off',64],[1.2,'off',60]],sec:1.3});const i0=Math.round(.6*sr);const pre=A.rms(r.l,i0-2400,i0),post=A.rms(r.l,i0+240,i0+1200);
  ok('MK1-17f trig '+trig,trig===0?dB(post/pre)>=-1:dB(post/pre)<=-6,'Ausloesung '+(trig?'Multi':'Single')+': Pegel nach Legato-Note '+dB(post/pre).toFixed(1)+' dB');}}
console.log('FEHLER',H.fails);
