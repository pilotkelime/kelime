const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
const errs=[];p.on('pageerror',e=>{if(!/serviceWorker|sandbox/i.test(e.message))errs.push(e.message)});
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(()=>{D.lang='en';D.models={'7':{flds:['Kelime','Resim','Cümle','Türkçe','İngilizce'],qfmt:'{{Resim}}{{Cümle}}{{Kelime}}',afmt:'{{FrontSide}}<hr id=answer>{{Türkçe}}',css:''}};
 D.words={'en:blank':{w:'blank',l:'en',s:1,tr:'',en:''},'en:one':{w:'one',l:'en',s:1,lv:1,tr:'bir',en:'one',ex:'One.',note:{mid:7,cid:1,f:['one','','1. One.','bir','one']}}};DV++;
 const d=document.createElement('div');d.id='tb';d.innerHTML=bridgePanel();document.body.prepend(d);d.querySelector('details.bp').open=true;
 const t=d.querySelector('.bpsums').innerText;bpGo('bp-sc');return{t,open:document.getElementById('bp-sc').open,n:d.querySelectorAll('.bpsum').length}});
console.log(JSON.stringify(r));
assert.equal(r.n,5);assert.ok(/Türkçe anlamı yok\s*1/.test(r.t),r.t);assert.ok(r.open);
await p.screenshot({path:'/tmp/bs.png'});assert.deepEqual(errs,[]);console.log('OK bridge-summary');await b.close()})().catch(e=>{console.error(e.message);process.exit(1)})
