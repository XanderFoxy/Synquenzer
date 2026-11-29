const src=require('fs').readFileSync('foldc.cjs','utf8');eval(src.slice(0,src.indexOf('const tri')));
let prev=0;const out=[];for(let g=1;g<=9;g+=.05){const c=cen(x=>Math.sin(g*x));if(c<prev-1e-9){out.push('Rueckgang ab g='+(g-.05).toFixed(2)+' C='+prev.toFixed(3));break;}prev=c;}
console.log(out.join('\n'));
for(const gm of[6,6.5,7]){let p=0,m=true;for(let a=0;a<=127;a++){const g=1+(gm-1)*a/127,c=cen(x=>Math.sin(g*x));if(c<p)m=false;p=c;}console.log('gmax',gm,m?'monoton (128 Stufen)':'nicht monoton','C(max)',p.toFixed(2));}
