const H=require('./h.cjs');const {mk,ok,render,W}=H;const W08=v=>.05*Math.pow(2,10*v/127);
{const r=render(W,{mk:mk((p,T)=>{T.o1.w=3;T.l2.w=2;T.l2.f=0;}),ev:[[0,'on',60,.8],[59.9,'off',60]],sec:60,at:[[0,{mkScope:1}]]});const s=r.msgs.filter(m=>m.mkScope&&m.mkScope.voices.length).map(m=>[m.mkScope.t,m.mkScope.voices[0].lfo2]);
 const up=[];for(let k=1;k<s.length;k++)if(s[k-1][1]<0&&s[k][1]>=0)up.push(s[k][0]);const dn=[];for(let k=1;k<s.length;k++)if(s[k-1][1]>=0&&s[k][1]<0)dn.push(s[k][0]);
 const per=up.length>=2?(up[up.length-1]-up[0])/(up.length-1):(dn.length>=1&&up.length>=1?2*Math.abs(dn[0]-up[0]):NaN);ok('MK1-15a f0',Math.abs(1/per/W08(0)-1)<=.02,'LFO2 f=0: Periode '+per.toFixed(2)+' s -> '+(1/per).toFixed(4)+' Hz (W-08 '+W08(0)+')');}
for(const ks of [2,1]){const r=render(W,{mk:mk((p,T)=>{T.o1.w=3;T.l1.w=0;T.l1.ks=ks;T.l1.f=64;}),ev:[[0,'on',60,.8],[.3,'on',67,.8],[1,'off',60],[1,'off',67]],sec:1.05,at:[[0,{mkScope:1}]]});
 const s=r.msgs.filter(m=>m.mkScope&&m.mkScope.voices.length===2).map(m=>m.mkScope.voices);const last=s[s.length-1];const a=last.find(v=>v.note===60).lfo1,b=last.find(v=>v.note===67).lfo1;const d=Math.abs(a-b)/2;const ph=Math.min(d,1-d);
 ok('MK1-15e ks'+ks,ks===2?ph>=.2:ph<=.01,'Key Sync '+(ks===2?'Stimme':'Timbre')+' (f=64): Phasenabstand '+ph.toFixed(3)+' Periode');}
