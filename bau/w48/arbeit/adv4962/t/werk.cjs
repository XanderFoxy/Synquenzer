// Werksklaenge alt/neu: jeder MS-2000-Werksklang (A01-H15 + Init) und die Werksklaenge der anderen Engines offline rendern, Pruefsumme vergleichen
const {chromium}=require('playwright');const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await chromium.launch();const R={};
for(const wer of['alt','neu']){const ctx=await b.newContext({viewport:{width:428,height:926},deviceScaleFactor:1});const p=await ctx.newPage(),errs=[];
 p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
 await p.goto('http://127.0.0.1:8792/'+wer+'/index.html');await p.waitForFunction(()=>window.SYNQUENZER&&typeof S!=='undefined'&&S.tracks,null,{timeout:90000});await sleep(800);
 R[wer]=await p.evaluate(async()=>{mkLoad();await new Promise(r=>setTimeout(r,500));
  const ev=[[0,'on',48,.9],[0,'on',55,.7],[.05,'on',64,.8],[.5,'off',48],[.5,'off',55],[.6,'off',64]];
  const h=(buf)=>{let x=0x811c9dc5;for(const ch of[buf.l,buf.r]){const u=new Uint32Array(ch.slice().buffer);for(let i=0;i<u.length;i++){x^=u[i];x=Math.imul(x,0x01000193)>>>0;}}return x;};
  const out={};const recs=[];for(let bk=1;bk<=8;bk++)for(let s=1;s<=16;s++)recs.push(MKF.facRec(bk,s));
  for(const r of SYNTH_LIB)if(r&&r.engine!=="mk"&&recs.length<128+40)recs.push(r);
  for(const r of recs){try{const r0=r.engine==="mk"?JSON.parse(JSON.stringify(r)):r;const buf=await SYNQUENZER.mkRender(r0,ev,{sec:.8,seed:1});const d=r.engine==='mk'&&r.p&&r.p.mk?r.p.mk.t.map(t=>t.drv?t.drv.typ:0).join(''):'-';
   let e=0;const L=buf.l;for(let i=0;i<L.length;i++)e+=L[i]*L[i];out[(r.engine||'?')+':'+r.id]=[h(buf),d,+e.toFixed(3)];}catch(x){out[(r.engine||'?')+':'+r.id]=['ERR '+String(x.message).slice(0,60)];}}
  return out;});
 if(errs.length)console.log(wer,'Konsolenfehler',errs.slice(0,3));await ctx.close();}
 const ks=Object.keys(R.alt);let same=0,diff=[],err=0,mk=0,oth=0,silent=0,falt=0;
 for(const k of ks){const a=R.alt[k],n=R.neu[k];if(String(a[0]).startsWith('ERR')||!n||String(n[0]).startsWith('ERR')){err++;continue;}if(k.startsWith('mk:'))mk++;else oth++;if(a[2]===0)silent++;if(String(a[1]).includes('3'))falt++;if(a[0]===n[0])same++;else diff.push(k+' drv '+a[1]);}
 console.log('Beispiel',JSON.stringify(Object.entries(R.alt).slice(0,2)));console.log('Werksklaenge',ks.length,'(MS 2000',mk,', andere',oth,') gleich',same,'abweichend',diff.length,diff.slice(0,10),'Fehler',err,'stumm',silent,'mit Falter',falt);
 await b.close();})();
