const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch(require('fs').existsSync('/usr/bin/google-chrome')?{executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']}:{});
for(const cs of['light','dark']){const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block',colorScheme:cs})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
await p.evaluate(()=>{D.courses=[['Zeta','B1'],['Alfa','A1'],['Mavi','A2']].map((x,i)=>({id:'c'+i,n:x[0],l:'en',lv:x[1],cat:'K'+i}));D.texts=D.courses.map((c,i)=>({id:'t'+i,l:'en',c:c.id,n:c.n+' 1',t:'Hello world. Test.'}));D.libEdit=false;D.libSort='smart';save();libF.show='c';setAppLang('en');tab='lib';libView='courses';draw()});
await p.waitForTimeout(400);
await p.click('.lib-sortbtn');await p.waitForSelector('#sh2 .msh.lsort');await p.waitForTimeout(400);
const g=await p.evaluate(()=>{const bs=[...document.querySelectorAll('#sh2 .lsort>button')];const on=document.querySelector('#sh2 .lsort>button.on');const r=on.getBoundingClientRect(),ck=on.querySelector('.sort-ck').getBoundingClientRect(),ch=on.querySelector('.sort-choice').getBoundingClientRect();return{n:bs.length,h:Math.round(r.height),ckRight:ck.left>=ch.right-2,sameRow:Math.abs((ck.top+ck.height/2)-(r.top+r.height/2))<14,scrollX:document.documentElement.scrollWidth>innerWidth}});
assert.ok(g.h<=80&&g.ckRight&&g.sameRow&&!g.scrollX,JSON.stringify(g));
await p.screenshot({path:'/tmp/t/sort-'+cs+'.png'});
await p.click('text=Ada göre');await p.waitForTimeout(300);
assert.equal(await p.evaluate(()=>D.libSort),'name');assert.equal(await p.locator('#sh2').count(),0,'sayfa kapanır');
const names=await p.evaluate(()=>sortedCourses(D.courses.filter(c=>c.l==='en')).map(c=>c.n));assert.deepEqual(names,['Alfa','Mavi','Zeta']);
assert.deepEqual(await p.$$eval('.lgrid .lrow2 .li b',e=>e.map(x=>x.textContent)),['Alfa','Mavi','Zeta'],'ekranda A-Z');
assert.ok((await p.textContent('.lib-sortbtn')).includes('A–Z'),'düğme etiketi');
await p.click('.lib-sortbtn');await p.waitForTimeout(400);await p.click('.lsort>button:has-text("Akıllı sıra")');await p.waitForTimeout(200);
assert.deepEqual(await p.$$eval('.lgrid .lrow2 .li b',e=>e.map(x=>x.textContent)),['Alfa','Mavi','Zeta'],'seviye A1,A2,B1');
assert.equal(await p.evaluate(()=>D.libSort),'smart');
await p.click('.lib-sortbtn');await p.waitForTimeout(400);await p.click('text=Elle sırala');await p.waitForTimeout(200);
assert.equal(await p.evaluate(()=>D.libEdit),true);
await p.click('text=✓ Bitti');await p.waitForTimeout(200);assert.equal(await p.evaluate(()=>D.libEdit),false,'elle modu Bitti ile kapanır');
if(cs==='light'){await p.evaluate(()=>{D.libEdit=false;D.libSort='name';for(let i=0;i<400;i++){D.courses.push({id:'x'+i,n:'Kurs '+i,l:'en',cat:'C'+(i%9)});D.texts.push({id:'xt'+i,l:'en',c:'x'+i,n:'L'+i,t:'Hello world. Test.'})}libView='courses';libLimit=60});const ms=await p.evaluate(async()=>{const t=performance.now();draw();await new Promise(r=>setTimeout(r,50));return performance.now()-t});await p.waitForTimeout(300);console.log('draw ms',Math.round(ms));assert.ok(await p.locator('.lib-more').count()===1,'daha fazla');assert.ok(await p.locator('.lgrid .lrow2').count()<=60,'60 ile sınırlı')}
await p.close()}
await b.close();console.log('OK sort')})().catch(e=>{console.error(e);process.exit(1)});
