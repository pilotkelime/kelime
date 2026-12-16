const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
const errs=[];p.on('pageerror',e=>{if(!/serviceWorker|sandbox/i.test(e.message))errs.push(e.message)});
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(()=>{D.lang='en';const mk=(w)=>({w,l:'en',s:1,lv:1,tr:'x',en:'x'});D.words={'en:run':mk('run'),'en:look up':mk('look up'),'en:at once':mk('at once'),'en:cat':mk('cat')};DV++;
 const m=k=>Object.values(D.words).filter(w=>dictMatch(w,{lv:'all',img:'all',src:'all',kind:k})).map(w=>w.w).sort();
 dfSheet();const chips=[...document.querySelectorAll('#dfLayer .dch[data-k=kind]')].map(x=>x.innerText);dfClose();
 return{all:m('all'),word:m('word'),phrase:m('phrase'),chips}});
console.log(JSON.stringify(r));
assert.equal(r.all.length,4);assert.deepEqual(r.word,['cat','run']);assert.deepEqual(r.phrase,['at once','look up']);assert.equal(r.chips.length,2);
assert.deepEqual(errs,[]);console.log('OK dict-kind');await b.close()})().catch(e=>{console.error(e.message);process.exit(1)})
