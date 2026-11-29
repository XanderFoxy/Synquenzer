// Fingerabdruck aller MS-2000-Werksklänge (MKF 8×16, MKK 8×16) + VA/FM/WT-Werksklänge: Offline-Render, SHA-256 je Klang
const {open,sleep,chromium}=require('./blib.cjs');const fs=require('fs');
(async()=>{
  const wer=process.argv[2],out=process.argv[3],lim=+(process.argv[4]||999);
  const b=await chromium.launch();const {p,errs}=await open(b,wer,428,926);
  const r=await p.evaluate(async(lim)=>{
    const M=mkLoad();await new Promise(r=>setTimeout(r,500));
    const list=[];
    for(let g=1;g<=8;g++)for(let s=1;s<=16;s++){const rec=MKF.facRec(g,s);if(rec)list.push(['mkf'+g+'.'+s,rec]);}
    if(window.MKK)for(let g=1;g<=8;g++)for(let s=1;s<=16;s++){let rec=null;try{rec=MKK.rec(g,s);}catch(e){}if(rec)list.push(['mkk'+g+'.'+s,rec]);}
    for(const f of FACTORY.slice(0,64))list.push(['fac:'+f.id,f]);
    const res={};let n=0;
    const ev=[[0,'on',48,.9],[0,'on',55,.7],[.05,'on',64,.8],[.6,'off',48],[.6,'off',55],[.7,'off',64],[.8,'on',72,.6],[1.1,'off',72]];
    for(const[id,rec]of list){if(n++>=lim)break;
      try{const snd=SQStore.normalizeSound(JSON.parse(JSON.stringify(Object.assign({},rec,{p:rec.p}))));
        if(!snd){res[id]='kein sound';continue;}
        if(snd.engine!=='mk'&&snd.engine!=='analog'&&snd.engine!=='fm6'&&snd.engine!=='wt'){res[id]='eng '+snd.engine;continue;}
        const o=await SYNQUENZER.mkRender(snd,ev,{sec:1.6,seed:7});
        if(!o){res[id]='skip '+snd.engine;continue;}
        const buf=new Float32Array(o.l.length*2);buf.set(o.l,0);buf.set(o.r,o.l.length);
        const h=await crypto.subtle.digest('SHA-256',buf.buffer);let pk=0,nan=0;for(const x of buf){if(x!==x)nan++;else if(Math.abs(x)>pk)pk=Math.abs(x);}
        res[id]=Array.from(new Uint8Array(h)).slice(0,12).map(x=>x.toString(16).padStart(2,'0')).join('')+' pk '+pk.toFixed(4)+(nan?' NaN '+nan:'');
      }catch(e){res[id]='err '+e.message;}
    }
    return res;
  },lim);
  fs.writeFileSync(out,JSON.stringify({r,errs},null,1));
  console.log(wer,Object.keys(r).length,'Klänge',errs.length,'Fehler');
  await b.close();
})();
