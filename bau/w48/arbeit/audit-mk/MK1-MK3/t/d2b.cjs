const H=require('./h.cjs');const {mk,note,partials,dB,ok,mf,A,sr}=H;const W01=v=>20*Math.pow(1000,v/127);
// 12HPF Steilheit mit Sinus (OSZ1 w=3, C1=0), Note C3
const f=mf(48);const lv=(ty,cut)=>partials(note(mk((p,T)=>{T.a.gate=1;T.o1.w=3;T.f.type=ty;T.f.cut=cut;}),48).l,f,1)[0];
const open=lv(0,127);
const vcut=r=>Math.round(127*Math.log(f*r/20)/Math.log(1000));
for(const [r1,r2] of [[4,8]]){const c1=vcut(r1),c2=vcut(r2);const a1=dB(lv(3,c1)/open),a2=dB(lv(3,c2)/open);const oct=Math.log2(W01(c2)/W01(c1));ok('MK1-11a 12HPF (Sinus)',(a1-a2)/oct>=11&&(a1-a2)/oct<=13,'Sinus C3 bei fc '+W01(c1).toFixed(0)+'/'+W01(c2).toFixed(0)+' Hz: '+a1.toFixed(1)+' / '+a2.toFixed(1)+' dB -> '+((a1-a2)/oct).toFixed(2)+' dB/Okt');}
for(const cut of [36,40,44]){const tri=(mx,dist)=>mk((p,T)=>{T.a.gate=1;T.o1.w=2;T.mix.o1=mx;T.f.type=0;T.f.cut=cut;T.a.dist=dist;});
 const P0=partials(note(tri(127,0),48).l,f,3),P1=partials(note(tri(127,1),48).l,f,3),P32=partials(note(tri(32,1),48).l,f,3);
 ok('MK1-13e cut '+cut,dB(P0[2]/P0[0])<=-40&&dB(P1[2]/P1[0])>=-25&&dB(P32[2]/P32[0])<dB(P1[2]/P1[0]),'3.TT ohne '+dB(P0[2]/P0[0]).toFixed(1)+' / mit '+dB(P1[2]/P1[0]).toFixed(1)+' / Mixer 32 '+dB(P32[2]/P32[0]).toFixed(1)+' dB');}
console.log('FEHLER',H.fails);
