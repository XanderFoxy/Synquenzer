const XMK_FSN=1024,XMK_FSH=XMK_FSN/(4*Math.PI),XMK_FK1=Math.pow(2*Math.PI/XMK_FSN,2)/6,XMK_FK2=Math.pow(2*Math.PI/XMK_FSN,4)/120,XMK_FLIM=.25/Math.pow(2*Math.PI/XMK_FSN,2),XMK_FRAD=2*Math.PI/XMK_FSN;
const XMK_FTB=(()=>{const T=new Float64Array(2*XMK_FSN);for(let j=0;j<XMK_FSN;j++){const a=Math.sin(2*Math.PI*j/XMK_FSN),b=Math.sin(2*Math.PI*(j+1)/XMK_FSN);T[2*j]=a;T[2*j+1]=b-a;}return T;})();
const XmkFsT=x=>{x+=262144;const i=x|0,j=(i&1023)<<1;return XMK_FTB[j]+(x-i)*XMK_FTB[j+1];};
const XmkFsC=(u,p)=>{const h=u-p,s=h*h;return s<XMK_FLIM?1-s*(XMK_FK1-s*XMK_FK2):XmkFsT(h)/(h*XMK_FRAD);};
const XmkFCA=(p,v)=>{const d=v-p;if(d>1e-6||d<-1e-6){const wa=v<0?-v:v,wp=p<0?-p:p;return((wa<=1?.5*v*v:wa-.5)-(wp<=1?.5*p*p:wp-.5))/d;}const m=.5*(v+p);return m>1?1:m<-1?-1:m;};
const XMK_FP=1/(4*Math.PI),XMK_FC1=.99999748224983653*2*Math.PI,XMK_FC3=-.1666516589542478*Math.pow(2*Math.PI,3),XMK_FC5=.0083094937020576649*Math.pow(2*Math.PI,5),XMK_FC7=-.00018446548000160273*Math.pow(2*Math.PI,7),XMK_FG1=4*Math.PI*Math.PI/6,XMK_FG2=Math.pow(2*Math.PI,4)/120,XMK_FGL=.25/(4*Math.PI*Math.PI);
const XmkFsP=b=>{b-=.25;b-=(b+6755399441055744)-6755399441055744;const r=.25-(b<0?-b:b),s=r*r;return r*(XMK_FC1+s*(XMK_FC3+s*(XMK_FC5+s*XMK_FC7)));};


const XMK_FQ0=(()=>{const g=Math.tan(Math.PI*Math.min(12000,.45*SR)*ISR),k=Math.SQRT2,d=1/(1+k*g+g*g);return [g*g*d,2*(g*g-1)*d,(1-k*g+g*g)*d];})(),XMK_FB0=XMK_FQ0[0],XMK_FA1=XMK_FQ0[1],XMK_FA2=XMK_FQ0[2];
const XmkFz=s=>s<1e-15&&s>-1e-15?0:s;
