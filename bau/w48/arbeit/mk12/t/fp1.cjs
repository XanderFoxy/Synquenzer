const {open,sleep,chromium}=require('./blib.cjs');
(async()=>{const b=await chromium.launch();for(const wer of['basis','neu']){const {p,ctx}=await open(b,wer,428,926);
 const r=await p.evaluate(async()=>{const M=mkLoad();await new Promise(r=>setTimeout(r,500));const rec=MKF.facRec(4,11);const out=[];
  const ev=[[0,'on',48,.9],[0,'on',55,.7],[.05,'on',64,.8],[.6,'off',48],[.6,'off',55],[.7,'off',64],[.8,'on',72,.6],[1.1,'off',72]];
  for(let k=0;k<3;k++){const snd=SQStore.normalizeSound(JSON.parse(JSON.stringify(rec)));const o=await SYNQUENZER.mkRender(snd,ev,{sec:1.6,seed:7});const buf=new Float32Array(o.l.length*2);buf.set(o.l,0);buf.set(o.r,o.l.length);
   const h=await crypto.subtle.digest('SHA-256',buf.buffer);out.push(Array.from(new Uint8Array(h)).slice(0,8).map(x=>x.toString(16).padStart(2,'0')).join(''));}
  return [out,JSON.stringify(rec.p.mk.t[0]).slice(0,300),rec.name];});console.log(wer,r[0].join(' '),r[2]);await ctx.close();}await b.close();})();
