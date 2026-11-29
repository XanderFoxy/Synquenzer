const {open,sleep,chromium}=require('./lib.cjs');
(async()=>{const b=await chromium.launch();const {ctx,p}=await open(b,'neu',926,428);
console.log(await p.evaluate(()=>Object.keys(window.SYNQUENZER).filter(k=>/new|neu|load|init|project|leer/i.test(k)).join(' ')));
console.log(await p.evaluate(()=>typeof goNew));
await ctx.close();await b.close();})();
