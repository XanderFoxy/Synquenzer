const MK_FSN=1024,MK_FSH=MK_FSN/(4*Math.PI),MK_FRAD=2*Math.PI/MK_FSN,MK_FK1=MK_FRAD*MK_FRAD/6,MK_FLIM=.1/(MK_FRAD*MK_FRAD);
const MK_FTB=(()=>{const T=new Float64Array(2*MK_FSN);for(let j=0;j<MK_FSN;j++){const a=Math.sin(j*MK_FRAD),b=Math.sin((j+1)*MK_FRAD);T[2*j]=a;T[2*j+1]=b-a;}return T;})();
const mkFsT=x=>{x+=262144;const i=x|0,j=(i&1023)<<1;return MK_FTB[j]+(x-i)*MK_FTB[j+1];};
const mkFCA=(p,v)=>{const d=v-p;if(d>1e-6||d<-1e-6){const wa=v<0?-v:v,wp=p<0?-p:p;return((wa<=1?.5*v*v:wa-.5)-(wp<=1?.5*p*p:wp-.5))/d;}const m=.5*(v+p);return m>1?1:m<-1?-1:m;};
const MK_FQ0=(()=>{const g=Math.tan(Math.PI*Math.min(12000,.45*SR)*ISR),k=Math.SQRT2,d=1/(1+k*g+g*g);return [g*g*d,2*(g*g-1)*d,(1-k*g+g*g)*d];})(),MK_FB0=MK_FQ0[0],MK_FA1=MK_FQ0[1],MK_FA2=MK_FQ0[2];
const mkFz=s=>s<1e-15&&s>-1e-15?0:s;
