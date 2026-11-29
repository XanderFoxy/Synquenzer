// MK6 Mod-Sequenzer offline (mkRender): Zeit, Ziele, Schrittlänge, Neutral, Vorrang, Einmal, LFO-Sync
const {launch,open,sleep}=require('./lib.cjs');
(async()=>{
const b=await launch();const {ctx,p,errs}=await open(b,428,926);
const out=await p.evaluate(async()=>{
const R={};const SR=48000;
const base=()=>JSON.parse(JSON.stringify(INIT_SYNTH.find(x=>x.id==='f-init-am')));
const withMk=f=>{const s=base();f(s.p.mk,s.p.mk.t[0]);return s;};
const ev=[[0.1,'on',60,.8],[2.4,'off',60]];
const rend=(s,o)=>SYNQUENZER.mkRender(s,ev,Object.assign({sec:2.6,bpm:120},o||{}));
const maxd=(a,b)=>{let m=0;for(let i=0;i<a.l.length;i++)m=Math.max(m,Math.abs(a.l[i]-b.l[i]),Math.abs(a.r[i]-b.r[i]));return m;};
// Frequenz über Nulldurchgänge im Fenster
const freq=(x,s,e)=>{let z=[];for(let i=s+1;i<e;i++){if(x[i-1]<=0&&x[i]>0){z.push(i-1+(-x[i-1])/(x[i]-x[i-1]));}}if(z.length<3)return 0;return (z.length-1)*SR/(z[z.length-1]-z[0]);};
const cents=(f,f0)=>1200*Math.log2(f/f0);
const sine=(m,T)=>{T.o1.w=3;T.o1.c1=0;T.mix.o1=127;T.f.cut=127;T.e2.s=127;T.e2.a=0;};
// MK6-10 Neutral
{const r0=await rend(base());
const r1=await rend(withMk((m,T)=>{T.seq.on=0;T.seq.q[0].k=11;T.seq.q[0].v=T.seq.q[0].v.map((x,k)=>k%2?40:-40);}));
const r2=await rend(withMk((m,T)=>{T.seq.on=1;T.seq.q[0].k=11;T.seq.q[1].k=1;T.seq.q[2].k=15;}));
R['MK6-10 Seq aus (Werte gesetzt) max|Δ|']=maxd(r0,r1);R['MK6-10 Seq an, alle Werte 0 max|Δ|']=maxd(r0,r2);}
// MK6-06 Tonhöhe +12 an Schritt 3, 1/16 bei 120 BPM (125 ms)
{const s=withMk((m,T)=>{sine(m,T);T.seq.on=1;T.seq.res=3;T.seq.last=16;T.seq.q[0].k=1;T.seq.q[0].m=1;T.seq.q[0].v=Array(16).fill(0);T.seq.q[0].v[2]=12;});
const r=await rend(s);const f0=440*Math.pow(2,(60-69)/12);const st=Math.round(.1*SR),L=Math.round(.125*SR);const res=[];
for(let k=0;k<6;k++){const a=st+k*L+Math.round(.01*SR),e=st+(k+1)*L-Math.round(.01*SR);res.push(+cents(freq(r.l,a,e),f0).toFixed(2));}
R['MK6-06 Tonhöhe ct je Schritt 1..6']=res;}
// MK6-06 Schrittlänge +2 an Schritt 1 → 187,5 ms; Ziel Tonhöhe auf Schritt 2 als Marker
{const s=withMk((m,T)=>{sine(m,T);T.seq.on=1;T.seq.res=3;T.seq.last=16;T.seq.q[0].k=2;T.seq.q[0].v=Array(16).fill(0);T.seq.q[0].v[0]=2;T.seq.q[1].k=1;T.seq.q[1].m=1;T.seq.q[1].v=Array(16).fill(0);T.seq.q[1].v[1]=12;});
const r=await rend(s);const st=Math.round(.1*SR);
// finde Beginn der Oktave (Schritt 2)
let on=-1;const win=Math.round(.004*SR);for(let a=st;a<st+Math.round(.4*SR);a+=Math.round(.001*SR)){const f=freq(r.l,a,a+win);if(f>400){on=a;break;}}
R['MK6-06 Schrittlänge +2: Schritt 2 beginnt nach ms']=on>0?+(1000*(on-st)/SR).toFixed(1):null;}
// MK6-01 Zeit: Ziel Amp-Pegel, Stufe, ±40 im Wechsel → Sprünge alle 125 ms
{const s=withMk((m,T)=>{sine(m,T);T.a.lvl=80;T.seq.on=1;T.seq.res=3;T.seq.last=16;T.seq.q[0].k=15;T.seq.q[0].m=1;T.seq.q[0].v=Array(16).fill(0).map((x,k)=>k%2?40:-40);});
const r=await rend(s);const st=Math.round(.1*SR);
// Hüllkurve: Spitze je 1 ms
const env=[];for(let a=st;a<st+Math.round(1.1*SR);a+=48){let m=0;for(let i=a;i<a+48;i++)m=Math.max(m,Math.abs(r.l[i]));env.push(m);}
const jumps=[];for(let k=2;k<env.length;k++){if(Math.abs(env[k]-env[k-2])>.15*Math.max(env[k],env[k-2]))if(!jumps.length||k-jumps[jumps.length-1]>20)jumps.push(k);}
R['MK6-01 Pegelsprünge ms nach Notenbeginn']=jumps.slice(0,8);}
// MK6-04 Einmal: LÄNGE 4, Werte 0,0,0,+12 Tonhöhe → hält +12 nach dem Ende
{const s=withMk((m,T)=>{sine(m,T);T.seq.on=1;T.seq.res=3;T.seq.last=4;T.seq.run=0;T.seq.q[0].k=1;T.seq.q[0].m=1;T.seq.q[0].v=Array(16).fill(0);T.seq.q[0].v[3]=12;});
const r=await rend(s);const f0=440*Math.pow(2,(60-69)/12),st=Math.round(.1*SR),L=Math.round(.125*SR);const res=[];
for(let k=0;k<10;k++){const a=st+k*L+Math.round(.01*SR),e=st+(k+1)*L-Math.round(.01*SR);res.push(Math.round(cents(freq(r.l,a,e),f0)));}
R['MK6-04 Einmal ct je Schritt 1..10']=res;
const s2=withMk((m,T)=>{sine(m,T);T.seq.on=1;T.seq.res=3;T.seq.last=4;T.seq.run=1;T.seq.q[0].k=1;T.seq.q[0].m=1;T.seq.q[0].v=Array(16).fill(0);T.seq.q[0].v[3]=12;});
const r2=await rend(s2);const res2=[];for(let k=0;k<10;k++){const a=st+k*L+Math.round(.01*SR),e=st+(k+1)*L-Math.round(.01*SR);res2.push(Math.round(cents(freq(r2.l,a,e),f0)));}
R['MK6-04 Schleife ct je Schritt 1..10']=res2;}
// MK6-07 Vorrang: SEQ1 und SEQ3 auf Cutoff → = nur SEQ3
{const mk=(a,c)=>withMk((m,T)=>{T.f.cut=60;T.seq.on=1;T.seq.res=3;T.seq.q[0].k=a?11:0;T.seq.q[0].v=Array(16).fill(0).map((x,k)=>k%2?50:-50);T.seq.q[2].k=c?11:0;T.seq.q[2].v=Array(16).fill(0).map((x,k)=>k%3?20:-20);});
const r13=await rend(mk(1,1)),r3=await rend(mk(0,1)),r1=await rend(mk(1,0));R['MK6-07 SEQ1+SEQ3 gegen nur SEQ3 max|Δ|']=maxd(r13,r3);R['MK6-07 SEQ1+SEQ3 gegen nur SEQ1 max|Δ|']=maxd(r13,r1);}
// MK6-06 LFO1-Freq bei Tempo Sync an: wirkungslos
{const a=withMk((m,T)=>{T.l1.sync=1;T.p[0]={s:2,d:4,i:40};T.seq.on=1;T.seq.q[0].k=25;T.seq.q[0].v=Array(16).fill(0).map((x,k)=>k%2?60:-60);});
const b2=withMk((m,T)=>{T.l1.sync=1;T.p[0]={s:2,d:4,i:40};T.seq.on=1;});
R['MK6-06 LFO1-Freq bei Sync max|Δ|']=maxd(await rend(a),await rend(b2));}
// MK6-06 OSZ2-Halbton +24 / -24
{const res=[];for(const v of[24,-24]){const s=withMk((m,T)=>{T.mix.o1=0;T.mix.o2=127;T.o2.w=2;T.f.cut=127;T.seq.on=1;T.seq.res=3;T.seq.q[0].k=6;T.seq.q[0].m=1;T.seq.q[0].v=Array(16).fill(v);});
const r=await rend(s);const f0=440*Math.pow(2,(60-69)/12),st=Math.round(.15*SR);res.push(+cents(freq(r.l,st,st+Math.round(.3*SR)),f0).toFixed(2));}
R['MK6-06 OSZ2-Halbton ±24 (ct, Dreieck)']=res;}
// MK6-14 Keytrack: Seq-Tonhöhe +12 mit KEYTRACK +48 hebt Cutoff um 12 HT -> mit Scope nicht offline; Vergleich: Note 72 ohne Seq vs Note 60 mit Seq +12
{const A=withMk((m,T)=>{T.f.cut=50;T.f.kbd=48;T.f.res=0;T.seq.on=1;T.seq.q[0].k=1;T.seq.q[0].m=1;T.seq.q[0].v=Array(16).fill(12);});
const B=withMk((m,T)=>{T.f.cut=50;T.f.kbd=48;T.f.res=0;});
const ra=await SYNQUENZER.mkRender(A,[[0.1,'on',60,.8],[1,'off',60]],{sec:1.1});const rb=await SYNQUENZER.mkRender(B,[[0.1,'on',72,.8],[1,'off',72]],{sec:1.1});
R['MK6-14 Note 60 + Seq +12 gegen Note 72 (KEYTR. 48) max|Δ|']=maxd(ra,rb);}
return R;});
console.log(JSON.stringify(out,null,1));console.log('Konsolenfehler:',errs.length?errs:'keine');
await ctx.close();await b.close();
})().catch(e=>{console.error(e);process.exit(1);});
