// Halbband-Allpass-Entwurf (Verfahren wie in der Literatur zu polyphasen IIR-Halbbandfiltern, elliptische Naeherung)
function trans(tb){let k=Math.tan((1-tb*2)*Math.PI/4);k*=k;const kk=Math.pow(1-k*k,.25),e=.5*(1-kk)/(1+kk),e2=e*e,e4=e2*e2;return{k,q:e*(1+e4*(2+e4*(15+150*e4)))};}
function num(q,order,c){let i=0,j=1,acc=0,x;do{x=Math.pow(q,i*(i+1))*Math.sin((i*2+1)*c*Math.PI/order)*j;acc+=x;j=-j;i++;}while(Math.abs(x)>1e-100);return acc;}
function den(q,order,c){let i=1,j=-1,acc=0,x;do{x=Math.pow(q,i*i)*Math.cos(i*2*c*Math.PI/order)*j;acc+=x;j=-j;i++;}while(Math.abs(x)>1e-100);return acc;}
function coefs(n,tb){const{k,q}=trans(tb),order=n*2+1,r=[];for(let i=0;i<n;i++){const c=i+1,ww=num(q,order,c)*Math.pow(q,.25)/(den(q,order,c)+.5),w2=ww*ww,x=Math.sqrt((1-w2*k)*(1-w2/k))/(1+w2);r.push((1-x)/(1+x));}return r;}
function atten(n,tb){const{q}=trans(tb),order=n*2+1;const x=Math.pow(q,order);return -10*Math.log10(x/(1+x))+(-0)*0;} // grob
module.exports={coefs,atten};
if(require.main===module){
  for(const tb of[.01,.02,.03,.04,.05,.06,.08,.1])console.log(tb,coefs(4,tb).map(x=>x.toFixed(5)).join(' '),'att',atten(4,tb).toFixed(1));
  console.log('MK_HB',[0.07986642623635744,0.28382934487410966,0.5453236510711317,0.8344118914807366].map(x=>x.toFixed(5)).join(' '));
  for(const n of[6,8])for(const tb of[.02,.04,.06])console.log(n,tb,coefs(n,tb).map(x=>x.toFixed(5)).join(' '),'att',atten(n,tb).toFixed(1));
}
