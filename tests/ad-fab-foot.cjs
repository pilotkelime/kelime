const {chromium}=require(process.env.PLAYWRIGHT_PATH),assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(async()=>{D.lang='en';D.revlog=[{t:Date.now(),ms:5000,k:'en:a'}];D.words['en:a']={w:'a',l:'en',s:1,lv:1,tr:'x',sc:{t:0,due:0,ivl:0,fac:0,reps:0,lapses:0,pos:1}};DV++;tab='rev';rv=null;revScreen();await new Promise(r=>setTimeout(r,300));const f=document.querySelector('.ad-fab').getBoundingClientRect(),o=document.querySelector('.ad-foot').getBoundingClientRect();const n=adImpResort();return{fabBottom:f.bottom,footTop:o.top,n,chk:!!D.impChk}});
console.log(JSON.stringify(r));assert.ok(r.fabBottom<=r.footTop+1,'FAB alt satırı örtmemeli');assert.ok(r.chk);console.log('OK ad-fab-foot');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
