const ALPHA = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
function pruefzeichen(s){let c=0;for(const ch of s)c=(c*32+ALPHA.indexOf(ch))%1021;return ALPHA[c>>5]+ALPHA[c&31];}
function normCode(x){if(typeof x!=="string"||x.length>80)return null;const s=x.toUpperCase().replace(/[\s\-_.‐-―]/g,"").replace(/O/g,"0").replace(/[IL]/g,"1").replace(/U/g,"V");if(!/^[0-9A-HJKMNP-TV-Z]{30}$/.test(s))return null;return pruefzeichen(s.slice(0,28))===s.slice(28)?s:null;}
function zufall(){const b=crypto.getRandomValues(new Uint8Array(28));const k=Array.from(b,x=>ALPHA[x&31]).join("");return k+pruefzeichen(k);}
let fehl=0, ok=0;
for(let i=0;i<20000;i++){const c=zufall(); if(normCode(c.match(/.{5}/g).join("-").toLowerCase())!==c) fehl++;
  // Einzelfehler
  const p=Math.floor(Math.random()*30); let ch; do{ch=ALPHA[Math.floor(Math.random()*32)]}while(ch===c[p]);
  const t=c.slice(0,p)+ch+c.slice(p+1); if(normCode(t)!==null) fehl++;
  // Dreher
  const q=Math.floor(Math.random()*29); if(c[q]!==c[q+1]){const d=c.slice(0,q)+c[q+1]+c[q]+c.slice(q+2); if(normCode(d)!==null) fehl++;}
  ok++;}
console.log("geprueft",ok,"fehler",fehl, "beispiel", zufall().match(/.{5}/g).join("-"), "pruefzeichen<1024", ALPHA.length);
