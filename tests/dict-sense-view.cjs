const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
const errs=[];p.on('pageerror',e=>{if(!/serviceWorker|sandbox/i.test(e.message))errs.push(e.message)});
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(()=>{D.lang='en';conf().senseCards=true;const base={l:'en',s:1,lv:1,deck:'D',sc:{t:0},addAt:Date.now()};
 D.words={'en:labor':{...base,w:'labor',tr:'zor / çalışmak',en:'a / b',spl:2},'en:labor#1':{...base,w:'labor',tr:'zor',of:'en:labor',sn:1},'en:labor#2':{...base,w:'labor',tr:'çalışmak',of:'en:labor',sn:2},'en:cat':{...base,w:'cat',tr:'kedi'},'en:labored':{...base,w:'labored',tr:'zor',of:'en:labor'}};D.df={lv:'all',img:'all',src:'all',sort:'pos'};DV++;
 const names=()=>{dictList();return [...document.querySelectorAll('#dlist .drow')].map(x=>x.dataset.k).sort()};
 const host=document.createElement('div');host.innerHTML='<div id="dcount"></div><div id="dlist"></div>';document.body.append(host);
 const o={};D.df.sv='each';o.each=names();D.df.sv='one';o.one=names();D.df.sv='all';o.def=names();return o});
console.log(JSON.stringify(r));
assert.deepEqual(r.one,['en:cat','en:labor','en:labored'],'tek kelime görünümünde anlam satırı olmamalı');
assert.deepEqual(r.each,['en:cat','en:labor#1','en:labor#2','en:labored'],'her anlam ayrı görünümde ana satır gizli');
assert.deepEqual(r.def,r.each);assert.deepEqual(errs,[]);console.log('OK dict-sense-view');await b.close()})().catch(e=>{console.error(e.message);process.exit(1)})
