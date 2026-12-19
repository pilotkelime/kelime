// v549: Kart Onarımı — tek "Sıradaki partiyi kopyala" eksikleri sırayla seçer
const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{
 navigator.clipboard.writeText=async t=>{window.__clip=t};
 const now=Date.now();D.lang='de';
 D.words={'de:arbeiten':{w:'arbeiten',l:'de',s:1,lv:1,tr:'işe yaramak, çalışır durumda olmak',ex:'Wir müssen heute lange arbeiten.',aiSenses:[{ex:'Wir müssen heute lange arbeiten.'}],hint:'x',deck:'D',addAt:now},
  'de:neu':{w:'neu',l:'de',s:1,lv:1,deck:'D',addAt:now}};
 save();go('dict');await new Promise(r=>setTimeout(r,500));
 const out={};out.hub=!!document.querySelector('.lx-rep-entry');// v622: sözlükte giriş satırı, ekran go('repair')
 go('repair');await new Promise(r=>setTimeout(r,300));document.querySelectorAll('.lx-rep details').forEach(d=>d.open=true);
 out.list=[...document.querySelectorAll('.lx-rep-q li')].map(li=>li.textContent.trim().replace(/\s+/g,' '));
 const step=async()=>{window.__clip='';document.getElementById('bjson').value='';await lxNextBatch('de');await new Promise(r=>setTimeout(r,200));return {clip:(window.__clip||document.getElementById('bjson').value).slice(0,90),msg:document.getElementById('bmsg').textContent.slice(0,60)}};
 out.first=await step();
 D.words['de:neu'].noprep=1;DV++;
 out.second=await step();
 delete D.words['de:neu'];DV++;
 out.third=await step();out.full=window.__clip;
 return out});
console.log(JSON.stringify(r,null,1).slice(0,1500));
assert.ok(r.hub);assert.ok(/Yeni kelime hazırlığı/.test(r.first.msg),'önce yeni kelime');
assert.ok(/Türkçe anlamı yok/.test(r.second.msg),'sonra Türkçe anlam');
assert.ok(/Diğer eksikler|Anlam kontrolü/.test(r.third.msg),'sonra diğer eksikler / anlam kontrolü');
assert.ok(!errs.length,errs.join('|'));console.log('OK next-batch');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
