// MK12 + MK13 Klang-Abnahmen im Node-Offline (App-Worklet der neuen Datei)
const {render,load,sqmk}=require('./nrender.cjs');const A=require('./ana.cjs');
const W=load(process.argv[2]);const M=sqmk(W.html);const sr=48000;
const R={};let fails=0;const ok=(id,c,txt)=>{R[id]=(c?'OK ':'FEHLER ')+txt;if(!c)fails++;console.log((c?'  ok   ':'  FEHL ')+id+' '+txt);};
const base=f=>{const p=M.init();const T=p.t[0];f&&f(T,p);return M.normMk(p);};
const md=(a,b)=>{let d=0;for(let i=0;i<a.l.length;i++)d=Math.max(d,Math.abs(a.l[i]-b.l[i]),Math.abs(a.r[i]-b.r[i]));return d;};
const W06={atk:v=>.0005*Math.pow(2,15*v/127),dec:v=>.002*Math.pow(2,13*v/127)};
const hp=x=>{const y=Float64Array.from(x);for(let st=0;st<2;st++){const g=Math.tan(Math.PI*4000/sr),k=Math.SQRT2,a1=1/(1+g*(g+k)),a2=g*a1,a3=g*a2;let i1=0,i2=0;for(let i=0;i<y.length;i++){const v0=y[i],v3=v0-i2,v1=a1*i1+a2*v3,v2=i2+a2*i1+a3*v3;i1=2*v1-i1;i2=2*v2-i2;y[i]=v0-k*v1-v2;}}return y;};
const med=a=>{const b=a.slice().sort((x,y)=>x-y);return b[b.length>>1];};
// M-KLICK gegen den Median eines Fensters vor/nach dem Ereignis; M-EINBRUCH (10-ms-RMS) gegen den leiseren Teil
function klick(x,i0,span,single){const h=hp(x),W2=96,wE=(a,n)=>{let e=0;for(let i=a;i<a+n;i++)e+=h[i]*h[i];return 10*Math.log10(e/n+1e-30);};
 const pre=[],post=[];for(let a=i0-14400;a<i0-480;a+=W2)pre.push(wE(a,W2));for(let a=i0+(span||4800);a<i0+(span||4800)+14400;a+=W2)post.push(wE(a,W2));
 const ref=single?Math.max(Math.max(...pre),Math.max(...post)):Math.max(med(pre),med(post));let worst=-1e9;for(let a=i0-W2;a<i0+(span||2400);a+=W2/2){const e=wE(a,W2);if(e>-80)worst=Math.max(worst,e);}
 const rw=a=>A.rms(x,a,a+480),mp=[],mq=[];for(let a=i0-14400;a<i0-960;a+=240)mp.push(rw(a));for(let a=i0+(span||4800);a<i0+(span||4800)+14400;a+=240)mq.push(rw(a));
 const quiet=Math.min(med(mp),med(mq));let mn=1e9;for(let a=i0-240;a<i0+(span||2400);a+=120)mn=Math.min(mn,rw(a));return{klick:worst-ref,ein:A.db(mn/quiet)};}

