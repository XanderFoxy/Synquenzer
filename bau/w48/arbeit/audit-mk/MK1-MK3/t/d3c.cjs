const H=require('./h.cjs');const {mk,dB,A,sr,render,W}=H;
for(const a of [40,80]){const r=render(W,{mk:mk((p,T)=>{T.o1.w=3;T.asg=0;T.trig=1;T.e2.a=a;T.e2.d=64;T.e2.s=127;T.e2.r=20;T.e2.rst=1;}),ev:[[0,'on',72,.8],[1.45,'on',76,.8],[1.9,'off',72],[1.9,'off',76]],sec:2});
 const i0=Math.round(1.45*sr);const pre=A.rms(r.l,i0-240,i0);const s=[];for(let ms=0;ms<8;ms++)s.push(dB(A.rms(r.l,i0+ms*48,i0+ms*48+48)/pre).toFixed(1));console.log('A'+a,'rst1 je ms nach Neuanschlag:',s.join(' '));}
