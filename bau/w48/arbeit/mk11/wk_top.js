const MK_C2A=69+12*Math.log2(20/440);
const mkFh=u=>{const a=u<0?-u:u;return a<=1?.5*u*u:a-.5;};
const mkFs=u=>{const a=u<0?-u:u;if(a<=1){const q=u*u;return q*(.5-q*.08333333333333333);}return .6666666666666666*a-.25;};
const mkSc=u=>(u>=1?.6666666666666666:u<=-1?-.6666666666666666:u-u*u*u*.3333333333333333);
const MK_DK=(()=>{const K=new Float64Array(3*129),N=128;for(let t=1;t<=3;t++)for(let a=0;a<=128;a++){const g=t===3?1+2.8*Math.min(a,64)/64:1+15*Math.min(a,127)/127,q=1+15*Math.max(0,Math.min(a,127)-64)/63;let e=0;
for(let i=0;i<N;i++){const x=Math.sin((i+.5)/N*1.5707963267948966)*g,y=t===1?mkSc(x):t===2?(x>1?1:x):Math.max(-1,Math.min(1,q*Math.sin(x)));e+=y*y;}K[(t-1)*129+a]=Math.SQRT1_2/Math.sqrt(e/N);}return K;})();
function mkDKv(t,a){const x=a<0?0:a>127?127:a,i=x|0,f=x-i,o=(t-1)*129;return MK_DK[o+i]+(MK_DK[o+i+1]-MK_DK[o+i])*f;}
const MK_DPG=Math.tan(Math.PI*Math.min(12000,.45*SR)*ISR),MK_DPA1=1/(1+MK_DPG*(MK_DPG+Math.SQRT2)),MK_DPA2=MK_DPG*MK_DPA1,MK_DPA3=MK_DPG*MK_DPA2;