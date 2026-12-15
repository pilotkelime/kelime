const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(()=>{setAppLang('en');D.words={'en:pilot':{w:'pilot',s:1,lv:1,tr:'yönetmek',note:{mid:1,f:['x']},sck:1},'en:pilots':{w:'pilots',s:1,lv:1,of:'en:pilot',tr:'yönetir',ex:'The pilots must check the weather.'},'en:run':{w:'run',s:1,lv:1,tr:'koşmak',ex:'I like to run every day.',note:{mid:1,f:['x']},sck:1},'en:boards':{w:'boards',s:1,lv:1,tr:'tahtalar',ex:'The boards are old.'}};save();
const list=posAuditList('en').map(x=>x.k+'|'+x.surface);const n=posAuditRun();const sc=senseCheckList('en').map(x=>x[0]);const pr=senseCheckPrompt(senseCheckList('en'),'en');return{list,n,sc,seen:pr.includes('SEEN AS: pilots'),flag:D.words['en:pilot'].posq}});
console.log(JSON.stringify(r));
assert.deepEqual(r.list,['en:pilot|pilots'],'yalnız pilot(s) bulunur; run/boards değil');assert.equal(r.n,1);assert.ok(r.sc.includes('en:pilot')&&r.flag===1&&r.seen);
await b.close();console.log('OK pos-audit')})().catch(e=>{console.error(e);process.exit(1)});
