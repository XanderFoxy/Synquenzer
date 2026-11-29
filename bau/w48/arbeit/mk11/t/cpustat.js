const L=require('fs').readFileSync(0,'utf8').trim().split('\n').map(l=>l.trim().split(/\s+/));const m={};for(const[k,...v]of L){m[k]=Math.min(...v.map(Number));}
for(const k in m)console.log(k.padEnd(7),m[k].toFixed(1),'ms/10 s je Stimme', k==='va'||k==='kern'?'':'+'+((m[k]/m.kern-1)*100).toFixed(1)+' % gegen ohne','  ',(m[k]/m.va).toFixed(2),'x VA');
