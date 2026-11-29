const H=require('./h.cjs');const {mk,note,partials,dB,mf}=H;const W01=v=>20*Math.pow(1000,v/127);
const lv=(n,ty,cut)=>partials(note(mk((p,T)=>{T.a.gate=1;T.o1.w=3;T.f.type=ty;T.f.cut=cut;}),n).l,mf(n),1)[0];
for(const [n,ty,cut,lab] of [[96,0,30,'24LPF sine C7, fc 104'],[96,1,30,'12LPF sine C7, fc 104'],[96,2,30,'12BPF sine C7 fc 104'],[36,2,110,'12BPF sine C2 fc 4.9k'],[36,3,110,'12HPF sine C2 fc 4.9k'],[60,3,127,'12HPF sine C4 fc 20k']]){
 const o=lv(n,0,127);console.log(lab, dB(lv(n,ty,cut)/o).toFixed(1),'dB');}
// F2 (MK11) als Vergleich: routing seriell? use fr=1? skip
