const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const cs of['light','dark']){const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block',colorScheme:cs})).newPage();await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
await p.evaluate(async()=>{D.courses=[{id:'c',n:'Kitap',l:'en'}];D.texts=[{id:'t1',l:'en',c:'c',n:'Ders 1',t:'The old man was as patient as Job. Mrs Rachel Lynde lived by the road. Everyone said Job was kind.'},{id:'t2',l:'en',c:'c',n:'Ders 2',t:'He remembered the story of Job again. Nothing else here.'}];save();setAppLang('en');cur=0;window.lwFilter='pur';lessonWordsPanel();await new Promise(r=>setTimeout(r,300))});
const r=await p.evaluate(()=>[...document.querySelectorAll('#sh2 [data-k=pur]')].filter(b=>getComputedStyle(b).display!=='none').map(b=>({t:b.querySelector('b').textContent,ctx:b.querySelector('.lw-ctx')?.textContent,mark:b.querySelector('.lw-ctx mark')?.textContent,gl:!!b.querySelector('.lw-gl')})));
const job=r.find(x=>x.t==='Job');assert.ok(job&&job.ctx.includes('patient as Job')&&job.mark==='Job'&&job.gl,JSON.stringify(r));
const w=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);assert.ok(!w,'yatay kaydırma');
await p.screenshot({path:'/tmp/t/lw-ctx-'+cs+'.png'});
await p.fill('#sh2 input','Job');await p.click('#lwFind');await p.waitForTimeout(200);
const fr=await p.$$eval('#sh2 .lw-fres',e=>e.map(x=>x.textContent));assert.ok(fr.length===3,'3 sonuç '+JSON.stringify(fr));assert.ok((await p.textContent('#sh2 .lw-fnote')).includes('3 yerde'));
await p.screenshot({path:'/tmp/t/lw-find-'+cs+'.png'});
await p.click('#sh2 .lw-fres >> nth=2');await p.waitForTimeout(400);assert.equal(await p.evaluate(()=>cur),1,'ders 2 açıldı');
await p.close()}
await b.close();console.log('OK lw-context')})().catch(e=>{console.error(e);process.exit(1)});
