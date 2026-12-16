const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
const errs=[];p.on('pageerror',e=>{if(!/serviceWorker|sandbox/i.test(e.message))errs.push(e.message)});
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(()=>{D.lang='en';const base={l:'en',s:1,lv:1,deck:'D',addAt:Date.now(),sc:{t:0}};
 D.words={'en:well':{...base,w:'well',tr:'kuyu / iyi, güzel',en:'a / b'},'en:one':{...base,w:'one',tr:'tek'},'en:cat':{...base,w:'cat',tr:'kedi / kedi gibi',altk:1}};DV++;
 const o={};const tr='Kesinlikle bugün değil. Ama pekâlâ olabilir.';
 o.before=senseOfCtx(senseList(D.words['en:well'].tr),tr,'',D.words['en:well'].alt);
 o.list=altList('en').map(x=>x[0]);o.prompt=altPrompt(altList('en'),'en');
 const raw='[{"word":"well","alt":[{"sense":1,"variants":["çukur","su kaynağı","kuyu"]},{"sense":2,"variants":["pekâlâ","Gayet","iyi","hiç şüphesiz","çok uzun bir ifade burada yazılmıştır işte","a/b"]}]}]';
 const arr=jsonObjs(raw);o.parsed=arr.length;const res=bridgeCore(arr,'en');o.altN=res.altN;const w=D.words['en:well'];o.alt=JSON.parse(JSON.stringify(w.alt));o.tr=w.tr;o.altk=w.altk;
 o.after=senseOfCtx(senseList(w.tr),tr,'',w.alt);o.mean=ctxMean(w,tr);o.listAfter=altList('en').length;o.miss=[altMiss(D.words['en:well']),altMiss(D.words['en:one']),altMiss(D.words['en:cat'])];
 const dup=altAdd(w,1,['pekâlâ','başka','b','c','d','e','f','g','h','i','j','k']);o.cap=w.alt[1].split(', ').length;return o});
console.log(JSON.stringify(r));
assert.equal(r.before,null,'gizli liste yokken eşleşme yok');assert.deepEqual(r.list,['en:well']);assert.ok(/ITEMS/.test(r.prompt)&&/1\) kuyu; 2\) iyi, güzel/.test(r.prompt));
assert.equal(r.parsed,1);assert.equal(r.altN,1);assert.equal(r.tr,'kuyu / iyi, güzel','görünen anlam değişmez');assert.equal(r.altk,1);
assert.equal(r.alt[0],'çukur, su kaynağı','görünen karşılık (kuyu) tekrar eklenmez');assert.ok(/pekâlâ/.test(r.alt[1])&&/gayet/.test(r.alt[1])&&!/uzun/.test(r.alt[1])&&!/iyi/.test(r.alt[1].replace('iyi derecede','')) ,'uzun/tekrar/eğik çizgili karşılıklar elenir: '+r.alt[1]);
assert.equal(r.after,1,'gizli listeyle doğru anlam seçilir');assert.equal(r.mean,'iyi, güzel');assert.equal(r.listAfter,0);assert.deepEqual(r.miss,[false,false,false]);assert.ok(r.cap<=10,'liste sınırlı: '+r.cap);
assert.deepEqual(errs,[]);console.log('OK alt-hidden');await b.close()})().catch(e=>{console.error(e.message);process.exit(1)})
