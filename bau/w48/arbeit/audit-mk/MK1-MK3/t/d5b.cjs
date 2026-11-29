const H=require('./h.cjs');const {mk,dB,ok,A,sr,render,W,mf,M,partials,strongest}=H;
const md=(a,b)=>{let d=0;for(let i=0;i<a.l.length;i++)d=Math.max(d,Math.abs(a.l[i]-b.l[i]),Math.abs(a.r[i]-b.r[i]));return d;};
const sum=(a,b)=>({l:a.l.map((x,i)=>x+b.l[i]),r:a.r.map((x,i)=>x+b.r[i])});
const chord=[[0,'on',48,.9],[0.02,'on',55,.7],[.04,'on',64,.8],[1,'off',48],[1,'off',55],[1,'off',64]];
if(0){// MK3-01 Dual = Summe (mit Rauschen und S&H)
{const mkd=(sel)=>mk((p,T,T2)=>{p.mode=1;p.tv=1;T.mix.n=60;T.l1.w=3;T.l1.f=90;T.o1.c2=60;T.o1.w=1;T2.o1.w=0;T2.mix.n=40;T2.l2.w=3;T2.f.cut=70;T2.p[1]={s:3,d:4,i:40};T2.a.pan=30;});
 const both=mkd();const r=render(W,{mk:both,ev:chord,sec:1.2,seed:7});const s1=render(W,{mk:both,ev:chord,sec:1.2,seed:7,solo:1});
 const r1=render(W,{mk:both,ev:chord,sec:1.2,seed:7,at:[[0,{mkSolo:1}]]}),r2=render(W,{mk:both,ev:chord,sec:1.2,seed:7,at:[[0,{mkSolo:2}]]});
 const d=md(r,sum(r1,r2));ok('MK3-01',d<=1e-4,'Dual = Summe der Einzel-Timbres (Solo 1 + Solo 2, Rauschen + S&H): max |Δ| '+d.toExponential(2));}
// MK3-02 Stimmen-Teilung
{const cnt=(fn,keys)=>{const ev=keys.map((n,k)=>[k*.05,'on',n,.8]);const r=render(W,{mk:mk((p,T,T2)=>{p.mode=1;fn(p,T,T2);}),ev,sec:.6,at:[[0,{mkScope:1}]]});const s=r.msgs.filter(m=>m.mkScope).pop().mkScope.voices.filter(v=>v.eg2>.01);
  const t1=s.filter(v=>!v.tb).map(v=>v.note).sort((a,b)=>a-b),t2=s.filter(v=>v.tb===2).map(v=>v.note).sort((a,b)=>a-b);return {t1,t2,n:s.length};};
 const a=cnt((p)=>{p.tv=0;},[60,64,67]);ok('MK3-02a',JSON.stringify(a.t1)==='[67]'&&a.t2.length===3,'1+3 Dreiklang: T1 '+JSON.stringify(a.t1)+' T2 '+JSON.stringify(a.t2));
 const b=cnt((p)=>{p.tv=1;},[60,64,67,71]);ok('MK3-02b',b.t1.length===2&&b.t2.length===2,'2+2 Vierklang: T1 '+JSON.stringify(b.t1)+' T2 '+JSON.stringify(b.t2));
 const c=cnt((p)=>{p.tv=2;},[60,64,67]);ok('MK3-02c',c.t1.length===3&&JSON.stringify(c.t2)==='[67]','3+1: T1 '+JSON.stringify(c.t1)+' T2 '+JSON.stringify(c.t2));
 const d=cnt((p,T)=>{p.tv=1;T.asg=2;},[60]);ok('MK3-02d',d.t1.length===2,'Unison in Dual 2+2: T1 '+d.t1.length+' gestapelte Stimmen');
 const e=cnt((p,T,T2)=>{p.tv=1;T.asg=0;T2.asg=1;},[60,64,67,71]);ok('MK3-02e',e.t1.length===1&&e.t2.length===3,'2+2, T1 Mono, T2 Poly, 4 Tasten: T1 '+e.t1.length+', T2 '+e.t2.length);
 const f=cnt((p,T,T2)=>{p.tv=1;T.asg=2;T2.asg=0;},[60,64]);ok('MK3-02f',f.t1.length===2&&f.t2.length===1,'T1 Unison, T2 Mono: T1 '+f.t1.length+', T2 '+f.t2.length);
 const g=cnt((p)=>{p.tv=1;},[60,64,67,71]);ok('MK3-08b',g.n<=4,'nie mehr als 4 Stimmen: '+g.n);}
// MK3-03 Split C4
{const p=mk((p,T,T2)=>{p.mode=2;p.split=60;T.a.pan=-63;T2.a.pan=63;});const r3=H.note(p,48),r4=H.note(p,60);
 const l3=A.rms(r3.l,24000,72000),rr3=A.rms(r3.r,24000,72000),l4=A.rms(r4.l,24000,72000),rr4=A.rms(r4.r,24000,72000);
 ok('MK3-03',dB(rr3/l3)<=-60&&dB(l4/rr4)<=-60,'Split C4: C3 T2-Anteil '+dB(rr3/l3).toFixed(1)+' dB, C4 T1-Anteil '+dB(l4/rr4).toFixed(1)+' dB');}
// MK3-12 Balance
{const p=mk((p,T,T2)=>{p.mode=1;T.a.lvl=0;T.o1.w=3;T2.o1.w=0;});const r=H.note(p,60);const P=partials(r.l,mf(60),2);ok('MK3-12a',dB(P[1]/P[0])>-20,'PEGEL T1 = 0 (Sinus T1, Saege T2): 2.TT/1.TT '+dB(P[1]/P[0]).toFixed(1)+' dB (nur Saege uebrig)');
 const q=mk((p,T,T2)=>{p.mode=1;T.a.pan=-63;T2.a.pan=63;T.o1.w=3;T2.o1.w=3;T2.trans=12;});const s=H.note(q,60);const PL=partials(s.l,mf(60),2),PR=partials(s.r,mf(60),2);
 ok('MK3-12b',dB(PL[1]/PL[0])<=-30&&dB(PR[0]/PR[1])<=-30,'PAN T1 L63 / T2 R63: Trennung L '+dB(PL[1]/PL[0]).toFixed(1)+' dB, R '+dB(PR[0]/PR[1]).toFixed(1)+' dB');}
}// MK3-06 Stimmungen
const W43={1:[0,11.73,3.91,15.64,-13.69,-1.96,-9.78,1.96,13.69,-15.64,-3.91,-11.73],2:[0,11.73,3.91,15.64,-13.69,-1.96,-9.78,1.96,13.69,-15.64,17.60,-11.73],4:[0,13.69,3.91,-5.87,7.82,-1.96,11.73,1.96,15.64,5.87,-3.91,9.78],5:[0,-9.78,-7.82,-5.87,-9.78,-1.96,-11.73,-3.91,-7.82,-11.73,-3.91,-7.82],6:[0,-9.78,-6.84,-5.87,-13.69,-1.96,-9.78,-3.42,-7.82,-10.26,-3.91,-11.73],3:[0,0,0,0,-50,0,0,0,0,0,0,-50],7:[0,0,40,0,0,-20,0,20,0,60,0,0],8:[0,0,-80,0,-130,40,0,-30,0,-115,0,-150]};
{let worst=0,bad=[],n=0;const pitch=(sc,key,nt,usc)=>{const r=render(W,{mk:mk((p,T)=>{p.scale=sc;p.skey=key;if(usc)p.usc=usc;T.o1.w=3;}),ev:[[0,'on',nt,.8],[1.95,'off',nt]],sec:2});return strongest(r.l,null,1<<16,100,1000).f;};
 const eq=[];for(let k=0;k<12;k++)eq.push(pitch(0,0,60+k));
 for(const sc of [1,2,3,4,5,6,7,8])for(const key of [0,9]){for(let k=0;k<12;k++){const nt=60+k,deg=((k-key)%12+12)%12;const c=1200*Math.log2(pitch(sc,key,nt)/eq[k]);const d=Math.abs(c-W43[sc][deg]);n++;if(d>worst)worst=d;if(d>.5)bad.push('sc'+sc+' key'+key+' n'+nt+' '+c.toFixed(2)+'/'+W43[sc][deg]);}}
 ok('MK3-06a',worst<=.5,'Stimmungen 1-8 (Grundton C und A), '+n+' Tonklassen: schlechteste Abw '+worst.toFixed(3)+' ct'+(bad.length?' · '+bad.slice(0,6).join(' | '):''));
 const usc=[10,-20,30,-40,50,-60,70,-80,90,-100,0,5];let wu=0;for(let k=0;k<12;k++){const c=1200*Math.log2(pitch(9,0,60+k,usc)/eq[k]);wu=Math.max(wu,Math.abs(c-usc[k]));}ok('MK3-06b',wu<=.5,'Eigene Stimmung 12 Werte: schlechteste Abw '+wu.toFixed(3)+' ct');
 const e0=render(W,{mk:mk((p,T)=>{T.o1.w=0;}),ev:chord,sec:1.1}),e1=render(W,{mk:mk((p,T)=>{p.scale=0;p.skey=5;T.o1.w=0;}),ev:chord,sec:1.1});ok('MK3-06c',md(e0,e1)===0,'Gleichstufig (Grundton egal) bitgleich: |Δ| '+md(e0,e1));}
// MK3-12 Keytrack mit Werckmeister (cutHz)
{const cut=(sc,nt)=>{const r=render(W,{mk:mk((p,T)=>{p.scale=sc;T.f.cut=64;T.f.kbd=48;}),ev:[[0,'on',nt,.8]],sec:.4,at:[[0,{mkScope:1}]]});return r.msgs.filter(m=>m.mkScope&&m.mkScope.voices.length).pop().mkScope.voices[0].cutHz;};
 let worst=0;for(const k of [1,4,6,9]){const c=1200*Math.log2(cut(5,60+k)/cut(0,60+k));worst=Math.max(worst,Math.abs(c-W43[5][k]));}ok('MK3-12c',worst<=2,'KEYTRACK +48 mit Werckmeister III: Cutoff folgt der gestimmten Tonhoehe, schlechteste Abw '+worst.toFixed(2)+' ct');}
console.log('FEHLER',H.fails);
