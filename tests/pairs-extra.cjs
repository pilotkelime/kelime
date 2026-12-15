const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
const errs=[];p.on('pageerror',e=>{if(!/serviceWorker|sandbox/i.test(e.message))errs.push(e.message)});
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(()=>{const mk=ex=>({w:'brand',l:'en',s:1,tr:'a / b / c',en:'x',ex,imgs:['1.jpg','2.jpg'],img:'1.jpg'});
 const h=(w,vb)=>{const d=document.createElement('div');d.innerHTML=pairsHtml(w,vb||{imgs:w.imgs,tr:w.tr},null,'brand');return d};
 const a=h(mk('The company sells <b>branded</b> shoes. / He was <b>branded</b> a traitor. / This <b>brand</b> of shoes is popular.'));
 const e1=h(mk('Only one <b>brand</b> sentence.'));const e2=h({...mk('A. / B.'),imgs:['1.jpg','2.jpg','3.jpg']});
 return{pairs:[...a.querySelectorAll('.pair')].map(x=>x.textContent.replace(/\s+/g,' ').trim()),rest:[...a.querySelectorAll('.pcaps .psent')].map(x=>x.textContent.replace(/\s+/g,' ').trim()),
  one:{pairs:e1.querySelectorAll('.pair').length,caps:e1.querySelectorAll('.pcaps .psent').length},three:{pairs:e2.querySelectorAll('.pair').length,withCap:[...e2.querySelectorAll('.pair')].filter(x=>x.querySelector('.psent')).length}}});
console.log(JSON.stringify(r));
assert.equal(r.pairs.length,2);assert.ok(/company sells/.test(r.pairs[0])&&/traitor/.test(r.pairs[1]),'hazır resimlerin cümleleri kendi resminin altında');
assert.equal(r.rest.length,1);assert.ok(/^3\./.test(r.rest[0])&&/popular/.test(r.rest[0]),'3. cümle altta numaralı');
assert.equal(r.one.caps,1,'tek cümle eski davranış');assert.deepEqual(r.three,{pairs:3,withCap:2},'cümlesiz resim boş kalır');
assert.deepEqual(errs,[]);console.log('OK pairs-extra');await b.close()})().catch(e=>{console.error(e.message);process.exit(1)})
