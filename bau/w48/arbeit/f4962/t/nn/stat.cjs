// Ausgabe von cpurun: je Konfiguration Minimum und Median, Aufschlag gegen kern (je aus Minimum bzw. Median)
const L=require('fs').readFileSync(0,'utf8').trim().split('\n').map(l=>l.trim().split(/\s+/));const mn={},md={};
const med=a=>{const b=a.slice().sort((x,y)=>x-y),n=b.length;return n%2?b[n>>1]:(b[n/2-1]+b[n/2])/2;};
for(const[k,...v]of L){const x=v.map(Number);mn[k]=Math.min(...x);md[k]=med(x);}
for(const k in mn)console.log(k.padEnd(10),'min',mn[k].toFixed(1).padStart(6),' med',md[k].toFixed(1).padStart(6),k==='kern'?'':'  Aufschlag min '+((mn[k]/mn.kern-1)*100).toFixed(1)+' % / med '+((md[k]/md.kern-1)*100).toFixed(1)+' %');
