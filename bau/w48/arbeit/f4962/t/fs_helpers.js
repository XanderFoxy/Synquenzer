const MK_FSN=1024,MK_FSH=MK_FSN/(4*Math.PI),MK_FK1=Math.pow(2*Math.PI/MK_FSN,2)/6,MK_FK2=Math.pow(2*Math.PI/MK_FSN,4)/120,MK_FLIM=.25/Math.pow(2*Math.PI/MK_FSN,2),MK_FRAD=2*Math.PI/MK_FSN;
const MK_FTB=(()=>{const T=new Float64Array(2*MK_FSN);for(let j=0;j<MK_FSN;j++){const a=Math.sin(2*Math.PI*j/MK_FSN),b=Math.sin(2*Math.PI*(j+1)/MK_FSN);T[2*j]=a;T[2*j+1]=b-a;}return T;})();
const mkFsT=x=>{x+=262144;const i=x|0,j=(i&1023)<<1;return MK_FTB[j]+(x-i)*MK_FTB[j+1];};
const mkFsC=(u,p)=>{const h=u-p,s=h*h;return s<MK_FLIM?1-s*(MK_FK1-s*MK_FK2):mkFsT(h)/(h*MK_FRAD);};
const mkFCA=(p,v)=>{const d=v-p;if(d>1e-6||d<-1e-6){const wa=v<0?-v:v,wp=p<0?-p:p;return((wa<=1?.5*v*v:wa-.5)-(wp<=1?.5*p*p:wp-.5))/d;}const m=.5*(v+p);return m>1?1:m<-1?-1:m;};
const MK_FP=1/(4*Math.PI),MK_FC1=.99999748224983653*2*Math.PI,MK_FC3=-.1666516589542478*Math.pow(2*Math.PI,3),MK_FC5=.0083094937020576649*Math.pow(2*Math.PI,5),MK_FC7=-.00018446548000160273*Math.pow(2*Math.PI,7),MK_FG1=4*Math.PI*Math.PI/6,MK_FG2=Math.pow(2*Math.PI,4)/120,MK_FGL=.25/(4*Math.PI*Math.PI);
const mkFsP=b=>{b-=.25;b-=(b+6755399441055744)-6755399441055744;const r=.25-(b<0?-b:b),s=r*r;return r*(MK_FC1+s*(MK_FC3+s*(MK_FC5+s*MK_FC7)));};


const MK_FQ0=(()=>{const g=Math.tan(Math.PI*Math.min(12000,.45*SR)*ISR),k=Math.SQRT2,d=1/(1+k*g+g*g);return [g*g*d,2*(g*g-1)*d,(1-k*g+g*g)*d];})(),MK_FB0=MK_FQ0[0],MK_FA1=MK_FQ0[1],MK_FA2=MK_FQ0[2];
const mkFz=s=>s<1e-15&&s>-1e-15?0:s;
