const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
const errs=[];p.on('pageerror',e=>{if(!/serviceWorker|sandbox/i.test(e.message))errs.push(e.message)});
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(()=>{const tr='Kesinlikle bugün değil. Ama pekâlâ olabilir.';
 return{a:ctxMean({tr:'kuyu / iyi, güzel, pekala'},tr),b:ctxMean({tr:'kuyu / iyi, güzel'},tr),c:ctxMean({tr:'kuyu / iyi, güzel, pekâlâ'},''),d:ctxMean({tr:'kuyu'},tr),e:ctxMean({tr:'kuyu / kuyu açmak, kazmak'},'Bir kuyu kazdılar.')}});
console.log(JSON.stringify(r));
assert.equal(r.a,'iyi, güzel, pekala','pekala ile pekâlâ eşleşmeli');assert.equal(r.b,'kuyu','eşleşme yoksa ilk anlam');assert.equal(r.c,'kuyu','çeviri yoksa ilk anlam');assert.equal(r.d,'kuyu');
assert.deepEqual(errs,[]);console.log('OK ctx-mean');await b.close()})().catch(e=>{console.error(e.message);process.exit(1)})
