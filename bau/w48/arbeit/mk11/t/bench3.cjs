const src=require('fs').readFileSync('../wk_f2.js','utf8');
const a=src.indexOf('mkDrF(v,A){');const body=src.slice(a);
const mk=(variant)=>{let b=body.replace('mkDrF(v,A){','function F(v,A){');
 if(variant==='floor')b=b.split('q-=Math.round(q)').join('q-=Math.floor(q+.5)');
 if(variant==='nosinc')b=b.split('(s<.25?1-s*(.16666666666666666-s*.008333333333333333):Math.sin(h)/h)').join('1');
 if(variant==='nosin')b=b.split('r*(.99999748224983653+s*(-.1666516589542478+s*(.0083094937020576649-s*.00018446548000160273)))').join('r');
 return new Function('MK_HB','MK_DPA1','MK_DPA2','MK_DPA3','mkFl','CR',b+';return F;')([0.0799,0.2838,0.5453,0.8344],.3,.2,.1,x=>x<1e-15&&x>-1e-15?0:x,16);};
const N=48000*10/16;
for(const variant of['orig','floor','nosinc','nosin','orig']){const F=mk(variant);const v={dd:new Float64Array(18),dgA:8.5,dgB:8.5,dkA:1,dkB:1,du:0};const A=new Float64Array(16);let t=0;
 const t0=process.hrtime.bigint();for(let blk=0;blk<N;blk++){for(let i=0;i<16;i++){A[i]=2*t-1;t+=130/48000;if(t>=1)t-=1;}F(v,A);}const dt=Number(process.hrtime.bigint()-t0)/1e6;
 console.log(variant.padEnd(7),(dt*1e6/(N*16)).toFixed(1),'ns je Eingangsprobe');}
