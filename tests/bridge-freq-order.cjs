// "Claude ile hazırla": bekleyen kelimeler gerçek sıklığa göre (en sık önce) gelir; parti seçeneklerinde 250 ve 500 var.
const {chromium}=require(process.env.PLAYWRIGHT_PATH),assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(async()=>{D.lang='de';D.prepAll=true;
 [['Zeitgeist'],['Haus'],['und'],['qqwxzv'],['Tag']].forEach(([w])=>{D.words['de:'+w.toLowerCase()]={w,l:'de',s:1,lv:1,tr:'anlam',due:Date.now()}});
 const before=pendingWords('de').map(e=>e[1].w);await fqLoad('de');DV++;
 const after=pendingWords('de').map(e=>e[1].w);const html=bridgePanel();
 return{before,after,has250:html.includes('value="250"'),has500:html.includes('value="500"')}});
assert.deepEqual(r.after,['und','Tag','Haus','Zeitgeist','qqwxzv'],JSON.stringify(r));
assert.ok(r.has250&&r.has500,'250 ve 500 partisi seçilebilmeli');
assert.deepEqual(errs.filter(e=>!/serviceWorker|sql|JSZip/i.test(e)),[]);
console.log('bridge-freq-order OK');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
