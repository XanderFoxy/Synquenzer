const H=require('./h.cjs');const {mk,dB,ok,A,sr,render,W,mf}=H;
function zc(x,a,b){const t=[];for(let i=a+1;i<b;i++)if(x[i-1]<0&&x[i]>=0)t.push(i-1+(-x[i-1])/(x[i]-x[i-1]));const f=[];for(let k=1;k<t.length;k++)f.push([t[k]/sr,sr/(t[k]-t[k-1])]);return f;}
const W08=v=>.05*Math.pow(2,10*v/127);
// LFO2 Frequenz ueber Vibrato (Sinus-Traeger 4 kHz bzw. 1 kHz)
function vibRate(v,sec,sync,bpm){const r=render(W,{mk:mk((p,T)=>{T.o1.w=3;T.vib=20;T.l2.w=2;T.l2.f=v;if(sync){T.l2.sync=1;T.l2.note=sync;}}),ev:[[0,'on',96,.8],[sec-.05,'off',96]],sec,mw0:1,bpm:bpm||120});
 const f=zc(r.l,4800,r.l.length-4800);const c=f.map(q=>[q[0],Math.log2(q[1])]);const mu=c.reduce((s,q)=>s+q[1],0)/c.length;const up=[];for(let k=1;k<c.length;k++)if(c[k-1][1]<mu&&c[k][1]>=mu)up.push(c[k][0]);
 return (up.length-1)/(up[up.length-1]-up[0]);}
{const res=[];let worst=0;for(const [v,sec] of [[0,45],[64,6],[127,2]]){const fr=vibRate(v,sec);res.push(v+': '+fr.toFixed(4)+'/'+W08(v).toFixed(4)+' Hz');worst=Math.max(worst,Math.abs(fr/W08(v)-1));}
 ok('MK1-15a',worst<=.02,'LFO2-Frequenz '+res.join(' · ')+' (Abw '+(worst*100).toFixed(2)+' %)');
 const fs=vibRate(64,6,6,120);ok('MK1-15d',Math.abs(fs/2-1)<=.001,'Tempo Sync 1/4 bei 120 BPM: '+fs.toFixed(4)+' Hz');}
// Rechteck(+), S/H ueber Scope
{const scope=(fn,sec)=>{const r=render(W,{mk:mk((p,T)=>{T.o1.w=3;fn(p,T);}),ev:[[0,'on',60,.8],[sec-.05,'off',60]],sec,at:[[0,{mkScope:1}]]});return r.msgs.filter(m=>m.mkScope&&m.mkScope.voices.length).map(m=>m.mkScope.voices[0]);};
 const s=scope((p,T)=>{T.l2.w=1;T.l2.f=70;},20);const v=s.map(q=>q.lfo2);const mu=v.reduce((a,b)=>a+b,0)/v.length,mn=Math.min(...v);ok('MK1-15b',Math.abs(mu-.5)<=.01+.03&&mn>=0,'LFO2 Rechteck(+): Mittel '+mu.toFixed(3)+', min '+mn.toFixed(3)+' ('+v.length+' Scope-Proben)');
 const sh=scope((p,T)=>{T.l1.w=3;T.l1.f=90;},60);const u=sh.map(q=>q.lfo1);const m2=u.reduce((a,b)=>a+b,0)/u.length;const per=60*W08(90);ok('MK1-15c',Math.abs(m2)<=.05,'LFO1 S/H Mittel '+m2.toFixed(3)+' ueber ~'+per.toFixed(0)+' Perioden ('+u.length+' Proben, '+new Set(u.map(x=>x.toFixed(4))).size+' Werte)');}
// Key Sync Stimme / Timbre (Phase je Stimme)
for(const ks of [2,1]){const r=render(W,{mk:mk((p,T)=>{T.o1.w=3;T.l1.w=0;T.l1.ks=ks;T.l1.f=40;}),ev:[[0,'on',60,.8],[.3,'on',67,.8],[1,'off',60],[1,'off',67]],sec:1.05,at:[[0,{mkScope:1}]]});
 const s=r.msgs.filter(m=>m.mkScope&&m.mkScope.voices.length===2).map(m=>m.mkScope.voices);const last=s[s.length-1];const a=last.find(v=>v.note===60).lfo1,b=last.find(v=>v.note===67).lfo1;
 // saw -1..1 -> phase diff
 const d=Math.abs(a-b)/2;const ph=Math.min(d,1-d);ok('MK1-15e ks'+ks,ks===2?ph>=.2:ph<=.01,'Key Sync '+(ks===2?'Stimme':'Timbre')+': Phasenabstand '+ph.toFixed(3)+' Periode (Saege '+a.toFixed(3)+'/'+b.toFixed(3)+')');}
console.log('FEHLER',H.fails);
