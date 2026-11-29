// Chromium (echtes AudioWorklet im OfflineAudioContext): Renderzeit je Konfiguration, alt/neu abwechselnd in frischen Seiten
const {chromium}=require('playwright');const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const K=+(process.argv[2]||3),R=+(process.argv[3]||4),SEC=+(process.argv[4]||8);
(async()=>{const b=await chromium.launch();const all={};
 for(let k=0;k<K;k++)for(const wer of(k%2?['neu','alt']:['alt','neu'])){
  const ctx=await b.newContext({viewport:{width:428,height:926},deviceScaleFactor:1});const p=await ctx.newPage(),errs=[];
  p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
  await p.goto('http://127.0.0.1:8792/'+wer+'/index.html');await p.waitForFunction(()=>window.SYNQUENZER&&typeof S!=='undefined'&&S.tracks,null,{timeout:90000});await sleep(800);
  const r=await p.evaluate(async([R,SEC])=>{const M=mkLoad();await new Promise(r=>setTimeout(r,500));const Q=window.SQMK;
   const base=MKF.facRec(1,1);const mkS=f=>{const pt=Q.init(),T=pt.t[0];T.f.cut=80;T.f.res=60;T.mix.o2=90;T.o2.w=1;f&&f(T);const rec=JSON.parse(JSON.stringify(base));rec.p.mk=Q.normMk(pt);return SQStore.normalizeSound(rec);};
   const C={kern:mkS(),hart:mkS(T=>{T.drv.typ=2;T.drv.amt=64;}),falter:mkS(T=>{T.drv.typ=3;T.drv.amt=64;}),falter127:mkS(T=>{T.drv.typ=3;T.drv.amt=127;})};
   const ev=[];for(let t=0;t<SEC;t+=.5)for(const n of[48,55,60,64]){ev.push([t,'on',n,.8]);ev.push([t+.45,'off',n]);}
   const one=async(c)=>{const t0=performance.now();await SYNQUENZER.mkRender(C[c==='leer'?'kern':c],c==='leer'?[]:ev,{sec:SEC,seed:1});return performance.now()-t0;};
   for(const c of['leer','kern','falter'])await one(c);
   const out={leer:[],kern:[],hart:[],falter:[],falter127:[]};const ks=Object.keys(out);
   for(let r=0;r<R;r++){const o=ks.slice(r%ks.length).concat(ks.slice(0,r%ks.length));for(const c of o)out[c].push(await one(c));}
   return out;},[R,SEC]);
  if(errs.length)console.log(wer,'Fehler',errs.slice(0,3));
  for(const c in r)(all[wer+':'+c]=all[wer+':'+c]||[]).push(...r[c]);
  // je Runde: (cfg-leer)/(kern-leer)
  for(let i=0;i<r.kern.length;i++)for(const c of['hart','falter','falter127'])(all[wer+':q:'+c]=all[wer+':q:'+c]||[]).push((r[c][i]-r.leer[i])/(r.kern[i]-r.leer[i])-1);
  await ctx.close();}
 const med=a=>{const b=a.slice().sort((x,y)=>x-y),n=b.length;return n%2?b[n>>1]:(b[n/2-1]+b[n/2])/2;};
 for(const wer of['alt','neu']){const L=[];for(const c of['leer','kern','hart','falter','falter127']){const x=all[wer+':'+c];L.push(c+' med '+med(x).toFixed(0)+' min '+Math.min(...x).toFixed(0)+' ms');}
  console.log(wer,'Renderzeit '+SEC+' s Audio (4-Stimmen-Muster):',L.join(' · '));
  const mL=c=>(Math.min(...all[wer+':'+c])-Math.min(...all[wer+':leer']));
  for(const c of['hart','falter','falter127']){const q=all[wer+':q:'+c];console.log('  ',c.padEnd(9),'Aufschlag je Stimme gegen ohne: Median der Runden '+(med(q)*100).toFixed(1)+' %, aus den Minima '+((mL(c)/mL('kern')-1)*100).toFixed(1)+' % (n='+q.length+')');}}
 require('fs').writeFileSync(__dirname+'/chr-adv.json',JSON.stringify(all));await b.close();})();
