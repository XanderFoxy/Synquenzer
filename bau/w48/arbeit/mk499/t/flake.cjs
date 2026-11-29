const {open,sleep,chromium}=require('./lib.cjs');
(async()=>{const b=await chromium.launch();for(const w of['alt','neu']){const {p}=await open(b,w,428,926);
const r=await p.evaluate(async()=>{const mkS=n=>{const s=factorySound(INIT_IDS.mk);const t=s.p.mk.t[0];t.o1.w=5;t.o1.c2=2*(n-1);t.f.cut=127;t.f.res=0;s.p.mk=SQMK.normMk(s.p.mk);return s;};
let sil=0,tot=0;for(const n of[5,3]){for(let note=36;note<=84;note++){const A=await SYNQUENZER.mkRender(mkS(n),[[0,'on',note,.8],[.6,'off',note]],{sec:.6});let e=0;for(let i=9600;i<24000;i++)e+=A.l[i]*A.l[i];tot++;if(!(e>0))sil++;}}return{sil,tot};});
console.log(w,JSON.stringify(r));}await b.close();})();
