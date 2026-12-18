const {chromium}=require(process.env.PLAYWRIGHT_PATH),assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(()=>{D.words={'en:run':{w:'run',s:2},'en:running':{w:'running',s:2,of:'en:run'},'en:bank':{w:'bank',s:1,tr:'a / b'},'en:bank#1':{w:'bank',s:2,of:'en:bank',sn:1},'en:bank#2':{w:'bank',s:2,of:'en:bank',sn:2},'en:cat':{w:'cat',s:2,susp:true},'de:haus':{w:'haus',s:2}};DV++;return[knownRoots('en'),knownRoots('de')]});
console.log(r);assert.deepEqual(r,[3,1]);console.log('OK known-roots');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