// ---- MK12-02 EG3: Verlauf = EG1 bei gleichen Werten; Zeiten nach W-06; Patch-Quelle; Filter 2 folgt EG3
{const L=[];let good=true;
 const set={a:70,d:80,s:40,r:75,rst:1};
 const trace=[];const mk=base(T=>{T.e1=Object.assign({},set);T.e3=Object.assign({},set);T.e2.r=127;});
 render(W,{mk,ev:[[0,'on',60,.8],[1.5,'off',60]],sec:3.2,seed:1,probe:(n,f)=>{const v=n.mk.tm[0].V.find(x=>x.on);trace.push(v?[v.e1,v.e3]:[0,0]);}});
 let d=0;for(const [a,b] of trace)d=Math.max(d,Math.abs(a-b));if(d>0)good=false;
 const dt=128/sr,e3=trace.map(x=>x[1]);let pk=0,ip=0;for(let i=0;i<e3.length;i++)if(e3[i]>pk){pk=e3[i];ip=i;}
 const t90=e3.findIndex(x=>x>=.9*pk)*dt;const sus=40/127,dTarget=pk-.9*(pk-sus);let id=-1;for(let i=ip;i<e3.length;i++)if(e3[i]<=dTarget){id=i;break;}
 const off=Math.round(1.5/dt),lvl=e3[off];let ir=-1;for(let i=off;i<e3.length;i++)if(e3[i]<=lvl*.1){ir=i;break;}
 const ta=t90,td=(id-ip)*dt,tr=(ir-off)*dt,wa=W06.atk(70),wd=W06.dec(80),wr=W06.dec(75);
 const ea=Math.abs(ta/wa-1),ed=Math.abs(td/wd-1),er=Math.abs(tr/wr-1);if(ea>.1||ed>.1||er>.1)good=false;
 L.push('EG3 = EG1 (gleiche Werte) max |d| '+d+'; Attack '+(ta*1000).toFixed(0)+' ms (W-06 '+(wa*1000).toFixed(0)+', '+(ea*100).toFixed(1)+' %), Decay '+(td*1000).toFixed(0)+' ms ('+(wd*1000).toFixed(0)+', '+(ed*100).toFixed(1)+' %), Release '+(tr*1000).toFixed(0)+' ms ('+(wr*1000).toFixed(0)+', '+(er*100).toFixed(1)+' %; Mess-Raster 2,7 ms)');
 // Patch-Quelle EG 3 wirkt nach W-18: EG3 -> Cutoff mit EG3 = EG1-Werte gleicht EG1 -> Cutoff
 const p3=base(T=>{T.e1=Object.assign({},set);T.e3=Object.assign({},set);T.f.cut=40;T.p[0]={s:8,d:4,i:50};}),p1=base(T=>{T.e1=Object.assign({},set);T.e3=Object.assign({},set);T.f.cut=40;T.p[0]={s:0,d:4,i:50};});
 const ev=[[0,'on',48,.8],[.8,'off',48]],r3=render(W,{mk:p3,ev,sec:1.2,seed:2}),r1=render(W,{mk:p1,ev,sec:1.2,seed:2}),r0=render(W,{mk:base(T=>{T.e1=Object.assign({},set);T.f.cut=40;}),ev,sec:1.2,seed:2});
 const dp=md(r3,r1),dz=md(r3,r0);if(dp>0||dz<1e-3)good=false;L.push('PATCH EG 3 → CUTOFF gleicht EG 1 → CUTOFF (|d| '+dp+'), wirkt (gegen ohne Patch |d| '+dz.toFixed(3)+')');
 // Filter 2 folgt EG3 bei egs 3
 const f3=base(T=>{T.e3=Object.assign({},set);T.f2={type:1,cut:30,res:30,eg:50,vel:0,kbd:0,egs:3};T.fr=1;}),f1=base(T=>{T.e1=Object.assign({},set);T.f2={type:1,cut:30,res:30,eg:50,vel:0,kbd:0,egs:1};T.fr=1;});
 const g3=render(W,{mk:f3,ev,sec:1.2,seed:2}),g1=render(W,{mk:f1,ev,sec:1.2,seed:2}),g0=render(W,{mk:base(T=>{T.f2={type:1,cut:30,res:30,eg:50,vel:0,kbd:0,egs:1};T.fr=1;}),ev,sec:1.2,seed:2});
 const df=md(g3,g1),dn=md(g3,g0);if(df>0||dn<1e-3)good=false;L.push('F2-HK EG 3 mit EG3 = EG1-Werten gleicht F2-HK EG 1 (|d| '+df+'), EG 3 wirkt (|d| '+dn.toFixed(3)+')');
 // NEUSTART aus: Legato-Neuanschlag (Mono, Mehrfach) behaelt den EG3-Stand
 ok('MK12-02',good,L.join(' · '));}

