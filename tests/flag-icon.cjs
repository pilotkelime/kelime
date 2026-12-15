const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(async()=>{
 D.lang='en';D.words={};for(let i=0;i<3;i++)D.words['en:n'+i]={w:'n'+i,l:'en',s:1,lv:1,tr:'x',en:'y',hint:'h',ex:'e n'+i,deck:'D',addAt:Date.now(),sc:{t:0,due:0,ivl:0,fac:0,reps:0,lapses:0,step:0,pos:i}};DV++;
 window._adIn=true;startRev(encodeURIComponent('@L:en|D'));await new Promise(r=>setTimeout(r,600));
 const o={};o.k=rv.k;D.words[rv.k].flag=0;revShow();await new Promise(r=>setTimeout(r,300));o.none=!!document.querySelector('.flagic');
 revMenu();o.mrow=!![...document.querySelectorAll('.rv-menu button')].find(x=>/Bayrak/.test(x.textContent));revFlagMenu();o.rows=document.querySelectorAll('.rv-menu .fgrow').length;
 revAct('flag',1);await new Promise(r=>setTimeout(r,300));o.flag=D.words[rv.k].flag;o.ic=!!document.querySelector('.flagic svg');o.pos=document.querySelector('.flagic')&&getComputedStyle(document.querySelector('.flagic')).position;o.bar=!!document.querySelector('.flagbar');
 revFlagMenu();revAct('flag',0);await new Promise(r=>setTimeout(r,300));o.off=D.words[rv.k].flag;o.ic2=!!document.querySelector('.flagic');return o});
console.log(JSON.stringify(r));
assert.ok(!r.none&&r.mrow&&r.rows===8&&r.flag===1&&r.ic&&r.pos==='absolute'&&!r.bar&&r.off===0&&!r.ic2);console.log('OK flag-icon');await b.close()})().catch(e=>{console.error(e.message);process.exit(1)})
