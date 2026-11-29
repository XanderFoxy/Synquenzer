const H=require('./h.cjs');const {mk,note,partials,dB,mf}=H;const W01=v=>20*Math.pow(1000,v/127);
const n=48,f=mf(n);const lv=(ty,cut,w)=>{const r=note(mk((p,T)=>{T.a.gate=1;T.o1.w=w==null?3:w;T.f.type=ty;T.f.cut=cut;}),n);return partials(r.l,f,3);};
const op=lv(0,127);console.log('open sine: h2,h3 rel', dB(op[1]/op[0]).toFixed(1), dB(op[2]/op[0]).toFixed(1));
for(const ty of [3,1]){const out=[];for(const cut of [55,64,73,82,91,100,109]){const q=lv(ty,cut);out.push(cut+':fc/f='+(W01(cut)/f).toFixed(1)+':'+dB(q[0]/op[0]).toFixed(1));}console.log(ty===3?'12HPF':'12LPF',out.join('  '));}
// also noise-based at cutoff 96 (fc 4.3 kHz) where bins are fine
