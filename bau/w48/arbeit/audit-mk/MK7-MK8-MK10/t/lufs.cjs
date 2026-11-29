const {open,launch,sleep}=require('./lib.cjs');
(async()=>{const b=await launch();const {p,errs}=await open(b,428,926);
const r=await p.evaluate(async()=>{mkLoad();const SR=48000;
 function biq(x,b0,b1,b2,a1,a2){const y=new Float64Array(x.length);let x1=0,x2=0,y1=0,y2=0;for(let i=0;i<x.length;i++){const v=b0*x[i]+b1*x1+b2*x2-a1*y1-a2*y2;x2=x1;x1=x[i];y2=y1;y1=v;y[i]=v;}return y;}
 const K=x=>biq(biq(x,1.53512485958697,-2.69169618940638,1.19839281085285,-1.69065929318241,0.73248077421585),1,-2,1,-1.99004745483398,0.99007225036621);
 function lufs(l,r,a,b){const L=K(l.subarray(a,b)),R=K(r.subarray(a,b));const blk=SR*.4,hop=SR*.1,ms=[];for(let s=0;s+blk<=L.length;s+=hop){let e=0;for(let i=s;i<s+blk;i++)e+=L[i]*L[i]+R[i]*R[i];ms.push(e/blk);}
  const abs=ms.filter(m=>-0.691+10*Math.log10(m)>-70);if(!abs.length)return -200;const g=-0.691+10*Math.log10(abs.reduce((a,b)=>a+b,0)/abs.length)-10;const rel=abs.filter(m=>-0.691+10*Math.log10(m)>g);return -0.691+10*Math.log10(rel.reduce((a,b)=>a+b,0)/rel.length);}
 function tp(l,r){let m=0;for(const c of[l,r])for(const x of c)m=Math.max(m,Math.abs(x));return 20*Math.log10(m+1e-12);}
 const ph=role=>{const e=[];if(role==='bass'){for(let k=0;k<8;k++){e.push([k*.25,'on',36,.8]);e.push([k*.25+.2,'off',36]);}return [e,2.5];}
  if(role==='lead'){const n=[60,62,64,65,67,69,71,72];n.forEach((x,k)=>{e.push([k*.3,'on',x,.8]);e.push([k*.3+.27,'off',x]);});return [e,3];}
  for(const x of [48,55,60,64]){e.push([0,'on',x,.8]);e.push([3.5,'off',x]);}return [e,4.5];};
 const out=[];
 for(const [set,ids] of [['micro',(()=>{const a=[];for(let g=1;g<=8;g++)for(let s=1;s<=16;s++)a.push('f-mk-k'+g+String(s).padStart(2,'0'));return a;})()],['AH',(()=>{const a=[];for(const bk of 'abcdefgh')for(let s=1;s<=16;s++)if(!(bk==='h'&&s===16))a.push('f-mk-'+bk+String(s).padStart(2,'0'));return a;})()]])
 for(const id of ids){const snd=factorySound(id),rec=FACTORY_BY_ID.get(id);const [ev,sec]=ph(rec.role==='bass'?'bass':rec.role==='lead'?'lead':'x');
  try{const rr=await SYNQUENZER.mkRender(snd,ev,{sec,bpm:120});out.push([set,id,rec.name,rec.role,+lufs(rr.l,rr.r,0,rr.l.length).toFixed(1),+tp(rr.l,rr.r).toFixed(1)]);}catch(e){out.push([set,id,rec.name,'ERR',String(e).slice(0,60)]);}}
 return out;});
const bad=r.filter(x=>typeof x[4]!=='number'||x[4]<-21||x[4]>-15||x[5]>-1);
const by=s=>r.filter(x=>x[0]===s);
for(const s of ['micro','AH']){const L=by(s).map(x=>x[4]).filter(x=>x>-100).sort((a,b)=>a-b);console.log(s,'n',by(s).length,'median',L[L.length>>1],'min',L[0],'max',L[L.length-1],'outside',bad.filter(x=>x[0]===s).length);}
console.log(JSON.stringify(bad.map(x=>x.slice(1))));
console.log('errs',errs.slice(0,5));await b.close();})();