// ---- MK12-04 Morph: STEUER 1 in 1 s von 0 nach 127 (Geste mit Bruchwerten je 128 Samples), M-KLICK, F2 stetig
{const mk=base(T=>{T.o1.w=8;T.o1.c1=0;});const at=[];for(let i=0;i<=375;i++)at.push([.5+i*128/sr,{mkSet:{'t.0.o1.c1':Math.min(127,i*127/375)}}]);
 const F2=[];const r=render(W,{mk,ev:[[0,'on',48,.8],[2.4,'off',48]],sec:2.5,seed:1,at,probe:(n,f)=>{const v=n.mk.tm[0].V.find(x=>x.on);if(v&&v.fzN>0)F2.push(Math.atan(v.fz[21])*sr/Math.PI);}});
 let jump=0;for(let i=1;i<F2.length;i++)jump=Math.max(jump,Math.abs(F2[i]/F2[i-1]-1));
 // M-KLICK fuer einen stetigen Zug: 2-ms-HF-Energie (Hochpass 4 kHz) des Zugs gegen die groesste 2-ms-HF-Energie der ruhenden Klaenge an den Nachbar-Stellen (Glottis-Schlaege sind periodisch, kein Klick)
 const h=hp(r.l),wE=(hh,a,n)=>{let e=0;for(let i=a;i<a+n;i++)e+=hh[i]*hh[i];return 10*Math.log10(e/n+1e-30);};
 const ref=[];for(let c=0;c<=127;c+=8){const s=render(W,{mk:base(T=>{T.o1.w=8;T.o1.c1=c;}),ev:[[0,'on',48,.8],[.9,'off',48]],sec:1,seed:1}),hs=hp(s.l);let m=-1e9;for(let a=9600;a<38400;a+=48)m=Math.max(m,wE(hs,a,96));ref.push([c,m]);}
 let worst=-1e9;for(let a=24000;a<72000;a+=48){const c=Math.min(127,(a-24000)/48000*127),R_=Math.max(...ref.filter(x=>Math.abs(x[0]-c)<=8).map(x=>x[1]));worst=Math.max(worst,wE(h,a,96)-R_);}
 const b=A.bad(r);
 ok('MK12-04',worst<=6&&jump<=.05&&!b.nan,'Zug 0→127 in 1 s (C3): groesster F2-Schritt je 128er-Block '+(jump*100).toFixed(2)+' % (Grenze 5 %), M-KLICK (2-ms-HF-Energie gegen die ruhenden Nachbar-Vokale) '+worst.toFixed(1)+' dB (≤ 6), F2 '+Math.round(F2[0])+' → '+Math.round(F2[F2.length-1])+' Hz, NaN '+b.nan);}

// ---- MK12-05 Alias C6
{const r=[0,32,64,95,127].map(c1=>{const x=render(W,{mk:base(T=>{T.o1.w=8;T.o1.c1=c1;}),ev:[[0,'on',84,.8],[1.9,'off',84]],sec:2,seed:1});return A.alias(x.l,1046.5,sr,40000);});
 ok('MK12-05',Math.max(...r)<=-50,'C6, Vokale a e i o u: gefaltete Energie '+r.map(x=>x.toFixed(1)).join(' / ')+' dB (Grenze −50)');}

// ---- MK12-06 Vocoder-Traeger (MK7-08 sinngemaess): fester Vokal (Halten), Traeger Formant; hoerbar, Akkord C-E-G-H = 4 Tonhoehen
{const hold=[60,70,80,90,94,97,94,88,80,74,68,60,54,48,40,30];
 const mk=base((T,p)=>{T.o1.w=8;T.o1.c1=40;p.mode=3;p.voc.hold=hold;p.voc.efs=127;});
 const one=render(W,{mk,ev:[[0,'on',48,.8],[1.9,'off',48]],sec:2,seed:1}),lv=A.db(A.rms(one.l,24000,72000));
 const ch=[48,52,55,59],ev=[];for(const n of ch){ev.push([0,'on',n,.8]);ev.push([2.4,'off',n]);}
 const r=render(W,{mk,ev,sec:2.5,seed:1}),N=1<<15,P=A.spec(r.l,40000,N,'bh'),bin=sr/N;let found=0;const Ls=[];
 const pkAt=f=>{const c=Math.round(f/bin);let m=0;for(let j=c-2;j<=c+2;j++)m=Math.max(m,P[j]);return m;},floorAt=f=>{const c=Math.round(f/bin),a=[];for(let j=c-60;j<=c+60;j++)if(j>0)a.push(P[j]);a.sort((x,y)=>x-y);return a[a.length>>2];};
 for(const n of ch){const f0=440*Math.pow(2,(n-69)/12);let ex=0;for(let h=1;h<=10;h++)if(10*Math.log10(pkAt(h*f0)/floorAt(h*f0))>=10)ex++;if(ex>=6)found++;Ls.push(Math.round(f0)+' Hz: '+ex+'/10 Teiltoene ≥ 10 dB ueber Grund');}
 ok('MK12-06',lv>-40&&found===4,'Vocoder (Halten, Traeger Formant e→i): Pegel '+lv.toFixed(1)+' dBFS; Akkord C-E-G-H: '+found+'/4 Tonhoehen erkannt ('+Ls.join(', ')+')');}

