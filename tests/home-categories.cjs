// Ana sayfa: kategori kartları (iki sütun), dokununca kütüphane o kategoriyle süzülür
const {chromium}=require(process.env.PLAYWRIGHT_PATH),assert=require('assert');
(async()=>{const b=await chromium.launch(require('fs').existsSync('/usr/bin/google-chrome')?{executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']}:{});
for(const cs of['light','dark']){const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block',colorScheme:cs})).newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
await p.evaluate(()=>{D.lang='en';D.courses=[{id:'c1',n:'A',l:'en',cat:'Haber'},{id:'c2',n:'B',l:'en',cat:'Haber'},{id:'c3',n:'C',l:'en',cat:'İş ve Kariyer'}];const mk=(id,c)=>({id,l:'en',c,n:'L'+id,t:'Hello world. Lesson '+id+'.'});D.texts=[mk('a','c1'),mk('b','c2'),mk('c','c3')];save();setAppLang('en');tab='lib';libView='home';draw()});
await p.waitForTimeout(600);
const m=await p.evaluate(()=>{const c=[...document.querySelectorAll('.lx-cat')].map(e=>e.getBoundingClientRect());return{n:c.length,w:c.map(r=>Math.round(r.width)),h:c[0]&&c[0].height,sx:document.documentElement.scrollWidth,txt:document.querySelector('.lx-cat-t small').textContent}});
assert.equal(m.n,2);assert.ok(m.h>=44&&m.h<=110,'kart alçak '+m.h);assert.ok(m.sx<=390,'yatay kaydırma yok');assert.equal(m.w[0],m.w[1]);
await p.evaluate(()=>document.querySelector('.lx-cats').scrollIntoView({block:'center'}));await p.waitForTimeout(200);await p.screenshot({path:'/tmp/t/cats-'+cs+'.png'});
await p.click('.lx-cat[data-cat="Haber"]');await p.waitForTimeout(300);
assert.ok(await p.evaluate(()=>libView==='courses'&&libF.cat==='Haber'&&document.querySelectorAll('.lgrid .lrow2').length===2),'kategori açıldı');
assert.deepEqual(errs.filter(e=>!/serviceWorker/.test(e)),[]);await p.close()}
await b.close();console.log('OK')})().catch(e=>{console.error(e);process.exit(1)});
