const src=require('fs').readFileSync('../wk_f2.js','utf8');
const get=(name,next)=>{const a=src.indexOf('\n'+name+'(')+1;const b=next?src.indexOf('\n'+next+'(',a):src.length;return src.slice(a,b).replace(name+'(','function F(');};
const env=[[0.0799,0.2838,0.5453,0.8344],.3,.2,.1,x=>x<1e-15&&x>-1e-15?0:x,16,u=>{const a=u<0?-u:u;return a<=1?.5*u*u:a-.5;}];
const mkF=b=>new Function('MK_HB','MK_DPA1','MK_DPA2','MK_DPA3','mkFl','CR','mkFh',b+';return F;')(...env);
const FR=mkF(get('mkDrF')),FC=mkF(get('mkDrC','mkDrF'));
const N=48000*10/16;
function run(name,F,arg){const v={dd:new Float64Array(18),dgA:8.5,dgB:8.5,dkA:1,dkB:1,du:0,dc:0};const A=new Float64Array(16);let t=0;
 const t0=process.hrtime.bigint();for(let blk=0;blk<N;blk++){for(let i=0;i<16;i++){A[i]=(2*t-1)+(t*2.0%1<.5?.7:-.7);t+=130/48000;if(t>=1)t-=1;}F(v,A,arg);}const dt=Number(process.hrtime.bigint()-t0)/1e6;
 console.log(name.padEnd(7),(dt*1e6/(N*16)).toFixed(1),'ns je Eingangsprobe');}
for(let r=0;r<3;r++){run('hart',FC,2);run('weich',FC,1);run('falter',FR);}