// ---- Sauberkeit Formant: NaN, Denormale, Spitze ueber Tonhoehe, Morph, LFO-Tiefe
{let nan=0,den=0,pk=0;for(const n of[24,48,72,96,108])for(const c1 of[0,64,127]){const r=render(W,{mk:base(T=>{T.o1.w=8;T.o1.c1=c1;T.o1.c2=127;T.l1.f=110;T.f.res=100;}),ev:[[0,'on',n,1],[.5,'off',n]],sec:1.5,seed:3});const b=A.bad(r);nan+=b.nan;den+=b.den;pk=Math.max(pk,b.pk);}
 ok('FORMANT-SAUBER',!nan&&!den&&pk<1.5,'15 Faelle (C1…C8, Vokale, STEUER 2 = 127 mit LFO 1 schnell, Reso 100): NaN '+nan+', Denormale '+den+', Spitze '+pk.toFixed(2));}

// ---- Wellenwechsel zum/vom Formant bei klingender Note (SXF 30 ms): M-KLICK, M-EINBRUCH
{const L=[];let good=true;
 for(const notes of[[74,79],[48]])for(const [a,b] of[[0,8],[8,0],[4,8],[8,4]]){const ev=[];for(const n of notes){ev.push([0,'on',n,.8]);ev.push([1.35,'off',n]);}
  const r=render(W,{mk:base(T=>{T.o1.w=a;T.o1.c1=50;T.f.cut=100;}),ev,sec:1.4,seed:6,at:[[.6,{mkSet:{'t.0.o1.w':b}}]]});const k=klick(r.l,Math.round(.6*sr/128)*128,0,notes.length===1);
  if(k.klick>6||k.ein<-3)good=false;L.push(a+'→'+b+' '+notes.join('+')+': '+k.klick.toFixed(1)+' / '+k.ein.toFixed(1));}
 ok('FORMANT-WECHSEL',good,'Welle bei klingender Note (M-KLICK dB, D5+G5 gegen Median, C3 gegen lautestes Fenster wie MK11 / M-EINBRUCH dB): '+L.join(' · '));}

// ---- MK13-01 Stimmen: 8 Tasten = 8 Stimmen, die 9. stiehlt; vmax-Wechsel bei klingenden Noten
{const L=[];let good=true;const cnt=[];const keys=[48,50,52,53,55,57,59,60,62];const ev=keys.map((n,i)=>[i*.05,'on',n,.8]);ev.push([1.5,'off',62]);
 const r=render(W,{mk:base((T,p)=>{p.vmax=8;T.e2.r=20;}),ev,sec:1.8,seed:1,probe:(n,f)=>{cnt.push(n.mk.tm[0].count());}});
 const at=t=>cnt[Math.floor(t*sr/128)];const c8=at(.43),c9=at(.6);if(c8!==8||c9!==8)good=false;
 const k=klick(r.l,Math.round(.4*sr/128)*128,1200);if(k.klick>6)good=false;
 L.push('8 Tasten: '+c8+' Stimmen, nach der 9.: '+c9+' (gestohlen), M-KLICK beim Stehlen '+k.klick.toFixed(1)+' dB');
 const c4=[];render(W,{mk:base(),ev,sec:1,seed:1,probe:(n)=>{c4.push(n.mk.tm[0].count());}});const v4=c4[Math.floor(.6*sr/128)];if(v4!==4)good=false;L.push('vmax 4: '+v4+' Stimmen');
 // Umschalten bei klingenden Noten (6 Tasten): 4 -> 8 und 8 -> 4 ueber die Engine-Blende
 const six=[48,52,55,59,62,65],e6=six.map(n=>[0,'on',n,.8]).concat(six.map(n=>[1.6,'off',n]));
 for(const [a,b] of[[4,8],[8,4]]){const c=[];const x=render(W,{mk:base((T,p)=>{p.vmax=a;T.e2.a=0;}),ev:e6,sec:1.8,seed:1,at:[[.8,{mkSet:{vmax:b}}]],probe:(n)=>{c.push(n.mk.tm[0].count());}});
  const kk=klick(x.l,Math.round(.8*sr/128)*128,4800),n1=c[Math.floor(1.2*sr/128)];if(kk.klick>6||kk.ein<-6||n1!==Math.min(6,b))good=false;
  L.push('vmax '+a+' → '+b+' bei 6 gehaltenen Tasten: danach '+n1+' Stimmen, M-KLICK '+kk.klick.toFixed(1)+' dB, M-EINBRUCH '+kk.ein.toFixed(1)+' dB');}
 // Unison mit 8: 8 gestapelte Stimmen, Verstimmung gleichmaessig ueber +-d/2
 const ud=[];render(W,{mk:base((T,p)=>{p.vmax=8;T.asg=2;T.udet=40;}),ev:[[0,'on',57,.8],[.5,'off',57]],sec:.6,seed:1,probe:(n,f)=>{if(f===128*40)for(const v of n.mk.tm[0].V)if(v.on&&!v.ghost)ud.push(v.udet);}});
 ud.sort((a,b)=>a-b);const even=ud.length===8&&ud.every((u,i)=>Math.abs(u-(-20+40*i/7))<1e-9);if(!even)good=false;L.push('Unison mit 8: '+ud.length+' Stimmen, Verstimmung '+ud.map(x=>x.toFixed(1)).join(' ')+' ct');
 ok('MK13-01',good,L.join(' · '));}

