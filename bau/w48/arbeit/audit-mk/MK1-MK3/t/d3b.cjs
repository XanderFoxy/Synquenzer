const H=require('./h.cjs');const {mk,dB,ok,A,sr,render,W}=H;
for(const rst of [1,0]){const r=render(W,{mk:mk((p,T)=>{T.o1.w=3;T.asg=0;T.trig=1;T.e2.a=40;T.e2.d=64;T.e2.s=64;T.e2.r=20;T.e2.rst=rst;}),ev:[[0,'on',72,.8],[.45,'on',76,.8],[.9,'off',72],[.9,'off',76]],sec:1});
 const i0=Math.round(.45*sr);const pre=A.rms(r.l,i0-240,i0),post=A.rms(r.l,i0+24,i0+48);const rel=dB(post/pre);
 // M-KLICK grob: max Betrag des Hochpass-Anteils um i0
 ok('MK1-14'+(rst?'b':'c'),rst?rel<=-40:Math.abs(rel)<=1,'NEUSTART '+(rst?'an':'aus')+' (Mono Multi, Legato-Neuanschlag): 0,5-1 ms nach Neuanschlag '+rel.toFixed(1)+' dB gegen vorher');}
// Poly retrigger same key (Neuanschlag derselben Taste waehrend Release)
for(const rst of [1,0]){const r=render(W,{mk:mk((p,T)=>{T.o1.w=3;T.asg=1;T.e2.a=40;T.e2.d=64;T.e2.s=100;T.e2.r=80;T.e2.rst=rst;}),ev:[[0,'on',72,.8],[.4,'off',72],[.45,'on',72,.8],[.9,'off',72]],sec:1});
 const i0=Math.round(.45*sr);const pre=A.rms(r.l,i0-240,i0),post=A.rms(r.l,i0+24,i0+48);console.log('Poly Neuanschlag im Release rst',rst,dB(post/pre).toFixed(1),'dB');}