// ---- MK13-02 Teilung bei 8 Stimmen (wie MK3-02 sinngemaess)
{const L=[];let good=true;
 const run=(tv,a1,a2,keys)=>{const c=[];render(W,{mk:base((T,p)=>{p.vmax=8;p.mode=1;p.tv=tv;T.asg=a1;p.t[1]=JSON.parse(JSON.stringify(T));p.t[1].asg=a2;}),ev:keys.map((n,i)=>[i*.02,'on',n,.8]),sec:.5,seed:1,probe:(n)=>{c.push([n.mk.tm[0].count(),n.mk.tm[1].count()]);}});return c[c.length-1];};
 const K8=[48,50,52,53,55,57,59,60];
 for(const [tv,exp] of [[0,[2,6]],[1,[4,4]],[2,[6,2]]]){const c=run(tv,1,1,K8);if(c[0]!==exp[0]||c[1]!==exp[1])good=false;L.push(['2+6','4+4','6+2'][tv]+' mit 8 Tasten: T1 '+c[0]+', T2 '+c[1]);}
 {const c=run(1,0,1,K8);if(c[0]!==1||c[1]!==7)good=false;L.push('T1 Mono, T2 Poly: T1 '+c[0]+', T2 '+c[1]+' (Mono ignoriert die Teilung)');}
 {const c=run(1,2,0,[48]);if(c[0]!==4||c[1]!==1)good=false;L.push('T1 Unison, T2 Mono: T1 '+c[0]+' gestapelt, T2 '+c[1]);}
 {const c=run(1,2,1,[48,52,55,59,62]);if(c[0]!==4||c[1]!==4)good=false;L.push('4+4, T1 Unison: T1 '+c[0]+' gestapelt, T2 '+c[1]);}
 ok('MK13-02',good,L.join(' · '));}

// ---- MK13-04 Begrenzer Stufe 1: neue Noten hoechstens 4 Stimmen
{const c=[];render(W,{mk:base((T,p)=>{p.vmax=8;}),patch:{mkLim:1},ev:[48,50,52,53,55,57,59,60].map((n,i)=>[.1+i*.01,'on',n,.8]),sec:.5,seed:1,probe:(n)=>{c.push(n.mk.tm[0].count());}});
 const c2=[];render(W,{mk:base((T,p)=>{p.vmax=8;}),patch:{mk8off:1},ev:[48,50,52,53,55,57,59,60].map((n,i)=>[.1+i*.01,'on',n,.8]),sec:.5,seed:1,probe:(n)=>{c2.push(n.mk.tm[0].count());}});
 const a=c[c.length-1],b=c2[c2.length-1];ok('MK13-04',a===4&&b===4,'Begrenzer Stufe 1 (mkLim 1), vmax 8, 8 Tasten: '+a+' Stimmen; Regel MK13-05 (mk8off): '+b+' Stimmen');}

console.log(fails?fails+' FEHLER':'alle bestanden');
require('fs').writeFileSync(__dirname+'/nt2.json',JSON.stringify(R,null,1));
